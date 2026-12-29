# audit.py [nomes...] -> audit.json: alcance, vermelho visível, borda, tranco, parado (todos os exercícios)
import sys,json,time,subprocess,random
from playwright.sync_api import sync_playwright
part,n=int(sys.argv[1]),int(sys.argv[2]);only=sys.argv[3:];port=random.randint(9100,9900)
srv=subprocess.Popen(['python3','-m','http.server',str(port),'-d','/home/claude/gen'],stdout=-3,stderr=-3);time.sleep(.6)
JS=r"""async([k])=>{load(k);const o=K.cur(),B=K.body,pl=plan(),T=pl.t,sq=pl.seq;const J=['wrist.L','wrist.R','lowerarm01.L','lowerarm01.R','foot.L','foot.R','lowerleg01.L','lowerleg01.R','head','spine01','upperarm01.L','upperarm01.R'],Qn=['wrist.L','wrist.R','lowerarm02.L','lowerarm02.R','upperarm02.L','upperarm02.R','lowerleg02.L','lowerleg02.R','upperleg02.L','upperleg02.R','foot.L','foot.R','spine02','head'];
 const fr=T.map(t=>{const i=o.pose(B,t,o.props)||{};const s={};for(const[a,v]of Object.entries(i))if(typeof v=='number'&&/^(ar|lg)/.test(a))s[a]=v;return{p:J.map(n=>B.p[B.ix[n]].clone()),q:Qn.map(n=>B.q[B.ix[n]].clone()),s}});
 const R={};for(const f of fr)for(const[a,v]of Object.entries(f.s))R[a]=Math.max(R[a]||0,v);
 // tranco: aceleração angular/linear entre quadros vizinhos da sequência
 let jp=[0,''],jq=[0,''],mv=0,ma=0;const n=sq.length;const loop=!!o.s?.loop;
 for(let i=0;i<n;i++){const a=fr[sq[i]],b=fr[sq[(i+1)%n]],c=fr[sq[(i+2)%n]];if(a===b&&b===c)continue;
  J.forEach((nm,j)=>{const v1=b.p[j].clone().sub(a.p[j]),v2=c.p[j].clone().sub(b.p[j]),ac=v2.sub(v1).length();mv=Math.max(mv,v1.length());if(ac>jp[0])jp=[ac,nm+'@'+i]});
  Qn.forEach((nm,j)=>{const w1=a.q[j].angleTo(b.q[j])*57.3,w2=b.q[j].angleTo(c.q[j])*57.3;ma=Math.max(ma,w1);if(Math.abs(w2-w1)>jq[0])jq=[Math.abs(w2-w1),nm+'@'+i]})}
 // imagem
 const cv=document.querySelector('canvas'),c2=window.__c||(window.__c=document.createElement('canvas'));c2.width=c2.height=cv.width;const x=c2.getContext('2d',{willReadFrequently:true});const red=[],bd=[];
 for(const f of [0,.17,.34,.6]){draw(T[sq[Math.floor(f*n)]]);x.drawImage(cv,0,0);const W=cv.width,d=x.getImageData(0,0,W,W).data;let r=0,e=0;for(let i=0;i<W*W;i++){const a=d[i*4],b=d[i*4+1],g=d[i*4+2];if(a-b>38&&a-g>38)r++;const X=i%W,Y=(i/W)|0;if((X<1||Y<1||X>W-2||Y>W-2)&&a<205)e++}red.push(r);bd.push(e)}
 return{name:o.name,pt:o.pt||'',R,jp,jq,mv,ma,red,bd,n}}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':200,'height':200})
  pg.goto(f'http://localhost:{port}/index.html?w=160&sm=256');pg.wait_for_function('window.ready',timeout=60000)
  E=json.load(open('v3.json'));inv={v:k for k,v in E.items()}
  L=pg.evaluate("import('/src/all.js').then(m=>Object.entries(m.EX).map(([k,e])=>[k,e.name,e.pt||'']))");L=[x for x in L if x[2] or x[1] in inv]
  if only:L=[x for x in L if any(q==x[1] or (q.startswith('~') and q[1:] in x[1]) for q in only)]
  L=L[part::n];out={}
  for k,nm,pt in L:
   try:r=pg.evaluate(JS,[k]);r['pt']=pt or inv[nm];out[nm]=r
   except Exception as e:out[nm]={'err':str(e)[:300]}
  json.dump(out,open(f'audit{part}.json','w'),ensure_ascii=False);print(part,len(out));b.close()
finally:srv.kill()
