// What is every move before the flop worth at the Omaha table? Hands are dealt as they come, stop at your first decision (and at the next one, when somebody raises back), and every move is played on to the end of the hand with
// the same cards. By hand, after a change to omaha.js or omaha-bots.js: node tools/omaha-rates.js [hands]    RAW=file keeps every hand on a line of its own.
// DEEP=40: how many big blinds everybody has on average (they differ then, as they do in the middle of a game), SEATS=2: how many people. tools/omaha-fit.js makes the tables out of all the files.
// ONLY=back: only what comes up seldom and costs the most, a second raise against you. You raise whenever you can, and nothing else is played out, so the same time brings 20 times as many of these decisions.
// Prints big blinds against a fold for a call (or a check) and a raise, by situation and by the place of your cards among all hands. The tables in omaha-coach.js (BEFORE) come from here.
const { spawn } = require("child_process"), path = require("path"), S = path.join(__dirname, "../site/js/"), args = process.argv.slice(2), N = +args[0] || 24000, JOBS = +process.env.JOBS || 4;
const P = require(S + "poker.js"), Tb = require(S + "table.js"), B = require(S + "bots.js"), O = require(S + "omaha.js"), Ob = require(S + "omaha-bots.js"), Oc = require(S + "omaha-coach.js"), SEATS = +process.env.SEATS || 6, ONLY = process.env.ONLY === "back", DEEP = +process.env.DEEP || 0, POS = Tb.POS[SEATS], KINDS = ["rock", "rock", "tag", "tag", "lag", "lag", "station", "station"], LIMITS = [0, .02, .06, .12, .2, .3, .42, .6, 1];
if (args[1]) work(+args[1]); else {
  const rows = []; let left = JOBS; for (let j = 1; j <= JOBS; j++) { const p = spawn(process.execPath, [__filename, String(Math.ceil(N / JOBS)), String(j)]); let o = ""; p.stdout.on("data", d => { o += d; }); p.stderr.on("data", d => process.stderr.write(d)); p.on("close", () => { o.trim().split("\n").filter(Boolean).forEach(l => rows.push(JSON.parse(l))); if (!--left) print(rows); }); }
}
function print(rows) {
  if (process.env.RAW) require("fs").writeFileSync(process.env.RAW, rows.map(r => JSON.stringify(r)).join("\n")); const by = {}; rows.forEach(r => { (by[r.k] = by[r.k] || []).push(r); }); const f = x => (x < 0 ? "" : " ") + x.toFixed(1);
  console.log("place of the hand".padEnd(26) + LIMITS.slice(1).map(x => `to ${x}`.padStart(13)).join("")); for (const k of Object.keys(by).sort()) for (const m of ["c", "r"]) { const L = by[k].filter(r => r[m] != null); if (!L.length) continue;
    console.log(`${k} ${m === "c" ? "call" : "raise"}`.padEnd(26) + LIMITS.slice(1).map((hi, i) => { const x = L.filter(r => r.x >= LIMITS[i] && r.x < hi); if (x.length < 20) return "-".padStart(13); const a = x.reduce((s, r) => s + r[m], 0) / x.length, v = x.reduce((s, r) => s + (r[m] - a) ** 2, 0) / x.length; return `${f(a)} +-${(1.96 * Math.sqrt(v / x.length)).toFixed(1)}`.padStart(13); }).join("") + `   n ${L.length}`); }
}
function work(job) {
  const rng = P.seeded(job * 15485863 + (+process.env.SEEDS || 0)); let out = "";
  for (let k = 0; k < N; k++) {
    const seat = POS[k % SEATS], bin = Math.floor(k / SEATS) % 8; let mine, x; do { mine = Array.from(O.deal(1, [], rng)); x = O.start(mine); } while (x < LIMITS[bin] || x >= LIMITS[bin + 1]);
    const rest = Array.from({ length: 52 }, (_, i) => i).filter(c => !mine.includes(c)); P.shuffle(rest, rng); const kinds = POS.map(() => KINDS[Math.floor(rng() * 8)]), bell = () => (rng() + rng() + rng() + rng() + rng() + rng() - 3) * 1.4, T = Tb.create({ game: "omaha", kind: "cash", stack: 200, sb: 1, bb: 2, seed: Math.floor(rng() * 4e9), btn: 0, seats: POS.map((p, i) => ({ name: p, you: p === seat, style: p === seat ? "" : kinds[i], ...(DEEP ? { stack: Math.max(4, Math.round(2 * DEEP * Math.exp(.4 * bell()))) } : {}) })) });
    const me = POS.indexOf(seat); T.hand = 60; Tb.deal(T, { btn: 0, cards: POS.map((p, i) => i === me ? mine.map(c => Tb.CARD[c]) : rest.splice(0, 4).map(c => Tb.CARD[c])), run: rest.splice(0, 5).map(c => Tb.CARD[c]) });
    for (let stop = 0; stop < 3 && !T.over && !T.street;) {
      if (T.todo) break; if (T.turn !== me) { const m = Ob.decide(T, T.turn, rng); Tb.act(T, m.a, m.to); continue; }
      const q = B.askPre(T, me), L = Tb.legal(T); if (ONLY && !q.mine && q.raises < 2) { if (!L.raise) break; Tb.act(T, "raise", L.max); continue; } const st = Tb.story(T), at = JSON.stringify(T), had = T.seats[me].stack, row = { k: Oc.spot(q), n: SEATS, d: +(Math.min(had + T.seats[me].in, Math.max(...T.seats.filter((s, i) => i !== me && s.pos && !s.fold).map(s => s.stack + s.in))) / 2).toFixed(1), x: +x.toFixed(3), by: st.last >= 0 ? T.seats[st.last].style : "", nc: q.callers, nl: q.limp, to: q.to, jam: q.jam ? 1 : 0, pot: q.pot, call: q.call }; stop++;
      for (const [a, slot] of [["call", "c"], ["raise", "r"]]) { if (a === "raise" && !L.raise) continue; const C = JSON.parse(at); Tb.act(C, a, L.max); row[slot] = +(end(C, me) - had).toFixed(2) / 2; } out += JSON.stringify(row) + "\n";
      // goes on the way the steady players do, but never folds, so that the second decision comes up often enough
      if (rng() < .5 || !L.raise) break; Tb.act(T, "raise", L.max);
    }
  }
  process.stdout.write(out);
  // plays on to the end; when all the chips are in, the chance counts and not the luck
  function end(C, me) {
    while (!C.over) { if (C.todo) { const L = C.seats.filter(s => s.pos && !s.fold); if (C.todo !== "end" && !C.seats[me].fold && L.length > 1 && C.board.length > 2 && C.board.length < 5 && L.every(s => !s.stack)) return Tb.odds(C)[me] * Tb.pot(C); Tb.step(C); continue; } const m = Ob.decide(C, C.turn, rng); Tb.act(C, m.a, m.to); if (C.seats[me].fold) return C.seats[me].stack; } return C.seats[me].stack;
  }
}
