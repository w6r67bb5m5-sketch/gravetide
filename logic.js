// Game rules. No drawing here, so sim.js can run it without a browser. All state in G is plain JSON.
if(typeof module!='undefined')Object.assign(globalThis,require('./data.js'));
const BT=[150,300,480],BHP=[850,6300,46000],CT=[75,225,390],MAXE=210,ARENA=340,DDM=.22,HPT=[1,2,3.3,4,10.5,13.5,15.5,15.5,20,25,28,30,37,41,43,43],dhp=D=>1.15*(HPT[D]??43*1.13**(D-15)),lvOf=D=>LV[D%16],plOf=D=>(D%16)>>2,lastB=D=>D%4==3?3:2,FIRE=['fball','wall','meteor','fire','burn','ember'],ELEM=['flame','frost','scifi','wind'];
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),any=a=>a[Math.floor(rnd(a.length))],mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// Gear: rolling, reading and adding up loot. An item keeps its rolls, so it can be raised to a higher level.
const HC={hand:'#8fae7a',pool:'#7fc95a',ice:'#a8e4ff',fire:'#ff8a3c',bomb:'#ff5a4e'};
const mainVal=it=>{const[k,b,g]=MAIN[it.s];return[k,Math.round((b+g*it.l)*RAR[it.r][3])]},afVal=(it,[k,q])=>Math.max(1,Math.round((AF[k][1]+AF[k][2]*it.l)*q));
function gearSum(items){const a={},lg=[],tw=[],st={};for(const it of items){if(!it)continue;for(const[k,v]of[mainVal(it),...it.a.map(x=>[x[0],afVal(it,x)])])a[k]=(a[k]||0)+v;if(it.lg)lg.push(it.lg);if(it.tw)tw.push(it.tw);if(it.st!=null)st[it.st]=(st[it.st]||0)+1}return{a,lg,tw,st}}
const PWR={dm:1,hp:.4,ar:2,sp:1,cs:1.4,cr:1.4,cm:.4,sz:.8,xp:.7,lk:1,gf:.3,mf:.3,action:.35,scifi:.35,horror:.35,comedy:.35,flame:.35,frost:.35,wind:.35};
const power=it=>it?Math.round([mainVal(it),...it.a.map(x=>[x[0],afVal(it,x)])].reduce((s,[k,v])=>s+v*PWR[k],0)+(it.r==4?25+4*it.l:it.r==3?15+3*it.l:it.tw?8+2*it.l:0)):0;
// luck raises the odds of the better colours; min is the lowest colour allowed; place decides which legendaries and sets can fall.
function rollItem(D,luck=1,min=0,place=plOf(D),o={}){const w=[50,34,13*Math.sqrt(luck),1.6*luck*(1+.12*D),1.9*luck*(1+.12*D)];let r=o.r??min;if(o.r==null){let q=rnd(w.slice(min).reduce((a,b)=>a+b));for(r=min;r<4&&(q-=w[r])>=0;)r++}
 let s=o.s||any(Object.keys(SLOTS)),lg,st,tw;if(r==4){lg=o.lg||any(Object.keys(LG).filter(k=>LG[k][2]==place));s=LG[lg][1]}if(r==3){st=place;s=any(ST[st][1])}
 if(r==2)tw=any(Object.keys(TW));const a=mix(Object.keys(AF).filter(k=>k!=MAIN[s][0])).slice(0,RAR[r][2]).map(k=>[k,+rnd(.75,1.25).toFixed(2)]),b=BASE[s][Math.min(3,D>>2)];
 const n=r==4?LG[lg][0]:r==3?ST[st][0]+' '+SLOTS[s]:r==2?any(RN1)+' '+any(RN2[s]):r==1?`${AF[a[0][0]][3]} ${b} of ${AF[a[1][0]][4]}`:b;
 return{i:Date.now().toString(36)+Math.floor(rnd(1e9)).toString(36),s,r,l:D,n,a,...(lg?{lg}:{}),...(st!=null?{st}:{}),...(tw?{tw}:{}),nw:1}}
const mfind=G=>1+(G.gr.a.mf||0)/100+(G.pa.ticket||0)*.05+(G.ht?.4:0),gain=(G,it)=>{G.loot.push(it);G.ev.push('loot')};
function dropLoot(G,x,y,min,luck){G.it.push({k:'loot',x,y,it:rollItem(G.D,luck*mfind(G),min,G.pl)})}
const scrap=it=>Math.round(RAR[it.r][4]*(1+.15*it.l)),upCost=(it,D)=>Math.round((5+it.r*6)*(D-it.l)),CRAFT=l=>({rare:Math.round(30*(1+.15*l)),leg:Math.round(110*(1+.15*l))});
const cu=(G,k)=>G.cur==k||G.pit==k||G.cur=='trial';
// The hidden altar on level 16: finish its trial to win the secret hero.
function altar(G){const a=rnd(6.283);G.alt={x:Math.cos(a)*1000,y:Math.sin(a)*1000}}
function newGame(vw=800,vh=600,ch='clerk',up={},D=0,gear=[],plan=-1,heart=0){const u=k=>up[k]||0,gr=gearSum(gear),lg=k=>gr.lg.includes(k),hp=Math.round(((ch=='mal'?140:ch=='kid'||ch=='sorc'?85:ch=='usher'?85:ch=='stunt'?110:100)+8*u('hp')+(gr.a.hp||0)+(gr.st[0]>1?40:0))*(lg('martyr')?.5:1)),pl=plOf(D);
 const G={v:1,ch,up:{...up},D,pl,gr,plan,hz:[],loot:[],lb:0,po:0,aw:0,t:0,ck:0,vw,vh,p:{x:0,y:0,hp,m:hp,inv:0,f:1,st:0,mv:0},en:[],sh:[],es:[],gm:[],it:[],pu:[],fx:[],bm:[],mt:[],cats:[],w:{[CH[ch].w]:{l:1,c:.3}},pa:{},re:[],ban:[],dm:{},lv:1,xp:0,need:3,kills:0,el:0,pend:u('st'),rel:0,offer:0,ci:0,cur:null,ct:0,id:1,sp:0,sw:40,bi:0,bk:mix(PL[pl].bk),boss:0,ar:null,over:0,win:0,end:0,ba:0,ta:0,rr:3+u('rr')+(ch=='clerk'?2:0),bn:2,um:0,ur:0,sg:[],si:0,sig:0,sc:0,gc:0,tu:[],mat:0,life:u('lf')+(lg('wings')?1:0),ev:[]};
 if(lg('pair')){G.w[CH[ch].w]={l:5,c:.3,e:any(['a','b'])};const k=any(Object.keys(W).filter(k=>k!=CH[ch].w));G.w[k]={l:5,c:.6,e:any(['a','b'])}}
 const must=[...new Set([CH[ch].w,...Object.keys(G.w),...(plan>=0?PLAN[plan][1]:[]),...gr.tw])];G.deck=[...new Set([...must,...mix(FU).flatMap(f=>[f[0],f[2]])])].slice(0,Math.max(12,must.length));G.fk=0;G.sk=9;G.bl=9;if(heart){G.ht=1;G.pit=any(['rush','tough','full'])}return G}
// Practice run: a fully upgraded hero in the best level 16 gear. G.pr marks it, so the screens never save anything from it.
// g: start with both halves of that Grand Fusion, ready to join.
function practice(vw,vh,ch,plan=-1,D=15,g=-1){const gear=[['cind',['dm','cs','cr']],['wings',['hp','dm','cs']],['titan',['cs','cr','cm']],['aval',['dm','hp','ar']],['devil',['cs','cr','cm']],['plenty',['cs','cr','hp']]].map(([lg,a])=>({...rollItem(D,1,4,0,{r:4,lg}),a:a.map(k=>[k,1.2])})),G=newGame(vw,vh,ch,Object.fromEntries(Object.keys(UP).map(k=>[k,UP[k][2]])),D,gear,plan,g>=0);
 if(g>=0){for(const f of GF[g].slice(0,2)){G.w[FU[f][0]]={l:5,c:.5,e:FU[f][1],fu:f};G.ban.push(FU[f][2])}}
 G.pr=1;if(!(g>=0&&parts(g).some(q=>q[0]==CH[ch].w)))G.w[CH[ch].w]={l:5,c:.3,e:any(['a','b'])};else if(G.w[CH[ch].w]?.fu==null)delete G.w[CH[ch].w];G.pend=8;return G}
function sets(G){const n={};for(const g in GEN)n[g]=G.re.includes('wild')?1:0;for(const k in G.w){if(G.w[k].gf!=null){for(const q of parts(G.w[k].gf))n[W[q[0]].g]++;continue}n[W[k].g]++;const f=G.w[k].fu;if(f!=null)n[W[FU[f][2]].g]++}for(const k in G.pa)n[P[k].g]++;return n}
const SCH={horror:0,comedy:1,scifi:2,action:3};
const tier=n=>n>=6?3:n>=4?2:n>=2?1:0;
let S,SRC='';
function stat(G){const l=k=>G.pa[k]||0,u=k=>G.up[k]||0,h=k=>G.re.includes(k),z=k=>G.sg.includes(k),c=G.ch,n=sets(G),T={};for(const g in n)T[g]=tier(n[g]);const p=G.p,A=G.gr.a,g=k=>(A[k]||0)/100,lg=k=>G.gr.lg.includes(k),st=G.gr.st,low=1-p.hp/p.m,still=p.st>.32-.05*l('energy');
 let f=1;if(c=='stunt')f=still?1:1.12;else if(still)f=1+(.5+.15*l('energy'))*(lg('statue')?2:1);if(!p.st&&h('skate'))f*=1.35;const ad=z('adr')&&low>.5;if(ad)f*=1.6;f*=1+g('cs')+(st[2]>1?.12:0);if(lg('titan'))f*=.87;
 return{T,still,d:(T.wind>2&&!p.st?1.4:1)*(1+.12*l('bulb')+.07*l('chime')+.05*l('glass')+.2*l('candle')*Math.max(0,low)+.04*u('dm')+(h('gold')?.1:0)+(z('grow')?.02*G.lv:0)+(z('rev')?Math.min(.6,Math.floor(G.kills/25)*.01):0))*(h('lens')?2:1)*(T.horror>2&&low>.5?1.5:1)*(1+g('dm'))*(lg('martyr')?2:1)*(c=='mal'?2:1)*(lg('breath')&&low>.5?2:1)*(lg('pair')?1.6:1),lg,tw:k=>G.gr.tw.includes(k),sc:k=>(1+g(k)+(st[SCH[k]]>2?.6:0))*(ELEM.includes(k)?(c=='sorc'?1.2:1)*(z('attune')?1.25:1):1),bn:(T.flame?.12:0)+.06*l('scale'),oil:l('oil'),
 c:f*(1+.04*l('wing'))/Math.pow(.91,l('rew'))*(T.scifi?1.12:1)*(G.cur=='mute'?.75:1)*(G.ur>0?2.6:1),a:(1+.12*l('butter')+(h('big')?.35:0)+g('sz')+(st[1]>1?.15:0))*(c=='proj'?1.2:1)*(lg('titan')?1.5:1),
 s:148*(1+(T.wind?.08:0)+.04*l('wing')+.08*l('shoe')+.02*u('sp'))*(c=='kid'?1.12:c=='proj'?.94:1)*(ad?1.25:1)*(1+g('sp'))*(lg('statue')?.9:1)*(p.sl>0?.6:1),m:58*(1+.4*l('card')+.12*u('mg')),x:1+.06*l('card')+.04*u('xp')+(T.comedy?.15:0)+(c=='kid'?.12:0)+g('xp'),r:.5*l('badge'),
 z,n:(l('glass')>2?2:l('glass')?1:0)+(T.scifi>2?1:0)+(z('toss')?1:0),cr:.04+.08*l('ticket')+(T.action?.1:0)+(c=='usher'?.12:0)+g('cr')+(st[3]>1?.12:0),cm:(T.action>2?4:2)+g('cm'),ar:(c=='mal'?.6:1)*(1-.06*l('mirror'))*(1-.03*l('scale'))*(1-Math.min(.6,g('ar')))*(h('lens')?1.6:1),h}}
let grid=new Map();
const key=(x,y)=>(Math.floor(x/56)+5000)*10007+Math.floor(y/56)+5000;
function regrid(G){grid=new Map();for(const e of G.en){const k=key(e.x,e.y),a=grid.get(k);a?a.push(e):grid.set(k,[e])}}
function near(x,y,r,f){const R=r+36;for(let i=Math.floor((x-R)/56);i<=Math.floor((x+R)/56);i++)for(let j=Math.floor((y-R)/56);j<=Math.floor((y+R)/56);j++){const a=grid.get((i+5000)*10007+j+5000);if(a)for(const e of a)if(!e.dead&&(e.x-x)**2+(e.y-y)**2<(r+e.r)**2)f(e)}}
function closest(G,x,y,max,skip){let b=null,m=max*max;for(const e of G.en){if(e.dead||skip&&skip.includes(e.i))continue;const d=(e.x-x)**2+(e.y-y)**2;if(d<m){m=d;b=e}}return b}
const inView=(G,e)=>Math.abs(e.x-G.p.x)<G.vw/2+20&&Math.abs(e.y-G.p.y)<G.vh/2+20;
const hpScale=G=>{const m=G.t/60;return(1+m*.5+m*m*.56+m*m*m*.085+(m>8?(m-8)**2*.6:0))*dhp(G.D)};
function spawn(G,k,x,y,el){const b=E[k];const i=G.bi-1,h=b.b?b.hp*(i<3?BHP[i]:52000*(1+(i-2)*.8))*dhp(G.D):b.hp*hpScale(G)*(el?7:1)*(cu(G,'tough')?1.7:1);
 const e={i:G.id++,k,x,y,hp:h,m:h,r:b.r*(el?1.5:1),s:b.s*(b.b?1:rnd(.9,1.12)),d:b.d*(1+G.t/330)*(1+DDM*G.D),fl:0,kx:0,ky:0,c:rnd(1,3),ph:rnd(6.28),el:el?1:0,fz:0,n:0};if(el){e.af=mix(Object.keys(AFX)).slice(0,G.D>12?3:G.D>5?2:1);e.nm=any(NM1)+any(NM2);if(e.af.includes('swift'))e.s*=1.45}G.en.push(e);return e}
function edge(G){const a=rnd(6.283),r=G.ar?ARENA-20:Math.hypot(G.vw,G.vh)/2+30,o=G.ar||G.p;return[o.x+Math.cos(a)*r,o.y+Math.sin(a)*r]}
const fx=(G,o)=>{if(G.fx.length<130)G.fx.push(o)};
const heal=(G,n)=>{G.p.hp=Math.min(G.p.m,G.p.hp+n)};
function blast(G,x,y,r,d,o={}){if(S.z('pyro')){r*=1.25;d*=1.2}if(S.oil){r*=1+.1*S.oil;d*=1+.1*S.oil}fx(G,{k:'boom',x,y,r,l:.3,c:o.c||'#ff8a3c'});near(x,y,r,e=>{const L=Math.hypot(e.x-x,e.y-y)||1;hit(G,e,d,(e.x-x)/L*110,(e.y-y)/L*110,o.np??1)})}
function freeze(e,t){if(!E[e.k].b)e.fz=Math.max(e.fz||0,t)}
// np=1 means a secondary effect: it cannot set off more secondary effects.
function hit(G,e,d,kx=0,ky=0,np=0){if(e.dead)return;const T=S.T,cr=rnd()<S.cr;const wp=W[SRC],fu=wp&&G.w[SRC]?.fu;d*=S.d*rnd(.9,1.1)*(cr?S.cm:1);if(wp){d*=S.sc(wp.g);if(S.tw(SRC))d*=1.3;if(fu!=null)d*=fu==2?2.6:1.75}if(e.af?.includes('stone'))d*=.6;if(e.fz>0){if(S.lg('shat'))d*=2.5;if(T.frost>1)d*=1.6}if(G.pa.tear&&(e.fz>0||e.sl>0))d*=1+.1*G.pa.tear;if(cr&&S.lg('leech'))heal(G,.35);if(G.sg.length){const z=S.z,B=E[e.k].b;if(SRC=='disc'&&z('pick'))d*=3;if(z('spot')&&(e.x-G.p.x)**2+(e.y-G.p.y)**2<22500)d*=1.4;if(z('duel')&&(B||e.el))d*=1.7;if(z('slowr'))e.sl=.5,d*=1.1;if(!B){if(z('cut')&&!np&&rnd()<.1)d=Math.max(d,e.hp/2);if(z('exec')&&e.hp-d<e.m*.25)d=Math.max(d,e.hp)}if(cr&&!np&&z('torn')&&G.sh.length<200){const a=rnd(6.283);G.sh.push({x:e.x,y:e.y,vx:Math.cos(a)*330,vy:Math.sin(a)*330,h:[e.i],k:'torn',src:'torn',d:20*(1+G.t/170),p:3,r:8,l:.9,np:1})}}
 e.hp-=d;e.fl=.06;G.dm[SRC]=(G.dm[SRC]||0)+d;if(!E[e.k].b){const q=(e.k=='sla'||e.el?.25:1)*(1+.25*(G.pa.chime||0));e.kx+=kx*q;e.ky+=ky*q}
 if(G.fx.length<80)G.fx.push({k:'n',x:e.x+rnd(-6,6),y:e.y-e.r,v:Math.max(1,Math.round(d)),cr:cr?1:0,l:.55});
 if(S.lg('venom')&&SRC!='venom')e.bu=3;if(SRC!='burn'&&(S.bn&&rnd()<S.bn||wp&&wp.g=='flame'&&rnd()<.25))e.br=3;if(T.frost&&rnd()<.2)e.sl=1;if(!np&&G.pa.flake&&rnd()<.02*G.pa.flake)freeze(e,1);
 if(!np&&wp){const s=SRC,m=1+G.t/170;if(s=='disc'){if(S.tw('disc')&&rnd()<.1&&G.pu.length<40)G.pu.push({x:e.x,y:e.y,r:32*S.a,d:3*m,l:2,c:0,src:'disc',f:1});if(fu==4)blast(G,e.x,e.y,44*S.a,13,{c:'#ffe28a'});if(fu==7){fx(G,{k:'bolt',p:[e.x+rnd(-20,20),e.y-240,e.x,e.y],l:.2});blast(G,e.x,e.y,56*S.a,34,{c:'#7fd4ff'})}}
  if(s=='razr'&&fu==14&&rnd()<.3){const o=closest(G,e.x,e.y,150,[e.i]);if(o){fx(G,{k:'bolt',p:[e.x,e.y,o.x,o.y],l:.15});hit(G,o,34,0,0,1)}}if(s=='chak'&&fu==17)heal(G,.1);if(s=='gust'&&S.tw(s))e.sl=1.5;
  if(s=='crow'){if(S.tw('crow')&&rnd()<.14)blast(G,e.x,e.y,50*S.a,16,{c:'#c79bff'});if(fu==2)heal(G,.12)}}
 if(!np){if(cr&&T.action>1)blast(G,e.x,e.y,46,d*.35/S.d,{});if(T.scifi>1&&rnd()<.14){const o=closest(G,e.x,e.y,130,[e.i]);if(o){fx(G,{k:'bolt',p:[e.x,e.y,o.x,o.y],l:.15});hit(G,o,(T.scifi>2?44:22)*(1+G.t/300),0,0,1)}}if(T.comedy>1&&rnd()<.05&&!E[e.k].b){e.dn=1;freeze(e,1.6)}}
 if(e.hp<=0&&!e.dead)kill(G,e)}
function kill(G,e){const p=G.p,b=E[e.k],T=S.T;e.dead=1;if(e.hx>0)(G.hq??=[]).push([e.x,e.y,e.hd,e.hn]);G.kills++;G.um=Math.min(100,G.um+(e.el?10:.9)*(S.lg('hours')?2:1));G.ev.push('die');fx(G,{k:'puff',x:e.x,y:e.y,l:.3,r:e.r});
 if(b.b){G.bd=(G.bd||0)+1;if(!G.bh)G.ub=1;if(p.hp<p.m*.15)G.lh=1;G.boss=0;G.ar=null;G.es=[];G.mt=[];G.gm.forEach(g=>g.z=1);heal(G,40);G.el+=5;if(e.last&&!G.end){for(let i=0;i<3;i++)gain(G,rollItem(G.D,mfind(G)*(i?1:2.5),i?0:2,G.pl));G.win=1;G.over=1;G.ev.push('win')}else{dropLoot(G,e.x-17,e.y,1,1.6);dropLoot(G,e.x+17,e.y,0,1);G.pend+=2;G.rel++;G.ev.push('chest')}return}
 if(G.ch=='mal')heal(G,.6);if(G.gr.a.lk&&rnd()*100<G.gr.a.lk)heal(G,1);if(S.lg('soulm')&&G.kills%50==0){p.m+=2;p.hp+=2}
 if(S.lg('carr')&&rnd()<.125&&SRC!='carr'){const s=SRC;SRC='carr';blast(G,e.x,e.y,72,42*(1+G.t/170),{c:'#a6dc6a'});SRC=s}
 if(G.pa.feather&&++G.fk>=38-7*G.pa.feather){G.fk=0;const s=SRC;SRC='feather';blast(G,e.x,e.y,95,55*(1+G.t/170),{c:'#ff6b4a'});SRC=s}
 if(T.flame>1&&e.br>0&&SRC!='ember'&&rnd()<.4){const s=SRC;SRC='ember';blast(G,e.x,e.y,58,26*(1+G.t/170),{c:'#ff6b4a'});SRC=s}
 if(T.frost>2&&e.fz>0&&G.sh.length<200)for(let i=0;i<5;i++){const a=i*1.257;G.sh.push({x:e.x,y:e.y,vx:Math.cos(a)*280,vy:Math.sin(a)*280,h:[e.i],k:'shard',src:'shatter',d:18*(1+G.t/170),p:2,r:7,l:.6,np:1})}
 if(T.horror&&G.kills%15==0)heal(G,1);if(G.pa.fang&&rnd()<.012*G.pa.fang)heal(G,2);
 if(S.z('pinata')&&rnd()<.07&&SRC!='pinata'){const s=SRC;SRC='pinata';if(rnd()<.1)G.it.push({k:'heal',x:e.x,y:e.y});blast(G,e.x,e.y,75,38*(1+G.t/170),{c:'#ff9cc0'});SRC=s}
 if(rnd()<(T.horror>2?.24:T.horror>1?.12:0)+(S.z('sequel')?.17:0)+(S.lg('grave')?.2:0)&&G.sh.length<160)G.sh.push({x:e.x,y:e.y,vx:rnd(-90,90),vy:-120,h:[],k:'spirit',src:'spirit',d:26*(1+G.t/240),p:2,r:9,l:2.4,hom:1});
 if(T.comedy>2&&e.dn){const s=SRC;SRC='confetti';blast(G,e.x,e.y,64,40*(1+G.t/300),{c:'#ff9cc0'});SRC=s}
 if(e.k=='slime')for(let i=0;i<2;i++)spawn(G,'mini',e.x+rnd(-12,12),e.y+rnd(-12,12));
 const v=b.x*(e.el?10:1);if(G.gm.length<280)G.gm.push({x:e.x,y:e.y,v});else any(G.gm).v+=v;
 const q=rnd();if(e.el){G.el++;G.it.push({k:'heal',x:e.x+12,y:e.y});if(rnd()<.12)G.rel++;if(rnd()<.45)dropLoot(G,e.x-14,e.y,0,1.3)}else if(q>.9994)dropLoot(G,e.x,e.y,0,1);else if(q<.005)G.it.push({k:'heal',x:e.x,y:e.y});else if(q<.0075)G.it.push({k:'mag',x:e.x,y:e.y})}
function hurt(G,d){const p=G.p;if(p.inv>0||G.over)return;S??=stat(G);if(S.z('mat')&&G.mat>=9){G.mat=0;p.inv=.8;SRC='mat';blast(G,p.x,p.y,120,60*(1+G.t/170));return}if(G.pa.skin&&G.sk>=20-3.5*G.pa.skin){G.sk=0;p.inv=.8;near(p.x,p.y,90,e=>freeze(e,1.2));fx(G,{k:'boom',x:p.x,y:p.y,r:90,l:.3,c:'#bdeeff'});return}if(S.T.wind>1&&rnd()<.15){p.inv=.6;fx(G,{k:'ward',x:p.x,y:p.y,r:52,l:.35});return}if(S.z('blink')&&G.bl>=10){G.bl=0;p.inv=1;near(p.x,p.y,170,e=>freeze(e,2));fx(G,{k:'boom',x:p.x,y:p.y,r:170,l:.3,c:'#bdeeff'});const a=rnd(6.283);p.x+=Math.cos(a)*150;p.y+=Math.sin(a)*150;return}if(S.z('dodge')&&rnd()<.3){p.inv=.6;SRC='dodge';slash(G,0,130*S.a,4,60*(1+G.t/170));return}d*=S.ar;if(S.lg('glac'))d=Math.min(d,p.m*.15);if(G.boss)G.bh=1;p.hp-=d;p.inv=.5;G.ev.push('ouch');SRC='mirror';if(G.pa.mirror)blast(G,p.x,p.y,80,26*G.pa.mirror*(1+G.t/240),{c:'#c48bff'});if(S.h('queen')){near(p.x,p.y,190,e=>freeze(e,1.8));p.inv=1}
 if(p.hp<=0&&S.z('reborn')&&!G.rb){G.rb=1;p.hp=p.m*.7;p.inv=3;SRC='reborn';fx(G,{k:'flash',l:.4});blast(G,p.x,p.y,380,420*(1+G.t/170),{c:'#ff8a3c'});G.ev.push('revive')}
 if(p.hp<=0){const n=G.re.indexOf('nine');if(n>=0||G.life>0){if(n>=0)G.re.splice(n,1);else G.life--;p.hp=p.m/2;p.inv=2.5;blast(G,p.x,p.y,220,150);G.ev.push('revive')}else{p.hp=0;G.over=1;G.ev.push('lose')}}}
const shoot=(G,x,y,a,s,o)=>{if(G.sh.length<320)G.sh.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,h:[],src:SRC,...o,p:o.p+(S.z('toss')?1:0)})};
function line(G,a,len,wd,d){const p=G.p,c=Math.cos(a),s=Math.sin(a);for(const e of G.en){if(e.dead)continue;const x=e.x-p.x,y=e.y-p.y,u=x*c+y*s;if(u>-e.r&&u<len+e.r&&Math.abs(y*c-x*s)<wd/2+e.r)hit(G,e,d,c*60,s*60)}}
function slash(G,a,r,half,d,hl=0){let n=0;near(G.p.x,G.p.y,r,e=>{let q=Math.atan2(e.y-G.p.y,e.x-G.p.x)-a;q=Math.abs(Math.atan2(Math.sin(q),Math.cos(q)));if(q<half||half>3){hit(G,e,d,Math.cos(a)*140,Math.sin(a)*140);n++}});if(hl)heal(G,Math.min(1.6,n*hl));fx(G,{k:'slash',a,r,h:half,l:.18,c:hl?'#ff5a4e':'#fff3dc'})}
const wave=(G,a,d)=>shoot(G,G.p.x,G.p.y,a,340,{k:'wave',d,p:4,r:13*S.a,l:.75});
function fire(G,k,w,i,v){const p=G.p,A=S.a,x=p.x,y=p.y;SRC=k;const aim=(R,s)=>closest(G,x,y,R,s),ang=e=>Math.atan2(e.y-y,e.x-x);
 if(k=='disc'){if(v=='b'){G.ba+=.42;for(let j=0;j<1+Math.min(2,S.n);j++)shoot(G,x,y,G.ba+j*2.1,320,{k,d:28,p:3,r:9*A,l:1.2});return .13}
  const n=(v?4:[1,1,2,2,3][i])+S.n,u=[],es=[];for(let j=0;j<n;j++){const e=aim(430,u);if(!e)break;u.push(e.i);es.push(e)}if(!es.length)return .1;for(let j=0;j<n;j++)shoot(G,x,y,ang(es[j%es.length])+(j>=es.length?rnd(-.35,.35):0),v?360:330,{k,d:v?42:[12,16,17,22,26][i],p:v?10:[1,2,2,3,3][i],r:(v?12:8)*A,l:v?2.2:1.4,b:v?1:0});G.ev.push('disc');return v?.85:.95}
 if(k=='kat'){const r=(v=='a'?125:v?150:[88,92,96,102,116][i])*A,e=aim(r+30);if(!e)return .1;const a=ang(e);G.ev.push('disc');if(v=='a'){slash(G,a,r,4,48);if(S.tw('kat'))wave(G,a,30);if(w.fu!=null)for(let j=0;j<8;j++)wave(G,a+j*.785,24);return .5}if(v){slash(G,a,r,1.7,105,.22);if(S.tw('kat'))wave(G,a,60);return .85}const d=[22,30,34,45,58][i];slash(G,a,r,1.15,d);if(i>1)slash(G,a+Math.PI,r,1.15,d);if(S.tw('kat'))wave(G,a,d*.7);return 1.05}
 if(k=='fire'){const n=(v?2:[1,1,2,2,3][i])+S.n,l=G.en.filter(e=>Math.hypot(e.x-x,e.y-y)<290);if(!l.length)return .1;for(let j=0;j<n;j++){const e=any(l);G.bm.push({x,y,sx:x,sy:y,tx:e.x+rnd(-12,12),ty:e.y+rnd(-12,12),t:0,T:.5+j*.08,r:(v=='b'?112:v?72:[50,58,60,68,74][i])*A,d:v=='b'?70:v?47:[25,29,32,40,49][i],v:v||0})}return v?1.7:1.95}
 if(k=='beam'){if(v=='a'){line(G,G.ba,250*A,30*A,27);line(G,G.ba+Math.PI,250*A,30*A,27);return .2}const u=[],n=v?3:1;let ok=0;for(let j=0;j<n;j++){const e=aim(260*A,u);if(!e)break;near(e.x,e.y,50,q=>u.push(q.i));const a=ang(e),L=(v?270:230)*A,wd=(i>2?34:26)*A;line(G,a,L,wd,v?72:[24,33,44,58,74][i]);fx(G,{k:'beam',a,L,wd,l:.28});ok=1}if(ok){G.ev.push('beam');if(S.tw('beam'))heal(G,.6)}return ok?(v?.95:1.9):.1}
 if(k=='ufo'){if(v=='b'){near(w.x,w.y,88*A,e=>{hit(G,e,30);if(!E[e.k].b){e.x+=(w.x-e.x)*.2;e.y+=(w.y-e.y)*.2;freeze(e,.3)}});if(w.fu!=null&&(w.z=(w.z||0)+1)%2){const u=[];for(let j=0;j<7+S.n;j++){const e=closest(G,w.x,w.y,260*A,u);if(!e)break;u.push(e.i);fx(G,{k:'bolt',p:[w.x,w.y-70,e.x,e.y],l:.15});hit(G,e,34)}}if(S.tw('ufo')){const e=closest(G,w.x,w.y,240*A);if(e){fx(G,{k:'las',p:[w.x,w.y-70,e.x,e.y],l:.1});hit(G,e,60)}}return .28}const n=(v?6:[1,1,2,2,3][i])+S.n;let ok=0;for(let j=0;j<n;j++){const a=G.ta*.45+j*6.283/n,X=x+Math.cos(a)*52,Y=y+Math.sin(a)*38-14,e=closest(G,X,Y,250*A);if(e){fx(G,{k:'las',p:[X,Y,e.x,e.y],l:.1});hit(G,e,v?31:[11,15,17,22,28][i]);ok=1;if(S.tw('ufo')){const o=closest(G,X,Y,250*A,[e.i]);if(o){fx(G,{k:'las',p:[X,Y,o.x,o.y],l:.1});hit(G,o,v?31:[11,15,17,22,28][i])}}}}return ok?(v?.48:.6):.1}
 if(k=='zap'){if(v=='b'){const l=mix(G.en.filter(e=>inView(G,e))).slice(0,8+S.n*2+(S.tw('zap')?4:0));if(!l.length)return .1;for(const e of l){fx(G,{k:'bolt',p:[e.x+rnd(-30,30),e.y-260,e.x,e.y],l:.2});blast(G,e.x,e.y,46*A,62,{c:'#6fe0ee',np:0})}G.ev.push('beam');return 1.35}
  let e=aim(270*A);if(!e)return .1;const u=[],pt=[x,y-10],n=(v?18:[3,4,5,6,8][i])+S.n+(S.tw('zap')?4:0);for(let j=0;j<n&&e;j++){u.push(e.i);pt.push(e.x,e.y);hit(G,e,v?48:[17,20,25,31,38][i]);e=closest(G,e.x,e.y,120*A,u)}fx(G,{k:'bolt',p:pt,l:.2});G.ev.push('beam');return v?.95:1.55}
 if(k=='pop'){if(!aim(230))return .1;const n=(v=='a'?24:v?11:[6,8,10,12,14][i])+S.n*2,o=rnd(6.283);for(let j=0;j<n;j++)shoot(G,x,y,o+j*6.283/n,270,{k,d:v=='b'?27:v?42:[11,14,17,21,26][i],p:v=='a'?3:1,r:(v=='b'?8:6)*A,l:.62*A,ex:v=='b'?46*A:0});G.ev.push('pop');if(S.tw('pop')&&(w.z=!w.z))return .16;return v=='b'?1.5:v?1.05:1.75}
 if(k=='soda'){if(v=='b'){G.pu.push({x,y,r:54*A,d:26,l:3.4,c:0,v:S.tw('soda')?1:0,src:k});return .42}for(let j=v?2:[1,1,2,2,3][i];j--;){const e=G.en.length&&any(G.en),ok=e&&Math.hypot(e.x-x,e.y-y)<240;G.pu.push({x:ok?e.x:x+rnd(-120,120),y:ok?e.y:y+rnd(-120,120),r:(v?80:[38,44,46,54,60][i])*A,d:v?42:[8,12,15,20,26][i],l:v?3.6:3.2,c:0,v:v||S.tw('soda')?1:0,fz:w.fu!=null?1:0,src:k})}return 2.6}
 if(k=='crow'){if(!aim(420))return .1;const n=(w.fu!=null?14:v=='a'?10:v?3:[1,2,2,3,4][i])+S.n;for(let j=0;j<n;j++)shoot(G,x,y-10,rnd(6.283),250,{k,d:v=='b'?56:v?21:[14,14,19,22,26][i],p:v=='b'?14:v?3:[2,2,3,3,4][i],r:(v=='b'?20:9)*A,l:v=='b'?3.4:2.6,hom:1});return v=='b'?2:1.7}
 if(k=='fog'){const r=fogR(w);let n=0;near(x,y,r,e=>{hit(G,e,v=='b'?38:v?33:[6,9,12,17,23][i]);e.sl=.5;n++});if(v=='b')heal(G,Math.min(.55,n*.07));if(v=='a'&&(w.f=(w.f||0)+1)%14==0){near(x,y,r,e=>freeze(e,1.7));fx(G,{k:'boom',x,y,r,l:.3,c:'#d8f6ff'})}return .35}
 const spd=(n,s)=>{const e=aim(420);if(!e)return null;const a=ang(e);return Array.from({length:n},(_,j)=>a+(j-(n-1)/2)*s)};
 if(k=='bolt'){if(v=='a'){const e=aim(420);if(!e)return .1;const a=ang(e);line(G,a,560,46*A,100);fx(G,{k:'las',p:[x,y-6,x+Math.cos(a)*560,y+Math.sin(a)*560],l:.25,w:26*A,c:'#7fd4ff'});if(S.tw(k))for(const q of [-.3,.3]){line(G,a+q,560,30*A,45);fx(G,{k:'las',p:[x,y-6,x+Math.cos(a+q)*560,y+Math.sin(a+q)*560],l:.2,w:12*A,c:'#7fd4ff'})}G.ev.push('beam');return 1.15}
  if(v=='b'){const l=spd(2+S.n,.7);if(!l)return .1;for(const a of l)shoot(G,x,y,a,95,{k:'bzap',d:16,p:99,r:18*A,l:3.2,em:S.tw(k)?.13:.2});return 2.4}
  const l=spd([3,4,5,6,8][i]+S.n+(S.tw(k)?3:0),.17);if(!l)return .1;for(const a of l)shoot(G,x,y,a+rnd(-.08,.08),rnd(290,350),{k:'bolt',d:[10,13,15,18,22][i],p:2,r:8*A,l:1.1});G.ev.push('beam');return 1.25}
 if(k=='fball'){const n=(v=='a'?5:v?6:[1,1,2,2,3][i])+S.n,l=spd(n,v=='b'?.8:.26);if(!l)return .1;for(const a of l)shoot(G,x,y,a,v=='b'?230:300,{k:'fball',d:v=='a'?50:v?36:[21,26,29,35,43][i],p:1,r:(v=='a'?13:9)*A,l:v=='b'?2.6:1.5,ex:(v=='a'?84:v?60:[50,58,60,68,74][i])*A,hom:v=='b'?1:0});G.ev.push('pop');return v?1.45:1.5}
 if(k=='wall'){const L=S.tw(k)?1.6:1;if(v=='a'){for(let j=0;j<16;j++){const a=j*.3927;G.pu.push({x:x+Math.cos(a)*92*A,y:y+Math.sin(a)*92*A,r:29*A,d:27,l:2.1*L,c:0,src:k,f:1})}return 2.1}
  if(v=='b'){if(!aim(420))return .1;for(let j=0;j<3+S.n;j++){const a=rnd(6.283);G.pu.push({x,y,vx:Math.cos(a)*85,vy:Math.sin(a)*85,r:44*A,d:40,l:4*L,c:0,src:k,f:1,tn:1})}return 3.6}
  const e=aim(330);if(!e)return .1;const a=ang(e),n=[4,5,5,6,8][i]+S.n;for(let j=0;j<n;j++){const q=(j-(n-1)/2)*34*A;G.pu.push({x:e.x-Math.sin(a)*q,y:e.y+Math.cos(a)*q,r:27*A,d:[9,11,15,19,26][i],l:3*L,c:0,src:k,f:1})}G.ev.push('pop');return 2.7}
 if(k=='meteor'){const l=G.en.filter(e=>!e.dead&&inView(G,e));if(!l.length)return .1;if(v=='b'){let n=0;for(const e of mix(l).slice(0,60)){fx(G,{k:n%3?'boom':'pil',x:e.x,y:e.y,r:e.r*1.7,l:.3,c:'#ff6b4a'});hit(G,e,62);if(w.fu!=null&&n%2){fx(G,{k:'bolt',p:[e.x+rnd(-30,30),e.y-260,e.x,e.y],l:.2});blast(G,e.x,e.y,44*A,20,{c:'#7fd4ff'})}if(S.tw(k)&&n%6==0)G.pu.push({x:e.x,y:e.y,r:34*A,d:12,l:2,c:0,src:k,f:1});n++}G.ev.push('boom');return 1.9}
  const n=(v?7:[1,1,2,2,2][i])+S.n;for(let j=0;j<n;j++){let e=any(l);for(let q=0;q<3;q++){const o=any(l);let a=0,b=0;near(o.x,o.y,60,()=>a++);near(e.x,e.y,60,()=>b++);if(a>b)e=o}G.bm.push({x:e.x-90,y:e.y-280,sx:e.x-90,sy:e.y-280,tx:e.x+rnd(-10,10),ty:e.y+rnd(-10,10),t:-j*.09,T:.55,r:(v?84:[64,74,76,86,100][i])*A,d:v?78:[44,54,60,74,96][i],v:0,src:k})}return v?2.1:2.6}
 if(k=='orb'){const f=w.fu!=null,l=spd((v=='a'?3:1)+Math.min(2,S.n),.6);if(!l)return .1;for(const a of l)shoot(G,x,y,a,v=='b'?85:120,{k:'orb',d:v?30:[10,13,16,20,25][i],p:99,r:(v=='b'?27:f?21:14)*A,l:v=='b'?3:2.2,em:(v=='b'?.07:v?.1:[.17,.17,.13,.13,.1][i])/(S.tw(k)?2:1),sd:v=='b'?19:v?16:[8,10,12,15,18][i],z:v=='b'?1:0,ff:f?1:0,oa:rnd(6.283)});return v?2.5:2.4}
 if(k=='nova'){const r=(v?178:[92,104,108,122,138][i])*A*(S.tw(k)?1.4:1);if(!aim(r))return .1;near(x,y,r,e=>{hit(G,e,v=='a'?52:v?46:[15,19,25,31,40][i]);e.sl=1.6;if(v=='a')freeze(e,1.5);else if(rnd()<.15)freeze(e,1)});fx(G,{k:'nova',x,y,r,l:.35});if(v=='b'||w.fu!=null){const q=w.fu!=null;for(let j=0;j<16;j++)shoot(G,x,y,j*.3927+w.c,q?330:280,{k:q?'spear':'shard',d:q?44:24,p:q?6:3,r:(q?11:8)*A,l:1,sl:1})}G.ev.push('ice');return v?2:2.3}
 if(k=='spear'){const l=spd((v=='a'?7:v?1:[1,1,2,2,3][i])+(v=='b'?Math.min(1,S.n):S.n),v=='b'?.5:.16);if(!l)return .1;for(const a of l)shoot(G,x,y,a,v=='b'?300:410,{k:'spear',d:v=='b'?150:v?44:[22,29,31,38,46][i],p:v=='b'?99:v?7:[4,5,5,6,7][i],r:(v=='b'?27:9)*A,l:v=='b'?1.9:1.2,sl:1,z:v=='b'?1:S.tw(k)?.3:0});G.ev.push('disc');return v=='b'?1.5:1.25}
 if(k=='ham'){const l=G.en.filter(e=>!e.dead&&Math.hypot(e.x-x,e.y-y)<(v=='b'?380:230));if(!l.length)return .1;const f=w.fu!=null,n=S.n;
  if(v=='b'){for(let j=0;j<6+n*2;j++){const e=crowd(G,l);G.bm.push({x:e.x,y:e.y-300,sx:e.x,sy:e.y-300,tx:e.x+rnd(-16,16),ty:e.y+rnd(-16,16),t:-j*.08,T:.4,r:72*A,d:64,v:0,src:k,c:'#ffd9a0',st:.6})}return S.tw(k)?1.3:2.1}
  for(let j=0;j<1+(v&&n>0?1:0)+(S.tw(k)?1:0);j++){const e=crowd(G,l),R=(v?96:[62,66,78,82,96][i])*A;near(e.x,e.y,R,q=>freeze(q,.7));fx(G,{k:'ham',x:e.x,y:e.y,r:R,l:.3});blast(G,e.x,e.y,R,v?88:[30,40,48,62,80][i],{c:'#ffd9a0',np:0});if(v)for(let q=0;q<6;q++){const a=q*1.047+rnd(.5);blast(G,e.x+Math.cos(a)*R*1.1,e.y+Math.sin(a)*R*1.1,54*A,42,{c:'#d9a066'})}
   if(f)for(let q=0;q<3;q++){const X=e.x+rnd(-90,90),Y=e.y+rnd(-90,90);G.bm.push({x:X-90,y:Y-280,sx:X-90,sy:Y-280,tx:X,ty:Y,t:-q*.1,T:.5,r:80*A,d:130,v:0,src:'meteor'})}}G.ev.push('boom');return v?1.5:1.7}
 if(k=='chak'){const big=v=='b',n=(v=='a'?7:big?1:[1,1,2,2,3][i])+(big?Math.min(1,S.n):S.n)+(S.tw(k)?2:0),e=aim(330);if(!e)return .1;const a0=ang(e);for(let j=0;j<n;j++)shoot(G,x,y,v=='a'?a0+j*6.283/n:a0+(j-(n-1)/2)*(big?.9:.4),big?330:310,{k,d:big?95:v?40:[15,20,23,30,38][i],p:99,r:(big?34:11)*A,l:3,rt:big?.75:.6});G.ev.push('disc');return big?1.7:v?1.25:1.4}
 if(k=='hex'){const l=mix(G.en.filter(e=>!e.dead&&!(e.hx>0)&&(v=='b'?inView(G,e):Math.hypot(e.x-x,e.y-y)<320)));if(!l.length)return .1;const n=(v=='b'?45:v?4:[2,3,3,4,5][i])+S.n+(S.tw(k)?2:0),E1=G.en.find(e=>E[e.k].b&&!e.dead&&!(e.hx>0));if(E1&&v)l.unshift(E1);for(const e of l.slice(0,n))curse(e,v=='b'?46:v?58:[24,28,38,46,62][i],v=='a'?3:0);return v=='b'?2.7:v?2:1.9}
 if(k=='root'){const l=G.en.filter(e=>!e.dead&&Math.hypot(e.x-x,e.y-y)<300),h=S.tw(k)?2:1;if(!l.length)return .1;if(v=='b'){const f=w.fu!=null,a0=rnd(6.283),n=6+S.n;for(let j=0;j<n;j++)for(let q=1;q<5;q++){const a=a0+j*6.283/n+q*.09,X=x+Math.cos(a)*q*62,Y=y+Math.sin(a)*q*62;roots(G,X,Y,36*A,60,.9*h);if(f&&q%2==0)for(let u=0;u<4;u++)shoot(G,X,Y,rnd(6.283),270,{k:'pop',d:30,p:2,r:7*A,l:.55})}G.ev.push('pop');return 1.9}
  for(let j=0;j<(v?4:[1,1,2,2,3][i])+S.n;j++){const e=crowd(G,l);roots(G,e.x,e.y,(v?92:[52,56,60,66,74][i])*A,v?72:[20,28,32,42,54][i],(v?1.7:1.2)*h)}G.ev.push('pop');return v?1.7:2}
 if(k=='hail'){const l=G.en.filter(e=>!e.dead&&inView(G,e));if(!l.length)return .1;const f=w.fu!=null,big=v=='b';for(let j=Math.round(((v=='a'?3:big?3:[5,7,7,9,12][i])+S.n)*(S.tw(k)?1.5:1));j--;){const e=crowd(G,l),q=big?14:46;G.bm.push({x:e.x-40,y:e.y-280,sx:e.x-40,sy:e.y-280,tx:e.x+rnd(-q,q),ty:e.y+rnd(-q,q),t:-j*(big?.15:v?.08:.11),T:.45,r:(big?112:v?44:[34,36,42,44,48][i])*A,d:big?125:v?40:[13,16,21,26,33][i],v:0,src:k,c:'#bdeeff',ic:1.4,st:big?1.6:0,sh:f?4:0})}G.ev.push('ice');return v=='a'?.42:big?2.2:2.1}
 if(k=='gust'){const f=w.fu!=null,big=v=='b',e=aim(300);if(!e)return .1;const a0=ang(e),n=(v=='a'?8:big?1:[1,1,2,2,3][i])+(v?0:S.n);if(f){G.es=G.es.filter(b=>Math.hypot(b.x-x,b.y-y)>200*A);fx(G,{k:'ward',x,y,r:200*A,l:.35})}for(let j=0;j<n;j++)shoot(G,x,y,v=='a'?a0+j*6.283/n:a0+(j-(n-1)/2)*.6,big?230:300,{k:'gale',d:big?84:v?44:[15,20,23,30,39][i],p:99,r:(big?70:v?25:[20,22,23,25,28][i])*A,l:big?2:1,kb:big?330:300});if(big&&S.n)shoot(G,x,y,a0+3.14,230,{k:'gale',d:84,p:99,r:60*A,l:2,kb:330});G.ev.push('atk');return big?1.9:v?1.35:1.6}
 if(k=='twis'){if(!aim(420))return .1;const big=v=='b',L=S.tw(k)?1.6:1;for(let j=0;j<(v=='a'?5:big?1:[1,1,2,2,3][i])+(big?0:S.n);j++){const a=rnd(6.283);G.pu.push({x,y,vx:Math.cos(a)*90,vy:Math.sin(a)*90,r:(big?100:v?46:[38,40,42,45,50][i])*A,d:big?52:v?30:[8,11,13,17,22][i],l:(big?4.4:3.6)*L,c:0,src:k,v:1,pl:big?4.5:3,wn:1,fr:w.fu!=null?1:0})}return 3.4}
 if(k=='razr'){const big=v=='b';if(big){const l=spd(1+Math.min(1,S.n)+(S.tw(k)?2:0),.5);if(!l)return .1;for(const a of l)for(const q of [0,3.1416])shoot(G,x,y,a+q,380,{k,d:100,p:99,r:42*A,l:1.4});G.ev.push('disc');return 1.5}const n=(v?2:[2,2,3,3,4][i])+S.n+(S.tw(k)?2:0),l=spd(n,.15);if(!l)return .1;for(const a of l)shoot(G,x,y,a+(v?rnd(-.12,.12):0),440,{k,d:v?36:[11,15,17,22,28][i],p:[4,4,5,5,6][i],r:10*A,l:1});if(!v)G.ev.push('disc');return v?.36:1.15}
 if(k=='ward'){const r=(v=='a'?165:v?145:[88,94,106,112,126][i])*A*(S.tw(k)?1.35:1),sh=G.es.filter(b=>Math.hypot(b.x-x,b.y-y)<r);if(!sh.length&&!aim(r))return .1;if(sh.length){G.es=G.es.filter(b=>!sh.includes(b))}near(x,y,r,e=>{const L=Math.hypot(e.x-x,e.y-y)||1;hit(G,e,v=='a'?44:v?58:[17,22,27,35,46][i],(e.x-x)/L*300,(e.y-y)/L*300)});if(v=='b')for(let j=0;j<8+Math.min(16,sh.length*2);j++)shoot(G,x,y,j*2.4,400,{k:'razr',d:48,p:6,r:12*A,l:1});fx(G,{k:'ward',x,y,r,l:.35});G.ev.push('atk');return v=='a'?1.05:1.9}
 if(k=='hell'){const R=(v=='b'?360:v?235:[165,175,195,205,240][i])*A,h=v=='b'?.3:v?3.2:.62,e=aim(R+20);if(!e)return .1;const a=ang(e);let n=0;near(x,y,R,e=>{let q=Math.atan2(e.y-y,e.x-x)-a;q=Math.abs(Math.atan2(Math.sin(q),Math.cos(q)));if(q<h||h>3||Math.hypot(e.x-x,e.y-y)<e.r+16){hit(G,e,v=='b'?30:v?74:[24,32,38,47,60][i],Math.cos(e.x-x)*20,0);e.br=3;n++}});if(v=='b')heal(G,Math.min(.6,n*.06));fx(G,{k:'breath',a,r:R,h,l:.32});if(!(w.s=((w.s||0)+1)%3))G.ev.push('boom');return v=='b'?.3:v?.95:1}
 return 9}
// The curse: cursed monsters burst when the time is up or when they die. Bursts wait in G.hq so they cannot pile up inside one hit.
const curse=(e,d,n)=>{e.hx=.9+rnd(.3);e.hd=d;e.hn=n};
function curses(G,dt){const q=G.hq||[];G.hq=[];for(const e of G.en)if(e.hx>0&&!e.dead&&(e.hx-=dt)<=0)q.push([e.x,e.y,e.hd,e.hn]);for(const[x,y,d,n]of q){SRC='hex';blast(G,x,y,60*S.a,d,{c:'#a06be0'});if(n>0){let k=2;near(x,y,150*S.a,e=>{if(k&&!(e.hx>0)&&!e.dead){k--;curse(e,d*.85,n-1)}})}if(G.w.hex?.fu!=null){SRC='crow';shoot(G,x,y,rnd(6.283),260,{k:'crow',d:60,p:4,r:11,l:2,hom:1})}}}
const crowd=(G,l)=>{let b=any(l),m=-1;for(let q=0;q<4;q++){const o=any(l);let a=0;near(o.x,o.y,60,()=>a++);if(a>m)m=a,b=o}return b};
function roots(G,x,y,r,d,t){near(x,y,r,e=>{hit(G,e,d);if(!E[e.k].b){e.dn=1;freeze(e,t)}});fx(G,{k:'root',x,y,r,l:.55})}
// Grand Fusions. Each has a power that never stops, and a great strike: w.c counts down to it, w.h runs while it happens.
// GT: seconds between strikes. GH: how long the strike takes. GP: balance of each one.
const GT=[4.2,5,4.6,3.6,5.2,5.6,4.6],GH=[.55,1.5,.5,.8,1.05,1.15,.3],GP=[1.5,1.45,1.8,1.75,1.3,2.2,1.12];
function grand(G,k,w,dt,tk){const i=w.gf,p=G.p,A=S.a,x=p.x,y=p.y,P=GP[i],v=G.en.filter(e=>!e.dead&&inView(G,e)),a0=w.a||0,ev=n=>Math.floor((a0+tk)/n)>Math.floor(a0/n),all=(d,f)=>{for(const e of v)if(!e.dead){f?.(e);hit(G,e,d*P,(e.x-x)*.5,(e.y-y)*.5,1)}};
 const show=(o={})=>G.fx.push({k:'gf',i,x,y,l:GH[i]+.45,L:GH[i]+.45,h:GH[i],...o});w.a=a0+tk;
 if(i==0&&ev(.3))near(x,y,185*A,e=>hit(G,e,64*P,(e.x-x)*.8,(e.y-y)*.8,1));
 if(i==1&&ev(.2))for(const e of mix(v).slice(0,6)){fx(G,{k:'bolt',p:[e.x+rnd(-40,40),e.y-300,e.x,e.y],l:.2});blast(G,e.x,e.y,46*A,58*P,{c:'#7fd4ff'})}
 if(i==2){if(ev(.35)){let n=0;near(x,y,225*A,e=>{hit(G,e,46*P,0,0,1);e.sl=.5;n++});heal(G,Math.min(.5,n*.04))}if(ev(.55)&&v.length)for(let j=0;j<3;j++)shoot(G,x,y-10,rnd(6.283),260,{k:'crow',d:66*P,p:4,r:13*A,l:2.6,hom:1,np:1})}
 if(i==3&&ev(.8)&&v.length)for(let j=0;j<4;j++){const e=crowd(G,v);roots(G,e.x,e.y,86*A,78*P,.8)}
 if(i==4&&ev(.3)&&v.length)for(let j=0;j<2;j++){const e=crowd(G,v);G.bm.push({x:e.x-90,y:e.y-280,sx:e.x-90,sy:e.y-280,tx:e.x+rnd(-20,20),ty:e.y+rnd(-20,20),t:0,T:.5,r:80*A,d:74*P,v:0,src:k})}
 if(i==5){if(ev(.4))near(x,y,205*A,e=>{hit(G,e,48*P,0,0,1);e.sl=1.4;if(rnd()<.12)freeze(e,1)});if(ev(.9)&&v.length)for(let j=0;j<12;j++)shoot(G,x,y,j*.5236+a0,360,{k:'spear',d:60*P,p:7,r:11*A,l:1.1,sl:1,np:1})}
 if(i==6){if(ev(.3))near(x,y,195*A,e=>{const L=Math.hypot(e.x-x,e.y-y)||1;hit(G,e,54*P,((e.x-x)*.4-(e.y-y))/L*170,((e.y-y)*.4+(e.x-x))/L*170,1)});if(ev(1)){const n=G.es.length;G.es=G.es.filter(b=>Math.hypot(b.x-x,b.y-y)>215*A)}if(ev(.45))for(const e of mix(v).slice(0,4)){fx(G,{k:'bolt',p:[e.x+rnd(-40,40),e.y-300,e.x,e.y],l:.2});hit(G,e,70*P,0,0,1)}}
 // The great strike
 if(w.h>0){const b=w.h;w.h-=dt;const q=1-Math.max(0,w.h)/GH[i],end=w.h<=0;
  if(i==1){w.b=(w.b||0)+dt*(6.6/GH[1])/2;if(Math.floor(b/.05)>Math.floor(w.h/.05)){line(G,w.b,680,80*A,74*P);line(G,w.b+Math.PI,680,80*A,74*P)}}
  else if(i==3){const R=Math.hypot(G.vw,G.vh)/2+140,u=-R+2*R*q,c=Math.cos(w.b),s=Math.sin(w.b);for(const e of G.en){if(e.dead||e.gb==w.n)continue;const X=e.x-w.x,Y=e.y-w.y,f=X*c+Y*s;if(Math.abs(f-u)<130&&Math.abs(Y*c-X*s)<150*A){e.gb=w.n;freeze(e,1);hit(G,e,560*P,c*260,s*260,1)}}}
  else if(end){if(i==0)all(330);if(i==2){all(330,e=>e.sl=1.5);heal(G,8)}
   if(i==4){for(const e of G.en)if(!e.dead&&Math.hypot(e.x-w.x,e.y-w.y)<330*A){e.br=4;hit(G,e,560*P,0,0,1)}all(120);for(let j=0;j<7;j++){const a=j*.9;G.pu.push({x:w.x+Math.cos(a)*(j?150:0),y:w.y+Math.sin(a)*(j?150:0),r:66*A,d:30*P,l:2.6,c:0,src:k,f:1})}}
   if(i==5)all(430);
   if(i==6)for(let j=0;j<6;j++){const a=j*1.047+a0;G.pu.push({x:x+Math.cos(a)*60,y:y+Math.sin(a)*60,vx:Math.cos(a)*250,vy:Math.sin(a)*250,r:84*A,d:92*P,l:3,c:0,src:k,v:1,pl:3,wn:1})}G.ev.push('gboom')}}
 w.c-=tk;if(w.c<=0&&w.h<=0||w.h==null){if(!v.length){w.c=.1;w.h??=0;return}w.c=GT[i];w.h=GH[i];w.n=(w.n||0)+1;G.ev.push('grand');
  if(i==0||i==2||i==5)show({pt:v.slice(0,40).map(e=>[e.x,e.y])});
  if(i==1){w.b=rnd(6.283);show({a:w.b})}
  if(i==3){const e=crowd(G,v);w.x=x;w.y=y;w.b=Math.abs(e.x-x)>Math.abs(e.y-y)*.6?(e.x>x?0:Math.PI)+rnd(-.2,.2):Math.atan2(e.y-y,e.x-x);show({a:w.b,R:Math.hypot(G.vw,G.vh)/2+140})}
  if(i==4){const e=crowd(G,v);const lim=(v,m)=>Math.max(-m,Math.min(m,v));w.x=x+lim(e.x-x,G.vw*.2);w.y=y+lim(e.y-y,G.vh*.2);show({x:w.x,y:w.y,r:330*A})}
  if(i==5)for(const e of v)freeze(e,GH[5]+.5);if(i==6)show()}}
function weapons(G,dt){const p=G.p,tk=dt*S.c;curses(G,dt);G.ta+=dt*3.1;if(G.w.beam?.e=='a')G.ba+=1.9*dt;
 for(const k in G.w){const w=G.w[k],i=w.l-1,v=w.e||0;w.c-=tk;SRC=k;if(w.gf!=null){grand(G,k,w,dt,tk);continue}
  if(k=='tape'){w.on=v?1:w.on??3.6;if(!v){w.on-=dt;if(w.on<-2.6/S.c)w.on=3.6}if(w.on>0){const n=tapeN(w),r=tapeR(G,v);for(let j=0;j<n;j++){const a=G.ta+j*6.283/n;near(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r,(v=='b'?15:11)*S.a,e=>{if((e.tp||0)<G.ck){e.tp=G.ck+.4;hit(G,e,v=='b'?84:v?52:[12,15,21,27,34][i],Math.cos(a)*130,Math.sin(a)*130)}})}}continue}
  if(k=='cat'){const n=v=='b'?1:v?4:[1,1,2,2,2][i];if(G.cats.length>n)G.cats.length=n;while(G.cats.length<n)G.cats.push({x:p.x,y:p.y,c:0,f:1});for(let j=0;j<n;j++){const c=G.cats[j];c.c-=tk;c.big=v=='b'?1:0;let e=G.en.find(q=>q.i==c.tg&&!q.dead);if(!e||Math.hypot(e.x-p.x,e.y-p.y)>290){const o=G.cats.filter(q=>q!=c).map(q=>q.tg);e=closest(G,p.x,p.y,270,o)||closest(G,p.x,p.y,270);c.tg=e?.i}
    const tx=e?e.x:p.x-30-j*16,ty=e?e.y:p.y+14,dx=tx-c.x,dy=ty-c.y,L=Math.hypot(dx,dy)||1,sp=Math.min(L/dt,L>500?1500:(e?350:230));if(S.tw('cat')&&e&&(c.pw=(c.pw||0)-dt)<0){c.pw=.6;G.pu.push({x:c.x,y:c.y+8,r:(v=='b'?40:26)*S.a,d:2.2*(1+G.t/170),l:1.8,c:0,src:'cat',f:1})}if(L>4){c.x+=dx/L*sp*dt;c.y+=dy/L*sp*dt;if(Math.abs(dx)>3)c.f=dx<0?1:-1}
    if(e&&c.c<=0&&L<e.r+(v=='b'?26:14)){if(v=='b'){near(c.x,c.y,66*S.a,q=>hit(G,q,105,(q.x-c.x)*3,(q.y-c.y)*3));if(w.fu!=null){blast(G,c.x,c.y,92*S.a,48);G.pu.push({x:c.x,y:c.y,r:50*S.a,d:20,l:2.6,c:0,src:'cat',f:1});G.ev.push('boom')}}else hit(G,e,v?96:[17,25,32,46,62][i],dx/L*90,dy/L*90);c.c=.42;c.tg=0;G.ev.push('cat')}}continue}
  if(k=='ufo'&&v=='b'){w.x??=p.x;w.y??=p.y;let e=G.en.find(q=>q.i==w.tg&&!q.dead);if(!e||Math.hypot(e.x-p.x,e.y-p.y)>260||(w.q=(w.q||0)-dt)<0){const l=G.en.filter(q=>Math.hypot(q.x-p.x,q.y-p.y)<230);e=l.length?any(l):null;w.tg=e?.i;w.q=1.6}const X=(e||p).x-w.x,Y=(e||p).y-w.y,L=Math.hypot(X,Y)||1,s=Math.min(L/dt,Math.max(190,L));w.x+=X/L*s*dt;w.y+=Y/L*s*dt}
  if(w.c<=0){w.c=fire(G,k,w,i,v);if(w.c>.3&&(S.h('twin')&&rnd()<.2||S.z('echo')&&rnd()<.3))w.c=.08}}}
function gearPowers(G,dt){const p=G.p,m=1+G.t/170,L=S.lg,ev=n=>(G.po+dt)%n<G.po%n;if(!G.gr.lg.length)return;
 if(L('tread')&&!p.st&&ev(.45))G.pu.push({x:p.x,y:p.y+10,r:36*S.a,d:13*m,l:2.6,c:0,src:'tread'});
 if(L('winter')&&ev(8)){fx(G,{k:'boom',x:p.x,y:p.y,r:210,l:.3,c:'#a8e4ff'});near(p.x,p.y,210,e=>freeze(e,2.2));G.ev.push('ice')}
 if(L('aval')){if(!p.st)G.aw+=dt;else{if(G.aw>2.2){SRC='aval';blast(G,p.x,p.y,190*S.a,Math.min(3,G.aw/2.2)*85*m,{c:'#e8f6ff'});G.ev.push('boom')}G.aw=0}}
 if(L('cind')&&ev(.8)){const l=G.en.filter(e=>!e.dead&&inView(G,e));if(l.length){const e=any(l);G.bm.push({x:e.x-60,y:e.y-230,sx:e.x-60,sy:e.y-230,tx:e.x,ty:e.y,t:0,T:.45,r:66*S.a,d:38*m,v:0,src:'cind'})}}
 if(L('venom')&&ev(.5)){SRC='venom';for(const e of G.en)if(!e.dead&&e.bu>0){e.bu-=.5;hit(G,e,11*m,0,0,1)}}
 G.po+=dt}
function signature(G,dt){const p=G.p,z=S.z,m=1+G.t/170,every=n=>(G.sc+dt)%n<G.sc%n;
 if(z('storm')&&every(3)){const l=mix(G.en.filter(e=>!e.dead&&inView(G,e))).slice(0,6),q=Math.floor(G.sc/3)%3;SRC='storm';for(const e of l){if(q==1){freeze(e,1.6);hit(G,e,60*m,0,0,1);fx(G,{k:'boom',x:e.x,y:e.y,r:34,l:.3,c:'#bdeeff'})}else{if(q==2)fx(G,{k:'bolt',p:[e.x+20,e.y-260,e.x,e.y],l:.2});blast(G,e.x,e.y,68,56*m,{c:q?'#7fd4ff':'#ff6b4a'})}}if(l.length)G.ev.push('beam')}
 if(z('due')&&every(8)){SRC='due';for(const e of G.en)if(!e.dead&&inView(G,e)){fx(G,{k:'boom',x:e.x,y:e.y,r:e.r*1.4,l:.3,c:'#ffd23f'});hit(G,e,34*m,0,0,1)}G.ev.push('atk')}
 if(z('crash')&&!p.st&&every(.3)){SRC='crash';near(p.x,p.y,48*S.a,e=>{const L=Math.hypot(e.x-p.x,e.y-p.y)||1;hit(G,e,17*m,(e.x-p.x)/L*230,(e.y-p.y)/L*230)})}
 if(z('over')&&every(5)){SRC='over';blast(G,p.x,p.y,185*S.a,46*m,{c:'#ffd23f'});G.ev.push('beam')}
 if(z('pet')&&every(.55)&&closest(G,p.x,p.y,420)){SRC='pet';shoot(G,p.x,p.y-24,rnd(6.283),280,{k:'crow',d:34*m,p:3,r:11,l:2.4,hom:1})}
 if(z('trail')&&!p.st&&every(.28))G.pu.push({x:p.x,y:p.y+10,r:34*S.a,d:13*m,l:2.2,c:0,src:'trail',f:1});
 if(z('mat'))G.mat+=dt;
 if(z('tur')){if(every(7)||!G.tu.length)G.tu=[{x:p.x+rnd(-40,40),y:p.y+rnd(-40,40),c:0}];for(const t of G.tu){t.c-=dt*S.c;const e=t.c<=0&&closest(G,t.x,t.y,260);if(e){t.c=.75;SRC='tur';const a=Math.atan2(e.y-t.y,e.x-t.x),c=Math.cos(a),s=Math.sin(a),L=270*S.a;for(const q of G.en){const x=q.x-t.x,y=q.y-t.y,u=x*c+y*s;if(!q.dead&&u>0&&u<L&&Math.abs(y*c-x*s)<13+q.r)hit(G,q,52*m)}fx(G,{k:'las',p:[t.x,t.y-10,t.x+c*L,t.y+s*L],l:.2,w:16,c:'#ffd23f'})}}}
 if(z('huge')&&every(.3)){SRC='huge';near(p.x,p.y,58*S.a,e=>{const L=Math.hypot(e.x-p.x,e.y-p.y)||1;hit(G,e,26*m,(e.x-p.x)/L*200,(e.y-p.y)/L*200)})}
 if(z('steps')&&!p.st&&every(.25))G.pu.push({x:p.x,y:p.y+10,r:40*S.a,d:15*m,l:2.4,c:0,src:'steps',f:1});
 if(z('legion')){G.dem??=[0,1,2,3].map(i=>({x:p.x+i*20-30,y:p.y+20,c:0,f:1}));SRC='legion';G.dem.forEach((q,i)=>{q.c-=dt;const far=Math.hypot(q.x-p.x,q.y-p.y);let e=G.en.find(o=>o.i==q.tg&&!o.dead);if(!e||Math.hypot(e.x-p.x,e.y-p.y)>300){e=closest(G,p.x,p.y,280,G.dem.filter(o=>o!=q).map(o=>o.tg))||closest(G,p.x,p.y,280);q.tg=e?.i}const tx=e?e.x:p.x+(i%2?36:-36),ty=e?e.y:p.y+(i>1?30:-24),X=tx-q.x,Y=ty-q.y,L=Math.hypot(X,Y)||1,v=Math.min(L/dt,far>420?1400:250);if(L>5){q.x+=X/L*v*dt;q.y+=Y/L*v*dt;if(Math.abs(X)>3)q.f=X<0?-1:1}if(e&&q.c<=0&&L<e.r+14){q.c=.5;hit(G,e,48*m,X/L*80,Y/L*80);e.br=3;q.tg=0}})}
 G.sc+=dt}
const fogR=w=>(w.e?122:[64,72,78,86,96][w.l-1])*S.a*(S.tw('fog')?1.4:1),tapeN=w=>(w.e?8:[2,3,3,4,5][w.l-1])+S.n+(S.tw('tape')?2:0);
const tapeR=(G,v)=>(v=='b'?125+75*Math.sin(G.ck*1.7):v?84:64)*S.a;
function ult(G){if(G.um<100||G.over)return 0;S=stat(G);regrid(G);G.um=0;const p=G.p,m=1+G.t/110;SRC='ult';G.ev.push('ult');const v=G.en.filter(e=>!e.dead&&inView(G,e));
 if(G.ch=='mal'){p.inv=1.5;fx(G,{k:'flash',l:.25});for(const e of v){fx(G,{k:'pil',x:e.x,y:e.y,r:e.r*2,l:.3});e.br=5;hit(G,e,130*m,0,0,1)}G.ev.push('boom')}
 if(G.ch=='clerk'){G.gm.forEach(g=>g.z=1);heal(G,25);for(const e of v){e.kx+=(e.x-p.x)*3;e.ky+=(e.y-p.y)*3}}
 if(G.ch=='kid')G.ur=6;
 if(G.ch=='proj'){fx(G,{k:'flash',l:.4});for(const e of v)hit(G,e,60*m,0,0,1)}
 if(G.ch=='usher'){p.inv=2.2;v.sort((a,b)=>b.hp-a.hp);for(const e of v.slice(0,15)){fx(G,{k:'las',p:[e.x-40,e.y-40,e.x+40,e.y+40],l:.3,w:1});hit(G,e,100*m,0,0,1)}}
 if(G.ch=='sorc'){fx(G,{k:'flash',l:.3});for(const e of v){fx(G,{k:'boom',x:e.x,y:e.y,r:e.r*1.8,l:.3,c:any(['#ff6b4a','#bdeeff','#7fd4ff'])});e.br=4;freeze(e,2.5);hit(G,e,62*m,0,0,1)}}
 if(G.ch=='critic')for(const e of v){fx(G,{k:'boom',x:e.x,y:e.y,r:e.r*1.6,l:.3,c:'#ffd23f'});e.hp-=E[e.k].b?e.m*.07:e.hp*.5;if(e.hp<=0)kill(G,e)}
 if(G.ch=='stunt'){p.inv=1.5;for(let i=0;i<10;i++){const a=i*.6283;blast(G,p.x+Math.cos(a)*120,p.y+Math.sin(a)*120,85,70*m)}}
 return 1}
function step(G,dt,ix,iy){if(G.over)return;const p=G.p;S=stat(G);G.ck+=dt;if(!G.boss)G.t+=dt;G.ur-=dt;
 const m=Math.hypot(ix,iy);if(m>.12){const q=Math.max(1,m);p.x+=ix/q*S.s*dt;p.y+=iy/q*S.s*dt;p.st=0;p.mv+=dt;if(Math.abs(ix)>.1)p.f=ix<0?-1:1}else p.st+=dt;
 if(G.ar){const x=p.x-G.ar.x,y=p.y-G.ar.y,d=Math.hypot(x,y);if(d>ARENA-14){p.x=G.ar.x+x/d*(ARENA-14);p.y=G.ar.y+y/d*(ARENA-14)}}
 p.inv-=dt;p.sl=(p.sl||0)-dt;G.sk+=dt;G.bl+=dt;heal(G,S.r*dt);
 const bt=G.bi<3?BT[G.bi]:480+(G.bi-2)*120;
 if(!G.boss&&G.t>=bt){const i=G.bi++,last=i==lastB(G.D)-1&&!G.end,lv=lvOf(G.D),k=last&&lv.bs?lv.bs:i<2?G.bk[i]:i==2?'fin'+G.pl:any([...G.bk,'fin'+any([0,1,2,3])]);G.ar={x:p.x,y:p.y};G.en=G.en.filter(e=>Math.hypot(e.x-p.x,e.y-p.y)<ARENA).slice(0,25);const e=spawn(G,k,p.x,p.y-ARENA+60);e.c=2;e.last=last?1:0;G.boss=e.i;G.bh=0;G.es=[];G.ev.push('boss')}
 if(G.alt&&!G.cur&&!G.boss&&Math.hypot(p.x-G.alt.x,p.y-G.alt.y)<46){G.alt=null;G.cur='trial';G.ct=60;G.ev.push('trial')}
 if(!G.boss&&G.cur!='trial'&&G.ci<3&&G.t>=CT[G.ci]){G.ci++;G.offer=1}
 if(G.cur&&!G.boss){G.ct-=dt;if(G.cur=='fall'&&rnd()<dt*2.6)G.mt.push({x:p.x+rnd(-190,190),y:p.y+rnd(-150,150),t:1,T:1,r:48,d:14,z:'fire'});if(G.ct<=0){if(G.cur=='trial')G.ev.push('mal');else G.cs=(G.cs||0)+1;G.cur=null;G.rel++;G.ev.push('chest')}}
 const min=G.t/60,want=G.boss?14+Math.min(3,G.bi)*8:Math.min(MAXE,(18+G.t*.38)*(cu(G,'full')?1.6:1));G.sp-=dt;
 if(G.sp<=0&&G.en.length<want){G.sp=.22;const lv=lvOf(G.D),T={...PL[G.pl].tb[min<.6?0:min<1.4?1:min<2.5?2:min<5?3:4]};if(min>.6)for(const k in lv.add)T[k]=(T[k]||0)+lv.add[k];for(const k in lv.mul)if(T[k])T[k]*=lv.mul[k];for(let n=1+Math.floor(min*.9);n--;){let q=rnd(Object.values(T).reduce((a,b)=>a+b)),k;for(k in T)if((q-=T[k])<0)break;spawn(G,k,...edge(G))}}
 if(!G.boss){G.sw-=dt;if(G.sw<=0){G.sw=lvOf(G.D).ch||36;const r=Math.hypot(G.vw,G.vh)/2+20,k=min<2?'bat':any(min<4?['zom','bat','slime']:['gho','wolf','bat']),n=16+Math.floor(Math.min(9,min)*4);for(let i=0;i<n;i++)spawn(G,k,p.x+Math.cos(i*6.283/n)*r,p.y+Math.sin(i*6.283/n)*r);spawn(G,min<3?'zom':any(['sla','wolf','slime']),p.x+r,p.y,1);if(G.ht)spawn(G,min<3?'zom':any(['sla','wolf','slime']),p.x-r,p.y,1);G.ev.push('swarm')}}
 if(!G.boss&&G.t>25&&rnd()<dt*(.16+Math.min(6,min)*.07)*(1+.06*Math.min(8,G.D))*(lvOf(G.D).hz||1)){const h=PL[G.pl].hz;G.mt.push({x:p.x+rnd(-210,210),y:p.y+rnd(-170,170),t:1.25,T:1.25,r:h=='pool'?52:44,d:(h=='hand'?5:9)*(1+G.t/330)*(1+DDM*G.D),z:h})}
 regrid(G);
 if(S.h('ice')&&G.ck%12<dt){for(const e of G.en)freeze(e,2.4);G.ev.push('ice')}if(S.h('vac')&&G.ck%15<dt)G.gm.forEach(g=>g.z=1);
 if(S.h('mega')&&S.still&&(G.mg=(G.mg||0)-dt)<0){G.mg=1.5;SRC='mega';blast(G,p.x,p.y,105*S.a,20*(1+G.t/150),{c:'#ffd23f'})}
 const far=Math.hypot(G.vw,G.vh)/2+260,gs=(cu(G,'rush')?1.35:1)*(S.h('slow')&&p.hp<p.m*.4?.55:1);
 for(const e of [...G.en]){if(e.dead)continue;const dx=p.x-e.x,dy=p.y-e.y,L=Math.hypot(dx,dy)||1,B=E[e.k].b;let vx=dx/L,vy=dy/L,s=e.s*gs*(e.sl>0?.55:1);e.sl=(e.sl||0)-dt;e.fl-=dt;
  if(e.fz>0){e.fz-=dt;s=0;if(e.fz<=0)e.dn=0}else{e.c-=dt;
  if(e.k=='gho'){const a=Math.sin(G.ck*2.4+e.ph)*.8;[vx,vy]=[vx-vy*a,vy+vx*a]}
  if(e.k=='wolf'){if(e.dash>0){e.dash-=dt;vx=e.dx;vy=e.dy;s=310*gs}else if(e.tel>0){e.tel-=dt;s=0;if(e.tel<=0){e.dash=.45;e.dx=dx/L;e.dy=dy/L}}else if(e.c<=0&&L<190){e.c=3.5;e.tel=.45}}
  if(e.k=='clown'&&L<46){e.dead=1;G.mt.push({x:e.x,y:e.y,t:.6,T:.6,r:58,d:e.d*2,z:'bomb'});continue}
  if(e.k=='imp'){if(L<150){vx*=-.7;vy*=-.7}else if(L<200)s=0;if(e.c<=0&&L<340){e.c=3.6;G.mt.push({x:p.x+rnd(-30,30),y:p.y+rnd(-30,30),t:1.05,T:1.05,r:42,d:e.d*1.3,z:'bomb'})}}
  if(e.k=='cult'){if(L<200){vx*=-.6;vy*=-.6}else if(L<250)s=0;if(e.c<=0&&L<380){e.c=5;fx(G,{k:'boom',x:e.x,y:e.y,r:34,l:.3,c:'#c79bff'});if(G.en.length<120)for(let i=0;i<3;i++)spawn(G,'zom',e.x+rnd(-34,34),e.y+rnd(-34,34))}}
  if(e.af){e.at2=(e.at2||0)+dt;if(e.af.includes('fiery')&&(e.ff=(e.ff||0)-dt)<0){e.ff=.8;G.hz.push({x:e.x,y:e.y+8,r:30,l:2.4,d:e.d*.6,z:'fire'})}if(e.af.includes('frozen')&&(e.fc=(e.fc??2)-dt)<0){e.fc=3.6;for(let i=0;i<8;i++)G.es.push({x:e.x,y:e.y,vx:Math.cos(i*.785)*110,vy:Math.sin(i*.785)*110,l:3,d:e.d*.6,ice:1})}if(e.af.includes('warp')&&(e.wc=(e.wc??3)-dt)<0&&L>170){e.wc=5;const a=rnd(6.283);fx(G,{k:'boom',x:e.x,y:e.y,r:30,l:.3,c:'#d3a6ff'});e.x=p.x+Math.cos(a)*150;e.y=p.y+Math.sin(a)*150;fx(G,{k:'boom',x:e.x,y:e.y,r:30,l:.3,c:'#d3a6ff'})}}
  if(e.k=='ufo'||e.k=='witch'){if(L<180){vx*=-.5;vy*=-.5}else if(L<220)s=0;if(e.c<=0&&L<330){e.c=e.k=='witch'?3.8:3.2;const a0=Math.atan2(dy,dx);for(const a of e.k=='witch'?[-.3,0,.3]:[0])G.es.push({x:e.x,y:e.y,vx:Math.cos(a0+a)*122,vy:Math.sin(a0+a)*122,l:4,d:e.d})}}
  if(B){if(e.dash>0){e.dash-=dt;vx=e.dx;vy=e.dy;s=430}else if(e.spi>0){e.spi-=dt;s=0;e.sq=(e.sq||0)-dt;if(e.sq<=0){e.sq=.13;e.sa=(e.sa||0)+.37;for(const o of [0,Math.PI])G.es.push({x:e.x,y:e.y,vx:Math.cos(e.sa+o)*120,vy:Math.sin(e.sa+o)*120,l:5,d:e.d*.6})}}
   else if(e.tel>0){s=0;e.tel-=dt;if(e.tel<=0){const at=e.at;G.ev.push('atk');
     if(at=='dash'){e.dash=.55;e.dx=Math.cos(e.a);e.dy=Math.sin(e.a)}
     if(at=='ring'){const n=e.k[0]=='f'?20:14,o=rnd(6.283);for(let i=0;i<n;i++)G.es.push({x:e.x,y:e.y,vx:Math.cos(o+i*6.283/n)*135,vy:Math.sin(o+i*6.283/n)*135,l:5,d:e.d*.65})}
     if(at=='spiral')e.spi=2.2;if(at=='bats'||at=='slimes')for(let i=0;i<6;i++)spawn(G,at=='bats'?'bat':'mini',e.x+rnd(-45,45),e.y+rnd(-45,45));
     if(at=='warp'){const a=rnd(6.283);e.x=p.x+Math.cos(a)*150;e.y=p.y+Math.sin(a)*150;for(let i=0;i<8;i++)G.es.push({x:e.x,y:e.y,vx:Math.cos(i*.785)*105,vy:Math.sin(i*.785)*105,l:4,d:e.d*.6})}
     if(at=='cone')for(const v of [120,165,210])for(let i=-6;i<7;i++)G.es.push({x:e.x,y:e.y,vx:Math.cos(e.a+i*.1)*v,vy:Math.sin(e.a+i*.1)*v,l:4,d:e.d*.7});
     if(at=='apoc')for(let i=0;i<26;i++){const a=rnd(6.283),q=Math.sqrt(rnd())*ARENA;G.mt.push({x:G.ar.x+Math.cos(a)*q,y:G.ar.y+Math.sin(a)*q,t:1.15+i*.035,T:1.15+i*.035,r:50,d:e.d,z:'fire'})}
     if(at=='horde')for(let i=0;i<8;i++)spawn(G,i%4?'zom':'imp',e.x+rnd(-70,70),e.y+rnd(-70,70));
     if(at=='slam')for(let i=0;i<9;i++){const a=rnd(6.283),q=i?rnd(40,190):0;G.mt.push({x:p.x+Math.cos(a)*q,y:p.y+Math.sin(a)*q,t:.9+i*.07,T:.9+i*.07,r:46,d:e.d*.9,z:PL[G.pl].hz=='hand'?'bomb':PL[G.pl].hz})}
     if(at=='laser'){for(let i=0;i<4;i++){const a=e.a+i*1.5708,x=p.x-e.x,y=p.y-e.y,u=x*Math.cos(a)+y*Math.sin(a);fx(G,{k:'las',p:[e.x,e.y,e.x+Math.cos(a)*700,e.y+Math.sin(a)*700],l:.3,w:22,c:'#ff5a4e'});if(u>0&&Math.abs(y*Math.cos(a)-x*Math.sin(a))<20)hurt(G,e.d*1.2)}}}}
   else if(e.c<=0){const A=E[e.k].at;e.at=A[e.n++%A.length];e.c=(e.k[0]=='f'?2.3:2.7)*(e.hp<e.m/2?.7:1)*(e.k=='fin4'&&e.hp<e.m*.3?.6:1)+.8;e.tel=e.at=='laser'?.95:.75;e.a=Math.atan2(dy,dx)}}
  }
  if(B&&G.ar){const x=e.x-G.ar.x,y=e.y-G.ar.y,d=Math.hypot(x,y);if(d>ARENA-30){e.x=G.ar.x+x/d*(ARENA-30);e.y=G.ar.y+y/d*(ARENA-30);e.dash=0}}
  if(!B){const a=grid.get(key(e.x,e.y));if(a)for(let n=0;n<Math.min(5,a.length);n++){const o=a[n];if(o==e)continue;const x=e.x-o.x,y=e.y-o.y,q=x*x+y*y,R=(e.r+o.r)*.8;if(q<R*R&&q>.01){const l=Math.sqrt(q);e.x+=x/l*28*dt;e.y+=y/l*28*dt}}if(L>far)[e.x,e.y]=edge(G)}
  e.x+=(vx*s+e.kx)*dt;e.y+=(vy*s+e.ky)*dt;const q=Math.pow(.004,dt);e.kx*=q;e.ky*=q;if(vx)e.f=vx<0?-1:1;
  if(L<e.r+9&&!(e.fz>0))hurt(G,e.d);if(G.over)return}
 {G.bt=(G.bt||0)-dt;if(G.bt<=0){G.bt=.5;SRC='burn';const m=(1+G.t/170)*(S.T.flame>2?3:1);for(const e of G.en)if(!e.dead&&e.br>0){e.br-=.5;hit(G,e,7*m,0,0,1)}}}
 weapons(G,dt);if(G.sg.length)signature(G,dt);gearPowers(G,dt);
 for(const b of G.bm){b.t+=dt;const q=Math.max(0,Math.min(1,b.t/b.T));b.x=b.sx+(b.tx-b.sx)*q;b.y=b.sy+(b.ty-b.sy)*q;if(q>=1){b.dead=1;SRC=b.src||'fire';blast(G,b.tx,b.ty,b.r,b.d,{np:b.src?1:0,c:b.c});if(b.ic||b.st)near(b.tx,b.ty,b.r,e=>{if(b.ic)e.sl=b.ic;if(b.st)freeze(e,b.st)});if(b.sh)for(let i=0;i<b.sh;i++)shoot(G,b.tx,b.ty,rnd(6.283),260,{k:'shard',d:30,p:2,r:7,l:.6,sl:1});G.ev.push('boom');if(b.src=='meteor'&&S.tw('meteor'))G.pu.push({x:b.tx,y:b.ty,r:b.r*.6,d:b.d*.18,l:2.6,c:0,src:'meteor',f:1});if(!b.src&&!b.tw&&S.tw('fire'))G.bm.push({...b,dead:0,sx:b.tx,sy:b.ty,t:0,T:.3,d:b.d*.7,v:0,tw:1});if(b.v=='a')for(let i=0;i<4;i++){const a=rnd(6.283);G.bm.push({x:b.tx,y:b.ty,sx:b.tx,sy:b.ty,tx:b.tx+Math.cos(a)*78,ty:b.ty+Math.sin(a)*78,t:0,T:.35,r:46*S.a,d:27,v:0})}if(b.v=='b')G.pu.push({x:b.tx,y:b.ty,r:b.r*.7,d:18,l:2.6,c:0,src:'fire',f:1})}}
 for(const b of G.sh){if(b.rt!=null&&(b.rt-=dt)<=0){if(!b.bk){b.bk=1;b.h=[]}const a=Math.atan2(p.y-b.y,p.x-b.x),v=b.r>25?380:360;b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v;if(Math.hypot(p.x-b.x,p.y-b.y)<18)b.l=0}if(b.hom){const e=closest(G,b.x,b.y,300,b.h);if(e){const v=b.k=='spirit'?260:290,a=Math.atan2(e.y-b.y,e.x-b.x),q=Math.min(1,dt*7);b.vx+=(Math.cos(a)*v-b.vx)*q;b.vy+=(Math.sin(a)*v-b.vy)*q}}b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;SRC=b.src||b.k;if(b.em&&(b.et=(b.et||0)-dt)<=0){b.et=b.em;if(b.k=='orb'){b.oa+=2.1;const fr=b.ff&&(b.n=(b.n||0)+1)%3==0;shoot(G,b.x,b.y,b.oa,250,{k:fr?'fball':'shard',d:fr?26:b.sd,p:fr?1:2,r:fr?9:7,l:.75,sl:1,z:b.z?.12:0,ex:fr?50*S.a:0})}else{const e=mix(G.en.filter(q=>!q.dead&&(q.x-b.x)**2+(q.y-b.y)**2<14400*S.a)).slice(0,2);for(const q of e){fx(G,{k:'bolt',p:[b.x,b.y,q.x,q.y],l:.12});hit(G,q,30)}}SRC=b.src}near(b.x,b.y,b.r,e=>{if(b.p<=0||b.h.includes(e.i))return;b.h.push(e.i);b.p--;const v=Math.hypot(b.vx,b.vy)||1;if(b.ex){blast(G,b.x,b.y,b.ex,b.d,{np:0});if(G.w.pop?.fu!=null&&rnd()<.4&&G.bm.length<40){const a=rnd(6.283);G.bm.push({x:b.x,y:b.y,sx:b.x,sy:b.y,tx:b.x+Math.cos(a)*80,ty:b.y+Math.sin(a)*80,t:0,T:.35,r:58*S.a,d:46,v:0,src:'pop'})}}else{hit(G,e,b.d,b.vx/v*(b.kb||80),b.vy/v*(b.kb||80),b.k=='spirit'||b.np?1:0);if(b.sl)e.sl=Math.max(e.sl||0,1.2);if(b.z&&rnd()<b.z)freeze(e,1.3)}if(b.k=='fball'&&S.tw('fball')&&b.src=='fball')for(let j=0;j<3;j++){const a=rnd(6.283);G.bm.length<60&&G.bm.push({x:b.x,y:b.y,sx:b.x,sy:b.y,tx:b.x+Math.cos(a)*60,ty:b.y+Math.sin(a)*60,t:0,T:.25,r:38*S.a,d:15,v:0,src:'fball'})}if(b.b){const o=closest(G,b.x,b.y,260,b.h);if(o){const a=Math.atan2(o.y-b.y,o.x-b.x);b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v}}});if(b.p<=0)b.l=0}
 for(const u of G.pu){u.l-=dt;u.c-=dt;if(u.vx!=null){u.x+=u.vx*dt;u.y+=u.vy*dt;const e=closest(G,u.x,u.y,260);if(e){const a=Math.atan2(e.y-u.y,e.x-u.x),q=dt*2.5;u.vx+=(Math.cos(a)*105-u.vx)*q;u.vy+=(Math.sin(a)*105-u.vy)*q}}const t=u.c<=0;if(t)u.c=.3;SRC=u.src||'soda';near(u.x,u.y,u.r-8,e=>{if(!u.f)e.sl=.15;if(u.v&&!E[e.k].b){e.x+=(u.x-e.x)*(u.pl||1.8)*dt;e.y+=(u.y-e.y)*(u.pl||1.8)*dt}if(u.fr)e.br=3;if(u.fz&&t&&rnd()<.3)freeze(e,1.2);if(t)hit(G,e,u.d,0,0,u.f?1:0)})}
 for(const q of G.mt){q.t-=dt;if(q.t<=0){q.dead=1;SRC='wreck';const z=q.z;blast(G,q.x,q.y,q.r,14*(1+G.t/120),{c:HC[z]||'#ff8a3c'});G.ev.push(z=='hand'?'atk':'boom');if(Math.hypot(q.x-p.x,q.y-p.y)<q.r+6){hurt(G,q.d);if(z=='hand'||z=='ice')p.sl=z=='ice'?1.1:1.5}if(z=='pool'||z=='fire')G.hz.push({x:q.x,y:q.y,r:q.r*.85,l:z=='pool'?6:3.5,d:q.d*.8,z})}}
 for(const q of G.hz){q.l-=dt;if((q.x-p.x)**2+(q.y-p.y)**2<(q.r-4)**2){hurt(G,q.d);if(q.z=='pool')p.sl=.3}if(G.hz.length>60)G.hz.shift()}
 const eq=1-.08*(G.pa.cloak||0);for(const b of G.es){b.x+=b.vx*dt*eq;b.y+=b.vy*dt*eq;b.l-=dt;if((b.x-p.x)**2+(b.y-p.y)**2<196){hurt(G,b.d);if(b.ice)p.sl=1.4;b.l=0}}
 for(const g of G.gm){const x=p.x-g.x,y=p.y-g.y,L=Math.hypot(x,y);if(g.z||L<S.m){g.z=1;g.q=(g.q||120)+900*dt;const s=Math.min(L,g.q*dt);g.x+=x/(L||1)*s;g.y+=y/(L||1)*s;if(L<16){g.dead=1;G.xp+=g.v*S.x*(lastB(G.D)<3?1.3:G.D>10?1.25:1);G.ev.push('gem');if(S.z('kind')&&++G.gc%40==0){SRC='kind';blast(G,p.x,p.y,210*S.a,75*(1+G.t/170),{c:'#8fe3f0'})}if(S.h('boom')&&rnd()<.12){SRC='boom';blast(G,p.x,p.y,85*S.a,30*(1+G.t/150))}}}}
 for(const i of G.it)if(Math.hypot(i.x-p.x,i.y-p.y)<26){i.dead=1;if(i.k=='loot'){gain(G,i.it);continue}if(i.k=='heal'){G.hc=(G.hc||0)+1;if(G.ch=='mal')G.um=Math.min(100,G.um+5);else heal(G,30)}else G.gm.forEach(g=>g.z=1);G.ev.push('chest')}
 while(G.xp>=G.need){G.xp-=G.need;G.lv++;G.need=Math.round(1+G.lv*3+G.lv*G.lv*.72);G.pend++}
 if(G.si<2&&G.lv>=SLV[G.si]&&!G.sig)G.sig=1;
 for(const f of G.fx)f.l-=dt;
 const al=a=>a.filter(o=>!o.dead),li=a=>a.filter(o=>o.l>0);G.en=al(G.en);G.gm=al(G.gm);G.it=al(G.it);G.bm=al(G.bm);G.mt=al(G.mt);G.sh=li(G.sh);G.es=li(G.es);G.pu=li(G.pu);G.hz=li(G.hz);G.fx=li(G.fx)}
// Skill cards. An available evolution is always offered, and both versions show if both items are owned.
function takeSig(G,k){G.sg.push(k);G.si++;G.sig=0;G.p.inv=Math.max(G.p.inv,.8)}
const fits=(G,k)=>G.plan>=0&&(PLAN[G.plan][1].includes(k)||PLAN[G.plan][2].includes(k));
function deal(G){const SLOT=G.gr.lg.includes('pair')?2:5+(G.sg.includes('shelf')?1:0)+(G.gr.lg.includes('plenty')?1:0),PS=5+(G.sg.includes('shelf')?1:0)+(G.gr.lg.includes('plenty')?1:0);const ev=[],o=[],nw=Object.keys(G.w).length,np=Object.keys(G.pa).length,add=(c,w)=>{for(;w--;)o.push(c)};
 for(const k of [...Object.keys(W),...(G.w.hell?['hell']:[])]){const w=G.w[k];if(w){if(w.e)continue;if(w.l<5)add({k,t:'w'},3);else for(const v in W[k].e)if(G.pa[W[k].e[v][1]]||G.gr.lg.includes('devil'))ev.push({k,t:'e',v})}else if(nw<SLOT&&!G.ban.includes(k)&&(!G.deck||G.deck.includes(k)))add({k,t:'w'},1+(G.gr.tw.includes(k)?2:0)+(fits(G,k)?G.ht?6:2:0))}
 FU.forEach(([a,v,b,u],i)=>{if(G.w[a]?.e==v&&G.w[a].fu==null&&G.w[b]?.e==u&&G.w[b].fu==null)ev.unshift({k:a,t:'f',f:i})});
 if(G.ht)GF.forEach((g,i)=>{if(G.w[FU[g[0]][0]]?.fu==g[0]&&G.w[FU[g[1]][0]]?.fu==g[1])ev.unshift({k:'gf'+i,t:'g',f:i})});
 for(const k in P){const l=G.pa[k]||0;if(!l&&G.deck&&!G.deck.some(w=>Object.values(W[w].e).some(e=>e[1]==k)))continue;if(l?l<4:np<PS&&!G.ban.includes(k))add({k,t:'p'},l?2:Object.keys(G.w).some(q=>!G.w[q].e&&Object.values(W[q].e).some(x=>x[1]==k))?2:fits(G,k)?2:1);if(G.ht&&G.plan>=0&&(!l&&np<PS||l&&l<4)&&fits(G,k)&&!l)add({k,t:'p'},4)}
 const N=3+(G.ch=='critic'?1:0)+(G.re.includes('poster')?1:0),r=ev.slice(0,N);while(r.length<N&&o.length){const c=o.splice(Math.floor(rnd(o.length)),1)[0];if(!r.some(x=>x.k==c.k)){const l=c.t=='w'?(G.w[c.k]?.l||0):(G.pa[c.k]||0);if(rnd()<.09+.03*(G.pa.ticket||0)&&l+2<=(c.t=='w'?5:4))r.push({...c,r:1});else r.push(c)}}
 if(!r.length)r.push({t:'h'});return r}
function take(G,c){const n=c.r?2:1;if(c.t=='h'){G.hc=(G.hc||0)+1;if(G.ch=='mal')G.um=100;else heal(G,30)}
 if(c.t=='w'){const w=G.w[c.k];w?w.l=Math.min(5,w.l+n):G.w[c.k]={l:n,c:0}}
 if(c.t=='f'){const f=FU[c.f];G.w[c.k].fu=c.f;G.w[c.k].c=0;delete G.w[f[2]];G.ban.push(f[2])}
 if(c.t=='g'){for(const q of GF[c.f].slice(0,2)){const k=FU[q][0];delete G.w[k];if(!G.ban.includes(k))G.ban.push(k)}if(!G.w.cat)G.cats=[];G.w[c.k]={l:5,c:.2,h:0,gf:c.f}}
 if(c.t=='e'){G.w[c.k].e=c.v;G.w[c.k].c=0}
 if(c.t=='p'){const l=G.pa[c.k]||0,q=Math.min(4,l+n);G.pa[c.k]=q;if(c.k=='badge'){G.p.m+=20*(q-l);G.p.hp+=20*(q-l)}}
 G.pend--;G.p.inv=Math.max(G.p.inv,.8)}
const dealRel=G=>mix(Object.keys(REL).filter(k=>!G.re.includes(k))).slice(0,3);
function takeRel(G,k){if(k)G.re.push(k);G.rel--;G.p.inv=Math.max(G.p.inv,.8)}
const dealCur=()=>mix(Object.keys(CUR)).slice(0,2);
function takeCur(G,k){G.offer=0;if(k){G.cur=k;G.ct=45}G.p.inv=Math.max(G.p.inv,.8)}
const gold=G=>Math.round((G.kills/70+G.t/25+G.el*2+(G.win||G.end?40:0))*(1+.3*G.D)*(1+.1*(G.up.tk||0)+(G.gr.a.gf||0)/100)*(G.re.includes('gold')?2:1));
// A simple computer player: used for balance tests and behind the title screen.
function bot(G,skill=1){const p=G.p;let x=0,y=0,th=0;const see=skill?120:55;
 for(const e of G.en){if(e.fz>0)continue;const dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy)-e.r;if(d<see){const f=((see-d)/see)**2*(E[e.k].b?4:1.6);x+=dx/(d+e.r)*f;y+=dy/(d+e.r)*f;th=Math.max(th,1-d/see)}
  if(skill&&e.tel>0&&(e.at=='dash'||e.at=='laser')){const s=e.at=='laser'?1:1;x+=-Math.sin(e.a)*2*s;y+=Math.cos(e.a)*2*s}}
 for(const b of G.es){const dx=p.x-b.x,dy=p.y-b.y,d=Math.hypot(dx,dy);if(d<75){x+=dx/d*1.2;y+=dy/d*1.2}}
 for(const b of G.hz){const dx=p.x-b.x||1,dy=p.y-b.y,d=Math.hypot(dx,dy);if(d<b.r+16){x+=dx/d*1.6;y+=dy/d*1.6}}
 for(const b of G.mt){const dx=p.x-b.x||1,dy=p.y-b.y,d=Math.hypot(dx,dy);if(d<b.r+22){x+=dx/d*2;y+=dy/d*2}}
 if(G.ar){const dx=G.ar.x-p.x,dy=G.ar.y-p.y,d=Math.hypot(dx,dy);if(d>200){x+=dx/d*(d-200)/60;y+=dy/d*(d-200)/60}}
 let g=null,m=1e9;for(const q of [...G.gm,...G.it]){const d=(q.x-p.x)**2+(q.y-p.y)**2;if(d<m){m=d;g=q}}
 if(g&&th<.75){const d=Math.sqrt(m)||1;x+=(g.x-p.x)/d*.45;y+=(g.y-p.y)/d*.45}
 const L=Math.hypot(x,y);return L<.15?[0,0]:[x/L,y/L]}
function botPick(G,c){const n=sets(G),need=k=>Object.keys(G.w).some(q=>!G.w[q].e&&Object.values(W[q].e).some(x=>x[1]==k)),s=q=>(q.t=='g'?20:q.t=='f'?12:q.t=='e'?9+(FU.some(f=>f[0]==q.k&&f[1]==q.v&&G.w[f[2]]||f[2]==q.k&&f[3]==q.v&&G.w[f[0]])?2:0):q.t=='w'?(G.w[q.k]?5+G.w[q.k].l*.3:3.2+n[W[q.k].g]*.25):q.t=='p'?(G.pa[q.k]?2.4:need(q.k)?4.3:1.2)+n[P[q.k].g]*.2:0)+(q.r?1:0)+rnd(.6);return c.map(q=>[s(q),q]).sort((a,b)=>b[0]-a[0])[0][1]}
if(typeof module!='undefined')module.exports={takeSig,altar,newGame,practice,step,deal,take,bot,botPick,sets,dealRel,takeRel,dealCur,takeCur,ult,gold,rollItem,power,scrap,upCost,CRAFT,gearSum,mainVal,afVal};
