// Life+ service worker (versão ffb6f33f02): o app abre sem internet; a IA e a conta continuam precisando de rede.
const V='lifeplus-ffb6f33f02',APP=['./index.html','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png','./fb/firebase-app-compat.js','./fb/firebase-auth-compat.js','./fb/firebase-firestore-compat.js','./widgets/agua-192.png','./widgets/agua-96.png','./widgets/agua.webmanifest','./widgets/c1-192.png','./widgets/c1.webmanifest','./widgets/c2-192.png','./widgets/c2.webmanifest','./widgets/c3-192.png','./widgets/c3.webmanifest','./widgets/c4-192.png','./widgets/c4.webmanifest','./widgets/c5-192.png','./widgets/c5.webmanifest','./widgets/c6-192.png','./widgets/c6.webmanifest','./widgets/comida-192.png','./widgets/comida.webmanifest','./widgets/dia-192.png','./widgets/dia-96.png','./widgets/dia.webmanifest','./widgets/fin-192.png','./widgets/fin.webmanifest','./widgets/foco-192.png','./widgets/foco.webmanifest','./widgets/gasto-192.png','./widgets/gasto-96.png','./widgets/gasto.webmanifest','./widgets/habitos-192.png','./widgets/habitos.webmanifest','./widgets/nota-192.png','./widgets/nota.webmanifest','./widgets/tarefas-192.png','./widgets/tarefas-96.png','./widgets/tarefas.webmanifest','./widgets/treino-192.png','./widgets/treino.webmanifest'];
// ESP: quanto esperar pela rede (ms); MUDO: silêncio de toda a rede que encerra os pedidos (presos, impediriam a versão nova de assumir); ULT: quando chegou o último pedaço; PED: pedidos em andamento; PAG: os endereços do app; AT: troca dos arquivos guardados em andamento
const ESP=2200,MUDO=15000,PED=new Set(),IDX='./index.html',PAG=['./',IDX].map(u=>new URL(u,location).pathname),tempo=ms=>new Promise(ok=>setTimeout(ok,ms));let AT=null,ULT=0;
self.addEventListener('install',e=>{e.waitUntil(/* resto de uma tentativa que falhou: sai, para esta versão nascer de novo como a mais nova */caches.match(IDX,{cacheName:V}).catch(()=>{}).then(k=>k||caches.delete(V)).then(()=>caches.open(V)).then(c=>baixa(c,APP)).then(()=>caches.match(IDX,{cacheName:V})).then(k=>{if(!k)throw Error('sem cópia');return self.skipWaiting()}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(K=>{/* na ordem em que nasceram: depois do próprio vem uma versão mais nova, talvez ainda instalando */const i=K.indexOf(V);return Promise.all(K.filter((k,j)=>k.startsWith('lifeplus-')&&j<i||k==='lp-mov-1'||k==='lp-mov-2').map(k=>caches.delete(k)))}).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 // página do app: rede primeiro, para receber as atualizações; se ela não chega inteira em ESP, falha ou não é o app (erro, aviso da rede, página cortada), a cópia guardada (a rede continua por trás, para a próxima vez)
 if(r.mode==='navigate'){if(!PAG.includes(u.pathname))return;for(const o of PED)if(o.k&&Date.now()-o.t>ESP)o.a.abort();/* um pedido mudo de antes seguraria este *//* pela URL (?convite, ?w= e ?mode= vão juntos): pedido de página não aceita opções em todo navegador. no-cache: confere com o servidor, senão a página velha volta por 10 min depois de publicar */const o=pega(r.url,{cache:'no-cache',redirect:'manual'}),t=o.p.then(async({x,b})=>{const s=x.ok?await b.text():'';return{x,s:ehApp(s)?s:''}});e.waitUntil(t.then(({s})=>s&&(AT=guarda(s))).catch(()=>{}).then(()=>{AT=null}));
  e.respondWith(caches.match(IDX,{cacheName:V}).then(k=>k||caches.match(IDX)).catch(()=>{}).then(k=>(o.k=!!k)?Promise.race([t.then(({x,s})=>s||x.type==='opaqueredirect'?x:k,()=>k),tempo(ESP).then(()=>k)]):t.then(({x})=>x)));return}
 // vídeos dos exercícios: guardados na primeira vez (cache próprio, que continua entre versões); o iPhone pede o vídeo em pedaços (Range)
 if(u.origin===location.origin&&/\/mov\//.test(u.pathname)){e.respondWith(mov(r));return}
 if(u.origin===location.origin){e.respondWith((AT&&/\/fb\//.test(u.pathname)?Promise.race([AT.catch(()=>{}),tempo(ESP)]):Promise.resolve()).then(()=>caches.match(r)).then(x=>x||pega(r).p.then(({x:y})=>{if(y.ok&&/\/widgets\//.test(u.pathname)){const z=y.clone();caches.open(V).then(c=>c.put(r,z))}return y})));return}
 // fontes do Google: a guardada na hora, atualizada por trás
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){e.respondWith(caches.open(V).then(c=>c.match(r).then(x=>{const n=fetch(r).then(y=>{if(y.ok||y.type==='opaque')c.put(r,y.clone());return y}).catch(()=>x);return x||n})))}
 // o resto (IA, conta) vai direto à rede, sem guardar nada
});

// busca inteira (x: resposta; b: conteúdo), encerrada se a rede ficar MUDO ms sem mandar nada, nem deste nem de outro pedido (numa rede lenta, um arquivo espera a vez na fila)
function pega(r,op){const a=new AbortController(),o={a,t:0,k:false};const vivo=()=>{o.t=ULT=Date.now()},h=setInterval(()=>{if(Date.now()-ULT>MUDO)a.abort()},1000);vivo();PED.add(o);
 o.p=(async()=>{try{const x=await fetch(r,{...op,signal:a.signal}),P=[];vivo();if(x.ok&&x.body)for(const l=x.clone().body.getReader();;){const c=await l.read();if(c.done)break;vivo();P.push(c.value)}return{x,b:new Blob(P,{type:x.headers.get('Content-Type')||''})}}finally{clearInterval(h);PED.delete(o)}})();return o}

// é o app, e inteiro: tem a versão e termina como o index.html termina
const ehApp=t=>t.includes('const APPV=')&&/(-->|<\/html>)$/.test(t.trimEnd().slice(-7));

// baixa todos e só então grava, a página por último: com ela lá, a cópia está completa
async function baixa(c,L){const N=await Promise.all(L.map(async u=>{const{x,b}=await pega(u,{cache:'no-cache'}).p;if(!x.ok||u===IDX&&!ehApp(await b.text()))throw Error(u);return[u,b]}));
 for(const[u,b]of N.sort((a,b)=>(a[0]===IDX)-(b[0]===IDX)))await c.put(u,new Response(b,{headers:{'Content-Type':b.type}}))}

// guarda a página que veio da rede. Mudou? Baixa também os arquivos de fb/ e grava a página por último: se algo falhar, a página guardada continua a de antes. Sem cópia ("Atualizar agora" apagou), guarda o app inteiro de novo
async function guarda(t){
 // um sw.js mais novo já guardou a versão dele: este não mexe mais. Sem a página, e sem ninguém instalando, é resto de instalação que falhou: sai
 const K=await caches.keys(),N=K.slice(K.indexOf(V)+1).filter(k=>k.startsWith('lifeplus-')),g=self.registration;for(const k of N)if(await caches.match(IDX,{cacheName:k}))return;
 if(!g.installing&&!g.waiting)await Promise.all(N.map(k=>caches.delete(k)));
 const c=await caches.open(V),a=await c.match(IDX);if(a&&await a.text()===t)return;const pag=()=>c.put(IDX,new Response(t,{headers:{'Content-Type':'text/html; charset=utf-8'}}));if(!a)await pag();
 await baixa(c,APP.filter(u=>a?u.startsWith('./fb/'):u!==IDX));if(a)await pag()}

async function mov(r){const c=await caches.open('lp-mov-3');let x=await c.match(r.url);if(!x){const y=(await pega(r.url,{cache:'no-cache'}).p).x;if(y.status!==200)return y;try{await c.put(r.url,y.clone())}catch(e){}x=y}
 const g=/bytes=(\d*)-(\d*)/.exec(r.headers.get('range')||'');if(!g||!(g[1]||g[2]))return x;
 const b=await x.arrayBuffer(),n=b.byteLength,s=g[1]?+g[1]:Math.max(0,n-g[2]),z=g[1]&&g[2]?Math.min(+g[2],n-1):n-1;
 if(s>z)return new Response(null,{status:416,headers:{'Content-Range':`bytes */${n}`}});
 return new Response(b.slice(s,z+1),{status:206,headers:{'Content-Type':x.headers.get('Content-Type')||'video/mp4','Content-Range':`bytes ${s}-${z}/${n}`,'Content-Length':String(z-s+1),'Accept-Ranges':'bytes'}})}

// toque na notificação de hábito: abre (ou traz para a frente) o widget de hábitos
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L){if(c.url===u&&'focus' in c)return c.focus()}return clients.openWindow(u)}))});

// outra pessoa vai usar este aparelho: recarrega as outras abas e widgets (uma versão antiga aberta regravaria os dados da pessoa anterior). Responde quantas não recarregaram
self.addEventListener('message',e=>{if(e.data!=='outras-abas')return;const p=e.ports[0],eu=e.source&&e.source.id;e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>Promise.all(L.filter(c=>c.id!==eu).map(c=>c.navigate(c.url).then(()=>0,()=>1)))).then(R=>p&&p.postMessage(R.reduce((a,b)=>a+b,0)),()=>p&&p.postMessage(1)))});
