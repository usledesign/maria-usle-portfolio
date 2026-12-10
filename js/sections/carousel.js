// Carrusel de la portada: avanza solo, se arrastra con el dedo/ratón y las tarjetas
// se curvan y hunden hacia los bordes. Tamaños en css/components/carousel.css,
// velocidades y ondulación en js/settings.js (carrusel).
(()=>{const tr=document.getElementById('track'),car=document.getElementById('car');

// dos copias seguidas de los proyectos para que el bucle no tenga corte
const addAll=()=>PROJECTS.forEach(({title,short,cover})=>{const f=document.createElement('figure');f.className='cs';f.innerHTML=`<img src="${cover}" alt="${title}"><figcaption>${short||title}</figcaption>`;tr.appendChild(f)});
addAll();addAll();
const cards=[...tr.children];

let x=0,drag=false,lx=0,hov=false,vis=true,t=0,half=0,centers=[];
const measure=()=>{half=tr.scrollWidth/2;centers=cards.map(e=>e.offsetLeft+e.offsetWidth/2)};
measure();addEventListener('load',measure);addEventListener('resize',measure);
tr.querySelectorAll('img').forEach(i=>i.addEventListener('load',measure));

car.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;car.setPointerCapture(e.pointerId)});
car.addEventListener('pointermove',e=>{if(drag){x+=e.clientX-lx;lx=e.clientX}});
const release=()=>{drag=false};car.addEventListener('pointerup',release);car.addEventListener('pointercancel',release);
car.addEventListener('pointerenter',e=>{if(e.pointerType=='mouse')hov=true});car.addEventListener('pointerleave',()=>hov=false);
car.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){x-=e.deltaX;e.preventDefault()}},{passive:false});
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(car);

// u: posición respecto al centro de la pantalla (-1 borde izq., 0 centro, 1 borde dcho.)
function place(){const vw=innerWidth,O=cfg().carrusel.ondulacion;t+=.016;
 cards.forEach((e,i)=>{const u=(centers[i]+x-vw/2)/(vw/2);if(Math.abs(u)>1.5){if(e.style.transform)e.style.transform='';return}
  const sink=Math.max(0,Math.min(1,(Math.abs(u)-.68)/.32));
  const rot=u*15+Math.sin(t*.9+i*1.3)*2.5,dy=u*u*O.curva+sink*sink*O.hundir+Math.sin(t*1.1+i)*O.vaiven;
  e.style.transform=`translate3d(0,${dy.toFixed(1)}px,0) rotate(${rot.toFixed(2)}deg) scale(${(1-sink*.12).toFixed(3)})`;
  e.style.opacity=(1-sink*.82).toFixed(2);
  e.style.filter=sink>.02?`blur(${(sink*5).toFixed(1)}px) saturate(${(1-sink*.5).toFixed(2)}) brightness(${(1-sink*.35).toFixed(2)})`:''})}

(function loop(){if(vis){if(!drag&&!RM){const C=cfg().carrusel;x-=C.velocidad*(hov?C.frenoHover:1)}if(half){if(x<-half)x+=half;if(x>0)x-=half}tr.style.transform=`translate3d(${x.toFixed(1)}px,0,0)`;place()}requestAnimationFrame(loop)})();
})();
