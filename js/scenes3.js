/* Scroll scenes, part 3: community projects. Schematics of the idea, not data. */
(()=>{const {el,txt,clamp,seg,ease,lerp,win,steps,mk,stage,GOLD,IV,EU,DK,at,lab,big,lay}=SCENES.h;
const FOG='#B8C5B5';

/* ---- ForREST ---- */
SCENES.add('forrest',{title:'Scroll animation: how a ForREST workshop works',label:'A climb from 8th to 9th grade under pressure, then a workshop bar split into explanation and activities, then four teams around a center.',note:'Schematic of the idea',still:.5,step:steps(.3,.68),
 caps:['Many students go through high school under heavy academic pressure without learning how stress, memory, and studying actually work. ForREST focuses on the move from 8th to 9th grade.','Each workshop has about 10 to 15 minutes of explanation, then 20 to 30 minutes of activities. Students from 8th grade up can join, and high schoolers lead.','Small teams handle social media, content, events, and retention, and the group coordinates on Discord.'],
 build(S,svg){const D=stage(S,svg),{g,dw,dh,wide}=D,cx=dw/2,cy=dh/2,u=wide?1:.62;
  const g0=el('g',{},g),x1=cx-150*u,x2=cx+60*u,yl=cy+70,yh=cy-10;
  el('path',{d:`M${cx-260*u},${yl} H${x1+60*u} V${yh} H${cx+260*u}`,fill:'none',stroke:EU,'stroke-width':3},g0);
  lab(g0,'8th grade',cx-200*u,yl+26,'middle');lab(g0,'9th grade',cx+170*u,yh+26,'middle');
  const sc=[];for(let i=0;i<6;i++)sc.push(el('path',{fill:'none',stroke:GOLD,'stroke-width':1.5},g0));
  const me=el('circle',{r:9,fill:IV},g0),pl=lab(g0,'pressure',cx,cy-90,'middle');
  const g1=el('g',{opacity:0},g),bw=wide?560:340,bx=cx-bw/2,by=cy-14,w1=bw*12.5/37.5,w2=bw-w1;
  const r1=el('rect',{x:bx,y:by,width:w1,height:30,rx:4,fill:GOLD},g1),r2=el('rect',{x:bx+w1,y:by,width:w2,height:30,rx:4,fill:IV},g1);
  el('rect',{x:bx,y:by,width:bw,height:30,rx:4,fill:'none',stroke:EU},g1);
  lab(g1,'explain: 10 to 15 min',bx,by-12);lab(g1,'activities: 20 to 30 min',bx+w1+10,by+54);
  const mkr=el('line',{y1:by-6,y2:by+36,stroke:'#fff','stroke-width':3},g1);
  const g2=el('g',{opacity:0},g),T=['social media','content','events','retention'],tn=[],tl=[];
  const ring=el('circle',{cx,cy,r:wide?118:110,fill:'none',stroke:EU,'stroke-dasharray':'3 6'},g2);
  el('circle',{cx,cy,r:34,fill:GOLD},g2);txt(g2,'ForREST',cx,cy+4,'scn-lb scn-dk','middle');lab(g2,'Discord',cx,cy+(wide?138:130),'middle');
  T.forEach((s,i)=>{const a=-1.57+i*1.571,x=cx+Math.cos(a)*(wide?118:110),y=cy+Math.sin(a)*(wide?118:110),n=el('g',{transform:`translate(${x},${y})`,opacity:0},g2);
   el('circle',{r:wide?38:34,fill:DK,stroke:IV,'stroke-width':1.5},n);lab(n,s,0,4,'middle');tn.push(n);tl.push(el('line',{x1:cx,y1:cy,x2:x,y2:y,stroke:GOLD,opacity:0},g2))});
  return t=>{g0.setAttribute('opacity',win(t,-1,.3));g1.setAttribute('opacity',win(t,.26,.7));g2.setAttribute('opacity',seg(t,.64,.72));
   const p=ease(seg(t,.02,.26)),px=lerp(cx-250*u,cx+250*u,p),py=px<x1+60*u?yl-9:yh-9;me.setAttribute('cx',px);me.setAttribute('cy',py);
   sc.forEach((e,i)=>{let d='';for(let k=0;k<10;k++){const a=k/9*6.28*1.5+i+t*30,r=(10+k*3.2)*p;d+=(k?'L':'M')+(px+Math.cos(a)*r*1.4).toFixed(1)+','+(py-14-Math.abs(Math.sin(a))*r).toFixed(1)}e.setAttribute('d',d)});
   pl.setAttribute('opacity',p>.1?1:0);const f=seg(t,.3,.6);at(r1,{width:w1*clamp(f*3)});at(r2,{width:w2*clamp(f*1.5-.5)});at(mkr,{x1:bx+bw*f,x2:bx+bw*f});
   tn.forEach((n,i)=>{const o=seg(t,.66+i*.04,.7+i*.04);n.setAttribute('opacity',o);tl[i].setAttribute('opacity',o*.7)})}}});

/* ---- Synapse Sisters ---- */
SCENES.add('synapse',{title:'Scroll animation: a neuroscience club for girls',label:'A network of neurons where signals travel, weekly topics appear around it, the paths a signal keeps taking get thicker, and a new guest node joins.',note:'Schematic of the idea',still:.5,step:steps(.22,.5,.78),
 caps:['Synapse Sisters is a student-led neuroscience club for girls, with weekly discussions, guest speakers, and projects in science communication.','Each week we pick a topic, such as neuroplasticity, perception and illusions, or memory and learning.','Neuroplasticity means connections strengthen with use. Here, the path a signal keeps taking gets thicker.','Our first guest speaker, a spinal injury consultant with a neurosurgical background, spoke in September 2026 about her path into medicine.'],
 build(S,svg){const D=stage(S,svg),{g,dw,dh,wide}=D,cx=dw/2,cy=dh/2,r=mk(8),N=11,R=wide?[230,130]:[150,190],nodes=[];
  for(let i=0;i<N;i++){const a=i/N*6.283+r()*.4,d=.55+r()*.45;nodes.push([cx+Math.cos(a)*R[0]*d,cy+Math.sin(a)*R[1]*d])}
  const E=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const d=Math.hypot(nodes[i][0]-nodes[j][0],nodes[i][1]-nodes[j][1]);if(d<(wide?170:150))E.push([i,j])}
  const path=[0,3,6,9,4].map(i=>i%N),main=new Set();for(let k=0;k<path.length-1;k++){let a=path[k],b=path[k+1];if(!E.some(e=>e[0]==Math.min(a,b)&&e[1]==Math.max(a,b)))E.push([Math.min(a,b),Math.max(a,b)]);main.add(Math.min(a,b)+'-'+Math.max(a,b))}
  const L=E.map(([i,j])=>({k:i+'-'+j,e:el('line',{x1:nodes[i][0],y1:nodes[i][1],x2:nodes[j][0],y2:nodes[j][1],stroke:EU,'stroke-opacity':.55},g)}));
  nodes.forEach(p=>el('circle',{cx:p[0],cy:p[1],r:7,fill:IV},g));
  const gn=[cx+(wide?330:0),cy+(wide?0:-250)],GL=[3,6,9].map(i=>el('line',{x1:gn[0],y1:gn[1],x2:nodes[i][0],y2:nodes[i][1],stroke:GOLD,'stroke-width':2,opacity:0},g)),gd=el('circle',{cx:gn[0],cy:gn[1],r:11,fill:GOLD,opacity:0},g),gl=lab(g,'guest speaker, Sep 2026',gn[0],gn[1]+(wide?-22:-20),'middle');
  const tp=['neuroplasticity','perception and illusions','memory and learning'].map((s,i)=>{const a=lab(g,s,cx,(wide?cy-160:cy-250)+i*(wide?0:0),'middle');return a});
  const sig=[0,1,2].map(()=>el('circle',{r:4.5,fill:GOLD},g));
  return t=>{const th=seg(t,.5,.76);
   L.forEach(o=>at(o.e,{'stroke-width':main.has(o.k)?lerp(1,5,th):1,'stroke':main.has(o.k)&&th>.05?GOLD:EU,'stroke-opacity':main.has(o.k)?lerp(.55,.95,th):.55}));
   sig.forEach((s,k)=>{const f=((t*6+k/3)%1)*(path.length-1),i0=Math.min(path.length-2,Math.floor(f)),a=nodes[path[i0]],b=nodes[path[i0+1]],e=f-i0;at(s,{cx:lerp(a[0],b[0],e),cy:lerp(a[1],b[1],e)})});
   tp.forEach((e,i)=>{const o=win(t,.2+i*.1,.3+i*.1,.03);e.setAttribute('opacity',o);e.setAttribute('y',(wide?cy-160:cy-250)+0)});
   const gp=seg(t,.78,.88);at(gd,{opacity:gp});gl.setAttribute('opacity',gp);GL.forEach((l,i)=>l.setAttribute('opacity',seg(t,.82+i*.03,.88+i*.03)))}}});

/* ---- Service ---- */
SCENES.add('service',{title:'Scroll animation: volunteering and service hours',label:'A grid of one hundred dots with ten leads highlighted, a ring that fills to over a hundred hours, a second ring for 98.43 hours, and a ring of girls at a conference.',note:'Schematic, not a full record',still:.5,step:steps(.2,.5,.76),
 caps:['At VT Seva I am one of ten youth leads for about 100 volunteers, and the Environmental Service Lead.','More than 100 hours earned me the VT Seva Gold award: trash cleanups, tree planting, helping RAFT distribute school supplies to teachers, pen pal letters to seniors, and mehendi fundraisers to support people with disabilities in India.','98.43 volunteer hours with Girl Scouts earned the Service Unit Volunteer Award.','I am also on the recreation committee that plans activities for the Lead the Way conference of more than 100 girls from across the US.'],
 build(S,svg){const D=stage(S,svg),{g,dw,dh,wide}=D,cx=dw/2,cy=dh/2,r=mk(4),sp=wide?26:28,leads=new Set();
  while(leads.size<10)leads.add(Math.floor(r()*100));
  const g0=el('g',{},g),dots=[];for(let i=0;i<100;i++){const c=i%10,rw=Math.floor(i/10);dots.push(el('circle',{cx:cx+(c-4.5)*sp,cy:cy+(rw-4.5)*sp+6,r:wide?8:8,fill:IV,opacity:.8},g0))}
  const cap0=lab(g0,'about 100 volunteers, 10 youth leads',cx,wide?28:26,'middle');
  const ring=(parent,rr,w)=>{const c=el('circle',{cx,cy:cy+4,r:rr,fill:'none',stroke:EU,'stroke-opacity':.4,'stroke-width':w},parent),a=el('circle',{cx,cy:cy+4,r:rr,fill:'none',stroke:GOLD,'stroke-width':w,'stroke-linecap':'round',transform:`rotate(-90 ${cx} ${cy+4})`,'stroke-dasharray':`0 ${2*Math.PI*rr}`},parent);return{a,len:2*Math.PI*rr}};
  const g1=el('g',{opacity:0},g),R1=ring(g1,wide?110:100,10),n1=txt(g1,'',cx,cy+(wide?22:20),'scn-ro','middle');n1.style.fontSize='46px';lab(g1,'volunteer hours',cx,cy+(wide?52:48),'middle');
  const acts=['trash cleanups','tree planting','school supplies','pen pal letters','fundraisers'],al=acts.map((s,i)=>{const a=-1.9+i*.95,rr=(wide?150:130);return lab(g1,s,cx+Math.cos(a)*rr*(wide?1.6:1.05),cy+Math.sin(a)*rr+(wide?6:6),Math.cos(a)>.3?'start':Math.cos(a)<-.3?'end':'middle')});
  const g2=el('g',{opacity:0},g),R2=ring(g2,wide?110:100,10),n2=txt(g2,'',cx,cy+(wide?22:20),'scn-ro','middle');n2.style.fontSize='46px';lab(g2,'Girl Scouts hours',cx,cy+(wide?52:48),'middle');
  const g3=el('g',{opacity:0},g),cd=[];for(let i=0;i<48;i++){const a=i/48*6.283,rr=wide?[200,120]:[150,190];cd.push(el('circle',{cx:cx+Math.cos(a)*rr[0],cy:cy+Math.sin(a)*rr[1],r:7,fill:i%8==0?GOLD:IV,opacity:.85},g3))}
  lab(g3,'100+ girls',cx,cy-6,'middle');lab(g3,'gold: recreation committee',cx,cy+14,'middle');
  return t=>{g0.setAttribute('opacity',win(t,-1,.22,.04));g1.setAttribute('opacity',win(t,.18,.52,.04));g2.setAttribute('opacity',win(t,.48,.78,.04));g3.setAttribute('opacity',seg(t,.74,.82));
   dots.forEach((d,i)=>{const s=ease(seg(t,i*.0012,i*.0012+.05)),ld=leads.has(i)?seg(t,.08,.18):0;at(d,{opacity:s*.85,fill:ld>.5?GOLD:IV,r:(wide?8:8)*(1+ld*.35)})});
   const p1=ease(seg(t,.2,.46));R1.a.setAttribute('stroke-dasharray',`${R1.len*p1} ${R1.len}`);n1.textContent=p1>.98?'100+':Math.round(100*p1);
   const p2=ease(seg(t,.5,.72));R2.a.setAttribute('stroke-dasharray',`${R2.len*.9843*p2} ${R2.len}`);n2.textContent=p2>0?(98.43*p2).toFixed(2):'';
   al.forEach((e,i)=>e.setAttribute('opacity',seg(t,.26+i*.04,.3+i*.04)));cap0.setAttribute('opacity',1)}}});

/* ---- Silver Award ---- */
SCENES.add('silver',{title:'Scroll animation: scam awareness for seniors',label:'Messages, calls, and chats drift toward a person, then a 30-slide counter, then five senior homes lighting up, and one home that repeats the talk every three months.',note:'Schematic of the project',still:.74,step:steps(.22,.5,.74),
 caps:['Online scams are growing, and older adults are a common target. Scammers reach people by email, phone, and social media.','I made a 30-slide presentation called Digital Scamming Awareness. It ends with an activity where the audience decides which of two options is the scam.','I visited five senior homes and put up posters in two.','One home now presents the material itself every three months, so the talk continues without me.'],
 build(S,svg){const D=stage(S,svg),{g,dw,dh,wide}=D,cx=dw/2,cy=dh/2;
  const g0=el('g',{},g),pe=el('g',{transform:`translate(${cx},${cy})`},g0);el('circle',{cy:-14,r:15,fill:IV},pe);el('path',{d:'M-26,34 Q0,-14 26,34 Z',fill:IV},pe);lab(g0,'an older adult',cx,cy+70,'middle');
  const kinds=['email','phone','chat'],M=kinds.map((k,i)=>{const m=el('g',{},g0);
   if(k=='email'){el('rect',{x:-24,y:-16,width:48,height:32,rx:4,fill:DK,stroke:GOLD,'stroke-width':2},m);el('path',{d:'M-24,-16 L0,4 L24,-16',fill:'none',stroke:GOLD,'stroke-width':2},m)}
   else if(k=='phone'){el('rect',{x:-14,y:-26,width:28,height:52,rx:6,fill:DK,stroke:GOLD,'stroke-width':2},m);el('circle',{cy:18,r:3,fill:GOLD},m)}
   else{el('rect',{x:-26,y:-18,width:52,height:34,rx:8,fill:DK,stroke:GOLD,'stroke-width':2},m);el('path',{d:'M-8,16 L-14,28 L4,16',fill:DK,stroke:GOLD,'stroke-width':2},m)}
   lab(m,k,0,wide?44:44,'middle');return m});
  const g1=el('g',{opacity:0},g),sw=wide?260:220,sh=wide?150:130,sl=el('rect',{x:cx-sw/2,y:cy-sh/2-10,width:sw,height:sh,rx:8,fill:DK,stroke:IV,'stroke-width':2},g1),sn=txt(g1,'',cx,cy+8,'scn-ro','middle');sn.style.fontSize='44px';
  const sb=lab(g1,'Digital Scamming Awareness',cx,cy-sh/2-26,'middle'),ab=el('g',{opacity:0},g1);
  [-1,1].forEach((s,i)=>{el('rect',{x:cx+s*62-50,y:cy-26,width:100,height:56,rx:6,fill:DK,stroke:GOLD},ab);txt(ab,i?'B':'A',cx+s*62,cy+10,'scn-ro scn-gd','middle')});lab(ab,'which one is the scam?',cx,cy+(wide?72:68),'middle');
  const g2=el('g',{opacity:0},g),H=[],ps=wide?150:86;
  for(let i=0;i<5;i++){const [x,y]=lay(i,5,D,wide?100:80),h=el('g',{transform:`translate(${x},${y})`},g2);el('path',{d:'M-30,24 V-8 L0,-34 L30,-8 V24 Z',fill:DK,stroke:EU,'stroke-width':2},h);el('rect',{x:-6,y:6,width:12,height:18,fill:EU},h);
   const p=el('rect',{x:10,y:-6,width:14,height:18,fill:GOLD,opacity:0},h);const ln=el('g',{opacity:0},h);H.push({h,p,ln})}
  lab(g2,'5 senior homes, posters in 2',cx,wide?cy+90:60,'middle');
  const rc=el('g',{opacity:0},g2),[x4,y4]=lay(3,5,D,wide?100:80);const arc=el('g',{},rc);el('path',{d:`M${x4-34},${y4-44} A44,44 0 1 1 ${x4+34},${y4-44}`,fill:'none',stroke:GOLD,'stroke-width':3},arc);lab(rc,'presents every 3 months',wide?x4:x4-52,y4-(wide?72:0),wide?'middle':'end');
  return t=>{g0.setAttribute('opacity',win(t,-1,.24));g1.setAttribute('opacity',win(t,.2,.52));g2.setAttribute('opacity',seg(t,.48,.56));
   M.forEach((m,i)=>{const a=i*2.094-1.57,p=ease(seg(t,i*.03,.2)),rx=lerp(wide?300:170,wide?84:56,p),ry=lerp(wide?150:200,56,p);m.setAttribute('transform',`translate(${(cx+Math.cos(a)*rx).toFixed(1)},${(cy+Math.sin(a)*ry-6).toFixed(1)})`)});
   const sl_=1+Math.floor(29*seg(t,.24,.44));sn.textContent=sl_+' / 30';ab.setAttribute('opacity',seg(t,.44,.5));
   H.forEach((o,i)=>{o.h.setAttribute('opacity',.35+.65*seg(t,.5+i*.03,.54+i*.03));if(i==1||i==3)o.p.setAttribute('opacity',seg(t,.6,.66))});
   rc.setAttribute('opacity',seg(t,.74,.82));arc.setAttribute('transform',`rotate(${(t*600)%360} ${x4} ${y4})`);H.forEach((o,i)=>{if(i!=3)o.h.setAttribute('opacity',.35+.65*seg(t,.5+i*.03,.54+i*.03)*(1-.5*seg(t,.74,.8)))})}}});
})();
