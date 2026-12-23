// Campaign test: node sim.js <seconds> [hero] : a computer player climbs the places, wearing its best loot and spending its gold.
const L=require('./logic.js'),[,,sec=50,hero='any']=process.argv,t0=Date.now(),out=[];
const run=(ch,up,D,gear)=>{const G=L.newGame(900,650,ch,up,D,gear);let k=0,b;while(!G.over&&k++<45000){if(k%4==1)b=L.bot(G,1);L.step(G,1/30,...b);G.ev.length=0;if(G.um>=100&&(G.boss||G.en.length>40))L.ult(G);
 while(G.pend>0){const c=L.deal(G);L.take(G,L.botPick(G,c))}while(G.rel>0)L.takeRel(G,L.dealRel(G)[0]);if(G.sig)L.takeSig(G,Object.keys(SG[G.ch][G.si])[Math.random()*2|0]);if(G.offer)L.takeCur(G,Math.random()<.5?L.dealCur()[0]:null);if(!isFinite(G.p.x+G.p.hp+G.xp))throw Error('NaN '+JSON.stringify(G.gr))}return G};
module.exports={run};if(require.main==module){
const up={},eq={};let gold=0,D=0,tries=0,leg={},ess=0,ch=hero;const fr=+(process.env.D||0);
while(Date.now()-t0<sec*1000&&D<16){if(hero=='any')ch=Object.keys(CH)[Math.random()*Object.keys(CH).length|0];const G=run(ch,up,D,Object.values(eq));tries++;gold+=L.gold(G);
 for(const it of G.loot){const o=eq[it.s];leg[it.r]=(leg[it.r]||0)+1;if(!o||L.power(it)>L.power(o)){eq[it.s]=it;if(o)ess+=L.scrap(o)}else ess+=L.scrap(it)}
 for(const s in eq)if(eq[s].l<D&&ess>=L.upCost(eq[s],D)){ess-=L.upCost(eq[s],D);eq[s].l=D}
 for(let g=1;g;){g=0;for(const k of ['dm','hp','rr','st','xp','lf','sp','tk']){const l=up[k]||0,c=UP[k][3]*(l+1);if(l<UP[k][2]&&gold>=c){gold-=c;up[k]=l+1;g=1}}}
 out.push({D,ch,win:G.win,t:+(G.t/60).toFixed(1),n:G.loot.length,p:Object.values(eq).reduce((a,b)=>a+L.power(b),0),fu:Object.values(G.w).filter(w=>w.fu!=null).length,lv:G.lv});if(G.win){D++;tries=0}}
const by={};for(const o of out){const b=by[o.D]??={n:0,w:0,t:[],l:0,p:0,fu:0};b.n++;b.w+=o.win;b.t.push(o.t);b.l+=o.n;b.p=o.p;b.fu+=o.fu}
console.log(JSON.stringify({by,leg,sec:(Date.now()-t0)/1000,runs:out.length}))}
