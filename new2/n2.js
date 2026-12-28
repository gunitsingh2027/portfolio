(function(){
const G=window.GS,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LBL={role:'At BluOne',venture:'Venture',build:'Build',case:'Case'};
const nav=$('.top nav'),bg=$('.burger');
if(bg)bg.onclick=()=>{const o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
const here=location.pathname.split('/').pop()||'index.html';
$$('.top nav a').forEach(a=>{const h=a.getAttribute('href');if(h===here||(here===''&&h==='index.html'))a.classList.add('on')});
const pr=$('.prog i');const sc=()=>{const m=document.documentElement.scrollHeight-innerHeight;if(pr)pr.style.width=(m>0?scrollY/m*100:0)+'%'};addEventListener('scroll',sc,{passive:true});sc();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
function watch(){$$('.rv,.er').forEach(e=>io.observe(e))}watch();

/* cases catalogue */
const cat=$('#cat');
if(cat){let type='all',q='';
 const rows=()=>G.projects.filter(p=>(type==='all'||p.type===type)&&(!q||(p.title+p.summary+p.tags.join(' ')+p.role).toLowerCase().includes(q))).sort((a,b)=>b.flag-a.flag);
 const draw=()=>{const l=rows();$('#count').textContent=`${l.length} of ${G.projects.length} cases`;
  cat.innerHTML=l.length?l.map((p,i)=>{
   const url=p.link?(p.link.startsWith('http')?p.link:'/'+p.link):'';const lab=p.link.endsWith('.pdf')?'View the deck':(p.linkLabel||'Open');
   const go=url?`<a class="lk" href="${esc(url)}"${p.link.startsWith('http')?' target="_blank" rel="noopener"':''}>${lab} →</a>`:`<a class="lk" href="mailto:${G.email}?subject=${encodeURIComponent('Details on '+p.title)}">Ask for details →</a>`;
   return `<div class="cr"><button aria-expanded="false"><span class="n">${String(i+1).padStart(2,'0')}</span><h3>${esc(p.title)}</h3><span class="ty">${LBL[p.type]||p.type}</span><span class="rs">${esc(p.result||p.format)}</span><span class="pl">+</span></button>
   <div class="dt"><div><div class="dd"><div><p>${esc(p.summary)}</p><div class="m">${esc(p.role)}${p.team?' · '+esc(p.team):''}</div><div class="chipset">${p.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>${go}</div>${p.result?`<div class="out"><b>Outcome</b>${esc(p.result)}</div>`:'<div></div>'}</div></div></div></div>`}).join(''):'<p style="padding:30px 0;color:var(--mut)">No cases match. Try another word.</p>'};
 cat.addEventListener('click',e=>{const b=e.target.closest('.cr>button');if(!b)return;const r=b.parentElement,o=r.classList.toggle('open');b.setAttribute('aria-expanded',o)});
 $$('.fb').forEach(b=>b.onclick=()=>{type=b.dataset.t;$$('.fb').forEach(x=>x.classList.toggle('on',x===b));draw()});
 $('.search').oninput=e=>{q=e.target.value.trim().toLowerCase();draw()};
 const u=new URLSearchParams(location.search).get('type');if(u&&LBL[u]){type=u;$$('.fb').forEach(x=>x.classList.toggle('on',x.dataset.t===u))}
 draw()}

/* journey */
const jl=$('#jl');
if(jl)jl.innerHTML=G.story.map((s,i)=>`<div class="je rv"${s.yr.startsWith('2026')?' id="mu"':''}><div class="yr">${esc(s.yr)}</div><div><h3>${esc(s.t)}</h3><p>${esc(s.txt)}</p></div><figure class="po" style="--r:${i%2?2:-2}deg"><img src="/images/${esc(s.img)}" alt="${esc(s.cap)}" loading="lazy"><p>${esc(s.cap)}</p></figure></div>`).join('');
watch();

/* 30-60-90 */
const PL=[
 {k:'30',t:'Listen, then <em>map</em>.',why:'The first month is for learning how this founder thinks and where their time actually goes.',l:['Sit in on the founder’s week. Note every recurring meeting, decision and report.','Write one priority list that everyone can see, and agree who owns each item.','Meet each team lead for 30 minutes. Ask what slows them down.','Pick the report people ask for most and make it easy to read.'],p:'At BluOne this became the priority system: 95%+ of tasks closed on time.'},
 {k:'60',t:'Fix the <em>flow</em>.',why:'Next, remove the three things that cost the most founder hours.',l:['Choose the three biggest leaks and fix them one at a time.','Set a weekly review that takes 30 minutes, not two hours.','Write the process down, so new people don’t have to ask.','Show the founder the hours they got back.'],p:'At BluOne: 15+ process guides, and new joiners up to speed 30% faster.'},
 {k:'90',t:'Own an <em>outcome</em>.',why:'By month three I should be carrying a real goal across teams, with numbers.',l:['Take one cross-team goal from start to finish.','Report on it weekly, with the numbers and the next step.','Hand over the routine work so I can take the next goal.','Sit down with the founder and agree the next 90 days.'],p:'At BluOne: ISO closed in 3 months across 8+ departments, after being stuck for 1.5 years.'}];
const pl=$('#planbox');
if(pl){const tabs=$('#ptabs');tabs.innerHTML=PL.map((p,i)=>`<button class="tab${i?'':' on'}" data-i="${i}">Days 1 to ${p.k}</button>`).join('');
 const show=i=>{const p=PL[i];pl.innerHTML=`<div><div class="lab" style="color:#FFB39C">Days 1 to ${p.k}</div><h3>${p.t}</h3><p class="why">${p.why}</p><div class="proof">${p.p}</div></div><ul>${p.l.map((x,j)=>`<li><b>0${j+1}</b><span>${x}</span></li>`).join('')}</ul>`;$$('.tab',tabs).forEach((t,j)=>t.classList.toggle('on',j===i))};
 tabs.onclick=e=>{const b=e.target.closest('.tab');if(b)show(+b.dataset.i)};show(0)}
})();
