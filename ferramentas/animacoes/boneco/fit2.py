from fit import *
import sys
nV=len(V);F4=np.array(F);SM=None
def vn(P):
  a=np.cross(P[F4[:,2]]-P[F4[:,0]],P[F4[:,3]]-P[F4[:,1]]);n=np.zeros_like(P)
  for i in range(4):np.add.at(n,F4[:,i],a)
  return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
# ---------- cenas ----------
ARM=re.compile(r'(biceps brachii|triceps brachii|anconeus|brachialis|brachioradialis|coracobrach|carpi|digitorum|digiti|pollicis|indicis|palmaris|pronator|supinator|humerus|radius|ulna|lunate|capitate|metacarpal|interossei of (right|left) hand|flexor retinac)')
FOOT=re.compile(r'foot|hallucis|calcane|talus|navicular|metatarsal|digitorum (longus|brevis)|fibularis|tibial|flexor digitorum longus')
SKIP=re.compile(r'^skin$|platysma|sternohyoid|omohyoid|mandible|masseter|temporalis|frontal|occipital|parietal|zygom|atlas|axis|vertebra')
def isarm(n):return bool(ARM.search(n)) and not re.search(r'foot|hallucis|digitorum (longus|brevis)|femoris',n)
def scene(fl):
  v=[];f=[];l=[];o=0
  for k,n in enumerate(NM):
    if fl(n):a,b=Q[n];v.append(BT(a));f.append(b+o);l.append(np.full(len(b),k));o+=len(a)
  m=trimesh.Trimesh(np.concatenate(v),np.concatenate(f),process=False);return RayMeshIntersector(m),np.concatenate(l),m.face_normals.astype(np.float32)
NM=[n for n in Q if not SKIP.search(n)]
side=lambda n:'L' if 'left' in n else 'R' if 'right' in n else ''
SH=re.compile(r'deltoid|teres|infraspin|supraspin|scapula|clavicle')
SC={'AL':scene(lambda n:side(n)=='L' and (isarm(n) or SH.search(n))),'AR':scene(lambda n:side(n)=='R' and (isarm(n) or SH.search(n))),
 'T':scene(lambda n:not isarm(n)),'LL':scene(lambda n:not isarm(n) and side(n)!='R'),'LR':scene(lambda n:not isarm(n) and side(n)!='L')}
sv,sf=Q['skin'];SKN=RayMeshIntersector(trimesh.Trimesh(BT(sv),sf,process=False))
grp=lambda pat:WW[:,[i for i,b in enumerate(B) if re.match(pat,b['name'])]].sum(1)
wa=grp('upperarm|lowerarm|wrist|finger|meta');wl=grp('upperleg|lowerleg|foot|toe');wh=grp('head');wn=grp('neck');wha=grp('wrist|finger|meta');wf=grp('foot|toe')
def part(w_a,w_l,x):return np.where(w_a>.5,np.where(x>0,'AL','AR'),np.where(w_l>.6,np.where(x>0,'LL','LR'),'T'))
def cast_in(P,N,pt,out=.05,deep=.10):
  # primeiro músculo a partir de fora; devolve distância com sinal ao longo de N (positivo = para fora), rótulo
  d=np.full(len(P),np.nan);l=np.full(len(P),-1);O=P+N*out
  for k,(I,lab,fn) in SC.items():
    q=np.where(pt==k)[0]
    if not len(q):continue
    loc,ri,ti=I.intersects_location(O[q],-N[q],multiple_hits=True)
    t=np.einsum('ij,ij->i',O[q][ri]-loc,N[q][ri]);ok=(t<deep+out)
    ri,ti,t=ri[ok],ti[ok],t[ok];o=np.argsort(t);ri,ti,t=ri[o],ti[o],t[o];u,f=np.unique(ri,return_index=True)
    d[q[u]]=out-t[f];l[q[u]]=lab[ti[f]]
  return d,l
def cast_skin(P,N,out=.05,deep=.10):
  O=P+N*out;loc,ri,ti=SKN.intersects_location(O,-N,multiple_hits=True);t=np.einsum('ij,ij->i',O[ri]-loc,N[ri])
  fn=SKN.mesh.face_normals[ti];ok=(np.einsum('ij,ij->i',fn,N[ri])<-.05)&(t<deep+out);ri,t=ri[ok],t[ok];o=np.argsort(np.abs(out-t));u,f=np.unique(ri[o],return_index=True);d=np.full(len(P),np.nan);d[u]=out-t[o][f];return d
if __name__=='__main__':
  us=np.array(used);r=np.r_[F4[:,0],F4[:,1],F4[:,2],F4[:,3]];c=np.r_[F4[:,1],F4[:,2],F4[:,3],F4[:,0]]
  Ad=sp.coo_matrix((np.ones(len(r)),(r,c)),shape=(nV,nV)).tocsr();Ad=((Ad+Ad.T)>0).astype(float)
  dg=np.asarray(Ad.sum(1)).ravel();L=sp.diags(1/np.maximum(dg,1))@Ad-sp.eye(nV);L=L[us][:,us]
  keep=np.clip((np.maximum(wh,0)-.25)/.3,0,1);keep=np.maximum(keep,np.clip((wha-.3)/.4,0,1));keep=np.maximum(keep,np.clip((wf-.35)/.4,0,1))
  X=P1.copy();pt=part(wa,wl,P[:,0])
  # virilha: sem músculos externos → manter
  # faixas em que vale a forma do MakeHuman: garganta, punho, tornozelo, atrás do joelho, dobra deltoide-peito
  def tl(a,b):
    r=np.zeros(nV)
    for sd,g in(('L',1),('R',-1)):
      p0,p1=H[ix[a+'.'+sd]],H[ix[b+'.'+sd]];t=((P-p0)@(p1-p0))/((p1-p0)@(p1-p0));r=np.where(P[:,0]*g>0,t,r)
    return r
  ta=tl('lowerarm01','wrist');tc=tl('lowerleg01','foot');N0=vn(P)
  m1=np.clip((ta-.72)/.14,0,1)*(wa>.5);m2=np.clip((tc-.80)/.12,0,1)*(wl>.5);m3=np.clip(1-np.abs(tc+.02)/.13,0,1)**.5*(wl>.5)*np.clip(-N0[:,2]*1.5,0,1)
  m4=np.clip((wn+wh*.6-.15)/.2,0,1)*np.clip((N0[:,2]-.2)/.4,0,1)*np.clip((.075-np.abs(P[:,0]))/.02,0,1)*np.clip((P[:,1]-1.445)/.015,0,1)
  gen=(np.abs(P[:,0])<.028)&(P[:,1]>.84)&(P[:,1]<.935)&(P[:,2]>-.06)
  # dobras (axila, virilha, pescoço de frente): menos peso, a suavidade manda
  ws=wa*(1-wa)*4;wg=np.clip(wl*(1-wl)*4,0,1)*(np.abs(P[:,0])<.07);low=np.clip((P[us].mean(0)[1]*0+1.40-P[:,1])/.03,0,1)
  fold=1-.9*np.clip(1.05*ws*low+wg,0,1);pass
  gen=(np.abs(P[:,0])<.045)&(P[:,1]>.82)&(P[:,1]<.95)
  far=np.clip((grp('lowerarm02')-.3)/.4,0,1)+np.clip(wha*3,0,1);dist=np.clip((.22-P[:,1])/.10,0,1)*(wl>.5);kn=np.exp(-((P[:,1]-.50)/.05)**2)*(wl>.5);nk=np.clip(wn*2,0,1)
  fold=fold*(1-.97*np.clip(m1+m2+m3+m4,0,1))
  gap=.0105-.0065*np.clip(far+dist+.5*kn+.8*nk,0,1)
  for it,lam in enumerate([400,150,60,25,12,6,4,3]):
    N=vn(X);dm,lb=cast_in(X[us],N[us],pt[us],out=[.09,.08,.07,.06,.05,.05,.05,.05][it]);ds=cast_skin(X[us],N[us])
    ds=np.where(np.abs(ds)>.04,np.nan,ds)-gap[us];d=np.where(np.isnan(ds),dm,np.where(np.isnan(dm)|(ds>dm),ds,dm));bad=np.isnan(d)|(np.abs(d)>[.085,.075,.065,.055,.045,.035,.03,.03][it])|gen[us];d=np.where(bad,0,d+.0015)
    w=np.where(bad,.02,1.)*(1-keep[us])*fold[us];tg=X[us]+N[us]*d[:,None]*(1-keep[us])[:,None]
    k2=keep[us]*50+.0005;A_=sp.diags(w+k2)+lam*(L.T@L);b=w[:,None]*tg+k2[:,None]*P1[us]+lam*(L.T@(L@X[us]))
    lu=splu(A_.tocsc());Y=np.stack([lu.solve(b[:,i]) for i in range(3)],1);print(it,'|d| médio mm',(np.abs(d[~bad]).mean()*1000).round(2),'ruins',bad.sum(),'desl',(np.linalg.norm(Y-X[us],axis=1).max()*1000).round(1));X[us]=Y
    if it<5:  # simetria
      pass
  pickle.dump(dict(X=X),open('fit2.pkl','wb'))
  # volta à pose de repouso
  R=np.einsum('vij,vj->vi',np.linalg.inv(Ab),X-Tb);R[~np.isin(np.arange(nV),us)]=P[~np.isin(np.arange(nV),us)]
  # axila: superfície lisa (placa fina) na pose de repouso, para dobrar e esticar bem
  ar=np.zeros(nV)
  for sd,g in(('L',1),('R',-1)):
    S0=H[ix['upperarm01.'+sd]];uu=nz(H[ix['lowerarm01.'+sd]]-S0);q=P-S0;al=q@uu;up_=q[:,1]
    c0=S0+np.array([-.02*g,-.075,0]);dd=np.linalg.norm((P-c0)*[1,1,.75],axis=1);ar=np.maximum(ar,np.clip((.088-dd)/.035,0,1)*(P[:,0]*g>.02))
  a_=ar[us];L2=L@L;K=sp.diags((1-a_)**2*50+.004)+(L2.T@L2)*sp.eye(len(us))*1.0;lu=splu(K.tocsc());R[us]=np.stack([lu.solve(((1-a_)**2*50+.004)*R[us][:,i]) for i in range(3)],1)
  print('axila',(a_>0).sum());pickle.dump(dict(X=X,R=R),open('fit2.pkl','wb'))
  from view import cast;from PIL import Image
  inv=lambda p:np.stack([p[:,0],-p[:,2],p[:,1]],1)*1000
  tri=np.concatenate([F4[:,[0,1,2]],F4[:,[0,2,3]]]);C2=np.array([[185,190,200]],float);I=Image.new('RGB',(2100,1400))
  for i,(a,cz) in enumerate(((20,1250),(180,1250),(150,700),(0,600),(90,1100),(180,350))):I.paste(cast(inv(X),tri,np.zeros(len(tri),int),C2,a,0,cz,420),(i%3*700,i//3*700))
  I.save('/tmp/v.png')
