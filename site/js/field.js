/* A tournament with many tables. Everybody in it really plays: with every hand of yours one hand is played at each of the other tables (bots.js). Chips move, people go out, tables break up, and whoever sat there gets a chair somewhere else.
   Nothing is drawn or saved here, so it also runs in Node (tools/field-rates.js). The page and the table are in big.js, the tasks in rungs.js.
   F, the field: P: everybody, you are number 0. { id: who it is (CROWD), c: chips, place: when they are out, met: what you have seen of them, w: they have sat with you in this tournament }. tables: [{ no, s: the six chairs, each with a number from P or -1, b: the chair with the button }]. At your table you have the first chair. h: hands played */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, P = node ? require("./poker.js") : root.Poker, Tb = node ? require("./table.js") : root.Table, B = node ? require("./bots.js") : root.Bots, Co = node ? require("./coach.js") : root.Coach;
const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x)), CHAIRS = 6, FREE = "Free chair", AWAY = "At another table", sum = a => a.reduce((x, y) => x + y, 0);
/* n: people. stack: chips each. per: hands until the blinds go up. prizes: shares of all the points, first place first. w: how likely each kind of person comes (mind: somebody who works out what you can hold). eyes: how closely they look at what you show (bots.js) */
const SIZES = [
  { id: "small", name: "Three tables", n: 18, stack: 3000, per: 8, prizes: [50, 30, 20], w: { station: 3, rock: 2, lag: 2, tag: 1.2, mind: 0 }, eyes: .7 },
  { id: "middle", name: "Ten tables", n: 60, stack: 5000, per: 9, prizes: [28, 19, 14, 11, 8, 7, 5, 4, 4], w: { station: 2, rock: 1.6, lag: 2, tag: 1.6, mind: .7 } },
  { id: "large", name: "Twenty tables", n: 120, stack: 5000, per: 10, prizes: [24, 16, 12, 9, 7, 6, 5, 4, 4, 3, 3, 2, 2, 2, 1], w: { station: 1, rock: 1, lag: 1, tag: 1.2, mind: 1.6 } }
];
const size = id => SIZES.find(s => s.id === id) || SIZES[0];
/* The people who play these tournaments, always the same 180: whom you have met once you can meet again, and what you have seen of them stays with you. They have a letter behind the name, as on the list of every big tournament, without a dot, because a name can stand at the end of a sentence.
   They come out of a fixed number. After a change to the habits in bots.js they would be other people, so tools/field-rates.js check compares them with MARK */
const FIRST = "Ada Bruno Carla Dev Elif Finn Greta Hugo Ines Jonas Kira Luca Mona Nils Olga Pavel Rosa Sami Tara Viktor".split(" "), LETTERS = "BFGKLMRSW", MANY = FIRST.length * LETTERS.length, MARK = 3408626005; let list = null;
const CROWD = () => list || (list = (() => { const r = P.seeded(20270101), names = P.shuffle(FIRST.flatMap(n => [...LETTERS].map(l => `${n} ${l}`)), r), out = [];
  while (out.length < MANY) B.field({ w: { station: 2.2, rock: 1.6, lag: 2, tag: 1.6 }, minds: 1, temper: .45, gears: .3 }, CHAIRS - 1, r).forEach(f => out.length < MANY && out.push({ name: names[out.length], style: f.style, temper: f.temper, gear: f.gear, shift: f.shift, own: f.own, ...(f.mind ? { mind: 1 } : {}) })); return out; })());
const mark = () => { const t = JSON.stringify(CROWD()); let h = 7; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 0x9E3779B1) >>> 0; return h; };
const who = (F, i) => i ? CROWD()[F.P[i].id] : { name: "You", you: true };

/* ---------- the start ---------- */
// known: what you have seen of whom in earlier tournaments, by id
function open(id, seed, known) {
  const z = size(id), r = P.seeded(seed), C = CROWD(), left = C.map((_, i) => i), F = { v: 1, id: z.id, seed, h: 0, left: z.n, P: [{ c: z.stack, place: 0 }], tables: [], log: [], out: [] };
  while (F.P.length < z.n) { let x = r() * sum(left.map(i => z.w[C[i].mind ? "mind" : C[i].style])), k = 0; while (k < left.length - 1 && (x -= z.w[C[left[k]].mind ? "mind" : C[left[k]].style]) >= 0) k++; const i = left.splice(k, 1)[0]; F.P.push({ id: i, c: z.stack, place: 0, ...(known && known[i] ? { met: { ...known[i] } } : {}) }); }
  const order = P.shuffle(F.P.map((_, i) => i), r), n = Math.ceil(z.n / CHAIRS); F.tables = Array.from({ length: n }, (_, k) => ({ no: k + 1, s: Array.from({ length: CHAIRS }, (_, j) => { const i = order[k + j * n]; return i == null ? -1 : i; }), b: Math.floor(r() * CHAIRS) })); turn(F); return F;
}
const at = (F, i) => F.tables.findIndex(t => t.s.includes(i)), mine = F => at(F, 0), sits = t => t.s.filter(i => i >= 0).length, total = F => size(F.id).n * size(F.id).stack, places = F => size(F.id).prizes.length;
// the chairs of your table are counted from yours
function turn(F) { const t = F.tables[mine(F)]; if (!t) return; const k = t.s.indexOf(0); t.s = t.s.map((_, j) => t.s[(j + k) % CHAIRS]); t.b = (t.b - k + CHAIRS) % CHAIRS; }
// your place in the field right now, by chips
const rank = F => 1 + F.P.filter((p, i) => i && !p.place && p.c > F.P[0].c).length, average = F => total(F) / F.left;

/* ---------- a table as table.js wants it ---------- */
const free = () => ({ name: FREE, stack: 0 }), blank = () => ({ n: 0, v: 0, r: 0, b: 0, c: 0, sd: 0 });
function chair(F, i, met) {
  const p = F.P[i], x = i < 0 ? free() : who(F, i), s = Tb.create({ kind: "sng", stack: 0, seats: [i < 0 ? x : { name: x.name, style: x.style, you: !!x.you, stack: p.c }] }).seats[0]; if (i < 0) { s.place = -1; return s; }
  if (i) Object.assign(s, { base: x.style, temper: x.temper, gear: x.gear, shift: x.shift, own: x.own, mood: null, ...(x.mind ? { mind: 1 } : {}) }); if (met && p.met) s.seen = { ...blank(), ...p.met }; s.bought = size(F.id).stack; return s;
}
function table(F, k) {
  const z = size(F.id), t = F.tables[k], here = t.s.includes(0), T = Tb.create({ kind: "sng", stack: z.stack, per: z.per, seed: Tb.mix(F.seed, F.h, t.no), btn: t.b, seats: t.s.map(free) }); T.seats = t.s.map(i => chair(F, i, here)); T.hand = F.h; T.prizes = z.prizes.slice(); if (z.eyes) T.eyes = z.eyes; return set(F, T, k);
}
// before every hand: the chips at the other tables, and who is afraid
function set(F, T, k) { const inn = new Set(F.tables[k].s); T.rest = F.P.filter((p, i) => !p.place && !inn.has(i)).map(p => p.c).sort((a, b) => a - b); scare(F, T); return T; }
/* What chips are worth in points, for somebody at this table. L: the chips of everybody there, k: whose. Twice the chips are never worth twice as much, because the first places do not get everything */
const worth = (F, L, rest, k) => { const z = size(F.id).prizes; return (rest.length ? Co.share(L, rest, z, k) : Co.icm(L, z)[k]) * size(F.id).n / 10; };
function value(F) { const k = mine(F); if (k < 0) return points(F, F.P[0].place); const s = F.tables[k].s.filter(i => i >= 0), inn = new Set(s); return worth(F, s.map(i => F.P[i].c), F.P.filter((p, i) => !p.place && !inn.has(i)).map(p => p.c), 0); }
/* Shortly before the prizes begin, and at the last table, going out costs more than the chips are worth. How much more is counted for everybody: an all-in against the biggest stack at the table, with an even chance.
   Who feels it depends on the style: careful people most, and people who call with anything hardly. Somebody who has the most chips and likes to bet knows that the others are afraid (bots.js, afraid) */
const NERVES = { station: .45, rock: 1.15, tag: .9, lag: .55 }, close = F => F.left - places(F) <= 1 + .45 * places(F);
function scare(F, T) {
  const live = T.seats.map((_, i) => i).filter(i => T.seats[i].stack > 0 && !T.seats[i].place); T.seats.forEach(s => { delete s.fear; }); if (live.length < 2 || F.left < 3 || !close(F)) return;
  const L = live.map(i => T.seats[i].stack), of = (k, d) => worth(F, L.map((x, j) => x + (d[j] || 0)), T.rest, k), top = L.indexOf(Math.max(...L));
  const cost = L.map((x, k) => { const foe = k !== top ? top : L.reduce((a, y, j) => j !== k && (a < 0 || y > L[a]) ? j : a, -1), a = Math.min(x, L[foe]), now = of(k, {}), win = of(k, { [k]: a, [foe]: -a }), lose = of(k, { [k]: -a, [foe]: a }); return Math.max(0, (now - lose) / Math.max(1e-9, win - lose) - .5); });
  const others = sum(cost.filter((_, k) => k !== top)) / Math.max(1, cost.length - 1);
  live.forEach((i, k) => { const s = T.seats[i]; if (s.you) return; const x = k === top && others > .06 && (s.style === "lag" || s.style === "tag") ? -clamp(others / .2, 0, 1) : clamp(cost[k] / .2 * (NERVES[s.style] || .8), 0, 1); if (Math.abs(x) > .04) s.fear = Math.round(x * 100) / 100; });
}

/* ---------- after a hand ---------- */
function play(T) { Tb.deal(T); let n = 0; while (!T.over && n++ < 400) { if (T.todo) Tb.step(T); else { const m = B.decide(T, T.turn); Tb.act(T, m.a, m.to); } } return T; }
/* The other tables can play while you think, one after the other, so that nothing waits when your hand is over. What comes out does not depend on when that happens. ms: so long at most. Gives back true when all are done */
let soon = { key: "", T: new Map() };
function ahead(F, ms) { const key = `${F.seed}:${F.h}`, t0 = Date.now(), k = mine(F); if (soon.key !== key) soon = { key, T: new Map() }; for (let q = 0; q < F.tables.length; q++) { const no = F.tables[q].no; if (q === k || soon.T.has(no)) continue; if (Date.now() - t0 >= ms) return false; soon.T.set(no, play(table(F, q))); } return true; }
// the chips of a table go back to the people. Gives back who has none left: [person, chips before the hand, table]
function take(F, t, T) { const out = []; T.seats.forEach((s, j) => { const i = t.s[j]; if (i < 0 || !s.pos) return; F.P[i].c = s.stack; if (!s.stack) out.push([i, s.from, t.no]); }); t.b = T.btn; return out; }
/* One hand at every table. T: your table, whose hand is over, or nothing when you are out. Whoever goes out in the same hand with fewer chips gets the lower place.
   Gives back what happened: { gone: [[person, place, table]], broke: [numbers of tables that have broken up], moved: you sit somewhere else, came: [chairs at your table with somebody new], sent: [chairs of people who had to go to another table], money: the prizes begin, last: one table is left } */
function round(F, T) {
  const k = T ? mine(F) : -1, before = F.left, tabs = F.tables.length, gone = [], N = { gone: [], broke: [], came: [], sent: [], moved: false, money: false, last: false }; ahead(F, 1e9);
  F.tables.forEach((t, q) => { gone.push(...take(F, t, q === k ? T : soon.T.get(t.no) || play(table(F, q)))); }); F.h++; if (T) keep(F, T);
  gone.sort((a, b) => a[1] - b[1] || b[0] - a[0]).forEach(([i, , no]) => { F.P[i].place = F.left--; N.gone.push([i, F.P[i].place, no]); F.tables.forEach(t => { const j = t.s.indexOf(i); if (j >= 0) t.s[j] = -1; }); });
  if (F.left === 1) F.P.find(p => !p.place).place = 1; N.money = before > places(F) && F.left <= places(F); F.out = N.gone.map(g => g.slice()).reverse().concat(F.out).slice(0, 12);
  const w = mine(F), was = w < 0 ? null : F.tables[w], had = was && was.s.slice(); if (F.left > 1) seats(F, N);
  if (was) { const now = F.tables[mine(F)]; N.moved = now !== was; if (N.moved) turn(F); else now.s.forEach((i, j) => { if (i !== had[j]) (i >= 0 ? N.came : N.sent).push(j); }); }
  N.last = tabs > 1 && F.tables.length === 1; if (T) F.log.push([F.P[0].c, Math.round(average(F)), Math.round(10 * value(F)) / 10]); return N;
}
// what you have seen of the people at your table stays with you
const keep = (F, T) => T.seats.forEach((s, j) => { const i = F.tables[mine(F)].s[j]; if (i > 0 && s.pos) { F.P[i].met = { ...s.seen }; F.P[i].w = 1; } });
// as few tables as possible, and nowhere two people fewer than somewhere else. The table with the fewest people breaks up
function seats(F, N) {
  const r = P.seeded(Tb.mix(F.seed, F.h, 977)), pick = a => a[Math.floor(r() * a.length)], few = () => F.tables.slice().sort((a, b) => sits(a) - sits(b) || a.no - b.no), put = (i, t) => { t.s[pick(t.s.map((x, j) => x < 0 ? j : -1).filter(j => j >= 0))] = i; };
  while (F.tables.length > Math.max(1, Math.ceil(F.left / CHAIRS))) { const L = few(), low = L.filter(t => sits(t) === sits(L[0])), t = pick(low); F.tables.splice(F.tables.indexOf(t), 1); N.broke.push(t.no); P.shuffle(t.s.filter(i => i >= 0), r).forEach(i => put(i, few()[0])); }
  for (let n = 0; n < 40 && F.tables.length > 1; n++) { const L = few(), lo = L[0], hi = L[L.length - 1]; if (sits(hi) - sits(lo) < 2) break; let j = hi.b; do j = (j + 1) % CHAIRS; while (hi.s[j] < 1); const i = hi.s[j]; hi.s[j] = -1; put(i, lo); } // the next one to pay goes. You stay
}
// your table for the next hand: the same one with other people in some chairs, or a new one, where nobody has seen you yet
function next(F, T, N) {
  const k = mine(F), t = F.tables[k]; if (N.moved) { const X = table(F, k); X.seats[0].seen = T.seats[0].seen; X.r = T.r; return X; }
  N.came.forEach(j => { T.seats[j] = chair(F, t.s[j], true); }); N.sent.forEach(j => { Object.assign(T.seats[j], { stack: 0, place: -1, away: 1, cards: [], pos: "" }); }); T.end = false; return set(F, T, k);
}
// you are out: the others play to the end
function finish(F, ms) { const t0 = Date.now(); let n = 0; while (F.left > 1 && n++ < 2000 && (!ms || Date.now() - t0 < ms)) round(F, null); return F.left === 1; }
// 10 points for everybody who came, shared as the prizes say
const points = (F, place) => Math.round(size(F.id).n * (size(F.id).prizes[place - 1] || 0) / 10);
/* Where the tournament stands. Every part of it asks for something else: start: many chips, small blinds, middle: the blinds begin to hurt, near: a few more have to go until the prizes begin,
   paid: everybody who is left gets something, last: one table, two: two people */
function stage(F) { const gap = F.left - places(F), [, bb] = Tb.LEVELS[Math.min(Tb.LEVELS.length - 1, Math.floor(F.h / size(F.id).per))]; return F.left === 2 ? "two" : gap > 0 && close(F) ? "near" : F.tables.length === 1 ? "last" : gap <= 0 ? "paid" : average(F) / bb < 28 ? "middle" : "start"; }

const Field = { SIZES, size, CROWD, MARK, mark, who, open, table, set, scare, play, ahead, round, next, finish, points, value, stage, close, mine, rank, average, places, total, sits, FREE, AWAY, MANY };
if (node) module.exports = Field; else root.Field = Field;
})(typeof window === "undefined" ? globalThis : window);
