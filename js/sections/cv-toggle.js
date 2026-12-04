(()=>{const b=document.getElementById('cvbtn'),ab=document.getElementById('ab');if(!b||!ab)return;const l=b.querySelector('.l');
b.addEventListener('click',()=>{const o=ab.classList.toggle('open');b.setAttribute('aria-expanded',o);l.textContent=o?'See less':'See more';
 if(!o){const t=document.getElementById('about').getBoundingClientRect().top;if(t<0)scrollBy({top:t-80,behavior:'smooth'})}})})();
