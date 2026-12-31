/* The last week: one long case behind Wanda's tapes. A casino changed hands at its own poker table, in 7 nights and in front of 16 cameras, and nobody could ever say how. 28 tapes, a paper for every night, a question at the wall, and at the end you sit down with the man who did it. esplanade.js is the page.
   The words are in content/_week.js, the hands in content/_week.json (found by tools/week.js), and tools/build-week.js puts both together. The recorder is the one of Wanda's tapes (wanda.js), so a hand looks the same here as there (tapes.js, record). Rules only, no drawing, so it also runs in Node */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, Tb = node ? require("./table.js") : root.Table, B = node ? require("./bots.js") : root.Bots, Sc = node ? require("./schemes.js") : root.Schemes, Tp = node ? require("./tapes.js") : root.Tapes;
/* window.School.week: { nights: [{ day, title, note, w, paper, Q, know }], tapes: [{ n, night, title, at, note, w, t, H, R, Q, end, veil, open }] }
   Q: the questions of a tape, one after the other. Every question has q: the words, yes: what Wanda says to the right answer, and k:
     "pick": o: the answers [words, more words] or { c: 2 cards, b: words }, a: which one is right, no: what she says to the wrong ones
     "mark": a: the hands that have to be marked, all of them and no other
     "slots": s: the places, o: what can stand there, a: which one belongs to each place, once: nothing can stand in 2 places
   stop: [hand, move]: the tape stops there until this question is answered
   veil: "names": nobody knows who sits where, "hands": the numbers of the hands are gone. Both come back with the answer. open: the cards lie open from the start */
let given0 = null; const data = () => given0 || (root.School || {}).week || { nights: [], tapes: [] }, use = x => { given0 = x; }, tapes = () => data().tapes, nights = () => data().nights, NEED = 6, WALL = 100, LAST = 88, LAKE = 89;
const wall = k => { const n = nights()[k - 1]; return n && n.Q ? { n: WALL + k, night: k, wall: 1, Q: n.Q } : null; }, byN = n => +n > WALL ? wall(+n - WALL) : tapes().find(c => c.n === +n) || null, of = k => tapes().filter(c => c.night === k);

/* ---------- the questions ---------- */
/* p: what you have done with it, kept like a tape of Wanda: { q: how many questions are answered, no: wrong answers to the open one (with "mark" and "slots": how many were right each time), e: wrong answers in all, m: marked hands, s: hands you have seen, ok: solved } */
const asked = (c, p) => p && p.ok ? null : c.Q[p && p.q || 0] || null;
// the last picture of hand k: where a question stops the tape, or the end of the hand
function end(c, p, k) { const z = Tp.moves(c.H[k]).length + 1; if (p && p.ok) return z; const s = c.Q.slice(p && p.q || 0).filter(q => q.stop && q.stop[0] === k).map(q => q.stop[1]); return Math.min(z, ...s); }
const stopped = (c, p, k, f) => f >= end(c, p, k) && end(c, p, k) <= Tp.moves(c.H[k]).length;
// how many are right, and how many there are: for the answers that have more than one part
const right = (q, x) => q.k === "mark" ? x.filter(k => q.a.includes(k)).length : q.k === "slots" ? x.filter((v, i) => v === q.a[i]).length : +(x === q.a);
/* The answer x to the open question. Changes p. Gives back { ok, n: how many parts were right, of: how many there are, off: marked and wrong } */
function answer(c, p, x) {
  const q = asked(c, p); if (!q) return null; const n = right(q, x), of = q.k === "pick" ? 1 : q.a.length, off = q.k === "mark" ? x.length - n : 0, ok = n === of && !off; if (!ok) { p.no = [...(p.no || []), q.k === "pick" ? x : n]; p.e = (p.e || 0) + 1; return { ok, n, of, off }; }
  p.q = (p.q || 0) + 1; p.no = []; if (p.q >= c.Q.length) p.ok = 1; return { ok, n, of, off };
}
// after 3 wrong tries at an answer with several parts Wanda says it herself
const tired = (c, p) => { const q = asked(c, p); return !!q && q.k !== "pick" && (p.no || []).length > 2; };
// the tape as you see it: without the names as long as nobody knows them
const view = (c, p) => c.veil === "names" && !(p && p.ok) ? { ...c, t: c.t.map((x, i) => [`Chair ${i + 1}`, ""]) } : c;
// what a hand is called: its number, or a letter as long as the numbers are gone
const label = (c, p, k) => c.veil === "hands" && !(p && p.ok) ? "ABCDEFGHI"[k] : String(c.H[k].h);
// the clock on the picture. A night at the Esplanade begins at half past 7, and a hand takes about 3 minutes. t0: minutes after midnight at the start of the tape
const clock = (c, h) => { const m = c.t0 + Math.round(h * 2.7); return `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; };

/* ---------- the way through the week ---------- */
const done = (S, n) => !!(S[n] && S[n].ok), solved = (S, k) => of(k).filter(c => done(S, c.n)).length;
// somebody who has solved 6 of the other tapes knows how to watch
const ready = S => done(S, 61) || Tp.all().filter(c => Tp.done(S, c.n)).length >= NEED;
// a night is over when its question at the wall is answered. The last one ends with the report
const past = (S, k) => k < 1 || (wall(k) ? done(S, WALL + k) : of(k).length > 0 && solved(S, k) >= of(k).length), open = (S, k) => ready(S) && k >= 1 && k <= nights().length && past(S, k - 1);
const free = (S, c) => open(S, c.night) && (c.wall ? solved(S, c.night) >= of(c.night).length : c.n !== LAST || of(c.night).every(x => x.n === LAST || done(S, x.n)));
// what comes next: a tape, a question at the wall, or null when only the lake is left
function next(S) { for (let k = 1; k <= nights().length; k++) { if (past(S, k)) continue; const c = of(k).find(c => !done(S, c.n)) || wall(k); return c && free(S, c) ? c : null; } return null; }
const told = S => done(S, LAST), all = S => tapes().filter(c => done(S, c.n)).length;

/* ---------- the table by the lake ---------- */
/* You, Raoul, Theodor, Henriette and Johanna, everybody with their habit from the tapes. Raoul still bets big with good hands and small with weak ones, and you know it. After TABLE.turn hands he has noticed, and from then on it is the other way round: he says so in his own way, and whoever listens knows it. He also begins with twice as many chips. How hard that is: tools/week-rates.js */
const TABLE = { len: 48, turn: 20, stack: 200, his: 400, seats: [["Raoul", "lag", "scale"], ["Theodor", "station", "visit"], ["Henriette", "tag", "trap"], ["Johanna", "tag", "resteal"]] };
function lakeTable(seed) {
  const T = Tb.create({ kind: "cash", stack: TABLE.stack, sb: 1, bb: 2, btn: 0, ko: true, seed, seats: [{ name: "You", you: true }, ...TABLE.seats.map(([name, style]) => ({ name, style }))] });
  T.seats.forEach((s, i) => { Object.assign(s, { base: s.style, temper: 0, gear: "", mood: null }); if (!i) return; const id = TABLE.seats[i - 1][2], [v, r] = B.typical(s); s.seen = { n: 60, v: Math.round(v * 60), r: Math.round(r * 60), b: 20, c: 10, sd: 6 }; s.ploys = { [id]: .95 }; s.plot = {}; Sc.reveal(T, i, id); }); T.seats[1].stack = TABLE.his; return T;
}
// he has seen enough: the big bets are the bluffs now
function lakeTurn(T) { const s = T.seats[1]; s.ploys = { mirror: .95 }; s.plot = {}; if (s.out) delete s.out.scale; Sc.reveal(T, 1, "mirror"); }
const lead = T => T.seats[0].stack - T.seats[1].stack;

const Week = { TABLE, lakeTable, lakeTurn, lead, use, data, tapes, nights, byN, of, wall, asked, end, stopped, right, answer, tired, view, label, clock, done, solved, ready, past, open, free, next, told, all, NEED, WALL, LAST, LAKE };
if (node) module.exports = Week; else root.Week = Week;
})(typeof self !== "undefined" ? self : this);
