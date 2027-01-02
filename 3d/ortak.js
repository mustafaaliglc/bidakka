// ---------- ORTAK (bolumden once yuklenir)
const txt=(w,h,bg,fn)=>tex(w,h,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.textAlign='center';g.textBaseline='middle';fn(g,w,h)});
const talk=(t,w)=>{for(const l of LINES)if(l[2]==w&&t>l[0]+.1&&t<Math.min(l[1]-.25,l[0]+.35+l[3].length*.07)){const x=(t-l[0])*15;return clamp(.15+.85*Math.abs(Math.sin(x*.62)*Math.cos(x*.23+.4)))}return 0};
const blink=(t,o)=>{const x=(t+o)%2.7;return x<.16?Math.sin(x/.16*Math.PI):0};
const cam=new THREE.PerspectiveCamera(35,W/H,.1,300);const at=(p,l)=>{cam.position.set(...p);cam.lookAt(...l)};
const put=(sc,c,x,y,z,ry,s=1)=>{sc.add(c.root);c.root.position.set(x,y,z);c.root.rotation.set(0,ry,0);c.root.scale.setScalar(s);c.root.visible=true};
const mix=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k));
const anim=(o,t,v,sw)=>{const p=o.geometry.attributes.position,q=o.userData.p0,b=o.userData.by;for(let i=0;i<p.count;i++){let y=(q[i*3+1]+t*v*(.7+.6*hash(i,1,2)))%b;if(y<0)y+=b;p.setXYZ(i,q[i*3]+Math.sin(t*1.3+i)*sw,y,q[i*3+2])}p.needsUpdate=true};
const hand=(c,side)=>{const v=new THREE.Vector3(0,c===defne?-.52:-.44,.1);c.root.updateWorldMatrix(true,true);(side<0?c.aL:c.aR).localToWorld(v);return v};
// ---------- 2D
const out=document.createElement('canvas');out.width=W;out.height=H;const g=out.getContext('2d');document.body.append(out);
const prj=(o,x,y,z)=>{const v=new THREE.Vector3(x,y,z);o.localToWorld(v);v.project(cam);return[(v.x+1)*W/2,(1-v.y)*H/2]};
const head2=c=>prj(c.head,0,c===defne?1.02:.9,0);
function bubble(l,t){const k=back((t-l[0])/.28)*(1-ss(l[1]-.12,l[1],t));if(k<=.01)return;const c=l[2]=='D'?defne:piko,[hx,hy]=head2(c),ln=l[3].split('|'),big=l[4]||1,fs=78*big,lh=100*big;g.font=`800 ${fs}px Pop`;const w=Math.max(...ln.map(s=>g.measureText(s).width))+110,h=ln.length*lh+64;
 const cx=clamp(hx,w/2+54,W-w/2-54),by=clamp(hy-64,h+150,H*.62),tx=clamp(hx,cx-w/2+90,cx+w/2-90);
 g.save();g.translate(tx,by+50);g.scale(k,k);g.translate(-tx,-by-50);g.shadowColor='rgba(10,5,40,.35)';g.shadowBlur=34;g.shadowOffsetY=12;g.fillStyle=l[2]=='D'?'#fff':'#ffd23e';g.beginPath();g.roundRect(cx-w/2,by-h,w,h,62);g.fill();g.shadowColor='transparent';g.beginPath();g.moveTo(tx-38,by-12);g.lineTo(tx-34,by-2);g.quadraticCurveTo(tx-8,by+18,tx+4,by+52);g.quadraticCurveTo(tx+16,by+18,tx+36,by-2);g.lineTo(tx+40,by-12);g.fill();g.fillStyle='#1c1444';g.textAlign='center';g.textBaseline='middle';ln.forEach((s,i)=>g.fillText(s,cx,by-h+32+lh/2+i*lh+4));g.restore()}
const big=(s,x,y,fs,c='#fff',st='#1c1444',lw=.2)=>{g.font=`800 ${fs}px Pop`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=fs*lw;g.strokeStyle=st;g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)};
function panel(t,a,b,y,h,fn){if(t<a||t>b)return;const k=back((t-a)/.35),o=1-ss(b-.2,b,t);g.save();g.globalAlpha=clamp((t-a)/.15)*o;g.translate(W/2,y+h/2);g.scale(k,k);g.translate(-W/2,-y-h/2);g.shadowColor='rgba(10,5,40,.35)';g.shadowBlur=34;g.shadowOffsetY=12;g.fillStyle='rgba(28,20,68,.9)';g.beginPath();g.roundRect(70,y,W-140,h,62);g.fill();g.shadowColor='transparent';g.textAlign='center';g.textBaseline='middle';fn();g.restore()}

// Kapanis: k = kapanisin basindan gecen saniye (0-2.4)
const abBtnT=txt(1000,300,'#ff2f3f',(g,w,h)=>{g.fillStyle='#fff';g.font='800 150px Pop';g.fillText('ABONE OL',w/2,h/2+10)});
const abBtn=G(mesh(new RoundedBoxGeometry(3,.95,.4,6,.16),M('#ff2f3f',.4)),new THREE.Mesh(new THREE.PlaneGeometry(2.7,.75),new THREE.MeshBasicMaterial({map:abBtnT,toneMapped:false})));abBtn.children[1].position.z=.205;hill.add(abBtn);abBtn.visible=false;
function abone(k,t){abBtn.visible=true;put(hill,defne,-.78,0,0,.2);put(hill,piko,.85,.1,0,-.22);const hop=Math.abs(Math.sin(k*6.5))*.22;defne.root.position.y=hop;piko.root.position.y=.1+Math.abs(Math.sin(k*6.5+1))*.2;
 defne.helm.visible=false;defne.pose({talk:.7+.3*Math.abs(Math.sin(k*9)),brow:.8,L:2.5+.25*Math.sin(k*14),Rr:2.5-.25*Math.sin(k*14),wide:1.1,sq:1+.04*Math.sin(k*13)});piko.pose({t,eye:'h',L:2.3+.2*Math.sin(k*12),Rr:2.3-.2*Math.sin(k*12),talk:.5});
 const p=back(k/.4)*(1-.1*Math.exp(-Math.pow((k-1.1)/.09,2)));abBtn.scale.setScalar(Math.max(.001,p));abBtn.position.set(.03,3.95+.05*Math.sin(k*4),.3);abBtn.rotation.set(-.05,.12*Math.sin(k*2.2),.03*Math.sin(k*5));
 star.visible=false;anim(snow,t,-.7,.3);at([0,2.2,10.4-.5*ss(0,2.4,k)],[.03,2.55,0]);return hill}
