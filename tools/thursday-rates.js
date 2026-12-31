/* How hard is an evening at Wanda's kitchen table (thursday.js)? Somebody with a plan sits down again and again.
     node tools/thursday-rates.js 60            60 evenings for every envelope, by somebody who grabs every chance
     node tools/thursday-rates.js 60 5,8 sly    only envelopes 5 and 8, by somebody who lets 1 of 2 chances go by while the notes about the plan grow
   The columns: how often the plan works in time and in which hand, how often somebody sees through it before that, how often nobody does (2 seals), all 3 seals, and wrong guesses for each evening. Whoever else has an envelope gets the name of what stands out most as soon as something does.
   usual 40        what a good player without a plan does at tables of 3, 4, 5 and 6 people, next to what stands in USUAL (thursday.js). Every line: the scheme, for each size of the table counted / written there
   try=steal:3:40:Isidor+Kuno+Milan+Lene+Bela tries an evening that does not exist: plan, how often, hands, guests, and after that stack=26, mine=60 and habit=Ettore:once,Milan:once */
const js = f => require("../site/js/" + f), P = js("poker.js"), Tb = js("table.js"), B = js("bots.js"), S = js("schemes.js"), Co = js("coach.js"), Th = js("thursday.js"), me = 0;
const arg = process.argv.slice(2), N = +(arg.find(x => /^\d+$/.test(x)) || 40), sly = arg.includes("sly"), only = (arg.find(x => /^\d+(,\d+)+$|^n=\d+$/.test(x)) || "").replace("n=", "").split(",").filter(Boolean).map(Number), tries = arg.filter(x => x.startsWith("try=")), opt = k => +((arg.find(x => x.startsWith(k + "=")) || "").split("=")[1] || 0);
const up2 = e => e.a === "bet" || e.a === "raise";
/* A move by somebody who plays like the coach in 8 of 10 cases and carries out the plan where it is possible. The steps before the last one are done here as well: a call to bet on the next card, a check to raise */
function move(T, V, r) {
  const L = Tb.legal(T), st = T.street, best = Co.advise(T, me, true).best, want = Th.left(Th.byN(V.n), V), mine = T.log.filter(e => e.i === me && e.pot), pre = T.log.filter(e => !e.s && up2(e)).pop(), lead = pre && pre.i === me, wait = L.check ? { a: "call" } : null, hot = sly && Th.heat(T, V) > .55 && Th.ids(Th.byN(V.n)).includes((Th.notes(T, V)[0] || {}).id), skip = hot && r() < .5;
  if (want.length && !skip) {
    const M = Th.moment(T, V), big = L.raise ? Tb.fit(T, L.bet ? Tb.pot(T) * .66 : 3 * T.bet) : 0; if (M.length) { const m = M.length > 1 && M.some(x => x.a !== "call" && x.a !== "check") ? M.filter(x => x.a !== "call" && x.a !== "check").sort((a, b) => Math.abs(a.to - big) - Math.abs(b.to - big))[0] : M[0], up = m.a === "bet" || m.a === "raise", dear = up && m.to > .6 * L.max && !/jam|stopgo/.test(m.id); if (!dear && !(best.a === "fold" && m.id !== "sheriff" && T.street === 0 && r() < .45)) return up ? { a: "raise", to: m.to } : { a: "call" }; }
    for (const id of want) {
      if (id === "stopgo" && !st && L.call && !L.check && T.seats[me].stack <= 17 * T.bb && best.a !== "fold" && /B$/.test(T.seats[me].pos)) return { a: "call" }; if (id === "checkraise" && st && wait && !mine.some(e => e.s === st)) return wait; if (id === "delay" && st === 1 && lead && wait) return wait;
      if (id === "float" && st && st < 3 && !L.check && T.log.filter(e => e.s === st && up2(e)).length === 1 && best.a !== "fold") return { a: "call" }; if (id === "barrel" && st && st < 3 && L.bet && L.raise && (st === 1 ? lead : mine.some(e => e.s === st - 1 && up2(e)))) return { a: "raise", to: Tb.fit(T, Tb.pot(T) * .6) }; if (id === "sleeper" && V.calm < 10 && (best.a === "raise" || best.a === "bet")) return wait || (r() < .5 ? { a: "call" } : { a: "fold" });
    }
  }
  const m = r() < .8 ? best : B.decide({ ...T, seats: T.seats.map((x, i) => i ? x : { ...x, style: "station" }) }, me, r); return { a: m.a === "check" ? "call" : m.a, to: m.to || 0 };
}
function evening(n, seed) {
  const r = P.seeded(seed * 7919 + 3), { T, V } = Th.begin(n, seed); let moves = 0; const wrong = []; while (!Th.over(T, V)) {
    Th.before(T, V); Tb.deal(T); S.said(T); while (!T.over) { if (T.todo) { Tb.step(T); S.said(T); continue; } const m = T.turn ? B.decide(T, T.turn, r) : (moves++, move(T, V, r)); Tb.act(T, m.a, m.to || 0); S.said(T); }
    for (const x of Th.after(T, V)) if (x.k === "guess" && !x.ok) wrong.push(x.id); B.moods && B.moods(T, r); S.watch(T, true); const o = Th.byN(n).other; if (o) T.seats.forEach((s, i) => { if (!o[s.name] || !Th.sits(s) || (s.out || {})[o[s.name]]) return; const x = S.stands(T, i); if (x && S.ready(T, i) === true) S.guess(T, i, x.id); });
    if (V.full && (o ? Th.third(T, V) : V.seen || V.net > 0)) V.up = 1; }
  return { V, g: Th.score(T, V), hands: T.hand, moves, wrong, net: V.net };
}
// somebody who follows the coach in 8 of 10 cases and has no plan, at the tables of all 24 evenings: how often they do what belongs to a scheme, when they can
function usual() {
  const C = {}; Th.NIGHTS.forEach((e, z) => { for (let k = 0; k < N; k++) { const r = P.seeded(k * 7919 + z * 31 + 5), { T, V } = Th.begin(z + 1, k * 13 + z * 101 + 7); while (T.hand < e.len) { T.end = false; T.seats.forEach(s => { if (s.stack < 20 || s.stack > 900) s.stack = e.stack || 200; s.place = 0; }); Th.before(T, V); Tb.deal(T); S.said(T); while (!T.over) { if (T.todo) { Tb.step(T); S.said(T); continue; } const m = T.turn ? B.decide(T, T.turn, r) : r() < .8 ? Co.advise(T, me, true).best : B.decide({ ...T, seats: T.seats.map((x, i) => i ? x : { ...x, style: "station" }) }, me, r); Tb.act(T, m.a === "check" ? "call" : m.a, m.to || 0); S.said(T); } S.watch(T, false, me); } const c = (T.seats[me].book || {}).c || {}, size = T.seats.length - 3; for (const id in c) { const x = (C[id] = C[id] || {})[size] = C[id][size] || [0, 0]; x[0] += c[id][0]; x[1] += c[id][1]; } } });
  for (const id in Th.USUAL) console.log(id.padEnd(11), Array.from({ length: 4 }, (_, z) => { const x = (C[id] || {})[z]; return `${!x || x[1] < 25 ? "few" : (x[0] / x[1]).toFixed(2)} / ${Th.USUAL[id][z].toFixed(2)}`.padEnd(14); }).join(" "));
}
module.exports = { move, evening }; if (require.main === module && arg.includes("usual")) usual(); else if (require.main === module) {
  tries.forEach(t => { const [id, need, len, who] = t.slice(4).split(":"); Th.NIGHTS.push({ id, need: +need, len: +len, who: who.split("+"), ...(opt("stack") ? { stack: opt("stack") } : {}), ...(opt("mine") ? { mine: opt("mine") } : {}), habit: Object.fromEntries((arg.find(x => x.startsWith("habit=")) || "habit=").slice(6).split(",").filter(Boolean).map(x => x.split(":"))) }); });
  const L = tries.length ? tries.map((t, i) => Th.NIGHTS.length - tries.length + i + 1) : only.length ? only : Th.NIGHTS.map((e, i) => i + 1); for (const n of L) {
    const e = Th.byN(n), R = Array.from({ length: N }, (_, k) => evening(n, k * 13 + n * 101 + 7)), pc = f => String(Math.round(R.filter(f).length / N * 100)).padStart(3) + "%", avg = f => (R.reduce((a, x) => a + f(x), 0) / N).toFixed(1), W = {}; R.forEach(x => x.wrong.forEach(w => { W[w] = (W[w] || 0) + 1; }));
    console.log(`${String(n).padStart(2)} ${Th.ids(e).join("+").padEnd(11)} ${JSON.stringify(e.need)}x in ${e.len}: works ${pc(x => x.g[0])} (hand ${avg(x => x.V.full || e.len)}), seen before ${pc(x => x.V.seen && x.V.seen.early)}, 2 seals ${pc(x => x.g[1])}, all 3 ${pc(x => x.g[1] && x.g[2])}, wrong guesses ${avg(x => x.wrong.length)} (${Object.entries(W).sort((a, b) => b[1] - a[1]).slice(0, 4).map(x => x.join(" ")).join(", ")}), ${avg(x => x.hands)} hands, ${avg(x => x.moves)} decisions, broke ${pc(x => x.net <= -Th.STACK)}, chips ${avg(x => x.net)}`);
  }
}
