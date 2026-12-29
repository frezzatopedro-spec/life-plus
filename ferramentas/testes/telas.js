// Varredura de todas as telas: erros, rolagem lateral, textos quebrados (NaN, undefined), ids repetidos e botões sem nome.
// Uso: node ferramentas/testes/telas.js [--fotos PASTA] [--rapido] [--so TEXTO]
'use strict';
const {servidor,abrir,pesado,playwright}=require('./base'),fs=require('fs'),path=require('path');
const arg=n=>{const i=process.argv.indexOf(n);return i<0?null:process.argv[i+1]||true};
const fotos=arg('--fotos'),rapido=process.argv.includes('--rapido'),so=arg('--so');

const TELAS=[['inicio',{pg:'home'}],['menu',{pg:'home',menu:true}],...['dados','agenda','hab','sem','wid'].map(s=>['inicio-'+s,{pg:'home',sub:s}]),
 ['comida',{pg:'saude',tab:0}],['comida-meta',{pg:'saude',tab:0,edit:true}],...['sono','agua','peso','semana','ideias','rec','myf','mp','vr'].map(s=>['comida-'+s,{pg:'saude',tab:0,sub:s}]),['receita',{pg:'saude',tab:0,sub:'rec',rid:0}],['receita-passo',{pg:'saude',tab:0,sub:'rec',rid:0,rst:0}],
 ['treino',{pg:'saude',tab:1}],['treino-dia',{pg:'saude',tab:1,day:'Seg'}],['treino-montar',{pg:'saude',tab:1,tw:true}],...['lib','ativ','cal','rec','dicas'].map(s=>['treino-'+s,{pg:'saude',tab:1,sub:s}]),['exercicio',{pg:'saude',tab:1,sub:'lib',exn:'Supino reto'}],['exercicios-peito',{pg:'saude',tab:1,sub:'lib',lg:'peito'}],
 ['dinheiro',{pg:'fin',tab:0}],['fluxo',{pg:'fin',tab:2}],['extrato',{pg:'fin',tab:2,sub:'ext'}],['ativos',{pg:'fin',tab:3}],['planejar',{pg:'fin',tab:1}],...['cal','metas','gastos','proj','dicas'].map(s=>['planejar-'+s,{pg:'fin',tab:1,sub:s}]),
 ['projetos',{pg:'proj'}],['projeto',{pg:'proj',pj:0}],['projeto-novo',{pg:'proj',novo:true}],['tarefas',{pg:'proj',sub:'tarefas'}]];
const WIDS=['dia','agua','gasto','fin','tarefas','habitos','treino','comida','nota','foco'];

function exame(){const r=[],de=document.documentElement;
 if(de.scrollWidth>de.clientWidth+1){const e=[...document.querySelectorAll('#app *')].filter(x=>x.getBoundingClientRect().right>de.clientWidth+1).pop();r.push('rolagem lateral de '+(de.scrollWidth-de.clientWidth)+' px'+(e?' ('+e.tagName.toLowerCase()+'.'+(e.getAttribute('class')||'')+')':''))}
 const t=document.getElementById('app').innerText;for(const m of ['NaN','undefined','Infinity','[object','null'])if(new RegExp('(^|[^A-Za-zÀ-ú])'+m.replace('[','\\[')+'($|[^A-Za-zÀ-ú])').test(t))r.push('texto "'+m+'" na tela');
 if(t.trim().length<15)r.push('tela vazia');
 const id={};document.querySelectorAll('#app [id]').forEach(e=>{id[e.id]=(id[e.id]||0)+1});for(const k in id)if(id[k]>1)r.push('id repetido: '+k);
 const v=e=>{const b=e.getBoundingClientRect();return b.width&&b.height&&(!e.checkVisibility||e.checkVisibility())};
 document.querySelectorAll('#app button,#app a[href]').forEach(e=>{if(v(e)&&!(e.innerText.trim()||e.getAttribute('aria-label')||e.title))r.push('botão sem nome: '+(e.getAttribute('onclick')||e.outerHTML).slice(0,60))});
 document.querySelectorAll('#app input:not([type=hidden]),#app select,#app textarea').forEach(e=>{if(v(e)&&!(e.getAttribute('aria-label')||e.labels&&e.labels.length||e.title||e.getAttribute('aria-labelledby')))r.push('campo sem rótulo: '+(e.id||e.outerHTML.slice(0,60)))});
 return[...new Set(r)]}

(async()=>{const sv=await servidor(),nav=await playwright().chromium.launch();let n=0,mal=0;if(fotos)fs.mkdirSync(fotos,{recursive:true});
 const CEN=rapido?[['demo',390,'light']]:[['demo',320,'light'],['demo',390,'dark'],['vazio',360,'light'],['pesado',320,'light'],['pesado',430,'dark']];
 for(const [dados,largura,tema] of CEN){const a=await abrir(nav,sv.url,{dados:dados==='pesado'?'demo':dados,largura,tema});if(dados==='pesado')await a.page.evaluate(pesado);
  for(const [nome,rota] of TELAS){if(so&&!nome.includes(so))continue;n++;a.erros.length=0;let R;
   try{await a.page.evaluate(r=>{NS=[];V.su=0;go(Object.assign({menu:false},r))},rota);await a.page.waitForTimeout(30);R=await a.page.evaluate(exame)}catch(e){R=['quebrou: '+e.message.split('\n')[0]]}
   R.push(...a.erros);if(R.length){mal++;console.log(`✗ ${nome} [${dados} ${largura} ${tema}]\n   - `+R.join('\n   - '))}
   if(fotos)await a.page.screenshot({path:path.join(fotos,`${nome}-${dados}-${largura}-${tema}.png`),fullPage:true}).catch(()=>{})}
  await a.ctx.close()}
 if(!so)for(const w of WIDS){n++;const a=await abrir(nav,sv.url,{rota:'?w='+w,largura:320});await a.page.waitForTimeout(50);const R=[...await a.page.evaluate(exame),...a.erros];if(R.length){mal++;console.log(`✗ widget ${w}\n   - `+R.join('\n   - '))}if(fotos)await a.page.screenshot({path:path.join(fotos,`widget-${w}.png`)});await a.ctx.close()}
 await nav.close();sv.fecha();console.log(`${n} telas examinadas, ${mal} com problema`);process.exit(mal?1:0)})();
