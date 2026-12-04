(()=>{const sec=document.getElementById('about'),ab=sec.querySelector('.ab');
new IntersectionObserver((es,o)=>{es.forEach(e=>{if(e.isIntersecting){ab.classList.add('risen');o.disconnect();
 const r=ab.getBoundingClientRect(),P=window.__pond;if(P)for(let i=0;i<7;i++)setTimeout(()=>P.poke(r.left+Math.random()*r.width,Math.max(10,r.top+20+Math.random()*60),2,40),i*140)}})},{threshold:.12}).observe(sec);
const par=()=>{const r=sec.getBoundingClientRect(),k=(r.top+r.height/2-innerHeight/2)/innerHeight;sec.style.setProperty('--py',(Math.max(-1,Math.min(1,k))*36).toFixed(1)+'px')};
addEventListener('scroll',par,{passive:true});addEventListener('resize',par);par()})();
