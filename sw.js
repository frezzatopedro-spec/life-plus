// Life+ service worker (versão b6240cc9df): o app abre sem internet; a IA e a conta continuam precisando de rede.
const V='lifeplus-b6240cc9df',APP=['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png','./fb/firebase-app-compat.js','./fb/firebase-auth-compat.js','./fb/firebase-firestore-compat.js','./widgets/agua-192.png','./widgets/agua-96.png','./widgets/agua.webmanifest','./widgets/c1-192.png','./widgets/c1.webmanifest','./widgets/c2-192.png','./widgets/c2.webmanifest','./widgets/c3-192.png','./widgets/c3.webmanifest','./widgets/c4-192.png','./widgets/c4.webmanifest','./widgets/c5-192.png','./widgets/c5.webmanifest','./widgets/c6-192.png','./widgets/c6.webmanifest','./widgets/comida-192.png','./widgets/comida.webmanifest','./widgets/dia-192.png','./widgets/dia-96.png','./widgets/dia.webmanifest','./widgets/fin-192.png','./widgets/fin.webmanifest','./widgets/foco-192.png','./widgets/foco.webmanifest','./widgets/gasto-192.png','./widgets/gasto-96.png','./widgets/gasto.webmanifest','./widgets/habitos-192.png','./widgets/habitos.webmanifest','./widgets/nota-192.png','./widgets/nota.webmanifest','./widgets/tarefas-192.png','./widgets/tarefas-96.png','./widgets/tarefas.webmanifest','./widgets/treino-192.png','./widgets/treino.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(APP)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k.startsWith('lifeplus-')&&k!==V||k==='lp-mov-1'||k==='lp-mov-2').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 // página: rede primeiro (recebe atualizações); sem internet, a cópia guardada
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put('./index.html',y))}return x}).catch(()=>caches.match('./index.html')));return}
 // vídeos dos exercícios: guardados na primeira vez (cache próprio, que continua entre versões); o iPhone pede o vídeo em pedaços (Range)
 if(u.origin===location.origin&&/\/mov\//.test(u.pathname)){e.respondWith(mov(r));return}
 if(u.origin===location.origin){e.respondWith(caches.match(r).then(x=>x||fetch(r).then(y=>{if(y.ok&&/\/widgets\//.test(u.pathname)){const z=y.clone();caches.open(V).then(c=>c.put(r,z))}return y})));return}
 // fontes do Google: a guardada na hora, atualizada por trás
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){e.respondWith(caches.open(V).then(c=>c.match(r).then(x=>{const n=fetch(r).then(y=>{if(y.ok||y.type==='opaque')c.put(r,y.clone());return y}).catch(()=>x);return x||n})))}
 // o resto (IA, conta) vai direto à rede, sem guardar nada
});

async function mov(r){const c=await caches.open('lp-mov-3');let x=await c.match(r.url);if(!x){const y=await fetch(r.url,{cache:'no-cache'});if(y.status!==200)return y;try{await c.put(r.url,y.clone())}catch(e){}x=y}
 const g=/bytes=(\d*)-(\d*)/.exec(r.headers.get('range')||'');if(!g||!(g[1]||g[2]))return x;
 const b=await x.arrayBuffer(),n=b.byteLength,s=g[1]?+g[1]:Math.max(0,n-g[2]),z=g[1]&&g[2]?Math.min(+g[2],n-1):n-1;
 if(s>z)return new Response(null,{status:416,headers:{'Content-Range':`bytes */${n}`}});
 return new Response(b.slice(s,z+1),{status:206,headers:{'Content-Type':x.headers.get('Content-Type')||'video/mp4','Content-Range':`bytes ${s}-${z}/${n}`,'Content-Length':String(z-s+1),'Accept-Ranges':'bytes'}})}

// toque na notificação de hábito: abre (ou traz para a frente) o widget de hábitos
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L){if(c.url===u&&'focus' in c)return c.focus()}return clients.openWindow(u)}))});

// outra pessoa vai usar este aparelho: recarrega as outras abas e widgets (uma versão antiga aberta regravaria os dados da pessoa anterior). Responde quantas não recarregaram
self.addEventListener('message',e=>{if(e.data!=='outras-abas')return;const p=e.ports[0],eu=e.source&&e.source.id;e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>Promise.all(L.filter(c=>c.id!==eu).map(c=>c.navigate(c.url).then(()=>0,()=>1)))).then(R=>p&&p.postMessage(R.reduce((a,b)=>a+b,0)),()=>p&&p.postMessage(1)))});
