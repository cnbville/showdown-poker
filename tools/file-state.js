/* Hands of somebody who has played for some weeks, for the tests and the pictures of the file about the player (site/js/dossier.js).
   hands(n, days, seed, better): n hands of a guest at a home game over so many days, the newest today. better: from the middle on the guest has stopped paying the last bet. Gives back [{ r, g, c, net, bb, at, no, kind }] as tables.js keeps them */
const P = require("../site/js/poker.js"), T = require("../site/js/table.js"), B = require("../site/js/bots.js"), C = require("../site/js/coach.js");
const ROOM = ["station", "rock", "lag", "tag", "tag"], NAMES = ["Mia", "Otto", "Lena", "Yusuf", "Karla"];
function hands(n, days, seed = 3, better = true, now = Date.now()) {
  const r = P.seeded(seed), out = []; let t = null, no = 0; const clean = m => { const l = T.legal(t); let { a, to } = m; if (a === "raise" && !l.raise) a = "call"; if (l.check && a !== "raise") a = "check"; if (a === "check" && !l.check) a = "fold"; return { a, to: a === "raise" ? T.fit(t, to) : 0 }; };
  const guest = late => { const b = C.advise(t, 0, true).best, L = T.legal(t), x = r(); if (!t.street) return b.a === "fold" && x < .3 || b.a === "raise" && x < .3 ? { a: "call" } : b; if (L.call) return b.a === "fold" && x < (t.street === 3 ? better && late ? .05 : .8 : .35) || b.a === "raise" && x < .4 ? { a: "call" } : b; return b.a === "raise" && x < .45 ? { a: "check" } : b; };
  for (let k = 0; k < n; k++) {
    if (k % 25 === 0) { t = T.create({ stack: 200, seed: Math.floor(r() * 1e9), seats: [{ name: "You", you: true }, ...P.shuffle(ROOM.slice(), r).map((style, i) => ({ name: NAMES[i], style }))] }); no = 0; }
    T.deal(t); no++; const g = [], day = Math.floor((n - 1 - k) / n * days); while (!t.over) {
      if (t.todo) { T.step(t); continue; } if (t.turn) { const m = B.decide(t, t.turn, r); T.act(t, m.a, m.to); continue; }
      const m = clean(guest(k > n / 2)), cnt = t.log.filter(e => e.i >= 0 && !["sb", "bb", "ante", "bomb"].includes(e.a)).length; g.push({ k: cnt, p: T.pot(t) / t.bb, h: 0, sec: Math.round((1 + r() * 9) * 10) / 10, ...C.judge(t, 0, m.a, m.to, true) }); T.act(t, m.a, m.to);
    }
    if (t.seats[0].pos) out.push({ no, r: T.record(t, 0, false), c: t.seats.map(s => s.pos ? s.cards.join("") : ""), g, net: t.result.net[0], bb: t.bb, at: now - day * 864e5 - (n - k) % 60 * 6e4, kind: ["home", "mixed", "tough"][Math.floor(k / 25) % 3] }); t.seats.forEach(s => { s.stack = 200; });
  }
  return out;
}
module.exports = { hands }; if (require.main === module) console.log(JSON.stringify(hands(+process.argv[2] || 600, +process.argv[3] || 45, +process.argv[4] || 3)));
