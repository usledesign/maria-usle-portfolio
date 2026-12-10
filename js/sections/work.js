const grid=document.getElementById('grid');
PROJECTS.forEach(({title:t,year:y,cover:a,hover:b,tags},i)=>{const c=document.createElement('article');c.className='hcard card';c.dataset.t=tags.join(' ');
c.innerHTML=`<div class="m"><img src="${a}" alt="${t}">${b?`<img src="${b}" alt="">`:''}<span class="go" aria-hidden="true"><span class="go-l up">View project</span></span></div><div class="info"><div class="r1"><b>${t}</b><i>•</i><span>${y}</span></div><div class="r">${tags.join(', ')}</div></div>`;grid.appendChild(c)});
const cards=[...grid.children],fl=document.getElementById('filters');
function flowerG(R){let f='';[[9,1,0],[8,.8,.19],[7,.6,.38],[5,.4,.1]].forEach(([n,sc,off],ri)=>{for(let j=0;j<n;j++){const L=+(R*sc).toFixed(2),rt=((off+j/n*Math.PI*2)*57.2958).toFixed(1);f+=`<g transform="rotate(${rt})"><path class="pt" d="M0 0C${(L*.3).toFixed(2)} ${(-L*.4).toFixed(2)} ${(L*.8).toFixed(2)} ${(-L*.32).toFixed(2)} ${L} 0C${(L*.8).toFixed(2)} ${(L*.32).toFixed(2)} ${(L*.3).toFixed(2)} ${(L*.4).toFixed(2)} 0 0Z" fill="${ri<2?'#ee86ab':'#f7b3cb'}" stroke="rgba(255,255,255,.35)" stroke-width="${(R/48).toFixed(2)}"/></g>`}});return f}
const PAD='<svg class="pad" viewBox="-12 -12 24 24" aria-hidden="true"><g class="pts">'+flowerG(11)+'</g><circle class="dot" r="3.4"/></svg>';
['All','Branding','Advertising','Packaging','Illustration','Photography'].forEach((n,i)=>{const b=document.createElement('button');b.className='up';b.innerHTML=PAD+'<span class="lb">'+n+'</span>';b.setAttribute('aria-pressed',!i);
b.onclick=()=>{[...fl.children].forEach(x=>x.setAttribute('aria-pressed',x===b));cards.forEach(c=>{c.classList.toggle('off',!(n=='All'||c.dataset.t.includes(n)))});
 b.classList.remove('sink');void b.offsetWidth;b.classList.add('sink');
 b.querySelectorAll('.rp').forEach(r=>r.remove());['a','b'].forEach(k=>{const r=document.createElement('i');r.className='rp '+k;b.appendChild(r);setTimeout(()=>r.remove(),1900)});
 const r=b.getBoundingClientRect();window.__pond&&window.__pond.poke(r.left+9,r.top+r.height/2,1,26);setTimeout(()=>{window.__pond&&window.__pond.poke(r.left+r.width*.5,r.top+r.height/2,3,40)},260)};fl.appendChild(b)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.card').forEach(c=>io.observe(c));
document.getElementById('copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('mariausledesign@gmail.com');b.textContent='Copied ✓'}catch{b.textContent='mariausledesign@gmail.com'}setTimeout(()=>b.textContent='Copy email',2200)};
