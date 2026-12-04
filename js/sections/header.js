(()=>{const h=document.querySelector('header'),n=document.querySelector('.hero h1.bn')||document.querySelector('.hero');if(!h||!n)return;
new IntersectionObserver(e=>h.classList.toggle('named',!e[0].isIntersecting),{rootMargin:'-60px 0px 0px 0px'}).observe(n)})();
