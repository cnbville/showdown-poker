// Are the numbers right that the Omaha coach gives a move? Hands are dealt and played as they come, stop at your turn, and every move is played on to the end of the hand from there, with the cards that the others really hold.
// What came out is compared with what the coach said beforehand without seeing those cards. By hand, after a change to one of the omaha files: node tools/omaha-check.js [decisions]    STREET=1 only the flop, PRE=1 before the flop, JOBS=4, TOP=.06 only the best 6 of 100 hands
// node tools/omaha-check.js reads [hands]: how often a hand that faces a bet really wins, beside what the players believe (READ and MANY in omaha-bots.js). SEATS and DEEP as above
const { spawn } = require("child_process"), path = require("path"), S = path.join(__dirname, "../site/js/"), args = process.argv.slice(2), N = +args[0] || 1200, JOBS = +process.env.JOBS || 4, PRE = !!process.env.PRE, ONLY = +process.env.STREET || 0, SEATS = +process.env.SEATS || 6, DEEP = +process.env.DEEP || 0, TOP = +process.env.TOP || 1;
const P = require(S + "poker.js"), Tb = require(S + "table.js"), B = require(S + "bots.js"), Ob = require(S + "omaha-bots.js"), Oc = require(S + "omaha-coach.js"), KINDS = ["rock", "tag", "lag", "station"];
if (args[0] === "reads") reads(+args[1] || 6000); else if (args[1]) work(+args[1]); else { const rows = []; let left = JOBS; for (let j = 1; j <= JOBS; j++) { const p = spawn(process.execPath, [__filename, String(Math.ceil(N / JOBS)), String(j)]); let o = ""; p.stdout.on("data", d => { o += d; }); p.stderr.on("data", d => process.stderr.write(d)); p.on("close", () => { o.trim().split("\n").filter(Boolean).forEach(l => rows.push(JSON.parse(l))); if (!--left) print(rows); }); } }
function print(R) {
  if (process.env.RAW) require("fs").writeFileSync(process.env.RAW, R.map(r => JSON.stringify(r)).join("\n")); const mean = L => L.reduce((a, b) => a + b, 0) / L.length, se = L => { const m = mean(L); return 1.96 * Math.sqrt(L.reduce((a, b) => a + (b - m) ** 2, 0) / L.length / L.length); }, f = x => (x < 0 ? "" : " ") + x.toFixed(2);
  const line = (name, L) => { if (L.length > 15) console.log(name.padEnd(34), `said ${f(mean(L.map(r => r.p)))}  came ${f(mean(L.map(r => r.v)))}  off by ${f(mean(L.map(r => r.v - r.p)))} +-${se(L.map(r => r.v - r.p)).toFixed(2)}   n ${L.length}`); };
  for (const s of [0, 1, 2, 3]) for (const a of [1, 2]) for (const w of [0, 1]) line(`${["before the flop", "flop", "turn", "river"][s]}, ${w ? "against a bet" : "nobody has bet"}: ${a > 1 ? "bet or raise" : "check or call"}`, R.filter(r => r.s === s && r.a === a && r.w === w));
  // where the coach says that a move earns or loses much: is that so?
  for (const [lo, hi] of [[-99, -8], [-8, -3], [-3, -1], [-1, 1], [1, 3], [3, 8], [8, 99]]) line(`a call or raise worth ${lo < -90 ? "under" : lo} to ${hi > 90 ? "more" : hi}`, R.filter(r => (r.w || r.a > 1) && r.p >= lo && r.p < hi));
  for (const k of KINDS) line(`one against one, ${k}: call`, R.filter(r => r.f === k && r.a === 1 && r.w)); for (const k of KINDS) line(`one against one, ${k}: bet`, R.filter(r => r.f === k && r.a === 2));
  // following the coach against always taking one of the other moves: what the choice is worth
  const by = {}; R.forEach(r => { (by[r.id] = by[r.id] || []).push(r); }); const best = [], call = [], up = []; for (const L of Object.values(by)) { const t = L.find(r => r.b), z = r => r ? r.v : 0; best.push(z(t)); call.push(z(L.find(r => r.a === 1))); up.push(z(L.filter(r => r.a === 2).pop() || L.find(r => r.a === 1))); }
  console.log(`the coach's move earns ${f(mean(best))}, always a check or call ${f(mean(call))}, always the big bet or raise ${f(mean(up))} (+-${se(best.map((x, i) => x - call[i])).toFixed(2)} and +-${se(best.map((x, i) => x - up[i])).toFixed(2)} for the gaps)`);
}
function work(job) {
  const rng = P.seeded(job * 86028121 + (+process.env.SEED || 0)); let out = "", done = 0, no = 0; const bell = () => (rng() + rng() + rng() + rng() + rng() + rng() - 3) * 1.4;
  while (done < N) {
    const T = Tb.create({ game: "omaha", kind: "cash", stack: 200, sb: 1, bb: 2, seed: Math.floor(rng() * 4e9), seats: Array.from({ length: SEATS }, (_, i) => ({ name: "P" + i, you: !i, style: i ? KINDS[Math.floor(rng() * 4)] : "", ...(DEEP ? { stack: Math.max(4, Math.round(2 * DEEP * Math.exp(.4 * bell()))) } : {}) })) }); T.hand = ++no + job * 1e5; Tb.deal(T); if (TOP < 1 && Ob.place(T.seats[0]) > TOP) continue;
    while (!T.over && !T.seats[0].fold) {
      if (T.todo) { Tb.step(T); continue; } if (T.turn) { const m = Ob.decide(T, T.turn, rng); Tb.act(T, m.a, m.to); continue; }
      if ((PRE ? !T.street : T.street && (!ONLY || T.street === ONLY)) && rng() < (PRE ? .5 : [0, .5, .6, .6][T.street])) { spot(T); done++; if (done >= N) break; }
      const m = Ob.decide(T, 0, rng); Tb.act(T, m.a, m.to);
    }
  }
  process.stdout.write(out);
  function spot(T) {
    const L = Tb.legal(T), o = Oc.advise(T, 0, true), at = JSON.stringify(T), had = T.seats[0].stack, foes = T.seats.filter((s, i) => i && s.pos && !s.fold), list = T.street ? o.A.moves.map(m => ({ a: m.a, to: m.to, p: m.ev / T.bb, b: m === o.top })) : [[0, "fold"], [1, "call"], [2, "raise"]].filter(([a]) => a !== 2 || o.price.raise != null).map(([a, k]) => ({ a, to: L.max, p: o.price[k], b: (o.best.a === "check" ? "call" : o.best.a) === k })), K = T.street ? 6 : 3;
    const v = list.map(() => 0), used = new Set([...T.board, ...T.seats.flatMap(s => s.cards)]), rest = Tb.CARD.filter(c => !used.has(c));
    for (let k = 0; k < K; k++) { const run = P.shuffle(rest.slice(), rng), s0 = Math.floor(rng() * 4e9); list.forEach((m, i) => { if (!m.a) return; const C = JSON.parse(at), r = P.seeded(s0); C.run = [...T.board, ...run].slice(0, 5); Tb.act(C, m.a === 1 ? L.check ? "check" : "call" : "raise", m.to); v[i] += (end(C, r) - had) / T.bb / K; }); }
    const id = `${job}.${done}`; list.forEach((m, i) => { out += JSON.stringify({ id, s: T.street, a: m.a, w: L.check ? 0 : 1, p: +m.p.toFixed(2), v: +v[i].toFixed(2), b: m.b ? 1 : 0, n: foes.length, f: foes.length === 1 ? foes[0].style : "", ...(T.street ? {} : { x: +o.x.toFixed(3), k: o.spot }) }) + "\n"; });
  }
  // plays on to the end. When all the chips are in, the chance counts and not the luck
  function end(C, r) {
    while (!C.over) { if (C.todo) { const L = C.seats.filter(s => s.pos && !s.fold); if (C.todo !== "end" && !C.seats[0].fold && L.length > 1 && C.board.length > 2 && C.board.length < 5 && L.every(s => !s.stack)) return Tb.odds(C)[0] * Tb.pot(C); Tb.step(C); continue; } const m = Ob.decide(C, C.turn, r); Tb.act(C, m.a, m.to); if (C.seats[0].fold) return C.seats[0].stack; } return C.seats[0].stack;
  }
}
function reads(hands) {
  const rng = P.seeded(4711 + (+process.env.SEED || 0)), O = require(S + "omaha.js"), rows = [], ids = L => L.map(c => Tb.ID[c]); for (let h = 0; h < hands; h++) {
    const T = Tb.create({ game: "omaha", kind: "cash", stack: DEEP ? 2 * DEEP : 200, sb: 1, bb: 2, seed: Math.floor(rng() * 4e9), btn: h % SEATS, seats: Array.from({ length: SEATS }, (_, i) => ({ name: "P" + i, style: KINDS[Math.floor(rng() * 4)] })) }); T.hand = h + 1; Tb.deal(T);
    while (!T.over) { if (T.todo) { Tb.step(T); continue; } const i = T.turn, q = T.street ? Ob.facts(T, i) : null; if (q && q.call && q.by) {
      // the share of the pot in the end: against the one who bet, and half of the time against everybody who is in now, because some of those behind give up
      const used = new Set([...T.board, ...T.seats.flatMap(s => s.cards)]), deck = Tb.CARD.filter(c => !used.has(c)), live = T.seats.map((s, j) => j).filter(j => T.seats[j].pos && !T.seats[j].fold), one = T.log.filter(e => e.s === T.street && (e.a === "bet" || e.a === "raise")).pop().i, n = T.street === 3 ? 1 : 10; let a = 0, b = 0;
      for (let t = 0; t < n; t++) { const run = [...T.board]; while (run.length < 5) { const c = deck[Math.floor(rng() * deck.length)]; if (!run.includes(c)) run.push(c); } const R = O.pairs(ids(run)), v = {}; live.forEach(j => { v[j] = O.best(R, ...ids(T.seats[j].cards)); }); const share = L => { const top = Math.max(...L.map(j => v[j])); return v[i] === top ? 1 / L.filter(j => v[j] === top).length : 0; }; a += share([i, one]) / n; b += share(live) / n; }
      rows.push({ s: T.street, o: Math.min(3, q.opp), by: q.by, again: q.agg > 1, said: Ob.chance(q, Ob.worth(T, i), Ob.POST.you), came: q.opp > 1 ? (a + b) / 2 : a }); } const m = Ob.decide(T, i, rng); Tb.act(T, m.a, m.to); }
  }
  const mean = L => L.reduce((x, y) => x + y, 0) / L.length, line = (name, L) => { if (L.length < 40) return; const d = L.map(r => r.came - r.said), m = mean(d); console.log(name.padEnd(28), `believed ${mean(L.map(r => r.said)).toFixed(2)}  came ${mean(L.map(r => r.came)).toFixed(2)}  +-${(1.96 * Math.sqrt(mean(d.map(x => (x - m) ** 2)) / L.length)).toFixed(2)}   n ${L.length}`); }, ST = ["", "flop", "turn", "river"];
  for (const s of [1, 2, 3]) for (const o of [1, 2, 3]) line(`${ST[s]}, against ${o}${o > 2 ? " and more" : ""}`, rows.filter(r => r.s === s && r.o === o)); for (const k of KINDS) for (const s of [1, 2, 3]) line(`${ST[s]}, ${k} bets`, rows.filter(r => r.s === s && r.by === k && !r.again)); line("somebody has raised", rows.filter(r => r.again));
}
