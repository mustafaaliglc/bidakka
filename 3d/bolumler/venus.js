// SPACE
const space=new THREE.Scene();space.environment=env;space.environmentIntensity=.4;
space.add(sky([[0,'#070617'],[1,'#070617']],(g,w,h)=>{const im=g.getImageData(0,0,w,h),d=im.data;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=x/w*6.283,n=fbm(Math.cos(a)*2+5,y/h*5,Math.sin(a)*2,5),m=fbm(Math.cos(a)*2+15,y/h*5+4,Math.sin(a)*2,4),k=ss(.42,.75,n),q=ss(.42,.72,m),i=(y*w+x)*4;d[i]=9+k*78+q*10;d[i+1]=8+k*22+q*48;d[i+2]=30+k*96+q*92}g.putImageData(im,0,0)}));
{const n=1100,p=new Float32Array(n*3);for(let i=0;i<n;i++){const u=rnd()*2-1,a=rnd()*6.283,r=Math.sqrt(1-u*u);p.set([r*Math.cos(a)*80,u*80,r*Math.sin(a)*80],i*3)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));space.add(new THREE.Points(g,new THREE.PointsMaterial({size:.55,map:softT,transparent:true,depthWrite:false,toneMapped:false})))}
const ven=G();const vball=mesh(sph(1,128,90),new THREE.MeshStandardMaterial({roughness:.9,envMapIntensity:.2,map:tex(1536,768,(g,w,h)=>{const im=g.createImageData(w,h),d=im.data,A=[255,236,190],Bb=[240,172,88],C=[190,98,44];for(let y=0;y<h;y++){const v=y/h*Math.PI;for(let x=0;x<w;x++){const a=x/w*6.283,X=Math.cos(a)*Math.sin(v),Y=Math.cos(v),Z=Math.sin(a)*Math.sin(v);const wv=fbm(X*2+3,Y*2.2,Z*2,4);const n=fbm(X*1.7+wv*1.6,Y*7+wv*3+Math.abs(Y)*1.5,Z*1.7+9,6);const k=ss(.28,.7,n),i=(y*w+x)*4;for(let c=0;c<3;c++)d[i+c]=k<.5?lerp(C[c],Bb[c],k*2):lerp(Bb[c],A[c],k*2-1);d[i+3]=255}}g.putImageData(im,0,0)})}),[0,0,0],[1,1,1],false);
ven.add(vball);ven.add(new THREE.Mesh(sph(1.13,96,64),new THREE.ShaderMaterial({transparent:true,side:THREE.BackSide,blending:THREE.AdditiveBlending,depthWrite:false,vertexShader:'varying vec3 n;varying vec3 v;void main(){n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n;varying vec3 v;void main(){float k=abs(dot(n,v));float l=.35+.65*clamp(dot(n,normalize(vec3(.6,.5,.4))),0.,1.);gl_FragColor=vec4(vec3(1.,.66,.3)*pow(clamp(k*2.1,0.,1.),2.2)*l*1.1,1.);}'})));space.add(ven);
{const s=sun('#fff2dc',3.2,[7,7,8],5);space.add(s,new THREE.HemisphereLight('#8f8cff','#ff9a4a',.55));const r=new THREE.DirectionalLight('#ff9540',2);r.position.set(-3,-1,-8);space.add(r)}
const streaks=G();for(let i=0;i<70;i++){const a=rnd()*6.283,r=2.6+rnd()*5,m=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,2.4,5),B('#cfe6ff',{transparent:true,opacity:.6}));m.position.set(Math.cos(a)*r,rnd()*20,Math.sin(a)*r-1);m.userData.y=m.position.y;streaks.add(m)}space.add(streaks);
// SURFACE
const surf=new THREE.Scene();surf.environment=env;surf.environmentIntensity=.25;surf.fog=new THREE.Fog('#ef8a35',9,44);
const ssky=sky([[0,'#8a2f12'],[.3,'#c9561c'],[.47,'#f39a3d'],[.52,'#ffc164'],[1,'#ffc164']],(g,w,h)=>{const im=g.getImageData(0,0,w,h),d=im.data;for(let y=0;y<h*.52;y++)for(let x=0;x<w;x++){const a=x/w*6.283,n=fbm(Math.cos(a)*2.4,y/h*16,Math.sin(a)*2.4,5),k=(ss(.3,.7,n)-.5)*64*(1-ss(.4,.52,y/h)*.7),i=(y*w+x)*4;d[i]=clamp(d[i]+k,0,255);d[i+1]=clamp(d[i+1]+k*.8,0,255);d[i+2]=clamp(d[i+2]+k*.35,0,255)}g.putImageData(im,0,0)});surf.add(ssky);
{const sy=(x,z)=>{const r=Math.hypot(x,z);return ss(2.5,8,r)*(fbm(x*.35+3,1,z*.35,4)*1.5-.45)+.05*fbm(x*1.6,2,z*1.6,3)-.03};surf.add(ground(90,170,sy,M('#a8481f',.95)));
 for(let i=0;i<46;i++){const g=new THREE.IcosahedronGeometry(1,3),p=g.attributes.position,o=rnd()*50;for(let j=0;j<p.count;j++){const x=p.getX(j),y=p.getY(j),z=p.getZ(j),k=.65+.7*fbm(x*1.5+o,y*1.5,z*1.5,3);p.setXYZ(j,x*k,y*k*.75,z*k)}g.computeVertexNormals();const a=rnd()*6.283,r=3.4+rnd()*13,x=Math.cos(a)*r,z=Math.sin(a)*r-3;if(z>1.2||Math.hypot(x,z)<2.9)continue;const s=.18+rnd()*.75;surf.add(mesh(g,M(['#8c3a1b','#74301a','#9c4a24'][i%3],.95),[x,sy(x,z)+s*.15,z],[s*1.25,s,s]))}
 const vol=(x,z,s)=>{const pts=[[3.4,0],[2.3,.9],[1.4,2],[.75,2.9],[.5,2.75],[0,2.6]].map(p=>new THREE.Vector2(...p));const g=new THREE.LatheGeometry(new THREE.SplineCurve(pts).getPoints(30).map(p=>new THREE.Vector2(Math.max(0,p.x),p.y)),48),p=g.attributes.position;for(let j=0;j<p.count;j++){const X=p.getX(j),Y=p.getY(j),Z=p.getZ(j),k=1+.3*(fbm(X+5,Y,Z,3)-.5);p.setXYZ(j,X*k,Y,Z*k)}g.computeVertexNormals();const v=G(mesh(g,M('#6d2a18',1),[0,0,0],[1,1,1],false));const gl=glow('#ff6a1a',4.2,.9);gl.position.y=3;v.add(gl);v.position.set(x,-.6,z);v.scale.setScalar(s);surf.add(v)};vol(-5.2,-19,2);vol(7.5,-25,2.5);
 const s=sun('#ffdca0',2.7,[4,8,5]);surf.add(s,new THREE.HemisphereLight('#ffb060','#a33c12',1.25));const r=new THREE.DirectionalLight('#ff5a1a',2.2);r.position.set(-4,2,-7);surf.add(r)}
const ember=dust(150,12,8,10,.07,'#ffd08a',.9);surf.add(ember);
const puffs=Array.from({length:26},()=>{const p=puff('#ffb26a',1,0);surf.add(p);return p});
const smoke=Array.from({length:16},()=>{const p=puff('#5b5570',.5,0);hill.add(p);return p});
const steam=Array.from({length:12},()=>{const p=puff('#fff1dc',.5,0);surf.add(p);return p});
// ---------- ZAMAN
const LINES=[
 [.35,2.55,'D','Keşke tatil|hiç bitmese!'],
 [2.75,5.3,'P','O zaman seni|Venüs’e götüreyim!'],
 [7.0,8.7,'D','Neden Venüs?'],
 [9.1,11.0,'P','Çünkü orada|1 gün…'],
 [14.9,16.6,'D','…1 yıldan|uzun mu?!'],
 [18.7,20.6,'D','Süper! Hep|burada kalalım!'],
 [20.8,22.9,'P','Ama burası|465 derece!'],
 [23.05,24.4,'D','Gemi eriyor!'],
 [26.0,28.5,'D','Okulu özledim.']];
const SURE=29.4;
function seated(t){ship.hull.add(defne.root,piko.root);defne.root.position.set(-.44,-.14,.1);defne.root.rotation.set(0,.18,0);defne.root.scale.setScalar(.66);piko.root.position.set(.45,-.05,.02);piko.root.rotation.set(0,-.22,0);piko.root.scale.setScalar(.62);defne.helm.visible=false}
function sahne(t){
 let sc;const tD=talk(t,'D'),tP=talk(t,'P'),bD=blink(t,.4),bP=blink(t,1.7);
 defne.root.visible=piko.root.visible=true;defne.bun.scale.setScalar(1);ship.hull.scale.set(1,1,1);ship.dome.visible=ship.hl.visible=true;ship.hull.rotation.set(0,0,0);ship.root.visible=true;
 ship.L.forEach((l,i)=>l.material.color.set((Math.floor(t*6)+i)%3?'#ffe27a':'#ff6a5a'));
 const fk=1+.16*Math.sin(t*47)+.1*Math.sin(t*31);
 if(t<6){sc=hill;const pt=ss(2.7,3.2,t),sad=1-ss(2.7,3,t);
  put(hill,defne,-.68,0,0,.24);put(hill,piko,.78,.12,-.05,-.28);defne.helm.visible=false;
  const hop=t>3.9?Math.abs(Math.sin((t-3.9)*6.5))*.16*(1-ss(4.9,5.2,t)):0;defne.root.position.y=hop;
  defne.pose({look:lerp(.02,.42,ss(2.6,2.95,t))-ss(3.3,3.7,t)*.25,nod:lerp(-.02,-.3,ss(3.3,3.7,t)),tilt:sad*.1*Math.sin(t*2),talk:t>3.9&&t<5.5?.75:tD,blink:bD*(t<3.3),brow:lerp(.1,.9,ss(3.3,3.6,t)),browA:sad*.28,L:lerp(.3,2.5,ss(3.9,4.1,t)),Rr:lerp(.3,2.5,ss(3.9,4.1,t)),Lf:sad*.5,Rf:sad*.5,wide:1+.12*ss(3.3,3.6,t),sq:1+.03*Math.sin(t*4),mouth:'smile'});
  piko.pose({t,look:lerp(-.4,0,pt),nod:-.18*ss(3,3.4,t),talk:tP,blink:bP,eye:t>3.6?'h':'n',Rr:lerp(.35,2.75,back((t-2.9)/.4)),L:.5+.1*Math.sin(t*4),tilt:.05*Math.sin(t*3)});
  const k=ss(0,2.6,t),u=ss(2.9,4.2,t);at(mix(mix([.5,1.75,10.6],[0,1.65,8.6],k),[0,1.0,9.6],u),mix(mix([0,1.95,0],[0,1.75,0],k),[.15,2.75,0],u));
  const a=ss(3.1,3.8,t);star.scale.setScalar((.75+.9*a)*(1+.06*Math.sin(t*9)));star.position.set(lerp(3.2,4.2,u),lerp(13.5,20.5,u),-40);
  ship.root.visible=false;const q=ss(5.1,5.95,t);if(t>5.05){ship.root.visible=true;hill.add(ship.root);ship.root.position.set(.05,7.4-5.2*q,-1.2);ship.root.scale.setScalar(.95);ship.fl.scale.set(1,.7*fk,1)}
  anim(snow,t,-.7,.3);smoke.forEach(p=>p.material.opacity=0)}
 else if(t<16.9){sc=space;space.add(ship.root);seated(t);
  const a=ss(6,9,t),b=ss(8.9,10.4,t);
  ship.root.scale.setScalar(.92);ship.root.position.set(lerp(-.5,0,ss(6,7.4,t))+.06*Math.sin(t*2.1),lerp(-3.2,-.35,1-Math.pow(1-clamp((t-6)/1.3),3))+.09*Math.sin(t*2.7)-b*.55,0);
  ship.hull.rotation.set(.1+.03*Math.sin(t*2),.12*Math.sin(t*.9),-.1*Math.sin(t*1.6));ship.fl.scale.set(1,lerp(1.25,.55,b)*fk,1);
  streaks.visible=t<10.2;streaks.children.forEach((m,i)=>{m.position.y=((m.userData.y-t*16*(1-.0)-i)%20+20)%20-9;m.material.opacity=.55*(1-b)});
  const vr=lerp(1.1,4.1,Math.pow(a,2)*.35+b*.65);ven.scale.setScalar(vr);ven.position.set(lerp(2.2,.3,b),lerp(6.2,5.0,b),-12);ven.rotation.set(.25,-t*.07,.12);
  const wow=ss(14.8,15,t);
  defne.pose({look:lerp(.1,.45,ss(6.9,7.2,t))*(1-ss(10.6,10.9,t)),nod:-.05-.22*ss(10.8,11.2,t)*(1-wow),talk:tD,blink:bD,brow:.3+wow*.9,L:.5+2*wow,Rr:.5+2*wow,wide:1+.22*wow,sq:1+.02*Math.sin(t*5)});
  piko.pose({t,look:-.35*ss(8.9,9.2,t)*(1-ss(10.7,11,t)),talk:tP,blink:bP,eye:t>11.2?'h':'n',Rr:lerp(.4,2.4,ss(9.6,9.9,t)),L:.5,tilt:.06*Math.sin(t*3)});
  at(mix([.9,-.9,8.2],[0,.5,9.2],a),mix([0,.9,0],[0,1.35,0],a))}
 else if(t<25){sc=surf;const t0=16.9,ld=clamp((t-t0)/1.05),yy=7*Math.pow(1-ld,2);
  surf.add(ship.root);const melt=ss(22.3,24.9,t),thud=t>t0+1.05?Math.exp(-(t-t0-1.05)*6)*Math.sin((t-t0-1.05)*22)*.1:0;
  ship.root.position.set(.15,1.28+yy,-2.3);ship.root.scale.setScalar(1.02);ship.hull.scale.set(1+melt*.55-thud,1-melt*.68+thud,1+melt*.4-thud);ship.root.position.y-=melt*.78;ship.hull.rotation.z=melt*.2+.02*Math.sin(t*30)*(melt>0&&melt<1?1:0);
  ship.fl.scale.set(1,ld<1?fk:.001,1);ship.fl.visible=ld<1;
  const out=t>18.15;if(!out){seated(t);defne.pose({talk:.3,brow:.6,L:.5,Rr:.5});piko.pose({t,eye:'h'})}
  else{const j=clamp((t-18.15)/.55),hp=Math.sin(j*Math.PI)*.95+1.6*(1-Math.pow(j,2.2)),js=lerp(.7,1,ss(0,.6,j));put(surf,defne,lerp(-.2,-.72,j),hp+(t>18.7&&t<20.6?Math.abs(Math.sin((t-18.7)*7))*.2:0),lerp(-2.1,0,j),.18,js);put(surf,piko,lerp(.4,.78,j),hp+.1,lerp(-2.1,-.05,j),-.28,js);defne.helm.visible=true;
   const hot=ss(20.7,22.4,t),pan=ss(22.3,22.6,t);
   defne.pose({look:t>20.8?lerp(.4,-.15,pan)+(t>22.9?.55:0):0,nod:-.05,talk:t>23&&t<24.6?Math.max(tD,.55):tD,blink:bD*(1-pan),brow:.4+.9*pan,browA:.35*pan*(t>22.3),L:t>18.6&&t<20.7?2.5+.25*Math.sin(t*16):lerp(.35,2.3,pan)+.15*pan*Math.sin(t*26),Rr:t>18.6&&t<20.7?2.5-.25*Math.sin(t*16):lerp(.35,2.3,pan)+.15*pan*Math.cos(t*26),wide:1+.25*ss(21.4,21.7,t),sq:1+.02*Math.sin(t*6),mouth:t>20.9?'sad':'smile'});
   piko.pose({t,look:t<22.5?-.35:.2,talk:tP,blink:bP,eye:t>22.6?'x':'n',hot:hot,Rr:lerp(.4,1.6,ss(20.9,21.2,t))+.2*Math.sin(t*9),L:.6,tilt:.05*Math.sin(t*3)+(t>22.5?.05*Math.sin(t*35):0),lean:.12*hot*Math.sin(t*4)});
   steam.forEach((p,i)=>{const q=(t*.8+i/12)%1;p.position.set(.78+Math.sin(i*5)*.5,1.9+q*1.5,.1);p.scale.setScalar(.35+q*.8);p.material.opacity=.6*hot*(1-q)*ss(0,.15,q)})}
  if(!out)steam.forEach(p=>p.material.opacity=0);
  puffs.forEach((p,i)=>{const q=clamp((t-t0-.75-(i%4)*.05)/1.5),a=i/26*6.283;p.position.set(.15+Math.cos(a)*(1+q*3.2),.2+q*.7,-2.3+Math.sin(a)*(1+q*2.4));p.scale.setScalar(.6+q*2.2);p.material.opacity=q>0?.65*(1-q):0});
  const shk=(t>t0+1.0?Math.exp(-(t-t0-1)*5)*.12:0);const k=ss(18.1,19.2,t),z=ss(20.9,22.1,t),z2=ss(22.3,22.9,t);
  at(mix(mix(mix([.6,1.0,10.5],[0,1.7,9.4],k),[.2,1.75,9.3],z),[0,1.9,9.8],z2).map((v,i)=>i==1?v+shk*Math.sin(t*60):v),mix(mix([0,2.6,-1],[0,1.9,0],k),[.06,1.85,0],Math.max(z,z2)));anim(ember,t,.55,.35)}
 else{sc=hill;ship.root.visible=false;put(hill,defne,-.68,0,0,.12);put(hill,piko,.8,-.05,-.05,-.2);defne.helm.visible=false;
  const d=clamp((t-25)/.35);defne.root.position.y=(1-d*d)*3;piko.root.position.y=-.05+(1-d*d)*3.4;const im=t>25.35?Math.exp(-(t-25.35)*7)*Math.cos((t-25.35)*20)*.22:0;const turn=ss(27.5,27.85,t);
  defne.pose({look:-.02+.4*turn,talk:tD*.5,blink:Math.max(blink(t,1.0),t<25.9?0:.28),brow:-.3,browA:.1,L:.12,Rr:.12,mouth:'flat',sq:1-im,soot:true});
  piko.pose({t:t*.6,look:-.35*turn,eye:'x',hot:.12,Rr:.15,L:.15,tilt:.12,lean:.06*Math.sin(t*2.2)});
  star.scale.setScalar(.8+.05*Math.sin(t*9));star.position.set(3.2,13.5,-40);
  at(mix([0,1.65,9.0],[.05,1.7,8.5],ss(25.4,28.6,t)).map((v,i)=>i==1&&t>25.35?v+Math.exp(-(t-25.35)*6)*.1*Math.sin(t*60):v),[0,1.72,0]);
  smoke.forEach((p,i)=>{const q=(t*.5+i/16)%1,s=i%2;p.position.set((s?.8:-.62)+Math.sin(q*5+i)*.14,(s?2.2:2.35)+q*1.5,-.1);p.scale.setScalar(.25+q*.65);p.material.opacity=.7*(1-q)*ss(0,.12,q)*ss(25.4,25.8,t)});anim(snow,t,-.7,.3)}
 return sc}
function bar(y,label,val,max,col,k,kv){if(k<=0)return;g.save();g.globalAlpha=clamp(k);g.translate((1-back(k))*-160,0);g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=22;g.textBaseline='middle';g.textAlign='left';g.font='800 66px Pop';g.fillStyle='#fff';g.fillText(label,90,y);g.shadowBlur=0;
 g.fillStyle='rgba(255,255,255,.2)';g.beginPath();g.roundRect(90,y+52,900,92,46);g.fill();g.fillStyle=col;g.beginPath();g.roundRect(90,y+52,Math.max(92,900*val/max*kv),92,46);g.fill();g.fillStyle='#1c1444';g.font='800 58px Pop';g.textAlign='right';if(kv>.62)g.fillText(Math.round(val*kv)+' Dünya günü',90+900*val/max*kv-36,y+101);g.restore()}
function ustYazi(t){
 if(t>11&&t<14.9){const o=1-ss(14.65,14.85,t);g.save();g.globalAlpha=o*ss(11,11.25,t);g.fillStyle='rgba(20,10,60,.78)';g.beginPath();g.roundRect(44,210,992,480,64);g.fill();bar(290,'Venüs’te 1 gün',243,250,'#ffd23e',clamp((t-11.1)/.35)*o,ss(11.3,12.3,t));bar(520,'Venüs’te 1 yıl',225,250,'#ff7fb4',clamp((t-12.7)/.35)*o,ss(12.9,13.8,t));g.restore()}
 if(t>20.9&&t<25){const k=back((t-20.9)/.35),q=ss(21,22.3,t),o=1-ss(24.6,24.8,t),x=930,y0=250,h=420;g.save();g.globalAlpha=o;g.translate(x,y0+h/2);g.scale(k,k);g.translate(-x,-y0-h/2);if(t>22.3)g.translate(Math.sin(t*70)*4,0);
 g.shadowColor='rgba(40,0,0,.4)';g.shadowBlur=26;g.fillStyle='#fff';g.beginPath();g.roundRect(x-38,y0-h*.0,76,h,38);g.fill();g.beginPath();g.arc(x,y0+h+20,66,0,7);g.fill();g.shadowBlur=0;
 g.fillStyle='#ffe0d6';g.beginPath();g.roundRect(x-20,y0+20,40,h-20,20);g.fill();g.fillStyle='#ff3324';g.beginPath();g.arc(x,y0+h+20,48,0,7);g.fill();const hh=(h-10)*lerp(.08,.96,q);g.beginPath();g.roundRect(x-20,y0+h+10-hh,40,hh,20);g.fill();
 g.font='800 84px Pop';g.textAlign='right';g.textBaseline='middle';g.lineWidth=16;g.lineJoin='round';g.strokeStyle='#5a1206';const tx=Math.round(lerp(20,465,q))+'°C';if(t>22.9){g.strokeText(tx,x-62,y0+60);g.fillStyle='#fff';g.fillText(tx,x-62,y0+60)}g.restore()}
}
const GECIS=[[5.75,6,6.3],[16.65,16.9,17.15],[24.75,24.97,25.1]];
function kapanisTemizle(){smoke.forEach(p=>p.material.opacity=0)}
