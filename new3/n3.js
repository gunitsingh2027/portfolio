(function(){
var D=document,W=window,G=W.GS,root=D.documentElement;
var reduce=W.matchMedia("(prefers-reduced-motion: reduce)").matches;
var $=function(s,c){return (c||D).querySelector(s)},$$=function(s,c){return [].slice.call((c||D).querySelectorAll(s))};
var hasG=!!W.gsap&&!!W.ScrollTrigger;
if(reduce||!hasG){root.classList.add("noanim")}
var anim=!root.classList.contains("noanim");
var path=location.pathname.replace(/index\.html$/,"");
var page=/work/.test(path)?"work":/journey/.test(path)?"journey":"home";

/* ---------- chrome ---------- */
var nav=[["/new3/","Home","home"],["/new3/work.html","Work","work"],["/new3/journey.html","Journey","journey"]];
var h='<a class="skip" href="#main">Skip to content</a><div class="bar" id="bar"></div>'
+'<header class="hd"><a class="logo" href="/new3/"><i></i>Gunit Singh</a><nav>'
+nav.map(function(n){return '<a href="'+n[0]+'"'+(n[2]===page?' class="on"':'')+'>'+n[1]+'</a>'}).join("")
+'<a href="/mealgiri">Mealgiri</a><a href="/comicworld">Comic World</a><a href="/Gunit-Singh-Resume.pdf">Résumé</a></nav>'
+'<button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><i></i></button></header>'
+'<div class="menu" id="menu" aria-hidden="true">'
+[["/new3/","Home"],["/new3/work.html","Work"],["/new3/journey.html","Journey"],["/mealgiri","Mealgiri"],["/comicworld","Comic World"]].map(function(n){return '<a href="'+n[0]+'"><span class="m"><span>'+n[1]+'</span></span></a>'}).join("")
+'<div class="ft mono"><a href="mailto:'+G.email+'">Email</a><a href="'+G.linkedin+'">LinkedIn</a><a href="/Gunit-Singh-Resume.pdf">Résumé</a><a href="/">Classic site</a></div></div>'
+'<div id="curd"></div><div id="cur"></div>';
D.body.insertAdjacentHTML("afterbegin",h);
var first=false;try{first=!sessionStorage.getItem("n3seen")}catch(e){}
if(anim){
  D.body.insertAdjacentHTML("beforeend",'<div class="curtain" id="curtain"></div>');
  if(first&&page==="home"){D.body.insertAdjacentHTML("beforeend",'<div class="loader" id="loader"><div class="tx mono"><span>Gunit Singh</span><span>Portfolio · 2026</span></div><div class="cnt" id="cnt">0</div></div>')}
}
/* contact block */
var ctEl=$("#contact");
if(ctEl){ctEl.outerHTML='<footer class="ct" id="talk"><div class="mono">Say hello</div><h2><span class="m"><span>Let’s</span></span><span class="m"><span>work.</span></span></h2>'
+'<div class="row"><a class="em" href="mailto:'+G.email+'" data-cur="Mail">'+G.email+'</a><a class="mag" data-mag href="mailto:'+G.email+'">Start a<br>conversation</a></div>'
+'<div class="lk"><a href="'+G.linkedin+'">LinkedIn</a><a href="/Gunit-Singh-Resume.pdf">Résumé</a><a href="/mealgiri">Mealgiri</a><a href="/comicworld">Comic World</a><a href="https://thefigcrew.com">The Fig Crew</a></div>'
+'<div class="fine mono"><span>© 2026 Gunit Singh · New Delhi</span><span><a href="/">Classic site</a> · <a href="/new/">/new</a> · <a href="/new2/">/new2</a></span></div></footer>'}

/* ---------- smooth scroll ---------- */
var lenis=null;
if(anim&&W.Lenis){
  lenis=new Lenis({lerp:.1,smoothWheel:true});
  lenis.on("scroll",ScrollTrigger.update);
  gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0);
}
if(anim){gsap.registerPlugin(ScrollTrigger)}
function scrollTo(y){lenis?lenis.scrollTo(y,{duration:1.4}):W.scrollTo({top:y,behavior:"smooth"})}

/* ---------- menu ---------- */
var menu=$("#menu"),burger=$("#burger"),open=false;
function toggleMenu(){
  open=!open;burger.setAttribute("aria-expanded",open);menu.setAttribute("aria-hidden",!open);menu.classList.toggle("on",open);
  if(lenis){open?lenis.stop():lenis.start()}
  if(!anim){menu.style.clipPath=open?"circle(150% at 50% 50%)":"";return}
  gsap.to(menu,{clipPath:open?"circle(150% at calc(100% - 40px) 40px)":"circle(0% at calc(100% - 40px) 40px)",duration:.9,ease:"power4.inOut"});
  if(open)gsap.fromTo($$(".m>span",menu),{yPercent:110},{yPercent:0,duration:.9,stagger:.06,delay:.25,ease:"power4.out"});
}
burger.addEventListener("click",toggleMenu);

/* ---------- page transitions ---------- */
function leave(href){
  var c=$("#curtain");if(!c){location.href=href;return}
  gsap.fromTo(c,{yPercent:100},{yPercent:0,duration:.7,ease:"power4.inOut",onComplete:function(){location.href=href}});
}
D.addEventListener("click",function(e){
  var a=e.target.closest&&e.target.closest("a[href]");if(!a||!anim)return;
  var u=new URL(a.href,location.href);
  if(u.origin!==location.origin||e.metaKey||e.ctrlKey||e.shiftKey||a.target)return;
  if(u.pathname===location.pathname&&u.hash){e.preventDefault();if(open)toggleMenu();var t=$(u.hash);if(t)scrollTo(t.getBoundingClientRect().top+W.scrollY);return}
  if(!/^\/new3\//.test(u.pathname)&&u.pathname!=="/mealgiri"&&u.pathname!=="/comicworld"&&u.pathname!=="/"){return}
  if(/\.pdf$/.test(u.pathname))return;
  e.preventDefault();leave(a.href);
});
W.addEventListener("pageshow",function(e){if(e.persisted){var c=$("#curtain");if(c)gsap.set(c,{yPercent:-100})}});

/* ---------- cursor ---------- */
var fine=W.matchMedia("(hover:hover) and (pointer:fine)").matches;
var cur=$("#cur"),cd=$("#curd"),mx=innerWidth/2,my=innerHeight/2,pv={x:0,y:0};
if(fine&&anim){
  root.classList.add("cur");
  var cx=gsap.quickTo(cur,"x",{duration:.45,ease:"power3"}),cy=gsap.quickTo(cur,"y",{duration:.45,ease:"power3"});
  var dx=gsap.quickTo(cd,"x",{duration:.08}),dy=gsap.quickTo(cd,"y",{duration:.08});
  W.addEventListener("mousemove",function(e){mx=e.clientX;my=e.clientY;cx(mx);cy(my);dx(mx);dy(my)});
  D.addEventListener("mouseover",function(e){
    var t=e.target.closest&&e.target.closest("a,button,[data-cur],.rw,.opts button");
    if(!t){gsap.to(cur,{scale:1,duration:.3});cur.classList.remove("lab");cur.textContent="";return}
    var l=t.getAttribute("data-cur");
    if(l){cur.textContent=l;cur.classList.add("lab");gsap.to(cur,{scale:1.9,duration:.4,ease:"back.out(2)"})}
    else{cur.textContent="";cur.classList.remove("lab");gsap.to(cur,{scale:1.5,duration:.3})}
  });
}
/* magnetic */
if(fine&&anim){$$("[data-mag]").forEach(function(el){
  var qx=gsap.quickTo(el,"x",{duration:.6,ease:"elastic.out(1,.5)"}),qy=gsap.quickTo(el,"y",{duration:.6,ease:"elastic.out(1,.5)"});
  el.addEventListener("mousemove",function(e){var r=el.getBoundingClientRect();qx((e.clientX-r.left-r.width/2)*.35);qy((e.clientY-r.top-r.height/2)*.35)});
  el.addEventListener("mouseleave",function(){qx(0);qy(0)});
})}

/* ---------- helpers ---------- */
function splitWords(el){
  var out="";
  (function walk(n){
    [].slice.call(n.childNodes).forEach(function(c){
      if(c.nodeType===3){c.textContent.split(/(\s+)/).forEach(function(w){if(!w)return;if(/^\s+$/.test(w)){n.insertBefore(D.createTextNode(" "),c)}else{var s=D.createElement("span");s.className="sw";s.textContent=w;n.insertBefore(s,c)}});n.removeChild(c)}
      else if(c.nodeType===1){walk(c)}
    });
  })(el);
}
function reveals(){
  $$(".m>span").forEach(function(s){
    if(s.closest("#menu")||s.closest(".nm"))return;
    gsap.from(s,{yPercent:115,duration:1.1,ease:"power4.out",scrollTrigger:{trigger:s.parentNode,start:"top 92%"}});
  });
  $$("[data-rv]").forEach(function(el){
    gsap.from(el,{y:50,opacity:0,duration:1,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 90%"}});
  });
}
function counters(){
  $$("[data-count]").forEach(function(el){
    var to=parseFloat(el.getAttribute("data-count")),o={v:0};
    if(!anim){el.textContent=to;return}
    ScrollTrigger.create({trigger:el,start:"top 88%",once:true,onEnter:function(){gsap.to(o,{v:to,duration:2,ease:"power3.out",onUpdate:function(){el.textContent=Math.round(o.v)}})}});
  });
  $$(".nu").forEach(function(n){n.addEventListener("mousemove",function(e){var r=n.getBoundingClientRect();n.style.setProperty("--mx",(e.clientX-r.left)+"px");n.style.setProperty("--my",(e.clientY-r.top)+"px")})});
}
function progressBar(){
  var b=$("#bar");if(!b||!anim)return;
  gsap.to(b,{scaleX:1,ease:"none",scrollTrigger:{trigger:D.body,start:"top top",end:"bottom bottom",scrub:.3}});
}
function marquee(){
  var m=$(".mq .tr");if(!m)return;
  m.innerHTML=m.innerHTML+m.innerHTML;
  var w=m.scrollWidth/2,x=0,v=0,base=1.2;
  if(!anim)return;
  gsap.ticker.add(function(){
    var sv=lenis?lenis.velocity:0;v+=((sv||0)-v)*.1;
    x-=base+Math.abs(v)*.6;if(x<=-w)x+=w;
    gsap.set(m,{x:x,skewX:Math.max(-10,Math.min(10,-v*.6))});
  });
}
function wrapLetters(el){
  var t=el.textContent;el.textContent="";
  t.split("").forEach(function(ch){var s=D.createElement("span");s.className="l";s.textContent=ch;el.appendChild(s)});
}
/* ---------- HOME ---------- */
function home(){
  var nm=$(".nm");
  $$(".nm .r").forEach(wrapLetters);
  var letters=$$(".nm .l");
  var intro=function(){
    var tl=gsap.timeline();
    tl.from(letters,{yPercent:110,duration:1.3,stagger:.05,ease:"power4.out"},0)
      .from(".por",{yPercent:12,opacity:0,duration:1.4,ease:"power4.out"},.1)
      .from(".hero .tag",{y:30,opacity:0,duration:1,stagger:.12,ease:"power3.out"},.5)
      .from(".hero .glow",{opacity:0,scale:.6,duration:1.6,ease:"power2.out"},0)
      .from(".scrollcue",{opacity:0,duration:1},1);
  };
  var started=false;function go(){if(started)return;started=true;intro()}
  var L=$("#loader");
  if(L){
    var o={v:0},cnt=$("#cnt");
    gsap.set("#curtain",{yPercent:-100});
    gsap.to(o,{v:100,duration:1.8,ease:"power2.inOut",onUpdate:function(){cnt.textContent=Math.round(o.v)},onComplete:function(){
      try{sessionStorage.setItem("n3seen","1")}catch(e){}
      gsap.to(L,{yPercent:-100,duration:1,ease:"power4.inOut",onComplete:function(){L.remove()}});
      setTimeout(go,450);
    }});
  }else{
    gsap.to("#curtain",{yPercent:-100,duration:.9,ease:"power4.inOut"});
    setTimeout(go,450);
  }
  // weight reacts to cursor
  var por=$(".por"),glow=$(".glow"),px=0,py=0;
  if(fine){
    gsap.ticker.add(function(){
      var hero=$(".hero");if(!hero)return;var hb=hero.getBoundingClientRect();if(hb.bottom<0)return;
      letters.forEach(function(l){
        var r=l.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
        var d=Math.hypot(mx-cx,my-cy),k=Math.max(0,1-d/(innerWidth*.28));
        l._w=(l._w||500)+((500+k*400)-(l._w||500))*.14;
        l.style.fontVariationSettings='"wght" '+Math.round(l._w);
      });
      var nx=(mx/innerWidth-.5),ny=(my/innerHeight-.5);
      px+=(nx-px)*.08;py+=(ny-py)*.08;
      gsap.set(por,{x:px*-26,y:py*-10});
      gsap.set(".nm .r1",{x:px*34});gsap.set(".nm .r2",{x:px*-34});
      gsap.set(glow,{x:px*80,y:py*50});
    });
  }
  gsap.to(".nm",{yPercent:-12,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
  gsap.to(".por",{yPercent:6,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});

  // statement scrub
  var st=$(".st");splitWords(st);
  gsap.fromTo($$(".st .sw"),{opacity:.14},{opacity:1,stagger:.1,ease:"none",scrollTrigger:{trigger:st,start:"top 78%",end:"bottom 55%",scrub:true}});

  // desk scene
  var slots=$$(".slot"),pips=$$(".pips i"),hand=$(".hand"),arc=$(".arc"),tm=$("#tm");
  var times=["09:00","11:30","14:00","16:30","18:30"],hrs=[9,11.5,14,16.5,18.5];
  var R=2*Math.PI*150;arc.style.strokeDasharray=R;arc.style.strokeDashoffset=R;
  var cur_i=-1;
  function setSlot(i){
    if(i===cur_i)return;
    if(cur_i>=0){gsap.to(slots[cur_i],{opacity:0,y:-30,duration:.35,overwrite:true,onComplete:function(s){return function(){s.style.visibility="hidden"}}(slots[cur_i])})}
    cur_i=i;slots[i].style.visibility="visible";
    gsap.fromTo(slots[i],{opacity:0,y:40},{opacity:1,y:0,duration:.7,ease:"power3.out",overwrite:true});
    pips.forEach(function(p,j){p.classList.toggle("on",j<=i)});
  }
  ScrollTrigger.create({trigger:".desk",start:"top top",end:"bottom bottom",scrub:true,onUpdate:function(s){
    var p=s.progress,h=9+p*10;
    var ang=((h%12)/12)*360;
    hand.setAttribute("transform","rotate("+ang+" 200 200)");
    arc.style.strokeDashoffset=R*(1-p);
    var hh=Math.floor(h),mm=Math.floor((h-hh)*60);tm.textContent=("0"+hh).slice(-2)+":"+("0"+mm).slice(-2);
    var i=0;hrs.forEach(function(x,j){if(h>=x-.6)i=j});setSlot(i);
  }});
  setSlot(0);

  // gallery
  var track=$(".track"),gal=$(".gal");
  gsap.matchMedia().add("(min-width:1px)",function(){
    var dist=function(){return track.scrollWidth-innerWidth+0};
    var tw=gsap.to(track,{x:function(){return -dist()},ease:"none",scrollTrigger:{trigger:".galin",start:"top top",end:function(){return "+="+dist()},pin:true,scrub:.6,invalidateOnRefresh:true,anticipatePin:1}});
    $$(".pn .vi img").forEach(function(im){
      gsap.fromTo(im,{xPercent:-7},{xPercent:7,ease:"none",scrollTrigger:{trigger:im.closest(".pn"),containerAnimation:tw,start:"left right",end:"right left",scrub:true}});
    });
  });

  // game
  game();
}

/* ---------- GAME ---------- */
function game(){
  var el=$("#game");if(!el)return;
  var acts=["Do now","Schedule","Delegate","Drop"];
  var cards=[
   ["The investor wants last quarter’s numbers by 5 pm.",0,"Deadline plus a stakeholder who matters: it is yours, and it is today."],
   ["A vendor asks for a one-hour intro call.",2,"Someone else can take the first call and report back in five lines."],
   ["The agenda for the quarterly strategy offsite.",1,"Important, not urgent. Block time this week so it never turns into a fire."],
   ["Reformatting a slide deck’s fonts for the fourth time.",3,"Fix the template once. Stop polishing and move on."],
   ["A client escalation: delivery is slipping.",0,"Early signals are cheap to fix and expensive to ignore. Call now."],
   ["Writing down how onboarding really works.",1,"The kind of work that never feels urgent and pays back for years."]
  ];
  var i=0,score=0,locked=false;
  function render(){
    if(i>=cards.length){
      var line=score>=5?"You would do fine in a founder’s office.":score>=3?"Decent instincts. A bit more ruthlessness with the urgent-versus-important line.":"Bold choices. Let us talk about priorities over coffee.";
      el.innerHTML='<div class="top mono"><span>Result</span><span>'+cards.length+' / '+cards.length+'</span></div><div><div class="res">'+score+'/'+cards.length+'</div><p class="fb" style="margin-top:18px">'+line+' <b>(Just my opinion, for fun.)</b></p></div><button class="nx" id="again">Play again</button>';
      $("#again").onclick=function(){i=0;score=0;render()};return;
    }
    var c=cards[i];locked=false;
    el.innerHTML='<div class="top mono"><span>Task '+(i+1)+' of '+cards.length+'</span><span>Score '+score+'</span></div><div class="q">'+c[0]+'</div><div class="opts">'+acts.map(function(a,j){return '<button data-j="'+j+'">'+a+'</button>'}).join("")+'</div><div class="fb" id="fb">Pick one. What would a Chief of Staff do?</div>';
    $$(".opts button",el).forEach(function(b){b.onclick=function(){
      if(locked)return;locked=true;var j=+b.getAttribute("data-j"),ok=j===c[1];if(ok)score++;
      $$(".opts button",el).forEach(function(x,k){x.disabled=true;if(k===c[1])x.classList.add("me");else if(k!==j)x.classList.add("bad")});
      $("#fb").innerHTML=(ok?"<b>Yes.</b> ":"<b>My take: "+acts[c[1]]+".</b> ")+c[2];
      var n=D.createElement("button");n.className="nx";n.textContent=i===cards.length-1?"See result":"Next";n.onclick=function(){i++;render()};el.appendChild(n);
      if(anim)gsap.from(n,{y:14,opacity:0,duration:.4});
    }});
    if(anim)gsap.from(el.children,{y:20,opacity:0,duration:.5,stagger:.06});
  }
  render();
}

/* ---------- WORK ---------- */
function work(){
  var L=$("#list"),P=G.projects.slice(),flt="all",q="";
  var names={all:"All",role:"Roles",venture:"Ventures",build:"Builds",case:"Cases"};
  function esc(s){return String(s||"").replace(/[&<>]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})}
  function draw(){
    var rows=P.filter(function(p){return (flt==="all"||p.type===flt)&&(!q||(p.title+" "+p.summary+" "+(p.tags||[]).join(" ")+" "+p.role).toLowerCase().indexOf(q)>-1)});
    L.innerHTML=rows.length?rows.map(function(p,i){
      var n=("0"+(P.indexOf(p)+1)).slice(-2);
      var tag=p.link?'a href="'+(/^https?:/.test(p.link)||p.link.charAt(0)==="/"?p.link:"/"+p.link)+'"':'div';var tt=p.link?"a":"div";
      return '<'+tag+' class="rw" data-id="'+p.id+'" data-cur="'+(p.link?"Open":"Read")+'"><span class="n">'+n+'</span><h3>'+esc(p.title)+'</h3><span class="t">'+p.type+'</span><span class="r">'+esc(p.result||p.summary)+'</span><span class="a">↗</span><div class="dtl"><p>'+esc(p.summary)+'</p>'+(p.role?'<p class="mono" style="margin-top:10px">'+esc(p.role)+'</p>':'')+'</div></'+tt+'>';
    }).join(""):'<p class="empty">Nothing matches that. Try another word.</p>';
    if(anim)gsap.from(L.children,{y:30,opacity:0,duration:.6,stagger:.04,ease:"power3.out"});
    $$(".rw",L).forEach(function(r){
      r.addEventListener("mouseenter",function(){preview(r.getAttribute("data-id"))});
      r.addEventListener("mouseleave",function(){pvOff()});
      if(r.tagName==="DIV")r.addEventListener("click",function(){r.classList.toggle("open")});
    });
    ScrollTrigger&&ScrollTrigger.refresh&&anim&&ScrollTrigger.refresh();
  }
  var pvEl=$("#pv"),pvx=0,pvy=0,tx=0,ty=0,rot=0;
  function preview(id){
    var p=P.filter(function(x){return x.id===id})[0];if(!p||!fine||!anim)return;
    pvEl.innerHTML=p.logo?'<img src="/'+p.logo+'" alt="">':'<b>'+("0"+(P.indexOf(p)+1)).slice(-2)+'</b>';
    gsap.to(pvEl,{opacity:1,scale:1,duration:.4,ease:"power3.out"});
  }
  function pvOff(){gsap.to(pvEl,{opacity:0,scale:.85,duration:.3})}
  if(fine&&anim){
    gsap.set(pvEl,{xPercent:-50,yPercent:-50,scale:.85});
    gsap.ticker.add(function(){
      var ox=pvx;pvx+=(mx-pvx)*.14;pvy+=(my-pvy)*.14;
      rot+=(Math.max(-14,Math.min(14,(pvx-ox)*.8))-rot)*.2;
      gsap.set(pvEl,{x:pvx+120,y:pvy,rotation:rot});
    });
  }
  $$(".f").forEach(function(b){b.addEventListener("click",function(){flt=b.getAttribute("data-f");$$(".f").forEach(function(x){x.classList.toggle("on",x===b)});draw()})});
  $("#q").addEventListener("input",function(e){q=e.target.value.toLowerCase().trim();draw()});
  draw();
  if(anim)gsap.from(".wh h1 .l",{yPercent:110,duration:1.2,stagger:.04,ease:"power4.out",delay:.5});
}

/* ---------- JOURNEY ---------- */
function journey(){
  var wrap=$("#cards"),cols=[["#16161A","#F1EFE8"],["#D2FF3C","#0A0A0B"],["#7C5CFF","#fff"],["#F1EFE8","#0A0A0B"],["#1F2A1A","#F1EFE8"]];
  function esc(s){return String(s||"").replace(/[&<>]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})}
  wrap.innerHTML=G.story.map(function(s,i){var c=cols[i%cols.length];
    return '<article class="cd" style="--i:'+i+';--c:'+c[0]+';--t:'+c[1]+'"><div class="tx"><div><div class="yr">'+esc(s.yr)+'</div><h3>'+esc(s.t)+'</h3><p>'+esc(s.txt)+'</p></div><div class="cap">'+esc(s.cap)+'</div></div><div class="im"><img src="/images/'+s.img+'" alt="'+esc(s.cap)+'" loading="lazy"></div></article>'}).join("");
  if(!anim)return;
  var cs=$$(".cd");
  cs.forEach(function(c,i){
    gsap.fromTo(c.querySelector("img"),{yPercent:-8,scale:1.18},{yPercent:8,scale:1.18,ease:"none",scrollTrigger:{trigger:c,start:"top bottom",end:"bottom top",scrub:true}});
    if(i<cs.length-1){gsap.to(c,{scale:.94,filter:"brightness(.6)",ease:"none",scrollTrigger:{trigger:cs[i+1],start:"top 90%",end:"top 12%",scrub:true}})}
  });
  gsap.from(".stk h2 .l",{yPercent:110,duration:1.2,stagger:.03,ease:"power4.out",delay:.5});
}

/* ---------- boot ---------- */
function boot(){
  if(!anim){
    if(page==="work")work();if(page==="journey")journey();if(page==="home")game();
    counters();marquee();$$(".m>span").forEach(function(s){s.style.transform="none"});return;
  }
  progressBar();
  if(page==="home"){home()}else{
    var c=$("#curtain");gsap.to(c,{yPercent:-100,duration:.9,ease:"power4.inOut",delay:.05});
    if(page==="work")work();if(page==="journey")journey();
  }
  marquee();counters();reveals();
  W.addEventListener("load",function(){ScrollTrigger.refresh()});
}
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",boot);else boot();
})();
