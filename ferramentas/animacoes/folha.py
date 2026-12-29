# folha: cada exercício em 2-3 momentos
import sys,json,time,base64,io,subprocess
from PIL import Image,ImageDraw,ImageFont
from playwright.sync_api import sync_playwright
port=int(sys.argv[1]);out=sys.argv[2];pat=sys.argv[3:]
srv=subprocess.Popen(['python3','-m','http.server',str(port),'-d','/home/claude/gen'],stdout=-3,stderr=-3);time.sleep(.8)
f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',11)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':200,'height':200});er=[]
  pg.on('console',lambda m:er.append(m.text[:300]) if m.type=='error' else None);pg.on('pageerror',lambda e:er.append(str(e)[:400]))
  pg.goto(f'http://localhost:{port}/index.html?w=180&sm=512')
  try: pg.wait_for_function('window.ready',timeout=60000)
  except Exception: print('ERRO',er);sys.exit(1)
  G=pg.evaluate("import('/src/gen.js').then(m=>[Object.entries(m.GEN).map(([k,v])=>[k,v.pt,!!v.alt||!!v.s?.alt]),[...m.missing]])")
  L=[x for x in G[0] if not pat or any(q in x[0] or q==x[1] for q in pat)]
  if pat and pat[0]=='@orig':
   E=json.load(open('/home/claude/w/v3.json'));G2=dict(pg.evaluate("import('/src/all.js').then(m=>Object.entries(m.EX).filter(([k,e])=>!e.s).map(([k,e])=>[e.name,k]))"));L=[[G2[v],k,False] for k,v in E.items() if v in G2];print(len(L),'faltam',[v for v in E.values() if v not in G2][:5])
  elif pat and pat[0].startswith('@'):
   import re as _r;t=open('/home/claude/gen/src/'+pat[0][1:]+'.js').read();L=[x for x in G[0] if "'"+x[1]+"'" in t];print(len(L),'faltam',len(G[1]))
  W=5;C=184;im=[];mid=out.endswith('M')
  per=40
  for s in range(0,len(L),per):
   part=L[s:s+per];rows=(len(part)+W-1)//W;I=Image.new('RGB',(W*(C*2+4),rows*(C+14)),'#ccc');d=ImageDraw.Draw(I)
   for i,(kk,pt,al) in enumerate(part):
    X=i%W*(C*2+4);Y=i//W*(C+14)
    try:
     t=pg.evaluate("k=>{load(k);const q=plan().t;return[q[0],q[plan().seq?Math.min(q.length-1,K.cur().s?.alt?q.length>>1:K.cur().s?.loop?q.length>>1:q.length-1):0]]}",kk)
     if not pg.evaluate('!!K.cur().s'): t=pg.evaluate('()=>[0,K.cur().duration*.46]')
     if mid: t=pg.evaluate("()=>{const q=plan().t;if(!K.cur().s)return[q[Math.floor(q.length*.2)],q[Math.floor(q.length*.75)]];const n=K.cur().s?.alt?q.length>>1:q.length;return[q[Math.floor(n*.38)],q[Math.floor(n*.62)]]}")
     nf=[]
     for j,x in enumerate(t):
      r=pg.evaluate("t=>{const i=draw(t);return[Object.fromEntries(Object.entries(i).filter(([k,v])=>(k.startsWith('ar')||k.startsWith('lg'))&&v>.012)),document.querySelector('canvas').toDataURL('image/jpeg',.9)]}",x)
      I.paste(Image.open(io.BytesIO(base64.b64decode(r[1].split(',')[1]))),(X+j*C,Y));nf.append(r[0])
     bad={k:v for q in nf for k,v in q.items()}
     d.text((X+3,Y+181),(pt[:44]+(' !'+','.join(f'{k}{v:.2f}' for k,v in bad.items()) if bad else '')),fill='#a00' if bad else 'black',font=f)
    except Exception as e: d.text((X+3,Y+80),'ERR '+pt[:40],fill='red',font=f);print(pt,str(e)[:300])
   I.save(f'{out}_{s//per}.jpg',quality=88);print(I.size)
  print(er[:5]);b.close()
finally: srv.kill()
