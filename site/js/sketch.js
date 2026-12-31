/* The Sketchbook: 36 sheets of paper, and on every one the hands of somebody else. While people play, their hands do something, and you find out when they do it: with nothing, with a good hand, in a big pot, or whenever they like. Then you use it, in 4 hands that count.
   pencil.js is the page, tales/sketchbook.js has the words and the people, content/sketch-hands.js the 4 hands of every sheet (tools/sketch.js looks for them).
   A gesture comes from the cards of the one who makes it, after the move is made, and no move depends on it. Nobody at the table knows more about it than you.
   Rules only, no drawing, so it also runs in Node */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, P = node ? require("./poker.js") : root.Poker, Tb = node ? require("./table.js") : root.Table, B = node ? require("./bots.js") : root.Bots, Sch = node ? require("./schemes.js") : root.Schemes, ID = Tb.ID, me = 0;
let W = null, HANDS = {}; const words = x => x ? (W = x) : W, spots = x => x ? (HANDS = x) : HANDS;
// where it is kept: with the tapes (store.js), by these numbers. STACK: so many chips everybody has before every hand. MORE: so many hands come on top after a wrong answer, TRIES: after so many of them the sheet is shown. USE: the hands that count, and so many of them have to be right. CLEAN: played like the coach, in percent
const BASE = 210, END = 247, STACK = 200, MORE = 5, TRIES = 3, USE = 4, NEED = 3, CLEAN = 80, ROW = 6, BIG = 20;
const all = () => W ? W.sheets : [], byN = n => all()[n - 1] || null, key = n => n === "end" ? END : BASE + n, at = (S, n) => S[key(n)] || null, done = (S, n) => !!(at(S, n) || {}).ok, row = n => Math.ceil(n / ROW), inRow = k => all().map((t, i) => i + 1).filter(n => row(n) === k), count = S => all().filter((t, i) => done(S, i + 1)).length, marks = p => p && p.g ? p.g.filter(Boolean).length : 0;
// the story goes on from sheet to sheet, but somebody who is stuck can turn one page more: the next 2 are open
const next = S => { for (let n = 1; n <= all().length; n++) if (!done(S, n)) return n; return 0; }, shut = (S, n) => !!byN(n).last && all().some((t, i) => i + 1 !== n && !done(S, i + 1)) || !!byN(n).last && !done(S, "end") && !(at(S, "end") || {}).q, open = (S, n) => n === "end" ? all().length > 0 && all().every((t, i) => t.last || done(S, i + 1)) : n >= 1 && n <= all().length && (done(S, n) || !shut(S, n) && all().slice(0, n - 1).filter((t, i) => !done(S, i + 1)).length < 2);

/* ---------- when somebody does it ---------- */
/* c: what somebody holds at that moment, 0 nothing, 1 something, 2 a good hand: before the flop one of the best 10 of 100, after it the highest pair or better. d: one more card makes a flush or a straight.
   l: the answer in words, on: is it the case?, no and yes: what somebody hears who has said it and was wrong (no: they did it, and it was not so. yes: it was so, and they did not do it) */
const GOOD = .1, SOME = .42, level = g => g > 2 ? 2 : g === 2 ? 1 : 0, ofCode = c => B.TOP[c] < GOOD ? 2 : B.TOP[c] < SOME ? 1 : 0;
const did = (x, n) => `${n} did it with ${x.w}`, held = (x, n) => `${n} had ${x.w} and did not do it`;
const WHEN = {
  air: { l: "When {he} has nothing", on: x => x.c === 0, no: did, yes: held, cards: 1 },
  good: { l: "When {he} has a good hand", on: x => x.c === 2, no: did, yes: held, cards: 1 },
  some: { l: "When {he} has something, but nothing good", on: x => x.c === 1, no: did, yes: held, cards: 1 },
  calm: { l: "Nearly always. It stops when {he} has a good hand", on: x => x.c < 2, no: did, yes: held, cards: 1 },
  draw: { l: "When {he} needs one more card", on: x => !!x.d, no: (x, n) => `${n} did it with ${x.w}, and there was no card to wait for`, yes: (x, n) => `one card was missing for a flush or a straight, and ${n} did not do it`, cards: 1 },
  flip: { l: "First with nothing, and later with a good hand", on: (x, d) => x.h < d.turn ? x.c === 0 : x.c === 2, no: did, yes: held, cards: 1 },
  eye: { l: "When {who} has a good hand", on: x => x.x === 2, no: (x, n, w) => `${n} did it, and ${w} only had ${x.xw}`, yes: (x, n, w) => `${w} had ${x.xw}, and ${n} did not do it`, cards: 1 },
  pot: { l: `When there are ${BIG} chips or more in the pot`, on: x => x.p >= BIG, no: (x, n) => `${n} did it, and there were only ${x.p} chips in the pot`, yes: (x, n) => `there were ${x.p} chips in the pot, and ${n} did not do it` },
  late: { l: "When the 4th or the 5th card is there", on: x => x.s > 1, no: (x, n) => `${n} did it before the 4th card was there`, yes: (x, n) => `the ${x.s > 2 ? "5th" : "4th"} card was there, and ${n} did not do it` },
  act: { l: "When {he} bets or raises, and not when {he} calls", on: x => !!x.a, no: (x, n) => `${n} did it, and it was only a call`, yes: (x, n) => `${n} ${x.s ? "bet or raised" : "raised"} and did not do it` },
  me: { l: "When you are still in the hand", on: x => !!x.me, no: (x, n) => `${n} did it, and you had let go long before`, yes: (x, n) => `you were still there, and ${n} did not do it` },
  lost: { l: "When {he} has lost chips in the hand before", on: x => !!x.lo, no: (x, n) => `${n} did it, and had not lost anything in the hand before`, yes: (x, n) => `${n} had just lost chips and did not do it` },
  won: { l: "When {he} has won the hand before", on: x => !!x.wo, no: (x, n) => `${n} did it, and had not won the hand before`, yes: (x, n) => `${n} had just won and did not do it` },
  here: { l: "When Sebald is at the table", on: x => !!x.he, no: (x, n) => `${n} did it, and Sebald was not even in the room`, yes: (x, n) => `Sebald was at the table, and ${n} did not do it` },
  away: { l: "When Sebald is not at the table", on: x => !x.he, no: (x, n) => `${n} did it, and Sebald was at the table`, yes: (x, n) => `Sebald was not in the room, and ${n} did not do it` },
  train: { l: "When a train goes over the arches", on: x => !!x.tr, no: (x, n) => `${n} did it, and there was no train`, yes: (x, n) => `a train went over the arches, and ${n} did not do it` },
  last: { l: "When {he} is the last to speak after the flop", on: x => x.s > 0 && !!x.la, no: (x, n) => x.s ? `${n} did it, and somebody else was still to speak` : `${n} did it before the flop was there`, yes: (x, n) => `${n} was the last to speak and did not do it` },
  many: { l: "When 2 or more people are still against {him}", on: x => x.in.length + x.me > 1, no: (x, n) => `${n} did it, and only one person was still there`, yes: (x, n) => `${x.in.length + x.me} people were still there, and ${n} did not do it` },
  with: { l: "When {who} is still in the hand", on: (x, d) => x.in.includes(d.who), no: (x, n, w) => `${n} did it, and ${w} had let go long before`, yes: (x, n, w) => `${w} was still there, and ${n} did not do it` },
  none: { l: "Whenever {he} likes. It means nothing", on: () => true }
};
const KIND = d => d.is.split(":")[0], ofKind = (d, k) => { const [a, who] = String(k).split(":"); return { ...d, is: a, who: who || d.who }; };
// what is often, sometimes and hardly ever: [with it, with something in between, without it]
const HOW = [.9, .2, .05];
/* How likely somebody does it in the situation x. k: another answer than the true one, to see how well it fits */
function chance(d, x, k) {
  const real = k == null, [hi, mid, lo] = d.p && d.p.length > 1 ? d.p : HOW, p = d.p; d = ofKind(d, real ? d.is : k); const t = d.is;
  if (t === "none") return real && p ? p[0] : .5; if (t === "air") return [hi, mid, lo][x.c]; if (t === "good") return [lo, mid, hi][x.c]; if (t === "eye") return [lo, mid, hi][x.x]; if (t === "flip") return (x.h < d.turn ? [hi, mid, lo] : [lo, mid, hi])[x.c];
  return WHEN[t].on(x, d) ? hi : lo;
}
const he = name => (W.people[name] || {}).he || "they", says = (k, name) => { const [t, who] = String(k).split(":"), h = he(name); return WHEN[t].l.split("{who}").join(who || "").replace(/\{he\} (has|needs|bets|calls|likes|is)( or raises)?/g, (m, v, more) => h === "they" ? `they ${{ has: "have", needs: "need", bets: "bet", calls: "call", likes: "like", is: "are" }[v]}${more ? " or raise" : ""}` : `${h} ${v}${more || ""}`).replace(/\{he\}/g, h).replace(/\{him\}/g, { he: "him", she: "her" }[h] || "them"); };

/* ---------- at the table ---------- */
// how long somebody thinks before a move depends on it (talk.js). It is always the same for the same person. Below 0, because the coach knows their small habits from the first hand on (bots.js, read)
const pace = name => -7 - [...name].reduce((a, c) => a * 31 + c.charCodeAt(0) & 0xffff, 7) % 12;
function sit(n, seed) {
  const t = byN(n), T = Tb.create({ kind: "cash", stack: STACK, sb: 1, bb: 2, seed, seats: [{ name: "You", you: true }, ...t.who.map(name => ({ name, style: (t.play || {})[name] || W.people[name].style }))] }); T.plain = true;
  T.seats.forEach((s, i) => { if (i) Object.assign(s, { base: s.style, temper: 0, gear: "", shift: 0, mood: null, own: { bold: 1, glue: 1, sly: 1, big: 1, at: pace(s.name), ...W.people[s.name].own } }); }); return { T, sk: n, hand: 0, len: t.hands, obs: [], wrong: 0, step: "look", got: [], name: t.t, last: {} };
}
const lined = X => byN(X.sk).draw || [], seatOf = (X, name) => X.T.seats.findIndex(s => s.name === name), spot = X => X.step === "use" ? (HANDS[X.sk] || [])[X.got.length] : null;
// before a hand: everybody has the same chips again, and what goes on in the café tonight
function before(X, rng) {
  const T = X.T, t = byN(X.sk), r = rng || Math.random; X.hand++; T.seats.forEach(s => { const x = s.stack - s.bought; s.stack = STACK; s.bought = STACK - x; delete s.told; }); X.note = null; X.hid = [];
  X.on = { he: t.here ? t.here.some(([a, b]) => X.hand >= a && X.hand <= b) ? 1 : 0 : 1, tr: t.train && r() < t.train ? 1 : 0 }; delete X.so; const z = spot(X);
  if (t.rig && !z && X.hand % 2) X.deal = rigged(T, seatOf(X, t.rig), r); // somebody who only does it with a draw needs draws, or an evening goes by without one
  if (t.mirror) X.deal = playable(T, X.hand, r); // whoever always folds shows nobody their hands
  if (z) { const c = z[1].match(/../g); X.deal = { btn: z[0], cards: T.seats.map((s, i) => [c[2 * i], c[2 * i + 1]]), run: z[2].match(/../g) }; X.so = z[3].split(" "); if (z[5]) { X.on = { ...X.on, ...z[5] }; if (z[5].last) X.last = z[5].last; } }
}
// cards out of a shuffled deck, dealt again until the flop leaves seat i one card short of a flush or a straight. Everybody else gets what comes
function rigged(T, i, r) { for (;;) { const D = P.newDeck(r), cards = T.seats.map(() => [D.pop(), D.pop()]), run = D.slice(-5), b = B.boardInfo(run.slice(0, 3).map(x => ID[x])); if (B.TOP[P.codeOf(cards[i])] < .5 && (B.group(ID[cards[i][0]], ID[cards[i][1]], b) & 7) === 1) return { cards, run }; } }
// cards for you that one can do something with: in every 3rd hand very good ones, in every 3rd hand fair ones, and then whatever comes
const FAIR = [1, .13, .4];
function playable(T, h, r) { for (;;) { const D = P.newDeck(r), cards = T.seats.map(() => [D.pop(), D.pop()]); if (B.TOP[P.codeOf(cards[me])] < FAIR[h % 3]) return { cards, run: D.slice(-5) }; } }
const CAT = ["nothing", "a pair", "2 pair", "3 of a kind", "a straight", "a flush", "a full house", "4 of a kind", "a straight flush"];
// what somebody has at this moment, and in a few words
function hold(T, i) {
  const h = T.seats[i].cards; if (!T.street) { const c = P.codeOf(h); return { c: ofCode(c), d: 0, w: c.length === 2 ? `2 ${NAMES[c[0]]}` : `${an(c[0])} and ${an(c[1])}` }; }
  const b = B.boardInfo(T.board.map(x => ID[x])), g = B.group(ID[h[0]], ID[h[1]], b), k = g >> 8, c = level(g & 7); return { c, d: (g & 7) === 1 ? 1 : 0, w: (g & 7) === 1 ? k > b.cat ? `only ${CAT[k]}` : "nothing yet" : c ? k <= b.cat && k < 3 ? "a high card" : c === 1 ? `only ${CAT[k]}` : k === 1 ? "the highest pair" : CAT[k] : k > b.cat ? `only ${CAT[k]}` : "nothing" };
}
const NAMES = { A: "aces", K: "kings", Q: "queens", J: "jacks", T: "10s", 9: "9s", 8: "8s", 7: "7s", 6: "6s", 5: "5s", 4: "4s", 3: "3s", 2: "2s" }, an = c => ({ A: "an ace", K: "a king", Q: "a queen", J: "a jack", T: "a 10", 8: "an 8" })[c] || `a ${c}`;
// everything that could have to do with it
function scene(X, i) {
  const T = X.T, e = T.log[T.log.length - 1], h = hold(T, i), L = X.last[i]; return { h: X.hand, s: T.street, i, k: T.log.length - 1, ...h, p: Tb.pot(T), a: e.a === "call" ? 0 : 1, me: T.seats[me].pos && !T.seats[me].fold ? 1 : 0, la: B.lastAt(T, i, T.log.length) ? 1 : 0, lo: L < 0 ? 1 : 0, wo: L > 0 ? 1 : 0, he: X.on.he, tr: X.on.tr, in: T.seats.filter((s, j) => j && j !== i && s.pos && !s.fold).map(s => s.name) };
}
/* How much it says about every group of cards (bots.js, group): for the coach, as soon as you know it. Null where it says nothing about cards */
function weights(d, x, seen) { if (!WHEN[KIND(d)].cards) return null; return [0, 1, 2, 3, 4].map(g => { const c = level(g), p = chance(d, { ...x, c, x: c, d: g === 1 ? 1 : 0 }); return Math.max(.01, seen ? p : 1 - p); }); }
/* Somebody has just put chips in. Once in every round their hands do something, or they do not, and both goes on the sheet. Gives back what you see: { i, t }, or null
   eye: somebody looks at the cards of the neighbor, so it comes when the neighbor moves */
function after(X, i, rng) {
  const T = X.T, r = rng || Math.random, e = T.log[T.log.length - 1]; if (!e || e.i !== i || !["bet", "raise", "call"].includes(e.a) || i === me) return null; const L = lined(X), z = spot(X), out = [], n = T.log.length - 1;
  L.map((d, k) => [d, k]).sort((a, b) => (a[0].only || 0) - (b[0].only || 0)).forEach(([d, k]) => {
    if (X.eye && X.eye !== d.of) return;
    const eye = KIND(d) === "eye", j = seatOf(X, eye ? d.who || d.is.split(":")[1] : d.of), by = eye ? seatOf(X, d.of) : j; if (j !== i || X.obs.some(o => o.n === k && o.h === X.hand && o.s === T.street && !z) || eye && !T.seats[by].pos) return;
    let x = scene(X, i); if (eye) { const y = x; x = { ...y, x: y.c, xw: y.w, ...hold(T, by) }; } const set = z && z[4].find(y => y[0] === n && y[1] === k), y = set ? set[2] : z && n < z[6] ? -1 : r() < chance(d, x) ? 1 : 0; if (y < 0) return;
    if (d.only && out.length) return;
    if (!z) X.obs.push({ n: k, y, ...x }); const w = weights(d, x, y); if (w) { (X.hid = X.hid || []).push([j, n, w]); if (X.step === "use") T.seats[j].told = [...(T.seats[j].told || []), [n, w]]; } if (y) out.push([by, d.t[Math.floor(r() * d.t.length)]]);
  });
  if (!out.length) return null; const by = out[0][0], t = "*" + out.filter(o => o[0] === by).map(o => o[1]).join(" and "); Sch.note(T, { i: by, k: n, id: "", v: "", t }); return { i: by, t };
}
// the hand is over: who has won and who has lost, for the next one
function over(X) { const T = X.T; if (mirror(X)) seen(X); X.last = Object.fromEntries(T.seats.map((s, i) => [i, T.result.net[i]])); }

/* ---------- the mirror: they look at your hands ---------- */
/* You choose how you put your chips down (X.way), and they remember it: one note for every round in which you put some in, with what you had [way, 0 nothing, 1 something, 2 a good hand, bet or call, hand].
   hide: at the end nobody may be able to say what one of your ways means, and each of them has to be there at least LEAST times. lie: whoever has seen the same thing TRUE times in a row with one of them believes in it, and then you use it for the opposite. last: somebody says after every hand what you had */
const WAYS = ["Softly", "With a clack", "One by one"], LEAST = 3, TELLS = .45, TRUE = 3, LIES = 2, HEARS = 3, sure = c => c === 2 ? 1 : 0, mirror = X => byN(X.sk).mirror || "";
// how much one of your ways says: how much more often it came with a good hand (or with nothing) than the others did. Gives back the strongest of these sentences, or null: { w, k: 2 a good hand or 0 nothing, n, of, d }
function tell(X, least = LEAST) {
  const L = X.mine || [], out = []; for (const w of [0, 1, 2]) { const A = L.filter(x => x[0] === w), Z = L.filter(x => x[0] !== w); if (A.length < least || Z.length < 2) continue; for (const k of [2, 0]) { const n = A.filter(x => x[1] === k).length, m = Z.filter(x => x[1] === k).length; if (n > 1) out.push({ w, k, n, of: A.length, d: n / A.length - m / Z.length }); } } return out.sort((a, b) => b.d - a.d)[0] || null;
}
const missing = X => [0, 1, 2].filter(w => (X.mine || []).filter(x => x[0] === w).length < LEAST);
// what they have seen lately with one of your ways, the newest first: { t: 1 a good hand, 0 not, n: so many times in a row }
function habit(X, w) { const L = (X.mine || []).filter(x => x[0] === w).map(x => sure(x[1])); let n = 0; while (n < L.length && L[L.length - 1 - n] === L[L.length - 1]) n++; return { t: L.length ? L[L.length - 1] : 0, n }; }
// how that changes what they think of your bet (bots.js, image): below 0 they believe it, above 0 they do not
const belief = (X, w) => { const { t, n } = habit(X, w), k = n >= TRUE ? .9 : n === 2 ? .35 : 0; return t ? -k : k; };
/* You put chips in, in one of the 3 ways. Before the move is made, so that the others can answer to it */
function put(X, a) {
  const T = X.T, way = X.way || 0; if (!["raise", "call"].includes(a)) return; const c = hold(T, me).c, f = habit(X, way); if (mirror(X) === "lie") T.seats[me].shows = belief(X, way);
  X.now = X.now && X.now.h === X.hand ? X.now : { h: X.hand, L: [] }; if (X.now.L.some(x => x[4] === T.street)) return; X.now.L.push([way, c, a === "raise" ? 1 : 0, X.hand, T.street, mirror(X) === "lie" && f.n >= TRUE && sure(c) !== f.t ? 1 : 0]);
}
// what Oktavia says when a hand is over, before she has seen your cards: what you had when it was the same way and the same move. She listens for a while first
function hears(X) {
  const N = X.now && X.now.h === X.hand ? X.now.L : [], x = N[N.length - 1]; if (!x) return null; const L = X.mine || []; if (new Set(L.map(y => y[3])).size < HEARS) return { k: -1, was: x[1] };
  const p = [0, 1, 2].map(c => { const C = L.filter(y => y[1] === c), base = [.25, .42, .33][c] * 4 + C.length, w = (C.filter(y => y[0] === x[0]).length + .6) / (C.length + 1.8), b = (C.filter(y => y[2] === x[2]).length + [.8, .7, 1.2][c]) / (C.length + 2); return base * w * w * b; }), k = p.indexOf(Math.max(...p)); return { k, was: x[1], ok: k === x[1] ? 1 : 0 };
}
// the hand is over and all cards lie on the table
function seen(X) {
  const T = X.T, N = X.now && X.now.h === X.hand ? X.now.L : [], won = T.result.net[me] > 0; delete T.seats[me].shows; X.word = mirror(X) === "last" ? hears(X) : null; if (X.word && X.word.k >= 0) (X.heard = X.heard || []).push(X.word.ok);
  X.lied = N.some(x => x[5]) ? won ? 1 : -1 : 0; if (X.lied > 0) X.lies = (X.lies || 0) + 1; X.mine = [...(X.mine || []), ...N.map(x => x.slice(0, 4))];
}
/* Is it over, and how? { ok, d: how good, 0 to 2, more: so many hands on top } or null while it goes on */
function verdict(X) {
  if (X.hand < X.len || !X.T.over) return null; const m = mirror(X), t = tell(X), H = X.heard || [], r = H.length ? H.filter(Boolean).length / H.length : 1, ok = m === "hide" ? !missing(X).length && !(t && t.d >= TELLS) : m === "lie" ? (X.lies || 0) >= LIES : r <= .4;
  return { ok, d: !ok ? 0 : (m === "hide" ? !(t && t.d >= TELLS * .6) : m === "lie" ? X.lies > LIES : r <= .25) ? 2 : 1 };
}
// they could read you: so many hands more, and after TRIES of these it is over all the same
function again(X) { X.wrong++; if (X.wrong >= TRIES) { X.shown = 1; return false; } X.len = X.hand + MORE; if (mirror(X) === "last") X.heard = (X.heard || []).slice(-6); return true; }

/* ---------- the sheet ---------- */
// the notes for one of the drawings. A hand counts as soon as it is over, because then the cards lie on the table
const notes = (X, k) => X.obs.filter(o => o.n === k && (o.h < X.hand || X.T.over));
const fit = (d, L, k) => L.reduce((a, x) => { const p = Math.min(.98, Math.max(.02, chance(d, x, k))); return a + Math.log(x.y ? p : 1 - p); }, 0);
// how well every answer fits what is on the sheet, the best first (for the machine that measures, and for the word after a wrong answer)
const ranked = (d, L) => d.o.map(k => [k, fit(d, L, k)]).sort((a, b) => b[1] - a[1]);
// what speaks the most against a wrong answer: the hand, and what was wrong with it
function against(d, L, k) {
  const D = ofKind(d, k), t = D.is, n = d.of; if (t === "none") { const yes = L.filter(x => WHEN[KIND(d)].on(x, ofKind(d, d.is))), no = L.filter(x => !yes.includes(x)), of = A => `${A.filter(x => x.y).length} of ${A.length}`; return yes.length && no.length ? { t: `That is too much for a coincidence. In some hands ${n} did it ${of(yes)} times, and in the others ${of(no)} times. What is different about them?` } : null; }
  const bad = L.filter(x => !!x.y !== !!WHEN[t].on(x, D)).map(x => { const p = Math.min(.98, Math.max(.02, chance(d, x))), q = Math.min(.98, Math.max(.02, chance(d, x, k))); return [x, x.y ? Math.log(p / q) : Math.log((1 - p) / (1 - q))]; }).sort((a, b) => b[1] - a[1])[0]; if (!bad || bad[1] < .4) return null;
  const x = bad[0], s = WHEN[t][x.y ? "no" : "yes"](x, n, D.who); return { h: x.h, t: `Hand ${x.h}: ${s}.` };
}
/* You say when they do it: an answer for every drawing. Gives back { ok, right: how many are right, hint: what speaks against the first wrong one, shown: it was the last try, so now you are told } */
function answer(X, picks) {
  const L = lined(X), good = L.map((d, k) => picks[k] === d.is), right = good.filter(Boolean).length; X.picks = picks.slice(); if (right === L.length) { read(X); return { ok: true, right }; }
  X.wrong++; const k = good.indexOf(false), hint = against(L[k], notes(X, k), picks[k]); if (X.wrong >= TRIES) { X.shown = 1; read(X); return { ok: false, right, hint, shown: true }; } X.len = Math.max(X.len, X.hand + MORE); return { ok: false, right, hint, of: L[k].of };
}
// from now on the coach counts with it, and the hands that count begin
function read(X) { X.step = "use"; X.looked = X.hand - (X.T.over ? 0 : 1); X.clean = [X.n || 0, X.moves || 0]; X.sheet = pack(X); if (!(HANDS[X.sk] || []).length) X.got = []; }
const score = X => { const [n, m] = X.clean || [0, 0]; return m ? Math.round(n / m * 100) : 0; };
// your first decision in a hand that counts
function used(X, m) { if (X.step !== "use" || X.now === X.hand) return; X.now = X.hand; X.dec = m.g !== "mistake" ? 1 : 0; }
const full = X => X.step === "use" && X.got.length >= Math.min(USE, (HANDS[X.sk] || []).length);
/* What is kept of an evening: g: the 3 marks (right with the first answer, used in at least 3 of 4 hands, played like the coach), e: wrong answers, h: hands you have looked at, m: chips won, chips lost, percent like the coach, hands used or lies that worked, 1 when it was shown, s: the notes of the sheet */
const chips = X => { const s = X.T.seats[me], x = Math.round(s.stack - s.bought); return [Math.max(0, x), Math.max(0, -x)]; };
function result(X) { if (mirror(X)) { const v = verdict(X) || { ok: false, d: 0 }, sc = X.moves ? Math.round((X.n || 0) / X.moves * 100) : 0; return { ok: 1, g: [v.ok && !X.wrong ? 1 : 0, v.d > 1 ? 1 : 0, sc >= CLEAN && X.moves > 4 ? 1 : 0], e: X.wrong, h: X.hand, m: [...chips(X), sc, X.lies || 0, X.shown ? 1 : 0], s: [0, 1, 2].flatMap(w => [0, 1, 2].map(c => (X.mine || []).filter(x => x[0] === w && x[1] === c).length)) }; }
  const got = X.got.filter(Boolean).length, sc = score(X); return { ok: 1, g: [X.wrong ? 0 : 1, got >= NEED ? 1 : 0, sc >= CLEAN && (X.clean || [0, 0])[1] > 4 ? 1 : 0], e: X.wrong, h: X.looked || 0, m: [...chips(X), sc, got, X.shown ? 1 : 0], s: X.sheet || [] }; }
/* The notes in numbers, 10 in each, so that the finished sheet can be drawn again years later: 0 nothing, 1 to 6 what they had (0 to 2) and whether they did it. 4 numbers for every drawing */
const PER = 10, SLOTS = 4;
function pack(X) { const out = []; lined(X).forEach((d, k) => { const L = notes(X, k).slice(-PER * SLOTS); for (let s = 0; s < SLOTS; s++) out.push(L.slice(s * PER, (s + 1) * PER).reduce((a, x, j) => a + (1 + (KIND(d) === "eye" ? x.x : x.c) * 2 + x.y) * 8 ** j, 0)); }); return out; }
const unpack = (s, k) => { const L = []; for (const v of (s || []).slice(k * SLOTS, (k + 1) * SLOTS)) for (let j = 0, x = v; j < PER && x > 0; j++, x = Math.floor(x / 8)) L.push({ c: (x % 8 - 1) >> 1, y: (x % 8 - 1) & 1 }); return L; };

const Sketch = { words, spots, all, byN, key, at, done, row, inRow, next, open, count, marks, WHEN, KIND, HOW, chance, says, he, sit, before, hold, scene, weights, after, over, lined, WAYS, LEAST, TELLS, TRUE, LIES, HEARS, mirror, tell, missing, habit, belief, put, hears, verdict, again, seatOf, spot, notes, fit, ranked, against, answer, read, score, used, full, result, pack, unpack, ofCode, level, BASE, END, STACK, MORE, TRIES, USE, NEED, CLEAN, ROW, BIG };
if (node) module.exports = Sketch; else root.Sketch = Sketch;
})(typeof window !== "undefined" ? window : globalThis);
