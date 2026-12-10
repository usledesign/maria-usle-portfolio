(()=>{
const kc=document.getElementById('koi'),rc=document.getElementById('rain'),kx=kc.getContext('2d'),rx=rc.getContext('2d');
// los koi profundos se pintan sin filtro en un lienzo aparte y se vuelcan una sola vez con el filtro (un filtro por figura desenfocaba el lienzo entero en cada fill)
const dc=document.createElement('canvas'),dx=dc.getContext('2d');let dr=null;
let VW,VH,cw,ch,b1,b2,koi=[];const KS=.5,CELL=6;
const PAL=[['#fff4e6','#fff4e6','#d0508c','#d0508c','#fff4e6','#d0508c','#d0508c','#fff4e6','#d0508c','#fff4e6','#fff4e6','#d0508c','#fff4e6'],
 ['#d0508c','#d0508c','#fff4e6','#fff4e6','#d0508c','#d0508c','#fff4e6','#d0508c','#d0508c','#fff4e6','#d0508c','#fff4e6','#fff4e6'],
 ['#fff4e6','#fff4e6','#fff4e6','#d0508c','#fff4e6','#fff4e6','#d0508c','#fff4e6','#fff4e6','#fff4e6','#fff4e6','#fff4e6','#fff4e6']];
function mk(i){const K=cfg().koi,n=12,len=rango(K.largo),x=Math.random()*VW*KS,y=(()=>{const b=window.__band();return(b[0]+Math.random()*(b[1]-b[0]))*KS})(),a=Math.random()*6.28;
 const dp=K.profundos.includes(i),k={deep:dp,n,len:len*(dp?.72:1),seg:len*(dp?.72:1)/n,a,sp:rango(K.velocidad)*(dp?.8:1),tw:Math.random()*20,col:PAL[i%PAL.length],pts:[]};
 for(let j=0;j<=n;j++)k.pts.push({x:x-Math.cos(a)*k.seg*j,y:y-Math.sin(a)*k.seg*j});return k}
function size(){VW=innerWidth;VH=innerHeight;kc.width=dc.width=VW*KS;kc.height=dc.height=VH*KS;dr=null;cw=Math.ceil(VW/CELL)+2;ch=Math.ceil(VH/CELL)+2;rc.width=VW;rc.height=VH;b1=new Float32Array(cw*ch);b2=new Float32Array(cw*ch);koi=[...Array(cfg().koi.cantidad).keys()].map(mk)}
function poke(x,y,r,a){const cx=x/CELL|0,cy=y/CELL|0;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const X=cx+i,Y=cy+j;if(X<1||Y<1||X>=cw-1||Y>=ch-1)continue;const d=Math.hypot(i,j);if(d<=r)b1[Y*cw+X]+=a*(1-d/(r+1))}}
window.__pond={poke};
let lpx=-99,lpy=-99,lpt=0;addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const n=performance.now();if(n-lpt<45)return;if(Math.hypot(e.clientX-lpx,e.clientY-lpy)<16)return;lpx=e.clientX;lpy=e.clientY;lpt=n;poke(e.clientX,e.clientY,1,12)},{passive:true});

function stepKoi(k,dt,T){const h=k.pts[0],W=VW*KS,H=VH*KS,m=k.len*1.1;
 k.a+=(Math.sin(T*.21+k.tw)+Math.sin(T*.37+k.tw*1.7)*.6)*.45*dt;
 if(h.x<m||h.x>W-m||h.y<m||h.y>H-m){let d=Math.atan2(H*.7-h.y,W/2-h.x)-k.a;d=Math.atan2(Math.sin(d),Math.cos(d));k.a+=d*dt*1.3}
 else{const bd=window.__band(),y0=bd[0]*KS,y1=bd[1]*KS,mid=(y0+y1)/2;if(y1>0&&y0<H&&(h.y<y0||h.y>y1)){const u=Math.min(1,Math.abs(h.y-mid)/(H*.25));let d=Math.atan2(mid-h.y,(W/2-h.x)*.25+Math.cos(k.a)*60)-k.a;d=Math.atan2(Math.sin(d),Math.cos(d));k.a+=d*dt*(1.2+u*2.6)}else{let d=(Math.cos(k.a)>=0?0:Math.PI)-k.a;d=Math.atan2(Math.sin(d),Math.cos(d));k.a+=d*dt*.35}}
 h.x+=Math.cos(k.a)*k.sp*dt;h.y+=Math.sin(k.a)*k.sp*dt;
 for(let i=1;i<=k.n;i++){const p=k.pts[i],q=k.pts[i-1];let dx=p.x-q.x,dy=p.y-q.y;const l=Math.hypot(dx,dy)||1;p.x=q.x+dx/l*k.seg;p.y=q.y+dy/l*k.seg}}
function drawKoi(kx,k,T){const n=k.n,GA=k.deep?.65:1;
 // tail fin
 const e=k.pts[n],e2=k.pts[n-1];let dx=e.x-e2.x,dy=e.y-e2.y;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const w=Math.sin(T*3.2-n*.55+1)*.55,c=Math.cos(w),s=Math.sin(w),tx=dx*c-dy*s,ty=dx*s+dy*c,px=-ty,py=tx,L=k.len*.3;
 kx.fillStyle=k.col[n-1];kx.globalAlpha=.75*GA;kx.beginPath();kx.moveTo(e.x,e.y);kx.quadraticCurveTo(e.x+tx*L*.6+px*L*.5,e.y+ty*L*.6+py*L*.5,e.x+tx*L+px*L*.35,e.y+ty*L+py*L*.35);kx.quadraticCurveTo(e.x+tx*L*.55,e.y+ty*L*.55,e.x+tx*L-px*L*.35,e.y+ty*L-py*L*.35);kx.quadraticCurveTo(e.x+tx*L*.6-px*L*.5,e.y+ty*L*.6-py*L*.5,e.x,e.y);kx.fill();kx.globalAlpha=GA;
 for(let i=n;i>=0;i--){const p=k.pts[i],q=k.pts[Math.max(0,i-1)],r=k.pts[Math.min(n,i+1)];let ax=q.x-r.x,ay=q.y-r.y;const al=Math.hypot(ax,ay)||1;ax/=al;ay/=al;
  const t=i/n,off=Math.sin(T*3.2-i*.55)*k.seg*.3*t,x=p.x-ay*off,y=p.y+ax*off,rad=k.len*(.085*(1-Math.pow(t,1.5))+.012)*(i<2?.7+.15*i:1);
  if(i==2){kx.fillStyle='#fff4e6';kx.globalAlpha=.55*GA;for(const sd of[-1,1]){kx.beginPath();kx.ellipse(x-ay*sd*rad*1.5,y+ax*sd*rad*1.5,rad*1.25,rad*.42,Math.atan2(ay,ax)+sd*.75,0,7);kx.fill()}kx.globalAlpha=GA}
  kx.fillStyle=k.col[i];kx.beginPath();kx.arc(x,y,rad,0,7);kx.fill()}kx.globalAlpha=1}
// profundos debajo, con brightness(.75) blur(1.2px) aplicado una vez al grupo y solo en el rectángulo que ocupan; encima, los normales
function renderKoi(T){const deep=koi.filter(k=>k.deep);
 if(deep.length){if(dr)dx.clearRect(dr[0],dr[1],dr[2],dr[3]);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  deep.forEach(k=>{drawKoi(dx,k,T);const m=k.len*.5+6;for(const p of k.pts){x0=Math.min(x0,p.x-m);y0=Math.min(y0,p.y-m);x1=Math.max(x1,p.x+m);y1=Math.max(y1,p.y+m)}});
  x0=Math.max(0,Math.floor(x0));y0=Math.max(0,Math.floor(y0));x1=Math.min(dc.width,Math.ceil(x1));y1=Math.min(dc.height,Math.ceil(y1));
  dr=[0,0,dc.width,dc.height];if(x1>x0&&y1>y0){dr=[x0,y0,x1-x0,y1-y0];kx.filter='brightness(.75) blur(1.2px)';kx.drawImage(dc,x0,y0,x1-x0,y1-y0,x0,y0,x1-x0,y1-y0);kx.filter='none'}}
 koi.forEach(k=>{if(!k.deep)drawKoi(kx,k,T)})}
let drops=[];let nextDrop=cfg().lluvia.primeraGota,last=0,lk=0,hidden=false,rainOn=false;document.addEventListener('visibilitychange',()=>hidden=document.hidden);
const __RS=window.__glass.sprite(9);function rainFrame(now){if(now>nextDrop){const x=Math.random()*VW,y=Math.random()*VH;poke(x,y,1,18);drops.push({x,y,t:now});nextDrop=now+rango(cfg().lluvia.cada);if(Math.random()<.35)setTimeout(()=>poke(x+(Math.random()-.5)*90,y+(Math.random()-.5)*90,1,12),320)}
 for(let y=1;y<ch-1;y++)for(let x=1;x<cw-1;x++){const i=y*cw+x;b2[i]=((b1[i-1]+b1[i+1]+b1[i-cw]+b1[i+cw])*.5-b2[i])*.988}
 const tmp=b1;b1=b2;b2=tmp;
 // primero las celdas que se ven (v ≥ 1.5); sin celdas ni gotas, y sin nada pintado del fotograma anterior, el lienzo no se toca
 const cells=[];for(let y=2;y<ch-2;y+=2)for(let x=2;x<cw-2;x+=2){const i=y*cw+x,v=Math.abs((b1[i-1]-b1[i+1])+(b1[i-cw]-b1[i+cw]));if(v>=1.5)cells.push(x,y,v)}
 drops=drops.filter(d=>now-d.t<420);if(!cells.length&&!drops.length&&!rainOn)return;rainOn=cells.length>0||drops.length>0;
 rx.clearRect(0,0,VW,VH);rx.textAlign='center';rx.textBaseline='middle';
 for(let j=0;j<cells.length;j+=3){const x=cells[j],y=cells[j+1],v=cells[j+2];
  const al=Math.min(.55,.1+v/40),S=v<4?5:v<10?7:9;rx.globalAlpha=al;if(v>9){rx.fillStyle='rgba(214,96,150,.6)';rx.fillRect(x*CELL-S/2,y*CELL-S/2,S,S)}rx.drawImage(__RS,x*CELL-S/2,y*CELL-S/2,S,S)}rx.globalAlpha=1;for(const d of drops){const k=(now-d.t)/420;rx.fillStyle=`rgba(238,242,232,${(.75*(1-k)).toFixed(2)})`;rx.font='600 '+(9+k*6|0)+'px "Geist",sans-serif';rx.fillText(k<.35?'•':k<.7?'o':'○',d.x,d.y)}}
let T0=performance.now(),lt=performance.now();
function koiSep(dt){for(let a=0;a<koi.length;a++)for(let b=a+1;b<koi.length;b++){const A=koi[a],B=koi[b],L=Math.max(A.len,B.len),R=L*.2,Rs=L*.95;
  for(const [F,O] of [[A,B],[B,A]]){const h=F.pts[0];let best=1e9,bp=null;for(const q of O.pts){const d=Math.hypot(q.x-h.x,q.y-h.y);if(d<best){best=d;bp=q}}
   if(best<Rs){const ax=Math.cos(F.a),ay=Math.sin(F.a),vx=bp.x-h.x,vy=bp.y-h.y;if(ax*vx+ay*vy>0){const cr=ax*vy-ay*vx;F.a+=(cr>0?-1:1)*dt*5.5*(1-best/Rs)}}}
  for(const p of A.pts)for(const q of B.pts){let dx=q.x-p.x,dy=q.y-p.y;const d=Math.hypot(dx,dy)||1;if(d<R){const m=(R-d)*.5;dx/=d;dy/=d;p.x-=dx*m;p.y-=dy*m;q.x+=dx*m;q.y+=dy*m}}}}
function koiFrame(now){const dt=Math.min(.1,(now-lt)/1000),T=(now-T0)/1000;lt=now;kx.clearRect(0,0,kc.width,kc.height);koi.forEach(k=>stepKoi(k,dt,T));koiSep(dt);renderKoi(T);asciiDraw()}
function loop(now){requestAnimationFrame(loop);if(hidden)return;const T=(now-T0)/1000;
 if(now-last>=1000/cfg().koi.fps-4){ // margen: a 60 Hz dos fotogramas son 33,3 ms justos y sin él se saltaba a 50 ms
 last=now;if(kop>.01)koiFrame(now);rainFrame(now)}}
const heroEl=document.querySelector('.hero'),shade=document.getElementById('shade');let kop=1;
const fade=()=>{const hh=heroEl.offsetHeight||innerHeight;kop=Math.max(0,Math.min(1,1-(scrollY-hh*.25)/(hh*.45)));
 shade.style.opacity=Math.max(0,Math.min(1,(scrollY-hh*.35)/(hh*.55))).toFixed(2)};addEventListener('scroll',fade,{passive:true});addEventListener('resize',fade);fade();
// visibilidad de los peces (1 arriba del todo -> 0 al bajar); los nenúfares usan la misma curva
window.__kop=()=>{const hh=heroEl.offsetHeight||innerHeight;return Math.max(0,Math.min(1,1-(scrollY-hh*.25)/(hh*.45)))}; // calculada al momento: no depende del orden de los listeners de scroll

const ac=document.getElementById('ascii'),ax=ac.getContext('2d'),oc=document.createElement('canvas'),ox=oc.getContext('2d',{willReadFrequently:true});const CS=cfg().koi.celda;let acols,arows,af=0;
function asciiSize(){ac.width=VW;ac.height=VH;acols=Math.ceil(VW/CS);arows=Math.ceil(VH/CS);oc.width=acols;oc.height=arows}
function asciiDraw(){if(++af%2)return;if(!acols)asciiSize();ox.clearRect(0,0,acols,arows);ox.imageSmoothingEnabled=true;ox.filter='blur(.4px)';ox.drawImage(kc,0,0,acols,arows);ox.filter='none';const d=ox.getImageData(0,0,acols,arows).data;ax.clearRect(0,0,VW,VH);window.__glass.draw(ax,oc,d,acols,arows,CS,1,14)}
const fade2=()=>{ac.style.opacity=(1*kop).toFixed(2);ac.style.visibility=kop<.01?'hidden':'visible'};addEventListener('scroll',fade2,{passive:true});fade2();addEventListener('resize',()=>{asciiSize()});
size();addEventListener('resize',()=>{size();if(RM)renderKoi(0)});
if(RM)renderKoi(0);else requestAnimationFrame(loop);
})();
