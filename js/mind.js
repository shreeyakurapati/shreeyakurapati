/* Homepage: "Inside a mind".
   A field of points (neurons) reshapes itself as you scroll, following the path a signal takes through a mind:
   signal → sensation → perception → attention → memory → language → prediction → plasticity.
   Each stage introduces one part of the site and most include a small cognitive-science demo.
   Layout rule: the moving graphic always sits in its own space (the right column on wide screens, a slot above
   the text on phones), so it never passes behind text. Chapter text is in html(); project data comes from content.js. */
const Mind=(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const CH=[['signal','Signal'],['sensation','Sensation'],['perception','Perception'],['attention','Attention'],['memory','Memory'],['language','Language'],['prediction','Prediction'],['plasticity','Plasticity']];
const DRM=['bed','rest','awake','tired','dream','snooze','blanket','doze','slumber','nap','yawn','drowsy'];
const pad=i=>String(i).padStart(2,'0');
const words=t=>t.split(' ').map((w,i)=>`<span class="mw" style="--d:${i*45}ms"><span>${w}</span></span>`).join(' ');
const scramble=t=>t.replace(/[A-Za-z’']{4,}/g,w=>{const m=w.slice(1,-1).split('');for(let i=m.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[m[i],m[j]]=[m[j],m[i]]}return w[0]+m.join('')+w[w.length-1]});

/* line illustrations, one per project (64×64, drawn in currentColor; class "g" is the gold accent) */
const ICON={
rbc:'<ellipse cx="25" cy="28" rx="17" ry="12"/><ellipse class="g" cx="25" cy="28" rx="7" ry="4"/><ellipse cx="44" cy="43" rx="14" ry="10"/><ellipse class="g" cx="44" cy="43" rx="5.5" ry="3.2"/><circle cx="12" cy="50" r="3"/><circle cx="54" cy="16" r="2.4"/>',
swarm:'<rect x="8" y="10" width="12" height="10" rx="3"/><rect x="40" y="8" width="12" height="10" rx="3"/><rect x="26" y="28" width="12" height="10" rx="3"/><rect x="8" y="44" width="12" height="10" rx="3"/><rect x="44" y="44" width="12" height="10" rx="3"/><path class="g" stroke-dasharray="2 4" d="M20 18l8 12M40 16l-6 12M26 38l-10 8M38 38l8 8"/>',
igem:'<path d="M20 6c0 13 24 13 24 26S20 45 20 58"/><path d="M44 6c0 13-24 13-24 26s24 13 24 26"/><path class="g" d="M23 13h18M26 22h12M26 42h12M23 51h18"/>',
sra:'<path d="M8 18V8h10M46 8h10v10M56 46v10H46M18 56H8V46"/><ellipse cx="32" cy="32" rx="13" ry="17"/><circle class="g" cx="27" cy="28" r="1.8"/><circle class="g" cx="37" cy="28" r="1.8"/><path d="M27 40q5 3 10 0"/>',
retina:'<path d="M5 32q27-26 54 0q-27 26-54 0z"/><circle cx="32" cy="32" r="11"/><circle class="g f" cx="32" cy="32" r="4.5"/><path class="g" d="M32 6v6M32 52v6M14 12l4 5M50 12l-4 5"/>',
vision:'<rect x="7" y="16" width="50" height="34" rx="6"/><path d="M22 16l4-7h12l4 7"/><circle cx="32" cy="33" r="10"/><path class="g" d="M13 24h6"/><circle class="g f" cx="32" cy="33" r="3"/>',
rubberduck:'<path d="M24 41c-6-4-9-9-9-15a17 17 0 0 1 34 0c0 6-3 11-9 15v6H24z"/><path d="M26 53h12M28 58h8"/><path class="g" d="M32 47V33l-5-5M32 33l5-5"/>',
forrest:'<path d="M32 58V31"/><path d="M32 7c-12 8-18 16-18 25a18 18 0 0 0 36 0c0-9-6-17-18-25z"/><path class="g" d="M32 42l-8-7M32 35l7-7"/>',
synapse:'<path d="M4 18h14q10 0 10 12"/><circle cx="26" cy="35" r="7"/><path d="M60 50H46q-8 0-9-8"/><path d="M33 44a9 9 0 0 1 15-4"/><circle class="g f" cx="33" cy="38" r="1.6"/><circle class="g f" cx="37" cy="36" r="1.6"/><circle class="g f" cx="35" cy="41" r="1.6"/>',
service:'<path d="M32 52S11 39 11 24a10.5 10.5 0 0 1 21-3 10.5 10.5 0 0 1 21 3c0 15-21 28-21 28z"/><path class="g" d="M22 26h8l3-6 4 12 3-6h6"/>',
silver:'<path d="M32 6l20 8v16c0 14-9 23-20 28C21 53 12 44 12 30V14z"/><path class="g" d="M23 32l7 7 12-14"/>',
ai4m:'<rect x="18" y="18" width="28" height="28" rx="4"/><rect class="g" x="26" y="26" width="12" height="12" rx="2"/><path d="M24 10v8M32 10v8M40 10v8M24 46v8M32 46v8M40 46v8M10 24h8M10 32h8M10 40h8M46 24h8M46 32h8M46 40h8"/>',
bbay:'<path d="M8 56h48"/><rect x="12" y="38" width="8" height="18" rx="1"/><rect x="27" y="28" width="8" height="28" rx="1"/><rect x="42" y="18" width="8" height="38" rx="1"/><path class="g" d="M10 30l15-10 10 4 17-14M46 10h6v6"/>',
rulers:'<path d="M12 48h40l4-28-12 10-12-16-12 16-12-10z"/><path d="M12 55h40"/><circle class="g f" cx="32" cy="34" r="3"/>',
ceto:'<rect x="9" y="42" width="46" height="10" rx="2"/><rect x="14" y="29" width="38" height="10" rx="2"/><rect x="10" y="16" width="40" height="10" rx="2"/><path class="g" d="M18 16v10M24 42v10M44 29v10"/>',
lastguest:'<path d="M8 40h48l-8 12H16z"/><path d="M32 40V7"/><path class="g" d="M32 10l17 25H32"/><path d="M4 59q7-4 14 0t14 0 14 0 14 0"/>',
journal:'<rect x="10" y="9" width="44" height="46" rx="3"/><path d="M18 19h28"/><path class="g" d="M18 28h12M18 36h12M18 44h12"/><rect x="35" y="28" width="11" height="16" rx="1"/>',
blog:'<path d="M50 7C29 11 18 28 16 50l6-4c4-14 14-26 28-39z"/><path class="g" d="M9 57l8-8M22 46c4-2 8-2 12 0"/>',
more:'<circle cx="32" cy="32" r="22"/><path class="g" d="M24 32h16M34 26l6 6-6 6"/>'};
const icon=k=>`<svg class="mic" viewBox="0 0 64 64" aria-hidden="true">${ICON[k]||ICON.more}</svg>`;
const card=(p,i)=>`<a class="mcard" href="#/p/${p.id}" data-cur="Open">${icon(p.id)}<span class="mono">${pad(i+1)} · ${esc(p.meta[0])}</span><h3>${p.t}</h3><p>${p.d}</p><span class="mgo">Open the project <i>→</i></span></a>`;
const row=(p,ic,extra='')=>`<a class="mrow${extra}" href="${p.h||'#/p/'+p.id}" data-cur="Open">${icon(ic||p.id)}<div><span class="mono">${esc(p.k||p.meta[0])}</span><b${p.scr?` class="scr" data-t="${esc(p.t)}"`:''}>${p.scr?scramble(p.t):p.t}</b><p>${p.d}</p></div></a>`;

function html(){
 const R=P.filter(p=>p.s==='research'),C=P.filter(p=>p.s==='community'),B=P.filter(p=>p.s==='projects'),W=P.filter(p=>p.s==='writing');
 const chap=(i,t)=>`<p class="mk mono"><b>${pad(i)}</b> ${CH[i][1]}${t?` · <span>${t}</span>`:''}</p>`,fig='<div class="mfig" aria-hidden="true"></div>';
 return `
<canvas class="mfield" aria-hidden="true"></canvas>
<nav class="mrail" aria-label="Chapters">${CH.map((c,i)=>`<a href="#m-${c[0]}" data-i="${i}" data-cur="${c[1]}"><i></i><span>${pad(i)} ${c[1]}</span></a>`).join('')}</nav>
<div class="mprog" aria-hidden="true"><i></i></div>
<div class="meeg" aria-hidden="true"><canvas width="180" height="34"></canvas><span>α 10 Hz · resting</span></div>

<section class="mc mhero" id="m-signal" data-shape="name">
 ${chap(0,'Neuroscience, AI, and biology')}
 <h1 class="sr">Shreeya Kurapati</h1>
 <p class="mtag">Research, student groups, and writing.</p>
 <div class="mhfoot"><p class="mcap">That name is a few thousand dots with nothing connecting them. Your visual system grouped them into letters anyway: Gestalt psychologists called this the <b>law of proximity</b>. ${fine?'Move your cursor through it.':'Touch it.'}</p>
 <a class="mdown" href="#m-sensation" data-cur="Follow"><span class="mono">Follow the signal</span><i></i></a></div>
</section>

<section class="mc msense" id="m-sensation" data-shape="neuron">
 <div class="mstick"><div class="mtext">${fig}
  ${chap(1,'About me')}
  <h2>${words('A thought begins as a spike.')}</h2>
  <p class="mlede rv">I’m Shreeya, a high school sophomore at Khan Lab School in Mountain View. I’m interested in neuroscience, AI, and biology, and I spend most of my time on research, the groups I run, and writing.</p>
  <div class="mvm"><span class="mono">Membrane potential</span><b id="mvm">−70 mV</b><em class="mono" id="mvs">Resting</em><svg viewBox="0 0 200 50" preserveAspectRatio="none"><path class="base" d="M0 32H200"/><path id="mvp" d=""/></svg></div>
  <p class="mcap rv">Scroll to send an action potential down the axon. When the voltage crosses about −55 mV, the neuron fires, all or nothing.</p>
 </div></div>
</section>

<section class="mc" id="m-perception">
 <div class="mintro" data-shape="kanizsa"><div class="mtext">${fig}
  ${chap(2,'Research')}
  <h2>${words('There is no triangle.')}</h2>
  <p class="mlede rv">Look at the shape ${innerWidth<760?'above':'beside this text'}: you probably see a pale triangle with sharp edges. Nothing is drawn there. That is the Kanizsa illusion, and it shows something true about perception: the brain doesn’t record the world, it makes its best guess and checks it.</p>
  <p class="mlede rv">Research is the same move, done slowly and on purpose. Guess, test, revise.</p>
 </div></div>
 <div class="mhs" data-shape="none"><div class="mhs-in"><div class="mtrack">
  <div class="mcard mcard0"><span class="mono">${R.length} projects</span><h3>My research, from blood cells to how children learn.</h3><p>Plasma and blood cells, robot swarms, synthetic biology, bias in face recognition, the retina, computer vision, and children’s learning.</p><span class="mgo">${innerWidth<760?'Swipe':'Keep scrolling'} <i>→</i></span></div>
  ${R.map(card).join('')}
  <a class="mcard mcardz" href="#/s/research" data-cur="Open">${icon('more')}<span class="mono">All research</span><h3>Talks, papers, and a chart of them by year.</h3><span class="mgo">Open Research <i>→</i></span></a>
 </div></div></div>
</section>

<section class="mc" id="m-attention" data-shape="eye">
 <div class="mwrap mhalf">${fig}
  ${chap(3,'Community')}
  <h2>${words('Attention is a spotlight.')}</h2>
  <p class="mlede rv">You can only take in a sliver of what’s in front of you at once. ${fine?'Watch the eye: it follows your cursor, the way attention follows whatever moves.':'Attention picks one thing and lets the rest fade.'} These are the groups where I put mine.</p>
  <div class="mlist">${C.map(p=>row(p)).join('')}${row({h:'#/s/community',k:'Everything',t:'All community work →',d:'Groups I founded and run, and years of volunteering.'},'more')}</div>
 </div>
</section>

<section class="mc" id="m-memory" data-shape="brain">
 <div class="mwrap mhalf">${fig}
  ${chap(4,'Projects')}
  <h2>${words('Memories aren’t replayed. They’re rebuilt.')}</h2>
  <p class="mlede rv">Every time you recall something, the brain rebuilds it from pieces and fills the gaps with what usually fits. Here’s a way to catch it in the act.</p>
  <div class="mdrm"><p class="mono">Read these twelve words once. There’s a quiz later.</p><ul>${DRM.map((w,i)=>`<li style="--d:${i*110}ms">${w}</li>`).join('')}</ul></div>
  <h3>Things I’ve built and started</h3>
  <div class="mstats"><div><b data-n="25">0</b><span>active builders in AI4Makers</span></div><div><b data-n="19">0</b><span>projects started</span></div><div><b data-n="6">0</b><span>to 12: the grades who build</span></div></div>
  <div class="mlist">${B.map(p=>row(p)).join('')}</div>
 </div>
</section>

<section class="mc" id="m-language" data-shape="letters">
 <div class="mwrap mhalf">${fig}
  ${chap(5,'Writing')}
  <h2>${words('You can’t switch off reading.')}</h2>
  <p class="mlede rv">Try it. Name the <em>ink color</em> of each word as fast as you can, and ignore what the word says.</p>
  <div class="mstroop" role="group" aria-label="Stroop test">
   <div class="mst-word" aria-live="polite">Ready?</div>
   <div class="mst-btns"></div>
   <p class="mst-out">Ten rounds. Use the buttons, or the keys 1 to 4.</p>
   <button class="mst-go" type="button" data-cur="Start">Start the test</button>
  </div>
  <p class="mcap rv">Your brain also reads scrambled words easily when the first and last letters stay put. Watch the titles below fix themselves: <i class="mjumble">${scramble('reading without trouble')}</i>.</p>
  <div class="mlist">${W.map(p=>row({...p,scr:1})).join('')}
   ${typeof BLOG!=='undefined'&&BLOG.length?row({h:'#/blog',k:'Blog',t:'Read the blog',d:BLOG.map(b=>b.t).join(', ')+'.',scr:1},'blog'):''}</div>
 </div>
</section>

<section class="mc mpred" id="m-prediction" data-shape="question">
 <div class="mintro"><div class="mtext">${fig}
  ${chap(6,'Questions')}
  <h2>${words('The brain is a prediction machine.')}</h2>
  <p class="mlede rv">It guesses what comes next and learns from its mistakes. The surprises are where the learning happens. These are the questions I can’t predict the answers to yet.</p>
 </div></div>
 <div class="mqs" style="--n:${Q.length}"><div class="mqs-in mtext">
  <p class="mono mqn">Prediction error <b>01</b> / ${pad(Q.length)}</p>
  <div class="mql">${Q.map((q,i)=>`<p class="mq" data-i="${i}">${q}</p>`).join('')}</div>
  <div class="mqd">${Q.map(()=>'<i></i>').join('')}</div>
 </div></div>
 <div class="mwrap mhalf mquiz">
  <p class="mono">Memory check</p>
  <h3>Was the word <em>sleep</em> on the list you read?</h3>
  <p class="mq-btns"><button type="button" data-a="1" data-cur="Yes">Yes, it was</button><button type="button" data-a="0" data-cur="No">No, it wasn’t</button></p>
  <p class="mq-out" aria-live="polite"></p>
  <p><a class="mchip" href="#/s/questions">All my open questions and untried ideas →</a></p>
 </div>
</section>

<section class="mc mwake" id="m-plasticity" data-shape="none">
 <div class="mwrap">
  ${chap(7,'Explore the site')}
  <h2>${words('Connections you use get stronger.')}</h2>
  <p class="mlede rv">Neurons that fire together wire together. Move through this network: the paths you use brighten, and the site remembers which sections you’ve opened. Click empty space to grow a neuron.</p>
  <div class="mnet"><canvas id="c" role="img" aria-label="Network of neurons. Each large cluster opens a section of the site."></canvas><div id="hud"></div><div id="tip" hidden></div></div>
  <div class="chips mends">${Object.keys(S).map(k=>`<a class="chip" href="#/s/${k}">${S[k].n}</a>`).join('')}<a class="chip" href="#/connectome">Connectome</a><a class="chip" href="#/notes">Lab notebook</a><a class="chip" href="#/resume">Resume</a><a class="chip" href="mailto:${CONTACT.email}">Email me</a></div>
 </div>
</section>`}

/* ---------- particle field ---------- */
function Field(cv){
 const ctx=cv.getContext('2d');let w=0,h=0,dpr=1,mob=false,N=0,X,Y,VX,VY,TX,TY,SD,FL,shapes={},cur='name',T=0,mx=-999,my=-999,fade=1,fadeT=1,spike=-1,oy=0,boxes={};
 const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
 const region=()=>mob?{x:w*.08,y:h*.1,w:w*.84,h:h*.3}:{x:w*.54,y:h*.16,w:Math.min(w*.35,620),h:h*.7};
 function sample(draw,full){const s=.5,c=document.createElement('canvas');c.width=Math.ceil(w*s);c.height=Math.ceil(h*s);const g=c.getContext('2d');g.scale(s,s);g.fillStyle=g.strokeStyle='#000';const r=full?{x:0,y:0,w,h}:region();draw(g,r);boxes[draw.name]=r;
  const d=g.getImageData(0,0,c.width,c.height).data,pts=[],st=mob?2:1;for(let y=0;y<c.height;y+=st)for(let x=0;x<c.width;x+=st)if(d[(y*c.width+x)*4+3]>120)pts.push(x/s,y/s);
  const out=new Float32Array(N*2),n=pts.length/2;if(!n)return out;
  const idx=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.random()*(i+1)|0;[idx[i],idx[j]]=[idx[j],idx[i]]}
  for(let i=0;i<N;i++){const k=idx[i%n];out[i*2]=pts[k*2]+(Math.random()-.5)*2;out[i*2+1]=pts[k*2+1]+(Math.random()-.5)*2}return out}
 const font=(g,px,wt=600)=>g.font=`${wt} ${px}px Fraunces, Georgia, serif`;
 function name(g){g.textAlign='center';g.textBaseline='middle';const two=w<760,px=two?Math.min(w*.21,136):Math.min(w*.108,180);font(g,px,700);
  if(two){g.fillText('Shreeya',w/2,h*.3);g.fillText('Kurapati',w/2,h*.3+px*1.02)}else g.fillText('Shreeya Kurapati',w/2,h*.4)}
 function neuron(g,r){const R=rnd(7),cx=r.x+r.w*.2,cy=r.y+r.h*.5,s=Math.min(r.w/2.6,r.h/1.3)*.9;g.lineCap='round';
  const br=(x,y,a,l,d)=>{if(d<0||l<6)return;const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;g.lineWidth=Math.max(1.2,d*1.4);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+x2)/2+(R()-.5)*l*.3,(y+y2)/2+(R()-.5)*l*.3,x2,y2);g.stroke();br(x2,y2,a-.35-R()*.35,l*.68,d-1);br(x2,y2,a+.35+R()*.35,l*.68,d-1)};
  for(let i=0;i<6;i++)br(cx,cy,Math.PI*.55+i*Math.PI*.18+(R()-.5)*.2,s*.32,4);
  g.beginPath();g.arc(cx,cy,s*.13,0,7);g.fill();const ax=r.x+r.w*.9;g.lineWidth=2.5;g.beginPath();g.moveTo(cx,cy);g.lineTo(ax,cy);g.stroke();
  const L=ax-cx-s*.2,n=5;for(let i=0;i<n;i++){const x=cx+s*.2+L*(i/n)+L*.02,ww=L/n*.84;g.beginPath();g.roundRect?g.roundRect(x,cy-s*.045,ww,s*.09,s*.045):g.rect(x,cy-s*.045,ww,s*.09);g.fill()}
  for(let i=0;i<5;i++){const a=-.7+i*.35,x2=ax+Math.cos(a)*s*.2,y2=cy+Math.sin(a)*s*.2;g.lineWidth=1.6;g.beginPath();g.moveTo(ax,cy);g.lineTo(x2,y2);g.stroke();g.beginPath();g.arc(x2,y2,s*.025,0,7);g.fill()}}
 function kanizsa(g,r){const cx=r.x+r.w*.5,cy=r.y+r.h*.54,s=Math.min(r.w,r.h)*.42,rad=s*.24;
  [0,1,2].forEach(i=>{const a=-Math.PI/2+i*2.094,x=cx+Math.cos(a)*s,y=cy+Math.sin(a)*s,back=a+Math.PI;g.beginPath();g.moveTo(x,y);g.arc(x,y,rad,back+.524,back-.524+6.283);g.closePath();g.fill()});
  g.lineWidth=2.2;const U=[0,1,2].map(i=>{const a=Math.PI/2+i*2.094;return[cx+Math.cos(a)*s*.92,cy+Math.sin(a)*s*.92]});
  U.forEach((p,i)=>[U[(i+1)%3],U[(i+2)%3]].forEach(q=>{g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0]+(q[0]-p[0])*.24,p[1]+(q[1]-p[1])*.24);g.stroke()}))}
 function eye(g,r){const cx=r.x+r.w*.5,cy=r.y+r.h*.5,s=Math.min(r.w*.48,r.h*.62);g.lineWidth=3;g.lineCap='round';
  g.beginPath();g.moveTo(cx-s,cy);g.quadraticCurveTo(cx,cy-s*.95,cx+s,cy);g.quadraticCurveTo(cx,cy+s*.95,cx-s,cy);g.stroke();
  g.beginPath();g.arc(cx,cy,s*.36,0,7);g.lineWidth=2;g.stroke();g.beginPath();g.arc(cx,cy,s*.15,0,7);g.fill();
  for(let i=0;i<14;i++){const a=i/14*6.283;g.beginPath();g.moveTo(cx+Math.cos(a)*s*.19,cy+Math.sin(a)*s*.19);g.lineTo(cx+Math.cos(a)*s*.33,cy+Math.sin(a)*s*.33);g.lineWidth=1.2;g.stroke()}
  for(let i=0;i<7;i++){const t=.2+i*.1,x=cx-s+2*s*t,y=cy-s*.95*2*t*(1-t)*1.0;g.beginPath();g.moveTo(x,y-2);g.lineTo(x+(x-cx)*.06,y-s*.14);g.lineWidth=2;g.stroke()}
  boxes.eyeC={x:cx,y:cy,r:s*.37}}
 function brain(g,r){const R=rnd(11),cx=r.x+r.w*.5,cy=r.y+r.h*.44,S=Math.min(r.w*.46,r.h*.62);g.lineCap=g.lineJoin='round';
  const out=[];for(let i=0;i<=120;i++){const t=i/120*Math.PI*2,bx=Math.cos(t),by=Math.sin(t);let rx=S,ry=S*.68;if(by>0){ry*=.78;if(bx>-.2&&bx<.55)ry*=.9}
   const bump=1+.035*Math.sin(t*11)+.02*Math.sin(t*23);out.push([cx+bx*rx*bump,cy+by*ry*bump-(by>0&&bx>.15&&bx<.7?S*.05:0)])}
  const path=()=>{g.beginPath();out.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()};
  g.lineWidth=3;path();g.stroke();g.save();path();g.clip();g.lineWidth=1.9;
  for(let k=0;k<26;k++){let x=cx+(R()-.5)*S*1.9,y=cy+(R()-.5)*S*1.2,a=R()*6.28;g.beginPath();g.moveTo(x,y);for(let j=0;j<22;j++){a+=(R()-.5)*1.3;x+=Math.cos(a)*S*.045;y+=Math.sin(a)*S*.045;g.lineTo(x,y)}g.stroke()}
  g.lineWidth=2.6;g.beginPath();g.moveTo(cx+S*.05,cy-S*.66);g.bezierCurveTo(cx,cy-S*.3,cx-S*.12,cy-S*.1,cx-S*.08,cy+S*.18);g.stroke();
  g.beginPath();g.moveTo(cx-S*.55,cy+S*.22);g.bezierCurveTo(cx-S*.2,cy+S*.12,cx+S*.2,cy+S*.02,cx+S*.42,cy-S*.06);g.stroke();g.restore();
  const bx=cx+S*.55,by=cy+S*.52;g.lineWidth=2.4;g.beginPath();g.ellipse(bx,by,S*.3,S*.18,-.15,0,7);g.stroke();g.save();g.beginPath();g.ellipse(bx,by,S*.3,S*.18,-.15,0,7);g.clip();g.lineWidth=1.5;
  for(let i=-4;i<=4;i++){g.beginPath();g.moveTo(bx-S*.32,by+i*S*.04-S*.02);g.quadraticCurveTo(bx,by+i*S*.04+S*.04,bx+S*.32,by+i*S*.04-S*.06);g.stroke()}g.restore();
  g.lineWidth=S*.1;g.beginPath();g.moveTo(cx+S*.22,cy+S*.38);g.quadraticCurveTo(cx+S*.3,cy+S*.65,cx+S*.26,cy+S*.92);g.stroke()}
 function letters(g,r){g.textAlign='center';g.textBaseline='middle';font(g,Math.min(r.h*.95,r.w*.5));g.fillText('Aa',r.x+r.w/2,r.y+r.h*.55)}
 function question(g,r){g.textAlign='center';g.textBaseline='middle';font(g,Math.min(r.h*1.05,r.w*.9));g.fillText('?',r.x+r.w/2,r.y+r.h*.55)}
 function build(){const d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;dpr=d;cv.width=w*d;cv.height=h*d;mob=w<760;
  const n2=mob?1400:2800;if(n2!==N){N=n2;X=new Float32Array(N);Y=new Float32Array(N);VX=new Float32Array(N);VY=new Float32Array(N);TX=new Float32Array(N);TY=new Float32Array(N);SD=new Float32Array(N);FL=new Float32Array(N);
   for(let i=0;i<N;i++){X[i]=Math.random()*w;Y[i]=Math.random()*h;SD[i]=Math.random()}}
  shapes={name:sample(name,1),neuron:sample(neuron),kanizsa:sample(kanizsa),eye:sample(eye),brain:sample(brain),letters:sample(letters),question:sample(question)};set(cur,1)}
 function set(k,force){if(k==='none'){fadeT=0;return}fadeT=1;if(!shapes[k]||(k===cur&&!force))return;cur=k;const s=shapes[k];
  for(let i=0;i<N;i++){TX[i]=s[i*2];TY[i]=s[i*2+1];if(!force){VX[i]+=(Math.random()-.5)*5;VY[i]+=(Math.random()-.5)*5}}
  if(still)for(let i=0;i<N;i++){X[i]=TX[i];Y[i]=TY[i]}}
 function step(){T+=.016;const rr=mob?60:90,ec=cur==='eye'&&boxes.eyeC,px=mx,py=my-oy;
  let ex=0,ey=0;if(ec&&mx>-900){const dx=px-ec.x,dy=py-ec.y,d=Math.hypot(dx,dy)||1,m=Math.min(ec.r*.45,d*.08);ex=dx/d*m;ey=dy/d*m}
  for(let i=0;i<N;i++){const s=SD[i];let tx=TX[i]+Math.sin(T*(.3+s*.6)+s*40)*1.4,ty=TY[i]+Math.cos(T*(.25+s*.5)+s*30)*1.4;
   if(ec&&Math.hypot(TX[i]-ec.x,TY[i]-ec.y)<ec.r){tx+=ex;ty+=ey}
   VX[i]=VX[i]*.85+(tx-X[i])*.022;VY[i]=VY[i]*.85+(ty-Y[i])*.022;
   const dx=X[i]-px,dy=Y[i]-py,dd=dx*dx+dy*dy;if(dd<rr*rr&&!ec){const d=Math.sqrt(dd)+.01,f=(1-d/rr)*2.2;VX[i]+=dx/d*f;VY[i]+=dy/d*f;FL[i]=Math.max(FL[i],.6)}
   X[i]+=VX[i];Y[i]+=VY[i];FL[i]*=.95}
  for(let j=0;j<(mob?2:4);j++)FL[Math.random()*N|0]=1}
 function draw(){fade+=(fadeT-fade)*(still?1:.08);ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);if(fade<=.01)return;ctx.translate(0,oy);
  const box=boxes.neuron,M=mob?80:150,L=mob?40:50;ctx.lineWidth=.6;ctx.beginPath();
  for(let a=0;a<M;a++)for(let b=a+1;b<M;b++){const dx=X[a]-X[b],dy=Y[a]-Y[b];if(Math.abs(dx)<L&&Math.abs(dy)<L&&dx*dx+dy*dy<L*L){ctx.moveTo(X[a],Y[a]);ctx.lineTo(X[b],Y[b])}}
  ctx.strokeStyle=`rgba(35,59,50,${(cur==='name'?.04:.07)*fade})`;ctx.stroke();
  const B=[[],[],[]];for(let i=0;i<N;i++){let lv=SD[i]<.1?2:SD[i]<.55?1:0,sz=1.1+SD[i]*1.2;
   if(spike>=0&&cur==='neuron'&&box){const u=(X[i]-box.x)/box.w-spike;if(u>-.06&&u<.02){lv=2;sz+=2.2*(1+u/.06)}}
   if(FL[i]>.3){lv=2;sz+=FL[i]*1.4}B[lv].push(i,sz)}
  const st=[`rgba(135,155,136,${.8*fade})`,`rgba(35,59,50,${.82*fade})`,`rgba(166,138,70,${fade})`];
  B.forEach((l,j)=>{ctx.fillStyle=st[j];ctx.beginPath();for(let q=0;q<l.length;q+=2){const i=l[q],s=l[q+1];ctx.rect(X[i]-s/2,Y[i]-s/2,s,s)}ctx.fill()})}
 return{build,set,step,draw,ptr(x,y){mx=x;my=y},spike(v){spike=v},offset(v){oy=v},region,get cur(){return cur},get mob(){return mob}}}

/* ---------- mount ---------- */
function mount(app){
 document.body.classList.add('mind');app.innerHTML=`<div class="mroot">${html()}</div>`;const root=app.firstElementChild,q=s=>root.querySelector(s),qa=s=>[...root.querySelectorAll(s)];
 const F=Field(q('.mfield'));F.build();let raf=0,alive=1,lastY=scrollY,vel=0,netStop=()=>{};
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>alive&&F.build());
 const onRs=()=>{F.build();sizeHS();sizeQS()};addEventListener('resize',onRs);
 const onPm=e=>F.ptr(e.clientX,e.clientY),onPl=()=>F.ptr(-999,-999);addEventListener('pointermove',onPm,{passive:true});document.addEventListener('pointerleave',onPl);
 root.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.mcard');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--x',(e.clientX-r.left)+'px');c.style.setProperty('--y',(e.clientY-r.top)+'px')}},{passive:true});
 /* reveals, counters, unscrambling */
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add('in');io.unobserve(t);
  if(t.dataset.n){const n=+t.dataset.n,t0=performance.now();const tick=now=>{const p=Math.min(1,(now-t0)/1300);t.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1&&alive)requestAnimationFrame(tick)};still?t.textContent=n:requestAnimationFrame(tick)}
  if(t.classList.contains('scr'))unjumble(t)}),{threshold:.35});
 qa('h2,.mdrm,[data-n],.scr').forEach(e=>still?e.classList.add('in'):io.observe(e));if(still)qa('.scr').forEach(e=>e.textContent=e.dataset.t);
 function unjumble(el){const tgt=el.dataset.t;let k=0;const it=setInterval(()=>{k++;const fixed=Math.floor(tgt.length*k/14);el.textContent=tgt.slice(0,fixed)+scramble(tgt.slice(fixed));if(k>=14||!alive){clearInterval(it);el.textContent=tgt}},70)}
 /* sideways research track (wide screens); a swipeable row on phones */
 const hs=q('.mhs'),track=q('.mtrack');let hsMax=0;
 function sizeHS(){if(still||innerWidth<760){hs.style.height='';hsMax=0;track.style.transform='';return}hsMax=Math.max(0,track.scrollWidth-innerWidth+64);hs.style.height=(hsMax+innerHeight)+'px'}sizeHS();
 const mqs=q('.mqs');function sizeQS(){mqs.style.height=still?'':`${(Q.length+1)*(innerWidth<760?55:62)}vh`}sizeQS();
 /* stroop */
 const COLS=[['RED','#c2412f'],['BLUE','#2f62b8'],['GREEN','#2d8048'],['YELLOW','#c29411']],sw=q('.mst-word'),sb=q('.mst-btns'),so=q('.mst-out'),sg=q('.mst-go');
 sb.innerHTML=COLS.map((c,i)=>`<button type="button" data-k="${i}" disabled><span class="mono">${i+1}</span>${c[0].toLowerCase()}</button>`).join('');
 let trials=[],ti=-1,t0=0,res=[];
 function next(){ti++;if(ti>=trials.length)return done();const[w,c]=trials[ti];sw.textContent=COLS[w][0];sw.style.color=COLS[c][1];sw.classList.remove('pop');void sw.offsetWidth;sw.classList.add('pop');so.textContent=`Round ${ti+1} of ${trials.length}`;t0=performance.now()}
 function answer(k){if(ti<0||ti>=trials.length)return;const[w,c]=trials[ti];res.push({rt:performance.now()-t0,ok:k===c,con:w===c});next()}
 function done(){sb.querySelectorAll('button').forEach(b=>b.disabled=true);const avg=a=>a.length?Math.round(a.reduce((s,x)=>s+x.rt,0)/a.length):0,okR=res.filter(r=>r.ok),A=avg(okR.filter(r=>r.con)),Bm=avg(okR.filter(r=>!r.con)),wrong=res.length-okR.length,gap=Bm-A;
  sw.textContent=gap>0?`+${gap} ms`:`${gap} ms`;sw.style.color='';so.innerHTML=`Matching ink: <b>${A} ms</b> · Clashing ink: <b>${Bm} ms</b>${wrong?` · ${wrong} slip${wrong>1?'s':''}`:''}<br>${gap>0?'That gap is the Stroop effect (Stroop, 1935). Reading runs automatically, so the word competes with the color and slows you down.':'No slowdown this time, which is unusual. Most people answer more slowly when the word and the ink clash, because reading runs automatically.'}`;sg.hidden=false;sg.textContent='Try again'}
 sg.onclick=()=>{trials=[];for(let i=0;i<10;i++){const w=Math.random()*4|0,c=i%2?w:(w+1+(Math.random()*3|0))%4;trials.push([w,c])}trials.sort(()=>Math.random()-.5);ti=-1;res=[];sg.hidden=true;sb.querySelectorAll('button').forEach(b=>b.disabled=false);next()};
 sb.onclick=e=>{const b=e.target.closest('button');if(b)answer(+b.dataset.k)};
 const onKey=e=>{if(ti>=0&&ti<trials.length&&/^[1-4]$/.test(e.key)){e.preventDefault();answer(+e.key-1)}};addEventListener('keydown',onKey);
 /* false-memory quiz */
 q('.mq-btns').onclick=e=>{const b=e.target.closest('button');if(!b)return;qa('.mq-btns button').forEach(x=>x.classList.toggle('on',x===b));
  q('.mq-out').innerHTML=b.dataset.a==='1'?'<b>It wasn’t.</b> The list had bed, rest, tired, dream, nap… but never <em>sleep</em>. Your brain filled it in from the theme. This is the Deese–Roediger–McDermott effect: in a 1995 study, people “remembered” the missing word about as often as words they had really seen.':'<b>Right, it wasn’t.</b> Most people say it was: every word on the list points at <em>sleep</em>, so the brain fills it in. This false memory is the Deese–Roediger–McDermott effect (Roediger and McDermott, 1995).'};
 /* the original homepage network */
 if(typeof Net!=='undefined')netStop=Net.mount(q('#c'),q('#tip'),S,k=>{location.hash='#/s/'+k},q('#hud'));
 /* scroll-driven updates */
 const secs=qa('[data-shape]'),rail=qa('.mrail a'),chaps=CH.map(c=>q('#m-'+c[0])),prog=q('.mprog i'),eeg=q('.meeg canvas'),eg=eeg.getContext('2d'),eegL=q('.meeg span'),buf=new Array(180).fill(17),hero=q('.mhero');
 const sense=q('.msense'),vmB=q('#mvm'),vmS=q('#mvs'),vmP=q('#mvp'),mq=qa('.mq'),mqd=qa('.mqd i'),mqn=q('.mqn b');let ph=0,lastCh=-1,lastQ=-1;
 const cl=v=>Math.min(1,Math.max(0,v)),prog01=el=>{const r=el.getBoundingClientRect();return cl(-r.top/Math.max(1,r.height-innerHeight))};
 function vm(p){if(p<.18)return[-70,'Resting'];if(p<.34)return[-70+(p-.18)/.16*15,'Depolarizing'];if(p<.44)return[-55+(p-.34)/.1*95,'Firing'];if(p<.6)return[40-(p-.44)/.16*120,'Repolarizing'];if(p<.8)return[-80+(p-.6)/.2*10,'Refractory'];return[-70,'Resting, ready again']}
 const vy=v=>45-(v+85)/130*40;let vmPath='';for(let i=0;i<=100;i++)vmPath+=(i?'L':'M')+(i*2)+' '+vy(vm(i/100)[0]).toFixed(1);
 function frame(){const y=scrollY,H=innerHeight,c=H/2,mob=F.mob;vel=vel*.9+Math.abs(y-lastY)*.1;lastY=y;
  let act=null;for(const s of secs){const r=s.getBoundingClientRect();if(r.top<=c&&r.bottom>=c)act=s}
  const k=act?act.dataset.shape:'name';F.set(k);
  /* keep the graphic in its own space: the hero name scrolls with the hero; on phones each shape sits in its section's slot */
  let oy=0;if(k==='name')oy=hero.getBoundingClientRect().top-56;else if(mob&&act){const f=act.querySelector('.mfig');if(f)oy=f.getBoundingClientRect().top-F.region().y}F.offset(oy);
  let ci=0;chaps.forEach((s,i)=>{if(s.getBoundingClientRect().top<=c)ci=i});if(ci!==lastCh){lastCh=ci;rail.forEach((a,i)=>a.classList.toggle('on',i===ci))}
  const dh=document.documentElement.scrollHeight-H;prog.style.transform=`scaleX(${dh>0?y/dh:0})`;
  /* action potential */
  let sp;if(mob){const f=sense.querySelector('.mfig').getBoundingClientRect();sp=cl((H*.5-f.top)/(H*.42))}else sp=prog01(sense);
  const[v,lab]=vm(sp);vmB.textContent=`${v<0?'−':'+'}${Math.abs(Math.round(v))} mV`;vmS.textContent=lab;sense.classList.toggle('fire',v>-20);
  vmP.setAttribute('d',vmPath.split('L').slice(0,Math.round(sp*100)+1).join('L'));F.spike(sp>.3&&sp<.95?(sp-.3)/.6*1.06:-1);
  if(hsMax){const r=hs.getBoundingClientRect(),p=cl(-r.top/(r.height-H));track.style.transform=`translate3d(${-p*hsMax}px,0,0)`}
  if(!still){const p=prog01(mqs),qi=Math.min(Q.length-1,Math.floor(p*Q.length*1.02));if(qi!==lastQ){lastQ=qi;mq.forEach((e,i)=>{e.classList.toggle('on',i===qi);e.classList.toggle('past',i<qi)});mqd.forEach((e,i)=>e.classList.toggle('on',i<=qi));mqn.textContent=pad(qi+1)}}
  /* EEG: faster scrolling, faster rhythm */
  const f=still?10:Math.min(44,9.5+vel*.55);ph+=f*.018;buf.shift();buf.push(17+(Math.sin(ph)*.75+Math.sin(ph*2.3+1)*.25)*(f<13?11:f<30?7:4.5)+(Math.random()-.5)*2.4);
  eg.clearRect(0,0,180,34);eg.strokeStyle='#8a7747';eg.lineWidth=1.4;eg.beginPath();buf.forEach((v,i)=>i?eg.lineTo(i,v):eg.moveTo(i,v));eg.stroke();
  const band=f<13?`α ${f.toFixed(0)} Hz · resting`:f<30?`β ${f.toFixed(0)} Hz · focused`:`γ ${f.toFixed(0)} Hz · binding`;if(eegL.textContent!==band)eegL.textContent=band;
  if(!still)F.step();F.draw()}
 let unStill=null;if(still){frame();const s=()=>frame();addEventListener('scroll',s,{passive:true});unStill=()=>removeEventListener('scroll',s)}
 else(function loop(){if(!alive)return;frame();raf=requestAnimationFrame(loop)})();
 rail.forEach(a=>a.onclick=e=>{e.preventDefault();const t=q(a.getAttribute('href'));t&&t.scrollIntoView({behavior:still?'auto':'smooth'})});
 q('.mdown').onclick=e=>{e.preventDefault();q('#m-sensation').scrollIntoView({behavior:still?'auto':'smooth'})};
 return()=>{alive=0;cancelAnimationFrame(raf);io.disconnect();netStop();removeEventListener('resize',onRs);removeEventListener('pointermove',onPm);document.removeEventListener('pointerleave',onPl);removeEventListener('keydown',onKey);unStill&&unStill();document.body.classList.remove('mind')}}
return{mount}})();
