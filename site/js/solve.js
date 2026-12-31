/* The last card with all hands at once. Two people have a range each (every two cards they can hold, with a weight), all 5 cards are on the table, and there is money in the middle.
   Here: who wins what with every hand (duel), the plan that nobody can take anything from (solve, a few hundred rounds in which each side learns from what it could have done better),
   and the best answer to a plan somebody else has made (best). No page here: faceup.js has the situations and draws them. The numbers are in the unit of the pot and the stacks that are passed in.
   The tree of one last card: the first one checks or bets one of the sizes. After a check the other one checks or bets. A bet can be folded, called or raised once, a raise can be folded or called. */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, rank = (node ? require("./table.js") : root.Table).rank;
/* a range for a board: list of [a, b, weight], a and b are numbers of cards (0 to 51). Hands that share a card with the board are left out. They come back sorted by strength, the weakest first */
function range(list, board) {
  const dead = new Uint8Array(52); board.forEach(x => { dead[x] = 1; }); const buf = new Array(7), L = list.filter(([a, b, w]) => w > 1e-6 && !dead[a] && !dead[b]).map(([a, b, w]) => { board.forEach((x, i) => { buf[i] = x; }); buf[5] = a; buf[6] = b; return { a, b, w, v: rank(buf, 7) }; }).sort((x, y) => x.v - y.v);
  return { n: L.length, a: Uint8Array.from(L, x => x.a), b: Uint8Array.from(L, x => x.b), w: Float64Array.from(L, x => x.w), v: Float64Array.from(L, x => x.v), at: new Map(L.map((x, i) => [x.a * 52 + x.b, i])) };
}
const other = (me, foe) => { const s = new Int32Array(me.n); for (let i = 0; i < me.n; i++) { const k = foe.at.get(me.a[i] * 52 + me.b[i]); s[i] = k == null ? (foe.at.get(me.b[i] * 52 + me.a[i]) ?? -1) : k; } return s; };
/* What each of my hands wins when the cards are shown: win for a better hand, tie, lose. r says how often the other one gets here with each hand. Hands that need the same card cannot meet */
function shown(me, foe, same, r, win, tie, lose, out) {
  const less = new Float64Array(52), eq = new Float64Array(52); let sumL = 0, all = 0; const every = new Float64Array(52); for (let j = 0; j < foe.n; j++) { all += r[j]; every[foe.a[j]] += r[j]; every[foe.b[j]] += r[j]; }
  let j = 0, i = 0; while (i < me.n) {
    const v = me.v[i]; while (j < foe.n && foe.v[j] < v) { sumL += r[j]; less[foe.a[j]] += r[j]; less[foe.b[j]] += r[j]; j++; }
    let k = j, sumE = 0; const seen = []; while (k < foe.n && foe.v[k] === v) { sumE += r[k]; eq[foe.a[k]] += r[k]; eq[foe.b[k]] += r[k]; seen.push(foe.a[k], foe.b[k]); k++; }
    for (; i < me.n && me.v[i] === v; i++) { const a = me.a[i], b = me.b[i], me2 = same[i] >= 0 ? r[same[i]] : 0, L = sumL - less[a] - less[b], E = sumE - eq[a] - eq[b] + me2, A = all - every[a] - every[b] + me2; out[i] += L * win + E * tie + (A - L - E) * lose; }
    for (const c of seen) eq[c] = 0;
  }
}
// what each of my hands gets when somebody folds: the same amount for every hand they can have
function folded(me, foe, same, r, get, out) {
  let all = 0; const every = new Float64Array(52); for (let j = 0; j < foe.n; j++) { all += r[j]; every[foe.a[j]] += r[j]; every[foe.b[j]] += r[j]; } for (let i = 0; i < me.n; i++) out[i] += get * (all - every[me.a[i]] - every[me.b[i]] + (same[i] >= 0 ? r[same[i]] : 0));
}
/* The tree. sizes: bets in parts of the pot, for the first one and for the second one. up: a raise puts in the bet that many times, 0: nobody raises. Everything ends at the stack
   A node: { who, from: the decision that who made before [node, move], by: the bet of the other one that has to be answered [node, move], moves: [{ k: "check" | "bet" | "fold" | "call" | "raise", to, next }] }, or an end: { end: "fold", who: who folded } | { end: "show" } with in: what each of them has put in on this card */
function tree(pot, stack, sizes, up = 3) {
  const fit = x => Math.min(stack, Math.round(x * 100) / 100), uniq = L => [...new Set(L.map(f => fit(f * pot)))].filter(x => x > 0), nodes = [];
  const add = n => { n.id = nodes.length; nodes.push(n); return n; }, show = put => ({ end: "show", put }), gone = (who, put) => ({ end: "fold", who, put });
  const face = (who, put, last, from, by) => { const to = put[1 - who], n = add({ who, put, to, from, by, moves: [] }), paid = put.slice(); paid[who] = to; n.moves.push({ k: "fold", next: gone(who, put) }, { k: "call", to, next: show(paid) }); if (up && !last && to < stack) { const r = fit(Math.max(to * up, to * 2)), p2 = put.slice(); p2[who] = r; n.moves.push({ k: "raise", to: r, next: face(1 - who, p2, true, by, [n.id, 2]) }); } return n; };
  const top = add({ who: 0, put: [0, 0], to: 0, from: null, moves: [] }), second = add({ who: 1, put: [0, 0], to: 0, from: null, moves: [] }), bet = (n, x, m, from) => { const put = [0, 0]; put[n.who] = x; return { k: "bet", to: x, next: face(1 - n.who, put, false, from, [n.id, m]) }; };
  second.moves.push({ k: "check", next: show([0, 0]) }, ...uniq(sizes[1]).map((x, m) => bet(second, x, m + 1, [top.id, 0]))); top.moves.push({ k: "check", next: second }, ...uniq(sizes[0]).map((x, m) => bet(top, x, m + 1, null)));
  return { top, second, nodes, pot, stack };
}
function duel(ranges, pot, stack, sizes, up) { const [A, Z] = ranges; return { R: ranges, same: [other(A, Z), other(Z, A)], t: tree(pot, stack, sizes, up) }; }
// what player p gets at an end for each hand
function ended(D, e, p, r, out) {
  const me = D.R[p], foe = D.R[1 - p], { pot } = D.t; if (e.end === "fold") folded(me, foe, D.same[p], r, e.who === p ? -e.put[p] : pot + e.put[1 - p], out); else { const x = e.put[p]; shown(me, foe, D.same[p], r, pot + x, pot / 2, -x, out); }
}
/* One walk through the tree for player p. S: how both play at every node, r: how often the other one gets here with each hand, what: "play" (add up what p gets as it is played),
   "best" (p takes the best move with every hand), "learn" (as "play", and D.more keeps what every move would have won on top), "each" (as "play", and D.each keeps what every move gets). Comes back with what each hand of p gets */
function walk(D, n, p, r, S, what) {
  const me = D.R[p], out = new Float64Array(me.n); if (n.end) { ended(D, n, p, r, out); return out; } const k = n.moves.length, s = S[n.id];
  if (n.who !== p) { const foe = D.R[1 - p]; for (let m = 0; m < k; m++) { const q = new Float64Array(foe.n); let any = 0; for (let j = 0; j < foe.n; j++) any += q[j] = r[j] * s[j * k + m]; if (any > 1e-12) { const v = walk(D, n.moves[m].next, p, q, S, what); for (let i = 0; i < me.n; i++) out[i] += v[i]; } } return out; }
  const V = n.moves.map(x => walk(D, x.next, p, r, S, what));
  if (what === "best") { const pick = D.pick && (D.pick[n.id] = new Uint8Array(me.n)); for (let i = 0; i < me.n; i++) { let b = 0; for (let m = 1; m < k; m++) if (V[m][i] > V[b][i] + 1e-12) b = m; out[i] = V[b][i]; if (pick) pick[i] = b; } return out; }
  for (let i = 0; i < me.n; i++) { let x = 0; for (let m = 0; m < k; m++) x += V[m][i] * s[i * k + m]; out[i] = x; }
  if (what === "each") D.each[n.id] = V; if (what === "learn") { const g = D.more[n.id]; for (let i = 0; i < me.n; i++) for (let m = 0; m < k; m++) g[i * k + m] = V[m][i] - out[i]; } return out;
}
const fresh = D => D.t.nodes.map(n => { const k = n.moves.length; return new Float64Array(D.R[n.who].n * k).fill(1 / k); });
// how much a whole range gets on average, with everything the other one can have
const total = (D, p, v) => { let x = 0; const me = D.R[p]; for (let i = 0; i < me.n; i++) x += me.w[i] * v[i]; return x / D.meet; };
function meet(D) { const one = new Float64Array(D.R[0].n); folded(D.R[0], D.R[1], D.same[0], D.R[1].w, 1, one); let x = 0; for (let i = 0; i < one.length; i++) x += D.R[0].w[i] * one[i]; return x; }
// the same for all hands of a group: the average, by how often each of them is there
function alike(x, G, w, k) { const z = new Float64Array((Math.max(...G) + 1) * k), all = new Float64Array(z.length / k); G.forEach((g, i) => { all[g] += w[i]; for (let m = 0; m < k; m++) z[g * k + m] += w[i] * x[i * k + m]; }); G.forEach((g, i) => { for (let m = 0; m < k; m++) x[i * k + m] = z[g * k + m] / all[g]; }); }
/* The plan nobody can take anything from: both sides play against each other, and after every round each hand plays the moves more often that would have won more (regret matching: only gains are kept,
   later rounds count more). fixed: { id of a node: how it is played there } stays as it is. groups: [the group of every hand of the first one, or null, the same for the second one]: hands of one group play alike.
   Comes back with S (how both play at every node), what each of them gets, and off: how much the best answers could still take, in parts of the pot */
function solve(D, rounds = 300, fixed = {}, groups = [null, null]) {
  const N = D.t.nodes, zero = () => N.map(n => new Float64Array(D.R[n.who].n * n.moves.length)), gain = zero(), sum = zero(), S = fresh(D); D.more = zero(); D.meet = meet(D); for (const id in fixed) S[id] = fixed[id];
  for (let t = 1; t <= rounds; t++) for (const p of [0, 1]) {
    walk(D, D.t.top, p, D.R[1 - p].w, S, "learn");
    N.forEach((n, id) => {
      if (n.who !== p || fixed[id]) return; const k = n.moves.length, g = gain[id], more = D.more[id], s = S[id], z = sum[id], f = n.from, was = f && S[f[0]], kf = f && N[f[0]].moves.length; if (groups[p]) alike(more, groups[p], D.R[p].w, k);
      for (let i = 0; i < D.R[p].n; i++) { let a = 0; const here = f ? was[i * kf + f[1]] : 1; for (let m = 0; m < k; m++) { const q = i * k + m; g[q] = Math.max(0, g[q] + more[q]); a += g[q]; } for (let m = 0; m < k; m++) { const q = i * k + m; z[q] += t * here * s[q]; s[q] = a > 0 ? g[q] / a : 1 / k; } }
    });
  }
  const P = N.map((n, id) => { if (fixed[id]) return fixed[id]; const k = n.moves.length, z = sum[id], s = new Float64Array(z.length); for (let i = 0; i < D.R[n.who].n; i++) { let a = 0; for (let m = 0; m < k; m++) a += z[i * k + m]; for (let m = 0; m < k; m++) s[i * k + m] = a ? z[i * k + m] / a : 1 / k; } return s; });
  const get = [0, 1].map(p => total(D, p, walk(D, D.t.top, p, D.R[1 - p].w, P, "play"))), top = [0, 1].map(p => total(D, p, walk(D, D.t.top, p, D.R[1 - p].w, P, "best"))); return { S: P, get, off: [(top[0] - get[0]) / D.t.pot, (top[1] - get[1]) / D.t.pot] };
}
// the best answer of player p to a plan: what p gets, what is left for the other one, and which move p makes with every hand at every node (pick)
function best(D, p, S) { D.meet = D.meet || meet(D); D.pick = {}; const v = walk(D, D.t.top, p, D.R[1 - p].w, S, "best"), pick = D.pick; D.pick = null; const get = total(D, p, v); return { get, rest: D.t.pot - get, pick, v }; }
const Solve = { range, duel, tree, solve, best, walk, total, fresh, meet, shown, folded };
if (node) module.exports = Solve; else root.Solve = Solve;
})(typeof self !== "undefined" ? self : this);
