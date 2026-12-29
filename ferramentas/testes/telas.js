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
 ['projetos',{pg:'proj'}],['projeto',{pg:'proj',pj:0}],['projeto-novo',{pg:'proj',novo:true}],['tarefas',{pg:'proj',sub:'tarefas'}],
 // no fim, porque mudam os dados: o terceiro item roda depois de abrir a tela
 ['cardapio-cheio',{pg:'saude',tab:0,sub:'mp'},'S.mp={};planAuto()'],['nao-como',{pg:'saude',tab:0,sub:'mp',nc:true},"S.nc={vegano:1,leite:1,coentro:'Coentro','pimenta do reino':'Pimenta-do-reino'};render()"],['ideias-nao-como',{pg:'saude',tab:0,sub:'ideias'}],['receitas-nao-como',{pg:'saude',tab:0,sub:'rec'}],...[1,2,3,4].map(n=>['configurar-'+n,{pg:'home'},`S.setup=false;V.su=${n};render()`]),['configurar-treino',{pg:'home'},'S.goal.tr=6;V.su=2;render()'],['inicio-sem-corpo',{pg:'home'},'S.demo=false;render()'],['nao-como-sem-efeito',{pg:'saude',tab:0,sub:'mp',nc:true},"S.nc={leite:1,'xaropinho':'Xaropinho'};render()"],['nao-como-pergunta',{pg:'saude',tab:0,sub:'mp',nc:true},"S.nc={amendom:'amendom','letie de vaca':'letie de vaca'};render()"],['cardapio-longe',{pg:'saude',tab:0,sub:'mp'},"S.setup=true;S.nc={vegano:1};S.mp={};planAuto()"],['compras',{pg:'home'},"planShop();go({pg:'proj',pj:S.proj.findIndex(p=>p.n==='Lista de compras')})"],['configurar-menor',{pg:'home'},"S.setup=false;V.su=1;V.suf={gi:'16'};render()"],['configurar-menor-fim',{pg:'home'},"S.goal.mnr=1;V.suf=null;V.su=4;render()"],
 ['receita-video-revisar',{pg:'saude',tab:0,sub:'vr'},"S.setup=true;S.nc={leite:1,amendoim:1};V.vq=[{u:'https://youtu.be/abcdefghijk',k:'yt',st:'ok',r:vParse('Bolo de liquidificador\\nIngredientes\\n2 e 1/2 xícaras de farinha de trigo integral peneirada\\n4 kg de açúcar\\n1 lata de leite condensado\\n2 zorbas\\n30 g de amendoim\\nModo de fazer\\nBata tudo')},{u:'https://youtu.be/abcdefghij2',k:'yt',st:'wait'}];render()"],['receita-minha',{pg:'saude',tab:0,sub:'vr'},"S.ur=[{n:'Doce antigo',sv:1,ing:[{t:'3 colheres (sopa) de açúcar',a:'açúcar',g:150,k:581,src:'base'}],s:['Misture']}];normalize();go({sub:'ur',uri:S.ur[0].id})"],['ia-aviso',{pg:'saude',tab:0},"S.nc={leite:1};chLoad().nutri=[{r:'u',t:'lanche?'},{r:'a',t:'Sugiro iogurte com aveia ou queijo minas com goiabada, uma comida com proteína.',id:1}];render()"]];
const WIDS=['dia','agua','gasto','fin','tarefas','habitos','treino','comida','nota','foco'];

function exame(){const r=[],de=document.documentElement;
 if(de.scrollWidth>de.clientWidth+1){const e=[...document.querySelectorAll('#app *')].filter(x=>x.getBoundingClientRect().right>de.clientWidth+1).pop();r.push('rolagem lateral de '+(de.scrollWidth-de.clientWidth)+' px'+(e?' ('+e.tagName.toLowerCase()+'.'+(e.getAttribute('class')||'')+')':''))}
 const t=document.getElementById('app').innerText;for(const m of ['NaN','undefined','Infinity','[object','null'])if(new RegExp('(^|[^A-Za-zÀ-ú])'+m.replace('[','\\[')+'($|[^A-Za-zÀ-ú])').test(t))r.push('texto "'+m+'" na tela');
 if(t.trim().length<15)r.push('tela vazia');
 const id={};document.querySelectorAll('#app [id]').forEach(e=>{id[e.id]=(id[e.id]||0)+1});for(const k in id)if(id[k]>1)r.push('id repetido: '+k);
 const v=e=>{const b=e.getBoundingClientRect();return b.width&&b.height&&(!e.checkVisibility||e.checkVisibility())};
 document.querySelectorAll('#app button,#app a[href]').forEach(e=>{if(v(e)&&!(e.innerText.trim()||e.getAttribute('aria-label')||e.title))r.push('botão sem nome: '+(e.getAttribute('onclick')||e.outerHTML).slice(0,60))});
 document.querySelectorAll('#app input:not([type=hidden]),#app select,#app textarea').forEach(e=>{if(v(e)&&!(e.getAttribute('aria-label')||e.labels&&e.labels.length||e.title||e.getAttribute('aria-labelledby')))r.push('campo sem rótulo: '+(e.id||e.outerHTML.slice(0,60)))});
 // texto cortado: botão ou aba mais estreito que o próprio texto (a faixa de abas pode rolar, mas nada pode sair de vista nela) e seletor sem espaço para a opção escolhida
 // fica de fora quem corta de propósito com reticências e quem só tem ícone
 const nm=e=>(e.innerText||e.getAttribute('aria-label')||'').trim().replace(/\s+/g,' ').slice(0,40);
 document.querySelectorAll('#app button,#app a.btn').forEach(e=>{if(!v(e)||!e.innerText.trim())return;const c=getComputedStyle(e);if(c.textOverflow==='ellipsis'||[...e.querySelectorAll('*')].some(x=>getComputedStyle(x).textOverflow==='ellipsis'))return;if(e.scrollWidth>e.clientWidth+1)r.push('texto cortado no botão: '+nm(e)+' ('+e.scrollWidth+' em '+e.clientWidth+' px)')});
 document.querySelectorAll('#app .seg').forEach(e=>{if(v(e)&&e.scrollWidth>e.clientWidth+1)r.push('abas cortadas: '+nm(e)+' ('+e.scrollWidth+' em '+e.clientWidth+' px)')});
 // o seletor é comparado com uma cópia livre que só tem a opção escolhida: assim a seta também entra na conta
 document.querySelectorAll('#app select').forEach(e=>{const o=e.selectedOptions[0];if(!v(e)||!o)return;const c=e.cloneNode(false);c.append(o.cloneNode(true));c.removeAttribute('id');c.style.cssText+=';position:absolute;visibility:hidden;width:max-content;min-width:0;max-width:none;flex:none';e.after(c);const w=c.offsetWidth,l=e.offsetWidth;c.remove();if(w>l+1)r.push('texto cortado no seletor: '+o.text.slice(0,40)+' ('+w+' em '+l+' px)')});
 // rótulo que passa da própria caixa (fica por cima do campo ao lado) e palavra curta partida no meio (texto com um pedaço sem espaço de 20 letras fica de fora: ali quebrar é o certo)
 document.querySelectorAll('#app .f>span,#app .f>b').forEach(e=>{if(v(e)&&e.clientWidth>2&&e.scrollWidth>e.clientWidth+1)r.push('rótulo cortado: '+nm(e)+' ('+e.scrollWidth+' em '+e.clientWidth+' px)')});
 document.querySelectorAll('#app .t,#app .d,#app .f>span,#app button span').forEach(e=>{if(!v(e))return;for(const n of e.childNodes){if(n.nodeType!==3||/\S{20}/.test(n.data))continue;for(const m of n.data.matchAll(/(?<![A-Za-zÀ-ú])[A-Za-zÀ-ú]{3,14}(?![A-Za-zÀ-ú])/g)){const g=document.createRange();g.setStart(n,m.index);g.setEnd(n,m.index+m[0].length);const R=[...g.getClientRects()].filter(b=>b.width);if(R.length>1&&R[R.length-1].top>R[0].top+4)r.push('palavra partida: '+m[0])}}});
 return[...new Set(r)]}

(async()=>{const sv=await servidor(),nav=await playwright().chromium.launch();let n=0,mal=0;if(fotos)fs.mkdirSync(fotos,{recursive:true});
 const CEN=rapido?[['demo',390,'light']]:[['demo',320,'light'],['demo',390,'dark'],['vazio',360,'light'],['pesado',320,'light'],['pesado',430,'dark']];
 for(const [dados,largura,tema] of CEN){const a=await abrir(nav,sv.url,{dados:dados==='pesado'?'demo':dados,largura,tema});if(dados==='pesado')await a.page.evaluate(pesado);
  for(const [nome,rota,faz] of TELAS){if(so&&!nome.includes(so))continue;n++;a.erros.length=0;let R;
   try{await a.page.evaluate(r=>{NS=[];V.su=0;go(Object.assign({menu:false},r))},rota);if(faz)await a.page.evaluate(faz);await a.page.waitForTimeout(30);R=await a.page.evaluate(exame)}catch(e){R=['quebrou: '+e.message.split('\n')[0]]}
   R.push(...a.erros);if(R.length){mal++;console.log(`✗ ${nome} [${dados} ${largura} ${tema}]\n   - `+R.join('\n   - '))}
   if(fotos)await a.page.screenshot({path:path.join(fotos,`${nome}-${dados}-${largura}-${tema}.png`),fullPage:true}).catch(()=>{})}
  await a.ctx.close()}
 if(!so)for(const w of WIDS){n++;const a=await abrir(nav,sv.url,{rota:'?w='+w,largura:320});await a.page.waitForTimeout(50);const R=[...await a.page.evaluate(exame),...a.erros];if(R.length){mal++;console.log(`✗ widget ${w}\n   - `+R.join('\n   - '))}if(fotos)await a.page.screenshot({path:path.join(fotos,`widget-${w}.png`)});await a.ctx.close()}
 await nav.close();sv.fecha();console.log(`${n} telas examinadas, ${mal} com problema`);process.exit(mal?1:0)})();
