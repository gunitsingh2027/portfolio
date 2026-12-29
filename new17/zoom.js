(function(){var $=function(s){return document.querySelector(s)},$$=function(s){return[].slice.call(document.querySelectorAll(s))},RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
for(var h="",i=0;i<21;i++)h+='<i class="'+(i>17?"y":"")+(i==20?" l":"")+'"'+(i==20?" data-next":"")+'></i>';$("#mo").innerHTML=h;
/* the journey: each photograph holds the next one */
var TX=["Bronze and gold on skates, and 40+ volunteer hours teaching children at Don Bosco Ashalayam.","Computer science, the core events committee, and basketball.","I ran operations for 10+ tournaments and helped run 45+ Ultimate Table Tennis League matches with IMG Reliance and Star Sports.","20+ digital forensic investigations. I was one of seven picked for government field work.","Research, design and testing for three products. Usability scores rose 20% and developer rework fell 15%.","200+ pieces of market research, a launch plan, and 2,600+ app downloads in two months.","Three company clients, 70+ repeat customers and a lot of thalis with Gaurav.","I led 14 people across video and research, grew BluOne Ink’s revenue 15% and launched its store in three months.","The list, the audit and the $2M+ of client work you’ve already seen. Also, two office cats.","An MBA on a scholarship at Masters’ Union, and The Fig Crew, the growth agency I co-founded."],
BG=["#f98b2b","#ffb04a","#23204f","#c9b8e8","#ffd84d","#2f6f9f","#ecd5f2","#4a3527","#d3d9dc","#dfe88a"],FG=["#2a1408","#2a1408","#f4efff","#23163f","#2c2405","#f1f8ff","#4d1a62","#ffeeda","#1c2146","#1f2a10"],
box=document.createElement("div");box.innerHTML=GS.story.map(function(s,i){return'<section class="s j'+(i%2?" odd":"")+'" style="--b:'+BG[i]+';--c:'+FG[i]+'"><div class="in"><div class="ph"><img src="/images/'+s.img+'" alt="'+s.cap+'"></div><div><p class="job">'+s.yr+'</p><h2>'+s.t+'</h2><p>'+TX[i]+'</p><div class="nx" data-next></div></div></div></section>'}).join("");
var ref=$$(".s")[5];while(box.firstChild)$("#stage").insertBefore(box.firstChild,ref);
var S=$$(".s"),W,H,plan,G=[],cur=-1,last=-1,total=[1];
function ss(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)}
function size(){W=innerWidth;H=$("#stage").clientHeight;var y=0;plan=S.map(function(s,i){var j=s.classList.contains("j"),d=(i==0?.12:i==S.length-1?.25:j?.5:.8)*H,z=(i==0?1.7:j?1.05:1.35)*H,o=[y,y+d,y+d+z];y=o[2];return o});$("#track").style.height=plan[S.length-1][1]+H+"px";
 G=S.map(function(s,i){var e=s.querySelector("[data-next]");if(!e)return null;var tr=s.style.transform;s.style.transform="none";var r=e.getBoundingClientRect(),st=$("#stage").getBoundingClientRect(),x=r.left+r.width/2-st.left,y=r.top+r.height/2-st.top,w=e.offsetWidth,hh=e.offsetHeight,k=Math.max(w/W,hh/H);s.style.transform=tr;
  /* the point that stays still while everything around it grows */
  var fx=(x-k*W/2)/(1-k),fy=(y-k*H/2)/(1-k),rd=getComputedStyle(e).borderTopLeftRadius,ro=rd.indexOf("%")>0?Math.min(w,hh)*parseFloat(rd)/100:0;
  return{k:k,fx:fx,fy:fy,ix:(1-w/(k*W))/2*W,iy:(1-hh/(k*H))/2*H,ro:ro/k}});
 total=[1];G.forEach(function(g,i){if(g)total[i+1]=total[i]/g.k});last=-1}
function dark(c){var m=c.match(/\w\w/g).map(function(x){return parseInt(x,16)});return m[0]*.3+m[1]*.59+m[2]*.11<150}
var cols=S.map(function(s){return s.style.getPropertyValue("--c").trim()});
function draw(y){var i=0;while(i<S.length-1&&y>=plan[i+1][0])i++;var P=plan[i],g=G[i],d=Math.max(0,Math.min(1,(y-P[0])/(P[1]-P[0]))),m=g?Math.max(0,Math.min(1,(y-P[1])/(P[2]-P[1]))):0,e=m<.5?4*m*m*m:1-Math.pow(-2*m+2,3)/2,dr=g?.02/Math.log(1/g.k):0,t=g?dr*d+(1-dr*d)*(m*.18+e*.82):0;
 S.forEach(function(s,n){var v=n==i||n==i+1||(n==i+2&&t>.3&&!!G[i+1])||(n==i+2&&S[i+1].classList.contains('j')&&S[i].classList.contains('j'));if(!v&&s._v!==0){s._v=0;s.style.visibility="hidden"}if(v&&!s._v){s._v=1;s.style.visibility="visible"}});
 var a=S[i];if(g){var z=Math.pow(1/g.k,t),b=S[i+1],zc=g.k*z,o=g.fx+"px "+g.fy+"px",q=1-ss(.1,.82,t);
  a.style.transformOrigin=o;a.style.transform="scale("+z+")";a.style.clipPath="none";b.style.transformOrigin=o;b.style.transform="scale("+zc+")";
  b.style.clipPath=q>.001?"inset("+g.iy*q+"px "+g.ix*q+"px round "+g.ro*q+"px)":"none";var h=G[i+1],e2=S[i+2];if(h&&e2){e2.style.transformOrigin="0 0";e2.style.transform="translate("+(g.fx*(1-zc)+zc*h.fx*(1-h.k))+"px,"+(g.fy*(1-zc)+zc*h.fy*(1-h.k))+"px) scale("+zc*h.k+")";e2.style.clipPath="inset("+h.iy+"px "+h.ix+"px round "+h.ro+"px)"}}else{a.style.transform="none";a.style.clipPath="none"}
 var near=t>.72?i+1:i;if(near!=cur){cur=near;S.forEach(function(s,n){s.classList.toggle("on",n<=near)});$("#hd").style.color=cols[near]}
 var hd=g&&t>dr+.03&&t<.985;$("#hd").style.opacity=hd?0:1;$("#hd").style.visibility=hd?"hidden":"visible";
 var M=total[i]*Math.pow(g?1/g.k:1,t);$("#mag").textContent=y<30?"Scroll to zoom in":"Magnified "+fmt(M)+" times"}
function fmt(m){var u=[[1e15,"quadrillion"],[1e12,"trillion"],[1e9,"billion"],[1e6,"million"]];for(var i=0;i<u.length;i++)if(m>=u[i][0])return(m/u[i][0]).toFixed(m/u[i][0]<10?1:0)+" "+u[i][1];return m<10?m.toFixed(1):Math.round(m).toLocaleString("en-US")}
var L=null;function to(i,now){var y=i?plan[i][0]+(plan[i][1]-plan[i][0])*.3:0;L?L.scrollTo(y,now?{immediate:true}:{duration:Math.min(4,1.4+Math.abs(y-scrollY)/H*.12)}):scrollTo({top:y,behavior:RM||now?"auto":"smooth"})}
$$("[data-to]").forEach(function(a){a.onclick=function(e){e.preventDefault();to(+a.dataset.to)}});
size();var rw=W;addEventListener("resize",function(){if(W<=820&&innerWidth==rw&&Math.abs(innerHeight-H)<130)return;rw=innerWidth;size()});addEventListener("load",size);if(document.fonts)document.fonts.ready.then(size);
if(!RM&&window.Lenis&&matchMedia("(pointer:fine)").matches){L=new Lenis({lerp:.085});(function r(t){L.raf(t);requestAnimationFrame(r)})(0)}
document.addEventListener("keydown",function(e){var n=e.key=="ArrowDown"||e.key=="ArrowRight"?1:e.key=="ArrowUp"||e.key=="ArrowLeft"?-1:0;if(n&&S[cur+n]){e.preventDefault();to(cur+n)}});
window.PLAN=function(){return plan.map(function(p){return[p[0],p[1],p[2]]})};
(function f(){var y=scrollY;if(Math.abs(y-last)>.05){last=y;draw(y)}requestAnimationFrame(f)})()})();
