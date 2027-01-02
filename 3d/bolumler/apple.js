// ---------- KIOSK
const txt_=(w,h,bg,fn)=>tex(w,h,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.textAlign='center';g.textBaseline='middle';fn(g,w,h)});
const wood=M('#a8683a',.75),wood2=M('#8a5230',.8);
const kiosk=G();
kiosk.add(mesh(new RoundedBoxGeometry(3.3,1.15,.8,4,.07),wood,[0,.57,0]),mesh(new RoundedBoxGeometry(3.6,.13,1.05,4,.05),M('#d99a5b',.6),[0,1.2,0]));
for(let i=0;i<7;i++)kiosk.add(mesh(new THREE.BoxGeometry(.03,1,.02),wood2,[-1.35+i*.45,.58,.41]));
for(const s of[-1,1])kiosk.add(mesh(new THREE.CylinderGeometry(.06,.06,2.5,16),wood2,[1.6*s,2.2,-.2]));
for(let i=0;i<9;i++){const a=mesh(new RoundedBoxGeometry(.425,.07,1.25,3,.03),M(i%2?'#fff6ee':'#ff4f6a',.7),[-1.7+i*.425,3.35,.05]);a.rotation.x=.42;kiosk.add(a);kiosk.add(mesh(new THREE.CylinderGeometry(.212,.212,.07,20).rotateX(Math.PI/2),M(i%2?'#fff6ee':'#ff4f6a',.7),[-1.7+i*.425,3.08,.63]))}
const signB=mesh(new RoundedBoxGeometry(3.1,.62,.12,4,.05),M('#5a3018',.7),[0,4.45,.1]);kiosk.add(signB);
const sign=new THREE.Mesh(new THREE.PlaneGeometry(2.95,.5),new THREE.MeshBasicMaterial({toneMapped:false,color:'#fff'}));sign.position.set(0,4.45,.17);kiosk.add(sign);
const cups=[];for(const x of[-.35,0,.35]){const c=G(mesh(new THREE.CylinderGeometry(.11,.09,.2,24),M(['#ffd23e','#ff6f91','#7fd4ff'][cups.length],.4),[0,.1,0]),mesh(new THREE.CylinderGeometry(.095,.095,.02,24),M('#4a2413',.3),[0,.2,0]));c.position.set(x,1.26,.2);kiosk.add(c);cups.push(c)}
for(let i=0;i<11;i++){const b=mesh(S,B(['#ffd86b','#ff8fb0','#8fe3ff'][i%3]),[-1.6+i*.32,2.92-.1*Math.sin(i/10*Math.PI),.5],[.045,.055,.045],false);kiosk.add(b)}
const plaque=mesh(new THREE.PlaneGeometry(1.15,.5),new THREE.MeshBasicMaterial({toneMapped:false}),[0,.62,.42],[1,1,1],false);kiosk.add(plaque);
for(const s of[-1,1])kiosk.add(mesh(new THREE.CylinderGeometry(.045,.045,1,12),wood2,[1.1*s,3.9,.05]));plaque.position.set(1.0,4.92,.24);plaque.rotation.z=-.12;kiosk.position.set(.05,0,-1.35);hill.add(kiosk);star.visible=false;
const steam=Array.from({length:12},()=>{const p=puff('#ffffff',.3,0);hill.add(p);return p});
// KURABIYE
const cookie=G(mesh(new THREE.CylinderGeometry(.2,.2,.07,32).rotateX(Math.PI/2),M('#d9964f',.8)));for(let i=0;i<8;i++){const a=i*2.4,r=.05+.012*i;cookie.add(mesh(S,M('#3c1d10',.4),[Math.cos(a)*r,Math.sin(a)*r,.035],[.03,.03,.02]))}hill.add(cookie);
const crumbs=Array.from({length:14},(_,i)=>{const c=mesh(S,M(i%3?'#d9964f':'#3c1d10',.8),[0,0,0],[.028,.022,.022],false);hill.add(c);return c});
const face=G(...[[-.1,-.33],[.12,-.31],[.02,-.36],[-.16,-.27],[.18,-.25]].map(([x,y],i)=>mesh(S,M(i%2?'#b9752f':'#3c1d10',.8),[x,y,.5],[.026,.02,.014],false)));defne.head.add(face);face.visible=false;
// PATRON PIKO
const boss=G(mesh(new THREE.CylinderGeometry(.34,.37,.5,40),M('#231a45',.45),[0,.3,0]),mesh(new THREE.CylinderGeometry(.58,.58,.05,48),M('#231a45',.45),[0,.05,0]),mesh(new THREE.CylinderGeometry(.375,.378,.1,40),M('#ff4f6a',.5),[0,.13,0]));boss.position.set(-.05,.46,0);boss.rotation.z=.1;piko.head.add(boss);
const tie=G(mesh(new THREE.ConeGeometry(.09,.12,4).rotateX(Math.PI),M('#ff4f6a',.5),[0,.98,.3]),mesh(new THREE.ConeGeometry(.1,.42,4),M('#ff4f6a',.5),[0,.74,.38]));piko.body.add(tie);
const setBoss=v=>{boss.visible=tie.visible=v;plaque.visible=v};
// ---------- TUNEL
const tun=new THREE.Scene();tun.environment=env;tun.environmentIntensity=.5;tun.background=new THREE.Color('#140a3c');tun.fog=new THREE.Fog('#140a3c',14,60);
const rings=[];for(let i=0;i<26;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(4.4,.11,10,64),new THREE.MeshBasicMaterial({color:['#ff5fa8','#ffd23e','#58e0ff','#a07bff'][i%4],toneMapped:false}));tun.add(r);rings.push(r)}
const clocks=[];const ct=tex(256,256,g=>{g.fillStyle='#fffaf0';g.beginPath();g.arc(128,128,126,0,7);g.fill();g.strokeStyle='#1c1444';g.lineCap='round';for(let i=0;i<12;i++){g.save();g.translate(128,128);g.rotate(i*Math.PI/6);g.lineWidth=i%3?6:12;g.beginPath();g.moveTo(0,-106);g.lineTo(0,i%3?-94:-84);g.stroke();g.restore()}});
for(let i=0;i<14;i++){const c=G(mesh(new THREE.CylinderGeometry(.62,.62,.16,40).rotateX(Math.PI/2),M(['#ff5fa8','#ffd23e','#58e0ff'][i%3],.35),[0,0,0],[1,1,1],false));const f=new THREE.Mesh(new THREE.CircleGeometry(.52,40),new THREE.MeshBasicMaterial({map:ct}));f.position.z=.085;c.add(f);const h=[.3,.42].map((l,k)=>{const q=G(new THREE.Mesh(new THREE.BoxGeometry(.05-.015*k,l,.01).translate(0,l/2,0),B(k?'#ff4f6a':'#1c1444')));q.position.z=.1+.01*k;c.add(q);return q});c.userData={a:rnd()*6.28,r:2.1+rnd()*1.5,z:i/14*50,h};tun.add(c);clocks.push(c)}
{const s=sun('#fff',2.4,[3,5,8]);tun.add(s,new THREE.HemisphereLight('#a8b4ff','#ff7fc0',1.3))}
// ---------- GARAJ 1976
const gar=new THREE.Scene();gar.environment=env;gar.environmentIntensity=.22;gar.background=new THREE.Color('#2a160d');
{for(let i=0;i<16;i++)gar.add(mesh(new RoundedBoxGeometry(.78,9,.12,2,.02),M(['#9a6238','#8f5932','#a56b40'][i%3],.85),[-6+i*.8,4.3,-3.2]));
 const fl=mesh(new THREE.PlaneGeometry(30,20).rotateX(-Math.PI/2),M('#8d8378',.9));fl.castShadow=false;gar.add(fl);
 for(let i=0;i<3;i++)gar.add(mesh(new THREE.BoxGeometry(14,.28,.3),M('#6b4023',.9),[0,6.9,-2.6+i*1.5]));
 gar.add(mesh(new RoundedBoxGeometry(4.6,.16,1.3,3,.04),M('#c98a4e',.6),[0,1.42,-2.3]));for(const x of[-2.1,2.1])gar.add(mesh(new THREE.BoxGeometry(.16,1.4,1),wood2,[x,.7,-2.3]));
 // isimsiz, markasiz ahsap kasali bilgisayar
 const pc=G(mesh(new RoundedBoxGeometry(1.35,.34,.85,4,.04),M('#b5713a',.5),[0,.17,0]),mesh(new RoundedBoxGeometry(1.05,.05,.34,2,.02),M('#e9dfc8',.5),[0,.35,.2]));for(let r=0;r<3;r++)for(let k=0;k<9;k++)pc.add(mesh(new RoundedBoxGeometry(.085,.05,.075,2,.015),M(r==2&&k==8?'#ff6a4a':'#4b4038',.5),[-.44+k*.11,.395,.1+r*.1]));
 const mon=G(mesh(new RoundedBoxGeometry(1.15,.95,.85,5,.12),M('#e6d9bd',.5)),mesh(new RoundedBoxGeometry(.9,.7,.06,5,.05),M('#1c2a1e',.2),[0,.03,.42]));const sc=new THREE.Mesh(new THREE.PlaneGeometry(.78,.58),new THREE.MeshBasicMaterial({map:tex(390,290,g=>{g.fillStyle='#0c1f10';g.fillRect(0,0,390,290);g.fillStyle='#5dff8a';g.font='700 46px monospace';g.fillText('10 PRINT',30,80);g.fillText(' "1976"',30,140);g.fillText('20 GOTO 10',30,200);g.fillRect(30,225,26,38)}),toneMapped:false}));sc.position.set(0,.03,.455);mon.add(sc);mon.position.set(0,.86,-.1);pc.add(mon);pc.position.set(.02,1.5,-2.25);gar.add(pc);
 const gl=glow('#5dff8a',2.2,.28);gl.position.set(0,2.45,-1.6);gar.add(gl);
 // takvim
 gar.add(mesh(new THREE.PlaneGeometry(1.05,1.3),new THREE.MeshStandardMaterial({roughness:.9,map:txt(420,520,'#fff8ea',(g)=>{g.fillStyle='#e8433a';g.fillRect(0,0,420,120);g.fillStyle='#fff';g.font='800 62px Pop';g.fillText('NİSAN',210,64);g.fillStyle='#2a1a3a';g.font='800 150px Pop';g.fillText('1976',210,300);g.font='800 40px Pop';g.fillStyle='#a08c78';g.fillText('✓ ✓ ✓ ✓ ✓',210,440)})}),[-1.35,4.55,-3.1]));
 // pegboard
 gar.add(mesh(new RoundedBoxGeometry(1.5,1.5,.08,3,.03),M('#d8b98a',.9),[1.35,4.5,-3.1]));
 const t1=G(mesh(new THREE.BoxGeometry(.09,.7,.06),M('#7a4326')),mesh(new THREE.BoxGeometry(.38,.16,.12),M('#9aa2b0',.3,{metalness:.7}),[0,.38,0]));t1.position.set(.95,4.4,-3);gar.add(t1);
 const t2=G(mesh(new THREE.CapsuleGeometry(.06,.28,4,12),M('#ff5a3c',.4),[0,.28,0]),mesh(new THREE.CylinderGeometry(.025,.025,.5,10),M('#c8ccd8',.3,{metalness:.7}),[0,-.1,0]));t2.position.set(1.4,4.5,-3);gar.add(t2);
 const t3=mesh(new THREE.TorusGeometry(.17,.055,10,28,5),M('#9aa2b0',.3,{metalness:.7}),[1.8,4.7,-3]);gar.add(t3,mesh(new THREE.BoxGeometry(.1,.55,.06),M('#9aa2b0',.3,{metalness:.7}),[1.8,4.3,-3]));
 [[-1.75,0,.55,'#c9975c'],[1.75,0,.6,'#b9854c'],[1.68,.6,.45,'#d0a167']].forEach(([x,y,s,c])=>{const b=G(mesh(new RoundedBoxGeometry(s*1.3,s,s*1.1,3,.03),M(c,.95)),mesh(new THREE.BoxGeometry(s*.25,s*1.01,s*1.11),M('#e8d2a8',.8)));b.position.set(x*1.25,y+s/2,-1.5);b.rotation.y=x*.15;gar.add(b)});
 gar.add(mesh(new THREE.CylinderGeometry(.015,.015,2,8),M('#222'),[0,6.3,-1],[1,1,1],false),mesh(new THREE.ConeGeometry(.5,.38,40,1,true),new THREE.MeshStandardMaterial({color:'#2e7d5b',roughness:.35,side:2}),[0,5.35,-1],[1,1,1],false),mesh(S,B('#fff1c4'),[0,5.2,-1],[.15,.15,.15],false));const lg=glow('#ffcf7a',5,.55);lg.position.set(0,5.15,-.9);gar.add(lg);
 const s=sun('#ffdcae',2.5,[2.5,7,6]);gar.add(s,new THREE.HemisphereLight('#ffe0b8','#8a5a3a',1.15));const r=new THREE.DirectionalLight('#ff9a4a',1.6);r.position.set(-4,4,-2);gar.add(r)}
const motes=dust(90,6,6,5,.045,'#ffe6b0',.7);gar.add(motes);
// PASTA
const pie=G();const sect=(a0,a1,c)=>{const s=new THREE.Shape();s.moveTo(0,0);s.absarc(0,0,.85,a0,a1,false);s.lineTo(0,0);return mesh(new THREE.ExtrudeGeometry(s,{depth:.22,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:3,curveSegments:48}),M(c,.85,{envMapIntensity:.4}))};
const P2=Math.PI*2,pa=[[.05*P2,.5*P2],[.5*P2,.95*P2],[-.05*P2,.05*P2]];const slices=pa.map(([a,b],i)=>{const m=sect(a+.02,b-.02,['#1786d6','#5a33d6','#ff1f6e'][i]);pie.add(m);return m});gar.add(pie);
// BANKNOT
const billT=tex(400,180,g=>{g.fillStyle='#8fce9a';g.fillRect(0,0,400,180);g.strokeStyle='#2f7a48';g.lineWidth=10;g.strokeRect(14,14,372,152);g.fillStyle='#2f7a48';g.beginPath();g.arc(200,90,52,0,7);g.fill();g.fillStyle='#d8f5dc';g.font='800 64px Pop';g.textAlign='center';g.textBaseline='middle';g.fillText('$',200,94);g.fillStyle='#2f7a48';g.font='800 44px Pop';g.fillText('100',78,92);g.fillText('100',322,92)});
const mkBill=()=>mesh(new THREE.BoxGeometry(.95,.43,.02),new THREE.MeshStandardMaterial({map:billT,roughness:.8}));
const bills=Array.from({length:8},()=>{const b=mkBill();gar.add(b);return b});
// ---------- KULE
const tow=new THREE.Scene();tow.environment=env;tow.environmentIntensity=.5;
tow.add(sky([[0,'#0a0f3c'],[.2,'#1b3a9a'],[.38,'#3f86e8'],[.49,'#a9dcff'],[.5,'#ffe9c8'],[1,'#ffe9c8']]));
{const gr=mesh(new THREE.CircleGeometry(70,64).rotateX(-Math.PI/2),M('#74c267',.95));gr.castShadow=false;tow.add(gr);
 for(let i=0;i<44;i++){const a=rnd()*6.283,r=5+rnd()*26,x=Math.cos(a)*r,z=Math.sin(a)*r-4;if(z>1)continue;if(i%3){const k=.7+rnd()*.7;tow.add(mesh(new THREE.CylinderGeometry(.1,.13,.6,10),M('#7a4a2c'),[x,.3*k,z],[k,k,k]),mesh(S,M(['#3f9e57','#58b866'][i%2],.9),[x,1.1*k,z],[.65*k,.75*k,.65*k]))}else{const c=['#ffb3a0','#ffe08a','#a9d6ff'][(i/3|0)%3];tow.add(mesh(new RoundedBoxGeometry(1.3,1.1,1.1,3,.05),M(c,.8),[x,.55,z]),mesh(new THREE.ConeGeometry(1.1,.75,4).rotateY(Math.PI/4),M('#d8524a',.8),[x,1.47,z]))}}
 const s=sun('#fff0d0',2.9,[5,9,8],5);tow.add(s,s.target,new THREE.HemisphereLight('#cfe4ff','#ffc890',.75));tow.userData.s=s;const r=new THREE.DirectionalLight('#9ac4ff',1.4);r.position.set(-4,3,-7);tow.add(r)}
const NC=150,CH=.24,coins=new THREE.InstancedMesh(new THREE.CylinderGeometry(1.72,1.72,CH*.93,64),new THREE.MeshStandardMaterial({color:'#ffb012',metalness:.72,roughness:.3}),NC);coins.castShadow=coins.receiveShadow=true;coins.frustumCulled=false;tow.add(coins);
const rim=new THREE.InstancedMesh(new THREE.TorusGeometry(1.7,.035,8,64).rotateX(Math.PI/2),M('#c96a00',.35,{metalness:.5}),NC);rim.frustumCulled=false;tow.add(rim);
const jit=Array.from({length:NC},()=>[(rnd()-.5)*.16,(rnd()-.5)*.16]);
const cloudM=M('#ffffff',1);const clouds=[];for(let i=0;i<20;i++){const c=G();for(let k=0;k<6;k++)c.add(mesh(S,cloudM,[(k-2.5)*.75,Math.sin(k*1.9)*.25,rnd()*.5],[.75+rnd()*.5,.55+rnd()*.35,.6],false));const sd=i%2?1:-1;c.position.set(sd*(3.1+rnd()*3.5),6+i*1.55,-2.5-rnd()*7);c.scale.setScalar(.7+rnd()*.7);tow.add(c);clouds.push(c)}
const tstars=(()=>{const s=dust(260,120,60,2,.5,'#ffffff',.9);s.position.set(0,46,-62);return s})();tow.add(tstars);
const spark=dust(70,5,7,4,.16,'#ffe27a',.9);tow.add(spark);
// ---------- ZAMAN
const LINES=[
 [.9,3.1,'D','Kurabiyeni ver,|%10 ortak ol!'],
 [3.5,5.55,'P','Emin misin?|1976’ya bakalım!'],
 [9.1,10.95,'P','Apple’ı üç|kişi kurdu.'],
 [11.2,13.15,'P','Biri %10’luk|payını sattı!'],
 [13.35,14.6,'D','Kaça?'],
 [14.85,17.0,'P','800 dolara!',1.15],
 [22.55,24.1,'D','NEEE?!',1.25],
 [25.0,27.0,'D','Anlaşma iptal!|Kurabiyeni al!'],
 [27.25,29.6,'P','Onu çoktan|yedin, ortak.']];
const SURE=30.6;
const signT=txt(1180,200,'#5a3018',(g,w,h)=>{g.fillStyle='#ffe9c4';g.font='800 118px Pop';g.fillText('SICAK ÇİKOLATA',w/2,h/2+8)});
const plT=txt(460,200,'#ffd23e',(g,w,h)=>{g.strokeStyle='#1c1444';g.lineWidth=14;g.strokeRect(12,12,w-24,h-24);g.fillStyle='#1c1444';g.font='800 78px Pop';g.fillText('%10 PİKO',w/2,h/2+8)});
let GROW=0;
function hillCommon(t){anim(snow,t,-.7,.3);steam.forEach((p,i)=>{const q=(t*.55+i/12)%1,c=i%3;p.position.set(.05+[-.35,0,.35][c]+Math.sin(q*6+i)*.05,1.5+q*.75,-1.1);p.scale.setScalar(.14+q*.35);p.material.opacity=.5*(1-q)*ss(0,.15,q)})}
function sahne(t){
 let sc;const tD=talk(t,'D'),tP=talk(t,'P'),bD=blink(t,.4),bP=blink(t,1.7);defne.helm.visible=false;face.visible=false;setBoss(false);
 if(t<6.2){sc=hill;put(hill,defne,-.78,0,0,.25);put(hill,piko,.85,.1,0,-.28);
  const c0=2.95,c1=3.35,k=clamp((t-c0)/(c1-c0)),eat=ss(3.9,4.1,t),fin=t>5.05;
  const ch=t>3.9&&t<5.3?Math.abs(Math.sin((t-3.9)*13)):0;
  defne.pose({look:.32-.25*ss(3.5,3.8,t),nod:.02,talk:ch?ch*.55:tD,blink:t>4.2&&t<5.1?.95:bD,brow:.35+.3*ss(.9,1.1,t),L:.3,Lf:0,Rr:.2+.1*Math.sin(t*9)*(t>1&&t<3),Rf:lerp(lerp(1.35,1.45,k),2.05,eat)*ss(.9,1.15,t)*(fin?1-ss(5.05,5.35,t):1),wide:1+.08*ss(.9,1.1,t),sq:1+.03*Math.sin(t*6)*(t<3.2)+ch*.02});
  piko.pose({t,look:-.3*(1-ss(4.6,4.9,t)),talk:tP,blink:bP,Lf:1.3*(1-ss(3.1,3.4,t)),L:.3,Rr:lerp(.35,2.6,back((t-4.5)/.4)),eye:t>4.6?'h':'n',tilt:.05*Math.sin(t*3)+.1*ss(3.5,3.7,t)*(1-ss(4.4,4.6,t))});
  const a=hand(piko,-1),b=hand(defne,1);cookie.visible=t<5.05;cookie.position.lerpVectors(a,b,k);cookie.position.y+=Math.sin(k*Math.PI)*.55;cookie.position.z+=.08;cookie.rotation.set(0,0,k*6.28);cookie.scale.setScalar(1-.3*ss(4.1,4.2,t)-.3*ss(4.5,4.6,t));
  const m=new THREE.Vector3(.02,-.28,.55);defne.head.localToWorld(m);crumbs.forEach((c,i)=>{const s=4.0+(i%7)*.16,q=(t-s)/.6;c.visible=q>0&&q<1;c.position.set(m.x+(hash(i,2,3)-.5)*q*.9,m.y+.25*q-1.3*q*q,m.z+.1+q*.25)});
  face.visible=t>4.3;const z=ss(0,3,t),u=ss(4.4,6.1,t);at(mix(mix([.7,2.1,11.6],[0,1.95,9.6],z),[0,1.9,7.4],u),mix([.05,2.35,0],[.05,2.1,0],Math.max(z*.6,u)));hillCommon(t)}
 else if(t<8.6){sc=tun;const q=(t-6.2)/2.4;put(tun,defne,-.75+.1*Math.sin(t*3),-.9+.12*Math.sin(t*4),0,.2,.95);put(tun,piko,.72,-.7+.12*Math.cos(t*4),0,-.2,.95);
  defne.root.rotation.z=.22*Math.sin(t*3.2);piko.root.rotation.z=-.25*Math.sin(t*2.8+1);face.visible=true;
  defne.pose({look:.1*Math.sin(t*3),talk:.75+.2*Math.sin(t*20),L:2.3+.3*Math.sin(t*11),Rr:2.3-.3*Math.sin(t*11),brow:1,wide:1.15});piko.pose({t,eye:'h',L:1.6,Rr:1.6+.3*Math.sin(t*9)});
  rings.forEach((r,i)=>{const z=((i*2.6+t*26)%67.6);r.position.set(Math.sin(z*.06+t)*.8,Math.cos(z*.07+t*.8)*.8+.5,z-58);r.rotation.z=t+i});
  clocks.forEach((c,i)=>{const d=c.userData,z=(d.z+t*17)%50;c.position.set(Math.cos(d.a+t*.5)*d.r,Math.sin(d.a+t*.5)*d.r*1.35+.8,z-44);c.rotation.set(.3*Math.sin(t*2+i),.4*Math.cos(t*2+i),0);c.visible=z<41;d.h[0].rotation.z=t*5+i;d.h[1].rotation.z=t*24});
  at([0,.6,9.6-1.3*q],[0,.75,0]);cam.rotation.z=.1*Math.sin(t*2.4)}
 else if(t<17.4){sc=gar;const t0=8.6,l=clamp((t-t0)/.35);put(gar,defne,-.78,(1-l*l)*2.4,0,.2);put(gar,piko,.85,.1+(1-l*l)*2.4,0,-.26);const im=t>t0+.35?Math.exp(-(t-t0-.35)*7)*Math.cos((t-t0-.35)*20)*.2:0;face.visible=true;
  const ask=ss(13.2,13.45,t),up=ss(9.5,9.8,t),sh=ss(15.0,15.2,t);
  defne.pose({look:lerp(.1+.22*Math.sin((t-8.9)*3)*(t<9.9),.34,up)*(1-.0),nod:-.14*up*(1-ask),talk:tD,blink:bD,brow:.3+.6*sh+.3*ask,browA:.0,L:.3,Rr:.3+1.9*ask*(1-ss(14.5,14.8,t)),wide:1+.18*sh,sq:1-im,mouth:'smile'});
  piko.pose({t,look:-.3*ss(9,9.3,t)*(1-ss(11.1,11.3,t))-.25*ask,nod:-.05,talk:tP,blink:bP,Rr:lerp(.4,2.35,ss(9.5,9.8,t))*(1-ss(13.2,13.5,t))+(t>13.2?.4:0)+1.8*sh,L:.45+1.8*sh,eye:t>15?'h':'n',tilt:.05*Math.sin(t*3)});
  const pk=back((t-9.5)/.4)*(1-ss(13.1,13.35,t));pie.visible=pk>.01;pie.scale.setScalar(Math.max(.001,pk*1.06));pie.position.set(0,4.72+.05*Math.sin(t*2.4),.3);pie.rotation.set(-.38,.28*Math.sin(t*1.3),.0);
  const so=back((t-11.5)/.4);slices[2].position.set(.3*so*(t>11.5),0,.14*so*(t>11.5));slices[2].material.emissive.set('#ff2f7a');slices[2].material.emissiveIntensity=t>11.5?.35+.25*Math.sin(t*9):0;
  bills.forEach((b,i)=>{const k=back((t-15-i*.07)/.35);b.visible=t>15+i*.07;const a=(i-3.5)*.2;b.position.set(Math.sin(a)*2.05,3.05+Math.cos(a)*1.75+.03*Math.sin(t*5+i),.5+i*.03);b.rotation.set(-.1,0,-a+Math.PI/2);b.scale.setScalar(Math.max(.001,k))});
  const z=ss(8.7,10.2,t),z2=ss(13.1,13.7,t)*(1-ss(14.5,14.9,t));at(mix(mix([1.0,2.0,11],[0,2.4,10.2],z),[0,2.25,9.2],z2),mix([0,2.9,0],[0,2.75,0],z2));anim(motes,t,.12,.3)}
 else if(t<24.4){sc=tow;const g0=19.7,g1=22.25,k=clamp((t-g0)/(g1-g0)),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,h=.72+e*(NC*CH-1.2);GROW=e;
  const n=Math.min(NC,Math.ceil(h/CH)),m4=new THREE.Matrix4(),sw=ss(.2,1,e);coins.count=rim.count=n;const wob=i=>sw*.012*i*Math.sin(t*2.6+i*.03)*.35;
  for(let i=0;i<n;i++){const y=h-(n-1-i)*CH-CH/2;m4.makeTranslation(jit[i%NC][0]+wob(i),Math.max(-.2,y),jit[i%NC][1]);coins.setMatrixAt(i,m4);m4.setPosition(jit[i%NC][0]+wob(i),Math.max(-.2,y)+CH*.44,jit[i%NC][1]);rim.setMatrixAt(i,m4)}coins.instanceMatrix.needsUpdate=rim.instanceMatrix.needsUpdate=true;
  const ox=wob(n-1)+jit[n-1][0]*0,v=Math.sin(clamp(k)*Math.PI);put(tow,defne,-.78+ox,h,.1,.2);put(tow,piko,.85+ox,h+.1,.1,-.25);face.visible=true;const wow=ss(22.3,22.6,t);
  defne.pose({look:lerp(.3,0,ss(19.6,19.9,t)),nod:.28*v,talk:wow?.95:(v>.1?.6+.2*Math.sin(t*22):tD),blink:bD*(1-v),brow:.3+.8*Math.max(v,wow),L:.35+1.5*v+2.1*wow,Rr:.35+1.5*v+2.1*wow+.1*Math.sin(t*25)*wow,wide:1+.12*v+.28*wow,sq:1-.07*v+.05*wow});
  piko.pose({t,look:-.3*wow,eye:t>19.5?'h':'n',L:.5+1.1*v,Rr:.5+1.1*v+1.7*wow,tilt:.05*Math.sin(t*3)});
  const su=tow.userData.s;su.position.set(5,h+9,8);su.target.position.set(0,h,0);tstars.material.opacity=ss(.6,1,e)*.9;
  const pz=ss(17.4,19.4,t),wd=ss(19.9,21.1,t)*(1-ss(21.75,22.5,t));at([lerp(.8,0,pz)+ox*.5+2.5*wd,h+1.9+4*wd,lerp(11.6,10.8,pz)-.7*wow+17*wd],[ox*.6,h+2.5-2.6*wd,0]);
  spark.position.set(ox,h-.5,0);spark.material.opacity=.9*ss(.75,1,e);anim(spark,t,1,.2);
  clouds.forEach((c,i)=>c.position.x+=0)}
 else{sc=hill;setBoss(true);face.visible=true;cookie.visible=false;crumbs.forEach(c=>c.visible=false);put(hill,defne,-.78,0,0,.25);put(hill,piko,.85,.1,0,-.28);
  const d=clamp((t-24.4)/.35);defne.root.position.y=(1-d*d)*3+(t>25&&t<26.8?Math.abs(Math.sin((t-25)*8))*.1:0);piko.root.position.y=.1+(1-d*d)*3.2;const im=t>24.75?Math.exp(-(t-24.75)*7)*Math.cos((t-24.75)*20)*.2:0,dead=ss(28.0,28.3,t);
  defne.pose({look:.34*(1-dead),talk:tD,blink:Math.max(bD,dead*.3),brow:lerp(.8,-.2,dead),browA:.3*(1-dead),L:t<27?1.5+.5*Math.sin(t*17):lerp(1.5,.12,ss(27,27.3,t)),Rr:t<27?1.5-.5*Math.sin(t*17):lerp(1.5,.12,ss(27,27.3,t)),sq:1-im,mouth:t>27?'flat':'sad',wide:1.1-.1*dead});
  piko.pose({t,look:-.28,talk:tP,blink:bP,eye:t>28.3?'h':'n',L:.9,Rr:lerp(.9,2.2,ss(28.2,28.5,t))+.2*Math.sin(t*9)*ss(28.2,28.5,t),tilt:-.06+.04*Math.sin(t*3)});
  const z=ss(24.9,29.8,t);at(mix([0,2.0,10.1],[0,1.95,8.7],z).map((v,i)=>i==1&&t>24.75?v+Math.exp(-(t-24.75)*6)*.1*Math.sin(t*60):v),[.05,2.15,0]);hillCommon(t)}
 return sc}
function ustYazi(t){
 if(t>6.3&&t<8.5){const y=Math.round(lerp(2027,1976,ss(6.4,8.0,t))),p=1+.12*Math.exp(-Math.max(0,t-8)*8)*(t>8);g.save();g.translate(W/2,400);g.scale(p,p);big(String(y),0,0,270,'#ffd23e');g.restore()}
 if(pie.visible&&t>9.7&&t<13.3&&t>8.6){const o=ss(9.7,9.9,t)*(1-ss(13.1,13.25,t));g.globalAlpha=o;const c=[[-.18,.47],[-.18,-.47],[.6,0]];c.forEach(([x,y],i)=>{const q=prj(slices[i],x,y,.26);big(i==2?'%10':'%45',q[0],q[1],i==2?(t>11.5?74:56):72,'#fff','rgba(28,20,68,.85)')});g.globalAlpha=1}
 if(t>15.5&&t<17.4){const k=back((t-15.5)/.3);g.save();g.translate(W/2,300);g.scale(k,k);big('800 $',0,0,190,'#8dffab','#0f3d22');g.restore()}
 panel(t,17.75,19.75,250,300,()=>{g.fillStyle='#ffd23e';g.font='800 92px Pop';g.fillText('3 Ocak 1977',W/2,350);g.fillStyle='#fff';g.font='800 58px Pop';g.fillText('Apple resmen şirket oldu',W/2,462)});
 panel(t,19.95,24.3,150,360,()=>{g.fillStyle='#fff';g.font='800 60px Pop';g.fillText('Bugün Apple’ın %10’u',W/2,240);const n=Math.round(490*GROW);g.fillStyle='#ffd23e';const s=1+.12*Math.exp(-Math.max(0,t-22.25)*7)*(t>22.25);g.save();g.translate(W/2,385);g.scale(s,s);g.font='800 114px Pop';g.fillText((t>22.2?'≈ ':'')+n+' milyar $',0,0);g.restore()});
}
const GECIS=[[5.9,6.2,6.45],[8.35,8.6,8.85],[17.2,17.4,17.65],[24.2,24.4,24.6]];
sign.material.map=signT;plaque.material.map=plT;
function kapanisTemizle(){cookie.visible=false;kiosk.visible=false;steam.forEach(p=>p.material.opacity=0);setBoss(false);face.visible=false}
