/* What a wrong move before the flop costs where the coach names no price: the first raise of a hand, the size of a raise, few chips, a second raise. Each such decision of a student is played out many times,
   once with the student's move and once with the coach's, with the same cards. The others get hands that fit what they did, and everybody plays on by habit.
   The averages stand in site/js/habits.js as PRICE. node tools/slip-prices.js [seconds] [seed] [json: the raw sums, to add several runs] */
const P = require("../site/js/poker.js"), T = require("../site/js/table.js"), B = require("../site/js/bots.js"), C = require("../site/js/coach.js"), H = require("../site/js/habits.js"), { basics } = require("./basics.js");
const secs = +process.argv[2] || 60, seed = +process.argv[3] || 1, json = process.argv.includes("json"), r = P.seeded(seed), end = Date.now() + secs * 1e3, ROOMS = [["station", "rock", "lag", "tag", "tag"], ["station", "station", "lag", "rock", "tag"], ["tag", "lag", "tag", "lag", "tag"]], S = {}, me = 0, PAIRS = 12;
const clean = (t, m) => { const l = T.legal(t); let { a, to } = m; if (a === "raise" && !l.raise) a = "call"; if (l.check && a !== "raise") a = "check"; if (a === "check" && !l.check) a = "fold"; return { a, to: a === "raise" ? T.fit(t, to) : 0 }; };
// the same cards for both moves
function pair(T0, S0, x, y) {
  const t = JSON.parse(JSON.stringify(T0)), used = new Set(t.seats[me].cards.map(c => T.ID[c])); t.seats[me].style = "tag";
  S0.foes.forEach((j, q) => { const R = S0.R[q]; let k, tries = 0; do { const u = r() * R.sum; let lo = 0, hi = R.w.length - 1; while (lo < hi) { const m = lo + hi >> 1; if (R.w[m] < u) lo = m + 1; else hi = m; } k = lo; } while ((used.has(R.a[k]) || used.has(R.b[k])) && ++tries < 40); used.add(R.a[k]); used.add(R.b[k]); t.seats[j].cards = [T.CARD[R.a[k]], T.CARD[R.b[k]]]; });
  t.run = P.shuffle(T.CARD.filter((_, i) => !used.has(i)), r).slice(0, 5); t.r = Math.floor(r() * 4294967296); const s = JSON.stringify(t);
  return [x, y].map(m => { const u = JSON.parse(s), q = P.seeded(t.r); T.act(u, m.a, m.to); while (!u.over) { if (u.todo) { T.step(u); continue; } const d = B.decide(u, u.turn, q); T.act(u, d.a, d.to); } return u.result.net[me]; });
}
const note = (k, d) => { const s = S[k] = S[k] || [0, 0, 0]; s[0]++; s[1] += d; s[2] += d * d; };
// who plays decides which situations come up: half of them a guest who joins too often, half somebody who knows the beginner courses
const guest = t => { const b = C.advise(t, me, true).best, x = r(); return b.a === "fold" && x < .3 || b.a === "raise" && x < .4 ? { a: "call" } : b; };
while (Date.now() < end) {
  const sng = r() < .3, t = T.create({ ...(sng ? { kind: "sng", stack: 1000, per: 4 } : { stack: 200 }), seed: Math.floor(r() * 1e9), seats: [{ name: "You", you: true }, ...P.shuffle(ROOMS[Math.floor(r() * 3)].slice(), r).map((style, i) => ({ name: "P" + i, style }))] }), how = r() < .5 ? guest : basics;
  for (let k = 0; k < 24 && !t.end && Date.now() < end; k++) {
    T.deal(t); while (!t.over) {
      if (t.todo) { T.step(t); continue; } if (t.turn) { const m = B.decide(t, t.turn, r); T.act(t, m.a, m.to); continue; }
      if (!t.street) {
        const L = T.legal(t), o = C.advise(t, me, true).best, best = clean(t, o), sc = C.scene(t, me, true), tried = new Set();
        for (const m of [{ a: "fold" }, { a: "call" }, { a: "raise", to: t.raises ? t.bet * 3 : t.bb * 2.5 }, { a: "raise", to: t.raises ? t.bet * 5 : t.bb * 6 }, { a: "raise", to: t.raises ? t.bet * 2 : t.bb * 2 }, { a: "raise", to: L.max }]) {
          const x = clean(t, m), key = x.a + x.to; if (tried.has(key)) continue; tried.add(key); const j = C.judge(t, me, x.a, x.to, true); if (j.g !== "mistake" || j.c != null) continue; const f = H.facts(t, me, { k: 0, ...j }, { secs: 5, known: true }), id = H.slip(f); if (!id || !sc.foes.length) continue; if (x.to === L.max && !(f.fl & 1)) continue; // an all-in with many chips is not a slip that people make by habit
          let d = 0; for (let n = 0; n < PAIRS; n++) { const [a, b] = pair(t, sc, x, best); d += (b - a) / t.bb; } d /= PAIRS; const size = id === "first" ? x.to > best.to ? " big" : " small" : ""; const pos = t.seats[me].pos, code = P.codeOf(t.seats[me].cards), kind = H.kind(code); for (const k of [`${id} ${x.a}${size}`, `${id} ${x.a}${size} seat ${pos}`, `${id} ${x.a}${size} kind ${kind}`, ...(id === "wide" || id === "jump" ? [`${id} ${x.a}${size} both ${pos} ${kind}`] : [])]) note(k, d); }
      }
      const y = clean(t, t.street ? C.advise(t, me, true).best : how(t)); T.act(t, y.a, y.to);
    }
    if (sng) { if (t.seats[me].place) break; } else t.seats.forEach(s => { s.stack = 200; });
  }
}
if (json) console.log(JSON.stringify(S)); else for (const [k, [n, d, q]] of Object.entries(S).sort()) console.log(k.padEnd(24), String(n).padStart(6), (d / n).toFixed(2).padStart(7), "+-", (Math.sqrt(q / n - (d / n) ** 2) / Math.sqrt(n)).toFixed(2));
