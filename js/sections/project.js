(function(){
const grid=document.getElementById('grid'),proj=document.getElementById('proj');
const slug=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const S=PROJECTS.map(p=>slug(p.title)),esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
let back=0;
function render(i){const p=PROJECTS[i],{title:t,subtitle:sub,year:y,cover:a}=p,n=(i+1)%PROJECTS.length,words=t.split(' ');
 const h=words.length>1?esc(words.slice(0,-1).join(' '))+' <em>'+esc(words[words.length-1])+'</em>':'<em>'+esc(t)+'</em>';
 const pad=v=>String(v).padStart(2,'0'),li=v=>[].concat(v).map(esc).join('<br>');
 const m=p.meta||{category:p.tags};
 const meta=[['Year',y],['Category',li(m.category)],['Role',m.role?li(m.role):''],['Scope of work',m.scope?li(m.scope):''],['Project type',m.type?li(m.type):''],['Tools',m.tools?li(m.tools):'']].filter(r=>r[1]).map(r=>'<div><small>'+r[0]+'</small><p>'+(r[0]==='Year'?r[1]:r[1])+'</p></div>').join('');
 let body='';
 if(p.sections)p.sections.forEach(x=>{if(x.images)body+='<div class="pj-g c'+x.columns+(x.ratio?' fx':'')+'"'+(x.ratio?' style="--r:'+x.ratio+';--n:'+(x.perRow||4)+'"':'')+'>'+x.images.map((u,k)=>'<figure'+((x.wide||[]).includes(k)?' class="wd"':'')+'><img loading="lazy" src="'+u+'" alt="'+esc(t)+'"></figure>').join('')+'</div>';else body+='<div class="pj-s"><h2>'+esc(x.title)+'</h2><div>'+x.text.map(q=>'<p>'+esc(q)+'</p>').join('')+'</div></div>'});
 else body='<div class="pj-g c1"><figure><img src="'+a+'" alt="'+esc(t)+'"></figure></div>';
 proj.innerHTML='<div class="pj-bar"><a class="pj-back" href="#work">All work</a><span class="pj-n">'+pad(i+1)+' / '+pad(PROJECTS.length)+'</span></div><h1>'+h+'</h1><p class="pj-lead">'+esc(sub)+'</p>'
 +'<div class="pj-meta">'+meta+'</div>'+body
 +'<a class="pj-next" href="#/'+S[n]+'"><div><small>Next project</small><b>'+esc(PROJECTS[n].title)+'</b></div><i aria-hidden="true">\u2192</i></a>';
 document.title=t+' \u2014 Mar\u00eda Usl\u00e9'}
function route(){const h=decodeURIComponent(location.hash||''),m=h.match(/^#\/(.+)$/),i=m?S.indexOf(m[1]):-1;
 if(i>=0){if(!document.body.classList.contains('pv'))back=scrollY;render(i);document.body.classList.add('pv');scrollTo(0,0)}
 else{const was=document.body.classList.contains('pv');document.body.classList.remove('pv');document.title='Mar\u00eda Usl\u00e9';
  if(was){const el=h.length>1&&!h.startsWith('#/')?document.querySelector(h):null;requestAnimationFrame(()=>{const top=(h==='#work'&&back)?back:(el?el.getBoundingClientRect().top+scrollY:back);document.documentElement.style.scrollBehavior='auto';scrollTo(0,top);requestAnimationFrame(()=>{document.documentElement.style.scrollBehavior=''})})}}}
[...grid.children].forEach((c,i)=>{c.tabIndex=0;c.setAttribute('role','link');c.setAttribute('aria-label','Open project: '+PROJECTS[i].title);
 c.addEventListener('click',()=>{location.hash='#/'+S[i]});c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();location.hash='#/'+S[i]}})});
addEventListener('hashchange',route);
addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('pv'))location.hash='#work'});
route();
// nombre: ajustar el tamano para que MARIA y USLE llenen el ancho
const h1=document.querySelector('h1.bn');
function fit(){const root=document.documentElement;root.style.removeProperty('--bnfs');
 if(getComputedStyle(h1).flexDirection!=='row')return;
 const bnw=h1.parentElement,W0=bnw.getBoundingClientRect().width,fs0=parseFloat(getComputedStyle(h1).fontSize);
 const w1=h1.querySelector('.w1').getBoundingClientRect().width,w2=h1.querySelector('.w2').getBoundingClientRect().width;
 const k=(W0*.9)/(w1+w2);root.style.setProperty('--bnfs',Math.min(fs0*k,420).toFixed(1)+'px')}
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(fit);addEventListener('resize',()=>{clearTimeout(fit.t);fit.t=setTimeout(fit,120)});
})();
