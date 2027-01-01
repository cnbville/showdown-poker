/* The file about the player (site/js/habits.js): does every expensive decision belong to one habit, does the file find the habit that somebody really has, and does it speak only when it can know?
   node tools/test-habits.js [seconds] [seed] [part: facts, found, months, when, raises]
   node tools/test-habits.js usual [hands]   what one slip of each habit costs a guest and somebody who plays by the beginner courses. The numbers stand in LIST as usual */
const P = require("../site/js/poker.js"), T = require("../site/js/table.js"), B = require("../site/js/bots.js"), C = require("../site/js/coach.js"), H = require("../site/js/habits.js"), { basics } = require("./basics.js");
const arg = process.argv.slice(2), mode = arg[0] === "usual" ? arg.shift() : "", seconds = mode ? 1e9 : +arg[0] || 50, HANDS = mode ? +arg[0] || 3000 : 1e9, seed = +arg[1] || 11, only = arg[2] ? arg[2].split(",") : null, t0 = Date.now(); let bad = 0;
const ok = (c, t, x) => { if (!c) { bad++; if (bad < 20) console.log("BAD ", t, x === undefined ? "" : JSON.stringify(x).slice(0, 400)); } }, part = p => !mode && (!only || only.includes(p));
const clean = (t, m) => { const l = T.legal(t); let { a, to } = m; if (a === "bet") a = "raise"; if (a === "raise" && !l.raise) a = "call"; if (l.check && a !== "raise") a = "check"; if (a === "check" && !l.check) a = "fold"; return { a, to: a === "raise" ? T.fit(t, to) : 0 }; };
const best = t => C.advise(t, 0, true).best, bets = x => x === "bet" || x === "raise";
// a guest at a home game: joins too often, pays to see, and bets only good hands
const guest = r => t => { const b = best(t), L = T.legal(t), x = r(); if (!t.street) return b.a === "fold" && x < .3 || b.a === "raise" && x < .4 ? { a: "call" } : b; if (L.call) return b.a === "fold" && x < .5 || b.a === "raise" && x < .6 ? { a: "call" } : b; return b.a === "raise" && x < (C.advise(t, 0, true).c < 2 ? .9 : .3) ? { a: "check" } : b; };
// follows the coach and makes one kind of slip, nearly every time the choice comes up
const SLIP = { wide: "call", follow: "call", again: "call", miss: "fold", guard: "fold", limp: "call", flat: "call", eager: "raise", first: "huge", wait: "fold", jump: "raise", slow: "check", shy: "check", bluff: "raise", thin: "raise", small: "tiny", big: "huge", pay: "call", peek: "call", chase: "call", scared: "fold", drop: "fold", only: "call", force: "raise" };
const slips = (id, r) => t => {
  const b = best(t), j = C.judge(t, 0, b.a, b.to, true), f = H.facts(t, 0, { k: 0, ...j }, { secs: 5, known: true }); if (!H.BY[id].at(f) || r() > .85) return b; const how = SLIP[id], pot = T.pot(t);
  return how === "tiny" ? { a: "raise", to: t.bet ? t.bet * 2 : pot * .12 } : how === "huge" ? { a: "raise", to: t.street ? t.bet ? t.bet * 6 : pot * 2.6 : t.bet * 7 } : how === "raise" ? { a: "raise", to: t.bet ? t.bet * 3 : pot * .6 } : { a: how };
};
const ROOMS = [["station", "rock", "lag", "tag", "tag"], ["station", "station", "lag", "rock", "tag"], ["tag", "lag", "tag", "lag", "tag"]];
// lets somebody play and gives back every hand as a list of facts. sng: a tournament, so that short stacks come up too
function* evening(how, r, sng) {
  for (;;) {
    const room = P.shuffle(ROOMS[Math.floor(r() * 3)].slice(), r).map((style, i) => ({ name: "P" + i, style })), t = T.create({ ...(sng ? { kind: "sng", stack: 1000, per: 4 } : { stack: 200 }), seed: Math.floor(r() * 1e9), seats: [{ name: "You", you: true }, ...room] });
    for (let k = 0; k < 30 && !t.end; k++) {
      T.deal(t); const L = []; while (!t.over) {
        if (t.todo) { T.step(t); continue; } if (t.turn) { const m = B.decide(t, t.turn, r); T.act(t, m.a, m.to); continue; }
        const m = clean(t, how(t)), j = C.judge(t, 0, m.a, m.to, true); L.push(H.facts(t, 0, { k: t.log.length, ...j }, { secs: 1 + r() * 9, known: true })); T.act(t, m.a, m.to);
      }
      if (L.length || t.seats[0].pos) yield L; if (sng) { if (t.seats[0].place) break; } else t.seats.forEach(s => { s.stack = 200; });
    }
  }
}
const play = (how, r, n, end, sng) => { const g = evening(how, r, sng), out = []; while (out.length < n && Date.now() < end) out.push(g.next().value); return out; };
const sum = hands => hands.reduce((d, L) => H.add(d, L), H.none()), pick = (hands, n, r) => Array.from({ length: n }, () => hands[Math.floor(r() * hands.length)]);
const until = share => t0 + seconds * 1000 * share;

if (mode) {
  const S = [["guest", guest], ["basics", () => basics]].map(([n, f]) => { const r = P.seeded(seed); return [n, sum([...play(f(r), r, HANDS, 1e15), ...play(f(r), r, HANDS / 3, 1e15, true)])]; });
  H.LIST.forEach(h => console.log(h.id.padEnd(8), "usual", String(h.usual).padEnd(5), S.map(([n, s]) => { const [k, x, c, q] = s.h[h.id] || [0, 0, 0, 0]; return `${n}: ${String(x).padStart(5)} of ${String(k).padStart(5)}, one costs ${x ? (c / x).toFixed(2).padStart(5) + " +-" + (Math.sqrt(q) / x).toFixed(2) : "    -"}, ${(c / s.n * 100).toFixed(1).padStart(5)} in 100 hands`; }).join("   "))); process.exit();
}

/* ---------- facts: short, complete, and one habit for every expensive decision ---------- */
const r0 = P.seeded(seed), G = play(guest(r0), r0, 1400, until(.2)), GS = play(guest(r0), r0, 300, until(.25), true), wild = () => { const x = r0(); return { a: x < .2 ? "fold" : x < .6 ? "call" : "raise", to: 2 + r0() * 90 }; }, W = play(t => r0() < .6 ? best(t) : wild(), r0, 500, until(.32)), WS = play(t => r0() < .6 ? best(t) : wild(), r0, 200, until(.36), true);
if (part("facts")) {
  const all = [...G, ...GS, ...W, ...WS].flat(), dear = all.filter(H.dear); ok(dear.length > 300, "too few expensive decisions to say anything", dear.length); const seen = new Set();
  all.forEach(f => { const g = H.open(JSON.parse(JSON.stringify(H.pack(f)))), R = H.read(f), b = R.filter(x => x.bad); ok(JSON.stringify(H.read(g)) === JSON.stringify(R), "it says something else after it was kept", f); ok(b.length === (H.dear(f) ? 1 : 0), `${b.length} habits for one decision: ${b.map(x => x.id)}`, f); ok((b[0] || { id: "" }).id === H.slip(f), "slip and read differ", f); ok(H.pack(f).every(Number.isFinite), "a fact is no number", f); if (b[0]) seen.add(b[0].id); });
  const s = sum(G); ok(Math.abs(Object.values(s.h).reduce((a, x) => a + x[2], 0) - s.c) < .5, "the habits together cost something else than all decisions", s.c); const half = H.total([sum(G.slice(0, 500)), sum(G.slice(500))]); ok(Math.abs(half.c - s.c) < .5 && half.n === s.n && Math.abs(half.h.shy[0] - s.h.shy[0]) < .01, "two halves are not the whole");
  ok(H.LIST.every(h => h.name && h.good && h.why && h.look && h.more && h.drill && h.usual > 0) && new Set(H.ids).size === H.ids.length, "a habit without its words"); H.LIST.forEach(h => { for (const w of [h.name, h.good, h.why, h.look]) ok(!/[\u2013\u2014]|\b(EV|equity|GTO|range|c-bet|value bet|leak)\b/i.test(w), "a word that nobody has explained", w); });
  console.log(`facts: ${all.length} decisions, ${dear.length} expensive ones, ${seen.size} of ${H.LIST.length} habits seen: ${H.ids.filter(i => !seen.has(i)).join(", ") || "all"}${H.ids.every(i => seen.has(i)) ? "" : " not"}`);
}
/* ---------- found: somebody has one habit, and the file names it ---------- */
if (part("found")) {
  const priced = C.cost.length && W.flat().some(f => !f.s && f.c > 0), ids = H.ids.filter(i => priced || H.BY[i].part), out = []; let n = 0;
  ids.forEach((id, k) => { const r = P.seeded(seed + k), sng = id === "wait" || id === "jump", hands = play(slips(id, r), r, 400, until(.36 + .44 * (k + 1) / ids.length), sng), s = sum(hands), R = H.rank(s), x = (s.h[id] || [0, 0])[1]; n++; if (x < 4) { out.push(`${id}: only ${x} slips in ${hands.length} hands`); return; } ok(R[0] && R[0].id === id, `${id} was planted, found: ${R.slice(0, 3).map(y => `${y.id} ${y.v.toFixed(1)}`).join(", ") || "nothing"}`, s.h[id]); });
  console.log(`found: ${n} planted habits${priced ? "" : ", without those before the flop: the coach has no price there yet"}. ${out.join("; ")}`);
}
/* ---------- months: the same player is not told a story, and somebody who has stopped is ---------- */
if (part("months")) {
  const r = P.seeded(seed + 100), n = 400; let said = 0, soft = 0, less = 0; for (let i = 0; i < n; i++) { const c = H.compare(sum(pick(G, 300, r)), sum(pick(G, 300, r))); if (c.word === "less" || c.word === "more") said++; if (/maybe/.test(c.word)) soft++; }
  // the same guest who has let go of what costs the most
  const top = H.rank(sum(G))[0].id, fixed = G.map(L => L.map(f => H.slip(f) === top ? { ...f, g: "best", c: 0, a: f.b } : f)); for (let i = 0; i < n; i++) if (H.compare(sum(pick(fixed, 300, r)), sum(pick(G, 300, r)), top).word === "less") less++;
  ok(said / n < .13, "too often a difference between two equal months", said / n); ok(less / n > .75, "somebody stopped, and nobody noticed", less / n); console.log(`months: two equal months of 300 hands were called different ${(said / n * 100).toFixed(0)}% of the time, and "maybe" ${(soft / n * 100).toFixed(0)}%. "${H.BY[top].name}" gone: noticed ${(less / n * 100).toFixed(0)}%`);
  const first = [60, 100, 200].map(k => { let hit = 0; const three = H.rank(sum(G)).slice(0, 3).map(x => x.id); for (let i = 0; i < n; i++) { const x = H.rank(sum(pick(G, k, r)))[0]; if (x && three.includes(x.id)) hit++; } return `${k} hands ${(hit / n * 100).toFixed(0)}%`; }); console.log(`months: the first habit named is one of the three dearest after ${first.join(", ")}`);
}
/* ---------- when: anger is found where it is, and nowhere else ---------- */
if (part("when")) {
  const r = P.seeded(seed + 200), n = 400; let said = 0, sore = 0; const mark = (L, x) => L.map(f => ({ ...f, x })), calm = G.map(L => L.map(f => r() < .5 && f.c ? { ...f, g: "best", c: 0, a: f.b } : f));
  for (let i = 0; i < n; i++) { const a = sum([...pick(G, 320, r).map(L => mark(L, 0)), ...pick(G, 80, r).map(L => mark(L, 1)), ...pick(G, 100, r).map(L => mark(L, 2))]); if (H.when(a).some(x => ["sore", "tired", "quick"].includes(x.id))) said++; const b = sum([...pick(calm, 700, r).map(L => mark(L, 0)), ...pick(G, 200, r).map(L => mark(L, 1))]); if (H.when(b).some(x => x.id === "sore")) sore++; }
  ok(said / n < .08, "anger where there is none", said / n); console.log(`when: a steady player was called sore, tired or hasty ${(said / n * 100).toFixed(1)}% of the time. Somebody who loses twice as much after a big loss was noticed ${(sore / n * 100).toFixed(0)}% of the time in 900 hands`);
}
/* ---------- raises: what the others do with the first raise, read from the record of a hand, is what has really happened at the table. And "they fold to you more" is only said when it is so ---------- */
if (part("raises")) {
  const r = P.seeded(seed + 300), you = H.raised(), they = H.raised(), n = 400; let hands = 0, none = 0;
  for (const sng of [false, true]) for (let g = 0; g < (sng ? 25 : 14); g++) {
    const t = T.create({ ...(sng ? { kind: "sng", stack: 1000, per: 4 } : { stack: 200 }), seed: Math.floor(r() * 1e9), seats: [{ name: "You", you: true }, ...ROOMS[g % 3].map((style, i) => ({ name: "P" + i, style }))] });
    for (let k = 0; k < 30 && !t.end && !t.seats[0].place; k++) {
      T.deal(t); const dealt = t.seats.filter(s => s.pos).length; let x = null, push = false; const said = new Set(); while (!t.over) {
        if (t.todo) { T.step(t); continue; } const i = t.turn, first = !t.street && !x && !push && !T.story(t).raises, in0 = t.street === 0, m = i ? B.decide(t, i, r) : clean(t, r() < .3 && first ? { a: "raise", to: 3 * t.bb } : best(t)), e = T.act(t, m.a, m.to);
        if (first && e.a === "raise") { if (e.all) push = true; else x = { i, stay: 0, all: false, to: e.to / t.bb }; continue; } if (!x) continue; if (in0 && i !== x.i && !said.has(i)) { said.add(i); if (e.a !== "fold") x.stay++; } if (e.all && !t.seats[x.i].fold) x.all = true;
      }
      const a = H.answers(JSON.parse(JSON.stringify(T.record(t, 0, false)))), want = x && dealt > 2 ? { me: x.i === 0, stay: x.stay, all: x.all, to: x.to } : null; hands++; if (!want) none++; else H.answer(want.me ? you : they, want);
      ok(JSON.stringify(a) === JSON.stringify(want), "the record says something else than the table", [a, want]); if (!sng) t.seats.forEach(s => { s.stack = 200; });
    }
  }
  ok(you.n > 100 && they.n > 250 && you.none + you.one + you.more === you.n, "too few raises to say anything", [you, they]); ok(H.answers({ g: "omaha" }) === null && H.answers(null) === null, "a hand that does not count");
  const draw = (p, n) => { const s = H.raised(); for (let i = 0; i < n; i++) H.answer(s, { stay: r() < p ? 0 : 1, all: false, to: 3 }); return s; }; let said = 0, seen = 0; for (let i = 0; i < n; i++) { if (H.folds(draw(.33, 60), draw(.33, 400)) !== "same") said++; if (H.folds(draw(.55, 100), draw(.33, 400)) === "more") seen++; }
  ok(said / n < .035, "a difference where there is none", said / n); ok(seen / n > .8, "they fold to you much more, and nobody says so", seen / n); ok(H.folds(draw(.9, 29), draw(.1, 400)) === "few", "29 raises are too few to say something");
  console.log(`raises: ${hands} hands, ${you.n} first raises of yours and ${they.n} of the others, each one as at the table. No difference was called one ${(said / n * 100).toFixed(1)}% of the time, 55 instead of 33 folds of 100 were noticed ${(seen / n * 100).toFixed(0)}% of the time`);
}
console.log(bad ? `${bad} problems` : "all good", `in ${((Date.now() - t0) / 1000).toFixed(0)} seconds`); process.exit(bad ? 1 : 0);
