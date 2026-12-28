import * as L from './lib2.js';const {D,W,O,k,kt,S,F,H,V,U,alt,hips,rest,thigh,sides,sideL,gym,cr,su,bcr,rev,table,wideS,pushup}=L;
const db={imp:'db'},bar={imp:'bar'},kb={imp:'kb'},st=L.stand,hd={arm:L.behindHead},cx={armL:L.chestX,armR:{...L.chestX,on:[-.10,1.33,.185]}};
const fwdA=(a0=60,a1=60)=>({arm:{u:S(k(a0,a1),.04),f:S(k(a0+4,a1+4),0),open:1}});
const back={arm:{T:1,u:S(172,.06),f:S(178,-.02),open:1}};
const hold={hold:.8};
D('Abdominal 3/4',su({top:-40}),hd);
D('Abdominal de um quarto',cr({upper:k(0,20),spine:k(0,6)}),hd);
D('Curl-up (abdominal curto)',cr({upper:k(0,22),spine:k(0,8)}),cx,{arm:{flat:[.10,.02,.18],dir:[.1,0,1]}},{armL:{u:S(k(84,84),.12),f:S(k(88,88),0),open:1,palm:[0,-1,0]},armR:{u:S(84,.12),f:S(88,0),open:1,palm:[0,-1,0]}});
D('Meio abdominal',su({top:-46}),fwdA(86,64));
D('Meio abdominal com mãos atrás da cabeça',su({top:-46}),hd);
D('Abdominal com anilha',cr(),{arm:{T:1,u:S(70,.10),f:S(140,-.5),g:'neu'}},{arm:{on:[.10,1.36,.17],dir:[-.6,.6,0],palm:[0,0,-1],pole:[1,-.6,-.2]},...wplate()});
function wplate(){return{dyn:L.at('spine01',[0,1.36,.185],()=>{const g=new L.THREE.Group(),m=L.plateM(.15,.045);m.rotation.y=Math.PI/2;g.add(m);return g}).dyn}}
const hug={arm:{on:[.10,1.36,.17],dir:[-.6,.6,0],palm:[0,0,-1],pole:[1,-.6,-.2]},...wplate()};
D('Abdominal com barra acima do peito',su(),{arm:{u:S(kt([0,1],180,164),.04),f:S(kt([0,1],180,166),0),g:'pro'}},bar,{w:.22});
D('Abdominal com joelhos abertos',cr(),hd,{legs:{foot:[.05,.02,.40],yaw:60,pole:[1.6,.5,.2]},az:42});
D('Abdominal sapo',cr(),hd,{legs:{foot:[.04,.03,.34],yaw:70,pole:[1.8,.4,.1]},az:36});
D('Abdominal completo com braços acima da cabeça',su(),{arm:{T:1,u:S(172,.05),f:S(178,-.02),open:1}});
D('Abdominal completo com braços cruzados',su(),cx);
D('Abdominal completo com braços esticados',su({legs:{ang:k([90,90],[90,90]),out:.05,pl:10}}),{arm:{u:S(kt([0,1],268,84),.05),f:S(kt([0,1],270,86),0),open:1}});
D('Abdominal completo com joelhos dobrados',su(),fwdA(180,74));
const partner={ex:()=>[L.rod(V(-.24,.16,.50),V(.24,.16,.50),.05,L.M.pad),L.rod(V(-.24,.02,.50),V(-.24,.16,.50),.02,L.M.frame),L.rod(V(.24,.02,.50),V(.24,.16,.50),.02,L.M.frame)]};
D('Abdominal completo com os pés presos',su(),hd,partner);
D('Abdominal Janda',su(),cx,{...partner,pads:[]});
D('Abdominal negativo',su({top:-20}),fwdA(86,60),{up:2});
D('Abdominal casulo',cr(),{body:{y:.098,lean:-90,spine:k(0,14),upper:k(0,26),neck:k(4,12),headq:6,scap:6,shrug:0},legs:{ang:k([92,92],[176,40]),out:.03,pl:20},arm:{u:S(k(262,70),.05),f:S(k(266,80),0),open:1}});
D('Abdominal grupado',cr(),hd,{legs:{ang:[176,86],out:.05,pl:10}});
D('Abdominal curto com braços esticados para trás',cr(),back);
D('Abdominal tocando os joelhos',cr(),{arm:{u:S(k(100,72),.0),f:S(k(104,76),0),open:1,palm:[0,-1,.3]}});
D('Toque nos pés de um lado para o outro',cr({twist:k(-14,14),upper:18,spine:k(8,8),side:k(8,-8)}),{arm:{u:S(82,.14),f:S(88,.1),open:1,palm:[0,-1,0]}});
const cy={legL:{ang:(p,q)=>L.ev(k([99,91],[172,60]),Math.max(0,-q)),out:.04,pl:20},legR:{ang:(p,q)=>L.ev(k([99,91],[172,60]),Math.max(0,q)),out:.04,pl:20},legs:0,alt:1,up:.8,hold:.1,rest:.05},tw=q=>({y:.098,lean:-90,spine:9,upper:24,neck:11,headq:8,scap:6,shrug:0,twist:(p,q)=>-30*q});
D('Abdominal bicicleta com elástico',cr(),{body:tw()},hd,cy,{bnd:[[b=>L.jp(b,'foot.L').add(V(0,.02,.05)),b=>L.jp(b,'foot.R').add(V(0,.02,.05))]]});
D('Abdominal cotovelo no joelho deitado',cr(),{body:tw()},hd,cy);
D('Abdominal cotovelo no joelho',cr({twist:k(0,-34)}),{armL:L.behindHead,armR:{T:1,u:F(80,.1),f:F(88,.05),open:1,palm:[0,0,1]},legR:{foot:[.11,.012,.50],yaw:3,pole:[0,1,.4]},legL:{ang:k([160,-20],[172,10]),out:-.5,out2:-.9,pl:10},legs:0});
D('Abdominal oblíquo no chão',{...cr({twist:k(14,-22),spine:k(0,8)}),body:{y:.10,z:0,lean:-90,spine:k(0,8),upper:k(0,24),twist:k(0,-26),neck:k(4,10),headq:6,scap:6,shrug:0}},hd,{legs:{foot:[-.02,.02,.42],yaw:20,pole:[0,1,.2]},legL:{foot:[-.32,.012,.44],yaw:-40,pole:[-1.4,.7,.2]},legR:{foot:[.46,.012,.42],yaw:50,pole:[1.4,.5,.2]}});
D('Abdominal oblíquo com pés no banco',{...cr({twist:k(0,-28)}),legs:{foot:[.12,.44,.52],yaw:4,pole:[0,1,-.1]},pads:[L.across(.43,.62,1.1,.32)]},hd);
D('Báscula pélvica',cr({lean:k(-90,-95),spine:k(-6,8),upper:0,neck:4,headq:4,y:k(.100,.112)}),{arm:{flat:[.26,.018,.08],dir:[.06,0,1],pole:[1,.3,0]}});
D('Báscula pélvica em pé',st({lean:k(8,-6),spine:k(-14,8)}),{arm:hips,az:72});
// elásticos
const bfeet={bnd:[['L',b=>L.jp(b,'foot.L').add(V(0,.02,.08))],['R',b=>L.jp(b,'foot.R').add(V(0,.02,.08))]]},ank=z=>({bnd:[[b=>L.jp(b,'foot.L'),[.10,.06,z,1]],[b=>L.jp(b,'foot.R'),[-.10,.06,z,1]]]});
D('Abdominal V com elástico',vup(),bfeet);
function vup(o={}){return{body:{y:k(.098,.108),z:0,lean:k(-90,-50),spine:k(0,14),upper:k(0,14),neck:4,headq:3,scap:k(4,-6),shrug:0},legs:{ang:k([91,88],[136,132]),out:.03,pl:24},arm:{u:S(k(266,122),.04),f:S(k(268,124),0),open:1},mat:1,floor:.012,az:66,el:10}}
D('Abdominal canivete com elástico',vup(),bfeet,{arm:{u:S(k(180,118),.04),f:S(k(182,122),0),open:1}});
D('Abdominal V alternado com elástico',vup(),bfeet,{legs:0,legL:{ang:k([91,88],[91,88]),out:.03,pl:24},legR:{ang:k([91,88],[140,136]),out:.03,pl:24}});
D('Abdominal empurrando o elástico',su(),{arm:{u:S(k(170,96),.12),f:S(k(176,96),0),g:'pro'}},{imp:'hnd',bnd:[['L',[.18,.12,-1.35,1]],['R',[-.18,.12,-1.35,1]]]});
const cu=(o={})=>({lean:k(6,16),spine:k(0,40),upper:k(0,16),neck:k(0,8),headq:4,...o});
const rh={arm:{bone:'head',on:[.10,1.60,.09],dir:[-.2,.9,.4],palm:[-1,0,0],pole:[.4,-1,.3]}};
const pul=(y,z,o={})=>({cab:[['M',[0,y,z]]],az:66,...o}),bp=(y,z)=>({bnd:[['M',[0,y,z]]],az:62});
D('Abdominal em pé com elástico',st(cu()),rh,bp(2.0,-.55));
D('Abdominal em pé com rotação e elástico',st(cu({twist:k(0,26)})),rh,bp(2.0,-.55));
D('Abdominal ajoelhado com rotação e elástico',L.kneel(cu({twist:k(0,26)})),rh,bp(1.9,-.75));
D('Abdominal em pé na polia',st(cu()),rh,pul(2.1,.75));
D('Abdominal em pé na polia com corda',st(cu()),rh,pul(2.1,-.60));
D('Abdominal sentado na polia',L.sit(cu({lean:k(2,14)})),rh,pul(1.95,-.60));
D('Abdominal lateral na polia',L.kneel({side:k(6,-34)}),{armL:{bone:'head',on:[.12,1.62,.02],dir:[-.1,1,.1],palm:[-1,0,0],pole:[1,-.6,.2]},armR:hips},{cab:[['L',[1.05,1.95,.0]]],az:18});
D('Abdominal lateral na polia no bosu',{...L.side(),body:{y:.36,z:0,lean:-62,spin:-90,side:k(-22,24),spine:0,neck:0,scap:0,shrug:0},legs:0,legL:{ang:[22,18],b:1,out:.02,pl:10},legR:{ang:[4,0],b:1,out:.0,pl:10},bosu:[0,0,-.02]},{armL:{bone:'head',on:[.12,1.60,.02],dir:[-.1,1,.1],palm:[-1,0,0],pole:[1,-.6,.2]},armR:L.chestX},{cab:[['L',[0,.2,1.45]]],az:-60});
D('Abdominal lateral sentado na parede',{body:{y:2*L.BR+.09,z:0,lean:0,side:k(26,-26),spine:0,neck:0,scap:4,shrug:-3},ball:[0,L.BR,-.02],legL:{foot:[-.10,.02,.50],yaw:4,pole:[0,1,.6]},legR:{foot:[.30,.02,.40],yaw:14,pole:[.3,1,.6]},ex:()=>[L.box(1.0,.8,.05,L.M.frame,0,.40,.66)],az:140,el:10},hd);
D('Abdominal grupado na polia',rev(),{legs:{ang:k([112,40],[158,70]),out:.03,pl:14}},{cab:[[b=>L.jp(b,'foot.L').setX(0).add(V(0,.0,.02)),[0,.14,1.5]]]});
D('Abdominal reverso na polia',rev(),{legs:{ang:k([96,87],[138,120]),out:.03,pl:14}},{cab:[[b=>L.jp(b,'foot.L').setX(0),[0,.14,1.55]]]});
D('Abdominal reverso no rolo',rev(),{legs:{ang:k([150,50],[176,62]),out:.03,pl:14}},{dyn:{make:()=>({r:L.rod(V(-.26,.2,0),V(.26,.2,0),.075,L.M.pad)}),upd:(d,b)=>{const a=L.jp(b,'lowerleg01.L'),h=L.jp(b,'upperleg01.L'),f=L.jp(b,'foot.L'),m=a.clone().add(h.sub(a).normalize().multiplyScalar(.11)).add(f.sub(a).normalize().multiplyScalar(.11)).setX(0);d.r.set(m.clone().setX(-.26),m.clone().setX(.26))}}});
D('Bottoms-up (elevação do quadril deitado)',rev({th:k(0,58)}),{legs:{ang:k([150,60],[184,176]),out:.03,pl:30}});
D('Elevação do quadril deitado',rev({th:k(0,30)}),{legs:{ang:k([178,86],[182,92]),out:.03,pl:14}});
// deitado, pernas
const lie=(o={})=>({body:{y:.098,z:0,lean:-90,spine:0,neck:4,headq:4,scap:4,shrug:0},arm:{flat:[.27,.018,.085],dir:[.06,0,1],pole:[1,.3,0]},mat:1,floor:.012,az:64,el:12,...o});
D('Elevação de pernas com empurrão do parceiro',lie({legs:{ang:k([177,176],[94,92]),out:.03,pl:25},up:.9}),{arm:{T:1,u:S(170,.12),f:S(178,.02),open:1}});
D('Elevação de pernas deitado com elástico',lie({legs:{ang:k([94,92],[176,175]),out:.03,pl:22}}),{bnd:[[b=>L.jp(b,'foot.L').setX(.02),[0,.06,1.35,1]]]});
D('Elevação de pernas e quadril no banco',{...rev({y:.514,th:k(0,46),rig:1}),legs:{ang:k([92,90],[214,214]),out:.03,pl:30},pads:[L.benchY(.43,-.40,1.1)],floor:.001},{arm:{at:[.15,.395,-.55],ax:[0,0,1],palm:[-1,0,0],pole:[1,.4,-.2]}});
D('Elevação de pernas no banco inclinado',{...L.inc(-60),body:{y:.60,z:0,lean:-64,spine:k(0,8),neck:4,headq:3,scap:10,shrug:4},legs:{ang:k([62,60],[136,134]),out:.03,pl:24},pads:[L.backPad(V(0,.60,0),-64,1.15,-.12)],arm:{T:1,u:S(176,-.02),f:S(182,-.1),g:'neu'}},{az:62});
D('Elevação de pernas sentado',{body:{y:.50,z:.0,lean:k(-34,-26),spine:k(4,14),neck:4,headq:4,scap:-4,shrug:0},pads:[L.benchY(.42,-.14,.9)],legs:{ang:k([88,86],[142,70]),out:.03,pl:25},arm:{at:[.155,.385,-.22],ax:[0,0,1],palm:[-1,0,0],pole:[.4,.2,-1]},az:64,el:9});
D('Recolhimento de pernas no banco',{body:{y:.50,z:.0,lean:k(-46,-30),spine:k(2,14),neck:4,headq:4,scap:-4,shrug:0},pads:[L.benchY(.42,-.30,1.1)],legs:{ang:k([92,90],[148,50]),out:.03,pl:25},arm:{at:[.155,.385,-.36],ax:[0,0,1],palm:[-1,0,0],pole:[.4,.2,-1]},az:64,el:9});
D('Elevação de pernas alternada sentado com barra',L.sit(),{legs:0,alt:1,legL:{ang:(p,q)=>L.ev(k([84,14],[98,94]),Math.max(0,q)),out:.10,pl:10},legR:{ang:(p,q)=>L.ev(k([84,14],[98,94]),Math.max(0,-q)),out:.10,pl:10},barOn:[0,1.482,-.070],arm:{bar:1,w:.36,f:[.05,.75,-.62],palm:[0,.5,.8],pole:[.5,-1,-.1]}},bar);
D('Chute sentado (kick out sit)',{body:{y:k(.44,.34),z:-.10,lean:k(78,-30),spine:0,neck:0,twist:k(0,-20),scap:0,shrug:0},legs:0,legL:{foot:[.14,.0,.32],yaw:10,pole:[.2,1,.4]},legR:{ang:k([20,-70],[98,96]),out:.06,pl:10},armR:{flat:[.24,.014,-.28],dir:[.4,0,-.6],pole:[.3,.2,-1]},armL:{u:k([.1,-1,.2],[.3,.1,1]),f:k([0,-1,.2],[0,.2,1]),open:1},mat:1,floor:.012,az:60,el:10},{body:{y:.27,z:-.02,lean:-46,spine:2,neck:4,twist:k(-10,16),scap:-6,shrug:0},legR:{ang:k([140,-20],[96,96]),out:.06,pl:10}});
D('L-sit no chão',{body:{y:k(.115,.14),z:.02,lean:-4,spine:4,neck:2,shrug:-12,scap:-4},legs:{ang:[92,92],out:.03,pl:35},arm:{flat:[.21,.014,.03],dir:[.3,0,1],pole:[.2,.1,-1]},mat:1,floor:.012,az:62,el:8},hold);
D('V-sit no chão',{body:{y:k(.15,.18),z:.02,lean:-28,spine:10,neck:4,shrug:-12,scap:-6},legs:{ang:[146,146],out:.03,pl:40},arm:{flat:[.21,.014,-.12],dir:[.5,0,-.7],pole:[.3,.1,-1]},mat:1,floor:.012,az:62,el:8},hold);
// banco declinado
const dcl=(o={},l0=-112,l1=-52)=>({...L.dec(),body:{y:.66,z:.10,lean:kt([0,.4,1],l0,l0+14,l1),spine:kt([0,.4,1],0,14,20),upper:kt([0,.4,1],0,18,14),neck:6,headq:6,scap:6,shrug:0,...o},up:1.6,az:62});
D('Abdominal declinado',dcl(),hd);
D('Abdominal declinado com peso',dcl(),hug);
D('Abdominal inclinado com rotação',dcl({twist:kt([0,.4,1],0,0,34)}),hd);
D('Abdominal curto no banco declinado',{...L.dec(),body:{y:.66,z:.10,lean:-108,spine:k(0,9),upper:k(0,27),neck:k(5,12),headq:6,scap:6,shrug:0},az:62},hd);
// bola
D('Abdominal na bola',bcr(),hd);D('Abdominal completo na bola suíça',bcr({lean:k(-92,-44),z:k(.10,.04),y:k(.475,.50)}),hd);
D('Abdominal na bola suíça com braços esticados',bcr(),{arm:{u:S(k(150,112),.04),f:S(k(154,116),0),open:1}});
D('Abdominal na bola com peso acima da cabeça',bcr(),{arm:{u:S(k(196,166),.05),f:S(k(198,168),-.16),g:'neu'}},{imp:'plate',pln:[1,0,0]});
D('Russian twist na polia na bola suíça',bcr({lean:-84,spine:0,upper:4,twist:k(-30,30),neck:4}),{arm:{T:1,u:S(90,-.12),f:S(90,-.22),g:'hor'}},{cab:[['M',[-1.35,.75,-.35]]],az:35});
D('Rotação sentado na bola com peso',L.sitball({twist:k(-34,34)}),{arm:{T:1,u:S(62,.04),f:S(88,-.2),g:'neu'}},{imp:'plate',pln:[1,0,0],az:25});
D('Inclinação lateral na bola com peso',L.sitball({side:k(18,-22)}),{armL:{T:1,u:S(2,.1),f:S(6,.04),g:'neu'},armR:L.behindHead},{imp:'db',only:'L',az:18});
const knb=(o)=>({floor:.012,mat:1,az:62,el:9,...o});
D('Recolhimento na bola suíça',pushup({fy:.42,top:4,bot:4,hz:.48}),{place(b,p){const y=L.lerp(.52,.66,p);L.body(b,V(0,y,L.lerp(-.06,-.02,p)),L.lerp(88,98,p),{spine:L.lerp(0,12,p),neck:-4,headq:-4,scap:-6,shrug:0})},arm:{flat:[.22,.016,.44],pole:[.7,.1,-.7]},legs:{foot:k([.09,.45,-.96],[.09,.45,-.46]),yaw:0,pitch:k(84,70),pole:[0,-1,.4]},ball:k([0,L.BR,-.72],[0,L.BR,-.40])});
D('Rotação do quadril de bruços na bola',pushup({fy:.42,top:4,bot:4,hz:.48}),{place(b,p){L.body(b,V(0,.52,-.06),88,{spine:0,neck:-4,headq:-4,scap:-6,shrug:0,spin:L.lerp(0,0,p),twist:L.lerp(0,-24,p)})},arm:{flat:[.22,.016,.44],pole:[.7,.1,-.7]},legR:{foot:[.09,.45,-.94],yaw:0,pitch:84,pole:[0,-1,.4]},legL:{ang:k([-88,-88],[-60,-150]),out:k(.05,-.7),pl:30},ball:[0,L.BR,-.72]});
D('Rotação de bruços na bola suíça',pushup({fy:.42,top:4,bot:4,hz:.48}),{place(b,p){L.body(b,V(0,.55,-.06),92,{spine:6,neck:-4,headq:-4,scap:-6,shrug:0,twist:L.lerp(-22,22,p)})},arm:{flat:[.22,.016,.44],pole:[.7,.1,-.7]},legs:{foot:[.07,.45,-.72],yaw:0,pitch:80,pole:k([-.8,-1,.2],[.8,-1,.2])},ball:k([-.12,L.BR,-.58],[.12,L.BR,-.58])});
// polia/elástico: rotações
const hdl=(z,x=-1.25,y=1.2)=>({cab:[['M',[x,y,z]]],az:22,el:6}),ext={arm:{T:1,u:S(82,-.10),f:S(88,-.28),g:'hor'}};
D('Rotação em pé na polia',wideS({twist:k(-46,46)}),ext,hdl(.12));
D('Rotação sentado na polia',L.sit({twist:k(-40,40)}),ext,hdl(.12,-1.25,.98));
D('Rotação sentado com elástico',L.sit({twist:k(-36,36)}),ext,{bnd:[['M',[-1.2,.98,.12]]],az:22});
D('Rotação judô na polia',wideS({twist:k(-44,44),lean:k(2,26),spine:k(0,10)}),{arm:{T:1,u:S(k(120,70),-.05),f:S(k(130,76),-.25),g:'neu'}},{cab:[['M',[-1.15,1.95,.0]]],az:25});
D('Lenhador de baixo para cima na polia',wideS({twist:k(-38,38),lean:k(22,2),dy:0}),{arm:{T:1,u:S(k(48,134),-.05),f:S(k(52,140),-.25),g:'neu'}},{cab:[['M',[-1.15,.15,.12]]],az:25});
D('Pallof press com elástico',wideS(),{arm:{u:k([.45,-.80,.30],[-.08,-.06,1]),f:k([-.75,.35,.55],[-.24,.02,1]),g:'hor'}},{bnd:[['M',[-1.2,1.2,.30]]],az:30});
D('Pallof press vertical com elástico',wideS(),{arm:{u:k([.45,-.80,.30],[-.02,1,.08]),f:k([-.75,.35,.55],[-.22,1,.02]),g:'neu'}},{bnd:[['M',[-1.2,1.2,.10]]],az:30});
D('Landmine 180',wideS({twist:k(-34,34),lean:6}),{armL:{at:p=>[.03+.42*Math.sin((p*2-1)*1.2),1.16+.22*Math.cos((p*2-1)*1.5),.52],abs:1,ax:[0,1,-.3],palm:[-1,0,0],pole:[1,-.8,-.2]},armR:{at:p=>[-.03+.42*Math.sin((p*2-1)*1.2),1.16+.22*Math.cos((p*2-1)*1.5),.52],abs:1,ax:[0,1,-.3],palm:[1,0,0],pole:[1,-.8,-.2]}},L.land({z:1.75,e:.0}),{az:30});
D('Rotação em pé com barra',wideS({twist:k(-46,46)}),{barOn:[0,1.482,-.070],arm:{bar:1,w:.44,f:[.25,.6,-.75],palm:[0,.5,.8],pole:[.6,-1,-.1]}},bar,barTw());
D('Rotação sentado com barra',L.sit({twist:k(-46,46)}),{barOn:[0,1.482,-.070],arm:{bar:1,w:.44,f:[.25,.6,-.75],palm:[0,.5,.8],pole:[.6,-1,-.1]}},bar,barTw(),{az:30});
D('Inclinação lateral com barra',wideS({side:k(-24,24)}),{barOn:[0,1.482,-.070],arm:{bar:1,w:.44,f:[.25,.6,-.75],palm:[0,.5,.8],pole:[.6,-1,-.1]}},bar,barTw(),{az:15});
function barTw(){return{barOn:0,arm:0,armL:tb(),armR:tb()}}
function tb(g){return{bone:'spine01',bat:[.42,1.482,-.070],ax:[1,0,0],palm:[0,.5,.8],pole:[.5,-1,-.2]}}
D('Rotação com halteres (spell caster)',wideS({twist:k(-34,34),lean:8}),{arm:{T:1,u:S(70,.02),f:S(82,-.05),g:'pro'}},db,{az:22});
D('Gancho de esquerda (boxe)',L.split({twist:k(30,-26)}),{armL:{u:k([.75,-.65,.2],[.85,.0,.55]),f:k([-.45,.80,.45],[-1,.02,.35]),g:'neu'},armR:{u:[.30,-.85,.35],f:[-.25,.9,.4],g:'neu'}},{az:38,up:.6});
D('Inclinação lateral na polia',st({side:k(-20,20)}),{armL:hips,armR:hips},{side:0,armL:{T:1,u:S(2,.10),f:S(6,.04),g:'neu'},only:'L',imp:'hnd',cab:[['L',[1.0,.15,.05]]],az:15});
D('Inclinação lateral no banco 45°',{body:{y:.86,z:0,lean:-42,spin:-90,side:k(-40,12),spine:0,neck:0,scap:0,shrug:0},legs:0,legL:{ang:[4,2],b:1,out:-.02,pl:-30},legR:{ang:[-10,-12],b:1,out:.02,pl:-30},floor:null,pads:[{o:V(0,.80,-.02).add(V(0,-.10,-.10)),u:V(0,.743,-.669),n:V(0,.669,.743),len:.24,w:.38,legs:false}],ex:()=>[L.rod(V(0,.02,-.12),V(0,.66,-.12),.03,L.M.frame),L.rod(V(0,.03,-.30),V(0,.03,.85),.03,L.M.frame),L.box(.5,.04,.3,L.M.frame,0,.16,.66),L.rod(V(0,.03,.66),V(0,.16,.66),.03,L.M.frame),L.rod(V(-.22,.30,.52),V(.22,.30,.52),.045,L.M.pad)],az:-52,el:8},{armL:L.behindHead,armR:L.chestX});
// máquina
const cm={dyn:{make:()=>({r:L.box(.34,.16,.07,L.M.pad,0,0,0),a:L.rod(V(),V(0,1,0),.022,L.M.frame),b:L.rod(V(),V(0,1,0),.022,L.M.frame),c:L.rod(V(-.36,.03,0),V(-.36,.72,0),.03,L.M.frame),e:L.rod(V(.36,.03,0),V(.36,.72,0),.03,L.M.frame),f:L.rod(V(-.36,.03,0),V(.36,.03,0),.026,L.M.frame)}),upd:(d,b)=>{const c=b.world('spine01',V(0,1.36,.175));d.r.position.copy(c);d.r.quaternion.copy(b.q[b.ix.spine01]);d.a.set(V(-.36,.72,0),c.clone().setX(-.19));d.b.set(V(.36,.72,0),c.clone().setX(.19))}}};
D('Abdominal na máquina com apoio no peito',L.sitb({lean:k(-6,2),spine:k(0,30),upper:k(0,15),neck:4}),{arm:{on:[.20,1.36,.21],dir:[-.6,.5,-.1],palm:[0,0,-1],pole:[1,-.6,.2]}},cm);
D('Abdominal sentado com elevação de pernas na máquina',L.sitb({lean:k(-10,0),spine:k(0,26),upper:k(0,14),neck:4}),{legs:{ang:k([80,8],[120,44]),out:.08,pl:5},arm:{T:1,u:S(66,.2),f:S(168,-.05),g:'neu'},lev:{pv:[.40,.72,-.05],z1:.4}});
D('Rotação ajoelhado na máquina',L.kneel({twist:0}),{body:{y:.50,z:0,lean:0,spin:k(-38,38),twist:k(38,-38),spine:-2,neck:2,scap:6,shrug:-4},arm:{at:[.24,1.02,.30],ax:[0,1,0],palm:[-1,0,0],pole:[.8,-1,-.3]},ex:()=>[L.rod(V(-.24,.9,.30),V(-.24,1.14,.30),.016,L.M.rub),L.rod(V(.24,.9,.30),V(.24,1.14,.30),.016,L.M.rub),L.rod(V(-.24,.95,.30),V(.24,.95,.30),.02,L.M.frame),L.rod(V(0,.02,.42),V(0,.95,.30),.035,L.M.frame),L.rod(V(0,.012,0),V(0,.03,0),.30,L.M.pad)],mat:0,az:30,el:10});
// barra fixa: pernas
const hg=(l1,sp,legs,o={})=>gym({y:2.3,l:k(0,l1),sy:-.61,sz:k(-.01,-.09),t:{spine:k(0,sp),neck:4,...(o.t||{})},legs,az:62});
const kne={ang:k([2,-4],[104,14]),out:.03,pl:25},str={ang:k([2,-2],[92,90]),out:.02,pl:30};
D('Elevação de joelhos na barra',hg(-16,20,kne));
D('Elevação de joelhos na barra com ajuda',hg(-16,20,kne),{az:40});
D('Elevação de joelhos com empurrão do parceiro',hg(-16,20,kne),{up:.8});
D('Elevação de joelhos na barra com peso',hg(-16,20,kne),{dyn:{make:()=>({o:L.gear.dumbbell()}),upd:(d,b)=>{d.o.position.copy(L.jp(b,'foot.L').add(L.jp(b,'foot.R')).multiplyScalar(.5)).add(V(0,-.02,.03));d.o.quaternion.setFromUnitVectors(L.X,V(0,0,1))}}});
D('Elevação de joelhos oblíqua na barra',hg(-16,18,{...kne,pole:k([0,0,1],[0,1,0])},{t:{twist:k(0,30),side:k(0,14)}}),{legs:0,legL:{ang:k([2,-4],[100,14]),out:k(.03,-.75),out2:.0,pl:25},legR:{ang:k([2,-4],[100,14]),out:k(.03,.75),out2:.0,pl:25},az:35});
D('Elevação de pernas com rotação na barra',hg(-22,20,str,{t:{twist:k(0,24)}}),{legs:0,legL:{ang:k([2,-2],[96,94]),out:k(.02,-.5),out2:k(.02,-.5),pl:30},legR:{ang:k([2,-2],[96,94]),out:k(.02,.5),out2:k(.02,.5),pl:30},az:35});
D('Elevação de pernas e quadril na barra',hg(-52,30,{ang:k([2,-4],[150,60]),out:.03,pl:25}));
D('Elevação de quadril na barra com pernas esticadas',hg(-52,28,{ang:k([5,-3],[161,152]),out:.02,pl:30}));
D('Pike na barra',hg(-62,30,{ang:k([5,-3],[181,172]),out:.02,pl:35}));
D('Pedalada na barra (wind sprints)',hg(-10,14,0),{legs:0,alt:1,up:.5,hold:.05,rest:.02,place:gym({y:2.3,l:-12,sy:-.61,sz:-.05,t:{spine:14,neck:4}}).place,legL:{ang:(p,q)=>L.ev(k([14,-20],[108,10]),Math.max(0,q)),out:.03,pl:25},legR:{ang:(p,q)=>L.ev(k([14,-20],[108,10]),Math.max(0,-q)),out:.03,pl:25}});
const sl={ax:[0,1,0]},slg=(legs,l1,sp)=>[gym({y:2.05,nobar:1,l:k(0,l1),sy:-.36,sz:k(-.02,-.07),x:.24,ax:[0,1,0],palm:[-1,0,0],pole:[.55,-1,1],t:{spine:k(0,sp),neck:4},legs,az:62}),{pub:2.55,bnd:[[b=>L.jp(b,'lowerarm01.L').add(V(0,-.02,-.02)),[.28,2.55,0,1]],[b=>L.jp(b,'lowerarm01.R').add(V(0,-.02,-.02)),[-.28,2.55,0,1]],['L',[.24,2.55,0,1]],['R',[-.24,2.55,0,1]]]}];
D('Elevação de joelhos na barra com alças',...slg(kne,-14,20));
D('Elevação de pernas esticadas na barra com alças',...slg(str,-20,20));
D('Barra fixa gorila',L.hang({x:.20,palm:[0,0,-1],pole:[.35,-1,.35],lean:[-4,-28],legs:{ang:k([4,-10],[128,20]),out:.03,pl:25},t:{spine:k(0,16)}}),{az:62});
const par=(legs,o={})=>[L.dipp({d:.545,l1:0}),{place(b,p){L.body(b,V(0,1.22,.02),L.lerp(2,-14,p),{spine:L.lerp(0,18,p),neck:4,shrug:-8,scap:0,side:o.side?L.lerp(0,o.side,p):0,twist:o.tw?L.lerp(0,o.tw,p):0})},legs,az:o.az??58}];
D('Elevação de joelhos nas paralelas',...par(kne));
D('Elevação de joelhos para o lado nas paralelas',...par(0,{side:18,az:20}),{legL:{ang:k([2,-4],[60,-30]),out:k(.03,-.8),out2:-.3,pl:25},legR:{ang:k([2,-4],[60,-30]),out:k(.03,.8),out2:.3,pl:25}});
D('Elevação de pernas com rotação nas paralelas',...par(0,{tw:16,az:30}),{legL:{ang:k([2,-2],[92,90]),out:k(.02,-.45),out2:k(.02,-.45),pl:30},legR:{ang:k([2,-2],[92,90]),out:k(.02,.45),out2:k(.02,.45),pl:30}});
D('Bandeira humana',{body:{y:1.32,z:.10,lean:k(-90,-86),spin:-90,side:0,spine:0,neck:0,scap:0,shrug:0},legL:{ang:[0,0],b:1,out:.02,pl:45},legR:{ang:[0,0],b:1,out:-.02,pl:45},armL:{at:[0,1.80,-.72],abs:1,ax:[0,1,0],palm:[1,0,0],pole:[0,1,.6]},armR:{at:[0,.86,-.72],abs:1,ax:[0,1,0],palm:[1,0,0],pole:[-1,-.2,.2]},ex:()=>[L.rod(V(0,.02,-.72),V(0,2.3,-.72),.022,L.M.steel),L.box(.5,.04,.5,L.M.frame,0,.02,-.72)],floor:null,az:-62,el:5},hold);
// pranchas e rollouts
const pk=(o={})=>pushup({top:18.6,pf:()=>0,...o}),fp=(o={})=>({...pushup({top:9.5,pf:()=>0,...o}),arm:{flat:[.20,.03,.66],dir:[-.1,0,1],pole:[.1,-1,-.2]}});
D('Prancha com peso',fp({da:k(-.5,.8)}),hold,{dyn:{make:()=>({p:L.plateM(.19,.05)}),upd:(d,b)=>{d.p.position.copy(b.world('spine03',V(0,1.15,-.14)));d.p.quaternion.copy(b.q[b.ix.spine03]).multiply(L.rot(L.Y,90))}}});
D('Prancha com braço e perna alternados',fp(),{alt:1,armL:{u:k([.05,-1,.1],[.1,.1,1]),f:k([-.1,-.1,1],[0,.1,1]),open:1,palm:[0,-1,0]},armR:{u:k([.05,-1,.1],[.1,.1,1]),f:k([-.1,-.1,1],[0,.1,1]),open:1,palm:[0,-1,0]},legL:{ang:(p,q)=>[-80-14*Math.max(0,-q),-80-16*Math.max(0,-q)],out:.04,pl:20},legR:{ang:(p,q)=>[-80-14*Math.max(0,q),-80-16*Math.max(0,q)],out:.04,pl:20}});
D('Prancha com rotação',fp({t:{twist:0}}),{az:50},pushup({top:9.5,pf:()=>0,t:{lean:0}}),{place(b,p,q,i){pushup({top:9.5,pf:()=>0}).place(b,0,0,i);const h=b.p[0].clone();L.body(b,h,80.5,{spin:L.lerp(-28,28,p),twist:L.lerp(28,-28,p),neck:0,headq:-4,scap:-8,shrug:0});},legs:{ball:[.09,-.89],pitch:78},arm:{flat:[.20,.03,.66],dir:[-.1,0,1],pole:[.1,-1,-.2]}});
D('Prancha lateral inclinada',{body:{y:k(.47,.55),z:0,lean:-60,spin:-90,side:k(-10,2),spine:0,neck:0,scap:0,shrug:0},legL:{foot:[-.02,.08,.80],abs:1,yaw:-90,pole:[-1,0,0]},legR:{foot:[-.02,.0,.80],abs:1,yaw:-90,pole:[-1,0,0]},armR:{flat:[-.16,.46,-.56],abs:1,dir:[-1,0,0],pole:[.1,-1,-.3]},armL:hips,pads:[L.across(.43,-.60,.9,.34)],az:-52,el:9});
D('Prancha serra no rolo (body saw)',fp(),{place(b,p,q,i){pushup({top:9.5,pf:()=>0,fy:.02}).place(b,0,0,i);const h=b.p[0].clone();L.body(b,V(0,h.y-.01,h.z+L.lerp(.05,-.13,p)),83,{neck:0,headq:-4,scap:-8,shrug:0})},legs:{ang:[-86,-86],out:.05,pl:10},dyn:{make:()=>({r:L.rod(V(-.26,.09,0),V(.26,.09,0),.075,L.M.pad)}),upd:(d,b)=>{const m=L.jp(b,'foot.L').lerp(L.jp(b,'lowerleg01.L'),.3),y=m.y-.115;d.r.set(V(-.26,y,m.z),V(.26,y,m.z))}}});
D('Butt-up (prancha subindo o quadril)',fp(),{place(b,p){L.body(b,V(0,L.lerp(.27,.52,p),L.lerp(.0,.04,p)),L.lerp(80,112,p),{spine:L.lerp(0,4,p),neck:-2,headq:-4,scap:-8,shrug:0})},legs:{ball:[.09,-.79],pitch:k(80,60)}});
D('Prancha alta com toque no ombro',pk(),{alt:1,arm:0,armL:tapA(1),armR:tapA(-1)});
D('Prancha ajoelhada com toque no ombro',pushup({top:34,pf:()=>0,knees:1}),{alt:1,armL:tapA(1),armR:tapA(-1)});
function tapA(){return{u:kt([0,.4,1],[.12,-1,.10],[.35,-.8,.4],[.25,-1,.35]),f:kt([0,.4,1],[0,-1,.10],[-.6,-.5,.5],[-1,.55,.12]),open:1,palm:[0,-.5,.8]}}
D('Escalador cruzado',pk({t:{twist:(p,q)=>0}}),{alt:1,up:.55,hold:.05,rest:.03,legL:{ang:(p,q)=>L.ev(k([-72,-72],[66,-60]),Math.max(0,q)),out:(p,q)=>L.ev(k(.05,-.6),Math.max(0,q)),pl:20},legR:{ang:(p,q)=>L.ev(k([-72,-72],[66,-60]),Math.max(0,-q)),out:(p,q)=>L.ev(k(.05,-.6),Math.max(0,-q)),pl:20}});
D('Caranguejo com toque no pé',{body:{y:.36,z:0,lean:k(-34,-30),spine:0,neck:6,headq:4,scap:-10,shrug:-6},alt:1,armL:{u:k([.2,-1,-.6],[.0,-.1,1]),f:k([.05,-1,-.2],[-.35,.25,1]),open:1},armR:{u:k([.2,-1,-.6],[.0,-.1,1]),f:k([.05,-1,-.2],[-.35,.25,1]),open:1},legL:{ang:(p,q)=>L.ev(k([112,-4],[126,120]),Math.max(0,-q)),out:.05,pl:0},legR:{ang:(p,q)=>L.ev(k([112,-4],[126,120]),Math.max(0,q)),out:.05,pl:0},mat:1,floor:.012,az:58,el:9});
const susp=(y=2.2,z=.4)=>({ex:()=>[L.rod(V(-.6,y,z),V(.6,y,z),.025,L.M.frame),L.rod(V(-.6,.02,z),V(-.6,y,z),.025,L.M.frame),L.rod(V(.6,.02,z),V(.6,y,z),.025,L.M.frame)]});
D('Abdominal reverso suspenso',pushup({fy:.30,top:7,bot:7,hz:.48}),{place(b,p){L.body(b,V(0,L.lerp(.50,.64,p),L.lerp(-.04,.0,p)),L.lerp(86,100,p),{spine:L.lerp(0,16,p),neck:-4,headq:-4,scap:-6,shrug:0})},arm:{flat:[.22,.016,.44],pole:[.7,.1,-.7]},legs:{foot:k([.09,.26,-.96],[.09,.26,-.44]),pitch:84,yaw:0,pole:[0,-1,.4]},bnd:[[b=>L.jp(b,'foot.L').add(V(0,-.04,.05)),[.10,2.2,-.7,1]],[b=>L.jp(b,'foot.R').add(V(0,-.04,.05)),[-.10,2.2,-.7,1]]],...susp(2.2,-.7)});
const roll=(o={})=>({body:{y:p=>.066+.44*Math.cos(L.lerp(6,o.a??58,p)*L.R),z:p=>-.60+.44*Math.sin(L.lerp(6,o.a??58,p)*L.R),lean:k(56,82),spine:k(8,2),neck:-4,headq:-6,scap:-4,shrug:k(0,6)},legs:0,legL:{foot:0},mat:1,floor:.012,az:64,el:9});
function ro(o={}){const R=L.R;return{place(b,p){const Lg=b.leg.L,a=L.lerp(4,o.a??58,p)*R,K=V(0,(o.ky??.062)+(o.fl??0),-.60),h=K.clone().add(V(0,Math.cos(a)*Lg.a,Math.sin(a)*Lg.a));L.body(b,h,L.lerp(o.l0??58,o.le??80,p),{spine:L.lerp(8,3,p),neck:L.lerp(-2,-6,p),headq:-6,scap:-4,shrug:L.lerp(0,6,p)});this.K=K},
  legs:(p,q,g)=>{const a=L.lerp(4,o.a??58,p);return{ang:[-a,-90],out:.03,pl:42}},arm:{u:S(p=>L.lerp(24,82,p)+(o.up??0)*p,o.o??.0),f:S(p=>L.lerp(30,90,p)+(o.up??0)*p,o.fo??-.08),g:'pro'},mat:1,floor:.012,az:64,el:9}}
const whl=(r=.09)=>({dyn:{make:()=>({w:L.rod(V(-.028,.1,0),V(.028,.1,0),r,L.M.rub),a:L.rod(V(-.18,.1,0),V(.18,.1,0),.014,L.M.steel)}),upd:(d,b,p,h,i)=>{const c=i.mid;d.w.set(V(-.028,c.y,c.z),V(.028,c.y,c.z));d.a.set(V(-.18,c.y,c.z),V(.18,c.y,c.z))}}});
// mãos presas à altura da roda/barra
const wy=(y,x,o={})=>{const f=(b,p)=>y;return{arm:{roll:[x,y],ax:[1,0,0],palm:[0,-1,-.4],pole:[.7,.1,-.5]}}};
D('Abdominal na roda com elástico',ro(),wy(.105,.11),whl(),{bnd:[['M',[0,.75,-1.35]]]});
D('Rollout com barra',ro(),wy(.24,.24),bar);
D('Rollout com barra apoiado no banco',ro({fl:.45,a:40,l0:98,le:108}),wy(.24,.24),bar,{mat:0,floor:.001,pads:[{...L.benchY(.45,-.62,.8,.34)}]});
const srl={place(b,p){const a=L.lerp(0,0,p);L.body(b,V(0,L.lerp(.80,.36,p),L.lerp(-.40,-.02,p)),L.lerp(122,84,p),{spine:L.lerp(6,2,p),neck:-4,headq:-6,scap:-4,shrug:L.lerp(0,6,p)})},legs:{ball:[.12,-.88],pitch:k(20,70)},mat:1,floor:.012,az:64,el:8};
D('Rollout em pé com barra',srl,wy(.24,.24),bar);D('Rollout em pé na roda',srl,wy(.105,.11),whl());
D('Abdominal suspenso (fallout)',{body:{y:p=>.074+.889*Math.cos(L.lerp(20,50,p)*L.R),z:p=>-.6+.889*Math.sin(L.lerp(20,50,p)*L.R),lean:k(20,50),spine:0,neck:-4,headq:-4,scap:-2,shrug:0},legs:{ball:[.11,-.62],pitch:k(20,40)},arm:{u:S(k(66,136),.06),f:S(k(70,142),0),g:'pro'},imp:'hnd',bnd:[['L',[.20,2.3,.62,1]],['R',[-.20,2.3,.62,1]]],...susp(2.3,.62),az:66,el:6});
// medicine ball e kettlebell
D('Arremesso unilateral de medicine ball no chão',wideS({lean:k(-4,42),spine:k(-4,14),y:k(.92,.80),z:k(0,-.12)}),{armL:{u:S(k(176,58),.10),f:S(k(196,40),-.05),open:1,palm:[-.2,0,1]},armR:rest,imp:'mb',mbAt:(b,p,h)=>{const c=h.L.at.clone();if(p>.75){const q=(p-.75)/.25;c.y+=(.14-c.y)*q}else c.addScaledVector(V(0,.4,.9),.10);return c},az:55,up:.9});
D('Russian twist com medicine ball e parceiro',vsit(1),{imp:'mb'});
function vsit(f,o={}){return{body:{y:.108,z:-.10,lean:-42,spine:10,twist:k(-42,42),neck:4,headq:4,scap:-4,shrug:-2},legs:f?{foot:[.12,.012,.44],yaw:4,pole:[.05,1,.3]}:{ang:[136,56],out:.04,pl:10},arm:{T:1,u:S(46,.10),f:S(84,-.35),g:'neu'},mat:1,floor:.012,az:32,el:13}}
D('Russian twist com peso',vsit(1),{imp:'plate',pln:[1,0,0]});D('Russian twist com peso e pernas no ar',vsit(0),{imp:'plate',pln:[1,0,0]});
D('Otis up (abdominal com anilha)',su(),{arm:{u:S(k(88,170),.06),f:S(k(150,176),-.16),g:'neu'}},{imp:'plate',pln:[1,0,0]});
D('Rotação deitado com joelhos dobrados',lie({arm:{u:[1,-.06,-.05],f:[1,-.04,.0],open:1,palm:[0,-1,0]}}),{body:{y:.10,z:0,lean:-90,spin:k(-32,32),twist:k(32,-32),spine:0,neck:4,headq:4,scap:4,shrug:0},legL:{ang:[178,92],out:k(-.7,.7),out2:k(-.55,.55),pl:15},legR:{ang:[178,92],out:k(.7,-.7),out2:k(.55,-.55),pl:15},az:35,el:20});
const wm=(o={})=>[wideS({lean:k(2,66),twist:k(0,66),spine:0,x:k(0,-.06),z:k(0,-.10),y:k(.90,.86),neck:0,headq:0}),{armL:{u:[.12,1,.0],f:[-.02,1,0],g:'pro'},armR:{u:k([.10,-1,.05],[.02,-1,.05]),f:k([.05,-1,.1],[.02,-1,.05]),open:1},imp:'kb',only:'L',az:20,...o}];
D('Moinho com kettlebell',...wm());
D('Moinho avançado com kettlebell',...wm({armR:{on:[.12,1.0,-.12],dir:[-1,.1,0],palm:[0,0,1],pole:[1,.0,-.6]}}));
D('Moinho com dois kettlebells',...wm({only:0,armR:{u:k([.10,-1,.05],[.02,-1,.05]),f:k([.05,-1,.1],[.02,-1,.05]),g:'pro'}}));
D('Bent press com kettlebell',wideS({lean:k(0,58),twist:k(0,60),side:k(0,-6),y:k(.90,.84),z:k(0,-.12)}),{armL:{u:k([.45,-.85,.2],[.12,1,0]),f:k([-.05,1,0],[-.02,1,0]),g:'pro'},armR:{u:S(k(4,20),.1),f:S(k(8,30),0),open:1},imp:'kb',only:'L',az:22,up:1.8});
D('Oito com kettlebell',{body:{sk:[14,66],lean:46,spine:-2,neck:-6,twist:p=>14*Math.sin(p*6.283),scap:-2,shrug:-2},legs:{foot:[.30,0,-.03],yaw:22},loop:2.2,az:30,el:8,floor:.001,armL:{at:p=>[.06+.32*Math.sin(p*6.283)*.9,.52+.03*Math.cos(p*12.57),.12+.24*Math.cos(p*6.283)],abs:1,ax:[1,0,0],palm:[0,.1,-1],pole:[1,-.2,-.5]},armR:{at:p=>[-.06+.32*Math.sin(p*6.283)*.9,.52+.03*Math.cos(p*12.57),.12+.24*Math.cos(p*6.283)],abs:1,ax:[1,0,0],palm:[0,.1,-1],pole:[1,-.2,-.5]},imp:'kb1'});
