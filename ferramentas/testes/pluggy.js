// Pluggy de mentira para os testes de Open Finance (opção {pluggy:true} de logica.js). Nada sai para a rede e nenhum dado é real.
// zera([ids]) começa do zero com essas conexões · bk/cc/inv/tx criam conta, cartão, investimento e lançamento · G guarda o que "o banco" responde (G.erro: {'/caminho':status}) · busca() atualiza · ve() resume
'use strict';
module.exports=`(()=>{const G=window.G={};window.ID='1a2b3c4d-0000-0000-0000-000000000001';window.ID2='1a2b3c4d-0000-0000-0000-000000000002';
window.fetch=async u=>{const U=new URL(u),q=k=>U.searchParams.get(k),J=(j,s)=>new Response(JSON.stringify(j),{status:s||200});G.log.push(U.pathname+U.search);for(const k in G.erro)if((U.pathname+U.search).startsWith(k))return J({},G.erro[k]);
 if(U.pathname==='/auth')return J({apiKey:'k'});const m=U.pathname.match(/^\\/items\\/(.+)/);if(m)return G.items[m[1]]?J(G.items[m[1]]):J({},404);
 if(U.pathname==='/accounts')return J({results:G.acc[q('itemId')]||[]});if(U.pathname==='/v2/transactions')return J({results:(G.tx[q('accountId')]||[]).filter(t=>t.date.slice(0,10)>=q('dateFrom'))});
 if(U.pathname==='/investments')return J({results:G.inv[q('itemId')]||[],totalPages:1});if(U.pathname==='/bills')return G.bills[q('accountId')]?J({results:G.bills[q('accountId')]}):J({},404);return J({},404)};
window.zera=ids=>{S=blank();S.setup=true;normalize();['life-pgs','life-pgh','life-pgd'].forEach(k=>localStorage.removeItem(k));localStorage.setItem('life-pgc',JSON.stringify({i:'x',s:'y',it:ids}));Object.assign(G,{items:{},acc:{},tx:{},inv:{},bills:{},erro:{},log:[]});ids.forEach(i=>{G.items[i]={id:i,status:'UPDATED',connector:{name:'MeuPluggy'}};G.acc[i]=[];G.inv[i]=[]})};
window.bk=(id,n,v,x)=>Object.assign({id,type:'BANK',subtype:'CHECKING_ACCOUNT',number:id,balance:v,name:n,bankData:{institutionName:n}},x);window.cc=(id,n,v,x)=>bk(id,n,v,Object.assign({type:'CREDIT',subtype:'CREDIT_CARD'},x));
window.tx=(id,date,description,v,x)=>Object.assign({id,date:date+'T12:00:00Z',description,amount:v,type:v<0?'DEBIT':'CREDIT',status:'POSTED'},x);window.inv=(name,balance,x)=>Object.assign({name,balance,type:'FIXED_INCOME',status:'ACTIVE'},x);
// salva e abre de novo, como a pessoa faz
window.reabre=()=>{S=JSON.parse(JSON.stringify(S));normalize()};window.busca=async()=>{G.log=[];await ofSync(false);reabre()};
window.ve=()=>S.banks.map(b=>b.n+' '+bv(b)).join(' | ')+' = '+total();window.evs=()=>S.ev.map(e=>[e.d.slice(5),e.t,e.v,e.ac].join(' ')).sort().join(' | ')})()`;
