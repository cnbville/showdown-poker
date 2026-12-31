/* Omaha: 4 cards of your own, and a hand is exactly 2 of them with exactly 3 of the shared ones. This file knows what 4 cards are worth, before the flop and on every board, and what can still come.
   Cards are numbers from 0 to 51, as in table.js. The trick that makes it fast: for a board every pair of cards gets its rank once (pairs). Then a hand of 4 is the best of its 6 pairs, and a thousand hands take no time.
   It draws nothing and knows no players (omaha-bots.js, omaha-coach.js). In Node it exports the same object. */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, P = node ? require("./poker.js") : root.Poker, Tb = node ? require("./table.js") : root.Table, { rank, POP, STR, THREE } = Tb;
const N = 52, hi = m => 31 - Math.clz32(m), bits = (m, n) => { let v = 0; for (let k = 0; k < n; k++) { if (m) { const h = hi(m); v = v << 4 | h + 1; m ^= 1 << h; } else v <<= 4; } return v; };

/* ---------- before the flop ---------- */
/* How good 4 cards are to begin with. Counted: 24,000 hands on 20,000 boards, each against 3 others who mostly hold something playable. What came out is, within less than a percent, the sum of these parts, in
   chances out of 100 to win such a pot: a pair by its rank, 2 or 3 cards of a suit by the highest of them, 2 ranks by how far apart they are (low, middle, high ones), 3 and 4 ranks that sit together, single high cards */
const PAIR = [2.4, 2.3, 2.4, 2.3, 3, 3.3, 3.9, 4.5, 5.3, 6.9, 8.9, 11.4, 14.5], RANK = [-1.2, -.6, -.2, .6, .1, 0, .1, -.3, .5, .3, .3, .7, 2], S2 = [0, 2.1, 2.4, 2.6, 2.7, 2.5, 2.5, 2.8, 2.8, 3.2, 3.7, 4.1, 4.5], S3 = [0, 0, 1.6, 1.7, 2.2, 2, 2, 2.3, 2.1, 2.5, 3, 3.3, 3.6];
const GAP = [[1.5, 2.3, 2.8], [1.4, 1.7, 2.3], [.8, 1, 1.7], [.2, .3, .9]], TRI = [[-1.2, -1.6, -1.9], [-.7, -.8, -1.1], [-.3, -.2, -.4]], ROW = [[-.9, -.9], [-.3, 0], [-.7, .2], [-.3, .4]];
// the sums of all hands in order: every 40th part. So a sum becomes a place: .1 is better than 90 of 100 hands
const ORDER = [4.3, 16.7, 17.6, 18.1, 18.4, 18.8, 19, 19.3, 19.5, 19.8, 20, 20.2, 20.4, 20.6, 20.8, 21, 21.2, 21.4, 21.6, 21.9, 22.1, 22.3, 22.5, 22.8, 23, 23.3, 23.6, 23.8, 24.1, 24.4, 24.8, 25.2, 25.6, 26, 26.7, 27.4, 28.3, 29.6, 31.6, 35, 51.4];
// the parts of a hand: pair, suit, near (cards that make straights together), high, and all of it
function parts(h) {
  const n = new Uint8Array(13), top = [-1, -1, -1, -1], many = [0, 0, 0, 0], d = []; for (const x of h) { const r = x % 13, s = x / 13 | 0; n[r]++; many[s]++; if (r > top[s]) top[s] = r; }
  const o = { pair: 0, suit: 0, near: 0, high: 0, all: 13.6 }; let two = 0;
  for (let r = 12; r >= 0; r--) if (n[r]) { d.push(r); o.high += RANK[r]; if (n[r] === 2) { o.pair += PAIR[r]; two++; } else if (n[r] === 3) o.pair += r - 9.5; else if (n[r] === 4) o.pair -= 9; } if (two === 2) o.pair += 1.8;
  for (let s = 0; s < 4; s++) if (many[s] > 1) o.suit += many[s] === 2 ? S2[top[s]] : many[s] === 3 ? S3[top[s]] : 2.2;
  for (let i = 0; i < d.length; i++) for (let j = i + 1; j < d.length; j++) { const g = d[i] - d[j]; if (g < 5) o.near += GAP[g - 1][d[j] > 6 ? 2 : d[j] > 3 ? 1 : 0]; }
  for (let i = 0; i + 2 < d.length; i++) { const g = d[i] - d[i + 2]; if (g < 5) o.near += TRI[g - 2][d[i + 2] > 5 ? 2 : d[i + 2] > 2 ? 1 : 0]; } if (d.length === 4 && d[0] - d[3] < 7) o.near += ROW[d[0] - d[3] - 3][d[3] > 4 ? 1 : 0];
  o.all += o.pair + o.suit + o.near + o.high; return o;
}
// where a hand stands among all hands: 0 is the best one, 1 the worst
function place(v) { let a = 0, b = 40; if (v <= ORDER[0]) return 1; if (v >= ORDER[40]) return 0; while (b - a > 1) { const m = a + b >> 1; if (ORDER[m] <= v) a = m; else b = m; } return 1 - (a + (v - ORDER[a]) / (ORDER[b] - ORDER[a])) / 40; }
const start = h => place(parts(h).all);
// How many hands are really better, for the words. Among the best 2 of 100 the place above is too coarse for that: .02 stands for 8 of 1,000 hands. The players and all counts go by the place, so it stays as it is
const TRUE = [[0, 0], [.01, .0007], [.015, .002], [.0175, .0046], [.02, .008], [.0225, .015], [.025, .0244]], share = x => { if (x >= .025) return x; let k = 1; while (TRUE[k][0] <= x) k++; const [a, b] = TRUE[k - 1], [c, d] = TRUE[k]; return b + (d - b) * (x - a) / (c - a); };

/* ---------- every pair of cards on a board ---------- */
// the rank of 5 cards by their ranks alone, without a flush. The same number as rank() in table.js
function plain(a, b, x, y, z) {
  const A = 1 << a, B = 1 << b, X = 1 << x, Y = 1 << y, Z = 1 << z, all = A | B | X | Y | Z, odd = A ^ B ^ X ^ Y ^ Z, n = POP[all];
  if (n === 5) return STR[all] ? 4 << 20 | STR[all] : bits(all, 5);
  if (n === 4) { const p = all ^ odd; return 1 << 20 | hi(p) + 1 << 12 | bits(odd, 3); }
  if (n === 3) { if (odd !== all) { const two = all ^ odd, p = hi(two), q = hi(two ^ 1 << p); return 2 << 20 | p + 1 << 8 | q + 1 << 4 | hi(odd) + 1; } for (const t of [a, b, x]) if ((a === t) + (b === t) + (x === t) + (y === t) + (z === t) === 3) return 3 << 20 | t + 1 << 8 | bits(all ^ 1 << t, 2); }
  const t = hi(odd), u = hi(all ^ odd); return (a === t) + (b === t) + (x === t) + (y === t) + (z === t) === 3 ? 6 << 20 | t + 1 << 4 | u + 1 : 7 << 20 | u + 1 << 4 | t + 1;
}
// the rank that 2 cards make with 3 of the board, for every 2 cards that are not on it: R[a * 52 + b], both ways round
const flat = new Int32Array(169), five = [0, 0, 0, 0, 0];
function pairs(board) {
  const R = new Int32Array(N * N), T3 = THREE[board.length], r = board.map(x => x % 13), many = [0, 0, 0, 0], on = new Uint8Array(N); board.forEach(x => { many[x / 13 | 0]++; on[x] = 1; });
  for (let a = 0; a < 13; a++) for (let b = a; b < 13; b++) { let top = 0; for (const t of T3) { const v = plain(a, b, r[t[0]], r[t[1]], r[t[2]]); if (v > top) top = v; } flat[a * 13 + b] = flat[b * 13 + a] = top; }
  for (let a = 0; a < N; a++) { if (on[a]) continue; const row = a % 13 * 13, to = a * N; for (let b = a + 1; b < N; b++) if (!on[b]) R[to + b] = R[b * N + a] = flat[row + b % 13]; }
  for (let s = 0; s < 4; s++) if (many[s] > 2) for (const t of T3) { const x = board[t[0]], y = board[t[1]], z = board[t[2]]; if ((x / 13 | 0) !== s || (y / 13 | 0) !== s || (z / 13 | 0) !== s) continue; five[2] = x; five[3] = y; five[4] = z;
    for (let a = s * 13; a < s * 13 + 13; a++) { if (on[a]) continue; five[0] = a; for (let b = a + 1; b < s * 13 + 13; b++) { if (on[b]) continue; five[1] = b; const v = rank(five, 5); if (v > R[a * N + b]) R[a * N + b] = R[b * N + a] = v; } } }
  return R;
}
// the rank of 4 cards on a board, from its table
const best = (R, a, b, c, d) => { let v = R[a * N + b], w = R[a * N + c]; if (w > v) v = w; w = R[a * N + d]; if (w > v) v = w; w = R[b * N + c]; if (w > v) v = w; w = R[b * N + d]; if (w > v) v = w; w = R[c * N + d]; return w > v ? w : v; };

/* ---------- hands at random ---------- */
// n hands of 4 cards from what is not in dead, one after the other in a flat list
function deal(n, dead, rng) {
  const deck = []; for (let x = 0; x < N; x++) if (!dead.includes(x)) deck.push(x); const m = deck.length, out = new Uint8Array(n * 4);
  for (let k = 0; k < n; k++) for (let j = 0; j < 4; j++) { const i = j + Math.floor(rng() * (m - j)), t = deck[j]; deck[j] = deck[i]; deck[i] = t; out[k * 4 + j] = deck[j]; } return out;
}
// what share of a sorted list is below x, equal ones count half
function below(L, x) { let a = 0, b = L.length; const n = b; while (a < b) { const m = a + b >> 1; if (L[m] < x) a = m + 1; else b = m; } let c = a; b = n; while (c < b) { const m = c + b >> 1; if (L[m] <= x) c = m + 1; else b = m; } return (a + c) / 2 / n; }

/* ---------- a board, and what can still come ---------- */
/* What 4 cards are worth on a board depends on what others hold and on what still comes. So the board is played on to its end in some ways (all of them the same for everybody), with SAMPLE hands at random.
   now: the share of all hands that this one beats today. e: how often it beats one of them in the end. s: how often it beats a hand from the better third, the kind people go on with. t: how often it beats one of the best
   ninth, the kind they raise with. top: how often it ends among the best 6 of 100, where nobody has to be afraid of a higher one. z: its place among all hands on this board, with all of that weighed. 1 is the best */
const SAMPLE = 360, WAYS = { 3: 60, 4: 44, 5: 1 }, memo = new Map(), quick = new Map(), sorted = L => Int32Array.from(L).sort();
const worth = (f, come) => come ? .45 * f.now + .55 * f.e + .5 * f.top : f.now;
// lite: fewer hands and ways, for the many boards that the coach looks ahead to
function look(board, lite) {
  const kept = lite ? quick : memo, SAMPLE = lite ? 126 : 360, key = board.slice(0, 3).sort((a, b) => a - b).join(".") + "/" + board.slice(3).join("."), had = kept.get(key); if (had) return had; if (kept.size > 450) kept.clear();
  const rng = P.seeded(board.reduce((a, x) => Math.imul(a, 31) + x + 1 >>> 0, 7)), come = 5 - board.length, R = pairs(board), deck = []; for (let x = 0; x < N; x++) if (!board.includes(x)) deck.push(x);
  const ways = []; if (!come) ways.push([]); else if (come === 1) P.shuffle(deck.slice(), rng).slice(0, lite ? 22 : WAYS[4]).forEach(x => ways.push([x])); else { const d = P.shuffle(deck.slice(), rng), m = d.length; for (let k = 0; ways.length < WAYS[3]; k++) ways.push([d[k % m], d[(k * 17 + 7 + (k / m | 0) * 5) % m]].sort((a, b) => a - b)); }
  const H = deal(SAMPLE, board, rng), B = { board, come, R, H, ways: ways.filter(w => w.length < 2 || w[0] !== w[1]).map(add => ({ add, R: come ? pairs([...board, ...add]) : R })) }, at = (Q, k) => best(Q, H[k * 4], H[k * 4 + 1], H[k * 4 + 2], H[k * 4 + 3]);
  const today = Array.from({ length: SAMPLE }, (_, k) => at(R, k)); B.ref = sorted(today); B.ways.forEach(w => { const [x, y] = w.add; w.all = Array.from({ length: SAMPLE }, (_, k) => { const i = k * 4; for (let j = i; j < i + 4; j++) if (H[j] === x || H[j] === y) return -1; return at(w.R, k); }); w.ref = sorted(w.all.filter(v => v >= 0)); });
  // the better third and the best ninth, by what they are and what they can become. When both of the last aces come on a board with 2 aces, none of the best hands is left, and the next ones take their place
  const W = today.map((_, k) => worth(read(B, H[k * 4], H[k * 4 + 1], H[k * 4 + 2], H[k * 4 + 3], true), come)), by = W.map((v, k) => k).sort((a, b) => W[b] - W[a]); B.W = Float64Array.from(W).sort();
  B.ways.forEach(w => { w.good = sorted(by.slice(0, SAMPLE / 3 | 0).map(k => w.all[k]).filter(v => v >= 0)); w.great = sorted(by.slice(0, SAMPLE / 9 | 0).map(k => w.all[k]).filter(v => v >= 0)); if (!w.good.length) w.good = w.ref; if (!w.great.length) w.great = w.good; }); kept.set(key, B); return B;
}
function read(B, a, b, c, d, first) {
  const o = { now: below(B.ref, best(B.R, a, b, c, d)), e: 0, s: 0, t: 0, top: 0, z: 0 }; let n = 0;
  for (const w of B.ways) { const [x, y] = w.add; if (a === x || b === x || c === x || d === x || y !== undefined && (a === y || b === y || c === y || d === y)) continue; const v = best(w.R, a, b, c, d), p = below(w.ref, v); o.e += p; if (p >= .94) o.top++; if (!first) { o.s += below(w.good, v); o.t += below(w.great, v); } n++; }
  if (n) { o.e /= n; o.s /= n; o.t /= n; o.top /= n; } if (!first) o.z = below(B.W, worth(o, B.come)); return o;
}

/* ---------- in words ---------- */
// hole and board are cards as text here, "Kh"
const { ID, best4, rank4 } = Tb, low = x => x.toLowerCase(), one = v => low(P.RNAME[v]), many = v => low(P.PLUR[v]), an = w => (/^[ae]/.test(w) ? "an " : "a ") + w, list = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1], nums = L => L.map(c => ID[c]);
const SUITS = { s: "spades", h: "hearts", d: "diamonds", c: "clubs" }, COUNT = ["no", "one", "two", "three", "four"];
// 4 cards before the flop: "a pair of aces, a king and a seven, with two hearts". The "with" is there because of "seven and two, two hearts"
function startWords(hole) {
  const v = hole.map(P.rv).sort((a, b) => b - a), n = {}, su = {}; v.forEach(x => { n[x] = (n[x] || 0) + 1; }); hole.forEach(c => { su[c[1]] = (su[c[1]] || 0) + 1; }); const more = [...new Set(v)].filter(x => n[x] > 1).map(x => n[x] === 2 ? `a pair of ${many(x)}` : `${COUNT[n[x]]} ${many(x)}`), rest = [...new Set(v)].filter(x => n[x] === 1);
  const suits = Object.entries(su).filter(x => x[1] > 1); return `${list([...more, ...rest.map(x => more.length ? an(one(x)) : one(x))])}, ${suits.length === 2 ? `with two ${SUITS[suits[0][0]]} and two ${SUITS[suits[1][0]]}` : suits.length ? `with ${COUNT[suits[0][1]]} ${SUITS[suits[0][0]]}` : "all four suits"}`;
}
// what 4 cards make with the board, in words that say which of it is yours: "three nines, a set"
function tell(hole, board) {
  if (board.length < 3) return startWords(hole); const b = best4(hole, board), [c, x, y] = b.score, m = b.mine.map(P.rv), v = board.map(P.rv), top = Math.max(...v), on = z => v.filter(r => r === z).length, own = z => m.filter(r => r === z).length;
  if (!c) return "no pair yet"; if (c === 1) return own(x) === 2 ? `a pair of ${many(x)} in your hand` : own(x) ? `${x === top ? "top pair" : new Set(v.filter(r => r > x)).size === 1 ? "second pair" : "a low pair"}, ${many(x)}` : `nothing of your own: the pair of ${many(x)} is on the table`;
  if (c === 2) return own(x) === 1 && own(y) === 1 ? `two pair, ${many(x)} and ${many(y)}` : own(x) === 2 || own(y) === 2 ? `your ${many(own(x) === 2 ? x : y)} and the pair on the table` : own(x) || own(y) ? `a pair of ${many(own(x) ? x : y)} next to the pair on the table` : `the two pair on the table`;
  if (c === 3) return own(x) === 2 ? `three ${many(x)}, a set` : own(x) ? `three ${many(x)}, two of them on the table` : `the three ${many(x)} on the table`; return P.said(b.name);
}
/* How good that is. better: how many pairs of cards somebody else could hold that beat you now, by the kind of hand, all: out of how many. nuts: nothing beats you */
function rivals(hole, board) {
  const B = nums(board), H = nums(hole), R = pairs(B), dead = new Uint8Array(N), me = best(R, ...H), by = {}; let better = 0, all = 0; [...B, ...H].forEach(x => { dead[x] = 1; });
  for (let a = 0; a < N; a++) if (!dead[a]) for (let b = a + 1; b < N; b++) if (!dead[b]) { const r = R[a * N + b]; all++; if (r > me) { better++; by[r >> 20] = (by[r >> 20] || 0) + 1; } } return { nuts: !better, better, all, by };
}
/* The cards that still help: straight, flush, full (a full house or better), any of these three, and best: how many of them give you the best hand there can be then. Only for hands that are not there yet */
function outs(hole, board) {
  const o = { straight: 0, flush: 0, full: 0, any: 0, best: 0, left: 0 }; if (board.length > 4) return o; const B = nums(board), H = nums(hole), had = rank4(H, B) >> 20;
  for (let c = 0; c < N; c++) { if (B.includes(c) || H.includes(c)) continue; o.left++; const b = [...B, c], r = rank4(H, b), k = r >> 20; if (k <= had || k < 4) continue; o[k === 4 ? "straight" : k === 5 ? "flush" : "full"]++; o.any++; const R = pairs(b); let top = 0; for (let i = 0; i < N * N; i++) if (R[i] > top) { const x = i / N | 0, y = i % N; if (!H.includes(x) && !H.includes(y)) top = R[i]; } if (r >= top) o.best++; } return o;
}

const Omaha = { N, parts, place, start, share, plain, pairs, best, deal, below, look, read, SAMPLE, startWords, tell, rivals, outs };
if (node) module.exports = Omaha; else root.Omaha = Omaha;
})(typeof window !== "undefined" ? window : globalThis);
