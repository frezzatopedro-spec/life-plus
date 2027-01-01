// Posição dos blocos: a ação principal de cada página não pode descer, e nenhuma ação pode sumir.
// node posicao.js            confere
// node posicao.js --medir    só mostra as medidas (fundo de cada alvo, em px)
// node posicao.js --fotos PASTA [--so NOME]   fotografa cada página
// node posicao.js --gravar [--so NOME]   grava em posicao-base.json as ações de hoje (de uma página ou de todas): só depois de conferir que o que saiu era mesmo para sair
'use strict';
const B=require('./base'),fs=require('fs'),path=require('path'),ARQ=path.join(__dirname,'posicao-base.json');
const arg=n=>{const i=process.argv.indexOf(n);return i<0?null:process.argv[i+1]||''},MEDIR=arg('--medir')!==null,GRAVAR=arg('--gravar')!==null,FOTOS=arg('--fotos'),SO=arg('--so');
const CASOS=['vazia','normal','cheia'],TELAS=[[390,844],[320,640]];
// página: [comando, {alvo:[como achar, limite em 390 (vazia, normal, cheia), limite em 320]}]. '#id', 'topo' (onde começa o conteúdo), 'b:' botão, 't:' texto. '-' não existe nesse caso
const PG={
 'Início':["go({pg:'home',sub:null})",{'cruz':['.crz',[472,472,472],[421,421,421]],'água':['b:^Mais 100 ml de água$',[880,1115,2055],[875,1135,2350]],'gasto':['b:^Anotar um gasto$',[1020,1250,2190],[1010,1270,2495]]}],
 'Alimentação':["go({pg:'saude',tab:0,sub:null})",{'começo':['topo',[250,250,250],[250,250,250]],'busca':['#fq',[560,560,560],[560,560,560]]}],
 'Treino':["go({pg:'saude',tab:1,sub:null})",{'começo':['topo',[250,250,250],[250,250,250]],'começar':['b:^Começar treino$',['-',490,490],['-',490,490]],'montar':['b:^Montar meu treino$',[430,'-','-'],[430,'-','-']]}],
 'Dia de treino':["go({pg:'saude',tab:1,sub:null,day:'Qua'})",{'primeira série':['.sets button',['-',590,590],['-',600,600]]}],
 'Overview':["go({pg:'fin',tab:0,sub:null})",{'total':['.dq-n',['-',240,240],['-',240,240]],'contas atrasadas':['t:conta(s)? atrasada',['-',300,300],['-',300,300]],'anotar gasto':['b:^Anotar gasto$',['-',380,380],['-',380,380]],'contas':['t:^Contas bancárias$',['-',540,540],['-',540,540]]}],
 'Fluxo':["go({pg:'fin',tab:2,sub:null})",{'para onde foi':['t:^Para onde foi$',['-',400,440],['-',400,440]]}],
 'Ativos':["go({pg:'fin',tab:3,sub:null})",{'patrimônio':['t:^Patrimônio líquido$',[250,250,250],[250,250,250]]}],
 'Planejar':["go({pg:'fin',tab:1,sub:null})",{'começo':['topo',[250,250,250],[250,250,250]],'anotar':['b:^Anotar entrada ou conta$',[400,400,400],[400,400,400]]}],
 'Projetos':["go({pg:'proj',sub:null,pj:null})",{'começo':['topo',[250,250,250],[250,250,250]],'novo projeto':['b:^Novo projeto$',[480,480,480],[480,480,480]],'primeiro projeto':['b:\\d+ de \\d+( ·|$)|Sem tarefas',['-',660,700],['-',660,715]]}],
 'Menu':["go({pg:'home',sub:null,menu:true})",{'busca':['#mq',[180,180,180],[180,180,180]],'última área':['t:^Projetos$',[480,480,480],[480,480,480]],'ajustes':['b:^Ajustes',[640,640,640],[640,640,640]]}],
 'Ajustes':["go({pg:'home',sub:'dados',menu:false})",{'conta':['t:^Conta e login$|^Conta$',[250,250,250],[250,250,250]],'apagar tudo, por último':['b:^Apagar tudo',[915,915,915],[960,960,960]]}],// três grupos com título
 'Projeto aberto':["go({pg:'proj',sub:null,pj:S.proj.length?0:null})",{'primeiro bloco':['#blk0',['-',550,550],['-',570,570]]}],
 // por último: põe um gasto importado sem categoria. O total e as contas atrasadas ficam na primeira tela; a pergunta vem logo depois
 'Dinheiro com pergunta':["if(S.setup&&S.banks.length&&!S.ev.some(e=>e.i&&/ANA EXEMPLO/.test(e.t)))S.ev.push({d:addDays(today,-2),t:'PIX ENVIADO ANA EXEMPLO',v:-350,r:false,c:'outros',i:1});go({pg:'fin',tab:0,sub:null})",{'total':['.dq-n',['-',240,240],['-',240,240]],'contas atrasadas':['t:conta(s)? atrasada',['-',300,300],['-',300,300]],'pergunta':['t:^O que é este gasto\\?$',['-',540,540],['-',540,540]]}]
};
// ações que mudaram de propósito: [página, casos, como reconhecer, por quê]
const SAIU=[
 ['Início',['vazia','normal','cheia'],/^go\(\{pg:'home',sub:'dados'\}\).* (Conta e sincronização|Já tenho conta)/,'agora chega com a linha da conta aberta'],
 ['Ajustes',['vazia','normal','cheia'],/^go\(\{pg:'home',sub:'dados'\}\).* Conta e sincronização/,'agora chega com a linha da conta aberta'],
 ['Planejar',['normal','cheia'],/scrollIntoView/,'levava ao cartão das contas vencidas, que está logo abaixo; volta quando o cartão espera outra pergunta'],
 ['Alimentação',['vazia','normal','cheia'],/^go\(\{edit:true\}\).* Ajustar meta$/,'virou linha em Mais (o mesmo comando, com a meta ao lado)'],
 ['Overview',['vazia'],/^V\.per=/,'sem conta não há gráfico para trocar de período'],
 ['Dia de treino',['normal','cheia'],/ Passar para outro dia$/,'virou linha em Mais, com o mesmo nome'],
 ['Overview',['vazia','normal','cheia'],/^V\.ofo=1.* Open Finance$/,'agora abre o guia (ofAbre)'],
 ['Menu',['vazia','normal','cheia'],/^go\(\{pg:'fin',tab:0,ofo:1\}\)/,'agora abre o guia (ofAbre)'],
 ['Projetos',['cheia'],/togTask\(1,8|Tarefa 8 /,'“Para fazer” mostra 5 tarefas, não 6; as outras em “Ver todas as tarefas”'],
 ['Fluxo',['vazia'],/ Ver \w+ de \d{4}$/,'sem lançamento nenhum, os 6 meses vazios não aparecem; as setas de mês continuam']];
// o que mudou de lugar com o mesmo comando tem de estar na página
const VIROU=[['Menu',"go({pg:'home',sub:'dados'})"],['Overview','ofAbre()'],['Menu','ofAbre()'],['Alimentação','go({edit:true})'],['Início',"go({pg:'home',sub:'dados',anc:'aj-conta'})"],['Ajustes',"go({pg:'home',sub:'dados',anc:'aj-conta'})"],
 // visual novo: as setas, o mês e as linhas mudaram de rótulo; o comando continua
 ...["fxNav('nutri',-1)", "fxNav('nutri',1)", "folhaAbre('nutri')", "comerJa()", "go({sub:'agua'})", "go({sub:'sono'})", "go({sub:'peso'})", "go({sub:'semana'})", "go({sub:'rec'})", "go({sub:'mp'})", "addWater(1)"].map(j=>['Alimentação',j]),
 // visual novo: as setas, o mês e as linhas mudaram de rótulo; o comando continua
 ...["fxNav('treino',-1)", "fxNav('treino',1)", "folhaAbre('treino')", "sdy('treino','2026-12-28')", "sdy('treino','2026-12-29')", "sdy('treino','2026-12-30')", "sdy('treino','2026-12-31')", "sdy('treino','2027-01-01')", "sdy('treino','2027-01-02')", "sdy('treino','2027-01-03')", "go({tw:true})", "go({sub:'lib'", "go({sub:'ativ'})", "go({sub:'cal'})", "go({sub:'rec'})", "go({sub:'dicas'})"].map(j=>['Treino',j])];
// avisos que continuam à vista (se apareciam antes)
const AVISOS=['A meta acima é um exemplo','Valores médios aproximados','já venceu','já venceram','contas atrasadas','conta atrasada','Seu total mudou','Nunca digite senha','não substitui','Nenhum pagamento é feito','Arquivado: não entra'];
function monta(c){localStorage.setItem('life-gmk','AIza'+'x'.repeat(35));localStorage.setItem('life-ipv','nutri,treino,fin,proj');S.setup=true;if(c==='vazia')return render();S.demo=false;
 S.week.Qua=['Supino reto 4x8','Agachamento livre com barra 4x8','Rosca direta 3x12'];
 if(c==='normal'){for(let i=0;i<20;i++){const d=addDays(today,-i);S.food[d]=[{n:'Pão com ovo',d:'1 unidade',k:260,p:12,c:28,f:10,m:'cafe'}];S.water[d]=600;S.sleep[d]=7}S.hab=['Ler','Meditar'];S.ev.push({d:today,t:'Mercado',v:-86,r:false,c:'mercado'})}normalize();save();render()}
function acha(a){const v=e=>{const b=e.getBoundingClientRect();return b.width&&b.height&&(!e.checkVisibility||e.checkVisibility())},Q=s=>[...document.querySelectorAll('#app '+s)];scrollTo(0,0);
 const tx=e=>((e.innerText||'').trim()||e.getAttribute('aria-label')||'').replace(/\s+/g,' ').trim();
 if(a==='topo'){const s=Q('.strk')[0]||Q('.aib')[0];return s.nextElementSibling?Math.round(s.nextElementSibling.getBoundingClientRect().top):'-'}
 const r=/^[bt]:/.test(a)&&new RegExp(a.slice(2),'i'),e=!r?[...document.querySelectorAll(a)].find(v):Q(a[0]==='b'?'button':'*').find(x=>v(x)&&!x.closest('.strk,.aib,.bar0')&&r.test(tx(x))&&(a[0]==='b'||![...x.children].some(c=>r.test(tx(c)))));
 return e?Math.round(e.getBoundingClientRect().bottom):'-'}
function acoes(){const h=e=>(e.innerText||e.textContent||'').replace(/\s+/g,' ').trim();document.querySelectorAll('#app details').forEach(d=>d.open=true);document.querySelectorAll('.aib').forEach(d=>d.classList.add('ab'));/* os botões da tabela aparecem com ela tocada */document.querySelectorAll('.tbl input').forEach(e=>{e.focus();e.blur()});scrollTo(0,0);
 const R=[...document.querySelectorAll('#app button,#app a,#app input,#app select,#app textarea,#app summary')].map(e=>[e.tagName.toLowerCase(),['onclick','onchange','oninput','href','id'].map(k=>e.getAttribute(k)||'').join('|'),(e.getAttribute('aria-label')||h(e)||e.getAttribute('placeholder')||'').slice(0,80),e.checkVisibility&&!e.checkVisibility()?0:1]);
 return R}
(async()=>{const s=await B.servidor(),nav=await B.playwright().chromium.launch(),erros=[],BASE=(!GRAVAR||SO)&&fs.existsSync(ARQ)?JSON.parse(fs.readFileSync(ARQ,'utf8')):{},NOVA={};let n=0;
 const ok=(c,m)=>{n++;if(!c)erros.push(m)};
 try{for(const c of CASOS)for(const[w,h]of TELAS)for(const tema of FOTOS?['light','dark']:['light']){const{ctx,page,erros:E}=await B.abrir(nav,s.url,{dados:c==='vazia'?'vazio':'demo',largura:w,altura:h,tema,quando:'2026-12-30T10:00:00-03:00'});
   if(c==='cheia')await page.evaluate(B.pesado);await page.evaluate(monta,c);
   for(const p in PG){if(SO&&!p.toLowerCase().includes(SO.toLowerCase()))continue;const[ir,A]=PG[p];await page.evaluate(g=>{V.pj=null;V.day=null;(0,eval)(g);$('toast').style.display='none'},ir);await page.waitForTimeout(80);
    if(FOTOS){fs.mkdirSync(FOTOS,{recursive:true});await page.screenshot({path:path.join(FOTOS,`${p.normalize('NFD').replace(/[^A-Za-z]/g,'')}-${c}-${w}-${tema}.png`),fullPage:c!=='cheia'});continue}
    const L=[];for(const a in A){const[q,l3,l2]=A[a],lim=(w===390?l3:l2)[CASOS.indexOf(c)],v=await page.evaluate(acha,q);L.push(`${a} ${v}`);if(!MEDIR&&!GRAVAR)ok(lim==='-'?true:v!=='-'&&v<=lim,`${p}, ${c}, ${w} px: ${a} em ${v}, limite ${lim}`)}
    if(MEDIR){console.log(`${w} ${c} ${p}: altura ${await page.evaluate(()=>document.documentElement.scrollHeight)} | ${L.join(' | ')}`);continue}
    if(w!==390)continue;
    const txt=await page.evaluate(()=>$('app').innerText.replace(/\s+/g,' ')),X=await page.evaluate(acoes),k=c+' '+p;
    // Início: o que aparece ao tocar em “Mostrar mais” e em “…” também conta
    if(p==='Início'&&!GRAVAR)for(const m of await page.evaluate(()=>{V.plt=1;const P=planoDia();return[...P.L,...P.dep].map(x=>x.k)}))X.push(...(await page.evaluate(m=>{V.plm=m;render()},m),await page.evaluate(acoes)));NOVA[k]={a:X,t:AVISOS.filter(a=>txt.includes(a))};
    if(GRAVAR)continue;const O=BASE[k];if(!O){erros.push('sem base: '+k);continue}
    const ch=x=>x.slice(0,3).join("§").replace(/Versão [\d.-]+/,"Versão"),T=new Map(X.map(x=>[ch(x),x[3]]));
    for(const a of O.a){const y=T.get(ch(a));ok(y!==undefined||SAIU.some(([q,cs,r])=>p===q&&cs.includes(c)&&r.test(a[1]+' '+a[2])),`${k}: sumiu ${a[0]} “${a[2]}” (${a[1].slice(0,70)})`);if(y===0&&a[3])ok(false,`${k}: “${a[2]}” está na página, mas não dá para ver nem abrindo o que está recolhido`)}
    for(const[q,js]of VIROU)if(q===p)ok(X.some(x=>x[1].split(';').some(y=>y.startsWith(js))),`${k}: ninguém mais chama ${js}`);
    for(const a of O.t)ok(txt.includes(a)||p==='Início'&&/^já ven/.test(a)&&/(está atrasada|estão atrasadas)( e .{3,12} hoje)?\. Já pagou\?|Venceu .{5,40} juros\. Já pagou\?/.test(txt)/* no Início, só no Plano do dia */||p==='Planejar'&&a==='contas atrasadas'&&/venceram|atrasadas somam/.test(txt)/* em Planejar, uma vez só */,`${k}: o aviso “${a}” não está à vista`)}
   if(E.length)erros.push(...E.slice(0,3));await ctx.close()}
 if(GRAVAR){fs.writeFileSync(ARQ,'{\n'+Object.entries(Object.assign(BASE,NOVA)).map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n')+'\n}\n');console.log('Base gravada: '+ARQ)}
 }finally{await nav.close();s.fecha()}
 if(erros.length){erros.forEach(e=>console.log('✗ '+e));console.log(`${erros.length} problema(s) em ${n} conferências`);process.exit(1)}if(!GRAVAR&&!MEDIR&&!FOTOS)console.log(`✓ posição: ${n} conferências, 0 problemas`)})().catch(e=>{console.log(e.stack);process.exit(1)});
