/* Face up: a plan for all hands at once. On the last card nobody plays one hand, they play every hand that they could have there. So here you say how often each kind of hand bets or calls, and lay that plan on the table.
   The other one reads it and picks the best answer with every single hand (solve.js), and you see what they take from you. In the first two chapters it is the other way round: their plan lies on the table, and you take what you can.
   What both can have comes from the moves before, counted by mind.js like everywhere else in the school. There are always 100 chips in the middle, so a number of chips is a number out of 100.
   A situation: { id, m: the chapter, me, foe: the seats, board, moves: as in told.js, f: the bet in parts of the pot, t: a title, say: what it is about, and their: how often each kind of hand of theirs bets or calls }. */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, P = node ? require("./poker.js") : root.Poker, Tb = node ? require("./table.js") : root.Table, B = node ? require("./bots.js") : root.Bots, M = node ? require("./mind.js") : root.Mind, Td = node ? require("./told.js") : root.Told, Sv = node ? require("./solve.js") : root.Solve;
const { ID, rank } = Tb, POT = 100;
/* ---------- kinds of hands on the last card ---------- */
// from the best one to nothing. of: which color it has in the school (0 nothing, 2 a weaker pair, 3 one good pair, 4 more)
const KINDS = [["Straight flush", 4], ["Four of a kind", 4], ["Full house", 4], ["Flush", 4], ["Straight", 4], ["Three of a kind", 4], ["Two pair", 4], ["Top pair", 3, "a pair with the highest card on the table, or a higher pair in your hand"], ["Second pair", 2, "a pair with only one higher card on the table"], ["Low pair", 2, "a pair with 2 or more higher cards on the table"], ["Ace high", 0, "no pair, but an ace"], ["Missed draw", 0, "one card was missing for a flush or a straight, and it did not come"], ["Nothing", 0, "no pair, no ace and no draw"]].map(([t, of, what], k) => ({ k, t, of, what }));
/* What two cards are on this board. What lies on the table belongs to everybody: it only counts what your own cards add.
   Missed draw: before the last card it was one card away from a flush, or from a straight with 8 cards that help */
function kinds(board) {
  const X = B.boardInfo(board), Y = B.boardInfo(board.slice(0, 4)), buf = new Array(7), rows = [...new Set(board.map(c => c % 13))]; board.forEach((c, i) => { buf[i] = c; });
  return (a, b) => {
    buf[5] = a; buf[6] = b; const v = rank(buf, 7), cat = v >> 20, more = v > X.v, x = a % 13, y = b % 13, none = () => (B.group(a, b, Y) >> 3 & 3) === 2 ? 11 : Math.max(x, y) === 12 && !X.cnt[12] ? 10 : 12;
    if (cat > 3) return more ? 8 - cat : none(); if (cat === 3 && X.cat < 3) return 5; if (cat === 2 && !X.cat) return 6;
    const p = x === y ? x : X.cnt[x] === 1 && (X.cnt[y] !== 1 || x > y) ? x : X.cnt[y] === 1 ? y : -1; if (p < 0 || !more) return none(); const over = rows.filter(r => r > p).length; return over ? over === 1 ? 8 : 9 : 7;
  };
}
/* The hands of a range in groups. Small groups join their neighbor of the same color, so that nobody has to think about 1 hand in 100.
   Gives back { of: the group of every hand, list: [{ t: its name, of: its color, k: its kinds, w: its share }] } */
function groups(R, kind) {
  const K = Array.from(R.a, (a, i) => kind(a, R.b[i])), all = R.w.reduce((a, b) => a + b, 0), L = KINDS.map(x => ({ k: [x.k], of: x.of, w: 0 })); K.forEach((k, i) => { L[k].w += R.w[i] / all; }); let G = L.filter(x => x.w > 0);
  for (;;) { const s = G.filter(x => x.w < .03).sort((a, b) => a.w - b.w).find(x => G.some(y => y !== x && y.of === x.of)); if (!s) break; const i = G.indexOf(s), side = [G[i - 1], G[i + 1]].filter(y => y && y.of === s.of).sort((a, b) => a.w - b.w)[0]; side.k = side.k.concat(s.k).sort((a, b) => a - b); side.w += s.w; G.splice(i, 1); }
  G.forEach((g, i) => { const n = g.k.map(k => KINDS[k].t); g.t = n.length === 1 ? n[0] : !i && g.of === 4 ? `${n[n.length - 1]} or better` : `${n[0]} or ${n[n.length - 1].toLowerCase()}`; }); const at = {}; G.forEach((g, i) => g.k.forEach(k => { at[k] = i; })); return { of: K.map(k => at[k]), kind: K, list: G };
}
/* ---------- a situation ---------- */
const FREE = ["2c", "2d", "2h", "3c", "3d", "3h", "4c", "4d"];
// the table at that moment: what each of the two can have, and the chips behind in parts of the pot
function table(s) {
  const board = s.board.split(" "), { T } = Td.table({ hero: FREE.filter(c => !board.includes(c)).slice(0, 2), seat: s.me, board, moves: s.moves, stack: s.stack || 100 }), ids = board.map(c => ID[c]), at = p => T.seats.findIndex(x => x.pos === p);
  const range = p => { const H = M.holds(T, at(p), T.log.length).sum, L = []; let top = 0; for (let h = 0; h < M.N; h++) top = Math.max(top, H[h]); for (let h = 0; h < M.N; h++) if (H[h] > top * .03) L.push([M.A[h], M.Z[h], H[h] / top]); return Sv.range(L, ids); };
  return { T, board, ids, pot: Tb.pot(T), behind: Math.min(T.seats[at(s.me)].stack, T.seats[at(s.foe)].stack) / Tb.pot(T), mine: range(s.me), theirs: range(s.foe) };
}
/* The chapters. first: who is asked first in the tree of solve.js, 0 you, 1 they. bets: [what the first one can bet, what the second one can bet], open: whose plan lies on the table */
const CHAPTERS = {
  catch: { t: "They bet, and you know with what", first: 1, bets: f => [[f], []], open: 1, does: ["fold", "call"] },
  take: { t: "They call, and you know with what", first: 1, bets: f => [[], [f]], open: 1, does: ["check", "bet"] },
  bet: { t: "Your plan: bet or check", first: 1, bets: f => [[], [f]], open: 0, does: ["check", "bet"] },
  call: { t: "Your plan: call or fold", first: 1, bets: f => [[f], []], open: 0, does: ["fold", "call"] },
  both: { t: "The whole plan", first: 0, bets: f => [[f], [f]], open: 0, does: ["check", "bet"] },
};
// a way to play for every hand of a group at one decision: p says how often the second move is made
const spread = (G, p) => { const s = new Float64Array(G.of.length * 2); G.of.forEach((g, i) => { s[i * 2 + 1] = p[g]; s[i * 2] = 1 - p[g]; }); return s; };
const DONE = new Map();
/* Everything about a situation, worked out once: the two ranges in groups, my decisions (nodes), the best plan that these groups allow, and what it is worth.
   me: which of the two in the tree is you. Every decision has 2 moves here, so a plan is one number for each group and decision: how often the second one is made (bet, or call) */
function open(s) {
  if (s.id && DONE.has(s.id)) return DONE.get(s.id); const C = CHAPTERS[s.m], X = table(s), me = C.first ? 1 : 0, kind = kinds(X.ids), R = me ? [X.theirs, X.mine] : [X.mine, X.theirs], D = Sv.duel(R, POT, X.behind * POT, C.bets(s.f), 0), G = R.map(r => groups(r, kind));
  const nodes = D.t.nodes.filter(n => n.who === me && n.moves.length > 1).map(n => n.id), foes = D.t.nodes.filter(n => n.who !== me && n.moves.length > 1).map(n => n.id), x = { s, C, D, me, G, nodes, foes, ...X, mine: G[me], theirs: G[1 - me], bet: Math.round(s.f * POT) };
  if (C.open && s.their === "even") { const Q = Sv.solve(D, 400); x.fixed = {}; foes.forEach(id => { x.fixed[id] = Q.S[id]; }); x.best = take(x); }
  else if (C.open) { x.fixed = {}; foes.forEach(id => { x.fixed[id] = spread(x.theirs, x.theirs.list.map(g => { let a = 0, w = 0; x.theirs.kind.forEach((k, i) => { if (g.k.includes(k)) { a += R[1 - me].w[i] * s.their[k]; w += R[1 - me].w[i]; } }); return a / w; })); }); x.best = take(x); }
  else { const g = [null, null]; g[me] = x.mine.of; const Q = Sv.solve(D, 400, {}, g), at = x.mine.list.map((y, k) => x.mine.of.indexOf(k)); x.even = Q; x.best = nodes.map(id => at.map(i => Q.S[id][i * 2 + 1])); }
  x.top = worth(x, x.best).worth; if (s.id) DONE.set(s.id, x); return x;
}
// what every group of mine gets with each move when their plan stays as it is: [node][group] = [first move, second move], in chips
function each(x, S) {
  const { D, me } = x, w = D.R[me].w, out = {}; D.meet = D.meet || Sv.meet(D); const keep = D.pick; D.each = {}; Sv.walk(D, D.t.top, me, D.R[1 - me].w, S, "each"); for (const id of x.nodes) { const v = D.each[id]; out[id] = x.mine.list.map(() => [0, 0]); x.mine.of.forEach((g, i) => { out[id][g][0] += w[i] * v[0][i] / D.meet; out[id][g][1] += w[i] * v[1][i] / D.meet; }); } D.each = null; D.pick = keep; return out;
}
const full = (x, plan, S) => { const out = S.slice(); x.nodes.forEach((id, k) => { out[id] = spread(x.mine, plan[k]); }); return out; }, base = x => { const S = Sv.fresh(x.D); for (const id in x.fixed || {}) S[id] = x.fixed[id]; return S; };
// the best answer to an open plan: with every group the move that wins more
function take(x) { const e = each(x, base(x)); return x.nodes.map(id => e[id].map(([a, b]) => b > a ? 1 : 0)); }
// what a plan is worth to me when the other one answers as well as possible (or as their open plan says). foe: how often each of their groups makes the second move at each of their decisions
function worth(x, plan) {
  const { D, me } = x, S = full(x, plan, base(x)); D.meet = D.meet || Sv.meet(D);
  if (x.C.open) return { worth: Sv.total(D, me, Sv.walk(D, D.t.top, me, D.R[1 - me].w, S, "play")), S, foe: x.foes.map(id => share(x.theirs, D.R[1 - me].w, i => x.fixed[id][i * 2 + 1])) };
  const b = Sv.best(D, 1 - me, S), T = S.slice(), n = D.R[1 - me].n; x.foes.forEach(id => { const s = new Float64Array(n * 2), y = b.pick[id]; for (let i = 0; i < n; i++) s[i * 2 + (y ? y[i] : 0)] = 1; T[id] = s; }); // a decision that never comes: nobody has to answer
  return { worth: b.rest, S: T, foe: x.foes.map(id => b.pick[id] ? share(x.theirs, D.R[1 - me].w, i => b.pick[id][i]) : null) };
}
const share = (G, w, f) => { const a = G.list.map(() => 0), n = a.slice(); G.of.forEach((g, i) => { a[g] += w[i] * f(i); n[g] += w[i]; }); return a.map((y, g) => y / n[g]); };
/* The judgment. cost: what the plan leaves on the table, in chips out of 100. foe: their answer by group. worst: { node, g, save }: the one slider that gives back the most when it stands where the best plan has it */
function judge(x, plan) {
  const w = worth(x, plan), cost = Math.max(0, x.top - w.worth); let worst = null; plan.forEach((p, k) => p.forEach((v, g) => { if (Math.abs(v - x.best[k][g]) < .1) return; const q = plan.map(y => y.slice()); q[k][g] = x.best[k][g]; const save = worth(x, q).worth - w.worth; if (!worst || save > worst.save) worst = { node: k, g, save }; })); return { ...w, cost, worst, stars: stars(cost, x.s.m) };
}
// how often each of my groups is ahead (a tie counts half) of the hands that they bet or call with. r: how often they get there with each hand. Out of 1
function ahead(x, r) {
  const { D, me } = x, a = D.R[me], z = D.R[1 - me], won = new Float64Array(a.n), all = new Float64Array(a.n), W = x.mine.list.map(() => 0), N = W.slice(); Sv.shown(a, z, D.same[me], r, 1, .5, 0, won); Sv.folded(a, z, D.same[me], r, 1, all); x.mine.of.forEach((g, i) => { W[g] += a.w[i] * won[i]; N[g] += a.w[i] * all[i]; }); return W.map((w, g) => N[g] > 1e-9 ? w / N[g] : 0);
}
/* The same for one of my decisions, when both play as in S. They call after my bet, or they bet. In the last chapter they bet after my check */
function against(x, k, S) { const z = x.D.R[1 - x.me], id = x.nodes[k], n = x.D.t.nodes[id], bets = n.moves[1].k === "bet", at = bets ? n.moves[1].next.id : n.by[0]; return ahead(x, z.w.map((w, i) => w * S[at][i * 2 + 1])); }
// the most that a plan may cost for 3, 2 and 1 stars. The last chapter asks for twice as many numbers
const NEED = m => m === "both" ? [2, 5, 10] : [1, 3, 7], stars = (c, m) => { const L = NEED(m); return c <= L[0] ? 3 : c <= L[1] ? 2 : c <= L[2] ? 1 : 0; };
/* ---------- the words ---------- */
const num1 = v => String(Math.round(v * 10) / 10), of100 = v => Math.round(v * 100), sum = (x, f) => x.mine.list.reduce((a, g, i) => a + g.w * f(i), 0), low = t => t[0].toLowerCase() + t.slice(1);
/* Why a plan costs something: 1 to 3 sentences. In the first two chapters it says the price and the hand that was decided wrong, in the others what the other one makes of the plan and the line that costs the most by itself.
   alone: what each line of the plan costs when all the others are right, [decision][group] */
function why(x, plan, j, alone) {
  const { s, bet } = x, L = x.mine.list, out = [], f = s.f, top = (k => k)(alone.flatMap((a, k) => a.map((v, g) => ({ k, g, v }))).sort((a, b) => b.v - a.v)[0]), line = top && top.v >= .3 ? top : null, name = line && L[line.g].t, low1 = line && plan[line.k][line.g] < x.best[line.k][line.g];
  if (x.C.open) {
    const calls = s.m === "catch", A = against(x, 0, base(x)); let fold = 0, all = 0; if (calls) out.push(`A call costs ${bet} chips and wins ${POT + bet}. So it has to win ${of100(f / (1 + 2 * f))} of 100 times.`);
    else { const z = x.D.R[1 - x.me].w, F = x.fixed[x.foes[0]]; z.forEach((w, i) => { all += w; fold += w * F[i * 2]; }); out.push(`They fold ${of100(fold / all)} of 100 hands. A bluff of ${bet} pays when ${of100(f / (1 + f))} of 100 fold. A good hand bets when it wins more than half of the times they call.`); }
    if (line) out.push(calls ? `**${name}** wins ${of100(A[line.g])} of 100 calls, so it ${low1 ? "calls" : "folds"}.` : low1 ? A[line.g] >= .5 ? `**${name}** wins ${of100(A[line.g])} of 100 times when they call, so it bets.` : `**${name}** seldom wins without a bet, and they fold often enough. So it bets.` : `**${name}** wins only ${of100(A[line.g])} of 100 times when they call, and without a bet it wins often enough. So it checks.`.replace(/, and without a bet it wins often enough/, () => L[line.g].of ? ", and without a bet it wins often enough" : ", and they fold too seldom for a bluff"));
    return out;
  }
  // what the other one really does with it. theirs(at, ok): how many of their hands of one sort bet or call, by the kind of hand
  const callAt = s.m === "call" ? 0 : s.m === "both" ? 1 : -1, betAt = s.m === "call" ? -1 : 0, right = n => `${n} would be right`, theirs = (at, ok, from = j) => { const G = x.theirs.list, F = from.foe[at]; let a = 0, w = 0; if (F) G.forEach((g, i) => { if (ok(g.of)) { a += g.w * F[i]; w += g.w; } }); return w ? a / w : 0; }, air = o => !o, middle = o => o === 2, top0 = worth(x, x.best);
  if (callAt >= 0) {
    const here = g => s.m === "both" ? 1 - plan[0][g] : 1, there = g => s.m === "both" ? 1 - x.best[0][g] : 1, share = (q, h) => { const all = sum(x, h); return all > .01 ? sum(x, g => h(g) * (1 - q[g])) / all : null; }, F = share(plan[callAt], here), F0 = share(x.best[callAt], there), after = s.m === "both" ? "When you check and they bet, you" : "You";
    if (F != null && F0 != null) { if (F > F0 + .06) out.push(`${after} fold ${of100(F)} of 100 hands, and ${right(of100(F0))}. ${theirs(callAt, air) > .7 ? "So they bet with everything that has nothing, and it pays." : "So every bet of theirs works too often."}`); else if (F < F0 - .06) out.push(`${after} call with ${of100(1 - F)} of 100 hands, and ${right(of100(1 - F0))}. ${theirs(callAt, air) < theirs(callAt, air, top0) - .15 ? "So they hardly bluff any more, and your calls pay their good hands." : "Too many of these calls lose."}`); else if (j.cost > .5) out.push(`${after} fold ${of100(F)} of 100 hands. That fits. What is left is which ones.`); }
  }
  if (betAt >= 0) {
    const A = against(x, 0, worth(x, x.best).S), bluff = g => A[g] < .5, B = sum(x, g => plan[0][g]), b = B > .005 ? sum(x, g => bluff(g) ? plan[0][g] : 0) / B : 0, B0 = sum(x, g => x.best[0][g]), b0 = B0 > .005 ? sum(x, g => bluff(g) ? x.best[0][g] : 0) / B0 : 0;
    if (B < .02) out.push(B0 > .1 ? "You never bet, so nobody ever has to pay your good hands." : ""); else if (b < b0 - .07) out.push(`${b < .005 ? "None of your bets is a bluff" : `Only ${of100(b)} of 100 bets are bluffs`}, and ${right(`${of100(b0)} of 100`)}. ${theirs(0, middle) < .25 ? "So they fold everything that only beats a bluff, and your good hands win hardly more than with a check." : "So they need not call so often, and your good hands win less."}`); else if (b > b0 + .07) out.push(`${of100(b)} of 100 bets do not want a call, and ${right(of100(b0))}. ${theirs(0, middle) > .75 ? "So they call with every hand that beats a bluff." : "So they call more often, and many of your bets run into a better hand."}`); else if (j.cost > .5) out.push(`${of100(b)} of 100 bets are bluffs. That fits.`);
    if (line && line.k === 0) out.push(`The most expensive line: **${name}** bets too ${low1 ? "seldom" : "often"}. ${low1 ? A[line.g] >= .5 ? "It wins most of the times when they call, so it wants to bet." : "It wins too little without a bet, so it is a good bluff." : L[line.g].of > 2 && A[line.g] < .5 ? "For a bet of this size it is not good enough: most of the hands that call are better." : L[line.g].of ? "When it bets, worse hands fold and better ones call. With a check it wins often enough." : "There are more bluffs than this bet can carry, or better ones."}`);
  }
  if (line && line.k === callAt) out.push(`The most expensive line: **${name}** calls too ${low1 ? "seldom" : "often"}. ${low1 ? "It beats their bluffs, and somebody has to call them." : L[line.g].of ? "Too many of the hands that bet are better, and other hands of yours call already." : "It does not even beat a bluff often enough."}`);
  return out.filter(Boolean).slice(0, 3);
}
// what each line of a plan costs when all the others stand where the best plan has them
const alone = (x, plan) => plan.map((p, k) => p.map((v, g) => { if (Math.abs(v - x.best[k][g]) < .02) return 0; const q = x.best.map(y => y.slice()); q[k][g] = v; return Math.max(0, x.top - worth(x, q).worth); }));
/* What has happened before the last card, street by street: [[where, what], ...] */
const PART = [[.25, "a quarter of the pot"], [.33, "a third of the pot"], [.5, "half the pot"], [.67, "two thirds of the pot"], [.75, "three quarters of the pot"], [1, "the whole pot"]];
function story(s) {
  const { T } = open(s), at = [[], [], [], []], seat = i => T.seats[i].pos, me = i => seat(i) === s.me; T.log.forEach(e => { if (e.i >= 0 && e.pot && (me(e.i) || seat(e.i) === s.foe)) at[e.s].push(e); });
  const part = e => PART.reduce((a, b) => Math.abs(b[0] - e.n / e.pot) < Math.abs(a[0] - e.n / e.pot) ? b : a)[1], said = (e, st, k) => { const who = me(e.i) ? "you" : "they", x = who === "you" ? "" : "", again = at[st].slice(0, k).some(y => y.a === "raise"); return `${who} ${e.a === "raise" ? again ? `raise again${x}` : `raise${x}` : e.a === "bet" ? `bet ${part(e)}` : e.a}${st || at[0].slice(0, k).some(y => y.i === e.i) ? "" : ` ${P.AT[seat(e.i)]}`}`; };
  return at.map((L, st) => { if (!L.length) return null; const w = ["Before the flop", "On the flop", "On the turn", "On the river"][st], both = L.length === 2 && L.every(e => e.a === "check"), t = both ? "both of you check" : L.map((e, k) => said(e, st, k)).join(", "); return [w, t[0].toUpperCase() + t.slice(1)]; }).filter(Boolean);
}
// the hands of a group by name, the most frequent ones first
function names(x, side, g) { const R = x.D.R[side === "mine" ? x.me : 1 - x.me], W = new Map(); x[side].of.forEach((y, i) => { if (y === g) { const c = B.CODES[M.CODE[M.pairAt(R.a[i], R.b[i])]]; W.set(c, (W.get(c) || 0) + R.w[i]); } }); return [...W].sort((a, b) => b[1] - a[1]).map(y => y[0]); }
/* ---------- the situations ---------- */
/* How often each kind of hand of theirs bets or calls, for the first two chapters: top pair and better, the weaker pairs, no pair. Where it matters, a list for all 13 kinds. "even": the plan that nobody can take anything from */
const plan = (top, pairs, air) => [...Array(8).fill(top), pairs, pairs, air, air, air], TOP = [1, 1, 1, 1, 1, 1, 1, 0], WAY = {
  // how the hand went before the last card, by who raised. twice: two bets and two calls, once: a bet on the flop, late: a bet on the 4th card only, led: the other one bet the 4th card
  twice: r => `${r} r2.5, BB c, BB k, ${r} b2, BB c, BB k, ${r} b7, BB c`, once: r => `${r} r2.5, BB c, BB k, ${r} b2, BB c, BB k, ${r} k`, late: r => `${r} r2.5, BB c, BB k, ${r} k, BB k, ${r} b4, BB c`, led: r => `${r} r2.5, BB c, BB k, ${r} k, BB b4, ${r} c`,
  blinds: () => "SB r3, BB c, SB b2, BB c, SB b7, BB c", turned: () => "SB r3, BB c, SB b2, BB c, SB k, BB b6, SB c", again: () => "CO r2.5, BTN r8, CO c, CO k, BTN b6, CO c, CO k, BTN b18, CO c", againonce: () => "CO r2.5, BTN r8, CO c, CO k, BTN b6, CO c, CO k, BTN k", big: () => "BTN r2.5, BB r11, BTN c, BB b8, BTN c, BB k, BTN k",
};
const S = (id, me, foe, board, way, f, t, say, then, their) => { const m = { c: "catch", t: "take", b: "bet", f: "call", w: "both" }[id[0]], [k, r] = way.split(" "); return { id, m, me, foe, board, moves: WAY[k](r) + (m === "take" || m === "bet" ? `, ${foe} k` : ""), f, t, say, then, their }; };
const LIST = [
  S("c1", "BB", "BTN", "Qh 9c 4d 7s 2h", "twice BTN", .75, "Only the good ones", "They bet with top pair or better, and with nothing else. Every missed draw and every weaker pair checks.", "Somebody who never bluffs should get no calls. Even your top pair gains nothing here: the only hands it beats are top pairs with a smaller side card.", plan(1, 0, 0)),
  S("c2", "BB", "BTN", "Jd Td 5c 3s 2h", "twice BTN", .75, "Everything that missed", "Their good hands bet. And so does everything that has missed: draws, ace high, nothing at all. Only the weaker pairs check.", "Here every pair calls, even the lowest one, and ace high calls as well. There are far more bluffs in this bet than the price asks for.", plan(1, 0, 1)),
  S("c3", "BB", "CO", "Ac 8d 3h 6s Kd", "late CO", .33, "A small bet", "They put in a third of the pot. All of their good hands do that, and half of the hands that have nothing.", "For a small bet you have to win only 20 of 100 times. So everything calls that beats a bluff, down to the lowest pair.", plan(1, 0, .5)),
  S("c4", "BB", "BTN", "Kh 7h 2c 9s 4d", "twice BTN", 2, "Twice the pot", "200 chips into 100. Only two pair or better does that, and every hand that has missed.", "A pair of kings and a pair of twos are the same hand here: both beat the bluffs and nothing else. So either both call, or none of them. What counts is how many bluffs there are.", [...TOP, 0, 0, 0, 1, 1]),
  S("c5", "BTN", "BB", "9h 8h 3d Kc 2s", "led BTN", 1, "Every single hand", "They bet whatever they have: the best hand, the worst one, and all of them in between.", "Whoever always bets has something weak most of the time. So all of your pairs call, and the best ones win a lot with it.", plan(1, 1, 1)),
  S("c6", "BB", "UTG", "Qs Jd 6h 3c 8c", "once UTG", .5, "Better safe than sorry", "They bet with every pair, because they are afraid of a bluff. The best hands set a trap and check, and everything that has missed checks, too.", "There is no bluff in this bet, and nothing really strong. So your better pairs call and win. Your low pairs beat too little of it.", [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0]),
  S("c7", "BB", "SB", "As Td 5h 5c 8c", "blinds", .75, "The trap", "With a really good hand they mostly check and wait. The bet comes from top pairs, and from everything that has nothing.", "A bet without the best hands is a weak bet. All of your pairs call: there are too many bluffs in it.", [.2, .2, .2, .2, .2, .2, .2, 1, 0, 0, 1, 1, 1]),
  S("c8", "BB", "BTN", "3c 9c Qd 2s 5h", "twice BTN", .75, "The right number of bluffs", "This plan has just as many bluffs as belong to such a bet. Look for something that you can take from it.", "Your pairs in the middle, half of all your hands, earn the same with a call and with a fold. That is what a good plan looks like: there is nothing to take. Soon you make such plans yourself.", "even"),
  S("t1", "BTN", "BB", "Kc 9d 4s 2h 7d", "once BTN", .75, "Every pair calls", "They want to see it. Every pair calls your bet, even the lowest one. Only hands without a pair fold.", "Against this your second pairs bet, too, because many of the calls come from worse pairs. And a bluff only gives chips away.", plan(1, 1, 0)),
  S("t2", "BTN", "BB", "Ah Qd 8c 5s 3d", "twice BTN", .75, "Only two pair or better", "They are careful. Two pair or better calls, and all other hands fold, even a pair of aces.", "Now every hand bets, and those that have nothing gain by far the most. For your good hands it hardly matters: they win with a check as well, and only a few hands pay them.", [...TOP, 0, 0, 0, 0, 0]),
  S("t3", "CO", "BB", "Jh 7c 4d Qs 2c", "late CO", .33, "They call small bets", "You can bet a third of the pot. They call that with every pair and with ace high.", "A small bet gets many calls. That is good for every hand that beats their pairs, and bad for every bluff.", [...plan(1, 1, 0).slice(0, 10), 1, 0, 0]),
  S("t4", "BTN", "BB", "Th 6h 2s Kd 8c", "twice BTN", 2, "Twice the pot", "200 chips into 100. They call that with top pair or better and fold the rest.", "Only good hands call, so your own top pair is not good enough for a bet of this size. It checks. Hands without a chance bluff: a bet of 200 pays when 67 of 100 fold, and more than that do.", plan(1, 0, 0)),
  S("t5", "BB", "SB", "8s 5d 4c Jc Qh", "turned", 1, "They cannot fold", "Every pair calls, ace high calls, and even half of the hands that have nothing.", "Against somebody who cannot fold there is no bluff. But every pair of yours bets, because worse hands call it.", [...plan(1, 1, 0).slice(0, 10), 1, .5, .5]),
  S("t6", "UTG", "BB", "Kh Kd 7s 4c 9d", "twice UTG", .5, "Heads or tails", "2 kings lie on the table. They call with their good hands. With every other pair they toss a coin: one half calls, the other half folds.", "They fold so often that every single hand bets here, the best ones and the worst ones. A bet of half the pot pays as soon as 33 of 100 fold.", plan(1, .5, 0)),
  S("t7", "BTN", "BB", "Qs 8s 3d Js 5c", "once BTN", 1, "3 spades on the table", "Only a flush calls, and now and then a straight. All other hands are afraid of the spades and fold.", "Nobody has a flush that often. Whoever is afraid of it gives up too much, so every hand bets, and the ones that would seldom win without a bet gain the most. Your best hands gain the least: they win anyway, and nothing worse calls them.", [1, 1, 1, 1, .5, 0, 0, 0, 0, 0, 0, 0, 0]),
  S("t8", "BTN", "BB", "Qs 7c Ad 4s Tc", "twice BTN", .75, "The right number of calls", "They call just often enough. Is there still a hand that gains something?", "Your good hands still want to bet. But a bluff earns no more than a check: they fold just as often as the bluff needs it, and no more.", "even"),
  S("b1", "BTN", "BB", "6d 5c Qd 2c 3h", "twice BTN", 1, "Bet number 3", "You have bet twice, and they have called twice. Now they check. Which of your hands bet again? And how many bluffs may be among them?", "After 2 bets you have many good hands, and they carry nearly all of your bluffs. The pairs in the middle check: when they bet, worse hands fold and better ones call."),
  S("b2", "BTN", "BB", "6d 5c Qd 2c 3h", "once BTN", 1, "The same table, another story", "The same 5 cards and the same seats. But this time you checked the 4th card, so you have fewer good hands and more nothing.", "With a bet of the whole pot 1 of 3 bets can be a bluff. You have few good hands now, so most of your nothing has to give up."),
  S("b3", "BTN", "BB", "As 8s Kc 5c 3s", "once BTN", .33, "A small bet", "The last card is the 3rd spade. You can bet a third of the pot.", "A small bet needs fewer bluffs: 1 of 5. And it is small enough for every top pair, although a flush is possible."),
  S("b4", "BTN", "BB", "Ks Kd 6c 4h 8s", "once BTN", .5, "2 kings on the table", "2 of the 4 kings lie on the table, so hardly anybody has one. You can bet half the pot.", "When nobody can have much, a pair of eights is a good hand, and it bets like one. With half the pot 1 of 4 bets can be a bluff."),
  S("b5", "BTN", "BB", "Th Kh 9s 7c 6d", "twice BTN", 1.5, "4 to a straight", "Ten, nine, seven and six: every eight makes a straight. You can bet one and a half times the pot.", "On this table a pair of kings is a hand for the middle, and so are two pair. How good a hand is always hangs on what the others can have."),
  S("b6", "CO", "BB", "Tc 8h 6h 2s Ac", "late CO", .75, "An ace at the end", "The last card is an ace. You raised before the flop, so you have more aces than they do.", "This card helps you and hardly ever them. So nearly everything bets: the good hands, and all the hands that have nothing. Only the low pairs stay back."),
  S("b7", "UTG", "BB", "Qh 7s 4c Td 2h", "twice UTG", .75, "From the first seat", "You raised from the first seat, so you have many big pairs, and they know it.", "Many good hands carry many bluffs. Even most of your ace highs bet, because there are not enough hands with nothing at all."),
  S("b8", "BTN", "BB", "Js 8h 9h Jc 5s", "once BTN", 1, "Which bluffs?", "There were draws everywhere, and most of them have missed. Which of your empty hands are the better bluffs?", "The missed draws are the worse bluffs. While you hold those cards, the other one has them less often, and missed draws are the hands that would fold. So your other empty hands bet."),
  S("b9", "BTN", "CO", "Jh 9c 5s 2s Kc", "again", 1, "The last chips", "You raised again before the flop, and then you bet twice. What you have left is as much as lies in the middle, so a bet is all-in.", "You have so many good hands that all your bluffs may bet. Your top pairs are right at the edge here: some of them bet, some of them check."),
  S("b10", "BTN", "BB", "9s 7c 2d 9c Jh", "twice BTN", 2, "The big bet", "You can bet 200 chips into 100. For that you need very good hands, and they know it.", "The bigger the bet, the more bluffs belong to it: 2 of 5 at twice the pot. Here you have far more nines than they do, so you can afford such a bet."),
  S("f1", "BB", "BTN", "Ks 8s 5d 2c 3h", "twice BTN", .75, "How much may you fold?", "You have called 2 bets. The 3rd one can come now, 75 chips into 100. They know which hands you would fold.", "As soon as more than 43 of 100 hands fold that beat a bluff, every bluff pays. So your top pairs call, and about 1 of 3 weaker pairs helps them."),
  S("f2", "BB", "CO", "6c Js 4d Kh 3d", "late CO", .33, "Only a third of the pot", "The bet is small this time. How many of your hands may you give up?", "Such a small bluff pays as soon as 25 of 100 fold. So most of your pairs have to call, and even ace high."),
  S("f3", "BTN", "BB", "Td 7s 2h 5c Qc", "led BTN", .75, "They took over", "You checked the flop. Then they bet the 4th card, and now they can bet again.", "Low pairs are nearly half of what you have here. If all of them fold, every bluff pays. So some of them call, and your top pairs always do."),
  S("f4", "BB", "CO", "Jh 9c 5s 2s Kc", "late CO", 1.5, "One and a half times the pot", "150 chips into 100. The bigger the bet, the more you may fold. But how much is that?", "Against this bet you may fold about 60 of 100 hands that beat a bluff. Top pair still calls. Of the weaker pairs only a few do."),
  S("f5", "CO", "BTN", "Qd 8c 3s 5h 2d", "againonce", .75, "A quiet 4th card", "They raised again before the flop and bet the first 3 cards. Then they checked. And now they can bet after all.", "Whoever checks the 4th card seldom has much. So here even ace high calls quite often."),
  S("f6", "CO", "BTN", "6c Js 4d Kh 3d", "again", .33, "A big pot, a small bet", "The pot is huge, and they can bet a third of it.", "Only the size of the bet against the pot counts. How many chips that is does not matter. So most of your pairs call, as in every other pot."),
  S("f7", "BTN", "BB", "5s 2s 5h Ah 3s", "led BTN", 1.5, "Everybody has an ace", "More than half of your hands are a pair of aces. And the bet is one and a half times the pot.", "When all aces call, they never bluff again. When all aces fold, they always do. So a part of them calls, and the others have to go, although they are nearly the same hand."),
  S("f8", "CO", "BTN", "Ts 4h 9s Js 9h", "again", 1, "A table full of dangers", "2 nines, 3 spades, and straights everywhere. They can put in all of their chips.", "How good a hand is hangs on the table. Here even top pair loses to too much, so it folds. You call from three of a kind on."),
  S("w1", "SB", "BB", "Qs 8d 3c 5h Jh", "blinds", 1, "You are first", "You have bet twice, and you are first again. Say what bets now. And say what calls when you check and they bet.", "When all good hands bet, they know that your check is weak, and they bet every time. So a few really good hands check and wait. They protect all the others."),
  S("w2", "BB", "CO", "Jd 6s 5s Qh 2c", "led CO", .75, "The wait", "They checked the flop, and you bet the 4th card. Now the last one is here, and you are first.", "Your very best hands check here: they bet often enough for you, and then you call. Top pairs bet by themselves, and the hands that have missed bet with them."),
  S("w3", "SB", "BB", "Ah Td 6c 2s 2h", "blinds", .75, "Half of it aces", "About half of your hands have an ace, and that is top pair. A two on the last card changed little.", "All of these aces bet, and they carry nearly all of your bluffs. What checks is the middle: your second pairs, and most of them call afterwards."),
  S("w4", "SB", "BB", "9d 8h Th 4c 7d", "blinds", .75, "4 to a straight", "Ten, nine, eight and seven: every jack and every six makes a straight. And you are first.", "Among the good hands only straights bet. Three of a kind and two pair check and call. And now and then a straight checks as well, so that they cannot be sure."),
  S("w5", "SB", "BB", "9s 7c Kd 3h 9d", "blinds", 1, "The quiet one", "The last card is another nine. They called you twice. Who has more nines?", "They have them. So you check nearly everything, even your best hands, and call with those. Whoever is behind should not make the pot bigger."),
  S("w6", "SB", "BB", "Qh 7h Jd 2s 5d", "blinds", 1, "Hearts that never came", "2 hearts on the flop, and no 3rd one came. You have bet twice, and you are first.", "Hands that have nothing at all bluff first. Missed hearts bluff seldom: while you hold them, the other one does not, and those are the hands that would fold."),
  S("w7", "BB", "BTN", "9h 4d Jd 8d 9s", "big", .75, "Check, and be ready", "You raised again before the flop and bet the first 3 cards. Then both of you checked, and you are first.", "Your weaker pairs check, and all of them call. They are too good for a bluff and too small for a bet, and that is just what a check with a call is for."),
  S("w8", "SB", "BB", "Kc 6s 4h 7c 7h", "blinds", 1.5, "The last plan", "One and a half times the pot, and you are first. You have every kind of hand.", "The best hands mostly wait, top pairs bet, and what has nothing bets with them. The middle checks, and most of it gives up. If you got close to this, nobody can take much from you any more."),
];
const byId = id => LIST.find(s => s.id === id), of = m => LIST.filter(s => s.m === m);
const Faceup = { LIST, byId, of, KINDS, CHAPTERS, kinds, groups, table, open, judge, worth, each, stars, NEED, against, alone, why, story, names, POT };
if (node) { module.exports = Faceup; return; }

/* ---------- the page with all chapters ---------- */
const St = root.Store, UI = root.UI, { $, $$, md, esc, num, icon, cards, slideTo, along, say } = UI, pages = root.PAGES = root.PAGES || [], pg = () => root.Page, NAMES = Object.keys(CHAPTERS), COLOR = { catch: ["#0e6b45", "#1f4fbf"], take: ["#1f4fbf", "#7a1f5c"], bet: ["#7c2d12", "#1f4fbf"], call: ["#5b21b6", "#0e6b45"], both: ["#8c3040", "#23306b"] };
// what is kept of a situation (store.js): [plans, the lowest price of a first plan, the last one, day], prices in tenths of a chip
const rec = id => St.s.faceup[id] || null, best = s => { const c = rec(s.id); return c ? stars(c[1] / 10, s.m) : 0; }, star = on => `<svg viewBox="0 0 24 24" class="${on ? "on" : ""}" aria-hidden="true"><path d="M12 2.800l2.800 5.900 6.400.8-4.700 4.400 1.200 6.400L12 17.200l-5.700 3.100 1.200-6.400L2.800 9.500l6.400-.8z"/></svg>`, row = n => `<span class="wt-stars" role="img" aria-label="${n} of 3 stars">${[1, 2, 3].map(k => star(k <= n)).join("")}</span>`;
const count = () => { const L = LIST.filter(s => rec(s.id)), own = L.filter(s => !CHAPTERS[s.m].open); return { n: L.length, all: LIST.length, stars: L.reduce((a, s) => a + best(s), 0), next: LIST.find(s => !rec(s.id)) || LIST.find(s => best(s) < 3) || null, cost: own.length ? own.reduce((a, s) => a + rec(s.id)[1], 0) / own.length / 10 : null }; };
const ABOUT = { catch: "Their plan lies on the table: you see how often each kind of hand bets. Which of yours call?", take: "Now you see which of their hands call. Which of yours bet?", bet: "From here on it is your plan that lies on the table. They have checked. How often does each kind of hand bet?", call: "They can bet now, and they know which hands you would fold. So which ones call?", both: "You are first. What bets, what checks, and what calls when they bet after your check?" };
function page() {
  const { view, room, light, before } = pg(), n = count(), nx = n.next; light("#7c2d12", "#1f4fbf");
  view.innerHTML = room(`<nav class="crumbs">${pg().back("train", "Practice")}</nav><header class="page-head"><h1>Face up</h1><p>At a table you play one hand after the other. Good players also think about all the hands that they could have: how many of them bet here, and how many of those are bluffs?</p><p>Here you make such a plan for the last card and lay it on the table. The other one reads it and finds the best answer with every hand. Only your 2 cards stay hidden. The less they can take from you, the better your plan is.</p></header>${before("lc-missed")}
    <section class="stack fu-all">${nx ? `<a class="courserow wide" href="#faceup-${nx.id}"><span class="cr-text"><b>${n.n ? esc(nx.t) : "Begin with their plan"}</b><small>${n.n ? `${n.n} of ${n.all} plans made, ${n.stars} of ${n.all * 3} stars.${n.cost == null ? "" : ` From your own plans they take ${num(Math.round(n.cost * 10) / 10)} of 100 chips on average.`}` : `${n.all} situations in ${NAMES.length} chapters. There are always 100 chips in the middle, so 5 chips are 5 of 100.`}</small></span><span class="st-btn primary small">${n.n ? "Go on" : "Start"}</span></a>` : `<p class="st-glass st-panel">All ${n.all * 3} stars. ${n.cost == null ? "" : `From your own plans they take ${num(Math.round(n.cost * 10) / 10)} of 100 chips on average.`}</p>`}
    <div class="fu-chaps">${NAMES.map((m, k) => { const L = of(m), got = L.reduce((a, s) => a + best(s), 0); return `<section class="st-glass st-panel fu-chap" style="--accent:${COLOR[m][0]};--accent-2:${COLOR[m][1]}"><h2>${k + 1}. ${CHAPTERS[m].t} <small>${got} of ${L.length * 3} stars</small></h2><p class="note">${ABOUT[m]}</p><ol>${L.map((s, i) => `<li><a href="#faceup-${s.id}"${s === nx ? ' class="next"' : ""}><i aria-hidden="true">${i + 1}</i><b>${esc(s.t)}</b>${rec(s.id) ? row(best(s)) : ""}</a></li>`).join("")}</ol></section>`; }).join("")}</div></section>`, "page-room fu-page");
}

/* ---------- one situation ---------- */
/* V: what is on the page. x: the situation (open), plan: how it stands now, first: the judgment of the first plan, which is the one that counts, mine: your plan when the best one is on show */
let V = null;
const often = (v, a, b) => v < .005 ? a : v > .995 ? b : null, chips = v => { const n = Math.round(v * 10) / 10; return `${num(n)} ${n === 1 ? "chip" : "chips"}`; };
// the groups of one of the two as bars. by: how often each of them bets or calls, or null while nobody knows it
const bars = (G, by, verb) => `<ul class="fu-bars" style="--most:${Math.max(...G.list.map(g => g.w))}">${G.list.map((g, i) => { const w = of100(g.w) || 1, v = by && by[i], t = !by ? "" : often(v, verb[0], verb[1]) || `${of100(v)} of 100 ${verb[2]}`; return `<li class="g${g.of}"><b>${esc(g.t)}</b><span>${t}</span><i style="--w:${Math.max(.02, g.w)};--v:${by ? v : 0}" aria-hidden="true"><u></u></i><small>${w} of 100</small></li>`; }).join("")}</ul>`;
const VERB = { call: ["folds", "calls", "call"], bet: ["checks", "bets", "bet"] };
function one(id) {
  const s = byId(id); if (!s) return pg().go("faceup"); const { view, room, light } = pg(), C = CHAPTERS[s.m], L = of(s.m), x = open(s); light(...COLOR[s.m]); V = { s, C, x, plan: x.nodes.map(() => x.mine.list.map(() => 0)), first: null, now: null, mine: null };
  view.innerHTML = room(`<header class="crumbs table-head"><a class="st-btn glass small back" href="#faceup">${icon("left")}<span class="hide-s">All plans</span></a><h1>${esc(s.t)}</h1><span class="count">${L.indexOf(s) + 1} of ${L.length}<span class="hide-s">: ${esc(low(C.t))}</span></span></header>
    <div class="fu-main"><section class="st-glass st-panel fu-tell"><div class="felt"><div class="hand">${cards(x.board, { fresh: true })}</div><span class="pot"><span class="chip"></span>100</span></div><p class="q">${esc(s.say)}</p><dl>${story(s).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}.</dd></div>`).join("")}<div><dt>Now</dt><dd>${{ catch: `They bet ${x.bet} chips into 100.`, take: `You can bet ${x.bet} chips into 100.`, bet: `You can bet ${x.bet} chips into 100, or check.`, call: `They can bet ${x.bet} chips into 100.`, both: `You are first. A bet is ${x.bet} chips into 100, for you and for them.` }[s.m]}</dd></div></dl></section>
    <section class="st-glass st-panel fu-mine"><h2>${C.open ? "Your answer" : "Your plan"} <small>${C.open ? "for every hand you can have" : { bet: "how often each of them bets", call: "how often each of them calls", both: "for every hand you can have" }[s.m]}</small></h2><div class="fu-rows"></div><p class="note fu-sum" aria-live="polite"></p><p class="note fu-key" hidden><u></u>${C.open ? "The green frame is the better answer." : "The green mark is where the best plan stands."}</p><div class="st-actions"><button type="button" class="st-btn primary" data-fu="show">${C.open ? "That is my answer" : "Lay it on the table"}</button></div></section>
    <section class="st-glass st-panel fu-say" hidden aria-live="polite"></section>
    <section class="st-glass st-panel fu-theirs"></section></div>`, "page-room fu-room"); V.el = $(".fu-main", view); rows(); theirs(); total();
  $("[data-fu=show]", V.el).onclick = lay;
}
// your groups, each with its line. In the open chapters a line has 2 ends and nothing in between
function rows() {
  const { x, C, plan, s } = V, does = x.nodes.map((id, k) => s.m === "call" || s.m === "catch" || k ? "call" : "bet"), box = $(".fu-rows", V.el); box.classList.toggle("double", does.length > 1);
  box.innerHTML = (does.length > 1 ? '<div class="fu-cap" aria-hidden="true"><span></span><span>Bets at once</span><span>Calls after a check</span></div>' : "") + x.mine.list.map((g, i) => `<div class="fu-row g${g.of}" data-g="${i}"><button type="button" class="fu-name" aria-expanded="false"><b>${esc(g.t)}</b><small>${of100(g.w) || 1} of 100</small></button>${does.map((d, k) => C.open
    ? `<div class="st-chips fu-two" role="group" aria-label="${esc(g.t)}">${VERB[d].slice(0, 2).map((t, v) => `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${plan[k][i] === v}">${t[0].toUpperCase() + t.slice(1)}</button>`).join("")}</div>`
    : `<label class="fu-line"><span class="sr">${esc(g.t)}: how many of 100 ${VERB[d][2]}${does.length > 1 ? k ? " after a check" : " at once" : ""}</span><input type="range" min="0" max="100" step="5" value="${of100(plan[k][i])}" data-k="${k}"><u hidden></u><output></output></label>`).join("")}<p class="fu-in" hidden></p><em class="fu-off"></em></div>`).join("");
  $$(".fu-row", box).forEach(el => {
    const i = +el.dataset.g, nm = $(".fu-name", el), p = $(".fu-in", el); nm.onclick = () => { p.hidden = !p.hidden; nm.setAttribute("aria-expanded", String(!p.hidden)); const L = names(x, "mine", i), what = x.mine.list[i].k.map(k => KINDS[k].what).filter(Boolean).join("; or "); p.textContent = (what ? `${what[0].toUpperCase()}${what.slice(1)}. ` : "") + L.slice(0, 14).join(", ") + (L.length > 14 ? ` and ${L.length - 14} more` : ""); };
    $$("input", el).forEach(e => { along(e); e.oninput = () => { set(+e.dataset.k, i, e.value / 100); }; }); $$("[data-v]", el).forEach(b => { b.onclick = () => { set(+b.dataset.k, i, +b.dataset.v); }; });
  }); lines();
}
function set(k, i, v) { V.plan[k][i] = v; V.mine = null; lines(); total(); if (V.first) again(); }
// what stands at the end of each line
function lines() {
  const { x, plan, s } = V; $$(".fu-row", V.el).forEach(el => { const i = +el.dataset.g; $$("input", el).forEach(e => { const k = +e.dataset.k, v = plan[k][i], d = VERB[s.m === "call" || k ? "call" : "bet"]; if (+e.value !== of100(v)) slideTo(e, of100(v)); e.nextElementSibling.nextElementSibling.textContent = often(v, d[0], d[1]) || `${of100(v)} of 100`; }); $$("[data-v]", el).forEach(b => b.setAttribute("aria-pressed", String(plan[+b.dataset.k][i] === +b.dataset.v))); if ($$("input", el).length > 1) el.classList.toggle("gone", plan[0][i] > .995); });
}
// one line under the plan: what it adds up to
function total() {
  const { x, plan, s } = V, B = sum(x, g => plan[0][g]); $(".fu-sum", V.el).textContent = s.m === "call" || s.m === "catch" ? `${of100(B)} of 100 hands call, ${100 - of100(B)} fold.` : s.m === "both" ? `${of100(B)} of 100 hands bet. ${100 - of100(B)} check, and ${of100(sum(x, g => (1 - plan[0][g]) * plan[1][g]))} of those call a bet.` : `${of100(B)} of 100 hands bet, ${100 - of100(B)} check.`;
}
// the other one: what they can have, and as soon as they have read your plan, what they do with it
function theirs() {
  const { x, C, s, now } = V, el = $(".fu-theirs", V.el), G = x.theirs, F = now ? now.foe : C.open ? worth(x, V.plan).foe : null, verb = s.m === "take" || s.m === "bet" ? "call" : "bet";
  el.innerHTML = `<h2>${C.open ? "Their plan" : now ? "Their answer" : "The other one"} <small>${C.open ? "it lies on the table" : now ? "the best one there is" : "what they can have"}</small></h2>${s.m === "both" && now ? `<h3>When you bet</h3>${bars(G, F[0] || G.list.map(() => 0), VERB.call)}<h3>When you check</h3>${bars(G, F[1] || G.list.map(() => 0), VERB.bet)}` : bars(G, F && F[0] || (now ? G.list.map(() => 0) : null), VERB[verb])}${C.open || now ? "" : '<p class="note">They wait for your plan. When it lies on the table, they answer with every hand as well as they can.</p>'}`;
}
const cost = c => c < .05 ? "nothing" : chips(c);
// the plan lies on the table: the first one counts
function lay() {
  const { s, x, C, plan } = V, j = judge(x, plan), a = alone(x, plan); V.first = { j, a, words: why(x, plan, j, a) }; V.now = j; St.faceup(s.id, j.cost); $("[data-fu=show]", V.el).closest(".st-actions").hidden = true; V.el.classList.add("laid"); $(".fu-key", V.el).hidden = false; marks(); theirs(); told();
  say(`${j.stars} of 3 stars. ${head(j)}`); const el = $(".fu-say", V.el); UI.onto([[el]], true); $("[data-fu=next]", el).focus({ preventScroll: true }); // on a wide window it stands beside the plan, where the story was
}
const head = j => V.C.open ? j.cost < .5 ? "You take everything that this plan gives away" : `You leave ${chips(j.cost)} of 100 on the table` : j.cost < .5 ? "Nobody can take anything from this plan" : `They take ${chips(j.cost)} of 100 from you`;
function told() {
  const { s, first, now } = V, L = LIST, nx = L[L.indexOf(s) + 1], el = $(".fu-say", V.el); el.hidden = false; const same = now === first.j;
  el.innerHTML = `<div class="fu-head">${row(first.j.stars)}<h2>${head(first.j)}</h2></div><p class="fu-now"></p>${first.words.map(t => `<p>${md(t)}</p>`).join("")}<p class="fu-then">${esc(s.then)}</p><div class="st-actions"><button type="button" class="st-btn primary" data-fu="next">${nx ? "Next" : "All plans"}</button><button type="button" class="st-btn glass" data-fu="best"></button></div>`;
  $("[data-fu=next]", el).onclick = () => { location.hash = nx ? "faceup-" + nx.id : "faceup"; }; $("[data-fu=best]", el).onclick = swap; if (!same) again(); label();
}
const label = () => { const b = $("[data-fu=best]", V.el); if (b) b.textContent = V.mine ? "Back to my plan" : V.C.open ? "Show the best answer" : "Show the best plan"; };
// the best plan and yours, by turns
function swap() { const to = V.mine || V.x.best, back = V.mine ? null : V.plan.map(p => p.slice()); V.plan = to.map(p => p.slice()); V.mine = back; lines(); total(); again(); label(); }
// after the first answer the lines stay alive: every move shows at once what it changes
function again() { const j = V.now = judge(V.x, V.plan), p = $(".fu-now", V.el); theirs(); label(); if (p) p.innerHTML = md(V.mine ? `**The best plan:** they take ${cost(j.cost)}.`.replace("The best plan:** they take nothing", V.C.open ? "The best answer:** more is not in it" : "The best plan:** they take nothing") : `**As it stands now:** ${V.C.open ? `you leave ${cost(j.cost)}` : `they take ${cost(j.cost)}`}.`); }
// where the best plan has each line, and what a line costs by itself
function marks() {
  const { x, C, first, s } = V, A = C.open ? against(x, 0, worth(x, V.plan).S) : null; $$(".fu-row", V.el).forEach(el => { const i = +el.dataset.g, c = first.a.reduce((y, p) => y + p[i], 0); $$("u", el).forEach((u, k) => { u.hidden = false; u.style.setProperty("--at", x.best[k][i]); }); $$("[data-v]", el).forEach(b => b.classList.toggle("good", x.best[0][i] === +b.dataset.v)); $(".fu-off", el).textContent = `${A ? `wins ${of100(A[i])} of 100` : ""}${c >= .3 ? `${A ? ", " : ""}costs ${chips(c)}` : ""}`; el.classList.toggle("off", c >= .3); });
}
const card = () => { const n = count(); return `<a class="courserow wide" href="#faceup"><span class="cr-text"><b>Face up</b><small>${n.n ? `${n.n} of ${n.all} plans made, ${n.stars} of ${n.all * 3} stars.` : "A plan for all the hands that you could have on the last card, and somebody who reads it."}</small></span><span class="st-btn glass small">Open</span></a>`; };
pages.push({ re: /^faceup(?:-([ctbfw]\d+))?$/, tab: "train", run: m => m[1] ? one(m[1]) : page() });
Object.assign(Faceup, { count, card }); root.Faceup = Faceup;
})(typeof self !== "undefined" ? self : this);
