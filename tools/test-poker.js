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
// the sentence about the shared cards ("Anybody with a heart has a flush.") is true for every card it speaks of, and leaves none out
{ const N = 40000, seen = {}, RN = n => +Object.keys(P.RNAME).find(k => +k > 1 && P.RNAME[k].toLowerCase() === n), fail = (...x) => { if (bad++ < 5) console.log("FAIL danger", ...x); };
  for (let i = 0; i < N; i++) { const d = P.newDeck(), m = 3 + i % 3, h = d.slice(0, 2), b = d.slice(2, 2 + m), left = d.slice(2 + m), t = P.danger(h, b), me = P.evaluate([...h, ...b]), beats = L => P.cmp(P.evaluate([...L, ...b]), me) > 0, cat = L => P.evaluate([...L, ...b])[0], any = left[7]; let k, a = "none";
    const suit = P.SUITS.split("").find(s => t.includes(` ${P.SUITNAME[s].slice(0, -1)} `)), one = (list, ok) => list.forEach(c => { const o = c === any ? left[8] : any; if (!ok([c, o])) fail(t, h, b, c, o); }), pairs = (r, ok) => { for (let v = r; v < 15; v++) { const L = left.filter(c => P.rv(c) === v); if (L.length > 1 && !ok(L.slice(0, 2))) fail(t, h, b, L); } };
    if (/has a flush\.$/.test(t)) { a = "flush"; one(left.filter(c => c[1] === suit), L => cat(L) >= 5); }
    else if ((k = t.match(/higher than the (\w+) beats you\.$/))) { a = "above the table"; one(left.filter(c => c[1] === suit && P.rv(c) > RN(k[1])), beats); }
    else if ((k = t.match(/higher than your (\w+) beats you\.$/))) { a = "higher flush"; const mine = Math.max(...h.filter(c => c[1] === suit).map(P.rv)); if (RN(k[1]) !== mine) fail(t, h, b); one(left.filter(c => c[1] === suit && P.rv(c) > mine), beats); }
    else if ((k = t.match(/^Anybody with (.+) has a (higher )?straight\.$/))) { a = k[2] ? "higher straight" : "straight"; const R = k[1].split(" or ").map(x => RN(x.split(" ")[1])); one(left.filter(c => R.includes(P.rv(c))), L => cat(L) >= 4 && beats(L)); left.filter(c => !R.includes(P.rv(c))).forEach(c => { const s = P.evaluate([c, ...b]); if (m === 5 && s[0] === 4 && P.cmp(s, me) > 0) fail("left out", t, h, b, c); }); }
    else if (t === "Anybody with a pair has a full house.") { a = "three on the table"; pairs(2, L => cat(L) >= 6); }
    else if ((k = t.match(/^Anybody with (.+) has a full house\.$/))) { a = "two pair on the table"; const R = k[1].split(" or ").map(x => RN(x.split(" ")[1])); if (R.length !== 2) fail(t, b); one(left.filter(c => R.includes(P.rv(c))), L => cat(L) >= 6); }
    else if (t === "Anybody with a higher pair beats you.") { a = "low full house"; pairs((b.filter(c => P.rv(c) === me[1]).length > 2 ? me[2] : me[1]) + 1, beats); }
    else { if (t) fail("not known", t); if (me[0] < 5 && P.SUITS.split("").some(s => b.filter(c => c[1] === s).length > 3)) fail("nothing said", h, b); }
    seen[a] = (seen[a] || 0) + 1; }
  console.log("danger", JSON.stringify(seen)); if (Object.keys(seen).length < 9) { bad++; console.log("FAIL not every sentence came up"); } }
// strong, good and medium say what a hand is worth: how many of all other hands does it beat? On any table, and where two, three or four of a kind lie there
{ const least = { strong: 80, good: 55, medium: 15 }, got = {}, KIND = [[], [2], [3], [4], [2, 2], [3, 2]]; for (let i = 0; i < 900; i++) { const R = P.shuffle(P.RANKS.split("")), pairs = KIND[i % 6].flatMap((n, k) => P.shuffle(P.SUITS.split("")).slice(0, n).map(s => R[k] + s)), d = P.shuffle(P.deckWithout(pairs)), m = Math.max(0, 3 + Math.floor(i / 6) % 3 - pairs.length), b = [...pairs, ...d.splice(0, m)], h = d.splice(0, 2), left = d, me = P.evaluate([...h, ...b]), c = P.classify(h, b).cls; if (!least[c]) continue; let w = 0; const all = P.combos(left, 2); all.forEach(L => { const x = P.cmp(me, P.evaluate([...L, ...b])); w += x > 0 ? 1 : x ? 0 : .5; }); const s = 100 * w / all.length; got[c] = Math.min(got[c] || 100, s); if (s < least[c]) { bad++; console.log("FAIL", c, "beats only", s.toFixed(0) + "%", h, b); } }
  console.log("least share of hands beaten", Object.keys(got).map(k => `${k} ${got[k].toFixed(0)}%`).join(", ")); }
for (const [h, b, want] of [["Ah2c", "KhQh9h4h3h", "strong"], ["As2c", "KhQh9h4h3h", "weak"], ["Kc9c", "Kh9h7h2h3s", "medium"], ["5h2c", "KhQh9h4h8s", "medium"], ["AsAd", "KhKc8s8d3c", "good"], ["As7d", "KhKc8s8d3c", "medium"], ["6s7d", "KhKc8s8d3c", "weak"], ["Tc2d", "9h8s7d6c3h", "strong"], ["5c2d", "9h8s7d6c3h", "good"], ["3c3d", "7h7s7dKcJs", "good"], ["KdQs", "7h7s7dKcJs", "strong"], ["AcQd", "7h7s7dKcJs", "medium"], ["AcQd", "7h7s7d7cJs", "good"], ["9c8d", "KhKdKcKs5d", "medium"], ["6c6d", "KhKdKcKs5d", "weak"], ["Kc6d", "AhAdAcAs5d", "good"], ["KcJh", "AhAdAs", "medium"], ["QcJh", "4h4d4s9c2d", "weak"], ["Qc7s", "KsKcAsAd", "medium"]]) { const L = x => x.match(/../g), c = P.classify(L(h), L(b)).cls; if (c !== want) { bad++; console.log("FAIL", h, b, c, "should be", want); } }
console.log(bad ? `${bad} FAILED` : "all good"); process.exit(bad ? 1 : 0);
