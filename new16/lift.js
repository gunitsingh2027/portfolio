(function(){var $=function(s){return document.querySelector(s)},$$=function(s){return[].slice.call(document.querySelectorAll(s))},RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
function cl(x){return x<0?0:x>1?1:x}function ss(a,b,x){x=cl((x-a)/(b-a));return x*x*(3-2*x)}
var fl=$$(".fl"),i,h;
/* ---- furnish the rooms ---- */
function tif(x,y){return'<g transform="translate('+x+' '+y+')"><path d="M-6 72V6q0-22 34-22t34 22v66" fill="none" stroke="#1d2440" stroke-width="5"/><path d="M4 0q0-10 24-10T52 0z" fill="#e8ebf6"/><rect y="0" width="56" height="23" fill="#ff5d47"/><rect y="25" width="56" height="23" fill="#ffd257"/><rect y="50" width="56" height="23" fill="#ff5d47"/></g>'}
for(h="",i=0;i<8;i++)h+='<g class="tf" data-i="'+i+'">'+tif(0,0)+'</g>';$("#tif").innerHTML=h;
var pg=["comic-cover","comic-p4","comic-p8","comic-p11"];$("#pages").innerHTML=pg.map(function(p,i){return'<g class="pg" data-i="'+i+'"><image href="/images/comicworld/'+p+'.jpg" x="-70" y="6" width="140" height="210"/><rect x="-7" y="-10" width="14" height="30" rx="4" fill="#ffd257"/></g>'}).join("");
var bc=["#ff5d47","#ffd257","#57b0a0","#fff3df","#e4884b","#aab8e6"];for(h='<rect x="40" y="30" width="740" height="14" fill="#1b4752"/><rect x="40" y="166" width="740" height="16" fill="#1b4752"/>',i=0;i<25;i++){var bh=96+(i*37%5)*6;h+='<rect x="'+(52+i*29)+'" y="'+(166-bh)+'" width="24" height="'+bh+'" rx="3" fill="'+bc[(i*7+(i>>2))%6]+'"/>'}$("#binders").innerHTML=h;
for(h="",i=0;i<5;i++)h+='<g class="cd" data-i="'+i+'"><rect width="176" height="42" rx="6" fill="'+["#ffb48c","#ffd98f","#a9dccf"][i%3]+'"/><path d="M14 15h'+(90+i*17%50)+'M14 28h'+(50+i*23%60)+'" stroke="#1d2440" stroke-width="5" opacity=".55"/><path class="tk" d="M146 21l8 9 14-18" fill="none" stroke="#2f7d6d" stroke-width="6"/></g>';$("#cards").innerHTML=h;
for(h="",i=0;i<46;i++)h+='<circle cx="'+(i*173%800)+'" cy="'+(i*97%330)+'" r="'+(1.4+i%3*.8)+'"/>';$("#stars").innerHTML=h;
for(h="",i=0;i<34;i++){var bx=[8,108,188,706][i%4],q=i>>2;h+='<rect x="'+(bx+(q%2)*28+4)+'" y="'+([420,360,450,380][i%4]+(q>>1)*30)+'" width="13" height="15" opacity="'+(i*7%3?.85:.2)+'"/>'}$("#win").innerHTML=h;for(h="",i=-13;i<7;i++)h+="M"+(40+i*120)+" 514v86";A($("#posts"),"d",h);
for(h="",i=0;i<13;i++){var t=i/12,y=t<.5?(function(u){return 210*(1-u)*(1-u)+2*300*u*(1-u)+220*u*u})(t*2):(function(u){return 220*(1-u)*(1-u)+2*140*u*(1-u)+200*u*u})(t*2-1);h+='<circle cx="'+(t*800)+'" cy="'+(y+14)+'" r="22" fill="#ffd257" opacity=".22"/><circle cx="'+(t*800)+'" cy="'+(y+14)+'" r="9" fill="#ffe59a"/>'}$("#bulbs").innerHTML=h;
var TX=["Bronze and gold on skates, and 40+ hours teaching children at Don Bosco Ashalayam.","A computer science degree, a core seat on the events committee, and basketball on the side.","Ran 10+ tournaments, then helped run 45+ matches of the Ultimate Table Tennis League.","20+ digital forensic investigations. One of seven picked for government field work.","UX for three products. Usability scores up 20%, developer rework down 15%.","200+ pieces of market research, and 2,600+ app downloads in two months.","The floor you passed on the way up: 160+ meals a day with Gaurav.","14 people, video and research. BluOne Ink’s revenue up 15%, its store live in three months.","The founders’ priorities, the ISO audit, and a 5+ Years Service Award from the MD and CEO.","Masters’ Union by day. The Fig Crew, the growth agency I co-founded, by night."];
TX[9]="Masters’ Union on a scholarship, and The Fig Crew, the growth agency I co-founded.";
$("#gal").innerHTML='<div class="in"><h2>How I got to this floor.</h2><p style="margin-top:1em">Ten stops, from a skating rink to a board office. Keep scrolling and walk along the wall.</p></div>'+GS.story.map(function(s,i){return'<figure><div class="pic"><img src="/images/'+s.img+'" alt="'+s.cap+'" loading="lazy"></div><figcaption>'+s.yr+'<b>'+s.t+'</b>'+TX[i]+'</figcaption></figure>'}).join("");
$("#panel").innerHTML=fl.map(function(f,i){return'<li><button type="button" data-i="'+i+'" aria-label="Floor '+f.dataset.n+', '+f.dataset.l+'">'+f.dataset.n+'<span>'+f.dataset.l+'</span></button></li>'}).reverse().join("");
/* ---- timetable: every floor waits, then the building moves ---- */
var W,H,mob,plan=[],tot,stay=fl.map(function(f){return f.dataset.n=="6"?5.2:f.dataset.n=="G"?.25:f.dataset.n=="R"?1.5:1.15}),go=1,gw;
function size(){W=innerWidth;H=$("#stage").clientHeight;mob=W<=820;var y=0;plan=stay.map(function(s){var a=y;y+=s*H;var b=y;y+=go*H;return[a,b]});tot=plan[plan.length-1][1];$("#track").style.height=tot+H+"px";gw=$("#gal").scrollWidth-(W-$("#gal").offsetLeft)+30}
var SK=[["#f9b9a8","#ffe2b5"],["#8fd0ee","#e6f6fb"],["#6cc0ec","#d6f0fb"],["#7ab9ea","#fbe7c9"],["#f2a065","#ffd59a"],["#d9607a","#ffb07c"],["#5b3a85","#d9607a"],["#262a63","#6a4390"],["#0d1230","#2b3270"]].map(function(p){return p.map(function(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})})});
function mx(a,b,t){return"rgb("+[0,1,2].map(function(i){return Math.round(a[i]+(b[i]-a[i])*t)})+")"}
var cards=$$(".cd"),tfs=$$(".tf"),pgs=$$(".pg"),tw=$("#tower"),me=$("#me"),cur=-1,root=$("#stage"),btn=$$("#panel button"),lastY=-1;
function A(n,k,v){n.setAttribute(k,v)}
function frame(){var y=scrollY;if(Math.abs(y-lastY)>.05){lastY=y;draw(y)}requestAnimationFrame(frame)}
function draw(y){var i=0;while(i<plan.length-1&&y>=plan[i+1][0])i++;
 var a=plan[i][0],b=plan[i][1],p=cl((y-a)/(b-a)),m=i<plan.length-1?cl((y-b)/(go*H)):0,e=m*m*m*(m*(m*6-15)+10),pos=i+e,near=e>.5?i+1:i;
 tw.style.transform="translate3d(0,"+(-(fl.length-1-pos)*H)+"px,0)";$("#rails").style.backgroundPositionY=(pos*H)%74+"px";
 var s0=SK[i],s1=SK[Math.min(i+1,SK.length-1)];root.style.setProperty("--s1",mx(s0[0],s1[0],e));root.style.setProperty("--s2",mx(s0[1],s1[1],e));
 if(near!=cur){cur=near;$("#num").textContent=fl[near].dataset.n;btn.forEach(function(b){A(b,"aria-current",+b.dataset.i==near)});$("#hd").className=near>3?"lt":"";fl.forEach(function(f,k){f.style.visibility=Math.abs(k-near)<2?"visible":"hidden"})}
 /* doors, and the walk out of them */
 var op=i==0&&m==0?1:m>0?Math.max(1-ss(.1,.24,m),ss(.8,.95,m)):1,last=i==fl.length-1,out=last?ss(.05,.9,p):0;
 $(".dl").style.transform=$(".dR").style.transform="scaleX("+(1-op*.94)+")";
 var cw=$("#cab").clientWidth,far=(mob?W*.3:W*.45),st=Math.sin(out*Math.PI*9)*Math.min(1,Math.sin(out*Math.PI)*4),wv=i==0?1-ss(0,.1,m):last?ss(.88,1,p):0;me.style.zIndex=out>.02?5:1;me.style.transform="translateX("+out*far+"px) translateY("+-Math.abs(st)*4+"px)";
 A($("#lL"),"transform","rotate("+st*16+" 54 152)");A($("#lR"),"transform","rotate("+-st*16+" 66 152)");A($("#aR"),"transform","rotate("+(wv?-wv*(138+Math.sin(y/60)*9):st*14)+" 86 98)");
 $("#hint").style.opacity=y>30?0:1;
 function q(n){return n==i?p:n<i?1:0}
 var k=q(2);tfs.forEach(function(g,j){var u=ss(j*.085,j*.085+.3,k);A(g,"transform","translate("+(820-(820-(36+j*48))*u)+" 313)")});$("#meals").textContent=Math.round(160*ss(.02,.92,k))+(k>=.92?"+":"");
 k=q(3);pgs.forEach(function(g,j){var u=ss(j*.17,j*.17+.3,k+.12);A(g,"transform","translate("+(300+j*136)+" "+(80-(1-u)*330+(j%2?-4:4))+") rotate("+((j%2?-3:3)+Math.sin(u*9)*(1-u)*14)+")")});
 k=q(4);var z=k<.5?0:1,l=z?(k-.5)*2:k*2,hit=ss(.3,.52,l)*(1-ss(.64,.86,l)),sx=z?574-(1-ss(0,.28,l))*300:274;A($("#stamp"),"transform","translate("+sx+" "+(262+hit*158)+") rotate("+(1-hit)*7+")");$(".mk1").style.opacity=k>.27?1:0;$(".mk2").style.opacity=k>.77?1:0;
 k=q(5);cards.forEach(function(g,j){var u1=ss(j*.13,j*.13+.17,k),u2=ss(j*.13+.2,j*.13+.38,k);A(g,"transform","translate("+(92+220*(u1+u2))+" "+(118+j*50-(Math.sin(u1*Math.PI)+Math.sin(u2*Math.PI))*9)+")");g.querySelector(".tk").style.opacity=u2>.9?1:0});
 k=q(6);$("#gal").style.transform="translate3d("+-gw*cl((k-.03)/.94)+"px,0,0)";fl[7].style.setProperty("--p",q(7)+.001)}
var L=null;function to(i,now){var y=i==0?0:plan[i][0]+(plan[i][1]-plan[i][0])*(i==6?.02:i==8?1:.45),d=Math.min(3.2,1.1+Math.abs(y-scrollY)/H*.16);if(L)L.scrollTo(y,now?{immediate:true}:{duration:d});else scrollTo({top:y,behavior:RM||now?"auto":"smooth"})}
btn.forEach(function(b){b.onclick=function(){to(+b.dataset.i)}});$("#nm").onclick=function(e){e.preventDefault();to(0)};
fl.forEach(function(f,i){f.addEventListener("focusin",function(){if(i!=cur)to(i,true)})});root.addEventListener("scroll",function(){root.scrollTop=0});
size();lastY=-1;var rw=W;addEventListener("resize",function(){if(mob&&innerWidth==rw&&Math.abs(innerHeight-H)<130)return;rw=innerWidth;size();lastY=-1});addEventListener("load",function(){size();lastY=-1});
if(!RM&&window.Lenis&&matchMedia("(pointer:fine)").matches){L=new Lenis({lerp:.09});(function r(t){L.raf(t);requestAnimationFrame(r)})(0)}
document.addEventListener("keydown",function(e){if(e.key=="ArrowUp"||e.key=="ArrowDown"){var n=cur+(e.key=="ArrowUp"?1:-1);if(fl[n]){e.preventDefault();to(n)}}});frame()})();
