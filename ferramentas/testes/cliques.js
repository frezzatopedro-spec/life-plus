// Macaco: toca em botões e preenche campos ao acaso, procurando erros e dados estragados. A mesma semente repete a mesma sequência.
// Uso: node ferramentas/testes/cliques.js [--n 1500] [--semente 1]
'use strict';
const {servidor,abrir,playwright}=require('./base');
const arg=(n,d)=>{const i=process.argv.indexOf(n);return i<0?d:+process.argv[i+1]};
const N=arg('--n',1500);let x=arg('--semente',1)*7919%2147483647||1;const rnd=()=>(x=x*48271%2147483647)/2147483647;
(async()=>{const sv=await servidor(),nav=await playwright().chromium.launch(),falhas=new Map();
 const a=await abrir(nav,sv.url,{dados:'demo'});a.page.on('dialog',d=>d.dismiss().catch(()=>{}));a.ctx.on('page',p=>{if(p!==a.page)p.close().catch(()=>{})});
 await a.page.evaluate(()=>{window.open=()=>null});let ultimo='';
 let noWid=0;for(let i=0;i<N;i++){a.erros.length=0;let o;
  // widget é outra página: fica um pouco nele e volta ao app
  if(/[?&]w=/.test(a.page.url())&&++noWid>25){noWid=0;await a.page.goto(sv.url);await a.page.evaluate(()=>{window.open=()=>null})}
  try{o=await a.page.evaluate(([r1,r2,r3])=>{const L=[...document.querySelectorAll('#app button,#app input,#app select,#app textarea,#toast button')].filter(e=>{const b=e.getBoundingClientRect();return b.width&&b.height&&(!e.checkVisibility||e.checkVisibility())&&!e.disabled&&e.type!=='file'});if(!L.length){go({pg:'home'});return'(sem botões)'}
    const e=L[Math.floor(r1*L.length)],q=(e.getAttribute('onclick')||e.id||e.getAttribute('aria-label')||e.innerText||'').slice(0,80);
    if(/^(BUTTON)$/.test(e.tagName)||/checkbox|radio/.test(e.type))e.click();else if(e.tagName==='SELECT'){e.selectedIndex=Math.floor(r2*e.options.length);e.dispatchEvent(new Event('change',{bubbles:true}))}
    else{const T=['0','-5','12,50','abc','','999999999','2026-12-31','<b>oi</b>',"D'Ávila \"x\"",'7'];try{e.value=T[Math.floor(r2*T.length)]}catch(_){}e.dispatchEvent(new Event('input',{bubbles:true}));if(r3<.5)e.dispatchEvent(new Event('change',{bubbles:true}))}
    return e.tagName+' '+q},[rnd(),rnd(),rnd()]);
   const m=await a.page.evaluate(()=>{const r=[],t=document.getElementById('app').innerText;for(const k of ['NaN','undefined','Infinity','[object'])if(t.includes(k))r.push('texto "'+k+'"');if(document.querySelector('#app b')&&[...document.querySelectorAll('#app b')].some(b=>b.textContent==='oi'))r.push('HTML digitado foi interpretado');try{const g=JSON.stringify(S);if(/null/.test(g.replace(/"[^"]*"/g,'')))r.push('null dentro de S')}catch(e){r.push('S não serializa')}return r});
   for(const p of [...a.erros,...m])if(!falhas.has(p))falhas.set(p,`ação ${i}: ${o} (antes: ${ultimo})`);ultimo=o}
  catch(e){if(/context was destroyed/.test(e.message)){await a.page.waitForLoadState('load').catch(()=>{});await a.page.waitForFunction(()=>typeof go==='function',null,{timeout:10000}).catch(()=>{});await a.page.evaluate(()=>{window.open=()=>null}).catch(()=>{});ultimo='(trocou de página)';continue}const p='navegação/quebra: '+e.message.split('\n')[0];if(!falhas.has(p))falhas.set(p,`ação ${i}: depois de ${ultimo}`);await a.page.goto(sv.url).catch(()=>{})}}
 for(const [p,o] of falhas)console.log('✗ '+p+'\n   '+o);console.log(`${N} ações, ${falhas.size} tipos de falha`);await nav.close();sv.fecha();process.exit(falhas.size?1:0)})();
