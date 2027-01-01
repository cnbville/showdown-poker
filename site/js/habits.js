/* What your decisions say about you. Every decision that the coach did not like belongs to one habit, and every habit has a price: the big blinds that it gives away.
   Here are the habits, the short facts that are kept of a decision, and the sums over days. Nothing is drawn or saved here, so it also runs in Node. The pages and the keeping are in dossier.js. */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, Tb = node ? require("./table.js") : root.Table, Co = node ? require("./coach.js") : root.Coach, Po = node ? require("./poker.js") : root.Poker;

/* ---------- the facts of a decision ---------- */
/* A list, so that thousands of them stay small: [k: moves before it, s: street, a: what you did, b: what the coach would have done, c: what it gave away, in tenths of a big blind, g: grade,
   h: your hand after the flop as the coach counts it (0 nothing, 1 a draw, 2 a small pair, 3 a good pair, 4 more), foes: how many were still in, who: how the one plays who bet last, f: the price of a call in percent of the pot,
   z: your size against the coach's size (-1 less, 1 more), t: seconds you took, v: raises before it on this street, fl: 1 a short stack, 2 the last seat to act, 4 the price is an average (PRICE), p: the seat, x: the circumstance, both explained at WHEN] */
const ACT = ["fold", "check", "call", "bet", "raise"], GRADE = ["best", "ok", "mistake"], WHO = ["", "station", "rock", "lag", "tag", "mind"], KEYS = ["k", "s", "a", "b", "c", "g", "h", "foes", "who", "f", "z", "t", "v", "fl", "p", "x"];
const MOST = 30; // one decision counts at most 30 big blinds, or a single evening would hide everything else
const pack = f => KEYS.map(k => k === "a" || k === "b" ? ACT.indexOf(f[k]) : k === "g" ? GRADE.indexOf(f[k]) : k === "who" ? Math.max(0, WHO.indexOf(f[k])) : k === "c" ? Math.round(f[k] * 10) : f[k]);
const open = a => { const f = {}; KEYS.forEach((k, i) => { const x = a[i]; f[k] = k === "a" || k === "b" ? ACT[x] : k === "g" ? GRADE[x] : k === "who" ? WHO[x] : k === "c" ? x / 10 : x; }); return f; };
// T: the table at your turn, before the move. m: what Coach.judge said about the move. o: { secs: how long you took, known: can you see how the others play, x: the circumstance }
function facts(T, me, m, { secs, known, x } = {}) {
  const L = Tb.legal(T) || {}, pot = Tb.pot(T), late = T.log.filter(e => e.s === T.street && (e.a === "bet" || e.a === "raise")), last = late.length ? late[late.length - 1].i : -1, foes = T.seats.map((s, i) => i).filter(i => i !== me && T.seats[i].pos && !T.seats[i].fold), one = last >= 0 && last !== me ? last : foes.length === 1 ? foes[0] : -1, s = T.seats[me];
  const see = !!known, o = T.street ? Co.advise(T, me, see) : null, bets = x => x === "bet" || x === "raise", eff = Math.min(s.stack + s.in, Math.max(0, ...foes.map(i => T.seats[i].stack + T.seats[i].in))) / T.bb;
  const f = { k: m.k, s: T.street, a: m.a, b: m.b, c: Math.max(0, m.c || 0), g: m.g, h: o ? o.c : 0, foes: foes.length, who: one >= 0 && see ? T.seats[one].mind ? "mind" : T.seats[one].style || "" : "", f: L.call ? Math.max(1, Math.min(999, Math.round(L.call / Math.max(1, pot) * 100))) : 0,
    z: bets(m.a) && bets(m.b) && m.bt && m.g !== "best" ? Math.sign(m.to - m.bt) : 0, t: Math.max(0, Math.min(99, Math.round(secs || 0))), v: late.length, fl: (eff <= 13 ? 1 : 0) + (foes.length && Tb.lastToAct(T, me) ? 2 : 0), p: { CO: 1, BTN: 1, SB: 2, BB: 3 }[s.pos] || 0, x: x || 0 };
  if (m.g === "mistake" && m.c == null) { f.c = average(f, s.pos, Po.codeOf(s.cards)); f.fl += 4; } return f;
}
// a decision was expensive when the coach calls it a mistake, or when it gave away more than a quarter of a big blind
const dear = f => f.g === "mistake" || f.g === "ok" && f.c >= .25;

/* ---------- the habits ---------- */
/* id: what the file hangs on, so it never changes. at: did this choice come up? did: did you take the expensive way? Every expensive decision belongs to exactly one habit (tools/test-habits.js).
   name: the habit. good: what you do once it is gone. why: what it costs you and why. look: what to do at the table. more: the lesson behind it, drill: where to practice it.
   usual: what one slip costs on average in big blinds, for somebody who plays by the beginner courses. The first slips of a habit are weighed with it, so that one big pot does not decide what you should work on */
const pre = f => !f.s, post = f => !!f.s, bets = x => x === "bet" || x === "raise", free = f => !f.f, short = f => pre(f) && (f.fl & 1);
const LIST = [
  /* before the flop */
  { id: "wide", part: 0, at: f => pre(f) && !short(f) && !f.v && f.b === "fold", did: f => f.a !== "fold",
    name: "You join with hands that are too weak", good: "You leave weak hands alone", more: "pre-opening-raise", drill: "drill-preflop", usual: .4,
    why: "A weak hand is cheap to play now and expensive later. It often makes a small pair, and small pairs pay off bigger ones.",
    look: "Before you put chips in, look at your seat. The earlier you have to act, the stronger the hand has to be. If you have to talk yourself into it, fold." },
  { id: "follow", part: 0, at: f => pre(f) && !short(f) && f.v === 1 && f.b === "fold", did: f => f.a !== "fold",
    name: "You pay a raise with hands that are too weak", good: "You fold weak hands when somebody raises", more: "pre-facing-a-raise", drill: "drill-spots", usual: 1.1,
    why: "Whoever raises has a good hand more often than not. You pay to see three cards, and they have to help you a lot.",
    look: "When somebody raises before the flop, think of the hands they raise with. If yours loses to most of them, fold." },
  { id: "again", part: 0, at: f => pre(f) && !short(f) && f.v > 1 && f.b === "fold", did: f => f.a !== "fold",
    name: "You stay in when the raising goes on", good: "You let go when your raise is raised", more: "pre-facing-a-3-bet", drill: "hard-bigpot", usual: 6,
    why: "A second raise nearly always means a very strong hand. The chips that you have put in already are no reason to put in more.",
    look: "When somebody raises your raise, act as if the hand starts now. Only your best hands go on." },
  { id: "miss", part: 0, at: f => pre(f) && !short(f) && !f.v && f.b !== "fold", did: f => f.a === "fold",
    name: "You throw away hands that are worth a raise", good: "You raise the hands that earn it", more: "pre-late-seats", drill: "drill-preflop", usual: 1.3,
    why: "When everybody has folded to you, a raise often wins the blinds at once. A fold wins nothing, and the blinds come around to you anyway.",
    look: "If nobody has put in chips before you and you sit late, look twice before you fold." },
  { id: "guard", part: 0, at: f => pre(f) && !short(f) && f.v > 0 && f.b !== "fold", did: f => f.a === "fold",
    name: "You give up against a raise too easily", good: "You do not let a raise push you out", more: "pre-big-blind", drill: "drill-spots", usual: 1.6,
    why: "Sometimes you have chips in the pot already, or a hand that does well against the hands they raise. If you fold it every time, their raise costs them nothing.",
    look: "When somebody raises, count what the call really costs you. In the big blind a part of it is paid already." },
  { id: "limp", part: 0, at: f => pre(f) && !short(f) && !f.v && bets(f.b), did: f => f.a === "call" || f.a === "check",
    name: "You only call where a raise is better", good: "You raise or fold when you are the first", more: "pre-opening-raise", drill: "drill-preflop", usual: .6,
    why: "A call lets everybody in cheaply. Then four people see the flop, and your good hand wins less often.",
    look: "If you are the first to put in chips, there are two good moves: raise or fold." },
  { id: "flat", part: 0, at: f => pre(f) && !short(f) && f.v > 0 && bets(f.b), did: f => f.a === "call" || f.a === "check",
    name: "You only call with hands that want to raise again", good: "You raise again with your best hands", more: "pre-facing-a-raise", drill: "hard-bigpot", usual: 1.6,
    why: "Your best hands earn the most while the others still like theirs. A call hides your hand, but the pot stays small.",
    look: "When somebody raises and you hold one of the few best hands, raise to about three times as much." },
  { id: "eager", part: 0, at: f => pre(f) && !short(f) && (f.b === "call" || f.b === "check"), did: f => bets(f.a),
    name: "You raise hands that want a cheap flop", good: "You see cheap flops with the hands that need them", more: "pre-big-blind", drill: "drill-spots", usual: .6,
    why: "Some hands are good only when the flop helps them. After your raise the better hands stay and the worse ones leave.",
    look: "Before you raise, ask who will call. If only better hands do, take the cheap way." },
  { id: "first", part: 0, at: f => pre(f) && !short(f) && bets(f.b), did: f => bets(f.a),
    name: "Your raises before the flop have the wrong size", good: "Your raises before the flop have a good size", more: "pre-opening-raise", drill: "drill-preflop", usual: .3,
    why: "When a raise is too small, everybody stays in at a good price. When it is too big, only better hands stay.",
    look: "First in: about 2.5 big blinds. After somebody's raise: about three times as much as that raise." },
  { id: "wait", part: 0, at: f => short(f) && f.b !== "fold", did: f => f.a === "fold" || bets(f.b) && !bets(f.a),
    name: "With few chips left you wait too long", good: "With few chips left you act in time", more: "tour-push-or-fold", drill: "circuit", usual: 1,
    why: "The blinds eat a small stack. When you go all-in at last, you have too few chips to make anybody fold.",
    look: "Below about 12 big blinds there are two good moves before the flop: all-in or fold." },
  { id: "jump", part: 0, at: f => short(f), did: f => f.a !== "fold" && !(bets(f.b) && !bets(f.a)),
    name: "With few chips left you go in with too little", good: "With few chips left you pick your moment", more: "tour-push-or-fold", drill: "circuit", usual: .7,
    why: "An all-in that gets called can end your game. Some hands win too rarely for that.",
    look: "Count the players who still act after you. The more there are, the better your hand has to be." },
  /* after the flop, and nobody has bet */
  { id: "slow", part: 1, at: f => post(f) && free(f) && bets(f.b) && f.h > 2, did: f => f.a === "check",
    name: "You check good hands instead of betting them", good: "You bet your good hands", more: "post-value-bets", drill: "hard-onepair", usual: 5.4,
    why: "A good hand earns the most while the others have something too. A check gives them the next card for free, and the pot stays small.",
    look: "With a good pair or more, ask which worse hands would pay you. If you find some, bet." },
  { id: "shy", part: 1, at: f => post(f) && free(f) && bets(f.b) && f.h < 3, did: f => f.a === "check",
    name: "You leave pots alone that nobody wants", good: "You take the pots that nobody wants", more: "post-continuation-bet", drill: "hard-missed", usual: 2,
    why: "Most hands miss the flop, and that is true for the others as well. When nobody wants the pot, the first bet often wins it.",
    look: "When you have nothing and nobody bets, ask how often they fold. For a bet of half the pot, one time in three is enough." },
  { id: "bluff", part: 1, at: f => post(f) && free(f) && f.b === "check" && f.h < 2, did: f => bets(f.a),
    name: "You bluff when they will not fold", good: "You bluff only where it can work", more: "read-bluffs", drill: "hard-missed", usual: 2.2,
    why: "A bluff earns something only when they fold. Against people who like to call, or against two at once, it mostly costs you chips.",
    look: "Before you bluff, name two better hands that would fold. If you find none, check." },
  { id: "thin", part: 1, at: f => post(f) && free(f) && f.b === "check" && f.h > 1, did: f => bets(f.a),
    name: "You bet when only better hands pay", good: "You check when a bet earns nothing", more: "post-planning-streets", drill: "hard-onepair", usual: 1.7,
    why: "With a middling hand, a bet makes the worse hands fold and the better ones stay. You win little with it and lose a lot.",
    look: "Before you bet a pair, name two worse hands that would call. If you find none, check." },
  { id: "small", part: 1, at: f => post(f) && bets(f.b), did: f => bets(f.a) && f.z < 0,
    name: "Your bets are too small", good: "Your bets ask for enough", more: "read-bet-sizes", drill: "hard-second", usual: 3,
    why: "A small bet makes nobody fold, and it earns little from hands that would have paid more.",
    look: "Say the size of the pot to yourself before you bet. Half of it is a normal bet, and more when many draws are possible." },
  { id: "big", part: 1, at: f => post(f) && bets(f.b), did: f => bets(f.a) && f.z >= 0,
    name: "Your bets are too big", good: "Your bets ask for no more than they need", more: "read-bet-sizes", drill: "hard-second", usual: 2.5,
    why: "When you bet too much, only better hands call. A smaller bet makes the same hands fold, and it costs less when they do not.",
    look: "Say the size of the pot to yourself before you bet. More than the whole pot needs a special reason." },
  /* after the flop, and somebody has bet */
  { id: "pay", part: 2, at: f => f.s === 3 && !free(f) && f.b === "fold", did: f => f.a === "call",
    name: "You pay the last bet too often", good: "You let go when the last bet says you are beaten", more: "pro-bluff-catching", drill: "hard-bigbet", usual: 12,
    why: "All the cards are out, so you win only if they bluff or bet a worse hand. The last bet is often the biggest one, so a wrong call here is expensive.",
    look: "When the last card is out and somebody bets, name the worse hands that bet like this. If you find none, fold." },
  { id: "peek", part: 2, at: f => (f.s === 1 || f.s === 2) && !free(f) && f.b === "fold" && f.h !== 1, did: f => f.a === "call",
    name: "You pay to see one more card with too little", good: "You fold early when the cards do not help you", more: "post-facing-a-bet", drill: "hard-flopbet", usual: 6.3,
    why: "The next card rarely helps a weak hand. And after it comes the next bet, a bigger one.",
    look: "When somebody bets and you have little, count the cards that would help you. Fewer than eight are rarely enough." },
  { id: "chase", part: 2, at: f => (f.s === 1 || f.s === 2) && !free(f) && f.b === "fold" && f.h === 1, did: f => f.a === "call",
    name: "You pay too much for a draw", good: "You pay for a draw only at a good price", more: "odds-pot-odds", drill: "drill-odds", usual: 8,
    why: "A draw gets there less often than it feels: a flush draw about one time in five with the next card. After a big bet you pay more for it than it wins back.",
    look: "Count the cards that help you, times two. That is your chance in percent. Then compare it with the price of the call." },
  { id: "scared", part: 2, at: f => post(f) && !free(f) && f.b !== "fold" && f.h !== 1, did: f => f.a === "fold",
    name: "You fold hands that are good enough to call", good: "You stay in when your hand is good enough", more: "post-facing-a-bet", drill: "hard-flopbet", usual: 6.4,
    why: "Not every bet means a better hand. If you fold each time somebody bets, anybody can take the pot from you with nothing.",
    look: "When somebody bets, work out the price first. For a bet of half the pot you have to win only one time in four." },
  { id: "drop", part: 2, at: f => post(f) && !free(f) && f.b !== "fold" && f.h === 1, did: f => f.a === "fold",
    name: "You give up draws that have a good price", good: "You keep the draws that have a good price", more: "post-draws", drill: "drill-odds", usual: 4,
    why: "A draw does not get there often. But when it does, it wins a big pot, and at a good price that is worth it.",
    look: "Count the cards that help you, times two. If that comes close to the price of the call, stay in." },
  { id: "only", part: 2, at: f => post(f) && !free(f) && bets(f.b), did: f => f.a === "call",
    name: "You only call with hands that want a raise", good: "You raise when you have the best of it", more: "adv-check-raise", drill: "hard-raised", usual: 6.8,
    why: "With a very strong hand the chips should go in while the others still like their cards. After a call, the next card can scare them away.",
    look: "When somebody bets and you have two pair or more, think of a raise first and of a call second." },
  { id: "force", part: 2, at: f => post(f) && !free(f) && !bets(f.b), did: f => bets(f.a),
    name: "You raise where a call is enough", good: "You call when a call is enough", more: "post-facing-a-bet", drill: "hard-raised", usual: 9,
    why: "A raise makes the worse hands fold and the better ones stay. A call keeps the worse hands in, and it costs less when you are beaten.",
    look: "Before you raise a bet, name two worse hands that would pay. If you find none, call or fold." }
];
const BY = Object.fromEntries(LIST.map(h => [h.id, h])), ids = LIST.map(h => h.id);
/* What a wrong move before the flop costs where the coach names no price: with few chips, after a second raise, with the best hands against a raise, and the first raise at a table for two or where prizes are near. Averages in big blinds: such moves were played out many thousands of times beside
   the move of the coach, with the same cards, and everybody played on by habit (tools/slip-prices.js). By what you did, sometimes by seat, and by kind of hand: the best five, big pairs and good aces, smaller pairs, AT and two big cards,
   suited cards that go together and small suited aces, what is just good enough for a late seat, weak, poor and hopeless. 0: it cost nothing that could be measured. V goes up when the numbers change */
const V = 1, TOP = ["AA", "KK", "QQ", "AKs", "AKo"], kind = code => { if (TOP.includes(code)) return 0; const n = Co.sortOf(code); return n === 0 ? 1 : n < 3 ? 2 : n === 3 || n === 8 ? 3 : n < 8 ? 4 : n < 11 ? 5 : n - 5; };
const PRICE = {
  wide: { raise: { UTG: [0, 0, 0, 0, 0, 0, .5, .9, 1.2], HJ: [0, 0, 0, 0, 0, 0, .3, .7, .9], CO: [0, 0, 0, 0, 0, 0, .3, .3, .6], BTN: [0, 0, 0, 0, 0, 0, 0, .2, .3], rest: 0 },
    call: { UTG: [0, 0, 0, 0, 0, 0, .4, .7, .7], HJ: [0, 0, 0, 0, 0, 0, .2, .4, .6], CO: [0, 0, 0, 0, 0, 0, .1, .4, .5], BTN: [0, 0, 0, 0, 0, 0, 0, .2, .3], rest: .2 } },
  miss: { fold: [5.7, 2.1, .8, 1.5, .9, .5, .8, .8, .8] }, limp: { call: [0, .8, .2, .7, .4, .5, .3, .3, .8], check: [4.4, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7] }, first: { big: [0, .5, 1, .3, .8, .3, .2, 0, .2], raise: [3.5, .8, 0, 0, 0, 0, 0, 0, 0] },
  follow: { call: [0, 0, 0, 0, 0, 0, 0, 1, 1], raise: 0 }, guard: { fold: [11, 2.7, 2.7, 2.7, 2.7, 2.7, 2.7, 2.7, 2.7] }, eager: { raise: [0, 3.8, 0, 0, 0, 0, 0, 0, 0] }, again: { call: 6.3, raise: [10, 13, 10, 14, 14, 17, 16, 18, 19] },
  wait: { fold: [2.9, 2, 1.1, 1.3, .9, 1.3, 1.1, 1.1, 1.1], call: .4, check: 1 },
  jump: { raise: { UTG: [0, 0, 0, 0, 0, 0, .5, .7, 1.1], HJ: [0, 0, 0, 0, 0, 0, .2, .4, .9], CO: [0, 0, 0, 0, 0, 0, .1, .3, .5], BB: [0, 0, 0, 0, 0, 0, 0, 0, .2], rest: 0 }, call: { UTG: [0, 0, 0, 0, 0, 0, .6, .7, .8], HJ: [0, 0, 0, 0, 0, 0, .5, .4, .7], CO: [0, 0, 0, 0, 0, 0, .3, .4, .5], SB: 0, rest: .2 } }
};
function average(f, pos, code) { const id = (LIST.find(h => h.at(f) && h.did(f)) || {}).id, p = PRICE[id]; if (!p) return 0; let x = p[f.a === "raise" || f.a === "bet" ? f.z > 0 && p.big ? "big" : "raise" : f.a] || 0; if (x && !Array.isArray(x) && typeof x === "object") x = x[pos] || x.rest || 0; return Array.isArray(x) ? x[kind(code)] : x; }
// the choices that came up in a decision: [{ id, bad: did you take the expensive way? }]
const read = f => { const d = dear(f); return LIST.filter(h => h.at(f)).map(h => ({ id: h.id, bad: d && h.did(f) })); };
const slip = f => dear(f) ? (LIST.find(h => h.at(f) && h.did(f)) || {}).id || "" : "";

/* ---------- sums ---------- */
/* One day of play, or many of them put together. n: hands, d: decisions, c: what they gave away, q: the squares of that, which tell how far it can jump by chance.
   h: by habit [how often the choice came up, how often you took the expensive way, what that gave away, the squares]. w: the same by circumstance [decisions, given away, the squares], see WHEN */
const none = () => ({ n: 0, d: 0, c: 0, q: 0, h: {}, w: {} }), one = x => Math.round(x * 10) / 10;
/* Circumstances that can cost more than a habit does. key: the decisions in it, not: the ones to compare with. Only decisions after the flop count here, because before it most hands are thrown away without a thought.
   x of a decision: 1 it comes soon after a big loss, 2 late in a long sitting. p: where you sit, 0 early, 1 late, 2 small blind, 3 big blind */
const WHEN = [
  { id: "sore", is: f => !!(f.x & 1) }, { id: "tired", is: f => !!(f.x & 2) }, { id: "quick", is: f => f.t > 0 && f.t < 3, not: f => f.t >= 3 },
  { id: "station", is: f => f.who === "station" }, { id: "rock", is: f => f.who === "rock" }, { id: "lag", is: f => f.who === "lag" }, { id: "tag", is: f => f.who === "tag" }, { id: "mind", is: f => f.who === "mind" }, { id: "crowd", is: f => f.foes > 1 }
];
const put = (o, k, v) => { const a = o[k] = o[k] || v.map(() => 0); v.forEach((x, i) => { a[i] = one(a[i] + x); }); };
/* The decisions of one hand, added to a day. The squares are those of a whole hand: one wrong turn often leads to the next and dearer one, so the decisions of a hand say less than as many from different hands */
function add(day, list) {
  const H = {}, W = {}, w_ = (k, c) => put(W, k, [1, c]); let sum = 0; for (const f of list) {
    const c = dear(f) ? Math.min(MOST, f.c) : 0; sum += c; for (const { id, bad } of read(f)) put(H, id, bad ? [1, 1, c] : [1, 0, 0]);
    if (f.s) { w_("all", c); for (const w of WHEN) if (w.is(f)) w_(w.id, c); else if (w.not && w.not(f)) w_(w.id + "-", c); }
  } day.n++; day.d += list.length; day.c = one(day.c + sum); day.q = one(day.q + sum * sum); for (const k in H) put(day.h, k, [...H[k], H[k][2] * H[k][2]]); for (const k in W) put(day.w, k, [...W[k], W[k][1] * W[k][1]]); return day;
}
const total = days => days.reduce((a, d) => { for (const k of ["n", "d", "c", "q"]) a[k] = one(a[k] + (d[k] || 0)); for (const o of ["h", "w"]) for (const k in d[o] || {}) put(a[o], k, d[o][k]); return a; }, none());
// what all decisions, or one habit, give away in 100 hands, and how far that number can be off by chance
const rate = (s, id) => { const a = id ? s.h[id] || [0, 0, 0, 0] : [s.d, 0, s.c, s.q]; return s.n ? { v: a[2] / s.n * 100, se: Math.sqrt(a[3]) / s.n * 100 } : { v: 0, se: 0 }; };
/* Is it less than before? "less" and "more" are said only when chance alone makes such a difference in about 1 of 12 cases, "maybe" in about 1 of 4 (tools/test-habits.js, months). few: too few hands on one side */
const FEW = 80;
function compare(now, was, id) {
  if (now.n < FEW || was.n < FEW) return { word: "few", now: rate(now, id), was: rate(was, id) }; const a = rate(now, id), b = rate(was, id), d = a.v - b.v, z = d / (Math.sqrt(a.se * a.se + b.se * b.se) || 1);
  return { word: z < -2 ? "less" : z > 2 ? "more" : z < -1.25 ? "maybe less" : z > 1.25 ? "maybe more" : "same", now: a, was: b, d };
}
/* What to work on next: the habits by what they cost in 100 hands, dearest first. The price of a slip is the average of your own and three usual ones, so that one big pot does not decide it.
   Needs at least two slips. least: what a habit has to cost before it is worth a word */
const LEAST = 1.5, SLIPS = 2;
function rank(s) {
  return !s.n ? [] : LIST.map(h => { const [n, x, c] = s.h[h.id] || [0, 0, 0]; return { id: h.id, n, x, c, v: x ? x / s.n * 100 * ((c + 3 * h.usual) / (x + 3)) : 0 }; }).filter(r => r.x >= SLIPS && r.v >= LEAST).sort((a, b) => b.v - a.v);
}
// what you do well: a choice that costs others a lot, came up often enough, and went right nearly every time
const well = s => LIST.map(h => { const [n, x, c] = s.h[h.id] || [0, 0, 0]; return { id: h.id, n, x, c, v: (n - x) / n * h.usual * Math.sqrt(n) }; }).filter(r => r.n >= 10 && r.x / r.n <= .1 && rate(s, r.id).v < LEAST).sort((a, b) => b.v - a.v).filter((r, i, L) => r.id !== "big" || !L.some(x => x.id === "small"));
// the circumstances in which a decision clearly costs more than otherwise: [{ id, n, v: per decision in it, o: per decision otherwise }]
function when(s) {
  const all = s.w.all; if (!all) return []; return WHEN.map(w => {
    const a = s.w[w.id], b = w.not ? s.w[w.id + "-"] : a && [all[0] - a[0], all[1] - a[1], all[2] - a[2]]; if (!a || !b || a[0] < 25 || b[0] < 25) return null;
    const v = a[1] / a[0], o = b[1] / b[0], se = Math.sqrt(a[2]) / a[0], so = Math.sqrt(Math.max(0, b[2])) / b[0]; return { id: w.id, n: a[0], v, o, z: (v - o) / (Math.sqrt(se * se + so * so) || 1) };
  }).filter(x => x && x.z > 1.85 && x.v > 1.4 * x.o && x.v - x.o > .3).sort((a, b) => b.z - a.z);
}

/* ---------- the first raise before the flop, and what the others do with it ---------- */
/* r: the record of a hand. What comes out: { me: did the keeper of the record raise, stay: how many of the others did anything but fold when it was their turn, all: did somebody put in all their chips while whoever had raised was still in, to: the raise in big blinds }.
   null where nobody raised before the flop, and where the answer says something else: with two at the table, with 4 cards, and when the raise was for all the chips */
function answers(r) {
  if (!r || r.g || r.s.filter(x => x > 0).length < 3) return null; const L = Tb.replay(r, r.a.length).log, j = L.findIndex(e => e.s || e.a === "raise"), e = L[j]; if (!e || e.s || e.all) return null;
  const said = {}; let gone = false, all = false; for (const x of L.slice(j + 1)) { if (x.i < 0) continue; if (x.i === e.i) gone = gone || x.a === "fold"; else if (!x.s && said[x.i] === undefined) said[x.i] = x.a === "fold" ? 0 : 1; if (x.all && !gone) all = true; }
  return { me: e.i === r.y, stay: Object.values(said).reduce((a, b) => a + b, 0), all, to: e.to / r.bl[1] };
}
// many of them: n raises, after none of them somebody stayed, after one exactly one, after more at least two; all: how many of these hands ended with somebody all in, to: their sizes added up
const raised = () => ({ n: 0, none: 0, one: 0, more: 0, all: 0, to: 0 }), answer = (s, x) => { s.n++; s[x.stay ? x.stay > 1 ? "more" : "one" : "none"]++; if (x.all) s.all++; s.to += x.to; return s; };
/* Do the others fold to you more often than to each other? few: fewer than TELL raises of yours or theirs, so nobody can say. same: chance alone could make such a difference. Otherwise more or less, and between two equal ones that is said about 1 time in 100 */
const TELL = 30;
function folds(you, they) {
  if (you.n < TELL || they.n < TELL) return "few"; const p = (you.none + they.none) / (you.n + they.n), z = (you.none / you.n - they.none / they.n) / (Math.sqrt(p * (1 - p) * (1 / you.n + 1 / they.n)) || 1); return z > 2.6 ? "more" : z < -2.6 ? "less" : "same";
}

const Habits = { V, PRICE, kind, LIST, BY, ids, MOST, KEYS, FEW, LEAST, WHEN, facts, pack, open, dear, read, slip, none, add, total, rate, compare, rank, well, when, answers, raised, answer, folds, TELL };
if (node) module.exports = Habits; else root.Habits = Habits;
})(typeof window !== "undefined" ? window : globalThis);
