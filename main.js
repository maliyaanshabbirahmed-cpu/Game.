import * as THREE from 'three';
import './style.css';

const scene=new THREE.Scene();
scene.background=new THREE.Color(0x9eb9b4);
scene.fog=new THREE.FogExp2(0xa9bdb0,.0018);
const camera=new THREE.PerspectiveCamera(65,innerWidth/innerHeight,.1,1000);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;document.querySelector('#game').prepend(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xe2eee8,0x53644d,2));
const sun=new THREE.DirectionalLight(0xffedcf,3);sun.position.set(-60,100,-40);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);scene.add(sun);
const material=(c,r=1)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
function terrainHeight(x,z){return Math.sin(x*.018)*1.7+Math.cos(z*.014)*2+Math.sin((x+z)*.009)*2}
function trailX(z){return Math.sin(z*.012)*15+Math.sin(z*.027)*4}
const geo=new THREE.PlaneGeometry(1000,1000,140,140),p=geo.attributes.position;
for(let i=0;i<p.count;i++)p.setZ(i,terrainHeight(p.getX(i),-p.getY(i)));
geo.computeVertexNormals();const land=new THREE.Mesh(geo,material(0x71866a));land.rotation.x=-Math.PI/2;land.position.y=-.1;land.receiveShadow=true;scene.add(land);
const road=material(0x777a70),edge=material(0xd5cba8);
for(let z=-450;z<450;z+=4){let x=trailX(z),nx=trailX(z+4),dx=nx-x;let s=new THREE.Mesh(new THREE.BoxGeometry(7.5,.12,4.2),road);s.position.set((x+nx)/2,terrainHeight(x,z),z+2);s.rotation.y=-Math.atan2(dx,4);s.receiveShadow=true;scene.add(s)}
for(let z=-440;z<440;z+=12){let s=new THREE.Mesh(new THREE.BoxGeometry(.13,.03,3.2),edge);s.position.set(trailX(z),terrainHeight(trailX(z),z)+.09,z);scene.add(s)}
for(let i=0;i<38;i++){let a=i/38*Math.PI*2,r=260+i%4*22,h=45+i*13%55;let m=new THREE.Mesh(new THREE.ConeGeometry(48+i%3*9,h,6),material(i%2?0x647b70:0x788b7c));m.position.set(Math.cos(a)*r,h/2-3,Math.sin(a)*r);m.rotation.y=i;scene.add(m)}
const trunk=material(0x594a38),greens=[0x405e48,0x4e6b4e,0x607b58].map(material);
for(let i=0;i<300;i++){let z=-430+i*37%860,side=i%2?1:-1,x=trailX(z)+side*(12+i*19%45),g=new THREE.Group();let t=new THREE.Mesh(new THREE.CylinderGeometry(.2,.35,3.2,7),trunk);t.position.y=1.6;t.castShadow=true;g.add(t);let c=new THREE.Mesh(new THREE.ConeGeometry(2.2+i%3*.3,6,7),greens[i%3]);c.position.y=5;c.castShadow=true;g.add(c);g.position.set(x,terrainHeight(x,z),z);g.rotation.y=i;scene.add(g)}
const bike=new THREE.Group();scene.add(bike);const rubber=material(0x111514,.5),metal=material(0xb8b7a8,.35),gold=material(0xc49d55,.35);
function rod(parent,a,b,r,mat){let A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,d.length(),8),mat);m.position.copy(A).add(B).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());m.castShadow=true;parent.add(m)}
function wheel(z){let g=new THREE.Group(),tor=new THREE.Mesh(new THREE.TorusGeometry(.58,.075,10,32),rubber);tor.rotation.y=Math.PI/2;g.add(tor);let hub=new THREE.Mesh(new THREE.SphereGeometry(.09,12,8),metal);g.add(hub);for(let i=0;i<12;i++){let a=i*Math.PI/6;rod(g,[0,Math.cos(a)*.08,Math.sin(a)*.08],[0,Math.cos(a)*.55,Math.sin(a)*.55],.012,metal)}g.position.set(0,.72,z);bike.add(g);return g}
const rear=wheel(.95),front=wheel(-.95),rh=[0,.72,.95],fh=[0,.72,-.95],cr=[0,.67,.12],seat=[0,1.55,.35],head=[0,1.35,-.72];
rod(bike,rh,cr,.045,gold);rod(bike,cr,fh,.045,gold);rod(bike,rh,seat,.045,gold);rod(bike,seat,head,.045,gold);rod(bike,head,fh,.045,gold);rod(bike,seat,cr,.045,gold);rod(bike,head,[0,1.68,-.78],.045,metal);rod(bike,[-.48,1.68,-.78],[.48,1.68,-.78],.045,rubber);rod(bike,[-.25,1.58,.4],[.25,1.58,.4],.07,rubber);
const jersey=material(0x293c3b),skin=material(0xb98c6b);let torso=new THREE.Mesh(new THREE.CapsuleGeometry(.25,.62,5,8),jersey);torso.position.set(0,2.05,.1);torso.rotation.x=-.5;bike.add(torso);let headMesh=new THREE.Mesh(new THREE.SphereGeometry(.19,16,12),skin);headMesh.position.set(0,2.55,-.05);bike.add(headMesh);let helmet=new THREE.Mesh(new THREE.SphereGeometry(.22,16,10,0,Math.PI*2,0,Math.PI/2),material(0xd5bd7e));helmet.position.set(0,2.64,-.05);bike.add(helmet);rod(bike,[-.18,2.22,-.08],[-.4,1.68,-.75],.07,jersey);rod(bike,[.18,2.22,-.08],[.4,1.68,-.75],.07,jersey);

const keys={};let speed=0,distance=0,elapsed=0,paused=false,steer=0,camMode=0;
addEventListener('keydown',e=>{keys[e.code]=true;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();if(e.code==='KeyC')cycleCamera();if(e.code==='Escape')pause(!paused)});
addEventListener('keyup',e=>keys[e.code]=false);
function hold(id,key){let b=document.getElementById(id);b.onpointerdown=e=>{e.preventDefault();keys[key]=true;b.setPointerCapture(e.pointerId)};['pointerup','pointercancel','lostpointercapture'].forEach(v=>b.addEventListener(v,()=>keys[key]=false))}
hold('left','ArrowLeft');hold('right','ArrowRight');hold('brake','Space');
function cycleCamera(){camMode=(camMode+1)%3;document.querySelector('#camera').textContent=['CAMERA · CHASE','CAMERA · CLOSE','CAMERA · FRONT'][camMode]}
document.querySelector('#camera').onclick=cycleCamera;
function pause(v){paused=v;document.querySelector('#paused').classList.toggle('hidden',!v);document.querySelector('#pause').textContent=v?'RESUME':'PAUSE'}
document.querySelector('#pause').onclick=()=>pause(!paused);document.querySelector('#resume').onclick=()=>pause(false);
document.querySelector('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();
let last=performance.now();function frame(now){requestAnimationFrame(frame);let dt=Math.min((now-last)/1000,.04);last=now;
if(!paused){elapsed+=dt;let f=keys.ArrowUp||keys.KeyW,b=keys.ArrowDown||keys.KeyS,l=keys.ArrowLeft||keys.KeyA,r=keys.ArrowRight||keys.KeyD;if(f)speed=Math.min(22,speed+8*dt);else speed=Math.max(0,speed-1.7*dt);if(b)speed=Math.max(0,speed-9*dt);if(keys.Space)speed=Math.max(0,speed-16*dt);steer=THREE.MathUtils.damp(steer,(l?-1:0)+(r?1:0),5,dt);bike.rotation.y=THREE.MathUtils.damp(bike.rotation.y,-steer*.25,4,dt);let travel=speed*dt*.42;bike.position.z-=travel;bike.position.x+=steer*speed*dt*.075;bike.position.x=THREE.MathUtils.clamp(bike.position.x,trailX(bike.position.z)-5,trailX(bike.position.z)+5);bike.position.y=terrainHeight(bike.position.x,bike.position.z);rear.rotation.x-=travel*1.7;front.rotation.x-=travel*1.7;distance+=travel/1000}
let target=new THREE.Vector3(bike.position.x,bike.position.y+1.25,bike.position.z),cp=camMode===0?new THREE.Vector3(bike.position.x,bike.position.y+5.2,bike.position.z+10):camMode===1?new THREE.Vector3(bike.position.x,bike.position.y+3.1,bike.position.z+5.2):new THREE.Vector3(bike.position.x,bike.position.y+2.7,bike.position.z-6);camera.position.lerp(cp,.08);camera.lookAt(target);
document.querySelector('#speed').textContent=Math.round(speed*3.6);document.querySelector('#distance').textContent=distance.toFixed(2);document.querySelector('#time').textContent=String(Math.floor(elapsed/60)).padStart(2,'0')+':'+String(Math.floor(elapsed%60)).padStart(2,'0');renderer.render(scene,camera)}
requestAnimationFrame(frame);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
