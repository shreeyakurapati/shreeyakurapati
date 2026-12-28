/* Websites I've made: the cards on the homepage and on #/p/websites, and the 50-millisecond test.
   To add a site, add a line to SITES in js/content.js. To give it a picture, add a drawing with the same id to ART. */
const Sites=(()=>{
const R=(x,y,w,h,f,r=3,o=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" opacity="${o}"/>`,C=(x,y,r,f,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" opacity="${o}"/>`,L=(d,s,w=2)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const many=(n,seed,f)=>{const r=rnd(seed);let o='';for(let i=0;i<n;i++)o+=f(r,i);return o};
const tree=(x,y,s,f)=>`<path d="M${x} ${y-s}l${s*.42} ${s*.8}h${-s*.84}z" fill="${f}"/>`+R(x-s*.05,y-s*.22,s*.1,s*.22,'#7a6838',0);
/* 320×180 drawings, one per site */
const ART={
 personal:()=>R(0,0,320,180,'#F3F1E8',0)+many(230,5,r=>{const a=r()*6.283,d=Math.sqrt(r());return C((160+Math.cos(a)*d*92).toFixed(1),(84+Math.sin(a)*d*50).toFixed(1),(1+r()*1.6).toFixed(1),r()<.2?'#a68a46':r()<.6?'#233B32':'#879B88')})+R(110,150,100,5,'#879B88'),
 forrest:()=>R(0,0,320,180,'#dfe7d6',0)+C(252,42,20,'#d9bd76')+`<path d="M0 128q80-34 160-10t160-14v76H0z" fill="#a9bda2"/>`+[[36,156,66],[84,164,84],[136,158,60],[226,160,78],[280,166,94]].map((t,i)=>tree(...t,i%2?'#2f4f43':'#476a58')).join('')+`<path d="M0 156h320v24H0z" fill="#233B32"/>`,
 synapse:()=>R(0,0,320,180,'#efe3e6',0)+L('M18 60q60-6 92 26M22 142q50-10 88-40M206 82q50-30 96-26M210 100q52 26 90 48','#8c5566',5)+C(124,92,28,'#8c5566')+C(196,92,22,'#b98391')+C(124,92,10,'#efe3e6')+many(9,3,r=>C(153+r()*20,78+r()*28,2.4,'#a68a46')),
 steam:()=>R(0,0,320,180,'#2c3444',0)+many(46,9,r=>C((r()*320).toFixed(1),(r()*130).toFixed(1),(.6+r()*1.3).toFixed(1),'#f3f1e8',.85))+C(246,48,24,'#f3e9cf')+C(256,42,21,'#2c3444')+L('M62 34l44 24','#f3f1e8',1.6)+`<path d="M160 146q-34-20-80-8v-46q46-10 80 10 34-20 80-10v46q-46-12-80 8z" fill="#f3f1e8"/>`+L('M160 102v44M96 108q26-3 48 6M96 122q26-3 48 6M224 108q-26-3-48 6M224 122q-26-3-48 6','#7d8596',1.8),
 clock:()=>R(0,0,320,180,'#eef3f2',0)+`<path d="M112 72h96l-12 62h-72z" fill="#5f9aa6"/>`+L('M100 28l22 112h76l22-112','#233B32',4)+L('M160 142v26','#5f9aa6',3)+[48,68,88,108].map(y=>L(`M226 ${y}h${y%40===8?16:10}`,'#a68a46',2)).join('')+L('M112 72q12-6 24 0t24 0 24 0 24 0','#8fc0c9',3),
 igem:()=>R(0,0,320,180,'#f5efe0',0)+C(160,90,66,'#fff')+C(160,90,66,'#cfe0ee',.6)+many(26,17,r=>{const a=r()*6.283,d=Math.sqrt(r())*50;return `<rect x="${(154+Math.cos(a)*d).toFixed(1)}" y="${(87+Math.sin(a)*d).toFixed(1)}" width="13" height="6" rx="3" fill="${r()<.65?'#2f62b8':'#a9bfd8'}" transform="rotate(${(r()*180).toFixed(0)} ${(160+Math.cos(a)*d).toFixed(1)} ${(90+Math.sin(a)*d).toFixed(1)})"/>`})+`<circle cx="160" cy="90" r="66" fill="none" stroke="#233B32" stroke-width="3"/>`,
 scam:()=>R(0,0,320,180,'#ece7d8',0)+R(122,18,76,146,'#233B32',12)+R(129,30,62,118,'#f9f8f3',5)+R(136,40,40,14,'#B8C5B5',6)+R(136,60,48,24,'#e7c7b8',6)+L('M160 65v8M160 78v.5','#a3442c',3)+R(136,92,34,12,'#B8C5B5',6)+L('M146 124l9 9 17-19','#a68a46',4)};
const art=id=>`<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${(ART[id]||ART.personal)()}</svg>`;
const card=s=>{const out=/^http/.test(s.url);return `<a class="site" href="${s.url}" data-cur="${out?'Visit':'Open'}"${out?' target="_blank" rel="noopener"':''}><span class="sbar"><i></i><i></i><i></i><span>${s.host}</span></span><span class="sart">${art(s.id)}</span><span class="sbody"><span class="mono">${s.k}</span><b>${s.t}</b><span class="sd">${s.d}</span><span class="sgo">${out?'Visit the site ↗':s.id==='personal'?'About me →':'About the project →'}</span></span></a>`};
const grid=()=>`<div class="sites">${SITES.map(card).join('')}</div>`;
/* the test: one picture appears for about 50 ms, then you pick which site it was */
const flash=()=>`<div class="sflash" role="group" aria-label="50 millisecond test"><div class="sf-scr"><p class="sf-msg" aria-live="polite">One of my websites will flash here.</p></div><div class="sf-btns"></div><button class="sf-go" type="button" data-cur="Start">Show me a site for 50 ms</button></div>`;
function mount(root){const box=root.querySelector('.sflash');if(!box)return()=>{};
 const scr=box.querySelector('.sf-scr'),msg=box.querySelector('.sf-msg'),btns=box.querySelector('.sf-btns'),go=box.querySelector('.sf-go');let tm=0,raf=0,last='';
 const pick=(a,n)=>[...a].map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).slice(0,n).map(x=>x[1]);
 go.onclick=()=>{const s=pick(SITES.filter(x=>x.id!==last),1)[0];last=s.id;go.disabled=true;btns.innerHTML='';msg.textContent='+';scr.classList.add('wait');
  tm=setTimeout(()=>{const d=document.createElement('div');d.className='sf-pic';d.innerHTML=art(s.id);
   raf=requestAnimationFrame(()=>{scr.appendChild(d);const t0=performance.now();
    (function off(){raf=requestAnimationFrame(t=>{if(t-t0<45)return off();d.remove();scr.classList.remove('wait');msg.textContent='Which one was it?';
     btns.innerHTML=pick([s,...pick(SITES.filter(x=>x!==s),2)],3).map(o=>`<button type="button" data-id="${o.id}">${o.t}</button>`).join('');btns.firstElementChild.focus({preventScroll:true})})})()})},900)};
 btns.onclick=e=>{const b=e.target.closest('button');if(!b)return;const s=SITES.find(x=>x.id===last),ok=b.dataset.id===last;scr.insertAdjacentHTML('beforeend',`<div class="sf-pic">${art(last)}</div>`);const p=scr.lastElementChild;
  btns.innerHTML=`<p>${ok?'<b>You got it.</b>':'<b>Not that one.</b>'} It was ${s.t}.</p>`;go.disabled=false;go.textContent='Try another one';go.focus({preventScroll:true});go.addEventListener('click',()=>p.remove(),{once:true})};
 return()=>{clearTimeout(tm);cancelAnimationFrame(raf)}}
return{grid,flash,mount}})();
