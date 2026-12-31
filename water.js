// The water behind everything: sunlight at the top, fish in the middle, jellyfish and cold light at the bottom.
// Every so often, down in the dark, something very long goes by.
(()=>{
if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
const c=document.createElement("canvas");c.id="water";c.setAttribute("aria-hidden","true");document.body.append(c);
const x=c.getContext("2d"),R=Math.random,T=Math.PI*2,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));let W,H,D=0,y0=0,last=0,on=false;
const size=()=>{const k=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;c.width=W*k;c.height=H*k;x.setTransform(k,0,0,k,0,0)};
const bub=Array.from({length:16},()=>({x:R(),y:R(),r:1.500+R()*4.500,v:.03+R()*.05,p:R()*T}));
const mote=Array.from({length:46},()=>({x:R(),y:R(),r:.6+R()*1.700,z:.3+R()*.7,p:R()*T,h:R()<.75?"150,240,235":"255,216,146"}));
const jel=Array.from({length:4},(_,i)=>({x:.12+i*.25+R()*.1,y:R(),r:16+R()*20,p:R()*T,h:["236,150,220","150,190,255","255,170,150","170,240,230"][i]}));
const sch=Array.from({length:2},(_,i)=>({x:R(),y:.25+i*.4,d:i?-1:1,n:Array.from({length:8},()=>[R()*120-60,R()*54-27,.7+R()*.6])}));
let big=-9;
function jelly(j,t,a){const b=1+Math.sin(t*1.600+j.p)*.12,X=j.x*W+Math.sin(t*.25+j.p)*18,Y=((j.y-t*.012+D*.6)%1.200+1.200)%1.200*H-.1*H,r=j.r;x.save();x.translate(X,Y);x.globalAlpha=a;
 let g=x.createRadialGradient(0,0,0,0,0,r*3);g.addColorStop(0,`rgba(${j.h},.28)`);g.addColorStop(1,`rgba(${j.h},0)`);x.fillStyle=g;x.fillRect(-r*3,-r*3,r*6,r*6);
 x.strokeStyle=`rgba(${j.h},.5)`;x.lineWidth=1.200;for(let i=-3;i<=3;i++){x.beginPath();x.moveTo(i*r*.24*b,2);for(let k=1;k<=6;k++)x.lineTo(i*r*.24*b+Math.sin(t*2+k*.8+i+j.p)*k*1.300,k*r*.42);x.stroke()}
 g=x.createRadialGradient(0,-r*.5,1,0,-r*.2,r*1.100);g.addColorStop(0,`rgba(${j.h},.75)`);g.addColorStop(1,`rgba(${j.h},.2)`);x.fillStyle=g;x.beginPath();x.moveTo(-r*b,0);x.bezierCurveTo(-r*b,-r*1.350/b,r*b,-r*1.350/b,r*b,0);x.quadraticCurveTo(r*.5,r*.24,0,0);x.quadraticCurveTo(-r*.5,r*.24,-r*b,0);x.fill();x.restore()}
function frame(ms){if(!on)return;requestAnimationFrame(frame);if(ms-last<32)return;const dt=Math.min(.06,(ms-last)/1000),t=ms/1000;last=ms;
 const s=document.getElementById("surface");y0=s?s.offsetTop:H;D=cl((scrollY+H*.5-y0)/(document.documentElement.scrollHeight-y0));x.clearRect(0,0,W,H);
 if(scrollY<y0-H)return;                                              // the painting at the top does its own water
 const sun=cl(1-D*5.500);
 if(sun>0)for(let i=0;i<5;i++){const a=sun*(.10+.07*Math.sin(t*.5+i*2)),X=W*(.08+i*.22)+Math.sin(t*.18+i)*24,w=26+i%3*22;const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,`rgba(255,255,235,${a})`);g.addColorStop(1,"rgba(255,255,235,0)");x.fillStyle=g;x.beginPath();x.moveTo(X,0);x.lineTo(X+w,0);x.lineTo(X+w*2.600-90,H);x.lineTo(X-130,H);x.fill()}
 const fa=cl(D*14)*cl((.62-D)*5)*.32;
 if(fa>.01)for(const f of sch){f.x+=f.d*dt*.045;if(f.x>1.300)f.x=-.3;if(f.x<-.3)f.x=1.300;x.fillStyle=`rgba(4,34,48,${fa*1.500})`;for(const[a,b,k]of f.n){const X=f.x*W+a,Y=f.y*H+b+Math.sin(t*2+a)*3,l=8*k*f.d;x.beginPath();x.ellipse(X,Y,8*k,3.200*k,0,0,T);x.moveTo(X-l*.8,Y);x.lineTo(X-l*1.700,Y-4*k);x.lineTo(X-l*1.700,Y+4*k);x.fill()}}
 const da=cl((D-.2)*4);
 if(D>.33){if(big<-8&&R()<dt/14)big=-1.200;if(big>-8){big+=dt*.075;if(big>2.400)big=-9;else{const Y=H*.55,hx=big*W;x.save();x.lineCap="round";for(let i=0;i<46;i++){const X=hx-i*W*.022,yy=Y+Math.sin(i*.24-t*.7)*34;x.fillStyle=`rgba(120,190,215,${.055*(1-i/60)})`;x.beginPath();x.arc(X,yy,(i<4?44+i*4:56*(1-i/50)),0,T);x.fill();if(i%3==1){x.fillStyle="rgba(190,245,255,.5)";x.beginPath();x.arc(X,yy+8,1.500,0,T);x.fill()}}x.fillStyle="rgba(255,226,150,.75)";x.beginPath();x.arc(hx+18,Y+Math.sin(-t*.7)*34-10,3.500,0,T);x.fill();x.restore()}}}
 if(da>0)for(const m of mote){const X=((m.x+Math.sin(t*.1+m.p)*.02)%1)*W,Y=((m.y+t*.006*m.z-scrollY/H*.12*m.z)%1+1)%1*H,a=da*(.25+.55*Math.abs(Math.sin(t*.8+m.p)))*m.z;x.fillStyle=`rgba(${m.h},${a})`;x.beginPath();x.arc(X,Y,m.r,0,T);x.fill()}
 const ja=cl((D-.12)*5)*.62;if(ja>0)for(const j of jel)jelly(j,t,ja);
 x.lineWidth=1.200;for(const b of bub){b.y-=b.v*dt;if(b.y<-.05){b.y=1.050;b.x=R()}const X=b.x*W+Math.sin(t*1.300+b.p)*7,Y=b.y*H;x.strokeStyle=`rgba(225,255,250,${.5-D*.25})`;x.beginPath();x.arc(X,Y,b.r,0,T);x.stroke();x.fillStyle="rgba(255,255,255,.4)";x.beginPath();x.arc(X-b.r*.35,Y-b.r*.35,b.r*.22,0,T);x.fill()}
}
const run=()=>{const go=!document.hidden&&!document.querySelector("dialog[open]");if(go&&!on){on=true;last=performance.now();requestAnimationFrame(frame)}else if(!go)on=false};
size();addEventListener("resize",size);document.addEventListener("visibilitychange",run);const d=document.querySelector("dialog");d&&new MutationObserver(run).observe(d,{attributes:true,attributeFilter:["open"]});run();
})();
