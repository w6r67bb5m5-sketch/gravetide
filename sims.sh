#!/bin/sh
# usage: sims.sh <seconds>   ten campaigns at once, then tries needed at each difficulty
cd "$(dirname "$0")"; N=~/.local/node/bin/node; T=$(mktemp -d); for i in 1 2 3 4 5 6 7 8; do $N sim.js ${1:-60} ${2:-any} > $T/$i 2>$T/e$i & done; wait; head -c 1500 $T/e*
cat $T/[1-8] | $N -e 'const a=require("fs").readFileSync(0,"utf8").trim().split("\n").filter(Boolean).map(JSON.parse),B={},g={};for(const x of a){for(const d in x.by){const b=B[d]??={n:0,w:0,l:0,p:[],t:[],fu:0,c:0};const y=x.by[d];b.n+=y.n;b.w+=y.w;b.l+=y.l;b.p.push(y.p);b.t.push(...y.t);b.fu+=y.fu;b.c++}for(const k in x.leg)g[k]=(g[k]||0)+x.leg[k]}
for(const d in B){const b=B[d];console.log("D"+d,"campaigns",b.c,"runs",b.n,"wins",b.w,"tries/win",(b.n/Math.max(1,b.w)).toFixed(1),"loot/run",(b.l/b.n).toFixed(1),"power",Math.round(b.p.reduce((a,c)=>a+c)/b.p.length),"fusions/run",(b.fu/b.n).toFixed(2),"mins",b.t.slice(0,8).join(" "))}console.log("loot by colour",JSON.stringify(g),"runs",a.map(x=>x.runs).join())'
