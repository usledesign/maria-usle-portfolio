(()=>{
function layer(z,CS,op,blur,paint){const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');c.style.cssText=`position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:${z};opacity:${op}`;document.body.appendChild(c);
 const cx=c.getContext('2d'),bc=document.createElement('canvas'),bx=bc.getContext('2d'),oc=document.createElement('canvas'),ox=oc.getContext('2d',{willReadFrequently:true});let VW,VH,cols,rows,f=0;
 function size(){VW=innerWidth;VH=innerHeight;c.width=bc.width=VW;c.height=bc.height=VH;cols=Math.ceil(VW/CS);rows=Math.ceil(VH/CS);oc.width=cols;oc.height=rows}
 size();addEventListener('resize',size);
 function frame(all){if(document.hidden)return;if(++f%2&&!all)return;bx.clearRect(0,0,VW,VH);const any=paint(bx,VW,VH);if(any===false){cx.clearRect(0,0,VW,VH);return}
  ox.clearRect(0,0,cols,rows);ox.imageSmoothingEnabled=true;ox.filter=`blur(${blur}px)`;ox.drawImage(bc,0,0,cols,rows);ox.filter='none';const d=ox.getImageData(0,0,cols,rows).data;
  cx.clearRect(0,0,VW,VH);window.__glass.draw(cx,oc,d,cols,rows,CS,1,14)}
 return{c,frame}}
const num='(-?[\\d.]+(?:e-?\\d+)?)';
// ---- nenúfares
const hero=document.querySelector('.hero'),imgs=new Map();
function getImg(o){let r=imgs.get(o);if(r)return r;const sv=o.e.querySelector('svg');if(!sv)return null;
 const s=sv.outerHTML.replace(/width="100%"/,'width="260"').replace(/height="100%"/,'height="260"').replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');
 const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);r={im,a:0};imgs.set(o,r);return r}
const reL=new RegExp(`translate\\(${num}px,\\s*${num}px\\)\\s*rotate\\(${num}deg\\)\\s*scale\\(${num}\\)`);
const L=layer(-2,8,.95,.4,(g,VW,VH)=>{const w=window.__water;if(!w||document.body.classList.contains('pv'))return false;
 // misma visibilidad que los peces: fijos en pantalla, desvaneciéndose al bajar
 const k=window.__kop?window.__kop():1;L.c.style.opacity=(.95*k).toFixed(2);if(k<.01)return false;
 const hr=hero.getBoundingClientRect();g.save();
 w.items.forEach(o=>{if(!o.e.classList.contains('lotus'))return;const r=getImg(o);if(!r||!r.im.complete||!r.im.naturalWidth)return;if(o.e.classList.contains('show')){if(!r.t0)r.t0=performance.now();r.a=Math.min(1,(performance.now()-r.t0)/900)}
  const m=reL.exec(o.e.style.transform);if(!m)return;const tx=+m[1],ty=+m[2],rot=+m[3],sc=+m[4],dep=Math.max(0,+(o.e.style.getPropertyValue('--dep')||0));
  g.save();g.globalAlpha=r.a*(1-dep*.45);g.translate((o.fix?0:hr.left)+tx+o.ww/2,(o.fix?0:hr.top)+ty+o.hh/2);g.rotate(rot*Math.PI/180);g.scale(sc,sc);
  g.filter='brightness(2.1) saturate(1.3)';g.drawImage(r.im,-o.ww/2,-o.hh/2,o.ww,o.hh);g.restore()});
 g.restore()});
// ---- pececillo del cursor
const cf=document.getElementById('cfish'),cft=document.getElementById('cft');
const reF=new RegExp(`translate\\(${num}px,\\s*${num}px\\)\\s*rotate\\(${num}rad\\)\\s*scaleY\\(${num}\\)`),reT=new RegExp(`rotate\\(${num}`);
const KP=['#fff4e6','#fff4e6','#95245c','#95245c','#fff4e6','#95245c','#95245c','#fff4e6','#95245c','#fff4e6','#fff4e6'];let ch=null,lsy=scrollY,lsT=-1e4;const NS=10,SG=8.6;
addEventListener('scroll',()=>lsT=performance.now(),{passive:true});
const F=layer(-3,6,1,.4,(g,VW,VH)=>{
 // al hacer scroll el pez se desplaza con la página: el cuerpo entero se mueve con él (si no, la cabeza tira de la cola a saltos)
 const dsy=scrollY-lsy;lsy=scrollY;if(ch&&dsy)ch.forEach(p=>p.y-=dsy);
 const m=reF.exec(cf.style.transform);if(!m)return false;const hx=+m[1]+22,hy=+m[2]+12.5,T=performance.now()/1000;
 F.c.style.zIndex=-3;
 if(!ch){ch=[];for(let k=0;k<=NS;k++)ch.push({x:hx-k*SG,y:hy})}
 ch[0].x=hx;ch[0].y=hy;for(let k=1;k<=NS;k++){const p=ch[k],q=ch[k-1];let dx=p.x-q.x,dy=p.y-q.y;const l=Math.hypot(dx,dy)||1;p.x=q.x+dx/l*SG;p.y=q.y+dy/l*SG}
 const n=NS,len=n*SG;
 // aleta de cola
 const e=ch[n],e2=ch[n-1];let dx=e.x-e2.x,dy=e.y-e2.y;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const w=Math.sin(T*3.4-n*.55+1)*.55,c=Math.cos(w),sn=Math.sin(w),tx=dx*c-dy*sn,ty=dx*sn+dy*c,px=-ty,py=tx,L=len*.34;
 g.fillStyle=KP[n-1];g.globalAlpha=.85;g.beginPath();g.moveTo(e.x,e.y);g.quadraticCurveTo(e.x+tx*L*.6+px*L*.5,e.y+ty*L*.6+py*L*.5,e.x+tx*L+px*L*.35,e.y+ty*L+py*L*.35);g.quadraticCurveTo(e.x+tx*L*.55,e.y+ty*L*.55,e.x+tx*L-px*L*.35,e.y+ty*L-py*L*.35);g.quadraticCurveTo(e.x+tx*L*.6-px*L*.5,e.y+ty*L*.6-py*L*.5,e.x,e.y);g.fill();g.globalAlpha=1;
 for(let k=n;k>=0;k--){const p=ch[k],q=ch[Math.max(0,k-1)],r=ch[Math.min(n,k+1)];let ax=q.x-r.x,ay=q.y-r.y;const al=Math.hypot(ax,ay)||1;ax/=al;ay/=al;
  const t=k/n,off=Math.sin(T*3.4-k*.55)*SG*.3*t,x=p.x-ay*off,y=p.y+ax*off,rad=len*(.1*(1-Math.pow(t,1.5))+.014)*(k<2?.75+.15*k:1);
  if(k==2||k==3){g.fillStyle='#fff4e6';g.globalAlpha=.7;for(const sd of[-1,1]){g.beginPath();g.ellipse(x-ay*sd*rad*1.6,y+ax*sd*rad*1.6,rad*1.5,rad*.5,Math.atan2(ay,ax)+sd*.8,0,7);g.fill()}g.globalAlpha=1}
  g.fillStyle=KP[k];g.beginPath();g.arc(x,y,rad,0,7);g.fill()}});
document.head.insertAdjacentHTML('beforeend','<style>.fl.lotus svg{opacity:0!important}.fl.lotus{filter:none!important}#cfish{visibility:hidden}</style>');
// mientras hay scroll, el pez se dibuja a 60 fps
if(!RM)(function lp(){requestAnimationFrame(lp);L.frame();F.frame(performance.now()-lsT<300)})();
})();
