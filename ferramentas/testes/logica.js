// Testes de regras e de defeitos já corrigidos. Cada teste roda dentro do app, numa página nova.
// Uso: node ferramentas/testes/logica.js [texto do nome]
// Para criar: T('o que deve acontecer',{opções de abrir()},()=>{ ...código no app...; ok(condição,'mensagem') })
'use strict';
const {servidor,abrir,playwright}=require('./base'),L=[],T=(n,o,f)=>L.push([n,o,f]);

T('dados salvos sobrevivem a normalizar e a dividir/juntar para a conta',{},()=>{S.hab=['Ler'];S.hd[today]={Ler:1};S.ht={Ler:['07:30']};normalize();const a=JSON.stringify(S),b=bodies();S=blank();apply(JSON.parse(JSON.stringify(b)));for(const k of Object.keys(JSON.parse(a)))ok(JSON.stringify(sorted(JSON.parse(a)[k]))===JSON.stringify(sorted(S[k])),'campo '+k+' mudou')});
T('todo campo de S vai para a conta e volta',{dados:'vazio'},()=>{const b=bodies(),src=apply.toString();for(const k in blank()){if(['food','ev','proj'].includes(k))continue;ok(k in b.core,k+' fora de bodies()');ok(src.includes("'"+k+"'"),k+' fora de apply()')}});
T('desfazer volta ao que era',{},()=>{const a=JSON.stringify(S.water);act(()=>{S.water[today]=9000},'x');undo();ok(JSON.stringify(S.water)===a,'água não voltou')});
T('nome com HTML digitado não vira HTML',{},()=>{const x='<img src=x onerror="window.furo=1">';S.hab=[x.slice(0,40)];S.banks.push({n:x,t:'c',v:1});S.proj.push({n:x,b:[{k:'c',t:x,dt:today}]});S.ev.push({d:today,t:x,v:-5,r:false,c:'outros'});S.food[today]=[{n:x,d:x,k:1,p:1,c:1,f:1,m:'outro'}];normalize();for(const r of [{pg:'home'},{pg:'saude',tab:0},{pg:'fin',tab:0},{pg:'fin',tab:2},{pg:'fin',tab:1},{pg:'proj'},{pg:'proj',sub:'tarefas'}]){go(r);ok(!document.querySelector('#app img[src="x"]'),'HTML interpretado em '+JSON.stringify(r))}});
T('meses: somar e voltar na virada do ano',{dados:'vazio'},()=>{ok(mAdd('2026-12',1)==='2027-01');ok(mAdd('2026-01',-1)==='2025-12');ok(addDays('2028-02-28',1)==='2028-02-29');ok(addDays('2026-12-31',1)==='2027-01-01')});

(async()=>{const so=process.argv[2],sv=await servidor(),nav=await playwright().chromium.launch();let mal=0,n=0;
 const um=async([nome,op,f])=>{n++;const a=await abrir(nav,sv.url,op);let R;
  try{R=await a.page.evaluate(async s=>{const r=[];window.ok=(c,m)=>{if(!c)r.push(m||'condição falsa')};window.sorted=o=>o&&typeof o==='object'&&!Array.isArray(o)?Object.fromEntries(Object.keys(o).sort().map(k=>[k,sorted(o[k])])):Array.isArray(o)?o.map(sorted):o;await (0,eval)('('+s+')')();return r},f.toString())}catch(e){R=['quebrou: '+e.message.split('\n')[0]]}
  R.push(...a.erros);if(R.length)mal++;console.log((R.length?'✗ ':'✓ ')+nome+R.map(x=>'\n   - '+x).join(''));await a.ctx.close()};
 const F=L.filter(t=>!so||t[0].includes(so));for(let i=0;i<F.length;i+=4)await Promise.all(F.slice(i,i+4).map(um));
 await nav.close();sv.fecha();console.log(`${n} testes, ${mal} com falha`);process.exit(mal?1:0)})();
