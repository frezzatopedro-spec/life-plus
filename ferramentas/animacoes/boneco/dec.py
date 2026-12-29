from load import *
def clus(v,f,g):
  k=np.floor(v/g).astype(np.int64);k-=k.min(0);d=k.max(0)+1;key=(k[:,0]*d[1]+k[:,1])*d[2]+k[:,2]
  u,ix,cnt=np.unique(key,return_inverse=True,return_counts=True);nv=np.stack([np.bincount(ix,v[:,i])/cnt for i in range(3)],1)
  nf=ix[f];nf=nf[(nf[:,0]!=nf[:,1])&(nf[:,1]!=nf[:,2])&(nf[:,0]!=nf[:,2])]
  s=np.sort(nf,1);_,q=np.unique(s,axis=0,return_index=True);return nv.astype(np.float32),nf[q].astype(np.int32)
P=parts();Q={}
for n,(v,f) in P.items():
  if 'intercostal' in n or 'multifidus' in n:continue
  Q[n]=clus(v,f,3.0 if n=='skin' else (1.6 if len(f)>30000 else 1.2))
print(sum(len(f) for v,f in Q.values()),len(Q['skin'][1]));pickle.dump(Q,open('dec.pkl','wb'),4)
