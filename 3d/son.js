// ---------- CIKTI (bolumden sonra yuklenir)
const ABONE=2.4;
function frame(t){abBtn.visible=false;const kap=t>=SURE;if(kap&&typeof kapanisTemizle==='function')kapanisTemizle();const sc=kap?abone(t-SURE,t):sahne(t);R.render(sc,cam);g.globalAlpha=1;g.drawImage(R.domElement,0,0);
 const v=g.createRadialGradient(W/2,H*.5,H*.34,W/2,H*.5,H*.66);v.addColorStop(0,'rgba(5,0,30,0)');v.addColorStop(1,'rgba(5,0,30,.4)');g.fillStyle=v;g.fillRect(0,0,W,H);
 if(kap){const k=back((t-SURE-.35)/.35);if(k>.01){g.save();g.translate(W/2,250);g.scale(k,k);big('Her gün yeni video!',0,0,84,'#ffd23e');g.restore()}}
 else{ustYazi(t);for(const l of LINES)if(t>=l[0]&&t<l[1])bubble(l,t)}
 for(const [a,b,c] of [...GECIS,[SURE-.2,SURE,SURE+.25]]){const k=ss(a,b,t)*(1-ss(b,c,t));if(k>0){g.fillStyle=`rgba(255,246,228,${k})`;g.fillRect(0,0,W,H)}}}
window.shot=(t,q=.95)=>{frame(t);return out.toDataURL('image/jpeg',q)};window.SURE=SURE+ABONE;window.ready=true;
