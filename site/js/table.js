/* The full table: two to six seats, no-limit betting, side pots, tables with one winner, cash games and one-table tournaments.
   Rules only, no drawing. T is plain data, so a table can be saved and picked up again. In Node it exports the same object. */
(function (root) {
"use strict";
const P = typeof module !== "undefined" && module.exports ? require("./poker.js") : root.Poker;

/* ---------- fast hand ranking on card numbers 0 to 51 ---------- */
const ID = {}, CARD = []; P.fullDeck().forEach(c => { const n = "shdc".indexOf(c[1]) * 13 + P.rv(c) - 2; ID[c] = n; CARD[n] = c; });
const STR = new Uint8Array(8192), POP = new Uint8Array(8192);
for (let m = 0; m < 8192; m++) { let k = 0; for (let b = m; b; b &= b - 1) k++; POP[m] = k; const x = m << 1 | m >> 12; for (let h = 12; h >= 3; h--) if ((x >> (h - 3) & 31) === 31) { STR[m] = h + 1; break; } }
const hi = m => 31 - Math.clz32(m);
const take = (m, n) => { let v = 0; for (let k = 0; k < n; k++) { if (m) { const h = hi(m); v = v << 4 | h + 1; m ^= 1 << h; } else v <<= 4; } return v; };
// a number that is higher for the better hand; the same order as Poker.evaluate
function rank(c, n) {
  let a = 0, b = 0, d = 0, e = 0; n = n || c.length;
  for (let i = 0; i < n; i++) { const x = c[i]; if (x < 13) a |= 1 << x; else if (x < 26) b |= 1 << x - 13; else if (x < 39) d |= 1 << x - 26; else e |= 1 << x - 39; }
  const f = POP[a] > 4 ? a : POP[b] > 4 ? b : POP[d] > 4 ? d : POP[e] > 4 ? e : 0; if (f && STR[f]) return 8 << 20 | STR[f];
  const all = a | b | d | e, two = a & b | (a | b) & (d | e) | d & e, three = a & b & (d | e) | d & e & (a | b), four = a & b & d & e;
  if (four) return 7 << 20 | hi(four) + 1 << 4 | take(all ^ 1 << hi(four), 1);
  if (three) { const t = hi(three), r = two ^ 1 << t; if (r) return 6 << 20 | t + 1 << 4 | hi(r) + 1; }
  if (f) return 5 << 20 | take(f, 5);
  if (STR[all]) return 4 << 20 | STR[all];
  if (three) { const t = hi(three); return 3 << 20 | t + 1 << 8 | take(all ^ 1 << t, 2); }
  if (two) { const p = hi(two), r = two ^ 1 << p; if (r) { const q = hi(r); return 2 << 20 | p + 1 << 8 | q + 1 << 4 | take(all ^ 1 << p ^ 1 << q, 1); } return 1 << 20 | p + 1 << 12 | take(all ^ 1 << p, 3); }
  return take(all, 5);
}

/* ---------- Omaha ---------- */
// With T.game "omaha" everybody gets 4 cards, a hand is exactly 2 of them with exactly 3 of the shared ones, and no raise is bigger than the pot (omaha.js knows what 4 cards are worth)
const FOUR = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], THREE = { 3: [[0, 1, 2]], 4: [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]], 5: [[0, 1, 2], [0, 1, 3], [0, 1, 4], [0, 2, 3], [0, 2, 4], [0, 3, 4], [1, 2, 3], [1, 2, 4], [1, 3, 4], [2, 3, 4]] };
const five = [0, 0, 0, 0, 0], need = T => T.game ? 4 : 2;
// the number of the best hand of 4 cards of your own (hole and board are card numbers). which: fills in the 5 cards that make it
function rank4(hole, board, which) {
  let top = -1; for (const [i, j, k] of THREE[board.length]) { five[2] = board[i]; five[3] = board[j]; five[4] = board[k]; for (const [a, b] of FOUR) { five[0] = hole[a]; five[1] = hole[b]; const r = rank(five, 5); if (r > top) { top = r; if (which) which.splice(0, 5, ...five); } } } return top;
}
// the same as Poker.best, but by the rule of Omaha. mine: the 2 of your own that count
function best4(hole, board) { const w = []; rank4(hole.map(c => ID[c]), board.map(c => ID[c]), w); return { ...P.best(w.map(x => CARD[x])), mine: w.slice(0, 2).map(x => CARD[x]) }; }

/* ---------- the table ---------- */
const POS = { 2: ["BTN", "BB"], 3: ["BTN", "SB", "BB"], 4: ["BTN", "SB", "BB", "CO"], 5: ["BTN", "SB", "BB", "HJ", "CO"], 6: ["BTN", "SB", "BB", "UTG", "HJ", "CO"] };
// the levels from the lesson about home tournaments; the big blind adds an ante of 1bb from level 6
const LEVELS = [[25, 50], [50, 100], [75, 150], [100, 200], [150, 300], [200, 400], [300, 600], [400, 800], [600, 1200], [1000, 2000], [1500, 3000], [2000, 4000]];
// the next random number lives in T.r, so a saved table goes on exactly where it was
function rand(T) { const a = T.r = T.r + 0x6D2B79F5 >>> 0; let t = Math.imul(a ^ a >>> 15, a | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }
const mix = (...a) => a.reduce((h, x) => { h = Math.imul(h ^ x, 0x9E3779B1) >>> 0; return (h ^ h >>> 15) >>> 0; }, 0x811C9DC5);

// ko: whoever has no chips left is out, as in every tournament. up: the small blind of the first hand, at a table where the blinds double whenever somebody leaves
function create(o) {
  const T = { v: 1, ...(o.game ? { game: o.game } : {}), kind: o.kind === "sng" ? "sng" : "cash", ko: o.kind === "sng" || !!o.ko, up: o.up || 0, r: (o.seed == null ? Math.random() * 4294967296 : o.seed) >>> 0, unit: o.unit || 1, sb: o.sb || 1, bb: o.bb || 2, ante: 0, per: o.per || 0, level: 0, start: o.stack, hand: 0, btn: o.btn == null ? -1 : o.btn,
    seats: o.seats.map(s => ({ name: s.name, style: s.style || "", you: !!s.you, ...(o.game ? { four: 1 } : {}), stack: s.stack == null ? o.stack : s.stack, bought: s.stack == null ? o.stack : s.stack, place: 0, pos: "", cards: [], in: 0, all: 0, fold: true, done: true, acted: -1, from: 0, seen: { n: 0, v: 0, r: 0, b: 0, c: 0, sd: 0 } })),
    board: [], run: [], street: 0, bet: 0, step: 0, raises: 0, dead: 0, turn: -1, todo: "", over: true, end: false, log: [], result: null };
  if (T.kind === "sng") { T.unit = 25; [T.sb, T.bb] = LEVELS[0]; }
  if (T.btn < 0) T.btn = Math.floor(rand(T) * T.seats.length);
  return T;
}
const after = (T, i, ok) => { const n = T.seats.length; for (let k = 1; k <= n; k++) { const j = (i + k) % n; if (ok(T.seats[j], j)) return j; } return -1; };
const pot = T => T.dead + T.seats.reduce((a, s) => a + s.all, 0);
const left = T => T.seats.filter(s => !s.place);
// the part of the pot seat i plays for when it calls: from each player at most as much as it will have put in itself
const reach = (T, i, call) => { const s = T.seats[i], top = s.all + call; return T.dead + T.seats.reduce((a, x) => a + (x === s ? x.all : Math.min(x.all, top)), 0); };

// the blinds of the next hand where they double with everybody who has left
const blinds = T => { const x = T.up * 2 ** (T.seats.length - left(T).length); return [x, 2 * x]; };

function put(T, s, n) { n = Math.min(n, s.stack); s.stack -= n; s.in += n; s.all += n; return n; }
const sch = () => typeof module !== "undefined" && module.exports ? require("./schemes.js") : root.Schemes;
// starts the next hand. fixed: { cards: [[a, b], ...] by seat, run: five shared cards }, or with shuffle: a normal deal, btn: who has the button, bomb: so much from everybody before the deal instead of the blinds, and the betting begins on the flop
function deal(T, fixed) {
  if (T.end) return T;
  T.hand++; if (T.kind === "sng" && T.per) { T.level = Math.min(LEVELS.length - 1, Math.floor((T.hand - 1) / T.per)); [T.sb, T.bb] = LEVELS[T.level]; T.ante = T.level >= (T.anteAt == null ? 5 : T.anteAt) ? T.bb : 0; }
  if (T.up) [T.sb, T.bb] = blinds(T);
  const has = s => s.stack > 0 && !s.place; if (!(fixed && fixed.btn != null)) T.btn = after(T, T.btn, has); else T.btn = fixed.btn;
  const n = T.seats.filter(has).length, deck = fixed && !fixed.shuffle ? null : P.newDeck(() => rand(T));
  Object.assign(T, { board: [], street: 0, bet: T.bb, step: T.bb, raises: 0, dead: 0, todo: "", over: false, log: [], result: null, face: false, bomb: fixed && fixed.bomb || 0, lamp: fixed && fixed.lamp || 0 });
  T.seats.forEach(s => Object.assign(s, { pos: "", cards: [], in: 0, all: 0, fold: !has(s), done: false, acted: -1, from: s.stack }));
  for (let k = 0, i = T.btn; k < n; k++, i = after(T, i, has)) T.seats[i].pos = POS[n][k];
  // the shared cards are set aside at the deal: the same seed gives the same cards, whatever people do
  if (deck) { let i = T.btn; for (let k = 0; k < n; k++) { i = after(T, i, has); T.seats[i].cards = [deck.pop(), deck.pop()]; if (T.game) T.seats[i].cards.push(deck.pop(), deck.pop()); } T.run = deck.slice(-5); } else { T.seats.forEach((s, i) => { if (!s.fold) s.cards = (fixed.cards[i] || []).slice(); }); T.run = fixed.run.slice(); }
  if (T.game) T.seats.forEach(s => s.cards.sort((a, b) => ID[b] % 13 - ID[a] % 13 || ID[a] - ID[b])); // 4 cards are easier to read from high to low
  const sb = n === 2 ? T.btn : after(T, T.btn, has), bb = after(T, sb, has), blind = (i, a, x) => T.log.push({ s: 0, i, a, n: put(T, T.seats[i], x), to: T.seats[i].in, all: !T.seats[i].stack });
  if (T.bomb) { for (let k = 0, i = sb; k < n; k++, i = after(T, i, s => s.pos)) { blind(i, "bomb", T.bomb); T.seats[i].done = true; } T.bet = Math.max(...T.seats.map(s => s.in)); seek(T, T.btn); if (T.seats.some(s => s.ploys)) sch().dealt(T); return T; }
  blind(sb, "sb", T.sb); blind(bb, "bb", T.bb);
  if (T.ante) { const s = T.seats[bb], x = Math.min(T.ante, s.stack); if (x) { s.stack -= x; T.dead += x; T.log.push({ s: 0, i: bb, a: "ante", n: x, to: x, all: !s.stack }); } }
  seek(T, bb); if (T.seats.some(s => s.ploys)) sch().dealt(T); return T;
}
// what this seat still owes: with nobody left who can bet, only as much as the others have put in
const others = (T, s) => T.seats.filter(x => x !== s && !x.fold);
function owes(T, s) { const o = others(T, s), top = o.some(x => x.stack > 0) ? T.bet : Math.max(0, ...o.map(x => x.in)); return Math.max(0, top - s.in); }
function legal(T) {
  const s = T.seats[T.turn]; if (!s) return null; const owe = owes(T, s), call = Math.min(owe, s.stack), all = s.in + s.stack;
  // pot-limit: you may call, and then raise by as much as is in the middle after that
  const max = T.game ? Math.min(all, Math.max(T.bet + T.step, Math.floor((T.bet + pot(T) + owe) / T.unit) * T.unit)) : all;
  return { check: !owe, call, raise: s.acted !== T.raises && max > T.bet && others(T, s).some(x => x.stack > 0), min: Math.min(max, T.bet + T.step), max, bet: !T.bet, all: max >= all }; // all: the largest raise is all you have
}
// the next seat to act, or what comes after this round of betting
function seek(T, i) {
  T.turn = -1; if (T.seats.filter(s => !s.fold).length === 1) { T.todo = "end"; return; }
  const j = after(T, i, s => !s.fold && s.stack > 0 && !s.done && (others(T, s).some(x => x.stack > 0) || owes(T, s) > 0));
  if (j >= 0) { T.turn = j; return; }
  T.todo = T.street === 3 ? "end" : "street"; T.face = T.seats.filter(s => !s.fold && s.stack > 0).length < 2;
}
// how much a raise to this size really is: whole chips, at least the minimum, at most everything
const fit = (T, to) => { const L = legal(T); to = Math.round(to / T.unit) * T.unit; return to >= L.max ? L.max : Math.max(L.min, to); };
function act(T, a, to) {
  const i = T.turn, s = T.seats[i], L = legal(T); if (!L) throw new Error("nobody is to act");
  if (a === "raise" && !L.raise) a = "call"; if (a === "call" && L.check) a = "check"; if (a === "check" && !L.check) throw new Error("there is a bet to call");
  // the situation is kept with the move, so that a move can be judged and read later
  const e = { s: T.street, i, a, n: 0, to: 0, all: false, pot: reach(T, i, L.call), call: L.call, bet: T.bet, st: s.stack, opp: others(T, s).length, beh: 0 }, n = T.seats.length;
  for (let k = 1; k < n; k++) { const x = T.seats[(i + k) % n]; if (!x.fold && x.stack > 0 && !x.done) e.beh++; }
  if (a === "fold") s.fold = true;
  else if (a === "call") e.n = put(T, s, L.call);
  else if (a === "raise") {
    to = fit(T, to); const by = to - T.bet; if (!T.bet) e.a = "bet"; e.n = put(T, s, to - s.in); T.bet = to;
    // an all-in for less than a full raise lets nobody raise again who had already acted
    if (by >= T.step) { T.step = by; T.raises++; } T.seats.forEach(x => { if (x !== s) x.done = false; });
  } else if (a !== "check") throw new Error("unknown move " + a);
  s.done = true; s.acted = T.raises; e.to = s.in; e.all = a !== "fold" && a !== "check" && !s.stack; T.log.push(e); seek(T, i); return e;
}
// one stage forward when nobody is to act: the next shared card or the end of the hand
function step(T) {
  const t = T.todo; T.todo = ""; if (T.lamp && t && T.board.length >= T.lamp && T.seats.filter(s => !s.fold).length > 1) return dark(T); if (t === "end") return finish(T); if (t !== "street") return T;
  T.street++; const cards = T.run.slice(T.street === 1 ? 0 : T.street + 1, T.street + 2); T.board.push(...cards); T.bet = 0; T.step = T.bb; T.raises = 0;
  T.seats.forEach(s => { s.in = 0; s.done = false; s.acted = -1; }); T.log.push({ s: T.street, i: -1, a: "deal", cards }); seek(T, T.btn); return T;
}
const settle = T => { while (T.todo) step(T); return T; };
// the light goes out before the next card (places.js, lamp): nobody wins, and everybody takes back what they have put in
function dark(T) {
  const e = T.log.find(e => e.a === "ante"); if (e && T.dead) T.seats[e.i].stack += T.dead; T.seats.forEach(s => { s.stack += s.all; s.in = 0; }); T.over = true; T.turn = -1; T.result = { show: false, res: {}, pots: [], net: T.seats.map(() => 0), out: [], dark: 1 }; return T;
}
// main pot and side pots, from what everyone put in
function pots(T) {
  const lv = [...new Set(T.seats.filter(s => !s.fold).map(s => s.all))].sort((a, b) => a - b), out = []; let from = 0;
  for (const l of lv) {
    const size = T.seats.reduce((a, s) => a + Math.max(0, Math.min(s.all, l) - from), 0) + (from ? 0 : T.dead), who = T.seats.map((s, i) => !s.fold && s.all >= l ? i : -1).filter(i => i >= 0), paid = T.seats.filter(s => s.all > from).length;
    from = l; if (!size) continue; const last = out[out.length - 1];
    if (last && last.who.length === who.length) last.size += size; else out.push({ size, who, back: paid === 1 && who.length === 1 && out.length > 0 });
  }
  return out;
}
function finish(T) {
  const live = T.seats.map((s, i) => s.fold ? -1 : i).filter(i => i >= 0), show = live.length > 1, res = {}, score = {}, n = T.seats.length; let list = pots(T);
  if (!show) { // everyone else gave up: the part of the last bet that nobody called goes back
    const w = live[0], s = T.seats[w], top = Math.max(0, ...T.seats.filter(x => x !== s).map(x => x.all)), back = Math.max(0, s.all - top); list = [{ size: pot(T) - back, who: [w], back: false }]; if (back) list.push({ size: back, who: [w], back: true });
  } else if (live.every(i => T.seats[i].cards.length === need(T))) live.forEach(i => { const h = T.seats[i].cards, c = [...h, ...T.board]; score[i] = T.game ? rank4(h.map(x => ID[x]), T.board.map(x => ID[x])) : rank(c.map(x => ID[x])); res[i] = T.game ? best4(h, T.board) : P.best(c); });
  for (const p of list) {
    const best = Math.max(...p.who.map(i => score[i] || 0)); p.win = p.who.filter(i => (score[i] || 0) === best).sort((a, b) => (a - T.btn - 1 + n) % n - (b - T.btn - 1 + n) % n);
    const share = Math.floor(p.size / p.win.length / T.unit) * T.unit; let rest = p.size - share * p.win.length; // the odd chip goes to the first winner after the button
    p.win.forEach(i => { T.seats[i].stack += share + rest; rest = 0; });
  }
  T.over = true; T.turn = -1; T.seats.forEach(s => { s.in = 0; });
  const net = T.seats.map(s => s.pos ? s.stack - s.from : 0), voluntary = new Set(), raised = new Set();
  T.log.forEach(e => { if (e.i < 0 || !e.pot) return; if (!e.s && (e.a === "call" || e.a === "raise")) voluntary.add(e.i); if (!e.s && e.a === "raise") raised.add(e.i); if (e.s && (e.a === "bet" || e.a === "raise")) T.seats[e.i].seen.b++; if (e.s && e.a === "call") T.seats[e.i].seen.c++; });
  T.seats.forEach((s, i) => { if (!s.pos) return; s.seen.n++; if (voluntary.has(i)) s.seen.v++; if (raised.has(i)) s.seen.r++; if (show && !s.fold) s.seen.sd++; });
  T.result = { show, res, pots: list, net, out: [] };
  // what the computer players saw of each person in this hand (bots.js)
  const B = typeof module !== "undefined" && module.exports ? require("./bots.js") : root.Bots; if (B && B.remember) T.result.told = B.remember(T); if (T.seats.some(s => s.ploys)) T.result.plots = sch().after(T); // and what the plans of this hand have done (schemes.js)
  if (T.ko || T.kind === "sng") { // those who lost everything are out; with two at once, the bigger stack at the deal finishes higher
    const gone = T.seats.map((s, i) => i).filter(i => T.seats[i].pos && !T.seats[i].stack).sort((a, b) => T.seats[a].from - T.seats[b].from || (a - T.btn - 1 + n) % n - (b - T.btn - 1 + n) % n); let k = left(T).length;
    gone.forEach(i => { T.seats[i].place = k--; T.result.out.push(i); }); if (left(T).length === 1) { left(T)[0].place = 1; T.end = true; }
  }
  return T;
}
/* Every way the shared cards still to come can fall, or 4,000 drawn boards before the flop. each(score, seats) gets a number for the hand of everybody who is still in.
   Cards that were folded count as unknown, the way anybody at the table would work it out. */
function runs(T, each, rng) {
  const own = need(T), L = T.seats.map((s, i) => s.fold || s.cards.length !== own ? -1 : i).filter(i => i >= 0), board = T.board.map(c => ID[c]), come = 5 - board.length, hole = {}, score = {}, dead = new Set(board); L.forEach(i => { hole[i] = T.seats[i].cards.map(c => ID[c]); hole[i].forEach(c => dead.add(c)); });
  const deck = Array.from({ length: 52 }, (_, i) => i).filter(i => !dead.has(i)), run = more => { const b = [...board, ...more]; L.forEach(i => { score[i] = T.game ? rank4(hole[i], b) : rank([...hole[i], ...b]); }); each(score, L); }; rng = rng || Math.random;
  if (!come) run([]); else if (come === 1) deck.forEach(c => run([c])); else if (come === 2) for (let a = 0; a < deck.length; a++) for (let b = a + 1; b < deck.length; b++) run([deck[a], deck[b]]);
  else for (let k = 0; k < (T.game ? 1500 : 4000); k++) { const d = deck.slice(), x = []; for (let j = 0; j < come; j++) { const i = j + Math.floor(rng() * (d.length - j)); [d[j], d[i]] = [d[i], d[j]]; x.push(d[j]); } run(x); }
}
// how often each seat wins if everybody stays to the end, from 0 to 1, a tie counted as a part. The same cards always give the same numbers
function odds(T) { const sum = T.seats.map(() => 0); let n = 0; runs(T, (score, L) => { const top = Math.max(...L.map(i => score[i])), w = L.filter(i => score[i] === top); w.forEach(i => { sum[i] += 1 / w.length; }); n++; }, P.seeded(11)); return sum.map(x => x / n); }
// cash game: buy back up to the starting stack between two hands
function topUp(T, i, to) { const s = T.seats[i], x = Math.max(0, (to || T.start) - s.stack); s.stack += x; s.bought += x; return x; }

/* ---------- a played hand as a small record, and back ---------- */
const CODE = { fold: "f", check: "k", call: "c", bet: "b", raise: "r" }, WORD = { f: "fold", k: "check", c: "call", b: "raise", r: "raise" };
// who: the seat that keeps the record. Cards that seat never saw are left out unless open is true. th: the seats that think (mind.js). pz: the prizes, where a place counts for more than the chips. rs, fe: with more than one table the chips at the others, and who is afraid to go out (field.js)
function record(T, who, open) {
  const show = T.result && T.result.show;
  return { v: 1, ...(T.game ? { g: T.game } : {}), k: T.kind, bl: [T.sb, T.bb, T.ante], u: T.unit, b: T.btn, y: who, n: T.seats.map(s => s.name), t: T.seats.map(s => s.style), s: T.seats.map(s => s.pos ? s.from : 0), c: T.seats.map((s, i) => s.pos && (open || i === who || (show && !s.fold) || (T.face && !s.fold)) ? s.cards.join("") : ""), m: T.board.join(""),
    a: T.log.filter(e => CODE[e.a]).map(e => [e.i, CODE[e.a], e.to]), w: T.result ? T.result.net : [], ...(T.seats.some(s => s.mind) ? { th: T.seats.map(s => s.mind ? 1 : 0) } : {}), ...(T.bomb ? { bo: T.bomb } : {}), ...(T.prizes && (T.kind === "sng" || T.icm) ? { pz: T.prizes.slice(0, 15) } : {}), ...(T.rest ? { rs: heaps(T.rest), fe: T.seats.map(s => Math.round(100 * (s.fear || 0))) } : {}) };
}
const pairs = s => (String(s || "").match(/../g) || []).filter(P.isCard);
// the chips at the other tables of a big tournament (field.js), smallest first, in at most 12 heaps: [chips of one, how many people]
const heaps = L => { const n = Math.ceil(L.length / 12), out = []; for (let i = 0; i < L.length; i += n) { const a = L.slice(i, i + n); out.push([Math.max(1, Math.round(a.reduce((x, y) => x + y, 0) / a.length)), a.length]); } return out; };
// anything can stand in a record that came from somebody else: this lets only a playable one through
function checkRecord(r) {
  const int = (x, lo, hi) => Number.isInteger(x) && x >= lo && x <= hi, arr = (a, n) => Array.isArray(a) && a.length === n; if (!r || r.v !== 1 || !Array.isArray(r.n)) return null; const n = r.n.length;
  if (n < 2 || n > 6 || !arr(r.s, n) || !arr(r.c, n) || !arr(r.w, n) || !arr(r.bl, 3) || !Array.isArray(r.a) || r.a.length > 200 || !int(r.b, 0, n - 1) || !int(r.y, 0, n - 1)) return null;
  if (!r.s.every(x => int(x, 0, 1e7)) || !r.w.every(x => int(x, -1e7, 1e7)) || !r.bl.every(x => int(x, 0, 1e6)) || r.bl[1] < 1 || r.s.filter(x => x > 0).length < 2 || !r.s[r.b]) return null;
  const c = r.c.map(pairs), m = pairs(r.m), all = [...c.flat(), ...m], own = r.g === "omaha" ? 4 : 2; if (r.g && own === 2 || c.some(x => x.length !== 0 && x.length !== own) || c[r.y].length !== own || m.length > 5 || new Set(all).size !== all.length) return null;
  if (!r.a.every(x => arr(x, 3) && int(x[0], 0, n - 1) && WORD[x[1]] && int(x[2], 0, 1e7))) return null;
  const out = { v: 1, ...(r.g ? { g: r.g } : {}), k: r.k === "sng" ? "sng" : "cash", bl: r.bl.slice(), u: int(r.u, 1, 1000) ? r.u : 1, b: r.b, y: r.y, n: r.n.map(x => String(x).slice(0, 24)), t: r.n.map((_, i) => ["station", "rock", "lag", "tag"].includes((r.t || [])[i]) ? r.t[i] : ""), s: r.s.slice(), c: c.map(x => x.join("")), m: m.join(""), a: r.a.map(x => x.slice()), w: r.w.slice(), ...(Array.isArray(r.th) && r.th.length === n ? { th: r.th.map(x => x ? 1 : 0) } : {}), ...(int(r.bo, 1, 1e6) ? { bo: r.bo } : {}), ...(Array.isArray(r.pz) && r.pz.length > 0 && r.pz.length < 16 && r.pz.every(x => int(x, 0, 100)) ? { pz: r.pz.slice() } : {}), ...(Array.isArray(r.rs) && r.rs.length < 13 && r.rs.every(x => arr(x, 2) && int(x[0], 1, 1e7) && int(x[1], 1, 200)) ? { rs: r.rs.map(x => x.slice()), fe: r.n.map((_, i) => int((r.fe || [])[i], -100, 100) ? r.fe[i] : 0) } : {}) };
  try { const T = replay(out, out.a.length); return T.board.length === m.length ? out : null; } catch (e) { return null; }
}
// the table as it was after the first k moves of a recorded hand
function replay(r, k) {
  const T = create({ kind: "cash", ...(r.g ? { game: r.g } : {}), unit: r.u, sb: r.bl[0], bb: r.bl[1], stack: 0, btn: r.b, seed: 1, seats: r.n.map((name, i) => ({ name, style: r.t[i], you: i === r.y, stack: r.s[i] })) }), m = pairs(r.m); T.ante = r.bl[2]; T.kind = r.k; if (r.pz) { T.prizes = r.pz.slice(); if (r.k !== "sng") T.icm = 1; } if (r.rs) { T.rest = r.rs.flatMap(([c, n]) => Array(n).fill(c)); (r.fe || []).forEach((x, i) => { if (x && T.seats[i]) T.seats[i].fear = x / 100; }); } if (r.th) r.th.forEach((x, i) => { if (x && T.seats[i]) T.seats[i].mind = 1; });
  const run = m.slice(); if (run.length < 5) { const used = new Set([...m, ...r.c.flatMap(pairs)]); for (const c of P.fullDeck()) { if (run.length === 5) break; if (!used.has(c)) run.push(c); } }
  const kind = T.kind; T.kind = "cash"; deal(T, { btn: r.b, cards: r.c.map(pairs), run, ...(r.bo ? { bomb: r.bo } : {}) }); T.kind = kind; T.more = true;
  const go = () => { while (T.todo === "street" && T.board.length < m.length) step(T); };
  for (let j = 0; j < Math.min(k, r.a.length); j++) { go(); const [i, a, to] = r.a[j]; if (T.turn !== i) throw new Error("the moves do not fit"); act(T, WORD[a], to); }
  if (k > r.a.length) { go(); if (T.todo === "end" || T.todo === "street") { T.over = true; T.turn = -1; T.net = r.w; } } else go(); T.moves = r.a.length; return T;
}

/* ---------- what a seat can know ---------- */
// the story before the flop, up to log entry k
function story(T, k) {
  const L = T.log, end = k == null ? L.length : k, o = { raises: 0, limp: [], opener: -1, last: -1, call: [], to: T.bb, who: [] };
  for (let j = 0; j < end; j++) { const e = L[j]; if (e.s) break; if (e.a === "raise") { o.raises++; if (o.opener < 0) o.opener = e.i; o.last = e.i; o.call = []; o.to = e.to; o.who.push(e.i); } else if (e.a === "call") (o.raises ? o.call : o.limp).push(e.i); }
  return o;
}
// does seat i act last on the later streets, among those still in?
const lastToAct = (T, i) => { const n = T.seats.length, d = j => (j - T.btn - 1 + n) % n; return T.seats.every((s, j) => s.fold || j === i || d(j) < d(i)); };

const Table = { need, ID, CARD, POP, STR, rank, rank4, best4, THREE, LEVELS, POS, rand, mix, create, deal, legal, fit, act, step, settle, pots, pot, runs, odds, reach, left, blinds, after, topUp, record, checkRecord, replay, pairs, story, lastToAct };
if (typeof module !== "undefined" && module.exports) module.exports = Table; else root.Table = Table;
})(typeof self !== "undefined" ? self : this);
