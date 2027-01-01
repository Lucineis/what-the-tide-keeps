const $=(s,r=document)=>r.querySelector(s),by=id=>MEN.find(m=>m.id===id),face=m=>`img/faces/${m.id}.jpg?v=2`;
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const TAIL='<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M32 60c4-12-6-18 0-30M32 30C28 18 16 16 6 8c14-2 22 2 26 10 4-8 12-12 26-10-10 8-22 10-26 22z"/></svg>';
// Girls and places: drop in a .jpg .png .webp or .jpeg with the right name and it shows up by itself.
const say=m=>`<q class="say${m.thinks?" thinks":""}">${m.quote}</q>`;
const found={};
function pic(path,cb){if(path in found){found[path]&&cb(found[path]);return}
 const ext=["jpg","png","webp","jpeg"];let i=0;const t=new Image;t.onload=()=>{found[path]=t.src;cb(t.src)};t.onerror=()=>++i<ext.length?t.src=`img/${path}.${ext[i]}`:found[path]="";t.src=`img/${path}.${ext[0]}`}

for(const z in ZONES){const s=document.createElement("section");s.className="wall";s.id=z;
 s.innerHTML=`<div class="wrap"><h2>${ZONES[z][0]}</h2><p class="lede">${ZONES[z][1]}</p><div class="ports">${MEN.filter(m=>m.zone===z).map(m=>`<a class="port" href="#${m.id}"><span class="glass"><img src="${face(m)}" alt="" loading="lazy" width="440" height="440"></span><b>${m.name}</b><i>${m.title}</i>${say(m)}</a>`).join("")}</div></div>`;
 $("#men").append(s)}
if(location.hash&&!by(location.hash.slice(1)))document.getElementById(location.hash.slice(1))?.scrollIntoView();

document.addEventListener("click",e=>{const b=e.target.closest("[data-man]");if(b)location.hash=b.dataset.man});
const dlg=$("#prof");let home=0;
const ties=m=>`<ul class="ties">${Object.entries(m.ties).map(([k,v])=>`<li><button data-man="${k}">${by(k).name}</button><br>${v}</li>`).join("")}</ul>`;
const also=m=>{const b=MEN.filter(o=>o.ties[m.id]&&!m.ties[o.id]);return b.length?`<p class="also">Also mixed up with ${b.map((o,i)=>`<i><button data-man="${o.id}">${o.name}</button>${i<b.length-1?",":"."}</i>`).join(" ")}</p>`:""};
const ban=(id,n)=>`<img class="ban" src="img/banners/${id}.${calm?"jpg":"webp"}?v=2" alt="${n}" width="900" height="300">`;
function show(){const m=by(location.hash.slice(1));if(!m){dlg.open&&dlg.close();return}
 const link=(window.BOT_LINKS||{})[m.id];const fr=(window.FRAMED||[]).includes(m.id);dlg.className=fr?"has f-"+m.id:"";
 ["--d","--m","--h"].forEach((v,i)=>dlg.style.setProperty(v,m.c[i]));
 dlg.style.setProperty("--me",`url(img/men/${m.id}.jpg)`);
 dlg.innerHTML=`<div class="bar"><button class="close">Close</button></div><div class="prof"><div class="pic"><img src="img/men/${m.id}.jpg" alt="${m.name}, ${m.title}" width="800" height="1200"></div><div class="info${fr?" painted f-"+m.id:""}">
 <h2 id="pname" tabindex="-1" autofocus>${m.name}</h2><p class="who">${m.title}, ${m.age}</p><blockquote>${say(m)}${m.thinks?"<small>He'd never say it out loud</small>":""}</blockquote><p class="hook">${m.hook}</p><p class="about">${m.about}</p>
 <span class="is">${IS[m.is]}</span>
 ${m.last?'<p class="warn">Save him for last. Everybody else turns up at the end.</p>':""}
 ${link?`<a class="go" href="${encodeURI(link)}" target="_blank" rel="noopener">Play ${m.name}</a>`:""}
 ${ban(m.id,m.name)}
 ${m.five?`<img class="five" src="img/men/ajax5.jpg" alt="All five of Ajax" loading="lazy" width="800" height="1200">${ban("ajax5","All five of Ajax")}`:""}

 <h3>Tangled up with</h3>${ties(m)}${also(m)}
 <button class="copy">Copy the link to this page</button></div></div>`;
 if(!dlg.open){home=scrollY;dlg.showModal()}dlg.scrollTop=0;document.title=m.name+" | What the Tide Keeps"}
dlg.addEventListener("click",e=>{if(e.target===dlg||e.target.closest(".close"))dlg.close();
 const c=e.target.closest(".copy");if(c){const u=location.href;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>c.textContent="Link copied",()=>prompt("Copy this link:",u))}});
dlg.addEventListener("close",()=>{document.title="What the Tide Keeps";if(by(location.hash.slice(1)))history.replaceState(null,"",location.pathname+location.search);scrollTo({top:home,behavior:"instant"})});
addEventListener("hashchange",show);show();

const mb=$(".mood");
function mood(k){mb.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k));
 $(".picks").innerHTML=`<p>${MOODS[k][1]}</p><ul>${MEN.filter(m=>m.moods.includes(k)&&!m.last).map(m=>`<li><button data-man="${m.id}"><img src="${face(m)}" alt=""><span><b>${m.name}</b>${m.hook}</span></button></li>`).join("")}</ul>`}
for(const k in MOODS){const b=document.createElement("button");b.dataset.k=k;b.textContent=MOODS[k][0];b.onclick=()=>mood(k);mb.append(b)}mood("drama");

const NS="http://www.w3.org/2000/svg",ms=$("#mapsvg");
const press=(g,f)=>{g.setAttribute("role","button");g.setAttribute("tabindex","0");g.addEventListener("click",f);g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}})};
function place(p){ms.querySelectorAll(".pin").forEach(g=>g.setAttribute("aria-pressed",g.dataset.id===p.id));
 const box=$(".place");box.innerHTML=`<h3>${p.name}</h3><p>${p.text}</p><div class="names">${p.who.map(w=>`<button data-man="${w}">${by(w).name}</button>`).join("")}</div>`;
 pic("scenes/"+p.id,src=>{if(ms.querySelector(`[data-id=${p.id}]`).getAttribute("aria-pressed")==="true"&&!box.querySelector("img")){const im=new Image;im.src=src;im.alt=p.name;box.prepend(im)}})}
for(const p of PLACES){const g=document.createElementNS(NS,"g");g.setAttribute("class","pin");g.dataset.id=p.id;g.setAttribute("aria-label",p.name);g.setAttribute("transform",`translate(${p.x} ${p.y})`);g.innerHTML='<circle r="24" fill="transparent"/><circle class="halo" r="14"/><circle class="d" r="8.5"/>';press(g,()=>place(p));ms.append(g)}
place(PLACES[0]);

const ws=$("#websvg"),pos={},N=MEN.length;
// evenly spaced around a tall oval, so the names don't bump into each other
const oval=[];let len=0;for(let i=0;i<=720;i++){const a=i/720*Math.PI*2-Math.PI/2,x=360+Math.cos(a)*304,y=490+Math.sin(a)*442;if(i)len+=Math.hypot(x-oval[i-1][0],y-oval[i-1][1]);oval.push([x,y,len])}
MEN.forEach((m,i)=>pos[m.id]=oval.find(o=>o[2]>=len*(i+.5)/N));
const seen=new Set,key=(a,b)=>[a,b].sort().join();
for(const m of MEN)for(const k in m.ties){const q=key(m.id,k);if(seen.has(q))continue;seen.add(q);const l=document.createElementNS(NS,"path"),[x,y]=pos[m.id],[u,v]=pos[k];l.setAttribute("d",`M${x} ${y}Q360 490 ${u} ${v}`);l.setAttribute("class","tie");l.dataset.k=q;ws.append(l)}
for(const m of MEN){const g=document.createElementNS(NS,"g"),[x,y]=pos[m.id];g.setAttribute("class","node");g.dataset.id=m.id;g.setAttribute("aria-label",m.name);g.setAttribute("transform",`translate(${x} ${y})`);
 g.innerHTML=`<image href="${face(m)}" x="-36" y="-36" width="72" height="72" style="clip-path:circle(36px at 36px 36px)"/><circle r="36"/><text y="59">${m.name.replace(/^(Prince|Sir|Count|Captain) | Voss$/,"")}</text>`;press(g,()=>web(m));ws.append(g)}
function web(m){ws.querySelectorAll(".tie").forEach(l=>l.classList.toggle("on",l.dataset.k.split(",").includes(m.id)));
 ws.querySelectorAll(".node").forEach(g=>{g.classList.toggle("on",g.dataset.id===m.id);g.classList.toggle("dim",g.dataset.id!==m.id&&!seen.has(key(m.id,g.dataset.id)))});
 $(".webtext").innerHTML=`<h3>${m.name}</h3>${ties(m)}${also(m)}`}
web(by("maelor"));

const sc=$(".secrets");SECRETS.forEach(s=>{const b=document.createElement("button");b.className="secret";b.setAttribute("aria-expanded","false");b.innerHTML=`<svg class="clam" viewBox="0 0 120 90" aria-hidden="true"><g class="lo"><path d="M10 50c4 24 26 34 50 34s46-10 50-34z" fill="#7a5a86"/><path d="M14 52c6 18 26 26 46 26s40-8 46-26z" fill="#e8c9dc"/></g><circle class="pearl" cx="60" cy="54" r="10" fill="#fffaf0"/><circle class="pearl" cx="56" cy="50" r="3" fill="#fff"/><g class="hi"><path d="M10 50C8 24 32 8 60 8s52 16 50 42c-8 6-14-2-20 2s-14 4-20 1-14 3-20 0-14 3-20-1-14 4-20-2z" fill="#9b76a8" stroke="#e7c37a" stroke-width="2.500"/><path d="M60 10v40M44 12l-9 37M76 12l9 37M30 20L18 47M90 20l12 27" stroke="#d9b7dd" stroke-width="2" fill="none" opacity=".7"/></g></svg><span><h3>${s.q}</h3><p class="cover">${s.w}. Tap to open it.</p><p class="truth">${s.a}</p></span>`;b.onclick=()=>b.setAttribute("aria-expanded",b.getAttribute("aria-expanded")!=="true");sc.append(b)});

// The deeper you scroll, the deeper you are. At the bottom, he opens his eye.
const gg=$(".gauge");let tick=0,quiet;
function depth(){tick=0;const s=$("#surface").offsetTop,e=document.documentElement.scrollHeight-innerHeight,t=Math.max(0,Math.min(1,(scrollY-s+innerHeight*.5)/(e-s)));
 gg.classList.toggle("on",scrollY>s-innerHeight*.5);clearTimeout(quiet);quiet=setTimeout(()=>gg.classList.remove("on"),1400);gg.textContent=t>.995?"The bottom":Math.round(t*t*2000).toLocaleString("en-US")+" fathoms down"}
addEventListener("scroll",()=>{tick||(tick=requestAnimationFrame(depth))},{passive:true});depth();
new IntersectionObserver(([x])=>{$("footer").classList.toggle("awake",x.isIntersecting)},{threshold:.6}).observe($(".eye"));

// the banner only runs while you can see it, and Gallows bites
{const v=$(".series video");calm||new IntersectionObserver(([x])=>x.isIntersecting?v.play().catch(()=>{}):v.pause()).observe(v);
const e=$(".eel");e.onclick=()=>{const o=e.getAttribute("aria-expanded")!=="true";e.setAttribute("aria-expanded",o);$(".a",e).hidden=o;$(".z",e).hidden=!o;if(o&&!calm){e.classList.remove("bite");void e.offsetWidth;e.classList.add("bite")}}}

// Messages in bottles: tap one, the cork pops, and somebody's written to you
{const B=$(".flotsam"),note=$(".note"),hue=["#58d6c6","#ff9d86","#b99cf2","#f3cf78","#7fc0ff"];let stack=[];
const next=()=>{if(!stack.length)stack=MEN.map(m=>[Math.random(),m]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);return stack.pop()};
hue.forEach((c,i)=>{const b=document.createElement("button");b.className="msg";b.setAttribute("aria-label","Open bottle "+(i+1));b.style.cssText=`--c:${c};--t:${(i*.7).toFixed(1)}s;--r:${[-14,9,-5,15,-10][i]}deg`;
 b.innerHTML='<svg viewBox="0 0 60 120" aria-hidden="true"><path class="cork" d="M23 4h14v16H23z" fill="#b98552" stroke="#5c3b1c" stroke-width="2"/><path d="M22 18h16v18c0 7 14 10 14 24v44c0 7-4 11-11 11H19c-7 0-11-4-11-11V60c0-14 14-17 14-24z" fill="var(--c)" fill-opacity=".34" stroke="var(--c)" stroke-width="2.500"/><g class="scroll"><path d="M21 56h18v46H21z" fill="#fbeecb"/><path d="M18 74h24v7H18z" fill="#c2394b"/></g><path d="M15 62c-1 12-1 26 0 38" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7"/></svg>';
 b.onclick=()=>{const m=next();B.querySelectorAll(".msg").forEach(x=>x.classList.toggle("pop",x===b));
  note.innerHTML=`<p class="q">${m.quote}</p><p class="by">${m.name}${m.thinks?", in his head":""}</p><button data-man="${m.id}">Swim over to him</button>`;note.classList.remove("in");void note.offsetWidth;note.classList.add("in")};B.append(b)})}
