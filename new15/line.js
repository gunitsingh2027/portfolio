(function(){
var RM=matchMedia("(prefers-reduced-motion: reduce)").matches,$=function(s){return document.querySelector(s)};
/* journey stops, from the same data as the home page */
var ST=GS.story,TX=["Medals on skates, and a July spent teaching children at Don Bosco Ashalayam.","A computer science degree, a spot on the core events committee, and a basketball runner-up medal.","Ran operations for 10+ tournaments, and helped run 45+ matches of the Ultimate Table Tennis League with IMG Reliance and Star Sports.","20+ digital forensic investigations as an intern. One of seven picked for government field work.","UX for three products, from research to testing. Usability up 20%, developer rework down 15%.","200+ pieces of market research, one launch plan, and 2,600+ app downloads in two months.","A meal subscription with Gaurav: 160+ meals a day, 70+ repeat customers, ₹5 lakh of seed money.","Led 14 people across video and research. Grew BluOne Ink’s revenue 15% and opened its online store in three months.","The founders’ priorities, the ISO audit and $2M+ of client commitments, all delivered on time.","An MBA in technology and business on a scholarship, and The Fig Crew, the growth agency I co-founded."];
$("#trip").innerHTML=ST.map(function(s,i){return'<article class="stop"><div><p class="yr">'+s.yr+'</p><h2>'+s.t+'</h2><p>'+TX[i]+'</p></div><figure><img src="/images/'+s.img+'" alt="'+s.cap+'" '+(i>1?'loading="lazy"':'')+'></figure></article>'}).join("");
var stops=[].slice.call(document.querySelectorAll(".stop")),secs=[].slice.call(document.querySelectorAll(".ch")),txs=secs.map(function(s){return s.querySelector(".tx")});
/* look of each chapter: background, line, and the flat colour printed behind the line */
var LOOK={
tangle:["#cfe4f7","#1c2150",[["c",330,330,190,"#ffc94d"],["c",660,600,210,"#ff9d8a"]]],
portrait:["#ffc3a6","#1c2150",[["p","M334 200C330 90 420 0 510 2C600 5 680 90 670 200C665 260 645 310 612 336C612 250 560 118 470 116C410 140 370 180 350 236Z","#4a5bd0"],["p","M364 372C420 340 520 340 604 362C600 430 560 502 478 502C410 490 372 430 364 372Z","#b8573f"],["p","M-10 1000C60 900 150 690 205 588C280 550 340 530 358 536L410 662L628 432C700 520 800 570 850 598C910 640 890 740 884 1000Z","#8fd0c8"]]],
list:["#c4e8d1","#1c2150",[["r",245,205,600,740,"#ffffff"],["c",330,730,62,"#ffb52e"],["c",330,548,62,"#ffb52e"],["c",330,368,62,"#ffb52e"],["c",330,212,62,"#ffb52e"]]],
seal:["#f9c4d6","#1c2150",[["p","M400 640L330 960L470 960L500 700L590 960L720 940L620 620Z","#7f7bea"],["c",522,432,262,"#ffd45c"]]],
tiffin:["#672a7d","#ffe6bd",[["r",285,300,500,160,"#f2902b"],["r",285,470,500,160,"#c94f9b"],["r",285,642,500,170,"#f2902b"],["c",780,130,80,"#8d46a6"]]],
bubble:["#ffd21f","#1c2150",[["e",525,425,372,318,"#ffffff"],["p","M250 640L225 950L440 740Z","#ffffff"],["c",505,405,150,"#ff5a4f"]]],
trip:["#d8efe6","#1c2150",[]],
loops:["#d2cbfa","#1c2150",[["c",195,760,95,"#ffffff"],["c",420,600,125,"#ffc94d"],["c",690,400,165,"#ff8f7c"]]],
bow:["#1c2150","#ffd45c",[["e",300,410,175,150,"#e0526e"],["e",720,410,175,150,"#e0526e"],["p","M470 520L320 890L430 900L500 560L590 900L700 880L550 520Z","#a93a5c"]]]};
var N=1500,LEAD=90,F=secs.map(function(s){var k=s.dataset.f;return{k:k,bg:hex(LOOK[k][0]),ln:hex(LOOK[k][1]),bl:LOOK[k][2],p:FIGS[k]?STROKE(FIGS[k],N):null,o:new Float32Array((N+2*LEAD)*2)}}),M=N+2*LEAD;
F.forEach(function(f){f.bl.forEach(function(b){if(b[0]=="p"){b.path=new Path2D(b[1]);var n=b[1].match(/-?\d+/g).map(Number),x=0,y=0;n.forEach(function(v,i){i%2?y+=v:x+=v});b.cx=x/(n.length/2);b.cy=y/(n.length/2)}else if(b[0]=="r"){b.cx=b[1]+b[3]/2;b.cy=b[2]+b[4]/2}else{b.cx=b[1];b.cy=b[2]}})});
function hex(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}
function mix(a,b,t){return"rgb("+[0,1,2].map(function(i){return Math.round(a[i]+(b[i]-a[i])*t)})+")"}
function ss(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)}
var cv=$("#cv"),c=cv.getContext("2d"),W,H,D,mob,box,tops=[],cur=new Float32Array(M*2),vel=new Float32Array(M*2),off=new Float32Array(M*2);
function wave(u){return H*(mob?.86:.83)-Math.sin(u*Math.PI*4.5+.4)*H*(mob?.022:.035)-u*H*.03}
function size(){D=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;mob=W<=820;
 var s=mob?Math.min(W*.92,H*(H<720?.29:.425)):Math.min(W*.47,H*.86);box={s:s,x:mob?(W-s)/2:W*.955-s,y:mob?64:(H-s)/2+10};
 F.forEach(function(f){var o=f.o,i,u;if(!f.p){for(i=0;i<M;i++){u=-.04+1.08*i/(M-1);o[i*2]=u*W;o[i*2+1]=wave(u)}return}
  var k=box.s/1000,x0=box.x+f.p[0]*k,y0=box.y+f.p[1]*k,e=N-1,x1=box.x+f.p[e*2]*k,y1=box.y+f.p[e*2+1]*k,low=mob?y0:Math.max(y0,H*.9);
  for(i=0;i<LEAD;i++){u=i/LEAD;var g=u*u*(3-2*u);o[i*2]=-20+(x0+20)*u;o[i*2+1]=low+(y0-low)*g+Math.sin(u*7)*8*(1-u)}
  for(i=0;i<N;i++){o[(LEAD+i)*2]=box.x+f.p[i*2]*k;o[(LEAD+i)*2+1]=box.y+f.p[i*2+1]*k}
  for(i=0;i<LEAD;i++){u=(i+1)/LEAD;o[(LEAD+N+i)*2]=x1+(W+20-x1)*u;o[(LEAD+N+i)*2+1]=y1-Math.sin(u*3)*6}});
 tops=secs.map(function(s){return[s.offsetTop,s.offsetHeight]})}
var mx=-999,my=-999,grow=RM?1:0,t0=0,last="",lastStop=-1;
addEventListener("pointermove",function(e){if(e.pointerType!="touch"){mx=e.clientX;my=e.clientY}});document.addEventListener("pointerleave",function(){mx=my=-999});
var im=stops.map(function(s){return s.querySelector("img")});
function draw(now){if(!t0)t0=now;if(grow<1)grow=ss(0,1,(now-t0)/2600);
 var y=scrollY,i=0;while(i<secs.length-1&&y>=tops[i+1][0])i++;
 /* the figure holds while its text is pinned; it becomes the next one while the texts change places */
 var end=tops[i][0]+tops[i][1]-H,p=i<secs.length-1?Math.max(0,Math.min(1,(y-end)/H)):0,A=F[i],B=F[Math.min(i+1,F.length-1)],n=i;
 for(var q=0;q<txs.length;q++){var op=q==n?1-ss(.03,.27,p):q==n+1?ss(.72,.96,p):0;if(txs[q]._o!==op){txs[q]._o=op;txs[q].style.opacity=op}}
 var bg=mix(A.bg,B.bg,ss(.2,.8,p)),ln=mix(A.ln,B.ln,ss(.3,.7,p));if(bg+ln!=last){last=bg+ln;document.body.style.setProperty("--bg",bg);document.body.style.setProperty("--ink",ln)}
 c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);
 blobs(A,(1-ss(.02,.4,p))*(i?1:ss(.35,1,grow)));if(p>0)blobs(B,ss(.62,.98,p));
 var j,a=A.o,b=B.o,wob=RM?0:1,T=now/1000,R=mob?0:110;
 for(j=0;j<M;j++){var u=j/M,e=p<=0?0:p>=1?1:ss(0,1,Math.max(0,Math.min(1,(p*1.55-(1-u)*.55)))),sw=Math.sin(e*Math.PI),X=a[j*2]+(b[j*2]-a[j*2])*e,Y=a[j*2+1]+(b[j*2+1]-a[j*2+1])*e;
  Y+=sw*Math.sin(u*9+T*.6*wob)*H*.05;X+=sw*Math.cos(u*7)*W*.02;
  if(wob){X+=Math.sin(u*40+T*1.1)*1.3;Y+=Math.cos(u*34+T*.9)*1.3;
   var dx=X+off[j*2]-mx,dy=Y+off[j*2+1]-my,d2=dx*dx+dy*dy,fx=-off[j*2]*.09,fy=-off[j*2+1]*.09;if(R&&d2<R*R){var d=Math.sqrt(d2)||1,m=(1-d/R)*2.6;fx+=dx/d*m;fy+=dy/d*m}
   vel[j*2]=(vel[j*2]+fx)*.84;vel[j*2+1]=(vel[j*2+1]+fy)*.84;off[j*2]+=vel[j*2];off[j*2+1]+=vel[j*2+1];X+=off[j*2];Y+=off[j*2+1]}
  cur[j*2]=X;cur[j*2+1]=Y}
 var K=Math.max(2,Math.floor(M*grow));c.beginPath();c.moveTo(cur[0],cur[1]);for(j=1;j<K;j++)c.lineTo(cur[j*2],cur[j*2+1]);
 c.strokeStyle=ln;c.lineWidth=mob?2.6:Math.max(3,box.s*.0056);c.lineJoin=c.lineCap="round";c.stroke();
 trip(i,p,y,ln,bg);$("#hint").style.opacity=y>40?0:1;requestAnimationFrame(draw)}
function blobs(f,o){if(o<=0)return;var k=box.s/1000;f.bl.forEach(function(b,i){var g=ss(i*.12,.6+i*.1,o);if(!g)return;c.save();c.translate(box.x+b.cx*k,box.y+b.cy*k);c.scale(k*(.4+.6*g),k*(.4+.6*g));c.translate(-b.cx,-b.cy);c.globalAlpha=Math.min(1,g*1.4);c.fillStyle=b[b.length-1];c.beginPath();
 if(b[0]=="p")c.fill(b.path);else{if(b[0]=="c")c.arc(b[1],b[2],b[3],0,7);else if(b[0]=="e")c.ellipse(b[1],b[2],b[3],b[4],0,0,7);else if(c.roundRect)c.roundRect(b[1],b[2],b[3],b[4],22);else c.rect(b[1],b[2],b[3],b[4]);c.fill()}c.restore()})}
var ti=secs.findIndex(function(s){return s.dataset.f=="trip"});
function trip(i,p,y,ln,bg){var vis=i==ti?1-ss(.03,.27,p):i==ti-1?ss(.72,1,p):0;
 var q=Math.max(0,Math.min(1,(y-tops[ti][0])/(tops[ti][1]-H))),z=q*(stops.length-1+.6)-.3;z=Math.max(0,Math.min(stops.length-1,z));
 var near=Math.round(z);stops.forEach(function(s,k){var d=z-k,ad=Math.abs(d),o=vis?1-ss(.3,.5,ad):0,g=vis?1-ss(.38,.72,ad):0;if(s._o!==g){s._o=g;s.style.visibility=g?"visible":"hidden";s.firstChild.style.opacity=o;s.lastChild.style.opacity=g}if(g&&!RM){s.style.transform="translate3d("+(-d*70)+"px,0,0)";im[k].style.transform="translate3d(0,"+(-5+d*9)+"%,0)"}});
 if(!vis)return;c.globalAlpha=vis;for(var k=0;k<stops.length;k++){var u=.07+.86*k/(stops.length-1),J=Math.round((u+.04)/1.08*(M-1)),r=k<=z+.02?7:5;c.beginPath();c.arc(cur[J*2],cur[J*2+1],r,0,7);c.fillStyle=k<=z+.02?ln:bg;c.fill();c.strokeStyle=ln;c.lineWidth=2.5;c.stroke();
  if(!mob){c.fillStyle=ln;c.font="600 15px Bric,sans-serif";c.textAlign="center";c.globalAlpha=vis*(k==near?1:.55);c.fillText(ST[k].yr.match(/\d{4}/)[0],cur[J*2],cur[J*2+1]+34);c.globalAlpha=vis}}
 u=.07+.86*z/(stops.length-1);J=Math.round((u+.04)/1.08*(M-1));c.beginPath();c.arc(cur[J*2],cur[J*2+1],15,0,7);c.fillStyle="#ff6b57";c.fill();c.strokeStyle=ln;c.lineWidth=3;c.stroke();c.globalAlpha=1}
size();var rw=W;addEventListener("resize",function(){if(mob&&innerWidth==rw&&Math.abs(innerHeight-H)<130)return;rw=innerWidth;size()});addEventListener("load",size);if(document.fonts)document.fonts.ready.then(size);
var L=null;if(!RM&&window.Lenis&&matchMedia("(pointer:fine)").matches){L=new Lenis({lerp:.095});(function r(t){L.raf(t);requestAnimationFrame(r)})(0)}
document.querySelectorAll('header a[href^="#"]').forEach(function(a){a.onclick=function(e){e.preventDefault();var t=$(a.getAttribute("href")),y=a.getAttribute("href")=="#top"?0:t.offsetTop+4;L?L.scrollTo(y,{duration:1.8}):scrollTo({top:y,behavior:RM?"auto":"smooth"})}});
/* keyboard focus inside a chapter brings that chapter to rest */
txs.forEach(function(t,i){t.addEventListener("focusin",function(){if(t._o<.9){var y=secs[i].offsetTop+4;L?L.scrollTo(y,{immediate:true}):scrollTo(0,y)}})});
requestAnimationFrame(draw)})();
