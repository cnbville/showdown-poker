/* Floor!: one night as the person in the black jacket. Whenever people at the tables argue about chips or rules, you are called, and you decide. jacket.js is the page, the words, the tables and the answers are in tales/floor.js.
   36 calls in 6 levels, one after the other. For each call you may ask 2 questions, look into the book, and then decide, one time. Whoever decides wrong hears the bell, and the right thing counts all the same: the story goes on in the same way for everybody. At the end stands the question who has brought the chip along that is one too many.
   Rules only, no drawing, so it also runs in Node */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, P = node ? require("./poker.js") : root.Poker;
let W = { calls: [], levels: [], book: [], people: {}, end: { Q: [] } };
const words = x => { if (x) W = x; return W; };
// where it is kept: with the tapes (store.js), by these numbers
const BASE = 140, END = 139, ASKS = 2;
const calls = () => W.calls, call = k => W.calls[k - 1] || null, key = k => k === "end" ? END : BASE + k, at = (S, k) => S[key(k)] || null, done = (S, k) => !!(at(S, k) && at(S, k).ok);
/* p: { q: how many questions of this call are decided, by: what you have asked, no: what you have decided, one after the other, e: how often the bell has rung, ok: the call is over }
   For the end: no: wrong answers to the open question, m: what is marked, e: wrong answers in all */
const fresh = () => ({ q: 0, by: [], no: [], e: 0, ok: 0, m: [], s: [], h: 0, g: [], at: 0 });

/* ---------- the way through the night ---------- */
const next = S => { for (let k = 1; k <= calls().length; k++) if (!done(S, k)) return k; return 0; }, open = (S, k) => k === "end" ? !next(S) && calls().length > 0 : k >= 1 && k <= calls().length && (done(S, k) || k === next(S));
const level = k => W.levels[W.calls[k - 1].lv - 1], first = k => k === 1 || W.calls[k - 2].lv !== W.calls[k - 1].lv, of = lv => W.calls.map((c, i) => i + 1).filter(k => W.calls[k - 1].lv === lv);
const count = S => W.calls.filter((c, i) => done(S, i + 1)).length, clean = S => W.calls.filter((c, i) => done(S, i + 1) && !at(S, i + 1).e).length;

/* ---------- one call ---------- */
// what somebody has put in: "500 | 500 500" are 2 piles. A number that is no chip is laid down in the chips there are
const KINDS = [25000, 5000, 1000, 500, 100], lay = n => { const L = []; for (const c of KINDS) while (n >= c) { L.push(c); n -= c; } return L; };
const piles = put => String(put || "").split("|").map(x => x.trim()).filter(Boolean).map(x => { const L = x.split(/\s+/).map(Number); return L.length === 1 && !KINDS.includes(L[0]) ? lay(L[0]) : L; }), worth = put => piles(put).reduce((a, L) => a + L.reduce((x, y) => x + y, 0), 0);
// the table as it looks at question i: everything that has changed until then
function table(c, i) { const S = c.T.S.map(x => ({ ...x })); c.Q.slice(0, i + 1).forEach(q => { for (const n in q.set || {}) Object.assign(S.find(x => x.n === +n), q.set[n]); }); return { ...c.T, S }; }
// what is said: some of it only after an earlier call went well or badly
const lines = (c, S) => c.L.filter(([, , when]) => { if (!when) return true; const k = +when.replace("!", ""), p = at(S, k); return !!p && (when[0] === "!" ? p.e > 0 : !p.e); });
const asked = (c, p) => p.ok ? null : c.Q[p.q] || null, left = (c, p) => p.ok ? 0 : Math.max(0, Math.min(c.n || ASKS, c.A.length) - p.by.length);
function ask(c, p, i) { if (!c.A[i] || p.by.includes(i) || !left(c, p)) return false; p.by.push(i); return true; }
// the first answer in the words is the right one, so they are mixed. Always in the same way
function order(k, i, n) { const L = Array.from({ length: n }, (_, j) => j), r = P.seeded(k * 105 + i * 37 + 7); for (let j = n - 1; j > 0; j--) { const x = Math.floor(r() * (j + 1)); [L[j], L[x]] = [L[x], L[j]]; } return L; }
const right = q => q.k === "pick" ? 0 : q.a, good = (q, x) => q.k === "draw" ? Number.isInteger(x) && x >= 0 && x < q.cards.length : x === right(q);
/* You decide. Changes p. Gives back { ok, q } or null when there is nothing to decide */
function decide(c, p, x) { const q = asked(c, p); if (!q) return null; const ok = good(q, x); p.no.push(x); if (!ok) p.e++; p.q++; if (p.q >= c.Q.length) p.ok = 1; return { ok, q }; }

/* ---------- the end ---------- */
const last = p => p.ok ? null : W.end.Q[p.q] || null;
/* One answer at the end. Here you may try again. Gives back { ok, n: how many of the marks were right, off: how many were too many } */
function solve(p, x) {
  const q = last(p); if (!q) return null; const n = q.k === "mark" ? x.filter(v => q.a.includes(v)).length : 0, off = q.k === "mark" ? x.length - n : 0, ok = q.k === "mark" ? n === q.a.length && !off : x === 0;
  if (!ok) { p.no = [...(p.no || []), q.k === "mark" ? n : x].slice(-9); p.e = (p.e || 0) + 1; return { ok, n, off }; } p.q++; p.no = []; if (p.q >= W.end.Q.length) p.ok = 1; return { ok, n, off };
}
const over = S => done(S, "end");
// words between quotation marks. Some of them stop in the middle to say what somebody does: then the last mark is already there
const quote = t => { const a = (t.match(/“/g) || []).length + 1, b = (t.match(/”/g) || []).length; return `“${t}${a > b ? "”" : ""}`; };

const Floor = { words, calls, call, key, at, done, fresh, next, open, level, first, of, count, clean, KINDS, lay, piles, worth, table, lines, asked, left, ask, order, right, good, decide, last, solve, over, quote, BASE, END, ASKS };
if (node) module.exports = Floor; else root.Floor = Floor;
})(typeof self !== "undefined" ? self : this);
