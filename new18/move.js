(function(){var $=function(s){return document.querySelector(s)},$$=function(s){return[].slice.call(document.querySelectorAll(s))},RM=matchMedia("(prefers-reduced-motion: reduce)").matches,PI=Math.PI,T=THREE;
function cl(x){return x<0?0:x>1?1:x}function ss(a,b,x){x=cl((x-a)/(b-a));return x*x*(3-2*x)}function io(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
/* journey */
var TX=["Bronze and gold on skates, and 40+ hours teaching children at Don Bosco Ashalayam.","A computer science degree, a core seat on the events committee, and basketball.","Operations for 10+ tournaments, then 45+ matches of the Ultimate Table Tennis League with IMG Reliance and Star Sports.","20+ digital forensic investigations. One of seven picked for government field work.","UX for three products, from research to testing. Usability up 20%, developer rework down 15%.","200+ pieces of market research, one launch plan, 2,600+ app downloads in two months.","A meal subscription with Gaurav, from an idea to 160+ meals a day.","A team of 14. BluOne Ink’s revenue up 15%, and its online store live in three months.","The founders’ priorities, the ISO audit, and a 5+ Years Service Award from the MD and CEO.","An MBA in technology and business, and The Fig Crew, the agency I co-founded."];
$("#trip").innerHTML=GS.story.map(function(s,i){return'<article class="stop"><figure><img src="/images/'+s.img+'" alt="'+s.cap+'"'+(i>1?' loading="lazy"':'')+'></figure><p class="yr">'+s.yr+'</p><h3>'+s.t+'</h3><p>'+TX[i]+'</p></article>'}).join("");
var LB=[["hands","The hands","That’s you"],["barrel","The mainspring","Priorities"],["train","The gear train","Teams that mesh"],["balance","The balance","A steady beat"],["bridges","Bridges and jewels","Less friction"]];
$(".labels").innerHTML=LB.map(function(l){return"<div><b>"+l[1]+"</b>"+l[2]+"</div>"}).join("");var lbs=$$(".labels div");
var S=$$(".sc"),tx=S.map(function(s){return s.querySelector(".tx")}),stops=$$(".stop"),steps=$$(".plan li"),d=new Date();
function hr(){d=new Date();return d.getHours()%12+d.getMinutes()/60+d.getSeconds()/3600}
(function(){var h=d.getHours(),m=("0"+d.getMinutes()).slice(-2),t=(h%12||12)+":"+m+(h<12?" am":" pm");$("#now").textContent="It’s "+t+" where you are. "+(h<6||h>=22?"I’ll read it first thing.":"Good time to talk.")})();
/* the choreography: one pose per chapter. x,y are fractions of the screen; f is what the camera looks at */
var L1="#d5dee6",D1="#10262f",K=[
{rx:-.1,ry:-.42,rz:.1,x:.235,y:-.055,s:.95,e:0,bg:L1,c:10.16,my:.21},
{rx:-.12,ry:PI+.42,rz:-.06,x:-.235,y:-.055,s:.97,e:0,bg:D1,c:10.3,my:.21},
{rx:.17,ry:PI-1.02,rz:0,x:.01,y:-.075,s:.57,e:1,bg:"#16323c",c:10.4,ms:.25,mx:.09,my:.2,lab:1},
{rx:-.18,ry:PI+.34,rz:.08,x:-.2,y:0,s:1.78,e:.42,eb:1,f:"barrel",bg:D1,c:10.5,ms:.58,mx:.12,my:.28},
{rx:-.12,ry:PI-.4,rz:-.1,x:.3,y:0,s:1.72,e:.42,eb:1,f:"train",bg:"#17333a",c:10.6,ms:.6,mx:-.1,my:.27},
{rx:-.3,ry:PI+.42,rz:.14,x:-.3,y:0,s:1.8,e:.5,eb:1,f:"balance",bg:D1,c:10.7,ms:.64,my:.2},
{rx:-.1,ry:PI-.36,rz:-.12,x:.29,y:-.02,s:1.36,e:.06,f:"bridges",bg:"#17333a",c:10.8,ms:.54,my:.24},
{rx:-.3,ry:.34,rz:.4,x:-.25,y:-.03,s:.98,e:0,bg:"#aeb6bc",c:13.38,stop:1,my:.24,ms:.46},
{rx:0,ry:.24,rz:0,x:-.26,y:-.055,s:.98,e:0,bg:"#dbe3ea",c:13,my:.3,ms:.33},
{rx:.62,ry:-.7,rz:.3,x:.35,y:-.05,s:.76,e:.32,bg:L1,c:23,ms:.24,my:.36},
{rx:-.02,ry:0,rz:0,x:0,y:.15,s:.76,e:0,bg:D1,c:24,ms:.36,my:.27,ring:1},
{rx:-.06,ry:-.3,rz:.04,x:.235,y:-.055,s:.97,e:0,bg:L1,c:36+hr(),now:1,my:.21}];
var hex=function(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})};K.forEach(function(k){k.B=hex(k.bg);k.d=(k.B[0]+k.B[1]+k.B[2])/3<110?1:0});
function mix(a,b,t){return"rgb("+[0,1,2].map(function(i){return Math.round(a[i]+(b[i]-a[i])*t)})+")"}var INK=[20,36,58],PAP=[238,243,246];
var W,H,mob,tops,R,scene,cam,w,ring=[],ok=false,vis;
function size(){W=innerWidth;H=$(".pin").clientHeight||innerHeight;mob=W<=820;tops=S.map(function(s){return[s.offsetTop,s.offsetHeight]});if(ok){R.setPixelRatio(Math.min(mob?1.75:2,devicePixelRatio||1));R.setSize(W,innerHeight,false);cam.aspect=W/innerHeight;cam.updateProjectionMatrix();vis=2*cam.position.z*Math.tan(cam.fov*PI/360)}}
function boot(){try{R=new T.WebGLRenderer({canvas:$("#cv"),alpha:true,antialias:true,powerPreference:"high-performance"})}catch(e){document.body.classList.add("nogl");return}
 R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;scene=new T.Scene();cam=new T.PerspectiveCamera(26,1,1,400);cam.position.z=62;scene.environment=STUDIO(R);w=WATCH();scene.add(w.root);
 /* ninety ticks, one per day */
 var g=new T.Group(),geo=new T.BoxGeometry(.13,1.05,.13);for(var i=0;i<90;i++){var a=(11+338*i/89)*PI/180,m=new T.Mesh(geo,new T.MeshStandardMaterial({color:"#5d7480",metalness:.3,roughness:.5,emissive:"#ff3a1c",emissiveIntensity:0}));m.position.set(Math.sin(a)*12.1,Math.cos(a)*12.1,-.3);m.rotation.z=-a;g.add(m);ring.push(m)}w.root.add(g);w.ring=g;
 for(i=1;i<=10;i++){var mk=w.P.marks[i%12];if(mk)mk.material=mk.material.clone()}
 ok=true;size();$("#cv").classList.add("on")}
var focus=new T.Vector3(),v3=new T.Vector3(),F={barrel:[-4.2,2.6,-1.4],train:[2.6,2.6,-1.4],balance:[1.2,-4.0,-2],bridges:[1.5,1.2,-2.6]};
function foc(k,e){if(!k.f)return[0,k.f?0:.4,0];var p=F[k.f];return[p[0],p[1],p[2]+w.Z[k.f]*e]}
var cur=null,mt=0,run=1,last=0,px=0,py=0,tx0=0,ty0=0,sig="",lastBg="";
addEventListener("pointermove",function(e){if(e.pointerType!="touch"){tx0=e.clientX/W-.5;ty0=e.clientY/H-.5}});
function lerp(a,b,t){return a+(b-a)*t}
function frame(now){requestAnimationFrame(frame);var dt=Math.min(.05,(now-last)/1000||0);last=now;if(document.hidden)return;
 var y=scrollY,i=0;while(i<S.length-1&&y>=tops[i+1][0])i++;var end=tops[i][0]+tops[i][1]-H,m=i<S.length-1?cl((y-end)/H):0,t=io(m),q=cl((y-tops[i][0])/Math.max(1,tops[i][1]-H)),A=K[i],B=K[Math.min(i+1,K.length-1)];
 /* words */
 tx.forEach(function(x,n){var v=n==i?1-ss(.0,.3,m):n==i+1?ss(.66,.98,m):0,dir=n==i?-1:1;if(x._v!==v){x._v=v;x.style.setProperty("--v",v);x.style.setProperty("--dir",dir);x.style.visibility=v>.001?"visible":"hidden"}});
 var bt=ss(.22,.78,m),bg=mix(A.B,B.B,bt),dk=lerp(A.d,B.d,ss(.35,.65,m)),fg=mix(INK,PAP,dk);if(bg+fg!=lastBg){lastBg=bg+fg;var st=document.body.style;st.setProperty("--bg",bg);st.setProperty("--fg",fg);st.setProperty("--ga",lerp(.72,.09,dk))}
 $("#hint").style.opacity=y>30?0:1;
 /* journey: the hands sweep, the card follows */
 var z=-1;if(i==8||i==7&&m>.5){var zz=i==8?q*(stops.length-.2)-.4:0;z=Math.max(0,Math.min(stops.length-1,zz));var vv=i==8?1-ss(0,.3,m):ss(.66,.98,m);stops.forEach(function(s,k){var dd=z-k,ad=Math.abs(dd),o=(1-ss(.28,.5,ad))*vv;if(s._o!==o+dd){s._o=o+dd;s.style.visibility=o?"visible":"hidden";s.style.opacity=o;if(o&&!RM){s.style.transform="translate3d(0,"+(-dd*90)+"px,0)";s.querySelector("img").style.transform="translate3d(0,"+(-6-dd*10)+"%,0)"}}})}
 var pd=i==10?q*1.12:i>10?1:0;if(i>8)steps.forEach(function(s,k){s.style.setProperty("--on",cl(pd*3-k))});
 if(!ok)return;
 px+=(tx0-px)*.06;py+=(ty0-py)*.06;
 var e=lerp(A.e,B.e,t),eb=lerp(A.eb||0,B.eb||0,A.eb&&!B.eb?ss(.35,1,m):!A.eb&&B.eb?ss(0,.6,m):t),sm=mob;
 var s=mob?lerp(A.ms||.5,B.ms||.5,t):lerp(A.s,B.s,t);if(!mob)s*=Math.min(1,(W/H)/1.45);else s*=Math.min(1,.32+H/1240);
 var fa=foc(A,A.e),fb=foc(B,B.e);focus.set(lerp(fa[0],fb[0],t),lerp(fa[1],fb[1],t),lerp(fa[2],fb[2],t));
 var up=mob?Math.max(0,1-H/800)*.2:0,X=mob?lerp(A.mx||0,B.mx||0,t):lerp(A.x,B.x,t),Y=mob?lerp(A.my,B.my,t)+up:lerp(A.y,B.y,t),idle=RM?0:1;
 var rx=lerp(A.rx,B.rx,t)+py*.16*idle+(i==2||i==1?0:0),ry=lerp(A.ry,B.ry,t)+px*.24*idle+(q-.5)*(A.now||A.ring||i==8?0:.22)*(1-m)+(m>0?.11*(1-m)*0:0),rz=lerp(A.rz,B.rz,t);
 /* keep the drift continuous when a chapter hands over */
 var dA=(A.now||A.ring||i==8)?0:.11,dB=(B.now||B.ring||i+1==8)?0:-.11;ry=lerp(A.ry,B.ry,t)+px*.24*idle+(m>0?lerp(dA,dB,t):dA*(q*2-1));
 w.root.rotation.set(rx,ry,rz);w.root.scale.setScalar(s);v3.copy(focus).multiplyScalar(s).applyEuler(w.root.rotation);w.root.position.set(X*vis*cam.aspect-v3.x,Y*vis-v3.y,-v3.z*.35);
 var c=lerp(A.c,B.c,t);if(i==8)c=m>0?lerp(22,B.c,t):13+z;if(i==7&&m>0)c=lerp(A.c,13,t);if(i==9&&m==0)c=23;if(i==11)c=36+hr();
 var rt=lerp(A.stop?0:1,B.stop?0:1,ss(.2,.8,m));run+=(rt-run)*.05;if(run<.01)run=0;mt+=dt*run*(RM?0:1);var mv=mt*1.1+y*.0035*(A.stop&&m==0?0:1);
 if(A.stop&&m==0)mv=frame.hold||mv;else frame.hold=mv;w.P.pose(mv,e,eb,c);w.P.s.rotation.z=-Math.floor(mt*4+.001)/4*PI/30-(y*.002)*(A.stop?0:1);
 for(var k=1;k<=10;k++){var mk=w.P.marks[k];if(mk&&mk.material.emissive){var on=i==8?cl((z+1.15-k)*5)*(1-ss(.1,.5,m)):0;mk.material.emissive.setRGB(1*on,.13*on,.05*on);mk.material.emissiveIntensity=.8;mk.material.color.setRGB(.66*(1-on)+.12*on,.7*(1-on)+.01*on,.75*(1-on))}}
 var rg=i==9?ss(.45,1,m):i==10?1-ss(0,.45,m):0;w.ring.visible=rg>0;if(rg){w.ring.scale.setScalar(.8+.2*rg);var n=pd*90;ring.forEach(function(r,j){var on=cl(n-j);r.material.emissiveIntensity=on*.95*rg;r.material.color.setRGB(.11,.17*(1-on),.21*(1-on));r.scale.set(1,rg,1)})}
 document.body.style.setProperty("--gx",(50+X*100)+"%");document.body.style.setProperty("--gy",(50-Y*100)+"%");
 R.render(scene,cam);
 var lv=mob?0:i==2?1-ss(0,.16,m):i==1?ss(.84,1,m):0;if(lbs[0]._o!==lv)lbs.forEach(function(l){l._o=lv;l.style.opacity=lv});if(lv){var ps=LB.map(function(l,j){v3.set({hands:0,barrel:-4.2,train:2.6,balance:.6,bridges:0}[l[0]],-9.5,w.Z[l[0]]);w.root.localToWorld(v3);v3.project(cam);return{j:j,x:(v3.x*.5+.5)*W}}).sort(function(a,b){return a.x-b.x}),gap=Math.min(200,W*.145);for(var r=0;r<8;r++)for(k=1;k<ps.length;k++){var o=gap-(ps[k].x-ps[k-1].x);if(o>0){ps[k].x+=o/2;ps[k-1].x-=o/2}}ps.forEach(function(p){lbs[p.j].style.transform="translate3d("+p.x+"px,"+(innerHeight*.99-innerHeight*.02-88)+"px,0)"})}}
size();if(document.fonts)Promise.race([document.fonts.load("600 50px Ins"),new Promise(function(r){setTimeout(r,1500)})]).then(boot,boot);else boot();
var rw=W;addEventListener("resize",function(){if(mob&&innerWidth==rw&&Math.abs(innerHeight-H)<130)return;rw=innerWidth;size()});addEventListener("load",size);
var L=null;if(!RM&&window.Lenis&&matchMedia("(pointer:fine)").matches){L=new Lenis({lerp:.085});(function r(t){L.raf(t);requestAnimationFrame(r)})(0)}
$$('a[href^="#"]').forEach(function(a){a.onclick=function(e){e.preventDefault();var n=+a.getAttribute("href").slice(2),y=n?tops[n][0]+Math.min(40,H*.05):0,far=Math.abs(y-scrollY)/H;L?L.scrollTo(y,{duration:Math.min(3.4,1.6+far*.1)}):scrollTo({top:y,behavior:RM?"auto":"smooth"})}});
tx.forEach(function(t,i){t.addEventListener("focusin",function(){if((t._v||0)<.9){var y=tops[i][0]+4;L?L.scrollTo(y,{immediate:true}):scrollTo(0,y)}})});
requestAnimationFrame(frame)})();
