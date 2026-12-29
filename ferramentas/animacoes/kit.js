// Life+ : gerador de exercícios sobre o boneco e o motor do free-exercise-3d (CC0)
import * as THREE from 'three';
import {V,rot,lerp,ease,clamp,X,Y,Z,R,SIDES,sg,sm,n3,mix,jp,body,dirs,hipFrom,legTo,legDir,ballFoot,grip,flatHand,arc,reach,backPad} from './lib.js';
import {rod,box,M,gear,pad,plate} from './gear.js';import {Body,frame} from './body.js';
const BJ=await(await fetch('/src/body.json')).json();let B2=null;
export {THREE,V,rot,lerp,clamp,X,Y,Z,R,SIDES,sg,jp,body,dirs,rod,box,M,backPad,legTo,legDir,ballFoot,flatHand,grip,arc,plate,n3,mix};
const up=V(0,1,0);
export const k=(...a)=>({k:a}),kt=(t,...a)=>({k:a,t});
const L1=(a,b,f)=>Array.isArray(a)?a.map((x,i)=>L1(x,b[i],f)):typeof a=='number'?a+(b-a)*f:(f<.5?a:b);
const cat=(p0,p1,p2,p3,f)=>Array.isArray(p1)?p1.map((_,i)=>cat(p0[i],p1[i],p2[i],p3[i],f)):.5*(2*p1+(p2-p0)*f+(2*p0-5*p1+4*p2-p3)*f*f+(3*p1-p0-3*p2+p3)*f*f*f);
let LOOP=false;
let CAM={};try{CAM=await(await fetch('/src/cam.json')).json()}catch(e){}
let ECC={};try{ECC=await(await fetch('/src/ecc.json')).json()}catch(e){}
// interpolação suave (Hermite monotônica / PCHIP): sem pára-arranca nas chaves do meio e sem passar do ponto
const pchipM=(T,Y,cs,ce)=>{const n=Y.length,h=[],d=[];for(let i=0;i<n-1;i++){h[i]=(T[i+1]-T[i])||1e-9;d[i]=(Y[i+1]-Y[i])/h[i]}const m=Array(n).fill(0);
  for(let i=1;i<n-1;i++){if(d[i-1]*d[i]>0){const w1=2*h[i]+h[i-1],w2=h[i]+2*h[i-1];m[i]=(w1+w2)/(w1/d[i-1]+w2/d[i])}}
  const end=(a,b,ha,hb)=>{if(b===undefined)return a;let x=((2*ha+hb)*a-ha*b)/(ha+hb);if(x*a<=0)x=0;else if(a*b<=0&&Math.abs(x)>3*Math.abs(a))x=3*a;return x};
  m[0]=cs?0:end(d[0],d[1],h[0],h[1]);m[n-1]=ce?0:end(d[n-2],d[n-3],h[n-2],h[n-3]);return m};
const herm=(T,Y,m,p)=>{const n=Y.length;if(p<=T[0])return Y[0];if(p>=T[n-1])return Y[n-1];let i=0;while(i<n-2&&p>T[i+1])i++;const h=T[i+1]-T[i],s=(p-T[i])/h,s2=s*s,s3=s2*s;
  return (2*s3-3*s2+1)*Y[i]+(s3-2*s2+s)*h*m[i]+(-2*s3+3*s2)*Y[i+1]+(s3-s2)*h*m[i+1]};
function itp(T,K,p,cs,ce){const a=K[0];if(typeof a=='number'){if(K.some(x=>typeof x!='number'))return K[0];return herm(T,K,pchipM(T,K,cs,ce),p)}
  if(Array.isArray(a))return a.map((_,c)=>itp(T,K.map(x=>x[c]),p,cs,ce));let i=0;while(i<K.length-2&&p>T[i+1])i++;return (p-T[i])/(T[i+1]-T[i])<.5?K[i]:K[i+1]}
export function ev(v,p,q=0){if(typeof v=='function')return v(p,q);if(!v||!v.k)return v;const K=v.k,n=K.length;
  if(LOOP&&!v.t){const x=((p%1)+1)%1*n,i=Math.floor(x)%n,f=x-Math.floor(x);return cat(K[(i+n-1)%n],K[i],K[(i+1)%n],K[(i+2)%n],f)}
  if(v.t&&LOOP){const T=v.t;let i=0;while(i<n-2&&p>T[i+1])i++;return L1(K[i],K[i+1],ease((p-T[i])/(T[i+1]-T[i])))}
  if(v.t){const T=v.t;return itp(T,K,p,T[0]>1e-6,T[n-1]<1-1e-6)}
  if(n<=2)return L1(K[0],K[n-1],clamp(p));
  return itp(K.map((_,i)=>i/(n-1)),K,clamp(p),false,false)}
// direções: S = plano lateral (0 baixo, 90 frente, 180 cima, -90 trás); F = plano frontal (0 baixo, 90 lado, 180 cima)
export const S=(a,o=0)=>(p,q)=>{const x=ev(a,p,q)*R;return[ev(o,p,q),-Math.cos(x),Math.sin(x)]};
export const F=(a,f=0)=>(p,q)=>{const x=ev(a,p,q)*R;return[Math.sin(x),-Math.cos(x),ev(f,p,q)]};
export const H=(a,y=0)=>(p,q)=>{const x=ev(a,p,q)*R;return[Math.sin(x),ev(y,p,q),Math.cos(x)]}; // plano horizontal: 0 frente, 90 lado
const mv=(a,g,Q)=>{const v=V(g*a[0],a[1],a[2]);return Q?v.applyQuaternion(Q):v};
const SG=(A,r,g,s,e)=>{const key=r+g;A._sg??={};if(A._sg[key]!==undefined)return A._sg[key];let t=0;for(let i=0;i<=8;i++){const h=mv(e(A.f,i/8),g).normalize();if(r=='lat'||r=='fly')t+=-h.y*(-g*.5)+h.x*(r=='lat'?-1:1);else if(r=='hor')t+=h.z*(-g*.5)-h.x}return A._sg[key]=t<0?-1:1};
function rule(r,f,g,Q,sn){const iq=Q?Q.clone().invert():null,h=iq?f.clone().applyQuaternion(iq):f;let ax,pm;const n=V(0,h.z,-h.y);if(n.length()<.2)n.set(0,0,1);n.normalize();
  if(r=='sup'){ax=V(1,0,0);pm=n}else if(r=='pro'){ax=V(1,0,0);pm=n.negate()}else if(r=='neu'){ax=n;pm=V(-g,0,0)}
  else if(r=='lat'||r=='fly'){const c=V(-h.y,h.x,0),t=V(-g*.5,r=='lat'?-1:1,0);if(sn?sn<0:c.dot(t)<0)c.negate();ax=V(0,0,1);pm=c}
  else if(r=='hor'){const c=V(h.z,0,-h.x);if(sn?sn<0:c.dot(V(-g*.5,0,1))<0)c.negate();ax=V(0,1,0);pm=c}
  else if(r=='down'){ax=V(-h.z,0,h.x);if(ax.length()<.02)ax.set(1,0,0);ax.normalize();pm=V(0,-1,0)}
  else if(r=='thumbup'){ax=V(0,1,0).addScaledVector(h,-h.y);if(ax.length()<.1)ax.set(0,0,1);ax.normalize();pm=ax.clone().cross(h);if(pm.x*g>0)pm.negate()}
  else if(r.pf){pm=mv(r.pf,g).normalize();pm.addScaledVector(h,-pm.dot(h));if(pm.length()<.1)pm.set(0,0,1);pm.normalize();ax=h.clone().cross(pm).normalize()} // palma fixa num rumo; o eixo acompanha o antebraço
  else{ax=mv(r.ax,g);pm=mv(r.pm,g)}
  return Q?[ax.applyQuaternion(Q),pm.applyQuaternion(Q)]:[ax,pm]}
const D0=b=>Y.clone().applyQuaternion(b.q[b.ix.root]);
const BARS={bar:'barbell',small:'bar_small',ez:'ez_bar',smith:'smith_bar',lat:'lat_bar',short:'short_bar',trap:'trap_bar'};
const HAND={sb:'bar_small',db:'dumbbell',kb:'kettlebell',hnd:'handle'};
export const BR=.225;
export function tower([x,y,z],o={}){const g=new THREE.Group(),h=o.h??Math.max(1.5,y+.22),c=[box(.10,h,.08,M.frame,-.17,h/2,0),box(.10,h,.08,M.frame,.17,h/2,0),box(.44,.07,.10,M.frame,0,h-.035,0),box(.60,.05,.5,M.frame,0,.025,0)];for(let i=0;i<9;i++)c.push(box(.20,.045,.10,M.rub,0,.10+i*.05,0,.006));
  c.push(box(.05,.05,.25,M.frame,0,y+.05,-.11));const w=rod(V(-.011,y+.02,-.22),V(.011,y+.02,-.22),.045,M.rub);c.push(w);g.add(...c);const a=Math.abs(x)>.7&&Math.abs(x)>Math.abs(z)?(x>0?Math.PI/2:-Math.PI/2):(z>=0?0:Math.PI);g.rotation.y=a;const d=V(0,0,.22).applyAxisAngle(up,a);g.position.set(x+d.x,0,z+d.z);return g}
export const post=(x,z,h)=>[rod(V(x,.02,z),V(x,h,z),.026,M.frame),box(.36,.035,.36,M.frame,x,.018,z)];
export const ballM=(r=BR)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,56,40),M.ball??=M.pad.clone());M.ball.color.set('#c3c7cc');m.castShadow=m.receiveShadow=true;return m};
M.band=M.cable.clone();M.band.color?.set('#3c4046');
const fixY=at=>at;
// ---------- continuidade: o cotovelo/joelho e a palma não podem virar de um quadro para o outro ----------
let CX=null;const _sa=Body.prototype.solveArm,_sl=Body.prototype.solveLeg;
const perp=(p,d)=>p.clone().addScaledVector(d,-p.dot(d));
const twist=(b,s,r,hq,pole)=>{const A=b.arm[s],f=r.wrist.clone().sub(r.elbow).normalize(),d=r.wrist.clone().sub(r.sh).normalize(),hh=perp(pole,d).normalize().cross(d).normalize(),q2=frame(A.f,A.hinge,f,hh),E=b.swingTwist(hq,A.f,f,q2,0),D=E.clone().multiply(q2.clone().invert()),v=D.x*f.x+D.y*f.y+D.z*f.z;let th=2*Math.atan2(v,D.w);if(th>Math.PI)th-=2*Math.PI;if(th<-Math.PI)th+=2*Math.PI;return{q2,f,th}};
Body.prototype.solveArm=function(s,T,hq,pole,o){if(!CX)return _sa.call(this,s,T,hq,pole,o);const k='a'+s,F=CX.fix,A=this.arm[s];
  if(F){const e=F[k]?.[CX.i];if(e){if(A.pn.clone().applyQuaternion(hq).dot(e.pn)<0){const hd=A.hd.clone().applyQuaternion(hq).normalize();hq=new THREE.Quaternion().setFromAxisAngle(hd,Math.PI).multiply(hq)}if(hq.angleTo(e.q)>.5)hq=e.q;pole=e.p}const r=_sa.call(this,s,T,hq,pole,o);if(e?.tw){const w=twist(this,s,r,hq,pole);let th=w.th;th+=2*Math.PI*Math.round((e.tw-th)/(2*Math.PI));for(const[n,q]of[['lowerarm01.',.3],['lowerarm02.',.75]])this.set(n+s,new THREE.Quaternion().setFromAxisAngle(w.f,th*q).multiply(w.q2),A.E,r.elbow)}return r}
  const r=_sa.call(this,s,T,hq,pole,o);CX.rec[k]={...bend(r.sh,r.elbow,r.wrist),r,q:hq.clone(),hd:A.hd.clone().applyQuaternion(hq).normalize(),pn0:A.pn};return r};
Body.prototype.solveLeg=function(s,A,fq,pole){if(!CX)return _sl.call(this,s,A,fq,pole);const k='l'+s,F=CX.fix;if(F){const e=F[k]?.[CX.i];if(e)pole=e.p;return _sl.call(this,s,A,fq,pole)}const r=_sl.call(this,s,A,fq,pole);CX.rec[k]=bend(r.hip,r.knee,r.ankle);return r};
const bend=(a,j,c)=>{const d=c.clone().sub(a).normalize(),v=perp(j.clone().sub(a),d),y=v.length();return{d,y,p:y>1e-5?v.multiplyScalar(1/y):V(0,0,1)}};
function settle(o,b){const N=o.times.length,R=[];for(let i=0;i<N;i++){const c={rec:{}};CX=c;o.raw(b,o.times[i],o.props2);R.push(c.rec)}CX=null;
  const half=(N-1)/2,runs=o.s.alt?[[...Array(half+1).keys()],[0,...Array.from({length:half},(_,i)=>half+1+i)]]:[[...Array(N).keys()]],F={};
  const xs=Array(N);runs.forEach((run,r)=>run.forEach((idx,i)=>{xs[idx]=r?-i:i}));const L=!!o.s.loop,DK=L?1:42/Math.max(1,o.s.alt?half:N-1);
  for(const k of Object.keys(R[0])){const E=R.map(r=>r[k]);if(E.some(e=>!e))continue;const G=F[k]=Array(N);
    for(let i=0;i<N;i++){const e=E[i];let p=V();for(let j=0;j<N;j++){const q=E[j];let dd=Math.abs(xs[i]-xs[j]);if(L)dd=Math.min(dd,N-dd);dd*=DK;p.addScaledVector(q.p,Math.min(q.y,.1)**2*(Math.exp(-dd*dd/60)+1e-4*Math.exp(-dd/8)))}
      p=perp(p,e.d);if(p.lengthSq()<1e-24)p=e.p.clone();p.normalize();const t=clamp((e.y-.035)/.055),m=t*t*(3-2*t);p.lerp(e.p,m);G[i]={p:p.length()>.05?p.normalize():e.p.clone()}}
    if(k[0]=='a'){const flq=(e)=>new THREE.Quaternion().setFromAxisAngle(e.hd,Math.PI).multiply(e.q);const eff=Array(N),fl=Array(N).fill(0);eff[0]=E[0].q.clone();for(const run of runs)for(let i=1;i<run.length;i++){const e=E[run[i]],q0=eff[run[i-1]],bb=flq(e),c=bb.angleTo(q0)<e.q.angleTo(q0)?1:0;fl[run[i]]=c;eff[run[i]]=c?bb:e.q}
      const inv=fl.reduce((x,y)=>x+y,0)*2>N;for(let i=0;i<N;i++){const q=inv?(fl[i]?E[i].q:flq(E[i])):eff[i];G[i].q=q;G[i].flip=inv?!fl[i]:!!fl[i];G[i].pn=E[i].pn0.clone().applyQuaternion(q)}
      const h=k[1],TH=G.map((g,i)=>twist(b,h,E[i].r,g.q,g.p).th),U=TH.slice();for(const run of runs)for(let i=1;i<run.length;i++){const a=U[run[i-1]];let t=U[run[i]];t+=2*Math.PI*Math.round((a-t)/(2*Math.PI));U[run[i]]=t}
      const mean=U.reduce((x,y)=>x+y,0)/N,off=2*Math.PI*Math.round(mean/(2*Math.PI));G.forEach((g,i)=>g.tw=(U[i]-off)||1e-9)}}
  return F}
// direção interpolada em arco (e não em linha reta), passando pela frente quando dá a volta quase completa
const NR=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)},SL=(a,b,f)=>{const c=Math.min(1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2]),t=Math.acos(c);if(t<1e-3)return b;const q=Math.sin(t);return a.map((x,i)=>(x*Math.sin((1-f)*t)+b[i]*Math.sin(f*t))/q)};
const DL=(a,b,f)=>{a=NR(a);b=NR(b);const s=a.map((x,i)=>x+b[i]),l=Math.hypot(...s);if(l>=1)return SL(a,b,f);const m=NR([s[0],s[1],s[2]+1.2*(1-l)]);return f<.5?SL(a,m,f*2):SL(m,b,f*2-1)};
export function evd(v,p,q){if(!v||!v.k||v.k[0].length!==3||LOOP||v.k.some(x=>!Array.isArray(x)||x.some(y=>typeof y!='number')))return ev(v,p,q);const K=v.k.map(NR),n=K.length;
  if(n==2&&!v.t)return DL(K[0],K[1],clamp(p));const T=v.t||K.map((_,i)=>i/(n-1));
  const ag=(a,b)=>Math.acos(Math.max(-1,Math.min(1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2]))),C=[0];for(let i=1;i<n;i++)C.push(C[i-1]+Math.max(ag(K[i-1],K[i]),1e-4));
  const m=pchipM(T,C,!!v.t&&T[0]>1e-6,!!v.t&&T[n-1]<1-1e-6);
  for(let i=1;i<n-1;i++){const a=K[i].map((x,j)=>x-K[i-1][j]),b=K[i+1].map((x,j)=>x-K[i][j]);if(a[0]*b[0]+a[1]*b[1]+a[2]*b[2]<.2*Math.hypot(...a)*Math.hypot(...b))m[i]=0}
  const c=herm(T,C,m,p);let i=0;while(i<n-2&&c>C[i+1])i++;return DL(K[i],K[i+1],clamp((c-C[i])/(C[i+1]-C[i])))}
// ---------- exercício ----------
export function make(s){
  const o={primary:s.pri,secondary:s.sec,duration:0,s};
  const H1=s.hold??.3,H2=s.rest??.35,fps=30,md=s.ecc??ECC[s.id]??'sym';
  // ritmo (ACE/ACSM): concêntrica ~1 s, excêntrica ~2 s; alongamentos, giros, isometrias e explosivos: simétrico
  // na razão 1:2 a volta reaproveita os mesmos quadros da ida (metade do trabalho de gravação)
  const u0=s.up;let nA,nB;if(md=='cf'||md=='ef'){if(u0!=null&&(u0<1.1||u0>=1.7))nA=nB=Math.round(u0*fps);else{const c=Math.max(30,Math.round((u0??1.35)*.75*fps));nA=md=='cf'?c:2*c;nB=md=='cf'?2*c:c}}else nA=nB=Math.round((u0??(md=='exp'?1.3:1.6))*fps);
  let times,seq;
  if(s.loop){const n=Math.round(s.loop*fps);times=Array.from({length:n},(_,i)=>i/n);const reps=Math.max(1,Math.round(3.4/s.loop));seq=[];for(let r=0;r<reps;r++)for(let i=0;i<n;i++)seq.push(i)}
  else{const ua=Array.from({length:nA+1},(_,i)=>ease(i/nA)),ub=Array.from({length:nB+1},(_,i)=>ease(i/nB));
    times=[...new Set([...ua,...ub])].sort((x,y)=>x-y);const ix=new Map(times.map((t,i)=>[t,i])),I=t=>ix.get(t);
    const one=()=>ua.slice(0,nA).map(I).concat(Array(Math.max(1,Math.round(H1*fps))).fill(I(1)),ub.slice(1).reverse().map(I),Array(Math.max(1,Math.round(H2*fps))).fill(0));
    seq=one();if(s.alt){const N0=times.length;times=times.concat(times.slice(1).map(x=>-x));const m=i=>i==0?0:N0-1+i;seq=seq.concat(one().map(m))}}
  o.duration=seq.length/fps;o.times=times;o.seq=seq;
  o.gear=[];o.opts={};
  const only=s.only,hs=only?[only]:SIDES,imp=s.imp;
  if(HAND[imp])for(const h of hs)o.gear.push(HAND[imp]+':'+h);if(BARS[imp])o.gear.push(BARS[imp]);if(imp=='smith'){o.gear.push('smith');o.opts.smith={z:s.sz??0,h:s.sh??2.2}}if(imp=='v')o.gear.push('v_handle');if(imp=='rope')o.gear.push('rope');if(s.mat)o.gear.push('mat');
  if(s.pub)(o.gear.push('pullup_bar'),o.opts.pullup_bar={y:s.pub,...s.pubo});if(s.dipb)(o.gear.push('dip_bars'),o.opts.dip_bars=s.dipb);
  o.pads=s.pads||[];
  o.extra=function(b){const c=[];if(typeof s.ex=='function')c.push(...s.ex(b));o.B=null;if(s.ball){o.B=ballM(s.ballr);c.push(o.B)}if(s.bosu){const [x,y,z]=s.bosu,g=new THREE.Group(),m=new THREE.Mesh(new THREE.SphereGeometry(.31,56,24,0,6.2832,0,1.5708),(ballM(),M.ball));m.scale.y=.74;m.castShadow=m.receiveShadow=true;g.add(m,rod(V(0,-.045,0),V(0,0,0),.33,M.frame));if(s.flip){g.rotation.x=Math.PI;g.position.set(x,y+.23,z)}else g.position.set(x,y+.045,z);c.push(g)}
    if(imp=='mb'){o.mb=ballM(.135);o.mb.material=M.rub;c.push(o.mb)}if(imp=='plate'){o.pl=new THREE.Group();const q=plate(.16,.045,0);o.pl.add(q);c.push(o.pl)}if(imp=='rod'){o.rd=rod(V(-.62,0,0),V(.62,0,0),.014,M.steel);c.push(o.rd)}if(imp=='log'){o.db1=gear.dumbbell();c.push(o.db1)}
    if(imp=='kb1'){o.k1=gear.kettlebell();c.push(o.k1)}
    o.ln=(s.cab||[]).map(()=>rod(V(),V(0,1,0),.005,M.cable));c.push(...o.ln);const seen=new Set();for(const [,d,t] of s.cab||[]){const key=d.join();if(t===0||seen.has(key))continue;seen.add(key);c.push(tower(d,{h:s.th}))}
    o.bn=(s.bnd||[]).map(()=>rod(V(),V(0,1,0),.0115,M.band));c.push(...o.bn);for(const [,d] of s.bnd||[])if(Array.isArray(d)&&d[1]>.12&&!d[3])c.push(...post(d[0],d[2]+Math.sign(d[2])*.02,Math.max(d[1]+.12,.4)));
    if(s.lev){o.lv=hs.map(()=>({a:rod(V(),V(0,1,0),.022,M.frame),h:rod(V(),V(0,1,0),.016,M.rub),e:rod(V(),V(0,1,0),.022,M.frame)}));const [px,py,pz]=s.lev.pv;for(const l of o.lv)c.push(l.a,l.h,l.e);for(const g of[-1,1])c.push(rod(V(g*px,.03,pz),V(g*px,py,pz),.03,M.frame),rod(V(g*px,.03,pz),V(g*px,.03,s.lev.z1??0),.026,M.frame));c.push(rod(V(-px,.03,pz),V(px,.03,pz),.026,M.frame),rod(V(-px,py,pz),V(px,py,pz),.024,M.frame))}
    if(s.dyn){o.dy=s.dyn.make();c.push(...Object.values(o.dy).flat())}if(s.partner){B2??=new Body(BJ,{bg:'#ffffff',skin:'#a7abaf',primary:'#e2231a',secondary:'#f2938c',glow:1});B2.highlight([],[]);const[x,z,r]=s.partner.pos;B2.group.position.set(x,0,z);B2.group.rotation.y=r*R;B2.group.updateMatrixWorld(true);c.push(B2.group);o.p2=make({id:s.id,ecc:s.ecc,up:s.up,...s.partner,pri:[],sec:[]});o.p2.s.host=b;o.p2.s.inv=B2.group.matrixWorld.clone().invert();if(s.partner.imp)o.P2={}}
    if(!c.length)c.push(new THREE.Group());o.xtra=c;o.nodes=null;return c};
  o.pose=(b,t,P)=>o.at(b,t,P);
  // pose final: mistura os quadros vizinhos (gaussiana curta) no corpo e nas peças — tira trancos sem mudar o movimento
  const one=(b,i,P)=>{const z=CX;CX={fix:o.fix,i};o.skip2=1;const r=o.raw(b,o.times[i],P);o.skip2=0;CX=z;return r},SG2=s.sig??(s.loop?1.1:1.9),RD=Math.ceil(SG2*2.2);
  const nbr=(i,d)=>{const N=o.times.length;if(s.loop)return((i+d)%N+N)%N;if(s.alt){const h=(N-1)/2,x=(i<=h?i:-(i-h))+d,m=Math.abs(x)>h?Math.sign(x)*(2*h-Math.abs(x)):x;return m>=0?m:h-m}let j=i+d;if(j<0)j=-j;if(j>=N)j=2*(N-1)-j;return Math.max(0,Math.min(N-1,j))};
  o.at=(b,tp,P)=>{if(!o.fix){o.props2=P;o.fix=settle(o,b)}let i=o.times.indexOf(tp);if(i<0)i=0;if(s.noblend||!o.nodes){const l=[];for(const g of[...Object.values(P||{}),...(o.xtra||[])])g?.traverse?.(m=>{if(m!==B2?.group&&!m.isSkinnedMesh)l.push(m)});o.nodes=[...new Set(l)].filter(m=>!B2||m!==B2.mesh)}
    const N=o.nodes,Q=b.q.length,sp=Array.from({length:Q},()=>V()),sq=Array.from({length:Q},()=>[0,0,0,0]),np=N.map(()=>V()),nq=N.map(()=>[0,0,0,0]),ns=N.map(()=>V());let W=0,ref=null,info=null;
    const ds=[0];for(let d=1;d<=RD;d++)ds.push(-d,d);
    const addq=(t,q,r,w)=>{const c=r?(q.x*r.x+q.y*r.y+q.z*r.z+q.w*r.w<0?-w:w):w;t[0]+=q.x*c;t[1]+=q.y*c;t[2]+=q.z*c;t[3]+=q.w*c};
    for(const d of ds){const w=Math.exp(-d*d/(2*SG2*SG2)),r=one(b,nbr(i,d),P);if(!ref){info=r;ref={q:b.q.map(q=>q.clone()),n:N.map(m=>m.quaternion.clone())}}W+=w;
      for(let j=0;j<Q;j++){sp[j].addScaledVector(b.p[j],w);addq(sq[j],b.q[j],ref.q[j],w)}for(let j=0;j<N.length;j++){const m=N[j];np[j].addScaledVector(m.position,w);addq(nq[j],m.quaternion,ref.n[j],w);ns[j].addScaledVector(m.scale,w)}}
    for(let j=0;j<Q;j++){b.p[j].copy(sp[j]).multiplyScalar(1/W);b.q[j].set(...sq[j]).normalize()}for(let j=0;j<N.length;j++){const m=N[j];m.position.copy(np[j]).multiplyScalar(1/W);m.quaternion.set(...nq[j]).normalize();m.scale.copy(ns[j]).multiplyScalar(1/W)}
    if(o.p2){o.p2.at(B2,tp,{});B2.update();B2.group.traverse(m=>m.isMesh&&m.geometry.computeBoundingBox())}
    return info};
  o.raw=(b,tp,P)=>{LOOP=!!s.loop;b.floor=s.floor===undefined?.001:s.floor;const alt=s.alt,p=Math.abs(tp),q=alt?tp:0,pp={L:alt?Math.max(0,tp):p,R:alt?Math.max(0,-tp):p},i={p};
    const E=(v,pv=p)=>ev(v,pv,q);
    // tronco
    if(s.place)s.place(b,p,q,i);else{const B=s.body,h=B.sk?hipFrom(b,(([a,c])=>({shin:a,knee:c,az:B.az??-.03}))(E(B.sk))):V(0,E(B.y)??.963,0);const O={};for(const n of['spine','upper','neck','headq','shrug','scap','side','spin','twist'])O[n]=E(B[n])??0;
      h.x=E(B.x)??0;h.z+=E(B.z)??(B.sk?0:-.003);if(B.dy)h.y+=E(B.dy);body(b,h,E(B.lean)??0,O);
      if(!B.air){let dy=0;for(const hh of SIDES){const Lg=s['leg'+hh]||s.legs;if(!Lg||typeof Lg=='function'||!(Lg.foot||Lg.ball))continue;const g=sg(hh),e=v=>ev(v,s.legalt?pp[hh]:p,q),Sx=jp(b,'upperleg01.'+hh),mx=(b.leg.L.a+b.leg.L.b)*.9965;let A;
        if(Lg.foot){const f=e(Lg.foot);A=V((Lg.abs?1:g)*f[0],b.leg.L.A.y+f[1],f[2])}else{const f=e(Lg.ball);const r=ballFoot(b,hh,V(g*f[0],(f[2]??0)+.028,f[1]),e(Lg.pitch)??30,n3(g*.1,.2,1),e(Lg.yaw)??0);A=r.ankle.clone();if(r.short>0)A.addScaledVector(r.ankle.clone().sub(Sx).normalize(),r.short)}
        const hz=Math.hypot(Sx.x-A.x,Sx.z-A.z);if(hz<mx*.98){const d=Sx.y-A.y-Math.sqrt(mx*mx-hz*hz);dy=Math.max(dy,.5*(d+Math.sqrt(d*d+6e-5)))}}
        if(dy>.0006){h.y-=dy;body(b,h,E(B.lean)??0,O)}}}
    if(s.nk){const a=-E(s.nk),z=Z.clone().applyQuaternion(b.q[b.ix.spine01]);for(const n of['neck01','neck02','neck03'])b.fk(n,rot(z,a/3));b.fk('head',rot(z,0))}
    // mãos apoiadas/segurando algo fixo: se o braço não alcança, o tronco inteiro chega mais perto (nada de braço esticado além do osso)
    if(!s.nofit)for(let it=0;it<2;it++){const mvv=V();let n=0;for(const h of SIDES){const A=s['arm'+h]||s.arm;if(!A||!(A.flat||A.at))continue;const g=sg(h),pv=pp[h],e=v=>ev(v,s.armp?p:pv,q),Q=A.T?b.q[b.ix.spine01]:null,pole=A.pole?mv(e(A.pole),g,Q).normalize():n3(g*.6,-.7,-.3);let r;const c=e(A.flat||A.at),at=V((A.abs?1:g)*c[0],c[1],c[2]);
        r=A.flat?flatHand(b,h,at,mv(e(A.dir||[0,0,1]),g).normalize(),mv(e(A.palm||[0,-1,0]),g),pole):grip(b,h,at,mv(e(A.ax||[1,0,0]),g).normalize(),mv(e(A.palm||[0,0,1]),g),pole);const sh=r.short+.002,c1=.5*(sh+Math.sqrt(sh*sh+2.5e-5));mvv.addScaledVector(r.wrist.clone().sub(r.sh).normalize(),Math.min(c1,.14));n=Math.max(n,c1)}
      if(n>.0028){mvv.x=0;const L=mvv.length();if(L>1e-6)mvv.multiplyScalar(n/L);for(const t of b.p)t.add(mvv)}else break}
    if(s.legs||s.legL||s.legR)for(const h of SIDES){const Lg=s['leg'+h]||s.legs,g=sg(h),pv=s.legalt?pp[h]:p,e=v=>ev(v,pv,q);if(!Lg)continue;let r;const lg=typeof Lg=='function'?Lg(p,q,g):Lg;
      if(lg.foot){const f=e(lg.foot),yaw=e(lg.yaw)??10;const po=lg.pole?mv(e(lg.pole),g):V(g*Math.sin((yaw+5)*R),.02,1);r=b.solveLeg(h,V((lg.abs?1:g)*f[0],b.leg.L.A.y+f[1],f[2]),rot(Y,g*yaw).multiply(rot(X,e(lg.pitch)??0)),po.normalize());b.toes(h,lg.toe!=null?rot(X.clone().applyQuaternion(rot(Y,g*yaw)),e(lg.toe)):undefined)}
      else if(lg.ball){const f=e(lg.ball);r=ballFoot(b,h,V(g*f[0],(f[2]??0)+.028,f[1]),e(lg.pitch)??30,lg.pole?mv(e(lg.pole),g).normalize():n3(g*.1,.2,1),e(lg.yaw)??0)}
      else{const a=lg.auto?(()=>{const u=D0(b);const g=Math.atan2(-u.z,u.y)/R;return[g,g]})():e(lg.ang),out=e(lg.out)??.04,Q=lg.b?b.q[b.ix.root]:null;const d=(x,o)=>mv([o,-Math.cos(x*R),Math.sin(x*R)],g,Q).normalize();r=legDir(b,h,d(a[0],out),d(a[1],e(lg.out2)??out*.5),e(lg.pl)??0,{pole:lg.pole?mv(e(lg.pole),g,Q).normalize():mv([0,0,1],g,Q)})}
      i['lg'+h]=r.short;i['kn'+h]=r.flex;i['K'+h]=r.knee}
    // braços
    const HR={},D=dirs(b),TQ=b.q[b.ix.spine01];
    if(s.barOn){const f=s.barOn,bar=b.world(f[3]||'spine01',V(f[0],f[1],f[2]));i.bar=bar}
    for(const h of SIDES){const A=s['arm'+h]||s.arm;if(!A)continue;const g=sg(h),pv=pp[h],e=v=>ev(v,s.armp?p:pv,q),Q=A.T?TQ:null;let r,at,ax,pm,f;const Lr=b.arm[h];
      const pole=A.pole?mv(e(A.pole),g,Q).normalize():null;
      if(A.on){const c=e(A.on);at=b.world(A.bone||'spine01',V(g*c[0],c[1],c[2]));const d=mv(e(A.dir),g,TQ).normalize(),m=mv(e(A.palm),g,TQ);r=flatHand(b,h,at,d,m,mv(e(A.pole),g,TQ).normalize())}
      else if(A.flat){const c=e(A.flat);at=V((A.abs?1:g)*c[0],c[1],c[2]);r=flatHand(b,h,at,mv(e(A.dir||[0,0,1]),g).normalize(),mv(e(A.palm||[0,-1,0]),g),pole||n3(g,.2,-.6))}
      else if(A.bar){const bp=i.bar;at=bp.clone().add(V(g*A.w,0,0));ax=X;f=mv(e(A.f),g,TQ).normalize();[,pm]=[0,mv(e(A.palm),g,TQ)];r=grip(b,h,at,X,pm,pole||n3(g*.4,-1,-.4))}
      else if(A.hold){at=A.hold(s.host||b,p);if(s.inv)at.applyMatrix4(s.inv);const d0=at.clone().sub(jp(b,'upperarm01.'+h)).normalize(),d=A.dir?mv(e(A.dir),g).normalize():d0;r=flatHand(b,h,at,d,A.palm?mv(e(A.palm),g):V(-g*.3,-1,0),pole||n3(g*.8,-.6,-.2))}
      else if(A.onthigh){const H0=jp(b,'upperleg01.'+h),K0=jp(b,'lowerleg01.'+h),d=K0.clone().sub(H0).normalize(),n=n3(0,.55,.83);n.addScaledVector(d,-n.dot(d)).normalize();if(A.inn)n.addScaledVector(X,g*A.inn).normalize();const dr=A.dir?mv(e(A.dir),g):d.clone().addScaledVector(X,-g*.25);
        for(let t=A.onthigh;t>.3;t-=.04){at=H0.clone().lerp(K0,t).addScaledVector(n,.054+(1-t)*.055);r=flatHand(b,h,at,dr.clone().addScaledVector(n,-dr.dot(n)).normalize(),n.clone().negate(),pole||n3(g*.8,.1,-.6));if(!(r.short>.004))break}}
      else if(A.bat){const c=e(A.bat);at=b.world(A.bone,V(g*c[0],c[1],c[2]));ax=V(...(A.ax||[1,0,0])).applyQuaternion(b.q[b.ix[A.bone]]);pm=mv(A.palm,g,TQ);r=grip(b,h,at,ax,pm,mv(A.pole,g,TQ).normalize())}
      else if(A.roll){const [x,y]=A.roll,S0=jp(b,'upperarm01.'+h);ax=X;pm=mv(A.palm,g);const po=n3(...mv(A.pole,g).toArray());let lo=S0.z-.1,hi=S0.z+.8;for(let n=0;n<14;n++){const m=(lo+hi)/2,q=grip(b,h,V(g*x,y,m),X,pm,po);q.short>0||q.flex<9?hi=m:lo=m}at=V(g*x,y,lo);r=grip(b,h,at,X,pm,po)}
      else if(A.at){const c=e(A.at);at=V((A.abs?1:g)*c[0],c[1],c[2]);ax=mv(e(A.ax||[1,0,0]),g).normalize();pm=mv(e(A.palm||[0,0,1]),g);r=grip(b,h,at,ax,pm,pole||n3(g*.6,-.7,-.3))}
      else{const ed=v=>evd(v,s.armp?p:pv,q),u=mv(ed(A.u),g,Q).normalize();f=mv(ed(A.f),g,Q).normalize();
        if(A.g=='open'||A.open){const pd=A.palm?mv(e(A.palm),g,Q):V(-g,0,0).applyQuaternion(TQ);b.girdle(h,u);b.fk('upperarm01.'+h);const S0=jp(b,'upperarm01.'+h),W=S0.clone().addScaledVector(u,Lr.a).addScaledVector(f,Lr.b),L2=Lr.palm.clone().sub(Lr.W).dot(Lr.hd),m=S0.clone().lerp(W,.5),el=S0.clone().addScaledVector(u,Lr.a).sub(m);b.loose=1;r=flatHand(b,h,W.addScaledVector(f,L2),f,pd,el.length()>.015?el.normalize():pole||D.fw.clone().negate());b.loose=0}
        else{const f0=f,gr=(typeof A.g=='function'?e(A.g):A.g)||'neu';if(A.wr)f=f.clone().applyQuaternion(rot(Q?X.clone().applyQuaternion(Q):X,-e(A.wr)));if(gr.a){const a1=rule(gr.a,f,g,Q),a2=rule(gr.b,f,g,Q),w=e(gr.w??(p=>p));ax=a1[0].clone();const H3=(x)=>x[0].clone().cross(x[1]).dot(f);if(H3(a1)*H3(a2)<0)a2[0].negate();ax.lerp(a2[0],w).normalize();pm=a1[1].clone().lerp(a2[1],w);if(pm.length()<.05)pm.copy(a1[1])}else[ax,pm]=rule(gr,f,g,Q,typeof gr=='string'&&'lat fly hor'.includes(gr)&&!A.wr?SG(A,gr,g,s,(v,x)=>evd(v,x,x)):0);if(A.tw){const q=rot(f,g*e(A.tw));ax=ax.clone().applyQuaternion(q);pm=pm.clone().applyQuaternion(q)}A._bd=A.wr?rot(Q?X.clone().applyQuaternion(Q):X,-e(A.wr)):null;f=f0;
          const FB=()=>{A._fb??={};if(A._fb[h]===undefined){let best=.02,v0=null;for(const t of[0,.25,.5,.75,1]){const uu=mv(evd(A.u,t,0),g,null).normalize(),ff=mv(evd(A.f,t,0),g,null).normalize(),m=uu.clone().multiplyScalar(Lr.a).sub(ff.clone().multiplyScalar(Lr.b)).multiplyScalar(.5),L=uu.clone().multiplyScalar(Lr.a).addScaledVector(ff,Lr.b).normalize();m.addScaledVector(L,-m.dot(L));if(m.length()>best){best=m.length();v0=m.clone().normalize()}}A._fb[h]=v0}const v=A._fb[h];return v?(Q?v.clone().applyQuaternion(Q):v.clone()):null},fb=pole||FB()||(Q?D.fw.clone().negate():V(0,0,-1));
          const EL=v=>v.clone().addScaledVector(fb,pole?.004:.03).normalize(); // sentido da dobra do cotovelo: nunca vira ao contrário quando o braço estica
          r=arc(b,h,u,f,ax,pm,{pole:fb,fb:pole?.004:.03});at=r.at;
          if(A._bd){const Sb=r.sh.clone(),Eb=Sb.clone().addScaledVector(u,Lr.a),Wp=Eb.clone().addScaledVector(f,Lr.b),d=f.clone().applyQuaternion(A._bd);d.addScaledVector(ax,-d.dot(ax)).normalize();let pn=ax.clone().cross(d).normalize();if(pn.dot(pm)<0)pn.negate();const el=Eb.clone().sub(Sb.clone().lerp(Wp,.5));at=Wp.add(Lr.grip.clone().sub(Lr.W).applyQuaternion(b.handQ(h,d,pn)));if(s.w!=null)at.x=g*s.w;r=grip(b,h,at,ax,pm,EL(el),{bend:A._bd})}
          else if(s.w!=null){ // barra: largura fixa
            const el=r.elbow.clone().sub(r.sh.clone().lerp(r.wrist,.5));at=at.clone();at.x=g*s.w;if(imp=='smith')at.z=s.sz??0;const S0=r.sh,mx=(Lr.a+Lr.b)*.985+Lr.grip.clone().sub(Lr.W).dot(Lr.hd),dx=at.x-S0.x,dy=at.y-S0.y,dz=at.z-S0.z,yz=Math.hypot(dy,dz),lim=Math.sqrt(Math.max(.01,mx*mx-dx*dx));if(yz>lim){if(imp=='smith')at.y=S0.y+Math.sign(dy)*Math.sqrt(Math.max(.001,lim*lim-dz*dz));else{at.y=S0.y+dy*lim/yz;at.z=S0.z+dz*lim/yz}}
            r=grip(b,h,at,X,pm,EL(el))}}}
      i['ar'+h]=r.short;i['el'+h]=r.flex;f=r.wrist.clone().sub(r.elbow).normalize();{const fx=CX?.fix?.['a'+h]?.[CX.i];if(fx?.flip&&pm)pm=pm.clone().negate()}HR[h]={at:at||r.wrist,ax:ax||X,pm:pm||V(0,0,1),f,r}}
    // peças nas mãos
    const mid=HR.L&&HR.R?HR.L.at.clone().add(HR.R.at).multiplyScalar(.5):(HR.L||HR.R)?.at;i.mid=mid;const get=c=>c=='M'?mid.clone():c=='B'?i.bar:HR[c]?HR[c].at.clone():typeof c=='function'?c(b,p,HR):V(...c);
    if(HAND[imp])for(const h of hs){const w=HR[h];if(!w)continue;const m=P[HAND[imp]+':'+h];m.position.copy(w.at);if(imp=='kb'){const dn=V(0,-1,0);if(w.f.y>.2)dn.addScaledVector(w.pm,-1.75*(w.f.y-.2));const y=dn.addScaledVector(w.ax,-dn.dot(w.ax)).normalize().negate();m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(w.ax,y,w.ax.clone().cross(y)))}else m.quaternion.setFromUnitVectors(X,w.ax)}
    if(BARS[imp]){const m=P[BARS[imp]],c=(i.bar||mid).clone();if(!s.free)c.x=0;m.position.copy(c);if(s.free||s.armL?.bat){c.copy(HR.L.at).lerp(HR.R.at,.5);m.position.copy(c);const d=HR.L.at.clone().sub(HR.R.at).normalize();m.quaternion.setFromUnitVectors(X,d)}else if(only){m.position.copy(HR[only].at);m.quaternion.setFromUnitVectors(X,HR[only].ax)}if(s.bart)s.bart(m,p,b,HR)}
    if(imp=='v'){const m=P.v_handle,c=mid.clone(),d=V(...(s.cab?.[0]?.[1]||[0,1,5])).sub(c).normalize(),a=HR.L.ax.clone();m.position.copy(c);const xx=X.clone();const z=d.addScaledVector(xx,-d.x).normalize();m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xx,z.clone().cross(xx),z))}
    if(imp=='rope'){const pu=V(...s.cab[0][1]),c=mid.clone(),d=pu.clone().sub(c).normalize(),ap=c.clone().addScaledVector(d,.2);for(const[h,n,kn]of[['L','a','ka'],['R','b','kb']]){const w=HR[h]||{at:c,ax:Y},x=w.ax.clone();if(x.dot(ap.clone().sub(w.at))<0)x.negate();const e=w.at.clone().addScaledVector(x,-.075);P.rope[n].set(ap,w.at);P.rope[n+'2'].set(w.at.clone().addScaledVector(x,.012),e);P.rope[kn].position.copy(e)}i.ap=ap}
    if(o.mb)o.mb.position.copy(s.mbAt?get(s.mbAt):mid);if(o.pl){o.pl.position.copy(mid);if(HR.L&&HR.R){const d=HR.L.at.clone().sub(HR.R.at).normalize(),f=HR.L.f.clone().add(HR.R.f).normalize();const n=s.pln?mv(ev(s.pln,p,q),1).normalize():d.clone().cross(f).normalize();o.pl.quaternion.setFromUnitVectors(X,n)}}
    if(o.rd){const a=HR.L.at,c=HR.R.at,d=a.clone().sub(c).normalize(),m=a.clone().lerp(c,.5);o.rd.set(m.clone().addScaledVector(d,-.62),m.clone().addScaledVector(d,.62))}
    if(o.db1){o.db1.position.copy(mid);o.db1.quaternion.setFromUnitVectors(X,mv(ev(s.dbx||[0,1,0],p,q),1).normalize())}
    if(o.k1){o.k1.position.copy(mid);if(s.kbq)o.k1.quaternion.copy(s.kbq(p,HR))}
    (s.cab||[]).forEach(([c,d],n)=>o.ln[n].set(imp=='rope'&&c=='M'?i.ap:imp=='v'&&c=='M'?mid.clone().add(V(...d).sub(mid).normalize().multiplyScalar(.11)):get(c),V(...d)));
    (s.bnd||[]).forEach(([c,d],n)=>o.bn[n].set(get(c),typeof d=='function'?d(b,p,HR):get(d)));
    if(o.lv)hs.forEach((h,n)=>{const g=sg(h),l=o.lv[n],w=HR[h],[px,py,pz]=s.lev.pv,O=w.at.clone().setX(g*px);if(s.lev.legs){return}l.a.set(V(g*px,py,pz),O);l.e.set(O,w.at.clone().addScaledVector(w.ax,g*Math.sign(w.ax.x||1)*.09));l.h.set(w.at.clone().addScaledVector(w.ax,-.08),w.at.clone().addScaledVector(w.ax,.08))});
    if(o.B){const c=ev(s.ball,p,q);typeof c[0]=='object'?0:o.B.position.set(...c)}
    if(s.dyn)s.dyn.upd(o.dy,b,p,HR,i,q);if(o.p2&&CX?.fix&&!o.skip2){o.p2.at(B2,tp,{});B2.update();B2.group.traverse(m=>m.isMesh&&m.geometry.computeBoundingBox())}
    return i};
  o.camera=s.cam?.at?s.cam:null;const c0=s.cab?.[0]?.[1],az0=s.az??45;o.view={az:c0&&c0[2]>.4&&Math.abs(c0[0])<.6&&az0>0&&az0<58?62:az0,el:s.el??8};if(CAM[s.id]!==undefined)o.view.az=CAM[s.id];o.crop=s.crop;
  return o}
// enquadra sozinho: caixa de tudo que aparece em 3 momentos
export function fit(o,b,stage,P){const {az,el}=o.view,a=az*R,e=el*R,f=V(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)),r=V(Math.cos(a),0,-Math.sin(a)),u=f.clone().cross(r);const lo=[9,9],hi=[-9,-9],PT=[];let dm=-9;
  const add=(box,pad)=>{if(box.isEmpty())return;for(let n=0;n<8;n++){const c=V(n&1?box.max.x:box.min.x,n&2?box.max.y:box.min.y,n&4?box.max.z:box.min.z);PT.push(c);const x=c.dot(r),y=c.dot(u);lo[0]=Math.min(lo[0],x-pad);hi[0]=Math.max(hi[0],x+pad);lo[1]=Math.min(lo[1],y-pad);hi[1]=Math.max(hi[1],y+pad);dm=Math.max(dm,c.dot(f))}};
  const ts=o.times,B=new THREE.Box3();for(const t of [ts[0],ts[ts.length>>2],ts[ts.length>>1],ts[ts.length-1]]){o.pose(b,t,P);b.update();const v=b.P;for(let n=0;n<v.length;n+=60){const c=V(v[n],v[n+1],v[n+2]);PT.push(c);const x=c.dot(r),y=c.dot(u);lo[0]=Math.min(lo[0],x);hi[0]=Math.max(hi[0],x);lo[1]=Math.min(lo[1],y);hi[1]=Math.max(hi[1],y);dm=Math.max(dm,c.dot(f))}
    const hd=b.p[b.ix.head];add(new THREE.Box3(V(hd.x-.1,hd.y-.05,hd.z-.1),V(hd.x+.1,hd.y+.22,hd.z+.12)),0);stage.updateMatrixWorld(true);stage.traverse(m=>{if(m.isMesh&&m!==stage.mat){m.geometry.boundingBox||m.geometry.computeBoundingBox();B.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld);if(B.max.x-B.min.x<8)add(B,0)}})}
  const cx=(lo[0]+hi[0])/2,cy=(lo[1]+hi[1])/2,half=Math.max(hi[0]-lo[0],hi[1]-lo[1])/2*1.07,d=Math.max(3.9,half/Math.tan(13*R)+Math.max(0,dm-.0)*.55);const at=r.clone().multiplyScalar(cx).addScaledVector(u,cy);let D2=d;const TN=Math.tan(13*R);for(let k=0;k<8;k++){let a0=9,a1=-9,b0=9,b1=-9;for(const c of PT){const q=c.clone().sub(at),z=D2-q.dot(f),x=q.dot(r)/(z*TN),y=q.dot(u)/(z*TN);a0=Math.min(a0,x);a1=Math.max(a1,x);b0=Math.min(b0,y);b1=Math.max(b1,y)}at.addScaledVector(r,(a0+a1)/2*D2*TN).addScaledVector(u,(b0+b1)/2*D2*TN);D2=Math.max(3.9,D2*Math.max(a1-a0,b1-b0)/2*1.06)}
  o.camera={az,el,d:D2,at:at.toArray(),fov:26}}
