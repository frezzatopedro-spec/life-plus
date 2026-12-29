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
  const E=window.falsoE={cb:null,auth:[],u:null,n:0,espera:{},recusa:null};
  const pede=async(tipo,x)=>{const r=JSON.parse(await window.srvPede(tipo,JSON.stringify(x)));if(r.erro)throw cod(r.erro);return r.v};
  // sem transação, uma gravação offline fica na fila e só responde quando a internet volta
  const grava=(id,v,op)=>{if(v)vale(v);const n=++E.n;return new Promise((ok,no)=>{E.espera[n]=e=>e?no(cod(e)):ok();window.srvPede('grava',JSON.stringify({n,id,v:v||null,merge:!!(op&&op.merge)}))})};
  const doc=id=>({id,set:(v,op)=>grava(id,v,op),delete:()=>grava(id,null),get:async()=>{const v=await pede('le',[id]);return{id,exists:v[0]!==null,data:()=>v[0]}}});
  const col={doc,onSnapshot(a,b){E.cb=typeof a==='function'?a:b;window.srvPede('assina','0');return()=>{E.cb=null}}};
  if(tx)col.firestore={runTransaction:async f=>{for(let k=0;;k++){const lidos={},G=[];await f({get:async r=>{const v=(await pede('le',[r.id]))[0];lidos[r.id]=v;return{id:r.id,exists:v!==null,data:()=>v}},set(r,v){vale(v);G.push([r.id,v])}});
    const x=await pede('fecha',{lidos,G});if(x==='ok')return;if(k>4)throw cod('aborted')}}};
  window.falsoSnap=(docs,md)=>{if(!E.cb)return;E.cb({metadata:md,docs:Object.entries(docs).map(([id,v])=>({id,exists:true,data:()=>JSON.parse(JSON.stringify(v))}))})};
  const db={enablePersistence:async()=>{},collection:()=>({doc:()=>({collection:()=>col})})};
  const entra=async u=>{await window.srvPede('usuario',JSON.stringify(u));E.u=u;E.auth.forEach(f=>f(u))};
  const auth={onAuthStateChanged(f){E.auth.push(f);window.srvPede('quem','0').then(r=>{E.u=JSON.parse(r).v;f(E.u)})},getRedirectResult:async()=>({}),signOut:()=>entra(null),signInWithEmailAndPassword:async e=>entra({uid:'u1',email:e}),createUserWithEmailAndPassword:async e=>entra({uid:'u1',email:e})};
  window.firebase={SDK_VERSION:'falso',apps:[],initializeApp(){const a={};this.apps.push(a);return a},app(){return this.apps[0]},firestore:()=>db,auth:()=>auth}}

// tx: a conta aceita transação (Firebase) ou não (claude.ai). docs: o que já está gravado nela
function conta(nav,url,{docs={},tx=true}={}){
  const C={docs:JSON.parse(JSON.stringify(docs)),ap:[],recusa:null,gravou:0};
  const avisa=async a=>{if(a.on&&!a.surdo&&!a.fechado)await a.page.evaluate(d=>window.falsoSnap&&falsoSnap(d,{fromCache:false,hasPendingWrites:false}),C.docs).catch(()=>{})};
  const todos=()=>Promise.all(C.ap.map(avisa));
  const poe=(id,v,m)=>{C.gravou++;if(v===null)delete C.docs[id];else C.docs[id]=m?Object.assign({},C.docs[id],v):v;if(C.aoGravar)C.aoGravar()};
  // o: opções de abrir(); entrar: já entra na conta
  C.aparelho=async(o={},{entrar=true}={})=>{const a=await abrir(nav,url,Object.assign({dados:'vazio'},o));Object.assign(a,{on:true,surdo:false,fila:[],u:null});C.ap.push(a);
    a.x=(f,...v)=>a.page.evaluate(f,v.length<2?v[0]:v);
    await a.ctx.exposeFunction('srvPede',async(t,j)=>{const x=JSON.parse(j),R=v=>JSON.stringify({v}),N=e=>JSON.stringify({erro:e});
      if(t==='quem')return R(a.u);if(t==='usuario'){a.u=x;return R(1)}
      if(t==='assina'){setTimeout(()=>a.on?avisa(a):a.page.evaluate(d=>falsoSnap(d,{fromCache:true,hasPendingWrites:false}),a.cache||{}).catch(()=>{}),20);return R(1)}
      if(t==='grava'){const vai=async()=>{if(C.recusa){a.page.evaluate(([n,e])=>falsoE.espera[n]&&falsoE.espera[n](e),[x.n,C.recusa]).catch(()=>{});return}poe(x.id,x.v,x.merge);await a.page.evaluate(n=>falsoE.espera[n]&&falsoE.espera[n](),x.n).catch(()=>{});await todos()};if(a.on)setTimeout(vai,5);else a.fila.push(vai);return R(1)}
      if(!a.on&&t==='le'){for(let i=0;i<40&&!a.on&&!a.fechado;i++)await espera(100)}if(!a.on)return N('unavailable');if(C.recusa)return N(C.recusa);
      if(t==='le')return R(x.map(id=>C.docs[id]||null));
      if(t==='fecha'){for(const id in x.lidos)if(JSON.stringify(C.docs[id]||null)!==JSON.stringify(x.lidos[id]))return R('mudou');const velha=JSON.parse(JSON.stringify(C.docs));x.G.forEach(([id,v])=>poe(id,v));/* cópia atrasada: o Firestore pode entregar o estado de antes logo depois de confirmar */setTimeout(()=>a.x(d=>falsoSnap(d,{fromCache:false,hasPendingWrites:false}),velha).catch(()=>{}),3);setTimeout(todos,15);if(a.semResposta){a.on=false;return N('unavailable')}return R('ok')}});
    await a.ctx.addInitScript(`(${falso})(${tx})`);
    a.cai=()=>{a.on=false;a.cache=JSON.parse(JSON.stringify(C.docs))};
    // volta a internet: o que estava na fila é gravado por cima, sem perguntar (é assim no Firestore)
    a.volta=async()=>{a.on=true;for(const f of a.fila.splice(0))await f();if(a.lento)await espera(a.lento);await avisa(a);await a.x(()=>{window.dispatchEvent(new Event('online'))})};
    // fecha e abre o app de novo, com o que ficou no aparelho
    a.reabre=async()=>{await a.page.reload({waitUntil:'load'});if(!a.u)await a.x(()=>{fbLoad()})};
    a.entra=async()=>{await a.x(async()=>{await fbLoad();await FB.auth.signInWithEmailAndPassword('a@b.c','x')})};
    a.fecha=async()=>{a.fechado=true;await a.ctx.close()};
    a.pronto=async(f=()=>CL.st==='ok'&&!CL.tmr,ms=4000)=>{for(let i=0;i<ms/25;i++){if(await a.page.evaluate(f).catch(()=>false))return true;await espera(25)}return false};
    // o app recarrega já com o Firebase de mentira
    await a.page.reload({waitUntil:'load'});if(entrar){await a.entra();if(a.on)await a.pronto(()=>['ok','conn'].includes(CL.st))}return a};
  // o que a conta tem, visto por um aparelho novo: não depende do formato gravado
  C.ve=async(f)=>{const a=await C.aparelho({dados:'novo'}),r=await a.x(f);C.ap.splice(C.ap.indexOf(a),1);await a.fecha();return r};
  return C}
module.exports={conta,espera};
