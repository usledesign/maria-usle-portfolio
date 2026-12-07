(()=>{const tr=document.getElementById('track'),car=document.getElementById('car');
const HS=[.46,.36,.3,.42,.33,.4,.28,.44,.34];
const frag=n=>PROJECTS.forEach(({title:t,cover:a},i)=>{const f=document.createElement('figure');f.className='cs';const h=HS[i%HS.length];f.style.setProperty('--h',`clamp(${Math.round(h*420)}px,${(h*22).toFixed(1)}vw,${Math.round(h*620)}px)`);f.innerHTML=`<img src="${a}" alt="${t}"><figcaption>${t}</figcaption>`;tr.appendChild(f)});
frag();frag();
let x=0,v=-.5,drag=false,lx=0,half=0,hov=false;
const meas=()=>{half=tr.scrollWidth/2};addEventListener('load',meas);addEventListener('resize',meas);[...tr.querySelectorAll('img')].forEach(i=>i.addEventListener('load',meas));meas();
car.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;car.setPointerCapture(e.pointerId)});
car.addEventListener('pointermove',e=>{if(drag){x+=e.clientX-lx;lx=e.clientX}});
const up=()=>{drag=false};car.addEventListener('pointerup',up);car.addEventListener('pointercancel',up);
car.addEventListener('pointerenter',e=>{if(e.pointerType=='mouse')hov=true});car.addEventListener('pointerleave',()=>hov=false);
car.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){x-=e.deltaX;e.preventDefault()}},{passive:false});
let vis=true;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(car);
const cs=[...tr.children];let L=[],tt=0;const meas2=()=>{L=cs.map(e=>({e,c:e.offsetLeft+e.offsetWidth/2,sunk:false}))};meas2();addEventListener('load',meas2);addEventListener('resize',meas2);cs.forEach(e=>{const i=e.querySelector('img');i&&i.addEventListener('load',meas2)});
function place(){const vw=innerWidth,r=car.getBoundingClientRect();tt+=.016;
 L.forEach((o,i)=>{const cx=o.c+x,u=(cx-vw/2)/(vw/2);if(Math.abs(u)>1.5){if(o.e.style.transform)o.e.style.transform='';return}
  const au=Math.abs(u),sink=Math.max(0,Math.min(1,(au-.68)/.32));
  const rot=u*15+Math.sin(tt*.9+i*1.3)*2.5,dy=u*u*46+sink*sink*70+Math.sin(tt*1.1+i)*5;
  o.e.style.transform=`translate3d(0,${dy.toFixed(1)}px,0) rotate(${rot.toFixed(2)}deg) scale(${(1-sink*.12).toFixed(3)})`;
  o.e.style.opacity=(1-sink*.82).toFixed(2);
  o.e.style.filter=sink>.02?`blur(${(sink*5).toFixed(1)}px) saturate(${(1-sink*.5).toFixed(2)}) brightness(${(1-sink*.35).toFixed(2)})`:'';
  if(sink>.55)o.sunk=true;else if(sink<.3)o.sunk=false})}
(function loop(){if(vis){if(!drag&&!RM)x+=hov?v*.25:v;if(half){if(x<-half)x+=half;if(x>0)x-=half}tr.style.transform=`translate3d(${x.toFixed(1)}px,0,0)`;place()}requestAnimationFrame(loop)})();
})();
