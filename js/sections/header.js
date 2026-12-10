// Cabecera (estilos en css/components/header.css)
(()=>{const header=document.querySelector('header');if(!header)return;

// Nombre: aparece al dejar atrás el nombre grande del hero.
const big=document.querySelector('.hero h1.bn')||document.querySelector('.hero');
if(big)new IntersectionObserver(e=>header.classList.toggle('named',!e[0].isIntersecting),{rootMargin:'-60px 0px 0px 0px'}).observe(big);

// Menú ☰ (solo visible en móvil): se cierra al elegir un enlace, con Escape,
// al tocar fuera o al pasar a pantalla de ordenador.
const btn=document.getElementById('menu-btn'),nav=document.getElementById('menu');if(!btn||!nav)return;
const isOpen=()=>header.classList.contains('menu-open');
const set=open=>{header.classList.toggle('menu-open',open);btn.setAttribute('aria-expanded',open);btn.setAttribute('aria-label',open?'Close menu':'Open menu')};
btn.addEventListener('click',()=>set(!isOpen()));
nav.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&isOpen()){set(false);btn.focus()}});
document.addEventListener('pointerdown',e=>{if(isOpen()&&!header.contains(e.target))set(false)});
addEventListener('resize',()=>{if(isOpen()&&!mob())set(false)});
})();
