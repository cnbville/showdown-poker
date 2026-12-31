// Whole games at the Omaha table, as people play them on the page: 6 players, 100 big blinds, the blinds double whenever somebody leaves, one winner. How often does somebody of a given kind win, and how long does it take?
// By hand: JOBS=4 node tools/omaha-games.js [games] [who]    who: coach (does what the coach says), new (does what a beginner does: comes in with nearly everything, pays with a pair), or a kind of player: tag, lag, rock, station
const { spawn } = require("child_process"), path = require("path"), S = path.join(__dirname, "../site/js/"), args = process.argv.slice(2), N = +args[0] || 200, who = args[1] || "coach", JOBS = +process.env.JOBS || 4;
if (args[2]) work(+args[2]); else {
  const rows = []; let left = JOBS; for (let j = 1; j <= JOBS; j++) { const p = spawn(process.execPath, [__filename, String(Math.ceil(N / JOBS)), who, String(j)]); let o = ""; p.stdout.on("data", d => { o += d; }); p.stderr.on("data", d => process.stderr.write(d)); p.on("close", () => { o.trim().split("\n").filter(Boolean).forEach(l => rows.push(JSON.parse(l))); if (!--left) print(rows); }); }
}
function print(R) {
  const n = R.length, w = R.filter(r => r.won).length / n, mid = a => { a = a.slice().sort((x, y) => x - y); return a[Math.floor(a.length / 2)]; };
  console.log(`${who.padEnd(8)} ${n} games, wins ${(w * 100).toFixed(0)}% (+-${(196 * Math.sqrt(w * (1 - w) / n)).toFixed(0)}), hands ${mid(R.map(r => r.hands))} in the middle (${mid(R.filter(r => r.won).map(r => r.hands))} when it wins), own decisions ${mid(R.map(r => r.moves))}, grades ${["best", "ok", "mistake"].map(g => `${g} ${(100 * R.reduce((s, r) => s + (r.g[g] || 0), 0) / Math.max(1, R.reduce((s, r) => s + Object.values(r.g).reduce((a, b) => a + b, 0), 0))).toFixed(0)}%`).join(", ")}`);
}
function work(job) {
  const P = require(S + "poker.js"), Tb = require(S + "table.js"), B = require(S + "bots.js"), O = require(S + "omaha.js"), Ob = require(S + "omaha-bots.js"), Oc = require(S + "omaha-coach.js");
  for (let k = 0; k < N; k++) {
    const rng = P.seeded(job * 7919 + k * 104729 + (+process.env.SEEDS || 0)), T = Tb.create({ game: "omaha", kind: "cash", stack: 200, sb: 1, bb: 2, ko: true, up: 1, seed: Math.floor(rng() * 4e9), seats: [{ name: "You", you: true }, ...B.field("mixed", 5, rng)] }), out = { won: 0, hands: 0, moves: 0, g: {} };
    while (T.seats[0].stack > 0 && T.seats.filter(s => s.stack > 0).length > 1 && out.hands < 600) {
      Tb.deal(T); out.hands++; while (!T.over) { if (T.todo) { Tb.step(T); continue; } const i = T.turn; let m; if (i) m = Ob.decide(T, i, rng); else { m = mine(T, rng); out.moves++; if (process.env.GRADES && rng() < .2) { const g = Oc.grade(T, 0, m.a, m.to, true).grade; out.g[g] = (out.g[g] || 0) + 1; } } Tb.act(T, m.a, m.to); }
    }
    out.won = T.seats[0].stack > 0 && T.seats.filter(s => s.stack > 0).length === 1 ? 1 : 0; process.stdout.write(JSON.stringify(out) + "\n");
  }
  function mine(T, rng) {
    if (who === "coach") return Oc.advise(T, 0, true).best; if (who !== "new") return Ob.decide({ ...T, seats: T.seats.map((s, i) => i ? s : { ...s, style: who }) }, 0, rng);
    // somebody who comes from the other game: any pair, any ace and any 2 high cards look good, and one pair is worth a call
    const L = Tb.legal(T), s = T.seats[0], pass = { a: L.check ? "check" : "call" }, no = { a: L.check ? "check" : "fold" }; if (!T.street) { const v = s.cards.map(P.rv), pair = new Set(v).size < 4, high = v.filter(x => x > 10).length; return L.raise && pair && Math.max(...v.filter((x, i) => v.indexOf(x) !== i)) > 10 && rng() < .7 ? { a: "raise", to: Tb.fit(T, Math.min(L.max, T.bet * 3)) } : pair || v[0] === 14 || high > 1 ? pass : no; }
    const f = Ob.worth(T, 0), pot = Tb.pot(T), made = Tb.best4(s.cards, T.board).score[0], draw = T.street < 3 && f.e - f.now > .12; if (made > 1) return L.raise && rng() < .7 ? { a: "raise", to: Tb.fit(T, L.call ? L.max : pot * .6) } : pass; return made || draw ? L.call > pot * .8 && !draw && rng() < .5 ? no : pass : no;
  }
}
