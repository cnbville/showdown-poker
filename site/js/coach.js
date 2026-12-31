/* The coach at the full table. It works out what the others can hold from what they did, counts how often you win,
   and grades every move the way the lessons teach it. It never uses cards you cannot see. */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, P = node ? require("./poker.js") : root.Poker, Tb = node ? require("./table.js") : root.Table, B = node ? require("./bots.js") : root.Bots, Sch = node ? require("./schemes.js") : root.Schemes;
const { ID, rank, mix } = Tb, { CHART, TOP, KINDS } = B, per = x => Math.round(x * 100) + "%", low = s => s.toLowerCase();
const chips = (n, bb) => bb === 2 ? String(n) : n.toLocaleString("en-US");
const halves = x => { const h = Math.round(x * 2) / 2; return h < 1 ? "half a big blind" : h === 1 ? "1 big blind" : `${h} big blinds`; };
// the lesson behind each kind of decision
const TOPICS = {
  open: ["Opening a pot", "pre-opening-raise"], limp: ["When others just call", "pre-limpers"], raise: ["Answering a raise", "pre-facing-a-raise"], blind: ["Playing the big blind", "pre-big-blind"], reraise: ["Answering a re-raise", "pre-facing-a-3-bet"],
  push: ["Short stacks", "tour-push-or-fold"], allin: ["Calling an all-in", "tour-icm"], value: ["Betting good hands", "post-value-bets"], cbet: ["Betting a missed flop", "post-continuation-bet"], quiet: ["Keeping the pot small", "post-planning-streets"],
  draw: ["Playing draws", "post-draws"], face: ["Facing a bet", "post-facing-a-bet"], river: ["River decisions", "pro-bluff-catching"], crowd: ["Pots with three or more", "pro-multiway"],
  omastart: ["Omaha: which 4 cards to play", "om-first-raise"], omabet: ["Omaha: betting", "om-sets"], omaface: ["Omaha: facing a bet", "om-crowd"], omadraw: ["Omaha: playing draws", "om-big-draws"]
};

/* ---------- players who think (mind.js) ---------- */
/* They answer by a plan for every pair of cards. The coach works out the same plan, so its numbers against them are right */
const Mi = () => node ? require("./mind.js") : root.Mind, thinks = s => !!s.mind;
// what seat j plans after a move of seat me, with everybody in between gone. Null when j has nothing left to answer with
function plan(T, me, a, to, j) {
  const c = JSON.parse(JSON.stringify(T)); Tb.act(c, a, to); while (!c.todo && c.turn >= 0 && c.turn !== j) Tb.act(c, "fold"); return c.turn === j ? Mi().plan(c, j, c.log.length) : null;
}

// how a bet of seat me up to `to` looks to somebody who thinks: the share of one good pair or better among all hands that would have played like this
function looks(T, me, to) { const c = JSON.parse(JSON.stringify(T)); Tb.act(c, "raise", to); const v = Mi().look(c, me, c.log.length - 1); return v ? v[3] + v[4] : 0; }

/* ---------- what the others can hold ---------- */
// when a style is hidden, or the player is a person: how well each kind fits what was seen so far
function kinds(s, known) {
  if (known && KINDS.includes(s.style)) return [[s.style, 1]]; const { n, v, r } = s.seen, prior = { station: .36, rock: .24, lag: .12, tag: .28 };
  const l = KINDS.map(k => { const [a, b] = B.TYPICAL[k]; return Math.log(prior[k]) + v * Math.log(a) + (n - v) * Math.log(1 - a) + r * Math.log(b) + (n - r) * Math.log(1 - b); }), m = Math.max(...l), w = l.map(x => Math.exp(x - m)), sum = w.reduce((a, b) => a + b, 0); return KINDS.map((k, i) => [k, w[i] / sum]).filter(x => x[1] > .04);
}
const SLOT = { fold: 0, check: 1, call: 1, bet: 2, raise: 2 };
// the small habits of a person (bots.js, OWN) count only when the student can know them
// what somebody is up to (schemes.js) counts from the moment the student has found it out
const asked = (q, s, known) => { if (q.own && !(known && B.read(s))) q.own = null; if (q.s) q.s = Sch.open(q.s, s); return q; }, plans = (T, j, by) => { const s = T.seats[j], f = s.ploys && s.out ? Sch.open(Sch.facts(T, j, T.log.length, by), s) : null; return f ? { s: f } : {}; };
// every pair of cards seat j can have, with a weight: the product of how likely that hand makes each of the moves we saw
function range(T, j, dead, known) {
  const hint = Sch.waiting(T, j), now = hint && B.boardInfo(T.board.map(c => ID[c])); // somebody has reached for the chips and still has to speak
  if (thinks(T.seats[j])) { const M = Mi(), H = M.holds(T, j, T.log.length).sum, a = [], b = [], w = []; let sum = 0; for (let h = 0; h < M.N; h++) if (H[h] > 1e-8 && !dead[M.A[h]] && !dead[M.Z[h]]) { sum += hint ? H[h] * hint[B.group(M.A[h], M.Z[h], now) & 7] : H[h]; a.push(M.A[h]); b.push(M.Z[h]); w.push(sum); } return { a, b, w, sum, ks: [["mind", 1]], mind: true }; }
  const ks = kinds(T.seats[j], known), odd = ks.length > 1 ? .008 : .002, loose = p => p * (1 - 2 * odd) + odd, codes = {}, moves = []; // people do odd things now and then
  const told = T.seats[j].told ? Object.fromEntries(T.seats[j].told) : null, by = c => TOP[c] < .1 ? 3 : TOP[c] < .42 ? 2 : 0; // what their hands gave away with a move (sketch.js), once the student can read it: how much it speaks for every group of cards
  T.log.forEach((e, k) => { if (e.i === j && e.pot && e.a in SLOT) moves.push([e, k]); });
  const pre = moves.filter(([e]) => !e.s).map(([e, k]) => [asked(B.askPre(T, j, k), T.seats[j], known), SLOT[e.a], told && told[k]]);
  const sure = T.seats[j].out && Sch.strong(T, j); B.CODES.forEach(c => { codes[c] = ks.map(([k, w]) => pre.reduce((x, [q, a, y]) => x * loose(B.preOdds(k, q, c)[a]) * (y ? y[by(c)] : 1), sure && TOP[c] >= .1 ? .03 * w : w)); });
  const boards = [null, 3, 4, 5].map(n => n && T.board.length >= n ? B.boardInfo(T.board.slice(0, n).map(c => ID[c])) : null), late = moves.filter(([e]) => e.s).map(([e, k]) => { const q = asked(B.askPost(T, j, k), T.seats[j], known), f = e.a === "bet" ? e.n / e.pot / (q.own ? q.own.big : 1) : 0; return [q, SLOT[e.a], e.s, e.a === "bet" ? (f <= .42 ? 0 : f <= .8 ? 1 : 2) : -1, T.seats[j].out ? [0, 1, 2, 3, 4].map(c => Sch.weight(T, j, k, c)) : told && told[k] || null]; });
  const A = [], Z = [], W = []; let sum = 0;
  for (let a = 0; a < 52; a++) if (!dead[a]) for (let b = a + 1; b < 52; b++) if (!dead[b]) {
    const x = Math.max(a % 13, b % 13), y = Math.min(a % 13, b % 13), suited = Math.floor(a / 13) === Math.floor(b / 13), code = x === y ? P.RANKS[x] + P.RANKS[x] : P.RANKS[x] + P.RANKS[y] + (suited ? "s" : "o"), w0 = codes[code]; let g = -1, gs = 0, w = 0;
    ks.forEach(([k], n) => { let v = w0[n]; if (v < 1e-7) return; for (const [q, act, st, z, y] of late) { if (gs !== st) { g = B.group(a, b, boards[st]); gs = st; } v *= loose(B.post(k, q, g)[act]); if (z >= 0) v *= .04 + .9 * B.sizes(k, q, g & 7)[z]; if (y) v *= y[g & 7]; } w += v; }); if (hint && w) w *= hint[B.group(a, b, now) & 7];
    if (w > 1e-8) { sum += w; A.push(a); Z.push(b); W.push(sum); }
  }
  return { a: A, b: Z, w: W, sum, ks };
}
const draw = (R, u) => { let x = u * R.sum, lo = 0, hi = R.w.length - 1; while (lo < hi) { const m = lo + hi >> 1; if (R.w[m] < x) lo = m + 1; else hi = m; } return lo; };

/* ---------- playing the rest out many times ---------- */
// before the flop against one opponent nothing has to be tried out: pairs.js has the chance of every two hands against every other two, so luck plays no part in it
function exact(R, mine) { const M = (node ? require("./pairs.js") : root.Pairs).M, { CODE, pairAt } = Mi(), row = CODE[pairAt(mine[0], mine[1])] * 169; let e = 0, was = 0; R.w.forEach((w, k) => { e += (w - was) * M[row + CODE[pairAt(R.a[k], R.b[k])]]; was = w; }); return e / R.sum; }
let cache = { key: "" };
function scene(T, me, known, only) {
  const s = T.seats[me], key = [T.hand, T.btn, me, s.cards.join(""), T.board.join(""), !!known, only || "", T.seats.map(x => x.style + (x.mind || "") + x.seen.n + "." + x.seen.v).join(), JSON.stringify(T.seats[me].mem || 0), Sch.key(T), T.seats.map(x => x.told ? JSON.stringify(x.told) : "").join(), T.log.map(e => e.i + e.a[0] + e.to).join()].join("|"); if (cache.key === key) return cache.v;
  const mine = s.cards.map(c => ID[c]), board = T.board.map(c => ID[c]), dead = new Uint8Array(52); [...mine, ...board].forEach(x => { dead[x] = 1; });
  const acted = new Set(T.log.filter(e => e.pot && (e.a === "call" || e.a === "raise")).map(e => e.i)), foes = T.seats.map((x, i) => i).filter(i => i !== me && !T.seats[i].fold && (!only || acted.has(i) || !T.seats[i].stack || only === "in" && T.seats[i].in > 0)), R = foes.map(j => range(T, j, dead, known)), rng = P.seeded(mix(...mine, ...board, T.log.length, foes.length)), n = foes.length > 2 ? 500 : 700, info = board.length ? B.boardInfo(board) : null;
  const used = dead.slice(), buf = new Array(7), need = 5 - board.length, runs = []; let share = 0;
  for (let k = 0; k < n; k++) {
    used.set(dead); const hold = []; let fine = true; for (const r of R) { let t = 0, x; do { x = draw(r, rng()); } while ((used[r.a[x]] || used[r.b[x]]) && ++t < 25); if (used[r.a[x]] || used[r.b[x]]) { fine = false; break; } used[r.a[x]] = used[r.b[x]] = 1; hold.push([r.a[x], r.b[x]]); } if (!fine) continue;
    for (let i = 0; i < board.length; i++) buf[i] = board[i]; for (let i = 0; i < need; i++) { let c; do { c = Math.floor(rng() * 52); } while (used[c]); used[c] = 1; buf[board.length + i] = c; }
    buf[5] = mine[0]; buf[6] = mine[1]; const v = rank(buf, 7), o = hold.map(([a, b]) => { buf[5] = a; buf[6] = b; return { g: info ? B.group(a, b, info) : 0, v: rank2(buf), u: rng(), a, b }; });
    const top = Math.max(...o.map(x => x.v)), same = o.filter(x => x.v === v).length, sh = v > top ? 1 : v === top ? 1 / (same + 1) : 0; share += sh; runs.push({ v, o, sh });
  }
  const v = { foes, own: Object.fromEntries(foes.map(j => [j, known && B.read(T.seats[j]) ? T.seats[j].own : null])), R, runs, E: !board.length && foes.length === 1 && R[0].sum ? exact(R[0], mine) : share / Math.max(1, runs.length), info, mine, g: info ? B.group(mine[0], mine[1], info) : 0 }; cache = { key, v }; return v;
}
const rank2 = b => rank(b, 7);
/* You check, and the one player behind you may bet, also with hands that a bet of yours would have made fold. ev: what the check is worth when you call that bet, share: how often it comes.
   Only for hands that can call */
function trap(T, me, S, c, known) {
  const i = S.foes[0], s = T.seats[i], pot = Tb.pot(T), river = T.street === 3, most = Math.min(s.stack, T.seats[me].stack); let odds, size; if (!S.runs.length) return null;
  if (thinks(s)) { const p = plan(T, me, "check", 0, i); if (!p || !p.sizes) return null; const w = p.sizes.reduce((a, z) => a + z.w, 0) || 1, b = Math.min(p.sizes.reduce((a, z) => a + z.w * z.to, 0) / w, most); odds = x => p.raise[Mi().pairAt(x.a, x.b)]; size = () => b; }
  else { const d = JSON.parse(JSON.stringify(T)); Tb.act(d, "check"); if (d.turn !== i) return null; const q = asked(B.askPost(d, i), s, known), ks = S.R[0].ks, big = q.own ? q.own.big : 1; odds = x => ks.reduce((a, [k, w]) => a + w * B.post(k, q, x.g)[2], 0); size = x => { const b = pot * big * ks.reduce((a, [k, w]) => a + w * B.sizes(k, q, x.g & 7).reduce((n, z, l) => n + z * [.35, .63, 1][l], 0), 0); return b > .6 * most ? most : b; }; }
  const keep = river ? 1 : [.55, .82, .84, 1, 1.15][c]; let ev = 0, paid = 0, share = 0; // a very strong hand raises that bet
  for (const r of S.runs) { const x = r.o[0], u = odds(x), b = size(x); share += u; ev += (1 - u) * r.sh * pot * (river ? 1 : [.72, .95, .97, .96, .95][c]); paid += u * (r.sh * keep * (pot + 2 * b) - b); } return { ev: (ev + Math.max(0, paid)) / S.runs.length, share: share / S.runs.length };
}
// average result of putting in b more chips now (to = how much the others must add at most), when each player answers by habit
function pushed(T, me, S, b, size, up) {
  const pot = Tb.pot(T), river = T.street === 3, c = S.g & 7, bet = up ? T.bet - T.seats[me].in : 0; b = Math.max(1, Math.min(b, Math.max(0, ...S.foes.map(j => T.seats[j].in + T.seats[j].stack)) - T.seats[me].in)); let sum = 0, called = 0, wins = 0, folds = 0, again = 0, back = 0;
  const im = B.image(T, me) || {}, img = im.doubt || 0, fed = im.fed || 0, qs = S.foes.map(j => { const x = T.seats[j], owe = Math.max(0, T.seats[me].in + b - x.in); return { q: { img, fed, own: S.own[j], street: T.street, opp: 1, agg: up ? 2 : 1, lead: false, call: Math.min(owe, x.stack), pot: pot + b, f: size, big: size <= .42 ? 0 : size <= .8 ? 1 : 2, last: true, bets: 0, stack: x.stack, ...plans(T, j, me) }, pay: Math.min(owe, x.stack), ks: S.R[S.foes.indexOf(j)].ks, broke: !x.stack, plan: thinks(x) && x.stack ? plan(T, me, "raise", T.seats[me].in + b, j) : null }; });
  // a good hand that acts last can bet again on the later streets, and somebody who hates to fold pays every time
  const late = !up && !river && c > 2 && B.lastAt(T, me, T.log.length) ? T.street === 1 ? .04 + .13 * qs.reduce((a, q) => a + q.ks.reduce((n, [k, w]) => n + (k === "station" ? w : 0), 0), 0) / qs.length : .07 : 0;
  for (const r of S.runs) {
    let win = pot, best = 0, tie = 1, raised = false, stay = 0; r.o.forEach((x, k) => { const Q = qs[k]; let p = 0, u = 0; if (Q.broke || Q.ks[0][0] === "mind" && !Q.plan) p = 1; else if (Q.plan) { const h = Mi().pairAt(x.a, x.b); p = 1 - Q.plan.fold[h]; u = Q.plan.raise[h]; } else for (const [kind, w] of Q.ks) { const h = B.post(kind, Q.q, x.g); p += w * (1 - h[0]); u += w * h[2]; } if (x.u >= p) return; stay++; if (x.u < u) raised = true; win += Q.pay; if (x.v > best) { best = x.v; tie = 1; } else if (x.v === best) tie++; });
    if (!stay) { folds++; sum += pot; continue; } called++; const sh = r.v > best ? 1 : r.v === best ? 1 / (tie + 1) : 0; wins += sh;
    if (raised && c === 3 && !river && !up) { again++; back += sh; continue; } if (raised && c < 4 && !river) { sum -= b; continue; } if (raised && c < 3) { sum -= b; continue; } const keep = river ? 1 : [.6, .92, .85, 1, 1.08][c] + late; sum += sh * keep * (win + b) - b;
  }
  // one good pair and a raise: fold, or call about three times the bet, whatever is better against the hands that raise
  if (again) { const r = Math.min(3 * b, T.seats[me].stack, Math.max(...S.foes.map(j => T.seats[j].in + T.seats[j].stack))); sum += again * Math.max(-b, back / again * .84 * (pot + 2 * r) - r); }
  const n = Math.max(1, S.runs.length); return { ev: sum / n, won: called ? wins / called : 1, called: called / n, folds: folds / n, bet };
}

/* The same for a first bet up to `to`, with what can come after it. The count of one street does not see that after a call you can still hit or bet again, and that a bet with a medium hand
   often gets the next card for less. Good hands earn less from somebody who thinks, the more the bigger the bet, because the worse hands fold.
   How much all that is worth compared with a check, in pots: 13,000 flops and turns, each played out both ways at four kinds of tables. Good hands against everybody else need nothing extra */
function first(T, me, S, to) {
  const pot = Tb.pot(T), f = to / pot, c = S.g & 7, x = pushed(T, me, S, to - T.seats[me].in, f, false), mind = thinks(T.seats[S.foes[0]]); if (T.street === 3 || to >= Tb.legal(T).max || c > 2 && (S.foes.length > 1 || !mind)) return x;
  x.ev += pot * (c > 2 ? .04 - .3 * Math.min(1, f) : S.foes.length > 1 ? .07 + .18 * Math.min(1, f) : c === 2 ? .04 + .09 * Math.min(1, f) : (!c || c === 1 && T.street === 2) && mind ? .08 : 0); return x;
}

// what they are fed up with: pots you took without showing your cards, or one raise after the other before the flop
const FED = m => m.c.W >= 1.6 ? "You took several pots lately without showing your cards" : "You raised a lot lately";
/* What the others have seen of you lately, in words, when it changes how they answer your bets. Nothing when everybody in the hand is somebody who calls with anything
   and hardly looks up. It is about bets and raises after the flop: before it, the numbers of worth() say it */
function heard(T, me, S, known) {
  const m = B.image(T, me); if (!m || known && S && S.foes.every(j => T.seats[j].style === "station")) return "";
  return m.doubt >= .3 ? "They caught you bluffing not long ago, so they call your bets more often now." : m.fed >= .3 ? FED(m) + ", so they call and raise back more often now." : m.doubt <= -.3 ? "They have seen you show strong hands after your bets lately, so they fold to your bets more often now." : "";
}
// what the table thinks of you, for the list of players: one or two short sentences
function reputation(T, me) {
  const m = B.image(T, me); if (!m) return ""; if (m.n < 5 && !(T.seats[me].mem || []).length) return "They have not seen enough of you yet.";
  const L = [m.doubt >= .3 ? "They caught you bluffing. For a while they call your bets more often, so bet your good hands." : m.fed >= .3 ? FED(m) + ". Some have had enough and fight back: they call and raise more often, so your good hands earn more." : m.doubt <= -.3 ? "Your bets look real: lately you showed strong hands when you bet, so they fold more often." : "",
    m.soft >= .15 ? "You often fold when somebody bets. They try to bluff you more." : m.soft <= -.2 ? "You rarely fold to a bet, so they bluff you less." : "",
    m.pre >= .6 && m.fed < .3 ? "You raised a lot before the flop lately, so they call and raise back more often." : m.pre <= -.4 ? "You hardly raised before the flop lately. When you do, they believe you." : ""].filter(Boolean).slice(0, 2);
  return L.length ? L.join(" ") : "Nothing special yet. Show a few strong hands when you bet, and your bluffs start to work better.";
}
// how often a call wins when those who have not answered the bet yet act by habit
function calledDown(T, me, S, q) {
  const wait = S.foes.map((j, k) => { const x = T.seats[j]; if (!x.stack || x.in >= T.bet) return null; const owe = Math.min(T.bet - x.in, x.stack), pot = Tb.reach(T, j, owe) + Math.min(Tb.legal(T).call, x.all + owe), f = owe / Math.max(1, pot - owe); return { q: { own: S.own[j], street: T.street, opp: S.foes.length, agg: Math.max(1, q.agg), lead: false, call: owe, pot, f, big: f <= .42 ? 0 : f <= .8 ? 1 : 2, last: false, bets: 0, stack: x.stack, ...plans(T, j) }, ks: S.R[k].ks, plan: thinks(x) ? plan(T, me, "call", 0, j) : null }; });
  if (!wait.some(Boolean)) return S.E; let sum = 0;
  for (const r of S.runs) { let best = 0, tie = 1; r.o.forEach((x, k) => { const w = wait[k]; if (w) { let p = 0; if (w.ks[0][0] === "mind") p = w.plan ? 1 - w.plan.fold[Mi().pairAt(x.a, x.b)] : 1; else for (const [kind, z] of w.ks) p += z * (1 - B.post(kind, w.q, x.g)[0]); if (x.u >= p) return; } if (x.v > best) { best = x.v; tie = 1; } else if (x.v === best) tie++; }); sum += r.v > best ? 1 : r.v === best ? 1 / (tie + 1) : 0; }
  return sum / Math.max(1, S.runs.length);
}

/* A raise before the flop: how often does everybody fold? Each of the others answers by habit, with the hands that fit what was seen of them so far.
   Your own two cards are out: with an ace in your hand fewer of them can hold one */
function giveUp(T, me, to, known) {
  if (T.seats.some((s, i) => i !== me && s.pos && !s.fold && !s.stack)) return 0; const c = JSON.parse(JSON.stringify(T)), dead = T.seats[me].cards.map(x => ID[x]), free = B.CODES.map(k => combos(k, dead)); let all = 1, n = 0; Tb.act(c, "raise", to);
  while (!c.over && !c.todo && !c.street && c.turn >= 0 && c.turn !== me && n++ < 9) {
    const j = c.turn; if (thinks(T.seats[j])) { const M = Mi(), H = M.holds(T, j, T.log.length).sum, p = M.plan(c, j, c.log.length); let sum = 0, out = 0; for (let h = 0; h < M.N; h++) if (!dead.includes(M.A[h]) && !dead.includes(M.Z[h])) { sum += H[h]; out += H[h] * p.fold[h]; } all *= sum ? out / sum : 1; Tb.act(c, "fold"); continue; }
    const q = asked(B.askPre(c, j), T.seats[j], known), ks = kinds(T.seats[j], known), odd = ks.length > 1 ? .008 : .002, past = []; T.log.forEach((e, k) => { if (e.i === j && !e.s && e.pot && e.a in SLOT) past.push([asked(B.askPre(T, j, k), T.seats[j], known), SLOT[e.a]]); }); let sum = 0, out = 0;
    B.CODES.forEach((k, x) => { if (free[x]) for (const [kind, w] of ks) { const v = past.reduce((y, [p, a]) => y * (B.preOdds(kind, p, k)[a] * (1 - 2 * odd) + odd), w * free[x]); sum += v; out += v * B.preOdds(kind, q, k)[0]; } });
    all *= sum ? out / sum : 1; Tb.act(c, "fold");
  }
  return all;
}
// how many of the 1326 pairs of cards with this name are left without the cards in dead
function combos(code, dead) {
  const r = x => P.RANKS.indexOf(x), a = r(code[0]), b = r(code[1]), has = (x, s) => !dead.includes(s * 13 + x); let n = 0;
  for (let s = 0; s < 4; s++) if (has(a, s)) for (let t = a === b ? s + 1 : 0; t < 4; t++) if (has(b, t) && (a === b || (s === t) === (code[2] === "s"))) n++; return n;
}

/* ---------- prize money ---------- */
// does losing everything cost more than the chips? In a tournament, and in a written evening with fewer places than people (raft in nights.js)
const paid = T => T.kind === "sng" || !!T.icm, seatOnly = T => (T.prizes || []).length > 1 && T.prizes.every(x => x === T.prizes[0]);
function icm(stacks, prizes) {
  const n = stacks.length, out = new Array(n).fill(0), go = (left, sum, k, p) => { if (k >= prizes.length || !left.length || p < 1e-9) return; left.forEach(i => { const q = p * stacks[i] / sum; if (!q) return; out[i] += q * prizes[k]; go(left.filter(x => x !== i), sum - stacks[i], k + 1, q); }); };
  const live = stacks.map((s, i) => i).filter(i => stacks[i] > 0); go(live, live.reduce((a, i) => a + stacks[i], 0), 0, 1); return out;
}
/* The same with many tables (field.js), for one person, stacks[me]. rest: the chips of everybody at the other tables. With so many people the sum above never ends, so it is counted in another way:
   everybody has a clock that rings by chance, the sooner the more chips they have, and whoever rings first is first. That gives the same places. At 64 moments, close together at first and then further apart:
   how likely is it that so many others have rung before you? */
const CLOCKS = new WeakMap(), TIMES = 64;
function share(stacks, rest, prizes, me) {
  const mine = stacks[me], R = rest.filter(x => x > 0), L = stacks.filter((x, i) => i !== me && x > 0), n = L.length + R.length + 1; if (!(mine > 0)) return 0; if (n < 2) return prizes[0];
  const top = prizes.slice(0, n), K = top.length, base = n <= prizes.length ? top[n - 1] : 0, sum = stacks.reduce((a, x) => a + x, 0) + R.reduce((a, x) => a + x, 0), ring = (c, x, at) => { for (let k = K - 1; k >= 0; k--) c[at + k] = c[at + k] * (1 - x) + (k ? c[at + k - 1] * x : 0); };
  const from = Math.log(.002 / sum), step = (Math.log(1200 * n / sum) - from) / TIMES, at = m => Math.exp(from + (m + .5) * step);
  let far = CLOCKS.get(rest); if (!far || far.sum !== sum || far.n !== n) { const c = new Float64Array(TIMES * K); for (let m = 0; m < TIMES; m++) { const t = at(m); c[m * K] = 1; R.forEach(x => ring(c, 1 - Math.exp(-x * t), m * K)); } CLOCKS.set(rest, far = { sum, n, c }); }
  let all = 0; const c = new Float64Array(K);
  for (let m = 0; m < TIMES; m++) { const t = at(m); for (let k = 0; k < K; k++) c[k] = far.c[m * K + k]; L.forEach(x => ring(c, 1 - Math.exp(-x * t), 0)); let v = 0; for (let k = 0; k < K; k++) v += c[k] * (top[k] - base); all += v * mine * t * Math.exp(-mine * t); }
  return base + all * step;
}
// the prize money that seat me can expect when the people in live have the chips in L
const hope = (T, live, L, me) => T.rest && T.rest.length ? share(L, T.rest, T.prizes, live.indexOf(me)) : icm(L, T.prizes || [40, 20])[live.indexOf(me)], alive = (T, live) => live.length + (T.rest ? T.rest.length : 0);
// how often a call for this much must win: in chips, and in prize money when that is more
function needed(T, me, call) {
  const pot = Tb.pot(T), chip = call / (Tb.reach(T, me, call) + call); if (!paid(T)) return { chip, need: chip }; const live = T.seats.map((s, i) => i).filter(i => !T.seats[i].place), inHand = T.seats.map((s, i) => i).filter(i => i !== me && !T.seats[i].fold); if (alive(T, live) < 3 || inHand.length !== 1) return { chip, need: chip };
  const foe = inHand[0], base = T.seats.map(s => s.stack), val = d => hope(T, live, live.map(i => base[i] + (d[i] || 0)), me), over = Math.max(0, T.seats[foe].in - T.seats[me].in - call);
  const fold = val({ [foe]: pot }), win = val({ [me]: pot - over, [foe]: over }), lose = val({ [me]: -call, [foe]: pot + call }); const need = (fold - lose) / Math.max(1e-6, win - lose); return { chip, need: Math.max(chip, Math.min(.98, need)), prize: need > chip + .02 };
}

// how much more often than for the chips alone an all-in against this player has to win, because places are paid
function risk(T, me, foe) {
  if (!paid(T)) return 0; const s = T.seats[me], f = T.seats[foe], live = T.seats.map((x, i) => i).filter(i => !T.seats[i].place), pot = Tb.pot(T), a = Math.min(s.stack, f.stack + f.in - s.in), b = Math.max(0, a + s.in - f.in); if (alive(T, live) < 3 || a <= 0) return 0;
  const val = d => hope(T, live, live.map(i => T.seats[i].stack + (d[i] || 0)), me), fold = val({ [foe]: pot }), win = val({ [me]: pot + b, [foe]: -b }), lose = val({ [me]: -a, [foe]: pot + a }); return Math.max(0, (fold - lose) / Math.max(1e-6, win - lose) - a / (pot + a + b));
}

/* All-in as the first one with few chips: what it is worth in big blinds against a fold. Everybody behind you answers by habit (as in giveUp), and the hands they stay in with say how
   often you win then (pairs.js). Against two or more of them the odds of each one alone are added up: whoever is a 2 to 1 favorite against each of two others wins about half of the time against
   both. A little less with a pair or an ace, a little more with cards that sit close together or share a suit (crowd). Played-out hands say that this is right (tools/test-coach.js push).
   Nobody plays for more than they have, so every part of the pot is counted with the people who are in it. Close to the prizes a lost pot costs more than chips (risk).
   ev: the worth, none: how often everybody folds, win: how often you win when somebody stays in, risk: how much more often than for the chips alone that has to be */
function allIn(T, me, known) {
  const M = (node ? require("./pairs.js") : root.Pairs).M, c = JSON.parse(JSON.stringify(T)), s = T.seats[me], dead = s.cards.map(x => ID[x]), code = P.codeOf(s.cards), row = B.CODES.indexOf(code) * 169, crowd = code.length === 2 ? 1.17 : (code[0] === "A" ? 1.17 : code[0] === "K" ? 1.12 : Math.abs(dead[0] % 13 - dead[1] % 13) < 5 ? .97 : 1.08) - (code[2] === "s" ? .08 : 0), free = B.CODES.map(k => combos(k, dead)), most = s.stack + s.in, L = []; let n = 0;
  const seat = (j, p, e) => { const x = T.seats[j]; if (p > 0) L.push({ p, e, in: x.in, a: Math.min(most, x.in + x.stack), r: risk(T, me, j) }); }; Tb.act(c, "raise", Tb.legal(c).max);
  T.seats.forEach((x, j) => { if (j !== me && x.pos && !x.fold && !x.stack) seat(j, 1, free.reduce((a, w, k) => a + w * M[row + k], 0) / free.reduce((a, w) => a + w, 0)); }); // all-in already with the blind
  while (!c.over && !c.todo && !c.street && c.turn >= 0 && c.turn !== me && n++ < 9) {
    const j = c.turn, x = T.seats[j]; let sum = 0, on = 0, win = 0; const add = (w, stay, k) => { sum += w; on += w * stay; win += w * stay * M[row + k]; };
    if (thinks(x)) { const Q = Mi(), H = Q.holds(T, j, T.log.length).sum, p = Q.plan(c, j, c.log.length); for (let h = 0; h < Q.N; h++) if (H[h] && !dead.includes(Q.A[h]) && !dead.includes(Q.Z[h])) add(H[h], 1 - p.fold[h], Q.CODE[h]); }
    else { const q = asked(B.askPre(c, j), x, known), ks = kinds(x, known), odd = ks.length > 1 ? .008 : .002, past = []; T.log.forEach((e, k) => { if (e.i === j && !e.s && e.pot && e.a in SLOT) past.push([asked(B.askPre(T, j, k), x, known), SLOT[e.a]]); });
      B.CODES.forEach((k, i) => { if (free[i]) for (const [kind, w] of ks) add(past.reduce((y, [p, a]) => y * (B.preOdds(kind, p, k)[a] * (1 - 2 * odd) + odd), w * free[i]), 1 - B.preOdds(kind, q, k)[0], i); }); }
    if (on) seat(j, on / sum, win / on); Tb.act(c, "fold");
  }
  const pot = Tb.pot(T); let ev = 0, none = 0, won = 0;
  const play = S => { let v = pot - s.in, at = 0, all = 0; S.forEach(x => { v -= x.in; }); let first = v + s.in, sum = 0, best = 0; const cut = [...new Set(S.map(x => x.a))].sort((a, b) => a - b); cut.forEach((a, k) => { const on = S.filter(x => x.a >= a), e = 1 / (1 + (on.length > 1 ? crowd : 1) * on.reduce((y, x) => y + (1 - x.e) / Math.max(.001, x.e), 0)), size = (a - at) * (on.length + 1) + (k ? 0 : v); if (!k) best = e; sum += (e - Math.max(...on.map(x => x.r))) * size; all += size; at = a; }); return [sum - (at - s.in), best]; };
  const go = (k, p, S) => { if (p < 1e-5) return; if (k < L.length) { go(k + 1, p * (1 - L[k].p), S); go(k + 1, p * L[k].p, [...S, L[k]]); return; } if (!S.length) { none += p; ev += p * pot; return; } const [v, e] = play(S); ev += p * v; won += p * e; };
  go(0, 1, []); return { ev: ev / T.bb, none, win: none < 1 ? won / (1 - none) : 1, risk: Math.max(0, ...L.map(x => x.r)) };
}

/* ---------- before the flop ---------- */
/* Few chips and one raise in front of you. SHOVE: the hands in the order in which they are good for an all-in: they win the pot when everybody folds, and their share when somebody calls.
   So small pairs and aces stand higher here than elsewhere. JAM: the share of all hands that is worth an all-in, with up to 8, 12 and 15 big blinds, against a raise from one of the
   first two seats (early) or from a later one. Counted out by playing every seat thousands of times against all four kinds of player (test-coach.js few) */
const SHOVE = {}; { let n = 0; "AA KK QQ JJ AKs AKo TT AQs AQo AJs 99 88 AJo ATs 77 KQs ATo 66 A9s 55 KQo A8s KJs 44 33 A7s A5s A6s 22 A9o A4s A3s A2s QJs A8o KJo JTs KTs QTs A7o A5o A4o A6o A2o K9s T9s 87s A3o QJo J9s Q9s 98s 76s T8s J8s K6s K8s K7s KTo Q8s QTo K5s 65s 86s 97s JTo T7s K4s K3s Q7s J7s Q5s 54s Q6s 75s K2s 64s J6s 85s Q4s 96s T6s K9o J5s Q2s 53s K8o J4s Q3s 74s T9o T8o Q9o 87o J8o 98o J9o 76o K6o 95s T5s 43s K7o J3s 52s 63s 84s T4s J2s Q8o 65o K5o T7o".split(" ").forEach(c => { n += P.comboCount(c) / 1326; SHOVE[c] = n; }); }
const JAM = { BB: { early: [.2, .16, .16], late: [.45, .32, .28] }, SB: { early: [.2, .16, .14], late: [.4, .3, .2] }, rest: { early: [.14, .1, .06], late: [.25, .2, .14] } };
// g: the grade, why: the reason, how: what to do with how many chips. A hint says both. After your own raise the reason is enough, and grade() has words for a wrong size
const good = (g, why, how) => ({ grade: g, why, how: how || "" });
// how often you win, in words: nobody wins 0% or 100% of the time
const odds = (x, how) => (how === "still" ? "still " : "") + (x < .01 ? "almost never win" : x > .99 ? "win almost every time" : `win ${how === "only" ? "only " : ""}about ${per(x)}`), price = x => x < .01 ? "less than 1%" : per(x);
const names = (T, S) => { const n = S.foes.map(j => T.seats[j].name); return n.length === 1 ? n[0] : n.length === 2 ? n.join(" and ") : `${["three", "four", "five"][n.length - 3]} players`; };
const SEAT = { UTG: "under the gun", HJ: "the hijack", CO: "the cutoff", BTN: "the button", SB: "the small blind", BB: "the big blind" }, NEXT = { UTG: "HJ", HJ: "CO", CO: "BTN", SB: "BTN" };
// nobody is in yet, and the hand is too weak for the seat: the reason for every move. behind: how many players still act after that. close: one seat later it would do
const MANY = ["Nobody", "One player", "Two players", "Three players", "Four players", "Five players"];
function weak(pos, seats, behind, close) {
  const from = SEAT[pos], sb = pos === "SB", rare = "It rarely makes anything strong enough to win.", why = seats.length ? `It is good enough to raise from ${P.seatList(seats)}, but too weak from ${from}. ${sb ? "You act first on every later street." : `${MANY[behind]} still act${behind === 1 ? "s" : ""} after you, and somebody often holds better cards.`}` : rare;
  return { fold: `${why} Folding costs you nothing more.`, call: `${why} ${sb ? "The call costs only half a blind more, but it mostly leads into pots you lose." : "A plain call cannot win the blinds, so when nobody is in before you, raise or fold."}`,
    raise: close ? `It is a little too weak from ${from}, but a raise can still win the blinds right away.` : seats.length && !sb ? why : `${rare} Somebody calls a raise often, and then you are mostly behind.` };
}
/* One raise in front of you, or nobody but callers: what every move is worth, in big blinds, against a fold (or a free check). A raise wins the pot as often as everybody folds (giveUp),
   and when somebody stays in it costs COST on average. CALL is what a call wins. All of it was counted by playing each kind of hand out many thousands of times with the same cards for
   every move and everybody acting by habit. What the others have seen of you changes how often they fold, but not the cost. wide: a raise from a late seat, or by somebody who raises
   with many hands, firm: from an early seat, tight: by somebody who raises only with the best hands. The columns are the kinds of hands: SORTS, then weak, poor and hopeless ones */
const SORTS = ["99 TT JJ AJs AQs KQs AQo", "77 88", "22 33 44 55 66", "ATs KJs KTs QJs", "JTs T9s QTs", "98s 87s 76s 65s", "A5s A4s A3s A2s", "A9s A8s A7s A6s K9s Q9s J9s", "AJo KQo", "ATo KJo QJo", "K8s K7s Q8s J8s T8s 97s 86s 75s 54s A9o A8o KTo QTo JTo"];
const sortOf = code => { const i = SORTS.findIndex(x => x.includes(code)); return i >= 0 ? i : CHART.bb.SB.has(code) ? 11 : CHART.hu.has(code) ? 12 : 13; };
const BACK = [.8, .9, 1.4, 1, 1, 1.3, 1.2, 1.2, 1.2, 1.5, 1.6, 1.6, 1.6, 1.6]; // for again(): what one more raise loses when somebody stays in
const COST = {
  BTN: [0, 1.9, 2.3, .5, 2.1, 2.9, 2, 2, .9, 2.1, 3.1, 3.5, 4.6, 6], SB: [.3, 2.9, 5, 1.1, 2.8, 5, 3.1, 3.2, 1.6, 2.7, 4.3, 5.5, 6.9, 8.8], BB: [-.7, 2.2, 3.9, .6, 2.1, 3.7, 2.8, 2, .8, 1.6, 3.6, 4.8, 6.5, 8.7],
  rest: [1.6, 2.6, 3.6, 2, 2.6, 4.9, 3.9, 3.3, 2.2, 3.8, 5, 5.1, 6.8, 7.9], two: [-2, .1, 1.6, -1.4, 0, 2.5, .8, 0, -.8, 0, 1.4, 2.5, 2.5, 4.4],
  // nobody has raised yet and you want the blinds
  first: { CO: [-1.5, -1, -.8, -1.2, -.9, -.6, -.7, -.7, -1, -.7, -.5, .1, .8, .8], BTN: [-1.5, -1, -.8, -1.2, -.9, -.6, -.7, -.7, -1, -.7, -.5, -.2, .3, .8], SB: [-1.5, -1, -.8, -1.2, -.9, -.6, -.7, -.7, -1, -.7, -.4, -.3, 0, .3] }
};
const CALL = {
  BTN: { wide: [1.5, 1, .3, 1.3, .9, -.1, .2, .4, .6, .3, -.3, -.7, -1, -1.4], firm: [.8, .9, 0, .5, .1, -.3, -.2, .1, 0, -.4, -.5, -1, -1.3, -1.6], tight: [0, .4, .6, -.2, .2, -.2, 0, -.6, -1.1, -1.2, -.8, -1.2, -1.5, -1.8] },
  SB: { wide: [1.6, 1.1, .2, 1.3, .8, 0, .4, .4, .8, .3, 0, -.4, -.6, -1], firm: [1.2, .8, -.1, .8, .4, -.1, 0, -.1, -.2, -.5, -.4, -.6, -.9, -1.2], tight: [0, .1, .1, -.1, .2, 0, -.5, -.5, -.9, -.9, -.8, -1, -1.2, -1.5] },
  BB: { wide: [1.9, 1.4, .8, 1.7, 1.3, .6, .8, 1, 1.3, 1, .6, .1, -.3, -.7], firm: [1.3, 1.2, .3, 1, .7, .5, .4, .6, .9, .5, .3, -.2, -.5, -.9], tight: [.2, .6, .4, .2, .4, .3, .1, .1, -.4, -.7, -.3, -.6, -.8, -1.1] },
  rest: { wide: [1.5, .7, .1, .9, .4, -.2, -.1, .4, .3, .1, -.4, -.8, -1.1, -1.5], firm: [.7, .2, .2, .2, -.1, 0, 0, -.5, -.5, -.9, -.5, -1, -1.3, -1.6], tight: [.2, .1, .1, 0, .1, 0, -.4, -.6, -1, -1.1, -.8, -1.2, -1.5, -1.8] },
  two: { wide: [1.7, 1.3, .6, 1.4, 1, .5, .8, 1, 1, .9, .6, .3, 0, -.5], tight: [1.1, .6, .4, .7, .5, .1, .5, .3, .5, .2, .3, 0, -.2, -.4] }
};
/* The same against somebody who thinks (mind.js). They raise more hands from the late seats, fold about half of them to somebody who has raised now and then, and play well after the flop.
   Each hand was played on by three kinds of students, because what a call earns hangs on what comes after it: by habit, like somebody who thinks, and the way the coach says. The last one earns 2 to 3 big blinds more with
   a call, so it counts for a quarter only. early: after a raise under the gun or from the hijack, where they have good hands. The small blind was not counted for early raises: its numbers lie between the others */
const THINK = {
  BTN: { call: [1.7, .6, .1, 1.2, 0, -.8, .2, .1, .4, .2, -.4, -.7, -1.2, -1.1], cost: [-2.6, -.7, -.3, -2.1, -.4, .5, -.5, -.5, -1.6, -.3, .5, .9, 2.3, 3.5] },
  SB: { call: [2.7, 1.2, .2, 1.1, .9, -.1, 0, .4, .7, .6, .4, -.2, -.2, -1.2], cost: [-3.7, -1.2, -.3, -2.8, -.7, .8, -.7, -1, -2.1, -.5, 1.3, 1.7, 3.1, 4.7] },
  BB: { call: [2.6, 2.8, 2.2, 2.4, 1.7, 1.3, 1.3, 1.4, 1.9, 1.8, .8, 1.2, 1.3, .7], cost: [-6.6, -2.5, -1.6, -4.8, -1.9, .9, -2, -2, -4.5, -2.5, .7, 1.8, 4.7, 6.2] },
  early: {
    BTN: { call: [.7, .3, .3, .7, .6, .4, .2, .2, .4, .2, 0, -.1, -.2, -.4], cost: [1, 1.7, 1.7, 1.4, 1.9, 2.1, 1.8, 1.7, 1.5, 1.8, 2.2, 2.4, 2.8, 3.3] },
    SB: { call: [.5, .1, -.1, .2, .1, -.1, -.2, -.1, 0, -.2, -.4, -.5, -.7, -1], cost: [.6, 1.7, 3, 1.2, 2.6, 3.7, 2.5, 2.5, 2.1, 2.9, 3.1, 4.2, 5, 5.8] },
    BB: { call: [1, .6, .3, .5, .3, .3, .2, .3, .2, 0, -.1, 0, -.3, -.5], cost: [0, 1, 2.7, .5, 1.9, 3.2, 1.9, 1.7, .9, 2.3, 2.2, 3.3, 4.4, 5.1] }
  }
};
/* The first raise of a hand: what it costs when somebody stays in, the kind of hand plus the seat. Counted on 210,000 hands that were played out from there (tools/count-moves.js first), at a table with
   players of every kind (some) and at one where everybody thinks (all). Below zero it wins even then, because most of them pay with worse. best: aces, kings, queens and ace-king, by seat */
const OPEN = {
  some: { hand: [-3.7, -2.4, -1.5, -2.4, -2.3, -.6, -1.6, -1.8, -1.9, -1.6, -1.3, -.2, .5, .5], seat: { UTG: 0, HJ: .2, CO: .1, BTN: -.3, SB: 0 }, best: { UTG: -8.5, HJ: -8.5, CO: -8.5, BTN: -8.5, SB: -3.7 } },
  all: { hand: [-1.2, -.7, -.2, -.8, -.4, .1, .1, .2, 0, .1, .3, .6, .8, .9], seat: { UTG: .4, HJ: .3, CO: .3, BTN: -.1, SB: -.9 }, best: { UTG: -6.5, HJ: -7, CO: -7, BTN: -6.7, SB: -3.9 } }
};
// what it earns in big blinds, or null where it was not counted: with two players, with short stacks and close to the prizes. away: how often everybody folds
function opened(T, me, known, code, pos, away) {
  const L = T.seats.filter((s, i) => i !== me && s.pos && !s.fold), n = sortOf(code), at = k => CHART.best.has(code) ? OPEN[k].best[pos] : OPEN[k].hand[n] + OPEN[k].seat[pos], x = known ? L.filter(thinks).length / L.length : .2;
  return OPEN.some.seat[pos] == null ? null : away * Tb.pot(T) / T.bb - (1 - away) * (at("some") + (at("all") - at("some")) * (x - .2) / .8);
}
// one or more players only called: a raise and a call, by seat. In the big blind the call is a free check
const LIMPED = {
  CO: [[3, 1.3, 1, 2.8, 1.7, .5, .3, 1.6, 2.4, 2, .9, .3, -.4, -1], [1.5, 1.2, 1.1, 1, 1.1, .5, .4, .7, .4, .6, .2, 0, -.3, -.5]], BTN: [[3, 1.3, .8, 2.5, 1.9, 1.2, 1.3, 1.7, 2.2, 1.7, 1.5, .7, -.1, -.6], [1.6, 1.2, 1, 1.6, 1.4, .9, 1, 1, 1.1, .6, .6, .4, 0, -.3]],
  SB: [[4, 1.8, 1.1, 3.5, 2.5, 1.5, 2.1, 2.3, 3.4, 2.7, 1.6, .9, .3, -.2], [1.8, 1.2, .9, 1.5, 1.6, .8, 1.1, 1.1, 1.3, 1, .7, .5, .2, 0]], BB: [[1.9, .7, .4, 1.3, .8, .5, .8, .9, 1.5, 1.3, .8, .3, .1, -.2], new Array(14).fill(0)]
};
// one raise in front of you: r a re-raise to this much, c a call, f how often everybody folds to the re-raise. more: how much dearer it gets when this kind of player stays in, with the hands that share a high card with better ones, and with the others
function worth(T, me, q, code, to, known, kind, away) {
  const last = Tb.story(T).last, style = known ? T.seats[last].style : "", n = sortOf(code), at = q.n === 2 ? "two" : COST[q.pos] ? q.pos : "rest", f = away == null ? giveUp(T, me, to, known) : away, big = Math.max(0, q.to - 3 - q.limp), edge = 2 * risk(T, me, last);
  const more = q.n === 2 ? { lag: [.9, .9], tag: [-1.2, -1.2], rock: [-1.5, -1.5], station: [.5, .5] } : { lag: [-.5, -.2], tag: [1.6, .5], rock: [2, .3], station: [4, 3] }, top = ["JJ", "TT", "AQs"].includes(code), deep = q.eff >= 80 && q.pos !== "SB" ? [.3, .3, .3, .8, .5, .4, 0, .4][n] || 0 : 0;
  if (thinks(T.seats[last]) && q.n > 2) { // open: somebody behind you can still raise. fair: the best hands of the first kind are worth more than its others. thin: with few chips a draw or a small pair wins less. A caller makes both moves a little worse, and somebody who never lets go (stuck) a lot
    const early = q.opener === "UTG" || q.opener === "HJ", M = (early ? THINK.early : THINK)[at] || THINK.early.BTN, open = at === "rest" ? 1 : 0, fair = n ? 0 : top ? 1 : -.6, thin = q.eff < 60 ? [.2, .8, 1.2, .3, .4, .5, .3, .3][n] || .2 : 0, stuck = known && q.callers ? T.seats.filter((s, i) => i !== last && i !== me && !s.fold && s.style === "station" && s.in >= T.bet).length : 0;
    return { n, f, early, r: f * Tb.pot(T) / T.bb - (1 - f) * (M.cost[n] - 1.2 * fair + 1.5 * open + .3 * q.callers + 2.4 * stuck + .5 * big + edge * Math.min(to / T.bb, q.eff)), c: M.call[n] + .6 * fair - thin - .3 * open - .3 * q.callers - .7 * stuck - .35 * big - edge * q.call }; }
  const cost = COST[at][n] + (more[style] || [0, 0])[[0, 3, 8, 9].includes(n) ? 0 : 1] - (top ? 1.5 : 0) + .9 * q.callers + .5 * big + edge * Math.min(to / T.bb, q.eff);
  return { n, f, turn: at === "BTN" || at === "rest", r: f * Tb.pot(T) / T.bb - (1 - f) * cost, c: (CALL[at][kind] || CALL[at].wide)[n] + (top ? .7 : 0) - (style === "tag" && kind === "wide" && at !== "two" ? .4 : 0) + deep * (at === "rest" ? .5 : 1) - .35 * big - edge * q.call };
}
// the grades for these numbers. When a fold and a re-raise are nearly worth the same, both are good
/* CALL says what a call earns for somebody who plays on by habit. Counted again on 290,000 hands with three kinds of students (tools/count-moves.js, WHO): whoever plays well after the flop earns more with the same call,
   about 1.9 big blinds with the last word (turn) and 1.2 in the blinds. So with the last word a call that loses up to 1.1 by habit is still playable: it pays for those who play well */
function marks(w, kind) {
  const top = Math.max(0, w.r, w.c), g = (v, least, low = -.4) => v >= least && v >= top - .4 ? "best" : v > low && v > top - 2.2 ? "ok" : "mistake";
  // a bluff needs the right cards: a hand that has little when somebody calls has to win clearly more than a fold
  const r = g(w.r, w.n > 9 ? 1 : kind === "firm" && w.n > 3 && w.n !== 8 ? .75 : .4), c = g(w.c, .25, w.turn ? -1.1 : -.4); return { r, c, f: top <= .35 || r !== "best" && c !== "best" ? "best" : top < 1.6 ? "ok" : "mistake" };
}
/* You raised first, and somebody raises again. call: what a call wins against a fold, cost: what one more raise (a good twice as much) costs on average when it does not win the pot at once, in big blinds
   by kind of hand (sortOf, the first one without the best four). Counted like CALL and COST: a raise to 2.5, a re-raise to about 8 when they sit behind you (first: you act first after the flop) or
   to about 11 out of the blinds (last), then one more to about 18 or 24. mind: somebody who thinks and does this with about 1 hand in 7. After a raise from an early seat they do it less often, and then they are as strong as a steady player */
const AGAIN = {
  first: {
    mind: { call: [2.7, 1.6, .1, 2.1, 1.4, -.6, 0, .3, .6, .2, -1, -1.6, -2.1, -3], cost: [.2, 3.4, 5.7, 2.3, 1.9, 5, 5.4, 4, 1.5, 3.4, 6.7, 5.5, 7.8, 9.8] },
    lag: { call: [3.2, 2, .8, 2.7, 1.7, .1, .8, 1, 1.4, .6, -.3, -.9, -1.7, -2.1], cost: [2.2, 5.3, 6.1, 2.8, 5.4, 6.4, 4.9, 5.3, 3.6, 4.9, 7, 7.8, 9.2, 10.4] },
    tag: { call: [-.6, -.8, -.7, -.7, -.7, -1.4, -1.4, -1.3, -1.6, -1.8, -1.7, -1.7, -2.3, -2.7], cost: [10.9, 10.2, 11.2, 9.3, 10.3, 11.1, 10.5, 10.5, 10.4, 11.3, 11.4, 11.5, 12.3, 11.6] }
  },
  last: {
    mind: { call: [4.9, 3.6, 1.7, 4.2, 3.3, .4, 1.4, 1.9, 2.6, 1.8, .3, -.3, -.7, -2.3], cost: [-.5, 2.5, 3.1, .8, 3.8, 5.3, 5.5, 2.8, 1.7, 3.9, 4.2, 6.8, 6.6, 10] },
    lag: { call: [2.7, 1.7, .6, 2.2, 1.7, .2, .6, .9, 1.3, .9, -.1, -1, -1.2, -1.9], cost: [4.3, 6.6, 7.3, 5.3, 6.9, 8.2, 6.9, 7, 5.6, 7.2, 8.4, 8.8, 10.3, 11.9] },
    tag: { call: [-1.6, -1.8, -2.3, -1.9, -2.4, -1.8, -2.6, -2.2, -3.1, -3.2, -2.9, -3.3, -3.7, -3.3], cost: [16.5, 16.3, 16.6, 15.3, 15.9, 16.7, 16.5, 16.5, 15.8, 16.7, 17.1, 17.5, 17.7, 18.1] }
  },
  // somebody who calls a lot or plays few hands does this almost only with aces and kings
  few: { call: [-4, -4, -3, -4, -4, -4, -4, -4, -4.5, -4.5, -4.5, -4.5, -5, -5], cost: [22, 24, 24, 20, 22, 22, 20, 20, 22, 22, 22, 22, 22, 22] }
};
// how often somebody makes the raise that lies in front of you, of all the hands they could have had, and how much of it is aces, kings, queens and ace-king
function often(T, j, known) {
  const k = T.log.reduce((y, e, x) => e.i === j && e.a === "raise" && !e.s ? x : y, -1), s = T.seats[j], by = []; let all = 0, up = 0, top = 0;
  if (thinks(s)) { const M = Mi(), H = M.holds(T, j, k).sum, p = M.plan(T, j, k); for (let h = 0; h < M.N; h++) { const v = H[h] * p.raise[h]; all += H[h]; up += v; if (CHART.best.has(B.CODES[M.CODE[h]])) top += v; } }
  else { const past = []; T.log.forEach((e, x) => { if (x < k && e.i === j && !e.s && e.pot && e.a in SLOT) past.push([asked(B.askPre(T, j, x), s, known), SLOT[e.a]]); }); const q = asked(B.askPre(T, j, k), s, known);
    kinds(s, known).forEach(([kind, w]) => { const was = up; B.CODES.forEach(c => { const n = past.reduce((y, [p, a]) => y * B.preOdds(kind, p, c)[a], w * P.comboCount(c)), v = n * B.preOdds(kind, q, c)[2]; all += n; up += v; if (CHART.best.has(c)) top += v; }); by.push([kind, up - was]); }); }
  return { share: all ? up / all : 0, top: up ? top / up : 1, by: by.map(([kind, v]) => [kind, up ? v / up : 1 / by.length]) }; // by: who does it, when it is not known what kind of player this is
}
function again(T, me, q, code, to, known) {
  const j = Tb.story(T).last, foe = T.seats[j], n = sortOf(code), side = AGAIN[q.last ? "last" : "first"], o = often(T, j, known), f = giveUp(T, me, to, known), edge = 2 * risk(T, me, j), wide = Math.min(1, Math.max(0, (o.share - .045) / .095)), ks = thinks(foe) ? [["mind", wide], ["tag", 1 - wide]] : o.by; let c = 0, cost = 0;
  ks.forEach(([k, w]) => { const y = side[k] || AGAIN.few; c += w * y.call[n]; cost += w * y.cost[n]; }); if (["JJ", "TT", "AQs"].includes(code)) { c += 1.2; cost -= 1.5; } c -= .6 * Math.min(10, Math.max(-3, q.to - (q.last ? 10.5 : 7.8)));
  return { n, f, ...o, c: c - edge * q.call, r: f * Tb.pot(T) / T.bb - (1 - f) * (cost * to / T.bb / (q.last ? 23.5 : 17.5) + edge * Math.min(to / T.bb, q.eff)) };
}
/* Against somebody who thinks. A re-raise risks four times as much as a call and they soon notice who does it with everything: so it is the only good move when it is worth 2.5 big blinds more than a call,
   and never with the weakest hands, although they fold about half the time. After an early raise it has to win clearly more than a call. And a call with a weak hand has to earn something with every kind of student */
function marksThink(w) {
  const { n, r, c } = w, top = Math.max(0, r, c), R = n < 10 && r >= .75 && r >= c + (w.early ? 1.4 : 1) ? "best" : r > -.4 && r > top - 2.5 && (n < 12 || r > .5) ? "ok" : "mistake", C = c >= (n > 9 ? .8 : .25) && r <= c + 2.5 ? "best" : c > -.9 && c > top - 3.2 && n < 12 ? "ok" : "mistake", good = Math.max(0, R === "best" ? r : 0, C === "best" ? c : 0);
  return { r: R, c: C, f: good <= .35 ? "best" : good < 1.6 ? "ok" : "mistake" };
}
// what has come out about somebody can change the picture of a raise (schemes.js, like): then the words about the style would be wrong
function trait(T, j, known) { const s = T.seats[j]; if (!known || !B.STYLES[s.style] || s.out && Sch.like(T, j) === "lag") return ""; return { station: `${s.name} calls a lot and raises only with a very strong hand.`, rock: `${s.name} seldom raises, so believe it.`, lag: "", tag: "" }[s.style]; }
function before(T, me, known) {
  const s = T.seats[me], code = P.codeOf(s.cards), t = TOP[code], q = B.askPre(T, me), L = Tb.legal(T), bb = T.bb, st = Tb.story(T), say = n => chips(Math.round(n), bb), words = low(P.codeWords(code)), hold = `You hold ${words}. `, prem = CHART.best.has(code), hu = q.n === 2;
  const size = x => Tb.fit(T, Math.max(L.min, B.nice(x * bb, T))), out = { fold: null, call: null, raise: null, topic: "open", target: 0, cls: "", q }, F = (g, w) => { out.fold = good(g, hold + w); }, C = (g, w) => { out.call = good(g, hold + w); }, U = (g, w, how) => { out.raise = good(g, hold + w, how); };
  const free = L.check, max = L.max, target = x => { out.target = size(x); if (out.target > max * .45) out.target = max; }, much = () => out.target >= max ? "Go all-in." : `Raise to about ${say(out.target)}.`;
  // a call for all or most of the chips: count it out. The same for a small call that ends the betting: your last chips go in, or all the others are all-in
  const end = !q.jam && !L.raise && !free;
  if (q.jam || end) {
    const S = scene(T, me, known, st.raises ? "jam" : "in"), N = needed(T, me, L.call), foe = st.last, open = T.seats.filter((x, i) => i !== me && !x.fold && x.stack > 0 && !S.foes.includes(i)).length, E = S.E, m = E - N.need - .01 * open, who = end ? names(T, S) : T.seats[foe].name, over = s.stack - L.call > 6 * bb && S.foes.some(j => T.seats[j].stack > 0); out.topic = "allin"; out.E = E; out.need = N.need; target(1e6); out.target = max; { const v = m * (Tb.pot(T) + L.call) / bb; out.price = { fold: 0, call: v, raise: v }; }
    const w = `${end ? `${L.call >= s.stack ? "Your last chips go in with this call" : "After this call nobody can bet any more"}, so only the price counts. You ${odds(E)} against ${who}.` : `Against the hands ${who} can have here you ${odds(E)}.`} ${N.prize ? `In chips you need ${price(N.chip)}, but ${seatOnly(T) ? "here only your place counts, and losing takes more of it away than winning adds" : "losing now costs you more prize money than winning adds"}, so you need about ${per(N.need)}.` : `You need ${price(N.need)} to call.`} `, tr = end ? "" : trait(T, foe, known); const tail = tr ? " " + tr : "";
    if (m > .015) { F(m > .07 ? "mistake" : "ok", w + (m > .07 ? "Folding gives up too much." : "It is close, so a fold costs little.") + tail); C("best", w + "You win often enough, so a call is right."); if (L.raise) U(over ? "ok" : "best", w + (over ? "Going all-in is fine too, but a call keeps weaker hands in." : "You win often enough to put everything in.")); }
    else { F("best", w + "Let this one go." + tail); C(m > -.045 ? "ok" : "mistake", w + (m > -.045 ? "It is close, but folding is a little better." : "That is too rarely for this price.") + tail); if (L.raise) U(m > -.045 ? "ok" : "mistake", w + "Putting in even more does not make the hand better."); } return out;
  }
  if (!st.raises) {
    const chart = B.openChart(q.pos, q.n), here = T.seats.filter(x => !x.place), places = (T.prizes || [40, 20]).filter(x => x > 0).length, gap = here.length + (T.rest ? T.rest.length : 0) - places, boss = paid(T) && gap > 0 && gap <= (T.rest ? 1 + .35 * places : 1) && here.every(x => x === s || x.from < s.from), loose = NEXT[q.pos] && P.RFI[NEXT[q.pos]].has(code), inn = chart.has(code) || boss && !hu && loose, seats = P.seatsFor(code), from = SEAT[q.pos], sb = q.pos === "SB" && !hu, callers = known ? T.seats.filter((x, i) => i !== me && !x.fold && x.style === "station").length : 0;
    if (st.limp.length) { // others only called
      const nl = st.limp.length, one = nl === 1, who = one ? T.seats[st.limp[0]].name : `${nl} players`, blind = q.pos === "SB" || q.pos === "BB", tx = 2.5 + nl + (blind ? 1 : 0), late = q.late || q.pos === "BB"; out.topic = "limp"; target(q.eff <= 12.5 ? 1e6 : tx); out.push = q.eff <= 12.5;
      if (CHART.iso.has(code)) { U("best", "You are likely ahead, and one opponent is easier to beat than several.", `${much().slice(0, -1)} and make ${one ? who : "the callers"} pay.`); C("mistake", `${free ? "Checking" : "Calling"} lets everyone see the flop cheaply against one of your best hands. Raise while you are ahead.`); F("mistake", "This is one of the better hands you can get. Do not throw it away."); }
      else if (CHART.iso2.has(code)) { U(late ? "best" : "ok", late ? `${blind ? "Somebody who only calls rarely has a strong hand, so this is good enough to raise." : "From a late seat this is strong enough to raise."} That leaves you with fewer opponents.` : "A raise is fine too, but several players still act after you, so a cheap call is a little safer.", much()); C(late ? "ok" : "best", late ? `A ${free ? "free" : "cheap"} look at the flop is fine, but a raise leaves you with fewer opponents, and you win more often.` : "A cheap look at the flop is fine with this hand."); F("ok", "Folding costs nothing, but this hand is good enough to earn something here."); }
      else if (LIMPED[q.pos] && q.eff > 12.5) { // what a raise and a call are worth with this hand in this seat
        const n = sortOf(code), [r, c] = LIMPED[q.pos].map(y => y[n]), raise = r >= .8 && r >= c - .1 ? "best" : r > .15 ? "ok" : "mistake", call = free ? r > 1 ? "ok" : "best" : c >= .8 && c >= r - .5 ? "best" : c > .05 ? "ok" : "mistake", none = raise !== "best" && call !== "best", grows = CHART.behind.has(code), alone = one ? who : "one of them";
        out.price = { fold: free ? null : 0, call: free ? 0 : c, raise: r }; U(raise, raise === "best" ? `${one ? `${who} only called, and that is rarely a strong hand` : "Players who only call rarely hold a strong hand"}. A raise often makes the others fold, and against ${alone} this hand does well.` : raise === "ok" ? `A raise is fine now and then: it often leaves you with one opponent. But ${call === "best" ? free ? "a check is free" : "a call is cheaper" : "people who just called rarely fold, and this hand needs some help from the flop"}.` : "People who just called tend to call again, and you will rarely have the best hand.", raise === "best" ? much() : "");
        if (free) { C(call, call === "best" ? "You see the flop for free, so a check is fine." : "A free look at the flop is fine, but this hand is good enough for a raise: with fewer opponents you win more often."); F("mistake", "Checking costs nothing. Never fold for free."); return out; }
        C(call, call === "best" ? `The call is cheap, and this hand can grow into something big.${raise === "best" ? " A raise is just as good, because it leaves you with fewer opponents." : " Several players may pay you when it does."}` : call === "ok" ? raise === "best" ? "A cheap look at the flop is fine, but a raise leaves you with fewer opponents, and you win more often." : `The call is cheap${sb ? ", because you pay only half a blind more" : ""}, so this is no big mistake. But the hand rarely makes anything strong${sb ? ", and you act first after the flop" : ""}.` : "It rarely makes anything strong, whoever else is in. The call looks cheap, but most flops will miss you, and small losses like this add up.");
        F(none ? "best" : "ok", none ? "This hand rarely makes anything strong. Let the others have it." : raise === "best" ? `Folding costs nothing, but this hand is good enough to earn something here: a raise often leaves you alone with ${alone}.` : grows ? "A careful fold loses nothing. But the call is cheap, and this hand can grow into something big." : "A careful fold loses nothing. But the call is cheap enough for this hand."); return out;
      }
      else if (free) { C("best", "You see the flop for free, so check."); U(t < .28 ? "ok" : "mistake", t < .28 ? "A raise can win the pot now, but you will act first after the flop, and a check is free." : "The callers rarely fold now, and you would play a bigger pot with a weak hand."); F("mistake", "Checking costs nothing. Never fold for free."); }
      else if (CHART.behind.has(code)) { const ok = late || nl > 1 && code.length === 2; C(ok ? "best" : "ok", ok ? "The call is cheap, and this hand can grow into something big. Several players may pay you when it does." : "The price is low enough for this hand, though several players still act after you."); F("ok", "A careful fold loses nothing. But the call is cheap, and this hand can grow into something big."); U(late && t < .3 ? "ok" : "mistake", "People who just called rarely fold to one raise. Keep the pot small and try to hit."); }
      else { F("best", "This hand rarely makes anything strong. Let the others have it."); C(sb && t < .62 ? "ok" : "mistake", sb && t < .62 ? "You pay only half a blind more, so this is no big mistake. But the hand rarely makes anything strong, and you act first after the flop." : "It rarely makes anything strong, whoever else is in. The call looks cheap, but most flops will miss you, and small losses like this add up."); U("mistake", "People who just called tend to call again, and you will rarely have the best hand."); }
      return out;
    }
    if (q.eff <= 12.5) { // all-in or fold: what the all-in is worth against the people behind you
      out.topic = "push"; out.push = true; target(1e6); out.target = max; const x = Math.round(q.eff * 10) / 10, d = `With about ${x} big blinds, all-in or fold is the plan. `, w = allIn(T, me, known), ev = w.ev; out.price = { fold: 0, call: null, raise: ev };
      const L = T.seats.filter((y, i) => i !== me && y.pos && !y.fold), one = L.length === 1, them = one ? L[0].name : L.length === 2 ? "both blinds" : "everybody", much = Math.abs(ev) < .25 ? "a little" : `roughly ${halves(Math.abs(ev))}`, tight = w.risk > .03 ? ` ${seatOnly(T) ? "Here only your place counts, and losing takes more of it away than winning adds." : "Losing now costs you more prize money than winning adds, and that is counted in."}` : "";
      const goes = w.none < .05 ? "Somebody almost always calls" : `${them[0].toUpperCase() + them.slice(1)} ${L.length === 2 ? "fold" : "folds"} about ${per(w.none)} of the time`, wins = `when ${one ? them : "somebody"} calls, you ${w.win >= .3 ? "still " : ""}win about ${per(w.win)}`, any = t > .5 && w.none > .5;
      if (ev >= .1) { U("best", `${d}${goes}, and ${wins}. ${any ? `They fold so often that almost any hand will do: this one earns ${much} on average.` : `So an all-in from ${from} earns ${much} on average.`}${tight}`, "Go all-in."); C(sb ? "ok" : "mistake", d + "A plain call makes nobody fold, and a short stack needs the blinds it wins when everybody folds."); F(ev >= .5 ? "mistake" : "ok", d + (ev >= .5 ? `An all-in earns ${much} here, and a fold gives that away. The blinds eat your stack while you wait.` : `${any ? "This hand is weak, so a fold is safe. But an" : "An"} all-in earns ${much} here${any ? ", because they fold so often" : ", so a fold costs little"}.`)); }
      else { const even = ev > -.15; F("best", d + (even ? `It is close: an all-in from ${from} comes out about even. So a fold costs nothing.` : `This hand is too weak to go all-in from ${from}. Wait for a better one.`) + tight); U(even ? "ok" : "mistake", `${d}${goes}, and ${wins}. ${even ? "That comes out about even." : `So an all-in from ${from} loses ${much} on average.`}${tight}`); C("mistake", d + "Calling with a weak hand only shortens your stack."); } return out;
    }
    target(q.eff > 25 ? 2.5 + .5 * Math.min(2, callers) : 2.5);
    const LIMP = "A plain call lets everyone behind you in cheaply and cannot win the blinds right away. When nobody is in before you, raise or fold.";
    /* A raise as a bluff for the blinds, from the last seats: it pays when they fold often enough, whatever you hold (COST.first) */
    const cheeky = hu ? "BTN" : q.pos, steals = COST.first[cheeky], away = giveUp(T, me, out.target, known), win = steals ? away * Tb.pot(T) / bb - (1 - away) * steals[sortOf(code)] : -1, behind = T.seats.filter((x, i) => i !== me && x.pos && !x.fold), them = behind.length === 1 ? behind[0].name : behind.length === 2 ? "both blinds" : "everybody", gone = `${them} ${behind.length === 2 ? "fold" : "folds"} ${away < .495 ? "only " : ""}about ${per(away)} of the time`, bluff = win >= .7 && away >= .6, now = away >= .2 ? ` ${gone[0].toUpperCase() + gone.slice(1).replace("only ", "")}, and then the blinds are yours at once.` : "";
    const earns = !hu && q.eff >= 40 && !T.seats.some((x, i) => i !== me && x.pos && !x.fold && risk(T, me, i) > .06) ? opened(T, me, known, code, q.pos, away) : null; if (earns != null) out.price = { fold: 0, call: null, raise: earns };
    if (hu) { if (!inn && bluff) { U("best", `This hand is weak, but ${gone}. So a raise as a bluff wins the blinds often enough, whatever you hold.`, much()); C("ok", "It is cheap, and you act last. But a raise can win the blinds at once."); F("ok", `This hand is weak, so a fold is safe. But ${gone}, so a raise as a bluff pays.`); return out; }
      if (inn) { U("best", "Against only one opponent most hands are worth a raise on the button.", much()); C("ok", "You may call and act last after the flop, but then you give up the chance to win the blinds at once."); F(t < .7 ? "mistake" : "ok", "With one opponent you pay a blind every hand. Fold only your very worst cards."); } else { F("best", "Too weak, even against only one opponent."); C("ok", "It is cheap, and you act last. But it loses a little in the long run."); U("ok", "Your opponent may fold, but you have little when called."); } return out; }
    if (inn) { U("best", prem ? "It is one of the best starting hands, and a raise builds the pot right away." : chart.has(code) ? `It is good enough to raise from ${from}. A raise can win the blinds now, or gives you the lead on the flop.` : `You have the most chips${T.rest ? " at this table" : ""}, and nobody wants to go out right before the ${seatOnly(T) ? "places are given away" : "prizes"}. So you can raise with more hands than usual.`, much()); C(sb ? "ok" : "mistake", sb ? "Calling keeps you in, but a raise can win the blinds right away." : LIMP); const most = seats.length >= 4 || prem, big = earns == null ? most : earns >= 1; F(big ? "mistake" : "ok", !big ? "Folding is safe, but the hand is a small winner from this seat." : most ? "This hand is good enough to raise from most seats." : `From ${from} a raise with this hand earns roughly ${halves(earns)} on average, and a fold gives that away.`); }
    else {
      const w = weak(q.pos, seats, behind.length, loose), pays = !loose && win <= .1 && earns >= .5, fine = loose || win > .1 || pays;
      if (bluff) { U("best", `This hand is weak, but ${gone}. So a raise as a bluff wins the blinds often enough, whatever you hold.`, much()); F(win > .9 ? "ok" : "best", `This hand is weak, so a fold is ${win > .9 ? "safe" : "fine"}. But ${gone}, so a raise as a bluff ${win > .9 ? "pays" : "is just as good"}.`); }
      else { F("best", w.fold); U(fine ? "ok" : "mistake", loose ? w.raise + (win > .1 ? now : "") : pays ? `This hand is weaker than what you should raise from ${from} at most tables. But here somebody often pays with worse, so a raise still earns roughly ${halves(earns)} on average.` : fine ? `This hand is too weak on its own. But ${gone.replace("only ", "")}, so a raise as a bluff is fine now and then.` : `${w.raise}${steals && away < .495 ? ` Here ${gone}.` : ""}`); }
      C(sb && win > .1 ? "ok" : "mistake", w.call);
    } return out;
  }
  const foe = T.seats[st.last], who = foe.name, tr = trait(T, st.last, known), tail = tr ? " " + tr : "", early = ["UTG", "HJ"].includes(q.opener) && !hu, x = q.call;
  if (st.raises === 1 && !q.mine) {
    const mult = q.last ? 3 : 4, short = q.eff <= 15; target(short ? 1e6 : (q.to * mult + q.callers * q.to)); if (short) out.target = max; out.push = short; const deep = Math.min(s.from, foe.from) / bb >= 15 * x, big = q.to > 3.6; out.topic = q.pos === "BB" ? "blind" : "raise";
    const place = foe.pos === "UTG" ? "under the gun, the earliest seat" : `from ${SEAT[foe.pos]}`, open = `${who} raised ${place}. `;
    if (prem) { U("best", `${open}You are ahead of most hands that raise, and worse ones can still pay.`, much()); C("ok", `${open}Calling hides your hand, but it lets others in and wins a smaller pot.`); F("mistake", "Only a handful of hands are better. Never fold this to one raise."); return out; }
    const u = SHOVE[code] || 1, button = hu && q.pos !== "BB", style = known ? foe.out && Sch.like(T, st.last) || foe.style : "", about = `With about ${Math.round(q.eff)} big blinds`, chart = tr ? .03 : (button ? .1 : (JAM[q.pos] || JAM.rest)[early ? "early" : "late"][q.eff <= 8.5 ? 0 : q.eff <= 12.5 ? 1 : 2]) * ({ lag: 1.5, tag: hu ? 1 : .5 }[style] || 1) * (big ? .7 : 1), jam = chart * (short ? Math.max(.25, 1 - 4 * risk(T, me, st.last)) : 1), almost = !tr && u < Math.min(.55, Math.max(q.pos === "BB" ? 0 : .14, chart * 1.6)), wild = style === "lag" && u >= chart / 1.5; // close to the prizes fewer hands are worth it
    const one = T.seats.filter(y => y !== s && y.pos && !y.fold).length === 1, folds = one ? "often they fold" : "often everybody folds", calls = one ? "when they call" : "when somebody calls";
    if (short) {
      if (u < jam) { U("best", `${open}${about}, ${wild ? `and against somebody who raises with all kinds of hands, ` : ""}this hand is good enough to put everything in: ${folds}, and you still win a fair share ${calls}.`, much()); C("ok", `${open}A call uses up a good part of your chips. All-in is better: ${folds}, and the pot is yours.`); F(u < jam / 2 ? "mistake" : "ok", `${open}${u < jam / 2 ? `${about} you will not get many better hands than this one. Put your chips in.` : `A careful fold, but ${low(about)} this hand is good enough to go all-in.`}`); return out; }
      if (u < chart) { F("best", `${open}For the chips alone this hand is good enough to go all-in. But so close to the prizes, losing costs you more than winning adds.` + tail); C("ok", `${open}A call uses up a good part of your chips, and so close to the prizes they are worth more than usual.`); U("ok", `${open}Good enough for the chips alone. But so close to the prizes, losing costs you more than winning adds.`); return out; }
      if (q.pos !== "BB" && !button) {
        const see = !tr && q.eff > 12.5 && u < (early ? .1 : .2);
        if (see) { C("best", `${open}${about} you can still pay to see the flop with a hand this good. You risk the rest only when it fits.` + tail); U("ok", `${open}All-in is fine too, but a call risks less.`); F("ok", `${open}A careful fold. But this hand is good enough to see the flop.` + tail); }
        else { F("best", `${open}${about} you need a ${almost ? "slightly better" : "strong"} hand to go on. Wait for ${almost ? "one" : "a better one"}.` + tail); C(almost && q.eff > 8.5 ? "ok" : "mistake", `${open}A call costs a good part of your chips, and most flops will miss you.`); U(almost ? "ok" : "mistake", `${open}${almost ? `${folds[0].toUpperCase() + folds.slice(1)}, so it costs little. But ${calls}, you are mostly behind.` : "You would be all-in with the worse hand too often."}`); } return out;
      }
    }
    if (!short && !button) {
      const kind = tr ? "tight" : early && style !== "lag" ? "firm" : "wide", w = worth(T, me, q, code, out.target, known, kind), smart = thinks(foe) && !hu, rate = smart ? marksThink : marks, m = rate(w, kind), n = w.n, pre = (B.image(T, me) || {}).pre || 0, w0 = Math.abs(pre) >= .3 && worth({ ...T, seats: T.seats.map((y, i) => i === me ? { ...y, mem: [] } : y) }, me, q, code, out.target, known, kind), seen = w0 && Math.abs(w0.f - w.f) > .03 && per(w0.f), tired = seen && pre > 0 && m.r !== "best" && rate(w0, kind).r === "best", said = seen ? ` You have ${pre > 0 ? "raised a lot lately, so they believe you less" : "hardly raised lately, so they believe you"}. Otherwise it would be about ${seen}.` : "", all = out.target >= max, re = all ? "all-in" : "a re-raise", Re = re[0].toUpperCase() + re.slice(1);
      out.price = { fold: 0, call: w.c, raise: w.r }; const folds = `${one ? who : "everybody"} ${w.f < .01 ? "almost never folds" : `folds ${w.f < .495 ? "only " : ""}about ${per(w.f)} of the time`}`, often = folds.replace("only ", ""), Often = often[0].toUpperCase() + often.slice(1), ace = code[0] === "A" && n && n < 11 ? ` Your ace also makes it less likely that ${who} holds aces or ace-king.` : "", bluff = [0, 1, 3, 8].includes(n) ? "" : " as a bluff";
      const RUN = "23456789TJQKA", hopes = n === 1 || n === 2 ? "a pair can still become three of a kind" : code[2] === "s" ? `${n === 6 ? "you can still make a flush or a straight" : code[0] === "A" ? "you can still make a flush or a pair of aces" : "these cards can still make a flush or a straight"}` : /^[AKQJT]{2}/.test(code) ? "two high cards can still make a good pair" : /^[AKQ]/.test(code) ? `your ${{ A: "ace", K: "king", Q: "queen" }[code[0]]} can still make a good pair` : RUN.indexOf(code[0]) - RUN.indexOf(code[1]) < 3 ? "these cards can still make a straight" : "the flop can still help you";
      const TIRED = `Often ${re}${bluff} pays with this hand, but not now. You have raised a lot lately, so ${folds} instead of about ${seen}.`;
      const RE = (grade, call) => ({ // the words for a re-raise, by its grade. call: a call is the best move
        best: `${Re}${bluff} works well here: ${often}, and the pot is yours. When somebody calls, ${n ? hopes : "this hand can still win a big pot"}.${ace}${said}`,
        ok: tired ? TIRED : call ? `${Re} is fine too: ${often}. But a call risks less, and ${n ? hopes : "it keeps their weaker hands in"}.${said}` : `${Re} as a bluff is fine now and then: ${often}. But when somebody calls, you are mostly behind, so a fold is a little better.${said}`,
        mistake: tired ? TIRED : tr ? `${tr} After ${re} ${folds}, and then you are mostly behind.` : w.f < .495 ? `${Re} does not pay here: ${folds}, and then you are mostly behind.${said}` : `${Often} after ${re}. But when somebody calls, you are mostly behind in a big pot, and that costs more than the bluff wins.${said}`
      })[grade];
      if (q.pos === "BB") {
        const shift = { SB: "BTN", BTN: "CO", CO: "HJ", HJ: "UTG" }, up = { UTG: "HJ", HJ: "CO", CO: "BTN", BTN: "SB" }, o = big ? shift[q.opener] || "UTG" : q.opener, far = smart && !early && !big, near = CHART.bb[up[o] || "SB"], D = hu ? CHART.hubb : far ? near : CHART.bb[o] || CHART.bb.UTG, wide = hu ? D : far ? o === "CO" ? CHART.bb.SB : CHART.hu : near, tight = hu ? CHART.bb.CO : CHART.bb[shift[o]] || CHART.iso, strong = CHART.strong.has(code), pretty = code.length === 2 || /^A.s$/.test(code), sum = `${say(x * bb)} for a pot of ${say((q.pot + x) * bb)}. `, pay = "You pay " + sum, cost = "A call costs " + sum;
        if (q.to > 6) { if (strong) { C("best", pay + "Strong enough to go on, even against a big raise." + tail); U(m.r === "mistake" ? "mistake" : "ok", open + (m.r === "mistake" ? RE("mistake") : "A re-raise is possible, but mostly better hands will go on.")); F("ok", cost + "The raise is big, so a fold is no disaster. But this hand is strong enough to go on." + tail); } else { F("best", cost + "Your blind has paid a part of it, but against a raise this big that hardly counts." + tail); C(CHART.pairs.has(code) && deep ? "ok" : "mistake", pay + "Too much for a hand that needs help from the flop."); U("mistake", open + "They showed strength, and you act first for the rest of the hand."); } return out; }
        if (D.has(code)) { // the price is good enough for a call
          const poor = tr && w.c <= 0 || smart && early && w.c < -.35, close = smart && w.c < (early ? .6 : 1), less = m.r === "best" && (smart ? m.c !== "best" : w.r > w.c + .7); C(poor || less ? "ok" : "best", pay + (poor ? `Close. ${tr || `From an early seat ${who} raises only good hands, so this call loses a little over time.`}` : less ? `A call is fine too at this price. But ${re} wins more: ${often}.` : `That is a good price for a hand that can become something, and nobody can raise behind you.${m.r === "best" ? ` ${Re} is just as good.` : ""}`));
          const firm = !tr && !close && (strong || tight.has(code) || pretty); F(poor ? "best" : firm ? "mistake" : "ok", cost + (poor ? `This hand is good enough against most players, but not here.${tail}` : firm ? "Folding hands like this lets everyone take your blind." : "That is close: the price is just good enough for this hand." + tail));
          U(m.r, open + RE(m.r, !poor), m.r === "best" ? much() : "");
        } else {
          const steal = m.r === "best"; F(steal && w.r > .8 ? "ok" : "best", cost + (steal ? `This hand is too weak for a call, so a fold is fine. But ${re} as a bluff ${w.r > .8 ? "wins more" : "is just as good"}: ${often}.` : `Your blind has paid a part of it, but this hand is too weak against a raise from ${SEAT[foe.pos]}.`) + tail);
          C(wide.has(code) && !tr ? "ok" : "mistake", pay + (wide.has(code) && !tr ? "Close, but you act first after the flop and will often be behind." : "Your blind belongs to the pot now, and these cards are not worth the rest of the price.")); U(m.r, open + RE(m.r), steal ? much() : "");
        } return out;
      }
      const btn = q.pos === "BTN", sb = q.pos === "SB", late = sb ? `${foe.pos === "BB" ? "" : "the big blind may join in, and "}you act first after the flop` : btn ? "you act last on every street" : "players behind you can still raise", bad = `${sb || !btn ? `${late[0].toUpperCase() + late.slice(1)}, and you` : "You"} will often pay to find out that you are behind.`;
      if (sb && !(n < 3 && early) && m.c === "best" && (m.r === "best" || m.f === "best")) m.c = "ok"; // in the small blind mostly re-raise or fold: a call is best only where it clearly wins more than both
      if (n === 0) { // strong hands
        const top = ["JJ", "TT", "AQs"].includes(code), wait = !tr || top || m.c === "best" || code === "99" && x <= 3.2 && deep; C(!wait ? "ok" : sb && !early ? m.c === "best" ? "best" : "ok" : "best", open + (tr ? `${tr} ${wait ? "Your hand is good enough to see the flop, but no more than that." : "So a call is playable, but no more than that."}` : sb && !early && m.c !== "best" ? `You can call, but ${late}. ${Re} takes the lead: ${often}.` : `Strong enough to go on, and calling keeps their weaker hands in.${m.r === "best" ? ` ${Re} is just as good.` : ""}`));
        F(!wait ? "best" : tr || early && (code === "AQo" || !q.last && !top) ? "ok" : "mistake", open + (!wait ? `It looks good, but not against this raise. ${tr}` : tr ? `A careful fold. ${tr}` : early && (code === "AQo" || !q.last && !top) ? "Close after an early raise, so folding is fine." : "This hand is ahead of plenty of what they raise. Too good to fold.")); U(m.r, open + RE(m.r, wait), m.r === "best" ? much() : ""); return out;
      }
      if (n < 3) { // pairs from 22 to 88: a call has to be cheap, because it mostly wins when a third one comes
        const cheap = x <= 3.2 && deep && (!sb || early && n === 1); if (q.eff <= 22) { out.target = max; m.r = tr ? "mistake" : m.r === "best" && !early ? "best" : "ok"; } else if (m.r === "best" && early && style !== "lag") m.r = "ok"; m.c = cheap ? "best" : deep ? "ok" : "mistake"; m.f = cheap ? q.eff >= 150 ? "mistake" : "ok" : m.r === "best" ? "ok" : "best";
        C(m.c, open + (cheap ? "The price is small. You hit three of a kind on the flop about 1 time in 8, and then a big pot can follow." : deep ? `You hit three of a kind only about 1 time in 8, so the price has to be small${sb ? `, and ${late}` : ""}.` : "You hit three of a kind only about 1 time in 8, and the stacks are too short: when you hit, there is too little left to win.") + (m.c === "best" && m.r === "best" ? ` ${Re} is just as good.` : ""));
        F(m.f, open + (m.f === "mistake" ? "With stacks this deep the reward for hitting is far bigger than the price." : cheap ? `You lose nothing. With stacks this deep a cheap call can earn a bit more${m.r === "best" ? `, and ${re} wins the pot right away about ${per(w.f)} of the time` : ""}.` : m.r === "best" ? `A fold is safe, but it gives up a good chance: ${often} after ${re}.` : deep ? sb ? `You would act first after the flop${foe.pos === "BB" ? "" : ", and the big blind can still raise"}.` : "This raise is too big for a hand that must hit the flop." : "The stacks are too short: when you hit, there is too little left to win.") + tail);
        U(m.r, open + (m.r === "ok" ? `${Re} can win the pot right away: ${often}. But when somebody calls, you mostly need a third one of your pair${cheap ? ", and a call is cheaper" : ""}.${said}` : RE(m.r)), m.r === "best" ? much() : ""); return out;
      }
      const near = n === 8 || n === 9; U(m.r, open + RE(m.r, m.c === "best"), m.r === "best" ? much() : "");
      C(m.c, open + (m.c === "best" ? `${btn ? `You act last on every street, and ${hopes}. That is good enough for a call.` : `The price is fair for this hand, because ${hopes}.`}${m.r === "best" ? ` ${Re} is just as good.` : ""}` : m.c === "ok" ? m.r === "best" ? `A call is ${btn ? `fine too, because ${late}` : `playable, but ${late}`}. ${btn ? "But " + re : Re} can win the pot right away: ${often}.` : `A call is playable${btn ? `, because ${late}` : ""}. But ${btn ? "" : `${late}, and `}you will often be behind${w.c < -.4 ? ", so it pays only if you play well after the flop" : ""}.` : bad) + (m.c === "best" ? "" : tail));
      F(m.f, open + (m.r === "best" ? m.f === "best" ? `A fold is fine here. But ${re}${bluff} is just as good: ${often}.` : `${m.f === "ok" ? "A fold is safe, but it gives up a good chance" : "Too good to fold"}: ${often} after ${re}, and when somebody calls, ${hopes}.${ace}` : m.c === "best" ? m.f === "best" ? `It is close, so a fold is fine. A call is just as good, because ${hopes}.` : `${m.f === "ok" ? "A fold is safe, but this hand is good enough to go on" : "Too good to fold"}: ${btn ? "you act last on every street, and " : ""}${hopes}.` : tired ? TIRED : tr ? tr : near ? `It looks good, but the hands that raise ${early ? "from an early seat " : ""}often share your high card with a better second card.` : m.r === "ok" ? `A fold is fine here. ${Re} as a bluff would win the pot right away ${n > 9 ? "" : w.f < .495 ? "only " : ""}about ${per(w.f)} of the time${n > 9 ? ", but this hand has too little when somebody calls" : ", and with this hand that is a little too rare"}.` : early ? "An early raise shows strength, and this hand is rarely ahead of it." : "This hand is too weak to go on. It rarely becomes the best one.")); return out;
    }
    if (q.pos === "BB") { // few chips
      const shift = { SB: "BTN", BTN: "CO", CO: "HJ", HJ: "UTG" }, o = shift[q.opener] || "UTG", D = tr ? CHART.iso : hu ? CHART.hubb : CHART.bb[o] || CHART.bb.UTG, wide = hu ? D : CHART.bb[{ UTG: "HJ", HJ: "CO", CO: "BTN", BTN: "SB" }[o] || "SB"], strong = CHART.strong.has(code), sum = `${say(x * bb)} for a pot of ${say((q.pot + x) * bb)}. `, pay = "You pay " + sum, cost = "A call costs " + sum;
      if (q.to > 6) { if (strong) { C("best", pay + "Strong enough to go on, even against a big raise." + tail); U("ok", open + "A re-raise is possible, but mostly better hands will go on."); F("ok", cost + "The raise is big, so a fold is no disaster. But this hand is strong enough to go on." + tail); } else { F("best", cost + "Your blind has paid a part of it, but against a raise this big that hardly counts." + tail); C(CHART.pairs.has(code) && deep ? "ok" : "mistake", pay + "Too much for a hand that needs help from the flop."); U("mistake", open + "They showed strength, and you act first for the rest of the hand."); } return out; }
      if (D.has(code)) { C("best", pay + "That is a good price for a hand that can become something, and nobody can raise behind you."); F(strong ? "mistake" : "ok", cost + (strong ? "Folding hands like this lets everyone take your blind." : "That is close: the price is just good enough for this hand." + tail)); U(almost ? "ok" : "mistake", open + (almost ? `All-in is possible too, because ${folds}. But ${calls}, you are mostly behind.` : "All-in risks every chip with a hand that wants a cheap flop.")); }
      else { F("best", cost + `Your blind has paid a part of it, but this hand is too weak against a raise from ${SEAT[foe.pos]}.` + tail); C(wide.has(code) ? "ok" : "mistake", pay + (wide.has(code) ? "Close, but you act first after the flop and will often be behind." : "Your blind belongs to the pot now, and these cards are not worth the rest of the price.")); U(almost ? "ok" : "mistake", open + (almost ? `${folds[0].toUpperCase() + folds.slice(1)}, so an all-in costs little. But ${calls}, you are mostly behind.` : "That is a pure bluff with all your chips.")); } return out;
    }
    if (button) { // only two players: you called on the button, and the other one raised. A fair price, one opponent and the last word: many hands can go on
      const solid = style === "tag", go = CHART.bb[solid || q.eff <= 25 ? "HJ" : "CO"], next = CHART.bb[solid ? "CO" : "BTN"], strong = CHART.strong.has(code), sum = `${say(x * bb)} for a pot of ${say((q.pot + x) * bb)}`, what = short ? "All-in" : "A re-raise"; out.topic = "raise";
      if (go.has(code)) { C("best", `${open}You pay ${sum}. With one opponent and the last word after the flop, that is a good price for this hand.` + tail); F(strong || t < .1 ? "mistake" : "ok", `${open}A call costs ${sum}. ${strong || t < .1 ? "This hand is too good to fold for that, with one opponent and the last word after the flop." : "That is close: the price is just good enough for this hand." + tail}`); U(strong && !tr && !solid ? "best" : t < .2 ? "ok" : "mistake", `${open}${strong && !tr && !solid ? `Against only one opponent ${low(what)} is just as good as a call.` : t < .2 ? `${what} can win the pot right away. A call is simpler and risks less.` : `${what} makes the pot big, and this hand rarely wins a big one.`}`, strong ? much() : ""); }
      else { const close = next.has(code); F("best", `${open}A call costs ${sum}. ${close ? "Close, but this hand is a little too weak for that price, even with the last word after the flop." : "Too much for these cards. They rarely become the best hand, even against only one opponent."}` + tail); C(close ? "ok" : "mistake", `${open}You pay ${sum}. ${close ? "You act last after the flop, but this hand is a little too weak for that price." : "These cards rarely become the best hand, even against only one opponent."}`); U("mistake", `${open}${what} makes the pot big, and this hand rarely wins a big one.`); } return out;
    }
  }
  // a re-raise, or more
  out.topic = "reraise"; target(q.to * 2.4 > q.eff * .4 ? 1e6 : q.to * 2.4); const amount = out.target >= max ? "all-in" : `to about ${say(out.target)}`, first = st.raises === 2 && q.mine, open = first ? `${who} re-raised you. ` : `There ${st.raises === 2 ? "is a raise and a re-raise" : "are three raises"} already. `;
  /* Somebody has raised you back who does that with far more hands than others, and you have found out why (schemes.js): count it. One more raise wins the pot as often as they fold, and loses about BACK times the raise in front of you when they stay in.
     A call wins its share of the pot: a little less when you act first. Both were counted with 1,500 hands for every kind of hand against re-stealers of all styles, 50 and 100 big blinds deep */
  function bold(w) {
    target(q.to * 2.2 > q.eff * .5 ? 1e6 : q.to * 2.2); const amount = out.target >= max ? "all-in" : `to about ${say(out.target)}`, n = sortOf(code), E = scene(T, me, known, "in").E, pot = q.pot, need = x / (pot + x), go = giveUp(T, me, out.target, known), r = go * pot - (1 - go) * BACK[n] * q.to, c = E * (q.last ? 1 : .85) * (pot + x) - x, top = Math.max(0, r, c), them = T.seats.filter(y => y !== s && y.pos && !y.fold).length === 1 ? who : "everybody"; out.price = { fold: 0, call: c, raise: r };
    const up = r >= .4 && r >= top - .6 ? "best" : r > -.4 && r > top - 2.2 ? "ok" : "mistake", call = c >= .25 && c >= top - .6 ? "best" : c >= .8 || c > -.4 && c > top - 2.2 ? "ok" : "mistake", often = `${open}${who} does that with about ${per(w)} of all hands. `, folds = `${them} folds ${go < .495 ? "only " : ""}about ${per(go)} of the time`, sum = call === "mistake" && E > need ? `you win about ${per(E)}, a call needs ${price(need)}, and you act first for the rest of the hand` : `you win ${call === "mistake" ? "only " : ""}about ${per(E)}, and a call needs ${price(need)}`;
    U(up, often + (up === "best" ? `After one more raise ${folds}, and the pot is yours.${call === "best" ? " A call is just as good." : ""}` : up === "ok" ? `One more raise is fine now and then: ${folds.replace("only ", "")}. ${call === "best" ? "But a call risks less." : "But when they stay in, you are mostly behind."}` : `But after one more raise ${folds}, so that gets expensive.`), up === "best" ? `Raise again, ${amount}.` : "");
    C(call, often + (call === "best" ? `Against so many hands ${sum}.${up === "best" ? " One more raise is just as good." : ""}` : call === "ok" ? `Against so many hands ${sum}, so you can call.${up === "best" ? ` But after one more raise ${folds}.` : ""}` : `But even against so many hands ${sum}.${up === "best" ? ` One more raise is better: ${folds}.` : ""}`));
    F(top <= .35 ? "best" : top < 1.6 ? "ok" : "mistake", often + (top <= .35 ? `But even against so many hands ${sum}.` : top < 1.6 ? "It is close, so a fold costs little." : `Whoever folds a hand like this every time gives one pot after the other away.`));
  }
  const loose = first && !prem && known && foe.out ? Sch.share(T, st.last) : null; if (loose && loose.w > .12 && loose.w > 1.5 * loose.u) { bold(loose.w); return out; }
  // with many chips behind: counted numbers for every kind of player
  if (first && !hu && q.eff >= 60) {
    const w = again(T, me, q, code, out.target, known); if (!prem) out.price = { fold: 0, call: w.c, raise: w.r }; const top = Math.max(0, w.c, w.r), g = v => v >= .5 && v >= top - .5 ? "best" : v > -.9 && v > top - 3.5 ? "ok" : "mistake", n = w.n, once = Math.max(2, Math.round(1 / Math.max(.004, w.share))), alone = T.seats.filter(y => y !== s && y.pos && !y.fold).length === 1, habit = `${who} re-raised you. ${known || thinks(foe) ? `That happens with about 1 hand in ${once}${w.top > .45 ? `, and ${w.top > .8 ? "nearly all" : `about ${per(w.top)}`} of those are aces, kings, queens or ace-king` : ""}. ` : ""}`, sum = `${say(x * bb)} for a pot of ${say((q.pot + x) * bb)}`, all = out.target >= max, more = all ? "all-in" : "one more raise", More = more[0].toUpperCase() + more.slice(1), few = w.share < .02;
    const gone = `${alone ? who : "everybody"} ${w.f < .01 ? "almost never folds" : `folds ${w.f < .495 ? "only " : ""}about ${per(w.f)} of the time`}`, back = gone.replace("only ", ""), hopes = code.length === 2 ? "your pair is still ahead of some of the hands that stay" : code[2] === "s" ? "these cards can still make a flush or a good pair" : "two high cards can still make a good pair", seat = q.last ? "and you act last after the flop" : "but you act first after the flop";
    if (few && code !== "AA") { const king = code === "KK", strong = prem || ["JJ", "TT", "AQs"].includes(code), cheap = code.length === 2 && !prem && x < 7 && q.eff > 12 * x; // almost only aces and kings
      F(king ? "ok" : "best", `${habit}${king ? "Even kings are only as good as aces are rare here, so a fold is no mistake." : strong ? "Your hand looks strong, but not against this. Let it go." : "There is nothing to win here for a hand like this."}`); C(king ? "best" : prem || cheap ? "ok" : "mistake", `${habit}${king ? "So a call is enough: against another raise you would mostly face aces." : prem ? "You can see the flop, but be ready to let it go when nothing helps you." : cheap ? "With deep stacks you can try to hit three of a kind." : `You pay ${sum}, and you are behind nearly every time.`}`); U("mistake", `${habit}Whoever has such a hand does not fold it to ${more}.`); return out; }
    if (prem) { const best = code === "AA" || code === "KK" || w.top < .45; U(best ? "best" : "ok", `${habit}${best ? "Only a few hands are better, and worse ones will pay." : "One more raise is fine too, but mostly the best hands go on after it."}`, all ? "Go all-in." : `Raise again, ${amount}.`); C(best ? "ok" : "best", `${habit}${best ? "Calling keeps weaker hands in, but a hand this strong can put in more." : "A call keeps their weaker hands in, and you can think again after the flop."}`); F("mistake", `${habit}Far too strong to give up.`); return out; }
    const r = n > 9 && w.r > -.9 ? "ok" : g(w.r), c = g(w.c), f = r !== "best" && c !== "best" || top < .8 ? "best" : top < 2.2 ? "ok" : "mistake", steady = w.top > .45;
    U(r, habit + (r === "best" ? `${More} pays with this hand: ${back}, and then the pot is yours at once. When they stay, ${hopes}.` : r === "ok" ? `${More} is fine now and then, because ${back}. ${c === "best" ? "But a call risks less." : "But when they stay, you are mostly behind."}` : `${gone[0].toUpperCase() + gone.slice(1)} after ${more}, and the hands that stay are mostly better than yours. That costs more than it wins.`), r === "best" ? (all ? "Go all-in." : `Raise again, ${amount}.`) : "");
    C(c, habit + (c === "best" ? `You pay ${sum}, ${seat}. ${steady ? "The price is just good enough for this hand." : "Against so many hands that is a fair price for this one."}${r === "best" ? ` ${More} is just as good.` : ""}` : c === "ok" ? r === "best" ? `A call is fine too: you pay ${sum}. But ${more} wins more, because ${back}.` : `You pay ${sum}, ${seat}. It is close, and a fold is a little better.` : `You pay ${sum}, ${seat}. ${r === "best" ? `This hand rarely becomes the best one, so ${more} or a fold is better.` : "This hand becomes the best one too rarely for that price."}`));
    F(f, habit + (f === "best" ? r === "best" || c === "best" ? `It is close, so a fold costs you nothing. ${r === "best" ? More : "A call"} is just as good.` : steady ? "Most hands that are good enough to raise first are too weak to go on against this." : "You do not have to defend every hand. This one is too weak to go on." : f === "ok" ? `A fold is safe, but ${r === "best" ? `${more} earns a little: ${back}` : "a call earns a little, because the price is fair"}.` : `Too good to fold${steady ? "" : " against somebody who does this so often. If you give up hands like this, they can take your raises away with any 2 cards"}.`)); return out;
  }
  if (first) {
    if (prem) { U("best", `${open}Only a few hands are better, and many worse ones will pay.`, `Raise again, ${amount}.`); C("ok", `${open}Calling keeps weaker hands in, but a hand this strong can put in more.`); F("mistake", `${open}Far too strong to give up.`); }
    else if (CHART.re3.has(code)) { C("best", `${open}Good enough to see a flop${q.last ? ", and you act last" : ""}.` + tail); F(q.last && !tr ? "mistake" : "ok", `${open}${q.last && !tr ? "You act last and hold a strong hand. Go on." : "A careful fold is fine here."}` + tail); U("ok", `${open}Another raise mostly gets called by better hands.`); }
    else if (CHART.re3b.has(code)) { const shy = !!tr; if (q.last && !shy) { C("best", `${open}Close, but you act last, so a call is fine.` + tail); F("ok", `${open}Close. Folding costs you only what you already put in.` + tail); } else { F("best", `${open}${shy ? "A good hand, but not against this." : "Close, but you would act first in a big pot. Let it go."}` + tail); C(shy ? "mistake" : "ok", `${open}${shy ? "Hands like this lose to almost everything they do this with." : "Playable, though acting first makes it hard."}`); } U("mistake", `${open}Better hands go on and worse ones fold.`); }
    else { const cheap = code.length === 2 && x < 5 && q.eff > 20 * x, wild = !cheap && known && foe.style === "lag" && [3, 6, 8].includes(sortOf(code)) && q.eff > 30, duel = !cheap && hu && q.last && q.eff > 25 && !tr && !(known && foe.style === "tag") && CHART.bb.CO.has(code); F("best", `${open}That is a new and much higher price. Most hands that are good enough to raise first are too weak to pay it.` + tail); C(cheap || duel || wild ? "ok" : "mistake", `${open}${cheap ? "With deep stacks you can try to hit three of a kind." : wild ? `${who} raises with many hands, so a call is possible. But it makes a big pot with a hand that is rarely the best one.` : duel ? "You have only one opponent and act last, so a call is possible. But it makes a big pot with a hand that is rarely the best one." : "The chips you already put in belong to the pot. These cards are not worth the new price."}`); const go = giveUp(T, me, out.target, known), bold = /^A[45]s$/.test(code) && go >= .35, back = `${T.seats.filter(y => y !== s && y.pos && !y.fold).length === 1 ? who : "everybody"} folds ${go < .495 ? "only " : ""}about ${per(go)} of the time`; U(bold ? "ok" : "mistake", `${open}${bold ? `An ace in your hand makes their best hands less likely, and ${back.replace("only ", "")}. An advanced bluff.` : go < .01 ? "Nobody folds to one more raise here, so a bluff gets expensive." : `After one more raise ${back}, so a bluff gets expensive.`}`); } return out;
  }
  // two raises, and you have not raised yet. What counts is how often the second one does this. Counted by hand with 100 big blinds: against somebody who re-raises often even jacks and tens are good enough, against somebody who hardly ever does it only aces are
  if (st.raises === 2 && !hu && q.eff >= 60) {
    const o = often(T, st.last, known), a = often(T, st.opener, known), once = Math.max(2, Math.round(1 / Math.max(.004, o.share))), wide = o.share >= .08 && a.share >= .06, few = o.share < .02, hot = `${open}${known || thinks(foe) ? `${who} re-raises with about 1 hand in ${once}${o.top > .45 ? `, and ${o.top > .8 ? "nearly all" : `about ${per(o.top)}`} of those are aces, kings, queens or ace-king` : ""}. ` : ""}`, sum = `You pay ${say(x * bb)} for a pot of ${say((q.pot + x) * bb)}`, has = l => l.split(" ").includes(code), all = out.target >= max, how = all ? "Go all-in." : `Raise again, ${amount}.`;
    const f = giveUp(T, me, out.target, known), fold = `both of them fold about ${per(f)} of the time`;
    if (code === "AA" || !few && code === "KK" || wide && has("QQ JJ AKs AKo")) { U("best", `${hot}${has("AA KK") ? "You could hardly wish for a better hand." : `Your hand is ahead of most of what they do this with, and after one more raise ${fold}.`}`, how); C("ok", `${hot}${has("AA KK") ? "You stay in, but this hand wants all the chips it can get." : `${sum}. That is fine too, but one more raise wins more.`}`); F("mistake", `${hot}${has("AA KK") ? "Never fold this before the flop." : "Too good to fold against somebody who does this so often."}`); }
    else if (code === "KK" || !few && has("QQ AKs AKo") || wide && has("TT AQs")) { const soft = wide || code === "KK" && few; C("best", `${hot}${sum}. ${code === "KK" ? "Kings are good enough for that, but another raise would mostly face aces." : wide ? "Against so many hands that is a fair price for this one." : "Strong, but they show a lot of strength too. A call keeps the pot under control."}`); U(few ? "mistake" : "ok", `${hot}${few ? "Whoever has such a hand does not fold it to one more raise." : wide ? `One more raise is fine too: ${fold}.` : "One more raise is possible, but mostly the best hands go on after it."}`); F(wide ? "mistake" : "ok", `${hot}${wide ? "Too good to fold against somebody who does this so often." : soft ? "A fold is no mistake here." : "A fold is reasonable. 2 players say they have something special."}`); }
    else { const near = wide ? has("99 88 77 AQo AJs KQs KQo AJo ATs KJs") : few ? has("QQ AKs AKo") : has("JJ TT AQs"), ace = /^A[2-5]s$/.test(code) || has("AQo AJs KQs"), bold = wide && ace && f >= .4; F("best", `${hot}${near ? "Your hand looks good, but 2 players say they have something better." : "You need one of the very best hands to join now."}`); C(near ? "ok" : "mistake", `${hot}${near ? `${sum}. Playable, but you will often pay to find out that you are behind.` : `${sum}, and these cards rarely become the best hand.`}`); U(bold ? "ok" : "mistake", `${hot}${bold ? `One more raise as a bluff works now and then: ${fold}. An advanced move.` : f < .4 ? `After one more raise ${fold.replace("fold about", "fold only about")}, and the hands that stay are better than yours.` : `After one more raise ${fold}. But the hands that stay are far ahead of yours.`}`); } return out;
  }
  if (["AA", "KK"].includes(code)) { U("best", `${open}You could hardly wish for a better hand.`, `Raise again, ${amount}.`); C("ok", `${open}You stay in, but this hand wants all the chips it can get.`); F("mistake", `${open}Never fold this before the flop.`); }
  else if (prem || code === "JJ") { const hot = prem; C(hot ? "best" : "ok", `${open}${hot ? "Strong, but they are showing a lot of strength too. A call keeps the pot under control." : "The others are showing a lot of strength."}` + tail); U(hot ? "ok" : "mistake", `${open}${hot ? "Going on with a raise is fine against players who do this often." : "Only better hands will go on."}`); F(hot ? "ok" : "best", `${open}Folding is reasonable. Two players say they have something special.`); }
  else { F("best", `${open}You need one of the very best hands to join now.` + tail); C("mistake", `${open}At least one of them usually has a big pair or ace-king.`); U("mistake", `${open}Nobody who raised already is likely to fold.`); } return out;
}

/* ---------- after the flop ---------- */
const an = w => (/^[aeiou]/.test(w) ? "an " : "a ") + w;
// plain: without the names top pair, overpair and set, for somebody who has not had the lesson about them
function describe(hole, board, plain) {
  if (hole.length === 4) return (node ? require("./omaha.js") : root.Omaha).tell(hole, board);
  const b = P.best([...hole, ...board]), [c, x, y] = b.score, bc = P.boardCat(board), v = board.map(P.rv), top = Math.max(...v), [h1, h2] = hole.map(P.rv), many = r => low(P.PLUR[r]), one = r => low(P.RNAME[r]);
  if (c === bc && c > 0) { // the shared cards make it; your cards add at most a better part of the same
    const same = board.length === 5 && P.cmp(b.score, P.best(board).score) === 0; if (same) return `only what is on the table, ${P.said(b.name)}`; const mine = one(Math.max(h1, h2));
    if (c === 1) return `nothing of your own: the pair of ${many(x)} is on the table`; if (c === 2) return h1 === h2 && h1 >= y ? `your ${many(h1)} and a pair from the table` : y !== undefined && [h1, h2].some(r => r === x || r === y) ? `two pair, ${many(x)} and ${many(y)}` : `the two pair on the table, with your ${mine}`;
    if (c === 3 || c === 7) return `the ${c === 3 ? "three" : "four"} ${many(x)} on the table, with your ${mine}`; return c === 6 ? "a better full house than the one on the table" : `${P.said(b.name, true)} that beats the one on the table`; }
  if (c === 0) return plain ? "only a high card, no pair" : `only ${one(Math.max(h1, h2))} high in your hand`;
  if (c === 1) { if (h1 === h2) return h1 > top && !plain ? `an overpair, ${many(h1)}` : `a pair of ${many(h1)} in your hand`; if (plain) return `a pair of ${many(x)}`; const k = h1 === x ? h2 : h1, over = new Set(v.filter(r => r > x)).size; return over ? `${over === 1 ? "second pair" : "a low pair"}, ${many(x)}` : `top pair, ${many(x)} with ${an(one(k))} kicker`; }
  if (c === 2 && bc === 1) { const p = v.find((r, i) => v.indexOf(r) !== i), m = x === p ? y : x; return `a pair of ${many(m)} next to the pair on the table`; }
  if (c === 3) return h1 === h2 && !plain ? `three ${many(x)}, a set` : `three ${many(x)}`;
  return P.said(b.name);
}
// what you have, and what can still come. After "nothing of your own: the pair of aces is on the table" it must not sound as if the draw were on the table too
const plus = (say, draw) => /^nothing/.test(say) ? `${say}. But you have a ${draw}` : `${say}, ${/^only /.test(say) ? "but" : / (with|next to) /.test(say) ? "and" : "with"} a ${draw}`;
// one pair where the best shared card pairs, and the other card is lower than lim
function weakKicker(T, me, lim) {
  const hole = T.seats[me].cards, b = P.best([...hole, ...T.board]); if (b.score[0] !== 1 || P.boardCat(T.board) > 0) return false; const [x, y] = hole.map(P.rv); if (x === y) return false; return (x === b.score[1] ? y : x) < lim;
}
/* You call with a weak hand and cards are still to come. The count of one street says how often you win when everybody only checks from now on. Played out, such a call is worth more:
   somebody who bet the flop often stops, and then you win with a bet of your own. In shares of the pot after the call, measured with 10,000 hands. Behind a raise and for very big bets it is less,
   and against somebody you do not know the coach counts only half of it */
const LATER = { rock: .2, tag: .1, mind: .08 };
function onward(E, c, dr, ks, q, deep) {
  const clear = ks[0][1] > .6, read = clear && (!c || ks[0][0] === "rock") && LATER[ks[0][0]] || 0;
  return (q.agg > 1 ? E * (c ? .14 : .1) : E * ((c ? .14 : .28) + [.08, 0, -.2][q.big]) + (!c && dr === 1 ? .015 * deep : 0) + read * (q.street === 1 ? 1 : .5)) * (clear ? 1 : .5);
}
/* A raise up to `to`, with what can come after it. ahead: what a call wins later with the same hand. With a strong hand a call is nearly as good before the river, because the others go on betting */
function lifted(T, me, S, to, ahead) {
  const s = T.seats[me], L = Tb.legal(T), pot = Tb.pot(T), x = pushed(T, me, S, to - s.in, (to - T.bet) / (pot + T.bet - s.in), true), c = S.g & 7; x.ev += ahead - (T.street === 3 ? 0 : c === 4 ? .3 : c === 3 && T.street === 1 ? .12 : 0) * pot; return x;
}
// a price that is no small thing any more: about a third of the pot, and two big blinds at least
const lot = (pot, bb) => Math.max(.3 * pot, 2 * bb);
function later(T, me, known) {
  const S = scene(T, me, known), s = T.seats[me], L = Tb.legal(T), q = B.askPost(T, me), bb = T.bb, pot = Tb.pot(T), river = T.street === 3, flop = T.street === 1, dr = river ? 0 : S.g >> 3 & 3, who = names(T, S), many = S.foes.length > 1, say = n => chips(Math.round(n), bb); S.me = me;
  let c = S.g & 7, E = L.call ? calledDown(T, me, S, q) : S.E; const fair = 1 / (S.foes.length + 1);
  // one pair and more opponents: move the hand down one group, as in the lesson about crowded pots
  if (many && c === 3 && weakKicker(T, me, 11)) c = 2; else if (many && c === 2) c = E > fair * 1.25 ? 2 : 0;
  // the count has the last word when a hand is much weaker than its name
  if (c === 4 && E < .5) c = E < .34 ? 2 : 3; else if (c === 3 && E < .36) c = 2; if (c === 2 && E < .16) c = dr === 2 ? 1 : 0; if (c === 2 && !many && E > .74 && river) c = 3;
  const risk = P.danger(s.cards, T.board), has = describe(s.cards, T.board), hold = `You have ${dr && P.best([...s.cards, ...T.board]).score[0] < 4 ? plus(has, dr === 2 ? P.drawOf(s.cards, T.board) || "draw" : "gutshot") : has}. ${/^only what/.test(has) ? "At best you share the pot. " : ""}${risk ? risk + " " : ""}`, pair = P.best([...s.cards, ...T.board]).score[0] > P.boardCat(T.board), out = { c, cls: B.CLS[c], q, E, topic: "value", target: 0, pot, foes: S.foes.length };
  const wet = T.board.length === 3 ? P.texture(T.board).kind === "wet" : S.info.flush3 || S.info.four, spr = Math.min(s.stack, Math.max(0, ...S.foes.map(j => T.seats[j].stack))) / Math.max(1, pot);
  const fitBet = f => Tb.fit(T, Math.max(L.min, B.nice(pot * f, T)));
  if (river && S.runs.length && S.runs.every(r => r.sh > 0 && r.sh < 1)) { // nobody can beat what is on the table
    const all = "You have only what is on the table, and nobody can beat it. So everybody who stays gets the same share of the pot. "; out.even = true; out.target = fitBet(.33); out.call = good("best", all + (L.call ? "You get this call back." : "A check is all you need.")); out.fold = good("mistake", all + "A fold gives your share away."); out.raise = good("ok", all + "You win more only if somebody folds by mistake."); return out;
  }
  if (!L.call) { // nobody has bet: check, or bet how much?
    const sizes = [.33, .5, .75, 1].map(f => { const to = fitBet(f); return { to, f: to / pot }; }).filter((x, k, a) => !k || x.to > a[k - 1].to); if (L.raise && spr < 1.6 && !sizes.some(x => x.to >= L.max)) sizes.push({ to: L.max, f: L.max / pot });
    sizes.forEach(x => Object.assign(x, first(T, me, S, x.to))); const top = sizes.reduce((a, x) => x.ev > a.ev ? x : a, sizes[0]); // the best size by count
    let checkEv = E * pot * (river ? 1 : q.last ? [.72, .95, .97, .96, .93][c] : [.55, .82, .85, .93, .95][c]); const lure = !many && !q.last && c > 1 ? trap(T, me, S, c, known) : null; if (lure) checkEv = Math.max(checkEv, lure.ev);
    const gain = (top.ev - checkEv) / pot, calm = c || many || river ? 1 : flop ? .5 : .6, dear = (top.ev - checkEv) * calm > lot(pot, bb), much = "A check gives up a lot here", want = c >= 3 ? (wet || c === 4 && !river ? .7 : .5) : c === 1 ? .5 : .33; // the size the lessons suggest
    const near = sizes.filter(x => x.ev > top.ev - (c === 2 && !river ? .1 : .06) * pot).reduce((a, x) => Math.abs(x.f - want) < Math.abs(a.f - want) ? x : a, top); out.target = near.to; out.sizes = sizes; out.checkEv = checkEv; out.calm = calm;
    // who raised before the flop and has yet to speak on this street; does anybody here pay with everything?
    const last = Tb.story(T).last, boss = last >= 0 && last !== me && !T.seats[last].fold && T.seats[last].stack > 0 && !T.log.some(e => e.s === T.street && e.i === last) ? T.seats[last] : null, style = j => known ? T.seats[j].style : "", payer = S.foes.some(j => style(j) === "station" || (T.seats[j].out || {}).sheriff), quietBoss = boss && (["station", "rock"].includes(style(last)) || (T.seats[last].out || {}).delay);
    const often = `You ${odds(E)} against ${who}. `, all = many ? S.foes.length === 2 ? "Both of them" : `All ${S.foes.length} of them` : who, low1 = x => many ? x[0].toLowerCase() + x.slice(1) : x, share = f => f < .4 ? "about a third of the pot" : f < .63 ? "about half the pot" : f < .87 ? "about three quarters of the pot" : f <= 1.2 ? "about the size of the pot" : "more than the pot", enough = near.to >= L.max ? "Go all-in." : `A bet of ${say(near.to)}, ${share(near.f)}, is enough.`, paid = `When a bet is called you ${odds(near.won, "still")}.`; let ch, be;
    const flushCard = T.board.length > 3 && T.board.filter(x => x[1] === T.board[T.board.length - 1][1]).length >= 3, over = T.board.length > 3 && P.rv(T.board[T.board.length - 1]) > Math.max(...T.board.slice(0, -1).map(P.rv)), thin = c === 3 && (weakKicker(T, me, 12) || flushCard || over || S.info.four);
    if (c >= 3 && flop && !q.lead && boss && !quietBoss && spr > 2) {
      ch = ["best", `${often}${boss.name} raised before the flop and usually bets now. Check, and then ${c === 4 ? "raise" : "call or raise"}.`]; be = ["ok", `${often}Betting first is fine, but ${boss.name} would often have bet for you.`];
    } else if (lure && c > 2 && lure.share > .25 && lure.ev > top.ev - .02 * pot) {
      ch = ["best", `${often}When you check, ${who} bets about ${per(lure.share)} of the time, also with hands that would fold to a bet of yours. So let ${who} bet, and then ${c === 4 ? "raise" : "call"}.`]; be = ["ok", `${often}${paid} A bet is fine too, but it makes the hands fold that would have bet for you.`];
    } else if (c === 4) {
      const must = many && wet && flop || river && q.last && E > .85; ch = gain > -.1 ? [must || dear ? "mistake" : "ok", `${often}${dear && !must ? "A check can trap, but it gives up a lot here. Bet while worse hands still pay you." : must ? river ? "You act last on the river, so after a check there is nothing more to win." : "Checking gives everybody a free card and costs you a lot of chips." : "Checking can trap, but it usually wins a smaller pot."}`] : ["best", `${often}Few worse hands would pay you here, so a check is fine.`]; be = gain > -.1 ? ["best", `${often}Worse hands will pay you.`, enough] : ["ok", `${often}A bet is fine too, but few worse hands would pay you here.`];
    } else if (c === 3) {
      const val = near.won > (river ? .52 : .46) && gain > -.05;
      if (val && T.street === 2 && q.bets && q.last && thin && !payer) { out.topic = "quiet"; ch = ["best", `${often}${flushCard ? "The new card can complete a flush. " : over ? "The new card is higher than your pair. " : ""}One good pair is worth about two bets. You made one, so check now and bet the river if nothing changes.`]; be = ["ok", `${often}${paid} A second bet is fine, but it often folds the hands you beat.`]; }
      else if (val) { const must = payer && wet && many; be = ["best", `${often}${paid} Worse hands will pay you.`, enough]; ch = [must || dear ? "mistake" : "ok", `${often}${dear && !must ? `${much}: ${river ? "worse hands get away without paying" : "worse hands pay nothing, and draws see the next card for free"}.` : must ? river ? "These players call with any pair, so a check gives away chips." : "These players call with any pair or draw, so a check gives away chips and a free card." : `A check is safe, but it lets ${river ? "worse hands off without paying" : "draws see a free card"}.`}`]; }
      else { // the words have to fit the number beside them
        ch = ["best", `${often}${near.won > .55 ? `Many worse hands would fold to a bet (when called you ${odds(near.won, "still")}), so a check earns a little more.` : `${near.won > .44 ? "Better hands would call a bet about as often as worse ones" : "Mostly better hands would call a bet now"} (when called you ${odds(near.won)}), so check.`}`];
        be = [gain > -.14 || flop && !many ? "ok" : "mistake", `${often}${paid} ${near.won > .5 ? "But many worse hands fold" : "Worse hands fold"}, so a bet gains little.`]; }
    } else if (c === 2) {
      const val = near.won > .56 && gain > .05 && E > fair * 1.25; out.topic = many ? "crowd" : "quiet";
      if (val) { be = ["best", `${often}${paid} ${many ? "They" : who} call${many ? "" : "s"} with enough worse hands, so a modest bet earns chips.`, enough]; ch = [dear ? "mistake" : "ok", `${often}${dear ? `${much}, because enough worse hands would pay a modest bet.` : "Keeping the pot small is fine with a medium hand, but enough worse hands would pay a modest bet."}`]; }
      else if (gain > (many ? .15 : .1)) { // a bet that wins because they give up
        const why = river ? "also with some hands that beat yours" : "and then nobody can overtake you any more"; be = ["best", `${often}${all} would fold about ${per(near.folds)} of the time, ${why}. ${paid}`, enough]; ch = [dear ? "mistake" : "ok", `${often}${dear ? much : "A check is fine with a medium hand, but a bet wins more here"}: ${low1(all)} would fold about ${per(near.folds)} of the time${river ? "" : ", instead of seeing the next card for free"}.`]; }
      else { ch = ["best", `${often}A medium hand likes a small pot. ${river && q.last ? "Check, and the cards decide." : "Check and see what happens."}`]; be = [gain > -.12 || flop && !many ? "ok" : "mistake", `${often}Worse hands fold and better hands call, so a bet gains little.`]; }
    } else if (c === 1) {
      out.topic = "draw"; const val = gain > .02 && !(many && S.foes.length > 2) && !(boss && !q.lead);
      be = [val ? "best" : gain > -.16 || flop && !many ? "ok" : "mistake", `${often}${val ? "A bet wins in two ways: they fold now, or you hit later." : `They will not fold often enough, so a bet ${E > .48 ? "gains no more than the free card you get by checking" : "mostly builds a pot you are behind in"}.`}`, val ? enough : ""]; ch = [val ? dear ? "mistake" : "ok" : "best", `${often}${val ? dear ? `${much}: a bet can win right away, and after a call you can still hit.` : "A free card is fine, but you give up the chance that they fold right away." : "A free card is a gift when you are drawing."}`];
    } else {
      const f1 = sizes[0], g1 = (f1.ev - checkEv) / pot, cb = flop && q.lead && !many && !wet, val = cb && g1 > .01, scare = T.street === 2 && q.bets && q.last && over && P.rv(T.board[3]) > 12 && !many && !payer && sizes[1] && sizes[1].ev > checkEv; out.topic = many ? "crowd" : flop && q.lead ? "cbet" : "quiet";
      const least = f1.to >= L.max, first = least ? "even your last chips, a small bet into this pot, win" : "a small bet wins"; if (val) { out.target = f1.to; be = ["best", `${often}You raised before the flop, and ${who} missed most of the time. So ${first} right away in about ${per(f1.folds)} of cases.`, least ? "Go all-in." : `About ${say(f1.to)} is enough.`]; ch = [dear ? "mistake" : "ok", `${often}${dear ? `${much}:` : "Checking is safe, but you pass up a flop where"} ${first} right away in about ${per(f1.folds)} of cases.`]; }
      else if (scare) { out.target = sizes[1].to; out.lim = [.85, 1.1]; be = ["best", `${often}You bet the flop, and the new ${low(P.RNAME[P.rv(T.board[3])])} is a card you can easily hold. A second bet wins right away in about ${per(sizes[1].folds)} of cases.`, out.target >= L.max ? "Go all-in." : `About ${say(out.target)} is enough.`]; ch = [dear ? "mistake" : "ok", `${often}${dear ? `${much}, because this card scares` : "Checking is safe, but you pass up a card that scares"} ${who}.`]; }
      else if (gain > (many && !river && S.foes.length === 2 && !payer ? .06 : many || payer ? river ? .1 : .15 : river ? .06 : .1)) { // a bluff that pays, and the cheapest size that does it
        const x = sizes.find(y => y.ev > top.ev - .03 * pot), how = x.to >= L.max ? "Go all-in." : `About ${say(x.to)} is enough.`; out.target = x.to; out.bluff = true; if (river) out.topic = "river";
        be = ["best", many && !river ? `${often}A bet works here: ${low1(all)} fold right away about ${per(x.folds)} of the time, and after a call you can still hit your cards or bet again.` : `${often}${payer && !many && E < .45 ? `${who} calls with almost any pair, but many of the hands ${who} can have here have missed. So a bluff works for once` : E < .45 ? "A bluff works here" : "A bet works here"}: ${low1(all)} would fold about ${per(x.folds)} of the time, and that is often enough to win chips with it.${!river && x.won > .15 && x.won < .5 ? ` And when a bet is called you ${odds(x.won, "still")}.` : ""}`, how]; ch = [dear ? "mistake" : "ok", many && !river ? `${often}${dear ? much : "Checking is safe, but a bet earns a little more"}: ${low1(all)} fold right away about ${per(x.folds)} of the time, and you can still hit your cards or bet again.` : `${often}${dear ? `${much}:` : "Checking is safe, but"} a bet would win the pot right away about ${per(x.folds)} of the time.`]; }
      else {
        const thin = many ? "With several players in the hand somebody often has better, and mostly better hands will call." : "Worse hands fold and better hands call, so a bet gains little.", try2 = flop && q.lead && S.foes.length === 2 && S.g & 64, big = gain > g1 + .02, x = big ? top : f1, may = many && !river && (S.g & 7) < 2 && g1 > -.06 || !many && (flop || g1 > (river ? payer ? 0 : -.07 : -.1)) || try2 || gain > .05;
        ch = ["best", `${often}Checking costs nothing${pair ? ". Worse hands would fold to a bet, and better ones would call" : E > .5 ? ", and you may well have the best hand already" : many ? ". A bluff would have to get past everybody" : ""}.`];
        if (may && (big || many && !river)) { out.target = x.to; out.bluff = true; }
        be = [may ? "ok" : "mistake", often + (try2 ? "With two high cards a small bet is worth a try, but both of them have to fold." : may && many && !river && !pair ? `A ${big ? "" : "small "}bet can work: ${low1(all)} fold right away about ${per(x.folds)} of the time, and after a call you can still hit your cards or bet again. A check is safer.` : pair || E > .5 ? thin
          : may ? `A ${big ? "" : "small "}bluff can work${big ? x.to >= L.max ? " if you go all-in" : ` with a bet of ${share(x.f)}` : ""}: ${many ? low1(all) : "they"} would fold about ${per(x.folds)} of the time. But when they call, you ${odds(x.won, "only")}, and a check is safer.`
          : many ? `${all} have to fold, and that happens too rarely.` : payer ? `${who} calls with almost any pair, so a bluff is a bad plan.` : f1.folds < .01 ? "They almost never fold here." : `They would fold only about ${per(f1.folds)} of the time.`)];
      }
    }
    // a bluff against somebody who thinks is a story: does a good hand play like this?
    const th = !many && thinks(T.seats[S.foes[0]]) && c < 3 && L.raise ? looks(T, me, out.target) : 0; if (th) be[1] += ` To ${who} this bet looks like a good hand about ${per(th)} of the time${th >= .55 ? ", so your story is easy to believe" : th < .35 ? ", so your story is hard to believe" : ""}.`;
    const tl = heard(T, me, S, known, "bet"); if (tl && (c < 2 || B.image(T, me).doubt > 0)) be[1] += " " + tl; // what they have seen of you changes how often they fold
    out.call = good(ch[0], hold + ch[1]); out.raise = good(be[0], hold + be[1], be[2]); out.fold = good("mistake", hold + "Nobody has bet, so checking is free. Never fold for free."); out.wet = wet; return out;
  }
  /* somebody bet */
  const N = needed(T, me, L.call), all = L.call >= s.stack || !S.foes.some(j => T.seats[j].stack > 0), behind = Math.max(0, Math.min(s.stack - L.call, Math.max(0, ...S.foes.map(j => T.seats[j].stack)))), deep = Math.min(3, behind / (pot + L.call)), foe = T.log.reduce((a, e) => e.s === T.street && (e.a === "bet" || e.a === "raise") ? e : a, null), bettor = T.seats[foe.i].name, raised = q.agg > 1;
  const again = [1, 2, 3].filter(x => x < T.street && T.log.some((e, k) => e.s === x && e.i === foe.i && (e.a === "bet" || e.a === "raise") && T.log.slice(k).some(y => y.s === x && y.i === me && y.a === "call"))).length, shy = S.R.find((r, k) => S.foes[k] === foe.i).ks.length > 1, cold = raised && many && !T.seats[me].in; if (again && shy && c === 2) E *= .58;
  const bonus = river || all ? 0 : c === 1 ? .035 * deep + .01 : dr === 1 ? .02 * deep : c === 4 ? .05 : 0, keep = river || all ? 1 : c === 4 ? 1 : q.last ? [.8, .96, .93, .98][c] : [.68, .9, .84, .94][c], ahead = river || all || many || c !== 0 && c !== 2 ? 0 : onward(E, c, dr, S.R[0].ks, q, deep), real = E * keep + bonus + ahead, m = real - N.need - (cold && c < 4 ? .05 : 0); out.need = N.need; out.E = E; out.topic = c === 1 || dr === 2 ? "draw" : river ? "river" : many ? "crowd" : "face";
  const count = `${bettor} ${raised ? "raised" : "bet"}, so you need ${price(N.chip)} to call${N.prize ? `, or rather ${per(N.need)} this close to the prizes` : ""}. ${again && shy && c === 2 ? "A second bet from somebody you do not know mostly means a real hand. " : ""}You ${odds(E)} against ${who === bettor ? "what " + bettor + " can have" : who}. `, style = known && B.STYLES[T.seats[foe.i].style] && !(T.seats[foe.i].out && (Sch.words(T, me) || {}).i === foe.i) ? { station: raised || q.big === 2 ? `${bettor} calls a lot, so a ${raised ? "raise" : "big bet"} mostly means a very strong hand. ` : "", rock: `${bettor} bets like this mostly with a very strong hand. `, lag: `${bettor} bets with all kinds of hands. `, tag: "" }[T.seats[foe.i].style] : "", mind = thinks(T.seats[foe.i]), airs = mind && S.runs.length ? S.runs.reduce((a, r) => a + ((r.o[S.foes.indexOf(foe.i)].g & 7) < 2 ? 1 : 0), 0) / S.runs.length : 0, tells = mind ? `Of the hands ${bettor} plays like this, about ${airs < .015 ? "none" : per(airs)} ${river ? "are bluffs" : "are bluffs or draws"}. ` : style;
  let up = null; if (L.raise) { const to = Tb.fit(T, Math.max(L.min, B.nice(T.bet + (pot + L.call) * .75, T))), b0 = to > s.in + s.stack * .6 ? L.max : to; up = { to: b0, ...lifted(T, me, S, b0, ahead * (pot + L.call)) }; out.target = b0; out.up = up; out.ahead = ahead * (pot + L.call); }
  const callEv = out.callEv = real * (pot + L.call) - L.call, rg = up ? (up.ev - Math.max(0, callEv)) / pot : -9; out.rg = rg; let fo, ca, ra;
  // the words name the reason when the numbers alone say something else: more bets can follow, or a draw wins more when it hits
  const more = !river && !all, late = more && c === 1 ? " You can also win more when you hit." : "", under = more && c === 1 && E < N.need - .01, fine = more && E > N.need + .08, far = E < N.need * .6, soon = `more bets can follow, and ${c === 0 && !pair ? "without a pair of your own you could rarely pay them" : "then this hand gets too expensive"}`;
  // under the price with nothing made, and still a call: the reason is what happens on the next card
  const kind = S.R[0].ks[0][1] > .6 ? S.R[0].ks[0][0] : "", hope = c === 0 && more && E < N.need - .01 ? `That alone is not enough. But ${dr === 1 ? "four cards complete your straight, and then you can win a big pot" : kind === "rock" ? `${bettor} lets even good pairs go when the bets get bigger, so a bet on the next card often wins the pot` : `${bettor} does not always bet again, and then a bet of yours can win the pot`}` : "";
  if (m >= .035) {
    const bad = c === 0 ? !hope && m > (more ? .16 : .1) : m > .09 || c >= 3 && m > .05; ca = ["best", hope ? `${hope}. A call is good.` : under ? "That is a little under the price. But when you hit, they may pay you more on the later streets, so a call is good." : `${c === 1 ? "The price is right for your draw." : "You win often enough, so a call is right."}${late}`];
    fo = [bad ? "mistake" : "ok", hope ? "You win too rarely for this price alone, so a careful fold costs little." : bad ? "Folding gives up a hand that wins often enough at this price." : under ? "The price is a little too high for the draw alone, so a careful fold costs little." : fine ? "More bets can follow, so a careful fold costs little." : "It is fairly close, so a fold costs little."];
  } else if (m >= 0 && !hope) {
    ca = ["best", under ? "That is a little under the price. But when you hit, they may pay you more, so a call is just good enough." : fine ? "Good enough for a call now. Be ready to fold to the next bet." : `Close, but the price is just good enough.${late}`]; fo = ["ok", under ? "The price is a little too high for the draw alone, so folding is fine too." : fine ? "More bets can follow, so folding is fine too." : "Very close, so folding is fine too."];
  } else if (m >= 0 && E < N.need - .05) {
    fo = ["best", "That is too expensive for what you have. Let it go."]; ca = ["ok", `${hope}. A fold is a little safer.`];
  } else if (m >= -.03 && !far || m >= 0) {
    fo = ["best", under ? "The price is a little too high, even for a draw that wins more when it hits. Let it go." : fine ? `The price looks good, but ${soon}. Let it go.` : `Close, but let it go. ${more ? "You will often face another bet." : "You win a little too rarely for this price."}`]; ca = ["ok", under ? "When you hit, they may pay you more, so a call is not far off. A fold is a little safer." : fine ? "The price is fine, but you will often have to fold to the next bet." : more && E > N.need ? "It is just enough for this bet. But more bets can follow, so a fold is a little safer." : "Very close. A call is not wrong, a fold is a little safer."];
  } else {
    const near = !far && m > (c === 0 || cold ? -.03 : -.075), paper = more && E > N.need - .015 ? `That would be enough if nobody bet again. But ${soon}.` : "";
    fo = ["best", paper ? paper + (c ? "" : " Save the chips.") : c === 0 ? `${pair ? "That is not enough here." : "You have very little."} Save the chips.` : c === 1 ? "The price is too high for the cards you still need." : c >= 3 ? "One good hand is not enough against this much strength. A strong fold." : "That is too expensive for a medium hand."];
    ca = [near ? "ok" : "mistake", paper || (near ? "A call loses a little here." : c === 1 ? "Not every draw is worth every price." : "You do not win often enough to pay this.")];
  }
  if (up) {
    const paid = `When a raise is called you ${odds(up.won)}.`, much = up.to >= L.max ? "Go all-in." : `Raise to about ${say(up.to)}.`;
    // a raise as a bluff: the count says whether it pays. It pays more when they believe your bets, less when they caught you
    const sure = !many && rg > (c === 2 ? .25 : .15), second = c === 0 && !pair && (dr || S.g & 64);
    if (c === 4) { const yes = up.won > .5 && rg > -.12; ra = [yes ? "best" : "ok", yes ? `${paid} A raise grows the pot while you are ahead.` : `${paid} ${up.won > .5 ? "But a call keeps more of the worse hands in." : "Mostly better hands would pay a raise, so a call is enough."}`, yes ? much : ""]; if (yes && ca[0] === "best") ca = river && rg > .25 ? ["mistake", `A call leaves chips behind. ${paid}`] : ["ok", "Calling is fine, but worse hands would pay a raise."]; }
    else if (c === 3) { const lone = P.best([...s.cards, ...T.board]).score[0] === 1, yes = up.won > .56 && rg > .04 && !raised && (behind < 1.8 * (pot + L.call) || known && T.seats[foe.i].style === "station" && q.big < 2); ra = [yes ? "best" : (flop ? E > .5 : !lone && up.won > .4) && m > -.03 ? "ok" : "mistake", yes ? `${paid} Enough worse hands will pay you.` : `${paid} ${up.won > .5 ? "But many worse hands would fold, and you want them to pay." : "Better hands stay and worse ones fold."}`, yes ? much : ""]; if (yes && ca[0] === "best") ca = ["ok", "Calling is fine, but a raise earns a bit more here."]; }
    else if (c === 1) ra = [sure ? "best" : rg > -.12 && !many ? "ok" : "mistake", sure ? `An aggressive play that pays here: ${bettor} would fold about ${per(up.folds)} of the time, and you can still hit when called.` : rg > -.12 && !many ? `An aggressive play: they may fold, and you can still hit. ${ca[0] === "best" ? "A call costs less when they do not." : "But it costs a lot when they do not."}` : `They will rarely fold, and ${up.won < .495 ? `when a raise is called you ${odds(up.won, "only")}` : "a call keeps the pot small until you hit"}.`, sure ? much : ""];
    else if (sure) ra = ["best", `${E < .45 ? "A raise as a bluff" : "A raise"} works here: ${bettor} would fold about ${per(up.folds)} of the time, and that is often enough to win chips with it.${second && !river ? dr ? " And when a raise is called, one more card can still make your hand." : " And when a raise is called, one of your high cards can still make a pair." : ""}`, much];
    else { const may = !many && rg > (c === 2 ? 0 : second ? -.05 : .03); ra = [may ? "ok" : "mistake", may ? `A raise as a bluff can work: ${bettor} would fold about ${per(up.folds)} of the time. But it costs a lot when it fails, so ${ca[0] === "best" ? "a call" : "a fold"} is safer.` : c === 2 || pair ? "Worse hands fold and better hands stay. A raise turns your hand into a bluff." : "That is a pure bluff into someone who has already shown strength."]; }
    if (ra[0] === "best" && c < 3) { const but = ` But a raise wins more here: ${bettor} would fold about ${per(up.folds)} of the time.`; if (ca[0] === "best") ca = ["ok", ca[1] + but]; if (fo[0] === "best") fo = ["ok", fo[1] + but]; const tl = heard(T, me, S, known, "bet"); if (tl) ra[1] += " " + tl; }
  }
  // with nothing left to raise, a call is the strongest move there is
  if (!L.raise && c === 4 && ca[0] === "ok") ca[0] = "best";
  out.fold = good(fo[0], hold + count + tells + fo[1]); out.call = good(ca[0], hold + count + tells + ca[1]); if (up) out.raise = good(ra[0], hold + count + tells + ra[1], ra[2]); return out;
}

/* ---------- advice and grades ---------- */
// every move with its grade, and the one the coach would make: { best: { a, to }, ... }
const four = () => node ? require("./omaha-coach.js") : root.OmahaCoach; // the coach at the Omaha table
function advise(T, me, known) {
  if (T.game) return four().advise(T, me, known);
  const L = Tb.legal(T), o = T.street ? later(T, me, known) : before(T, me, known), w = Sch.words(T, me); if (!L.raise) o.raise = null; if (w) [o.fold, o.call, o.raise].forEach(x => { if (x) x.why += " " + w.t; });
  const list = [["raise", o.raise], ["call", o.call], ["fold", o.fold]].filter(x => x[1]), b = list.find(x => x[1].grade === "best") || list.find(x => x[1].grade === "ok") || list[list.length - 1]; if (b[1].grade === "ok") b[1].grade = "best"; o.best = { a: b[0] === "call" && L.check ? "check" : b[0], to: b[0] === "raise" ? o.target : 0, why: b[1].why + (b[1].how ? " " + b[1].how : "") }; o.free = L.check; return o;
}
// the verdict on one move. A good idea in the wrong size drops one step. The words about the size never speak against the better move: when that is a check, they begin with "If you bet"
function grade(T, me, a, to, known) {
  if (T.game) return four().grade(T, me, a, to, known);
  const o = advise(T, me, known), r = sized(T, me, a, to, known, o); if (!T.street || o.even || r.grade === "best") return r; const p = cost(T, me, a, to, known, o) * T.bb, call = Tb.legal(T).call;
  if (r.grade === "ok" && p > lot(o.pot, T.bb)) { r.grade = "mistake"; r.why += " That gives up a lot here."; } else if (r.grade === "mistake" && !call && o.foes === 1 && p < .04 * o.pot && p < .5 * T.bb && to <= 1.2 * o.pot) { r.grade = "ok"; r.why += " But here it costs next to nothing."; }
  return r;
}
function sized(T, me, a, to, known, o) {
  const x = o[a === "check" ? "call" : a === "bet" ? "raise" : a] || o.call, r = { grade: x.grade, why: x.why, topic: o.topic, best: o.best, cls: o.cls, E: o.E, need: o.need }, bb = T.bb, L = Tb.legal(T); if (a !== "raise" && a !== "bet" || r.grade === "mistake" || o.even) return r; // when the move itself is wrong, no size makes it right
  let near = false; const t = o.target, all = to >= L.max, tall = t >= L.max, down = (why, two) => { if (r.grade === "best") r.grade = two ? "mistake" : "ok"; else if (r.grade === "ok") r.grade = two == null || near ? "ok" : "mistake"; r.why = `${r.why} ${why}`; }, say = n => chips(Math.round(n), bb), same = o.best.a === "raise", sum = tall ? "all-in" : `about ${say(t)}`, about = w => ` ${same ? sum[0].toUpperCase() + sum.slice(1) : `If you ${L.bet ? "bet" : "raise"}, ${sum}`} ${w}.`;
  if (!T.street) {
    const base = Tb.story(T).raises, deep = o.q.eff > (base ? 30 : 13), huge = base < 2 && o.q.eff > (base ? 45 : 17); if (all && !tall && deep) { down(`${same ? "But" : "And"} all-in with ${Math.round(o.q.eff)} big blinds is ${huge ? "far too much" : "more than you need"}: worse hands fold and mostly better ones call.${about("does the job")}`, huge); r.size = true; }
    else if (!all && !tall && to > t * (base ? 1.6 : 1.7)) { down(`${same ? "But" : "And"} ${say(to)} is more than you need.${about("does the same for less")}`, to > t * 2.2); r.size = true; }
    else if (!tall && to < t * .7 && base + (o.q.limp ? 1 : 0) > 0) { down(`${same ? "But" : "And"} a raise to only ${say(to)} gives everybody a good price.${about("works better")}`, to < t * .4); r.size = true; }
    else if (tall && !all && o.push) { down(same ? "All-in works better: after a small raise you have too few chips left to fold, and too few to make anybody else fold." : "And a small raise makes nobody fold."); r.size = true; } return r;
  }
  const c = o.c, short = (L.max - T.bet) / Math.max(1, o.pot + L.call) <= 1.3 && c !== 0 && c !== 2;
  /* On the river nothing can follow, so the count says what a bigger bet earns: a very big one can be as good as a normal one, when they call it seldom but pay a lot.
     x: this size, y: the size of the coach. Before the river a very big bet ends the hand too early, and played out it earns less than the count says. There the sizes of the lessons stay */
  const dear = (x, y) => {
    const loss = y.ev - x.ev, what = all ? "all-in" : say(to), seldom = x.called < .005 ? "they almost never call it" : `they call it ${x.called < .495 ? "only " : ""}about ${per(x.called)} of the time`; r.size = true;
    if (loss <= Math.max(.04 * o.pot, .5 * bb)) { if (c === 4 || to <= t * 1.6) { r.size = false; if (r.grade === "best" && to > t * 1.6) r.why += ` ${what[0].toUpperCase() + what.slice(1)} is a big bet, but here it is as good as a normal one.`; } else down(`${same ? "But" : "And"} ${what} wins no more than a normal bet, and it risks a lot more.${about("does the same")}`, false); return; }
    down(c < 2 ? `${same ? "But" : "And"} ${what} risks more than it wins: they fold about ${per(x.folds)} of the time, and about ${per(y.folds)} after a normal bet.${about("wins more")}` : `${same ? "But" : "And"} ${what} is too much here: ${seldom}${x.called < .005 ? "" : `, and then you ${odds(x.won)}`}.${about("earns more")}`, loss > Math.max(.3 * o.pot, 4 * bb));
  };
  if (!L.call && o.sizes) { // the sizes of the lessons, by group: up to the first number is fine, above the second it is a mistake
    const f = to / o.pot, S = scene(T, me, known), x = first(T, me, S, to), top = Math.max(...o.sizes.map(y => y.ev)), [a1, a2] = [[.52, 1.6], [.85, 1.6], [.55, 1.3], [.87, 1.6], [1.15, 1.8]].map((y, k) => k === c && o.lim || y)[c].map(y => c > 2 && x.ev >= top - .02 * o.pot ? y * 1.2 : y);
    // before the river: a size that is worth nearly as much as the best move is never a mistake, and neither is a normal bet on the flop against one player. 3,000 of those that the count did not like cost nothing on average
    near = T.street < 3 && !all && (c < 3 && x.ev > Math.max(top, o.checkEv) - .1 * o.pot || T.street === 1 && S.foes.length === 1 && f <= 1.1);
    if (all && (short || tall)) return r; r.size = true; if (T.street === 3 && to > t * 1.12 && f > .4) { dear(x, o.sizes.find(y => y.to === t) || x); return r; }
    const less = (o.sizes.find(y => y.to === t) || x).ev - x.ev > (to > t && to <= t * 1.5 ? .1 : .05) * o.pot, bad = x.ev < o.checkEv - .03 * o.pot; // a bluff: the count says what this size would have done
    const more = (o.sizes.find(y => y.to === t) || x).ev - x.ev; // the last card, a good hand, and the bet was so small that it left chips behind
    if (T.street === 3 && c > 2 && to < t && more > Math.max(.08 * o.pot, bb)) down(`Worse hands would pay more than ${say(to)}.${about("earns more")}`);
    else if (c < 2 && to < t && f >= .2 && less) down(`${same ? "But" : "And"} after a bet of ${say(to)} they fold ${x.folds < .495 ? "only " : ""}about ${per(x.folds)} of the time.${about("works better")}`, bad);
    else if (to > t && (o.bluff ? less : f > a1)) down(c > 2 ? `${same ? "But" : "And"} ${say(to)} is too much: mostly better hands call that.${about("is enough")}` : `${same ? "But" : "And"} ${say(to)} risks too much${c === 1 && o.E < .5 ? " with a draw" : ""}.${about("is enough")}`, o.bluff ? bad : f > a2);
    else if (c > 2 && f < (o.wet ? S.foes.length > 1 ? .36 : .28 : .2) && to < t) down(`${T.street === 3 ? `Worse hands would pay more than ${say(to)}.` : `${same ? "But" : "And"} ${say(to)} lets every draw stay cheaply.`}${about("works better")}`, f < .2 && o.wet); else if (c < 2 && f < .2) down(`${same ? "But" : "And"} a bet of only ${say(to)} makes nobody fold.`, false); else r.size = false; return r;
  }
  const by = (to - T.bet) / Math.max(1, o.pot + L.call); if (all && (short || tall)) return r;
  if (T.street === 3 && to > t * 1.12 && o.up) { dear(lifted(T, me, scene(T, me, known), to, 0), o.up); return r; }
  if (by > 1.15 && to > t) { r.size = true; down(`${same ? "But" : "And"} ${say(to)} is much more than it needs to be.${about("does the job")}`, by > 1.9); }
  else if (r.grade === "best" && !all && to < T.bet * 2.5 && by < .4) { r.size = true; down(`But a raise to only ${say(to)} gives everybody a good price.${about("works better")}`); } return r;
}
/* What every move after the flop is worth in chips, from the same count that stands behind the grades. to: the size of a bet or a raise. A fold is 0, and less with a good hand or a draw,
   because the count of one street leaves out the bets that such a hand still wins on the next ones (measured with the same 10,000 hands).
   A very big bet with a strong hand before the river loses more than the count says, because it ends the hand early: played out it is about .45 pots for every doubling of the size */
function value(T, me, a, to, known, o) {
  const L = Tb.legal(T), s = T.seats[me]; if (a === "fold") return -(L.call && T.street < 3 && L.call < s.stack ? [[0, .3, 0, .5, 1.2], [0, 0, 0, .1, .6]][T.street - 1][o.c] * o.pot : 0); if (a !== "raise" && a !== "bet") return L.call ? o.callEv : o.checkEv; if (!o.raise) return o.callEv;
  const x = L.call ? o.up && o.up.to === to ? o.up : lifted(T, me, scene(T, me, known), to, o.ahead || 0) : o.sizes.find(y => y.to === to) || first(T, me, scene(T, me, known), to);
  // with nothing before the river the count sees bigger differences than there are: played out they are about half as big
  return (o.calm < 1 ? o.checkEv + (x.ev - o.checkEv) * o.calm : x.ev) - (o.c === 4 && T.street < 3 && to > o.target ? .45 * o.pot * Math.log2(to / o.target) : 0);
}
// what a move gives away against the best one, in big blinds. Before the flop only where the moves were counted (price), and null everywhere else: where a grade comes from a chart, for a wrong size, and for a bluff that is only wrong because people get used to it
function cost(T, me, a, to, known, o) {
  if (T.game) return four().cost(T, me, a, to, known, o);
  o = o || advise(T, me, known); if (!T.street) { const p = o.price, k = x => ({ check: "call", bet: "raise" })[x] || x, g = p && sized(T, me, a, to, known, o); if (!p || p[k(a)] == null || p[k(o.best.a)] == null) return null; if (g.grade === "best") return 0; const d = p[k(o.best.a)] - p[k(a)]; return g.size || d < .1 ? null : d; }
  if (o.even) return a === "fold" ? o.pot / (o.foes + 1) / T.bb : 0; const b = o.best, x = value(T, me, a, to, known, o);
  // a raise that only looks as good as a call: played out such raises cost about .08 pots
  const least = a === "raise" && Tb.legal(T).call && sized(T, me, a, to, known, o).grade === "mistake" ? .08 * o.pot : 0; return Math.max(least, value(T, me, b.a, b.to, known, o) - x) / T.bb;
}

/* ---------- a move and what the coach thinks of it, as the tables keep it ---------- */
// c: what it gives away in big blinds, a, to: the move, n: the chips of a call, g: its grade, why: the reason, t: the subject, b, bt: the move that the coach likes best and its size, bx: that is all-in, s: the street
// what a bet or a raise of yours is good for, in percent: [how often you win when somebody calls, how often everybody lets go, what you hold (0 nothing to 4 very strong), a draw (2: a good one)]
function aims(T, me, to, known) { const o = advise(T, me, known), S = scene(T, me, known), x = Tb.legal(T).call ? lifted(T, me, S, to, o.ahead || 0) : first(T, me, S, to); return [Math.round(x.won * 100), Math.round(x.folds * 100), o.c || 0, T.street === 3 ? 0 : S.g >> 3 & 3]; }
// y: only where somebody asks why you have bet (T.why, places.js). p: only where somebody asks what a call costs (T.odds): the call, the chips in the middle, and how often you win there in percent
function judge(T, me, a, to, known) {
  const L = Tb.legal(T) || {}, g = grade(T, me, a, to, known), b = g.best, act = x => x === "raise" && L.bet ? "bet" : x, c = g.grade === "best" ? null : cost(T, me, a, to, known);
  return { a: act(a), to: a === "raise" ? to : 0, n: a === "call" ? L.call : 0, g: g.grade, why: g.why, t: g.topic, b: act(b.a), bt: b.to, bx: b.to && b.to >= L.max && L.all ? 1 : 0, s: T.street, ...(c == null ? {} : { c: Math.round(c * 10) / 10 }), ...(T.why && T.street && !T.game && a === "raise" ? { y: aims(T, me, to, known) } : {}), ...(T.odds && T.street && !T.game && L.call && a !== "raise" ? { price: [L.call, Tb.reach(T, me, L.call), Math.round(advise(T, me, known).E * 100)] } : {}) };
}
// what somebody did
const did = (m, bb) => ({ fold: "folded", check: "checked", call: `called${m.n ? " " + chips(m.n, bb) : ""}` })[m.a] || `${m.a === "bet" ? "bet" : "raised to"} ${chips(m.to, bb)}`;
// what the coach would have done, when that is another move. Another size of the same move is in the reason already
const better = (m, bb) => m.g === "best" || !m.b || m.b === m.a ? "" : ` The coach would ${!m.bt ? m.b : m.bx ? "go all-in" : `${m.b === "bet" ? "bet" : "raise to"} ${chips(m.bt, bb)}`}.`;
// V: the edition of the grades and prices. Raise it whenever a move gets another one: hands that were kept are then judged again (the file about the player)
const Coach = { V: 4, value, cost, pushed, trap, giveUp, allIn, worth, again, often, edge: risk, sortOf, COST, LIMPED, heard, reputation, TOPICS, judge, did, better, weak, advise, grade, scene, range, kinds, icm, share, needed, aims, describe, plus, chips };
if (node) module.exports = Coach; else root.Coach = Coach;
})(typeof self !== "undefined" ? self : this);
