// Is the coach right at the table against one opponent? Every option of every decision is played out with the same cards, and afterwards the coach is followed.
// A move called a mistake may not earn more than the best one, and a move called fine not much more. node tools/test-duel.js [hands] [-v] [--have=20,180]
// (the chips you and the opponent sit down with, for the middle of a match)
const path = require("path"), P = require("../engine/poker.js"), show = process.argv.includes("-v"), N = +process.argv[2] || 60000, [mine, theirs] = ((process.argv.find(a => a.startsWith("--have=")) || "").slice(7) || "100,100").split(",").map(Number), have = { you: mine, opp: theirs };
global.window = { Poker: P, UI: { $: () => null, $$: () => [], esc: x => x, num: x => x, felt: () => "", icon: () => "" }, Store: { s: { play: {} } }, Oval: { inWords: () => "" }, Coach: require("../site/js/coach.js") }; require("../site/js/play.js");
const L = window.Play, moves = () => L.options().map(([a]) => [a, L.coach(a).grade]), top = o => (o.find(x => x[1] === "best") || o[0])[0], st = {}; let sum = 0, bad = 0, odd = 0;
// every move has a name and a reason, and when there is a better one, that is named too
const said = () => { const c = L.G.coach, t = `You ${c.did}.${c.better} ${c.why}`; if ((/undefined|NaN|null|\s\s|\.\./.test(t) || c.grade === "best" ? c.better !== "" || /undefined|NaN|null|\s\s|\.\./.test(t) : !/^ The coach would (fold|check|(call|bet|raise to) [\d.]+)\.$/.test(c.better)) && odd++ < 4) { bad++; console.log("FAIL the words of the coach:", t); } };
const run = (seed, before, a) => { L.deal(P.seeded(seed), have); before.forEach(m => L.act(m)); L.act(a); said(); let k = 0; while (!L.G.over && k++ < 14) L.act(top(moves())); return L.G.result.net; };
for (let i = 1; i <= N; i++) {
  L.deal(P.seeded(i), have); const done = [], spots = []; let k = 0;
  while (!L.G.over && k++ < 14) { const G = L.G, o = moves(), a = top(o); if (G.street) spots.push({ o, a, before: done.slice(), key: `${["", "flop", "turn", "river"][G.street]}, ${G.facing ? "facing a bet" : "nobody has bet"}, ${P.classify(G.you.cards, G.board).cls}` }); done.push(a); L.act(a); }
  sum += L.G.result.net; for (const s of spots) { const base = run(i, s.before, s.a), q = st[s.key] = st[s.key] || {}; for (const [a, g] of s.o) { const e = q[a] = q[a] || { g, n: 0, s: 0, q: 0 }, d = run(i, s.before, a) - base; e.n++; e.s += d; e.q += d * d; } }
}
for (const k of Object.keys(st).sort()) { const t = []; for (const a in st[k]) { const e = st[k][a], m = e.s / e.n, give = 1.96 * Math.sqrt((e.q / e.n - m * m) / e.n); t.push(`${a} ${e.g} ${m > 0 ? "+" : ""}${m.toFixed(1)}`); if (m - give > (e.g === "mistake" ? .5 : e.g === "ok" ? 2.5 : 1e9)) { bad++; console.log(`FAIL ${k}: ${a} is called ${e.g} and earns ${m.toFixed(2)} chips more than the best move (give or take ${give.toFixed(2)}, ${e.n} times)`); } } if (show) console.log(k.padEnd(34), String(Object.values(st[k])[0].n).padStart(6), " ", t.join("   ")); }
const bb = sum / N * 50; if (bb < 20 && mine === 100 && theirs === 100) { bad++; console.log("FAIL following the coach does not pay enough"); }
console.log(`${N} hands with ${mine} and ${theirs} chips: following the coach wins ${bb.toFixed(0)} big blinds per 100 hands. ${bad ? bad + " PROBLEMS" : "all good"}`); process.exit(bad ? 1 : 0);
