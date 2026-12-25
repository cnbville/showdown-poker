const P = require(process.argv[2]);
// brute force score5 from v1
function score5(cs){const rv=P.rv;const v=cs.map(rv).sort((a,b)=>b-a);const flush=cs.every(c=>c[1]===cs[0][1]);const uniq=[...new Set(v)];let sh=0;if(uniq.length===5){if(v[0]-v[4]===4)sh=v[0];else if(v[0]===14&&v[1]===5)sh=5;}const cnt={};v.forEach(x=>cnt[x]=(cnt[x]||0)+1);const g=Object.entries(cnt).map(([k,n])=>[+k,n]).sort((a,b)=>b[1]-a[1]||b[0]-a[0]);const ord=g.map(x=>x[0]);if(sh&&flush)return[8,sh];if(g[0][1]===4)return[7,...ord];if(g[0][1]===3&&g[1][1]===2)return[6,...ord];if(flush)return[5,...v];if(sh)return[4,sh];if(g[0][1]===3)return[3,...ord];if(g[0][1]===2&&g[1][1]===2)return[2,...ord];if(g[0][1]===2)return[1,...ord];return[0,...v];}
function brute(l){let b=null;for(const c of P.combos(l,5)){const s=score5(c);if(!b||P.cmp(s,b)>0)b=s;}return b;}
let bad=0, cats=new Array(9).fill(0);
for(let i=0;i<200000;i++){const d=P.newDeck();const h=d.slice(0,7);const a=P.evaluate(h),b=brute(h);cats[a[0]]++;if(P.cmp(a,b)!==0){bad++;if(bad<5)console.log(h,a,b);}}
console.log("mismatch",bad,"cats%",cats.map(x=>(x/2000).toFixed(2)).join(" "));
// pairwise order check
for(let i=0;i<50000;i++){const d=P.newDeck();const a=d.slice(0,7),b=d.slice(7,14);if(Math.sign(P.cmp(P.evaluate(a),P.evaluate(b)))!==Math.sign(P.cmp(brute(a),brute(b)))){bad++;}}
console.log("order mismatch",bad);
console.log("AA vs KK", P.equity(["Ah","As"],["Kd","Kc"],[],{iterations:40000}).equity.toFixed(3));
console.log("AKs vs QQ", P.equity(["Ah","Kh"],["Qd","Qc"],[],{iterations:40000}).equity.toFixed(3));
console.log("flush draw flop", P.equity(["Ah","Kh"],["Qd","Qc"],["7h","2h","Ts"]).equity.toFixed(3));
console.log("outs flush", P.outs(["Ah","Kh"],["7h","2h","Ts"],5).length, "OESD", P.outs(["9c","8d"],["7h","6s","2c"],4).length);
for (const k in P.RFI) console.log(k, P.rangePercent(P.RFI[k])+"%", P.RFI[k].size);
console.log(P.drawOf(["9c","8d"],["7h","6s","2c"]), P.drawOf(["9c","8d"],["7h","5s","2c"]), P.texture(["Kh","7d","2c"]), P.texture(["9h","8h","6c"]), P.texture(["Ks","Kd","4c"]));
console.log(P.hitChance(9,2).toFixed(3), P.hitChance(9,1).toFixed(3));
const t=Date.now();P.equity(["Ah","Kh"],["Qd","Qc"],[],{iterations:20000});console.log("ms",Date.now()-t);
