/* The trainer for difficult hands (site/js/hard.js).
   node tools/test-hard.js [seconds] [seed]        finds hands for every situation and checks them
   node tools/test-hard.js basics [seconds] [seed] what somebody gives away per decision who plays by the beginner courses only. The numbers stand in LIST as basics
   After the seed: the situations, with commas, or omaha for the seven with 4 cards */
const P = require("../site/js/poker.js"), T = require("../site/js/table.js"), B = require("../site/js/bots.js"), C = require("../site/js/coach.js"), H = require("../site/js/hard.js"), { basics, four } = require("./basics.js");
const arg = process.argv.slice(2), mode = arg[0] === "basics" ? arg.shift() : "", seconds = +arg[0] || 40, rng = P.seeded(+arg[1] || 7), only = arg[2] ? arg[2].split(",") : null, L = arg[2] === "omaha" ? H.OMAHA : !only ? H.LIST : [...H.LIST, ...H.OMAHA].filter(s => only.includes(s.id));
let bad = 0; const fail = (...a) => { bad++; if (bad < 20) console.log("BAD", ...a); };
const run = id => { const g = H.find(id, rng); for (;;) { const x = g.next(); if (x.done) return x.value; } };
const cards = t => [...t.run, ...t.seats.flatMap(s => s.cards)];
// the rest of the hand, with a way to play for you. Gives back what every decision of yours gave away
function play(t, how) {
  const out = []; while (!t.over && !t.seats[0].fold) {
    if (t.todo) { T.step(t); continue; } if (t.turn) { const m = B.decide(t, t.turn, rng); T.act(t, m.a, m.to); continue; }
    const m = how(t), l = T.legal(t); let { a, to } = m; if (a === "raise" && !l.raise) a = "call"; if (l.check && a !== "raise") a = "check"; if (a === "check" && !l.check) a = "fold"; if (a === "raise") to = T.fit(t, how === basics || how === four ? Math.max(l.min, B.nice(to, t)) : to);
    out.push(C.judge(t, 0, a, a === "raise" ? to : 0, true)); T.act(t, a, a === "raise" ? to : 0);
  } return out;
}
const avg = a => a.reduce((x, y) => x + y, 0) / Math.max(1, a.length), dev = a => { const m = avg(a); return Math.sqrt(avg(a.map(x => (x - m) ** 2)) / Math.max(1, a.length)); };
for (const s of L) {
  const stop = performance.now() + seconds * 1000 / L.length, best = {}, gaps = [], prices = [], seen = new Set(), ms = [], grades = {}, second = []; let n = 0;
  while (performance.now() < stop) {
    const from = performance.now(), t = run(s.id); ms.push(performance.now() - from); n++; const key = t.seats[0].cards.join("") + t.board.join(""); if (seen.has(key)) fail(s.id, "the same hand twice"); seen.add(key);
    const o = C.advise(t, 0, true), b = o.best.a === "call" && T.legal(t).check ? "check" : o.best.a; best[b] = (best[b] || 0) + 1;
    if (mode) { const g = play(JSON.parse(JSON.stringify(t)), s.game ? four : basics); g.forEach(m => { prices.push(m.g === "best" ? 0 : m.c); grades[m.g] = (grades[m.g] || 0) + 1; }); continue; }
    if (t.turn || t.over || t.todo) fail(s.id, "not your turn"); if (!s.is(H.view(t, o))) fail(s.id, "another situation"); if (new Set(cards(t)).size !== cards(t).length) fail(s.id, "a card twice");
    if (JSON.stringify(JSON.parse(JSON.stringify(t))) !== JSON.stringify(t)) fail(s.id, "cannot be saved");
    const w = H.worth(t, o), c = w.filter(x => !x.best).map(x => x.c).sort((x, y) => x - y); gaps.push(c[0]); second.push(c[0] / (T.pot(t) / t.bb)); if (w.filter(x => x.best).length !== 1) fail(s.id, "the best move is missing or there twice", JSON.stringify(o.best), JSON.stringify(w)); if (w.some(x => !(x.c >= 0))) fail(s.id, "a price that is no number", JSON.stringify(w));
    // the price in the list is the price that the grade carries
    for (const x of w) { const m = C.judge(t, 0, x.a === "bet" ? "raise" : x.a, x.to, true); if (m.g !== "best" && Math.abs(m.c - x.c) > .06) fail(s.id, "two prices for one move", x.a, x.to, m.c, x.c); }
    const h = H.holds(t); if (h.length !== t.seats.filter((x, i) => i && !x.fold).length || h.some(x => Math.abs(x.p.reduce((a, b) => a + b, 0) - 1) > .01)) fail(s.id, "what they can hold does not add up");
    const u = H.again(t, rng), all = cards(u); if (new Set(all).size !== all.length || all.length !== cards(t).length) fail(s.id, "again: a card twice", all.join(" ")); if (u.seats[0].cards.join() !== t.seats[0].cards.join() || u.board.join() !== t.board.join() || u.run.slice(0, u.board.length).join() !== u.board.join()) fail(s.id, "again: your cards or the board changed");
    play(u, x => C.advise(x, 0, true).best).forEach(m => { if (m.g !== "best") fail(s.id, "the coach does not like its own move"); });
  }
  const say = Object.entries(best).map(([k, v]) => `${k} ${Math.round(v / n * 100)}%`).join(", "); ms.sort((a, b) => a - b);
  console.log(mode ? `${s.id.padEnd(8)} ${String(n).padStart(4)} hands, ${prices.length} decisions, basics give away ${avg(prices).toFixed(2)} (+-${dev(prices).toFixed(2)}) big blinds each  ${JSON.stringify(grades)}` : `${s.id.padEnd(8)} ${String(n).padStart(4)} hands, one takes ${avg(ms).toFixed(0)} ms, half of them ${ms[ms.length >> 1].toFixed(0)}, the slowest ${ms[ms.length - 1].toFixed(0)}. Best: ${say}. Second best costs ${avg(gaps).toFixed(2)} bb, ${avg(second).toFixed(2)} pots`);
}
console.log(bad ? bad + " problems" : "all good"); process.exit(bad ? 1 : 0);
