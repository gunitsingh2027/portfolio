(function(){var $=function(s){return document.querySelector(s)},$$=function(s){return[].slice.call(document.querySelectorAll(s))},RM=matchMedia("(prefers-reduced-motion: reduce)").matches,PI=Math.PI,T=THREE;
function cl(x){return x<0?0:x>1?1:x}function ss(a,b,x){x=cl((x-a)/(b-a));return x*x*(3-2*x)}function lerp(a,b,t){return a+(b-a)*t}function io(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
var ST=GS.story,TX=["Bronze and gold on skates, and a summer teaching children at Don Bosco Ashalayam.","A computer science degree, a core seat on the events committee, and a lot of basketball.","Ten tournaments of his own, then 45+ matches of the Ultimate Table Tennis League with IMG Reliance and Star Sports.","20+ digital forensic investigations. He was one of seven picked for government field work.","UX for three products. Usability went up 20% and developer rework went down 15%.","200+ pieces of market research, one launch plan, and 2,600+ downloads in two months.","The kitchen from page four, and the first company with his name on it.","A team of 14. BluOne Ink’s revenue grew 15% and its online store opened in three months.","The founders’ priorities, the ISO gate, two office cats, and a 5+ Years Service Award.","Masters’ Union on a scholarship by day, and The Fig Crew, the agency he co-founded."];
$("#trip").innerHTML=ST.map(function(s,i){return'<article class="stop"><p class="yr">'+s.yr+'</p><h2>'+s.t+'</h2><p>'+TX[i]+'</p></article>'}).join("");
var A=ART.A,k=ART.ink;A.comic={w:1240,h:930,b:"",im:[["/images/comicworld/comic-cover.jpg",12,12,602,902],["/images/comicworld/comic-p11.jpg",626,12,602,902]]};
ST.forEach(function(s,i){A["ph"+i]={w:300,h:270,b:"",im:[["/images/"+s.img,14,14,272,206]],cap:s.yr.match(/\d{4}/)[0]}});
/* the eight spreads: V-folds across the spine, flaps on either page */
var SP=[null,
{v:[{a:"city",z:-4.7,al:78,d:-1},{a:"desk",z:1.7,al:82,d:1}],f:[{a:"pile",s:-1,x:7.7,z:1.6,y:.12},{a:"gdown",s:1,x:7.8,z:2.6,y:-.12,k:1.22}]},
{v:[{a:"cabinet",z:-4.2,al:80,d:-1,k:1.05},{a:"trays",z:3.7,al:84,d:1}],f:[{a:"ladder",s:1,x:6.1,z:-.6,y:-.1,k:1.02}]},
{v:[{a:"gate",z:-4.3,al:78,d:-1,doors:1},{a:"team",z:3.3,al:82,d:1,k:.96}],f:[{a:"gkey",s:1,x:6.5,z:.2,y:-.14,k:1.12}]},
{v:[{a:"kitchen",z:-4.2,al:80,d:-1}],f:[{a:"scooter",s:1,x:5.2,z:2.4,y:-.05,ride:1},{a:"tiffins",s:-1,x:6.6,z:1.2,y:.12}]},
{v:[{a:"comic",z:-3.6,al:70,d:-1}],f:[{a:"bubble0",s:1,x:7.7,z:-.7,y:-.2,lift:.6},{a:"printer",s:-1,x:5.9,z:2.2,y:.14},{a:"gmega",s:1,x:4.4,z:2.7,y:-.1,k:1.14}]},
{v:[{a:"hills",z:-5.2,al:80,d:-1}],f:ST.map(function(s,i){var P=[[-1,8.8,3.4],[-1,5.6,4.1],[-1,2.2,2.6],[-1,7.3,.4],[-1,4.0,-1.3],[1,2.3,4.0],[1,5.6,3.6],[1,8.4,1.9],[1,6.0,-.2],[1,3.4,-2.4]][i];return{a:"ph"+i,s:P[0],x:P[1],z:P[2],y:P[0]*-.1,stop:i,k:.9}})},
{v:[{a:"steps",z:-2.6,al:80,d:-1,k:1.02}],f:[{a:"flag30",s:-1,x:5.4,z:-1.8,y:0,flag:0,b:2.35},{a:"flag60",s:-1,x:.9,z:-1.6,y:0,flag:1,b:4.5},{a:"flag90",s:1,x:3.2,z:-1.7,y:0,flag:2,b:6.3,k:.86},{a:"gup",s:1,x:5.9,z:3.2,y:-.14,k:1.12},{a:"founder",s:-1,x:3.2,z:3.1,y:.1,k:1.12}]},
{v:[{a:"town",z:-3.9,al:79,d:-1}],f:[{a:"moon",s:1,x:8.1,z:-4.9,y:0,b:5.7,k:.85},{a:"founder",s:-1,x:2.6,z:2.4,y:.1,k:1.1},{a:"gup",s:1,x:2.4,z:2.8,y:-.1,k:1.02}]}];
var LEAVES=9,BG=["#b9dcea","#a8d3e4","#f3b9a4","#a9d4b4","#f6cd7a","#cbb8e2","#9fd6c2","#b7c6ec","#262b5e"],FG=[0,0,0,0,0,0,0,0,1];
var CAM=[[0,38,40],[-.07,36,40],[.06,33,38.5],[-.05,35,39.5],[.07,33,39],[-.08,34,37],[0,43,41],[.06,34,40],[0,31,39]];
var hex=function(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})},BB=BG.map(hex);function mix(a,b,t){return"rgb("+[0,1,2].map(function(i){return Math.round(a[i]+(b[i]-a[i])*t)})+")"}
var S=$$(".sc"),tx=S.map(function(s){return s.querySelector(".tx")}),stops=$$(".stop"),days=$$(".days li"),W,H,mob,tops,R,sc,cam,sun,hemi,ok=false,leaf=[],spread=[],tb;
var noise;function paper(x,w,h,a){if(!noise){noise=document.createElement("canvas");noise.width=noise.height=220;var n=noise.getContext("2d"),d=n.createImageData(220,220);for(var i=0;i<d.data.length;i+=4){var v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=17}n.putImageData(d,0,0)}x.save();x.globalCompositeOperation=a?"source-atop":"source-over";x.fillStyle=x.createPattern(noise,"repeat");x.fillRect(0,0,w,h);x.restore()}
function img(u){return new Promise(function(r){var i=new Image;i.onload=function(){r(i)};i.onerror=function(){r(null)};i.src=u})}
function tex(a,q){return Promise.all([a.b?img("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(ART.svg(a))):null].concat((a.im||[]).map(function(m){return img(m[0])}))).then(function(L){var c=document.createElement("canvas");c.width=a.w*q;c.height=a.h*q;var x=c.getContext("2d");x.scale(q,q);if(!a.b){x.fillStyle="#fff";x.fillRect(0,0,a.w,a.h)}if(L[0])x.drawImage(L[0],0,0,a.w,a.h);(a.im||[]).forEach(function(m,j){var I=L[j+1];if(!I)return;var s=Math.max(m[3]/I.width,m[4]/I.height),w=m[3]/s,h=m[4]/s;x.drawImage(I,(I.width-w)/2,(I.height-h)*.3,w,h,m[1],m[2],m[3],m[4])});if(a.t)a.t(x);if(a.cap){x.fillStyle="#20254f";x.font="30px Young";x.textAlign="center";x.fillText(a.cap,150,255)}x.setTransform(1,0,0,1,0,0);paper(x,c.width,c.height,!a.flat);var t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t})}
function mat(t,cut){return new T.MeshStandardMaterial({map:t,roughness:1,metalness:0,side:T.DoubleSide,alphaTest:cut?.5:0,alphaToCoverage:!!cut})}
function quad(w,h,u0,u1,x0){var g=new T.PlaneGeometry(w,h,1,1);g.translate(x0===undefined?w/2:x0,h/2,0);var uv=g.attributes.uv;for(var i=0;i<4;i++)uv.setX(i,uv.getX(i)?u1:u0);return g}
function mesh(g,m){var o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;o.matrixAutoUpdate=false;return o}
function build(){var q=mob?.62:.92,jobs=[];
 for(var i=0;i<LEAVES;i++){(function(i){var g=new T.Group(),cover=i==0||i==LEAVES-1,w=cover?10.35:10,h=cover?13.6:13,th=cover?.16:.035,edge=new T.MeshStandardMaterial({color:cover?"#e23f2f":"#fff",roughness:1}),geo=new T.BoxGeometry(w,th,h);geo.translate(w/2,0,0);var M=[edge,edge,edge.clone(),edge.clone(),edge,edge],o=new T.Mesh(geo,M);o.castShadow=o.receiveShadow=true;g.add(o);sc.add(g);leaf[i]=g;
  /* top face while it lies on the right = the right-hand page of spread i; underside = left page of spread i+1 */
  function face(n,side,mi){jobs.push(tex(ART.page(n,side),mob?.7:1).then(function(t){if(cover){var pl=new T.PlaneGeometry(10,13);pl.rotateX(mi==2?-PI/2:PI/2);pl.translate(5,mi==2?th/2+.006:-th/2-.006,0);var uv=pl.attributes.uv;if(mi==3)for(var a=0;a<4;a++){uv.setX(a,1-uv.getX(a));uv.setY(a,1-uv.getY(a));uv.setX(a,1-uv.getX(a))}if(mi==3)for(a=0;a<4;a++)uv.setX(a,1-uv.getX(a));var m=new T.Mesh(pl,mat(t));m.receiveShadow=true;g.add(m)}else{if(mi==3){t.wrapS=T.RepeatWrapping;t.wrapT=T.RepeatWrapping;t.center.set(.5,.5);t.rotation=PI}M[mi]=new T.MeshStandardMaterial({map:t,roughness:1});o.material=M}}))}
  if(i>0&&i<LEAVES)face(i,1,2);if(i<LEAVES-1)face(i+1,0,3);
  if(i==0)jobs.push(tex({w:1035,h:1360,b:"",flat:1,t:function(x){x.fillStyle="#e23f2f";x.fillRect(0,0,1035,1360);x.strokeStyle="#f8b331";x.lineWidth=7;x.strokeRect(58,58,919,1244);x.lineWidth=2.5;x.strokeRect(78,78,879,1204);x.fillStyle="#fff4dc";x.textAlign="center";x.font="104px Young";["The Founder","and the","Follow-Through"].forEach(function(s,j){x.font=(j==1?64:112)+"px Young";x.fillText(s,517,[262,360,486][j])});x.font="50px Young";x.fillText("Gunit Singh",517,1222)},im:[]},mob?.7:1).then(function(t){return img("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(ART.svg(A.gdown))).then(function(I){var x=t.image.getContext("2d"),s=t.image.width/1035;x.setTransform(s,0,0,s,0,0);x.fillStyle="#f8b331";x.beginPath();x.arc(517,850,262,0,7);x.fill();x.drawImage(I,517-158,520+52,316,584);x.fillStyle="#c9301f";x.fillRect(255,1150,524,8);t.needsUpdate=true;var g2=new T.PlaneGeometry(10.35,13.6);g2.rotateX(-PI/2);g2.translate(5.175,.087,0);var m=new T.Mesh(g2,new T.MeshStandardMaterial({map:t,roughness:.75}));m.receiveShadow=true;g.add(m)})}))})(i)}
 for(var n=1;n<SP.length;n++){(function(n){var g=new T.Group();sc.add(g);g.visible=false;var s=spread[n]={g:g,v:[],f:[]};
  SP[n].v.forEach(function(v){var a=A[v.a],K=v.k||1,w=a.w/200*K,h=a.h/100*K;jobs.push(tex(a,q).then(function(t){var m=mat(t,1),r=mesh(quad(w,h,.5,1),m),l=mesh(quad(w,h,.5,0),m),e={c:v,r:r,l:l,w:w,h:h};g.add(r);g.add(l);s.v.push(e);if(v.doors)["doorL","doorR"].forEach(function(d,j){jobs2.push(tex(A[d],q).then(function(dt){var o=mesh(quad(1.9,4.7,j?1:0,j?0:1),mat(dt,1));g.add(o);e[d]=o}))})}))});
  SP[n].f.forEach(function(f){var a=A[f.a],K=f.k||1,w=a.w/100*K,h=a.h/100*K;jobs.push(tex(a,Math.min(1,q*(f.stop>=0?1.3:1.1))).then(function(t){var o=mesh(quad(w,h,0,1,0),mat(t,1));if(f.a=="moon")o.castShadow=false;g.add(o);s.f.push({c:f,o:o,h:h})}))})})(n)}
 return Promise.all(jobs).then(function(){return Promise.all(jobs2)})}
var jobs2=[],m4=new T.Matrix4(),m5=new T.Matrix4(),X=new T.Vector3(),Y=new T.Vector3(),Z=new T.Vector3(),P=new T.Vector3();
function boot(){try{R=new T.WebGLRenderer({canvas:$("#cv"),alpha:true,antialias:true,powerPreference:"high-performance"})}catch(e){document.body.classList.add("nogl");return}
 R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.NoToneMapping;sc=new T.Scene();cam=new T.PerspectiveCamera(28,1,1,300);
 hemi=new T.HemisphereLight("#ffffff","#efe6ea",2.25);sc.add(hemi);sun=new T.DirectionalLight("#fff3e2",1.75);sun.position.set(-9,22,13);sun.castShadow=true;var q=mob?1024:2048;sun.shadow.mapSize.set(q,q);var s=sun.shadow.camera;s.left=-15;s.right=15;s.top=13;s.bottom=-13;s.near=4;s.far=60;sun.shadow.bias=-.0008;sun.shadow.normalBias=.03;sun.shadow.radius=5;sc.add(sun);sc.add(sun.target);
 tb=new T.Mesh(new T.PlaneGeometry(160,120),new T.ShadowMaterial({opacity:.2}));tb.rotation.x=-PI/2;tb.position.y=-.42;tb.receiveShadow=true;sc.add(tb);
 build().then(function(){ok=true;size();$("#cv").classList.add("on")})}
function size(){W=innerWidth;H=$(".pin").clientHeight||innerHeight;mob=W<=820;tops=S.map(function(s){return[s.offsetTop,s.offsetHeight]});if(R){R.setPixelRatio(Math.min(mob?1.75:2,devicePixelRatio||1));R.setSize(W,innerHeight,false);cam.aspect=W/innerHeight;cam.updateProjectionMatrix()}}
var px=0,py=0,ax=0,ay=0;addEventListener("pointermove",function(e){if(e.pointerType!="touch"){ax=e.clientX/W-.5;ay=e.clientY/H-.5}});
/* one spread, opened by the angle between its two leaves */
function pose(n,aL,aR,q,now,z){var s=spread[n],phi=aL-aR;if(!s)return;var vis=phi>.035&&s.g.visible!==undefined;s.g.visible=vis;if(!vis)return;var be=(aL+aR)/2-PI/2,hs=Math.sin(phi/2),hc=Math.cos(phi/2);s.g.rotation.z=be;s.g.position.y=-.12;
 s.v.forEach(function(v){var al=v.c.al*PI/180,sa=Math.sin(al),ca=Math.cos(al)*v.c.d,ga=Math.atan2(-hc*sa*v.c.d,Math.abs(ca)),cy=Math.cos(ga),cz=Math.sin(ga);
  [[1,v.r],[-1,v.l]].forEach(function(e){X.set(e[0]*hs*sa,hc*sa,ca);Y.set(0,cy,cz);Z.crossVectors(X,Y).normalize();m4.makeBasis(X,Y,Z);m4.setPosition(0,.02,v.c.z);e[1].matrix.copy(m4);
   var d=e[0]>0?v.doorR:v.doorL;if(d){var op=ss(.35,.95,q)*1.95;m5.makeTranslation(1.9,0,0);m4.multiply(m5);m5.makeRotationY(PI+(e[0]>0?1:1)*0);var th=op*(e[0]>0?1:-1);m5.makeRotationY(PI+th);m4.multiply(m5);m5.makeTranslation(0,0,e[0]>0?-.05:.05);m4.multiply(m5);d.matrix.copy(m4)}})});
 s.f.forEach(function(f){var c=f.c,x=c.x,rise=ss(.42,.97,phi/PI),b=c.b||0,K=1,yaw=c.y||0,lz=c.z,ly=0;
  if(c.ride){x=9.6-9*ss(0,1,q)*1.0;var side=x>=0?1:-1;ly=Math.abs(Math.sin(q*40))*.05}
  if(c.flag>=0){rise*=1;var fr=ss(c.flag*.3+.04,c.flag*.3+.26,q);b=lerp(b-4.2,b,fr);K=fr>.01?1:.001}
  if(c.stop>=0){var a=1-ss(.25,.85,Math.abs(z-c.stop));K=lerp(.82,2.15,a);ly=0;lz+=a*1.0;x=lerp(x,Math.min(x,6.7),a);if(z<c.stop-.6)K*=1}
  if(c.lift)b+=c.lift+(RM?0:Math.sin(now*1.3)*.08);
  var sd=c.s;if(x<0){sd=-sd;x=-x}
  X.set(hs,sd*hc,0);Y.set(-sd*hc,hs,0);Z.set(0,0,1);m4.makeBasis(X,Y,Z);m4.setPosition(sd*hs*x,hc*x+0,lz);m5.makeTranslation(0,.03+ly,0);m4.multiply(m5);m5.makeRotationY(yaw);m4.multiply(m5);m5.makeRotationX(-(1-rise)*1.5);m4.multiply(m5);if(b){m5.makeTranslation(0,b,0);m4.multiply(m5)}if(K!=1){m5.makeScale(K,K,K);m4.multiply(m5)}f.o.matrix.copy(m4)})}
var lastBg="";
function frame(ms){requestAnimationFrame(frame);if(document.hidden)return;var now=ms/1000,y=scrollY,i=0;while(i<S.length-1&&y>=tops[i+1][0])i++;var end=tops[i][0]+tops[i][1]-H,m=i<S.length-1?cl((y-end)/H):0,t=io(m)*.55+m*.45,q=cl((y-tops[i][0])/Math.max(1,tops[i][1]-H));
 tx.forEach(function(x,n){var v=n==i?1-ss(0,.3,m):n==i+1?ss(.68,.99,m):0,d=n==i?-1:1;if(x._v!==v){x._v=v;x.style.setProperty("--v",v);x.style.setProperty("--dir",d);x.style.visibility=v>.001?"visible":"hidden"}});
 var j=Math.min(i+1,S.length-1),bt=ss(.15,.85,m),bg=mix(BB[i],BB[j],bt),dk=lerp(FG[i],FG[j],ss(.4,.6,m)),fg=mix([32,37,79],[245,243,255],dk);if(bg+fg!=lastBg){lastBg=bg+fg;document.body.style.setProperty("--bg",bg);document.body.style.setProperty("--fg",fg)}
 $("#hint").style.opacity=y>30?0:1;
 var z=-1;if(i==6||i==5&&m>.4){var zz=i==6?q*(stops.length-.2)-.4:0;z=Math.max(0,Math.min(stops.length-1,zz));var vv=i==6?1-ss(0,.3,m):ss(.68,.99,m);stops.forEach(function(s,k){var d=z-k,o=(1-ss(.36,.5,Math.abs(d)))*vv,g=o+"|"+d;if(s._g!==g){s._g=g;s.style.opacity=o;s.style.visibility=o?"visible":"hidden";if(!RM)s.style.transform="translate3d(0,"+(-d*70)+"px,0)"}})}
 if(i>=7)days.forEach(function(d,k){d.style.setProperty("--on",i>7?1:ss(k*.3+.04,k*.3+.26,q))});
 if(!ok)return;px+=(ax-px)*.05;py+=(ay-py)*.05;
 /* leaf angles: leaf n turns during the hand-over from chapter n to n+1 */
 var th=[];for(var n=0;n<LEAVES;n++){var a=n==LEAVES-1?0:n<i?PI:n==i?t*PI:0;th.push(a)}
 for(n=0;n<LEAVES;n++){var g=leaf[n],a=th[n],R0=(LEAVES-1-n)*.04-.3,L0=n*.04-.3;g.rotation.z=a;g.position.y=lerp(R0,L0,a/PI)+(n==LEAVES-1?-.14:n==0?-.16*a/PI:0)}
 if(leaf[LEAVES-1].children[1])leaf[LEAVES-1].children[1].visible=i>=7;for(n=1;n<SP.length;n++){var aR=n<LEAVES?th[n]:0;if(n<i||n>i+1){if(spread[n])spread[n].g.visible=false}else pose(n,th[n-1],aR,n==i?q:0,now,z<0?0:z)}
 var nt=lerp(FG[i],FG[j],bt);hemi.intensity=lerp(2.25,1.7,nt);hemi.color.setRGB(1,lerp(1,.93,nt),1);sun.intensity=lerp(1.75,1.15,nt);tb.material.opacity=lerp(.2,.42,nt);
 var A0=CAM[i],B0=CAM[j],yaw=lerp(A0[0],B0[0],t)+(q-.5)*.1*(1-m)*(i&&i<8?1:0)+px*.14,pit=(lerp(A0[1],B0[1],t)-py*5)*PI/180,D=lerp(A0[2],B0[2],t);
 var closed=i==0?1-t:0,tan=Math.tan(14*PI/180);if(mob)D=Math.max(D,(21.4-closed*5)/(2*tan*cam.aspect)*1.0);else D=Math.max(D,20.5/(2*tan*cam.aspect*.575));
 if(i==0&&!mob)D=lerp(33,D,t);var cx=5*closed,ty=lerp(0,1.35,1-closed);cam.position.set(cx+Math.sin(yaw)*Math.cos(pit)*D,ty+Math.sin(pit)*D,Math.cos(yaw)*Math.cos(pit)*D);cam.lookAt(cx,ty,mob?-.4:.2);
 var ox=mob?0:-W*.185,oy=mob?H*.185:-H*.055;cam.setViewOffset(W,innerHeight,ox,oy,W,innerHeight);R.render(sc,cam)}
size();Promise.race([Promise.all([document.fonts.load("50px Young"),document.fonts.load("440 16px Lit")]),new Promise(function(r){setTimeout(r,2500)})]).then(boot,boot);
var rw=W;addEventListener("resize",function(){if(mob&&innerWidth==rw&&Math.abs(innerHeight-H)<130)return;rw=innerWidth;size()});addEventListener("load",size);document.fonts.ready.then(size);
var L=null;if(!RM&&window.Lenis&&matchMedia("(pointer:fine)").matches){L=new Lenis({lerp:.085});(function r(t){L.raf(t);requestAnimationFrame(r)})(0)}
$$('a[href^="#"]').forEach(function(a){a.onclick=function(e){e.preventDefault();var n=+a.getAttribute("href").slice(2),y=n?tops[n][0]+H*.06:0;L?L.scrollTo(y,{duration:Math.min(4,1.8+Math.abs(y-scrollY)/H*.12)}):scrollTo({top:y,behavior:RM?"auto":"smooth"})}});
tx.forEach(function(t,i){t.addEventListener("focusin",function(){if((t._v||0)<.9){var y=tops[i][0]+4;L?L.scrollTo(y,{immediate:true}):scrollTo(0,y)}})});
requestAnimationFrame(frame)})();
