/* Scroll scenes, part 4: projects and writing. Schematics of the idea, not data. */
(()=>{const {el,txt,clamp,seg,ease,lerp,win,steps,mk,stage,GOLD,IV,EU,DK,at,lab,big,lay}=SCENES.h;
const FOG='#B8C5B5';

/* ---- AI4Makers ---- */
SCENES.add('ai4m',{title:'Scroll animation: how AI4Makers works',label:'App pieces assemble into a window, a six-step build loop turns, thirty student dots light up with twenty-five builders and nineteen projects, then three planned events appear on a timeline.',note:'Schematic of the idea',still:.5,step:steps(.22,.5,.76),
 caps:['Students in grades 6 to 12 turn their own ideas into working apps, websites, and games. No coding experience is required.','We teach a loop: specify, build, inspect the code, test, improve, and ship.','In its first two months of weekly meetings, the club reached more than 30 students. 25 became active builders and 19 projects were started.','Planned: a Prototype Fair in December, Demo Day in March, and a Buildathon with other schools in June. In November the club was selected for the KSN AI Fellowship.'],
 build(S,svg){const D=stage(S,svg),{g,dw,dh,wide}=D,cx=dw/2,cy=dh/2,r=mk(6);
  const g0=el('g',{},g),fw=wide?320:260,fh=wide?210:200,fx=cx-fw/2,fy=cy-fh/2-10;
  el('rect',{x:fx,y:fy,width:fw,height:fh,rx:10,fill:DK,stroke:IV,'stroke-width':2},g0);
  const parts=[[fx+14,fy+14,fw-28,26,GOLD],[fx+14,fy+54,(fw-42)/2,80,EU],[fx+28+(fw-42)/2,fy+54,(fw-42)/2,80,EU],[fx+14,fy+148,110,34,IV]].map(p=>({p,from:[r()<.5?-60:dw+60,r()*dh],e:el('rect',{width:p[2],height:p[3],rx:5,fill:p[4]},g0)}));
  lab(g0,'your own idea',cx,fy+fh+30,'middle');
  const g1=el('g',{opacity:0},g),LR=wide?105:100,steps_=['specify','build','inspect the code','test','improve','ship'],ln=[];
  el('circle',{cx,cy,r:LR,fill:'none',stroke:EU,'stroke-opacity':.5},g1);
  steps_.forEach((s,i)=>{const a=-1.57+i*1.047,x=cx+Math.cos(a)*LR,y=cy+Math.sin(a)*LR;el('circle',{cx:x,cy:y,r:9,fill:DK,stroke:IV,'stroke-width':2},g1);ln.push(lab(g1,s,x+Math.cos(a)*22,y+Math.sin(a)*22+4,Math.cos(a)>.3?'start':Math.cos(a)<-.3?'end':'middle'))});
  const orb=el('circle',{r:7,fill:GOLD},g1);
  const g2=el('g',{opacity:0},g),gc=wide?cx-150:cx,gcy=wide?cy:cy-70,dots=[],rings=[];
  for(let i=0;i<30;i++){const x=gc+((i%6)-2.5)*34,y=gcy+(Math.floor(i/6)-2)*34;dots.push(el('circle',{cx:x,cy:y,r:10,fill:IV,opacity:.8},g2));rings.push(el('circle',{cx:x,cy:y,r:15,fill:'none',stroke:GOLD,'stroke-width':2,opacity:0},g2))}
  const c1=wide?[cx+60,cy-50]:[cx-120,cy+110],cl=['30+ students','25 active builders','19 projects started'].map((s,i)=>big(g2,s,c1[0],c1[1]+i*34,'start'));
  const g3=el('g',{opacity:0},g),M=[];
  ['Prototype Fair, Dec 2026','Demo Day, Mar 2027','Buildathon, Jun 2027'].forEach((s,i)=>{const [x0,y]=lay(i,3,D,wide?150:150),x=wide?x0:cx-110;el('circle',{cx:x,cy:y,r:14,fill:'none',stroke:IV,'stroke-width':2,'stroke-dasharray':'4 4'},g3);lab(g3,s,wide?x:x+28,wide?y+40:y+4,wide?'middle':'start');M.push([x,y])});
  const [a1,b1]=[M[0],M[2]],tk=el('circle',{r:6,fill:GOLD},g3),fb=el('g',{opacity:0},g3);
  fb.setAttribute('transform',wide?'':'translate(0,-20)');el('circle',{cx,cy:wide?cy-130:cy-200,r:26,fill:GOLD},fb);lab(fb,'KSN AI Fellowship',cx,(wide?cy-130:cy-200)+46,'middle');lab(fb,'Nov 2026',cx,(wide?cy-130:cy-200)+62,'middle');
  return t=>{g0.setAttribute('opacity',win(t,-1,.25));g1.setAttribute('opacity',win(t,.2,.53));g2.setAttribute('opacity',win(t,.49,.79));g3.setAttribute('opacity',seg(t,.74,.82));
   parts.forEach((o,i)=>{const f=ease(seg(t,i*.03,.14+i*.03));at(o.e,{x:lerp(o.from[0],o.p[0],f),y:lerp(o.from[1],o.p[1],f)})});
   const a=-1.57+6.283*seg(t,.22,.52)*1.5;at(orb,{cx:cx+Math.cos(a)*LR,cy:cy+Math.sin(a)*LR});
   dots.forEach((d,i)=>{const s=ease(seg(t,.5+i*.003,.54+i*.003)),act=i<25?seg(t,.56,.64):0;at(d,{opacity:.25+.6*s,fill:act>.5?GOLD:IV});at(rings[i],{opacity:i<19?seg(t,.64,.72):0})});
   cl.forEach((e,i)=>e.setAttribute('opacity',seg(t,.52+i*.07,.56+i*.07)));
   const f=seg(t,.78,1);at(tk,{cx:lerp(a1[0],b1[0],f),cy:lerp(a1[1],b1[1],f)});fb.setAttribute('opacity',seg(t,.8,.88))}}});

/* ---- Business and startups ---- */
SCENES.add('bbay',{title:'Scroll animation: building a startup pitch',label:'A pitch slide, four blocks (concept, features, competitors, revenue) flying into place, then a Student Store counter where a CEO badge becomes a mentor badge.',note:'Schematic of the idea',still:.5,step:steps(.28,.62),
 caps:['In the Berkeley Haas BBAY program, students learn business fundamentals and work in teams on a startup pitch.','My team is working on its concept, feature list, competitor research, and revenue streams.','I was CEO of the school Student Store for a year, and now I mentor the people running it.'],
 build(S,svg){const D=stage(S,svg),{g,dw,dh,wide}=D,cx=dw/2,cy=dh/2,bw=wide?150:140,bh=wide?84:78;
  const g1=el('g',{},g),fw=bw*2+34,fh=bh*2+70;el('rect',{x:cx-fw/2,y:cy-fh/2,width:fw,height:fh,rx:10,fill:DK,stroke:IV,'stroke-width':2},g1);
  const tt=lab(g1,'startup pitch',cx-fw/2+14,cy-fh/2+26);
  const B=['concept','feature list','competitor research','revenue streams'].map((s,i)=>{const fx=cx-bw-4+(i%2)*(bw+8),fy=cy-fh/2+42+Math.floor(i/2)*(bh+8),from=[[-80,-40],[dw+80,-40],[-80,dh+40],[dw+80,dh+40]][i],e=el('g',{},g);
   el('rect',{width:bw,height:bh,rx:6,fill:i%2?IV:GOLD},e);const t2=txt(e,s,bw/2,bh/2+4,'scn-lb scn-dk','middle');return{e,fx,fy,from}});
  const g3=el('g',{opacity:0},g),aw=wide?300:240,ay=cy-70;
  for(let i=0;i<6;i++)el('path',{d:`M${cx-aw/2+i*aw/6},${ay} h${aw/6} l${i%2?-6:6},38 h${-aw/6} Z`,fill:i%2?GOLD:IV},g3);
  el('rect',{x:cx-aw/2+6,y:ay+38,width:aw-12,height:96,fill:DK,stroke:EU},g3);el('rect',{x:cx-aw/2-6,y:ay+112,width:aw+12,height:22,rx:3,fill:EU},g3);
  const pe=el('g',{transform:`translate(${cx},${ay+92})`},g3);el('circle',{cy:-30,r:13,fill:IV},pe);el('path',{d:'M-20,0 Q0,-36 20,0 Z',fill:IV},pe);
  const bd=el('g',{transform:`translate(${cx},${ay+72})`},g3),b1=lab(bd,'CEO',0,0,'middle'),b2=lab(bd,'mentor',0,0,'middle');b1.classList.add('scn-gd');b2.classList.add('scn-gd');
  lab(g3,'Student Store',cx,ay+158,'middle');
  return t=>{g1.setAttribute('opacity',win(t,-1,.66));g3.setAttribute('opacity',seg(t,.6,.7));
   B.forEach((o,i)=>{const f=ease(seg(t,.2+i*.035,.42+i*.035));o.e.setAttribute('transform',`translate(${lerp(o.from[0],o.fx,f).toFixed(1)},${lerp(o.from[1],o.fy,f).toFixed(1)})`);o.e.setAttribute('opacity',win(t,.18+i*.035,.66,.04))});
   const m=seg(t,.78,.9);b1.setAttribute('opacity',1-m);b2.setAttribute('opacity',m)}}});

/* ---- The Ruler's Game ---- */
SCENES.add('rulers',{title:'Scroll animation: a world ruled by AI',label:'A crowd of wandering dots is drawn into order by lines from a central eye, then a book cover for The Ruler’s Game appears.',note:'Schematic of the idea',still:.3,step:steps(.55),
 caps:['The Ruler’s Game is a dystopian story set in a world where AI rules.','I wrote it and published it myself as an ebook on Amazon.'],
 build(S,svg){const D=stage(S,svg),{g,dw,dh,wide}=D,cx=dw/2,r=mk(9),cols=wide?10:6,rows=wide?4:7,N=cols*rows,ey=wide?66:70;
  const g0=el('g',{},g),L=[],P=[];
  for(let i=0;i<N;i++)L.push(el('line',{stroke:GOLD,'stroke-opacity':0},g0));
  for(let i=0;i<N;i++){const c=i%cols,rw=Math.floor(i/cols),gx=cx+(c-(cols-1)/2)*(wide?46:50),gy=ey+(wide?110:110)+rw*(wide?44:46);P.push({gx,gy,wx:40+r()*(dw-80),wy:ey+100+r()*(dh-ey-130),ph:r()*6.28,e:el('circle',{r:6,fill:IV},g0)})}
  const eye=el('g',{transform:`translate(${cx},${ey})`},g0);el('circle',{r:34,fill:DK,stroke:GOLD,'stroke-width':2.5},eye);const ring=el('circle',{r:34,fill:'none',stroke:GOLD},eye);el('circle',{r:14,fill:GOLD},eye);el('circle',{r:5,fill:DK},eye);
  const g1=el('g',{opacity:0},g),bw=wide?160:150,bh=wide?226:212,bx=cx-bw/2,by=dh/2-bh/2+4;
  el('rect',{x:bx,y:by,width:bw,height:bh,rx:6,fill:DK,stroke:GOLD,'stroke-width':2.5},g1);el('circle',{cx,cy:by+58,r:20,fill:'none',stroke:GOLD,'stroke-width':2},g1);el('circle',{cx,cy:by+58,r:7,fill:GOLD},g1);
  txt(g1,'The Ruler’s',cx,by+130,'scn-ro scn-sm','middle');txt(g1,'Game',cx,by+154,'scn-ro scn-sm','middle');lab(g1,'ebook',cx,by+bh+26,'middle');
  return t=>{g0.setAttribute('opacity',1-seg(t,.5,.6));g1.setAttribute('opacity',seg(t,.54,.66));
   const c=ease(seg(t,.12,.5));P.forEach((o,i)=>{const wx=o.wx+Math.sin(t*24+o.ph)*7,wy=o.wy+Math.cos(t*20+o.ph)*7,x=lerp(wx,o.gx,c),y=lerp(wy,o.gy,c);at(o.e,{cx:x,cy:y});at(L[i],{x1:cx,y1:ey,x2:x,y2:y,'stroke-opacity':.5*seg(t,.1+i/N*.3,.14+i/N*.3)})});
   at(ring,{r:34+((t*8)%1)*40,opacity:1-((t*8)%1)})}}});

/* ---- The CETO Conspiracy ---- */
SCENES.add('ceto',{title:'Scroll animation: a class anthology',label:'Many story pages drift in from all sides and gather into a book titled The CETO Conspiracy.',note:'Schematic of the idea',still:.3,step:steps(.45),
 caps:['The CETO Conspiracy is a collection of stories my class wrote.','We published it together as an anthology on Amazon.'],
 build(S,svg){const D=stage(S,svg),{g,dw,dh,wide}=D,cx=dw/2,cy=dh/2,r=mk(14),pw=wide?64:60,ph=wide?84:80,N=20;
  const pages=[];for(let i=0;i<N;i++){const e=el('g',{},g);el('rect',{x:-pw/2,y:-ph/2,width:pw,height:ph,rx:3,fill:IV,stroke:EU},e);for(let k=0;k<4;k++)el('line',{x1:-pw/2+8,y1:-ph/2+14+k*13,x2:pw/2-8-(k%2)*10,y2:-ph/2+14+k*13,stroke:EU,'stroke-width':2},e);
   const a=r()*6.283,d=(wide?230:170)+r()*120;pages.push({e,sx:cx+Math.cos(a)*d*(wide?1.5:1),sy:cy+Math.sin(a)*d*(wide?.8:1.3),sr:(r()-.5)*160,ox:(r()-.5)*8,oy:(r()-.5)*8,or:(r()-.5)*8,ph:r()*6.28})}
  const bw=wide?180:170,bh=wide?250:236,bk=el('g',{opacity:0},g);el('rect',{x:cx-bw/2,y:cy-bh/2,width:bw,height:bh,rx:6,fill:DK,stroke:GOLD,'stroke-width':2.5},bk);
  txt(bk,'The CETO',cx,cy-10,'scn-ro scn-sm','middle');txt(bk,'Conspiracy',cx,cy+16,'scn-ro scn-sm','middle');el('line',{x1:cx-40,y1:cy+36,x2:cx+40,y2:cy+36,stroke:GOLD,'stroke-width':2},bk);
  const cap=lab(g,'class anthology, self-published on Amazon',cx,cy+bh/2+30,'middle');
  return t=>{const p=ease(seg(t,.04,.46));pages.forEach(o=>{const x=lerp(o.sx+Math.sin(t*14+o.ph)*8,cx+o.ox,p),y=lerp(o.sy+Math.cos(t*12+o.ph)*8,cy+o.oy,p);o.e.setAttribute('transform',`translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${lerp(o.sr,o.or,p).toFixed(1)}) scale(${lerp(1,bw/pw*.95,seg(t,.4,.5)).toFixed(3)},${lerp(1,bh/ph*.95,seg(t,.4,.5)).toFixed(3)})`);o.e.setAttribute('opacity',1-seg(t,.5,.58))});
   bk.setAttribute('opacity',seg(t,.5,.6));cap.setAttribute('opacity',seg(t,.62,.72))}}});

/* ---- The Last Guest ---- */
SCENES.add('lastguest',{title:'Scroll animation: a ship turned to stone',label:'A ship sails across moving waves toward the island of Scheria and turns to stone, then five da-DUM beats appear to show iambic pentameter.',note:'Schematic of the story and form',still:.5,step:steps(.34,.68),
 caps:['The Last Guest is Homeric fan fiction I wrote with Shanti. It retells what happens on the island of Scheria after Odysseus leaves, told from the Phaeacians’ side.','Poseidon turns one Phaeacian ship to stone, and the council has to decide whether to defend their hospitality or obey the god.','It is a four-book poem in iambic pentameter, using Homer’s devices: epithets, extended similes, stories within stories, and gods who shape what mortals do.'],
 build(S,svg){const D=stage(S,svg),{g,dw,dh,wide}=D,cx=dw/2,cy=dh/2,u=wide?1:.62,yb=cy+62;
  const sea=el('g',{},g),isl=el('g',{},sea),ix=cx+(wide?170:90);
  el('path',{d:`M${ix},${yb} L${ix+30*u},${yb-40} L${ix+80*u},${yb-72} L${ix+130*u},${yb-40} L${ix+170*u},${yb} Z`,fill:DK,stroke:EU,'stroke-width':2},isl);lab(isl,'Scheria',ix+(wide?60:40)*u,yb+(wide?-82:-82),'middle');
  const ship=el('g',{},sea),hull=el('polygon',{points:'-40,0 40,0 28,18 -28,18',fill:IV},ship),mast=el('line',{x1:0,y1:0,x2:0,y2:-54,stroke:IV,'stroke-width':3},ship),sail=el('polygon',{points:'3,-52 3,-8 34,-8',fill:IV},ship);
  const stn=lab(sea,'turned to stone',cx-40*u,yb-80,'middle');
  const wv=[0,1,2].map(k=>el('path',{fill:'none',stroke:EU,'stroke-width':2,opacity:.8-k*.2},sea));
  const mt=el('g',{opacity:0},g),M=[];for(let i=0;i<5;i++){const x=cx+(i-2)*(wide?72:58)-(wide?18:14),y=cy-(wide?10:0);M.push(el('circle',{cx:x,cy:y,r:4,fill:IV,opacity:0},mt),el('circle',{cx:x+(wide?34:28),cy:y,r:9,fill:GOLD,opacity:0},mt))}
  lab(mt,'da DUM  da DUM  da DUM  da DUM  da DUM',cx,cy+(wide?44:40),'middle');lab(mt,'five beats a line, four books',cx,cy+(wide?74:70),'middle');
  const lerpc=(a,b,t)=>a.map((v,i)=>Math.round(lerp(v,b[i],t)));
  return t=>{sea.setAttribute('opacity',1-.8*seg(t,.64,.72));mt.setAttribute('opacity',seg(t,.64,.7));
   const mv=ease(seg(t,0,.34)),x=lerp(cx-260*u,cx-40*u,mv),st=seg(t,.34,.46),bob=Math.sin(t*50)*4*(1-st);
   ship.setAttribute('transform',`translate(${x.toFixed(1)},${(yb-14+bob+st*8).toFixed(1)}) rotate(${(Math.sin(t*40)*3*(1-st)).toFixed(1)})`);
   const c=`rgb(${lerpc([243,241,232],[138,143,136],st).join(',')})`;[hull,sail].forEach(e=>e.setAttribute('fill',c));mast.setAttribute('stroke',c);stn.setAttribute('opacity',st);stn.setAttribute('x',x);
   wv.forEach((e,k)=>{let d='';for(let i=0;i<=40;i++){const px=20+i*(dw-40)/40;d+=(i?'L':'M')+px.toFixed(1)+','+(yb+6+k*14+Math.sin(px*.03+t*30+k*1.7)*(5+k)).toFixed(1)}e.setAttribute('d',d)});
   M.forEach((e,i)=>e.setAttribute('opacity',seg(t,.68+Math.floor(i/2)*.045,.72+Math.floor(i/2)*.045)))}}});

/* ---- Khranicle and the KLS literary journal ---- */
SCENES.add('journal',{title:'Scroll animation: editing a literary journal',label:'Lines of text fill a page while editing marks appear, then the page gives way to a journal cover marked first edition, December 2026.',note:'Schematic of the idea',still:.5,step:steps(.3,.62),
 caps:['I am the Managing Editor of the Khranicle.','I also co-founded the KLS literary journal.','The first edition comes out in December.'],
 build(S,svg){const D=stage(S,svg),{g,dw,dh,wide}=D,cx=dw/2,cy=dh/2,r=mk(12),np=wide?2:1,pw=wide?200:230,ph=wide?280:310,gap=wide?16:0;
  const pg=el('g',{},g),Ls=[],Ks=[];
  for(let p=0;p<np;p++){const x0=cx-(np*pw+(np-1)*gap)/2+p*(pw+gap),y0=cy-ph/2;el('rect',{x:x0,y:y0,width:pw,height:ph,rx:4,fill:DK,stroke:IV,'stroke-width':1.5},pg);
   for(let k=0;k<14;k++){const w=(pw-40)*(k%5==4?.6:1-r()*.2),ly=y0+28+k*17;Ls.push({k:p*14+k,w,e:el('line',{x1:x0+20,y1:ly,x2:x0+20,y2:ly,stroke:FOG,'stroke-width':3,'stroke-linecap':'round'},pg)});
    if(r()<.3){const m=el('path',{d:`M${x0+pw-18},${ly-5} l4,5 l8,-9`,fill:'none',stroke:GOLD,'stroke-width':2.5,opacity:0},pg);Ks.push({k:p*14+k,m,at:.18+r()*.14,x0})}}}
  lab(pg,'edit and typeset',cx,cy+ph/2+30,'middle');
  const cv=el('g',{opacity:0},g),bw=wide?190:180,bh=wide?262:250;el('rect',{x:cx-bw/2,y:cy-bh/2,width:bw,height:bh,rx:6,fill:DK,stroke:GOLD,'stroke-width':2.5},cv);
  txt(cv,'KLS',cx,cy-20,'scn-ro','middle').style.fontSize='36px';txt(cv,'Literary Journal',cx,cy+12,'scn-ro scn-sm','middle');el('line',{x1:cx-50,y1:cy+32,x2:cx+50,y2:cy+32,stroke:GOLD,'stroke-width':2},cv);
  const fe=lab(cv,'first edition, December 2026',cx,cy+bh/2+30,'middle');
  return t=>{pg.setAttribute('opacity',1-seg(t,.28,.4));cv.setAttribute('opacity',seg(t,.32,.44));fe.setAttribute('opacity',seg(t,.6,.7));
   Ls.forEach((o,i)=>{const f=seg(t,.02+i*.008,.06+i*.008),x1=+o.e.getAttribute('x1');o.e.setAttribute('x2',x1+o.w*f)});Ks.forEach(o=>o.m.setAttribute('opacity',seg(t,o.at,o.at+.03)))}}});
})();
