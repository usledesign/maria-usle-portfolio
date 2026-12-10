(()=>{
const kc=document.getElementById('koi'),sc=document.createElement('canvas'),rc=document.getElementById('rain'),kx=kc.getContext('2d'),sx=sc.getContext('2d'),rx=rc.getContext('2d');
let VW,VH,cw,ch,b1,b2,img,koi=[];const KS=.5,CELL=6;
const PAL=[['#fff4e6','#fff4e6','#d0508c','#d0508c','#fff4e6','#d0508c','#d0508c','#fff4e6','#d0508c','#fff4e6','#fff4e6','#d0508c','#fff4e6'],
 ['#d0508c','#d0508c','#fff4e6','#fff4e6','#d0508c','#d0508c','#fff4e6','#d0508c','#d0508c','#fff4e6','#d0508c','#fff4e6','#fff4e6'],
 ['#fff4e6','#fff4e6','#fff4e6','#d0508c','#fff4e6','#fff4e6','#d0508c','#fff4e6','#fff4e6','#fff4e6','#fff4e6','#fff4e6','#fff4e6']];
function mk(i){const K=cfg().koi,n=12,len=rango(K.largo),x=Math.random()*VW*KS,y=(()=>{const b=window.__band();return(b[0]+Math.random()*(b[1]-b[0]))*KS})(),a=Math.random()*6.28;
 const dp=K.profundos.includes(i),k={deep:dp,n,len:len*(dp?.72:1),seg:len*(dp?.72:1)/n,a,sp:rango(K.velocidad)*(dp?.8:1),tw:Math.random()*20,col:PAL[i%PAL.length],pts:[]};
 for(let j=0;j<=n;j++)k.pts.push({x:x-Math.cos(a)*k.seg*j,y:y-Math.sin(a)*k.seg*j});return k}
function size(){VW=innerWidth;VH=innerHeight;kc.width=VW*KS;kc.height=VH*KS;sc.width=VW;sc.height=VH;cw=Math.ceil(VW/CELL)+2;ch=Math.ceil(VH/CELL)+2;rc.width=VW;rc.height=VH;b1=new Float32Array(cw*ch);b2=new Float32Array(cw*ch);img=rx.createImageData(cw,ch);koi=[...Array(cfg().koi.cantidad).keys()].map(mk)}
function poke(x,y,r,a){const cx=x/CELL|0,cy=y/CELL|0;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const X=cx+i,Y=cy+j;if(X<1||Y<1||X>=cw-1||Y>=ch-1)continue;const d=Math.hypot(i,j);if(d<=r)b1[Y*cw+X]+=a*(1-d/(r+1))}}
window.__pond={poke};window.__koi=()=>koi;
let lpx=-99,lpy=-99,lpt=0;addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const n=performance.now();if(n-lpt<45)return;if(Math.hypot(e.clientX-lpx,e.clientY-lpy)<16)return;lpx=e.clientX;lpy=e.clientY;lpt=n;poke(e.clientX,e.clientY,1,12)},{passive:true});

function stepKoi(k,dt,T){const h=k.pts[0],W=VW*KS,H=VH*KS,m=k.len*1.1;
 k.a+=(Math.sin(T*.21+k.tw)+Math.sin(T*.37+k.tw*1.7)*.6)*.45*dt;
 if(h.x<m||h.x>W-m||h.y<m||h.y>H-m){let d=Math.atan2(H*.7-h.y,W/2-h.x)-k.a;d=Math.atan2(Math.sin(d),Math.cos(d));k.a+=d*dt*1.3}
 else{const bd=window.__band(),y0=bd[0]*KS,y1=bd[1]*KS,mid=(y0+y1)/2;if(y1>0&&y0<H&&(h.y<y0||h.y>y1)){const u=Math.min(1,Math.abs(h.y-mid)/(H*.25));let d=Math.atan2(mid-h.y,(W/2-h.x)*.25+Math.cos(k.a)*60)-k.a;d=Math.atan2(Math.sin(d),Math.cos(d));k.a+=d*dt*(1.2+u*2.6)}else{let d=(Math.cos(k.a)>=0?0:Math.PI)-k.a;d=Math.atan2(Math.sin(d),Math.cos(d));k.a+=d*dt*.35}}
 h.x+=Math.cos(k.a)*k.sp*dt;h.y+=Math.sin(k.a)*k.sp*dt;
 for(let i=1;i<=k.n;i++){const p=k.pts[i],q=k.pts[i-1];let dx=p.x-q.x,dy=p.y-q.y;const l=Math.hypot(dx,dy)||1;p.x=q.x+dx/l*k.seg;p.y=q.y+dy/l*k.seg}}
function drawKoi(k,T){const n=k.n,GA=k.deep?.65:1;kx.filter=k.deep?'brightness(.75) blur(1.2px)':'none';
 // tail fin
 const e=k.pts[n],e2=k.pts[n-1];let dx=e.x-e2.x,dy=e.y-e2.y;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const w=Math.sin(T*3.2-n*.55+1)*.55,c=Math.cos(w),s=Math.sin(w),tx=dx*c-dy*s,ty=dx*s+dy*c,px=-ty,py=tx,L=k.len*.3;
 kx.fillStyle=k.col[n-1];kx.globalAlpha=.75*GA;kx.beginPath();kx.moveTo(e.x,e.y);kx.quadraticCurveTo(e.x+tx*L*.6+px*L*.5,e.y+ty*L*.6+py*L*.5,e.x+tx*L+px*L*.35,e.y+ty*L+py*L*.35);kx.quadraticCurveTo(e.x+tx*L*.55,e.y+ty*L*.55,e.x+tx*L-px*L*.35,e.y+ty*L-py*L*.35);kx.quadraticCurveTo(e.x+tx*L*.6-px*L*.5,e.y+ty*L*.6-py*L*.5,e.x,e.y);kx.fill();kx.globalAlpha=GA;
 for(let i=n;i>=0;i--){const p=k.pts[i],q=k.pts[Math.max(0,i-1)],r=k.pts[Math.min(n,i+1)];let ax=q.x-r.x,ay=q.y-r.y;const al=Math.hypot(ax,ay)||1;ax/=al;ay/=al;
  const t=i/n,off=Math.sin(T*3.2-i*.55)*k.seg*.3*t,x=p.x-ay*off,y=p.y+ax*off,rad=k.len*(.085*(1-Math.pow(t,1.5))+.012)*(i<2?.7+.15*i:1);
  if(i==2){kx.fillStyle='#fff4e6';kx.globalAlpha=.55*GA;for(const sd of[-1,1]){kx.beginPath();kx.ellipse(x-ay*sd*rad*1.5,y+ax*sd*rad*1.5,rad*1.25,rad*.42,Math.atan2(ay,ax)+sd*.75,0,7);kx.fill()}kx.globalAlpha=GA}
  kx.fillStyle=k.col[i];kx.beginPath();kx.arc(x,y,rad,0,7);kx.fill()}kx.filter='none';kx.globalAlpha=1}
function pad(x,y,r,rot,nt){sx.save();sx.translate(x,y);sx.rotate(rot);sx.shadowColor='rgba(0,0,0,.5)';sx.shadowBlur=16;sx.shadowOffsetY=7;
 const g=sx.createRadialGradient(-r*.25,-r*.25,r*.1,0,0,r);g.addColorStop(0,'#4f9a58');g.addColorStop(1,'#1b4f31');sx.fillStyle=g;sx.beginPath();sx.moveTo(0,0);sx.arc(0,0,r,nt+.26,nt-.26+Math.PI*2);sx.closePath();sx.fill();
 sx.shadowColor='transparent';sx.strokeStyle='rgba(8,32,20,.7)';sx.lineWidth=1.6;sx.stroke();sx.strokeStyle='rgba(200,240,170,.22)';sx.lineWidth=1;sx.beginPath();for(let i=0;i<11;i++){const a=nt+.4+i*(Math.PI*2-.8)/10;sx.moveTo(0,0);sx.lineTo(Math.cos(a)*r*.96,Math.sin(a)*r*.96)}sx.stroke();sx.restore()}
function flower(x,y,s,rot,sway){sx.save();sx.translate(x,y);sx.rotate(sway);sx.shadowColor='rgba(0,0,0,.4)';sx.shadowBlur=14;sx.shadowOffsetY=5;
 [[9,1,0],[8,.8,.19],[7,.6,.38],[5,.4,.1]].forEach(([n,sc2,off],ri)=>{for(let j=0;j<n;j++){sx.save();sx.rotate(rot+off+j/n*Math.PI*2);const L=s*sc2,g=sx.createLinearGradient(0,0,L,0);g.addColorStop(0,'#fff6f8');g.addColorStop(1,ri<2?'#ff8a52':'#ffd9c0');sx.fillStyle=g;sx.beginPath();sx.moveTo(0,0);sx.bezierCurveTo(L*.3,-L*.4,L*.8,-L*.32,L,0);sx.bezierCurveTo(L*.8,L*.32,L*.3,L*.4,0,0);sx.fill();sx.strokeStyle='rgba(255,255,255,.3)';sx.lineWidth=.8;sx.stroke();sx.restore()}sx.shadowColor='transparent'});
 sx.fillStyle='#ffd45a';sx.beginPath();sx.arc(0,0,s*.13,0,7);sx.fill();sx.restore()}
const PADS=[[.05,.16,74,.4,1.2],[.93,.1,54,2.2,3.3],[.9,.56,96,4.1,.4],[.04,.6,66,1.7,2.4],[.14,.91,84,3.0,5.1],[.72,.93,58,5.2,1.9],[.46,.05,46,.8,3.9],[.97,.9,68,2.9,4.4],[.25,.62,40,3.6,2.8],[.8,.3,42,1.1,5.5]];
const FL=[[2,.55,0,.9],[3,.56,.9,.7],[4,.46,1.8,.8]];
function drawSurf(T){sx.clearRect(0,0,VW,VH);
 PADS.forEach(([fx,fy,r,rot,nt],i)=>{const x=fx*VW+Math.sin(T*.3+i)*3,y=fy*VH+Math.cos(T*.25+i*1.7)*3;pad(x,y,r,rot+Math.sin(T*.15+i)*.04,nt)});
 FL.forEach(([pi,sc2,ph,sz],i)=>{const p=PADS[pi],x=p[0]*VW+Math.sin(T*.3+pi)*3,y=p[1]*VH+Math.cos(T*.25+pi*1.7)*3;flower(x+p[2]*.12,y-p[2]*.12,p[2]*sc2*1.15,ph,Math.sin(T*.5+i)*.05)})}
let drops=[];let nextDrop=cfg().lluvia.primeraGota,last=0,lk=0,hidden=false;document.addEventListener('visibilitychange',()=>hidden=document.hidden);
const __RS=window.__glass.sprite(9);function rainFrame(now){if(now>nextDrop){const x=Math.random()*VW,y=Math.random()*VH;poke(x,y,1,18);drops.push({x,y,t:now});nextDrop=now+rango(cfg().lluvia.cada);if(Math.random()<.35)setTimeout(()=>poke(x+(Math.random()-.5)*90,y+(Math.random()-.5)*90,1,12),320)}
 for(let y=1;y<ch-1;y++)for(let x=1;x<cw-1;x++){const i=y*cw+x;b2[i]=((b1[i-1]+b1[i+1]+b1[i-cw]+b1[i+cw])*.5-b2[i])*.988}
 const tmp=b1;b1=b2;b2=tmp;rx.clearRect(0,0,VW,VH);rx.font='500 11px "Geist",sans-serif';rx.textAlign='center';rx.textBaseline='middle';
 for(let y=2;y<ch-2;y+=2)for(let x=2;x<cw-2;x+=2){const i=y*cw+x,v=Math.abs((b1[i-1]-b1[i+1])+(b1[i-cw]-b1[i+cw]));if(v<1.5)continue;
  const al=Math.min(.55,.1+v/40),S=v<4?5:v<10?7:9;rx.globalAlpha=al;if(v>9){rx.fillStyle='rgba(214,96,150,.6)';rx.fillRect(x*CELL-S/2,y*CELL-S/2,S,S)}rx.drawImage(__RS,x*CELL-S/2,y*CELL-S/2,S,S)}rx.globalAlpha=1;;drops=drops.filter(d=>now-d.t<420);for(const d of drops){const k=(now-d.t)/420;rx.fillStyle=`rgba(238,242,232,${(.75*(1-k)).toFixed(2)})`;rx.font='600 '+(9+k*6|0)+'px "Geist",sans-serif';rx.fillText(k<.35?'•':k<.7?'o':'○',d.x,d.y)}}
let T0=performance.now(),lt=performance.now();
function koiSep(dt){for(let a=0;a<koi.length;a++)for(let b=a+1;b<koi.length;b++){const A=koi[a],B=koi[b],L=Math.max(A.len,B.len),R=L*.2,Rs=L*.95;
  for(const [F,O] of [[A,B],[B,A]]){const h=F.pts[0];let best=1e9,bp=null;for(const q of O.pts){const d=Math.hypot(q.x-h.x,q.y-h.y);if(d<best){best=d;bp=q}}
   if(best<Rs){const ax=Math.cos(F.a),ay=Math.sin(F.a),vx=bp.x-h.x,vy=bp.y-h.y;if(ax*vx+ay*vy>0){const cr=ax*vy-ay*vx;F.a+=(cr>0?-1:1)*dt*5.5*(1-best/Rs)}}}
  for(const p of A.pts)for(const q of B.pts){let dx=q.x-p.x,dy=q.y-p.y;const d=Math.hypot(dx,dy)||1;if(d<R){const m=(R-d)*.5;dx/=d;dy/=d;p.x-=dx*m;p.y-=dy*m;q.x+=dx*m;q.y+=dy*m}}}}
function koiFrame(now){const dt=Math.min(.1,(now-lt)/1000),T=(now-T0)/1000;lt=now;kx.clearRect(0,0,kc.width,kc.height);koi.forEach(k=>stepKoi(k,dt,T));koiSep(dt);[...koi].sort((a,b)=>b.deep-a.deep).forEach(k=>drawKoi(k,T));asciiDraw()}
function loop(now){requestAnimationFrame(loop);if(hidden)return;const T=(now-T0)/1000;
 if(now-last>=1000/cfg().koi.fps-4){ // margen: a 60 Hz dos fotogramas son 33,3 ms justos y sin él se saltaba a 50 ms
 last=now;if(kop>.01)koiFrame(now);rainFrame(now)}}
const heroEl=document.querySelector('.hero'),shade=document.getElementById('shade');let kop=1;
const fade=()=>{const hh=heroEl.offsetHeight||innerHeight;kop=Math.max(0,Math.min(1,1-(scrollY-hh*.25)/(hh*.45)));kc.style.opacity=(.8*kop).toFixed(2);kc.style.visibility=kop<.01?'hidden':'visible';
 shade.style.opacity=Math.max(0,Math.min(1,(scrollY-hh*.35)/(hh*.55))).toFixed(2)};addEventListener('scroll',fade,{passive:true});addEventListener('resize',fade);fade();
// visibilidad de los peces (1 arriba del todo -> 0 al bajar); los nenúfares usan la misma curva
window.__kop=()=>{const hh=heroEl.offsetHeight||innerHeight;return Math.max(0,Math.min(1,1-(scrollY-hh*.25)/(hh*.45)))}; // calculada al momento: no depende del orden de los listeners de scroll

const ac=document.getElementById('ascii'),ax=ac.getContext('2d'),oc=document.createElement('canvas'),ox=oc.getContext('2d',{willReadFrequently:true});const CS=cfg().koi.celda;let acols,arows,af=0;
const CH=['.','-','+','*','#','%'];
function asciiSize(){ac.width=VW;ac.height=VH;acols=Math.ceil(VW/CS);arows=Math.ceil(VH/CS);oc.width=acols;oc.height=arows}
function asciiDraw(){if(++af%2)return;if(!acols)asciiSize();ox.clearRect(0,0,acols,arows);ox.imageSmoothingEnabled=true;ox.filter='blur(.4px)';ox.drawImage(kc,0,0,acols,arows);ox.filter='none';const d=ox.getImageData(0,0,acols,arows).data;ax.clearRect(0,0,VW,VH);window.__glass.draw(ax,oc,d,acols,arows,CS,1,14)}
const _f=fade;const fade2=()=>{ac.style.opacity=(1*kop).toFixed(2);ac.style.visibility=kop<.01?'hidden':'visible'};addEventListener('scroll',fade2,{passive:true});fade2();addEventListener('resize',()=>{asciiSize()});
size();addEventListener('resize',()=>{size();if(RM){koi.forEach(k=>drawKoi(k,0))}});
if(RM){koi.forEach(k=>drawKoi(k,0))}else requestAnimationFrame(loop);
})();
