/* A pocket watch, modelled in code. Front (+z) is the dial, back (-z) is the movement. Units: dial radius 9. */
window.WATCH=function(){
var T=THREE,root=new T.Group(),P={},spin=[],PI=Math.PI;
function cv(w,h,f){var c=document.createElement("canvas");c.width=w;c.height=h;f(c.getContext("2d"),w,h);var t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
var rnd=(function(s){return function(){s=(s*16807)%2147483647;return s/2147483647}})(77);
/* finishes */
var geneva=cv(512,512,function(x,w,h){for(var i=0;i<8;i++){var g=x.createLinearGradient(i*64,0,i*64+64,0);g.addColorStop(0,"#8f8f8f");g.addColorStop(.5,"#fff");g.addColorStop(1,"#8f8f8f");x.fillStyle=g;x.fillRect(i*64,0,64,h)}x.globalAlpha=.09;for(i=0;i<2600;i++){x.fillStyle=rnd()>.5?"#fff":"#000";x.fillRect(rnd()*w,rnd()*h,1,30+rnd()*60)}});geneva.wrapS=geneva.wrapT=T.RepeatWrapping;geneva.repeat.set(.085,.085);
var perl=cv(1024,1024,function(x){x.fillStyle="#c2c2c2";x.fillRect(0,0,1024,1024);for(var j=0;j<27;j++)for(var i=0;i<27;i++){var X=i*40+(j%2)*20,Y=j*40,g=x.createRadialGradient(X,Y,2,X,Y,27);g.addColorStop(0,"rgba(255,255,255,.75)");g.addColorStop(.7,"rgba(150,150,150,.4)");g.addColorStop(1,"rgba(80,80,80,0)");x.fillStyle=g;x.beginPath();x.arc(X,Y,27,0,7);x.fill()}});
var brush=cv(512,512,function(x){x.fillStyle="#d8d8d8";x.fillRect(0,0,512,512);for(var i=0;i<900;i++){x.strokeStyle="rgba("+(rnd()>.5?"255,255,255":"90,90,90")+","+rnd()*.22+")";x.beginPath();x.arc(256,256,rnd()*256,0,7);x.stroke()}});
function M(c,r,o){return new T.MeshPhysicalMaterial(Object.assign({color:c,metalness:1,roughness:r,envMapIntensity:1.15},o||{}))}
var steel=M("#d5dae0",.16),satin=M("#c3c9d0",.38),brass=M("#e0ac52",.27),gold=M("#eec27a",.18),bridge=M("#dfe3e8",.3,{map:geneva}),plate=M("#e2b566",.36,{map:perl}),blue=M("#2348b8",.2,{clearcoat:1}),ruby=new T.MeshPhysicalMaterial({color:"#d3123f",metalness:.1,roughness:.06,clearcoat:1,emissive:"#6a0018",emissiveIntensity:.55}),coral=new T.MeshPhysicalMaterial({color:"#ff5b3e",metalness:0,roughness:.35,clearcoat:.6});
function add(g,geo,mat,x,y,z,rx){var m=new T.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);if(rx)m.rotation.x=rx;g.add(m);return m}
function part(n){var g=new T.Group();g.name=n;root.add(g);P[n]=g;return g}
function lathe(pts,seg){var g=new T.LatheGeometry(pts.map(function(p){return new T.Vector2(p[0],p[1])}),seg||128);g.rotateX(PI/2);return g}
function ext(sh,d,b,cs){var g=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:!!b,bevelSize:b||0,bevelThickness:b||0,bevelSegments:2,curveSegments:cs||24});g.translate(0,0,-d/2);return g}
function hole(sh,x,y,r){var p=new T.Path();p.absarc(x,y,r,0,PI*2,true);sh.holes.push(p)}
/* gears: real tooth counts, so neighbours mesh */
function gear(N,m,th,sp,mat){var r=N*m/2,ro=r+m*.95,ri=r-m*1.1,s=new T.Shape(),i,a,st=PI*2/N;for(i=0;i<N;i++){a=i*st;[[ri,-.29],[r,-.23],[ro,-.1],[ro,.1],[r,.23],[ri,.29]].forEach(function(q,k){var A=a+q[1]*st,X=Math.cos(A)*q[0],Y=Math.sin(A)*q[0];i||k?s.lineTo(X,Y):s.moveTo(X,Y)})}s.closePath();
 if(sp){var R1=ri*.84,R0=ri*.25,w=.13*ri;for(i=0;i<sp;i++){var a0=i/sp*PI*2,a1=(i+1)/sp*PI*2,p=new T.Path(),d1=w/R1,d0=w/R0*.8;p.absarc(0,0,R1,a0+d1,a1-d1,false);p.absarc(0,0,R0*1.25,a1-d0,a0+d0,true);p.closePath();s.holes.push(p)}}
 return new T.Mesh(ext(s,th,.025,8),mat)}
function wheel(par,x,y,z,N,m,th,sp,mat,pin,rate,ph){var g=new T.Group();g.position.set(x,y,z);g.add(gear(N,m,th,sp,mat));add(g,new T.CylinderGeometry(.17,.17,1.5,18),steel,0,0,0,PI/2);if(pin){var q=gear(pin[0],pin[1],.62,0,steel);q.position.z=pin[2];g.add(q)}par.add(g);spin.push({o:g,r:rate,p:ph||0});return g}
/* case */
var c=part("case");add(c,lathe([[9.35,1.35],[9.9,1.5],[10.35,1.2],[10.62,.5],[10.7,-.3],[10.6,-1.2],[10.25,-1.95],[9.7,-2.25],[9.3,-2.1],[9.3,1.2],[9.35,1.35]]),steel);
var fl=new T.Shape(),i,a;for(i=0;i<48;i++){a=i/48*PI*2;var rr=i%2?1.02:1.17;i?fl.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):fl.moveTo(rr,0)}var cr=add(c,ext(fl,1.25,.05),gold,0,12.35,-.35);cr.rotation.x=PI/2;add(c,new T.CylinderGeometry(.62,.8,1.3,40),steel,0,11.1,-.35);P.crown=cr;
add(c,new T.TorusGeometry(2.15,.27,24,90,PI*1.62),steel,0,13.35,-.35).rotation.z=-PI*.31;
/* front */
var b=part("bezel");add(b,lathe([[9.02,1.28],[9.15,1.72],[9.6,1.98],[10.05,1.86],[10.3,1.45],[10.2,1.3],[9.02,1.28]]),gold);
var cy=part("crystal"),gl=new T.SphereGeometry(30,72,12,0,PI*2,0,.306);gl.rotateX(PI/2);gl.translate(0,0,-27.6);cy.add(new T.Mesh(gl,new T.MeshPhysicalMaterial({color:"#fff",metalness:0,roughness:0,transparent:true,opacity:.1,envMapIntensity:1.6,clearcoat:1,depthWrite:false})));
var dl=part("dial"),dt=cv(1600,1600,function(x){var C=800,g=x.createRadialGradient(C,C,60,C,C,800);g.addColorStop(0,"#2d4c96");g.addColorStop(.6,"#1b2f6b");g.addColorStop(1,"#0e1a42");x.fillStyle=g;x.fillRect(0,0,1600,1600);
 for(var i=0;i<1500;i++){var a=rnd()*PI*2,al=rnd()*.09*(1+Math.cos(a*2-1));x.strokeStyle=rnd()>.4?"rgba(190,210,255,"+al+")":"rgba(0,0,20,"+al+")";x.lineWidth=1+rnd()*2;x.beginPath();x.moveTo(C,C);x.lineTo(C+Math.cos(a)*800,C+Math.sin(a)*800);x.stroke()}
 x.strokeStyle="#e9eefc";for(i=0;i<240;i++){a=i/240*PI*2;var L=i%20==0?0:i%4==0?26:13;if(!L)continue;x.lineWidth=i%4==0?4:2;x.globalAlpha=i%4==0?.95:.5;x.beginPath();x.moveTo(C+Math.sin(a)*762,C-Math.cos(a)*762);x.lineTo(C+Math.sin(a)*(762-L),C-Math.cos(a)*(762-L));x.stroke()}x.globalAlpha=1;
 x.fillStyle="#f3f6ff";x.textAlign="center";x.font="600 50px Ins,sans-serif";x.fillText("Gunit Singh",C,500);x.font="500 28px Ins,sans-serif";x.globalAlpha=.8;x.fillText("Strategy and operations",C,545);x.fillText("New Delhi",C,1475);x.globalAlpha=1;
 /* small seconds */x.beginPath();x.arc(C,1165,172,0,7);x.fillStyle="#13225a";x.fill();for(i=172;i>0;i-=5){x.strokeStyle="rgba(160,185,255,.10)";x.lineWidth=1.5;x.beginPath();x.arc(C,1165,i,0,7);x.stroke()}x.strokeStyle="#e9eefc";for(i=0;i<60;i++){a=i/60*PI*2;x.lineWidth=i%5?2:4;x.beginPath();x.moveTo(C+Math.sin(a)*162,1165-Math.cos(a)*162);x.lineTo(C+Math.sin(a)*(i%5?152:140),1165-Math.cos(a)*(i%5?152:140));x.stroke()}});
var dg=new T.CircleGeometry(9.15,128);var dm=new T.MeshPhysicalMaterial({map:dt,metalness:.55,roughness:.34,clearcoat:.8,clearcoatRoughness:.12,envMapIntensity:.8});add(dl,dg,dm,0,0,.42);add(dl,new T.CylinderGeometry(9.15,9.15,.26,128),steel,0,0,.27,PI/2);
P.marks=[];for(i=0;i<12;i++){if(i==6)continue;a=i/12*PI*2;var mk=new T.Mesh(ext((function(){var w=i%3==0?.27:.17,l=i%3==0?1.5:1.2,s=new T.Shape();s.moveTo(-w,-l/2);s.lineTo(w,-l/2);s.lineTo(w,l/2);s.lineTo(-w,l/2);return s})(),.16,.05),steel);mk.position.set(Math.sin(a)*7.35,Math.cos(a)*7.35,.55);mk.rotation.z=-a;dl.add(mk);P.marks[i]=mk}
var hd=part("hands");function hand(L,w,tail,z,mat){var s=new T.Shape();s.moveTo(-w*.55,-tail);s.lineTo(w*.55,-tail);s.lineTo(w,L*.62);s.lineTo(0,L);s.lineTo(-w,L*.62);s.closePath();var g=new T.Group();g.position.z=z;g.add(new T.Mesh(ext(s,.09,.035),mat||steel));hd.add(g);return g}
P.h=hand(4.7,.36,1.1,.82);P.m=hand(7,.27,1.3,1.02);add(hd,new T.CylinderGeometry(.42,.42,.75,40),gold,0,0,.95,PI/2);
P.s=new T.Group();P.s.position.set(0,-4.1,.62);var sh=new T.Shape();sh.moveTo(-.05,-.7);sh.lineTo(.05,-.7);sh.lineTo(.035,1.72);sh.lineTo(-.035,1.72);P.s.add(new T.Mesh(ext(sh,.05,.015),coral));add(P.s,new T.CylinderGeometry(.15,.15,.2,24),coral,0,0,0,PI/2);hd.add(P.s);
/* movement */
var pl=part("plate"),ps=new T.Shape();ps.absarc(0,0,9.05,0,PI*2);[[4.32,2.22,.5],[2.07,4.2,.4],[-4.2,2.6,1.3],[.6,-4.6,1.1],[6.4,-3.4,.7],[-5.8,-3.4,.7]].forEach(function(h){hole(ps,h[0],h[1],h[2])});add(pl,ext(ps,.5,.06,64),plate,0,0,-.35);
perl.wrapS=perl.wrapT=T.RepeatWrapping;perl.repeat.set(.11,.11);
[[7.5,1.2],[-7.6,-1.3],[-1.6,7.7],[4.7,-6.4],[-4.6,-6.5]].forEach(function(p){screw(pl,p[0],p[1],-.72,.42)});
function screw(g,x,y,z,r){var s=new T.Shape();s.absarc(0,0,r,0,PI*2);var o=add(g,ext(s,.2,.05),blue,x,y,z),k=add(g,new T.BoxGeometry(r*1.75,r*.2,.06),new T.MeshBasicMaterial({color:"#0a1433"}),x,y,z-.16);k.rotation.z=x*3+y;return o}
function jewel(g,x,y,z,r){add(g,new T.TorusGeometry(r*1.12,r*.28,16,48),gold,x,y,z);var j=add(g,new T.SphereGeometry(r,32,16),ruby,x,y,z+.02);j.scale.z=.42;add(g,new T.CylinderGeometry(r*.2,r*.2,.1,12),steel,x,y,z-r*.42,PI/2);return j}
var br=part("barrel");var bw=wheel(br,-4.2,2.6,-1.05,48,.15,.34,0,brass,null,1);var drum=lathe([[0,.02],[2.75,.02],[2.95,-.1],[2.95,-.62],[2.75,-.74],[0,-.74]]);var dd=add(bw,drum,M("#d9a24a",.3,{map:brush}),0,0,-.1);
/* mainspring coil, visible on the drum */
var sp=[],k;for(k=0;k<=300;k++){a=k/300*PI*2*6.2;var R=.55+k/300*2.05;sp.push(new T.Vector3(Math.cos(a)*R,Math.sin(a)*R,-.88))}bw.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(sp),620,.075,6),blue));
var tr=part("train"),cw=48/12;
wheel(tr,.07,1.18,-1.62,44,.13,.2,5,gold,[12,.15,.55],-cw,.1);
wheel(tr,2.07,4.2,-1.12,40,.12,.2,5,brass,[12,.13,-.5],cw*44/12,.05);
wheel(tr,4.32,2.22,-1.66,40,.1,.18,5,gold,[10,.12,.54],-cw*44/12*4,.0);
var es=part("escape");
(function(){var g=new T.Group();g.position.set(4.08,-.17,-1.2);var s=new T.Shape(),N=15;for(i=0;i<N;i++){a=i/N*PI*2;var st=PI*2/N;[[.92,0],[1.36,.12],[1.36,.2],[.98,.5]].forEach(function(q,k){var A=a+q[1]*st*1.0,X=Math.cos(A)*q[0],Y=Math.sin(A)*q[0];i||k?s.lineTo(X,Y):s.moveTo(X,Y)})}s.closePath();for(i=0;i<4;i++){a=i/4*PI*2;var p=new T.Path();p.absarc(0,0,.76,a+.16,a+PI/2-.16,false);p.absarc(0,0,.3,a+PI/2-.4,a+.4,true);p.closePath();s.holes.push(p)}g.add(new T.Mesh(ext(s,.16,.015),steel));var q=gear(8,.1,.6,0,steel);q.position.z=-.42;g.add(q);add(g,new T.CylinderGeometry(.1,.1,1.3,14),steel,0,0,0,PI/2);es.add(g);P.esc=g})();
(function(){var g=new T.Group();g.position.set(2.62,-1.62,-1.2);var s=new T.Shape();s.moveTo(-.16,.1);s.lineTo(.28,1.25);s.lineTo(.62,1.15);s.lineTo(.3,.3);s.lineTo(1.35,-.02);s.lineTo(1.3,-.36);s.lineTo(.1,-.22);s.lineTo(-1.15,-1.62);s.lineTo(-1.42,-1.42);s.closePath();g.add(new T.Mesh(ext(s,.16,.02),satin));add(g,new T.BoxGeometry(.2,.4,.26),ruby,.5,1.26,0).rotation.z=.4;add(g,new T.BoxGeometry(.4,.2,.26),ruby,1.42,-.2,0);es.add(g);P.pal=g})();
var ba=part("balance");(function(){var g=new T.Group();g.position.set(.6,-4.6,-1.95);var s=new T.Shape();s.absarc(0,0,2.95,0,PI*2);var p=new T.Path();p.absarc(0,0,2.55,0,PI*2,true);s.holes.push(p);g.add(new T.Mesh(ext(s,.3,.05,80),gold));for(i=0;i<3;i++){var m=add(g,new T.BoxGeometry(2.6,.3,.16),gold);a=i/3*PI*2;m.position.set(Math.cos(a)*1.3,Math.sin(a)*1.3,0);m.rotation.z=a}for(i=0;i<12;i++){a=(i+.5)/12*PI*2;var w=add(g,new T.CylinderGeometry(.14,.14,.34,16),steel,Math.cos(a)*3.12,Math.sin(a)*3.12,0);w.rotation.z=a+PI/2}add(g,new T.CylinderGeometry(.2,.2,1.5,18),steel,0,0,0,PI/2);
 var h=[];for(k=0;k<=360;k++){a=k/360*PI*2*8;R=.32+k/360*1.35;h.push(new T.Vector3(Math.cos(a)*R,Math.sin(a)*R,.36))}var hs=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(h),900,.026,5),blue);P.hair=hs;g.add(hs);ba.add(g);P.bal=g})();
/* bridges: rounded arms that hold every axle */
var bg=part("bridges");function arm(pts,w,z){var cvv=new T.CatmullRomCurve3(pts.map(function(p){return new T.Vector3(p[0],p[1],0)})),n=40,L=[],Rr=[],s=new T.Shape(),i;for(i=0;i<=n;i++){var u=i/n,p=cvv.getPointAt(u),t=cvv.getTangentAt(u),q=w*(1-.32*Math.sin(u*PI));L.push([p.x-t.y*q,p.y+t.x*q]);Rr.push([p.x+t.y*q,p.y-t.x*q])}var e=cvv.getPointAt(1),te=cvv.getTangentAt(1),b0=cvv.getPointAt(0),tb=cvv.getTangentAt(0);L.forEach(function(p,i){i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1])});var an=Math.atan2(te.y,te.x);for(i=1;i<14;i++){a=an+PI/2-i/14*PI;s.lineTo(e.x+Math.cos(a)*w,e.y+Math.sin(a)*w)}Rr.reverse().forEach(function(p){s.lineTo(p[0],p[1])});an=Math.atan2(-tb.y,-tb.x);for(i=1;i<14;i++){a=an+PI/2-i/14*PI;s.lineTo(b0.x+Math.cos(a)*w,b0.y+Math.sin(a)*w)}s.closePath();return add(bg,ext(s,.4,.08,10),bridge,0,0,z)}
arm([[-7.7,4],[-4.2,2.6],[-3.2,-1.2],[-6.8,-3.4]],.95,-2.75);arm([[-1.2,7.5],[2.07,4.2],[.07,1.18]],.8,-2.75);arm([[7.6,3.9],[4.32,2.22],[4.08,-.17],[7.4,-1.9]],.78,-2.75);arm([[6.3,-5.6],[3.4,-5.4],[.6,-4.6]],.92,-3.05);
[[-4.2,2.6,.42],[.07,1.18,.36],[2.07,4.2,.34],[4.32,2.22,.32],[4.08,-.17,.28]].forEach(function(p){jewel(bg,p[0],p[1],-3.06,p[2])});jewel(bg,.6,-4.6,-3.38,.46);
[[-7.3,3.85],[-6.4,-3.2],[-.9,7.2],[7.1,3.65],[6.95,-1.65],[5.9,-5.55]].forEach(function(p,i){screw(bg,p[0],p[1],i==5?-3.36:-3.06,.36)});
var bk=part("back");add(bk,lathe([[9.2,-2.2],[9.75,-2.4],[9.95,-2.2],[9.95,-2],[9.2,-2]]),gold);
/* how far each layer travels when the watch comes apart */
var Z={crystal:17,bezel:13,hands:9,dial:4.6,plate:0,barrel:-3.6,train:-6.4,escape:-9.4,balance:-12.6,bridges:-16.6,back:-20,case:0};
root.userData={P:P,Z:Z,mats:[steel,satin,brass,gold,bridge,plate,blue,dm]};
/* t: movement time, e: exploded amount, eb: lift the bridges out of the way */
P.pose=function(t,e,eb,clock){for(var n in Z)P[n].position.z=Z[n]*e;P.bridges.position.y=eb*26;P.back.position.y=eb*30;P.bridges.visible=P.back.visible=eb<.98;P.case.position.y=0;
 spin.forEach(function(s){s.o.rotation.z=s.p+t*s.r*.05});var beat=t*2.2,fr=beat-Math.floor(beat),stp=Math.floor(beat)+Math.min(1,fr*5);P.esc.rotation.z=stp*PI/15;var sw=Math.sin(beat*PI);P.bal.rotation.z=sw*2.3;P.hair.scale.setScalar(1+sw*.05);P.pal.rotation.z=Math.max(-1,Math.min(1,sw*4))*.075;
 P.h.rotation.z=-clock/12*PI*2;P.m.rotation.z=-(clock%1)*PI*2};
return{root:root,P:P,Z:Z}};
/* soft-box studio for reflections */
window.STUDIO=function(r,lite){var T=THREE,s=new T.Scene();s.background=new T.Color(lite||"#59626e");function box(w,h,x,y,z,i,c){var m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c||"#fff").multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)}
box(16,5,0,14,6,9);box(5,16,-15,2,5,6,"#eaf2ff");box(3,14,15,1,3,9,"#fff1de");box(18,4,0,-13,8,1.6,"#bcd0ff");box(16,5,0,12,-10,8);box(4,16,14,2,-9,7,"#eaf2ff");box(4,14,-15,0,-7,6,"#ffe9cc");box(10,10,0,0,-17,.5);box(20,9,3,8,17,2.3);box(9,13,-13,-1,14,1.5,"#dfe9ff");box(24,8,0,-9,15,.75,"#ffe9d2");box(30,30,0,-18,0,.12);
var p=new T.PMREMGenerator(r),t=p.fromScene(s,.03).texture;p.dispose();return t};
