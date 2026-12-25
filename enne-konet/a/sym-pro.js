/* Floreo "pro" symbol: ported from the Ops/HELM canvas (operations/public/_helm.js). Wheel ring with knob pins, dashed arcs, gold double helix, Flower of Life. Light-background palette. */
(function(){"use strict";
var cv=document.getElementById("sympro");if(!cv)return;var ctx=cv.getContext("2d");
var dark=cv.getAttribute("data-theme")==="dark",gold=cv.getAttribute("data-theme")==="gold",reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,TAU=Math.PI*2,W=0,H=0;
function size(){var d=Math.min(Math.max(window.devicePixelRatio||1,2)*1.5,4),r=cv.getBoundingClientRect();W=r.width||140;H=r.height||140;cv.width=Math.round(W*d);cv.height=Math.round(H*d);ctx.setTransform(d,0,0,d,0,0)}
size();window.addEventListener("resize",size);
var PETAL=.165,flower=[],q,r;
for(q=-2;q<=2;q++)for(r=-2;r<=2;r++)if(Math.max(Math.abs(q),Math.abs(r),Math.abs(q+r))<=2)flower.push([(q+r/2)*PETAL,r*(Math.sqrt(3)/2)*PETAL]);
var auras=[{c:"82,133,194",r:.55,speed:.11,off:0},{c:"0,167,157",r:.45,speed:-.08,off:2.1},{c:"120,60,190",r:.42,speed:.07,off:4.2},{c:"255,140,40",r:.35,speed:-.05,off:1}];
var arcs=[{r:.86,len:4.2,speed:.12,dash:[6,8],c:"255,150,40"},{r:.92,len:2.1,speed:-.22,dash:[22,12],c:"0,190,175"},{r:.98,len:3.3,speed:.06,dash:[5,8],c:"140,100,240"}];
if(gold){auras[0].c="236,208,138";auras[1].c="212,164,58";auras[2].c="245,228,190";auras[3].c="184,134,43";arcs[0].c="24,24,24";arcs[1].c="52,66,130";arcs[2].c="24,24,24"}
var t0=performance.now();
function frame(ts){
 var t=reduced?3:(ts-t0)/1000*(parseFloat(cv.getAttribute("data-speed"))||1),S=Math.min(W,H)/2*.95,k=S/215,cx=W/2,cy=H/2;
 ctx.clearRect(0,0,W,H);ctx.lineCap="round";
 var phase=t*1.3,breath=1+.03*Math.sin(phase),R=.6*S*breath;
 var wheel=t*.035+.2,rimR=S*.8,hubR=R*1.08,rimW=S*.04,lw=function(v,m){return Math.max(m,v*k)};
 var gs=gold?"rgba(184,134,43,.95)":dark?"rgba(214,170,90,.8)":"rgba(196,146,60,.95)";
 if(dark){var halo=ctx.createRadialGradient(cx,cy,0,cx,cy,S*1.05);halo.addColorStop(0,"rgba(120,130,255,.14)");halo.addColorStop(.5,"rgba(90,170,255,.08)");halo.addColorStop(1,"rgba(90,170,255,0)");ctx.fillStyle=halo;ctx.fillRect(0,0,W,H)}
 ctx.save();ctx.translate(cx,cy);ctx.rotate(wheel);
 for(var i=0;i<8;i++){var a=i*TAU/8;ctx.save();ctx.rotate(a);
  var g=ctx.createLinearGradient(0,-S*.012,0,S*.012);if(gold){g.addColorStop(0,"#8a6320");g.addColorStop(.45,"#d4a43a");g.addColorStop(.55,"#ecd08a");g.addColorStop(1,"#8a6320")}else{g.addColorStop(0,"#5A3417");g.addColorStop(.45,"#B9773D");g.addColorStop(.55,"#D69A5A");g.addColorStop(1,"#4A2A12")}
  ctx.strokeStyle=g;ctx.lineWidth=S*.022;ctx.beginPath();ctx.moveTo(hubR,0);ctx.lineTo(rimR+S*.085,0);ctx.stroke();
  var kx=rimR+S*.12,kg=ctx.createRadialGradient(kx-S*.01,-S*.012,1,kx,0,S*.04);if(gold){kg.addColorStop(0,"#ecd08a");kg.addColorStop(.5,"#d4a43a");kg.addColorStop(1,"#8a6320")}else{kg.addColorStop(0,"#E7B072");kg.addColorStop(.5,"#A9692F");kg.addColorStop(1,"#4A2A12")}
  ctx.fillStyle=kg;ctx.beginPath();ctx.ellipse(kx,0,S*.042,S*.026,0,0,TAU);ctx.fill();ctx.restore()}
 var gr=ctx.createConicGradient?ctx.createConicGradient(0,0,0):null;if(gr)for(i=0;i<=16;i++)gr.addColorStop(i/16,gold?(i%2?"#b8862b":"#d4a43a"):(i%2?"#8E5426":"#B97A3E"));
 ctx.strokeStyle=gr||"#9C5F2C";ctx.lineWidth=rimW;ctx.beginPath();ctx.arc(0,0,rimR,0,TAU);ctx.stroke();
 ctx.strokeStyle=gold?"rgba(236,208,138,.7)":"rgba(255,220,170,.5)";ctx.lineWidth=Math.max(.5,S*.006);ctx.beginPath();ctx.arc(0,0,rimR-rimW*.25,0,TAU);ctx.stroke();
 ctx.strokeStyle=gs;ctx.lineWidth=Math.max(.6,S*.008);ctx.beginPath();ctx.arc(0,0,rimR+rimW*.5,0,TAU);ctx.stroke();ctx.beginPath();ctx.arc(0,0,rimR-rimW*.5,0,TAU);ctx.stroke();
 ctx.lineWidth=Math.max(.8,S*.012);ctx.beginPath();ctx.arc(0,0,hubR,0,TAU);ctx.stroke();
 ctx.restore();
 /* 12 big points of the 144 ring */
 for(i=0;i<144;i+=12){var pa=(i/144)*TAU;ctx.fillStyle=gold?"rgba(212,164,58,.9)":dark?"rgba(215,240,255,.95)":"rgba(70,130,200,.8)";ctx.beginPath();ctx.arc(cx+Math.cos(pa)*S*.79,cy+Math.sin(pa)*S*.79,Math.max(.9,3.2*k),0,TAU);ctx.fill()}
 /* blue frame rings */
 ctx.save();ctx.shadowColor=gold?"rgba(212,164,58,.45)":"rgba(200,120,255,.55)";ctx.shadowBlur=dark?10*k:5*k;
 [[.75,4.5,.75],[.83,3.5,.6]].forEach(function(o){ctx.strokeStyle=gold?"rgba(212,164,58,"+Math.min(1,o[2]+.1)+")":dark?"rgba(110,200,255,"+o[2]+")":"rgba(70,150,230,"+Math.min(1,o[2]+.2)+")";ctx.lineWidth=lw(o[1],1.1);ctx.beginPath();ctx.arc(cx,cy,S*o[0],0,TAU);ctx.stroke()});
 ctx.restore();
 arcs.forEach(function(ar){var st=t*ar.speed;ctx.setLineDash(ar.dash.map(function(v){return v*k}));ctx.strokeStyle="rgba("+ar.c+",.95)";ctx.lineWidth=lw(4.2,1.4);ctx.beginPath();ctx.arc(cx,cy,S*ar.r,st,st+ar.len);ctx.stroke();ctx.setLineDash([]);ctx.strokeStyle="rgba("+ar.c+",1)";ctx.lineWidth=lw(6,2);ctx.beginPath();ctx.arc(cx,cy,S*ar.r,st+ar.len-.05,st+ar.len);ctx.stroke()});
 /* sphere: glass + aurora */
 ctx.save();ctx.beginPath();ctx.arc(cx,cy,R,0,TAU);ctx.clip();
 var gl=ctx.createRadialGradient(cx,cy,R*.2,cx,cy,R);
 if(gold){gl.addColorStop(0,"rgba(255,248,230,.10)");gl.addColorStop(.8,"rgba(240,222,175,.16)");gl.addColorStop(1,"rgba(236,208,138,.32)")}else if(dark){gl.addColorStop(0,"rgba(14,10,48,.12)");gl.addColorStop(.8,"rgba(40,25,110,.18)");gl.addColorStop(1,"rgba(91,184,255,.18)")}else{gl.addColorStop(0,"rgba(160,130,240,.04)");gl.addColorStop(.8,"rgba(150,110,235,.14)");gl.addColorStop(1,"rgba(140,100,235,.3)")}
 ctx.fillStyle=gl;ctx.fillRect(cx-R,cy-R,R*2,R*2);
 if(dark)ctx.globalCompositeOperation="lighter";
 auras.forEach(function(au){var aa=au.off+t*au.speed,x=cx+Math.cos(aa)*R*.45,y=cy+Math.sin(aa*1.3)*R*.35,ag=ctx.createRadialGradient(x,y,0,x,y,R*au.r*1.6);ag.addColorStop(0,"rgba("+au.c+","+(dark?.2:.13)+")");ag.addColorStop(1,"rgba("+au.c+",0)");ctx.fillStyle=ag;ctx.fillRect(cx-R,cy-R,R*2,R*2)});
 ctx.globalCompositeOperation="source-over";
 /* flower of life */
 ctx.translate(cx,cy);ctx.rotate(t*.02);ctx.shadowColor=gold?"rgba(24,24,24,.3)":dark?"rgba(120,220,255,.8)":"rgba(0,160,185,.4)";ctx.shadowBlur=6*k;ctx.strokeStyle=gold?"rgba(24,24,24,.85)":dark?"rgba(150,235,255,.85)":"rgba(0,160,185,.85)";ctx.lineWidth=lw(1.9,.8);
 flower.forEach(function(p){ctx.beginPath();ctx.arc(p[0]*S,p[1]*S,PETAL*S,0,TAU);ctx.stroke()});
 var ph=Math.sin(t*.35),base=PETAL*3*S,gap=base*.045,grey=gold?[236,208,138]:dark?[176,182,194]:[150,156,170],och=gold?[184,134,43]:[205,70,44],f=.5+.5*ph;
 function mx(a,b,f){return a.map(function(v,j){return Math.round(v+(b[j]-v)*f)}).join(",")}
 [[base+gap*ph,mx(grey,och,f)],[base-gap*ph,mx(och,grey,f)]].forEach(function(o){ctx.strokeStyle="rgba("+o[1]+",.98)";ctx.shadowColor="rgba("+o[1]+",.8)";ctx.shadowBlur=dark?14*k:6*k;ctx.lineWidth=lw(3.4,1);ctx.beginPath();ctx.arc(0,0,o[0],0,TAU);ctx.stroke()});
 ctx.shadowBlur=0;ctx.restore();
 /* purple sphere rim (breathes with R) */
 var rim=ctx.createRadialGradient(cx,cy,R*.92,cx,cy,R*1.04);
 var pc=gold?"24,24,24":dark?"175,150,255":"135,90,235";
 rim.addColorStop(0,"rgba("+pc+",0)");rim.addColorStop(.6,"rgba("+pc+","+(dark?.3:.6)+")");rim.addColorStop(1,"rgba("+pc+",0)");
 ctx.fillStyle=rim;ctx.beginPath();ctx.arc(cx,cy,R*1.04,0,TAU);ctx.fill();
 if(!dark){ctx.strokeStyle=gold?"rgba(24,24,24,.6)":"rgba(135,90,235,.55)";ctx.lineWidth=Math.max(.8,2*k);ctx.beginPath();ctx.arc(cx,cy,R,0,TAU);ctx.stroke()}
 ctx.save();ctx.translate(cx-R*.42,cy-R*.48);ctx.rotate(-.6);ctx.scale(1.6,.6);var gg=ctx.createRadialGradient(0,0,0,0,0,R*.32);gg.addColorStop(0,"rgba(255,255,255,"+(dark?.16:.3)+")");gg.addColorStop(1,"rgba(255,255,255,0)");ctx.fillStyle=gg;ctx.beginPath();ctx.arc(0,0,R*.32,0,TAU);ctx.fill();ctx.restore();
 /* gold double helix */
 var L=.82*S,A=.105*S,N=12,twist=t*.45,steps=160;
 function st(kk,y){var v=y/L,th=(v+1)/2*N*Math.PI+twist+kk*Math.PI,tp=1-Math.pow(Math.abs(v),6)*.85;return{x:cx+Math.sin(th)*A*tp,y:cy+y,z:Math.cos(th)}}
 var segs=[],kk,a0,b0,y0,y1;
 for(kk=0;kk<2;kk++)for(i=0;i<steps;i++){y0=-L+2*L*i/steps;y1=-L+2*L*(i+1)/steps;a0=st(kk,y0);b0=st(kk,y1);segs.push({a:a0,b:b0,z:(a0.z+b0.z)/2,rung:false})}
 for(i=0;i<=N*4;i++){var y=-L+2*L*(i+.5)/(N*4+1);a0=st(0,y);b0=st(1,y);if(Math.abs(a0.x-b0.x)>A*.35)segs.push({a:a0,b:b0,z:-.2,rung:true})}
 segs.sort(function(p,q){return p.z-q.z});
 segs.forEach(function(s){var d=(s.z+1)/2;if(s.rung){ctx.strokeStyle=gold?"rgba(184,134,43,.4)":"rgba(150,110,40,.35)";ctx.lineWidth=Math.max(.5,k)}else{ctx.strokeStyle=gold?"rgba("+Math.round(184+d*52)+","+Math.round(134+d*74)+","+Math.round(43+d*95)+","+(.35+d*.65)+")":"rgba(235,"+Math.round(150+d*40)+","+Math.round(30+d*50)+","+(.35+d*.65)+")";ctx.lineWidth=Math.max(.7,(1.2+d*2.4)*k)}ctx.beginPath();ctx.moveTo(s.a.x,s.a.y);ctx.lineTo(s.b.x,s.b.y);ctx.stroke()});
 if(!reduced)requestAnimationFrame(frame)}
requestAnimationFrame(frame);
/*sympro-hd*/try{addEventListener("resize",size);addEventListener("load",size);if(window.ResizeObserver)new ResizeObserver(size).observe(cv)}catch(e){}
})();
