import numpy as np,pickle
Q=pickle.load(open('dec.pkl','rb'))
S=1.0
def T(v):v=np.asarray(v,float);return np.stack([v[...,0],v[...,2],-v[...,1]],-1)/1000
def sph(p):
  A=np.c_[2*p,np.ones(len(p))];b=(p**2).sum(1);c=np.linalg.lstsq(A,b,rcond=None)[0];return c[:3],np.sqrt(c[3]+(c[:3]**2).sum())
J={}
for s,n,g in(('L','left',1),('R','right',-1)):
  B=lambda b:T(Q[f'{n} {b}'][0])
  F=B('femur');top=F[F[:,1]>F[:,1].max()-.06];med=top[top[:,0]*g<np.quantile(top[:,0]*g,.35)];c,r=sph(med);J['hip.'+s]=c
  lo=F[F[:,1]<F[:,1].min()+.03];J['knee.'+s]=(lo.min(0)+lo.max(0))/2
  t=B('talus');J['ankle.'+s]=np.array([t[:,0].mean(),t[:,1].max()-.008,t[:,2].mean()])
  H=B('humerus');top=H[H[:,1]>H[:,1].max()-.045];med=top[top[:,0]*g<np.quantile(top[:,0]*g,.45)];c2,r2=sph(med);J['shoulder.'+s]=c2
  lo=H[H[:,1]<H[:,1].min()+.022];J['elbow.'+s]=(lo.min(0)+lo.max(0))/2
  J['wrist.'+s]=B('lunate').mean(0) if f'{n} lunate' in Q else B('capitate').max(0)
  J['mc3.'+s]=B('capitate').mean(0)



