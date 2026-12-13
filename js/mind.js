/* Homepage: "Inside a mind".
   One field of points (neurons) reorganizes itself as you scroll, following the path a signal takes through a mind:
   signal → sensation → perception → attention → memory → language → prediction → plasticity.
   Each stage introduces one part of the site, and most stages include a small, real cognitive-science demo
   (Gestalt grouping, an action potential, the Kanizsa illusion, the attention spotlight, the DRM false-memory list,
   the Stroop effect, jumbled-letter reading, prediction error). Edit text here; project data comes from content.js. */
const Mind=(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const CH=[['signal','Signal'],['sensation','Sensation'],['perception','Perception'],['attention','Attention'],['memory','Memory'],['language','Language'],['prediction','Prediction'],['plasticity','Plasticity']];
const DRM=['bed','rest','awake','tired','dream','snooze','blanket','doze','slumber','nap','yawn','drowsy'];
const pad=i=>String(i).padStart(2,'0');
const words=t=>t.split(' ').map((w,i)=>`<span class="mw" style="--d:${i*45}ms"><span>${w}</span></span>`).join(' ');
const scramble=t=>t.replace(/[A-Za-z’']{4,}/g,w=>{const m=w.slice(1,-1).split('');for(let i=m.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[m[i],m[j]]=[m[j],m[i]]}return w[0]+m.join('')+w[w.length-1]});
const card=(p,i)=>`<a class="mcard" href="#/p/${p.id}" data-cur="Open"><span class="mono">${pad(i+1)} · ${esc(p.meta[0])}</span><h3>${p.t}</h3><p>${p.d}</p><span class="mgo">Open the project <i>→</i></span><span class="mnum" aria-hidden="true">${pad(i+1)}</span></a>`;

function html(){
 const R=P.filter(p=>p.s==='research'),C=P.filter(p=>p.s==='community'),B=P.filter(p=>p.s==='projects'),W=P.filter(p=>p.s==='writing');
 const chap=(i,t)=>`<p class="mk mono"><b>${pad(i)}</b> ${CH[i][1]}${t?` · <span>${t}</span>`:''}</p>`;
 return `
<canvas class="mfield" aria-hidden="true"></canvas>
<nav class="mrail" aria-label="Chapters">${CH.map((c,i)=>`<a href="#m-${c[0]}" data-i="${i}" data-cur="${c[1]}"><i></i><span>${pad(i)} ${c[1]}</span></a>`).join('')}</nav>
<div class="mprog" aria-hidden="true"><i></i></div>
<div class="meeg" aria-hidden="true"><canvas width="180" height="34"></canvas><span>α 10 Hz · resting</span></div>

<section class="mc mhero" id="m-signal" data-shape="name">
 ${chap(0,'Neuroscience, AI, and biology')}
 <h1 class="sr">Shreeya Kurapati</h1>
 <p class="mtag">Research, student groups, and writing.</p>
 <div class="mhfoot"><p class="mono mcap">That name is a few thousand points of light with nothing connecting them. Your visual system grouped them into letters anyway. <span>Gestalt psychologists called this the law of proximity.</span> ${fine?'Move your cursor through it.':'Touch it.'}</p>
 <a class="mdown" href="#m-sensation" data-cur="Follow"><span class="mono">Follow the signal</span><i></i></a></div>
</section>

<section class="mc msense" id="m-sensation" data-shape="neuron" style="height:260vh">
 <div class="mstick"><div class="mtext">
  ${chap(1,'Every thought starts small')}
  <h2>${words('A thought begins as a spike.')}</h2>
  <p class="mlede rv">I’m Shreeya, a high school sophomore at Khan Lab School in Mountain View. I’m interested in neuroscience, AI, and biology, and I spend most of my time on research, the groups I run, and writing.</p>
  <div class="mvm" aria-live="off"><span class="mono">Membrane potential</span><b id="mvm">−70 mV</b><em class="mono" id="mvs">Resting</em><svg viewBox="0 0 200 50" preserveAspectRatio="none"><path id="mvp" d=""/></svg></div>
  <p class="mono mcap rv">Scroll to send an action potential down the axon. When the voltage crosses about −55 mV the neuron fires, all or nothing.</p>
 </div></div>
</section>

<section class="mc" id="m-perception" data-shape="kanizsa">
 <div class="mintro"><div class="mtext">
  ${chap(2,'Research')}
  <h2>${words('There is no triangle.')}</h2>
  <p class="mlede rv">Look at the shape ${innerWidth<760?'above':'beside this text'}: you see a bright triangle with sharp edges. Nothing is drawn there. That is the Kanizsa illusion, and it shows something true about perception: the brain does not record the world, it makes its best guess and checks it.</p>
  <p class="mlede rv">Research is the same move, done slowly and on purpose. Guess, test, revise.</p>
 </div></div>
 <div class="mhs" data-shape="drift"><div class="mhs-in"><div class="mtrack">
  <div class="mcard mcard0"><span class="mono">${R.length} projects</span><h3>Research, in the order the brain might file it.</h3><p>Plasma and blood cells, robot swarms, synthetic biology, bias in face recognition, the retina, computer vision, and how children learn.</p><span class="mgo mono">Drag on, or keep scrolling →</span></div>
  ${R.map(card).join('')}
  <a class="mcard mcardz" href="#/s/research" data-cur="Open"><span class="mono">All research</span><h3>Talks, papers, and a chart of them by year.</h3><span class="mgo">Open Research <i>→</i></span></a>
 </div></div></div>
</section>

<section class="mc mattn" id="m-attention" data-shape="attend">
 <div class="mwrap">
  ${chap(3,'Community')}
  <h2>${words('Attention is a spotlight.')}</h2>
  <p class="mlede rv">You can only take in a sliver of what’s in front of you. The rest stays in the dark until attention moves there. ${fine?'Your cursor is the spotlight here.':'The middle of your screen is the spotlight here.'} <button class="mlights mono" type="button" aria-pressed="false">Turn on the lights</button></p>
  <div class="mspot">${C.map(p=>`<a class="mrow" href="#/p/${p.id}" data-cur="Open"><span class="mono">${esc(p.meta[0])}</span><b>${p.t}</b><p>${p.d}</p></a>`).join('')}
   <a class="mrow" href="#/s/community" data-cur="Open"><span class="mono">Everything</span><b>All community work →</b><p>Groups I founded and run, and years of volunteering.</p></a></div>
 </div>
</section>

<section class="mc mmem" id="m-memory" data-shape="brain">
 <div class="mwrap mhalf">
  ${chap(4,'Projects')}
  <h2>${words('Memories aren’t replayed. They’re rebuilt.')}</h2>
  <p class="mlede enc">Every time you recall something, the brain reconstructs it from pieces, and fills the gaps with what usually fits. Scroll, and watch these words come into focus the way a memory consolidates.</p>
  <div class="mdrm"><p class="mono">Remember these twelve words. There is a quiz later.</p><ul>${DRM.map((w,i)=>`<li style="--d:${i*120}ms">${w}</li>`).join('')}</ul></div>
  <h3 class="enc">Things I’ve built and started</h3>
  <div class="mstats enc"><div><b data-n="25">0</b><span>active builders in AI4Makers</span></div><div><b data-n="19">0</b><span>projects started</span></div><div><b data-n="6">0</b><span>to 12: the grades who build</span></div></div>
  ${B.map(p=>`<a class="mrow enc" href="#/p/${p.id}" data-cur="Open"><span class="mono">${esc(p.meta[0])}</span><b>${p.t}</b><p>${p.d}</p></a>`).join('')}
 </div>
</section>

<section class="mc mlang" id="m-language" data-shape="quotes">
 <div class="mwrap mhalf">
  ${chap(5,'Writing')}
  <h2>${words('Reading is something you can’t switch off.')}</h2>
  <p class="mlede rv">Try it. Name the <em>ink color</em> of each word as fast as you can, and ignore what the word says.</p>
  <div class="mstroop" role="group" aria-label="Stroop test">
   <div class="mst-word" aria-live="polite">READY?</div>
   <div class="mst-btns"></div>
   <p class="mst-out mono">Ten rounds. Use the buttons or the keys 1 to 4.</p>
   <button class="mst-go" type="button" data-cur="Start">Start the test</button>
  </div>
  <p class="mono mcap rv mjumble">${scramble('Your brain also reads jumbled words without much trouble, as long as the first and last letters stay put.')}</p>
  <div class="mwrite">${W.map(p=>`<a class="mrow" href="#/p/${p.id}" data-cur="Open"><span class="mono">${esc(p.meta[0])}</span><b class="scr" data-t="${esc(p.t)}">${scramble(p.t)}</b><p>${p.d}</p></a>`).join('')}
   ${typeof BLOG!=='undefined'&&BLOG.length?`<a class="mrow" href="#/blog" data-cur="Read"><span class="mono">Blog</span><b class="scr" data-t="Read the blog">${scramble('Read the blog')}</b><p>${BLOG.map(b=>b.t).join(', ')}.</p></a>`:''}</div>
 </div>
</section>

<section class="mc mpred" id="m-prediction" data-shape="question">
 <div class="mintro"><div class="mtext">
  ${chap(6,'Questions')}
  <h2>${words('The brain is a prediction machine.')}</h2>
  <p class="mlede rv">It guesses what comes next and learns from the error. The surprises are where the learning is. These are the questions I can’t predict the answers to yet.</p>
 </div></div>
 <div class="mqs" data-shape="drift" style="height:${(Q.length+1)*62}vh"><div class="mqs-in">
  <p class="mono mqn">Prediction error <b>01</b> / ${pad(Q.length)}</p>
  <div class="mql">${Q.map((q,i)=>`<p class="mq" data-i="${i}">${q}</p>`).join('')}</div>
  <div class="mqd">${Q.map(()=>'<i></i>').join('')}</div>
 </div></div>
 <div class="mwrap mquiz">
  <p class="mono">Memory check</p>
  <h3>Was the word <em>sleep</em> on the list you memorized?</h3>
  <p class="mq-btns"><button type="button" data-a="1" data-cur="Yes">Yes, it was</button><button type="button" data-a="0" data-cur="No">No, it wasn’t</button></p>
  <p class="mq-out" aria-live="polite"></p>
  <p><a class="mchip" href="#/s/questions">All my open questions and untried ideas →</a></p>
 </div>
</section>

<section class="mc mwake" id="m-plasticity" data-shape="drift">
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
 const ctx=cv.getContext('2d');let w=0,h=0,dpr=1,mob=false,N=0,X,Y,VX,VY,TX,TY,SD,FL,shapes={},cur='name',T=0,mx=-999,my=-999,spot=null,fade=1,spike=-1,boxes={};
 const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
 function region(full){return full?{x:0,y:0,w,h}:mob?{x:w*.06,y:h*.09,w:w*.88,h:h*.3}:{x:w*.5,y:h*.16,w:w*.4,h:h*.7}}
 function sample(draw,full){const s=.5,c=document.createElement('canvas');c.width=Math.ceil(w*s);c.height=Math.ceil(h*s);const g=c.getContext('2d');g.scale(s,s);g.fillStyle=g.strokeStyle='#fff';const r=region(full);draw(g,r);
  const d=g.getImageData(0,0,c.width,c.height).data,pts=[],st=mob?2:1;for(let y=0;y<c.height;y+=st)for(let x=0;x<c.width;x+=st)if(d[(y*c.width+x)*4+3]>120)pts.push(x/s,y/s);
  const out=new Float32Array(N*2),n=pts.length/2;if(!n){for(let i=0;i<N;i++){out[i*2]=Math.random()*w;out[i*2+1]=Math.random()*h}return out}
  const idx=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.random()*(i+1)|0;[idx[i],idx[j]]=[idx[j],idx[i]]}
  for(let i=0;i<N;i++){const k=idx[i%n];out[i*2]=pts[k*2]+(Math.random()-.5)*2.2;out[i*2+1]=pts[k*2+1]+(Math.random()-.5)*2.2}boxes[draw.name]=r;return out}
 function scatter(){const o=new Float32Array(N*2);for(let i=0;i<N;i++){o[i*2]=Math.random()*w;o[i*2+1]=Math.random()*h}return o}
 const font=(g,px)=>g.font=`600 ${px}px Fraunces, Georgia, serif`;
 function name(g){g.textAlign='center';g.textBaseline='middle';const two=w<760;let px=two?Math.min(w*.21,136):Math.min(w*.108,180);g.font=`700 ${px}px Fraunces, Georgia, serif`;
  if(two){g.fillText('Shreeya',w/2,h*.36);g.fillText('Kurapati',w/2,h*.36+px*1.02)}else g.fillText('Shreeya Kurapati',w/2,h*.44)}
 function neuron(g,r){const R=rnd(7),cx=r.x+r.w*.2,cy=r.y+r.h*.5,s=Math.min(r.w/2.6,r.h/1.3)*.9;g.lineCap='round';
  const br=(x,y,a,l,d)=>{if(d<0||l<6)return;const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;g.lineWidth=Math.max(1.2,d*1.4);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+x2)/2+(R()-.5)*l*.3,(y+y2)/2+(R()-.5)*l*.3,x2,y2);g.stroke();br(x2,y2,a-.35-R()*.35,l*.68,d-1);br(x2,y2,a+.35+R()*.35,l*.68,d-1)};
  for(let i=0;i<6;i++)br(cx,cy,Math.PI*.55+i*Math.PI*.18+(R()-.5)*.2,s*.32,4);
  g.beginPath();g.arc(cx,cy,s*.13,0,7);g.fill();const ax=r.x+r.w*.86;g.lineWidth=2.5;g.beginPath();g.moveTo(cx,cy);g.lineTo(ax,cy);g.stroke();
  const L=ax-cx-s*.2,n=5;for(let i=0;i<n;i++){const x=cx+s*.2+L*(i/n)+L*.02,ww=L/n*.84;g.beginPath();g.roundRect?g.roundRect(x,cy-s*.045,ww,s*.09,s*.045):g.rect(x,cy-s*.045,ww,s*.09);g.fill()}
  for(let i=0;i<5;i++){const a=-.7+i*.35,x2=ax+Math.cos(a)*s*.22,y2=cy+Math.sin(a)*s*.22;g.lineWidth=1.6;g.beginPath();g.moveTo(ax,cy);g.lineTo(x2,y2);g.stroke();g.beginPath();g.arc(x2,y2,s*.025,0,7);g.fill()}}
 function kanizsa(g,r){const cx=r.x+r.w*.5,cy=r.y+r.h*.54,s=Math.min(r.w,r.h)*.42,rad=s*.24;
  const V=[0,1,2].map(i=>{const a=-Math.PI/2+i*2.094;return[cx+Math.cos(a)*s,cy+Math.sin(a)*s,a]});
  V.forEach(([x,y,a])=>{const back=a+Math.PI;g.beginPath();g.moveTo(x,y);g.arc(x,y,rad,back+.524,back-.524+6.283);g.closePath();g.fill()});
  g.lineWidth=2.2;const U=[0,1,2].map(i=>{const a=Math.PI/2+i*2.094;return[cx+Math.cos(a)*s*.92,cy+Math.sin(a)*s*.92]});
  U.forEach((p,i)=>[U[(i+1)%3],U[(i+2)%3]].forEach(q=>{g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0]+(q[0]-p[0])*.24,p[1]+(q[1]-p[1])*.24);g.stroke()}))}
 function brain(g,r){/* side view: cerebrum with folds, cerebellum, brainstem */const R=rnd(11),cx=r.x+r.w*.5,cy=r.y+r.h*.44,S=Math.min(r.w*.46,r.h*.62);g.lineCap=g.lineJoin='round';
  const out=[];for(let i=0;i<=120;i++){const t=i/120*Math.PI*2,bx=Math.cos(t),by=Math.sin(t);let rx=S,ry=S*.68;if(by>0){ry*=.78;if(bx>-.2&&bx<.55)ry*=.9}
   const bump=1+.035*Math.sin(t*11)+.02*Math.sin(t*23);out.push([cx+bx*rx*bump,cy+by*ry*bump-(by>0&&bx>.15&&bx<.7?S*.05:0)])}
  const path=()=>{g.beginPath();out.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()};
  g.lineWidth=3;path();g.stroke();g.save();path();g.clip();g.lineWidth=1.9;
  /* sulci: meandering curves */
  for(let k=0;k<26;k++){let x=cx+(R()-.5)*S*1.9,y=cy+(R()-.5)*S*1.2,a=R()*6.28;g.beginPath();g.moveTo(x,y);for(let j=0;j<22;j++){a+=(R()-.5)*1.3;x+=Math.cos(a)*S*.045;y+=Math.sin(a)*S*.045;g.lineTo(x,y)}g.stroke()}
  /* central and lateral fissures */
  g.lineWidth=2.6;g.beginPath();g.moveTo(cx+S*.05,cy-S*.66);g.bezierCurveTo(cx,cy-S*.3,cx-S*.12,cy-S*.1,cx-S*.08,cy+S*.18);g.stroke();
  g.beginPath();g.moveTo(cx-S*.55,cy+S*.22);g.bezierCurveTo(cx-S*.2,cy+S*.12,cx+S*.2,cy+S*.02,cx+S*.42,cy-S*.06);g.stroke();g.restore();
  /* cerebellum */
  const bx=cx+S*.55,by=cy+S*.52;g.lineWidth=2.4;g.beginPath();g.ellipse(bx,by,S*.3,S*.18,-.15,0,7);g.stroke();g.save();g.beginPath();g.ellipse(bx,by,S*.3,S*.18,-.15,0,7);g.clip();g.lineWidth=1.5;
  for(let i=-4;i<=4;i++){g.beginPath();g.moveTo(bx-S*.32,by+i*S*.04-S*.02);g.quadraticCurveTo(bx,by+i*S*.04+S*.04,bx+S*.32,by+i*S*.04-S*.06);g.stroke()}g.restore();
  /* brainstem */
  g.lineWidth=S*.1;g.beginPath();g.moveTo(cx+S*.22,cy+S*.38);g.quadraticCurveTo(cx+S*.3,cy+S*.65,cx+S*.26,cy+S*.92);g.stroke()}
 function quotes(g,r){g.textAlign='center';g.textBaseline='middle';font(g,Math.min(r.h*.95,r.w*.5));g.fillText('Aa',r.x+r.w/2,r.y+r.h*.55)}
 function question(g,r){g.textAlign='center';g.textBaseline='middle';font(g,Math.min(r.h*1.05,r.w*.9));g.fillText('?',r.x+r.w/2,r.y+r.h*.55)}
 function build(){const d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;dpr=d;cv.width=w*d;cv.height=h*d;mob=w<760;
  const n2=mob?1500:3200;if(n2!==N){N=n2;X=new Float32Array(N);Y=new Float32Array(N);VX=new Float32Array(N);VY=new Float32Array(N);TX=new Float32Array(N);TY=new Float32Array(N);SD=new Float32Array(N);FL=new Float32Array(N);
   for(let i=0;i<N;i++){X[i]=Math.random()*w;Y[i]=Math.random()*h;SD[i]=Math.random()}}
  shapes={name:sample(name,1),neuron:sample(neuron),kanizsa:sample(kanizsa),brain:sample(brain),quotes:sample(quotes),question:sample(question),drift:scatter(),attend:scatter()};set(cur,1)}
 function set(k,force){if(!shapes[k]||(k===cur&&!force))return;cur=k;const s=shapes[k];for(let i=0;i<N;i++){TX[i]=s[i*2];TY[i]=s[i*2+1];if(!force)VX[i]+=(Math.random()-.5)*6,VY[i]+=(Math.random()-.5)*6}
  if(still)for(let i=0;i<N;i++){X[i]=TX[i];Y[i]=TY[i]}}
 function step(){T+=.016;const loose=cur==='drift'||cur==='attend',k=loose?.004:.022,damp=loose?.94:.85,amp=loose?26:1.6,rr=mob?70:110;
  for(let i=0;i<N;i++){const s=SD[i],tx=TX[i]+Math.sin(T*(.3+s*.6)+s*40)*amp,ty=TY[i]+Math.cos(T*(.25+s*.5)+s*30)*amp;
   VX[i]=VX[i]*damp+(tx-X[i])*k;VY[i]=VY[i]*damp+(ty-Y[i])*k;
   const dx=X[i]-mx,dy=Y[i]-my,dd=dx*dx+dy*dy;if(dd<rr*rr&&cur!=='attend'){const d=Math.sqrt(dd)+.01,f=(1-d/rr)*2.4;VX[i]+=dx/d*f;VY[i]+=dy/d*f;FL[i]=Math.max(FL[i],.6)}
   X[i]+=VX[i];Y[i]+=VY[i];FL[i]*=.95}
  for(let j=0;j<(mob?2:4);j++)FL[Math.random()*N|0]=1}
 function draw(){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);if(fade<=0.01)return;ctx.globalCompositeOperation='lighter';
  const box=boxes.neuron,att=cur==='attend',sp=spot||{x:w/2,y:h/2},sr=(mob?w*.42:230);
  /* plexus among a subset */
  const M=mob?90:170,lk=(cur==='drift'||att)?1:cur==='name'?.1:.3,L=mob?90:120;ctx.lineWidth=.6;ctx.beginPath();
  for(let a=0;a<M;a++)for(let b=a+1;b<M;b++){const dx=X[a]-X[b],dy=Y[a]-Y[b];if(Math.abs(dx)<L&&Math.abs(dy)<L&&dx*dx+dy*dy<L*L){ctx.moveTo(X[a],Y[a]);ctx.lineTo(X[b],Y[b])}}
  ctx.strokeStyle=`rgba(135,155,136,${.16*lk*fade})`;ctx.stroke();
  const B=[[],[],[]];for(let i=0;i<N;i++){let lv=SD[i]<.1?2:SD[i]<.5?1:0,sz=1.1+SD[i]*1.3;
   if(att){const d=Math.hypot(X[i]-sp.x,Y[i]-sp.y);if(d>sr){lv=0;sz*=.8}else if(d<sr*.6)lv=Math.max(lv,1)}
   if(spike>=0&&cur==='neuron'&&box){const u=(X[i]-box.x)/box.w-spike;if(u>-.06&&u<.02){lv=2;sz+=2.2*(1+u/.06)}}
   if(FL[i]>.3){lv=2;sz+=FL[i]*1.6}B[lv].push(i,sz)}
  const st=[[`rgba(135,155,136,${(att?.28:.55)*fade})`],[`rgba(232,236,226,${.75*fade})`],[`rgba(222,196,128,${.95*fade})`]];
  B.forEach((l,j)=>{ctx.fillStyle=st[j][0];ctx.beginPath();for(let q=0;q<l.length;q+=2){const i=l[q],s=l[q+1];ctx.rect(X[i]-s/2,Y[i]-s/2,s,s)}ctx.fill()});ctx.globalCompositeOperation='source-over'}
 return{build,set,step,draw,ptr(x,y){mx=x;my=y},spot(p){spot=p},spike(v){spike=v},fade(v){fade=v},get cur(){return cur}}}

/* ---------- mount ---------- */
function mount(app){
 document.body.classList.add('mind');app.innerHTML=`<div class="mroot">${html()}</div>`;const root=app.firstElementChild,q=s=>root.querySelector(s),qa=s=>[...root.querySelectorAll(s)];
 const F=Field(q('.mfield'));F.build();let raf=0,alive=1,lastY=scrollY,vel=0,netStop=()=>{};
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>alive&&F.build());
 const onRs=()=>{F.build();sizeHS()};addEventListener('resize',onRs);
 let PX=innerWidth/2,PY=innerHeight/2;const onPm=e=>{F.ptr(e.clientX,e.clientY);if(fine&&e.pointerType==='mouse'){PX=e.clientX;PY=e.clientY;F.spot({x:PX,y:PY})}};
 const onPl=()=>F.ptr(-999,-999);addEventListener('pointermove',onPm,{passive:true});document.addEventListener('pointerleave',onPl);
 /* word reveals + counters + DRM + jumble */
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add('in');io.unobserve(t);
  if(t.dataset.n){const n=+t.dataset.n,t0=performance.now();const tick=now=>{const p=Math.min(1,(now-t0)/1300);t.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1&&alive)requestAnimationFrame(tick)};still?t.textContent=n:requestAnimationFrame(tick)}
  if(t.classList.contains('scr'))unjumble(t)}),{threshold:.35});
 qa('h2,.mdrm,[data-n],.scr').forEach(e=>still?e.classList.add('in'):io.observe(e));if(still)qa('.scr').forEach(e=>e.textContent=e.dataset.t);
 function unjumble(el){const tgt=el.dataset.t;let k=0;const it=setInterval(()=>{k++;const fixed=Math.floor(tgt.length*k/14);el.textContent=tgt.slice(0,fixed)+scramble(tgt.slice(fixed));if(k>=14||!alive){clearInterval(it);el.textContent=tgt}},70)}
 root.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.mcard');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--x',(e.clientX-r.left)+'px');c.style.setProperty('--y',(e.clientY-r.top)+'px')}},{passive:true});
 /* horizontal research track */
 const hs=q('.mhs'),track=q('.mtrack');let hsMax=0;
 function sizeHS(){if(still||innerWidth<760){hs.style.height='';hsMax=0;track.style.transform='';return}hsMax=Math.max(0,track.scrollWidth-innerWidth+64);hs.style.height=(hsMax+innerHeight)+'px'}sizeHS();
 /* attention */
 const lights=q('.mlights');lights.onclick=()=>{const on=root.classList.toggle('lit');lights.setAttribute('aria-pressed',on);lights.textContent=on?'Back to the spotlight':'Turn on the lights'};
 /* stroop */
 const COLS=[['RED','#e8776a'],['BLUE','#7fa6ec'],['GREEN','#83c992'],['YELLOW','#e3c66b']],sw=q('.mst-word'),sb=q('.mst-btns'),so=q('.mst-out'),sg=q('.mst-go');
 sb.innerHTML=COLS.map((c,i)=>`<button type="button" data-k="${i}" disabled><span class="mono">${i+1}</span>${c[0].toLowerCase()}</button>`).join('');
 let trials=[],ti=-1,t0=0,res=[];
 function next(){ti++;if(ti>=trials.length)return done();const[w,c]=trials[ti];sw.textContent=COLS[w][0];sw.style.color=COLS[c][1];sw.classList.remove('pop');void sw.offsetWidth;sw.classList.add('pop');so.textContent=`Round ${ti+1} of ${trials.length}`;t0=performance.now()}
 function answer(k){if(ti<0||ti>=trials.length)return;const[w,c]=trials[ti];res.push({rt:performance.now()-t0,ok:k===c,con:w===c});next()}
 function done(){sb.querySelectorAll('button').forEach(b=>b.disabled=true);const avg=a=>a.length?Math.round(a.reduce((s,x)=>s+x.rt,0)/a.length):0,okR=res.filter(r=>r.ok),A=avg(okR.filter(r=>r.con)),Bm=avg(okR.filter(r=>!r.con)),wrong=res.length-okR.length,gap=Bm-A;
  sw.textContent=gap>0?`+${gap} ms`:`${gap} ms`;sw.style.color='';so.innerHTML=`Matching ink: <b>${A} ms</b> · Clashing ink: <b>${Bm} ms</b>${wrong?` · ${wrong} slip${wrong>1?'s':''}`:''}<br>${gap>0?'That gap is the Stroop effect (Stroop, 1935). Reading runs automatically, so the word competes with the color and slows you down.':'No slowdown this time, which is unusual. Most people answer more slowly when the word and the ink clash, because reading runs automatically.'}`;sg.hidden=false;sg.textContent='Try again'}
 sg.onclick=()=>{trials=[];for(let i=0;i<10;i++){const w=Math.random()*4|0,c=i%2?w:(w+1+(Math.random()*3|0))%4;trials.push([w,c])}trials.sort(()=>Math.random()-.5);ti=-1;res=[];sg.hidden=true;sb.querySelectorAll('button').forEach(b=>b.disabled=false);next()};
 sb.onclick=e=>{const b=e.target.closest('button');if(b)answer(+b.dataset.k)};
 const onKey=e=>{if(ti>=0&&ti<trials.length&&/^[1-4]$/.test(e.key)){e.preventDefault();answer(+e.key-1)}};addEventListener('keydown',onKey);
 /* DRM quiz */
 q('.mq-btns').onclick=e=>{const b=e.target.closest('button');if(!b)return;qa('.mq-btns button').forEach(x=>x.classList.toggle('on',x===b));
  q('.mq-out').innerHTML=b.dataset.a==='1'?'<b>It wasn’t.</b> Look back: bed, rest, tired, dream, nap… but never <em>sleep</em>. Your brain filled it in from the theme. This is the Deese–Roediger–McDermott effect, and in their 1995 study people “remembered” the missing word about as often as words they had really seen.':'<b>Right, it wasn’t.</b> Most people say it was: every word on the list points at <em>sleep</em>, so the brain fills it in. This false memory is the Deese–Roediger–McDermott effect (Roediger and McDermott, 1995).'};
 /* plasticity network (the original homepage network) */
 if(typeof Net!=='undefined')netStop=Net.mount(q('#c'),q('#tip'),S,k=>{location.hash='#/s/'+k},q('#hud'));
 /* scroll-driven updates */
 const secs=qa('[data-shape]'),rail=qa('.mrail a'),chaps=CH.map(c=>q('#m-'+c[0])),prog=q('.mprog i'),eeg=q('.meeg canvas'),eg=eeg.getContext('2d'),eegL=q('.meeg span'),buf=new Array(180).fill(17);
 const spotEl=q('.mspot'),sense=q('.msense'),vmB=q('#mvm'),vmS=q('#mvs'),vmP=q('#mvp'),encs=qa('.enc'),mq=qa('.mq'),mqd=qa('.mqd i'),mqs=q('.mqs'),mqn=q('.mqn b'),wake=q('.mwake');let ph=0,lastCh=-1,lastQ=-1;
 const prog01=el=>{const r=el.getBoundingClientRect();return Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-innerHeight)))};
 function vm(p){/* resting → threshold → spike → undershoot → rest */if(p<.18)return[-70,'Resting'];if(p<.34)return[-70+(p-.18)/.16*15,'Depolarizing'];if(p<.44)return[-55+(p-.34)/.1*95,'Firing'];if(p<.6)return[40-(p-.44)/.16*120,'Repolarizing'];if(p<.8)return[-80+(p-.6)/.2*10,'Refractory'];return[-70,'Resting, ready again']}
 const vy=v=>45-(v+85)/130*40;let vmPath='';for(let i=0;i<=100;i++)vmPath+=(i?'L':'M')+(i*2)+' '+vy(vm(i/100)[0]).toFixed(1);
 function frame(){const y=scrollY;vel=vel*.9+Math.abs(y-lastY)*.1;lastY=y;const c=innerHeight/2;
  let k='name';for(const s of secs){const r=s.getBoundingClientRect();if(r.top<=c&&r.bottom>=c)k=s.dataset.shape}F.set(k);
  let ci=0;chaps.forEach((s,i)=>{if(s.getBoundingClientRect().top<=c)ci=i});if(ci!==lastCh){lastCh=ci;rail.forEach((a,i)=>a.classList.toggle('on',i===ci));root.dataset.ch=CH[ci][0]}
  const dh=document.documentElement.scrollHeight-innerHeight;prog.style.transform=`scaleX(${dh>0?y/dh:0})`;
  /* action potential */
  const sp=prog01(sense),[v,lab]=vm(sp);vmB.textContent=`${v<0?'−':'+'}${Math.abs(Math.round(v))} mV`;vmS.textContent=lab;sense.classList.toggle('fire',v>-20);
  const n=Math.round(sp*100);vmP.setAttribute('d',vmPath.split('L').slice(0,n+1).join('L'));F.spike(sp>.3&&sp<.95?(sp-.3)/.6*1.06:-1);
  /* research track */
  if(hsMax){const r=hs.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));track.style.transform=`translate3d(${-p*hsMax}px,0,0)`}
  /* attention spotlight on touch: follows the middle of the screen */
  if(!fine){PX=innerWidth/2;PY=innerHeight*.5;F.spot({x:PX,y:PY})}{const r=spotEl.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){spotEl.style.setProperty('--lx',(PX-r.left).toFixed(0)+'px');spotEl.style.setProperty('--ly',(PY-r.top).toFixed(0)+'px')}}
  /* encoding blur */
  if(!still)encs.forEach(e=>{const r=e.getBoundingClientRect(),d=Math.abs(r.top+r.height/2-innerHeight*.55)/innerHeight;const b=Math.max(0,d-.18)*16;e.style.filter=b>.2?`blur(${Math.min(9,b).toFixed(1)}px)`:'';e.style.opacity=Math.max(.15,1-Math.max(0,d-.2)*1.6)});
  /* questions */
  if(!still){const p=prog01(mqs),qi=Math.min(Q.length-1,Math.floor(p*Q.length*1.02));if(qi!==lastQ){lastQ=qi;mq.forEach((e,i)=>{e.classList.toggle('on',i===qi);e.classList.toggle('past',i<qi)});mqd.forEach((e,i)=>e.classList.toggle('on',i<=qi));mqn.textContent=pad(qi+1)}}
  /* waking up: the field fades and the page turns to paper */
  const wr=wake.getBoundingClientRect(),wp=Math.min(1,Math.max(0,(innerHeight*.7-wr.top)/(innerHeight*.45)));root.style.setProperty('--wake',wp.toFixed(3));F.fade(1-wp);document.body.classList.toggle('mwoke',wp>.55);
  /* EEG: faster scrolling, faster rhythm */
  const f=still?10:Math.min(44,9.5+vel*.55);ph+=f*.018;buf.shift();buf.push(17+(Math.sin(ph)*.75+Math.sin(ph*2.3+1)*.25)*(f<13?11:f<30?7:4.5)+(Math.random()-.5)*2.4);
  eg.clearRect(0,0,180,34);eg.strokeStyle=wp>.55?'#233B32':'#B7A477';eg.lineWidth=1.3;eg.beginPath();buf.forEach((v,i)=>i?eg.lineTo(i,v):eg.moveTo(i,v));eg.stroke();
  const band=f<13?`α ${f.toFixed(0)} Hz · resting`:f<30?`β ${f.toFixed(0)} Hz · focused`:`γ ${f.toFixed(0)} Hz · binding`;if(eegL.textContent!==band)eegL.textContent=band;
  if(!still){F.step();F.draw()}}
 if(still){frame();F.draw();const s=()=>{frame();F.draw()};addEventListener('scroll',s,{passive:true});var unStill=()=>removeEventListener('scroll',s)}
 else(function loop(){if(!alive)return;frame();raf=requestAnimationFrame(loop)})();
 rail.forEach(a=>a.onclick=e=>{e.preventDefault();const t=q(a.getAttribute('href'));t&&t.scrollIntoView({behavior:still?'auto':'smooth'})});
 q('.mdown').onclick=e=>{e.preventDefault();q('#m-sensation').scrollIntoView({behavior:still?'auto':'smooth'})};
 return()=>{alive=0;cancelAnimationFrame(raf);io.disconnect();netStop();removeEventListener('resize',onRs);removeEventListener('pointermove',onPm);document.removeEventListener('pointerleave',onPl);removeEventListener('keydown',onKey);unStill&&unStill();document.body.classList.remove('mind','mwoke')}}
return{mount}})();
