(function(){var $=function(s){return document.querySelector(s)},$$=function(s){return[].slice.call(document.querySelectorAll(s))},RM=matchMedia("(prefers-reduced-motion: reduce)").matches,PI=Math.PI,T=window.THREE;
function cl(x){return x<0?0:x>1?1:x}function ss(a,b,x){x=cl((x-a)/(b-a));return x*x*(3-2*x)}function lerp(a,b,t){return a+(b-a)*t}function io(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}function out(x){return 1-Math.pow(1-x,4)}function back(x){x=cl(x);var c=1.2;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}
function hex(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}function mix(a,b,t){return"rgb("+[0,1,2].map(function(i){return Math.round(a[i]+(b[i]-a[i])*t)})+")"}

/* one entry per chapter.
   t: hours it covers, b: sky, o: the circle on wide screens [x, y, radius/height], m: on phones [x, y, radius/width],
   k: what the circle is, w: watch pose, c: how much city shows, i: ink */
var NAVY="#16233f",PALE="#f1f5fc",PLUM="#4a1759",
DAWN=["#b7c9e6","#86a0cf","#2a3f75","#dbe6f5","#a9bde0","#4a62a0"],GOLD=["#f0906c","#bd5a6b","#4b2a62","#f7ab84","#d0707a","#74478a"],DARK=["#263270","#1a2356","#0b1130","#36428a","#2a356f","#232d62"],
C=[
{t:[7.036,7.07],b:["#bfdcf2","#ffd9bd"],k:"sun",o:[.875,.47,.2],m:[.86,.55,.27],c:1},
{t:[7.09,7.5],b:["#cbe2f4","#ffcfae"],k:"sun",o:[.93,.2,.17],m:[.9,.42,.22],c:.9},
{t:[7.6,8.6],b:["#cbe4f8","#e2f3ea"],k:"sun",o:[.5,-.34,.16],m:[.5,-.25,.3],c:-.1},
{t:[9,9.3],b:["#0d2836","#184650"],k:"watch",fl:1,o:[.735,.565,.315],m:[.5,.3,.35],w:[-.05,-.14,.04,0],i:1},
{t:[9.4,9.6],b:["#0f2f3e","#1a4b54"],k:"watch",o:[.51,.56,.205],m:[.56,.33,.215],w:[.17,PI-1.02,0,1],i:1,lab:1},
{t:[9.7,10.2],b:["#0d2836","#164049"],k:"watch",o:[.27,.52,.66],m:[.62,.2,.44],w:[-.18,PI+.34,.08,.42,1],f:"barrel",i:1},
{t:[10.3,10.8],b:["#102e3f","#1a4354"],k:"watch",o:[.8,.5,.64],m:[.4,.2,.46],w:[-.12,PI-.4,-.1,.42,1],f:"train",i:1},
{t:[10.9,11.4],b:["#0d2836","#164049"],k:"watch",o:[.17,.5,.62],m:[.5,.24,.48],w:[-.3,PI+.42,.14,.5,1],f:"balance",i:1},
{t:[11.5,12],b:["#102e3f","#1a4354"],k:"watch",o:[.8,.52,.5],m:[.5,.2,.4],w:[-.1,PI-.36,-.12,.06],f:"bridges",i:1},
{t:[12.1,12.7],b:["#0d2836","#164049"],k:"watch",o:[.13,.5,.6],m:[.5,.2,.5],w:[-.22,PI+.46,.1,.02],f:"jewel",i:1},
{t:[13,13.3],b:["#ffc93f","#ffdf82"],k:"plate",fl:1,o:[.735,.53,.35],m:[.5,.27,.36],w:[0,PI*2,0,0],i:PLUM},
{t:[13.4,13.8],b:["#4f1a60","#742c88"],k:"plate",o:[.25,.53,.35],m:[.5,.235,.32],i:1},
{t:[13.9,14.3],b:["#ffd667","#ffeab2"],k:"pie",o:[.74,.53,.35],m:[.5,.27,.36],i:PLUM},
{t:[15,15.4],b:["#cf3520","#dc4a2c"],k:"zero",fl:1,o:[.25,.6,.31],m:[.5,.27,.29],i:1},
{t:[15.6,17],b:["#d6ecee","#eff6ee"],k:"",fl:2,o:[.9,-.6,.3],m:[.9,-.5,.4]},
{t:[17.3,18.4],b:["#ffc67c","#ff9270"],k:"lens",o:[.73,.52,.37],m:[.5,.3,.41],c:.72,y:GOLD},
{t:[18.6,19.3],b:["#322d78","#7b4a9e"],k:"ninety",o:[.26,.53,.36],m:[.5,.27,.36],y:DARK,i:1},
{t:[20,21.6],b:["#1c2558","#131940"],k:"",o:[.26,-.6,.36],m:[.5,-.5,.36],o2:[.76,1.3,.13],m2:[.76,1.2,.16],y:DARK,i:1,st:.45},
{t:[22,22.4],b:["#0b1030","#232d68"],k:"moon",o:[.765,.27,.125],m:[.76,.4,.15],c:1,y:DARK,i:1,st:1},
{t:[22.5,22.7],b:["#0d1338","#3b4186"],k:"moon",o:[.77,.34,.2],m:[.5,.26,.26],c:.82,y:DARK,i:1,st:.8}];
var CL=DAWN,S=$$(".sc"),tx=S.map(function(s){return s.querySelector(".pin>.tx")}),names=S.map(function(s){return s.dataset.n});
C.forEach(function(k,n){k.a=hex(k.b[0]);k.z=hex(k.b[1]);if(k.y)CL=k.y;else if(n<14)CL=DAWN;k.Y=(k.y||(n==14?GOLD:DAWN)).map(hex);k.ink=k.i==1?PALE:k.i||NAVY;k.inv=k.i==1?NAVY:"#ffffff";S[n].style.setProperty("--ink",k.ink);S[n].style.setProperty("--inv",k.inv);S[n].style.color=k.ink});
/* pieces */
var sky=$("#sky"),flood=$("#flood"),stars=$("#stars"),orb=$("#orb"),cv=$("#cv"),me=$("#me"),city=[$("#far"),$("#mid"),$("#near")],skin={},cards=$$(".card"),night=cards.pop(),piles=$$(".pile"),pages=$$(".pg"),stops=$$(".stop"),photos=$$("#lens img"),N=SCENES.N,ki=$$(".ki"),dv=[5,6,7,8,9].map(function(n){return $$("#v"+n+" i")}),nb=[5,6,7,8,9].map(function(n){return $("#n"+n)}),served=$$("#served img"),wa=$$("#wa>div"),plan=$$("#s16 .plan li"),ticks=$$("#ticks path"),wn=$$(".city .w"),hdr=$("header");
$$(".skin").forEach(function(s){skin[s.dataset.k]=s});
var gi=[0,0,0];N.forEach(function(n){n.k=gi[n[0]]++});
var rnd=(function(s){return function(){s=(s*16807)%2147483647;return s/2147483647}})(41);wn.forEach(function(w){w._r=rnd()});
(function(){var c=document.createElement("canvas"),x=c.getContext("2d");c.width=c.height=700;for(var i=0;i<120;i++){x.fillStyle="rgba(255,255,255,"+(.25+rnd()*.7)+")";x.beginPath();x.arc(rnd()*700,rnd()*700,.4+rnd()*1.1,0,7);x.fill()}stars.style.backgroundImage="url("+c.toDataURL()+")"})();
var LB=[["hands","You","the hands"],["barrel","Your week back","the mainspring"],["train","Stuck things closed","the gear train"],["balance","Promises kept","the balance"],["bridges","Team and know-how","bridges and jewels"]];
$("#labels").innerHTML=LB.map(function(l){return'<div class="lab"><b>'+l[1]+"</b>"+l[2]+"</div>"}).join("");var labs=$$(".lab");$("#labels").style.color=PALE;
/* where the messages scatter: x, y, depth, tilt */
var SC=[[.55,.19,40,-7],[.87,.23,-20,6],[.545,.37,60,5],[.885,.38,30,-5],[.56,.53,90,-4],[.86,.53,60,7],[.55,.69,30,6],[.885,.69,90,-6],[.715,.6,130,3],[.72,.77,70,-4],[.8,.135,-160,4],[.89,.85,-60,5],[.6,.86,-40,-3],[.64,.125,-200,-4]],
SM=[[.27,.475,40,-6],[.77,.445,0,5],[.11,.545,60,5],[.79,.80,60,-5],[.09,.635,60,-4],[.95,.555,60,6],[.25,.735,30,5],[.94,.645,60,-6],[.5,.87,90,3],[.24,.925,40,-4],[.45,.425,-160,3],[.84,.94,-60,5],[.24,.82,30,-3],[.78,.725,-60,4]];
var W,H,SH,mob,tops,far,tt0=[];
function size(){W=document.documentElement.clientWidth;mob=W<=820;H=S[0].querySelector(".pin").clientHeight||innerHeight;SH=$("#stage").clientHeight||innerHeight;document.body._h=document.body.offsetHeight;tops=S.map(function(s){return[s.offsetTop,s.offsetHeight]});far=Math.hypot(W,SH)*1.1;tt0=tx.map(function(x,n){return x?(n==15?x.offsetTop:x.offsetTop+x.children[0].offsetTop-(x.children[0].offsetParent==x?0:x.offsetTop)):0});if(R){R.setPixelRatio(Math.min(mob?1.75:2,devicePixelRatio||1));R.setSize(W,SH,false);cam.aspect=W/SH;cam.updateProjectionMatrix();vis=2*cam.position.z*Math.tan(cam.fov*PI/360)}}
/* on phones the circle takes whatever room the words leave */
function fit(k,q){var n=C.indexOf(k),r=Math.min(q[2]*W,q[2]*H*.7),x=q[0]*W,y=q[1]*H,T0=tt0[n];if(n<3||!T0||n==14||n==17||n==18)return[x,y,r];var top=58,room=T0-10-top;if(n==13)r=Math.min(r,room*.44);if(k.f)return[x,Math.min(T0-16-r*1.05,top+room/2),r];if(n==4)return[x,top+room/2,r];if(room>r*2)return[x,top+room/2,r];if(room>r*1.25){r=room/2;return[x,top+r,r]}return[x,T0-14-r,r]}
function pos(k,alt){var q=mob?(alt&&k.m2||k.m):(alt&&k.o2||k.o),rr;if(mob)return fit(k,q);else rr=q[2]*H*Math.min(1,(W/H)/(k.f?1.58:1.42));if(!mob&&k.f&&document.body.classList.contains("nogl"))rr=Math.min(rr,H*.33);return[(q[0]-(k.f=="jewel"?Math.max(0,1.6-W/H)*.2:0))*W,q[1]*H,rr]}
/* the watch */
var R,scene,cam,w,vis,v3,focus,F={barrel:[-4.2,2.6,-1.4],train:[2.6,2.6,-1.4],balance:[1.2,-4,-2],bridges:[.8,1,-2.6],jewel:[3.2,2.7,-3]},FZ={jewel:"bridges"};
function boot(){try{if(!T)throw 0;R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:"high-performance"})}catch(e){R=null;document.body.classList.add("nogl");return}
 R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;scene=new T.Scene();cam=new T.PerspectiveCamera(26,1,1,400);cam.position.z=62;scene.environment=STUDIO(R);w=WATCH();scene.add(w.root);v3=new T.Vector3();focus=new T.Vector3();size();w.root.scale.setScalar(.9);R.compile&&R.compile(scene,cam);R.render(scene,cam)}
function foc(k,e){if(!k.f||mob)return[0,0,0];var p=F[k.f];return[p[0],p[1],p[2]+w.Z[FZ[k.f]||k.f]*e]}
var ZW=[0,PI,0,0,0];
function watch(A,B,t,q,m,O,now,dt){var a=A.w||B.w||ZW,b=B.w||A.w||ZW,e=lerp(a[3],b[3],t),ab=a[4]||0,bb=b[4]||0,eb=lerp(ab,bb,ab&&!bb?ss(.35,1,m):!ab&&bb?ss(0,.6,m):t),s=O[2]/SH*vis/10.6,fa=foc(A,a[3]),fb=foc(B,b[3]);
 focus.set(lerp(fa[0],fb[0],t),lerp(fa[1],fb[1],t),lerp(fa[2],fb[2],t));var dA=A.w&&A.f||A.lab?.12:.04,dB=B.k=="plate"?0:B.f||B.lab?.12:.04;if(A.k!="watch")dA=0;
 w.root.rotation.set(lerp(a[0],b[0],t)+py*.14*idle,lerp(a[1],b[1],t)+px*.2*idle+(m>0?lerp(dA,-dB,t):dA*(q*2-1)),lerp(a[2],b[2],t));w.root.scale.setScalar(s);v3.copy(focus).multiplyScalar(s).applyEuler(w.root.rotation);
 w.root.position.set((O[0]/W-.5)*vis*cam.aspect-v3.x,(.5-O[1]/SH)*vis-v3.y,-v3.z*.35);mt+=RM?0:dt;w.P.pose(mt*1.1+scrollY*.0035,e,eb,hour);w.P.s.rotation.z=-Math.floor(mt*4)/4*PI/30;R.render(scene,cam)}
/* state */
var t0=0,it=0,px=0,py=0,ax=0,ay=0,mt=0,last=0,idle=RM?0:1,hour=7,lc="",lt="",li=-1,lh=-1,ls={},dn=-1,lit=-9;
addEventListener("pointermove",function(e){if(e.pointerType!="touch"){ax=e.clientX/W-.5;ay=e.clientY/SH-.5}});
function set(el,k,v){var c=el._c||(el._c={});if(c[k]!==v){c[k]=v;if(k.charAt(0)=="-")el.style.setProperty(k,v);else el.style[k]=v}}
function show(el,o){set(el,"visibility",o>.004?"visible":"hidden");if(o>.004)set(el,"opacity",o>.996?1:+o.toFixed(3))}
function clockText(h){var a=Math.floor(h),mi=Math.floor((h-a)*60+.001);return(a%12||12)+":"+("0"+mi).slice(-2)+(a<12?" am":" pm")}
function frame(now){requestAnimationFrame(frame);var dt=Math.min(.05,(now-last)/1000||0);last=now;if(document.hidden||!tops)return;
 if(!t0)t0=now;it=RM||scrollY>80?1:Math.max(it,cl((now-t0-150)/1900));var y=scrollY,i=0;while(i<S.length-1&&y>=tops[i+1][0])i++;var L=S.length-1,end=tops[i][0]+tops[i][1]-H,m=i<L?cl((y-end)/H):0,q=cl((y-tops[i][0])/Math.max(1,tops[i][1]-H)),A=C[i],B=C[Math.min(i+1,L)],t=io(m),mv=m>0;
 if(i==L)q=cl((y-tops[i][0])/Math.max(1,tops[i][1]-H));
 var tt=B.k=="plate"&&A.k=="watch"?io(cl(m*1.75)):i==2?io(cl(m*1.45)):t;px+=(ax-px)*.06;py+=(ay-py)*.06;
 /* time */
 hour=mv?lerp(A.t[1],B.t[0],t):lerp(A.t[0],A.t[1],q);var ct=clockText(hour);if(ct!==lt){lt=ct;$("#now").textContent=ct;$("#hh").style.transform="rotate("+hour*30+"deg)";$("#mm").style.transform="rotate("+(hour%1)*360+"deg)"}
 set($("#prog"),"strokeDasharray",(y/Math.max(1,document.body._h-H)*100).toFixed(1)+" 100");var ck=!mv&&(i>=5&&i<=9||mob&&i==11);if(ls.ck!==ck){ls.ck=ck;hdr.classList.toggle("on",ck)}var ci=m>(B.fl==1?.4:B.fl==2?.28:.5)?i+1:i;if(ci!==li){li=ci;$("#where").textContent=names[ci];hdr.style.setProperty("--ink",C[ci].ink);hdr.style.setProperty("--inv",C[ci].inv);hdr.style.color=C[ci].ink;hdr.style.setProperty("--hb",C[ci].b[0]);hdr.classList.toggle("fl",ci==14||ci==17)}
 /* words */
 wrapIn(i,m);tx.forEach(function(x,n){if(!x)return;var fl=S[n].classList.contains("flow"),fz=B.fl||B.k!=A.k||B.f||mob&&i<2,v=n==i?1-ss(0,fz?.32:.42,m):n==i+1?ss(mob&&i<2?.72:fz?.55:.44,fz?.96:.88,m):0;if(n==L&&i==L)v=1;if(n==0&&i==0&&!mv)v=ss(.12,1,it);set(x,"--v",+v.toFixed(3));set(x,"--dir",n==i?-1:1);set(x,"visibility",v>.001?"visible":"hidden")});
 /* where the circle is */
 var a=pos(A,mv),b=pos(B),O=[lerp(a[0],b[0],tt),lerp(a[1],b[1],tt),lerp(a[2],b[2],tt)];if(!mv)O=pos(A);
 if(A.k=="moon"&&i==18&&!mv)O[1]-=H*.03*(q-.0);if(i==18&&mv)O[1]-=H*.03*(1-t);
 if(i==17)O=mv?[b[0],lerp(H*1.15,b[1],ss(.15,1,m)),b[2]]:pos(A);
 if(i==0&&!mv)O[1]+=H*.1*(1-ss(0,1,q))+H*.5*(1-out(it));
 /* sky */
 var fk=mv&&B.fl,c1=mix(A.a,B.a,fk?0:ss(.1,.9,m)),c2=mix(A.z,B.z,fk?0:ss(.1,.9,m));set(sky,"--a",c1);set(sky,"--b",c2);
 if(fk){var rad,fx=O[0],fy=O[1],fo=1;if(B.fl==2){var z=1+15*Math.pow(ss(.02,1,m),2.2);fx=lerp(a[0],W/2,ss(0,.6,m));fy=lerp(a[1],H/2,ss(0,.6,m));O=[fx,fy,a[2]*z];rad=O[2]*.505;fo=ss(0,.14,m)}else rad=O[2]*.9*cl(m*12)+far*Math.pow(ss(.16,.86,m),1.7);
  set(flood,"--a",B.b[0]);set(flood,"--b",B.b[1]);set(flood,"visibility","visible");set(flood,"opacity",fo);set(flood,"clipPath","circle("+rad.toFixed(1)+"px at "+fx.toFixed(1)+"px "+fy.toFixed(1)+"px)")}else set(flood,"visibility","hidden");
 show(stars,lerp(A.st||0,B.st||0,t));
 /* what the circle is */
 var op={};if(A.k==B.k||!mv)op[A.k]=1;else{if(A.k)op[A.k]=B.k?1-ss(.56,.72,m):1-ss(.75,.95,m);if(B.k)op[B.k]=A.k?ss(.38,.54,m):1}
 if(mv&&B.fl==2)op[A.k]=1;if(i==12&&mv)op.pie=1-ss(.4,.55,m);var zt=i==13?1-ss(0,.12,m):i==12?ss(.62,.82,m):1,pf=i==12?1-ss(.02,.22,m):1;if(ls.pf!==pf){ls.pf=pf;$("#pt").setAttribute("opacity",pf)}if(ls.zt!==zt){ls.zt=zt;$("#zt").setAttribute("opacity",zt)}
 var wo=op.watch||0,off=O[1]<-O[2]*1.1||O[1]>SH+O[2]*1.1;if(!R&&wo){op.still=wo}
 for(var k in skin)show(skin[k],off?0:op[k]||0);var os=O[2]*(wo&&R?.965:1)/432;set(orb,"transform","translate3d("+O[0].toFixed(2)+"px,"+O[1].toFixed(2)+"px,0) scale("+os.toFixed(4)+")");
 if(R){show(cv,wo);if(wo>.004)watch(A,B,tt,q,m,O,now,dt)}
 /* labels on the open watch */
 var lv=mob||!R?0:i==4?1-ss(0,.16,m):i==3?ss(.86,1,m):0;labs.forEach(function(l){show(l,lv)});if(lv){var ps=LB.map(function(l,j){v3.set({hands:0,barrel:-4.2,train:2.6,balance:.6,bridges:0}[l[0]],-9.5,w.Z[l[0]]);w.root.localToWorld(v3);v3.project(cam);return{j:j,x:(v3.x*.5+.5)*W}}).sort(function(a,b){return a.x-b.x}),gap=Math.min(200,W*.145);for(var r=0;r<8;r++)for(k=1;k<ps.length;k++){var oo=gap-(ps[k].x-ps[k-1].x);if(oo>0){ps[k].x+=oo/2;ps[k-1].x-=oo/2}}ps.forEach(function(p){labs[p.j].style.transform="translate3d("+p.x+"px,"+(H-124)+"px,0)"})}
 /* the city */
 var c5=mob&&H<720&&(i<3||i==14||i==15||i==16)?.55:1,cc=lerp(A.c*c5||(A.c===0?0:-.1),B.c*c5||-.1,mv?(A.c>0&&!(B.c>0)?ss(0,.7,m):!(A.c>0)&&B.c>0?ss(.3,1,m):t):0),ch=city[0].offsetHeight||400;if(cc>-.09){city.forEach(function(e,n){set(e,"visibility","visible");var dep=[.7,.88,1.06][n];e.style.transform="translate3d("+(-px*[8,20,42][n]*idle-(mob?[60,120,205][n]:0)).toFixed(1)+"px,"+((1-cc)*ch*dep*1.25+(i==0&&it<1?ch*dep*(1-out(cl(it*1.5-n*.12))):0)).toFixed(1)+"px,0)";set(e,"--c",mix(A.Y[n],B.Y[n],t));set(e,"--w",mix(A.Y[n+3],B.Y[n+3],t))})}else city.forEach(function(e){set(e,"visibility","hidden")});
 var lg=i<14?-1:i==14?0:i==15?lerp(.05,.3,q):i==16?.35:i==17?.8:i==18?lerp(.8,-.01,ss(.05,.72,q)):-.01;if(Math.abs(lg-lit)>.012||(lg<0)!=(lit<0)){lit=lg;wn.forEach(function(e){var on=e._r<lg;if(e._on!==on){e._on=on;e.classList.toggle("on",on)}})}var rm=i>=16||i==15&&q>.6;if(ls.rm!==rm){ls.rm=rm;$("#room").style.opacity=rm?1:0}
 /* me */
 var mo=i==0?1:i==1?1:0;set(me,"visibility",mo?"visible":"hidden");if(mo){var mh=me.offsetHeight,mw=mh*900/1870,mx=mob?.53:lerp(W<1200?.72:.665,.7,i==0?t:1),my=(mob?H*(H<720?.585:.505):SH*.145)+(i==1?SH*1.05*ss(0,.85,m):0)+(i==0&&!mv?0:0);me.style.transform="translate3d("+(mx*W-mw/2-px*14*idle).toFixed(1)+"px,"+(my+(it<1?SH*.95*(1-out(cl(it*1.35-.2))):0)).toFixed(1)+"px,0)"}
 messages(i,q,m,O,now);
 /* the page of each chapter that moves on its own */
 var pl=i==9?0:i==10?1:i==11?2:0;if(i>=9&&i<=12)ki.forEach(function(g,n){var u=i==9?0:i==10?back(ss(.02+n*.1,.2+n*.1,q*1.15)):i==11?1-ss(.1+n*.13,.24+n*.13,q):0;if(i==9&&m>.55)u=back(cl((m-.6-n*.02)*4))*(n<1?1:0);if(i==10&&n==0)u=1;if(g._u!==u){g._u=u;var X=+g.dataset.x,Y=+g.dataset.y;g.setAttribute("transform","translate("+X+" "+Y+") scale("+Math.max(.001,u).toFixed(3)+") translate("+-X+" "+-Y+")")}});
 if(i==11||i==12){var e1=i==11?0:ss(.0,.42,q),e2=i==11?0:ss(.4,.56,q);if(ls.e!==e1+e2){ls.e=e1+e2;$("#eat").setAttribute("stroke-dasharray",90*e1+" 110");$("#left").setAttribute("stroke-dasharray",20*e2+" 110");$("#pt1").setAttribute("opacity",ss(.75,1,e1));$("#pt2").setAttribute("opacity",e2)}}
 if(i>=4&&i<=9)work(i,q,m);
 if(i>=10&&i<=12)served.forEach(function(g,n){var u=i==11?io(cl((q*3.15-n-.12)*2.6)):i>11?1:0;if(g._u!==u){g._u=u;g.style.visibility=u>0?"":"hidden";g.style.clipPath=u<1?"circle("+(u*51).toFixed(2)+"% at 50% 50%)":"circle(50%)";g.style.transform="scale("+lerp(1.25,1.02,u).toFixed(3)+")"}});
 if(i==10||i==11||i==12)wa.forEach(function(d,n){var u=i==11?q:i>11?1:0;set(d,"--o",n==0?1:+ss(n*.3-.08,n*.3+.02,u).toFixed(2));set(d,"--o2",+ss(n*.3+.06,n*.3+.16,u).toFixed(2))});
 var pv=i==12?ss(.62,.95,m):i==13?1-ss(0,.22,m):0;pages.forEach(function(g,n){show(g,pv);if(pv>.004){var d=n-1,dr=i==13?q:0,gw=g.offsetWidth,sc=O[2]*.86/(gw*1.5)*1.02;var X=O[0]+d*gw*.86*sc-gw/2,Y=O[1]-O[2]*lerp(.72,1.0,ss(-.2,.5,dr))+Math.abs(d)*26*sc-gw*.75+(1-pv)*H*.22;g.style.zIndex=n==1?3:2;g.style.transform="translate3d("+X.toFixed(1)+"px,"+Y.toFixed(1)+"px,0) rotate("+(d*lerp(5,12,ss(-.2,.6,dr))-1)+"deg) scale("+sc.toFixed(3)+")"}});
 journey(i,q,m);
 var nn=i==16?Math.max(1,Math.min(90,Math.round(cl(q*1.14)*90))):i>16?90:1;if(i>=15&&i<=17&&nn!==dn){dn=nn;ticks.forEach(function(p,n){var on=n<nn;if(p._on!==on){p._on=on;p.setAttribute("stroke",on?"#ffb71f":"#fff");p.setAttribute("opacity",on?1:.28)}});$("#dn").textContent=nn;$("#dw").textContent=nn<31?"listen and map":nn<61?"fix the loop":"hand over a system"}
 if(i==16||i==15)plan.forEach(function(p,n){set(p,"--on",i==15?0:+cl(cl(q*1.14)*3-n).toFixed(3))});
 var fc=i==18?ss(.5,.85,m):i==19?1:0;if(ls.f!==fc){ls.f=fc;$("#face").setAttribute("opacity",fc)}
 var no=i==18?ss(.42,.6,q)*(1-ss(0,.25,m)):0;show(night,no);if(no>.004){var nx=mob?W*.5:Math.min(W*.765,W-160),nyy=mob?H*.56:H*.535;night.style.transform="translate3d("+nx+"px,"+(nyy+(1-no)*40)+"px,0) scale("+(mob?1.06:1.14)+")"}}
function wrapIn(i,m){[14,17].forEach(function(n){set(S[n].firstElementChild,"opacity",i==n-1?+ss(.5,.85,m).toFixed(3):1)})}
var NUM=[function(u){return Math.round(10*u)+(u>.97?"+":"")},function(u){return Math.round(lerp(18,3,u))},function(u){return"$"+(u>.97?"2M+":(2*u).toFixed(1)+"M")},function(u){return Math.round(14*u)},function(u){return Math.round(30*u)+"%"}],
LIT=[function(u){return[0,19*u]},function(u){return[0,lerp(18,3,u)]},function(u){return[0,lerp(14,3,u)]},function(u){return[0,14*u]},function(u){return[0,3*u]}];
function work(i,q,m){for(var n=0;n<5;n++){var c=n+5,u=i==c?ss(-.12,.5,q):i==c-1?ss(-.12,.5,0)*ss(.4,1,m):i>c?1:0;if(nb[n]._u===u)continue;nb[n]._u=u;var t=NUM[n](u);if(nb[n]._t!==t)nb[n].textContent=nb[n]._t=t;var L=LIT[n](u);dv[n].forEach(function(d,k){set(d,"--o",+cl(L[1]-k).toFixed(2))})}}
/* the morning's messages: gather round, sort themselves, then disappear into the clock */
function messages(i,q,m,O,now){var f=i==0?m:i==1?1+m:i==2?2+m:9;if(f>=2.72){cards.forEach(function(c){set(c,"visibility","hidden")});piles.forEach(function(p){show(p,0)});return}
 var P=mob?SM:SC,cw=W/2,Q=pos(C[3]),s1=mob?.7:Math.min(1.35,W/1380),sr=mob?Math.min(.98,(W-40)/300):Math.min(1.3,W/1330,H*.6/456),gy=[.315,.545,.795],hs=[.875,.52,.9],y0=H*(mob?0:.395);
 cards.forEach(function(c,n){var p=P[n],g=N[n][0],k=N[n].k,h0=mob?H>=720&&(n==7||n==3):(n==1||n==5||n==7),dp=1+p[2]*idle*.0011,fl=RM?0:Math.sin(now*.0008+n*1.7)*5,dr=i==1?q:i==0?0:1,x1=p[0]*W-px*p[2]*.5*idle,y1=p[1]*H+fl-(dr-.5)*(p[2]+160)*.14-py*p[2]*.3*idle,sA=s1*dp,x2=mob?cw:cw+(g-1)*W*.285,y2=mob?gy[g]*H+Math.min(k,2)*12:y0+k*75*sr,sB=sr*(mob?1-Math.min(k,3)*.04:1),X,Y,s,o=1,rz=p[3];
  if(f<1){var e=h0?1:back(cl(f*1.7-n*.045));X=lerp(P==SM?W*.53:W*.68,x1,e);Y=lerp(H*.62,y1,e);s=lerp(.2,sA,cl(e));o=h0?ss(.62+n*.02,.8+n*.02,it):cl(e*2.4);if(h0)s*=lerp(.7,1,o);if(h0)Y+=(1-f)*(mob?0:H*.03)}
  else if(f<2){var u=back(ss(0,1,cl((f-1)*1.5-(k*.05+g*.06))));X=lerp(x1,x2,u);Y=lerp(y1,y2,u);s=lerp(sA,sB,u);rz=lerp(rz,0,u);if(mob&&k>2)o=1-ss(.5,1,u)}
  else{var v=io(cl((f-2)*2-(k*.06+g*.05)));X=lerp(x2,Q[0],v);Y=lerp(y2,Q[1],v);s=lerp(sB,.12,v);rz=v*(g-1)*-30;o=(mob&&k>2?0:1)*(1-ss(.8,1,v))}
  set(c,"visibility",o>.01?"visible":"hidden");if(o>.01){c.style.zIndex=f>=1.5?20-k:Math.round(10+p[2]/20);set(c,"opacity",+o.toFixed(2));c.style.transform="translate3d("+X.toFixed(1)+"px,"+Y.toFixed(1)+"px,0) rotate("+rz.toFixed(2)+"deg) scale("+s.toFixed(3)+")"}});
 piles.forEach(function(h,g){var v=f<1?0:f<2?ss(.72,.98,f-1):1-ss(0,.2,f-2);show(h,v);if(v>.004)h.style.transform="translate3d("+(mob?22:cw+(g-1)*W*.285-136*sr)+"px,"+(mob?gy[g]*H-33*sr-(H<720?44:52):y0-33*sr-76)+"px,0)"})}
/* ten years through one lens: each photo opens inside the last */
function journey(i,q,m){if(!(i==15||i==14&&m>0||i==16))return;var n=stops.length,z=i==15?Math.max(0,Math.min(n-1,q*(n-.3)-.35)):i==16?n-1:0,vv=i==15?1-ss(0,.3,m):i==14?ss(.68,.99,m):0;
 stops.forEach(function(s,k){var d=z-k,o=(1-ss(.36,.5,Math.abs(d)))*vv;show(s,o);if(o>.004&&!RM)s.style.transform="translate3d(0,"+(-d*80).toFixed(1)+"px,0)"});
 photos.forEach(function(f,k){var u=k==0?1:io(cl((z-k+.78)/.56)),vis1=u>0&&k>z-1.4;set(f,"visibility",vis1?"":"hidden");if(vis1){set(f,"clipPath",u<1?"circle("+(u*72).toFixed(2)+"% at 50% 50%)":"none");set(f,"transform","scale("+(k==0||u>=1?1.02+.16*cl(z-k+.22):lerp(1.5,1.02,u)).toFixed(4)+")")}});
 var a=z/n*360;if(ls.z!==a){ls.z=a;$("#bead").setAttribute("transform","rotate("+a.toFixed(2)+" 500 500)");$("#arc").setAttribute("stroke-dasharray",(a/3.6).toFixed(2)+" 100")}}
/* New Delhi's own time, for the last clock */
function delhi(){var d=new Date(Date.now()+(330+0)*6e4),h=d.getUTCHours()+d.getUTCMinutes()/60;$("#fh").setAttribute("transform","rotate("+h*30+" 500 500)");$("#fm").setAttribute("transform","rotate("+(h%1)*360+" 500 500)");$("#foot").textContent="The moon tells the real time in New Delhi: "+clockText(h)+(h<7||h>=22.5?". I’ll read it first thing.":". I’m up.")}delhi();setInterval(delhi,2e4);
/* smooth wheel, links, sheets */
var LN=null;if(!RM&&window.Lenis&&matchMedia("(pointer:fine)").matches){LN=new Lenis({lerp:.09,prevent:function(n){return n.closest&&n.closest("dialog")}});(function r(t){LN.raf(t);requestAnimationFrame(r)})(0)}
function go(n){size();var y=n?tops[n][0]+(S[n].classList.contains("flow")?0:H*.12):0,d=Math.abs(y-scrollY)/H;if(d>7){/* long jumps: skip the middle, keep the arrival */var s=Math.max(0,y-H*1.3*(y>scrollY?1:-1));LN?LN.scrollTo(s,{immediate:true,force:true}):scrollTo({top:s,behavior:"instant"})}LN?LN.scrollTo(y,{duration:Math.min(2.4,1.3+d*.12),force:true}):scrollTo({top:y,behavior:RM?"auto":"smooth"})}
function sheet(id){var d=$("#"+id);d.showModal();LN&&LN.stop();d.scrollTop=0}
$("#hours").innerHTML=[0,2,3,5,6,7,8,9,10,12,13,14,15,16,17,19].map(function(n){return'<li><a href="#s'+n+'"><b>'+clockText(C[n].t[0])+"</b><span>"+names[n]+"</span></a></li>"}).join("");
$$("dialog").forEach(function(d){d.addEventListener("close",function(){LN&&LN.start()});d.addEventListener("click",function(e){if(e.target==d)d.close()})});
$("#clock").onclick=function(){var c=null;$$("#hours a").forEach(function(a){var n=+a.getAttribute("href").slice(2);a.classList.remove("on");if(n<=li)c=a});c&&c.classList.add("on");sheet("plan")};
$$("[data-open]").forEach(function(b){b.onclick=function(){sheet(b.dataset.open)}});
$$('a[href^="#"]').forEach(function(a){a.addEventListener("click",function(e){var h=a.getAttribute("href"),n=h=="#desk"?14:+h.slice(2);e.preventDefault();var d=a.closest("dialog");if(d){d.close();setTimeout(function(){go(n)},80)}else go(n);if(n==14&&h=="#desk")$("#chips button").focus({preventScroll:true})})});
tx.forEach(function(x,n){x&&x.addEventListener("focusin",function(){if((x._c&&x._c["--v"]||0)<.9){var y=tops[n][0]+6;LN?LN.scrollTo(y,{immediate:true}):scrollTo(0,y)}})});
$$("#chips button").forEach(function(b){b.onclick=function(){var f=b.dataset.f;$$("#chips button").forEach(function(c){c.setAttribute("aria-pressed",c==b)});$$(".it").forEach(function(d){d.hidden=f=="lead"?!d.dataset.l:!!f&&d.dataset.t!=f;d.classList.add("on")});size()}});
/* the full case behind each number */
function esc(x){return x}function openCase(n){var c=SCENES.CASES[n],nx=n<4?'<button type="button" class="btn" id="nx">Next: '+SCENES.CASES[n+1].h+"</button>":"",d=$("#case");$("#casein").innerHTML='<h2 id="caseh">'+c.h+'</h2><p class="cr">'+c.r+"</p><h3>What was stuck</h3><p>"+c.a+"</p><h3>What I did</h3><ul>"+c.b.map(function(x){return"<li>"+x+"</li>"}).join("")+'</ul><h3>What changed</h3><dl class="cc">'+c.c.map(function(x){return"<div><dt>"+x[0]+"</dt><dd>"+x[1]+"</dd></div>"}).join("")+"</dl>"+(c.n?'<p class="cn">'+c.n+"</p>":"")+'<div class="row">'+nx+'<a href="mailto:gunitsingh77@gmail.com?subject='+encodeURIComponent("About "+c.h.toLowerCase())+'">Ask me about this</a></div>';
 d.open||sheet("case");d.scrollTop=0;$("#nx")&&($("#nx").onclick=function(){openCase(n+1);$("#case .x").focus()})}
$$("[data-case]").forEach(function(b){b.onclick=function(){openCase(+b.dataset.case)}});
/* hand me one thing: the answer, and the page remembers it */
function mail(h){return"mailto:gunitsingh77@gmail.com?subject="+encodeURIComponent("Handing you "+h.k)+"&body="+encodeURIComponent("Hi Gunit,\n\nThe thing that’s been on my list longest is "+h.k+". Here’s where it stands:\n\n")}
function pick(n){var h=SCENES.HAND[n];$$("#picks button").forEach(function(b,k){b.setAttribute("aria-pressed",k==n)});var R1=$("#reply");R1.innerHTML='<div class="rp"><h3>Good. Here’s what I’d do first.</h3><ol>'+h.f.map(function(x){return"<li>"+x+"</li>"}).join("")+'</ol><p class="pf"><b>Where I’ve done it</b>'+h.d+'</p><div class="row"><a class="btn" href="'+mail(h)+'">Hand it to me by email</a></div></div>';
 night.querySelector("div").innerHTML="<b>Gunit</b>I have "+h.k.replace(/^my /,"your ")+". Nothing needs you until morning.";$("#lastp").textContent="You picked "+h.k.replace(/^my /,"your ")+". Send me where it stands, and I’ll tell you how I’d get it moving.";$("#lastb").textContent="Email me about "+h.k.replace(/^my /,"your ");$("#lastb").href=mail(h);
 if(mob){var y=R1.getBoundingClientRect().top+scrollY-120;LN?LN.scrollTo(y,{duration:1}):scrollTo({top:y,behavior:RM?"auto":"smooth"})}setTimeout(size,60)}
$$("#picks button").forEach(function(b){b.onclick=function(){pick(+b.dataset.i)}});
if(!RM&&window.IntersectionObserver){var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add("on");io2.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});$$(".it,.kit>div,.steps li,.pol figure,.picks button").forEach(function(e){var j=[].indexOf.call(e.parentNode.children,e);e.style.setProperty("--j",e.classList.contains("it")?0:j%6);e.classList.add("rv");io2.observe(e)})}
size();var rw=W;addEventListener("resize",function(){var n=document.documentElement.clientWidth;if(mob&&n==rw&&Math.abs(innerHeight-SH)<160)return;rw=n;size()});addEventListener("load",size);if(window.ResizeObserver)new ResizeObserver(function(){var h=document.body.offsetHeight;if(h!==ls.bh){ls.bh=h;size()}}).observe(document.body);
requestAnimationFrame(frame);
function later(){setTimeout(boot,60)}if(document.fonts&&document.fonts.load)Promise.race([document.fonts.load("600 50px Gab"),new Promise(function(r){setTimeout(r,1500)})]).then(later,later);else later()})();
