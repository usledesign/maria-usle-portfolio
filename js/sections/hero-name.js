(()=>{const w=document.querySelector('.bnw');if(!w)return;const t=w.querySelector('h1.bn');
const mv=(x,y)=>{const r=t.getBoundingClientRect(),inn=x>r.left-60&&x<r.right+60&&y>r.top-60&&y<r.bottom+60;w.classList.toggle('lit',inn);if(inn){w.style.setProperty('--lx',(x-r.left)+'px');w.style.setProperty('--ly',(y-r.top)+'px')}};
addEventListener('pointermove',e=>mv(e.clientX,e.clientY),{passive:true});addEventListener('scroll',()=>w.classList.remove('lit'),{passive:true});
addEventListener('touchstart',e=>{const p=e.touches[0];mv(p.clientX,p.clientY)},{passive:true});addEventListener('touchmove',e=>{const p=e.touches[0];mv(p.clientX,p.clientY)},{passive:true});addEventListener('touchend',()=>w.classList.remove('lit'))})();
