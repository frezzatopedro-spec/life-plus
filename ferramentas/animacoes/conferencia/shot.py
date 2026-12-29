# shot.py saida.jpg largura slug@frac[@az,el,d,ax,ay,az] ... -> quadros lado a lado
import sys,json,time,base64,io,subprocess,random
from PIL import Image,ImageDraw
from playwright.sync_api import sync_playwright
out,w=sys.argv[1],int(sys.argv[2]);port=random.randint(9100,9900)
srv=subprocess.Popen(['python3','-m','http.server',str(port),'-d','/home/claude/gen'],stdout=-3,stderr=-3);time.sleep(.6)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':w+20,'height':w+20});er=[]
  pg.on('console',lambda m:er.append(m.text[:300]) if m.type=='error' else None);pg.on('pageerror',lambda e:er.append(str(e)[:400]))
  pg.goto(f'http://localhost:{port}/index.html?w={w}&sm=1024');pg.wait_for_function('window.ready',timeout=60000)
  im=[]
  for a in sys.argv[3:]:
   q=a.split('@');v=None
   if len(q)>2:
    n=[float(x) for x in q[2].split(',')];v={'az':n[0],'el':n[1]}
    if len(n)>2:v['d']=n[2]
    if len(n)>3:v['at']=n[3:6]
   u=pg.evaluate("""async([s,f,v])=>{const m=await import('/src/all.js');const k=Object.keys(m.EX).find(k=>k==s||m.EX[k].name==s||m.EX[k].pt==s);if(!k)throw s;load(k);const p=plan(),t=p.t[p.seq[Math.min(p.seq.length-1,Math.floor(f*p.seq.length))]];draw(t,v);return document.querySelector('canvas').toDataURL('image/jpeg',.93)}""",[q[0],float(q[1]) if len(q)>1 else 0,v])
   i=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1])));ImageDraw.Draw(i).text((4,4),q[0][:40]+' '+(q[1] if len(q)>1 else ''),fill='blue');im.append(i)
  c=min(len(im),max(1,1800//w));r=(len(im)+c-1)//c;I=Image.new('RGB',(c*w,r*w),'white')
  for i,x in enumerate(im):I.paste(x,(i%c*w,i//c*w))
  I.save(out,quality=92);print(I.size,er[:3]);b.close()
finally: srv.kill()
