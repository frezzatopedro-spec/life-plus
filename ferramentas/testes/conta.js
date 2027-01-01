// Conta simulada: um Firestore de mentira, com vários aparelhos, queda de internet e as mesmas recusas do de verdade.
// O app não sabe a diferença: ele encontra um window.firebase pronto e usa o próprio código de login e sincronização.
'use strict';
const {abrir}=require('./base');
const espera=ms=>new Promise(r=>setTimeout(r,ms));

// roda na página, antes do app
function falso(tx){
  const cod=(c,m)=>Object.assign(new Error(m||c),{code:c,name:'FirebaseError'});
  // igual ao Firestore: lista dentro de lista e undefined são recusados na hora, e o documento tem limite de 1 MiB
  const ruim=o=>o===undefined||(Array.isArray(o)?o.some(x=>Array.isArray(x)||ruim(x)):!!o&&typeof o==='object'&&Object.values(o).some(ruim));
  const vale=v=>{if(ruim(v))throw cod('invalid-argument','Nested arrays are not supported');if(new TextEncoder().encode(JSON.stringify(v)).length>1048576)throw cod('invalid-argument','documento grande demais')};
  const E=window.falsoE={cb:null,auth:[],u:null,n:Math.floor(Math.random()*1e9)*1e3,espera:{},recusa:null};
  const pede=async(tipo,x)=>{const r=JSON.parse(await window.srvPede(tipo,JSON.stringify(x),E.dono));if(r.erro)throw cod(r.erro);return r.v};
  // sem transação, uma gravação offline fica na fila e só responde quando a internet volta
  const grava=(id,v,op)=>{if(v)vale(v);const n=++E.n;return new Promise((ok,no)=>{E.espera[n]=e=>e?no(cod(e)):ok();window.srvPede('grava',JSON.stringify({n,id,v:v||null,merge:!!(op&&op.merge)}),E.dono)})};
  const doc=id=>({id,set:(v,op)=>grava(id,v,op),delete:()=>grava(id,null),get:async()=>{const v=await pede('le',[id]);return{id,exists:v[0]!==null,data:()=>v[0]}}});
  const col={doc,onSnapshot(a,b,c){E.cb=typeof a==='function'?a:b;E.er=typeof a==='function'?b:c;window.srvPede('assina','0',E.dono);return()=>{E.cb=null}}};
  if(tx)col.firestore={runTransaction:async f=>{for(let k=0;;k++){const lidos={},G=[];await f({get:async r=>{const v=(await pede('le',[r.id]))[0];lidos[r.id]=v;return{id:r.id,exists:v!==null,data:()=>v}},set(r,v){vale(v);G.push([r.id,v])}});
    const x=await pede('fecha',{lidos,G});if(x==='ok')return;if(k>4)throw cod('aborted')}}};
  window.falsoSnap=(docs,md,dono)=>{if(!E.cb||dono&&dono!==E.dono)return;E.cb({metadata:md,docs:Object.entries(docs).map(([id,v])=>({id,exists:true,data:()=>JSON.parse(JSON.stringify(v))}))})};
  const db={enablePersistence:async()=>{E.cache=1},terminate:async()=>{E.fim=1},clearPersistence:async()=>{if(!E.fim)throw cod('failed-precondition');E.cache=0;E.limpou=(E.limpou||0)+1},collection:()=>({doc:uid=>({collection:()=>{E.dono=uid;return col}})})};
  const entra=async u=>{await window.srvPede('usuario',JSON.stringify(u));E.vira(u)},uidDe=e=>e==='a@b.c'?'u1':'u-'+e;
  // a sessão é uma só para todas as abas do aparelho
  E.vira=u=>{if((E.u&&E.u.uid)===(u&&u.uid))return;E.u=u;auth.currentUser=u;E.auth.forEach(f=>f(u))};
  const auth={currentUser:null,onAuthStateChanged(f){E.auth.push(f);window.srvPede('quem','0').then(r=>{E.u=JSON.parse(r).v;auth.currentUser=E.u;f(E.u)})},getRedirectResult:async()=>({}),signOut:()=>entra(null),signInWithEmailAndPassword:async e=>entra({uid:uidDe(e),email:e}),createUserWithEmailAndPassword:async e=>entra({uid:uidDe(e),email:e}),sendPasswordResetEmail:async e=>{E.link=[e,auth.languageCode];if(E.semRede)throw{code:'auth/network-request-failed'}}};
  window.firebase={SDK_VERSION:'falso',apps:[],initializeApp(){const a={delete:async()=>{this.apps.length=0;E.auth=[];E.cb=null;E.fim=0}};this.apps.push(a);return a},app(){return this.apps[0]},firestore:()=>db,auth:()=>auth}}

// tx: a conta aceita transação (Firebase) ou não (claude.ai). docs: o que já está gravado nela
function conta(nav,url,{docs={},tx=true}={}){
  const C={docs:JSON.parse(JSON.stringify(docs)),outras:{},ap:[],recusa:null,gravou:0,/* o que o Firestore cobraria: l leituras, g gravações (documentos) */l:0,g:0};
  // cada pessoa tem a própria conta: C.docs é a da pessoa 'u1' (a@b.c), as outras ficam em C.outras
  C.de=uid=>!uid||uid==='u1'?C.docs:C.outras[uid]=C.outras[uid]||{};
  const paginas=(a,f,x)=>Promise.all(a.ctx.pages().map(p=>p.evaluate(f,x).catch(()=>{})));
  const avisa=async a=>{if(a.on&&!a.surdo&&!a.fechado)for(const uid of new Set(await paginas(a,()=>window.falsoE&&falsoE.dono)))if(uid)await paginas(a,([d,u])=>window.falsoSnap&&falsoSnap(d,{fromCache:false,hasPendingWrites:false},u),[C.de(uid),uid])};
  const todos=()=>Promise.all(C.ap.map(avisa));
  const poe=(id,v,m,dono)=>{const D=C.de(dono);C.gravou++;C.g++;/* cada aparelho aberto na conta recebe o documento mudado: 1 leitura */C.l+=C.ap.filter(a=>a.on&&!a.surdo&&!a.fechado&&a.ouve===(dono||'u1')).length;if(v===null)delete D[id];else D[id]=m?Object.assign({},D[id],v):v;if(C.aoGravar)C.aoGravar()};
  // o: opções de abrir(); entrar: já entra na conta
  C.aparelho=async(o={},{entrar=true}={})=>{const a=await abrir(nav,url,Object.assign({dados:'vazio'},o));Object.assign(a,{on:true,surdo:false,fila:[],u:null});C.ap.push(a);
    a.x=(f,...v)=>a.page.evaluate(f,v.length<2?v[0]:v);
    await a.ctx.exposeFunction('srvPede',async(t,j,dono)=>{const D=()=>C.de(dono),x=JSON.parse(j),R=v=>JSON.stringify({v}),N=e=>JSON.stringify({erro:e});
      if(t==='quem')return R(a.u);if(t==='usuario'){a.u=x;if(!x)a.ouve=null;setTimeout(()=>paginas(a,u=>window.falsoE&&falsoE.vira&&falsoE.vira(u),x),5);return R(1)}
      if(t==='assina'){a.ouve=dono||'u1';if(a.on)C.l+=Math.max(1,Object.keys(D()).length);setTimeout(()=>a.on?avisa(a):a.page.evaluate(d=>falsoSnap(d,{fromCache:true,hasPendingWrites:false}),a.cache||{}).catch(()=>{}),20);return R(1)}
      if(t==='grava'){const vai=async()=>{if(C.recusa){paginas(a,([n,e])=>window.falsoE&&falsoE.espera[n]&&falsoE.espera[n](e),[x.n,C.recusa]);return}poe(x.id,x.v,x.merge,dono);await paginas(a,n=>window.falsoE&&falsoE.espera[n]&&falsoE.espera[n](),x.n);await todos()};if(a.on)setTimeout(vai,5);else a.fila.push(vai);return R(1)}
      if(!a.on&&t==='le'){for(let i=0;i<40&&!a.on&&!a.fechado;i++)await espera(100)}if(!a.on)return N('unavailable');if(C.recusa)return N(C.recusa);
      if(t==='le')C.l+=x.length;if(t==='le')return R(x.map(id=>D()[id]||null));
      if(t==='fecha'){for(const id in x.lidos)if(JSON.stringify(D()[id]||null)!==JSON.stringify(x.lidos[id]))return R('mudou');const velha=JSON.parse(JSON.stringify(D()));x.G.forEach(([id,v])=>poe(id,v,0,dono));/* cópia atrasada: o Firestore pode entregar o estado de antes logo depois de confirmar */setTimeout(()=>paginas(a,([d,u])=>falsoSnap(d,{fromCache:false,hasPendingWrites:false},u),[velha,dono]),3);setTimeout(todos,15);if(a.semResposta){a.on=false;return N('unavailable')}return R('ok')}});
    await a.ctx.addInitScript(`(${falso})(${tx})`);
    a.cai=()=>{a.on=false;a.cache=JSON.parse(JSON.stringify(C.docs))};
    // volta a internet: o que estava na fila é gravado por cima, sem perguntar (é assim no Firestore)
    a.volta=async()=>{a.on=true;for(const f of a.fila.splice(0))await f();if(a.lento)await espera(a.lento);await avisa(a);await a.x(()=>{window.dispatchEvent(new Event('online'))})};
    // fecha e abre o app de novo, com o que ficou no aparelho
    a.reabre=async()=>{await a.page.reload({waitUntil:'load'});if(!a.u)await a.x(()=>{fbLoad()})};
    a.entra=async(e='a@b.c')=>{await a.x(async e=>{await fbLoad();if(localStorage.getItem('life-sep')===null&&!FBU)lsS('life-sep','m');/* respondeu: são meus */await FB.auth.signInWithEmailAndPassword(e,'x');accFlag(1)},e)};
    // a sessão venceu (não é o Sair): os dados continuam no aparelho
    a.expira=async()=>{a.u=null;await paginas(a,()=>window.falsoE&&falsoE.vira&&falsoE.vira(null));await espera(50)};
    a.sai=async()=>{await a.x(async()=>{go({pg:'home',sub:'dados'});accOut();await accOut()});await espera(60)};
    // outra aba do mesmo aparelho
    a.aba=async()=>{const p=await a.ctx.newPage();await p.goto(url,{waitUntil:'load'});if(!a.u)await p.evaluate(()=>{fbLoad()});for(let i=0;i<80&&!await p.evaluate(()=>CL.st==='ok');i++)await espera(25);return p};
    a.fecha=async()=>{a.fechado=true;await a.ctx.close()};
    a.pronto=async(f=()=>CL.st==='ok'&&!CL.tmr,ms=4000)=>{for(let i=0;i<ms/25;i++){if(await a.page.evaluate(f).catch(()=>false))return true;await espera(25)}return false};
    // o app recarrega já com o Firebase de mentira
    await a.page.reload({waitUntil:'load'});if(entrar){await a.entra(entrar===true?undefined:entrar);if(a.on)await a.pronto(()=>['ok','conn'].includes(CL.st))}return a};
  // fecha o app em cada gravação de f e abre de novo dali: o aparelho é fotografado a cada mudança no localStorage, e confere(página, foto) olha cada reabertura.
  // u: conta de cada sessão; on: com internet ao reabrir; antes(b): roda no aparelho com a foto, antes de abrir. Responde os pontos em que algo deu errado
  C.cortes=async(a,f,{on=true,confere,antes,espera:ms=1500}={})=>{
    await a.x(()=>{window.FT=[];const P=Storage.prototype,s=P.setItem,r=P.removeItem,z=w=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=localStorage.getItem(k)}FT.push([w,JSON.stringify(o),falsoE.u])};z('=');
      P.setItem=function(k,v){const m=this.getItem(k)!==String(v);s.call(this,k,v);if(m&&this===localStorage)z('+'+k)};P.removeItem=function(k){const h=this.getItem(k)!==null;r.call(this,k);if(h&&this===localStorage)z('-'+k)}});
    await a.x(f);await espera(ms);const F=await a.x(()=>FT),docs=JSON.stringify([C.docs,C.outras]),ruins=[],b=await C.aparelho({dados:'novo'},{entrar:false});C.docs0=docs;
    await b.ctx.addInitScript(()=>{const d=sessionStorage.getItem('foto');if(d){sessionStorage.removeItem('foto');localStorage.clear();const o=JSON.parse(d);for(const k in o)localStorage.setItem(k,o[k])}});
    for(let i=0;i<F.length;i++){const[d,o]=JSON.parse(docs);C.docs=d;for(const k in C.outras)delete C.outras[k];Object.assign(C.outras,o);b.on=on;b.u=F[i][2];b.cache=b.u?JSON.parse(JSON.stringify(C.de(b.u.uid))):{};b.ouve=null;b.fila=[];
      await b.x(x=>sessionStorage.setItem('foto',x),F[i][1]);if(antes)await antes(b,F[i]);await b.page.reload({waitUntil:'load'});
      await b.x(async()=>{for(let i=0;i<60;i++){await new Promise(r=>setTimeout(r,25));if(!localStorage.getItem('life-sai')&&(!accFlag()||CL.ready&&!CL.tmr||i>30))break}});await espera(60);
      const e=await confere(b,JSON.parse(F[i][1]),F[i][2]);if(e)ruins.push(i+' '+F[i][0]+': '+e)}
    await b.fecha();C.ap.splice(C.ap.indexOf(b),1);return{n:F.length,ruins,ops:F.map(x=>x[0])}};
  // o que a conta tem, visto por um aparelho novo: não depende do formato gravado
  C.ve=async(f,e)=>{const a=await C.aparelho({dados:'novo'},{entrar:e||true}),r=await a.x(f);C.ap.splice(C.ap.indexOf(a),1);await a.fecha();return r};
  return C}
module.exports={conta,espera};
