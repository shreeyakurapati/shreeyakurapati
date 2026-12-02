/* Scroll scenes: a pinned panel whose drawing is driven by scroll position.
   Used on the swarm robotics and red blood cell project pages. Schematics, not data. */
const SCENES=(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const NS='http://www.w3.org/2000/svg',GOLD='#B7A477',IV='#F3F1E8',EU='#879B88',DK='#16261f',HEAD=56;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),seg=(t,a,b)=>clamp((t-a)/(b-a)),ease=t=>t*t*(3-2*t),lerp=(a,b,t)=>a+(b-a)*t;
const el=(tag,at,parent)=>{const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);if(parent)parent.appendChild(e);return e};
const txt=(parent,s,x,y,cls,anchor)=>{const e=el('text',{x,y,class:cls||'','text-anchor':anchor||'start'},parent);e.textContent=s;return e};

/* ---------- swarm: six robots line up, move together, then drift ---------- */
function swarm(S,svg){
 const W=S.W,H=S.H,rw=clamp(Math.min(W,H*1.35)*.095,30,68),rh=rw*.7,dx=rw*1.55,dy=rh*1.85,PI=Math.PI;
 const SC=[[.14,.64,-130],[.3,.26,40],[.52,.72,160],[.72,.3,-20],[.86,.68,95],[.46,.42,-70]];
 const DV=[[0,0],[.2,-.32],[-.28,.36],[.3,.18],[-.12,-.42],[.36,-.12]],LX=Math.max(20,W/2-520);
 const amp=Math.min(H*.06,W*.035),px=Math.max(34,W*.09),py=H*.2;
 const lines=[],dots=[],ghosts=[],robots=[],leds=[];
 for(let i=0;i<6;i++)lines.push(el('line',{stroke:GOLD,'stroke-width':1,'stroke-dasharray':'2 5',opacity:0},svg));
 for(let i=0;i<6;i++)dots.push(el('circle',{r:3.5,fill:GOLD,opacity:0},svg));
 for(let i=0;i<6;i++){const g=el('g',{opacity:0},svg);el('rect',{x:-rw/2,y:-rh/2,width:rw,height:rh,rx:rh*.25,fill:'none',stroke:IV,'stroke-opacity':.55,'stroke-dasharray':'3 4'},g);ghosts.push(g)}
 for(let i=0;i<6;i++){const g=el('g',{},svg);
  [-1,1].forEach(s=>el('rect',{x:-rw*.3,y:s*rh/2-rh*.1,width:rw*.45,height:rh*.2,rx:2,fill:DK,stroke:EU,'stroke-width':1},g));
  el('rect',{x:-rw/2,y:-rh/2,width:rw,height:rh,rx:rh*.25,fill:IV,stroke:EU},g);
  el('circle',{cx:rw/2-rh*.2,cy:0,r:rh*.1,fill:GOLD},g);
  leds.push(el('circle',{cx:-rw*.18,cy:0,r:rh*.09,fill:EU},g));robots.push(g)}
 const ph=el('g',{transform:`translate(${px},${py})`,opacity:0},svg);
 el('rect',{x:-15,y:-26,width:30,height:52,rx:6,fill:DK,stroke:EU,'stroke-width':1.5},ph);
 el('rect',{x:-10,y:-19,width:20,height:30,rx:2,fill:GOLD,opacity:.85},ph);
 txt(ph,'App',0,44,'scn-lb','middle');
 const lg=txt(svg,'Dashed outline: where each robot should be',LX,H-16,'scn-lb');lg.setAttribute('opacity',0);
 const path=u=>({x:lerp(W*.38,W*.7,u),y:H*.52-Math.sin(u*PI*2)*amp,h:Math.atan2(-Math.cos(u*PI*2)*PI*2*amp,W*.32)});
 return t=>{
  const u=seg(t,.44,1),b=path(u),cs=Math.cos(b.h),sn=Math.sin(b.h),drift=Math.pow(seg(t,.68,1),1.4);
  const lo=seg(t,.42,.48)*(1-seg(t,.72,.78));
  ph.setAttribute('opacity',seg(t,.28,.4));
  lg.setAttribute('opacity',seg(t,.7,.78));
  for(let i=0;i<6;i++){
   const q=ease(seg(t,.16+i*.025,.4+i*.025)),fx=((i%3)-1)*dx,fy=(Math.floor(i/3)-.5)*dy;
   const tx=b.x+fx*cs-fy*sn,ty=b.y+fx*sn+fy*cs;
   const sx=SC[i][0]*W+Math.sin(t*20+i)*2*(1-q),sy=SC[i][1]*H+Math.cos(t*17+i*2)*2*(1-q);
   const x=lerp(sx,tx,q)+DV[i][0]*rw*drift,y=lerp(sy,ty,q)+DV[i][1]*rw*drift,rot=lerp(SC[i][2],b.h*180/PI,q)+DV[i][0]*22*drift;
   robots[i].setAttribute('transform',`translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)})`);
   ghosts[i].setAttribute('transform',`translate(${tx.toFixed(1)},${ty.toFixed(1)}) rotate(${(b.h*180/PI).toFixed(1)})`);
   ghosts[i].setAttribute('opacity',seg(t,.64,.72));
   leds[i].setAttribute('fill',t>.4?GOLD:EU);
   const L=lines[i];L.setAttribute('x1',px+15);L.setAttribute('y1',py);L.setAttribute('x2',x);L.setAttribute('y2',y);L.setAttribute('opacity',lo*.45);
   const f=(t*14+i*.07)%1;dots[i].setAttribute('cx',lerp(px+15,x,f));dots[i].setAttribute('cy',lerp(py,y,f));dots[i].setAttribute('opacity',lo)}}}

/* ---------- red blood cells: salt, then plasma (hypothesis) ---------- */
function rbc(S,svg){
 const W=S.W,H=S.H,R=clamp(Math.min(W,H)/(H>W?12:7.5),20,44),gx=R*2.35,gy=R*2.05,PI=Math.PI,STOPS=[0,.5,.9,1.5,5];
 const rows=Math.max(2,Math.min(6,Math.floor((H-170)/gy))),cols=Math.max(2,Math.floor((W-R*2)/gx)),cells=[];
 const df=el('defs',{},svg),gr=el('linearGradient',{id:'jet',x1:0,y1:0,x2:0,y2:1},df);
 el('stop',{offset:0,'stop-color':GOLD,'stop-opacity':.9},gr);el('stop',{offset:1,'stop-color':GOLD,'stop-opacity':0},gr);
 const jet=el('g',{opacity:0},svg);el('path',{d:`M${W/2-5},0 L${W/2+5},0 L${W/2+R*1.3},${R*2.6} L${W/2-R*1.3},${R*2.6} Z`,fill:'url(#jet)'},jet);
 txt(jet,'Helium plasma jet',W-Math.max(20,W/2-520),34,'scn-lb','end');
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 for(let r=0;r<rows;r++){const n=cols-(r%2?1:0),x0=W/2-(n-1)*gx/2,y=H/2-(rows-1)*gy/2+30+r*gy;
  for(let c=0;c<n;c++){const g=el('g',{transform:`translate(${(x0+c*gx).toFixed(1)},${y.toFixed(1)})`},svg);
   cells.push({body:el('path',{fill:'#a94f4b',stroke:'#d08a83','stroke-width':1.2},g),pal:el('circle',{r:0,fill:'#e0a49d',opacity:.45},g),phi:rnd()*6.28,js:.95+rnd()*.1})}}
 const LX=Math.max(20,W/2-520),ro=txt(svg,'',LX,38,'scn-ro'),ro2=txt(svg,'',LX,64,'scn-ro');
 const tracks=[['0','0.5','0.9','1.5','5%'],['0 s','15 s','30 s']].map((lb,k)=>{const g=el('g',{opacity:k?0:1},svg),y=H-30,x1=LX+8,x2=W-LX-8;
  el('line',{x1,y1:y,x2,y2:y,stroke:EU,'stroke-opacity':.5},g);
  lb.forEach((s,i)=>{const x=lerp(x1,x2,i/(lb.length-1));el('line',{x1:x,y1:y-4,x2:x,y2:y+4,stroke:EU},g);txt(g,s,x,y+20,'scn-lb','middle')});
  const m=el('circle',{cy:y,r:6,fill:GOLD},g);return{g,m,x1,x2}});
 const shape=(cell,k)=>{const size=(1-.26*k)*cell.js*R,a=.26*k;let d='';
  for(let i=0;i<84;i++){const th=i/84*PI*2,c=Math.cos(14*th+cell.phi),rr=size*(1+a*Math.sign(c)*Math.pow(Math.abs(c),.55));d+=(i?'L':'M')+(Math.cos(th)*rr).toFixed(1)+','+(Math.sin(th)*rr).toFixed(1)}
  cell.body.setAttribute('d',d+'Z');cell.pal.setAttribute('r',(size*.42*(1-k)).toFixed(1))};
 return t=>{
  const f=seg(t,.1,.5)*4,i0=Math.min(3,Math.floor(f)),sal0=lerp(STOPS[i0],STOPS[i0+1],f-i0);
  const wash=ease(seg(t,.5,.58)),salt=lerp(sal0,.9,wash),pf=seg(t,.6,.97),eff=salt+pf*2.05,k=Math.pow(seg(eff,.9,5),.8);
  cells.forEach(c=>shape(c,k));
  const sec=pf<.25?0:pf<.75?15:30,inP=seg(t,.54,.6);
  ro.textContent='Salt  '+(Math.round(salt*10)/10)+'%';ro2.textContent=inP>0?'Plasma  '+sec+' s':'';
  tracks[0].g.setAttribute('opacity',1-inP);tracks[1].g.setAttribute('opacity',inP);
  tracks[0].m.setAttribute('cx',lerp(tracks[0].x1,tracks[0].x2,Math.min(f,4)/4));
  tracks[1].m.setAttribute('cx',lerp(tracks[1].x1,tracks[1].x2,pf));
  jet.setAttribute('opacity',inP*(.6+.25*Math.sin(t*90)))}}


/* shared helpers for the other scene files */
const win=(t,a,b,f=.05)=>Math.min(seg(t,a,a+f),1-seg(t,b-f,b)),steps=(...b)=>t=>b.filter(x=>t>=x).length;
const mk=seed=>()=>(seed=(seed*16807)%2147483647)/2147483647;
const stage=(S,svg)=>{const wide=S.W>=S.H*1.05,dw=wide?800:440,dh=wide?420:560,k=Math.min(S.W/dw,S.H/dh)*.96;
 const g=el('g',{transform:`translate(${((S.W-dw*k)/2).toFixed(1)},${((S.H-dh*k)/2).toFixed(1)}) scale(${k.toFixed(3)})`},svg);return{g,dw,dh,wide}};

const DEFS={
 swarm:{title:'Scroll animation: how a swarm is coordinated',label:'Six small robots start scattered, line up when an app sends commands, move together, then slowly drift from their expected positions.',note:'Schematic, not measured data',still:.74,build:swarm,
  step:t=>t<.2?0:t<.46?1:t<.74?2:3,
  caps:['A swarm is a group of simple robots. You can only program each one on its own, and hope the group behaves.','A mobile app sends commands to the robots wirelessly, so the group can line up and move together.','<span class="big">0.17 to 0.21 s</span>passed between pressing a command and the robot starting to move, across six different commands.','Dead reckoning estimates position from speed, direction, and time. Small errors add up, so the robots slowly drift from where they should be.']},
 rbc:{title:'Scroll animation: salt, plasma, and red blood cell shape',label:'A field of red blood cells that shrink and turn spiky as the salt concentration rises, then change shape again under a plasma jet.',note:'Schematic of the idea, not measured data',still:.72,build:rbc,
  step:t=>t<.08?0:t<.54?1:t<.8?2:3,
  caps:['Red blood cells respond to the salt around them. Keep scrolling to add salt.','In very salty solutions, cells shrink and turn spiky. 0.9% is the concentration closest to normal body fluid.','Our hypothesis: plasma changes the osmotic environment around the cells, so plasma-treated blood should look more like blood in saltier solution.','We exposed samples to plasma for 0, 15, or 30 seconds. At 30 seconds cells began to clump, so that became the upper limit.']}};

const html=id=>{const d=DEFS[id];if(!d)return '';
 return `<div class="scn${still?' still':''}" id="scn" role="region" data-id="${id}" aria-label="${d.title}"><div class="scn-pin"><svg class="scn-svg" role="img" aria-label="${d.label}"></svg><div class="scn-cap"><div class="scn-txt">${d.caps.map((c,i)=>`<p data-i="${i}">${c}</p>`).join('')}</div><div class="scn-prog" aria-hidden="true"><i></i></div></div><span class="scn-note mono">${d.note}</span><button type="button" class="chip scn-skip">Skip animation</button></div></div>`};

let cur=null,raf=0,rt;
function mount(){cur=null;const root=document.getElementById('scn');if(!root)return;
 const d=DEFS[root.dataset.id],svg=root.querySelector('svg'),pin=root.querySelector('.scn-pin'),caps=[...root.querySelectorAll('.scn-txt p')],bar=root.querySelector('.scn-prog i');
 const S={W:0,H:0,upd:null};
 const prog=()=>{if(still)return d.still;const r=root.getBoundingClientRect();return clamp((HEAD-r.top)/(root.offsetHeight-pin.offsetHeight))};
 const draw=()=>{const t=prog();S.upd(t);const i=d.step(t);caps.forEach((c,k)=>c.classList.toggle('on',still||k===i));bar.style.transform=`scaleX(${t.toFixed(3)})`};
 const layout=()=>{const r=svg.getBoundingClientRect();S.W=Math.max(300,Math.round(r.width));S.H=Math.max(240,Math.round(r.height));svg.setAttribute('viewBox',`0 0 ${S.W} ${S.H}`);svg.replaceChildren();S.upd=d.build(S,svg);draw()};
 root.querySelector('.scn-skip').onclick=()=>{const r=root.getBoundingClientRect();scrollTo({top:scrollY+r.bottom-HEAD,behavior:'auto'})};
 cur={draw,layout};layout()}
addEventListener('scroll',()=>{if(cur&&!still&&!raf)raf=requestAnimationFrame(()=>{raf=0;cur&&cur.draw()})},{passive:true});
addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>cur&&cur.layout(),150)});
return{html,mount,add:(id,d)=>{DEFS[id]=d},h:{el,txt,clamp,seg,ease,lerp,win,steps,mk,stage,GOLD,IV,EU,DK}}})();
