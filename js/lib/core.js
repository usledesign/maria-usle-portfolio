const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,mob=()=>innerWidth<620;
// cb(true|false) cada vez que el elemento entra o sale de la pantalla
const onScreen=(el,cb)=>new IntersectionObserver(es=>es.forEach(e=>cb(e.isIntersecting))).observe(el);
// las secciones que no se ven llevan .offscreen (el CSS pausa sus animaciones)
document.querySelectorAll('section, footer').forEach(el=>onScreen(el,v=>el.classList.toggle('offscreen',!v)));
// franja por la que nadan los koi. Se calcula una vez por tarea (p. ej. un fotograma de los koi pide una por pez) y se
// olvida al acabar, así nunca queda desfasada si el layout cambia entre fotogramas, eventos o temporizadores
let bandV=null;
window.__band=()=>{if(bandV)return bandV;const h=document.querySelector('.hero .hcopy'),c=document.querySelector('#car .track')||document.getElementById('car');const a=h.getBoundingClientRect().bottom,b=c.getBoundingClientRect();bandV=[a+10,Math.max(a+60,b.top+b.height*.35)];queueMicrotask(()=>bandV=null);return bandV};
