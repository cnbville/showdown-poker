// What do decisions of a given quality win in each room of "The climb"? node tools/climb-rates.js [hands] [room]
// A player follows the coach most of the time and otherwise makes another legal move (often a call, sometimes a raise or a fold).
// Printed: the score of the decisions the way the school counts them, big blinds won per 100 hands, and how far one hand swings.
const P = require("../site/js/poker.js"), T = require("../site/js/table.js"), B = require("../site/js/bots.js"), C = require("../site/js/coach.js");
const N = +process.argv[2] || 20000, only = process.argv[3], ROOMS = { kitchen: ["station", "station", "station", "rock", "lag"], back: ["station", "station", "lag", "rock", "tag"], club: ["station", "rock", "lag", "tag", "tag"], casino: ["station", "lag", "lag", "tag", "tag"], big: ["tag", "lag", "tag", "lag", "tag"] };
for (const room of Object.keys(ROOMS)) if (!only || only === room) for (const q of [1, .9, .8, .68, .52]) {
  const r = P.seeded(Math.round(q * 1000) + room.length * 7919); let t = null, net = 0, sq = 0, n = 0, p = 0;
  for (let k = 0; k < N; k++) {
    if (k % 25 === 0) t = T.create({ stack: 200, seed: Math.floor(r() * 1e9), seats: [{ name: "You", you: true }, ...P.shuffle(ROOMS[room].slice(), r).map((style, i) => ({ name: "P" + i, style }))] });
    T.deal(t); while (!t.over) {
      if (t.todo) { T.step(t); continue; } if (t.turn) { const m = B.decide(t, t.turn, r); T.act(t, m.a, m.to); continue; }
      const L = T.legal(t); let { a, to } = C.advise(t, 0, true).best; if (r() > q) { const x = r(), pot = T.pot(t); a = x < .55 ? L.check ? "check" : "call" : x < .75 && !L.check ? "fold" : L.raise ? "raise" : L.check ? "check" : "call"; to = a === "raise" ? T.fit(t, L.bet ? pot * (.4 + .6 * r()) : t.bet * (2.2 + 1.5 * r())) : 0; }
      const g = C.grade(t, 0, a, to, true).grade; n++; p += g === "best" ? 1 : g === "ok" ? .5 : 0; T.act(t, a, to);
    }
    const x = t.result.net[0] / t.bb; net += x; sq += x * x; t.seats.forEach(s => { s.stack = 200; });
  }
  const sd = Math.sqrt(sq / N - (net / N) ** 2); console.log(`${room.padEnd(8)} follows ${String(Math.round(q * 100)).padStart(3)}%  score ${(p / n * 100).toFixed(1)}  wins ${(net / N * 100).toFixed(1).padStart(6)}bb per 100 (+-${(sd / Math.sqrt(N) * 100).toFixed(1)})  one hand swings ${sd.toFixed(1)}bb`);
}
