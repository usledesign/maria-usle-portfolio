(()=>{const f=document.getElementById('cfish'),tail=document.getElementById('cft');
const SEL='.fl,h1,h2,.hcard .m,.ill .m,.pump,.btn,.about img,.filters button,.plate,.lcd';
let x=innerWidth*.7,y=innerHeight*.6,vx=0,vy=0,a=Math.PI,t=0,mode='wander',tgt=null,until=0,push=null;
f.classList.add('on');
const now=()=>performance.now(),T0=now,M=12,W=()=>window.__water;
const cx=v=>Math.max(M,Math.min(innerWidth-M,v)),cy=v=>Math.max(-4000,Math.min(innerHeight+4000,v));let sy0=scrollY,offT=0;
function visible(){return[...document.querySelectorAll(SEL)].filter(e=>{const r=e.getBoundingClientRect();return r.width>8&&r.bottom>70&&r.top<innerHeight&&r.right>0&&r.left<innerWidth})}
// esquina de una pieza en coordenadas de pantalla
function corner(it,sx,sy){const hr=it.fix?{left:0,top:0}:W().hero.getBoundingClientRect();return[hr.left+it.x+sx*(it.ww/2+6),hr.top+it.y+sy*(it.hh/2+6)]}
function point(){if(!tgt)return null;
 if(tgt.item){const c=corner(tgt.item,tgt.sx,tgt.sy);if(c[1]<70||c[1]>innerHeight-10||c[0]<10||c[0]>innerWidth-10)return null;return c}
 if(tgt.el){const r=tgt.el.getBoundingClientRect();if(r.bottom<70||r.top>innerHeight)return null;return[cx(r.left+r.width*tgt.u),cy(r.top+r.height*tgt.v)]}
 return[tgt.x,tgt.y]}
function stopPush(){push=null;f.classList.remove('front')}
function pick(){stopPush();const T1=now();if(y<40||y>innerHeight){if(!offT)offT=T1;if(T1-offT<6500){mode='wander';tgt={x:cx(x+(Math.random()-.5)*520),y:y+(Math.random()-.5)*320};return}}else offT=0;const w=W(),hr=w&&w.hero.getBoundingClientRect();
 if(w&&hr.bottom>innerHeight*.45&&hr.top<innerHeight*.3&&!w.busy()&&(!window.__kop||window.__kop()>=.5)&&Math.random()<.35){
  const it=w.items[Math.random()*w.items.length|0],hx=hr.width/2-(it.fix?it.x-hr.left:it.x),hy=hr.height/2-(it.fix?it.y-hr.top:it.y),hl=Math.hypot(hx,hy)||1,an=Math.random()*6.28;
  let dx=Math.cos(an)+hx/hl*.7,dy=Math.sin(an)+hy/hl*.7;const dl=Math.hypot(dx,dy)||1;dx/=dl;dy/=dl;
  const ok=(sx,sy)=>{const c=corner(it,sx,sy);return c[0]>M+2&&c[0]<innerWidth-M-2&&c[1]>74&&c[1]<innerHeight-M-2};
  if(!ok(dx>0?-1:1,dy>0?-1:1))dx=-dx;if(!ok(dx>0?-1:1,dy>0?-1:1))dy=-dy;
  if(ok(dx>0?-1:1,dy>0?-1:1)){mode='approach';until=T0()+4500;tgt={item:it,sx:dx>0?-1:1,sy:dy>0?-1:1,dx,dy};return}}
 const c=visible();mode='wander';
 if(c.length&&Math.random()<.75){const el=c[Math.random()*c.length|0];tgt={el,u:.15+Math.random()*.7,v:.15+Math.random()*.7}}
 else tgt={x:cx(Math.random()*innerWidth),y:cy(80+Math.random()*(innerHeight-110))}}
addEventListener('pointerdown',e=>{if(e.target.closest('a,button,.fl,.car,.hcard,.about img,input,textarea,.btn,header'))return;stopPush();mode='call';tgt={x:cx(e.clientX),y:cy(e.clientY)}},{passive:true});
addEventListener('scroll',()=>{if(mode=='inspect')until=Math.min(until,now()+300)},{passive:true});
pick();
(function loop(){t++;const T=now();const ds=scrollY-sy0;sy0=scrollY;if(ds){y-=ds;if(tgt&&tgt.x!==undefined&&!tgt.el&&!tgt.item)tgt.y-=ds}let p=point();
 if(!p){pick();p=point()||[x,y]}
 // empujar: el pez se queda pegado a la esquina y la pieza avanza
 if(mode=='push'){const it=tgt.item,w=W();
  if(T>until||w.busy()||it.drag||Math.hypot(p[0]-x,p[1]-y)>40){pick();p=point()||[x,y]}
  else{it.vx+=tgt.dx*.2;it.vy+=tgt.dy*.2;if(t%6==0)w.poke(p[0]-w.hero.getBoundingClientRect().left,p[1]-w.hero.getBoundingClientRect().top,2,40)}}
 if(mode=='inspect'||mode=='rest'){if(T>until){pick();p=point()||[x,y]}else p=[p[0]+Math.sin(t*.03)*10,p[1]+Math.cos(t*.04)*6]}
 const dx=p[0]-x,dy=p[1]-y,d=Math.hypot(dx,dy),max=mode=='call'?7:mode=='push'?6:mode=='approach'?3.6:2.8;
 const want=Math.min(max,d*(mode=='push'?.3:.05));vx+=((dx/(d||1))*want-vx)*(mode=='push'?.3:.06);vy+=((dy/(d||1))*want-vy)*(mode=='push'?.3:.06);
 x=cx(x+vx);y=cy(y+vy);
 if(mode=='approach'&&T>until){pick()}
 else if(mode=='approach'&&d<18&&Math.hypot((point()||[1e4,1e4])[0]-x,(point()||[1e4,1e4])[1]-y)>24){}
 else if(mode=='approach'&&d<18){const w=W();if(w&&!w.busy()&&!tgt.item.drag){mode='push';until=T+1800+Math.random()*1700;f.classList.add('front')}else pick()}
 else if((mode=='wander'||mode=='call')&&d<14){const was=mode;mode=was=='call'?'rest':'inspect';until=T+(was=='call'?2500:1200+Math.random()*1800);const q=point();tgt={x:q[0],y:q[1]}}
 // orientación: al empujar mira hacia donde empuja
 const sp=Math.hypot(vx,vy),ta=mode=='push'?Math.atan2(tgt.dy,tgt.dx):Math.atan2(vy,vx);
 if(sp>.15||mode=='push'){let da=ta-a;da=Math.atan2(Math.sin(da),Math.cos(da));a+=da*.12}
 const flip=Math.cos(a)<0?-1:1,k=mode=='push'?1:Math.min(1,sp/4);
 tail.setAttribute('transform',`rotate(${Math.sin(t*(.12+k*.4))*(8+k*18)} -14 0)`);
 f.style.transform=`translate(${x-22}px,${y-12}px) rotate(${a}rad) scaleY(${flip})`;
 requestAnimationFrame(loop)})()})();
