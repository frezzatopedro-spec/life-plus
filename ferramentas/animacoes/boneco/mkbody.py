from bake import *
Z=np.load('tex.npz');low=Z['low'];d=pickle.load(open('fit2.pkl','rb'));Rr=d['R']
ey=sorted({i for f in EY for i in f});order=list(used)+ey;m={i:k for k,i in enumerate(order)}
VT2=VT.tolist();n0=len(VT2);VT2+=[[1-70/R,70/R],[1-20/R,70/R]]
w=[]
for i in order:
  if i in m and m[i]>=len(used):w.append([[ix['head'],1]]);continue
  a=sorted([(b,x) for b,x in enumerate(WW[i]) if x>1e-4],key=lambda t:-t[1])[:6];s_=sum(x for b,x in a);w.append([[int(b),round(float(x/s_),4)] for b,x in a])
Fo=[[m[i] for i in f] for f in F]+[[m[i] for i in f] for f in EY]
# olhos: íris = faces mais à frente
fe=[]
for f in EY:
  c=P[f].mean(0);g=1 if c[0]>0 else -1;e=np.array([P[i] for i in ey if P[i][0]*g>0]);ctr=(e.min(0)+e.max(0))/2;r=(e[:,2].max()-ctr[2]);dd=(c-ctr)/r;fe.append(n0+1 if dd[2]>.80 else n0)
FTo=[list(map(int,f)) for f in FT]+[[k]*4 for k in fe]
V_=np.array([Rr[i] if m[i]<len(used) else P[i] for i in order])
# deslocamento no 1.o nível de subdivisão
F4o=np.array(Fo);O_,G_=subdiv(V_,F4o);uv=subuv(np.array(VT2)[np.array(FTo)]).reshape(-1,2);px_=np.clip((uv[:,0]*R).astype(int),0,R-1);py=np.clip(((1-uv[:,1])*R).astype(int),0,R-1);dv=low[py,px_];ds=np.zeros(len(O_));cn=np.zeros(len(O_));np.add.at(ds,G_.ravel(),dv);np.add.at(cn,G_.ravel(),1);ds/=np.maximum(cn,1)
nq0=len(V_)+len(F4o);e_=np.sort(np.stack([F4o,np.roll(F4o,-1,1)],-1).reshape(-1,2),1);_,fi=np.unique(e_,axis=0,return_index=True);ds=np.concatenate([ds[:nq0],ds[nq0:][np.argsort(fi)]]) # arestas na ordem do body.js
out=dict(bones=body['bones'],v=V_.round(5).ravel().tolist(),f=Fo,w=w,vt=np.array(VT2).round(5).ravel().tolist(),ft=FTo,disp=(ds*1e5).round().astype(int).tolist())
json.dump(out,open('/home/claude/gen/src/body.json','w'),separators=(',',':'));print(len(order),len(Fo),len(O_),V_.min(0),V_.max(0))
