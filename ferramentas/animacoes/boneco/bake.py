from fit2 import *
import cv2,sys
from scipy import ndimage as ndi
R=2048;d=pickle.load(open('fit2.pkl','rb'));X=d['X']
FT4=np.array(FT)
def subdiv(P,F4,W=None):
  # Catmull-Clark igual ao body.js
  n=len(P);nf=len(F4);e=np.stack([F4,np.roll(F4,-1,1)],-1).reshape(-1,2);es=np.sort(e,1);u,inv=np.unique(es,axis=0,return_inverse=True);inv=inv.reshape(nf,4)
  fp=P[F4].mean(1);cnt=np.bincount(inv.ravel(),minlength=len(u));s_=np.zeros((len(u),P.shape[1]))
  for i in range(4):np.add.at(s_,inv[:,i],fp)
  m=P[u[:,0]]+P[u[:,1]];ep=np.where((cnt==2)[:,None],(m+s_)/4,m/2)
  k=np.bincount(F4.ravel(),minlength=n).astype(float);a=np.zeros_like(P);b=np.zeros_like(P);ne=np.zeros(n)
  for i in range(4):np.add.at(a,F4[:,i],fp)
  for i in(0,1):np.add.at(b,u[:,i],m/2);np.add.at(ne,u[:,i],1)
  k1=np.maximum(k,1)[:,None];vp=(a/k1+2*b/np.maximum(ne,1)[:,None]+(k1-3)*P)/k1
  bd=cnt<2;bv=np.zeros_like(P);bn=np.zeros(n)
  for i in(0,1):np.add.at(bv,u[bd,i],P[u[bd,1-i]]);np.add.at(bn,u[bd,i],1)
  vp=np.where((bn>0)[:,None],P*.75+.25*bv/np.maximum(bn,1)[:,None],vp)
  O=np.concatenate([vp,fp,ep]);G=[]
  for i in range(4):G.append(np.stack([F4[:,i],n+nf+inv[:,i],n+np.arange(nf),n+nf+inv[:,(i+3)%4]],1))
  return O,np.stack(G,1).reshape(-1,4)
def subuv(uv): # (nf,4,2) -> (4nf,4,2) mesma ordem
  c=uv.mean(1);m=(uv+np.roll(uv,-1,1))/2;return np.stack([np.stack([uv[:,i],m[:,i],c,m[:,(i+3)%4]],1) for i in range(4)],1).reshape(-1,4,2)
GR=[('chest','pectoralis major'),('frontdelt','clavicular part of (left|right) deltoid'),('sidedelt','acromial part'),('reardelt','spinal part of'),('biceps','biceps brachii|brachialis|coracobrach'),('triceps','triceps brachii|anconeus'),('brachioradialis','brachioradialis|carpi radialis longus'),
 ('forearm','carpi|palmaris|pronator|supinator|digitorum superf|digitorum prof|extensor digitorum$|digiti minimi$|pollicis longus|pollicis brevis|indicis'),('traps','trapezius|levator scap|rhomboid'),('lats','latissimus|teres major'),('lowerback','iliocostalis|longissimus|spinalis|serratus posterior'),
 ('abs','rectus abdominis|pyramid'),('obliques','oblique$'),('hipflexors','sartorius|tensor fasc|iliacus|psoas'),('quads','rectus femoris|vastus'),('adductors','adductor (longus|magnus|brevis|minimus)|gracilis|pectineus'),('hamstrings','biceps femoris|semitend|semimemb'),
 ('calves','gastrocnem|soleus|plantaris'),('tibialis','tibialis anterior|extensor digitorum longus|extensor hallucis longus|fibularis tertius'),('glutes','gluteus'),('cuff','infraspin|teres minor|supraspin'),('serratus','serratus anterior'),('neck','sternocleido|scalen|splenius|semispinalis|hyoid'),('fib','fibularis'),
 ('osso','iliotibial|linea alba|calcaneal|femur|fibula|tibia|patella|humerus|radius|ulna|scapula|clavicle|stern|manub|xiph|hip bone|sacrum|rib|retinac')]
def gid(n):
  if 'abductor pollicis longus' in n or 'extensor digitorum' in n and 'longus' not in n and 'brevis' not in n:return 8
  if re.search('tibialis posterior|digitorum longus$|hallucis',n) and 'extensor' not in n:return 18
  for i,(g,p) in enumerate(GR):
    if re.search(p,n):return i+1
  return 26
GID=np.array([gid(n) for n in NM]+[0])
if __name__=='__main__':
  P2,G=subdiv(X,F4);W2,_=subdiv(np.stack([wa,wl,wh,wn,wha,wf,P[:,0],P[:,1],P[:,2]],1),F4);uv=subuv(VT[FT4])
  P1s=P2;G1=G;P2,G=subdiv(P2,G);W2,_=subdiv(W2,G1);uv=subuv(uv)
  N=np.zeros_like(P2);a=np.cross(P2[G[:,2]]-P2[G[:,0]],P2[G[:,3]]-P2[G[:,1]])
  for i in range(4):np.add.at(N,G[:,i],a)
  N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12)
  nq=len(G);tv=np.concatenate([uv.reshape(-1,2),np.zeros((nq*4,1))],1);q=np.arange(nq*4).reshape(-1,4);tri=np.concatenate([q[:,[0,1,2]],q[:,[0,2,3]]]);tg=np.concatenate([G[:,[0,1,2]],G[:,[0,2,3]]])
  I=RayMeshIntersector(trimesh.Trimesh(tv,tri,process=False));g=(np.arange(R)+.5)/R;U,Vv=np.meshgrid(g,1-g);O=np.stack([U.ravel(),Vv.ravel(),np.ones(R*R)],1)
  t=I.intersects_first(O,np.repeat([[0,0,-1.]],R*R,0));cov=t>=0;px=np.where(cov)[0];T_=tri[t[px]];A0=tv[T_][:,:,:2];p=O[px,:2]
  v0=A0[:,1]-A0[:,0];v1=A0[:,2]-A0[:,0];v2=p-A0[:,0];den=v0[:,0]*v1[:,1]-v1[:,0]*v0[:,1];den=np.where(np.abs(den)<1e-14,1e-14,den);b1=(v2[:,0]*v1[:,1]-v1[:,0]*v2[:,1])/den;b2=(v0[:,0]*v2[:,1]-v2[:,0]*v0[:,1])/den
  Bc=np.clip(np.stack([1-b1-b2,b1,b2],1),0,1);tt=tg[t[px]];mix=lambda A:np.einsum('ij,ijk->ik',Bc,A[tt]);pp=mix(P2);nn=mix(N);nn/=np.linalg.norm(nn,axis=1,keepdims=True);w=mix(W2)
  keep=np.maximum(np.maximum(np.clip((w[:,2]-.25)/.3,0,1),np.clip((w[:,4]-.1)/.3,0,1)),np.clip((w[:,5]-.2)/.4,0,1));pt=part(w[:,0],w[:,1],w[:,6]);print('texels',len(px))
  h=np.full(len(px),np.nan);l=np.full(len(px),len(NM));l2=np.zeros((len(px),3),bool);sk=np.full(len(px),np.nan)
  reR=np.array([bool(re.search('rectus abdominis',n)) for n in NM]+[False]);reE=np.array([bool(re.search('iliocostalis|longissimus|spinalis|semispin',n)) for n in NM]+[False]);reO=np.array(['external oblique' in n for n in NM]+[False]);reI=np.array(['iliotibial' in n for n in NM]+[False]);reV=np.array(['vastus lateralis' in n or 'rectus femoris' in n for n in NM]+[False]);reL=np.array(['latissimus' in n or 'serratus posterior' in n for n in NM]+[False])
  CH=150000;out=.012
  for k,(I3,lab,fn) in SC.items():
    Q0=np.where((pt==k)&(keep<.98))[0]
    for c0 in range(0,len(Q0),CH):
      q=Q0[c0:c0+CH];O3=pp[q]+nn[q]*out;loc,ri,ti=I3.intersects_location(O3,-nn[q],multiple_hits=True);tt3=np.einsum('ij,ij->i',O3[ri]-loc,nn[q][ri]);ok=tt3<.05;ri,ti,tt3=ri[ok],ti[ok],tt3[ok]
      o=np.argsort(tt3,kind='stable');ri,ti,tt3=ri[o],ti[o],tt3[o];u,f=np.unique(ri,return_index=True);h[q[u]]=out-tt3[f];l[q[u]]=lab[ti[f]];first=np.full(len(q),9.);first[u]=tt3[f]
      nr=tt3-first[ri]<.014;m=reR[lab[ti]]&nr;l2[q[ri[m]],0]=True;m=reV[lab[ti]]&nr;l2[q[ri[m]],2]=True;nr=tt3-first[ri]<.03;m=reE[lab[ti]]&nr;l2[q[ri[m]],1]=True
  for c0 in range(0,len(px),CH):
    q=np.arange(c0,min(len(px),c0+CH));sk[q]=cast_skin(pp[q],nn[q],out=.03,deep=.05)
  l0=l.copy();L_=GID[l];L_[reO[l]&l2[:,0]]=12;yy=pp[:,1];wd=np.interp(yy,[.98,1.02,1.08,1.16,1.24,1.31,1.36],[.018,.036,.056,.062,.054,.036,.0]);back=(nn[:,2]<-.1)&(np.abs(pp[:,0])<wd)&(w[:,1]<.5);L_[(reL[l]|np.isin(L_,[25,0,26]))&back]=11;L_[(L_==13)&(np.abs(pp[:,0])<.062)&(pp[:,1]>1.17)]=25
  L_[reI[l]&l2[:,2]]=15
  L_[(h<-.012)|np.isnan(h)]=0
  full=lambda v,dt,fill:(lambda A:(A.__setitem__(px,v),A.reshape(R,R))[1])(np.full(R*R,fill,dt))
  np.savez('bake.npz',h=full(h,np.float32,np.nan),sk=full(sk,np.float32,np.nan),L=full(L_,np.int16,-1),m=full(l0,np.int16,-1),keep=full(keep,np.float32,1),p=np.stack([full(pp[:,i],np.float32,0) for i in range(3)],-1),nz=full(nn[:,2],np.float32,0))
  print(np.bincount(L_,minlength=27))
