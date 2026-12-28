(function(){
const G=window.GS,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const LBL={role:'At BluOne',venture:'Venture',build:'Build',case:'Case'};
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* nav */
const nav=$('.nav nav'),bg=$('.burger');
if(bg)bg.onclick=()=>{const o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
const here=location.pathname.split('/').pop()||'index.html';
$$('.nav nav a').forEach(a=>{const h=a.getAttribute('href').split('#')[0]||'index.html';if(h===here&&!a.getAttribute('href').includes('#'))a.classList.add('on')});
const lap=$('.lap i');
const onScroll=()=>{const m=document.documentElement.scrollHeight-innerHeight;if(lap)lap.style.width=(m>0?scrollY/m*100:0)+'%'};
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* reveal + counters */
function count(el){const n=parseFloat(el.dataset.n),d=+el.dataset.d||0,pre=el.dataset.pre||'',suf=el.dataset.suf||'';
 if(matchMedia('(prefers-reduced-motion:reduce)').matches||!n){el.textContent=pre+n.toFixed(d)+suf;return}
 const s=performance.now();(function f(t){const k=Math.min(1,(t-s)/1400),v=n*(1-Math.pow(1-k,3));el.textContent=pre+v.toFixed(d)+suf;if(k<1)requestAnimationFrame(f)})(s)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');$$('[data-n]',e.target).forEach(count);if(e.target.dataset.n)count(e.target);io.unobserve(e.target)}}),{threshold:.18});
$$('.reveal,.stat').forEach(e=>io.observe(e));

/* card tilt */
const face=$('.card .face');
if(face&&!matchMedia('(pointer:coarse)').matches){const c=face.parentElement;
 c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;face.style.transform=`rotateY(${x*12}deg) rotateX(${-y*10}deg)`});
 c.addEventListener('pointerleave',()=>face.style.transform='')}

/* project cards */
function card(p){
 const url=p.link?(p.link.startsWith('http')?p.link:'/'+p.link):'';
 const lab=p.link?(p.link.endsWith('.pdf')?'View the deck →':(p.linkLabel||'Open')+' →'):'';
 const go=url?`<a class="go" href="${esc(url)}"${p.link.startsWith('http')?' target="_blank" rel="noopener"':''}>${lab}</a>`:`<a class="go" href="mailto:${G.email}?subject=${encodeURIComponent('Details on '+p.title)}">Ask for details →</a>`;
 const lg=p.logo?`<img src="/${esc(p.logo)}" alt="" loading="lazy">`:esc(p.title.trim()[0]);
 return `<article class="pc t-${p.type}"><div class="ty"><div class="lg">${lg}</div><span class="chip">${LBL[p.type]||p.type}</span></div>
 <h3>${esc(p.title)}</h3><div class="ro">${esc(p.role)}${p.team?' · '+esc(p.team):''}</div><p>${esc(p.summary)}</p>
 ${p.result?`<div class="out"><span>Outcome</span>${esc(p.result)}</div>`:''}${go}</article>`}

const hs=$('#hs');
if(hs){const pick=['mealgiri','comicworld','figcrew','iso','tracker','luma','finlit','boat'].map(id=>G.projects.find(p=>p.id===id)).filter(Boolean);hs.innerHTML=pick.map(card).join('')}

const grid=$('#grid');
if(grid){let type='all',q='';
 const draw=()=>{const l=G.projects.filter(p=>(type==='all'||p.type===type)&&(!q||(p.title+p.summary+p.tags.join(' ')+p.role).toLowerCase().includes(q))).sort((a,b)=>b.flag-a.flag);
  grid.innerHTML=l.length?l.map(card).join(''):'<p class="empty">Nothing matches that. Try another word.</p>';$('#count').textContent=l.length+' of '+G.projects.length+' projects'};
 $$('.fb').forEach(b=>b.onclick=()=>{type=b.dataset.t;$$('.fb').forEach(x=>x.classList.toggle('on',x===b));draw()});
 $('.search').oninput=e=>{q=e.target.value.trim().toLowerCase();draw()};
 const u=new URLSearchParams(location.search).get('type');if(u&&LBL[u]){type=u;$$('.fb').forEach(x=>x.classList.toggle('on',x.dataset.t===u))}
 draw()}

/* journey page */
const tl=$('#tl');
if(tl)tl.innerHTML=G.story.map(s=>`<div class="ev reveal"${s.yr.startsWith("2026")?" id=\"mu\"":""}><div class="ph2"><img src="/images/${esc(s.img)}" alt="${esc(s.cap)}" loading="lazy"></div><div><div class="mono">${esc(s.yr)}</div><h3>${esc(s.t)}</h3><p>${esc(s.txt)}</p><div class="cap">${esc(s.cap)}</div></div></div>`).join('')+'';
$$('.reveal').forEach(e=>io.observe(e));

/* pit-stop game */
const L=$$('#lights i'),btn=$('#gbtn');
if(btn){const res=$('#gres'),bestEl=$('#best');let st='idle',timers=[],t0=0,best=null;
 try{best=+localStorage.getItem('gs_best')||null}catch(e){}
 const showBest=()=>bestEl.textContent=best?`Your best: ${best} ms`:'';showBest();
 const clr=()=>{timers.forEach(clearTimeout);timers=[]};
 function start(){clr();L.forEach(l=>l.classList.remove('on'));st='lights';btn.textContent='Wait for it…';res.innerHTML='<span>Eyes on the lights.</span>';
  L.forEach((l,i)=>timers.push(setTimeout(()=>l.classList.add('on'),700+i*800)));
  timers.push(setTimeout(()=>{L.forEach(l=>l.classList.remove('on'));st='go';t0=performance.now();btn.textContent='GO!'},700+4*800+900+Math.random()*1800))}
 function press(){
  if(st==='idle'||st==='done'){start();return}
  if(st==='lights'){clr();st='done';L.forEach(l=>l.classList.remove('on'));res.innerHTML='<b>Jump start</b><span>A 5-second penalty in real life. Try again.</span>';btn.textContent='Try again';return}
  if(st==='go'){const ms=Math.round(performance.now()-t0);st='done';btn.textContent='Go again';
   const tag=ms<230?'Race driver.':ms<320?'Front-row pit crew.':ms<450?'Solid. Coffee helps.':'Still waking up.';
   if(!best||ms<best){best=ms;try{localStorage.setItem('gs_best',ms)}catch(e){}}
   res.innerHTML=`<b>${ms} ms</b><span>${tag}</span>`;showBest()}}
 btn.addEventListener('click',press);
 addEventListener('keydown',e=>{if(e.code==='Space'&&e.target===document.body){const r=$('#play').getBoundingClientRect();if(r.top<innerHeight*.6&&r.bottom>innerHeight*.3){e.preventDefault();press()}}})}
})();
