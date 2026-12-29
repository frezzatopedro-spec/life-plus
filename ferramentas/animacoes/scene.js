import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {gear,pad} from './gear.js';
import {Body,V} from './body.js';
import {EX} from './all.js';import {fit} from './kit.js';
const COL={bg:'#e9ebee',skin:'#aab0b8',primary:'#e8442c',secondary:'#f2a25c'};
const MK=new URLSearchParams(location.search).get('look')!='classic';
if(MK){Object.assign(COL,{bg:'#ffffff',skin:'#a7abaf',primary:'#e2231a',secondary:'#f2938c',glow:1});const {M}=await import('./gear.js');const TOM={steel:'#a9aeb4',frame:'#6f747a',rub:'#3c4045',pad:'#4c5157',mat:'#c6c9cd',cable:'#55595e',band:'#4a4f55'};for(const[k,m]of Object.entries(M)){m.color.set(TOM[k]||'#9a9ea3');m.metalness=k=='steel'?.35:.1;m.roughness=k=='steel'?.42:.62}}
const QS=new URLSearchParams(location.search),W=+(QS.get('w')||540),H=W,SMP=+(QS.get('sm')||1024);
const r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(W,H);document.body.style.margin=0;document.body.append(r.domElement);
r.shadowMap.enabled=true;r.shadowMap.type=THREE.VSMShadowMap;r.toneMapping=THREE.NeutralToneMapping;r.toneMappingExposure=1.0;
const sc=new THREE.Scene();sc.background=new THREE.Color(COL.bg);
const pm=new THREE.PMREMGenerator(r);sc.environment=pm.fromScene(new RoomEnvironment(),.04).texture;sc.environmentIntensity=.6;
const key=new THREE.DirectionalLight(0xffffff,2.1);key.position.set(2.2,4.2,3);key.castShadow=true;key.shadow.mapSize.set(SMP,SMP);Object.assign(key.shadow.camera,{left:-2,right:2,top:2.2,bottom:-2,near:.5,far:12});key.shadow.radius=SMP>1500?7:SMP>700?3.5:2;key.shadow.blurSamples=SMP>1500?24:6;key.shadow.bias=-.0004;key.shadow.normalBias=.012;sc.add(key);
const rim=new THREE.DirectionalLight(0xffffff,1.6);rim.position.set(-3,2.5,-3);sc.add(rim);
const fl=new THREE.Mesh(new THREE.CircleGeometry(12,64),new THREE.ShadowMaterial({opacity:MK?.13:.24}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;sc.add(fl);
const cam=new THREE.PerspectiveCamera(26,W/H,.1,50);
const body=new Body(await(await fetch(MK?'/src/body.json':'/src/body-classic.json')).json(),COL);sc.add(body.group);
// originais: afasta a câmera de quem encostava na borda e troca o ângulo de quem escondia o músculo
const ZO=Object.fromEntries(['standing-dumbbell-shoulder-press','underhand-lat-pulldown','dumbbell-step-up','barbell-pullover','seated-cable-chest-press','v-bar-lat-pulldown','cable-rear-delt-fly','low-cable-crossover','cable-crossover','cable-rope-overhead-triceps-extension'].map(k=>[k,1.12])),CAMO=await(await fetch('/src/cam.json')).json();
let cur=null,stage=new THREE.Group();sc.add(stage);
window.load=n=>{stage.clear();body.floor=null;body.pads=null;cur=EX[n];cur.props={};for(const k of cur.gear||[]){const g=gear[k.split(':')[0]](cur.opts?.[k]);cur.props[k]=g;stage.add(g)}
  const ps=(typeof cur.pads=='function'?cur.pads(body):cur.pads||[]).map(pad);ps.forEach(g=>stage.add(g));if(cur.extra)stage.add(...cur.extra(body));
  body.pads=ps.filter((g,i)=>1).map(g=>g.clamp);body.highlight(cur.primary,cur.secondary);if(cur.view&&!cur.camera)fit(cur,body,stage,cur.props);if(!cur.s&&!cur._cam){cur._cam=1;const z=ZO[cur.name],az=CAMO[cur.name];if(z||az!=null)cur.camera={...cur.camera,...(z?{d:cur.camera.d*z}:{}),...(az!=null?{az}:{})}}return cur.duration};
window.list=()=>Object.entries(EX).filter(([k])=>k!='rest').map(([k,e])=>({key:k,slug:e.name,fedb:e.fedb,es:e.es,en:e.en,primary:e.primary,secondary:e.secondary,duration:e.duration,still:e.still}));
window.draw=(t,view)=>{const info=cur.pose(body,t,cur.props);body.update();const c=view?{...cur.camera,...view}:cur.camera;cam.fov=c.fov||26;cam.updateProjectionMatrix();const a=c.az*Math.PI/180,e=c.el*Math.PI/180,g=V(...c.at);cam.position.set(g.x+c.d*Math.sin(a)*Math.cos(e),g.y+c.d*Math.sin(e),g.z+c.d*Math.cos(a)*Math.cos(e));cam.lookAt(g);r.render(sc,cam);
  return JSON.parse(JSON.stringify({...info,minY:body.bbox.min.y,minZ:body.bbox.min.z,maxZ:body.bbox.max.z},(k,v)=>typeof v=='number'?+v.toFixed(3):v))};
window.keys=()=>Object.keys(EX);window.plan=()=>{if(cur.times)return{t:cur.times,seq:cur.seq};const n=Math.round(cur.duration*30);return{t:Array.from({length:n},(_,i)=>i/30),seq:Array.from({length:n},(_,i)=>i)}};window.K={body,THREE,cam,sc,cur:()=>cur};window.ready=true;
