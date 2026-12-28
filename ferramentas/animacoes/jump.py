import subprocess,time,json,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8927','-d','/home/claude/gen'],stdout=-3,stderr=-3);time.sleep(.6)
JS="""ks=>ks.map(k=>{load(k);if(!K.cur().s)return[k,K.cur().pt,[0],[0]];const b=K.body,c=K.cur(),t=c.times,N=['wrist.L','wrist.R','lowerarm01.L','lowerarm01.R','lowerleg01.L','lowerleg01.R','foot.L','foot.R','head'],I=N.map(n=>b.ix[n]);let pv,m=[0,''],r=[0,''],low=9,ln='';const seq=c.s.loop?[...t,t[0]]:c.s.alt?[...t.slice(0,(t.length+1)/2)]:t;const st=[];
for(const x of seq){c.pose(b,x,c.props);const P=I.map(i=>b.p[i].clone()),Q=I.map(i=>b.q[i].clone());let nan=P.some(p=>isNaN(p.x));if(nan)return[k,c.pt,'NaN'];
 if(pv){P.forEach((p,i)=>{const d=p.distanceTo(pv.P[i]);if(d>m[0])m=[d,N[i],x];const a=Q[i].angleTo(pv.Q[i])*57.3;if(a>r[0])r=[a,N[i],x]})}pv={P,Q}}
return[k,c.pt,m,r]})"""
with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page();pg.goto('http://localhost:8927/index.html?w=60&sm=64');pg.wait_for_function('window.ready')
  J=[j[0] for j in json.load(open('jobs.json'))];
  if len(sys.argv)>1:J=[j for j in J if j in sys.argv[1:]]
  R=[]
  for i in range(0,len(J),30):R+=pg.evaluate(JS,J[i:i+30])
  b.close()
srv.kill()
json.dump(R,open('jump.json','w'))
print([r[1] for r in R if r[2]=='NaN']);R=[r for r in R if r[2]!='NaN']
print('salto');[print(' ',r[1],round(r[2][0],3),*r[2][1:]) for r in sorted(R,key=lambda r:-r[2][0]) if r[2][0]>.16]
print('giro');[print(' ',r[1],round(r[3][0]),*r[3][1:]) for r in sorted(R,key=lambda r:-r[3][0]) if r[3][0]>40]
