/* Scroll scenes, part 2: research projects. All are schematics of the idea, not data. */
(()=>{const {el,txt,clamp,seg,ease,lerp,win,steps,mk,stage,GOLD,IV,EU,DK}=SCENES.h;
const at=(e,o)=>{for(const k in o)e.setAttribute(k,o[k])},lab=(g,s,x,y,a)=>txt(g,s,x,y,'scn-lb',a),big=(g,s,x,y,a)=>txt(g,s,x,y,'scn-ro scn-sm',a);
const lay=(i,n,D,pad)=>D.wide?[pad+(D.dw-2*pad)*i/(n-1),D.dh/2]:[D.dw/2,pad+(D.dh-2*pad)*i/(n-1)];
const shade=v=>`rgb(${Math.round(22+v*221)},${Math.round(38+v*203)},${Math.round(31+v*201)})`;
const blob=(r,a,phi,n=64)=>{let d='';for(let i=0;i<n;i++){const th=i/n*6.2832,c=Math.cos(12*th+phi),rr=r*(1+a*Math.sign(c)*Math.pow(Math.abs(c),.55));d+=(i?'L':'M')+(Math.cos(th)*rr).toFixed(1)+','+(Math.sin(th)*rr).toFixed(1)}return d+'Z'};
const duck=(g,x,y,s)=>{const d=el('g',{transform:`translate(${x},${y}) scale(${s})`},g);
 el('ellipse',{rx:30,ry:20,fill:GOLD},d);el('circle',{cx:22,cy:-20,r:13,fill:GOLD},d);el('polygon',{points:'33,-22 47,-17 33,-13',fill:'#c98f4e'},d);
 el('circle',{cx:25,cy:-23,r:2.4,fill:DK},d);el('ellipse',{cx:-4,cy:3,rx:15,ry:8,fill:'#9b8a5a'},d);return d};
Object.assign(SCENES.h,{at,lab,big,lay,shade,blob,duck});
const BLUE='#6fa8dc';

/* ---- iGEM ---- */
SCENES.add('igem',{title:'Scroll animation: three years of iGEM',label:'A helix gives way to bacteria trapping microplastics, a tube that turns blue when it senses spoilage, and three year markers for 2025, 2026, and 2027.',note:'Schematic of the projects',still:.2,step:steps(.1,.5,.8),
 caps:['iGEM is a synthetic biology competition. Each year our team, KhanLab-BayArea, picks a problem and designs a solution with engineered biology.','2025, Rock the Plastics: bacteria make curli fibers that trap microplastics, then a mineral material grows around them so the plastic stays contained.','2026, The Cluck is Ticking: a biosensor that turns blue when it detects chemicals released by spoiling meat.','2027: I am team lead, handling expert outreach, the wiki, administration, and recruiting. Middle school workshops at BioCurious are planned for January.'],
 build(S,svg){const D=stage(S,svg),{g,dw,dh,wide}=D,cx=dw/2,cy=dh/2,u=wide?1:.78,r=mk(5);
  const gI=el('g',{},g),N=24,rung=[],h1=[],h2=[];
  for(let i=0;i<N;i++){rung.push(el('line',{stroke:EU,'stroke-opacity':.6},gI));h1.push(el('circle',{r:5,fill:GOLD},gI));h2.push(el('circle',{r:5,fill:IV},gI))}
  lab(gI,'engineered biology',cx,cy+100,'middle');
  const gA=el('g',{opacity:0},g),P=[],F=[],K=[];
  for(let i=0;i<14;i++){const a=r()*6.283,d0=(115+r()*85)*u,d1=(30+r()*26)*u;F.push(el('line',{stroke:GOLD,'stroke-opacity':.6,'stroke-width':1.5},gA));P.push({a,d0,d1,e:el('rect',{width:9,height:9,x:-4.5,y:-4.5,fill:'#9aa79a'},gA)})}
  const shell=el('circle',{cx,cy,r:70*u,fill:'none',stroke:IV,'stroke-width':5,opacity:0},gA);
  for(let i=0;i<5;i++){const a=i*1.257;K.push(el('rect',{x:-9,y:-4,width:18,height:8,rx:4,fill:GOLD,transform:`translate(${cx+Math.cos(a)*14},${cy+Math.sin(a)*14}) rotate(${a*57.3})`},gA))}
  lab(gA,'microplastics',cx,cy+(wide?150:140)*u,'middle');const l2=lab(gA,'curli fibers from bacteria',cx,cy-(wide?145:135)*u,'middle');
  const gB=el('g',{opacity:0},g),th=wide?170:150,tx=cx+(wide?60:0),ty=cy-th/2-10;
  const liq=el('rect',{x:tx-22,y:ty+th*.42,width:44,height:th*.58-4,rx:22,fill:EU,opacity:.5},gB);el('rect',{x:tx-26,y:ty,width:52,height:th,rx:26,fill:'none',stroke:IV,'stroke-width':2},gB);
  const Ch=[];for(let i=0;i<14;i++)Ch.push({y:ty+20+r()*(th-40),x0:tx-(wide?260:170)-r()*50,e:el('circle',{r:3.5,fill:GOLD},gB)});
  lab(gB,'chemicals from spoiling meat',wide?cx-250:cx,wide?cy+10:ty+th+34,wide?'start':'middle');lab(gB,'biosensor',tx,ty+th+(wide?26:54),'middle');
  const gC=el('g',{opacity:0},g),M=[];
  for(let i=0;i<3;i++){const [x,y]=lay(i,3,D,wide?190:110),m=el('g',{transform:`translate(${x},${y})`,opacity:0},gC);
   el('circle',{r:34,fill:i<2?GOLD:'none',stroke:i<2?GOLD:IV,'stroke-width':2,'stroke-dasharray':i<2?'':'5 5'},m);
   if(i<2)txt(m,'Gold',0,5,'scn-lb scn-dk','middle');lab(m,['2025','2026','2027 team lead'][i],wide?0:62,wide?58:5,wide?'middle':'start');M.push(m)}
  return t=>{
   gI.setAttribute('opacity',win(t,-1,.12));gA.setAttribute('opacity',win(t,.08,.52));gB.setAttribute('opacity',win(t,.48,.82));gC.setAttribute('opacity',win(t,.78,2));
   for(let i=0;i<N;i++){const x=cx-170*u+i*340*u/(N-1),ph=i*.5+t*14,y1=cy+Math.sin(ph)*46,y2=cy-Math.sin(ph)*46;at(h1[i],{cx:x,cy:y1});at(h2[i],{cx:x,cy:y2});at(rung[i],{x1:x,y1,x2:x,y2})}
   const p=seg(t,.12,.46),q=ease(seg(p,0,.8));
   P.forEach((o,i)=>{const d=lerp(o.d0,o.d1,q),x=cx+Math.cos(o.a)*d,y=cy+Math.sin(o.a)*d;o.e.setAttribute('transform',`translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${o.a*57+q*90})`);at(F[i],{x1:cx,y1:cy,x2:x,y2:y,opacity:q>.02?1:0})});
   at(shell,{opacity:seg(p,.75,1)});l2.setAttribute('opacity',q>.3?1:0);
   const q2=seg(t,.52,.78);at(liq,{fill:q2>0?BLUE:EU,opacity:lerp(.45,.95,q2)});
   Ch.forEach((o,i)=>{const f=seg(q2,i/14*.6,i/14*.6+.4);at(o.e,{cx:lerp(o.x0,tx,f),cy:o.y,opacity:f>0&&f<1?1:0})});
   M.forEach((m,i)=>m.setAttribute('opacity',seg(t,.8+i*.05,.85+i*.05)))}}});

/* ---- AI and racial bias ---- */
SCENES.add('sra',{title:'Scroll animation: a literature review on AI and racial bias',label:'Two systems, AI face recognition and the human brain, then sixty source cards that gather into a ten-page review.',note:'Schematic of the project',still:.5,step:steps(.2,.65),
 caps:['My question: to what extent do the mechanisms behind AI face recognition mirror the brain processes that produce racial bias in human face recognition?','I read more than sixty sources across computer vision, cognitive neuroscience, and related fields.','Then I wrote a ten-page literature review. I was one of 30 students chosen from about 600 applicants.'],
 build(S,svg){const D=stage(S,svg),{g,dw,dh,wide}=D,cx=dw/2,cy=dh/2,r=mk(11);
  const g0=el('g',{},g),A=wide?[cx-200,cy]:[cx,cy-130],B=wide?[cx+200,cy]:[cx,cy+130];
  for(let l=0;l<2;l++)for(let k=0;k<3;k++)for(let m=0;m<3;m++)el('line',{x1:A[0]+(l-1)*46,y1:A[1]+(k-1)*34,x2:A[0]+l*46,y2:A[1]+(m-1)*34,stroke:EU,'stroke-opacity':.55},g0);
  for(let l=0;l<3;l++)for(let k=0;k<3;k++)el('circle',{cx:A[0]+(l-1)*46,cy:A[1]+(k-1)*34,r:6,fill:GOLD},g0);
  el('path',{d:blob(62,.05,1,40),transform:`translate(${B[0]},${B[1]})`,fill:'none',stroke:EU,'stroke-width':2},g0);
  const bn=[];for(let i=0;i<8;i++)bn.push([B[0]+(r()-.5)*70,B[1]+(r()-.5)*50]);
  bn.forEach((p,i)=>{el('line',{x1:p[0],y1:p[1],x2:bn[(i+3)%8][0],y2:bn[(i+3)%8][1],stroke:EU,'stroke-opacity':.55},g0);el('circle',{cx:p[0],cy:p[1],r:5,fill:IV},g0)});
  lab(g0,'AI face recognition',A[0],A[1]+(wide?72:68),'middle');lab(g0,'Human brain',B[0],B[1]+(wide?84:84),'middle');
  el('line',{x1:wide?A[0]+90:cx,y1:wide?cy:A[1]+90,x2:wide?B[0]-90:cx,y2:wide?cy:B[1]-90,stroke:GOLD,'stroke-dasharray':'4 6'},g0);
  const q=txt(g0,'?',cx,cy+14,'scn-ro scn-gd','middle');q.style.fontSize='44px';
  const cols=wide?12:6,gx=wide?48:52,gy=wide?34:36,C=[],kinds=[GOLD,'#B8C5B5',IV];
  for(let i=0;i<60;i++){const c=i%cols,rw=Math.floor(i/cols),gxp=cx+(c-(cols-1)/2)*gx,gyp=cy+(rw-(60/cols-1)/2)*gy+8,from=r()<.5?[-30,r()*dh]:[dw+30,r()*dh];
   C.push({gxp,gyp,from,e:el('rect',{width:gx*.78,height:gy*.66,x:-gx*.39,y:-gy*.33,rx:2,fill:kinds[i%3],opacity:0},g)})}
  const cnt=big(g,'',cx,34,'middle'),leg=lab(g,'computer vision · cognitive neuroscience · related fields',cx,dh-14,'middle');
  const stack=el('g',{opacity:0},g);for(let i=9;i>=0;i--){const p=el('g',{transform:`translate(${cx-45+i*3},${cy-60-i*3})`},stack);el('rect',{width:90,height:120,rx:3,fill:IV,stroke:EU},p);if(i==0)for(let k=0;k<7;k++)el('line',{x1:10,y1:18+k*14,x2:80-(k%3)*12,y2:18+k*14,stroke:EU,'stroke-width':2},p)}
  const sl=lab(stack,'10-page literature review',cx,cy+100,'middle');
  return t=>{g0.setAttribute('opacity',win(t,-1,.2));
   C.forEach((o,i)=>{const s0=.18+i*.0055,f=ease(seg(t,s0,s0+.08)),p2=ease(seg(t,.62,.8));
    const x=lerp(lerp(o.from[0],o.gxp,f),cx,p2),y=lerp(lerp(o.from[1],o.gyp,f),cy,p2);
    at(o.e,{transform:`translate(${x.toFixed(1)},${y.toFixed(1)})`,opacity:Math.min(seg(t,s0,s0+.02),1-seg(p2,.75,1))})});
   const n=Math.floor(60*seg(t,.2,.5)),k=t>=.5?'60+':n;cnt.textContent=t>.2&&t<.66?k+' sources':'';
   leg.setAttribute('opacity',win(t,.2,.66));stack.setAttribute('opacity',seg(t,.7,.82))}}});

/* ---- Retina modeling ---- */
SCENES.add('retina',{title:'Scroll animation: an autoencoder and the retina',label:'An image patch is compressed and rebuilt by a neural network, then its learned filters are set beside a retina with a question mark between them.',note:'Schematic, not the actual model',still:.2,step:steps(.35,.7),
 caps:['An autoencoder is a neural network that learns to compress and rebuild small image patches, 32×32 pixels in this project.','After training, the filters the network learned can be examined and compared with how the retina is thought to encode images.','A model that resembles the retina is not evidence that the retina works the same way, so the questions I can test are narrow.'],
 build(S,svg){const D=stage(S,svg),{g,dw,dh,wide}=D,pos=i=>lay(i,5,D,wide?90:84),r=mk(3),rot=wide?0:90;
  const chain=el('g',{},g),pat=(a,b)=>clamp(.5+.5*Math.sin(b*.95+a*.45)),mkp=(i)=>{const [x,y]=pos(i),p=el('g',{transform:`translate(${x},${y})`},chain),cs=[];for(let a=0;a<8;a++)for(let b=0;b<8;b++)cs.push(el('rect',{x:(b-4)*7,y:(a-4)*7,width:7.2,height:7.2,fill:shade(pat(a,b))},p));return cs};
  const inp=mkp(0),out=mkp(4),noise=out.map(()=>r());inp.forEach((c,k)=>c.setAttribute('fill',shade(pat(Math.floor(k/8),k%8))));
  [[1,'-26,-48 26,-22 26,22 -26,48'],[3,'26,-48 -26,-22 -26,22 26,48']].forEach(([i,pts])=>{const [x,y]=pos(i);el('polygon',{points:pts,fill:DK,stroke:EU,'stroke-width':1.5,transform:`translate(${x},${y}) rotate(${rot})`},chain)});
  const [kx,ky]=pos(2);for(let k=0;k<3;k++)el('rect',{x:-6,y:-6,width:12,height:12,fill:GOLD,transform:`translate(${kx},${ky}) rotate(${rot}) translate(0,${(k-1)*17})`},chain);
  ['patch','encoder','code','decoder','rebuilt'].forEach((s,i)=>{const [x,y]=pos(i);lab(chain,s,x+(wide?0:62),y+(wide?60:4),wide?'middle':'start')});
  const sig=[0,1,2].map(()=>el('circle',{r:3.5,fill:GOLD},chain));
  const g1=el('g',{opacity:0},g),[fx,fy]=pos(1.2),[rx,ry]=pos(3.3);
  for(let a=0;a<3;a++)for(let b=0;b<3;b++){const k=a*3+b,t0=el('g',{transform:`translate(${fx+(b-1)*38},${fy+(a-1)*38})`},g1);el('rect',{x:-16,y:-16,width:32,height:32,fill:DK,stroke:EU},t0);
   for(let m=-1;m<=1;m++)el('line',{x1:-13,y1:m*8,x2:13,y2:m*8,stroke:IV,'stroke-width':2.5,transform:`rotate(${k*20})`},t0)}
  lab(g1,'learned filters',fx,fy+(wide?78:80),'middle');
  const rg=el('g',{transform:`translate(${rx},${ry})`},g1);el('circle',{r:40,fill:'none',stroke:EU,'stroke-width':2},rg);el('circle',{r:27,fill:'none',stroke:EU,'stroke-opacity':.6},rg);el('circle',{r:12,fill:GOLD,opacity:.9},rg);lab(g1,'retina',rx,ry+62,'middle');
  const cl=el('line',{x1:fx+(wide?64:0),y1:fy+(wide?0:64),x2:rx-(wide?48:0),y2:ry-(wide?0:48),stroke:GOLD,'stroke-dasharray':'4 6'},g1),qm=txt(g1,'?',(fx+rx)/2+(wide?0:26),(fy+ry)/2+(wide?-10:8),'scn-ro scn-gd','middle');qm.style.fontSize='40px';
  return t=>{chain.setAttribute('opacity',win(t,-1,.36,.06));g1.setAttribute('opacity',win(t,.32,2,.06));qm.setAttribute('opacity',seg(t,.68,.76));
   const na=lerp(1,.08,ease(seg(t,.02,.3)));out.forEach((c,k)=>c.setAttribute('fill',shade(clamp(pat(Math.floor(k/8),k%8)+(noise[k]-.5)*2*na))));
   sig.forEach((s,k)=>{const f=((t*7+k/3)%1)*4,i0=Math.min(3,Math.floor(f)),a=pos(i0),b=pos(i0+1),e=f-i0;at(s,{cx:lerp(a[0],b[0],e),cy:lerp(a[1],b[1],e)})})}}});

/* ---- Computer vision with ASDRP ---- */
SCENES.add('vision',{title:'Scroll animation: from blood cell image analysis to computer vision',label:'A field of cells is outlined and labeled by a sweeping line, then a sliding window scans it to suggest a machine learning approach.',note:'Schematic of the idea',still:.5,step:steps(.25,.62),
 caps:['This project builds on the blood cell image analysis I did in the plasma research.','In that work, a program outlines each cell and labels its edge as near-circular or jagged, so every condition is measured the same way.','Now I am starting a computer vision project with ASDRP and leading the student team, using machine learning methods. The goal is something concrete enough to present at a conference.'],
 build(S,svg){const D=stage(S,svg),{g,dw,dh,wide}=D,r=mk(21),W0=wide?520:340,H0=wide?300:380,x0=(dw-W0)/2,y0=(dh-H0)/2+12,R=wide?24:22,rows=3;
  el('rect',{x:x0,y:y0,width:W0,height:H0,rx:8,fill:'#1c3027',stroke:EU},g);
  const pts=[];for(let k=0;k<400&&pts.length<(wide?12:8);k++){const x=x0+R+8+r()*(W0-2*R-16),y=y0+R+8+r()*(H0-2*R-16);if(pts.every(p=>Math.hypot(p[0]-x,p[1]-y)>R*3.2))pts.push([x,y])}
  const cells=pts.map((p,i)=>{const jag=i%2,d=blob(R,jag?.22:.03,r()*6),cg=el('g',{transform:`translate(${p[0].toFixed(1)},${p[1].toFixed(1)})`},g);
   el('path',{d,fill:'#a94f4b',opacity:.75},cg);const ol=el('path',{d,fill:'none',stroke:GOLD,'stroke-width':2,opacity:0},cg),bx=el('rect',{x:-R-7,y:-R-7,width:2*R+14,height:2*R+14,fill:'none',stroke:IV,'stroke-width':1.5,rx:3,opacity:0},cg),lb=lab(cg,jag?'jagged':'near-circular',0,R+(wide?22:20),'middle');lb.setAttribute('opacity',0);
   const ri=Math.min(rows-1,Math.floor((p[1]-y0)/(H0/rows))),fx=(p[0]-x0)/W0;return{x:p[0],ol,bx,lb,kc:ri+(ri%2?1-fx:fx)}});
  const sw=el('line',{y1:y0,y2:y0+H0,stroke:GOLD,'stroke-width':2,opacity:0},g),win_=el('rect',{width:76,height:76,fill:GOLD,'fill-opacity':.14,stroke:GOLD,'stroke-width':2,opacity:0},g);
  const t1=lab(g,'image analysis: outline each cell, label its edge',x0,y0-12),t2=lab(g,'machine learning: a window scans the image',x0,y0-12);
  return t=>{const sx=lerp(x0,x0+W0,seg(t,.28,.58)),u=seg(t,.66,.96);
   at(sw,{x1:sx,x2:sx,opacity:win(t,.25,.62)});t1.setAttribute('opacity',win(t,.2,.62));t2.setAttribute('opacity',seg(t,.62,.7));
   const row=Math.min(rows-1,Math.floor(u*rows)),f=(u*rows)%1,dir=row%2?1-f:f;at(win_,{x:x0+dir*(W0-76),y:y0+row*(H0-76)/(rows-1),opacity:u>0&&u<1?1:0});
   cells.forEach(c=>{const o=clamp((sx-c.x)/14),post=1-.7*seg(t,.64,.7);at(c.ol,{opacity:o*post});at(c.lb,{opacity:o*post});at(c.bx,{opacity:clamp((u*rows-c.kc)*5)*seg(t,.66,.7)})})}}});

/* ---- RubberDuck AI ---- */
SCENES.add('rubberduck',{title:'Scroll animation: how children learn at different paces',label:'A duck beside a tapped screen for user-testing, then learning curves rising at different paces, then boxes for planned experiments leading to a possible paper.',note:'Schematic of the idea, not data',still:.5,step:steps(.28,.68),
 caps:['I am interning with RubberDuck AI. The work combines user-testing with reading about how children perceive things and learn.','Children learn at different paces. The research is about how fast they learn when they are being taught.','Next, I will design experiments on how children learn at different paces. If they go well, they could become a paper.'],
 build(S,svg){const D=stage(S,svg),{g,dw,dh,wide}=D,cx=dw/2,cy=dh/2,u=wide?1:.78;
  const g0=el('g',{},g),sx=cx+(wide?30:0),sy=cy-(wide?30:50);
  el('rect',{x:sx-80,y:sy-55,width:160,height:110,rx:10,fill:DK,stroke:IV,'stroke-width':2},g0);for(let i=0;i<3;i++)el('rect',{x:sx-60,y:sy-38+i*26,width:i==1?90:120,height:14,rx:3,fill:EU,opacity:.6},g0);
  const rip=el('circle',{cx:sx+20,cy:sy+8,fill:'none',stroke:GOLD,'stroke-width':2},g0);duck(g0,wide?sx-170:sx-30,wide?sy+40:sy+130,1);lab(g0,'user-testing',sx,sy+(wide?86:90),'middle');
  const g1=el('g',{opacity:0},g),ox=cx-170*u,oy=cy+90,AW=340*u,AH=200;
  el('line',{x1:ox,y1:oy,x2:ox+AW,y2:oy,stroke:EU},g1);el('line',{x1:ox,y1:oy,x2:ox,y2:oy-AH,stroke:EU},g1);lab(g1,'time spent being taught',ox+AW/2,oy+24,'middle');lab(g1,'learned',ox+4,oy-AH-8);
  const K=[.7,1.1,1.7,2.6,4],cols=[GOLD,IV,'#B8C5B5',GOLD,IV],cv=K.map((k,i)=>el('path',{fill:'none',stroke:cols[i],'stroke-width':2.5,opacity:i%2?.85:1},g1));
  const g2=el('g',{opacity:0},g);
  for(let i=0;i<3;i++){const [x,y]=wide?[cx-190+i*70,cy-150]:[cx-70+i*70,cy-200],b=el('g',{transform:`translate(${x},${y})`},g2);el('rect',{x:-28,y:-18,width:56,height:36,rx:5,fill:DK,stroke:GOLD},b);lab(b,'test '+(i+1),0,4,'middle')}
  const pg=el('g',{transform:`translate(${wide?cx+170:cx+120},${wide?cy-132:cy-190})`},g2);el('path',{d:'M-24,-32 H10 L24,-18 V32 H-24 Z',fill:'none',stroke:IV,'stroke-dasharray':'4 4','stroke-width':2},pg);lab(pg,'a paper?',0,52,'middle');
  return t=>{g0.setAttribute('opacity',win(t,-1,.3));g1.setAttribute('opacity',win(t,.26,2));g2.setAttribute('opacity',seg(t,.66,.76));
   at(rip,{r:((t*10)%1)*30,opacity:1-((t*10)%1)});const p=ease(seg(t,.3,.64));
   cv.forEach((e,i)=>{let d='';const n=Math.max(2,Math.round(40*p));for(let j=0;j<n;j++){const x=j/39,y=1-Math.exp(-K[i]*x*1.6);d+=(j?'L':'M')+(ox+x*AW).toFixed(1)+','+(oy-y*AH*.95).toFixed(1)}e.setAttribute('d',d)})}}});
})();
