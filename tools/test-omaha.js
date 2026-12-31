// The game with 4 cards: table.js, omaha.js, omaha-bots.js and omaha-coach.js.
// node tools/test-omaha.js rules [hands] : ranks against the slow way, pot-limit, records, no chip gets lost, the short table of the coach against the real one
// node tools/test-omaha.js words [decisions] : what the coach says fits its numbers, every move has a price, and closed cards change nothing
// node tools/test-omaha.js play [hands] : how often every kind of player gets in, raises and bluffs, against the numbers in omaha-bots.js (by hand: 24000)
const path = require("path"), J = f => require(path.join(__dirname, "../site/js", f)), P = J("poker.js"), Tb = J("table.js"), B = J("bots.js"), O = J("omaha.js"), Ob = J("omaha-bots.js"), Oc = J("omaha-coach.js"), Co = J("coach.js"), Ot = J("others.js"), KINDS = ["rock", "tag", "lag", "station"];
const [part = "rules", n] = process.argv.slice(2), N = +n, rng = P.seeded(+process.env.SEED || 20); let bad = 0; const ok = (c, name, info) => { if (!c && ++bad < 15) console.log("BAD ", name, info === undefined ? "" : JSON.stringify(info).slice(0, 400)); }, ids = L => L.map(c => Tb.ID[c]);
const seat = (k, stacks, kinds) => { const T = Tb.create({ game: "omaha", kind: "cash", stack: 200, sb: 1, bb: 2, seed: Math.floor(rng() * 4e9), seats: Array.from({ length: k }, (_, i) => ({ name: ["You", "Ada", "Ben", "Cleo", "Dan", "Eve"][i], you: !i, style: i ? kinds ? kinds[i - 1] : KINDS[Math.floor(rng() * 4)] : "", stack: stacks ? stacks[Math.floor(rng() * stacks.length)] : 200 })) }); T.hand = Math.floor(rng() * 1e6); return Tb.deal(T); };

function rules(hands) {
  // the fast ranks against the slow ones, and those against the older way of others.js
  for (let k = 0; k < hands * 4; k++) { const d = P.shuffle(P.fullDeck(), rng), b = d.slice(8, 11 + k % 3), x = d.slice(0, 4), y = d.slice(4, 8), v = Tb.rank4(ids(x), ids(b)); ok(O.best(O.pairs(ids(b)), ...ids(x)) === v, "the fast rank", [x, b]); if (k % 3 === 0) ok(Math.sign(P.cmp(Ot.omaha(x, b).score, Ot.omaha(y, b).score)) === Math.sign(v - Tb.rank4(ids(y), ids(b))), "two hands against each other", [x, y, b]); const w = Tb.best4(x, b); ok(w.cards.filter(c => x.includes(c)).length === 2 && w.cards.filter(c => b.includes(c)).length === 3 && w.mine.every(c => x.includes(c)), "2 of your own and 3 from the table", w); }
  // what a hand is worth is always a number, also where hardly any other hand is left (two aces on the table and the other two still to come)
  for (let k = 0; k < hands; k++) { const a = Math.floor(rng() * 13), b = [a, a + 13]; while (b.length < 3 + k % 3) { const c = Math.floor(rng() * 52); if (!b.includes(c)) b.push(c); } const L = O.look(b, k % 2 === 0), h = Array.from(O.deal(1, b, rng)), f = O.read(L, ...h); ok(Object.values(f).every(x => Number.isFinite(x) && x >= 0 && x <= 1), "a share between 0 and 1", [b, h, f]); }
  let limits = 0, steps = 0; for (let h = 0; h < hands; h++) {
    const T = seat(2 + h % 5, [200, 200, 120, 40, 12, 300]), had = T.seats.reduce((a, s) => a + s.stack + s.all, 0) + T.dead, L4 = T.seats.filter(s => s.pos); ok(L4.every(s => s.cards.length === 4) && new Set(L4.flatMap(s => s.cards)).size === 4 * L4.length, "4 cards for everybody"); ok(L4.every(s => s.cards.every((c, i) => !i || P.rv(s.cards[i - 1]) >= P.rv(c))), "from high to low"); let S = null;
    while (!T.over) {
      if (T.todo) { if (S && T.todo === "street") { const j = Oc.next(S); Tb.step(T); ok((T.turn < 0 ? -1 : T.turn) === (j < 0 ? -1 : j), "who begins on the next card", [T.turn, j]); } else Tb.step(T); continue; }
      const i = T.turn, s = T.seats[i], L = Tb.legal(T), F = Oc.short(T); if (S) { const plain = x => JSON.stringify({ ...x, prev: 0, lead: 0, turn: 0 }); ok(plain(S) === plain(F) && Oc.pot(S) === Tb.pot(T), "the short table", [plain(S), plain(F)]); }
      if (L.raise) { limits++; const owe = L.call, max = Math.min(s.in + s.stack, Math.max(T.bet + T.step, T.bet + Tb.pot(T) + owe)); ok(L.max === max && L.min <= L.max && L.all === (L.max >= s.in + s.stack), "as much as the pot", [L, max]); }
      if (T.street) { const q = Ob.facts(T, i), f = Oc.facts(F, i, { own: s.own }, { me: 0, doubt: 0, soft: 0 }, T.seats.map(x => x.you ? "you" : Ob.kind(x))); for (const k of ["street", "opp", "agg", "done", "lead", "call", "f", "last", "stack", "pot", "n", "by"]) ok(typeof q[k] === "number" ? Math.abs(q[k] - f[k]) < 1e-9 : q[k] === f[k], "a fact: " + k, [q[k], f[k]]); }
      const x = rng(), m = x < .7 ? Ob.decide(T, i, rng) : { a: L.check ? "check" : x < .8 ? "fold" : "call" }; if (rng() < .15 && L.raise) { m.a = "raise"; m.to = L.min + Math.floor(rng() * (L.max - L.min + 1)); } S = Oc.short(T); const j = Oc.act(S, i, m.a === "fold" ? 0 : m.a === "raise" ? 2 : 1, m.to); Tb.act(T, m.a, m.to); ok((T.turn < 0 ? -1 : T.turn) === (j < 0 ? -1 : j), "whose turn it is", [T.turn, j]); steps++;
    }
    ok(T.seats.reduce((a, s) => a + s.stack, 0) === had, "no chip gets lost", [had, T.seats.map(s => s.stack)]);
    // the best hand wins, by the slow way
    if (T.result.show) for (const p of T.result.pots) { const v = p.who.map(i => Tb.rank4(ids(T.seats[i].cards), ids(T.board))), top = Math.max(...v); ok(p.win.length === v.filter(x => x === top).length && p.win.every(i => v[p.who.indexOf(i)] === top), "the best hand wins", p); }
    const y = T.seats.findIndex(s => s.pos), r = Tb.checkRecord(JSON.parse(JSON.stringify(Tb.record(T, y, true)))); ok(r && r.g === "omaha", "a record"); if (r) { const R = Tb.replay(r, r.a.length); if (R.todo) while (R.todo && !R.over) Tb.step(R); ok(R.seats.every((s, i) => s.stack === T.seats[i].stack), "the record plays the same hand", [R.seats.map(s => s.stack), T.seats.map(s => s.stack)]); }
  }
  // places before the flop: from the best to the worst
  const at = h => O.start(ids(h.split(" "))), order = ["As Ah Ks Kh", "As Ah 7d 2c", "Js Ts 9h 8h", "Kd Qd 8h 3c", "Kd Ks Kh 4c", "9c 9d 9h 2s"]; order.slice(1).forEach((h, i) => ok(at(order[i]) < at(h), "the order before the flop", [order[i], at(order[i]), h, at(h)]));
  // what is said about 4 cards on a board
  for (const [h, b, t] of [["Ah Ks Kd 7c", "Qh 9h 4h", /pair of kings/], ["As 9s 9d 4c", "Ks Js 6s 2d 9c", /flush/], ["Kh Jc Td 4s", "7h 7d 7s Kc 2d", /three sevens on the table/], ["Jh Tc 6s 6d", "9d 8s 2c 6h Kh", /three sixes, a set/]]) ok(t.test(O.tell(h.split(" "), b.split(" "))), "in words", [h, b, O.tell(h.split(" "), b.split(" "))]);
  console.log(`${hands} hands, ${steps} moves, ${limits} raises checked`, bad ? `${bad} problems` : "clean");
}

function words(want) {
  const HOLE = /undefined|NaN|null|\[object|Infinity|\$\{|  |\.\.|,,| \./; let spots = 0, grades = {}; for (let h = 0; spots < want; h++) {
    const T = seat(2 + h % 5, [200, 200, 100, 40, 16, 300]); T.hand = h + 1; while (!T.over && !T.seats[0].fold) {
      if (T.todo) { Tb.step(T); continue; } if (T.turn) { const m = Ob.decide(T, T.turn, rng); Tb.act(T, m.a, m.to); continue; }
      const L = Tb.legal(T), at = `${T.seats[0].cards.join(" ")} | ${T.board.join(" ")} | pot ${Tb.pot(T)}, to call ${L.call}`; if (rng() < (T.street ? .8 : .35) && spots < want) {
        spots++; const o = Co.advise(T, 0, true), names = ["fold", "call", "raise"]; ok(o.best && ["fold", "check", "call", "raise"].includes(o.best.a), at + ": a move", o.best); ok(!(o.best.a === "fold" && L.check) && !(o.best.a === "raise" && !L.raise), at + ": it is possible", o.best); if (o.best.a === "raise") ok(o.best.to >= L.min && o.best.to <= L.max, at + ": the size fits", [o.best, L]);
        for (const k of names) { const x = o[k]; if (!x) { ok(k === "raise" && (!L.raise || o.E != null && !T.street), at + ": no word about " + k); continue; } ok(!HOLE.test(x.why) && x.why.length > 30, `${at}: ${k}`, x.why); ok(["best", "ok", "mistake"].includes(x.grade), at + ": a grade", x.grade); ok(!/\u2014|\u2013| he | she /.test(x.why), at + ": the way we write", x.why); }
        const b = o.best.a === "check" ? "call" : o.best.a; ok(o[b].grade === "best", at + ": the coach's own move is the best one", [b, o[b].grade]); ok(!/loses (roughly|half)/.test(o[b].why.split(". ").pop()) || b === "fold", at + ": it praises a move that loses", o[b].why);
        // every move has a price, the coach's own none, and a mistake costs more than a move that is fine
        const W = Oc.worth(T, 0, 0, true); ok(W.filter(x => x.best).length === 1 && W.every(x => x.c >= 0 && Number.isFinite(x.c)) && W.find(x => x.best).c === 0, at + ": prices", W);
        for (let k = 0; k < 2; k++) { const a = k && L.raise ? "raise" : L.check ? "check" : rng() < .5 ? "call" : "fold", to = a === "raise" ? L.min + Math.floor(rng() * (L.max - L.min + 1)) : 0, j = Co.judge(T, 0, a, to, true); grades[j.g] = (grades[j.g] || 0) + 1; ok(!HOLE.test(j.why), `${at}: ${a} ${to}`, j.why); ok(j.g === "best" ? j.c == null : j.c >= 0 && (j.g === "ok" ? j.c < Math.max(3, .12 * Tb.pot(T) / 2) : true), `${at}: the price of ${a} ${to}`, [j.g, j.c]); }
        if (T.street) Oc.could(T, 0).forEach(([i, ...p]) => ok(Math.abs(p.reduce((a, b) => a + b, 0) - 1) < 1e-6 && !T.seats[i].fold, at + ": the shares are all of it", p));
        // other cards for the others: not a word may change
        if (spots % 3 === 0) { const C = JSON.parse(JSON.stringify(T)), rest = P.shuffle(P.fullDeck().filter(c => !T.board.includes(c) && !T.seats[0].cards.includes(c)), rng), show = x => JSON.stringify([x.best, x.call && x.call.why, x.raise && x.raise.why, x.fold && x.fold.why]); C.seats.forEach((s, i) => { if (i && s.cards.length) s.cards = rest.splice(0, 4); }); C.run = [...T.board, ...rest].slice(0, 5); ok(show(Co.advise(C, 0, true)) === show(o), at + ": closed cards change what the coach says"); }
      }
      const m = Ob.decide(T, 0, rng); Tb.act(T, m.a, m.to);
    }
    // and the others: the same decision whatever anybody else holds
    if (h % 4 === 0) { const T = seat(5); for (let k = 0; k < 40 && !T.over; k++) { if (T.todo) { Tb.step(T); continue; } const i = T.turn, C = JSON.parse(JSON.stringify(T)), rest = P.shuffle(P.fullDeck().filter(c => !T.board.includes(c) && !T.seats[i].cards.includes(c)), rng), s = Math.floor(rng() * 4e9); C.seats.forEach((x, j) => { if (j !== i && x.cards.length) x.cards = rest.splice(0, 4); }); const m = Ob.decide(T, i, P.seeded(s)), z = Ob.decide(C, i, P.seeded(s)); ok(JSON.stringify(m) === JSON.stringify(z), "a player looks at closed cards", [m, z]); Tb.act(T, m.a, m.to); } }
  }
  console.log(`${spots} decisions, grades`, JSON.stringify(grades), bad ? `${bad} problems` : "clean");
}

function play(hands) {
  const S = {}; KINDS.forEach(k => { S[k] = { n: 0, v: 0, r: 0, b: 0, air: 0, net: 0 }; }); let pot = 0, show = 0; for (let h = 0; h < hands; h++) {
    const T = seat(6, null, P.shuffle([...KINDS, KINDS[h % 4]].slice(), rng)); T.seats[0].style = KINDS[h % 4]; while (!T.over) { if (T.todo) Tb.step(T); else { const m = Ob.decide(T, T.turn, rng); Tb.act(T, m.a, m.to); } } pot += Tb.pot(T) / 2; if (T.result.show) show++;
    T.seats.forEach((s, i) => { const x = S[s.style], L = T.log.filter(e => e.i === i && e.pot); x.n++; x.net += T.result.net[i] / 2; if (L.some(e => !e.s && (e.a === "call" || e.a === "raise"))) x.v++; if (L.some(e => !e.s && e.a === "raise")) x.r++; L.forEach(e => { if (!e.s || e.a !== "bet" && e.a !== "raise") return; x.b++; if (Ob.bluffed(T, e)) x.air++; }); });
  }
  for (const k of KINDS) { const x = S[k], v = x.v / x.n, r = x.r / x.n, a = x.air / x.b, [tv, tr] = Ob.TYPICAL[k]; console.log(`${k.padEnd(8)} gets in ${(v * 100).toFixed(1)}%  raises ${(r * 100).toFixed(1)}%  ${(a * 100).toFixed(1)}% of ${x.b} bets are bluffs  ${(x.net / x.n * 100).toFixed(0)}bb in 100 hands`); ok(Math.abs(v - tv) < .03 && Math.abs(r - tr) < .03, `${k}: what is usual`, [v, r, tv, tr]); ok(Math.abs(a - Ob.BLUFFS[k]) < .06, `${k}: how many bets are bluffs`, [a, Ob.BLUFFS[k]]); } console.log(`the pot is ${(pot / hands).toFixed(0)}bb on average, ${(show / hands * 100).toFixed(0)}% of the hands go to the end`, bad ? `${bad} problems` : "clean");
}
({ rules, words, play })[part](N || { rules: 400, words: 120, play: 3000 }[part]); process.exit(bad ? 1 : 0);
