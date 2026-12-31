/* Measures The Sketchbook, and looks for the hands in which it counts.
   node tools/sketch.js read [evenings] [sheet ...]: how often somebody who looks closely has the right answer after the hands of a sheet, and how much there is to see
   node tools/sketch.js hands [sheet ...]: looks for the 4 hands of every sheet and writes them down in site/content/sketch-hands.js. A hand is good when the best move is another one with what the hands say than without it
   node tools/sketch.js mirror [evenings]: the 3 evenings in which the others look at your hands, played by 4 kinds of students
   ONE=<k>/<of> does only a part of it, so that 4 can run at the same time */
"use strict";
const path = require("path"), fs = require("fs"), SITE = path.join(__dirname, "../site/js/"), need = f => require(SITE + f);
const P = need("poker.js"), Tb = need("table.js"), B = need("bots.js"), Co = need("coach.js"), Hd = need("hard.js"), S = need("sketch.js"); require("../site/tales/sketchbook.js");
const FILE = path.join(__dirname, "../site/content/sketch-hands.js"); if (fs.existsSync(FILE)) require(FILE);
const W = S.words(), me = 0, [what, ...args] = process.argv.slice(2), part = (process.env.ONE || "").split("/").map(Number), nums = args.map(Number), pct = x => `${Math.round(x * 100)}%`.padStart(4), av = L => L.length ? L.reduce((a, b) => a + b, 0) / L.length : 0;
const mine = (L, i) => !part[1] || i % part[1] === part[0] - 1;

// one hand, played to its end. you: how your seat plays
function hand(X, rng, you) { const T = X.T; S.before(X, rng); Tb.deal(T, X.deal); delete X.deal; while (!T.over) { if (T.todo) { Tb.step(T); continue; } const i = T.turn, m = i ? B.decide(T, i, rng) : you(T, X, rng); Tb.act(T, m.a, m.to); if (i) S.after(X, i, rng); } S.over(X); }
const plain = (T, X, rng) => { const s = T.seats[me], was = s.style; s.style = "tag"; const m = B.decide(T, me, rng); s.style = was; return m; };

function read(N, L) {
  L.forEach((n, i) => {
    if (!mine(L, i)) return; const t = S.byN(n); if (t.mirror) return; const rng = P.seeded(n * 1009 + 7), late = 6, ok = Array.from({ length: t.hands + late }, () => 0), each = t.draw.map(() => 0), seen = t.draw.map(() => [0, 0]), wrong = {};
    for (let g = 0; g < N; g++) {
      const X = S.sit(n, g * 7919 + n); for (let h = 0; h < t.hands + late; h++) {
        if (t.one) X.eye = [...new Set(t.draw.map(d => d.of))].map(of => [of, t.draw.reduce((a, d, k) => a + (d.of === of ? S.notes(X, k).length : 0), 0)]).sort((a, b) => a[1] - b[1])[0][0];
        hand(X, rng, plain); const right = t.draw.map((d, k) => S.ranked(d, S.notes(X, k))[0][0]); if (right.every((r, k) => r === t.draw[k].is)) ok[h]++;
        if (h === t.hands - 1) t.draw.forEach((d, k) => { const L = S.notes(X, k); each[k] += right[k] === d.is ? 1 : 0; seen[k][0] += L.length; seen[k][1] += L.filter(x => x.y).length; if (right[k] !== d.is) wrong[`${k}:${right[k]}`] = (wrong[`${k}:${right[k]}`] || 0) + 1; });
      }
    }
    console.log(`${String(n).padStart(2)} ${t.t.padEnd(22)} ${String(t.hands).padStart(2)} hands: all right ${pct(ok[t.hands - 1] / N)}  each ${each.map(x => pct(x / N)).join(" ")}  notes ${seen.map(x => `${(x[0] / N).toFixed(1)} (${(x[1] / N).toFixed(1)})`).join(" ")}  | after ${[-5, -3, -1, 1, 3, 5].map(d => t.hands + d).filter(h => h > 2).map(h => `${h}:${pct(ok[h - 1] / N)}`).join(" ")}  wrong ${Object.entries(wrong).map(([k, v]) => `${k} ${Math.round(v / N * 100)}`).join(", ")}`);
  });
}

/* ---------- the 4 hands ---------- */
const SORT = { fold: 0, check: 1, call: 1, raise: 2, bet: 2 }, CODE = { fold: "f", check: "x", call: "c" }, sort = x => SORT[x.a], bestOf = w => w.find(x => x.best), price = (w, k) => Math.min(99, ...w.filter(x => sort(x) === k).map(x => x.c));
// the prices of all moves, with what the hands said (told) or with something else in its place
function value(T, told) { const was = T.seats.map(s => s.told); T.seats.forEach((s, i) => { if (told[i]) s.told = told[i]; else delete s.told; }); const w = Hd.worth(T, null, 0, true, me); T.seats.forEach((s, i) => { if (was[i]) s.told = was[i]; else delete s.told; }); return w; }
/* A decision of yours right after somebody has put chips in. true: what is worth knowing changes the best move, by at least a big blind. When a gesture says nothing about cards, the best move is the one of the book, and whoever believes in it goes wrong */
function weigh(X) {
  const T = X.T, D = S.lined(X), since = Math.max(-1, ...T.log.map((e, k) => e.i === me && e.pot ? k : -1)), L = X.obs.filter(o => o.h === X.hand && o.k > since); if (!L.length || T.seats.filter((s, i) => i && s.pos && !s.fold).length > 2) return null; const told = Object.fromEntries(T.seats.map((s, i) => [i, s.told]).filter(x => x[1]));
  const o = L[L.length - 1], sharp = Object.keys(told).length > 0 && L.some(x => S.weights(D[x.n], x, x.y)), right = value(T, told); if (right.length < 2) return null; const r = bestOf(right), out = [];
  if (sharp) { const w = value(T, {}), p = w.length > 1 && bestOf(w); if (p && sort(p) !== sort(r)) { const x = L.filter(x => S.weights(D[x.n], x, x.y)).pop(); out.push({ n: x.n, y: x.y, wrong: p, gap: price(right, sort(p)), back: price(w, sort(r)), sure: Math.min(99, ...right.filter(x => sort(x) !== sort(r)).map(x => x.c)) }); } }
  L.filter(x => x.y && !S.weights(D[x.n], x, 1)).forEach(x => { for (const k of ["air", "good"]) { const w0 = S.weights({ ...D[x.n], is: k, p: undefined }, x, 1), f = { ...told, [x.i]: [...(told[x.i] || []), [x.k, w0]] }, w = value(T, f), p = w.length > 1 && bestOf(w); if (p && sort(p) !== sort(r)) out.push({ n: x.n, y: 1, wrong: p, trap: k, gap: price(right, sort(p)), back: price(w, sort(r)), sure: Math.min(99, ...right.filter(x => sort(x) !== sort(r)).map(x => x.c)) }); } });
  const best = out.filter(x => x.gap >= 1 && x.gap <= 12 && x.back >= .5 && x.sure >= .7).sort((a, b) => Math.min(b.gap, 5) - Math.min(a.gap, 5))[0]; return best ? { ...best, right: r, s: T.street, c: S.hold(T, me).c, o } : null;
}
function hands(L, secs) {
  L.forEach((n, i) => {
    if (!mine(L, i)) return; const t = S.byN(n); if (t.mirror) return; const rng = P.seeded(n * 7907 + 13), until = Date.now() + secs * 1000, got = []; let g = 0, looked = 0;
    while (Date.now() < until && got.length < 160) {
      const X = S.sit(n, ++g * 104729 + n), T = X.T; X.step = "use"; X.got = []; X.hand = 40; T.btn = Math.floor(rng() * T.seats.length); T.seats.forEach(s => { s.seen = { ...s.seen, n: 12, v: 5, r: 3 }; }); X.last = Object.fromEntries(T.seats.map((s, i) => [i, [-12, 0, 14][Math.floor(rng() * 3)]])); const keep = S.spots()[n]; delete S.spots()[n]; if (t.one) X.eye = null; S.before(X, rng); if (keep) S.spots()[n] = keep;
      if (t.here) X.on.he = rng() < .5 ? 1 : 0; if (t.train) X.on.tr = rng() < .6 ? 1 : 0; Tb.deal(T, X.deal); delete X.deal; const cards = T.seats.map(s => s.cards.join("")).join(""), run = T.run.join(""), btn = T.btn;
      while (!T.over) {
        if (T.todo) { Tb.step(T); continue; } const i = T.turn; if (i) { const m = B.decide(T, i, rng); Tb.act(T, m.a, m.to); S.after(X, i, rng); continue; }
        if (T.log.some(e => e.i > 0 && e.pot)) { looked++; const x = weigh(X); if (x) { got.push({ ...x, hand: [btn, cards, run, T.log.filter(e => e.i >= 0 && !["sb", "bb", "ante"].includes(e.a)).map(e => CODE[e.a] || `${e.a === "bet" ? "b" : "r"}${e.to}`).join(" "), X.obs.filter(o => o.h === X.hand).map(o => [o.k, o.n, o.y]), { ...(t.here ? { he: X.on.he } : {}), ...(t.train ? { tr: X.on.tr } : {}), ...(t.draw.some(d => ["lost", "won"].includes(S.KIND(d))) ? { last: X.last } : {}) }, T.log.length] }); break; } }
        const m = plain(T, X, rng); if (m.a === "fold") break; Tb.act(T, m.a, m.to);
      }
    }
    // 4 of them that differ: with and without the gesture, every drawing, fold and call and raise
    const pick = []; const kind = x => [x.n, x.y, sort(x.right)].join(), pool = got.filter(x => ok(n, x)); while (pick.length < 4 && pool.length) { const by = f => x => pick.filter(p => f(p) === f(x)).length, cost = x => 3 * by(kind)(x) + 2.5 * by(x => x.n)(x) + 2 * by(x => x.y)(x) + 1.5 * by(x => sort(x.right))(x) + by(x => x.s)(x) + (x.s ? 0 : 1.5) + (x.right.a === "call" && !x.c ? 1.5 : 0) - Math.min(x.gap, 5) / 5; pool.sort((a, b) => cost(a) - cost(b)); pick.push(pool.shift()); }
    // the easy ones first
    pick.sort((a, b) => b.gap - a.gap); console.error(`${n} ${t.t}: ${g} evenings, ${looked} decisions, ${got.length} found: ${pick.map(x => `[${x.n}${x.y ? "+" : "-"}${x.trap ? "!" + x.trap : ""} s${x.s} ${x.wrong.a}>${x.right.a} ${x.gap.toFixed(1)}]`).join(" ")}`); console.log(JSON.stringify([n, pick.map(x => x.hand)]));
  });
}
// the hand as it will be played: the same prices, the coach calls the right move best and the other one a mistake, and nothing you did before is one
function ok(n, x) {
  const was = S.spots()[n]; S.spots()[n] = [x.hand]; try { const X = S.sit(n, 5), T = X.T; X.step = "use"; X.hand = 30; S.before(X, () => .5); Tb.deal(T, X.deal); delete X.deal;
    while (X.so) { if (T.todo) { Tb.step(T); continue; } const w = X.so.shift(), i = T.turn, a = { f: "fold", x: "check", c: "call", b: "raise", r: "raise" }[w[0]], to = +w.slice(1) || 0; if (!X.so.length) delete X.so; if (i === me && Co.judge(T, me, a, to, true).g === "mistake") return false; Tb.act(T, a, to); if (i) S.after(X, i, () => .5); }
    while (T.todo) Tb.step(T); if (T.over || T.turn !== me || T.log.length !== x.hand[6]) return false; const j = a => Co.judge(T, me, a.a === "bet" ? "raise" : a.a, a.to || 0, true).g; return j(x.right) === "best" && j(x.wrong) === "mistake"; } finally { if (was) S.spots()[n] = was; else delete S.spots()[n]; }
}
function join(files) {
  const H = { ...S.spots() }; files.forEach(f => fs.readFileSync(f, "utf8").split("\n").filter(x => x[0] === "[").forEach(l => { const [n, L] = JSON.parse(l); if (L.length) H[n] = L; }));
  fs.writeFileSync(FILE, `/* The hands of The Sketchbook that count, 4 for every sheet. Written by tools/sketch.js, not by hand: in each of them the best move depends on what somebody's hands have just said.\n   [button, the cards of everybody, the shared cards, the moves until it is your turn, [[log entry, drawing, seen: 1 or not: 0], ...], what goes on in the room, log entries until then] (js/sketch.js, before) */\n(function (root) {\n"use strict";\nconst S = typeof module !== "undefined" && module.exports ? require("../js/sketch.js") : root.Sketch;\nS.spots({\n${Object.keys(H).map(Number).sort((a, b) => a - b).map(n => `  ${n}: [\n${H[n].map(h => `    ${JSON.stringify(h)}`).join(",\n")}]`).join(",\n")}\n});\n})(typeof window !== "undefined" ? window : globalThis);\n`);
  console.log(Object.keys(H).length, "sheets,", Object.values(H).reduce((a, L) => a + L.length, 0), "hands");
}
const all = S.all().map((t, i) => i + 1);
if (what === "read") read(nums[0] || 200, nums.length > 1 ? nums.slice(1) : all);
if (what === "hands") hands(nums.length ? nums : all, +process.env.SECS || 20); if (what === "join") join(args);
/* ---------- the mirror ---------- */
// 4 kinds of students: by the cards (a clack for every good hand), at random, always the next way, and somebody who looks at the sheet first
const STUDENT = {
  cards: (X, c) => c === 2 ? 1 : c === 1 ? 2 : 0, random: (X, c, r) => Math.floor(r() * 3), turns: X => (X.mine || []).length % 3,
  same: () => 0,
  looks: (X, c) => { const L = X.mine || []; return [0, 1, 2].map(w => { const Y = { ...X, mine: [...L, [w, c, 1, X.hand]] }, t = S.tell(Y, 1); return [w, (t ? t.d : 0) + (L.filter(x => x[0] === w).length < S.LEAST ? -.3 : 0)]; }).sort((a, b) => a[1] - b[1])[0][0]; },
  // teaches one way a good hand, then lies with it
  liar: (X, c) => { const g = c === 2; for (const w of [0, 1, 2]) { const h = S.habit(X, w); if (h.n >= S.TRUE && (h.t === 1) !== g) return w; } return g ? 1 : 0; },
  // the same for somebody who says what you had: first by the cards, and then the other way around
  turned: (X, c) => (X.hand > 5 ? [1, 2, 0] : [0, 2, 1])[c]
};
function mirrored(N) {
  [31, 32, 36].forEach((n, i) => { if (!mine([31, 32, 36], i)) return; const t = S.byN(n); for (const k in STUDENT) {
    const rng = P.seeded(n * 31 + k.length), O = { ok: 0, two: 0, hands: 0, notes: 0, lies: 0, tried: 0, right: 0, said: 0, first: 0 };
    for (let g = 0; g < N; g++) { const X = S.sit(n, g * 7919 + n); for (;;) {
      hand(X, rng, (T, X) => { const m = plain(T, X, rng), c = S.hold(T, me).c; X.way = STUDENT[k](X, c, rng); let a = m; if (k === "liar" && !T.game) { const h = S.habit(X, X.way), L = Tb.legal(T); if (h.n >= S.TRUE && h.t === 1 && c < 2 && T.street && L.raise && !L.call) a = { a: "raise", to: Tb.fit(T, Math.round(Tb.pot(T) * .7)) }; } S.put(X, a.a); return a; });
      if (X.lied) { O.tried++; } const v = S.verdict(X); if (!v) continue; if (v.ok) { O.ok++; if (!X.wrong) O.first++; if (v.d > 1) O.two++; break; } if (!S.again(X)) break;
    } O.hands += X.hand; O.notes += (X.mine || []).length; O.lies += X.lies || 0; O.right += (X.heard || []).filter(Boolean).length; O.said += (X.heard || []).length; }
    console.log(`${n} ${t.t.padEnd(20)} ${k.padEnd(7)} at once ${pct(O.first / N)}  in the end ${pct(O.ok / N)}  very well ${pct(O.two / N)}  ${(O.hands / N).toFixed(1)} hands, ${(O.notes / N).toFixed(1)} notes${t.mirror === "lie" ? `, ${(O.lies / N).toFixed(2)} lies that worked of ${(O.tried / N).toFixed(2)}` : ""}${t.mirror === "last" ? `, right ${pct(O.right / Math.max(1, O.said))} of ${(O.said / N).toFixed(1)}` : ""}`); } });
}
if (what === "mirror") mirrored(nums[0] || 200);
