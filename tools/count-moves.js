// Is the price right that the coach gives a move before the flop? Every hand is dealt as it comes, stops at your turn, and is played on to its end after each move. By hand, after a change to bots.js, mind.js or coach.js.
//   node tools/count-moves.js first [hands] [seats]      nobody is in yet: a raise and a plain call (seats: UTG,HJ,CO,BTN,SB)
//   node tools/count-moves.js answer [hands] [seats]     somebody raised: a call and a raise of your own (seats: raiser-you, for example BTN-BB,CO-BTN)
// FIELD=mind puts only players who think at the table, FIELD=mind,tag these two, and so on. FOE=rock,station says who raises, the others still come from FIELD.
// RAW=file keeps the sums of every seat with every kind of hand, for a new table in coach.js: what a raise costs when somebody stays is (1.5 x fold share - earned) / (1 - fold share) when nobody was in.
// Prints what the moves earned next to a fold in big blinds, what the coach says, and how far both can be apart by luck. Four processes, 1000 hands take about 5 seconds.
// What a move earns hangs on what comes after it, so three kinds of students play on: by habit (4 of 10), like somebody who thinks (3 or 4 of 10), and the way the coach says (the rest). WHO=tag, WHO=mind or WHO=coach lets only one of them play
const { spawn } = require("child_process"), path = require("path"), S = path.join(__dirname, "../site/js/"), args = process.argv.slice(2), what = args[0] === "answer" ? "answer" : "first", N = +args[1] || 24000, seats = (args[2] || (what === "first" ? "UTG,HJ,CO,BTN,SB" : "UTG-BTN,CO-BTN,CO-SB,BTN-SB,UTG-BB,CO-BB,BTN-BB,SB-BB")).split(","), JOBS = 8;
const P = require(S + "poker.js"), Tb = require(S + "table.js"), B = require(S + "bots.js"), Co = require(S + "coach.js"), POS = Tb.POS[6], STACK = 200, BEST = new Set(["AA", "KK", "QQ", "AKs", "AKo"]), KINDS = ["99 TT JJ AJs AQs KQs AQo", "77 88", "22..66", "ATs KJs KTs QJs", "JTs T9s QTs", "98s..65s", "A5s..A2s", "A9s..A6s K9s Q9s J9s", "AJo KQo", "ATo KJo QJo", "a little weaker", "weaker", "weaker still", "hopeless", "AA KK QQ AK"];
const FIELD = (process.env.FIELD || "mind,mind,tag,tag,station,station,rock,rock,lag,lag").split(","), FOE = (process.env.FOE || "").split(",").filter(Boolean);
if (args[3]) work(+args[3]); else {
  const all = {}, t0 = Date.now(); let next = 0, left = JOBS; const go = () => { if (next >= JOBS) return; const p = spawn(process.execPath, [__filename, what, String(Math.ceil(N / JOBS)), seats.join(","), String(++next)]); let o = ""; p.stdout.on("data", d => { o += d; }); p.stderr.on("data", d => process.stderr.write(d)); p.on("close", () => { for (const [k, v] of Object.entries(JSON.parse(o || "{}"))) all[k] = (all[k] || v.map(() => 0)).map((x, i) => x + v[i]); if (--left) go(); else print(all, t0); }); };
  for (let i = 0; i < 4; i++) go();
}
function print(all, t0) {
  if (process.env.RAW) require("fs").writeFileSync(process.env.RAW, JSON.stringify(all)); let bad = 0; const f = (x, n = 6) => x.toFixed(2).padStart(n);
  // v: how many, what it earned, its square, how many with a price, what these earned, the difference to the price, its square, how often everybody was expected to fold
  const line = (name, v) => { const [n, a, q, m, b, d, s] = v; if (!n) return; const se = Math.sqrt(Math.max(0, q / n - (a / n) ** 2) / n), e = m ? d / m : 0, de = m ? Math.sqrt(Math.max(0, s / m - e * e) / m) : 0, off = m > 200 && Math.abs(e) > Math.max(.5, 3 * de); if (off) bad++; console.log(`  ${name.padEnd(34)}${String(n).padStart(6)}  earned ${f(a / n)} +-${f(1.96 * se, 5)}${m ? `   the coach says ${f((b - d) / m)}, off by ${f(e)} +-${f(1.96 * de, 5)}${off ? "  FAR OFF" : ""}` : "   no price"}`); };
  for (const move of ["raise", "call"]) for (const by of ["seat", "kind"]) { const L = Object.keys(all).filter(k => k.startsWith(`${move} ${by} `)); if (!L.length) continue; console.log(`\n${move}, by ${by === "seat" ? "seat" : "kind of hand"}`); L.map(k => k.slice(move.length + by.length + 2)).sort((a, b) => by === "seat" ? seats.indexOf(a) - seats.indexOf(b) : a - b).forEach(k => line(by === "seat" ? k : KINDS[k], all[`${move} ${by} ${k}`])); }
  console.log(`\n${bad ? `${bad} prices are far off` : "no price is far off"}, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
function work(job) {
  const rng = P.seeded(job * 104729 + (what === "first" ? 0 : 7)), out = {}, by = KINDS.map(() => []); B.CODES.forEach(c => { const L = by[BEST.has(c) ? 14 : Co.sortOf(c)]; for (let k = c.length === 2 ? 6 : c[2] === "s" ? 4 : 12; k; k--) L.push(c); });
  const add = (key, v, p, f) => { const x = out[key] = out[key] || [0, 0, 0, 0, 0, 0, 0, 0]; x[0]++; x[7] += f; x[1] += v; x[2] += v * v; if (p != null) { x[3]++; x[4] += v; x[5] += v - p; x[6] += (v - p) ** 2; } };
  for (let k = 0; k < N; k++) {
    const seat = seats[k % seats.length], [foe, mine] = what === "first" ? ["", seat] : seat.split("-"), n = Math.floor(k / seats.length) % 15; let T = null, me = 0;
    while (!T) T = spot(by[n][Math.floor(rng() * by[n].length)], foe, mine); me = T.seats.findIndex(s => s.you); const o = Co.advise(T, me, true), price = o.price || {}, at = JSON.stringify(T), x = rng(), who = process.env.WHO || (x < .4 ? "tag" : x < .75 ? "mind" : "coach");
    for (const a of ["raise", "call"]) { if (a === "call" && what === "first" && !process.env.LIMP || !o[a]) continue; const to = a === "raise" ? size(T, me, o) : 0, f = to ? Co.giveUp(T, me, to, true) : 0, v = play(JSON.parse(at), me, a, to, who); for (const key of [`seat ${seat}`, `kind ${n}`, `cell ${seat} ${n}`]) add(`${a} ${key}`, v, price[a], f); }
  }
  process.stdout.write(JSON.stringify(out));
  // the usual size, also where the coach would not raise
  function size(T, me, o) { return Tb.fit(T, o.target || (what === "first" ? 5 : T.bet * (mine(T, me) ? 4 : 3))); }
  function mine(T, me) { return ["SB", "BB"].includes(T.seats[me].pos); }
  // a hand up to your turn, or nothing when it went another way
  function spot(code, foe, seat) {
    const kinds = POS.map(p => { const L = p === foe && FOE.length ? FOE : FIELD; return L[Math.floor(rng() * L.length)]; }), T = Tb.create({ kind: "cash", stack: STACK, sb: 1, bb: 2, seed: Math.floor(rng() * 4e9), btn: POS.indexOf("BTN"), seats: POS.map((p, i) => ({ name: p === seat ? "You" : p, you: p === seat, stack: STACK, style: p === seat ? "" : kinds[i] === "mind" ? "tag" : kinds[i] })) });
    T.hand = 60; T.seats.forEach(s => { s.seen = { n: 60, v: s.you ? 14 : Math.round(B.typical(s)[0] * 60), r: s.you ? 11 : Math.round(B.typical(s)[1] * 60), b: 20, c: 10, sd: 6 }; });
    const suit = P.shuffle(["s", "h", "d", "c"], rng), two = [code[0] + suit[0], code[1] + suit[code[2] === "s" ? 0 : 1]], rest = P.shuffle(P.fullDeck().filter(c => !two.includes(c)), rng), cards = POS.map(p => p === seat ? two : [rest.pop(), rest.pop()]);
    Tb.deal(T, { btn: POS.indexOf("BTN"), cards, run: rest.splice(0, 5) }); T.seats.forEach(s => { if (!s.you && kinds[POS.indexOf(s.name)] === "mind") s.mind = 1; });
    for (let i; !T.over && (i = T.turn, i < 0 || !T.seats[i].you);) { if (T.todo) { Tb.step(T); continue; } if (T.seats[i].pos !== foe) { Tb.act(T, "fold"); continue; } const m = B.decide(T, i, rng); if (m.a !== "raise") return null; Tb.act(T, "raise", m.to); } return T.over ? null : T;
  }
  // plays on to the end. When all the chips are in, the chance counts and not the luck
  function play(T, me, a, to, who) {
    const had = T.seats[me].stack; Tb.act(T, a, to);
    while (!T.over) {
      if (T.todo) { const L = T.seats.filter(s => s.pos && !s.fold); if (T.todo !== "end" && !T.seats[me].fold && L.length > 1 && T.board.length < 5 && L.every(s => !s.stack)) return (Tb.odds(T)[me] * Tb.pot(T) - had) / T.bb; Tb.step(T); continue; }
      const i = T.turn, s = T.seats[i]; let m; if (i !== me) m = B.decide(T, i, rng); else if (who === "coach") m = Co.advise(T, me, true).best; else if (who === "tag") { s.style = "tag"; m = B.decide(T, me, rng); s.style = ""; } else { const c = JSON.parse(JSON.stringify(T)); c.hand += 5000; Object.assign(c.seats[me], { mind: 1, style: "tag", you: false }); m = B.decide(c, me, rng); } Tb.act(T, m.a, m.to);
    }
    return (T.seats[me].stack - had) / T.bb;
  }
}
