/* Neuroplasticity box (end of the homepage).
   Neurons with dendrites and axons. A neuron fires when enough signal reaches it; the spike travels along its
   connections to the neurons it connects to. If neuron A fires and neuron B fires soon after, the A→B connection
   gets stronger (Hebbian learning). Connections that aren't used slowly weaken, and very weak ones are pruned.
   The five labeled neurons open the sections of the site. Sections someone has opened start with stronger links. */
const Plastic={mount(box){
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,keys=Object.keys(S),R=Math.random;
box.innerHTML=`<canvas role="img" aria-label="A small network of neurons you can fire by dragging across them. The labeled neurons link to the sections of the site."></canvas>
<div class="pl-top"><div class="pl-stats" aria-live="polite"></div><div class="pl-btns"><button class="chip" data-a="demo" data-cur="Watch">Show me</button><button class="chip" data-a="reset">Reset</button></div></div>
<div class="pl-tip" hidden></div>
<div class="pl-key"><span><i class="k1"></i>Weak</span><span><i class="k2"></i>Strong</span><span><i class="k3"></i>Firing</span><span><i class="k4"></i>Pruned</span></div>`;
const cv=box.querySelector('canvas'),ctx=cv.getContext('2d'),stats=box.querySelector('.pl-stats'),tip=box.querySelector('.pl-tip');
let w,h,dpr,mob,Nn=[],E=[],Pl=[],T=0,last=0,raf=0,alive=1,ptr=null,down=false,hov=null,stronger=0,pruned=0,demo=null,fr=0,seen={};
try{seen=JSON.parse(localStorage.getItem('seen')||'{}')}catch(e){}
const rec=k=>{seen[k]=(seen[k]||0)+1;try{localStorage.setItem('seen',JSON.stringify(seen))}catch(e){}};
const rs=s=>()=>(s=(s*16807)%2147483647)/2147483647;
function build(){const r=box.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;cv.width=w*dpr;cv.height=h*dpr;mob=w<600;
 const G=rs(5);Nn=[];E=[];Pl=[];stronger=0;pruned=0;const pad=mob?36:60,top=mob?150:80;
 /* five labeled neurons spread across the box, then unlabeled neurons in the gaps */
 const spots=mob?[[.25,.26],[.75,.3],[.5,.55],[.24,.82],[.76,.8]]:[[.14,.38],[.4,.24],[.68,.34],[.3,.76],[.8,.74]];
 keys.forEach((k,i)=>Nn.push(neuron(pad+spots[i%5][0]*(w-2*pad),top+spots[i%5][1]*(h-top-pad),k,G)));
 const want=mob?14:26;for(let t=0;t<4000&&Nn.length<keys.length+want;t++){const x=pad+G()*(w-2*pad),y=top+G()*(h-top-pad);if(Nn.every(n=>Math.hypot(n.x-x,n.y-y)>(mob?58:78)))Nn.push(neuron(x,y,null,G))}
 /* each neuron's axon reaches its 3 nearest neighbours */
 Nn.forEach((a,i)=>Nn.map((b,j)=>[j,Math.hypot(a.x-b.x,a.y-b.y)]).filter(x=>x[0]!==i).sort((p,q)=>p[1]-q[1]).slice(0,a.k?4:3).forEach(([j])=>{
  const b=Nn[j];if(E.some(e=>e.a===a&&e.b===b))return;const bonus=(a.k&&b.k)?Math.min(.4,.1*((seen[a.k]||0)+(seen[b.k]||0))):0,base=.14+G()*.12+bonus;
  const dx=b.x-a.x,dy=b.y-a.y,bend=(G()-.5)*.5;E.push({a,b,w:base,base,cx:(a.x+b.x)/2-dy*bend,cy:(a.y+b.y)/2+dx*bend,len:Math.hypot(dx,dy),gl:0,dead:false})}));
 Nn.forEach(n=>{n.out=E.filter(e=>e.a===n);n.inn=E.filter(e=>e.b===n)})}
function neuron(x,y,k,G){const r=k?10:5.5,d=[];const nb=k?7:5;
 for(let i=0;i<nb;i++){const a=i/nb*6.283+G()*.6,l=(k?22:14)+G()*(k?16:12);const kids=[];for(let j=0;j<2;j++){const a2=a+(j?.5:-.5)+(G()-.5)*.4,l2=l*(.45+G()*.3);kids.push([a2,l2])}d.push([a,l,kids])}
 return{x,y,k,r,d,v:0,lf:-9,glow:0,ref:0}}
const fire=(n,t)=>{if(t-n.lf<.25)return;n.lf=t;n.glow=1;n.v=0;
 /* Hebbian: inputs that fired just before this neuron get stronger */
 n.inn.forEach(e=>{const dt=t-e.a.lf;if(e.a!==n&&dt>0&&dt<1){const was=e.w;e.w=Math.min(1,e.w+.14*(1-e.w));if(e.w>was+.01)stronger++;e.gl=1;if(e.dead&&e.w>.09)e.dead=false}});
 n.out.forEach(e=>{if(e.w>.07)Pl.push({e,p:0,v:e.w})})};
const bez=(e,p)=>{const q=1-p;return[q*q*e.a.x+2*q*p*e.cx+p*p*e.b.x,q*q*e.a.y+2*q*p*e.cy+p*p*e.b.y]};
function step(){const t=performance.now()/1000;let dt=last?t-last:.016;last=t;dt=Math.min(dt,1/30);T+=dt;fr++;
 /* pointer: neurons under the pointer charge up and fire */
 if(ptr&&(down||!mob))Nn.forEach(n=>{const d=Math.hypot(ptr.x-n.x,ptr.y-n.y);if(d<(n.k?30:24))n.v+=dt*(down?9:5)});
 /* spikes travel along axons; when one arrives it adds charge to the next neuron */
 Pl.forEach(q=>{q.p+=dt*(260/Math.max(60,q.e.len));if(q.p>=1){q.done=1;q.e.b.v+=q.v*1.15}});Pl=Pl.filter(q=>!q.done);
 Nn.forEach(n=>{n.v*=Math.exp(-dt*2.2);if(n.v>=1)fire(n,T);n.glow*=Math.exp(-dt*3.2);if(!still&&!demo&&R()<dt*.025)n.v+=.6});
 /* unused connections slowly fade back; very weak ones are pruned */
 E.forEach(e=>{e.gl*=Math.exp(-dt*2);e.w+=(e.base*.8-e.w)*dt*.012;if(!e.dead&&e.w<.07){e.dead=true;pruned++}});
 if(demo){demo.t-=dt;if(demo.t<=0){const n=demo.seq[demo.i%demo.seq.length];n.v=1.2;demo.i++;demo.t=.42;if(demo.i>=demo.seq.length*6)demo=null}}
 if(fr%12===1){const s=E.reduce((m,e)=>e.w>m?e.w:m,0);stats.innerHTML=`Connections strengthened: <b>${stronger}</b> · pruned: <b>${pruned}</b> · strongest: <b>${Math.round(s*100)}%</b>`}}
function draw(){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);ctx.lineCap='round';
 /* connections: thickness and colour show strength */
 E.forEach(e=>{const s=e.w;ctx.beginPath();ctx.moveTo(e.a.x,e.a.y);ctx.quadraticCurveTo(e.cx,e.cy,e.b.x,e.b.y);
  if(e.dead){ctx.setLineDash([2,5]);ctx.strokeStyle='rgba(35,59,50,.16)';ctx.lineWidth=1;ctx.stroke();ctx.setLineDash([]);return}
  const g=Math.min(1,s*1.2+e.gl*.6);ctx.strokeStyle=`rgba(${35+131*g|0},${59+79*g|0},${50+20*g|0},${.25+.65*s})`;ctx.lineWidth=.7+s*5.5;ctx.stroke();
  const[sx,sy]=bez(e,.93);ctx.fillStyle=ctx.strokeStyle;ctx.beginPath();ctx.arc(sx,sy,1.4+s*3,0,6.283);ctx.fill()});
 /* spikes */
 Pl.forEach(q=>{for(let k=0;k<5;k++){const p=Math.max(0,q.p-k*.035),[x,y]=bez(q.e,p);ctx.fillStyle=`rgba(166,138,70,${(1-k/5)*.95})`;ctx.beginPath();ctx.arc(x,y,3.4-k*.5,0,6.283);ctx.fill()}});
 /* neurons: dendrites, a cell body that fills as it charges, and a glow when it fires */
 Nn.forEach(n=>{const on=n.glow;ctx.strokeStyle=on>.2?`rgba(166,138,70,${.5+on*.5})`:'rgba(95,120,100,.75)';
  n.d.forEach(([a,l,kids])=>{const x2=n.x+Math.cos(a)*l,y2=n.y+Math.sin(a)*l;ctx.lineWidth=n.k?2.2:1.6;ctx.beginPath();ctx.moveTo(n.x,n.y);ctx.lineTo(x2,y2);ctx.stroke();
   ctx.lineWidth=1;kids.forEach(([a2,l2])=>{ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2+Math.cos(a2)*l2,y2+Math.sin(a2)*l2);ctx.stroke()})});
  if(on>.02){const g=ctx.createRadialGradient(n.x,n.y,0,n.x,n.y,n.r*4.5);g.addColorStop(0,`rgba(214,186,110,${on*.7})`);g.addColorStop(1,'rgba(214,186,110,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(n.x,n.y,n.r*4.5,0,6.283);ctx.fill()}
  ctx.fillStyle=on>.3?'#a68a46':'#233B32';ctx.beginPath();ctx.arc(n.x,n.y,n.r,0,6.283);ctx.fill();
  if(n.v>.03){ctx.strokeStyle='#d7bd78';ctx.lineWidth=2;ctx.beginPath();ctx.arc(n.x,n.y,n.r+3.5,-Math.PI/2,-Math.PI/2+Math.min(1,n.v)*6.283);ctx.stroke()}
  if(n.k){const t=S[n.k].n,y=n.y+n.r+30;ctx.font=`600 ${mob?13:15}px Fraunces, Georgia, serif`;ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=5;ctx.strokeStyle='rgba(249,248,243,.95)';ctx.strokeText(t,n.x,y);ctx.fillStyle=hov===n?'#8a7747':'#233B32';ctx.fillText(t,n.x,y);
   if(seen[n.k]){ctx.font='11px "JetBrains Mono", monospace';ctx.fillStyle='#6b7d70';ctx.strokeText('visited',n.x,y+15);ctx.fillText('visited',n.x,y+15)}}});
 if(ptr&&!mob){ctx.strokeStyle='rgba(166,138,70,.5)';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(ptr.x,ptr.y,26,0,6.283);ctx.stroke()}}
const pos=e=>{const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
const hubAt=p=>Nn.find(n=>n.k&&Math.hypot(n.x-p.x,n.y-p.y)<n.r+22);
function show(n){if(!n){tip.hidden=true;return}tip.hidden=false;tip.innerHTML=`<b>${S[n.k].n}</b><span>${S[n.k].d}</span><a href="#/s/${n.k}" class="chip">Go to ${S[n.k].n} →</a>`;tip.style.left=Math.min(w-250,Math.max(10,n.x-120))+'px';tip.style.top=(n.y>h*.55?n.y-150:n.y+46)+'px'}
tip.onclick=e=>{const a=e.target.closest('a');if(a)rec(a.getAttribute('href').split('/')[2])};
cv.addEventListener('pointermove',e=>{ptr=pos(e);const n=hubAt(ptr);if(n!==hov){hov=n;cv.style.cursor=n?'pointer':'crosshair'}});
cv.addEventListener('pointerdown',e=>{ptr=pos(e);down=true;if(e.pointerType!=='mouse')cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointerup',e=>{down=false;const p=pos(e),n=hubAt(p);show(n||null);if(!n){const near=Nn.find(m=>Math.hypot(m.x-p.x,m.y-p.y)<m.r+14);if(near)near.v=1.2}if(e.pointerType!=='mouse')ptr=null});
cv.addEventListener('pointerleave',()=>{ptr=null;down=false;hov=null});
box.querySelector('.pl-btns').onclick=e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.a==='reset'){build();show(null);demo=null}
 else{const h=keys.map(k=>Nn.find(n=>n.k===k));const path=[h[0]];let cur=h[0];for(let i=0;i<4;i++){const nx=cur.out.map(e=>e.b).filter(m=>!path.includes(m)).sort((a,b)=>(b.k?1:0)-(a.k?1:0))[0];if(!nx)break;path.push(nx);cur=nx}demo={seq:path,i:0,t:.2}}};
const onRs=()=>build();addEventListener('resize',onRs);build();
(function loop(){if(!alive)return;step();draw();raf=requestAnimationFrame(loop)})();
return()=>{alive=0;cancelAnimationFrame(raf);removeEventListener('resize',onRs)}}};
