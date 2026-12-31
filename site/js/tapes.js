/* The tapes: recorded evenings that people send to Wanda, who watched the screens of a casino for 35 years. You look at the hands, say who is up to what, and then you sit down at that table yourself. wanda.js is the page.
   The words are in content/_tapes.js, the hands in content/_tapes.json (found by tools/tapes.js), and tools/build-tapes.js puts both together. Rules only, no drawing, so it also runs in Node */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, P = node ? require("./poker.js") : root.Poker, Tb = node ? require("./table.js") : root.Table, B = node ? require("./bots.js") : root.Bots, Sc = node ? require("./schemes.js") : root.Schemes;
/* A tape: n: its number, b: its box, ids: the schemes, ask: how much the letter gives away ("what": the person is named and it is that person, "name": somebody is named, "who": nobody is), t: the seats [name, style], who: the seats of those who are up to something, me: the seat that you get later,
   alt: wrong answers, R: per seat one sign for every hand of the evening, H: the hands on the tape, P: the hands for your chair, A: how often the suspect did what the wrong answers would need [did, could have]
   Words: title, from: who writes, and where that is, letter, w: what Wanda says to it, end: the last letter, by: who writes that one when it is somebody else, pen: who writes the first one when it is not the person whose chair you get
   A hand: h: which one of the evening, b: the button, s: the chips, c: the cards of all seats, m: the shared cards, a: the moves "0r6 1c", x: what somebody said or did [after so many moves, seat, text], z: the same after the hand, g: what it shows [seat, key], l: [small blind, big blind, ante] when they are not 1 and 2 */
let given0 = null; const school = () => given0 || root.School || {}, use = x => { given0 = x; }, all = () => school().tapes || [], boxes = () => school().boxes || [], byN = n => all().find(c => c.n === +n), BOX = 10, NEED = 6;
const copy = x => JSON.parse(JSON.stringify(x));

/* ---------- a hand on the tape ---------- */
const moves = h => h.a ? h.a.split(" ").map(m => [+m[0], m[1], +m.slice(2) || 0]) : [];
function record(c, k) { const h = c.H[k], l = h.l || [1, 2, 0]; return { v: 1, k: "cash", bl: l, u: l[1] > 10 ? 25 : 1, b: h.b, y: 0, n: c.t.map(x => x[0]), t: c.t.map(x => x[1]), s: h.s, c: h.c, m: h.m, a: moves(h), w: [] }; }
// the last picture of a hand comes after its last move: who has won
const last = (c, k) => moves(c.H[k]).length + 1;
/* The table after f moves. eyes: 0 as the camera shows it: the cards of the person it looks at, when the hand is over, and those that were turned over. 1: the cards of everybody, after the tape is solved */
function frame(c, k, f, eyes) {
  const r = record(c, k), n = r.a.length, T = Tb.replay(r, f); if (f > n && !T.result) { T.over = true; const z = Tb.replay(r, n); if (z.todo) { Tb.settle(z); T.result = z.result; T.seats.forEach((q, i) => { q.stack = z.seats[i].stack; }); } }
  T.seats.forEach((s, i) => { if (!sees(c, T, i, f > n, eyes)) s.cards = []; }); T.hand = c.H[k].h; return T;
}
// which cards are open: whom the camera looks at depends on how much the letter knows
const camera = c => c.ask === "what" ? c.who.slice(0, 1) : c.t.map((_, i) => i);
const sees = (c, T, i, over, eyes) => !!eyes || over && (camera(c).includes(i) || !!(T.result && T.result.show && !T.seats[i].fold));
// what somebody says or does at this moment: [seat, text] or null
const heard = (c, k, f) => { const h = c.H[k], x = f > moves(h).length ? (h.z || [])[0] : (h.x || []).filter(x => x[0] === f).map(x => x.slice(1)).pop(); return x || null; };

/* ---------- the questions ---------- */
/* What has to be answered, one after the other: { k: "who", right: seats, -1 for nobody }, { k: "what", i: about whom, right: the scheme }, { k: "tape", right: number of an earlier tape }.
   two: 2 people with a scheme each, or 2 who belong together. half: somebody who is not the same person in the second half */
function steps(c) {
  const w = c.who, what = (i, id, more) => ({ k: "what", i, right: id, ...more }); if (!c.ids.length) return [{ k: "who", right: [-1] }]; if (c.half) return [{ k: "who", right: [w[0]] }, what(w[0], c.ids[0], { half: 1 }), what(w[0], c.ids[1], { half: 2 })];
  if (c.ids[0] === "pair") return [{ k: "who", right: w }, { k: "who", right: w, second: 1 }, what(w[0], "pair")]; if (w.length > 1) return [{ k: "who", right: w }, { k: "what", of: 0 }, { k: "who", right: w, second: 1 }, { k: "what", of: 1 }];
  return [...(c.ask === "what" || c.ask === "duel" ? [] : [{ k: "who", right: w }]), what(w[0], c.ids[0]), ...(c.like ? [{ k: "tape", right: c.like }] : [])];
}
// the step that is open. p: your answers so far { q: how many are answered, by: the people you found, in this order }
function step(c, p) { const s = steps(c)[p.q || 0]; if (!s) return null; if (s.of != null) { const i = (p.by || [])[s.of]; return { ...s, i, right: c.ids[c.who.indexOf(i)] }; } return s; }
// the answers to choose from, always in the same order for the same tape. "" is: nothing special
function options(c, p) {
  const s = step(c, p), r = P.seeded(c.n * 77 + (p.q || 0) * 5 + 3); if (!s) return []; if (s.k === "who") return [...c.t.map((_, i) => i).filter(i => !s.second || !(p.by || []).includes(i)), ...(s.second ? [] : [-1])];
  if (s.k === "tape") return P.shuffle([s.right, ...c.others], r).sort((a, b) => a - b); return [...P.shuffle([s.right, ...c.alt.filter(id => !c.ids.includes(id)).slice(0, 4), ...(c.ids.length > 1 && s.right !== "pair" ? c.ids.filter(id => id !== s.right) : [])], r), ""];
}
/* The answer x to the question that is open. Changes p: { q, by, no: wrong answers to this question, e: wrong answers in all, ok: solved }. True when it was right */
function answer(c, p, x) {
  const s = step(c, p); if (!s) return false; const ok = s.k === "who" ? s.right.includes(x) && !(p.by || []).includes(x) : s.right === x; if (!ok) { p.no = [...(p.no || []), x]; p.e = (p.e || 0) + 1; return false; }
  if (s.k === "who") p.by = [...(p.by || []), x]; p.q = (p.q || 0) + 1; p.no = []; if (p.q >= steps(c).length) p.ok = 1; return true;
}

/* ---------- the evidence ---------- */
// the hands that give it away, and whether you have marked enough of them: 2 right ones, and not more than 1 that says nothing
const telling = c => (c.H || []).map((h, k) => h.g && h.g.length ? k : -1).filter(k => k >= 0);
function marked(c, m) { const t = telling(c), right = m.filter(k => t.includes(k)).length, wrong = m.length - right; return { right, wrong, ok: t.length ? right > 1 && wrong < 2 : !m.length }; }
// who wrote the letter, and whose chair it is. Mostly that is the same person
const writer = c => c.pen || (c.t[c.me] || [""])[0], sitter = c => (c.t[c.me] || [""])[0];
const cards = t => Tb.pairs(t).map(P.label).join(" ");
// what a hand shows, in one sentence. N is the name, C the two cards
const TELL = {
  steal: "Everybody before N had folded. N raised with C.", resteal: "A raise from a late seat, and N raised again with C.", squeeze: "One raised, one called, and N raised big with C.", isolate: "Somebody only called. N raised with C.", limptrap: "N only called with C. After the raise came another raise.", limptrap2: "N had C and only called.",
  jam: "N put in everything with C.", stopgo: "N called the raise and went all-in on the flop, with C.", stopgo2: "Few chips, a raise, and N only called with C.", rush: "N had just won a pot and came in again, with C.", "rush:won": "N wins this pot. Now look at the hand after it.", bully: "N had the most chips and raised with C.", ladder: "Somebody was almost out of chips. N folded C.", ladder2: "Somebody was almost out of chips. N folded C.",
  checkraise: "N checked, waited for the bet and raised, with C.", float: "N called the flop. The other one checked, and N bet with C.", float2: "N called the flop with nothing: C.", delay: "N raised before the flop, let the flop go by and bet the turn, with C.", delay2: "N raised before the flop and let the flop go by, with C.", barrel: "Somebody had called, and N bet again with C.", barrel2: "N kept betting with nothing: C.",
  lead: "Somebody else had raised before the flop. N bet into them with C.", stab: "Nobody wanted the pot, so N bet, with C.", sheriff: "N called the bet with C.", sheriff2: "N called on the river with C.", block: "Late in the hand a small bet by N, with C.", over: "N bet more than the pot, with C.", small: "N bet about a third of the pot, with C.", click: "N raised by the smallest amount, with C.",
  trap: "N had a good hand with C, and checked.", trap2: "N had a good hand with C, and only called.", visit: "N only called the big blind, with C.", visit2: "N called first and let go after the raise: C.", guard: "Somebody raised. N stayed in the blind with C.", early: "N raised from one of the first seats with C.", early2: "N raised from one of the first seats with C.", suits: "N played C: 2 cards of the same suit.", lucky: "N played C. There is the number again.",
  once: "N bet the flop, somebody called, and N gave up, with C.", once2: "N raised, bet the flop and had C.", once3: "N bet the flop, checked the next card and let go: C.", scare: "A card came that frightens everybody. N bet big with C.", semi: "N bet hard while C still needed a card.", semi2: "N had a good hand with C and stayed quiet.", thin: "N bet the last card with a middling hand: C.", price: "The bet was big, and N let go of C.", price2: "The bet was small, and N called with C.",
  "scale:big": "A big bet by N, and a good hand: C.", "scale:small": "A small bet by N, and not much behind it: C.", "mirror:big": "A big bet by N, and nothing behind it: C.", "mirror:small": "A small bet by N, and a very good hand: C.", score: "N was well ahead and folded C.", score2: "N was well behind and came in with C.", "gears:in": "A busy wave: N played C.", "gears:out": "A quiet wave: N folded C.",
  "sleeper:up": "After a long silence N woke up. Behind the bet was C.", "sleeper:out": "N was still asleep and folded C.", "role:talk": "A question that only a beginner asks. N had C.", "role:calls": "In the first half N only called, with C.", "role:bets": "In the second half N bet like somebody else, with C.", "advert:show": "N turned over C and laughed.", "advert:good": "After the show N bet, and this time it was real: C.", "shows:show": "Everybody had folded, and N showed C anyway.", "shows:bluff": "Soon after the show N bet with nothing: C.",
  "needle:tease": "You lost, and N had a remark ready.", "needle:good": "After the remark N bet with C.", "revenge:start": "N lost a big pot and said something. From here on it is personal.", "revenge:after": "N went after the one who had won, with C.", "revenge:end": "N has it back, and calms down.", "hunter:eye": "N looked at one person first and then raised with C.", "hunter:in": "The person N waits for was in the hand, so N came too, with C.",
  actor: "N put on a show. Behind it was C.", truth: "N said it out loud, and it was true: C.", liar: "N said it out loud, and it was the opposite: C.", clock: "Look at how long N took. Behind it was C.", tell: "The same movement again. N had C.", dark: "N had not looked at the cards. They were C.", reach: "N reached for the chips before it was time. Behind it was C.", pair: "N was alone with the partner, or gave a sign. N had C."
};
const NAMES = (t, n, c) => t.replace(/\bN\b/g, n).replace(/\bC\b/g, c);
const why = (c, k) => (c.H[k].g || []).map(([i, key]) => NAMES(TELL[key] || TELL[key.replace(/[\d:].*$/, "")] || "", c.t[i][0], cards(c.H[k].c[i]))).filter(Boolean);

/* ---------- why an answer is wrong ---------- */
// for the schemes that cannot be counted by a kind of move: what you would have seen. N is the name
const NOT = {
  sleeper: "Then N would let hand after hand go by, and wake up once.", gears: "Then you would see waves in the row of N: 6 quiet hands, 6 busy ones, and again.", role: "Then N would turn into somebody else half way. The end of the evening looks like the beginning.", lucky: "Then the same number would turn up in the cards of N again and again.", revenge: "That begins with a big loss, and then it goes against one person only.",
  hunter: "Then N would wait for one certain person. It makes no difference who else is in the hand.", needle: "Then there would be a remark after every lost pot.", advert: "Then N would turn over a wild bluff, make sure that everybody sees it, and play only good hands afterwards.", shows: "Then N would turn over good hands that nobody has paid for.", actor: "Then there would be a sigh before a good hand, and noise before a bad one.",
  truth: "Then N would say what is behind a bet, and it would be true.", liar: "Then N would talk about the hand, and it would never fit.", clock: "Then the time that N takes would go with the cards.", tell: "Then there would be one movement that goes with one kind of hand, every time.", dark: "Then N would play hands without a look at the cards, and say so.", reach: "Then N would reach for the chips before it is time.",
  pair: "Then there would be 2 people who never bet against each other.", study: "Then N would play differently against every person, and change when they change."
};
const kinds = id => Object.keys(Sc.LOOK).filter(k => k.replace(/\d$/, "") === id);
/* The answer of Wanda to a wrong one. For a person: how they played. For a scheme: how often it happened in the whole evening */
function wrong(c, p, x) {
  const s = step(c, p), n = i => c.t[i][0], own = (c.no || {})[x]; if (own) return own; if (s.k === "tape") return "No. Read that letter again, and look at what they do there.";
  if (s.k === "who") { if (x < 0) return "Somebody is. Go through the hands once more, and count."; const r = c.R[x], h = r.replace(/ /g, "").length, came = (r.match(/[cbrkCBRK]/g) || []).length, up = (r.match(/[brBR]/g) || []).length; return `I went through all ${h} hands of the evening. ${n(x)} came in ${came} times and bet or raised in ${up} of them. That is how somebody plays who ${habit(c.t[x][1])}. Nothing more.`; }
  if (!x) return "There is something. Look at the hands that you would play in another way."; const a = (c.A || {})[x]; if (a) return `I counted the whole evening. “${Sc.NOTES[a[2]]}”: ${a[1] ? a[0] ? `${a[0]} of ${a[1]} times` : `never, and it could have happened ${a[1] === 1 ? "once" : `${a[1]} times`}` : "it never came up"}.`; return NAMES(NOT[x] || "The cards do not fit.", n(s.i), "");
}
const habit = k => ({ station: "likes to call", rock: "waits for good cards", lag: "likes to bet", tag: "picks good hands and bets them" })[k] || "plays cards";

/* ---------- your chair ---------- */
/* 3 hands at the same table, in the seat of whoever wrote. Each begins in the middle: the moves up to your first decision are written down (so), and from there on everybody plays by themselves. The person is still up to it, and you know it. A hand: h, b, s, c, r (the shared cards), so, q: signs, pl: where the plans stand, seed */
const LEN = 3, LONG = 24, ring = c => c.t.map((_, i) => (c.me + i) % c.t.length), at = (c, i) => (i - c.me + c.t.length) % c.t.length;
function table(c) {
  if (c.ask === "duel") return duel(c); const L = ring(c), T = Tb.create({ kind: "cash", stack: 2 * (c.bb || 100), sb: 1, bb: 2, btn: 0, seed: c.n * 7919, seats: L.map((j, i) => ({ name: i ? c.t[j][0] : "You", style: i ? c.t[j][1] : "", you: !i })) });
  T.seats.forEach((s, i) => { Object.assign(s, { base: s.style, temper: 0, gear: "", mood: null }); const [v, r] = i ? B.typical(s) : [.23, .18]; s.seen = { n: 60, v: Math.round(v * 60), r: Math.round(r * 60), b: 20, c: 10, sd: 6 }; });
  c.who.forEach((j, k) => { const s = T.seats[at(c, j)]; if (!at(c, j)) return; const L = c.half ? [c.ids[1]] : [c.ids[k] || c.ids[0]]; if (!L[0]) return; if (L[0] === "role") s.turn = { style: "lag", at: 0 }; if (c.half) s.style = s.base = "lag"; s.ploys = { [L[0]]: .95 }; s.plot = L[0] === "hunter" ? { prey: prey(c) } : {}; }); if (!T.seats.some(s => s.ploys)) T.plain = 1;
  c.who.forEach((j, k) => { const i = at(c, j); if (T.seats[i].ploys && c.ask !== "duel") Object.keys(T.seats[i].ploys).forEach(id => { if (!(T.seats[i].out || {})[id]) Sc.reveal(T, i, id); }); }); T.hand = 60; return T;
}
// somebody who hunts is after the one who likes to call, in the chair as on the tape
const prey = c => ({ i: at(c, c.t.findIndex((x, j) => x[1] === "station" && !c.who.includes(j))), k: "calls" });
// the last tape is empty: the one who has watched all her life sits down against you. She works out what you can hold, and she learns
function duel(c, seed) { const T = Tb.create({ kind: "cash", stack: 200, sb: 1, bb: 2, btn: 0, seed: seed || c.n * 7919, seats: [{ name: "You", you: true }, { name: c.t[0][0], style: c.t[0][1] }] }), s = T.seats[1]; Object.assign(s, { base: s.style, temper: 0, gear: "", mood: null, mind: 1, ploys: { [c.ids[0]]: .95 }, plot: {} }); return T; }
// before hand k of your 3: chips, plans and cards as they were found. Gives back the deal for table.js
function lay(c, T, k) { const h = c.P[k]; T.hand = h.h - 1; T.btn = h.b; T.r = h.seed >>> 0; T.seats.forEach((s, i) => { s.stack = h.s[i]; s.bought = h.bt ? h.bt[i] : h.s[i]; s.place = 0; s.mood = null; if (s.base) s.style = s.base; if (h.pl && h.pl[i]) s.plot = copy(h.pl[i]); s.mem = []; }); return { btn: h.b, cards: h.c.map(x => Tb.pairs(x)), run: Tb.pairs(h.r) }; }
const WORD = { f: "fold", x: "check", c: "call", r: "raise", b: "raise" };
// the next written move of the hand, or null when it is your turn to think
function given(T, so) { const m = so[0]; if (!m || T.over || T.todo) return null; const L = Tb.legal(T), a = WORD[m[0]]; return a === "raise" ? { a, to: Tb.fit(T, +m.slice(1)) } : { a: a === "fold" && L.check ? "check" : a, to: 0 }; }
// what somebody showed with a written move goes back on the table before it is made
function show(T, h) { const k = T.log.length; (h.q || []).filter(x => x.k === k).forEach(x => { if (!T.signs || T.signs.h !== T.hand) T.signs = { h: T.hand, l: [] }; T.signs.l.push({ ...x }); }); }
// the table at your first decision of hand k, for the tests and for the search
function spot(c, k, T) { T = T || table(c); const h = c.P[k]; Tb.deal(T, lay(c, T, k)); const so = h.so ? h.so.split(" ") : []; Sc.said(T); while (!T.over) { if (T.todo) { Tb.step(T); Sc.said(T); continue; } const m = given(T, so); if (!m) break; show(T, h); so.shift(); Tb.act(T, m.a, m.to); Sc.said(T); } return T; }
/* What somebody in this chair has seen in the minutes before the hand, when it matters for the scheme: who has just won, who has been quiet for how long, who came with how much. T: the table right after the deal */
function state(c, T) {
  if (c.ask === "duel") return ""; return c.who.map(j => {
    const i = at(c, j), s = T.seats[i]; if (!i || !s.ploys) return ""; const id = Object.keys(s.ploys)[0], f = Sc.facts(T, i, 0) || {}, m = s.plot || {}, n = s.name, q = m.quiet || 0, k = (m.n || 0) % Sc.WAVE + 1, nm = x => x ? T.seats[x].name : "you", says = {
      rush: () => `${n} ${f.won ? "won" : "did not win"} the last hand.`,
      revenge: () => m.foe ? `${m.foe.i ? nm(m.foe.i) : "You"} took a big pot from ${n} not long ago.` : `Nobody has taken a big pot from ${n} lately.`,
      lucky: () => `${n}'s number is the ${f.luck}.`,
      needle: () => m.sore >= T.hand ? `${n} made fun of you a moment ago.` : `${n} is leaving you alone right now.`,
      gears: () => `This is hand ${k} of ${Sc.WAVE} in which ${n} ${f.tide === "flood" ? "plays nearly everything" : "hardly plays at all"}.`,
      score: () => `Everybody came with ${s.bought} chips. ${n} has ${s.from} now.`,
      shows: () => f.show ? `${n} turned over good cards a moment ago, without having to.` : `${n} has not turned over any cards for a while.`,
      advert: () => f.ad === "cash" ? `${n} showed everybody a bluff not long ago.` : `${n} has not shown a bluff for a while.`,
      sleeper: () => q > 1 ? `${n} has not bet or raised for ${q} hands.` : `${n} ${q ? "did not bet or raise" : "bet or raised"} in the last hand.`,
      role: () => `The pots are big now. This is the real ${n}.`,
      hunter: () => m.prey ? `${n} is after ${nm(m.prey.i)}.` : "",
      ladder: () => T.seats.map((x, y) => y !== i && x.pos && x.from < 8 * T.bb && x.from < .5 * s.from ? `${y ? `${x.name} has` : "You have"} only ${x.from} chips left.` : "").filter(Boolean).join(" ")
    }; return says[id] ? says[id]() : "";
  }).filter(Boolean).join(" ");
}
// was your first decision good? m: the move with its grade (Coach.judge)
const good = m => !!m && !m.h && (m.g === "best" || m.g === "ok" && !(m.c > .7));

/* ---------- stars and boxes ---------- */
/* What you did with a tape: { q, by, no, e, ok } from answer(), m: the hands you have marked, s: the hands you have seen, h: how many hints, g: your 3 first decisions, 1 or 0. In the last one g: [how many of 100 decisions were the coach's] */
// one for the right name at the first try, one for the evidence without a hint, one for the chair: 2 of 3 first decisions right
const starred = (c, p) => c.ask === "duel" ? [!p.e, (p.g || [0])[0] >= 70, (p.g || [0])[0] >= 85] : [!p.e, !p.h && marked(c, p.m || []).ok, (p.g || []).filter(Boolean).length > 1];
const stars = (c, p) => !p || !p.ok ? 0 : starred(c, p).filter(Boolean).length;
// a hint of Wanda: one of the hands that tell something, and that you have not marked and not heard of. -1: there is none
const hint = (c, p) => { const t = telling(c).filter(k => !(p.m || []).includes(k)); return t.length ? t[(p.h || 0) % t.length] : -1; };
// is everything done here, your own hands too?
const over = (c, p) => !!(p && p.ok && (p.g || []).length >= (c.ask === "duel" ? 1 : LEN));
const done = (S, n) => !!(S[n] && S[n].ok), solved = (S, b) => all().filter(c => c.b === b && done(S, c.n)).length;
// a box opens when 6 tapes of the one before it are solved
const open = (S, b) => b < 2 || solved(S, b - 1) >= NEED, free = (S, c) => open(S, c.b) && (c.n < 60 || all().filter(x => x.n < 60 && done(S, x.n)).length >= 50);
const next = S => all().find(c => !done(S, c.n) && free(S, c)) || null;

const Tapes = { use, writer, sitter, all, boxes, byN, BOX, NEED, LEN, LONG, duel, starred, hint, over, moves, record, last, frame, camera, heard, steps, step, options, answer, telling, marked, why, TELL, NOT, kinds, wrong, habit, table, lay, given, show, spot, state, prey, good, stars, done, solved, open, free, next, at, ring, cards };
if (node) module.exports = Tapes; else root.Tapes = Tapes;
})(typeof self !== "undefined" ? self : this);
