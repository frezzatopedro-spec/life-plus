// Life+ service worker (versão 0ae8864da6): o app abre sem internet; a IA e a conta continuam precisando de rede.
const V='lifeplus-0ae8864da6',APP=['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png','./fb/firebase-app-compat.js','./fb/firebase-auth-compat.js','./fb/firebase-firestore-compat.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(APP)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k.startsWith('lifeplus-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 // página: rede primeiro (recebe atualizações); sem internet, a cópia guardada
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put('./index.html',y))}return x}).catch(()=>caches.match('./index.html')));return}
 if(u.origin===location.origin){e.respondWith(caches.match(r).then(x=>x||fetch(r)));return}
 // fontes do Google: a guardada na hora, atualizada por trás
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){e.respondWith(caches.open(V).then(c=>c.match(r).then(x=>{const n=fetch(r).then(y=>{if(y.ok||y.type==='opaque')c.put(r,y.clone());return y}).catch(()=>x);return x||n})))}
 // o resto (IA, conta) vai direto à rede, sem guardar nada
});
