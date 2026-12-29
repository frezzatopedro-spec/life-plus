# posições das articulações (24 quadros) de todos: probe2_{part}.json   uso: probe2.py parte n [slugs]
import json,subprocess,time,sys,random
from playwright.sync_api import sync_playwright
part,n=int(sys.argv[1]),int(sys.argv[2]);only=sys.argv[3:];port=random.randint(9100,9900)
srv=subprocess.Popen(['python3','-m','http.server',str(port),'-d','/home/claude/gen'],stdout=-3,stderr=-3);time.sleep(.6)
JS=r"""async([k])=>{load(k);const o=K.cur(),B=K.body,pl=plan(),T=pl.t,sq=pl.seq;const J=['root','spine05','spine03','spine01','neck01','head','upperarm01.L','upperarm01.R','lowerarm01.L','lowerarm01.R','wrist.L','wrist.R','finger3-1.L','finger3-1.R','upperleg01.L','upperleg01.R','lowerleg01.L','lowerleg01.R','foot.L','foot.R','toe3-1.L','toe3-1.R'];
 const N=sq.length,F=[];for(let i=0;i<24;i++){const q=sq[Math.floor(i*N/24)];const inf=o.pose(B,T[q],o.props)||{};const V=(q,a)=>{const v=K.THREE?new K.THREE.Vector3(...a):B.p[0].clone().set(...a);v.applyQuaternion(q);return[v.x,v.y,v.z].map(x=>+x.toFixed(3))};
  F.push({p:J.map(n=>{const p=B.p[B.ix[n]];return[+p.x.toFixed(3),+p.y.toFixed(3),+p.z.toFixed(3)]}),up:['root','spine01','head','foot.L','foot.R'].map(n=>V(B.q[B.ix[n]],[0,1,0])),fw:['root','spine01','foot.L','foot.R'].map(n=>V(B.q[B.ix[n]],[0,0,1])),fl:B.floor})}
 return{name:o.name,F}}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':120,'height':120})
  pg.goto(f'http://localhost:{port}/index.html?w=100&sm=256');pg.wait_for_function('window.ready',timeout=60000)
  E=json.load(open('v3.json'));inv={v:k for k,v in E.items()}
  L=pg.evaluate("import('/src/all.js').then(m=>Object.entries(m.EX).map(([k,e])=>[k,e.name,e.pt||'',e.s?.only||'',!!e.s?.alt]))");L=[x for x in L if x[2] or x[1] in inv]
  if only:L=[x for x in L if x[1] in only]
  L=L[part::n];out={}
  for k,nm,pt,on,al in L:
   try:r=pg.evaluate(JS,[k]);r['pt']=pt or inv[nm];r['only']=on;r['alt']=al;out[nm]=r
   except Exception as e:out[nm]={'err':str(e)[:300]}
  json.dump(out,open(f'probe2_{part}{"x" if only else ""}.json','w'));print(part,len(out),[k for k,v in out.items() if 'err' in v][:5]);b.close()
finally:srv.kill()
