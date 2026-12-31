/* The envelopes: Thursdays at Wanda's kitchen table. In your envelope is a plan, one of the schemes, and you have to win with it a few times in one evening. The others keep notes about you, with the same counting that the notebook does for you (schemes.js, watch and suspects), and each of them has one guess what your plan is. kitchen.js is the page, tales/thursday.js has the words.
   Rules only, no drawing, so it also runs in Node */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, P = node ? require("./poker.js") : root.Poker, Tb = node ? require("./table.js") : root.Table, B = node ? require("./bots.js") : root.Bots, Sc = node ? require("./schemes.js") : root.Schemes, me = 0;
/* The people who worked in the house where Wanda watched the screens. style: how they play. at: how much has to stand in the notes before they say what they think (the weight of Sc.suspects): some are quick and often wrong, some wait until it is clear */
const EYES = { quick: 2.1, careful: 3.2, sure: 4.4 }, GUESTS = {
  Ettore: { style: "lag", eye: "quick" }, Lene: { style: "station", eye: "quick" }, Bela: { style: "lag", eye: "quick" },
  Milan: { style: "tag", eye: "careful" }, Minna: { style: "station", eye: "careful" }, Isidor: { style: "rock", eye: "careful" },
  Grete: { style: "tag", mind: 1, eye: "sure" }, Kuno: { style: "rock", eye: "sure" }, Wanda: { style: "tag", mind: 1, eye: "quick" }
};
/* The evenings. id: the plan, or ids: more than one, with any: one of them is enough. need: how often it has to work. len: hands. who: the guests from the chair on your left on. stack: what everybody begins with, mine: what you begin with, fresh: every hand begins with these chips again. nod: Wanda nods when the moment is there. habit: { name: scheme }, what everybody at the table knows about somebody, and what makes the plan work. other: { name: plan }, somebody else has an envelope, too, and the third seal is for finding out what is in it. find: how many of them */
const NIGHTS = [
  { id: "steal", need: 2, len: 32, who: ["Isidor", "Kuno", "Lene", "Milan"], nod: 1 },
  { id: "isolate", need: 2, len: 36, who: ["Lene", "Kuno", "Isidor", "Minna", "Milan"], nod: 1 },
  { id: "small", need: 3, len: 36, who: ["Milan", "Lene", "Kuno", "Ettore", "Isidor"], nod: 1 },
  { id: "bully", need: 3, len: 30, who: ["Kuno", "Isidor", "Milan", "Lene", "Ettore"], stack: 150, mine: 500 },
  { id: "checkraise", need: 2, len: 48, who: ["Ettore", "Bela", "Milan", "Grete", "Lene"] },
  { id: "over", need: 2, len: 40, who: ["Lene", "Minna", "Bela", "Ettore", "Kuno"] },
  { id: "squeeze", need: 1, len: 40, who: ["Ettore", "Lene", "Bela", "Minna", "Kuno"] },
  { id: "stab", need: 2, len: 40, who: ["Kuno", "Isidor", "Milan", "Grete", "Lene"] },
  { id: "delay", need: 2, len: 40, who: ["Milan", "Kuno", "Lene", "Isidor"], habit: { Kuno: "small", Isidor: "small" } },
  { id: "resteal", need: 3, len: 40, who: ["Ettore", "Bela", "Milan", "Kuno"], habit: { Ettore: "steal", Milan: "steal" } },
  { id: "jam", need: 3, len: 30, who: ["Kuno", "Isidor", "Grete", "Milan"], stack: 24, fresh: 1 },
  { id: "semi", need: 1, len: 44, who: ["Isidor", "Lene", "Kuno", "Milan"], habit: { Isidor: "small", Kuno: "small", Milan: "small" } },
  { id: "sleeper", need: 1, len: 44, who: ["Milan", "Isidor", "Kuno", "Grete", "Ettore"], other: { Kuno: "steal" } },
  { id: "block", need: 2, len: 48, who: ["Milan", "Lene", "Minna", "Ettore"], other: { Minna: "over" } },
  { id: "float", need: 1, len: 40, who: ["Ettore", "Milan", "Bela"], habit: { Ettore: "once", Milan: "once" } },
  { id: "stopgo", need: 2, len: 40, who: ["Ettore", "Bela", "Milan", "Isidor"], habit: { Ettore: "steal", Bela: "steal", Milan: "steal" }, stack: 30, fresh: 1 },
  { id: "barrel", need: 1, len: 52, who: ["Isidor", "Kuno", "Milan", "Lene"], habit: { Isidor: "small", Kuno: "small", Milan: "small" }, other: { Lene: "steal" } },
  { id: "trap", need: 1, len: 52, who: ["Ettore", "Bela", "Lene"], habit: { Ettore: "barrel", Bela: "stab" } },
  { id: "scare", need: 1, len: 56, who: ["Isidor", "Kuno", "Minna", "Milan", "Lene"], habit: { Isidor: "small", Kuno: "small", Milan: "small" }, other: { Minna: "click" } },
  { id: "thin", need: 1, len: 44, who: ["Lene", "Minna", "Bela"], habit: { Lene: "sheriff", Minna: "sheriff", Bela: "sheriff" } },
  { id: "sheriff", need: 1, len: 52, who: ["Ettore", "Bela"], habit: { Ettore: "barrel", Bela: "barrel" } },
  { ids: ["barrel", "trap"], need: 1, any: 1, len: 44, who: ["Ettore", "Grete", "Lene", "Kuno"], habit: { Ettore: "barrel", Kuno: "small" }, other: { Lene: "lead" } },
  { ids: ["steal", "resteal"], need: 2, len: 44, who: ["Isidor", "Ettore", "Kuno", "Milan"], habit: { Ettore: "steal" }, other: { Isidor: "early" } },
  { ids: ["steal", "checkraise", "small"], need: 1, len: 48, who: ["Wanda", "Ettore", "Isidor", "Lene", "Kuno"], other: { Wanda: "isolate", Isidor: "early", Lene: "over", Kuno: "steal" }, find: 2 }
];
/* What a good player without any plan does at a table of 3, 4, 5 and 6 people: with this they compare what you do. With few people everybody raises and bets more often, so the same move says less there.
   Counted at some of these tables by letting somebody play who does in 8 of 10 cases what the coach says, and then set by hand so that a plan stands out, but not at once, and that somebody is wrong now and then. tools/thursday-rates.js usual counts it at all 24 tables, next to these numbers */
const USUAL = {
  steal: [.54, .43, .41, .37], visit: [.16, .13, .1, .08], resteal: [.25, .25, .15, .08], guard: [.55, .55, .45, .38], small: [.15, .16, .15, .18], once2: [.77, .77, .63, .45], delay2: [.23, .21, .37, .55], barrel: [.7, .67, .5, .5], once: [.2, .22, .4, .35], isolate: [.21, .27, .26, .24], stab: [.62, .62, .45, .45], bully: [.52, .47, .34, .22],
  lead: [.4, .25, .3, .15], sheriff: [.57, .5, .45, .5], price2: [.85, .85, .76, .74], trap: [.35, .35, .22, .22], semi: [.2, .1, .11, .11], semi2: [.6, .55, .35, .45], checkraise: [.08, .15, .1, .06], mirror: [.8, .75, .6, .45], scale: [.15, .25, .4, .57], barrel2: [.5, .38, .2, .2], score: [.42, .52, .6, .72], score2: [.55, .5, .34, .3],
  scare: [.55, .42, .29, .21], float: [.65, .6, .53, .4], float2: [.55, .55, .5, .45], delay: [.7, .52, .46, .44], thin: [.3, .15, .17, .14], sheriff2: [.6, .58, .55, .55], squeeze: [.1, .1, .22, .18]
};
const SB = 1, BB = 2, STACK = 200, KEY = 110, ROW = 3;
const byN = n => NIGHTS[n - 1] || null, ids = e => e.ids || [e.id], need = (e, id) => typeof e.need === "object" ? e.need[id] : e.need;

/* ---------- the way through the evenings ---------- */
// the words: tales/envelopes.js
let W = null; const words = x => x ? (W = x) : W;
// done: the plan has worked. Three evenings lie next to each other, and the next three open when two of them are done. Before the last row there is a question to answer: who had the tin (TIN)
const at = (S, n) => S[KEY + n] || null, done = (S, n) => !!(at(S, n) || {}).ok, solved = S => NIGHTS.filter((e, i) => done(S, i + 1)).length, row = n => Math.ceil(n / ROW), inRow = k => NIGHTS.map((e, i) => i + 1).filter(n => row(n) === k);
const TIN = 135, LASTROW = row(NIGHTS.length), tin = S => !!(S[TIN] || {}).ok, asks = S => !tin(S) && inRow(LASTROW - 1).filter(x => done(S, x)).length > 1;
const open = (S, n) => row(n) < 2 || done(S, n) || (row(n) < LASTROW || tin(S)) && inRow(row(n) - 1).filter(x => done(S, x)).length > 1 && open(S, inRow(row(n) - 1)[0]), next = S => NIGHTS.map((e, i) => i + 1).find(n => open(S, n) && !done(S, n)) || null;
const seals = p => p && p.g ? p.g.reduce((a, b) => a + (b ? 1 : 0), 0) : 0;

/* ---------- the evening ---------- */
function sit(n, seed) {
  const e = byN(n), stack = e.stack || STACK, T = Tb.create({ kind: "cash", stack, sb: SB, bb: BB, ko: true, seed, seats: [{ name: "You", you: true, stack: e.mine || stack }, ...e.who.map(name => ({ name, style: GUESTS[name].style, stack: (e.chips || {})[name] || stack }))] });
  T.seats.forEach((s, i) => { if (!i) return; const g = GUESTS[s.name]; Object.assign(s, { base: s.style, temper: 0, gear: "", mood: null }); if (g.mind) s.mind = 1; const [v, r] = B.typical(s); s.seen = { n: 60, v: Math.round(v * 60), r: Math.round(r * 60), b: 20, c: 10, sd: 6 }; const h = (e.habit || {})[s.name], o = (e.other || {})[s.name]; if (h || o) { s.ploys = { [h || o]: .95 }; s.plot = {}; if (h) Sc.reveal(T, i, h); } });
  return T;
}
/* What the evening keeps: did: how often each plan has worked, full: the hand in which the last one was done, used: { name: the plan they have guessed }, no: what is out, seen: { h, by, id } when somebody was right, calm: hands without a bet of yours, start: your chips */
const begin = (n, seed) => { const T = sit(n, seed); return { T, V: { n, did: {}, full: 0, used: {}, no: [], seen: null, calm: 0, start: T.seats[me].stack, net: 0 } }; };
// before the next hand is dealt. With chips that come back every hand nobody is ever out, also not when one of them has just won all of them
function before(T, V) { const e = byN(V.n); if (e.fresh) T.end = false; if (e.fresh) T.seats.forEach((s, i) => { s.stack = i === me ? e.mine || e.stack : (e.chips || {})[s.name] || e.stack; s.place = 0; }); }
const left = (e, V) => { const L = ids(e).filter(id => (V.did[id] || 0) < need(e, id)); return e.any && L.length < ids(e).length ? [] : L; }, sits = s => !!s.pos && s.stack > 0;
// what stands in their notes about you, the strongest first, without what is already out
const notes = (T, V) => Sc.suspects(T, me).filter(x => !V.no.includes(x.id));
// who can still guess, the quickest first
const guess = (T, V) => T.seats.filter((s, i) => i !== me && sits(s) && !V.used[s.name]).sort((a, b) => EYES[GUESTS[a.name].eye] - EYES[GUESTS[b.name].eye]);
/* A hand is over: what your plan has done and what the others have seen of it. fine(k): was your move number k allowed to count (not when the coach calls it a mistake). Gives back what happened: [{ k: "did", id, n, of }, { k: "full" }, { k: "guess", who, id, ok }] */
function after(T, V, fine) {
  const e = byN(V.n), out = [], s = T.seats[me]; if (!T.result) return out; const calm = V.calm || 0, open1 = left(e, V); V.net += T.result.net[me] || 0; if (e.fresh) V.hands = T.hand;
  if (s.pos) V.calm = T.log.some(x => x.i === me && (x.a === "bet" || x.a === "raise")) ? 0 : calm + 1;
  for (const { id, n } of Sc.deeds(T, me, calm)) if (open1.includes(id) && (!fine || fine(n))) { const k = V.did[id] = (V.did[id] || 0) + 1; out.push({ k: "did", id, n: k, of: need(e, id) }); }
  if (open1.length && !left(e, V).length) { V.full = T.hand; out.push({ k: "full" }); }
  const few = Math.max(0, Math.min(3, T.seats.filter(x => x.pos).length - 3)); s.usual = Object.fromEntries(Object.entries(USUAL).map(([id, u]) => [id, u[few]])); Sc.watch(T, false, me); delete s.usual;
  // one of them speaks at a time: the quickest who is sure enough
  if (!V.seen) { const L = notes(T, V), x = L.find(x => x.y > 1), who = x && guess(T, V).find(g => x.w >= EYES[GUESTS[g.name].eye]); if (who) { const ok = ids(e).includes(x.id); V.used[who.name] = x.id; if (ok) { V.seen = { h: T.hand, by: who.name, id: x.id, early: !V.full }; known(T, x.id); } else V.no.push(x.id); out.push({ k: "guess", who: who.name, id: x.id, ok }); } }
  return out;
}
// the plan has come out, and everybody plays against it: they pay you more often when it was a bluff, and less often when it was a trap
const BLUFF = ["steal", "resteal", "squeeze", "isolate", "jam", "stopgo", "bully", "checkraise", "float", "delay", "barrel", "stab", "over", "small", "sleeper", "scare", "semi"];
function known(T, id) { const s = T.seats[me], m = s.mem = s.mem || []; for (let k = 0; k < 2; k++) m.push([T.hand, BLUFF.includes(id) ? "B" : "V"]); }
// is this the moment for one of your plans? The moves that would count, as in Sc.moment, with the plan: [{ id, a, to }]
const moment = (T, V) => { const L = []; for (const id of left(byN(V.n), V)) for (const x of Sc.moment(T, me, id, V.calm)) L.push({ id, ...x }); return L; };
/* Does this move belong to one of your plans? Either it counts itself, or it prepares the one that does: the check before the raise, the call before the bet. The coach would call some of these a mistake, and at this table they are not */
function belongs(T, V, a, to) {
  const L = Tb.legal(T), st = T.street, up = a === "raise" || a === "bet", quiet = !up && a !== "fold", mine = T.log.filter(e => e.i === me && e.pot), raised = e => e.a === "bet" || e.a === "raise", pre = T.log.filter(e => !e.s && raised(e)).pop(), lead = !!pre && pre.i === me; if (!L) return false;
  const g = st ? B.group(Tb.ID[T.seats[me].cards[0]], Tb.ID[T.seats[me].cards[1]], B.boardInfo(T.board.map(c => Tb.ID[c]))) & 7 : -1;
  return left(byN(V.n), V).some(id => Sc.moment(T, me, id, V.calm, { a: up ? "raise" : "call", to: up ? to : 0 }).length && a !== "fold" || id === "sleeper" && V.calm < 10 && !up || id === "trap" && g === 4 && quiet || id === "checkraise" && st > 0 && L.check && quiet || id === "delay" && st === 1 && lead && L.check && quiet || (id === "float" || id === "scare") && st > 0 && st < 3 && quiet
    || id === "barrel" && st > 0 && st < 3 && L.bet && up && (st === 1 ? lead : mine.some(e => e.s === st - 1 && raised(e))) || id === "stopgo" && !st && !L.check && a === "call" && T.seats[me].stack <= 16 * T.bb && /B$/.test(T.seats[me].pos) || id === "sheriff" && st > 0 && a === "call" && !L.check);
}
// how close they are, 0 to 1: the strongest note against what the quickest of those who are left wants to see. 1 when it has come out
function heat(T, V) { if (V.seen) return 1; const g = guess(T, V)[0], x = notes(T, V)[0]; return !g || !x ? 0 : Math.max(0, Math.min(.99, x.w / EYES[GUESTS[g.name].eye])); }
const over = (T, V) => { const e = byN(V.n); return !!V.up || T.hand >= e.len || !e.fresh && (!T.seats[me].stack || T.seats.filter(s => s.stack).length < 2); };
// whose envelopes you have found out: the names
const found = (T, V) => { const o = byN(V.n).other || {}; return T.seats.filter(s => o[s.name] && (s.out || {})[o[s.name]]).map(s => s.name); }, finds = e => e.other ? e.find || Object.keys(e.other).length : 0;
// the three seals: the plan has worked, nobody has found it out before that, and you go home with more than you brought. With other envelopes at the table: you know what is in them
const third = (T, V) => { const e = byN(V.n); return e.other ? found(T, V).length >= finds(e) : V.net > 0; }, score = (T, V) => [V.full ? 1 : 0, V.full && !(V.seen && V.seen.early) ? 1 : 0, V.full && third(T, V) ? 1 : 0];

const Thursday = { EYES, GUESTS, NIGHTS, KEY, ROW, SB, BB, STACK, byN, ids, need, at, done, solved, row, inRow, open, next, seals, words, TIN, tin, asks, sit, begin, before, left, notes, guess, after, moment, belongs, heat, over, found, finds, third, score, sits, BLUFF, USUAL };
if (node) module.exports = Thursday; else root.Thursday = Thursday;
})(typeof window !== "undefined" ? window : globalThis);
