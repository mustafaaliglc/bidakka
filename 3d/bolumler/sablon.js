// SABLON: kopyala, adini degistir, sahneleri kendi hikayene gore yaz.
// 1) Bu bolume ozel nesneler ve mekanlar
const oda=new THREE.Scene();oda.environment=env;oda.environmentIntensity=.35;
oda.add(sky([[0,'#12205e'],[.45,'#4f7be0'],[.5,'#ffe3b8'],[1,'#ffe3b8']]),ground(60,40,()=>0,M('#7cc76c',.95)));
oda.add(sun('#ffe6c4',2.6,[5,8,7]),new THREE.HemisphereLight('#cfe0ff','#ffd0a0',1.1));
const top3=mesh(sph(.5),M('#ff4f6a',.35),[0,3.6,-.5]);oda.add(top3);
// 2) Replikler: [baslangic, bitis, 'D' (Defne) | 'P' (Piko), 'satir1|satir2', istege bagli buyukluk]
const LINES=[
 [.4,2.2,'D','Bu ne böyle?'],
 [2.9,4.8,'P','Bir şablon!']];
const SURE=5.2; // hikayenin suresi; 2.4 sn abone kapanisi kendiliginden eklenir
// 3) Her an icin sahneyi kur ve SAHNEYI DONDUR
function sahne(t){
 const tD=talk(t,'D'),tP=talk(t,'P'),bD=blink(t,.4),bP=blink(t,1.7);defne.helm.visible=false;star.visible=false;
 if(t<2.6){put(hill,defne,-.78,0,0,.25);put(hill,piko,.85,.1,0,-.28);
  defne.pose({look:.3,talk:tD,blink:bD,brow:.5,Rr:lerp(.3,2.2,back((t-.4)/.4))});piko.pose({t,talk:tP,blink:bP,look:-.3});
  at(mix([.6,2,10.8],[0,1.9,9.2],ss(0,2.4,t)),[.03,2.1,0]);anim(snow,t,-.7,.3);return hill}
 put(oda,defne,-.78,0,0,.25);put(oda,piko,.85,.1,0,-.28);
 defne.pose({look:0,nod:-.2,talk:tD,blink:bD,brow:.8,L:2.3,Rr:2.3,wide:1.15});piko.pose({t,talk:tP,blink:bP,eye:'h',Rr:2.3});
 top3.position.y=3.5+.2*Math.sin(t*4);at([0,2.1,10],[.03,2.3,0]);return oda}
// 4) Ekran yazilari (panel / big) ve parlama gecisleri [basla, tepe, bit]
function ustYazi(t){panel(t,2.8,5,170,230,()=>{g.fillStyle='#ffd23e';g.font='800 96px Pop';g.fillText('Örnek panel',W/2,290)})}
const GECIS=[[2.35,2.6,2.85]];
// 5) Istege bagli: kapanista gorunmemesi gerekenleri gizle
function kapanisTemizle(){}
