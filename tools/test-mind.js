/* The players who think (site/js/mind.js). node tools/test-mind.js [hands] [seed]
   They never look at a closed card, they are quick enough for a phone, they play as many hands as their kind is known for, and a story they can believe makes them fold */
const P = require("../site/js/poker.js"), T = require("../site/js/table.js"), B = require("../site/js/bots.js"), M = require("../site/js/mind.js"), C = require("../site/js/coach.js"), H = require("../site/js/hard.js"), N = +process.argv[2] || 900, SEED = +process.argv[3] || 5;
let bad = 0; const ok = (n, x, m) => { if (!x) { bad++; if (bad < 20) console.log("FAIL " + n, m == null ? "" : JSON.stringify(m)); } }, pc = (a, b) => (100 * a / Math.max(1, b)).toFixed(0) + "%", copy = x => JSON.parse(JSON.stringify(x));
const table = (o, fs, rng) => { const t = T.create({ ...o, seed: Math.floor(rng() * 1e9), seats: [{ name: "You", you: true }, ...fs] }); fs.forEach((s, i) => Object.assign(t.seats[i + 1], { own: s.own, mind: s.mind })); return t; };
/* Every closed card is swapped for another one: what the others hold and the cards still to come. The move has to stay the same. The memory in between is emptied, so that everything is counted anew */
const ms = []; let same = 0, moves = 0;
{ const rng = P.seeded(SEED); let t = null;
  for (let h = 0; h < N; h++) {
    if (h % 25 === 0) { const sng = h % 75 === 50, n = 2 + Math.floor(rng() * 5), fs = B.field({ w: { station: .6, rock: .6, lag: 2, tag: 2 }, minds: h % 50 ? 3 : 5 }, h % 75 ? Math.max(1, n - 1) : 5, rng); t = table(sng ? { kind: "sng", stack: 3000, per: 6 } : { kind: "cash", stack: 200, sb: 1, bb: 2 }, fs, rng); }
    if (t.end || t.seats[0].place) continue; if (t.kind === "cash") t.seats.forEach(s => { s.stack = 200; s.place = 0; }); if (h % 25 > 12) t.seats[0].mem = [[t.hand, h % 2 ? "B" : "V"], [t.hand - 1, h % 3 ? "B" : "V"], [t.hand - 2, "F"]].filter(x => x[0] > 0); T.deal(t);
    while (!t.over) {
      if (t.todo) { T.step(t); continue; } const i = t.turn, s = t.seats[i];
      if (!i) { const L = T.legal(t), x = rng(); T.act(t, x < .12 && !L.check ? "fold" : x < .42 && L.raise ? "raise" : L.check ? "check" : "call", L.raise ? T.fit(t, Math.max(L.min, T.pot(t) * (.4 + rng()))) : 0); continue; }
      const seed = Math.floor(rng() * 1e9), from = performance.now(), m = B.decide(t, i, P.seeded(seed));
      if (s.mind) { ms.push(performance.now() - from); if (++moves % 3 === 0) {
        const u = copy(t), free = P.shuffle(P.fullDeck().filter(c => !s.cards.includes(c) && !t.board.includes(c)), rng); u.seats.forEach((x, j) => { if (j !== i && x.cards.length) x.cards = free.splice(0, 2); }); u.run = [...t.board, ...free.splice(0, 5 - t.board.length)]; M.memo.clear();
        const o = B.decide(u, i, P.seeded(seed)); ok("closed cards change nothing", o.a === m.a && (o.to || 0) === (m.to || 0), [m, o, s.cards, t.board]); same++; } }
      T.act(t, m.a, m.to);
    }
  }
  ms.sort((a, b) => a - b); const mean = ms.reduce((a, b) => a + b, 0) / ms.length; ok("quick enough", mean < 15, mean);
  console.log(`${moves} moves of players who think, ${same} of them made a second time with other closed cards: ${bad ? "some changed" : "none changed"}. One takes ${mean.toFixed(1)} ms, 99 of 100 less than ${ms[Math.floor(ms.length * .99)].toFixed(0)} ms, the slowest ${ms[ms.length - 1].toFixed(0)} ms`);
}
/* How many hands they play and how often they bluff, three of them at a full table with somebody who follows the coach. The numbers stand in bots.js as MINDS */
{ const rng = P.seeded(SEED + 1), st = { tag: { n: 0, v: 0, r: 0, bet: 0, bl: 0 }, lag: { n: 0, v: 0, r: 0, bet: 0, bl: 0 } }; let t = null;
  for (let h = 0; h < N; h++) {
    if (h % 20 === 0) t = table({ kind: "cash", stack: 200, sb: 1, bb: 2 }, B.field(H.FIELD, 5, rng), rng); t.seats.forEach(s => { s.stack = 200; s.place = 0; }); T.deal(t);
    while (!t.over) { if (t.todo) { T.step(t); continue; } const i = t.turn, s = t.seats[i]; let m; if (i) m = B.decide(t, i, rng); else { const b = C.advise(t, 0, true).best; m = { a: b.a === "call" && T.legal(t).check ? "check" : b.a, to: b.to }; } const e = T.act(t, m.a, m.to), x = i && s.mind && st[s.style]; if (x && t.street && (e.a === "bet" || e.a === "raise")) { x.bet++; if (B.bluffed(t, e)) x.bl++; } }
    t.seats.forEach((s, i) => { if (!i || !s.mind) return; const x = st[s.style], L = t.log.filter(e => e.i === i && !e.s && e.pot); x.n++; if (L.some(e => e.a === "call" || e.a === "raise")) x.v++; if (L.some(e => e.a === "raise")) x.r++; });
  }
  for (const k in st) { const x = st[k], { seen: [v, r], bluffs } = B.MINDS[k]; console.log(`${k} who thinks: enters ${pc(x.v, x.n)} of ${x.n} hands and raises ${pc(x.r, x.n)} (known as ${pc(v, 1)} and ${pc(r, 1)}), ${pc(x.bl, x.bet)} of ${x.bet} bets and raises after the flop are bluffs (${pc(bluffs, 1)})`); const near = (a, b) => Math.abs(a - b) < Math.max(.05, 3.3 * Math.sqrt(b * (1 - b) / x.n)); ok(`${k} who thinks enters`, near(x.v / x.n, v), x.v / x.n); ok(`${k} who thinks raises`, near(x.r / x.n, r), x.r / x.n); ok(`${k} who thinks bluffs`, Math.abs(x.bl / x.bet - bluffs) < .14, x.bl / x.bet); }
}
/* A story. One against one, you hold nothing and bet the whole pot on the river, and the other one has a pair. After two bets before it is easy to believe, after two checks it is not. And what you showed before counts */
{ const play = (moves, mem) => { const t = T.create({ kind: "cash", stack: 200, sb: 1, bb: 2, seed: 1, btn: 0, seats: [{ name: "You", you: true }, { name: "Bot", style: "tag" }] }); t.seats[1].mind = 1; t.seats[0].mem = mem; T.deal(t, { btn: 0, cards: [["Ah", "Qs"], ["8s", "7s"]], run: ["Kd", "8c", "2h", "5s", "9d"] }); t.hand = 12;
    for (const [a, f] of moves) { while (t.todo) T.step(t); T.act(t, a, a === "raise" ? T.fit(t, t.street ? T.pot(t) * f : f) : 0); } while (t.todo) T.step(t); M.memo.clear(); return { fold: M.plan(t, 1, t.log.length).fold[M.pairOf(t.seats[1].cards)], air: M.look(t, 0, t.log.length - 1)[0] }; };
  const pre = [["raise", 5], ["call"]], bets = [...pre, ["check"], ["raise", .6], ["call"], ["check"], ["raise", .6], ["call"], ["check"], ["raise", 1]], late = [...pre, ["check"], ["check"], ["check"], ["check"], ["check"], ["raise", 1]], shown = k => [[11, k], [10, k], [9, k]];
  const a = play(bets, []), b = play(late, []), c = play(bets, shown("B")), d = play(late, shown("V")); console.log(`a bluff on the river: a pair folds ${pc(a.fold, 1)} of the time after two bets, ${pc(b.fold, 1)} after two checks, ${pc(c.fold, 1)} after two bets by somebody who was caught three times, ${pc(d.fold, 1)} after two checks by somebody who showed three good hands`);
  ok("a story with three bets is believed", a.fold > .7, a); ok("a sudden bet is not", b.fold < .3, b); ok("three bets look better than one", a.air < b.air - .1, [a.air, b.air]); ok("whoever was caught bluffing gets called", c.fold < .2, c); ok("whoever showed good hands is believed more", d.fold > b.fold + .15, [b, d]);
}
console.log(bad ? bad + " problems" : "all good"); process.exit(bad ? 1 : 0);
