/* Shared dot engine. A field of dots that settles into shapes (a name, a neuron, an eye, a brain, a project's icon)
   and glides smoothly between them. Used by the homepage (one full-screen field) and by every other page
   (a field inside the graphic at the top of the page). Also: line icons for each project, the scroll bar and
   brain-wave readout, and the animated page headers. */
const Dots=(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;

/* ---------- line icons (64×64; class "g" is the gold accent, "f" is filled) ---------- */
const ICON={
rbc:'<ellipse cx="25" cy="28" rx="17" ry="12"/><ellipse class="g" cx="25" cy="28" rx="7" ry="4"/><ellipse cx="44" cy="43" rx="14" ry="10"/><ellipse class="g" cx="44" cy="43" rx="5.5" ry="3.2"/><circle cx="12" cy="50" r="3"/><circle cx="54" cy="16" r="2.4"/>',
swarm:'<rect x="8" y="10" width="12" height="10" rx="3"/><rect x="40" y="8" width="12" height="10" rx="3"/><rect x="26" y="28" width="12" height="10" rx="3"/><rect x="8" y="44" width="12" height="10" rx="3"/><rect x="44" y="44" width="12" height="10" rx="3"/><path class="g" d="M20 18l8 12M40 16l-6 12M26 38l-10 8M38 38l8 8"/>',
igem:'<path d="M20 6c0 13 24 13 24 26S20 45 20 58"/><path d="M44 6c0 13-24 13-24 26s24 13 24 26"/><path class="g" d="M23 13h18M26 22h12M26 42h12M23 51h18"/>',
sra:'<path d="M8 18V8h10M46 8h10v10M56 46v10H46M18 56H8V46"/><ellipse cx="32" cy="32" rx="13" ry="17"/><circle class="g" cx="27" cy="28" r="1.8"/><circle class="g" cx="37" cy="28" r="1.8"/><path d="M27 40q5 3 10 0"/>',
retina:'<path d="M5 32q27-26 54 0q-27 26-54 0z"/><circle cx="32" cy="32" r="11"/><circle class="g f" cx="32" cy="32" r="4.5"/><path class="g" d="M32 6v6M32 52v6M14 12l4 5M50 12l-4 5"/>',
vision:'<rect x="7" y="16" width="50" height="34" rx="6"/><path d="M22 16l4-7h12l4 7"/><circle cx="32" cy="33" r="10"/><path class="g" d="M13 24h6"/><circle class="g f" cx="32" cy="33" r="3"/>',
rubberduck:'<path d="M24 41c-6-4-9-9-9-15a17 17 0 0 1 34 0c0 6-3 11-9 15v6H24z"/><path d="M26 53h12M28 58h8"/><path class="g" d="M32 47V33l-5-5M32 33l5-5"/>',
forrest:'<path d="M32 58V31"/><path d="M32 7c-12 8-18 16-18 25a18 18 0 0 0 36 0c0-9-6-17-18-25z"/><path class="g" d="M32 42l-8-7M32 35l7-7"/>',
synapse:'<path d="M4 18h14q10 0 10 12"/><circle cx="26" cy="35" r="7"/><path d="M60 50H46q-8 0-9-8"/><path d="M33 44a9 9 0 0 1 15-4"/><circle class="g f" cx="33" cy="38" r="1.6"/><circle class="g f" cx="37" cy="36" r="1.6"/><circle class="g f" cx="35" cy="41" r="1.6"/>',
vtseva:'<path d="M32 40V20"/><path d="M32 28c-9 0-14-4-14-12 9 0 14 4 14 12zM32 23c0-8 5-13 14-14 0 9-5 14-14 14z"/><path class="g" d="M8 42c6-3 11-2 15 2h9c4 0 4 6 0 6h-9M36 47l13-8c4-2 8 2 5 5-7 7-14 12-22 12-9 0-14-2-24-3"/>',
service:'<path d="M32 52S11 39 11 24a10.5 10.5 0 0 1 21-3 10.5 10.5 0 0 1 21 3c0 15-21 28-21 28z"/><path class="g" d="M22 26h8l3-6 4 12 3-6h6"/>',
silver:'<path d="M32 6l20 8v16c0 14-9 23-20 28C21 53 12 44 12 30V14z"/><path class="g" d="M23 32l7 7 12-14"/>',
ai4m:'<rect x="18" y="18" width="28" height="28" rx="4"/><rect class="g" x="26" y="26" width="12" height="12" rx="2"/><path d="M24 10v8M32 10v8M40 10v8M24 46v8M32 46v8M40 46v8M10 24h8M10 32h8M10 40h8M46 24h8M46 32h8M46 40h8"/>',
websites:'<rect x="6" y="10" width="52" height="44" rx="5"/><path d="M6 21h52"/><circle class="g f" cx="13" cy="15.500" r="1.800"/><circle class="g f" cx="19" cy="15.500" r="1.800"/><path class="g" d="M25 31l-7 7 7 7M39 31l7 7-7 7M35 29l-6 18"/>',
bbay:'<path d="M8 56h48"/><rect x="12" y="38" width="8" height="18" rx="1"/><rect x="27" y="28" width="8" height="28" rx="1"/><rect x="42" y="18" width="8" height="38" rx="1"/><path class="g" d="M10 30l15-10 10 4 17-14M46 10h6v6"/>',
rulers:'<path d="M12 48h40l4-28-12 10-12-16-12 16-12-10z"/><path d="M12 55h40"/><circle class="g f" cx="32" cy="34" r="3"/>',
ceto:'<rect x="9" y="42" width="46" height="10" rx="2"/><rect x="14" y="29" width="38" height="10" rx="2"/><rect x="10" y="16" width="40" height="10" rx="2"/><path class="g" d="M18 16v10M24 42v10M44 29v10"/>',
lastguest:'<path d="M8 40h48l-8 12H16z"/><path d="M32 40V7"/><path class="g" d="M32 10l17 25H32"/><path d="M4 59q7-4 14 0t14 0 14 0 14 0"/>',
journal:'<rect x="10" y="9" width="44" height="46" rx="3"/><path d="M18 19h28"/><path class="g" d="M18 28h12M18 36h12M18 44h12"/><rect x="35" y="28" width="11" height="16" rx="1"/>',
blog:'<path d="M50 7C29 11 18 28 16 50l6-4c4-14 14-26 28-39z"/><path class="g" d="M9 57l8-8M22 46c4-2 8-2 12 0"/>',
more:'<circle cx="32" cy="32" r="22"/><path class="g" d="M24 32h16M34 26l6 6-6 6"/>'};
const icon=k=>`<svg class="mic" viewBox="0 0 64 64" aria-hidden="true">${(ICON[k]||ICON.more).replace(/<(\w+) /g,'<$1 pathLength="1" ')}</svg>`;
/* draw an icon onto a canvas, so the dots can take its shape */
function drawIcon(g,k,r){const src=ICON[k]||ICON.more,s=Math.min(r.w,r.h)/64;g.save();g.translate(r.x+(r.w-64*s)/2,r.y+(r.h-64*s)/2);g.scale(s,s);g.lineWidth=3.4;g.lineCap=g.lineJoin='round';
 for(const m of src.matchAll(/<(\w+)([^>]*)\/>/g)){const a={};for(const t of m[2].matchAll(/([\w-]+)="([^"]*)"/g))a[t[1]]=t[2];const n=v=>+a[v]||0,p=new Path2D();
  if(m[1]==='path')p.addPath(new Path2D(a.d));else if(m[1]==='circle')p.arc(n('cx'),n('cy'),n('r'),0,7);else if(m[1]==='ellipse')p.ellipse(n('cx'),n('cy'),n('rx'),n('ry'),0,0,7);
  else if(m[1]==='rect'){const x=n('x'),y=n('y'),w=n('width'),h=n('height'),rr=n('rx');p.roundRect?p.roundRect(x,y,w,h,rr):p.rect(x,y,w,h)}
  /(^| )f( |$)/.test(a.class||'')?g.fill(p):g.stroke(p)}g.restore()}

/* ---------- shapes: each draws in black inside rectangle r; the dots fill whatever is drawn ---------- */
const font=(g,px,wt=600)=>g.font=`${wt} ${px}px Fraunces, Georgia, serif`;
const SHAPES={
 name(g,r){g.textAlign='center';g.textBaseline='middle';const two=r.w<760,px=two?Math.min(r.w*.21,136):Math.min(r.w*.108,180);font(g,px,700);
  if(two){g.fillText('Shreeya',r.w/2,r.h*.3);g.fillText('Kurapati',r.w/2,r.h*.3+px*1.02)}else g.fillText('Shreeya Kurapati',r.w/2,r.h*.4)},
 neuron(g,r){const R=rnd(7),cx=r.x+r.w*.2,cy=r.y+r.h*.5,s=Math.min(r.w/2.6,r.h/1.3)*.9;g.lineCap='round';
  const br=(x,y,a,l,d)=>{if(d<0||l<6)return;const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;g.lineWidth=Math.max(1.2,d*1.4);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+x2)/2+(R()-.5)*l*.3,(y+y2)/2+(R()-.5)*l*.3,x2,y2);g.stroke();br(x2,y2,a-.35-R()*.35,l*.68,d-1);br(x2,y2,a+.35+R()*.35,l*.68,d-1)};
  for(let i=0;i<6;i++)br(cx,cy,Math.PI*.55+i*Math.PI*.18+(R()-.5)*.2,s*.32,4);
  g.beginPath();g.arc(cx,cy,s*.13,0,7);g.fill();const ax=r.x+r.w*.9;g.lineWidth=2.5;g.beginPath();g.moveTo(cx,cy);g.lineTo(ax,cy);g.stroke();
  const L=ax-cx-s*.2,n=5;for(let i=0;i<n;i++){const x=cx+s*.2+L*(i/n)+L*.02,ww=L/n*.84;g.beginPath();g.roundRect?g.roundRect(x,cy-s*.045,ww,s*.09,s*.045):g.rect(x,cy-s*.045,ww,s*.09);g.fill()}
  for(let i=0;i<5;i++){const a=-.7+i*.35,x2=ax+Math.cos(a)*s*.2,y2=cy+Math.sin(a)*s*.2;g.lineWidth=1.6;g.beginPath();g.moveTo(ax,cy);g.lineTo(x2,y2);g.stroke();g.beginPath();g.arc(x2,y2,s*.025,0,7);g.fill()}},
 kanizsa(g,r){const cx=r.x+r.w*.5,cy=r.y+r.h*.54,s=Math.min(r.w,r.h)*.42,rad=s*.24;
  [0,1,2].forEach(i=>{const a=-Math.PI/2+i*2.094,x=cx+Math.cos(a)*s,y=cy+Math.sin(a)*s,back=a+Math.PI;g.beginPath();g.moveTo(x,y);g.arc(x,y,rad,back+.524,back-.524+6.283);g.closePath();g.fill()});
  g.lineWidth=2.2;const U=[0,1,2].map(i=>{const a=Math.PI/2+i*2.094;return[cx+Math.cos(a)*s*.92,cy+Math.sin(a)*s*.92]});
  U.forEach((p,i)=>[U[(i+1)%3],U[(i+2)%3]].forEach(q=>{g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0]+(q[0]-p[0])*.24,p[1]+(q[1]-p[1])*.24);g.stroke()}))},
 eye(g,r){const cx=r.x+r.w*.5,cy=r.y+r.h*.5,s=Math.min(r.w*.48,r.h*.62);g.lineWidth=3;g.lineCap='round';
  g.beginPath();g.moveTo(cx-s,cy);g.quadraticCurveTo(cx,cy-s*.95,cx+s,cy);g.quadraticCurveTo(cx,cy+s*.95,cx-s,cy);g.stroke();
  g.beginPath();g.arc(cx,cy,s*.36,0,7);g.lineWidth=2;g.stroke();g.beginPath();g.arc(cx,cy,s*.15,0,7);g.fill();
  for(let i=0;i<14;i++){const a=i/14*6.283;g.beginPath();g.moveTo(cx+Math.cos(a)*s*.19,cy+Math.sin(a)*s*.19);g.lineTo(cx+Math.cos(a)*s*.33,cy+Math.sin(a)*s*.33);g.lineWidth=1.2;g.stroke()}
  for(let i=0;i<7;i++){const t=.2+i*.1,x=cx-s+2*s*t,y=cy-s*.95*2*t*(1-t);g.beginPath();g.moveTo(x,y-2);g.lineTo(x+(x-cx)*.06,y-s*.14);g.lineWidth=2;g.stroke()}
  return{eye:{x:cx,y:cy,r:s*.37}}},
 brain(g,r){const R=rnd(11),cx=r.x+r.w*.5,cy=r.y+r.h*.44,S=Math.min(r.w*.46,r.h*.62);g.lineCap=g.lineJoin='round';
  const out=[];for(let i=0;i<=120;i++){const t=i/120*Math.PI*2,bx=Math.cos(t),by=Math.sin(t);let rx=S,ry=S*.68;if(by>0){ry*=.78;if(bx>-.2&&bx<.55)ry*=.9}
   const bump=1+.035*Math.sin(t*11)+.02*Math.sin(t*23);out.push([cx+bx*rx*bump,cy+by*ry*bump-(by>0&&bx>.15&&bx<.7?S*.05:0)])}
  const path=()=>{g.beginPath();out.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()};
  g.lineWidth=3;path();g.stroke();g.save();path();g.clip();g.lineWidth=1.9;
  for(let k=0;k<26;k++){let x=cx+(R()-.5)*S*1.9,y=cy+(R()-.5)*S*1.2,a=R()*6.28;g.beginPath();g.moveTo(x,y);for(let j=0;j<22;j++){a+=(R()-.5)*1.3;x+=Math.cos(a)*S*.045;y+=Math.sin(a)*S*.045;g.lineTo(x,y)}g.stroke()}
  g.lineWidth=2.6;g.beginPath();g.moveTo(cx+S*.05,cy-S*.66);g.bezierCurveTo(cx,cy-S*.3,cx-S*.12,cy-S*.1,cx-S*.08,cy+S*.18);g.stroke();
  g.beginPath();g.moveTo(cx-S*.55,cy+S*.22);g.bezierCurveTo(cx-S*.2,cy+S*.12,cx+S*.2,cy+S*.02,cx+S*.42,cy-S*.06);g.stroke();g.restore();
  const bx=cx+S*.55,by=cy+S*.52;g.lineWidth=2.4;g.beginPath();g.ellipse(bx,by,S*.3,S*.18,-.15,0,7);g.stroke();g.save();g.beginPath();g.ellipse(bx,by,S*.3,S*.18,-.15,0,7);g.clip();g.lineWidth=1.5;
  for(let i=-4;i<=4;i++){g.beginPath();g.moveTo(bx-S*.32,by+i*S*.04-S*.02);g.quadraticCurveTo(bx,by+i*S*.04+S*.04,bx+S*.32,by+i*S*.04-S*.06);g.stroke()}g.restore();
  g.lineWidth=S*.1;g.beginPath();g.moveTo(cx+S*.22,cy+S*.38);g.quadraticCurveTo(cx+S*.3,cy+S*.65,cx+S*.26,cy+S*.92);g.stroke()},
 letters(g,r){g.textAlign='center';g.textBaseline='middle';font(g,Math.min(r.h*.95,r.w*.5));g.fillText('Aa',r.x+r.w/2,r.y+r.h*.55)},
 question(g,r){g.textAlign='center';g.textBaseline='middle';font(g,Math.min(r.h*1.05,r.w*.9));g.fillText('?',r.x+r.w/2,r.y+r.h*.55)}};

/* ---------- the field ---------- */
/* opt.fixed: full-screen canvas; opt.region(w,h,mob) gives the box shapes are drawn in; opt.count(w,h) gives the number of dots */
function Field(cv,opt={}){
 const ctx=cv.getContext('2d');let w=0,h=0,dpr=1,mob=false,N=0,X,Y,VX,VY,TX,TY,QX,QY,DL,SD,FL,FT,shapes={},meta={},cur=null,T=0,last=0,mx=-1e4,my=-1e4,fade=1,fadeT=1,oy=0,spike=-1,sc=0,dtL=.016;
 const spr=['rgba(135,155,136,.85)','rgba(35,59,50,.9)','rgba(166,138,70,1)'].map(c=>{const s=document.createElement('canvas');s.width=s.height=16;const g=s.getContext('2d');g.fillStyle=c;g.beginPath();g.arc(8,8,7,0,7);g.fill();return s});
 const region=()=>opt.region?opt.region(w,h,mob):{x:w*.06,y:h*.06,w:w*.88,h:h*.88};
 function sample(key){const s=key==='name'?.5:.4,c=document.createElement('canvas');c.width=Math.ceil(w*s);c.height=Math.ceil(h*s);const g=c.getContext('2d');g.scale(s,s);g.fillStyle=g.strokeStyle='#000';
  const r=key==='name'?{x:0,y:0,w,h}:region();let m=null;if(key.startsWith('icon:'))drawIcon(g,key.slice(5),r);else m=SHAPES[key](g,r);meta[key]={...(m||{}),box:r};
  const d=g.getImageData(0,0,c.width,c.height).data,pts=[];for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>120)pts.push(x/s,y/s);
  const out=new Float32Array(N*2),n=pts.length/2;if(!n)return out;const idx=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.random()*(i+1)|0;[idx[i],idx[j]]=[idx[j],idx[i]]}
  for(let i=0;i<N;i++){const k=idx[i%n];out[i*2]=pts[k*2]+(Math.random()-.5)*1.6;out[i*2+1]=pts[k*2+1]+(Math.random()-.5)*1.6}return out}
 function build(){dpr=Math.min(devicePixelRatio||1,2);w=opt.fixed?innerWidth:cv.clientWidth;h=opt.fixed?innerHeight:cv.clientHeight;if(!w||!h)return;cv.width=w*dpr;cv.height=h*dpr;mob=innerWidth<760;
  const n2=opt.count?opt.count(w,h,mob):(mob?1500:3200);if(n2!==N){N=n2;X=new Float32Array(N);Y=new Float32Array(N);VX=new Float32Array(N);VY=new Float32Array(N);TX=new Float32Array(N);TY=new Float32Array(N);QX=new Float32Array(N);QY=new Float32Array(N);DL=new Float32Array(N).fill(-1);SD=new Float32Array(N);FL=new Float32Array(N);FT=new Float32Array(N);
   for(let i=0;i<N;i++){X[i]=w/2+(Math.random()-.5)*w*.6;Y[i]=h/2+(Math.random()-.5)*h*.6;SD[i]=Math.random()}}
  shapes={};meta={};(opt.keys||[]).forEach(get);const keep=cur;cur=null;if(keep)set(keep,true)}
 function get(k){if(!shapes[k])shapes[k]=sample(k);return shapes[k]}
 /* change shape: every dot gets a short random delay, so the morph flows instead of jumping all at once */
 function set(k,now){if(k==='none'){fadeT=0;return}fadeT=1;if(!N||k===cur)return;const first=cur===null;cur=k;const s=get(k);
  for(let i=0;i<N;i++){QX[i]=s[i*2];QY[i]=s[i*2+1];DL[i]=(first||now||still)?0:T+SD[i]*.16+((X[i]/w)||0)*.06}
  if(still)for(let i=0;i<N;i++){X[i]=TX[i]=QX[i];Y[i]=TY[i]=QY[i];DL[i]=-1}}
 function step(){const t=performance.now()/1000;let dt=last?t-last:.016;last=t;dt=Math.min(dt,1/30);dtL=dt;T+=dt;if(still)return;
  const K=150,damp=Math.exp(-21*dt),rr=mob?60:95,m=cur&&meta[cur],eye=m&&m.eye,px=mx,py=my-oy;
  let ex=0,ey=0;if(eye&&mx>-1e3){const dx=px-eye.x,dy=py-eye.y,d=Math.hypot(dx,dy)||1,k=Math.min(eye.r*.45,d*.08);ex=dx/d*k;ey=dy/d*k}
  for(let i=0;i<N;i++){if(DL[i]>=0&&T>=DL[i]){TX[i]=QX[i];TY[i]=QY[i];DL[i]=-1}
   const s=SD[i];let tx=TX[i]+Math.sin(T*(.35+s*.5)+s*40)*1.1,ty=TY[i]+Math.cos(T*(.3+s*.45)+s*30)*1.1;
   if(eye&&Math.hypot(TX[i]-eye.x,TY[i]-eye.y)<eye.r){tx+=ex;ty+=ey}
   VX[i]=(VX[i]+(tx-X[i])*K*dt)*damp;VY[i]=(VY[i]+(ty-Y[i])*K*dt)*damp;
   if(!eye){const dx=X[i]-px,dy=Y[i]-py,dd=dx*dx+dy*dy;if(dd<rr*rr){const d=Math.sqrt(dd)+.01,f=(1-d/rr);VX[i]+=dx/d*f*f*2600*dt;VY[i]+=dy/d*f*f*2600*dt;FT[i]=Math.max(FT[i],f)}}
   X[i]+=VX[i]*dt;Y[i]+=VY[i]*dt;FL[i]+=(FT[i]-FL[i])*Math.min(1,dt*10);FT[i]*=Math.exp(-dt*2.6)}
  for(let j=0;j<(mob?1:2);j++)FT[Math.random()*N|0]=1}
 function draw(){if(!N)return;fade+=(fadeT-fade)*(still?1:1-Math.exp(-dtL*9));ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);if(fade<=.01)return;ctx.translate(0,oy);
  const box=meta.neuron&&meta.neuron.box;ctx.globalAlpha=fade*(1-sc*.85);const k=sc*sc*140;
  for(let i=0;i<N;i++){const lv=SD[i]<.08?2:SD[i]<.55?1:0,sz=1.8+SD[i]*1.4,a=SD[i]*40,x=X[i]+(k?Math.cos(a)*k*(.4+SD[i]):0),y=Y[i]+(k?Math.sin(a)*k*(.4+SD[i])-k*.6:0);ctx.drawImage(spr[lv],x-sz/2,y-sz/2,sz,sz)}
  if(sc>.5){ctx.globalAlpha=1;return}
  for(let i=0;i<N;i++){let a=FL[i];if(spike>=0&&cur==='neuron'&&box){const u=(X[i]-box.x)/box.w-spike;if(u>-.07&&u<.02)a=Math.max(a,1-Math.abs(u+.025)/.05)}
   if(a>.04){const sz=1.5+SD[i]*1.3+a*2.6;ctx.globalAlpha=fade*Math.min(1,a);ctx.drawImage(spr[2],X[i]-sz/2,Y[i]-sz/2,sz,sz)}}
  ctx.globalAlpha=1}
 return{build,set,step,draw,ptr(x,y){mx=x;my=y},offset(v){oy=v},spike(v){spike=v},scatter(v){sc=v},region,get cur(){return cur},get mob(){return mob}}}

/* ---------- reveal a heading word by word ---------- */
function words(el){const t=el.textContent.trim().split(/\s+/);el.textContent='';t.forEach((w,i)=>{const o=document.createElement('span'),n=document.createElement('span');o.className='mw';o.style.setProperty('--d',i*45+'ms');n.textContent=w;o.appendChild(n);el.appendChild(o);if(i<t.length-1)el.appendChild(document.createTextNode(' '))})}

/* ---------- scroll bar and brain-wave readout (faster scrolling, faster rhythm) ---------- */
function Hud(parent){const el=document.createElement('div');el.innerHTML='<div class="mprog" aria-hidden="true"><i></i></div><div class="meeg" aria-hidden="true"><canvas width="180" height="34"></canvas><span>α 10 Hz · resting</span></div>';parent.appendChild(el);
 const bar=el.querySelector('.mprog i'),cv=el.querySelector('canvas'),g=cv.getContext('2d'),lab=el.querySelector('span'),buf=new Array(180).fill(17);let ly=scrollY,vel=0,ph=0;
 return{frame(){const y=scrollY,dh=document.documentElement.scrollHeight-innerHeight;vel=vel*.92+Math.abs(y-ly)*.08;ly=y;bar.style.transform=`scaleX(${dh>0?Math.min(1,y/dh):0})`;
  const f=still?10:Math.min(44,9.5+vel*.55);ph+=f*.018;buf.shift();buf.push(17+(Math.sin(ph)*.75+Math.sin(ph*2.3+1)*.25)*(f<13?11:f<30?7:4.5)+(Math.random()-.5)*1.6);
  g.clearRect(0,0,180,34);g.strokeStyle='#8a7747';g.lineWidth=1.4;g.lineJoin='round';g.beginPath();buf.forEach((v,i)=>i?g.lineTo(i,v):g.moveTo(i,v));g.stroke();
  const b=f<13?`α ${f.toFixed(0)} Hz · resting`:f<30?`β ${f.toFixed(0)} Hz · focused`:`γ ${f.toFixed(0)} Hz · busy`;if(lab.textContent!==b)lab.textContent=b},remove(){el.remove()}}}

/* ---------- scroll animations shared by every page ---------- */
/* Elements fade and rise in a staggered wave as they enter, icons draw their lines, h3 titles rise word by word,
   timelines and charts grow, and the "Connected to" lines draw themselves. */
function reveal(root){if(still){root.querySelectorAll('.mic,.sv,.rv,.wv').forEach(e=>e.classList.add('in'));return()=>{}}
 root.querySelectorAll('h3:not(.mw-done)').forEach(h=>{if(h.closest('.mcard,.mst,.pl-tip,#cpanel,summary'))return;words(h);h.classList.add('wv','mw-done')});
 root.querySelectorAll('.list,.mlist,.sites,.mtrack,.chips,.mstats,.fcs').forEach(l=>[...l.children].forEach((c,i)=>{c.style.setProperty('--k',Math.min(i,8));c.classList.add('sv')}));
 root.querySelectorAll('.mvm,.mstroop,.mdrm,.mquiz,.mnet,.web,details,.cs,.hef,figure,.entry').forEach(e=>e.classList.add('sv'));
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px -8% 0px'});
 root.querySelectorAll('.mic,.sv,.wv').forEach(e=>io.observe(e));return()=>io.disconnect()}

/* ---------- every other page: a header with a dot graphic beside the title ---------- */
function page(root,shape,kicker){const h2=root.querySelector('h2');if(!h2)return()=>{};
 const lede=h2.nextElementSibling&&h2.nextElementSibling.classList.contains('lede')?h2.nextElementSibling:null;
 const hero=document.createElement('div');hero.className='phero';hero.innerHTML=`<div class="ptext"><p class="mk mono"></p></div><div class="pfig" aria-hidden="true"><canvas></canvas></div>`;
 hero.querySelector('.mk').textContent=kicker;h2.replaceWith(hero);const tx=hero.querySelector('.ptext');tx.appendChild(h2);if(lede)tx.appendChild(lede);words(h2);
 const pre=hero.previousElementSibling;if(pre&&pre.classList.contains('gold')&&pre.classList.contains('mono'))pre.remove();
 requestAnimationFrame(()=>h2.classList.add('in'));
 const cv=hero.querySelector('canvas'),F=Field(cv,{keys:[shape],count:(w,h,m)=>m?900:1500,region:(w,h)=>({x:w*.08,y:h*.08,w:w*.84,h:h*.84})}),H=Hud(document.body),unrev=reveal(root);let alive=1,vis=1,raf=0;
 F.build();F.set(shape);const io=new IntersectionObserver(e=>{vis=e[0].isIntersecting});io.observe(cv);
 const mv=e=>{const r=cv.getBoundingClientRect();F.ptr(e.clientX-r.left,e.clientY-r.top)};addEventListener('pointermove',mv,{passive:true});
 const rs=()=>F.build();addEventListener('resize',rs);if(document.fonts)document.fonts.ready.then(()=>alive&&F.build());
 (function loop(){if(!alive)return;H.frame();
  /* as the header scrolls away, its dots drift apart and the title eases up slower than the page */
  const r=hero.getBoundingClientRect(),p=Math.min(1,Math.max(0,(56-r.top)/Math.max(1,r.height)));F.scatter(still?0:p);if(!still)tx.style.transform=`translate3d(0,${(p*r.height*.22).toFixed(1)}px,0)`,tx.style.opacity=(1-p*.7).toFixed(3);
  if(vis){F.step();F.draw()}raf=requestAnimationFrame(loop)})();
 return()=>{alive=0;cancelAnimationFrame(raf);io.disconnect();H.remove();unrev();removeEventListener('pointermove',mv);removeEventListener('resize',rs)}}

return{Field,SHAPES,ICON,icon,words,Hud,page,reveal,still}})();
