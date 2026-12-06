(()=>{"use strict";
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
// scroll progress
const bar=document.body.appendChild(Object.assign(document.createElement("div"),{className:"fx-progress"}));
let tick=false;addEventListener("scroll",()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{const h=document.documentElement;bar.style.transform=`scaleX(${scrollY/Math.max(1,h.scrollHeight-innerHeight)})`;tick=false})},{passive:true});
// card spotlight (event delegation, works on dynamic cards)
const SEL=".tool-card,.category-card,.explore-tile,.comparison-card,.hub-card";
addEventListener("pointermove",e=>{const c=e.target.closest?.(SEL);if(!c)return;
 if(!c.classList.contains("fx-card")){c.classList.add("fx-card");c.appendChild(Object.assign(document.createElement("i"),{className:"fx-spot"}))}
 const r=c.getBoundingClientRect();c.style.setProperty("--mx",e.clientX-r.left+"px");c.style.setProperty("--my",e.clientY-r.top+"px")},{passive:true});
// reveal on scroll
if(!rm&&"IntersectionObserver"in window){const io=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;const t=x.target;io.unobserve(t);t.classList.add("fx-in");t.addEventListener("animationend",()=>t.classList.remove("fx-r","fx-in"),{once:true})}),{threshold:.08});
 document.querySelectorAll(".section-block,.feature-band,.stats-strip,.category-card,.explore-tile,.hub-card,.section-heading,.filter-panel,.results-panel,.prompt-form,.prompt-output,.bottom-callout,.web-search-box,.page-hero").forEach((n,i)=>{n.classList.add("fx-r");n.style.animationDelay=(i%4)*70+"ms";io.observe(n)})}
// neural starfield
let C=["155,123,255","100,216,232"];
function recolor(){const s=getComputedStyle(document.documentElement);C=[s.getPropertyValue("--fx1").trim()||C[0],s.getPropertyValue("--fx2").trim()||C[1]]}recolor();
const cv=Object.assign(document.createElement("canvas"),{id:"fx-canvas"});document.body.prepend(cv);
const g=cv.getContext("2d"),dpr=Math.min(devicePixelRatio||1,1.5);let W,H,P=[];
const N=innerWidth<700?26:58,mouse={x:-999,y:-999};
function size(){W=cv.width=innerWidth*dpr;H=cv.height=innerHeight*dpr}size();addEventListener("resize",size);
for(let i=0;i<N;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25*dpr,vy:(Math.random()-.5)*.25*dpr,r:(Math.random()*1.4+.5)*dpr,k:Math.random()<.5?0:1});
addEventListener("pointermove",e=>{mouse.x=e.clientX*dpr;mouse.y=e.clientY*dpr},{passive:true});
function draw(){g.clearRect(0,0,W,H);const L=130*dpr;
 for(let i=0;i<N;i++){const a=P[i];a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1;
  g.fillStyle=`rgba(${C[a.k]},.75)`;g.beginPath();g.arc(a.x,a.y,a.r,0,6.283);g.fill();
  for(let j=i+1;j<N;j++){const b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<L){g.strokeStyle=`rgba(${C[a.k]},${.16*(1-d/L)})`;g.lineWidth=dpr*.7;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}}
  const m=Math.hypot(a.x-mouse.x,a.y-mouse.y);if(m<L*1.4){g.strokeStyle=`rgba(100,216,232,${.3*(1-m/(L*1.4))})`;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(mouse.x,mouse.y);g.stroke()}}}
let raf;function loop(){draw();raf=requestAnimationFrame(loop)}
if(rm)draw();else{loop();document.addEventListener("visibilitychange",()=>{document.hidden?cancelAnimationFrame(raf):loop()})}
// theme picker
const TH=[["","Nebula","linear-gradient(135deg,#8d6bff,#54dce4)"],["neon","Neon","linear-gradient(135deg,#ff3ec9,#39ff9c)"],["ember","Ember","linear-gradient(135deg,#ff7a45,#ffc66b)"],["daylight","Daylight","linear-gradient(135deg,#fff,#b9bff0)"]];
const root=document.documentElement,cur=()=>root.dataset.theme||"";
const wrap=document.createElement("div");wrap.className="fx-theme";
const tb=document.createElement("button");tb.type="button";tb.innerHTML='<i class="fx-ico"></i>';tb.title="Change theme";tb.setAttribute("aria-label","Change theme");tb.setAttribute("aria-haspopup","true");tb.setAttribute("aria-expanded","false");
const pop=document.createElement("div");pop.className="fx-pop";pop.setAttribute("role","menu");
const hd=document.createElement("h6");hd.textContent="THEME";pop.append(hd);
function mark(){pop.querySelectorAll("button").forEach(b=>b.setAttribute("aria-checked",String(b.dataset.t===cur())))}
function shut(){pop.classList.remove("open");tb.setAttribute("aria-expanded","false")}
function setTheme(t){t?root.dataset.theme=t:delete root.dataset.theme;try{t?localStorage.setItem("aiu-theme",t):localStorage.removeItem("aiu-theme")}catch(e){}recolor();mark()}
TH.forEach(([k,n,g])=>{const b=document.createElement("button");b.type="button";b.dataset.t=k;b.setAttribute("role","menuitemradio");b.innerHTML='<i class="fx-sw" style="background:'+g+'"></i>'+n;b.addEventListener("click",()=>{setTheme(k);shut();tb.focus()});pop.append(b)});
tb.addEventListener("click",e=>{e.stopPropagation();const o=pop.classList.toggle("open");tb.setAttribute("aria-expanded",String(o))});
document.addEventListener("click",e=>{if(!wrap.contains(e.target))shut()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){shut();tb.focus()}});
wrap.append(tb,pop);(document.querySelector(".topbar")||document.body).append(wrap);mark();
})();
