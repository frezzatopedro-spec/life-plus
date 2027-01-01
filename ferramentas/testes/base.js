// Base dos testes: servidor local, navegador e dados de exemplo.
// Usa o Playwright já instalado na máquina (não precisa de package.json).
'use strict';
const http=require('http'),fs=require('fs'),path=require('path');
const RAIZ=path.resolve(__dirname,'../..');
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.mp4':'video/mp4'};

function servidor(){return new Promise(ok=>{const s=http.createServer((q,r)=>{
  const u=decodeURIComponent(new URL(q.url,'http://x').pathname),f=path.join(RAIZ,u.endsWith('/')?u+'index.html':u);
  if(!f.startsWith(RAIZ)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
  r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
  s.listen(0,'127.0.0.1',()=>ok({url:`http://localhost:${s.address().port}/`,fecha:()=>s.close()}))})}

// Abre o app com os dados pedidos. dados: 'demo' (exemplo do app), 'vazio' (pessoa nova, sem dados), 'novo' (primeira abertura, depois de ver o tutorial), 'tutorial' (a primeira abertura de todas) ou um objeto S.
// ua: navegador simulado; app: true = aberto pelo ícone da tela inicial.
// A rede externa é bloqueada: o teste não depende de internet nem fala com serviços de verdade.
// letra: true = só a letra do app (Google Fonts) passa, guardada na memória para as próximas telas; sem rede, vale a reserva do sistema. Sem isto, toda foto sai com a reserva (Inter, nesta máquina)
const LETRA=new Map();let semLetra=false;
async function daLetra(r){const u=r.request().url();if(!LETRA.has(u)&&!semLetra)LETRA.set(u,r.fetch({timeout:4000}).then(async x=>{if(!x.ok())throw 0;return{status:200,headers:x.headers(),body:await x.body()}}).catch(()=>{semLetra=true;LETRA.delete(u);return null}));
  const x=await LETRA.get(u);return(x?r.fulfill(x):r.abort()).catch(()=>{})}
// espera a letra (até 5 s); devolve se ela carregou de verdade
const comLetra=p=>p.evaluate(()=>Promise.race([document.fonts.ready,new Promise(ok=>setTimeout(ok,5000))]).then(()=>[...document.fonts].some(f=>f.status==='loaded')));
async function abrir(nav,url,{dados='demo',largura=390,altura=844,tema='light',quando=null,rota='',sw=false,ua,app=false,movimento,letra=false}={}){
  const ctx=await nav.newContext({viewport:{width:largura,height:altura},colorScheme:tema,locale:'pt-BR',timezoneId:'America/Sao_Paulo',hasTouch:true,isMobile:true,serviceWorkers:sw?'allow':'block',...(ua?{userAgent:ua}:{}),...(movimento?{reducedMotion:movimento}:{})});
  const erros=[],page=await ctx.newPage();
  await ctx.route('**/*',r=>/^(http:\/\/localhost|data:|blob:)/.test(r.request().url())?r.continue():r.abort());
  if(letra)await ctx.route(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//,daLetra);
  page.on('pageerror',e=>erros.push('erro: '+e.message));
  page.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|net::ERR/.test(m.text()))erros.push('console: '+m.text())});
  if(quando)await page.clock.setFixedTime(new Date(quando));
  if(dados&&typeof dados==='object')await page.addInitScript(d=>{if(!sessionStorage.getItem('t-ini')){sessionStorage.setItem('t-ini','1');localStorage.setItem('life',d)}},JSON.stringify(dados));
  if(app)await ctx.addInitScript(()=>{Object.defineProperty(navigator,'standalone',{value:true,configurable:true})});
  if(dados==='novo')await page.addInitScript(()=>{if(!localStorage.getItem('life-tut'))localStorage.setItem('life-tut','ok')});
  await page.goto(url+rota,{waitUntil:'load'});
  if(dados==='demo')await page.evaluate(()=>{S=demo();S.setup=true;normalize();save();render()});
  if(dados==='vazio')await page.evaluate(()=>{S=blank();S.setup=true;normalize();save();render()});
  return{ctx,page,erros}}

// Dados pesados: um ano de uso, nomes longos e valores extremos.
function pesado(){S=demo();S.demo=false;S.setup=true;const longo='Nome muito comprido sem nenhum espaço '+'x'.repeat(50);
  for(let i=0;i<365;i++){const d=addDays(today,-i);
    S.food[d]=[{n:'Almoço '+i,d:'1 prato',k:700,p:40,c:80,f:20,m:'almoco'},{n:longo,d:'1 un',k:900,p:30,c:90,f:30,m:'jantar'}];
    S.water[d]=1500+i%7*200;S.sleep[d]=6+i%4*.5;if(i%3)S.done[d]=true;
    S.ev.push({d,t:i%5?'Mercado':longo,v:-(20+i%90),r:false,c:'mercado'},{d,t:'Pix',v:i%11?-15:1200,r:false,c:'outros'})}
  S.hab=['Ler','Meditar',longo.slice(0,40)];S.hd[today]={Ler:1};S.banks.push({n:longo,t:'c',v:-1234567.89},{n:'Cartão',t:'d',v:4200,lim:5000});
  S.proj.push({n:longo,b:Array.from({length:40},(_,i)=>({k:'c',t:'Tarefa '+i+' '+(i%9?'':longo),x:i%3===0,dt:addDays(today,i-12)}))});
  normalize();save();render()}

module.exports={RAIZ,servidor,abrir,comLetra,pesado,playwright:()=>require('playwright')};
