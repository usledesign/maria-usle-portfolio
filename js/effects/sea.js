(()=>{const hero=document.querySelector('.hero'),wc=document.getElementById('sea'),wx=wc.getContext('2d');
const C=4;
// los nenúfares viven en una capa fija (como los peces): no suben con la página y se desvanecen con la misma curva
const pads=document.createElement('div');pads.id='pads';document.body.appendChild(pads);
const kop=()=>window.__kop?window.__kop():1,live=()=>kop()>=.5; // por debajo del 50% visibles, no se pueden coger
const sync=()=>pads.classList.toggle('off',!live());addEventListener('scroll',sync,{passive:true});
let W,H,cols,rows,b1,b2,img,running=true,t=0;
// piezas: [img, x%, y%, ancho desktop, ancho móvil, rot, round]
const P0=[['img/huawei-nova_portada.jpg',.11,.24,190,110,-4],['img/newting-newtong_portada.jpg',.88,.2,170,100,5],['img/senorita_portada.jpg',.86,.72,180,105,-3],['img/pulvura_portada.jpg',.12,.74,160,95,4],['img/hero_flotante-diablesa.jpg',.3,.86,110,70,0,1]];
const P=[];const items=P.map(([src,x,y,w,wm,rot,round],k)=>{const e=document.createElement('div');e.className='fl'+(round?' round':'');e.innerHTML=`<img src="${src}" alt="">`;hero.appendChild(e);
 setTimeout(()=>e.classList.add('show'),250+k*180);return {e,fx:x,fy:y,w,wm,rot,x:0,y:0,vx:0,vy:0,dep:0,dv:0,drag:false,ph:Math.random()*6,hx:0,hy:0,ox:0,oy:0}});
// hojas de loto interactivas (5, 2 con flor)
function lotusSVG(k,fl){const nt=(Math.random()*6.28),uid='lg'+k;let v='';for(let i=0;i<11;i++){const a=nt+.4+i*(Math.PI*2-.8)/10;v+=`M0 0L${(Math.cos(a)*45).toFixed(1)} ${(Math.sin(a)*45).toFixed(1)}`}
 let f='';if(fl){f=flowerG(24)+'<circle r="3.2" fill="#ffd45a"/>'}
 return `<svg viewBox="-52 -52 104 104" width="100%" height="100%" style="overflow:visible;display:block;pointer-events:none"><defs><radialGradient id="${uid}" cx=".38" cy=".36" r=".75"><stop offset="0" stop-color="#5aa862"/><stop offset="1" stop-color="#1b4f31"/></radialGradient></defs><g transform="rotate(${(nt*57.2958).toFixed(1)})"><path d="M0 0L${(Math.cos(.26)*47).toFixed(1)} ${(Math.sin(.26)*47).toFixed(1)}A47 47 0 1 1 ${(Math.cos(-.26)*47).toFixed(1)} ${(Math.sin(-.26)*47).toFixed(1)}Z" fill="url(#${uid})" stroke="rgba(8,32,20,.7)" stroke-width="1.2"/></g><g stroke="rgba(200,240,170,.25)" stroke-width=".7" fill="none"><path d="${v}"/></g>${f}</svg>`}
(()=>{const out=[];let tries=0;const NL=3;while(out.length<NL&&tries++<400){const x=.05+Math.random()*.9,y=Math.random(),w=64+Math.random()*56;if(out.every(q=>Math.abs(q[0]-x)>.25))out.push([x,y,Math.round(w),Math.round(w*.66),0,0])}
 while(out.length<NL)out.push([Math.random(),.45+Math.random()*.2,90,60,0,0]);out.sort((a,b)=>a[0]-b[0]);out.forEach((q,i)=>q[6]=0);out[Math.random()*3|0][6]=1;const fl=[...out.keys()].sort(()=>Math.random()-.5).slice(0,2);fl.forEach(i=>out[i][5]=1);return out})().forEach(([x,y,w,wm,rot,fl,low],k)=>{const e=document.createElement('div');e.className='fl lotus round';e.innerHTML=lotusSVG(k,fl);pads.appendChild(e);
 setTimeout(()=>e.classList.add('show'),700+k*160);items.push({e,fix:1,low,fx:x,fy:y,w,wm,rot:(Math.random()-.5)*50,x:0,y:0,vx:0,vy:0,dep:0,dv:0,drag:false,ph:Math.random()*6,hx:0,hy:0,ox:0,oy:0})});
function layout(){const r=hero.getBoundingClientRect();W=r.width;H=r.height;
 cols=Math.ceil(W/C)+2;rows=Math.ceil(H/C)+2;wc.width=cols;wc.height=rows;b1=new Float32Array(cols*rows);b2=new Float32Array(cols*rows);img=wx.createImageData(cols,rows);
 items.forEach(o=>{const w=mob()?o.wm:o.w;o.ww=w;o.hh=o.e.classList.contains('round')?w:w*1.22;o.e.style.width=w+'px';o.e.style.height=o.hh+'px';
  o.hx=o.fx*W;if(o.e.classList.contains('lotus')&&window.__band){const bd=window.__band(),r=hero.getBoundingClientRect(),tk=(document.querySelector('#car .track')||document.getElementById('car')).getBoundingClientRect(),y0=bd[0]-r.top+o.hh/2,y1=Math.max(y0,tk.top-r.top-o.hh/2-14);o.hy=o.low?tk.bottom-r.top+o.hh/2+18+o.fy*20:y0+o.fy*(y1-y0)}else o.hy=(mob()&&!o.e.classList.contains('lotus')?.66+o.fy*.36:o.fy)*H;
  if(o.fix){o.hx+=r.left;o.hy+=r.top+scrollY}if(!o.x){o.x=o.hx;o.y=o.hy}})}
function pokeAt(o,x,y,r,a){if(o.fix){const hr=hero.getBoundingClientRect();x-=hr.left;y-=hr.top}poke(x,y,r,a)}
function poke(x,y,r,a){if(window.__pond){const hr=hero.getBoundingClientRect();window.__pond.poke(x+hr.left,y+hr.top,Math.max(1,Math.round(r*.6)),Math.min(30,a*.2))}const cx=x/C|0,cy=y/C|0;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const X=cx+i,Y=cy+j;if(X<1||Y<1||X>=cols-1||Y>=rows-1)continue;const d=Math.hypot(i,j);if(d<=r)b1[Y*cols+X]+=a*(1-d/(r+1))}}
// ratón
let mx=-1e3,my=-1e3,mvx=0,mvy=0,held=null; // ratón en coordenadas de pantalla
function local(e,o){if(o&&o.fix)return [e.clientX,e.clientY];const r=hero.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
const inHero=(x,y)=>{const r=hero.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom};
addEventListener('pointermove',e=>{const x=e.clientX,y=e.clientY;mvx=x-mx;mvy=y-my;if(inHero(x,y)&&Math.abs(mvx)<200&&Math.abs(mvy)<200&&!held){const sp=Math.min(30,Math.hypot(mvx,mvy));if(sp>2){const hr=hero.getBoundingClientRect();poke(x-hr.left,y-hr.top,2,sp*.9)}}mx=x;my=y},{passive:true});
document.addEventListener('pointerleave',()=>{mx=my=-1e3});
items.forEach(o=>{o.e.addEventListener('pointerdown',e=>{e.preventDefault();o.e.setPointerCapture(e.pointerId);held=o;o.drag=true;const [x,y]=local(e,o);o.ox=x-o.x;o.oy=y-o.y;o.e.style.zIndex=1});
 o.e.addEventListener('pointermove',e=>{if(!o.drag)return;const [x,y]=local(e,o);o.tx=x-o.ox;o.ty=y-o.oy});
 const up=()=>{if(!o.drag)return;o.drag=false;held=null;o.dv=-.09;pokeAt(o,o.x,o.y,6,140)};o.e.addEventListener('pointerup',up);o.e.addEventListener('pointercancel',up)});
function step(){t++;sync();
 // agua
 for(let y=1;y<rows-1;y++)for(let x=1;x<cols-1;x++){const i=y*cols+x;b2[i]=((b1[i-1]+b1[i+1]+b1[i-cols]+b1[i+cols])*.5-b2[i])*.972}
 const tmp=b1;b1=b2;b2=tmp;
 const d=img.data;for(let y=1;y<rows-1;y++)for(let x=1;x<cols-1;x++){const i=y*cols+x,s=(b1[i-1]-b1[i+1])+(b1[i-cols]-b1[i+cols]),o=i*4;
  if(s>0){d[o]=d[o+1]=d[o+2]=255;d[o+3]=Math.min(150,s*3)}else{d[o]=40;d[o+1]=85;d[o+2]=100;d[o+3]=Math.min(38,-s*1)}}
 wx.putImageData(img,0,0);
 // piezas
 items.forEach(o=>{
  if(o.drag){const nx=o.x+((o.tx??o.x)-o.x)*.35,ny=o.y+((o.ty??o.y)-o.y)*.35;o.vx=nx-o.x;o.vy=ny-o.y;o.x=nx;o.y=ny;o.dv+=(1-o.dep)*.02}
  else{o.vx+=(o.hx-o.x)*.0016;o.vy+=(o.hy-o.y)*.0016;
   const hr=o.fix?null:hero.getBoundingClientRect(),dx=o.x-(o.fix?mx:mx-hr.left),dy=o.y-(o.fix?my:my-hr.top),dist=Math.hypot(dx,dy),R=o.ww*.75+60;
   if(dist<R&&dist>0&&(!o.fix||live())){const sp=Math.min(25,Math.hypot(mvx,mvy)),f=(1-dist/R)*(.25+sp*.06);o.vx+=dx/dist*f;o.vy+=dy/dist*f}
   items.forEach(q=>{if(q===o)return;const ex=o.x-q.x,ey=o.y-q.y,md=(o.ww+q.ww)*.5,dd=Math.hypot(ex,ey);if(dd<md&&dd>0){o.vx+=ex/dd*.25;o.vy+=ey/dd*.25}});
   o.vx*=.95;o.vy*=.95;o.x+=o.vx;o.y+=o.vy;o.dv+=(0-o.dep)*.03}
  o.dv*=.88;o.dep+=o.dv;
  const sp=Math.hypot(o.vx,o.vy);if(sp>1.2&&t%3==0)pokeAt(o,o.x,o.y+o.hh*.35,2,sp*4);
  const bob=Math.sin(t*.025+o.ph)*5,tilt=o.rot+Math.sin(t*.018+o.ph)*2+o.vx*1.2,dep=Math.max(0,o.dep);
  o.e.style.transform=`translate(${o.x-o.ww/2}px,${o.y-o.hh/2+bob+o.dep*26}px) rotate(${tilt}deg) scale(${1-dep*.1})`;
  o.e.style.filter=dep>.02?`blur(${dep*1.4}px) saturate(${1-dep*.45}) brightness(${1-dep*.12})`:'';
  o.e.style.setProperty('--dep',dep.toFixed(3))});
 mvx*=.8;mvy*=.8}
function loop(){if(running)step();requestAnimationFrame(loop)}
window.__water={items,poke,hero,busy:()=>!!held};
layout();addEventListener('resize',layout);const snap=()=>{layout();items.forEach(o=>{if(!o.drag){o.x=o.hx;o.y=o.hy;o.vx=o.vy=0}})};addEventListener('load',snap);setTimeout(snap,600);setTimeout(snap,1500);
new IntersectionObserver(e=>{running=e[0].isIntersecting;document.body.classList.toggle('inhero',running)}).observe(hero);
if(RM){items.forEach(o=>o.e.style.transform=`translate(${o.hx-o.ww/2}px,${o.hy-o.hh/2}px) rotate(${o.rot}deg)`)}else loop();
})();
