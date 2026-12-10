/* frosted glass tiles: sustituye a los símbolos */
window.__glass=(()=>{const cache=new Map();
function sprite(S){let c=cache.get(S);if(c)return c;c=document.createElement('canvas');c.width=c.height=S*2;const g=c.getContext('2d'),s=S*2,r=s*.24,p=1;
 const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
 rr(p,p,s-2*p,s-2*p,r);g.save();g.clip();
 let gr=g.createLinearGradient(0,0,s,s);gr.addColorStop(0,'rgba(255,255,255,.55)');gr.addColorStop(.45,'rgba(255,255,255,.12)');gr.addColorStop(1,'rgba(255,255,255,.02)');g.fillStyle=gr;g.fillRect(0,0,s,s);
 gr=g.createRadialGradient(s*.5,s*.5,s*.1,s*.5,s*.5,s*.75);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(255,255,255,.18)');g.fillStyle=gr;g.fillRect(0,0,s,s);g.restore();
 rr(p+.5,p+.5,s-2*p-1,s-2*p-1,r);g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=1.5;g.stroke();cache.set(S,c);return c}
function rrect(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
// dibuja las baldosas; el halo y el recorrido se limitan al rectángulo de celdas con alfa > 0 (+4 celdas de margen para el halo).
// Devuelve ese rectángulo en píxeles del lienzo (para clear) o null si no hay nada que pintar
function draw(ctx,low,d,cols,rows,CS,k=1,th=26){let x0=cols,y0=rows,x1=-1,y1=-1;
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)if(d[(y*cols+x)*4+3]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 if(x1<0)return null;x0=Math.max(0,x0-4);y0=Math.max(0,y0-4);x1=Math.min(cols-1,x1+4);y1=Math.min(rows-1,y1+4);const w=x1-x0+1,h=y1-y0+1;
 const gap=Math.max(1,CS*.12),S=CS-gap,sp=sprite(Math.round(S)),R=S*.24;
 // halo difuso detrás del cristal
 ctx.save();ctx.globalAlpha=.85*k;ctx.imageSmoothingEnabled=true;ctx.filter='blur('+(CS*.9).toFixed(1)+'px)';ctx.drawImage(low,x0,y0,w,h,x0*CS,y0*CS,w*CS,h*CS);ctx.restore();
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const o=(y*cols+x)*4,a=d[o+3];if(a<th)continue;const al=Math.min(1,a/255)*k,X=x*CS+gap/2,Y=y*CS+gap/2;
  ctx.globalAlpha=al*.55;ctx.fillStyle=`rgb(${d[o]},${d[o+1]},${d[o+2]})`;rrect(ctx,X,Y,S,S,R);ctx.fill();
  ctx.globalAlpha=Math.min(1,.2+al*.8);ctx.drawImage(sp,X,Y,S,S)}ctx.globalAlpha=1;
 return[x0*CS-CS,y0*CS-CS,(w+2)*CS,(h+2)*CS]}
// borra solo lo que pintó draw
function clear(ctx,r){if(r)ctx.clearRect(r[0],r[1],r[2],r[3])}
// muestreador: reduce src a cols×rows sin filtro y aplica el blur ya en pequeño; solo se lee de vuelta la imagen pequeña
function sampler(){const a=document.createElement('canvas'),ax=a.getContext('2d'),low=document.createElement('canvas'),lx=low.getContext('2d',{willReadFrequently:true});
 return(src,cols,rows,blur)=>{if(low.width!==cols||low.height!==rows){a.width=low.width=cols;a.height=low.height=rows}else{ax.clearRect(0,0,cols,rows);lx.clearRect(0,0,cols,rows)}
  ax.imageSmoothingEnabled=true;ax.drawImage(src,0,0,cols,rows);lx.filter=`blur(${blur}px)`;lx.drawImage(a,0,0);lx.filter='none';
  return{low,data:lx.getImageData(0,0,cols,rows).data}}}
return{draw,clear,sampler,sprite}})();
