O=open('../last-clerk/draw.js').read()
i=O.index("const HOW=`"); D=O[:i]
def r(a,b,n=1):
    global D
    assert D.count(a)==n,(D.count(a),a); D=D.replace(a,b)
D=D.replace('last-clerk-','gravetide-')
r("nightSel=0;","place=0,plan=-1,slot='helm',gtab='wear';")
r("({v:1,rev:0,tk:0,up:{},ch:{clerk:1},night:0,evo:{},runs:0,best:get(REC)})","({v:1,rev:0,tk:0,es:0,up:{},ch:{clerk:1},far:0,evo:{},fus:{},lg:{},bag:[],eq:{},runs:0,best:null})")
r("if(M.best?.win&&!M.night)M.night=1;","place=M.far;")
r("put(SAV,M);if(mode=='title'&&menu)menu()","place=M.far;put(SAV,M);if(mode=='title'&&menu)menu()")
r("pat=x.createPattern(tile,'repeat')","pat=tiles.map(t=>x.createPattern(t,'repeat'))")
r("boss:[90,45,.9,'sawtooth',.1]","loot:[880,1320,.35,'triangle',.07],legend:[330,1760,.9,'triangle',.11],boss:[90,45,.9,'sawtooth',.1]")
r("x.fillStyle=pat;x.fillRect(L,Tp,VW+40,VH+40);","""x.fillStyle=pat[G.pl];x.fillRect(L,Tp,VW+40,VH+40);
 {const Q=150,pr=PROP[G.pl];for(let a=Math.floor(L/Q)-1;a<=(L+VW)/Q+1;a++)for(let b=Math.floor(Tp/Q)-1;b<=(Tp+VH)/Q+1;b++){const h=Math.abs(Math.imul(a*73856093^b*19349663,2654435761))>>>4;if(h%5<2)continue;const k=pr[h%pr.length],X=a*Q+(h>>5)%90,Y=b*Q+(h>>9)%90;x.fillStyle='#0004';x.beginPath();x.ellipse(X,Y+SP[k].height*1.1,SP[k].width*1.1,5,0,0,7);x.fill();spr(k,X,Y,2.4,h&64?1:-1)}}
 for(const q of G.hz){const f=q.z=='fire';x.globalAlpha=Math.min(1,q.l*1.5)*.75;ball(q.x,q.y,q.r,f?'#7d1f0c':'#2f5a24');ball(q.x,q.y,q.r*.78,f?'#e2521c':'#63a83c');x.fillStyle=f?'#ffdc78':'#c6ef8a';for(let i=0;i<5;i++)x.fillRect(q.x+Math.cos(i*2.4+T)*q.r*.5,q.y+Math.sin(i*1.7+T*1.3)*q.r*.5,4,4);x.globalAlpha=1}""")
r("const r=(fg.e?122:[64,72,78,86,96][fg.l-1])*S.a,k=fg.e=='b'?'#c0304a':fg.e?'#c9ecff':'#9fc4cf'","const r=fogR(fg),k=fg.e=='b'?'#c0304a':fg.e?'#c9ecff':'#9cc26a'")
r("u.f?'#a33a12':'#3b2015'","u.f?'#a33a12':u.fz?'#3d7f99':'#35521c'"); r("u.f?'#ff8a3c':'#6b3d22'","u.f?'#ff8a3c':u.fz?'#a4e0f2':'#83b83c'"); r("u.f?'#ffd23f':'#f0d3a4'","u.f?'#ffdc78':'#e2f5a4'")
r("ball(q.x,q.y,q.r,'#e23b3b');x.globalAlpha=1;ring(q.x,q.y,q.r*(1-q.t/q.T),'#ff5a4e',3);ring(q.x,q.y,q.r,'#ff5a4e',2)","ball(q.x,q.y,q.r,HC[q.z]);x.globalAlpha=1;ring(q.x,q.y,q.r*(1-q.t/q.T),'#fff6e4',3);ring(q.x,q.y,q.r,HC[q.z],3);if(q.z=='ice')spr('icex',q.x,q.y-q.t*260,2.6,1);if(q.z=='fire')spr('bulb',q.x-q.t*60,q.y-q.t*260,3,1);if(q.z=='hand'){x.fillStyle=C.G;for(let i=-2;i<3;i++)x.fillRect(q.x+i*11-3,q.y-16*(1-q.t/q.T),6,18)}")
r("for(const i of G.it)spr(i.k,i.x,i.y+Math.sin(T*4)*3,2.2,1);","""for(const i of G.it){if(i.k=='loot'){const c=RAR[i.it.r][1],h=60+i.it.r*34;const g=x.createLinearGradient(0,i.y-h,0,i.y);g.addColorStop(0,c+'00');g.addColorStop(1,c+'cc');x.fillStyle=g;const w=5+i.it.r*2+Math.sin(T*5)*1.5;x.fillRect(i.x-w/2,i.y-h,w,h);x.globalAlpha=.35;ball(i.x,i.y+4,15,c);x.globalAlpha=1;spr(i.it.s,i.x,i.y+Math.sin(T*4)*2,1.8,1)}else spr(i.k,i.x,i.y+Math.sin(T*4)*3,2.2,1)}""")
r("spr('cat',e.x,e.y-Math.abs(Math.sin(T*12+e.x*.02))*4,e.big?4.6:2,e.f)","const ft=G.w.cat?.fu!=null;if(ft){x.globalAlpha=.3;ball(e.x,e.y,46+Math.sin(T*9)*5,'#ff8a3c');x.globalAlpha=1}spr(ft?'tiger2':'cat',e.x,e.y-Math.abs(Math.sin(T*12+e.x*.02))*4,e.big?4.6:2,e.f);if(ft){x.fillStyle='#ffdc78';for(let i=0;i<7;i++)x.fillRect(e.x-28+i*9,e.y-22-(T*70+i*17)%26,4,6)}")
r("spr(e.k,e.x+(e.dn?Math.sin(T*18)*5:0)","spr(skin(G.pl,e.k),e.x"); r("e.dn?(T*6%2<1?1:-1):e.f||1","e.f||1")
r("e.dn?'#ff9cc0':'#bdf0ff');x.globalAlpha=1}}","e.dn?'#7fae4a':'#bdf0ff');x.globalAlpha=1}if(e.nm){x.textAlign='center';x.font='400 20px \"Jersey 10\",monospace';const t=e.nm+' the '+e.af.map(a=>AFX[a][0]).join(' '),y=e.y-e.r-20;x.fillStyle='#140d10';x.fillText(t,e.x+1.5,y+1.5);x.fillStyle=AFX[e.af[0]][1];x.fillText(t,e.x,y);x.fillStyle='#140d10';x.fillRect(e.x-23,y+4,46,6);x.fillStyle='#d8352f';x.fillRect(e.x-21,y+6,42*Math.max(0,e.hp/e.m),2)}}")
r("if(e.el)ring(e.x,e.y+e.r,e.r*1.2,'#ff5a4e',3);","if(e.el)ring(e.x,e.y+e.r,e.r*1.2,AFX[e.af[0]][1],3);")
r("B?e.r/7.2:e.k=='sla'?2.3","B?(e.k[0]=='f'?e.r/8.6:e.r/7.2):e.k=='sla'?2.2"); r("e.k=='bat'?1.7:2)","e.k=='bat'?(G.pl==1?1.5:1.7):2)")
r("fly=e.k=='bat'||","fly=e.k=='bat'&&G.pl!=1||"); r("e.k=='bat'?1+Math.sin","e.k=='bat'&&G.pl!=1?1+Math.sin")
r("const n=(w.e?8:[2,3,3,4,5][w.l-1])+S.n,r=tapeR","const n=tapeN(w),r=tapeR")
r("x.fillStyle='#d8f6ff';x.beginPath();x.moveTo(uf.x-20","x.fillStyle=uf.fu!=null?'#7fd4ff':'#ffd9d0';x.beginPath();x.moveTo(uf.x-20"); r("ball(uf.x,uf.y,88*S.a,'#6fe0ee')","ball(uf.x,uf.y,88*S.a,uf.fu!=null?'#3d8fd0':'#c0304a')")
r("if(b.k=='disc'){x.save()","if(b.k=='wave'){x.save();x.translate(b.x,b.y);x.rotate(Math.atan2(b.vy,b.vx));x.globalAlpha=Math.min(1,b.l*3);x.strokeStyle='#fff6e4';x.lineWidth=4;x.beginPath();x.arc(-b.r*.6,0,b.r*1.2,-1,1);x.stroke();x.restore();x.globalAlpha=1}else if(b.k=='disc'){const fd=G.w.disc?.fu;if(fd!=null){x.globalAlpha=.4;ball(b.x,b.y,b.r*1.5,fd==4?'#ffb84a':'#7fd4ff');x.globalAlpha=1}x.save()")
r("spr('crow',b.x","spr(b.src=='crow'&&G.w.crow?.fu!=null?'crow2':'crow',b.x"); r("spr('ticket',b.x,b.y,1.4,1);","{x.save();x.translate(b.x,b.y);x.rotate(Math.atan2(b.vy,b.vx)+.8);x.drawImage(SP.kat,-10,-10,20,20);x.restore()}")
r("else x.drawImage(SP.kern,b.x-b.r,b.y-b.r,b.r*2,b.r*2)","else{x.save();x.translate(b.x,b.y);x.rotate(Math.atan2(b.vy,b.vx)+1.57);x.drawImage(SP.kern,-b.r*.7,-b.r*1.3,b.r*1.4,b.r*2.6);x.restore()}")
r("x.drawImage(SP.fire,-10,-10,20,20)","x.drawImage(b.src=='cind'?SP.bulb:SP.fire,-10,-10,20,20)")
r("ball(b.x,b.y,6,'#ff5a4e')","ball(b.x,b.y,6,b.ice?'#8fe0f5':'#ff5a4e')")
r(" for(const f of G.fx)if(f.k!='n')effect(f);"," for(const f of G.fx)if(f.k!='n')effect(f);\n if(G.pl!=2){const g=x.createRadialGradient(p.x,p.y,150,p.x,p.y,Math.max(VW,VH)*.62);g.addColorStop(0,'#0a060800');g.addColorStop(1,'#0a0608c0');x.fillStyle=g;x.fillRect(L,Tp,VW+40,VH+40)}")

# ---- gothic world, elemental spells
i0=D.index(" {const Q=150,pr=PROP[G.pl]"); i1=D.index("\n",i0)
D=D[:i0]+""" {const Q=640,mk=MARK[G.pl];for(let a=Math.floor(L/Q)-1;a<=(L+VW)/Q+1;a++)for(let b=Math.floor(Tp/Q)-1;b<=(Tp+VH)/Q+1;b++){const h=hash(a+9,b-5);if(h%3==0)continue;const X=a*Q+(h>>4)%300,Y=b*Q+(h>>8)%300;x.globalAlpha=.55+(G.pl==0||G.pl==3?Math.sin(T*1.6+h)*.2:0);x.drawImage(mk,X,Y,288,230);x.globalAlpha=1}}
 const props=[];{const Q=128,pr=PROP[G.pl];for(let a=Math.floor(L/Q)-1;a<=(L+VW)/Q+1;a++)for(let b=Math.floor(Tp/Q)-1;b<=(Tp+VH)/Q+1;b++){const h=hash(a,b);if(h%5<2)continue;const[k,s,gl]=pr[(h>>3)%pr.length],kk=SP[k+'_'+G.pl]?k+'_'+G.pl:k,i=SP[kk],X=a*Q+(h>>5)%80,Y=b*Q+(h>>9)%80,H=i.height*s;x.fillStyle='#0007';x.beginPath();x.ellipse(X,Y,i.width*s*.5,5,0,0,7);x.fill();props.push({pr:kk,x:X,y:Y,s,H,w:i.width*s,f:h&64?1:-1,gl,h})}}"""+D[i1:]
r("x.fillStyle=pat[G.pl];","x.fillStyle=pat[G.D%16];")
r("function draw(){","const hash=(a,b)=>{let h=Math.imul(a,73856093)^Math.imul(b,19349663)^Math.imul(G.D%16+1,83492791);h=Math.imul(h^h>>>15,2246822519);h=Math.imul(h^h>>>13,3266489917);return(h^h>>>16)>>>4},glow=(X,Y,R,c)=>{x.globalCompositeOperation='lighter';x.drawImage(light(c),X-R,Y-R,R*2,R*2);x.globalCompositeOperation='source-over'};\nfunction draw(){")
r("{...p,me:1}].sort","{...p,me:1},...props].sort")
r(" for(const e of D){x.fillStyle='#04141688'"," for(const e of D){if(e.pr){const near=e.H>36&&Math.abs(e.x-p.x)<e.w/2+16&&p.y<e.y&&p.y>e.y-e.H-14;x.globalAlpha=near?.45:1;spr(e.pr,e.x,e.y-e.H/2+4,e.s,e.f);x.globalAlpha=1;continue}x.fillStyle='#04141688'")
i0=D.index(" if(G.pl!=2){const g=x.createRadialGradient"); i1=D.index("\n",i0)
D=D[:i0]+""" // Darkness, lights and fog
 {const dk=DARK[G.pl],F=calm.matches?0:Math.sin(T*7)*5+Math.sin(T*13)*3,g=x.createRadialGradient(p.x,p.y,120+F,p.x,p.y,Math.max(VW,VH)*.6);g.addColorStop(0,`rgba(${dk},0)`);g.addColorStop(.55,`rgba(${dk},.42)`);g.addColorStop(1,`rgba(${dk},.88)`);x.fillStyle=g;x.fillRect(L,Tp,VW+40,VH+40);glow(p.x,p.y,190+F*2,'#7a5230');
  for(const e of props)if(e.gl){const f=Math.sin(T*8+e.h)*5;glow(e.x,e.y-e.H*.6,78+f,e.gl)}
  for(const e of props)if(e.h%9==4&&Math.sin(T*.9+e.h)>.2&&Math.sin(T*.9+e.h)<.985){const d=Math.hypot(e.x-p.x,e.y-p.y);if(d>230){x.fillStyle='#ff3b2e';x.fillRect(e.x+34,e.y-20,3,3);x.fillRect(e.x+43,e.y-20,3,3)}}
  const fo=FOGC[G.pl];x.globalAlpha=LV[G.D%16].dark?.5:.2;for(const [sx,sy,z] of [[13,5,900],[-9,7,1300]]){const ox=((T*sx)%z+z)%z,oy=((T*sy)%z+z)%z;for(let a=Math.floor((L-ox)/z);a*z+ox<L+VW+40;a++)for(let b=Math.floor((Tp-oy)/z);b*z+oy<Tp+VH+40;b++)x.drawImage(fo,a*z+ox,b*z+oy,z,z)}x.globalAlpha=1;
  if(LV[G.D%16].dark&&!G.boss){const g=x.createRadialGradient(p.x,p.y,130,p.x,p.y,330);g.addColorStop(0,'#0a122000');g.addColorStop(1,'#0a1220d8');x.fillStyle=g;x.fillRect(L,Tp,VW+40,VH+40)}}"""+D[i1:]
r("else if(b.k=='spirit')","else if(SHOT[b.k])SHOT[b.k](b,T);else if(b.k=='spirit')")
r("function effect(f){const p=G.p;","""const turn=(b,k,w,h,o=0)=>{x.save();x.translate(b.x,b.y);x.rotate(Math.atan2(b.vy,b.vx)+o);x.drawImage(SP[k],-w/2,-h/2,w,h);x.restore()},zig=(X,Y,R,n,T,c)=>{x.strokeStyle=c;x.lineWidth=2;for(let i=0;i<n;i++){const a=i*6.283/n+Math.floor(T*18)*1.7;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a+.35)*R*.6,Y+Math.sin(a+.35)*R*.6);x.lineTo(X+Math.cos(a)*R*1.25,Y+Math.sin(a)*R*1.25);x.stroke()}};
const SHOT={bolt:(b,T)=>{const a=Math.atan2(b.vy,b.vx),c=Math.cos(a),s=Math.sin(a);for(const [k,w] of [['#5ab4f0',4],['#fff',1.5]]){x.strokeStyle=k;x.lineWidth=w;x.beginPath();for(let i=0;i<5;i++){const o=i%4?((Math.floor(T*24)+i)%2?6:-6):0,u=i*9-22;x[i?'lineTo':'moveTo'](b.x+c*u-s*o,b.y+s*u+c*o)}x.stroke()}},
 bzap:(b,T)=>{glow(b.x,b.y,b.r*2.6,'#3d8fd0');ball(b.x,b.y,b.r*.75,'#7fd4ff');ball(b.x,b.y,b.r*.45,'#fff');zig(b.x,b.y,b.r,6,T,'#d8f3ff')},
 fball:(b,T)=>{glow(b.x,b.y,b.r*3.4,'#d0561f');const v=Math.hypot(b.vx,b.vy)||1;for(let i=1;i<5;i++)ball(b.x-b.vx/v*i*b.r*.62,b.y-b.vy/v*i*b.r*.62+Math.sin(T*30+i)*2,b.r*(.85-i*.16),['','#ff8a3c','#e2521c','#a8321a','#5c1a10'][i]);ball(b.x,b.y,b.r,'#ff8a3c');ball(b.x+b.vx/v*2,b.y+b.vy/v*2,b.r*.6,'#ffdc78');ball(b.x+b.vx/v*3,b.y+b.vy/v*3,b.r*.3,'#fff6e4')},
 orb:(b,T)=>{glow(b.x,b.y,b.r*3,b.ff?'#8a5ad0':'#3d8fd0');x.save();x.translate(b.x,b.y);x.rotate(T*5);const s=b.r*2.5;x.drawImage(SP.orb,-s/2,-s/2,s,s);x.restore();if(b.ff)ball(b.x,b.y,b.r*.4,'#ff8a3c')},
 shard:b=>turn(b,'spear',b.r*2.3,b.r*2.1,.785),spear:b=>{turn(b,'spear',b.r*4.4,b.r*4,.785)}};
function effect(f){const p=G.p;
 if(f.k=='nova'){const q=1-f.l/.35,R=f.r*(.25+q*.75);x.globalAlpha=(1-q)*.35;ball(f.x,f.y,R,'#8fd0ff');x.globalAlpha=1-q*.8;ring(f.x,f.y,R,'#e6f7ff',5);for(let i=0;i<14;i++){const a=i*.449;x.fillStyle=i%2?'#fff':'#8fe0f5';x.fillRect(f.x+Math.cos(a)*R-3,f.y+Math.sin(a)*R-3,6,6)}}
 if(f.k=='pil'){const q=f.l/.3;x.globalAlpha=q;for(const [w,c] of [[1.5,'#a8321a'],[1,'#ff8a3c'],[.5,'#ffdc78']]){x.fillStyle=c;x.fillRect(f.x-f.r*w/2,f.y-f.r*3.4*(1.2-q*.5),f.r*w,f.r*3.6*(1.2-q*.5))}}""")
r("x.translate(b.x,b.y-Math.sin(q*Math.PI)*(b.d<30&&!b.v?26:60));x.rotate(T*10);","x.translate(b.x,b.y-(b.src=='meteor'?0:Math.sin(q*Math.PI)*(b.d<30&&!b.v?26:60)));if(b.src!='meteor')x.rotate(T*10);")
r("for(const b of G.bm){const q=b.t/b.T;x.save();","for(const b of G.bm){if(b.t<0)continue;const q=b.t/b.T;if(b.src=='meteor'){x.globalAlpha=.3+q*.3;ring(b.tx,b.ty,b.r*q,'#ff8a3c',3);x.globalAlpha=1;glow(b.x,b.y,b.r*.9,'#d0561f');const s=b.r*.06;x.save();x.translate(b.x,b.y);x.rotate(3.14);spr('meteor',0,0,s,-1);x.restore();continue}x.save();")
r("for(const u of G.pu){","for(const u of G.pu){if(u.tn){glow(u.x,u.y,u.r*1.9,'#d0561f');for(let i=0;i<9;i++){const a=T*9+i*.9,h=i*8,q=u.r*(.25+i*.085);x.fillStyle=['#ffdc78','#ff8a3c','#e2521c'][i%3];x.fillRect(u.x+Math.cos(a)*q-7,u.y-h-4,14,7);x.fillRect(u.x-Math.cos(a)*q*.7-5,u.y-h,10,6)}continue}if(u.src=='wall'){glow(u.x,u.y-6,u.r*1.7,'#d0561f');for(let i=-1;i<2;i++){const h=u.r*(1.3+Math.sin(T*11+i*2+u.x)*.3)*Math.min(1,u.l*3);for(const [w,c,k] of [[13,'#a8321a',1],[9,'#ff8a3c',.78],[5,'#ffdc78',.45]]){x.fillStyle=c;x.fillRect(u.x+i*u.r*.55-w/2,u.y+6-h*k,w,h*k)}}continue}")
r("if(e.fz>0){x.globalAlpha=.45;","if(e.br>0){for(let i=0;i<4;i++){x.fillStyle=i%2?'#ffdc78':'#ff8a3c';x.fillRect(e.x-e.r*.7+i*e.r*.45,e.y+e.r*.4-(T*46+i*13+e.ph*9)%(e.r*1.8),4,5)}}if(e.fz>0){x.globalAlpha=.45;")
r("if(e.at=='dash'){","if(e.at=='cone'){x.save();x.translate(e.x,e.y);x.rotate(e.a);x.fillStyle='#e2521c55';x.beginPath();x.moveTo(0,0);x.arc(0,0,420,-.62,.62);x.fill();x.restore()}else if(e.at=='dash'){")
r("const blank=()=>","// The first version had 4 places; each became 4 levels.\nconst up16=m=>{if(m&&m.v<2){m.v=2;const f=l=>l*4;m.far=f(m.far||0);for(const i of [...(m.bag||[]),...Object.values(m.eq||{})])i.l=f(i.l);if(m.best)m.best.D=f(m.best.D)}return m};\nconst blank=()=>")
D=D.replace("({v:1,rev:0","({v:2,rev:0")
r("...get(SAV)}","...up16(get(SAV))}"); r("...JSON.parse(JSON.stringify(r))}","...up16(JSON.parse(JSON.stringify(r)))}")
# hud
D=D.replace('class="px"','class="px"')
i=D.index("function hud(){") if "function hud(){" in D else None
OH=O[O.index("function hud(){"):O.index("// Screens")]
def h(a,b):
    global D
    assert D.count(a)==1,(D.count(a),a); D=D.replace(a,b)
h("G.kills+' down'","G.kills+' slain'"); h("alt=\"${G.w[k].e?W[k].e[G.w[k].e][0]:W[k].n}\">${G.w[k].e?'Max':G.w[k].l}</span>`","alt=\"${wname(k,G.w[k])}\">${G.w[k].fu!=null?'Fused':G.w[k].e?'Max':G.w[k].l}</span>`")
h("class=\"${G.w[k].e?'e':''}\"","class=\"${G.w[k].fu!=null?'fu':G.w[k].e?'e':''}\""); h("w.l,w.e]","w.l,w.e,w.fu]")
h("const b=G.boss&&","const p=G.p;$('orb').firstChild.style.height=Math.max(0,p.hp/p.m*100)+'%';$('orb').lastChild.textContent=Math.ceil(p.hp);const b=G.boss&&")
h("function hud(){","const wname=(k,w)=>w?.fu!=null?FU[w.fu][4]:w?.e?W[k].e[w.e][0]:W[k].n;\nfunction hud(){")
h("$('msg').textContent=t;msgT=s","$('msg').textContent=t;$('msg').style.color='';msgT=s")

# ---- easy to read fights: your own effects go on one layer under the monsters and fade when it gets busy; everything that can hurt you is bright pink and drawn last
r("c=$('c'),x=c.getContext('2d'),","c=$('c'),")
r("let G,mode='title',","let x=c.getContext('2d'),busy=0,eff=get('gravetide-eff')||'auto';const mainX=x,lay=document.createElement('canvas'),layX=lay.getContext('2d'),BAD='#ff2d95';\nlet G,mode='title',")
r("c.width=w*d;c.height=h*d;","c.width=lay.width=w*d;c.height=lay.height=h*d;")
r("sh=calm.matches?0:shake;","sh=calm.matches?0:shake*(1-busy*.6);")
def cut(a,b):
    global D
    i=D.index(a); j=D.index(b,i); s=D[i:j]; D=D[:i]+D[j:]; return s
fog=cut(" const fg=G.w.fog;if(fg)"," for(const q of G.mt){"); mt=cut(" for(const q of G.mt){"," const vis=(o,m=40)")
own=cut(" if(G.w.beam?.e=='a'){ray("," for(const b of G.es)"); cut(" for(const b of G.es)"," for(const f of G.fx)if(f.k!='n')effect(f)"); fxs=cut(" for(const f of G.fx)if(f.k!='n')effect(f);"," // Darkness")
i=D.index("if(e.tel>0){if(e.at=='cone')"); j=D.index("\n",i); tel=D[i:j]; D=D[:i]+D[j:]
tel=tel.replace("#e2521c55","#ff2d9555").replace("#e23b3b66","#ff2d9566").replace("#e23b3b77","#ff2d9577").replace("'#ff5a4e'","BAD")
mt=mt.replace("ring(q.x,q.y,q.r*(1-q.t/q.T),'#fff6e4',3);ring(q.x,q.y,q.r,HC[q.z],3)","x.globalAlpha=.3;ball(q.x,q.y,q.r*(1-q.t/q.T),BAD);x.globalAlpha=1;ring(q.x,q.y,q.r,'#12060e',6);ring(q.x,q.y,q.r,BAD,3)").replace("x.globalAlpha=.35;ball(q.x,q.y,q.r,HC[q.z])","x.globalAlpha=.22;ball(q.x,q.y,q.r,BAD)")
assert mt.count('BAD')==3
r(" const vis=(o,m=40)",""" // Your own effects
 {let n=G.sh.length*.5+G.pu.length+G.bm.length;for(const f of G.fx)if(f.k!='n'&&f.k!='puff')n++;busy+=(Math.min(1,Math.max(0,n-8)/45)-busy)*.05;x=layX;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.setTransform(mainX.getTransform());x.imageSmoothingEnabled=false;
"""+fog+own+fxs+""" x=mainX;x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=eff=='full'?1:eff=='faint'?.3:1-busy*.55;x.drawImage(lay,0,0);x.restore()}
 const vis=(o,m=40)""")
sat=cut(" if(G.cur=='mute'){"," if(p.inv>.3")
r(" x.textAlign='center';for(const f of G.fx)if(f.k=='n'){",sat.replace("{x.globalComposite","{x.save();x.setTransform(1,0,0,1,0,0);x.globalComposite",1).rstrip()[:-1]+""";x.restore()}
 // Everything that can hurt you
 for(const q of G.hz){x.setLineDash([9,6]);ring(q.x,q.y,q.r,BAD,3);x.setLineDash([])}
"""+mt+""" for(const e of G.en){if(e.dead||!vis(e,460))continue;const B=E[e.k].b;"""+tel+"""}
 if(!G.over)ring(p.x,p.y+15,17,'#fff',2);
 for(const b of G.es){ball(b.x,b.y,10.5,'#12060e');ball(b.x,b.y,8.5,BAD);ball(b.x,b.y,4,'#fff')}
 x.textAlign='center';for(const f of G.fx)if(f.k=='n'&&(f.cr||busy<.45)){""")

r("e.fl>0||e.tel>0&&T*16%2<1","e.fl>0&&busy<.3||e.tel>0&&T*16%2<1")
r("x.globalAlpha=near?.45:1;spr(e.pr","x.globalAlpha=near?.4:1-busy*.6;spr(e.pr")
i=D.index("  if(e.me){"); j=D.index("\n",i); D=D[:i]+"  if(e.me)continue;"+D[j:]
r(" if(!G.over)ring(p.x,p.y+15,17,'#fff',2);"," if(!G.over)ring(p.x,p.y+15,17,'#fff',2);x.globalAlpha=p.inv<=0||T*20%2<1||mode=='card'?1:.5;spr('h_'+G.ch,p.x,p.y-(p.st>0?0:Math.abs(Math.sin(p.mv*13))*4),2.1,p.f,0,p.st>0?1+Math.sin(T*4)*.03:1);x.globalAlpha=1;")
r("x.globalAlpha=.22;ball(q.x,q.y,q.r,BAD)","x.globalAlpha=.13;ball(q.x,q.y,q.r,BAD)"); r("x.globalAlpha=.3;ball(q.x,q.y,q.r*(1-q.t/q.T),BAD)","x.globalAlpha=.22;ball(q.x,q.y,q.r*(1-q.t/q.T),BAD)")
r("for(const f of G.fx)if(f.k=='n'&&(f.cr||busy<.45)){","let ns=G.fx.filter(f=>f.k=='n');if(busy>.3)ns=ns.sort((a,b)=>b.v-a.v).slice(0,7);for(const f of ns){")
r("spr(i.it.s,i.x","spr(itk(i.it),i.x")

# fused weapons show their own picture in the row of things you own
r('<img src="${IC[k]}" alt="${wname(k,G.w[k])}">','<img src="${IC[G.w[k].fu!=null?"fu"+G.w[k].fu:k]}" alt="${wname(k,G.w[k])}">')
r("runs:0,best:null})","runs:0,best:null,st:{},ac:{},hw:{},gf:{},ht:0,hon:1})")
r("over=(h,wide)=>{","over=(h,wide)=>{$('ach').hidden=true;")
# ---- test mode keeps its own save
r("let x=c.getContext('2d'),busy=0","let real=null,x=c.getContext('2d'),busy=0")
r("function save(){M.rev++;put(SAV,M);push()}","function save(){M.rev++;if(real){put('gravetide-test',M);return}put(SAV,M);push()}")
r("async function push(){if(!cloud||!ready)return;","async function push(){if(real||!cloud||!ready)return;")
r("if(r&&r.rev>M.rev){M={...blank(),...up16(JSON.parse(JSON.stringify(r)))};","if(real){if(r&&r.rev>real.rev){real={...blank(),...up16(JSON.parse(JSON.stringify(r)))};put(SAV,real)}return}if(r&&r.rev>M.rev){M={...blank(),...up16(JSON.parse(JSON.stringify(r)))};")
# ---- the nine later weapons: wind, hammer, chakram, curse, roots and hail
r("const SHOT={","""const SHOT={gale:(b,T)=>{x.save();x.translate(b.x,b.y);x.rotate(Math.atan2(b.vy,b.vx));for(let i=0;i<3;i++){x.globalAlpha=Math.min(1,b.l*3)*(.85-i*.25);x.strokeStyle=i%2?'#e9fff6':'#7ff0c0';x.lineWidth=Math.max(3,b.r*.16);x.beginPath();x.arc(-b.r*(.7+i*.45),0,b.r*1.15,-.95,.95);x.stroke()}x.restore();x.globalAlpha=1},
razr:(b,T)=>{x.save();x.translate(b.x,b.y);x.rotate(Math.atan2(b.vy,b.vx)+Math.PI);const s=b.r>25?b.r*2.3:b.r*3.3;x.drawImage(SP.razr,-s*.45,-s/2,s*.85,s);x.restore()},
chak:(b,T)=>{if(b.r>25){x.globalAlpha=.3;ball(b.x,b.y,b.r*1.2,G.w.chak?.fu!=null?'#e2402c':'#dfe6f2');x.globalAlpha=1}x.save();x.translate(b.x,b.y);x.rotate(T*18);const s=b.r*2.4;x.drawImage(SP.chak,-s/2,-s/2,s,s);x.restore()},
""")
r(" for(const u of G.pu){if(u.tn){"," for(const u of G.pu){if(u.wn){const q=Math.min(1,u.l*2),C=u.fr?['#ffdc78','#ff8a3c','#e2521c']:['#e9fff6','#7ff0c0','#2f9a7a'];glow(u.x,u.y,u.r*1.7,u.fr?'#d0561f':'#1f7a5c');x.globalAlpha=q*.85;const n=Math.round(8+u.r*.06);for(let i=0;i<n;i++){const a=T*10+i*.8,h=i*u.r*.17,w=u.r*(.18+i*.8/n),z=5+u.r*.07;x.fillStyle=C[i%3];x.fillRect(u.x+Math.cos(a)*w-z,u.y-h-z/2+Math.sin(a)*w*.3,z*2,z);x.fillRect(u.x-Math.cos(a)*w*.8-z*.7,u.y-h-Math.sin(a)*w*.3,z*1.4,z)}x.globalAlpha=1;continue}if(u.tn){")
r("const q=b.t/b.T;if(b.src=='meteor'){","const q=b.t/b.T;if(b.src=='hail'||b.src=='ham'){x.globalAlpha=.25+q*.3;ring(b.tx,b.ty,b.r*q,b.src=='ham'?'#ffd9a0':'#bdeeff',2);x.globalAlpha=1;const s=b.src=='ham'?b.r*.9:Math.max(15,b.r*.75);x.drawImage(b.src=='ham'?SP.ham:SP.ice1,b.x-s/2,b.y-s*.8,s,s);continue}if(b.src=='meteor'){")
r(" if(f.k=='puff'){",""" if(f.k=='ham'){const q=1-f.l/.3,s=f.r*1.15;x.save();x.translate(f.x,f.y-f.r*.9*Math.max(0,1-q*4));x.globalAlpha=Math.min(1,f.l*8);x.rotate(3.14);x.drawImage(SP.ham,-s/2,-s*.25,s,s);x.restore();x.globalAlpha=1-q;x.fillStyle='#d9a066';for(let i=0;i<10;i++){const a=i*.628;x.fillRect(f.x+Math.cos(a)*f.r*q-4,f.y+Math.sin(a)*f.r*q-4,8,8)}}
 if(f.k=='root'){const q=1-f.l/.55,g=Math.min(1,q*5)*(q>.7?(1-q)/.3:1),n=Math.round(6+f.r*.12);for(let i=0;i<n;i++){const a=i*2.4,d=f.r*Math.sqrt((i+.5)/n)*.9,h=(16+(i*7)%11)*g,X=f.x+Math.cos(a)*d,Y=f.y+Math.sin(a)*d,l=(i%3-1)*4;for(const [w,c] of [[9,'#2c4a22'],[5,'#8cc060']]){x.strokeStyle=c;x.lineWidth=w*.8;x.beginPath();x.moveTo(X,Y+5);x.lineTo(X+l,Y+5-h);x.stroke()}}}
 if(f.k=='ward'){const q=1-f.l/.35,R=f.r*(.45+q*.55);x.globalAlpha=(1-q)*.2;ball(f.x,f.y,R,'#7ff0c0');x.globalAlpha=1-q*.85;for(let i=0;i<5;i++){x.strokeStyle=i%2?'#e9fff6':'#7ff0c0';x.lineWidth=5;x.beginPath();x.arc(f.x,f.y,R*(1-i%2*.14),i*1.257+q*3,i*1.257+q*3+.85);x.stroke()}}
 if(f.k=='puff'){""")
r("  if(e.br>0){for(let i=0;i<4;i++)","  if(e.hx>0){x.globalAlpha=.35;ball(e.x,e.y,e.r*1.15,'#7a3fc0');x.globalAlpha=1;x.drawImage(SP.hex,e.x-9,e.y-e.r-22+Math.sin(T*12)*2,18,14)}if(e.br>0){for(let i=0;i<4;i++)")
# ---- the secret hero: his breath, his demons, his size, and the altar that hides him
r(" if(f.k=='puff'){"," if(f.k=='breath'){const q=1-f.l/.32,n=f.h>3?46:26;for(let i=0;i<n;i++){const s=(i*.618)%1,a=f.a+(f.h>3?i/n*6.283:((i*.377)%1*2-1)*f.h),d=f.r*Math.min(1,(.15+q*1.1)*(.35+s*.75)),z=(5+d*.075)*(1-q*.5);x.globalAlpha=(1-q)*.85;x.fillStyle=['#e2521c','#ff8a3c','#ffdc78'][i%3];x.fillRect(p.x+Math.cos(a)*d-z/2,p.y-4+Math.sin(a)*d-z/2,z,z)}}\n if(f.k=='puff'){")
r("...G.cats.map(q=>({...q,ct:1})),","...G.cats.map(q=>({...q,ct:1})),...(G.dem||[]).map(q=>({...q,dm:1})),")
r("  if(e.me)continue;","  if(e.dm){glow(e.x,e.y,34,'#d0561f');spr('demon',e.x,e.y-Math.abs(Math.sin(T*10+e.x*.05))*3,1.7,e.f);continue}if(e.me)continue;")
r("x.beginPath();x.ellipse(e.x,e.y+(e.me?17:e.ct?","x.beginPath();e.r??=10;x.ellipse(e.x,e.y+(e.me?17:e.ct?")
r("spr('h_'+G.ch,p.x,p.y-(p.st>0?0:Math.abs(Math.sin(p.mv*13))*4),2.1,p.f","spr('h_'+G.ch,p.x,p.y-(S.z('huge')?16:0)-(p.st>0?0:Math.abs(Math.sin(p.mv*13))*4),S.z('huge')?3.6:2.1,p.f")
r(" const D=[...G.en.filter"," if(G.alt&&vis(G.alt,160)){const a=G.alt;glow(a.x,a.y,150+Math.sin(T*3)*12,'#c02a1a');x.fillStyle='#ff6b3c33';x.fillRect(a.x-16,a.y-520,32,520);x.fillStyle='#ffdc7844';x.fillRect(a.x-6,a.y-520,12,520);spr('altar',a.x,a.y,3.4,1)}\n const D=[...G.en.filter")
r(" // Everything that can hurt you"," if(G.alt&&G.t>45&&!G.boss&&!vis(G.alt,0)){const a=Math.atan2(G.alt.y-p.y,G.alt.x-p.x),R=Math.min(VW,VH)*.36,X=p.x+Math.cos(a)*R,Y=p.y+Math.sin(a)*R;x.save();x.translate(X,Y);x.rotate(a);x.globalAlpha=.6+Math.sin(T*4)*.3;x.fillStyle='#140d10';x.beginPath();x.moveTo(17,0);x.lineTo(-11,-13);x.lineTo(-11,13);x.fill();x.fillStyle='#e8b84a';x.beginPath();x.moveTo(12,0);x.lineTo(-8,-9);x.lineTo(-8,9);x.fill();x.restore()}\n // Everything that can hurt you")
r("Object.assign({},...Object.values(SG).flat())","Object.assign({},...Object.values(SG).flat(),...SG.mal)")
# ---- Grand Fusions
r("function effect(f){const p=G.p;",open('grand.js').read()+"function effect(f){const p=G.p;if(f.k=='gf')return gfFx(f);")
r(" for(const u of G.pu){if(u.wn){"," for(const k in G.w)if(G.w[k].gf!=null)gfDraw(G.w[k],T);\n for(const u of G.pu){if(u.wn){")
r("if(u.src=='wall')","if(u.src=='wall'||u.src=='gf4')")
r("if(b.src=='meteor'){","if(b.src=='meteor'||b.src=='gf4'){")
r("grand:0,","") if 0 else r("const SND={","const SND={grand:[55,240,.9,'sawtooth',.12],gboom:[110,28,1.1,'sawtooth',.14],rise:[90,900,1.7,'sawtooth',.05],")
r('IC[G.w[k].fu!=null?"fu"+G.w[k].fu:k]','IC[G.w[k].fu!=null?"fu"+G.w[k].fu:k]') if 0 else None
r("${G.w[k].fu!=null?'Fused':","${G.w[k].gf!=null?'Grand':G.w[k].fu!=null?'Fused':")
r("G.w[k].fu!=null?'fu':","G.w[k].gf!=null?'gf':G.w[k].fu!=null?'fu':")
r("eff=='faint'?.3:1-busy*.55","eff=='faint'?.3:Math.max(1-busy*.55,G.fx.some(f=>f.k=='gf')?.9:0)")
D+=open('screens.js').read()
open('draw.js','w').write(D)
# page
H=open('../last-clerk/index.html').read()
def q(a,b):
    global H
    assert H.count(a)>=1,a; H=H.replace(a,b)
i=H.index('<meta name="claude:search"'); j=H.index('>',i)
H=H[:i]+'<meta name="claude:search" content="Gravetide is a dark gothic pixel action game in the survivors-like or bullet heaven genre, crossed with Diablo-style loot. The player fights hordes of undead and demons while weapons fire by themselves, picks skill cards, evolves and fuses weapons, collects common, magic, rare, set and legendary gear, crafts at a forge, and climbs 16 ever harder levels through a graveyard, drowned catacombs, a frozen pass and the burning deep to face a demon lord. Spells include fireball, frost orb, meteor, chain lightning and ice spears. Played with one thumb or the keyboard.">'+H[j+1:]
q('<title>Last Clerk Standing</title>','<title>Gravetide</title>'); q('family=Jersey+10&','family=Jersey+10&family=Jacquard+24&')
q('--ink:#fff3dc;--bg:#0b3a40;--pan:#5a1433;--y:#ffd23f;--r:#ff5a4e','--ink:#f3e7cf;--bg:#171012;--pan:#2a1b1c;--y:#e8b84a;--r:#d8352f')
q('text-shadow:0 5px 0 #a3182f}h2{font-size:42px}','font-family:"Jacquard 24","Jersey 10",serif;color:#f3e7cf;text-shadow:0 5px 0 #7d1626}h2{font-size:42px}')
q('#a3182f','#7d1626'); q('#0a2a2f','#241a1d'); q('#051518','#0c0809'); q('#06181bb8','#0e090bd9'); q('#06181b66','#0e090b8c'); q('#fff3dc','#e9dabb'); q('#3b0a1f','#2a1212'); q('#c9a77a','#a58a5c'); q('#b7841a','#94681c'); q('#8a1230','#7d1626'); q('#6fe0ee','#3d8fd0'); q('#cdbfae','#a89c86'); q('.cards button:hover{background:#fff}','.cards button:hover{background:#f7ecd2}')
q('</style>','''#ult{font-size:19px}#top>div{text-shadow:0 2px 0 #140d10,0 0 6px #140d10}#own .gf{font-size:14px;line-height:1.4;background:#7d1626;box-shadow:0 0 0 2px #e8b84a}#own .fu{font-size:14px;line-height:1.4;background:#94681c}#orb{position:absolute;left:14px;bottom:20px;width:92px;height:92px;border-radius:50%;border:4px solid #6b5a3a;background:#1c0d0f;overflow:hidden;display:grid;place-items:center;font-size:30px}#orb i{position:absolute;inset:auto 0 0;background:#b3202c}#orb span{position:relative;text-shadow:0 2px 0 #000}#ult{border-color:#6b5a3a}
@media(max-width:620px){.cards button>*{grid-column:2}.cards button>img{grid-column:1;grid-row:1/span 6}#orb,#ult{width:78px;height:78px}#bb{bottom:112px}}
.unk{display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:12px;align-content:center;background:#140e10;border:2px dashed #7a401c;padding:14px;text-align:left}.unk img{grid-row:1/span 2;width:48px;image-rendering:pixelated;filter:brightness(0) drop-shadow(0 0 5px #e2521c)}.unk b{font:400 30px/1 'Jersey 10',monospace;color:#ff9f5a}
.acs{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:18px 22px}.ac img{filter:grayscale(1) brightness(.55)}.ac.on img{filter:drop-shadow(0 0 5px #e8b84a)}.ac.on b{color:#e8b84a}.ac em{font-style:normal;font-weight:700;color:#7be892}.ac small{color:#c9bda6}.bar{height:7px;background:#140e10;margin:6px 0 3px}.bar i{display:block;height:100%;background:#e8b84a}.acn{background:#2c1d1d;border:2px solid #e8b84a;padding:10px 14px}
#ach{position:absolute;left:50%;bottom:118px;transform:translateX(-50%);display:grid;grid-template-columns:44px auto;gap:12px;align-items:center;width:max-content;max-width:calc(100% - 32px);background:#140e10ee;border:2px solid #e8b84a;padding:9px 16px 9px 11px;pointer-events:none;z-index:3}#ach[hidden]{display:none}#ach img{width:44px;height:44px;object-fit:contain;image-rendering:pixelated}#ach div{display:grid}#ach b{font:400 27px/1 'Jersey 10',monospace;color:#e8b84a}#ach small{color:#c9bda6}#ach span{font-size:14px}
.hrt{display:grid;grid-template-columns:76px minmax(0,1fr);gap:16px;align-items:start;border:2px solid #7d1626}.hrt img{width:76px;image-rendering:pixelated;filter:drop-shadow(0 0 9px #d8352f)}.hrt img.no{filter:grayscale(1) brightness(.5)}button.grb{border-bottom-color:#d8352f}button.grb img{width:28px;height:28px;object-fit:contain;image-rendering:pixelated;vertical-align:middle;margin-right:8px}.cards button.gr{outline:4px solid #d8352f}.sheet ol{margin:6px 0 0;padding-left:22px}
.sp.fit{background:#2a1212;color:#e8b84a}
.doll{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;width:100%}.doll button{background:#1c1315;color:var(--ink);border:2px solid var(--q,#4a3a34);padding:8px 4px;display:grid;justify-items:center;gap:3px;font-size:20px;line-height:1}.doll button[aria-pressed=true]{background:#3d2a24;outline:3px solid var(--y)}.doll img{width:38px;height:38px;object-fit:contain;image-rendering:pixelated}.doll small{font:700 13px/1.2 Figtree,sans-serif;color:#d7c7a8}
.gear{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;width:100%;text-align:left}.it{background:#140e10;border:2px solid var(--q);padding:14px;display:grid;gap:5px;align-content:start;font-size:15px}.it b{font:400 27px/1 "Jersey 10",monospace;color:var(--q)}.it .m{color:#fff6e4;font-weight:700}.it .pw{color:var(--q);font-weight:700}.it .s{color:#c9bda6;font-size:14px}.it .row{justify-content:flex-start;margin-top:6px}.it button{font-size:21px;min-height:44px;padding:5px 12px}.it .head{display:grid;grid-template-columns:40px minmax(0,1fr);gap:10px;align-items:center}.it .head img{width:40px;height:40px;object-fit:contain;image-rendering:pixelated}.it .lg{grid-template-columns:64px minmax(0,1fr)}.it .lg img{width:64px;height:64px}.lp{background:radial-gradient(closest-side,#b5682e,#7a401c 55%,#7a401c00)}.tree .lp{width:52px;height:52px;object-fit:contain}
.places{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;width:100%}.places button{padding:0;background:#1c1315;color:var(--ink);text-align:left;font:500 15px/1.35 Figtree,sans-serif;border:2px solid #4a3a34;display:grid;align-content:start}.places button>span{padding:10px 12px 12px;display:grid;gap:4px}.places b{font:400 27px/1 "Jersey 10",monospace;color:var(--y)}.places [aria-pressed=true]{outline:4px solid var(--y)}.places .art{height:84px;display:flex;align-items:end;justify-content:center;gap:4px;padding:6px;overflow:hidden}.places .art img{image-rendering:pixelated}
@media(max-width:760px){.places{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.places button{font-size:14px}}@media(max-width:620px){.doll{grid-template-columns:repeat(3,minmax(0,1fr))}.gear{grid-template-columns:minmax(0,1fr)}}
.lvs{display:grid;gap:5px}.places .lvs button{display:grid;grid-template-columns:30px minmax(0,1fr);gap:8px;align-items:center;min-height:44px;padding:6px 9px;background:#2a1b1c;border:0;font:600 15px/1.2 Figtree,sans-serif}.places .lvs button i{font:400 25px/1 "Jersey 10",monospace;color:var(--y);text-align:center}.places .lvs button.bs{background:#4a1219}.places .lvs button:disabled{opacity:.45}.places .lvs [aria-pressed=true]{outline:3px solid var(--y);background:#5a3a22}.places .pl{background:#1c1315;border:2px solid #4a3a34;text-align:left;display:grid;align-content:start}.places .pl>div{padding:10px;display:grid;gap:8px;font-size:14px}.places .art{height:96px;background-size:192px;image-rendering:pixelated}
@media(max-width:620px){.places{grid-template-columns:minmax(0,1fr)}.places .lvs{grid-template-columns:1fr 1fr}}
</style>''')
q('<div id="cur" hidden>','<div id="orb" aria-label="Health"><i></i><span></span></div><div id="cur" hidden>'); q('<script src="logic.js">','<script src="data.js"></script><script src="logic.js">')
q('grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;background:var(--pan)','grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;background:var(--pan)')
q('<div id="hud"','<div id="ach" class="px" role="status" hidden></div><div id="hud"')
open('index.html','w').write(H)
