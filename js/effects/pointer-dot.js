(()=>{if(matchMedia('(pointer:coarse)').matches)return;const d=document.getElementById('pdot'),y=document.getElementById('yum'),fish=document.getElementById('cfish');
let mx=-99,my=-99,x=-99,y0=-99,vx=0,vy=0,st='follow',t0=0,sx=0,sy=0,seen=false,yumT=0,ja=0,jk=0,jv=0;
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;mx=e.clientX;my=e.clientY;if(!seen){seen=true;x=mx;y0=my;d.classList.add('on')}},{passive:true});
document.addEventListener('pointerleave',()=>{if(st==='follow')d.classList.remove('on')});document.addEventListener('pointerenter',()=>{if(seen&&st==='follow')d.classList.add('on')});
addEventListener('pointerover',e=>{d.classList.toggle('hov',!!(e.target.closest&&e.target.closest('a,button,.hcard,.fl,.btn,.tool,.chips span')))},{passive:true});addEventListener('pointerup',()=>d.classList.remove('prs'));addEventListener('pointerdown',()=>d.classList.add('prs'),{passive:true});
addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||st!=='follow'||!seen)return;if(e.target.closest('a,button,.fl,.car,.hcard,.about img,input,textarea,.btn,header'))return;
 st='sunk';t0=performance.now();sx=x;sy=y0;d.classList.add('sink');window.__pond&&window.__pond.poke(sx,sy,1,22)});
const fc=()=>{const r=fish.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
(function loop(){const n=performance.now();
 if(st==='follow'||st==='emerge'){const ax=(mx-x)*.055,ay=(my-y0)*.055;vx=(vx+ax)*.8;vy=(vy+ay)*.8;x+=vx;y0+=vy}
 d.style.transform=`translate3d(${(st==='sunk'?sx:x).toFixed(1)}px,${(st==='sunk'?sy:y0).toFixed(1)}px,0)`;
 if(st==='sunk'){const f=fc();if(Math.hypot(f[0]-sx,f[1]-sy)<46||n-t0>2300){st='gone';d.classList.add('gone');y.classList.add('on');yumT=n}}
 if(st==='gone'||yumT){const f=fc();y.style.left=f[0]+'px';y.style.top=f[1]+'px';if(yumT&&n-yumT>1500){y.classList.remove('on');yumT=0}}
 if((st==='sunk'||st==='gone')&&n-t0>4000){st='emerge';x=mx;y0=my;vx=vy=0;d.classList.remove('sink','gone');void d.offsetWidth;d.classList.add('emerge');window.__pond&&window.__pond.poke(mx,my,1,22);setTimeout(()=>{d.classList.remove('emerge');st='follow'},1000)}
 requestAnimationFrame(loop)})();
})();
