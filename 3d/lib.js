import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
(async()=>{await document.fonts.load('800 78px Pop','Keşke ığİ%$');
const W=1080,H=1920;
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
const env=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;
// ---------- helpers
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},lerp=(a,b,k)=>a+(b-a)*k;
const back=x=>{x=clamp(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
let seed=5;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const hash=(x,y,z)=>{let h=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return h-Math.floor(h)};
const noise=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),s=t=>t*t*(3-2*t),u=s(x-i),v=s(y-j),w=s(z-k);
 const l=lerp;return l(l(l(hash(i,j,k),hash(i+1,j,k),u),l(hash(i,j+1,k),hash(i+1,j+1,k),u),v),l(l(hash(i,j,k+1),hash(i+1,j,k+1),u),l(hash(i,j+1,k+1),hash(i+1,j+1,k+1),u),v),w)};
const fbm=(x,y,z,o=5)=>{let a=.5,r=0;for(let i=0;i<o;i++){r+=a*noise(x,y,z);x*=2.03;y*=2.03;z*=2.03;a*=.5}return r};
const M=(c,r=.55,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:0,...o});
const B=(c,o={})=>new THREE.MeshBasicMaterial({color:c,toneMapped:false,...o});
const mesh=(g,m,p=[0,0,0],s=[1,1,1],sh=true)=>{const x=new THREE.Mesh(g,m);x.position.set(...p);x.scale.set(...s);x.castShadow=x.receiveShadow=sh;return x};
const G=(...c)=>{const g=new THREE.Group();c.length&&g.add(...c);return g};
const sph=(r=1,a=40,b=28)=>new THREE.SphereGeometry(r,a,b),S=sph();
const tube=(pts,r,n=24)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))),n,r,10);
const tex=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t};
const glowT=tex(256,256,(g)=>{const q=g.createRadialGradient(128,128,0,128,128,128);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.15,'rgba(255,255,255,.55)');q.addColorStop(.45,'rgba(255,255,255,.13)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,256,256)});
const softT=tex(128,128,(g)=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.5,'rgba(255,255,255,.6)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128)});
const glow=(c,s,o=1)=>{const x=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:c,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:o,toneMapped:false,fog:false}));x.scale.setScalar(s);return x};
const puff=(c,s,o)=>{const x=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:c,depthWrite:false,transparent:true,opacity:o,toneMapped:false}));x.scale.setScalar(s);return x};
const shell=()=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'varying vec3 n;varying vec3 v;void main(){n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n;varying vec3 v;void main(){vec3 N=normalize(n);float f=pow(1.-abs(dot(N,v)),2.6);float s=smoothstep(.965,.99,dot(N,normalize(vec3(.62,.62,.48))));gl_FragColor=vec4(vec3(.82,.95,1.),.05+.75*f+s*.55);}'});
// ---------- DEFNE
function Defne(){
 const skin=M('#f7c6a5',.6),hair=M('#4a2617',.45),coat=M('#ff4f93',.7),soot=M('#2b2422',.9);
 const root=G(),body=G();root.add(body);
 for(const s of[-1,1]){body.add(mesh(new THREE.CapsuleGeometry(.105,.22,6,16),M('#3a3f8f'),[.16*s,.3,0]));body.add(mesh(S,M('#7a4326',.5),[.17*s,.11,.06],[.15,.115,.21]))}
 const prof=[[0,.36],[.4,.36],[.47,.42],[.46,.5],[.42,.62],[.4,.7],[.35,.85],[.28,1],[.18,1.1],[0,1.14]].map(p=>new THREE.Vector2(...p));
 body.add(mesh(new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(40).map(p=>new THREE.Vector2(Math.max(0,p.x),p.y)),48),coat));
 body.add(mesh(new THREE.TorusGeometry(.44,.065,14,48).rotateX(Math.PI/2),M('#fff3ea',.95),[0,.42,0]));
 for(const y of[.62,.8])body.add(mesh(S,M('#ffd23e',.3),[0,y,.4-(y-.6)*.22],[.042,.042,.025]));
 const sc=M('#ffc928',.85);body.add(mesh(new THREE.TorusGeometry(.235,.1,16,40).rotateX(Math.PI/2),sc,[0,1.08,.02],[1,.9,1]));
 const tail=mesh(new RoundedBoxGeometry(.17,.42,.08,4,.035),sc,[.17,.87,.3]);tail.rotation.set(-.25,0,.12);body.add(tail);
 const arm=s=>{const p=G();p.position.set(.27*s,.96,.02);p.add(mesh(new THREE.CapsuleGeometry(.1,.3,6,18),coat,[0,-.2,0]),mesh(new THREE.TorusGeometry(.09,.04,10,24).rotateX(Math.PI/2),M('#fff3ea',.95),[0,-.38,0]),mesh(S,sc,[0,-.47,0],[.115,.125,.115]));body.add(p);return p};
 const aL=arm(-1),aR=arm(1);
 const head=G();head.position.set(0,1.64,0);body.add(head);
 head.add(mesh(sph(.56,56,40),skin,[0,0,0],[1.04,.96,.98]));
 const hg=sph(1,360,240),P=hg.attributes.position;
 for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i);
  const line=.47-.95*Math.pow(x-.16,2)+.035*Math.sin(x*16);
  let k=Math.max(ss(-.05,.06,y-line),ss(.12,-.06,z));
  const dn=ss(-.72,-.6,y);k*=dn;
  let r=lerp(.5,.612+.005*Math.sin(Math.atan2(x-.16,y+.3)*15),k);P.setXYZ(i,x*r*1.04,y*r*.99,z*r)}
 hg.computeVertexNormals();head.add(mesh(hg,hair));
 const bun=G();bun.position.set(.12,.68,-.08);bun.add(mesh(S,hair,[0,.06,0],[.25,.22,.24]),mesh(new THREE.TorusGeometry(.16,.05,12,32).rotateX(Math.PI/2),M('#ff4f93',.7),[0,-.1,0]));bun.rotation.z=-.16;head.add(bun);
 for(const s of[-1,1]){const l=mesh(S,hair,[.5*s,-.22,.12],[.085,.25,.13]);l.rotation.z=.12*s;head.add(l)}
 const eyes=[];for(const s of[-1,1]){const e=G();e.position.set(.2*s,-.03,.505);e.rotation.set(.03,.36*s,0);
  e.add(mesh(S,M('#2a1410',.12),[0,0,0],[.092,.125,.05],false),mesh(S,M('#8a4b22',.3),[0,-.045,.012],[.066,.062,.042],false),mesh(S,B('#fff'),[-.028,.05,.043],[.031,.036,.015],false),mesh(S,B('#fff'),[.033,-.045,.043],[.016,.018,.012],false));
  const lash=mesh(tube([[-.088*s,.07,.012],[-.05*s,.118,.022],[0,.134,.026],[.055*s,.118,.022],[.098*s,.07,.01],[.125*s,.078,0]],.013),hair,[0,0,.012],[1,1,1],false);e.add(lash);head.add(e);eyes.push(e)}
 const brows=[-1,1].map(s=>{const b=G(mesh(tube([[-.085,0,0],[0,.025,.01],[.085,0,0]],.019),hair,[0,0,0],[1,1,1],false));b.position.set(.21*s,.16,.575);b.rotation.y=.36*s;head.add(b);return b});
 head.add(mesh(S,M('#eea988',.6),[0,-.12,.55],[.035,.028,.025],false));
 const cheeks=[-1,1].map(s=>{const c=new THREE.Mesh(new THREE.PlaneGeometry(.27,.19),new THREE.MeshBasicMaterial({map:softT,color:'#ff5d78',transparent:true,opacity:.5,depthWrite:false}));c.position.set(.335*s,-.17,.475);c.rotation.set(.18,.62*s,0);c.renderOrder=2;head.add(c);return c});
 const smile=mesh(tube([[-.1,.03,-.012],[-.05,-.015,.005],[0,-.03,.01],[.05,-.015,.005],[.1,.03,-.012]],.014),M('#8b2f35',.6),[0,-.235,.522],[1,1,1],false);head.add(smile);
 const sh=new THREE.Shape();sh.moveTo(-.11,.03);sh.quadraticCurveTo(0,.0,.11,.03);sh.bezierCurveTo(.1,-.13,-.1,-.13,-.11,.03);
 const tg=new THREE.Shape();tg.absellipse(0,-.07,.055,.03,0,Math.PI*2);
 const open=G(new THREE.Mesh(new THREE.ShapeGeometry(sh,20),B('#6d1526')),new THREE.Mesh(new THREE.ShapeGeometry(tg,20),B('#ff7285')));open.children[1].position.z=.004;open.position.set(0,-.22,.545);open.rotation.x=.12;head.add(open);
 const helm=G(mesh(sph(.9,48,32),shell(),[0,0,0],[1,1,1],false),mesh(new THREE.TorusGeometry(.42,.07,14,48).rotateX(Math.PI/2),M('#f4f6ff',.3),[0,-.7,0]));
 const hl=new THREE.Mesh(tube([[-.62,.3,.5],[-.48,.52,.52],[-.25,.67,.5]],.028),B('#fff',{transparent:true,opacity:.75}));helm.position.y=.12;helm.visible=false;head.add(helm);
 const st=[];for(const p of[[-.3,.1,.5,.2],[.28,-.3,.5,.17],[.05,.24,.55,.15],[-.15,-.33,.53,.13]]){const q=new THREE.Mesh(new THREE.PlaneGeometry(p[3]*1.5,p[3]),new THREE.MeshBasicMaterial({map:softT,color:'#241a18',transparent:true,opacity:.75,depthWrite:false}));q.position.set(p[0],p[1],p[2]+.03);q.rotation.y=p[0]*1.1;q.renderOrder=3;q.visible=false;head.add(q);st.push(q)}
 return{root,body,head,aL,aR,helm,bun,top:.95,
  pose(o){const d={look:0,tilt:0,nod:0,talk:0,blink:0,brow:0,browA:0,L:.25,Rr:.25,Lf:0,Rf:0,sq:1,soot:false,mouth:'smile',wide:1,...o};
   head.rotation.set(d.nod,d.look,d.tilt);aL.rotation.set(-d.Lf,0,-d.L);aR.rotation.set(-d.Rf,0,d.Rr);
   body.scale.set(1/Math.sqrt(d.sq),d.sq,1/Math.sqrt(d.sq));
   eyes.forEach(e=>e.scale.set(d.wide,Math.max(.07,1-d.blink)*d.wide,1));
   brows.forEach((b,i)=>{b.position.y=.165+d.brow*.05;b.rotation.z=(i?-1:1)*d.browA});
   const o2=d.talk;open.visible=o2>.06;smile.visible=!open.visible;open.scale.set(.75+.3*o2,Math.max(.1,o2)*1.15,1);
   open.rotation.z=d.mouth=='smile'?0:Math.PI;open.position.y=d.mouth=='smile'?-.22:-.285;smile.rotation.z=d.mouth=='sad'?Math.PI:0;smile.position.y=d.mouth=='sad'?-.27:-.235;smile.scale.y=d.mouth=='flat'?.05:1;st.forEach(q=>q.visible=d.soot)}}
}
// ---------- PIKO
function Piko(){
 const root=G(),body=G();root.add(body);const yel=M('#ffc21a',.32),wh=M('#f3f5ff',.28),dark=M('#120d33',.12);
 const head=G();head.position.y=1.5;body.add(head);
 head.add(mesh(new RoundedBoxGeometry(1.12,.9,.8,8,.28),yel),mesh(new RoundedBoxGeometry(.88,.64,.12,6,.055),dark,[0,0,.37]));
 const ant=G(mesh(new THREE.CylinderGeometry(.028,.035,.28,16),wh,[0,.14,0]));const bulbM=B('#ff7cc0');ant.add(mesh(S,bulbM,[0,.33,0],[.095,.095,.095],false));const ag=glow('#ff5fb0',.75,.6);ag.position.y=.33;ant.add(ag);ant.position.y=.43;head.add(ant);
 for(const s of[-1,1])head.add(mesh(new THREE.CylinderGeometry(.17,.2,.14,32).rotateZ(Math.PI/2),wh,[.61*s,0,0]),mesh(new THREE.CylinderGeometry(.09,.09,.16,24).rotateZ(Math.PI/2),M('#ff7cc0',.4),[.64*s,0,0]));
 const cy=B('#7ff4ff'),F=G();F.position.z=.437;head.add(F);
 const eyeR=new THREE.Shape();eyeR.absellipse(0,0,.088,.125,0,Math.PI*2);
 const eyes=[-1,1].map(s=>{const e=G(new THREE.Mesh(new THREE.ShapeGeometry(eyeR,28),cy));e.position.set(.21*s,.06,0);F.add(e);return e});
 const hap=[-1,1].map(s=>{const e=new THREE.Mesh(tube([[-.1,-.04,0],[-.06,.05,0],[0,.085,0],[.06,.05,0],[.1,-.04,0]],.026),cy);e.position.set(.21*s,.05,0);F.add(e);return e});
 const ex=[-1,1].map(s=>{const e=G(...[1,-1].map(q=>{const b=new THREE.Mesh(new THREE.CapsuleGeometry(.024,.17,4,10),cy);b.rotation.z=q*Math.PI/4;return b}));e.position.set(.21*s,.06,0);F.add(e);return e});
 const sm=new THREE.Mesh(tube([[-.09,.02,0],[-.045,-.025,0],[0,-.038,0],[.045,-.025,0],[.09,.02,0]],.018),cy);sm.position.y=-.17;F.add(sm);
 const mo=new THREE.Shape();mo.absellipse(0,0,.085,.075,0,Math.PI*2);const op=new THREE.Mesh(new THREE.ShapeGeometry(mo,24),cy);op.position.y=-.18;F.add(op);
 body.add(mesh(S,wh,[0,.72,0],[.38,.37,.34]),mesh(S,yel,[0,.74,.3],[.13,.13,.06]),mesh(new THREE.TorusGeometry(.2,.05,12,36).rotateX(Math.PI/2),yel,[0,1.03,0]));
 const arm=s=>{const p=G();p.position.set(.36*s,.86,0);p.add(mesh(new THREE.CapsuleGeometry(.06,.22,6,14),yel,[0,-.16,0]),mesh(S,wh,[0,-.36,0],[.12,.13,.12]));body.add(p);return p};const aL=arm(-1),aR=arm(1);
 const jet=glow('#4fe3ff',1.1,.75);jet.position.y=.24;jet.scale.y=.55;const ring=mesh(new THREE.CylinderGeometry(.17,.12,.1,28),M('#8b92b8',.3,{metalness:.5}),[0,.36,0]);body.add(ring,jet);
 return{root,body,head,aL,aR,top:.95,pose(o){const d={look:0,tilt:0,nod:0,talk:0,blink:0,L:.35,Rr:.35,Lf:0,Rf:0,eye:'n',hot:0,lean:0,fx:0,t:0,...o};
  head.rotation.set(d.nod,d.look,d.tilt);aL.rotation.set(-d.Lf,0,-d.L);aR.rotation.set(-d.Rf,0,d.Rr);body.rotation.z=d.lean;body.position.y=.1+.06*Math.sin(d.t*3);
  eyes.forEach(e=>{e.visible=d.eye=='n';e.scale.y=Math.max(.08,1-d.blink);});hap.forEach(e=>e.visible=d.eye=='h');ex.forEach(e=>e.visible=d.eye=='x');F.position.x=d.fx;
  op.visible=d.talk>.08;sm.visible=!op.visible;op.scale.set(.8+.3*d.talk,.25+.95*d.talk,1);sm.rotation.z=d.eye=='x'?Math.PI:0;
  yel.emissive.set('#ff2a00');yel.emissiveIntensity=d.hot*.55;wh.emissive.set('#ff3a10');wh.emissiveIntensity=d.hot*.4;jet.material.opacity=.6+.15*Math.sin(d.t*20)}}
}
// ---------- SHIP
function Ship(){
 const root=G(),hull=G();root.add(hull);const wh=M('#f6f7ff',.25),red=M('#ff4338',.3),met=M('#9aa2c4',.3,{metalness:.6});
 const pr=[[0,-1],[.45,-.98],[.95,-.62],[1.3,-.12],[1.36,.12],[1.24,.3],[1.08,.34]].map(p=>new THREE.Vector2(...p));
 hull.add(mesh(new THREE.LatheGeometry(new THREE.SplineCurve(pr).getPoints(50).map(p=>new THREE.Vector2(Math.max(0,p.x),p.y)),72),new THREE.MeshStandardMaterial({color:'#f6f7ff',roughness:.25,side:2})));
 hull.add(mesh(new THREE.TorusGeometry(1.33,.11,18,80).rotateX(Math.PI/2),red,[0,.1,0]),mesh(new THREE.CylinderGeometry(1.08,1.08,.04,64),M('#2b2c5e',.6),[0,.28,0]),mesh(new THREE.TorusGeometry(1.08,.06,14,72).rotateX(Math.PI/2),met,[0,.34,0]));
 const L=[];for(let i=0;i<12;i++){const a=i/12*Math.PI*2,l=mesh(S,B('#ffe27a'),[Math.cos(a)*1.17,-.3,Math.sin(a)*1.17],[.075,.075,.075],false);hull.add(l);L.push(l)}
 for(let i=0;i<3;i++){const a=Math.PI/2+i*Math.PI*2/3+Math.PI/3,f=G(mesh(new THREE.CapsuleGeometry(.1,.55,6,16),red,[0,-.3,0]),mesh(S,met,[0,-.66,0],[.2,.07,.2]));f.position.set(Math.cos(a)*.95,-.55,Math.sin(a)*.95);f.rotation.set(Math.sin(a)*-.35,0,Math.cos(a)*.35);hull.add(f)}
 hull.add(mesh(new THREE.CylinderGeometry(.34,.46,.3,40),met,[0,-1.08,0]));
 const dome=mesh(new THREE.SphereGeometry(1.08,56,30,0,Math.PI*2,0,Math.PI/2),shell(),[0,.34,0],[1,1.12,1],false);hull.add(dome);
 const hl=new THREE.Mesh(tube([[-.78,.72,.6],[-.62,1.02,.6],[-.36,1.25,.55]],.032),B('#fff',{transparent:true,opacity:.8})); hl.visible=false;
 const fl=G();const c=(r,h,col,o)=>{const q=new THREE.Mesh(new THREE.ConeGeometry(r,h,32,1,true).rotateX(Math.PI).translate(0,-h/2,0),B(col,{transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false}));fl.add(q)};c(.4,2,'#ff5a1f',.65);c(.28,1.45,'#ffb02e',.8);c(.16,.9,'#ffffff',.9);const fg=glow('#ff8a30',3.4,.8);fg.position.y=-.5;fl.add(fg);fl.position.y=-1.2;hull.add(fl);
 return{root,hull,fl,L,dome,hl}
}
// ---------- WORLDS
const sky=(stops,extra)=>{const t=tex(1024,1024,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);stops.forEach(s=>q.addColorStop(s[0],s[1]));g.fillStyle=q;g.fillRect(0,0,w,h);extra&&extra(g,w,h)});const m=new THREE.Mesh(new THREE.SphereGeometry(90,48,32),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide,fog:false,toneMapped:false}));m.rotation.y=-Math.PI/2;return m};
const sun=(c,i,p,sz=6)=>{const l=new THREE.DirectionalLight(c,i);l.position.set(...p);l.castShadow=true;l.shadow.mapSize.set(2048,2048);const k=l.shadow.camera;k.left=-sz;k.right=sz;k.top=sz;k.bottom=-sz;k.far=40;l.shadow.radius=5;l.shadow.bias=-.0006;l.shadow.normalBias=.03;return l};
const ground=(size,seg,fn,mat)=>{const g=new THREE.PlaneGeometry(size,size,seg,seg).rotateX(-Math.PI/2),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,fn(p.getX(i),p.getZ(i)));g.computeVertexNormals();const m=mesh(g,mat);m.castShadow=false;return m};
const defne=Defne(),piko=Piko(),ship=Ship();
// HILL
const hill=new THREE.Scene();hill.environment=env;hill.environmentIntensity=.35;hill.fog=new THREE.Fog('#7f78c4',16,62);
hill.add(sky([[0,'#0a1440'],[.25,'#1c2a78'],[.4,'#4b4bb0'],[.47,'#a86fc0'],[.505,'#ff9a8d'],[.53,'#ffc48a'],[1,'#ffc48a']]));
{const gy=(x,z)=>-.02-Math.pow(Math.max(0,Math.hypot(x,z*.9)-3)*.16,1.7)+.35*ss(3,9,Math.hypot(x,z))*fbm(x*.25+9,0,z*.25,3);
 hill.add(ground(90,140,gy,M('#eef3ff',.85)));
 const pine=(x,z,k)=>{const g=G(mesh(new THREE.CylinderGeometry(.12,.16,.6,12),M('#5b3a2a'),[0,.3,0]));[[.95,1.1,.9],[.74,.95,1.5],[.5,.8,2.05]].forEach(([r,h,y])=>{g.add(mesh(new THREE.ConeGeometry(r,h,20),M('#1f6a5a',.8),[0,y,0]),mesh(new THREE.ConeGeometry(r*.74,h*.66,20),M('#f4f8ff',.9),[0,y+h*.19,0]))});g.position.set(x,gy(x,z)-.05,z);g.scale.setScalar(k);hill.add(g)};
 [[-2.9,-3.4,1.25],[3.1,-4.2,1.5],[-4.6,-7,1.8],[4.9,-8,1.9],[1.9,-8.6,1.3],[-1.7,-10,1.5],[-6.5,-11,2.2],[7,-12,2.3],[.2,-13,1.5]].forEach(p=>pine(...p));
 const cab=G(mesh(new RoundedBoxGeometry(1.7,1.05,1.3,3,.06),M('#8a4a2c',.8),[0,.5,0]));const rf=mesh(new THREE.CylinderGeometry(.01,1.25,.85,4).rotateY(Math.PI/4),M('#f5f8ff',.9),[0,1.42,0],[1,1,.85]);cab.add(rf);for(const x of[-.42,.42]){cab.add(mesh(new RoundedBoxGeometry(.36,.38,.06,2,.03),B('#ffd36b'),[x,.58,.66],[1,1,1],false));const q=glow('#ffb347',1.5,.5);q.position.set(x,.58,.8);cab.add(q)}cab.add(mesh(new THREE.BoxGeometry(.22,.6,.22),M('#6a3a2a'),[.5,1.6,0]));cab.position.set(-.5,gy(-.5,-6.5),-6.5);cab.rotation.y=.25;hill.add(cab);
 for(let i=0;i<9;i++){const x=-32+i*8;const h=7+rnd()*6;hill.add(mesh(new THREE.ConeGeometry(7+rnd()*3,h,5),M(['#6f72c8','#7f7bd0'][i%2],1,{flatShading:true}),[x,h/2-6.5,-42-rnd()*6],[1,1,1],false))}
 const s=sun('#ffd0b0',2.1,[5,6,6]);hill.add(s,new THREE.HemisphereLight('#9fb0ff','#c9b6e8',1.1));const rim=new THREE.DirectionalLight('#ff8fa0',1.8);rim.position.set(-4,3,-7);hill.add(rim)}
const star=G(glow('#fff3c4',5,.9),glow('#ffffff',1.7,1));{const fl=new THREE.SpriteMaterial({map:tex(256,256,g=>{g.translate(128,128);for(let i=0;i<4;i++){const q=g.createLinearGradient(0,0,126,0);q.addColorStop(0,'rgba(255,255,255,.9)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.beginPath();g.moveTo(0,-5);g.lineTo(126,0);g.lineTo(0,5);g.fill();g.rotate(Math.PI/2)}}),blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false,toneMapped:false});const q=new THREE.Sprite(fl);q.scale.setScalar(6);star.add(q)}star.position.set(4.2,15.5,-40);hill.add(star);
const dust=(n,bx,by,bz,size,col,op)=>{const p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=(rnd()-.5)*bx;p[i*3+1]=rnd()*by;p[i*3+2]=(rnd()-.5)*bz}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));const o=new THREE.Points(g,new THREE.PointsMaterial({size,map:softT,color:col,transparent:true,opacity:op,depthWrite:false,fog:false}));o.userData={p0:p.slice(),by};return o};
const snow=dust(420,16,10,16,.1,'#ffffff',.9);hill.add(snow);
hill.add((()=>{const s=dust(260,150,60,2,.45,'#ffffff',.85);s.position.set(0,12,-70);return s})());
