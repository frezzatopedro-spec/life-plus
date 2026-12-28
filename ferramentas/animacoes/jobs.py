import json,subprocess,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8929','-d','/home/claude/gen'],stdout=-3,stderr=-3);time.sleep(.6)
with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page();pg.goto('http://localhost:8929/index.html?w=100&sm=256');pg.wait_for_function('window.ready')
  L=pg.evaluate("import('/src/all.js').then(m=>Object.entries(m.EX).map(([k,e])=>[k,e.name,e.times?e.times.length:Math.round((e.duration||0)*30),e.pt||'',e.s?(e.s.alt?((e.times.length-1)>>1):e.s.loop?0:e.times.length-1):Math.round((e.duration||0)*30*.45)]))");b.close()
srv.kill()
v=json.load(open('/home/claude/w/v3.json'));ids=set(v.values());M={n['id']:a for a,n in json.load(open('/home/claude/gen/src/names.json')).items()}
J=[];se=set()
for k,n,q,pt,pk in L:
  if (pt and n in M) or (not pt and n in ids):
    assert n not in se,n;se.add(n);J.append([k,n,pk,bool(pt)])
print(len(J),'faltam',(ids|set(M))-se,'quadros',sum(q for k,n,q,pt,pk in L if n in se))
J=[j for j in J if j[3]];json.dump(J,open('/home/claude/w/jobs.json','w'))
