/* Connectome (#/connectome): the whole site drawn as a brain seen from the side.
   Each section lives in a lobe whose real job loosely matches it:
   research → frontal lobe (planning, reasoning), projects → parietal lobe (putting information together),
   community → temporal lobe (faces and social understanding), writing → occipital lobe (reading starts in visual areas),
   skills → cerebellum (practised skills). Ideas sit wherever their projects are.
   Projects are neurons (cell body + dendrites), lines between them are axons, and spikes travel along them. */
const Conn={cache:null,mount(stage){
const esc=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,W0=1000,H0=700;
const SEC={research:'#233B32',community:'#a68a46',projects:'#6f8a72',writing:'#8d6e8f'};
const LOBE={research:'frontal',projects:'parietal',community:'temporal',writing:'occipital'};
const LNAME={frontal:'Frontal lobe',parietal:'Parietal lobe',temporal:'Temporal lobe',occipital:'Occipital lobe',cerebellum:'Cerebellum'};
const LSEC={frontal:'Research',parietal:'Projects',temporal:'Community',occipital:'Writing',cerebellum:'Skills'};
const LPOS={frontal:[250,200],parietal:[640,150],temporal:[520,470],occipital:[850,290],cerebellum:[790,560]};
const MAJOR=new Set(['rbc','swarm','igem','sra','retina','forrest','synapse','service','silver','ai4m','websites','rubberduck','lastguest']);
const SKILL=new Set(['coding','design','image analysis','wiki','editing','entrepreneurship']);
const rng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

/* ---- anatomy (in a 1000×700 box) ---- */
const cereb=new Path2D();(()=>{for(let i=0;i<=180;i++){const t=i/180*Math.PI*2,bx=Math.cos(t),by=Math.sin(t);let rx=400,ry=250;
 if(by>0){ry*=.62;if(bx>-.42&&bx<.42)ry*=1.32;if(bx<=-.42)ry*=.92}if(by<0&&bx<-.5)rx*=.97;
 const b=1+.018*Math.sin(t*14)+.01*Math.sin(t*31),x=480+bx*rx*b,y=300+by*ry*b;i?cereb.lineTo(x,y):cereb.moveTo(x,y)}cereb.closePath()})();
const cbl=new Path2D();cbl.ellipse(770,535,140,78,-.18,0,7);
const stem=new Path2D('M600 470 C640 470 668 480 672 520 L660 690 L602 690 L598 540 C596 505 590 485 600 470Z');
const CEN=[[585,52],[560,130],[528,215],[492,300],[470,352]],LAT=[[250,392],[330,368],[420,352],[520,336],[615,318],[700,300]],POC=[[790,96],[806,190],[812,290],[810,382]];
const poly=pts=>{const p=new Path2D();pts.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();return p};
const LOBES={frontal:poly([[0,0],[585,0],...CEN,[420,352],[330,368],[250,392],[0,430]]),
 parietal:poly([[585,0],[790,0],...POC.slice(0,3),[700,300],[615,318],[520,336],[470,352],...[...CEN].reverse()]),
 occipital:poly([[790,0],[1000,0],[1000,470],...[...POC].reverse()]),
 temporal:poly([[0,430],...LAT,[812,290],[810,382],[1000,470],[1000,700],[0,700]])};
const lc=document.createElement('canvas').getContext('2d'),inC=(x,y)=>lc.isPointInPath(cereb,x,y);
const inLobe=(l,x,y)=>l==='cerebellum'?lc.isPointInPath(cbl,x,y)&&!inC(x,y):inC(x,y)&&lc.isPointInPath(LOBES[l],x,y);
/* folds: meandering lines inside the cerebrum, plus folia stripes on the cerebellum */
const GYRI=(()=>{const R=rng(3),out=[];for(let k=0;k<120;k++){let x=90+R()*820,y=60+R()*440;if(!inC(x,y))continue;let a=R()*6.28;const p=new Path2D();p.moveTo(x,y);
 for(let j=0;j<16;j++){a+=(R()-.5)*1.5;x+=Math.cos(a)*11;y+=Math.sin(a)*11;if(!inC(x,y))break;p.lineTo(x,y)}out.push(p)}return out})();
const FOLIA=(()=>{const out=[];for(let i=-6;i<=6;i++){const p=new Path2D();p.moveTo(630,535+i*11-8);p.quadraticCurveTo(770,535+i*11+18,910,535+i*11-30);out.push(p)}return out})();
const curve=pts=>{const p=new Path2D();pts.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));return p};
const SULCI=[curve(CEN),curve(LAT),curve(POC)];

function build(){
 const nodes=[],by={},E=[],seen=new Set(),R=rng(11);
 P.forEach(p=>{const n={id:'p:'+p.id,type:'p',p,name:p.t,major:MAJOR.has(p.id),col:SEC[p.s]||'#233B32',lobe:LOBE[p.s]||'parietal',nb:[]};n.r=n.major?11:7;nodes.push(n);by[n.id]=n});
 [...new Set(P.flatMap(p=>p.tags))].forEach(t=>{const sk=SKILL.has(t),n={id:'t:'+t,type:'t',name:t,kind:sk?'Skill':'Idea',lobe:sk?'cerebellum':null,nb:[],r:4};nodes.push(n);by[n.id]=n});
 const link=(a,b,k)=>{if(!a||!b||a===b)return;const key=[a.id,b.id].sort().join('|');if(seen.has(key))return;seen.add(key);E.push({a,b,k,s:(R()-.5)*.3});a.nb.push(b);b.nb.push(a)};
 P.forEach(p=>p.rel.forEach(r=>link(by['p:'+p.id],by['p:'+r],'rel')));
 P.forEach(p=>p.tags.forEach(t=>link(by['p:'+p.id],by['t:'+t],'tag')));
 /* ideas go in the lobe most of their projects are in */
 nodes.filter(n=>n.type==='t'&&!n.lobe).forEach(n=>{const c={};n.nb.forEach(m=>c[m.lobe]=(c[m.lobe]||0)+1);n.lobe=Object.keys(c).sort((a,b)=>c[b]-c[a])[0]||'parietal'});
 const ok=(n,x,y)=>inLobe(n.lobe,x,y);
 const order=[...nodes].sort((a,b)=>(b.major-a.major)||((b.type==='p')-(a.type==='p')));
 order.forEach(n=>{for(let tr=0;tr<3000&&n.x===undefined;tr++){const x=40+R()*920,y=30+R()*640;if(!ok(n,x,y))continue;
   const md=Math.max(14,(n.major?78:n.type==='p'?58:38)-tr/40),lp=LPOS[n.lobe];if(Math.hypot(lp[0]-x,lp[1]-y)<75-tr/60)continue;if(nodes.every(m=>m===n||m.x===undefined||Math.hypot(m.x-x,m.y-y)>md)){n.x=x;n.y=y}}
  if(n.x===undefined){n.x=LPOS[n.lobe][0];n.y=LPOS[n.lobe][1]}});
 for(let it=0;it<260;it++)for(const a of nodes){let fx=0,fy=0;
  for(const b of nodes){if(a===b)continue;const dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy)||1,f=1500/(d*d);fx+=dx/d*f;fy+=dy/d*f}
  a.nb.forEach(b=>{if(b.lobe!==a.lobe)return;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,f=(d-60)*.006;fx+=dx/d*f;fy+=dy/d*f});
  {const lp=LPOS[a.lobe],dx=a.x-lp[0],dy=a.y-lp[1],d=Math.hypot(dx,dy)||1;if(d<80){fx+=dx/d*2;fy+=dy/d*2}}
  const nx=a.x+Math.max(-3,Math.min(3,fx)),ny=a.y+Math.max(-3,Math.min(3,fy));if(ok(a,nx,ny)){a.x=nx;a.y=ny}}
 /* dendrites for each neuron */
 nodes.forEach(n=>{const Rr=rng(n.x*7+n.y|0),k=n.type==='p'?(n.major?7:5):0;n.den=[];for(let i=0;i<k;i++){const a=i/k*6.283+Rr()*.7,l=n.r*(1.6+Rr()*1.4);n.den.push([a,l,a+(Rr()-.5)*1.1,l*(.4+Rr()*.4)])}});
 return{nodes,E,by}}
const G=Conn.cache||(Conn.cache=build()),{nodes,E}=G,RELS=E.filter(e=>e.k==='rel');

stage.innerHTML=`<canvas id="cc" role="img" aria-label="A side view of a brain. Each lobe holds one section of my work. Use the list of buttons that follows, or drag, zoom and click."></canvas><ul class="sr" id="clist"></ul>
<div class="cgl"><p class="mono gold">How to read it</p>
<span class="k"><i style="background:${SEC.research}"></i>Research · frontal lobe</span><span class="k"><i style="background:${SEC.projects}"></i>Projects · parietal lobe</span><span class="k"><i style="background:${SEC.community}"></i>Community · temporal lobe</span><span class="k"><i style="background:${SEC.writing}"></i>Writing · occipital lobe</span><span class="k"><i style="background:#F3F1E8;border-width:2px"></i>Skills (cerebellum) and ideas</span>
<p>I put each section in the lobe that does something similar. The frontal lobe plans and reasons, the parietal lobe puts information together, the temporal lobe recognizes faces and helps with social understanding, reading starts in the visual areas at the back, and the cerebellum helps with practiced skills. Lines are links between projects, and the moving dots are signals. Scroll or pinch to zoom, and click a neuron to open it.</p></div>
<div class="cgc"><button class="chip" id="czi" aria-label="Zoom in">+</button><button class="chip" id="czo" aria-label="Zoom out">−</button><button class="chip" id="czr">Reset</button></div>
<aside id="cpanel" hidden tabindex="-1"><button class="chip x" id="cx" aria-label="Close">Close</button><div id="cbody"></div></aside>`;
const cv=stage.querySelector('#cc'),ctx=cv.getContext('2d'),panel=stage.querySelector('#cpanel'),body=stage.querySelector('#cbody');
let W,H,dpr,cam={x:0,y:0,z:1},tgt=null,sel=null,hover=null,raf=0,Sp=[],last=0,LB=[];
const base=()=>Math.min(W/W0,H/H0)*.94,scale=()=>base()*cam.z;
const toW=(sx,sy)=>{const s=scale();return[(sx-W/2-cam.x)/s+500,(sy-H/2-cam.y)/s+350]};
function size(){W=stage.clientWidth;H=stage.clientHeight;dpr=Math.min(devicePixelRatio||1,2);cv.width=W*dpr;cv.height=H*dpr}
const rel=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
function nodeAt(sx,sy){const[wx,wy]=toW(sx,sy),s=scale();let best=null,bd=1e9;nodes.forEach(n=>{const d=Math.hypot(n.x-wx,n.y-wy);if(d<Math.max(n.r*1.6,16/s)&&d<bd){best=n;bd=d}});return best}
const ctrl=e=>{const dx=e.b.x-e.a.x,dy=e.b.y-e.a.y;return[(e.a.x+e.b.x)/2-dy*e.s,(e.a.y+e.b.y)/2+dx*e.s]};
const bez=(e,p)=>{const[cx,cy]=ctrl(e),q=1-p;return[q*q*e.a.x+2*q*p*cx+p*p*e.b.x,q*q*e.a.y+2*q*p*cy+p*p*e.b.y]};
function anatomy(s){
 /* brainstem and cerebellum behind the cerebrum */
 ctx.fillStyle='#d9d6c6';ctx.strokeStyle='rgba(35,59,50,.45)';ctx.lineWidth=1.6/s;ctx.fill(stem);ctx.stroke(stem);
 const gc=ctx.createRadialGradient(760,520,10,770,535,150);gc.addColorStop(0,'#ece7d6');gc.addColorStop(1,'#d4d3c0');ctx.fillStyle=gc;ctx.fill(cbl);
 ctx.save();ctx.clip(cbl);ctx.strokeStyle='rgba(35,59,50,.22)';ctx.lineWidth=1.3/s;FOLIA.forEach(p=>ctx.stroke(p));ctx.restore();ctx.strokeStyle='rgba(35,59,50,.45)';ctx.lineWidth=1.6/s;ctx.stroke(cbl);
 /* cerebrum: shaded, with each lobe lightly tinted */
 const g=ctx.createRadialGradient(430,220,40,480,300,460);g.addColorStop(0,'#f5f1e4');g.addColorStop(.7,'#e5e2d2');g.addColorStop(1,'#d2d3c3');ctx.fillStyle=g;ctx.fill(cereb);
 ctx.save();ctx.clip(cereb);Object.entries(LOBES).forEach(([l,p])=>{const sec=Object.keys(LOBE).find(k=>LOBE[k]===l),on=sel&&sel.lobe===l;ctx.fillStyle=SEC[sec]+(on?'26':'12');ctx.fill(p)});
 ctx.strokeStyle='rgba(35,59,50,.13)';ctx.lineWidth=2.2/s;GYRI.forEach(p=>ctx.stroke(p));ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=1/s;ctx.save();ctx.translate(-1.2,-1.2);GYRI.forEach(p=>ctx.stroke(p));ctx.restore();
 ctx.strokeStyle='rgba(35,59,50,.42)';ctx.lineWidth=3/s;SULCI.forEach(p=>ctx.stroke(p));ctx.restore();
 ctx.strokeStyle='rgba(35,59,50,.55)';ctx.lineWidth=2/s;ctx.stroke(cereb);
 /* lobe names when zoomed out */
 if(cam.z<1.8){const a=Math.max(0,1-(cam.z-1)/.8);ctx.textAlign='center';const sm=W<700;Object.entries(LPOS).forEach(([l,[x,y]])=>{LB.push([x-60/s,y-24/s,120/s,36/s]);ctx.font=`${11/s}px "JetBrains Mono",monospace`;ctx.fillStyle=`rgba(61,84,72,${.75*a})`;if(!sm)ctx.fillText(LNAME[l].toUpperCase(),x,y-12/s);ctx.font=`italic ${15/s}px Fraunces,Georgia,serif`;ctx.fillStyle=`rgba(35,59,50,${.8*a})`;ctx.fillText(LSEC[l],x,y+6/s)})}}
function draw(now){const t=now/1000,dt=Math.min(.05,last?t-last:.016);last=t;
 if(tgt){const k=still?1:1-Math.exp(-dt*9);cam.x+=(tgt.x-cam.x)*k;cam.y+=(tgt.y-cam.y)*k;cam.z+=(tgt.z-cam.z)*k;if(Math.abs(tgt.x-cam.x)+Math.abs(tgt.y-cam.y)+Math.abs(tgt.z-cam.z)<.3)tgt=null}
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);const s=scale();LB=[];
 ctx.save();ctx.translate(W/2+cam.x,H/2+cam.y);ctx.scale(s,s);ctx.translate(-500,-350);anatomy(s);
 const act=sel||hover;
 /* axons */
 E.forEach(e=>{const on=act&&(e.a===act||e.b===act);if(e.k==='tag'&&!on&&cam.z<1.6)return;const cross=e.a.lobe!==e.b.lobe,[cx,cy]=ctrl(e);ctx.beginPath();ctx.moveTo(e.a.x,e.a.y);ctx.quadraticCurveTo(cx,cy,e.b.x,e.b.y);
  if(on){ctx.strokeStyle='rgba(166,138,70,.3)';ctx.lineWidth=6/s;ctx.stroke()}
  ctx.strokeStyle=on?'rgba(138,110,50,.95)':e.k==='rel'?(cross?'rgba(35,59,50,.2)':'rgba(35,59,50,.45)'):'rgba(35,59,50,.14)';ctx.lineWidth=(on?2:e.k==='rel'?1.4:.8)/s;ctx.stroke()});
 /* spikes */
 if(!still){const vis=cam.z<1.6?RELS:E;if(Math.random()<.45)Sp.push({e:vis[Math.random()*vis.length|0],p:0,d:Math.random()<.5});
  if(act&&Math.random()<.4){const l=E.filter(e=>e.a===act||e.b===act);if(l.length){const e=l[Math.random()*l.length|0];Sp.push({e,p:0,d:e.a===act})}}
  Sp.forEach(q=>{q.p+=dt*1.1});Sp=Sp.filter(q=>q.p<1).slice(-90)}
 Sp.forEach(q=>{for(let k=0;k<4;k++){const p=Math.max(0,q.p-k*.03),[x,y]=bez(q.e,q.d?p:1-p);ctx.fillStyle=`rgba(190,155,70,${(1-k/4)*.9})`;ctx.beginPath();ctx.arc(x,y,(2.6-k*.45)/Math.sqrt(s),0,6.3);ctx.fill()}});
 /* neurons */
 const boxes=LB,free=(x,y,w,h)=>{if(boxes.some(b=>x<b[0]+b[2]&&x+w>b[0]&&y<b[1]+b[3]&&y+h>b[1]))return false;boxes.push([x,y,w,h]);return true};
 const order=[...nodes].sort((a,b)=>((b===act)-(a===act))||((act&&act.nb.includes(b))-(act&&act.nb.includes(a)))||(b.major-a.major));
 nodes.forEach(n=>{const hot=n===act||(act&&act.nb.includes(n)),tag=n.type==='t',pulse=n.major&&!still?(Math.sin(t*1.4+n.x)+1)/2:0;
  if(hot||n.major){const g=ctx.createRadialGradient(n.x,n.y,0,n.x,n.y,n.r*3.2);g.addColorStop(0,hot?'rgba(214,186,110,.55)':`rgba(214,186,110,${.15+pulse*.15})`);g.addColorStop(1,'rgba(214,186,110,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(n.x,n.y,n.r*3.2,0,6.3);ctx.fill()}
  if(!tag){ctx.strokeStyle=n.col;ctx.globalAlpha=.75;ctx.lineCap='round';n.den.forEach(([a,l,a2,l2])=>{const x=n.x+Math.cos(a)*l,y=n.y+Math.sin(a)*l;ctx.lineWidth=1.5/s+.4;ctx.beginPath();ctx.moveTo(n.x,n.y);ctx.lineTo(x,y);ctx.lineTo(x+Math.cos(a2)*l2,y+Math.sin(a2)*l2);ctx.stroke()});ctx.globalAlpha=1}
  ctx.beginPath();ctx.arc(n.x,n.y,n.r,0,6.3);
  if(tag){ctx.fillStyle='#F3F1E8';ctx.fill();ctx.lineWidth=1.6/s;ctx.strokeStyle=hot?'#8a6e32':'#233B32';ctx.stroke()}
  else{const g=ctx.createRadialGradient(n.x-n.r*.35,n.y-n.r*.35,n.r*.1,n.x,n.y,n.r);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(.35,n.col);g.addColorStop(1,n.col);ctx.fillStyle=g;ctx.fill();ctx.lineWidth=1.2/s;ctx.strokeStyle='#1b2d26';ctx.stroke()}
  if(n===sel){ctx.lineWidth=2/s;ctx.strokeStyle='#8a6e32';ctx.beginPath();ctx.arc(n.x,n.y,n.r+5,0,6.3);ctx.stroke()}
});
 order.forEach(n=>{const hot=n===act||(act&&act.nb.includes(n));
  if(n.major||(n.type==='p'&&cam.z>1.3)||cam.z>1.9||hot){
   const fs=(W<700?(n.major?11.5:10.5):(n.major?13.5:12))/s;ctx.textAlign='center';ctx.font=`${n.major?600:400} ${fs}px Fraunces,Georgia,serif`;const tw=ctx.measureText(n.name).width;if(!free(n.x-tw/2-2/s,n.y+n.r+fs*.2,tw+4/s,fs*1.3)&&!(n===act))return;ctx.lineWidth=3.5/s;ctx.lineJoin='round';ctx.strokeStyle='rgba(245,242,232,.95)';
   let y=n.y+n.r+fs*1.25;ctx.strokeText(n.name,n.x,y);ctx.fillStyle=hot?'#6e5a28':'#1d3329';ctx.fillText(n.name,n.x,y);
   if(cam.z>2.6){const f2=fs*.78,sub=n.type==='p'?S[n.p.s].n:n.kind;ctx.font=`${f2}px "JetBrains Mono",monospace`;y+=f2*1.4;ctx.strokeText(sub,n.x,y);ctx.fillStyle='#4a6355';ctx.fillText(sub,n.x,y)}
   if(cam.z>3.4&&n.type==='p'){const f2=fs*.78,tx=n.p.d.length>64?n.p.d.slice(0,62)+'…':n.p.d;ctx.font=`${f2}px Inter,system-ui,sans-serif`;y+=f2*1.5;ctx.strokeText(tx,n.x,y);ctx.fillStyle='#3d5448';ctx.fillText(tx,n.x,y)}}});
 ctx.restore();raf=requestAnimationFrame(draw)}
function zoomAt(sx,sy,z){z=Math.max(.6,Math.min(6,z));tgt=null;const[wx,wy]=toW(sx,sy);cam.z=z;const s=scale();cam.x=sx-W/2-(wx-500)*s;cam.y=sy-H/2-(wy-350)*s}
function focusOn(n){const z=Math.max(cam.z,1.8),b=base()*z,wide=W>700;tgt={x:-(n.x-500)*b-(wide?170:0),y:-(n.y-350)*b-(wide?0:H*.18),z}}
function select(n){sel=n;let h='';
 if(n.type==='p'){const p=n.p;h=`<span class="mono gold">${esc(S[p.s].n)} · ${LNAME[n.lobe]}</span><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p><div class="meta">${p.meta.map(m=>`<span>${esc(m)}</span>`).join('')}</div><p><a class="chip" href="#/p/${p.id}">Open the page →</a></p>`}
 else{const ps=P.filter(p=>p.tags.includes(n.name));h=`<span class="mono gold">${n.kind} · ${LNAME[n.lobe]}</span><h3>${esc(n.name)}</h3><p>Shows up in ${ps.length} project${ps.length>1?'s':''}:</p><div class="chips" style="justify-content:flex-start">${ps.map(p=>`<a class="chip" href="#/p/${p.id}">${esc(p.t)}</a>`).join('')}</div>`}
 h+=`<p class="mono gold" style="margin-top:16px">Connected to</p><div class="chips" id="cnb" style="justify-content:flex-start"></div>`;
 body.innerHTML=h;const box=body.querySelector('#cnb');
 n.nb.forEach(m=>{const b=document.createElement('button');b.className='chip';b.textContent=m.name;b.onclick=()=>select(m);box.appendChild(b)});
 panel.hidden=false;focusOn(n)}
const close=()=>{sel=null;panel.hidden=true};
stage.querySelector('#cx').onclick=close;
const key=e=>{if(e.key==='Escape')close()};addEventListener('keydown',key);
stage.querySelector('#czi').onclick=()=>{const z=Math.min(6,cam.z*1.4),b=base();tgt={x:cam.x*z/cam.z,y:cam.y*z/cam.z,z}};
stage.querySelector('#czo').onclick=()=>{const z=Math.max(.6,cam.z/1.4);tgt={x:cam.x*z/cam.z,y:cam.y*z/cam.z,z}};
stage.querySelector('#czr').onclick=()=>{close();tgt={x:0,y:0,z:1}};
const ptrs=new Map();let drag=false,d0=1,z0=1;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY});drag=false;tgt=null;
 if(ptrs.size===2){const[a,b]=[...ptrs.values()];d0=Math.hypot(a.x-b.x,a.y-b.y)||1;z0=cam.z}});
cv.addEventListener('pointermove',e=>{const p=ptrs.get(e.pointerId);
 if(!p){hover=nodeAt(...rel(e));cv.style.cursor=hover?'pointer':'grab';return}
 if(ptrs.size===1){if(Math.hypot(e.clientX-p.sx,e.clientY-p.sy)>5)drag=true;if(drag){cam.x+=e.clientX-p.x;cam.y+=e.clientY-p.y}}
 p.x=e.clientX;p.y=e.clientY;
 if(ptrs.size===2){const[a,b]=[...ptrs.values()],r=cv.getBoundingClientRect();drag=true;zoomAt((a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top,z0*Math.hypot(a.x-b.x,a.y-b.y)/d0)}});
cv.addEventListener('pointerup',e=>{const p=ptrs.get(e.pointerId);ptrs.delete(e.pointerId);
 if(p&&!drag&&ptrs.size===0){const n=nodeAt(...rel(e));if(n)select(n);else if(sel)close()}});
cv.addEventListener('pointercancel',e=>ptrs.delete(e.pointerId));
cv.addEventListener('pointerleave',()=>{hover=null});
cv.addEventListener('wheel',e=>{e.preventDefault();const[x,y]=rel(e);zoomAt(x,y,cam.z*Math.exp(-e.deltaY*.0015))},{passive:false});
const list=stage.querySelector('#clist');
nodes.forEach(n=>{const li=document.createElement('li'),b=document.createElement('button');b.textContent=n.name+', '+(n.type==='p'?S[n.p.s].n:n.kind);b.onclick=()=>select(n);li.appendChild(b);list.appendChild(li)});
addEventListener('resize',size);size();raf=requestAnimationFrame(draw);
return()=>{cancelAnimationFrame(raf);removeEventListener('resize',size);removeEventListener('keydown',key)}}};
