const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,mob=()=>innerWidth<620;
window.__band=()=>{const h=document.querySelector('.hero .hcopy'),c=document.querySelector('#car .track')||document.getElementById('car');const a=h.getBoundingClientRect().bottom,b=c.getBoundingClientRect();return[a+10,Math.max(a+60,b.top+b.height*.35)]};
