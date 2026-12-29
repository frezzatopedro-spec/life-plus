import cv2,glob,os,json
R=json.load(open('red.json')) if os.path.exists('red.json') else {}
for f in glob.glob('out/*.mp4'):
  s=os.path.basename(f)[:-4]
  if s in R or '.tmp' in f: continue
  v=cv2.VideoCapture(f);n=int(v.get(7));m=[]
  i=0
  while 1:
    ok,x=v.read()
    if not ok:break
    if i%12==0:
      x=x.astype(int);b,g,r=x[...,0],x[...,1],x[...,2];m.append([int(((r-g>90)).sum()),int(((r-g>25)).sum())])
    i+=1
  R[s]=[max(a[0] for a in m),max(a[1] for a in m),n]
json.dump(R,open('red.json','w'))
L=sorted(R,key=lambda s:R[s][1])
for s in L[:40]:print(s,R[s])
