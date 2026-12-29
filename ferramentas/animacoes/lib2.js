// posturas e ações combináveis
import {V,rot,lerp,clamp,X,Y,Z,R,SIDES,sg,jp,body,dirs,rod,box,M,backPad,legTo,legDir,ballFoot,n3,k,kt,ev,S,F,H,make,tower,post,BR,THREE} from './kit.js';
import {reach,flatHand,grip,mix} from './lib.js';
const up=V(0,1,0);
export const GEN={};export const missing=new Set();
const N=await(await fetch('/src/names.json')).json();for(const n in N)missing.add(n);
export const idOf=n=>N[n].id;
export const errs=[];export function D(name,...parts){try{D0(name,...parts)}catch(e){errs.push(String(e.message))}}
function D0(name,...parts){const m=N[name];if(!m)throw Error('nome '+name);if(!missing.has(name))throw Error('repetido '+name);missing.delete(name);const s=Object.assign({id:m.id},...parts.map(x=>typeof x=="function"?x():x));if(!s.pri){s.pri=m.pri;s.sec=m.sec}const o=make(s);o.name=m.id;o.pt=name;GEN[m.id]=o}
// variação de um exercício original
export function W(name,orig,ch={}){try{W0(name,orig,ch)}catch(e){errs.push(String(e.message))}}
function W0(name,orig,ch){if(!orig)throw Error('sem original '+name);const m=N[name];if(!m)throw Error('nome '+name);if(!missing.has(name))throw Error('repetido '+name);missing.delete(name);GEN[m.id]={...orig,...ch,name:m.id,pt:name,primary:ch.primary||m.pri,secondary:ch.secondary||m.sec}}
// ---------- bancos ----------
export const SEAT={o:V(0,.455,.06),u:Z,n:up,len:.44,w:.32,legs:[-.28,.28]},BACK={...backPad(V(0,.545,0),-9,.72,.02),legs:false};
export const benchY=(y,z,len=1.24,w=.28)=>({o:V(0,y,z),u:Z,n:up,len,w});
export const across=(y,z,len=1.1,w=.32,x=0)=>({o:V(x,y,z),u:X,n:up,len,w});
const F0={foot:[.135,0,.004],yaw:10},SF={foot:[.20,0,.44],yaw:12,pole:[.25,1,.6]};
// ---------- posturas ----------
export const stand=(o={})=>({body:{y:.963,z:-.003,lean:0,spine:-2,neck:2,scap:6,shrug:-4,...o},legs:F0,az:38,el:6});
export const soft=(o={})=>({body:{sk:[4,14],lean:4,spine:-2,neck:0,scap:6,shrug:-4,...o},legs:{foot:[.15,0,-.03],yaw:10},az:38,el:6});
export const split=(o={})=>({body:{y:.925,z:0,lean:6,spine:-2,neck:0,scap:6,shrug:-4,...o},legL:{foot:[.115,0,.20],yaw:4},legR:{ball:[.115,-.17],pitch:24,yaw:6,pole:[.05,-.1,1]},az:40,el:6});
export const bent=(lean=65,kn=26,o={})=>({body:{sk:[3,kn],lean,spine:-3,neck:-8,headq:-8,scap:4,shrug:-4,...o},legs:{foot:[.135,0,-.03],yaw:8},az:60,el:9});
export const one=(s={})=>({...s,legR:{ang:[8,-75],out:.03,pl:35}});
export const sit=(o={})=>({body:{y:.545,z:0,lean:3,spine:-2,neck:2,scap:6,shrug:-4,...o},legs:SF,pads:[SEAT],az:42,el:8});
export const sitb=(o={})=>({body:{y:.545,z:0,lean:-9,spine:0,neck:4,headq:4,scap:6,shrug:-4,...o},legs:SF,pads:[BACK,SEAT],ex:()=>[rod(V(0,.40,-.12),V(0,.95,-.215),.022,M.frame)],az:42,el:8});
export const sitball=(o={})=>({body:{y:2*BR+.09,z:0,lean:2,spine:-2,neck:2,scap:6,shrug:-4,...o},legs:SF,ball:[0,BR,-.02],az:42,el:8});
export const sitlean=(lean=52,o={})=>({body:{y:.545,z:0,lean,spine:0,neck:-4,headq:-8,scap:4,shrug:-4,...o},legs:{foot:[.15,0,.36],yaw:8,pole:[.15,1,.6]},pads:[SEAT],az:58,el:9});
export const flat=(o={})=>({body:{y:.514,z:0,lean:-90,spine:-3,neck:3,headq:3,scap:14,shrug:-4,...o},legs:{foot:[.22,0,.37],yaw:12,pole:[.25,1,.6]},pads:[benchY(.43,-.28)],az:52,el:15});
const incP=(l,y=.53)=>[{...backPad(V(0,y,0),l,.82,.03),legs:[.25]},{o:V(0,y-.085,.10),u:Z,n:up,len:.34,w:.28,legs:[-.1]}];
export const inc=(l=-52,o={})=>({body:{y:.53,z:0,lean:l,spine:-2,neck:5,headq:5,scap:14,shrug:-4,...o},legs:{foot:[.20,0,.42],yaw:12,pole:[.25,1,.6]},pads:incP(l),az:50,el:10});
export const dec=(o={})=>({body:{y:.66,z:.10,lean:-108,spine:-2,neck:3,headq:3,scap:14,shrug:-4,...o},legs:{ang:[104,14],out:.10,pl:-10},pads:[{...backPad(V(0,.66,.10),-108,1.02,-.10),legs:[-.38,.36]}],ex:()=>[rod(V(-.24,.40,.60),V(.24,.40,.60),.045,M.pad),rod(V(0,.40,.60),V(0,.03,.60),.026,M.frame),rod(V(0,.03,.60),V(0,.03,-.55),.026,M.frame),rod(V(-.24,.685,.47),V(.24,.685,.47),.045,M.pad),rod(V(0,.685,.47),V(0,.40,.60),.022,M.frame),box(.44,.035,.07,M.frame,0,.018,.60)],az:54,el:12});
export const floor=(o={})=>({body:{y:.103,z:0,lean:-90,spine:0,neck:4,headq:4,scap:8,shrug:-3,...o},legs:{foot:[.14,.012,.44],yaw:8,pole:[.1,1,.3]},mat:1,floor:.012,az:55,el:16});
export const floorS=(o={})=>({...floor(o),legs:{ang:[90,91],out:.10,out2:.06,pl:38}});
// peito para cima, costas na bola e quadril alto
export const onball=(o={})=>({body:{y:.50,z:.02,lean:-88,spine:-3,neck:5,headq:4,scap:14,shrug:-4,...o},legs:{foot:[.17,0,.45],yaw:10,pole:[.15,1,.4]},ball:[0,BR-.02,-.36],az:54,el:13});
export const incball=(o={})=>({body:{y:.345,z:.02,lean:-48,spine:-2,neck:5,headq:5,scap:14,shrug:-4,...o},legs:{foot:[.18,0,.50],yaw:10,pole:[.2,1,.5]},ball:[0,BR,-.30],az:52,el:11});
const pq=(l,h)=>{const q=rot(X,l),u=Y.clone().applyQuaternion(q),f=Z.clone().applyQuaternion(q);return[{o:h.clone().addScaledVector(u,.17).addScaledVector(f,.152),u,n:f.clone().negate(),len:.66,w:.27,legs:[-.15,.36]}]};
// de bruços no banco inclinado
export const princ=(l=48,o={})=>({body:{y:.80,z:0,lean:l,spine:-2,neck:-5,headq:-6,shrug:-4,scap:4,...o},legs:{foot:[.20,0,-.30],yaw:8,pole:[.15,0,1]},pads:pq(l,V(0,.80,0)),az:58,el:11});
// de bruços no banco reto (alto, para os braços ficarem livres)
export const prone=(y=.72,o={})=>({body:{y:y+.10,z:-.05,lean:90,spine:-3,neck:-8,headq:-14,scap:4,shrug:-4,...o},legs:{ang:[-88,-90],out:.07,pl:35},pads:[{...benchY(y,.02,1.36)}],az:58,el:14});
export const pronef=(o={})=>({body:{y:.115,z:0,lean:90,spine:-2,neck:-6,headq:-10,scap:4,shrug:-2,...o},legs:{ang:[-90,-90],out:.08,pl:42},mat:1,floor:.012,az:58,el:16});
export const kneel=(o={})=>({body:{y:.500,z:0,lean:0,spine:-2,neck:2,scap:6,shrug:-4,...o},legs:{ang:[0,-90],out:.10,out2:.02,pl:42},mat:1,floor:.012,az:48,el:8});
export const hkneel=(o={})=>({body:{y:.515,z:0,lean:2,spine:-2,neck:2,scap:6,shrug:-4,...o},legL:{foot:[.11,.012,.43],yaw:5,pole:[.1,1,.5]},legR:{ang:[-4,-90],out:.05,pl:42},mat:1,floor:.012,az:48,el:8});
export const four=(o={})=>({body:{y:.500,z:-.22,lean:86,spine:0,neck:-6,headq:-12,scap:-6,shrug:0,...o},legs:{ang:[4,-90],out:.06,out2:.01,pl:42},arm:{flat:[.17,.014,.27],pole:[.6,0,-1]},mat:1,floor:.012,az:62,el:12});
export const longsit=(o={})=>({body:{y:.105,z:0,lean:-4,spine:4,neck:3,scap:4,shrug:-3,...o},legs:{ang:[91,92],out:.10,out2:.05,pl:0},mat:1,floor:.012,az:52,el:12});
// deitado de lado (L para cima, peito para o lado -x)
export const side=(o={})=>({body:{y:.178,z:0,lean:-85,spin:-90,spine:0,neck:0,scap:0,shrug:-2,...o},mat:1,floor:.012,az:-52,el:16,
  legL:{ang:[4,0],b:1,out:.06,pl:35},legR:{ang:[4,0],b:1,out:-.055,pl:35},armL:{on:[.13,1.02,.13],dir:[-.2,-1,.1],palm:[-.6,0,-1],pole:[1,-.1,-.3]},armR:{T:1,u:S(165,.1),f:S(178,-.05),open:1,palm:[-1,0,0]}});
// apoio (flexão): linha do corpo gira na ponta dos pés
export function pushup(o={}){const a0=o.top??18.6,a1=o.bot??5.5,hy=o.hy??0,fy=o.fy??0,G=o.G??.012,hx=o.x??.285,hz=o.hz??.46;const kn=o.knees;
  return{floor:G,mat:o.nomat?0:1,az:o.az??50,el:9,place(b,p,q,i){const L=b.leg.L,pp=o.pf?o.pf(p,q):p,ang=lerp(a0,a1,pp)+(o.da?ev(o.da,p,q):0),lean=90-ang,Q=rot(X,lean),root=b.R('root');let hip,ank;
      if(kn){const K=V(0,G+.055+fy,-.52);hip=K.clone().add(V(0,L.a,0).applyQuaternion(Q))}else{const ball=V(0,G+.035+fy,-.86);const fl=.118;ank=ball.clone().add(V(0,Math.cos(ang*.35*R)*fl,-Math.sin((ang*.35+8)*R)*fl));hip=ank.clone().add(V(0,(L.a+L.b)*.9975,0).applyQuaternion(Q))}
      const of=L.H.clone().sub(root);of.x=0;of.applyQuaternion(Q);b.torso({pos:hip.clone().sub(of).add(V(...(o.dp?ev(o.dp,p,q):[0,0,0]))),lean,spine:1,neck:0,headq:-4,scap:lerp(-10,10,pp),shrug:0,armLift:lerp(4,-4,pp),...(o.t?Object.fromEntries(Object.entries(o.t).map(([a,v])=>[a,ev(v,p,q)])):{})});
      if(o.str){const w=ev(o.str,p,q);if(w>0)for(let n=0;n<6;n++){const h=o.hand||[hx,G+.004+hy,hz],r=flatHand(b,'L',V(...h),n3(...(o.dir||[-.03,0,1])),V(0,-1,0),n3(...(o.pole||[.75,.15,-.75])));const d=-(r.short+.0022)*w;for(const t of b.p)t.y+=d}}
      for(const s of SIDES){const g=sg(s);if(o['skip'+s])continue;if(kn){legTo(b,s,V(g*.09,G+.055+fy+L.b*.40,-.52-L.b*.9165),V(0,-1,.3),30)}else{b.solveLeg(s,V(g*(o.fx??.09),ank.y,ank.z),rot(X,84),V(0,-1,.2).normalize());b.toes(s,rot(X,-80))}}},
    arm:{flat:o.hand||[hx,G+.004+hy,hz],dir:o.dir||[-.03,0,1],palm:[0,-1,0],pole:o.pole||[.75,.15,-.75]}}}
// barra fixa: braços esticados embaixo; em cima, queixo/peito na barra
export function hang(o={}){const y=o.y??2.25,x=o.x??.33,top=o.top??.055,tz=o.tz??-.165,ln=o.lean||[-5,-24],palm=o.palm||[0,0,1],pole=o.pole||[.65,-.8,.05],ax=o.ax||[1,0,0];
  return{pub:o.nobar?0:y,pubo:o.w?{w:o.w}:{},floor:null,az:o.az??148,el:2,place(b,p,q,i){const pf=o.pf?o.pf(p,q):p,A=b.arm.L,l=lerp(ln[0],ln[1],pf),T={spine:lerp(0,-5,pf),neck:lerp(2,-2,pf),headq:lerp(-5,-4,pf),shrug:lerp(8,-6,pf),scap:lerp(0,14,pf),...(o.t?Object.fromEntries(Object.entries(o.t).map(([a,v])=>[a,ev(v,p,q)])):{})},r=(A.a+A.b)*.985+A.grip.clone().sub(A.W).dot(A.hd);
      body(b,V(),ln[0],T);const S0=reach(b,'L',V(x-.17,1,.02)),lo=y-Math.sqrt(r*r-(x-S0.x)**2),ty=lerp(lo,y-top,pf),z=lerp(-.01,tz,pf);body(b,V(),l,T);const S1=reach(b,'L',n3(lerp(x-.17,.6,pf),lerp(1,-.6,pf),.1));body(b,V(o.dx?ev(o.dx,p,q):0,ty-S1.y,z-S1.z),l,T)},
    arm:{at:[x,y,0],ax,palm,pole},legs:o.legs||{ang:[4,-62],out:.02,pl:35}}}
// ---------- ações de braço ----------
export const curl=(o={})=>({arm:{u:S(k(o.u0??0,o.u1??4),o.o??.06),f:S(k((o.a0??8),(o.a1??136)),o.fo??k(.16,.02)),g:o.g||{a:'neu',b:'sup',w:p=>clamp((p-.1)/.4)}}});
export const curlb=(o={})=>({w:o.w??.21,arm:{u:S(k(o.u0??0,o.u1??5),o.o??.05),f:S(k(o.a0??8,o.a1??132),0),g:o.g||'sup'}});
export const press=(o={})=>{const t=o.neu?[.12,1,.10]:[.08,1,.08],b=o.low||(o.neu?[.34,-.62,.62]:[.80,-.36,.48]);return{arm:{u:k(b,t),f:k([.02,1,0],[-.05,1,0]),g:o.g||(o.neu?'neu':'pro')}}};// p=0 embaixo
export const over=(o={})=>({arm:{u:k(o.low||(o.neu?[.30,-.72,.66]:[.80,-.62,.28]),[.18,1,.10]),f:k([.02,1,0],[-.14,1,0]),g:o.g||(o.neu?'neu':'pro')}});
export const latr=(o={})=>({arm:{u:F(k(o.a0??11,o.a1??87),k(.02,o.f??.2)),f:F(k(o.a0??11,(o.a1??87)-2),k(.18,(o.f??.2)+.2)),g:'lat'}});
export const frontr=(o={})=>({arm:{u:S(k(o.a0??14,o.a1??94),k(.08,0)),f:S(k((o.a0??14)+8,(o.a1??94)+6),0),g:o.g||'pro'}});
export const fly=(o={})=>({arm:{u:F(k(180-(o.a??86),174),k(.14,.06)),f:F(k(180-(o.a??86)+22,192-6),k(.10,.06)),g:o.g||'fly'}});// peito para cima; p=0 aberto
export const rfly=(o={})=>({arm:{u:F(k(4,o.a??88),k(.02,.10)),f:F(k(-4,(o.a??88)-12),k(.05,.14)),g:'lat'}});
export const rowa=(o={})=>({arm:{u:S(k(o.u0??2,o.u1??-88),k(.08,o.o??.30)),f:S(k(o.f0??4,o.f1??-6),k(.04,.02)),g:o.g||'neu',pole:[.3,.6,-1]}});// tronco inclinado
export const lte=(o={})=>({arm:{u:S(k(o.u0??194,o.u1??190),o.o??.05),f:S(k(o.f0??296,Math.max(o.f1??188,(o.u1??190)+10)),0),g:o.g||'pro'}});// tríceps testa; p=0 dobrado
export const ohe=(o={})=>({arm:{u:S(k(176,174),o.o??.10),f:S(k(o.f0??300,180),-.04),g:o.g||'neu'}});
export const kick=(o={})=>({arm:{u:S(o.u??-80,.10),f:S(k(o.f0??4,(o.u??-80)-3),.04),g:o.g||'neu'}});
export const pdown=(o={})=>({arm:{u:S(k(8,2),.05),f:S(k(o.f0??112,8),0),g:o.g||'pro'}});
// relaxado / mãos
export const rest={u:S(4,.10),f:S(12,.04),open:1};
export const hips={on:[.165,1.02,.04],dir:[-.75,-.35,.6],palm:[-1,0,-.2],pole:[1,.05,-.5]};
export const behindHead={bone:'head',on:[.085,1.66,-.055],dir:[-.8,.45,-.1],palm:[-.2,0,1],pole:[1,.1,-.15]};
export const chestX={on:[-.10,1.37,.16],dir:[-.8,.5,.1],palm:[0,0,-1],pole:[.6,-1,.2]};
export const relax={armL:rest,armR:rest,arm:rest};
export const armsDown=(o=.12)=>({arm:{u:S(3,o),f:S(9,o*.6),g:'neu'}});
export const alt={alt:1,up:.95,hold:.12,rest:.12};
export const single=h=>({only:h});
export {gear,k,kt,S,F,H,V,X,Y,Z,R,rod,box,M,rot,tower,post,BR,THREE,lerp,clamp,sg,SIDES,jp,body,dirs,backPad,legTo,legDir,ballFoot,n3,flatHand,grip,mix,ev};

// ---------- complementos ----------
export {O} from './orig2.js';
export const U=(a,o)=>({arm:undefined,armL:a.arm||a,armR:o||hips,only:'L'});
export const knee=(t=.88,o={})=>({onthigh:t,...o}); // mão livre apoiada na coxa, perto do joelho
export const thigh=knee(.72);
export const lapHand=knee(.62);
// banco Scott: braços apoiados na rampa
export const scott=(a=44,o={})=>{const u=V(0,-Math.cos(a*R),Math.sin(a*R)),n=V(0,Math.sin(a*R),Math.cos(a*R)),y=o.y??.545,sh=V(0,y+.450,.150+(o.z||0));return{body:{y,z:0,lean:16,spine:-2,neck:-2,headq:4,scap:12,shrug:0},legs:o.st?F0:SF,pads:[...(o.st?[]:[SEAT]),{o:sh.clone().addScaledVector(u,.215).addScaledVector(n,-.062),u,n,len:.34,w:.60,legs:[.02]}],az:52,el:9}};
export const scurl=(a=44,g='sup',o={})=>({arm:{u:S(a,o.o??.02),f:S(k(o.f0??(a+8),o.f1??(a+112)),0),g}});
// punho
export const wrist=(g='sup',o={})=>({arm:{u:S(o.u??22,.10),f:S(o.f??88,.02),g,wr:k(o.a??-48,o.b??42)}});
export const wsit=()=>({...sitlean(38),legs:{foot:[.15,0,.40],yaw:6,pole:[.12,1,.6]}});
export const wbench=()=>({body:{y:.500,z:-.36,lean:22,spine:4,neck:-4,headq:-4,scap:10,shrug:-2},legs:{ang:[14,-90],out:.12,out2:.02,pl:42},floor:.001,pads:[across(.56,.10,1.1,.34)],az:48,el:12});
export const warm=(g='sup',o={})=>({arm:{u:S(k(46,46),.05),f:S(90,.0),g,wr:k(o.a??-48,o.b??42)}});
// acessórios presos ao corpo
export const at=(bone,p,mk)=>({dyn:{make:()=>({o:mk()}),upd:(d,b)=>{d.o.position.copy(b.world(bone,V(...p)));d.o.quaternion.copy(b.q[b.ix[bone]])}}});
import {plate as plt,gear} from './gear.js';
export const plateM=(r=.17,w=.05)=>{const g=new THREE.Group();g.add(plt(r,w,0));return g};
export const belt=()=>({dyn:{make:()=>({a:rod(V(),V(0,1,0),.006,M.cable),p:plateM(.15,.05)}),upd:(d,b)=>{const c=b.world('root',V(0,.93,.13));const q=c.clone().add(V(0,-.42,.02));d.a.set(c,q);d.p.position.copy(q).add(V(0,-.05,0));d.p.rotation.set(0,Math.PI/2,0)}}});
export const lap=()=>({dyn:{make:()=>({p:plateM(.17,.05)}),upd:(d,b)=>{const c=jp(b,'upperleg01.L').add(jp(b,'upperleg01.R')).add(jp(b,'lowerleg01.L')).add(jp(b,'lowerleg01.R')).multiplyScalar(.25),t=jp(b,'lowerleg01.L').sub(jp(b,'upperleg01.L')).setX(0).normalize(),n=V(0,t.z,-t.y);if(n.y<0)n.negate();d.p.position.copy(c).addScaledVector(n,.115);d.p.quaternion.setFromUnitVectors(X,n)}}});
export const blast=()=>at('spine02',[0,1.17,.17],()=>{const g=new THREE.Group();g.add(box(.46,.11,.02,M.frame,0,0,0),rod(V(-.2,.05,0),V(-.08,.30,-.10),.007,M.cable),rod(V(.2,.05,0),V(.08,.30,-.10),.007,M.cable));return g});
export const both=(...l)=>({dyn:{make:()=>Object.fromEntries(l.map((x,i)=>['k'+i,Object.values(x.dyn.make())]).flatMap(([a,v],i)=>[[a,v]])),upd:(d,...z)=>l.forEach((x,i)=>{const ks=Object.keys(x.dyn.mk0??={...x.dyn.make()}),o={};ks.forEach((q,n)=>o[q]=d['k'+i][n]);x.dyn.upd(o,...z)})}});
// mergulho: mãos fixas, corpo desce
export function dipp(o={}){const y=o.y??1.15,x=o.x??.28;return{floor:null,...(o.nobar?{}:{dipb:{y,x}}),az:o.az??40,el:5,place(b,p,q){const A=b.arm.L,r=(A.a+A.b)*.985+A.grip.clone().sub(A.W).dot(A.hd),l=lerp(o.l0??4,o.l1??18,p),T={spine:0,neck:-2,headq:-6,shrug:lerp(-6,6,p),scap:lerp(4,-14,p)};body(b,V(),l,T);const S0=reach(b,'L',V(0,-1,.05));body(b,V(0,lerp(y+r*.985-S0.y,y+(o.d??.30)-S0.y,p),lerp(-S0.z+.01,(o.z1??.17)-S0.z,p)),l,T)},
  arm:{at:[x,y,0],ax:o.ax||[0,0,1],palm:o.palm||[-.25,-1,0],pole:o.pole||[.25,.1,-1]},legs:o.legs||{ang:[4,-70],out:.03,pl:35}}}
// tríceps no banco: mãos na beirada de trás
export const bdip=(o={})=>({body:{y:k(o.y0??.45,o.y1??.24),z:k(.17,.20),lean:k(0,4),spine:-2,neck:0,headq:-2,shrug:k(-6,8),scap:k(0,-16)},pads:[across(.43,-.16,1.1,.32),...(o.pads||[])],arm:{flat:[.24,.434,-.03],dir:[.12,0,1],palm:[0,-1,0],pole:[.12,.2,-1]},legs:o.legs||{foot:[.10,0,.90],yaw:4,pitch:-32,toe:0,pole:[0,1,.2]},az:o.az??58,el:9});
export const cb=(...d)=>({cab:d});
export const lowc=[['M',[0,.12,.72]]];
export const wide={foot:[.34,0,.34],yaw:28,pole:[.8,1,.5]};
export const legup={legR:{ang:[88,60],out:.10,pl:10}};
export const strap=(x=.3,y=2.35)=>({bnd:[['L',[x,y,0,1]],['R',[-x,y,0,1]]]});
// uma perna só, pé atrás
export const stork={legR:{ang:[6,-84],out:.03,pl:35}};

// remada invertida: corpo reto girando nos calcanhares
export function invr(o={}){const y=o.y??1.0,x=o.x??.30,fy=o.fy??0,tp=o.top??.16;return{pub:o.nobar?0:y,floor:null,az:o.az??58,el:7,place(b,p,q){const A=b.arm.L,r=(A.a+A.b)*.97+A.grip.clone().sub(A.W).dot(A.hd),T={spine:o.sp??-1,neck:3,headq:4,scap:lerp(14,-14,p),shrug:-3},hy=.10+fy,leg=.905;
  const calc=(ys,sc)=>{let th=.4;for(let i=0;i<8;i++){body(b,V(),-(90-th/R),{...T,scap:sc});const s=jp(b,'upperarm01.L');const Ls=Math.hypot(s.y+leg*Math.sin(th),s.z-leg*Math.cos(th));th=Math.asin(clamp((ys-hy)/Ls,-.9,.95))}return th};
  const S0=.985*r,dx=x-.19,t0=calc(y-Math.sqrt(S0*S0-dx*dx),14);body(b,V(),-(90-t0/R),{...T,scap:14});const z0=jp(b,'upperarm01.L').z-leg*Math.cos(t0),heel=-.01-z0;const t1=calc(y-tp,-14),th=lerp(t0,t1,p),kn=o.kn;
  body(b,V(0,hy+leg*Math.sin(th),heel-leg*Math.cos(th)),-(90-th/R),T)},
  arm:{at:[x,y,0],ax:o.ax||[1,0,0],palm:o.palm||[0,.3,1],pole:o.pole||[.7,-1,-.2]},legs:o.legs||(p=>({ang:o.la||[78-0*p,78],out:.03,pl:-6,auto:1}))}}

// quadros-chave de corpo+braço ao mesmo tempo
export function kf(T,st,o={}){const A=n=>kt(T,...st.map(x=>x[n])),b={},r={body:b};for(const n of Object.keys(st[0]))if(!['u','f','lf','rf','lb','rb','lp','rp','wr'].includes(n))b[n]=A(n);if(st[0].u)r.arm={u:A('u'),f:A('f'),g:o.g||'pro',...(st[0].wr!=null?{wr:A('wr')}:{})};
  if(st[0].lf){r.legL={foot:A('lf'),yaw:o.yaw??10};r.legR=st[0].rb?{ball:A('rb'),pitch:A('rp'),yaw:4,pole:[.03,-.1,1]}:{foot:A('rf'),yaw:o.yaw??10}}else r.legs={foot:[o.fx??.16,0,-.03],yaw:o.yaw??12};r.az=o.az??40;r.el=6;return r}
// estados dos levantamentos
export const Q={floor:{sk:[18,96],lean:50,spine:-4,neck:-6,u:[.12,-1,.10],f:[.0,-1,.04]},hang:{sk:[3,10],lean:6,spine:-2,neck:0,u:[.12,-1,.05],f:[.0,-1,.03]},knee:{sk:[8,46],lean:46,spine:-4,neck:-6,u:[.12,-1,.02],f:[0,-1,.04]},pull:{sk:[0,3],lean:-3,spine:-3,neck:2,u:[.95,.05,.12],f:[-.25,-1,.22]},
  dip:{sk:[12,40],lean:4,spine:-2,neck:2,u:[.38,-.80,.60],f:[-.10,.92,-.16]},rack:{sk:[3,6],lean:-2,spine:-3,neck:4,u:[.38,-.80,.60],f:[-.10,.92,-.16]},dipo:{sk:[14,48],lean:6,spine:-3,neck:0,u:[.28,1,.02],f:[-.12,1,-.02]},top:{sk:[3,5],lean:1,spine:-3,neck:0,u:[.22,1,.02],f:[-.12,1,-.02]},sqr:{sk:[33,120],lean:22,spine:-5,neck:0,u:[.38,-.66,.74],f:[-.10,.92,-.20]},sqo:{sk:[33,120],lean:24,spine:-8,neck:-4,u:[.36,1,-.02],f:[.0,1,-.06]}};
export const pf=(o={})=>({arm:{u:k(o.low||(o.neu?[.32,-.62,-.35]:[.86,-.34,-.12]),o.top||[.14,-.02,1]),f:k(o.f0||(o.neu?[0,.06,1]:[-.08,.04,1]),o.f1||[-.08,.0,1]),g:o.g||(o.neu?'neu':'pro')}});
export const sfly=(o={})=>({arm:{u:H(k(o.a??92,o.b??12),k(o.y0??-.08,o.y1??-.05)),f:H(k((o.a??92)-24,(o.b??12)-16),k(o.y0??-.08,o.y1??-.05)),g:'hor'}});
export const sides=(y,z=0,x=1.45)=>({imp:'hnd',cab:[['L',[x,y,z]],['R',[-x,y,z]]]});
export const sideL=(y,z=0,x=1.45)=>({imp:'hnd',cab:[['L',[x,y,z]]]});
// arremesso de medicine ball: solta e volta
export const toss=(d,t=.5)=>({imp:'mb',mbAt:(b,p,h)=>{const c=h.L.at.clone().add(h.R.at).multiplyScalar(.5);if(p>t){const q=(p-t)/(1-t);c.addScaledVector(V(...d),q);c.y-=q*q*.10}return c}});
export const mbpass={arm:{u:k([.62,-.75,.15],[.04,-.04,1]),f:k([-.62,.28,.75],[-.10,.02,1]),g:'neu'}};
// invertido / prancha de força
export const inv=(o={})=>({body:{y:o.y??1.035,z:o.z??0,lean:o.lean??180,spine:-3,neck:-6,headq:-14,shrug:o.sh??-14,scap:0,...(o.body||{})},legs:o.legs||{ang:[180,180],out:.04,pl:45},arm:{flat:[.21,.014,o.hz??-.02],dir:[.15,0,1],pole:[.8,.1,.5]},mat:1,floor:.012,az:o.az??60,el:5});
export const planche=(o={})=>({body:{y:o.y??.52,z:o.z??-.10,lean:o.lean??88,spine:1,neck:-8,headq:-12,shrug:-2,scap:-12},legs:o.legs||{ang:[-91,-91],out:.05,pl:45},arm:{flat:[.22,.014,o.hz??.13],dir:[.5,0,1],pole:[.6,.1,-.6]},mat:1,floor:.012,az:62,el:9,up:1.6,hold:.8});
export const pike=(o={})=>({body:{y:k(.86,.76),z:k(-.30,-.24),lean:k(126,140),spine:0,neck:-4,headq:k(0,-6),scap:0,shrug:k(-10,-4),...(o.body||{})},legs:o.legs||{ball:[.10,-.82],pitch:44},arm:{flat:[.27,.014,.42],dir:[-.05,0,1],pole:[.9,.15,-.4]},mat:1,floor:.012,az:62,el:9});
// pendurado livre: ombro posicionado em relação à barra. l=inclinação, sy/sz = ombro relativo às mãos
export function gym(o={}){const y=o.y??2.25,x=o.x??.24;return{pub:o.nobar||o.rings?0:y,floor:null,az:o.az??62,el:3,place(b,p,q){const e=v=>ev(v,p,q),l=e(o.l),T={};for(const n of['spine','upper','neck','headq','shrug','scap','twist','side','spin'])T[n]=e((o.t||{})[n])??0;body(b,V(),l,T);const s=jp(b,'upperarm01.L').add(jp(b,'upperarm01.R')).multiplyScalar(.5);body(b,V(e(o.sx)??0,y+e(o.sy)-s.y,e(o.sz)-s.z),l,T);if(o.str){const w=e(o.str);for(let n=0;n<6&&w>0;n++){const r=grip(b,'L',V(x,y,0),n3(...(o.ax||[1,0,0])),V(...(o.palm||[0,0,1])),n3(...(o.pole||[.6,-.6,-.4]))),d=r.sh.clone().sub(V(x,y,0)).setX(0).normalize().multiplyScalar(-(r.short+.0022)*w);for(const t of b.p)t.add(d)}}},
  arm:{at:[x,y,0],ax:o.ax||[1,0,0],palm:o.palm||[0,0,1],pole:o.pole||[.6,-.6,-.4]},legs:o.legs||{ang:[2,-2],out:.03,pl:35},...(o.rings?{imp:'hnd',bnd:[['L',[x,y+1.0,0,1]],['R',[-x,y+1.0,0,1]]]}:{})}}
// puxada sentada
export const pd=(o={})=>({body:{y:.555,z:0,lean:o.lean??k(-6,-16),spine:k(0,-4),neck:8,headq:8,shrug:k(8,-6),scap:k(0,14),...(o.body||{})},legs:{foot:[.20,0,.36],yaw:10,pole:[.15,1,.5]},pads:[{o:V(0,.465,.06),u:Z,n:up,len:.42,w:.34,legs:[0]}],ex:()=>[rod(V(-.26,.70,.26),V(.26,.70,.26),.055,M.pad),rod(V(0,.70,.26),V(0,.70,.80),.022,M.frame)],az:o.az??148,el:6});
export const pda=(o={})=>({arm:{u:k(o.hi||[.42,1,.30],o.lo||[.80,-.80,.02]),f:k(o.f0||[.12,1,.12],o.f1||[-.06,1,.30]),g:o.g||'pro',pole:[.3,-.6,-.6]}});
export const top=[['M',[0,2.12,.42]]];
// remada sentada na polia
export const rows=(o={})=>({body:{y:.40,z:0,lean:o.lean??k(14,-6),spine:-2,neck:2,scap:k(-6,16),shrug:-4,...(o.body||{})},legs:{foot:[.13,.10,.74],yaw:4,pitch:-52,toe:0,pole:[.1,1,.1]},pads:[{o:V(0,.31,.02),u:Z,n:up,len:.46,w:.32,legs:[-.12,.12]}],ex:()=>{const a=box(.5,.32,.03,M.frame,0,.20,.90);a.rotation.x=.55;return[a,rod(V(0,.05,.0),V(0,.05,1.2),.025,M.frame)]},az:o.az??120,el:8});
export const rowf=(o={})=>({arm:{u:S(k(o.u0??66,o.u1??-42),k(.06,o.o??.16)),f:S(k(o.f0??78,o.f1??84),k(-.04,-.02)),g:o.g||'neu'}});
// inclinação do corpo todo sobre os pés
export const tilt=(a,b,z=0,o={})=>({body:{y:p=>.074+.889*Math.cos(lerp(a,b,p)*R),z:p=>z-.889*Math.sin(lerp(a,b,p)*R),lean:k(-a,-b),spine:0,neck:4,headq:2,scap:k(-4,14),shrug:-4,...o},legs:{foot:[.12,0,z],yaw:6},az:62,el:6});
// landmine
export const land=(o={})=>({dyn:{make:()=>({r:rod(V(),V(0,1,0),.014,M.steel),s:rod(V(),V(0,1,0),.024,M.steel),p:plateM(.18,.05),q:plateM(.18,.05),b:box(.2,.06,.2,M.frame,o.x??0,.03,o.z??-1.25)}),upd:(d,b,p,h)=>{const a=V(o.x??0,.06,o.z??-1.25),c=o.one?h.L.at.clone():h.L.at.clone().add(h.R.at).multiplyScalar(.5);if(o.dy)c.y+=o.dy;const v=c.clone().sub(a).normalize(),e=o.e??.10;d.r.set(a,c.clone().addScaledVector(v,.05));d.s.set(c.clone().addScaledVector(v,.04),c.clone().addScaledVector(v,.32));d.p.position.copy(c).addScaledVector(v,e+.04);d.q.position.copy(c).addScaledVector(v,e+.10);d.p.quaternion.setFromUnitVectors(X,v);d.q.quaternion.copy(d.p.quaternion)}}});
// de bruços na bola
export const pball=(l0=122,l1=86,o={})=>({body:{y:.545,z:-.12,lean:k(l0,l1),spine:k(10,-6),upper:k(4,-3),neck:-4,headq:-6,scap:0,shrug:-3,...o},legs:{ball:[.16,-.87],pitch:52},ball:[0,BR,.03],az:60,el:9});
// abdominais
export const cr=(o={})=>({body:{y:.098,z:0,lean:-90,spine:k(0,9),upper:k(0,27),neck:k(5,12),headq:k(5,8),scap:6,shrug:0,...o},legs:{foot:[.13,.012,.52],yaw:5,pole:[.05,1,.4]},mat:1,floor:.012,az:64,el:13});
export const su=(o={})=>({body:{y:k(.098,.106),z:0,lean:kt([0,.4,1],-90,-74,o.top??-20),spine:kt([0,.4,1],0,14,20),upper:kt([0,.4,1],0,18,14),neck:6,headq:6,scap:6,shrug:0,...(o.b||{})},legs:o.legs||{foot:[.13,.012,.50],yaw:5,pole:[.05,1,.4]},mat:1,floor:.012,az:64,el:11,up:1.6});
export const legs90={ang:[90,90],out:.05,pl:20},table={ang:[176,86],out:.06,pl:10};
export const bcr=(o={})=>({body:{y:.475,z:.10,lean:k(-84,-72),spine:k(-14,20),upper:k(-8,22),neck:k(0,10),headq:5,scap:6,shrug:0,...o},legs:{foot:[.17,0,.52],yaw:10,pole:[.15,1,.4]},ball:[0,BR,-.10],az:62,el:9});
// deitado levantando o quadril (referência: ombros no chão)
export const rev=(o={})=>({place(b,p,q){const e=v=>ev(v,p,q),th=e(o.th??k(0,36)),r=V(0,1.40,-.08),y0=o.y??.098,g={neck:4,headq:4,scap:4},sp=e(o.sp??(p=>e(o.th??k(0,36))))*1,rig=o.rig;body(b,V(0,y0,0),-90,{...g,spine:0});const w=b.world('spine01',r);const s=rig?0:sp;body(b,V(),-90-th,{...g,spine:s});const h=w.sub(b.world('spine01',r));body(b,h,-90-th,{...g,spine:s})},legs:o.legs||{ang:k([90,4],[136,34]),out:.03,pl:14},arm:{flat:[.27,(o.y??.098)-.080,.085],dir:[.06,0,1],pole:[1,.3,0]},...(o.y?{}:{mat:1,floor:.012}),az:64,el:12});
export const sideStand=(s0,s1,o={})=>stand({side:k(s0,s1),...o});
export const wideS=(o={})=>({body:{y:.90,z:0,lean:4,spine:-1,neck:0,scap:2,shrug:-4,...o},legs:{foot:[.30,0,.0],yaw:18},az:28,el:6});
export {ballFoot as bf_};

export function WL(name,orig,fn,ch={}){W(name,{...orig,pose(b,t,P){const i=orig.pose.call(this,b,t,P);fn(b,t,P,i);b.update&&0;return i}},ch)}
export const ank=(b,h)=>({p:jp(b,'foot.'+h),q:b.q[b.ix['foot.'+h]].clone()});
// agachamento e afundo
export const back=(w=.38)=>({imp:'bar',barOn:[0,1.482,-.070],arm:{bar:1,w,f:[.10,.72,-.66],palm:[0,.5,.8],pole:[.5,-1,-.1]}});
export const front=(w=.24)=>{const a={bone:'spine01',bat:[w,1.505,.125],palm:[0,.78,.63],pole:[.3,-.1,1]};return{imp:'bar',arm:0,armL:a,armR:a}};
export const sq=(o={})=>({body:{sk:k([3,6],o.sk||[33,120]),lean:k(o.l0??2,o.l??34),spine:-4,neck:k(0,-4),headq:k(0,-4),scap:4,shrug:-3,...(o.b||{})},legs:{foot:[o.x??.17,0,-.03],yaw:o.yaw??15,...(o.x>.25?{pole:[1,.02,1]}:{})},az:o.az??50,el:8});
export const lung=(o={})=>{const d=o.d??1,F=k([.115,0,.0],[.115,0,.44*d]);return o.rev?{body:{y:k(.963,.60),z:k(-.003,-.42),lean:k(0,8),spine:-3,neck:0,scap:4,shrug:-3,...(o.b||{})},legL:{foot:[.115,0,.0],yaw:4},legR:{ball:k([.115,.10],[o.cx??.115,-.90]),pitch:k(2,48),yaw:4,pole:[.03,-.2,1]},az:52,el:7}:{body:{y:k(.963,.60),z:k(-.003,.02),lean:k(0,o.l??6),spine:-3,neck:0,scap:4,shrug:-3,...(o.b||{})},legL:{foot:F,yaw:4},legR:{ball:k([.115,.10],[.115,-.46]),pitch:k(2,46),yaw:4,pole:[.03,-.2,1]},az:52,el:7}};
export const spsq=(o={})=>({body:{y:k(.90,.58),z:0,lean:o.l??5,spine:-3,neck:0,scap:4,shrug:-3,...(o.b||{})},legL:{foot:[.115,o.h??0,.38],yaw:4},legR:{ball:[.115,-.44],pitch:k(34,52),yaw:4,pole:[.03,-.2,1]},az:52,el:7});
export const bulg=(o={})=>({body:{y:k(.90,.535),z:k(-.05,-.10),lean:k(8,o.l??18),spine:-3,neck:-2,scap:4,shrug:-3,...(o.b||{})},legL:{foot:[.115,0,.24],yaw:4},legR:{foot:[.12,(o.h??.43)+.04,-.64],yaw:0,pitch:86,pole:[.05,-1,.35]},pads:o.nop?[]:[across(o.h??.43,-.68,.9,.32)],az:52,el:7});
export const dbs={arm:{u:S(3,.14),f:S(7,.08),g:'neu'},imp:'db'};
export const fwdArms={arm:{u:S(k(10,88),.06),f:S(k(16,92),-.04),open:1}};
// panturrilha
export const calf=(o={})=>{const h=o.h??0,a0=o.a0??(h?-20:0),a1=o.a1??38,f=a=>.118*Math.sin(a*R);return{body:{y:p=>h+.962+f(lerp(a0,a1,p)),z:o.z??-.01,lean:0,spine:-2,neck:2,scap:6,shrug:-4,...(o.b||{})},legs:o.uni?undefined:{ball:[o.x??.11,.10,h],pitch:k(a0,a1),yaw:4},...(o.uni?{legL:{ball:[.06,.10,h],pitch:k(a0,a1),yaw:4},legR:{ang:[10,-72],out:.02,pl:30}}:{}),floor:h?null:.001,ex:()=>h?[box(o.bw??.6,h,.26,M.frame,0,h/2,.17)]:[],az:o.az??55,el:7,up:1,hold:.4}};
export const scalf=(o={})=>({body:{y:.545,z:0,lean:4,spine:-2,neck:2,scap:4,shrug:-4},legs:{ball:[.14,.50,.10],pitch:k(-16,30),yaw:4,pole:[.05,1,.3]},...(o.uni?{legR:{foot:[.20,0,.40],yaw:12,pole:[.25,1,.6]}}:{}),pads:[SEAT],ex:()=>[box(o.uni?.26:.5,.10,.20,M.frame,o.uni?.12:0,.05,.56)],az:58,el:8,up:1,hold:.4});
// salto: agacha e sobe
export const jump=(o={})=>{const h=o.hi??.26;return{body:{sk:kt([0,.55,1],o.sk||[26,96],[2,8],[2,10]),dy:kt([0,.5,1],0,0,h),lean:kt([0,.55,1],o.l??34,2,0),spine:-3,neck:0,scap:4,shrug:-3,x:o.x??0,z:o.z??undefined,...(o.b||{})},legs:{foot:kt([0,.5,1],[.16,0,-.03],[.16,0,-.03],[.16,h,-.03]),yaw:10,pitch:kt([0,.45,1],0,0,42)},floor:null,az:o.az??48,el:7,up:o.up??.8,hold:.03,rest:.15}};
// ciclos
const RUN=k([34,16],[8,-6],[-18,-34],[-8,-78],[30,-88],[56,-14]),WALK=k([24,18],[4,0],[-20,-34],[14,-48]);
export const cyc=(o={})=>{const G=o.g||RUN,sw=o.sw??1,el=o.el2??88;const ar=s=>({u:S(p=>-(o.a??38)*Math.cos((p+s)*6.283)*sw-4,.10),f:S(p=>-(o.a??38)*Math.cos((p+s)*6.283)*sw+el-6,-.06),open:1});
  return{loop:o.loop??.72,body:{y:p=>(o.y??.93)+(o.bob??.03)*Math.cos(p*12.566+(o.ph??1)),z:0,lean:o.lean??8,spine:-1,neck:0,headq:-2,scap:4,shrug:-4,twist:p=>(o.tw??7)*Math.cos(p*6.283)},legL:{ang:p=>ev(G,p),out:.02,pl:p=>ev(o.pl||k(-4,2,26,30,6,-6),p)},legR:{ang:p=>ev(G,p+.5),out:.02,pl:p=>ev(o.pl||k(-4,2,26,30,6,-6),p+.5)},armL:ar(0),armR:ar(.5),floor:null,az:o.az??62,el:6}};
export {WALK,RUN};
export const treadmill=(inc=0)=>{const g=new THREE.Group(),a=box(.62,.10,1.55,M.frame,0,.0,0),b=box(.50,.02,1.45,M.rub,0,.055,0);g.add(a,b);g.rotation.x=-inc*R;g.position.y=.07+inc*.013;const h=[-.33,.33].flatMap(x=>[rod(V(x,.08,.62),V(x,1.15,.80),.022,M.frame),rod(V(x,1.02,.76),V(x,.98,.36),.016,M.steel)]);return[g,...h,box(.70,.26,.05,M.frame,0,1.22,.82)]};

// redefinição de um exercício (ajustes finais)
export function RE(name,...p){missing.add(name);D(name,...p)}
// fita (toalha ou elástico) passando por vários pontos: pedaços chatos entre pontos. pts(b,p,mãos) -> [ponto, direção da largura]
const CLOTH=M.pad.clone();CLOTH.color?.set('#6d757d');
export const tape=(n,pts,o={})=>({dyn:{make:()=>({s:Array.from({length:n-1},()=>{const m=new THREE.Mesh(new THREE.BoxGeometry(o.w??.05,1,o.t??.008),o.cloth?CLOTH:M.band);m.castShadow=m.receiveShadow=true;return m})}),upd:(d,b,p,h)=>{const P=pts(b,p,h);d.s.forEach((m,i)=>{const[a,wa]=P[i],[c,wc]=P[i+1],y=c.clone().sub(a),L=y.length();y.normalize();const x=wa.clone().add(wc);x.addScaledVector(y,-x.dot(y)).normalize();m.position.copy(a).lerp(c,.5);m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,x.clone().cross(y)));m.scale.set(1,L+(o.ov??.006),1)})}}});

// substitui um exercício original (pelo nome do arquivo) por um feito com as posturas daqui
export const OVR={};export const SUB=(slug,...p)=>{const s=Object.assign({id:slug},...p.map(x=>typeof x=='function'?x():x));s.pri=[];s.sec=[];const o=make(s);o.name=slug;OVR[slug]=o};
