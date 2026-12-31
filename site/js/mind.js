/* Players who think. The habits in bots.js look at their own cards, the seat and the price. These players also ask what everybody can hold after all the moves so far,
   and what their own moves look like to the others. Everything in here comes from what the whole table can see: who did what, how much, the shared cards, and what people
   showed in earlier hands. So the coach reads them with the very same numbers, and nobody ever looks at a closed card. What a player adds is only which of the 1,326 pairs is their own.
   seat.mind marks such a player. Their style (bots.js) still says how many hands they play and how readily they bluff. */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, P = node ? require("./poker.js") : root.Poker, Tb = node ? require("./table.js") : root.Table, B = node ? require("./bots.js") : root.Bots, Sch = node ? require("./schemes.js") : root.Schemes, ODDS = (node ? require("./pairs.js") : root.Pairs).M;
const { ID, rank, mix } = Tb, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lift = x => 1 / (1 + Math.exp(-x));

/* ---------- the 1,326 pairs ---------- */
const N = 1326, A = new Uint8Array(N), Z = new Uint8Array(N), AT = new Int16Array(2704), CODE = new Uint8Array(N); {
  const at = {}; B.CODES.forEach((c, k) => { at[c] = k; }); let k = 0;
  for (let a = 0; a < 52; a++) for (let b = a + 1; b < 52; b++, k++) {
    const x = Math.max(a % 13, b % 13), y = Math.min(a % 13, b % 13), s = Math.floor(a / 13) === Math.floor(b / 13);
    A[k] = a; Z[k] = b; AT[a * 52 + b] = AT[b * 52 + a] = k; CODE[k] = at[x === y ? P.RANKS[x] + P.RANKS[x] : P.RANKS[x] + P.RANKS[y] + (s ? "s" : "o")];
  }
}
const pairAt = (a, b) => AT[a * 52 + b], pairOf = cards => pairAt(ID[cards[0]], ID[cards[1]]);

/* ---------- how often a pair wins ---------- */
/* A board and the ways it can end. Each run is a full board with all pairs in order from worst to best, so that counting a whole range against another one is a walk along the line.
   With four cards every fifth one is taken, with three every card comes once on the turn and once on the river, before the flop 160 boards stand for all of them */
const boards = new Map();
function prep(ids) {
  const key = ids.join(), old = boards.get(key); if (old) return old; if (boards.size > 24) boards.delete([...boards.keys()].find(k => k));
  const n = ids.length, dead = new Uint8Array(52); ids.forEach(c => { dead[c] = 1; }); const rest = []; for (let c = 0; c < 52; c++) if (!dead[c]) rest.push(c);
  const rng = P.seeded(mix(n, 77, ...ids)), more = []; if (n === 5) more.push([]); else if (n === 4) rest.forEach(c => more.push([c]));
  else if (n === 3) { const a = P.shuffle(rest.slice(), rng); a.forEach((c, k) => more.push([c, a[(k + 1) % a.length]])); } else for (let k = 0; k < 16; k++) { const a = P.shuffle(rest.slice(), rng); for (let j = 0; j < 10; j++) more.push(a.slice(j * 5, j * 5 + 5)); }
  const live = []; for (let k = 0; k < N; k++) if (!dead[A[k]] && !dead[Z[k]]) live.push(k);
  // o: the pairs of this run from worst to best, a and z: their two cards, e: where each group of equally good hands ends
  const buf = new Array(7), v = new Float64Array(live.length), runs = more.map(m => {
    const b = ids.concat(m), used = new Uint8Array(52); b.forEach((c, j) => { used[c] = 1; buf[j + 2] = c; }); let len = 0; for (const k of live) if (!used[A[k]] && !used[Z[k]]) { buf[0] = A[k]; buf[1] = Z[k]; v[len++] = rank(buf, 7) * 2048 + k; }
    const s = v.slice(0, len).sort(), o = new Uint16Array(len), a = new Uint8Array(len), z = new Uint8Array(len), e = []; for (let j = 0; j < len; j++) { const k = o[j] = s[j] % 2048; a[j] = A[k]; z[j] = Z[k]; if (j && Math.floor(s[j] / 2048) !== Math.floor(s[j - 1] / 2048)) e.push(j); } e.push(len); return { m, o, a, z, e: Uint16Array.from(e) };
  });
  const info = n ? B.boardInfo(ids) : null, g = new Uint16Array(N); if (info) live.forEach(k => { g[k] = B.group(A[k], Z[k], info); });
  const x = { ids, n, live: Uint16Array.from(live), runs, info, g }; boards.set(key, x); return x;
}
const low = new Float64Array(52), same = new Float64Array(52), part = new Float64Array(N), zero = new Float64Array(52);
/* For every pair: how often it beats everybody in Ws (weights over the pairs, one list per player), a tie counts half. Hands that need one of the same cards are left out.
   away: how often each of them has folded, which counts as beaten. step: only every so many runs, for a rougher and quicker count */
function share(X, Ws, away, step) {
  const out = new Float32Array(N), cnt = new Uint8Array(N), all = new Float64Array(52), live = X.live; step = X.runs.length > 20 && step || 1;
  // the weight of all pairs and of those with each card, once per player
  const base = Ws.map(W => { const c = new Float64Array(52); let t = 0; for (let j = 0; j < live.length; j++) { const k = live[j], x = W[k]; if (x) { t += x; c[A[k]] += x; c[Z[k]] += x; } } return { t, c }; });
  for (let r = 0; r < X.runs.length; r += step) {
    const { m, o, a, z, e } = X.runs[r], n = o.length;
    for (let w = 0; w < Ws.length; w++) {
      const W = Ws[w], gone = away ? away[w] : 0; let tot = base[w].t, cum = 0, i = 0; all.set(base[w].c); low.set(zero);
      // without the pairs that need a card of this board
      for (let x = 0; x < m.length; x++) { const c = m[x], row = c * 52; tot -= base[w].c[c]; for (let y = 0; y < x; y++) tot += W[AT[row + m[y]]]; for (let d = 0; d < 52; d++) if (d !== c) all[d] -= W[AT[row + d]]; }
      for (let q = 0; q < e.length; q++) {
        const j = e[q]; let sum = 0;
        if (j === i + 1) { const k = o[i], p = a[i], u = z[i], x = W[k], can = tot - all[p] - all[u] + x, f = can > 1e-6 ? gone + (1 - gone) * (cum - low[p] - low[u]) / can : .5; part[k] = w ? part[k] * f : f; if (x) { cum += x; low[p] += x; low[u] += x; } i = j; continue; }
        for (let y = i; y < j; y++) { const x = W[o[y]]; if (x) { sum += x; same[a[y]] += x; same[z[y]] += x; } }
        for (let y = i; y < j; y++) { const k = o[y], p = a[y], u = z[y], x = W[k], can = tot - all[p] - all[u] + x, f = can > 1e-6 ? gone + (1 - gone) * (cum - low[p] - low[u] + (sum - same[p] - same[u] + x) / 2) / can : .5; part[k] = w ? part[k] * f : f; }
        if (sum) { cum += sum; for (let y = i; y < j; y++) { const p = a[y], u = z[y]; low[p] += same[p]; same[p] = 0; low[u] += same[u]; same[u] = 0; } }
        i = j;
      }
    }
    for (let j = 0; j < n; j++) { const k = o[j]; out[k] += part[k]; cnt[k]++; }
  }
  for (let j = 0; j < live.length; j++) { const k = live[j]; if (cnt[k]) out[k] /= cnt[k]; } return out;
}

/* ---------- the table as it was ---------- */
const SLOT = { fold: 0, check: 1, call: 1, bet: 2, raise: 2 }, moved = e => e.i >= 0 && e.pot && e.a in SLOT;
// a number for everything that is known in front of entry k of the log: the same number means the same thoughts
const names = new WeakMap(), text = s => { let h = 7; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x9E3779B1) >>> 0; return h; };
function sign(T, k) {
  let x = names.get(T); if (!x || x.hand !== T.hand || x.know !== (T.know || 0)) { x = { hand: T.hand, know: T.know || 0, at: [mix(T.hand, T.btn, T.bb, T.ante, text(T.seats.map(s => [s.style, s.mind || 0, s.pos, s.from, s.seen.n, s.seen.v, s.seen.r, JSON.stringify(s.own || 0), JSON.stringify(s.mem || 0), ...(s.out ? [JSON.stringify([s.out, s.ploys, s.plot])] : [])].join()).join("|")))] }; names.set(T, x); }
  const L = T.log, a = x.at; if (a.length > L.length + 1) a.length = 1; while (a.length <= k) { const e = L[a.length - 1], y = T.signs ? Sch.trace(T, a.length - 1) : 0; a.push(mix(a[a.length - 1], e.i + 2, e.a.charCodeAt(0) * 256 + e.a.charCodeAt(1), e.to || 0, e.s, ...(e.cards || []).map(c => ID[c] + 1), ...(y ? [y] : []))); } return a[k];
}
// chips and players in front of entry k
function at(T, k) {
  const n = T.seats.length, st = T.seats.map(s => s.pos ? s.from : 0), gone = T.seats.map(s => !s.pos), inn = new Array(n).fill(0); let pot = 0, bet = T.bb, street = 0;
  for (let j = 0; j < k; j++) { const e = T.log[j]; if (e.a === "deal") { street = e.s; inn.fill(0); bet = 0; continue; } if (e.a === "fold") { gone[e.i] = true; continue; } if (e.n) { st[e.i] -= e.n; pot += e.n; if (e.a !== "ante") { inn[e.i] += e.n; bet = Math.max(bet, inn[e.i]); } } }
  return { st, gone, inn, pot, bet, street, ids: T.board.slice(0, street ? street + 2 : 0).map(c => ID[c]) };
}

/* ---------- what somebody can hold ---------- */
const PRIOR = { station: .3, rock: .22, lag: .18, tag: .3 };
// how well each kind of player fits a person, from what the table saw them do before the flop
function kinds(s) {
  if (B.KINDS.includes(s.style)) return [[s.style, 1]]; const { n, v, r } = s.seen;
  const l = B.KINDS.map(k => { const [a, b] = B.TYPICAL[k]; return Math.log(PRIOR[k]) + v * Math.log(a) + (n - v) * Math.log(1 - a) + r * Math.log(b) + (n - r) * Math.log(1 - b); }), m = Math.max(...l), w = l.map(x => Math.exp(x - m)), sum = w.reduce((a, b) => a + b, 0); return B.KINDS.map((k, i) => [k, w[i] / sum]).filter(x => x[1] > .04);
}
const memo = new Map(), once = (key, f) => { let x = memo.get(key); if (x === undefined) { if (memo.size > 900) memo.clear(); x = f(); memo.set(key, x); } return x; };
const ODD = .004, loose = (p, odd = ODD) => p * (1 - 2 * odd) + odd; // people do odd things now and then
const LIGHT = { UTG: .006, HJ: .01, CO: .022 }, hot = (T, j) => Math.max(0, (B.image(T, j) || {}).pre || 0); // how many re-raises of a person come with any 2 cards, by the seat they raise against, and how much more than usual they have raised lately
const byCode = f => { const v = B.CODES.map(f), out = new Float32Array(N); for (let k = 0; k < N; k++) out[k] = v[CODE[k]]; return out; };
const byGroup = (X, f) => { const v = new Map(), out = new Float32Array(N); for (const k of X.live) { const g = X.g[k]; let x = v.get(g); if (x === undefined) v.set(g, x = f(g)); out[k] = x; } return out; };
// a bet of a person as a mix of small, normal and big. Without steps between them: nobody plays a bet of 43% of the pot in another way than one of 41%
const sizing = f => { const a = clamp((f - .33) / .2, 0, 1), b = clamp((f - .66) / .28, 0, 1); return [1 - a, a - b, b]; };
// far more than the pot (all of it from three pots on): people do that with a very strong hand, now and then with nothing, and hardly ever with one pair. By group, against a big bet
const GIANT = [.35, .4, .12, .3, 1], giant = (f, c) => 1 - clamp(Math.log2(f / 1.2) / 1.3, 0, 1) * (1 - GIANT[c]);
// what a seat is up to (schemes.js) counts only once it has come out
const known = (q, s) => { if (q.own && !B.read(s)) q.own = null; if (q.s) q.s = Sch.open(q.s, s); return q; };
/* What seat j can hold in front of entry k: weights over the pairs, one list per kind of player that fits (w), and their sum. Every move counts by how likely each pair makes it */
function holds(T, j, k) {
  let m = k - 1; while (m >= 0 && !(T.log[m].i === j && moved(T.log[m]))) m--; const s = T.seats[j];
  if (m < 0) return once("h" + sign(T, 0) + ":" + j + (s.out && Sch.strong(T, j) ? "s" : ""), () => { const ks = s.mind ? [["mind", 1]] : kinds(s), w = ks.map(([, p]) => new Float32Array(N).fill(p)), sum = new Float32Array(N).fill(1); if (s.out && Sch.strong(T, j)) [...w, sum].forEach(W => { for (let h = 0; h < N; h++) if (B.TOP[B.CODES[CODE[h]]] >= .1) W[h] *= .03; }); return { ks, w, sum }; });
  return once("h" + sign(T, m + 1) + ":" + j, () => {
    const was = holds(T, j, m), e = T.log[m], a = SLOT[e.a]; let w;
    if (s.mind) { const p = plan(T, j, m), z = a === 2 && p.sizes ? p.sizes.reduce((x, y) => Math.abs(y.to - e.to) < Math.abs(x.to - e.to) ? y : x) : null, f = z ? z.j || z.p : a === 2 ? p.raise : a === 1 ? p.stay : p.fold; w = [was.w[0].map((x, i) => x && x * loose(f[i]))]; }
    else if (!e.s) { const q = known(B.askPre(T, j, m), s); // a re-raise of a person is not always one of the best hands: people also do it to push somebody out
      const odd = a === 2 && B.person(s) && (q.raises === 1 || q.raises > 1 && q.mine) ? q.raises > 1 ? .015 + .05 * hot(T, j) : (LIGHT[q.opener] || .03) * (1 + 1.5 * hot(T, j)) : ODD; w = was.ks.map(([kind], n) => { const f = byCode(c => loose(B.preOdds(kind, q, c)[a], odd)); return was.w[n].map((x, i) => x * f[i]); }); }
    else {
      const X = prep(T.board.slice(0, e.s + 2).map(c => ID[c])), q = known(B.askPost(T, j, m), s), f = e.a === "bet" ? e.n / e.pot / (q.own ? q.own.big : 1) : -1, over = !B.person(s) || a !== 2 ? 0 : e.a === "bet" ? f : (e.n - q.call) / Math.max(1, e.pot + q.call), z = f < 0 ? null : B.person(s) ? sizing(f) : f <= .42 ? [1, 0, 0] : f <= .8 ? [0, 1, 0] : [0, 0, 1], im = B.person(s) && B.image(T, j) || null, d = im ? im.doubt : 0, sly = im ? Math.min(.7, .16 + .25 * im.c.S) : 0; // sly: a strong hand checks now and then, and more often with somebody who has shown a trap
      w = was.ks.map(([kind], n) => { const p = byGroup(X, g => { const c = g & 7; let x = B.post(kind, q, g)[a]; if (a === 2 && c < 2 && d) x *= d > 0 ? 1 + 1.6 * d : 1 + .7 * d; if (im && e.a === "check" && c > 2) x = x + (1 - x) * (c === 4 ? sly : sly / 3); return loose(Math.min(1, x)) * (z ? .04 + .9 * B.sizes(kind, q, c).reduce((v, p, l) => v + p * z[l], 0) : 1) * (over > 1.2 ? giant(over, c) : 1); }); return was.w[n].map((x, i) => x * p[i]); });
    }
    // a word or a movement that means something, once the table knows what
    if (s.out && e.s) { const y = [0, 1, 2, 3, 4].map(c => Sch.weight(T, j, m, c)); if (y.some(v => v !== 1)) { const X = prep(T.board.slice(0, e.s + 2).map(c => ID[c])); w.forEach(W => { for (const h of X.live) W[h] *= y[X.g[h] & 7]; }); } }
    const sum = w[0].slice(); for (let n = 1; n < w.length; n++) for (let i = 0; i < N; i++) sum[i] += w[n][i]; return { ks: was.ks, w, sum };
  });
}

/* ---------- what the others would do ---------- */
const total = W => { let s = 0; for (let k = 0; k < N; k++) s += W[k]; return s; };
/* Somebody (seat i) puts in chips so that seat j owes `owe` for a pot of `pot`. Which hands stay? Gives back the weights that stay and the share that folds.
   Somebody with habits answers by habit. Of somebody who thinks everybody expects that they do not fold more than the price allows, and that they fold their worst hands */
function stays(T, i, j, k, X, S, owe, pot, up, seen) {
  const H = holds(T, j, k), s = T.seats[j]; if (!S.st[j] || owe <= 0) return { W: H.sum, out: 0 }; const pay = Math.min(owe, S.st[j]), f = pay / Math.max(1, pot - pay);
  if (s.mind) {
    const E = seen(), want = clamp((up ? .8 : .92) / (1 + f), .05, 1), W = H.sum, line = top(X, W, E, want), out = new Float32Array(N); let sum = 0, stay = 0; for (const h of X.live) { const w = W[h]; if (!w) continue; sum += w; stay += out[h] = w * lift((E[h] - line) / .035); } return { W: out, out: sum ? 1 - stay / sum : 0 };
  }
  const im = i >= 0 && B.image(T, i) || {}, q = { img: im.doubt || 0, fed: im.fed || 0, own: s.own && B.read(s) ? s.own : null, street: S.street, opp: 1, agg: up ? 2 : 1, lead: false, call: pay, pot, f, big: f <= .42 ? 0 : f <= .8 ? 1 : 2, last: true, bets: 0, stack: S.st[j], ...(s.out && s.ploys ? { s: Sch.open(Sch.facts(T, j, k, i), s) } : {}) };
  const easy = B.person(s) ? clamp(1 - .8 * ((B.image(T, j) || {}).soft || 0), .5, 1.4) : 1, W = new Float32Array(N); let sum = 0, stay = 0;
  H.ks.forEach(([kind], n) => { const p = byGroup(X, g => Math.min(1, (1 - B.post(kind, q, g)[0]) * ((g & 7) < 4 ? easy : 1))), w = H.w[n]; for (const h of X.live) { const x = w[h]; if (!x) continue; sum += x; const y = x * p[h]; W[h] += y; stay += y; } }); return { W, out: sum ? 1 - stay / sum : 0 };
}
// the equity above which this share of the hands in W lies
function top(X, W, E, want) {
  const bin = new Float64Array(201); let sum = 0; for (const h of X.live) if (W[h]) { bin[Math.round(E[h] * 200)] += W[h]; sum += W[h]; } let x = 0; for (let b = 200; b >= 0; b--) { x += bin[b]; if (x >= want * sum) return b / 200; } return 0;
}

/* ---------- the plan for every pair ---------- */
// how much of the average win is left when more bets can follow, by group [nothing, draw, medium, good, strong] (the coach counts the same way)
const KEEP = { check: [[.55, .82, .85, .97, 1.02], [.72, .95, .97, .96, .93]], call: [[.5, .86, .72, .94, 1.02], [.6, .92, .8, .98, 1.02]], bet: [.6, .92, .85, 1, 1.08] };
// how much of what a bet asks for (the share of hands that has to stay, or every bluff would win) somebody who thinks defends at least, by street
const LEAST = [0, .72, .7, .72];
// how many bluffs come with ten good hands, by street: one more card can still turn a bluff into a good hand
const MIX = [0, 1.5, .85, .5], BOLD = { station: .3, rock: .2, tag: 1, lag: 1.5 }, TAU = .05;
const bare = (T, i, k) => once("p" + sign(T, k) + ":" + i, () => T.log.slice(0, k).some(e => e.a === "deal") ? later(T, i, k) : first(T, i, k));
/* What somebody who thinks is up to (schemes.js) bends this plan. All of it when they move themselves, and when the others think about them only what has come out by now */
const REP = new Int16Array(169).fill(-1); for (let h = 0; h < N; h++) if (REP[CODE[h]] < 0) REP[CODE[h]] = h;
const plan = (T, i, k) => { const s = T.seats[i], b = bare(T, i, k); if (!s.ploys || !s.out) return b; return once("o" + sign(T, k) + ":" + i, () => bent(T, i, k, b, Sch.open(Sch.facts(T, i, k), s))); };
function bent(T, i, k, b, f) {
  if (!f) return b; const q = { ...b.q, s: f }; if (!b.E) { const p = Array.from(REP, (h, n) => Sch.pre([b.fold[h], b.stay[h], b.raise[h]], q, B.TOP[B.CODES[n]], null, B.CODES[n])); return { q, fold: wide(p.map(x => x[0])), stay: wide(p.map(x => x[1])), raise: wide(p.map(x => x[2])) }; }
  const S = at(T, k), X = prep(S.ids), G = X.g, fold = new Float32Array(N), stay = new Float32Array(N), raise = new Float32Array(N), W = [0, 1, 2, 3, 4].map(c => q.call ? null : Sch.wants(q, c)), sizes = b.sizes && b.sizes.map(z => ({ ...z, j: new Float32Array(N) }));
  // a plan with a size of its own needs a bet of that size to choose from
  if (sizes && !q.call) for (const w of W) if (w && w.from) { const to = Math.min(S.inn[i] + S.st[i], Math.max(T.bb, S.pot * (w.from + w.to) / 2)); if (!sizes.some(z => Math.abs(z.to - to) < .06 * S.pot)) sizes.push({ to, F: sizes[0].F, p: new Float32Array(N), w: 1e-3, j: new Float32Array(N), own: true }); }
  const kind = sizes && sizes.map(z => { const y = z.to / S.pot; return y <= .42 ? 0 : y <= .8 ? 1 : 2; });
  for (const h of X.live) {
    const c = G[h] & 7, p = Sch.post([b.fold[h], b.stay[h], b.raise[h]], q, G[h]); fold[h] = p[0]; stay[h] = p[1]; raise[h] = p[2]; if (!sizes) continue;
    const was = b.raise[h], part = sizes.map((z, n) => n < b.sizes.length ? was > 1e-6 ? z.w * z.p[h] / was : z.w : 0), w = W[c]; let share = part;
    if (w) { const mid = S.pot * (w.from + w.to) / 2, best = w.from ? sizes.reduce((a, z, n) => Math.abs(z.to - mid) < Math.abs(sizes[a].to - mid) ? n : a, 0) : -1; share = part.map((v, n) => { const same = kind.filter(x => x === kind[n]).length; return v * (1 - w.x) + w.x * (best >= 0 ? (n === best ? 1 : 0) : w.z[kind[n]] / same); }); const sum = share.reduce((a, x) => a + x, 0) || 1; share = share.map(x => x / sum); }
    sizes.forEach((z, n) => { z.j[h] = p[2] * share[n]; });
  }
  return { ...b, q, fold, stay, raise, sizes };
}

// the table as it was in front of entry k, ready to go on from there
function back(T, k) {
  if (k === T.log.length && !T.over) return T; const c = JSON.parse(JSON.stringify(T)), L = T.log; Object.assign(c, { kind: "cash", up: 0, per: 0, end: false }); c.seats.forEach(s => { s.stack = s.pos ? s.from : 0; s.place = s.pos ? 0 : 9; });
  Tb.deal(c, { btn: T.btn, cards: T.seats.map(s => s.cards), run: T.run }); c.hand = T.hand; for (let j = 0; j < k; j++) { const e = L[j]; if (e.a === "deal") Tb.step(c); else if (moved(e)) Tb.act(c, e.a === "bet" ? "raise" : e.a, e.to); } return c;
}
// how often everybody folds when seat i raises to `to` before the flop. What they can hold is counted, what they do with it is what people of their kind do
function clear(T, i, to) {
  if (T.seats.some((s, j) => j !== i && s.pos && !s.fold && !s.stack)) return 0; const c = JSON.parse(JSON.stringify(T)), k = T.log.length; let all = 1, n = 0; Tb.act(c, "raise", to);
  while (!c.over && !c.todo && !c.street && c.turn >= 0 && c.turn !== i && n++ < 9) {
    const j = c.turn, q = known(B.askPre(c, j), T.seats[j]), H = holds(T, j, k); let sum = 0, out = 0;
    (T.seats[j].mind ? [[T.seats[j].style, 1]] : H.ks).forEach(([kind], n) => { const w = new Float64Array(169); for (let h = 0; h < N; h++) w[CODE[h]] += H.w[n][h]; B.CODES.forEach((x, m) => { if (w[m]) { sum += w[m]; out += w[m] * B.preOdds(kind, q, x)[0]; } }); }); all *= sum ? out / sum : 1; Tb.act(c, "fold");
  }
  return all;
}
// LEFT: how many pairs of each name are left when somebody holds a hand of another name. EASE: how well a name plays after the flop, from 0 (an ace with a small card of another suit) to 1 (suited and close together)
const LEFT = new Float32Array(169 * 169), EASE = B.CODES.map(c => {
  const a = P.RANKS.indexOf(c[0]), b = P.RANKS.indexOf(c[1]), gap = a - b - 1; if (c.length === 2) return .9; if (c[2] === "s") return a === 12 || b > 7 || gap < 2 && b > 1 ? 1 : gap < 4 ? .8 : .6; return b > 7 ? .45 : gap < 2 && b > 2 ? .35 : a === 12 ? .15 : 0;
}); { const n = new Float32Array(169); for (let h = 0; h < N; h++) { n[CODE[h]]++; for (let o = 0; o < N; o++) if (A[o] !== A[h] && A[o] !== Z[h] && Z[o] !== A[h] && Z[o] !== Z[h]) LEFT[CODE[h] * 169 + CODE[o]]++; } for (let x = 0; x < 169; x++) for (let y = 0; y < 169; y++) LEFT[x * 169 + y] /= n[x]; }
const COMBOS = B.CODES.map(P.comboCount), byName = W => { const w = new Float64Array(169); for (let h = 0; h < N; h++) w[CODE[h]] += W[h]; return w.map((x, c) => x / COMBOS[c]); }, wide = f => { const x = new Float32Array(N); for (let h = 0; h < N; h++) x[h] = f[CODE[h]]; return x; };
// before the flop: how often each name wins against the names in w
function versus(w) { const out = new Float64Array(169); for (let x = 0; x < 169; x++) { let a = 0, b = 0; for (let y = 0; y < 169; y++) { const v = w[y] * LEFT[x * 169 + y]; if (v) { a += v; b += v * ODDS[x * 169 + y]; } } out[x] = a ? b / a : .5; } return out; }
// the names by strength, and the best part of a range
const RANKED = B.CODES.map((c, k) => k).sort((x, y) => B.TOP[B.CODES[x]] - B.TOP[B.CODES[y]]);
function best(w, part) { const out = new Float64Array(169); let sum = 0, x = 0; w.forEach((v, c) => { sum += v * COMBOS[c]; }); for (const c of RANKED) { const v = w[c] * COMBOS[c], room = part * sum - x; if (room <= 0) break; out[c] = v <= room ? w[c] : w[c] * room / v; x += v; } return out; }
const SHOVES = { QQ: .4, AKs: .45, AKo: .4, A5s: .35, A4s: .35 };
// a chance for each move from what it is worth in big blinds
const pick = (v, tau) => { const m = Math.max(...v), e = v.map(x => Math.exp((x - m) / tau)), s = e.reduce((a, b) => a + b, 0); return e.map(x => x / s); };
/* Before the flop. Nobody in yet: the opening charts, and from the last seats every hand with which the blinds fold often enough. After a raise: how often each hand wins against
   what the raiser can hold in that seat, how well it plays later, and how often a re-raise makes everybody fold. So a raise from the first seat gets more respect than one from the last */
function first(T, i, k) {
  const t = back(T, k), s = t.seats[i], q = { ...known(B.askPre(t, i), s), s: null }, style = s.style, S = at(T, k), st = Tb.story(T, k), C = node ? require("./coach.js") : root.Coach, loose = style === "lag" ? 1 : 0, bold = Math.log((s.own || {}).bold || 1), bb = T.bb, L = Tb.legal(t); let p = null, F = null;
  if (q.raises && q.eff > 0) {
    const foe = st.last, W = byName(holds(T, foe, k).sum), E = versus(W), pot = q.pot, need = q.call / (pot + q.call), rest = S.gone.filter((x, j) => !x && j !== i && j !== foe && S.st[j] > 0 && !st.call.includes(j)).length, mine = byName(holds(T, i, k).sum);
    st.call.forEach(j => { if (j !== i && !S.gone[j]) { const e = versus(byName(holds(T, j, k).sum)); for (let c = 0; c < 169; c++) E[c] *= .35 + .65 * e[c]; } });
    if (q.jam || !L.raise) {
      const lose = C.edge(t, i, foe) + .012 * rest + .008, stay = d => B.CODES.map((x, c) => lift((E[c] - need - lose + d) / .012)); let d = 0;
      // a person could go all-in with any two cards against somebody who raises a lot and then gives up. So whoever raised stays with so many hands that this does not pay, fewer against somebody who hardly ever raises
      if (q.jam && q.mine && !rest && B.person(T.seats[foe])) {
        const put = T.log.slice(0, k).filter(e => e.i === foe).pop().n, risk = Math.min(put, S.inn[i] + S.st[i] - S.inn[foe] + put) / bb, was = pot - put / bb, pay = Math.max(0, risk - .32 * (was + risk + q.call)), x = T.seats[foe].seen, shy = x && x.n >= 20 && x.r / x.n < .1 ? .6 : 1, least = .95 * shy * was / (was + pay);
        const on = d => { const y = stay(d); let a = 0, b = 0; mine.forEach((w, c) => { b += w * COMBOS[c]; a += w * COMBOS[c] * y[c]; }); return b ? a / b : 1; }; if (on(0) < least) { let lo = 0, hi = .3; for (let n = 0; n < 12; n++) { d = (lo + hi) / 2; if (on(d) < least) lo = d; else hi = d; } }
      }
      p = stay(d).map(y => [1 - y, y, 0]);
    }
    else {
      // a re-raise: how often everybody folds, and how the hands that stay do against each name
      let to = q.to * (q.raises > 1 ? 2.3 : q.last ? 3.1 : 4.2) + q.callers * q.to; const top = q.eff + (S.inn[i] / bb); if (to > top * (q.raises > 2 ? .3 : .42) || q.eff < 16) to = top; const who = T.seats[foe], thinks = !!who.mind, habit = clear(t, i, Tb.fit(t, Math.max(L.min, to * bb))), out = thinks ? (q.raises > 1 ? .46 : q.last ? .44 : .47) * .94 ** rest : habit;
      const stay = thinks ? best(W, .47) : (() => { const c = JSON.parse(JSON.stringify(t)); Tb.act(c, "raise", Tb.fit(t, Math.max(L.min, to * bb))); while (c.turn >= 0 && c.turn !== foe && !c.todo) Tb.act(c, "fold"); if (c.turn !== foe) return best(W, .47); const y = known(B.askPre(c, foe), who), ks = kinds(who); return W.map((w, n) => w * ks.reduce((a, [kind, z]) => a + z * (1 - B.preOdds(kind, y, B.CODES[n])[0]), 0)); })();
      const Es = versus(stay), put = to - S.inn[i] / bb, all = to >= top, play = c => (q.last ? .74 : .56) + .2 * EASE[c], v = B.CODES.map((x, c) => {
        const call = E[c] * play(c) * (pot + q.call) - q.call - (q.last || q.pos === "BB" ? .06 : .16) * rest * Math.max(1, q.call / 2.5) - (q.pos === "SB" && q.n > 2 && q.raises < 2 ? .25 : 0), up = out * pot + (1 - out) * (Es[c] * (all ? 1 : Math.min(1, play(c) + .1)) * (pot + put + to - q.to) - put) - (all ? 0 : .12 * (1 - out) * put * (Es[c] > .5 ? 0 : 1)); return [0, call + .08 * loose, up + .06 * loose + .15 * bold]; });
      const tau = .12 + .05 * q.call; p = v.map((x, c) => B.CHART.best.has(B.CODES[c]) && q.raises < 2 ? [0, .1, .9] : pick(x, tau));
      // not more bluffs than fit the good hands
      let good = 0, air = 0; p.forEach((x, c) => { const w = mine[c] * COMBOS[c] * x[2]; if (Es[c] >= .47) good += w; else air += w; }); const lim = (q.raises > 1 ? .5 : ["CO", "BTN", "SB"].includes(q.opener) || q.n < 4 ? 1 : .6) * (1 + .3 * loose), cut = air > lim * good ? lim * good / air : 1; if (cut < 1) p = p.map((x, c) => { if (Es[c] >= .47) return x; const y = x[2] * (1 - cut), z = pick([0, v[c][1], -99], tau); return [x[0] + y * z[0], x[1] + y * z[1], x[2] * cut]; });
      // one more raise after their own: an all-in shows more than aces and kings, otherwise a raise as a bluff would never cost much
      if (q.mine && q.raises > 2 && all) p = p.map((x, c) => { const y = SHOVES[B.CODES[c]] || 0, z = x[0] + x[1]; return x[2] < y && z > 0 ? [x[0] * (1 - y) / z, x[1] * (1 - y) / z, y] : x; });
      // somebody who thinks cannot be pushed out by raising every hand. After their own re-raise they stay even more often, because one more raise is small then, compared with the pot. Less often when somebody raises who was not in yet, and hardly ever when two others raised each other after them: then it is no longer their job alone to stop bluffs
      const least = (q.mine ? q.raises > 2 ? st.who[st.who.length - 2] !== i ? .12 : st.who.indexOf(st.last) < st.who.length - 1 ? .62 : .42 : q.last ? .5 : .42 : q.pos === "BB" ? q.to > 3.6 ? .15 : { UTG: .2, HJ: .24, CO: .32, BTN: .42, SB: .5 }[q.opener] || .4 : 0) + .05 * loose; if (least) { const on = d => { let a = 0, b = 0; v.forEach((x, c) => { const w = mine[c] * COMBOS[c], y = pick([0, x[1] + d, -99], tau); b += w; a += w * (p[c][2] + (1 - p[c][2]) * y[1]); }); return a / b; }; if (on(0) < least) { let a = 0, b = 9; for (let n = 0; n < 12; n++) { const d = (a + b) / 2; if (on(d) < least) a = d; else b = d; } p = p.map((x, c) => { const y = pick([0, v[c][1] + b, -99], tau); return [(1 - x[2]) * y[0], (1 - x[2]) * y[1], x[2]]; }); } }
    }
  } else if (!q.raises && !q.limp && q.eff > 12.5 && L.raise && q.pos !== "BB") {
    const chart = B.openChart(q.pos, q.n), more = loose && B.openChart({ UTG: "HJ", HJ: "CO", CO: "BTN" }[q.pos] || q.pos, q.n), others = S.gone.map((x, j) => x || j === i ? -1 : j).filter(j => j >= 0), steal = others.length < 4 && others.some(j => !T.seats[j].mind) && C.COST.first[q.n === 2 ? "BTN" : q.pos]; if (steal) F = clear(t, i, Tb.fit(t, 2.5 * bb)) * .9 ** others.filter(j => T.seats[j].mind).length;
    p = B.CODES.map(c => { const up = chart.has(c) ? .97 : more && more.has(c) ? .75 : steal ? lift((F * Tb.pot(t) / bb - (1 - F) * steal[C.sortOf(c)] - .5 + .15 * loose + .2 * bold) / .1) * .9 : 0; return [1 - up, 0, up]; });
  } else if (!q.raises && q.limp && q.eff > 12.5 && C.LIMPED[q.pos]) {
    const [r, c0] = C.LIMPED[q.pos], free = L.check; p = B.CODES.map(c => { if (B.CHART.best.has(c)) return [0, .05, .95]; const n = C.sortOf(c); return pick([free ? -9 : 0, free ? 0 : c0[n], r[n] - .2], .25); });
  }
  if (!p) p = B.CODES.map(c => B.preOdds(style, q, c)); if (L.check) p = p.map(x => [0, x[0] + x[1], x[2]]);
  return { q, fold: wide(p.map(x => x[0])), stay: wide(p.map(x => x[1])), raise: wide(p.map(x => x[2])) };
}

function later(T, i, k) {
  const now = k === T.log.length && !T.over, q = B.askPost(T, i, now ? undefined : k), s = T.seats[i], S = at(T, k), X = prep(S.ids), river = S.street === 3, foes = S.gone.map((x, j) => x || j === i ? -1 : j).filter(j => j >= 0), G = X.g, mine = holds(T, i, k).sum, own = s.own || {};
  const E = share(X, foes.map(j => holds(T, j, k).sum)), pot = S.pot, max = S.inn[i] + S.st[i], bold = (BOLD[s.style] || 1) * Math.sqrt(own.bold || 1), solo = foes.length === 1 ? foes[0] : -1, soft = solo >= 0 && B.person(T.seats[solo]) ? (B.image(T, solo) || {}).soft || 0 : 0, side = q.last ? 1 : 0;
  let view = null; const seen = () => view || (view = share(X, [mine], null, 2)); // how often everybody beats what they think this player has
  const size = to => to > (S.inn[i] + S.st[i]) * .6 ? max : to, deepest = Math.max(0, ...foes.map(j => S.st[j] + S.inn[j]));
  // what it is worth to put in chips up to `to`: they all fold, or somebody stays and the better hand wins
  const push = (to, up) => {
    to = Math.min(to, Math.max(deepest, S.bet)); const b = to - S.inn[i], ans = foes.map(j => stays(T, i, j, k, X, S, to - S.inn[j], pot + b, up, seen)), F = ans.reduce((a, x) => a * x.out, 1), win = share(X, ans.map(x => x.W), ans.map(x => x.out), 2), payers = ans.reduce((a, x) => a + 1 - x.out, 0) / Math.max(.02, 1 - F), pays = foes.reduce((a, j, n) => a + (1 - ans[n].out) * Math.min(Math.max(0, to - S.inn[j]), S.st[j]), 0) / Math.max(.02, 1 - F);
    const ev = new Float32Array(N), when = new Float32Array(N); for (const h of X.live) { const w = clamp(win[h] - F, 0, 1), c = G[h] & 7; when[h] = F < .985 ? w / (1 - F) : 0; ev[h] = F * pot + w * (river ? 1 : KEEP.bet[c]) * (pot + b + pays) - (1 - F) * b; } return { to, b, F, ev, when, payers };
  };
  // not more bluffs than fit the good hands, or somebody who calls every time would win by it. More against a person who gives up often
  const fair = (p, when, lim) => { let v = 0, x = 0; for (const h of X.live) { const w = mine[h] * p[h]; if (when[h] >= .5) v += w; else if (when[h] < .4) x += w; } const f = x > lim * v ? lim * v / x : 1; if (f < 1) for (const h of X.live) if (when[h] < .4) p[h] *= f; else if (when[h] < .5) p[h] *= f + (1 - f) * (when[h] - .4) * 10; return p; };
  if (!q.call) {
    // somebody who raised before, or bet the street before, still speaks after this player: let them bet
    const st = Tb.story(T, k); let boss = st.last; for (let j = 0; j < k; j++) { const e = T.log[j]; if (e.s && e.s < S.street && (e.a === "bet" || e.a === "raise")) boss = e.i; } const wait = boss >= 0 && boss !== i && !S.gone[boss] && S.st[boss] > 0 && !T.log.slice(0, k).some(e => e.s === S.street && e.i === boss);
    const big = own.big || 1, f3 = river ? [.5, .9, 1.6] : S.street === 2 ? [.45, .75, 1.3] : [.33, .7], can = f3.map(f => Math.max(T.bb, size(pot * f * big))).filter((x, n, a) => !n || x > a[n - 1]), sizes = can.map(to => {
      const u = push(to, false), p = new Float32Array(N); let sum = 0, gain = 0;
      for (const h of X.live) { const c = G[h] & 7, stay = E[h] * pot * (river && side ? 1 : KEEP.check[side][c]), g = (u.ev[h] - stay) / pot; p[h] = lift((g - .02) / TAU) * (wait ? c === 4 ? river ? .5 : .2 : c === 3 && river ? .25 : .1 : river && side ? 1 : side ? c === 4 ? clamp(.92 * (own.sly || 1), .5, .97) : 1 : c === 4 ? clamp(.68 * Math.sqrt(own.sly || 1), .4, .9) : c === 3 ? .8 : 1); sum += mine[h]; gain += mine[h] * Math.max(0, g); }
      fair(p, u.when, MIX[S.street] * (river ? 2 * u.b / (pot + u.b) : 1) * bold * clamp(1 + 2 * soft, .3, 2)); return { to: u.to, F: u.F, p, gain: sum ? gain / sum : 0 };
    });
    const best = Math.max(...sizes.map(x => x.gain)); let sum = 0; sizes.forEach(x => { sum += x.w = Math.exp((x.gain - best) / .02); }); sizes.forEach(x => { x.w /= sum; }); const raise = new Float32Array(N), stay = new Float32Array(N).fill(1); sizes.forEach(x => { for (const h of X.live) { raise[h] += x.w * x.p[h]; } }); for (const h of X.live) stay[h] = 1 - raise[h];
    return { q, E, sizes, raise, stay, fold: new Float32Array(N) };
  }
  // somebody bet. need: how often a call has to win
  const call = Math.min(q.call, S.st[i]), need = call / (q.pot + call), end = river || call >= S.st[i] || !foes.some(j => S.st[j] > 0), behind = Math.max(0, Math.min(S.st[i] - call, Math.max(0, ...foes.map(j => S.st[j])))), deep = Math.min(3, behind / (pot + call)), m = new Float32Array(N), real = h => { const c = G[h] & 7; return end ? E[h] : E[h] * KEEP.call[side][c] + (c === 1 ? .035 * deep + .01 : (G[h] >> 3 & 3) === 1 ? .02 * deep : c === 4 ? .05 : 0); };
  let sum = 0; for (const h of X.live) { m[h] = real(h) - need; sum += mine[h]; }
  // nobody who thinks can be pushed out of every pot: at least so many hands stay, however strong the other one looks, and a few more once the pot was raised twice before the flop
  const before = Math.max(1, q.pot - call), fond = own.glue || 1, swollen = Tb.story(T, k).raises > 1 && foes.some(j => B.person(T.seats[j])), least = (q.agg > 1 ? .5 : LEAST[S.street]) * (swollen ? 1.36 : 1) * fond ** .25 * clamp(before / (before + call), 0, 1) / foes.length ** .7, stayAt = d => { let x = 0; for (const h of X.live) x += mine[h] * lift((m[h] + d) / .03); return x / sum; }; let d = .05 * Math.log(fond); if (sum && stayAt(d) < least) { let a = d, b = .6; for (let n = 0; n < 12; n++) { d = (a + b) / 2; if (stayAt(d) < least) a = d; else b = d; } }
  // and nobody who thinks pays off a giant bet with every pair that could be good: not many more hands than it takes to stop bluffs. Hands that are far ahead of the price stay
  const far = call / before, most = far > 1.2 ? 1 - clamp((far - 1.2) / .8, 0, 1) * (1 - Math.min(1, 1.3 * fond ** .25 * (1 + .8 * Math.max(0, q.img || 0)) * before / (before + call) / foes.length ** .5)) : 1; if (sum && stayAt(d) > Math.max(most, least)) { let a = d - .16, b = d; for (let n = 0; n < 12; n++) { d = (a + b) / 2; if (stayAt(d) < Math.max(most, least)) a = d; else b = d; } }
  const fold = new Float32Array(N), stay = new Float32Array(N), raise = new Float32Array(N); for (const h of X.live) stay[h] = lift((m[h] + d) / .03);
  let sizes = null; const can = max > S.bet && s.acted !== -2 && S.st[i] > call && foes.some(j => S.st[j] > 0) && !(now && !Tb.legal(T).raise);
  if (can) {
    const u = push(Math.max(size(S.bet + (pot + call) * .75 * (own.big > 1 ? 1.15 : 1)), Math.min(max, S.bet * 2)), true), p = new Float32Array(N);
    for (const h of X.live) { const c = G[h] & 7, g = (u.ev[h] - Math.max(0, (m[h] + need) * (pot + call) - call)) / pot; p[h] = lift((g - .06) / TAU) * (c === 4 ? .85 : c === 3 ? .6 : c === 1 ? .7 : river ? .3 : (G[h] >> 3 & 3) ? .35 : .12); }
    fair(p, u.when, MIX[S.street] * (river ? .7 : .8) * bold * clamp(1 + 1.5 * soft, .3, 1.8)); for (const h of X.live) { raise[h] = p[h]; stay[h] *= 1 - p[h]; } sizes = [{ to: u.to, F: u.F, p, w: 1 }];
  }
  for (const h of X.live) fold[h] = Math.max(0, 1 - stay[h] - raise[h]); return { q, E, need, sizes, raise, stay, fold, d };
}

/* ---------- a move ---------- */
// before the flop: the chances for [fold, call or check, raise] with the own two cards. bots.js draws the move and its size
const chance = (T, i, why) => { const s = T.seats[i], b = bare(T, i, T.log.length), h = pairOf(s.cards), p = [b.fold[h], b.stay[h], b.raise[h]]; return s.ploys ? Sch.pre(p, { ...b.q, s: Sch.facts(T, i) }, B.TOP[B.CODES[CODE[h]]], why, B.CODES[CODE[h]]) : p; };
const aim = (T, L, to, r) => to >= L.max ? L.max : Tb.fit(T, Math.max(L.min, B.nice(to * (.94 + .12 * r()), T)));
// after the flop: the move and its size. The size comes from what fits all hands together, never from the own cards
function decide(T, i, r, why) {
  const s = T.seats[i], L = Tb.legal(T), k = T.log.length, b = bare(T, i, k), f = s.ploys ? Sch.facts(T, i) : null, p = f ? bent(T, i, k, b, f) : b, h = pairOf(s.cards), x = r();
  if (f) { // with a plan of their own the size may depend on the hand: that is what gives them away
    const q = p.q, g = prep(T.board.map(c => ID[c])).g[h], pot = Tb.pot(T); Sch.post([b.fold[h], b.stay[h], b.raise[h]], q, g, why); if (!q.call) { let u = x; const z = p.sizes.find(y => (u -= y.j[h]) < 0); return z && L.raise ? { a: "raise", to: aim(T, L, z.to, r), ids: Sch.sized(q, g & 7, z.to / pot) } : { a: "check" }; }
    if (x >= 1 - p.raise[h] && L.raise && p.sizes) { const z = Sch.raise(q, g & 7, r); return z === "min" ? { a: "raise", to: L.min, ids: ["click"] } : { a: "raise", to: aim(T, L, p.sizes[0].to, r) }; }
  }
  if (!p.q.call) { let u = r(); const z = p.sizes.find(y => (u -= y.w) < 0) || p.sizes[p.sizes.length - 1]; return z && x < z.p[h] && L.raise ? { a: "raise", to: aim(T, L, z.to, r) } : { a: "check" }; }
  if (x < p.fold[h] && !L.check) return { a: "fold" }; if (x >= 1 - p.raise[h] && L.raise && p.sizes) return { a: "raise", to: aim(T, L, p.sizes[0].to, r) }; return { a: L.check ? "check" : "call" };
}

/* ---------- in words ---------- */
// what the others have to expect of seat i after entry k of the log: the shares of [nothing, draw, medium, good, strong] among all the hands that fit the moves so far. Null before the flop
function look(T, i, k) {
  const S = at(T, k + 1); if (!S.street) return null; const X = prep(S.ids), W = holds(T, i, k + 1).sum, v = [0, 0, 0, 0, 0]; let sum = 0; for (const h of X.live) { sum += W[h]; v[X.g[h] & 7] += W[h]; } return sum ? v.map(x => x / sum) : null;
}
/* Why somebody who thinks made the move at entry k, in numbers. E: how often the hand they really held wins against what the others can hold, need: how often a call had to win,
   F: how often they expected everybody to fold after their bet. Only for a hand that is over, because it uses their cards */
function why(T, k) {
  const e = T.log[k], s = e && T.seats[e.i]; if (!s || !s.mind || !e.s || !moved(e) || s.cards.length !== 2) return null; const p = plan(T, e.i, k), h = pairOf(s.cards), z = SLOT[e.a] === 2 && p.sizes ? p.sizes.reduce((x, y) => Math.abs(y.to - e.to) < Math.abs(x.to - e.to) ? y : x) : null;
  return { i: e.i, a: e.a, s: e.s, E: p.E[h], need: p.need || 0, F: z ? z.F : 0, air: (prep(at(T, k).ids).g[h] & 7) < 2 };
}

const Mind = { look, why, N, A, Z, CODE, pairAt, pairOf, prep, share, holds, plan, chance, decide, at, stays, kinds, memo };
if (node) module.exports = Mind; else root.Mind = Mind;
})(typeof self !== "undefined" ? self : this);
