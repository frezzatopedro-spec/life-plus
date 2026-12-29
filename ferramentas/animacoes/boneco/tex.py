import numpy as np,cv2,json
from scipy import ndimage as ndi
Z=np.load('bake.npz');h,sk,L,m,keep=[Z[k] for k in('h','sk','L','m','keep')];cov=L>=0;R=h.shape[0]
def fillnn(A,ok):
  i=ndi.distance_transform_edt(~ok,return_distances=False,return_indices=True);return A[tuple(i)]
# altura: músculo; onde é fundo demais, fica 7 mm abaixo da malha
hh=np.where(np.isnan(h),-.007,h);hh=np.clip(hh,-.007,.006);hh[~cov]=np.nan
ok=~np.isnan(hh);hh=fillnn(hh,ok).astype(np.float32);k=np.where(cov,keep,0);k=fillnn(np.where(cov,keep,np.nan),cov)
hh=hh*(1-np.clip(k*1.4,0,1))
med=cv2.medianBlur(((hh+.02)*1e6/16).clip(0,65535).astype(np.uint16),5).astype(np.float32)*16/1e6-.02
sm=cv2.GaussianBlur(med,(0,0),1.6);lo=0
# rótulo limpo: voto da maioria por grupo
Lf=fillnn(np.where(cov,L,0),cov)
def vote(A,s,vals):
  best=np.full(A.shape,-1.,np.float32);out=np.zeros(A.shape,np.int32)
  for v in vals:
    b=cv2.GaussianBlur((A==v).astype(np.float32),(0,0),s);q=b>best;best[q]=b[q];out[q]=v
  return out
Lv=vote(Lf,3.2,np.unique(Lf))
ch=(Lv==1).astype(np.uint8);kr=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(41,41));op=cv2.morphologyEx(ch,cv2.MORPH_OPEN,kr);Lv=np.where((ch==1)&(op==0),25,Lv)
for g_ in np.unique(Lv):
  if g_ in(0,25,26):continue
  n_,cc,st,_c=cv2.connectedComponentsWithStats((Lv==g_).astype(np.uint8));bad=[i for i in range(1,n_) if st[i,4]<900];Lv[np.isin(cc,bad)]=25
mf=fillnn(np.where(cov,m,m.max()),cov);sel=[v for v in np.unique(mf) if (mf==v).sum()>250];mf=fillnn(mf,np.isin(mf,sel));Mv=vote(mf,2.2,sel)
ed=np.zeros((R,R),np.uint8);e=(Mv[:,1:]!=Mv[:,:-1]);ed[:,1:]|=e;e=(Mv[1:]!=Mv[:-1]);ed[1:]|=e
gr=cv2.GaussianBlur(ed.astype(np.float32),(0,0),1.7)*4;gr=np.clip(gr,0,1)*(1-np.clip(k*2,0,1))
ao=np.clip((cv2.GaussianBlur(sm,(0,0),9)-sm)/.004,0,1)
lowres=cv2.GaussianBlur(sm,(0,0),9)
bump=(sm-lowres)-gr*.0008
alb=1-.30*ao-.20*gr;alb=np.where(np.isin(Lv,[25]),alb*1.05,alb);alb=cv2.GaussianBlur(alb.astype(np.float32),(0,0),1.)
np.savez('tex.npz',low=lowres,Lv=Lv,Mv=Mv,cov=cov)
B8=np.clip((bump+.006)/.010*255,0,255).astype(np.uint8);A8=np.clip(alb*200,0,255).astype(np.uint8)
A8[R-90:R-50,R-90:R-50]=250;A8[R-90:R-50,R-40:]=70;B8[R-95:,R-95:]=153
Lid=np.where(Lv<0,0,Lv).astype(np.uint8)
cv2.imwrite('/home/claude/gen/src/pele.png',np.stack([Lid,A8,B8],-1)) # BGR → R=relevo G=tom B=grupo
rng=np.random.RandomState(3);C=rng.randint(60,255,(64,3));C[0]=230
v=np.concatenate([cv2.resize((C[Lid]*(alb[...,None])).astype(np.uint8),(1000,1000),interpolation=3),cv2.cvtColor(cv2.resize(B8,(1000,1000),interpolation=3),cv2.COLOR_GRAY2BGR)],1);cv2.imwrite('/tmp/t.jpg',v)
