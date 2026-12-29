// ajustes finais: exercícios refeitos para bater com o passo a passo e com as dicas
import * as L from './lib2.js';const {RE,k,kt,S,F,H,V,U,alt,hips,rest,thigh,tape,jp,M,rod,box}=L;
const st=L.stand,s0={hold:1.0,up:1.5,rest:.4},db={imp:'db'},bar={imp:'bar'},WX=V(1,0,0),WY=V(0,1,0),WZ=V(0,0,1);
const w=(b,n,x,y,z)=>b.world(n,V(x,y,z)),dn=(b,n,v)=>v.clone().applyQuaternion(b.q[b.ix[n]]);
const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
// ---------- elástico e toalha encostados no corpo ----------
RE('Flexão fechada com elástico',L.pushup({x:.12,hz:.40,top:20.4,pole:[.12,.2,-1]}),tape(9,(b,p,h)=>{const n='spine01',y=dn(b,n,WY),q=[[.19,1.36,-.075],[.12,1.375,-.128],[0,1.375,-.135],[-.12,1.375,-.128],[-.19,1.36,-.075]].map(c=>[w(b,n,...c),y]);const a=h.L.at,c=h.R.at,e=s=>w(b,n,s*.235,1.33,.02);return[[a,WZ],[e(1),y],...q.slice(0,2),q[2],...q.slice(3),[e(-1),y],[c,WZ]]}));
const pg=['Ponte de glúteo no chão'];
RE('Elevação pélvica com elástico',()=>({...L.GEN['ponte-de-gluteo-no-chao'].s,id:'elevacao-pelvica-com-elastico',pri:0}),tape(7,(b,p,h)=>{const n='root',y=dn(b,n,WY),q=[[.185,.985,.03],[.12,1.0,.105],[0,1.0,.125],[-.12,1.0,.105],[-.185,.985,.03]].map(c=>[w(b,n,...c),y]);return[[V(.30,.02,q[0][0].z),WZ],...q,[V(-.30,.02,q[4][0].z),WZ]]},{w:.06}),{arm:{flat:[.31,.028,-.03],dir:[.06,0,1],pole:[1,.3,0]}});
const towp=(z,y)=>(b,p,h)=>[[h.L.at.clone().add(V(.0,0,-.07)),WY],[h.L.at,WY],[V(.035,y,z),WY],[V(.02,y,z+.032),WY],[V(-.02,y,z+.032),WY],[V(-.035,y,z),WY],[h.R.at,WY],[h.R.at.clone().add(V(0,0,-.07)),WY]];
const towu=(z,y)=>(b,p,h)=>[[h.L.at.clone().add(V(0,0,-.07)),WY],[h.L.at,WY],[V(.035,y,z),WY],[V(.02,y,z+.032),WY],[V(-.02,y,z+.032),WY],[V(-.035,y,z),WY],[h.L.at.clone().add(V(-.012,0,0)),WY]];
const same=(n,b)=>()=>({...L.GEN[n].s,pri:0,...(b?{bnd:0}:{})}),T={cloth:1,w:.06};
RE('Remada em pé com toalha',same('remada-em-pe-com-toalha',1),tape(8,towp(.62,1.12),T),{id:'remada-em-pe-com-toalha'});
RE('Remada agachado com toalha',same('remada-agachado-com-toalha',1),tape(8,towp(.62,.92),T),{id:'remada-agachado-com-toalha'});
RE('Remada unilateral com toalha',same('remada-unilateral-com-toalha',1),tape(7,towu(.62,1.12),T),{id:'remada-unilateral-com-toalha'});
RE('Remada com toalha com um braço',same('remada-com-toalha-com-um-braco',1),tape(7,towu(.62,1.08),T),{id:'remada-com-toalha-com-um-braco'});
RE('Extensão de tríceps com toalha',st({scap:8}),{armL:{u:S(174,.10),f:S(k(290,181),-.16),g:'neu'},armR:{bone:'spine03',bat:k([.0,1.02,-.19],[.0,1.24,-.19]),ax:[0,1,0],palm:[0,0,1],pole:[1,-.5,-.4]},az:150,el:4},tape(4,(b,p,h)=>[[h.L.at.clone().add(V(0,.09,.01)),WX],[h.L.at,WX],[h.R.at,WX],[h.R.at.clone().add(V(0,-.12,0)),WX]],T));
// ---------- peso apoiado nas costas ----------
const onb=(y,z=-.128)=>({dyn:{make:()=>({p:L.plateM(.19,.05)}),upd:(d,b)=>{const c=w(b,'spine01',0,y,z).add(w(b,'spine03',0,y,z)).multiplyScalar(.5);d.p.position.copy(c);const q=b.q[b.ix.spine01].clone().slerp(b.q[b.ix.spine03],.5);d.p.quaternion.copy(q).multiply(L.rot(L.Y,90))}}});
RE('Flexão profunda entre bancos com peso',same('flexao-profunda-entre-bancos-com-peso'),onb(1.27),{id:'flexao-profunda-entre-bancos-com-peso'});
RE('Prancha com peso',same('prancha-com-peso'),onb(1.17),{id:'prancha-com-peso'});
// ---------- isometrias ----------
RE('Prancha sapo (frog stand)',{body:{y:k(.585,.60),z:-.235,lean:k(102,105),spine:14,upper:4,neck:-14,headq:-26,shrug:-6,scap:-12},legs:{ang:[36,-104],out:.72,out2:.05,pl:40},arm:{flat:[.21,.014,.12],dir:[.3,0,1],pole:[1,.2,-.6]},mat:1,floor:.012,az:58,el:8,hold:.8});
RE('Isometria de peitoral',st(),{armL:{on:k([.0,1.25,.27],[.0,1.29,.235]),dir:[-.15,1,.2],palm:[-1,0,0],pole:[1,-.25,.1]},armR:{on:k([.0,1.25,.27],[.0,1.29,.235]),dir:[-.15,1,.2],palm:[-1,0,0],pole:[1,-.25,.1]},hold:.8,az:28});
// ---------- alongamentos ----------
RE('Mobilidade de ombro sentado no rolo',{body:{y:.105,z:0,lean:k(-2,-20),spine:k(3,-5),neck:k(3,6),scap:k(4,-12),shrug:k(-3,-4)},legL:{ang:[91,92],out:.10,out2:.05,pl:5},legR:{foot:[.15,.012,.42],yaw:8,pole:[.15,1,.3]},arm:{flat:k([.21,.172,-.30],[.21,.172,-.46]),dir:[.1,-.05,-1],pole:[.35,.4,-1]},dyn:{make:()=>({r:rod(V(-.36,.09,0),V(.36,.09,0),.075,M.pad)}),upd:(d,b,p,h)=>{const z=(h.L.at.z+h.R.at.z)/2+.01;d.r.set(V(-.36,.09,z),V(.36,.09,z))}},mat:1,floor:.012,az:125,el:9,...s0});
RE('Alongamento do dorsal na parede',{body:{y:.955,x:k(-.02,.055),z:0,lean:2,side:k(4,-24),spine:-2,neck:0,scap:4,shrug:k(-2,6)},legL:{foot:[.10,0,-.03],yaw:4},legR:{foot:[.16,0,.02],yaw:4},armL:{flat:[.395,1.80,.02],dir:[0,1,.12],palm:[1,0,0],pole:[.6,.2,1]},armR:rest,ex:()=>[box(.05,1.96,1.0,M.frame,.435,.98,0)],az:-152,el:5,...s0});
RE('Alongamento do corredor',{body:{y:k(.90,.80),z:k(-.05,-.17),lean:k(10,52),spine:k(-2,0),neck:0,scap:4,shrug:-3},legL:{foot:[.11,.016,.40],yaw:4,pitch:-22,pole:[.05,.5,1]},legR:{foot:[.12,0,-.14],yaw:12},arm:L.knee(.80),az:66,el:6},s0);
RE('Alongamento de panturrilha com o pé no banco',{body:{y:.935,z:-.10,lean:k(8,46),spine:k(-2,2),neck:0,scap:4,shrug:-3},legR:{foot:[.11,0,-.12],yaw:8},legL:{foot:[.11,.444,.66],yaw:2,pitch:k(2,-24),pole:[.05,1,.6]},arm:L.knee(.86),pads:[L.across(.43,.68,1.0,.34)],az:64,el:7},s0);
RE('Alongamento lateral deitado no chão',L.side(),{body:{y:.178,z:0,lean:-85,spin:-90,twist:k(0,34),spine:k(0,-6),neck:0,scap:0,shrug:-2},legL:{ang:[42,-34],b:1,out:.05,pl:20},legR:{ang:[42,-34],b:1,out:-.05,pl:20},armR:{T:1,u:S(174,-.05),f:S(178,-.02),open:1,palm:[0,0,1]},armL:{T:1,u:k([.05,-.35,1],[.95,.35,-.25]),f:k([-.05,-.30,1],[.95,.45,-.25]),open:1,palm:[-.2,0,1]}},s0);
RE('Alongamento de dorsal de quatro apoios',{body:{y:k(.50,.41),z:k(-.22,-.37),lean:k(86,103),spine:k(0,2),neck:-2,scap:k(-6,4),shrug:k(0,6)},legs:p=>({ang:[L.lerp(4,46,p),-90],out:.07,out2:.01,pl:42}),armL:{flat:k([.18,.014,.30],[.12,.014,.46]),dir:[0,0,1],pole:[.6,0,-1]},armR:{flat:[.19,.014,.24],dir:[-.2,0,1],pole:[.8,.2,-.5]},mat:1,floor:.012,az:64,el:11},s0);
// ---------- abdômen ----------
RE('Abdominal com anilha',L.cr(),{legs:{ang:k([174,168],[172,166]),out:.03,pl:14},arm:{u:S(k(178,168),-.02),f:S(k(180,170),-.06),g:'neu'},imp:'plate',pln:[0,1,.05]});
RE('Abdominal reverso no rolo',L.rev(),{legs:{ang:k([150,50],[176,62]),out:.03,pl:14},arm:{flat:[.20,.172,-.80],dir:[.05,-.15,-1],palm:[0,-1,0],pole:[1,.5,.2]},ex:()=>[rod(V(-.40,.09,-.80),V(.40,.09,-.80),.075,M.pad)]});
const vb={bnd:[['L',[.16,.12,-1.45,1]],['R',[-.16,.12,-1.45,1]]],imp:'hnd'};
for(const n of['Abdominal V com elástico','Abdominal V alternado com elástico'])RE(n,same(L.idOf(n),1),vb,{id:L.idOf(n),arm:{u:S(k(200,118),.05),f:S(k(204,122),.02),g:'pro'}});
RE('Elevação de pernas alternada sentado com barra',{body:{y:.112,z:0,lean:-36,spine:16,neck:6,headq:4,scap:6,shrug:4},legs:0,alt:1,legL:{ang:(p,q)=>L.ev(k([100,98],[142,138]),Math.max(0,q)),out:.05,pl:25},legR:{ang:(p,q)=>L.ev(k([100,98],[142,138]),Math.max(0,-q)),out:.05,pl:25},arm:{T:1,u:S(172,.14),f:S(180,.02),g:'pro'},armp:1,w:.26,mat:1,floor:.012,az:62,el:8},bar);
// ---------- parceiro ----------
const pr=(pos,post,arm)=>({partner:{pos,...post,...arm}}),lerpV=(a,c,t)=>a.clone().lerp(c,t);
RE('Elevação de pernas com empurrão do parceiro',same('elevacao-de-pernas-com-empurrao-do-parceiro'),{id:'elevacao-de-pernas-com-empurrao-do-parceiro',up:1.0,arm:{at:[.20,.13,-.74],ax:[0,1,0],palm:[-1,0,0],pole:[1,.2,.1]}},pr([0,-.74,0],{...L.bent(30,14),legs:{foot:[.20,0,-.03],yaw:4}},{armL:{hold:(b,p)=>lerpV(jp(b,'foot.L').add(V(.02,.05,-.09)),V(.16,1.02,-.22),sm(p/.4))},armR:{hold:(b,p)=>lerpV(jp(b,'foot.R').add(V(-.02,.05,-.09)),V(-.16,1.02,-.22),sm(p/.4))}}));
RE('Elevação de joelhos com empurrão do parceiro',same('elevacao-de-joelhos-com-empurrao-do-parceiro'),{id:'elevacao-de-joelhos-com-empurrao-do-parceiro',up:1.0,az:78},pr([0,1.02,180],L.bent(12,8),{armL:{hold:(b,p)=>lerpV(V(-.17,1.30,.66),jp(b,'lowerleg01.R').add(V(0,.075,0)),sm((p-.55)/.45))},armR:{hold:(b,p)=>lerpV(V(.17,1.30,.66),jp(b,'lowerleg01.L').add(V(0,.075,0)),sm((p-.55)/.45))}}));
RE('Russian twist com medicine ball e parceiro',same('russian-twist-com-medicine-ball-e-parceiro'),pr([0,1.0,180],L.kneel({y:.47,lean:60,spine:10,neck:-14,headq:-10}),{mat:0,armL:{hold:b=>jp(b,'foot.R').add(V(0,.075,.05))},armR:{hold:b=>jp(b,'foot.L').add(V(0,.075,.05))}}),{az:78,el:14});
// ---------- alcance e continuidade ----------
const mod=(n,...p)=>RE(n,same(L.idOf(n)),...p),spec=n=>L.GEN[L.idOf(n)].s,bd=(n,o)=>({body:{...spec(n).body,...o}});
mod('Crucifixo inverso deitado na polia',{arm:{u:F(k(188,96),k(.05,.12)),f:F(k(196,92),k(.05,.12)),g:{pf:[0,.1,1]}}});
mod('Remada alta sumô com kettlebell',{arm:{u:k([-.02,-1,.05],[1,.10,.15]),f:k([-.14,-1,.05],[-.85,-.45,.25]),g:{pf:[0,0,-1]}}});
RE('Barra fixa arqueiro',L.hang({x:.52,dx:k(0,.21),tz:-.14}));
mod('Abdominal casulo',{up:1.9});mod('Elevação de pernas no banco inclinado',{up:1.65,legs:{ang:k([64,56],[138,130]),out:.03,pl:24}});mod('Flexora na bola com chute diagonal',{up:1.9});mod('Elevador invertido nas argolas',{up:1.9});
mod('Extensão lombar na bola com joelhos fora do chão',{legs:{ball:[.16,-.90],pitch:56}});
mod('Abdominal reverso suspenso',{legs:{foot:k([.09,.26,-.91],[.09,.26,-.44]),pitch:84,yaw:0,pole:[0,-1,.4]}});
mod('Alongamento de quadríceps de quatro apoios',{legL:{ang:k([-2,-150],[-12,-191]),out:.05,pl:30}});
mod('Círculos com os joelhos',bd('Círculos com os joelhos',{lean:42}));
mod('Flexão invertida apoiado nos cotovelos',bd('Flexão invertida apoiado nos cotovelos',{y:k(.11,.235)}));
mod('Desenvolvimento militar pegada aberta',{w:.43});

// ---------- revisão exercício × passo a passo × dicas ----------
const from=(src,...p)=>()=>Object.assign({...L.GEN[L.idOf(src)].s,pri:0},...p);
const cp=(n,src,...p)=>RE(n,from(src,{id:L.idOf(n)}),...p);
// ombros
RE('Desenvolvimento com rotação e elástico',st({twist:(p,q)=>-26*q}),{alt:1,armL:L.over().arm,armR:L.over().arm},{imp:'hnd',bnd:[['L',b=>jp(b,'foot.L')],['R',b=>jp(b,'foot.R')]]});
mod('Elevação lateral unilateral com apoio',{body:{y:.945,x:.16,z:0,lean:0,side:0,spin:0,spine:-2,neck:2,scap:6,shrug:-4},place(b){const q=L.rot(L.Z,-13);b.torso({pos:V(0,0,0),lean:0,spine:-1,neck:2,scap:6,shrug:-4,side:-13});const r=jp(b,'upperleg01.L').add(jp(b,'upperleg01.R')).multiplyScalar(.5);b.torso({pos:V(.10,.945,0).sub(r),lean:0,spine:-1,neck:2,scap:6,shrug:-4,side:-13})},legL:{foot:[-.02,0,0],yaw:8},legR:{foot:[.24,0,0],yaw:8},legs:0});
for(const n of['Rotação externa na polia','Rotação externa de ombro com braço elevado','Rotação externa deitado de lado com halter'])mod(n,{pri:['cuff'],sec:['reardelt']});
RE('Flexão escapular',L.pushup({str:1,pf:()=>.02,top:16.5,dp:k([0,0,0],[0,0,0]),t:{scap:k(16,-14),upper:k(-3,5)}}),{az:62});
RE('Flexão escapular inclinada',L.pushup({str:1,hy:.43,hz:.36,top:38,bot:24,pf:()=>.03,dp:k([0,0,0],[0,0,0]),t:{scap:k(16,-14),upper:k(-3,5)}}),{pads:[L.across(.44,.38,1.1,.32)],az:62});
RE('Flexão plus',L.pushup({str:p=>p<.5?1-sm(p/.3):sm((p-.5)/.25),pf:p=>L.ev(kt([0,.42,.75,1],0,1,.02,.02),p),top:16.5,t:{scap:kt([0,.42,.75,1],2,14,10,-14),upper:kt([0,.75,1],0,0,5)}}),{up:2.2});
RE('Planche inclinada',L.pushup({str:1,top:19,bot:19,x:.22,hz:.34,dp:k([0,.012,0],[0,.005,.16]),dir:[.5,0,1]}),{arm:{flat:[.22,.016,.42],dir:[.5,0,1],pole:[.6,.1,-.6]},hold:.8});
// peito
const topk=[0,.36,.72,1],pk=p=>L.ev(kt(topk,0,1,0,0),p);
RE('Flexão com chute para fora',L.pushup({pf:pk}),{legL:{ang:k([-74,-74],[-92,-92]),out:kt([0,.62,1],.05,.05,.95),pl:0},up:2.2});
RE('Flexão com chute por dentro',L.pushup({pf:pk,t:{twist:kt([0,.62,1],0,0,-10)}}),{legL:{ang:kt([0,.62,.82,1],[-74,-74],[-80,-80],[-4,-106],[66,-72]),out:kt([0,.62,1],.05,.05,-.62),pl:35},up:2.2});
// costas
RE('Elevação de joelhos na barra com ajuda',same('elevacao-de-joelhos-na-barra-com-ajuda'),pr([0,-.50,0],L.bent(10,10),{armL:{hold:b=>b.world('spine05',V(.165,1.08,-.03)),dir:[-.25,.1,1],palm:[-1,0,.1]},armR:{hold:b=>b.world('spine05',V(-.165,1.08,-.03)),dir:[-.25,.1,1],palm:[-1,0,.1]}}),{az:58});
// braços
RE('Rosca alta com halteres',st(),{arm:{u:F(92,.04),f:F(k(96,222),.05),g:'fly'},az:18},db);
cp('Tríceps coice','Tríceps coice unilateral');
RE('Mergulho impossível',L.dipp({d:.285,z1:-.215,l0:0,l1:10}),{arm:{at:[.28,1.15,0],ax:[0,0,1],palm:[-.25,-1,0],pole:k([.25,.1,-1],[.02,-.35,-1])}});
RE('Tríceps concentrado na polia',L.hkneel({lean:30,z:-.04,y:.53}),{armL:{u:S(46,-.02),f:S(k(128,50),-.02),g:'pro'},armR:L.knee(.5),only:'L',imp:'hnd',cab:[['L',[.12,1.9,1.02]]],az:62});
RE('Rosca Scott na bola suíça',{...L.kneel(),body:{y:.41,z:-.42,lean:42,spine:2,neck:-6,headq:-12,scap:14,shrug:2},legs:{ang:[36,-93],out:.10,out2:.02,pl:42},ball:[0,.285,.075],ballr:.285,az:58},{arm:{u:S(68,.04),f:S(k(76,186),0),g:'sup'}},db);
RE('Tríceps coice na bola suíça',{body:{y:.475,z:-.40,lean:80,spine:0,neck:-10,headq:-14,scap:4,shrug:-3},legs:{ang:[34,-90],out:.13,out2:.04,pl:42},ball:[0,L.BR,-.02],az:60,el:9,mat:1,floor:.012},L.kick(),db);
const lie2=tw=>({ex:()=>[box(.24,.10,.34,M.frame,.20,.05,.62)],body:{y:.118,z:0,lean:70,spine:-10,upper:-6,neck:-8,headq:-10,scap:0,shrug:-2},legs:{ang:[-91,-90],out:.06,pl:42},armL:{u:S(44,.10),f:[-.04,-.01,1],g:'neu',tw},armR:{flat:[.20,.016,.62],dir:[.25,0,1],palm:[0,-1,0],pole:[1,-.2,-.3]},only:'L',imp:'db',mat:1,floor:.012,az:52,el:14});
RE('Pronação no chão com halter',lie2(k(-88,82)));RE('Supinação no chão com halter',lie2(k(82,-88)));
RE('Rosca com o peso do corpo deitado',{...L.side(),body:{y:.178,z:0,lean:-85,spin:-90,side:k(0,-30),spine:k(2,10),neck:k(0,-8),scap:4,shrug:-2},legR:{ang:[96,10],b:1,out:.02,pl:20},legL:{ang:[14,-30],b:1,out:.02,pl:25},armR:{hold:b=>jp(b,'lowerleg01.R').add(V(.02,.055,-.02)),dir:[1,.4,.9],palm:[0,-1,0],pole:[.4,-1,.3]},armL:L.chestX,az:-28,el:18});
mod('Mergulho sentado na máquina',{pads:[L.BACK,L.SEAT],ex:()=>[rod(V(0,.40,-.12),V(0,.95,-.215),.022,M.frame)]});
RE('Supino fechado com halteres',L.flat(),{arm:{u:k([.30,-.72,.55],[.02,1,.10]),f:k([-.18,1,.04],[-.18,1,0]),g:'neu'},w:.066},db);
// abdômen
mod('Elevação de pernas sentado',{legs:{ang:k([90,82],[128,120]),out:.03,pl:25},body:{y:.50,z:.0,lean:k(-34,-28),spine:k(4,12),neck:4,headq:4,scap:-4,shrug:0}});
mod('Butt-up (prancha subindo o quadril)',{place(b,p){L.body(b,V(0,L.lerp(.255,.575,p),L.lerp(.0,.035,p)),L.lerp(80,112,p),{spine:L.lerp(0,4,p),neck:-2,headq:-4,scap:-8,shrug:0})},az:62});
// pernas
mod('Prancha lateral com os pés no banco',{body:{y:k(.36,.455),z:0,lean:k(-84,-88),side:k(-9,0),spin:-90,spine:0,neck:0,scap:0,shrug:0},legL:{ang:[0,0],b:1,out:-.02,pl:15},legR:{ang:[0,0],b:1,out:.0,pl:15}});
mod('Salto da caixa caindo numa perna',{ex:()=>[box(.7,.45,.5,M.frame,0,.225,-.52)]});

RE('Maltese',L.planche({y:.315,hz:.06}),{arm:{flat:[.60,.014,.12],dir:[.8,0,1],pole:[.6,.4,-.6]}});
RE('Maltese com pernas abertas',L.planche({y:.315,hz:.06,legs:{ang:[-91,-91],out:.7,pl:45}}),{arm:{flat:[.60,.014,.12],dir:[.8,0,1],pole:[.6,.4,-.6]}});

mod('Mergulho invertido',{place:L.dipp({ax:[1,0,0],palm:[0,-1,.2],nobar:1,y:1.1,z1:.12,d:.42}).place});
RE('Mergulho apoiado nos cotovelos',L.floorS({lean:k(-60,-25),y:.115,spine:k(-4,2),neck:k(6,2),headq:6}),{arm:{flat:[.25,.02,-.215],dir:[.1,0,1],pole:[.2,-.5,-1]}});
cp('Puxada em pé com corda','Pulldown com braços estendidos com corda',{az:62});
mod('Escalador cruzado',{legL:{ang:(p,q)=>L.ev(kt([0,.5,1],[-72,-72],[4,-92],[72,-66]),Math.max(0,q)),out:(p,q)=>L.ev(k(.05,-.55),Math.max(0,q)),pl:30},legR:{ang:(p,q)=>L.ev(kt([0,.5,1],[-72,-72],[4,-92],[72,-66]),Math.max(0,-q)),out:(p,q)=>L.ev(k(.05,-.55),Math.max(0,-q)),pl:30}});
mod('Flexão aranha',{legL:{ang:kt([0,.5,1],[-74,-74],[-26,-112],[72,-92]),out:k(.05,1.3),out2:k(.03,.25),pl:20}});
const FL=[.285,.016,.46],hnd=(m,t,d,pm)=>({flat:kt([0,.62,.80,1],FL,FL,m,t),abs:1,dir:kt([0,.62,1],[-.03,0,1],[-.03,0,1],d),palm:kt([0,.62,.8,1],[0,-1,0],[0,-1,0],pm[0],pm[1]),pole:kt([0,.62,1],[.75,.15,-.75],[.75,.15,-.75],[1,-.3,-.2])}),pz=(o={})=>L.pushup({pf:p=>L.ev(kt([0,.34,.62,1],0,1,0,0),p),...o});
RE('Flexão com toque no ombro',pz(),{armL:hnd([.16,.24,.54],[-.13,.465,.50],[-1,.35,.05],[[-.2,.2,-1],[0,1,-.2]]),up:2.4});
RE('Flexão com toque no peito',pz(),{armL:hnd([.18,.22,.50],[-.06,.435,.33],[-1,.25,-.25],[[-.2,.2,-1],[0,1,0]]),up:2.4});
RE('Flexão com elevação de um braço',pz({t:{twist:kt([0,.62,1],0,0,-6)}}),{armL:hnd([.24,.22,.74],[.17,.60,1.06],[0,.12,1],[[-.6,-.8,0],[-1,-.2,0]]),up:2.4});
RE('Flexão com prancha lateral',L.pushup({pf:p=>L.ev(kt([0,.28,.5,1],0,1,0,0),p),t:{spin:kt([0,.5,1],0,0,72)}}),{armL:{flat:kt([0,.5,.75,1],FL,FL,[.62,.55,.48],[.16,1.27,.40]),abs:1,dir:kt([0,.5,.75,1],[-.03,0,1],[-.03,0,1],[1,.1,.2],[.1,1,0]),palm:kt([0,.5,1],[0,-1,0],[0,-1,0],[1,0,.3]),pole:[.75,.15,-.75]},az:-50,armR:{flat:kt([0,.5,1],[.27,.016,.46],[.27,.016,.46],[.10,.016,.46]),dir:[-.05,0,1],pole:[.75,.15,-.75]},up:2.4});
const ctch={flat:k([.17,.84,.06],[.23,.42,.60],[.27,.016,.66]),dir:k([-.15,.45,1],[-.05,.6,1],[-.05,0,1]),palm:[0,-1,.0],pole:[.8,-.4,-.6]};
mod('Flexão nórdica',{arm:ctch,armL:0,armR:0});cp('Flexão nórdica com ajuda das mãos','Flexão nórdica',{up:1.9,az:60});
RE('Rosca com joelho apoiado na bola suíça',{body:{y:.935,z:0,lean:2,spine:-2,neck:2,scap:6,shrug:-4},legL:{foot:[.13,0,.02],yaw:8},legR:{ang:[2,-86],out:.03,pl:35},ball:[-.11,L.BR+.02,-.02],ballr:L.BR+.02,az:44,el:7},L.curl(),db);
RE('Rosca concentrada com a perna',L.sit({lean:k(24,10),spine:k(8,2)}),{legL:{ang:k([84,-4],[126,34]),out:.16,out2:.08,pl:15},legR:{foot:[.20,0,.42],yaw:12,pole:[.25,1,.6]},legs:0,armL:{hold:b=>{const a=jp(b,'upperleg01.L'),c=jp(b,'lowerleg01.L'),d=c.clone().sub(a).normalize();return a.lerp(c,.80).add(V(0,-d.z,d.y).multiplyScalar(.075)).add(V(.015,0,0))},dir:[-1,.1,.15],palm:[0,1,-.1],pole:[1,-.1,-.6]},armR:thigh,az:62});
mod('Elevação alternada de braços na bola suíça',{arm:{u:k([.34,-.66,.85],[.15,.10,1]),f:k([.02,-.42,1],[.05,.12,1]),open:1}});
mod('Extensão lombar na bola com braços esticados',{arm:{u:k([.30,-.62,.95],[.12,.02,1]),f:k([.02,-.30,1],[.0,.02,1]),open:1,palm:[0,-1,0]}});
mod('Supino no chão unilateral com barra',{armR:{flat:[.52,.014,-.30],dir:[1,0,.35],palm:[0,-1,0],pole:[.2,1,-.2]}});
RE('Flexão de tríceps deitado de lado',L.side({side:k(0,20)}),{armR:L.chestX,armL:{flat:[-.30,.014,-.40],abs:1,dir:[-.1,0,-1],pole:[-.2,1,.6]}});
mod('Prancha invertida com elevação de perna',{legL:{ang:kt([0,.25,1],[70,76],[82,88],[150,150]),out:.03,pl:0}});
mod('Abdominal grupado na polia',{legs:{ang:k([116,56],[158,74]),out:.03,pl:14}});
mod('Abdominal lateral na polia no bosu',{legL:{ang:[30,-10],b:1,out:.30,pl:10},legR:{ang:[4,-2],b:1,out:-.20,pl:10}});
mod('Elevação lateral unilateral no banco inclinado',{legL:{ang:[14,-14],b:1,out:.20,pl:0},legR:{ang:[4,-14],b:1,out:-.10,pl:0}});
mod('Alongamento de quadril e dorsal no rolo',{legR:{ang:[-4,-8],b:1,out:-.06,pl:15}});
mod('Alongamento de quadril no rolo',{legR:{ang:[-4,-8],b:1,out:-.06,pl:15}});
mod('Alongamento lateral de dorsal no rolo',{legR:{ang:[20,-30],b:1,out:-.10,pl:15},legL:{ang:[4,0],b:1,out:.04,pl:15}});
mod('Abdominal cotovelo no joelho',{armR:L.behindHead});
mod('Landmine 180',{armL:{at:p=>[.03+.50*Math.sin((p*2-1)*1.2),1.12+.26*Math.cos((p*2-1)*1.5),.70-.10*Math.abs(p*2-1)],abs:1,ax:[0,1,-.3],palm:[-1,0,0],pole:[1,-.8,-.2]},armR:{at:p=>[-.03+.50*Math.sin((p*2-1)*1.2),1.12+.26*Math.cos((p*2-1)*1.5),.70-.10*Math.abs(p*2-1)],abs:1,ax:[0,1,-.3],palm:[1,0,0],pole:[1,-.8,-.2]}});
mod('Agachamento ajoelhado com barra',{legs:p=>({ang:[L.lerp(0,52,p),-92],out:.12,out2:.02,pl:50})});mod('Extensão de quadril ajoelhado com elástico',{legs:p=>({ang:[L.lerp(36,0,p),-92],out:.10,out2:.02,pl:50})});

mod('Alongamento de quadril e dorsal no rolo',{body:{y:.26,z:k(-.05,.05),lean:-80,spin:-90,side:-16,spine:0,neck:0,scap:0,shrug:0}});
mod('Alongamento de quadril no rolo',{body:{y:.26,z:k(-.05,.08),lean:-80,spin:-90,side:-16,spine:0,neck:0,scap:0,shrug:0}});
mod('Supino no chão unilateral com barra',{arm:0,armL:L.press({neu:1,low:[.55,-.28,.45]}).arm});
mod('Stalder press',{body:{y:kt([0,.5,1],.35,.955,1.03),z:kt([0,.5,1],-.14,-.10,0),lean:kt([0,.5,1],62,140,180),spine:kt([0,.5,1],14,8,-3),neck:-6,headq:-10,shrug:-8,scap:-6}});
{const q=spec('Lagarta (inchworm)');mod('Lagarta (inchworm)',{body:{...q.body,y:kt([0,.4,1],.95,.88,.42),z:kt([0,.4,1],-1.05,-.66,-.07)}})}
mod('Butt-up (prancha subindo o quadril)',{legs:{ball:[.09,-.755],pitch:k(80,58)}});

// ---------- originais refeitos: desciam menos do que a dica pede ----------
const ef={ecc:'ef'};
L.SUB('push-up',L.pushup({top:18.8,bot:4.6}),ef);
L.SUB('wide-push-up',L.pushup({x:.42,hz:.46,top:16.6,bot:4.2,dir:[.25,0,1]}),ef);
L.SUB('feet-elevated-push-up',L.pushup({fy:.42,top:3.2,bot:-9.5,hz:.48}),{pads:[L.across(.43,-.86,1.1,.32)]},ef);
L.SUB('incline-push-up',L.pushup({hy:.43,hz:.36,top:38.5,bot:23}),{pads:[L.across(.44,.38,1.1,.32)]},ef);
L.SUB('dumbbell-squat',L.sq({l:32}),L.dbs,ef);
mod('Flexão com joelhos apoiados',{place:L.pushup({knees:1,top:34,bot:6}).place});
mod('Flexão inclinada no caixote',{place:L.pushup({hy:.50,hz:.36,top:43,bot:26}).place});
mod('Afundo reverso cruzado',{body:{...spec('Afundo reverso cruzado').body,y:k(.963,.555)}});
mod('Afundo com o pé da frente no step',{body:{...spec('Afundo com o pé da frente no step').body,y:k(.90,.535)}});
// 29/12 última conferência
mod('Abdominal reverso suspenso',{place(b,p){L.body(b,V(0,L.lerp(.52,.66,p),L.lerp(-.06,-.02,p)),L.lerp(87,98,p),{spine:L.lerp(0,14,p),neck:-4,headq:-4,scap:-6,shrug:0})},legs:{foot:k([.09,.38,-.94],[.09,.38,-.46]),yaw:0,pitch:84,pole:[0,-1,.4]},az:80});
mod('Prancha serra no rolo (body saw)',{place(b,p,q,i){L.pushup({top:9.5,pf:()=>0,fy:.02}).place(b,0,0,i);const h=b.p[0].clone();L.body(b,V(0,h.y-.01-L.lerp(0,.035,p),h.z+L.lerp(-.13,-.27,p)),83,{neck:0,headq:-4,scap:-8,shrug:0})},legs:{ang:k([-79.8,-79.8],[-82.2,-82.2]),out:.05,pl:10},az:75});
for(const n of ['Abdominal reverso suspenso','Butt-up (prancha subindo o quadril)','Recolhimento na bola suíça','Prancha serra no rolo (body saw)'])mod(n,{el:2});
