/* Homepage: "Inside a mind".
   A field of points (neurons) reshapes itself as you scroll, following the path a signal takes through a mind:
   signal → sensation → perception → attention → memory → language → prediction → plasticity.
   Each stage introduces one part of the site and most include a small cognitive-science demo.
   Layout rule: the moving graphic always sits in its own space (the right column on wide screens, a slot above
   the text on phones), so it never passes behind text. Chapter text is in html(); project data comes from content.js. */
const Mind=(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const CH=[['signal','Signal'],['sensation','Sensation'],['impression','First impression'],['perception','Perception'],['attention','Attention'],['memory','Memory'],['language','Language'],['prediction','Prediction'],['plasticity','Plasticity']];
const DRM=['bed','rest','awake','tired','dream','snooze','blanket','doze','slumber','nap','yawn','drowsy'];
const pad=i=>String(i).padStart(2,'0');
const words=t=>t.split(' ').map((w,i)=>`<span class="mw" style="--d:${i*45}ms"><span>${w}</span></span>`).join(' ');
const scramble=t=>t.replace(/[A-Za-z’']{4,}/g,w=>{const m=w.slice(1,-1).split('');for(let i=m.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[m[i],m[j]]=[m[j],m[i]]}return w[0]+m.join('')+w[w.length-1]});

const icon=Dots.icon;
const card=(p,i)=>`<a class="mcard" href="#/p/${p.id}" data-cur="Open">${icon(p.id)}<span class="mono">${pad(i+1)} · ${esc(p.meta[0])}</span><h3>${p.t}</h3><p>${p.d}</p><span class="mgo">Open the project <i>→</i></span></a>`;
const row=(p,ic,extra='')=>`<a class="mrow${extra}" href="${p.h||'#/p/'+p.id}" data-cur="Open">${icon(ic||p.id)}<div><span class="mono">${esc(p.k||p.meta[0])}</span><b${p.scr?` class="scr" data-t="${esc(p.t)}"`:''}>${p.scr?scramble(p.t):p.t}</b><p>${p.d}</p></div></a>`;

function html(){
 const R=P.filter(p=>p.s==='research'),C=P.filter(p=>p.s==='community'),B=P.filter(p=>p.s==='projects'),W=P.filter(p=>p.s==='writing');
 const chap=(i,t)=>`<p class="mk mono"><b>${pad(i)}</b> ${CH[i][1]}${t?` · <span>${t}</span>`:''}</p>`,fig='<div class="mfig" aria-hidden="true"></div>';
 return `
<canvas class="mfield" aria-hidden="true"></canvas>
<nav class="mrail" aria-label="Chapters">${CH.map((c,i)=>`<a href="#m-${c[0]}" data-i="${i}" data-cur="${c[1]}"><i></i><span>${pad(i)} ${c[1]}</span></a>`).join('')}</nav>

<section class="mc mhero" id="m-signal" data-shape="name">
 ${chap(0,'Neuroscience, AI, and biology')}
 <h1 class="sr">Shreeya Kurapati</h1>
 <p class="mtag">I do research, make websites, run a few student groups, and write.</p>
 <div class="mhfoot"><p class="mcap">My name up there is just a bunch of separate dots. You still read it as letters because your brain groups things that are close together. Psychologists call this the <b>law of proximity</b>. ${fine?'Try moving your mouse through it.':'Try touching it.'}</p>
 <a class="mdown" href="#m-sensation" data-cur="Follow"><span class="mono">Scroll down</span><i></i></a></div>
</section>

<section class="mc msense" id="m-sensation" data-shape="neuron">
 <div class="mstick"><div class="mtext">${fig}
  ${chap(1,'About me')}
  <h2>${words('Neurons talk in spikes')}</h2>
  <p class="mlede rv">I’m Shreeya, a high school sophomore at Khan Lab School in Mountain View. I’m interested in neuroscience, AI, and biology, and I spend most of my time on research, the groups I run, and writing.</p>
  <div class="mvm"><span class="mono">Membrane potential</span><b id="mvm">−70 mV</b><em class="mono" id="mvs">Resting</em><svg viewBox="0 0 200 50" preserveAspectRatio="none"><path class="base" d="M0 32H200"/><path id="mvp" d=""/></svg></div>
  <p class="mcap rv">As you scroll, a signal travels down this neuron. Once the voltage gets to about −55 mV, the neuron fires. It either fires completely or not at all.</p>
 </div></div>
</section>

<section class="mc msites" id="m-impression">
 <div class="mintro" data-shape="icon:websites"><div class="mtext">${fig}
  ${chap(2,'Websites')}
  <h2>${words('I make websites')}</h2>
  <p class="mlede rv">In one study, people rated how good a web page looked after seeing it for 50 milliseconds. Their ratings mostly matched the ones people gave after ten times longer (Lindgaard et al., 2006). You can try 50 milliseconds here.</p>
  ${Sites.flash()}
 </div></div>
 <div class="mwrap" data-shape="none">
  <h3>What I’ve made so far</h3>
  <p class="mlede rv">${SITES.length} websites for the groups I run, for school, and for myself.</p>
  ${Sites.grid()}
  <p><a class="mchip" href="#/p/websites">More about my websites →</a></p>
 </div>
</section>

<section class="mc" id="m-perception">
 <div class="mintro" data-shape="kanizsa"><div class="mtext">${fig}
  ${chap(3,'Research')}
  <h2>${words('Do you see a triangle?')}</h2>
  <p class="mlede rv">Most people see a white triangle in the shape ${innerWidth<760?'above':'next to this'}, but there isn’t one drawn. This is called the Kanizsa triangle. Your brain fills in the missing edges because that’s usually the right guess.</p>
  <p class="mlede rv">I like this illusion because it shows how much of seeing is guessing. Research is kind of like that too: you make a guess and then test whether it holds up.</p>
 </div></div>
 <div class="mhs" data-shape="none"><div class="mhs-in"><div class="mtrack">
  <div class="mcard mcard0"><span class="mono">${R.length} projects</span><h3>My research</h3><p>I’ve worked on blood cells and plasma, robot swarms, synthetic biology, bias in face recognition, the retina, computer vision, and how kids learn.</p><span class="mgo">${innerWidth<760?'Swipe':'Keep scrolling'} <i>→</i></span></div>
  ${R.map(card).join('')}
  <a class="mcard mcardz" href="#/s/research" data-cur="Open">${icon('more')}<span class="mono">All research</span><h3>See all my research, plus a chart of my talks and papers.</h3><span class="mgo">Go to Research <i>→</i></span></a>
 </div></div></div>
</section>

<section class="mc" id="m-attention" data-shape="eye">
 <div class="mwrap mhalf">${fig}
  ${chap(4,'Community')}
  <h2>${words('Where my attention goes')}</h2>
  <p class="mlede rv">You can only focus on a small part of what’s in front of you at one time. ${fine?'(The eye follows your mouse, if you want to test it.) ':''}These are the groups I spend most of my time on.</p>
  <div class="mlist">${C.map(p=>row(p)).join('')}${row({h:'#/s/community',k:'Everything',t:'All community work →',d:'Everything I’ve founded, run, or volunteered for.'},'more')}</div>
 </div>
</section>

<section class="mc" id="m-memory" data-shape="brain">
 <div class="mwrap mhalf">${fig}
  ${chap(5,'Projects')}
  <h2>${words('Memory fills in gaps')}</h2>
  <p class="mlede rv">When you remember something, your brain rebuilds it from pieces, and sometimes it adds things that were never there. Read the words below once. I’ll ask you about them later.</p>
  <div class="mdrm"><p class="mono">Remember these words</p><ul>${DRM.map((w,i)=>`<li style="--d:${i*110}ms">${w}</li>`).join('')}</ul></div>
  <h3>Things I’ve built and started</h3>
  <div class="mstats"><div><b data-n="25">0</b><span>active builders in AI4Makers</span></div><div><b data-n="19">0</b><span>AI4Makers projects started</span></div><div><b data-n="7">0</b><span>members in Synapse Sisters</span></div><div><b data-n="1">0</b><span>neuropsychiatrist from the UK hosted by Synapse Sisters</span></div></div>
  <div class="mlist">${[...B,P.find(p=>p.id==='synapse')].filter(Boolean).map(p=>row(p.id==='synapse'?{...p,k:'Founder · community'}:p)).join('')}</div>
 </div>
</section>

<section class="mc" id="m-language" data-shape="letters">
 <div class="mwrap mhalf">${fig}
  ${chap(6,'Writing')}
  <h2>${words('Try the Stroop test')}</h2>
  <p class="mlede rv">Click the color of the ink, not the word it spells. It’s harder than it sounds, because your brain reads the word automatically.</p>
  <div class="mstroop" role="group" aria-label="Stroop test">
   <div class="mst-word" aria-live="polite">Ready?</div>
   <div class="mst-btns"></div>
   <p class="mst-out">There are 10 rounds. You can use the buttons or the 1 to 4 keys.</p>
   <button class="mst-go" type="button" data-cur="Start">Start the test</button>
  </div>
  <p class="mcap rv">You can also read words with scrambled middle letters pretty easily, like <i class="mjumble">${scramble('reading without trouble')}</i>. The titles of my writing below start out scrambled.</p>
  <div class="mlist">${W.map(p=>row({...p,scr:1})).join('')}
   ${typeof BLOG!=='undefined'&&BLOG.length?row({h:'#/blog',k:'Blog',t:'Read the blog',d:BLOG.map(b=>b.t).join(', ')+'.',scr:1},'blog'):''}</div>
 </div>
</section>

<section class="mc mpred" id="m-prediction" data-shape="question">
 <div class="mintro"><div class="mtext">${fig}
  ${chap(7,'Questions')}
  <h2>${words('Questions I’m still thinking about')}</h2>
  <p class="mlede rv">Your brain is always predicting what will happen next, and it learns the most when it gets something wrong. These are questions where I don’t know the answer yet.</p>
 </div></div>
 <div class="mqs" style="--n:${Q.length}"><div class="mqs-in mtext">
  <p class="mono mqn">Question <b>01</b> / ${pad(Q.length)}</p>
  <div class="mql">${Q.map((q,i)=>`<p class="mq" data-i="${i}">${q}</p>`).join('')}</div>
  <div class="mqd">${Q.map(()=>'<i></i>').join('')}</div>
 </div></div>
 <div class="mwrap mhalf mquiz">
  <p class="mono">Memory check</p>
  <h3>Was <em>sleep</em> one of the words you read?</h3>
  <p class="mq-btns"><button type="button" data-a="1" data-cur="Yes">Yes, it was</button><button type="button" data-a="0" data-cur="No">No, it wasn’t</button></p>
  <p class="mq-out" aria-live="polite"></p>
  <p><a class="mchip" href="#/s/questions">All my questions and ideas →</a></p>
 </div>
</section>

<section class="mc mwake" id="m-plasticity" data-shape="none">
 <div class="mwrap">
  ${chap(8,'Explore the site')}
  <h2>${words('Neuroplasticity')}</h2>
  <p class="mlede rv">Connections between neurons get stronger when the neurons fire together, and weaker when they don’t get used. You can try it here. ${fine?'Drag':'Swipe'} across the neurons to fire them. If you fire the same ones in the same order a few times, the connections between them get thicker. The labeled neurons go to each section of my site.</p>
  <div class="mnet" id="plastic"></div>
  <div class="chips mends">${Object.keys(S).map(k=>`<a class="chip" href="#/s/${k}">${S[k].n}</a>`).join('')}<a class="chip" href="#/connectome">Connectome</a><a class="chip" href="#/notes">Lab notebook</a><a class="chip" href="#/resume">Resume</a><a class="chip" href="mailto:${CONTACT.email}">Email me</a></div>
 </div>
</section>`}

/* ---------- mount ---------- */
function mount(app){
 document.body.classList.add('mind');app.innerHTML=`<div class="mroot">${html()}</div>`;const root=app.firstElementChild,q=s=>root.querySelector(s),qa=s=>[...root.querySelectorAll(s)];
 const F=Dots.Field(q('.mfield'),{fixed:true,keys:['name','neuron','icon:websites','kanizsa','eye','brain','letters','question'],region:(w,h,mob)=>mob?{x:w*.08,y:h*.1,w:w*.84,h:h*.3}:{x:w*.54,y:h*.16,w:Math.min(w*.35,620),h:h*.7}}),HUD=Dots.Hud(root);F.build();let raf=0,alive=1,lastY=scrollY,vel=0,netStop=()=>{};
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
 const hs=q('.mhs'),track=q('.mtrack'),cards=qa('.mtrack .mcard');let hsMax=0;
 function sizeHS(){if(still||innerWidth<760){hs.style.height='';hsMax=0;track.style.transform='';return}hsMax=Math.max(0,track.scrollWidth-innerWidth+64);hs.style.height=(hsMax+innerHeight)+'px'}sizeHS();
 const mqs=q('.mqs');function sizeQS(){mqs.style.height=still?'':`${(Q.length+1)*(innerWidth<760?55:62)}vh`}sizeQS();
 /* stroop */
 const COLS=[['RED','#c2412f'],['BLUE','#2f62b8'],['GREEN','#2d8048'],['YELLOW','#c29411']],sw=q('.mst-word'),sb=q('.mst-btns'),so=q('.mst-out'),sg=q('.mst-go');
 sb.innerHTML=COLS.map((c,i)=>`<button type="button" data-k="${i}" disabled><span class="mono">${i+1}</span>${c[0].toLowerCase()}</button>`).join('');
 let trials=[],ti=-1,t0=0,res=[];
 function next(){ti++;if(ti>=trials.length)return done();const[w,c]=trials[ti];sw.textContent=COLS[w][0];sw.style.color=COLS[c][1];sw.classList.remove('pop');void sw.offsetWidth;sw.classList.add('pop');so.textContent=`Round ${ti+1} of ${trials.length}`;t0=performance.now()}
 function answer(k){if(ti<0||ti>=trials.length)return;const[w,c]=trials[ti];res.push({rt:performance.now()-t0,ok:k===c,con:w===c});next()}
 function done(){sb.querySelectorAll('button').forEach(b=>b.disabled=true);const avg=a=>a.length?Math.round(a.reduce((s,x)=>s+x.rt,0)/a.length):0,okR=res.filter(r=>r.ok),A=avg(okR.filter(r=>r.con)),Bm=avg(okR.filter(r=>!r.con)),wrong=res.length-okR.length,gap=Bm-A;
  sw.textContent=gap>0?`+${gap} ms`:'Done';sw.style.color='';so.innerHTML=`Ink matched the word: <b>${A} ms</b> · Ink didn’t match: <b>${Bm} ms</b>${wrong?` · ${wrong} wrong`:''}<br>${gap>0?`You were ${gap} ms slower when the ink and the word didn’t match. That’s the Stroop effect (Stroop, 1935).`:'You weren’t slower this time, which is pretty rare. Most people are slower when the ink and the word don’t match.'}`;sg.hidden=false;sg.textContent='Try again'}
 sg.onclick=()=>{trials=[];for(let i=0;i<10;i++){const w=Math.random()*4|0,c=i%2?w:(w+1+(Math.random()*3|0))%4;trials.push([w,c])}trials.sort(()=>Math.random()-.5);ti=-1;res=[];sg.hidden=true;sb.querySelectorAll('button').forEach(b=>b.disabled=false);next()};
 sb.onclick=e=>{const b=e.target.closest('button');if(b)answer(+b.dataset.k)};
 const onKey=e=>{if(ti>=0&&ti<trials.length&&/^[1-4]$/.test(e.key)){e.preventDefault();answer(+e.key-1)}};addEventListener('keydown',onKey);
 /* false-memory quiz */
 q('.mq-btns').onclick=e=>{const b=e.target.closest('button');if(!b)return;qa('.mq-btns button').forEach(x=>x.classList.toggle('on',x===b));
  q('.mq-out').innerHTML=b.dataset.a==='1'?'<b>It wasn’t on the list!</b> The words were bed, rest, tired, dream, nap, and so on, but never <em>sleep</em>. A lot of people remember seeing it because every other word is related to sleep. This is called the DRM effect (Roediger and McDermott, 1995).':'<b>Correct, it wasn’t on the list.</b> A lot of people think it was, because every other word is related to sleep. This is called the DRM effect (Roediger and McDermott, 1995).'};
 const flashStop=Sites.mount(root);
 /* the original homepage network */
 if(typeof Plastic!=='undefined')netStop=Plastic.mount(q('#plastic'));
 /* scroll-driven updates */
 const secs=qa('[data-shape]'),rail=qa('.mrail a'),chaps=CH.map(c=>q('#m-'+c[0])),hero=q('.mhero');
 const sense=q('.msense'),vmB=q('#mvm'),vmS=q('#mvs'),vmP=q('#mvp'),mq=qa('.mq'),mqd=qa('.mqd i'),mqn=q('.mqn b');let ph=0,lastCh=-1,lastQ=-1;
 const cl=v=>Math.min(1,Math.max(0,v)),prog01=el=>{const r=el.getBoundingClientRect();return cl(-r.top/Math.max(1,r.height-innerHeight))};
 function vm(p){if(p<.18)return[-70,'Resting'];if(p<.34)return[-70+(p-.18)/.16*15,'Depolarizing'];if(p<.44)return[-55+(p-.34)/.1*95,'Firing'];if(p<.6)return[40-(p-.44)/.16*120,'Repolarizing'];if(p<.8)return[-80+(p-.6)/.2*10,'Refractory'];return[-70,'Resting, ready again']}
 const vy=v=>45-(v+85)/130*40;let vmPath='';for(let i=0;i<=100;i++)vmPath+=(i?'L':'M')+(i*2)+' '+vy(vm(i/100)[0]).toFixed(1);
 function frame(){const y=scrollY,H=innerHeight,c=H/2,mob=F.mob;
  let act=null;for(const s of secs){const r=s.getBoundingClientRect();if(r.top<=c&&r.bottom>=c)act=s}
  const k=act?act.dataset.shape:'name';F.set(k);
  /* keep the graphic in its own space: the hero name scrolls with the hero; on phones each shape sits in its section's slot */
  let oy=0;if(k==='name')oy=hero.getBoundingClientRect().top-56;else if(mob&&act){const f=act.querySelector('.mfig');if(f)oy=f.getBoundingClientRect().top-F.region().y}F.offset(oy);
  let ci=0;chaps.forEach((s,i)=>{if(s.getBoundingClientRect().top<=c)ci=i});if(ci!==lastCh){lastCh=ci;rail.forEach((a,i)=>a.classList.toggle('on',i===ci))}
  /* action potential */
  let sp;if(mob){const f=sense.querySelector('.mfig').getBoundingClientRect();sp=cl((H*.5-f.top)/(H*.42))}else sp=prog01(sense);
  const[v,lab]=vm(sp);vmB.textContent=`${v<0?'−':'+'}${Math.abs(Math.round(v))} mV`;vmS.textContent=lab;sense.classList.toggle('fire',v>-20);
  vmP.setAttribute('d',vmPath.split('L').slice(0,Math.round(sp*100)+1).join('L'));F.spike(sp>.3&&sp<.95?(sp-.3)/.6*1.06:-1);
  if(hsMax){const r=hs.getBoundingClientRect(),p=cl(-r.top/(r.height-H));track.style.transform=`translate3d(${-p*hsMax}px,0,0)`;
   /* cards near the middle of the screen come forward, cards at the edges sit back */
   if(r.top<H&&r.bottom>0)cards.forEach(c=>{const b=c.getBoundingClientRect(),d=Math.min(1,Math.abs(b.left+b.width/2-innerWidth/2)/(innerWidth*.6));c.style.transform=`scale(${(1-d*.08).toFixed(3)})`;c.style.opacity=(1-d*.35).toFixed(3)})}
  if(!still){const p=prog01(mqs),qi=Math.min(Q.length-1,Math.floor(p*Q.length*1.02));if(qi!==lastQ){lastQ=qi;mq.forEach((e,i)=>{e.classList.toggle('on',i===qi);e.classList.toggle('past',i<qi)});mqd.forEach((e,i)=>e.classList.toggle('on',i<=qi));mqn.textContent=pad(qi+1)}}
  HUD.frame();
  F.step();F.draw()}
 let unStill=null;if(still){frame();const s=()=>frame();addEventListener('scroll',s,{passive:true});unStill=()=>removeEventListener('scroll',s)}
 else(function loop(){if(!alive)return;frame();raf=requestAnimationFrame(loop)})();
 rail.forEach(a=>a.onclick=e=>{e.preventDefault();const t=q(a.getAttribute('href'));t&&t.scrollIntoView({behavior:still?'auto':'smooth'})});
 q('.mdown').onclick=e=>{e.preventDefault();q('#m-sensation').scrollIntoView({behavior:still?'auto':'smooth'})};
 const unrev=Dots.reveal(root);
 return()=>{alive=0;cancelAnimationFrame(raf);io.disconnect();unrev();netStop();flashStop();removeEventListener('resize',onRs);removeEventListener('pointermove',onPm);document.removeEventListener('pointerleave',onPl);removeEventListener('keydown',onKey);HUD.remove();unStill&&unStill();document.body.classList.remove('mind')}}
return{mount}})();
