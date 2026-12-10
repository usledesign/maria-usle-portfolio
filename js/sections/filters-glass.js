(()=>{const bs=[...document.querySelectorAll('.filters button')];if(!bs.length)return;
const B=18,CS=18;
bs.forEach(b=>{const pad=b.querySelector('.pad');if(!pad)return;const c=document.createElement('canvas');c.className='padc';c.width=c.height=B;c.setAttribute('aria-hidden','true');
 b.appendChild(c);const cx=c.getContext('2d'),ec=document.createElement('canvas');ec.width=ec.height=1;
 const st={a:0,last:''};
 function draw(){const p=b.getAttribute('aria-pressed')==='true',h=b.matches(':hover');
  st.a+=((p?1:h?.45:0)-st.a)*.18;
  const key=st.a.toFixed(3);if(key===st.last)return;st.last=key;
  const t=st.a,d=new Uint8ClampedArray([Math.round(190+34*t),Math.round(200-114*t),Math.round(205-62*t),Math.round(70+185*t)]);
  cx.clearRect(0,0,B,B);window.__glass.draw(cx,ec,d,1,1,CS,.35+.65*t,10)}
 b.__pd=draw});
// el bucle solo corre mientras los filtros están en pantalla
let on=false,run=false;
function loop(){if(!on){run=false;return}if(!document.hidden)bs.forEach(b=>b.__pd&&b.__pd());requestAnimationFrame(loop)}
onScreen(document.getElementById('filters')||bs[0],v=>{on=v;if(v&&!run){run=true;requestAnimationFrame(loop)}});
})();
