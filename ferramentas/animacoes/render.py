import sys,json,time,base64,subprocess,os,io
import numpy as np,cv2
from playwright.sync_api import sync_playwright
part,n,out=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];lim=float(sys.argv[4]);only=sys.argv[5:]
port=8930+part;srv=subprocess.Popen(['python3','-m','http.server',str(port),'-d','/home/claude/gen'],stdout=-3,stderr=-3);time.sleep(.6);T0=time.time()
os.makedirs(out,exist_ok=True)
jobs=json.load(open('/home/claude/w/jobs.json'))
if only: jobs=[j for j in jobs if j[1] in only]
def enc(id,F,seq,pk):
  p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','540x540','-r','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','24','-pix_fmt','yuv420p','-movflags','+faststart',f'{out}/{id}.tmp.mp4'],stdin=subprocess.PIPE)
  for i in seq:p.stdin.write(F[i])
  p.stdin.close();assert p.wait()==0
  im=np.frombuffer(F[pk],np.uint8).reshape(540,540,3);cv2.imwrite(f'{out}/{id}.webp',cv2.cvtColor(cv2.resize(im,(320,320),interpolation=cv2.INTER_AREA),cv2.COLOR_RGB2BGR),[cv2.IMWRITE_WEBP_QUALITY,82]);os.rename(f'{out}/{id}.tmp.mp4',f'{out}/{id}.mp4')
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':560,'height':560})
  er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.on('console',lambda m:er.append(m.text[:200]) if m.type=='error' else None)
  pg.goto(f'http://localhost:{port}/index.html?w=540&sm=512');pg.wait_for_function('window.ready',timeout=60000)
  done=0;fr=0
  while time.time()-T0<lim:
   J=None
   for j in jobs:
    if os.path.exists(f'{out}/{j[1]}.mp4'):continue
    try: os.close(os.open(f'{out}/{j[1]}.lock',os.O_CREAT|os.O_EXCL))
    except FileExistsError: continue
    J=j;break
   if not J:break
   pl=pg.evaluate("k=>{load(k);return plan()}",J[0]);F=[]
   for i in range(0,len(pl['t']),12):
    for u in pg.evaluate("a=>a.map(t=>{draw(t);return document.querySelector('canvas').toDataURL('image/jpeg',.95).slice(23)})",pl['t'][i:i+12]):
     F.append(cv2.cvtColor(cv2.imdecode(np.frombuffer(base64.b64decode(u),np.uint8),1),cv2.COLOR_BGR2RGB).tobytes())
   enc(J[1],F,pl['seq'],J[2]);os.remove(f'{out}/{J[1]}.lock');done+=1;fr+=len(F)
  print(part,'feitos',done,'quadros',fr,'s',round(time.time()-T0),er[:3]);b.close()
finally: srv.kill()
