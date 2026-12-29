import json,subprocess,time,random,sys
from playwright.sync_api import sync_playwright
A={**json.load(open('audit0.json')),**json.load(open('audit1.json'))};L=[k for k,v in A.items() if 'err' not in v and max(v['red'])<60]
if len(sys.argv)>1:L=sys.argv[1:]
C=json.load(open('/home/claude/gen/src/cam.json'));port=random.randint(9100,9900)
srv=subprocess.Popen(['python3','-m','http.server',str(port),'-d','/home/claude/gen'],stdout=-3,stderr=-3);time.sleep(.6)
JS="""async(n)=>{const m=await import('/src/all.js'),kit=await import('/src/kit.js');const k=Object.keys(m.EX).find(k=>m.EX[k].name==n&&(k!='rest'));load(k);const o=K.cur(),pl=plan(),T=pl.t,sq=pl.seq,cv=document.querySelector('canvas');const c2=document.createElement('canvas');c2.width=c2.height=cv.width;const x=c2.getContext('2d',{willReadFrequently:true});const a0=o.camera.az,out=[];
 const st=o.s?1:0;for(const az of[a0,a0-35,a0+35,-a0,180-a0,a0-180,a0+90,a0-90,a0+65]){let r=0,body=0;for(const f of[.05,.36,.2]){draw(T[sq[Math.floor(f*sq.length)]],{az});x.drawImage(cv,0,0);const W=cv.width,d=x.getImageData(0,0,W,W).data;for(let i=0;i<W*W;i++){const a=d[i*4],b=d[i*4+1],g=d[i*4+2];if(a-b>38&&a-g>38)r++;}}out.push([az,r])}return out}"""
with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':200,'height':200});pg.goto(f'http://localhost:{port}/index.html?w=160&sm=256');pg.wait_for_function('window.ready',timeout=60000)
  for n in L:
    r=pg.evaluate(JS,n);b0=r[0][1];mx=max(x[1] for x in r)
    # o mais perto do ângulo original que mostre pelo menos 75% do melhor
    if mx>max(1.6*b0,60):
      best=next(x for x in r if x[1]>=.75*mx);C[n]=round((best[0]+180)%360-180,1);print(n,r[0],'->',best)
  b.close()
srv.kill();json.dump(C,open('/home/claude/gen/src/cam.json','w'),indent=0)
