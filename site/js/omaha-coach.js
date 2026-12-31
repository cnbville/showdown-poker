/* The coach at the Omaha table. After the flop it looks ahead: it deals the others hands they can hold after what they did, lets the next cards fall, and plays every move of yours on to the end of the hand, about 2,000 times with
   the same cards for each of them. The others act the way they do at the table (omaha-bots.js), and you go on like a steady player. So a price is what a move earned less than the best one. It never looks at a closed card.
   Before the flop there is too much still to come for that. There the numbers were counted beforehand, on hands played out from every seat (tools/omaha-rates.js). In Node it exports the same object. */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, P = node ? require("./poker.js") : root.Poker, Tb = node ? require("./table.js") : root.Table, B = node ? require("./bots.js") : root.Bots, O = node ? require("./omaha.js") : root.Omaha, Ob = node ? require("./omaha-bots.js") : root.OmahaBots, { ID, CARD, mix } = Tb;
const ids = L => L.map(c => ID[c]), SLOT = { fold: 0, check: 1, call: 1, bet: 2, raise: 2 };

/* ---------- what the others can hold ---------- */
/* Hands at random that fit the board, with what each of them was worth on every street so far. The same ones for everybody, so they are kept.
   Whoever goes on mostly holds one of the better hands. So those are in here more often than they are dealt, and each of them counts for less: the best 4 and the next 11 of 100 on this board, then the best 6 and the best 30 of
   100 before the flop. With 960 hands taken by the start alone, a big pot rested on about 30 of them, and another 960 changed a price by 3 big blinds.
   H: the cards, x: the place before the flop, f: what they are worth, by street, base: for how much each one counts */
const PART = [[.96, 240], [.85, 280], [.06, 200], [.3, 260], [2, 300]], EMPTY = [0, 0, 900, 1200, 1700], pools = new Map();
function pool(board) {
  const key = board.join("."), had = pools.get(key); if (had) return had; if (pools.size > 24) pools.clear(); const now = board.length ? O.look(board) : null, rng = P.seeded(board.reduce((a, x) => Math.imul(a, 37) + x + 5 >>> 0, 11)), want = now ? PART.map(p => p[1]) : EMPTY, full = want.reduce((a, b) => a + b, 0), got = want.map(() => 0), all = want.map(() => 0), H = new Uint8Array(full * 4), x = new Float64Array(full), of = new Uint8Array(full); let n = 0;
  // on some boards so many hands are equal that none of them is among the best 4 of 100. Then that part stays empty
  for (let t = 0; t < 14 && n < full; t++) { const D = O.deal(512, board, rng); for (let i = 0; i < 512 && n < full; i++) { const a = D[i * 4], b = D[i * 4 + 1], c = D[i * 4 + 2], d = D[i * 4 + 3], v = O.start([a, b, c, d]), m = now ? O.below(now.ref, O.best(now.R, a, b, c, d)) : 0, g = m > PART[0][0] ? 0 : m > PART[1][0] ? 1 : v < PART[2][0] ? 2 : v < PART[3][0] ? 3 : 4; all[g]++; if (got[g] === want[g]) continue; got[g]++; H.set(D.subarray(i * 4, i * 4 + 4), n * 4); x[n] = v; of[n++] = g; } }
  const dealt = all.reduce((a, b) => a + b, 0), at = k => [H[k * 4], H[k * 4 + 1], H[k * 4 + 2], H[k * 4 + 3]], p = { H, at, n, x, base: Float64Array.from({ length: n }, (_, k) => all[of[k]] / dealt / got[of[k]] * n), f: [null] }; for (let s = 1; s + 2 <= board.length; s++) { const L = O.look(board.slice(0, s + 2)); p.f[s] = Array.from({ length: n }, (_, k) => O.read(L, H[k * 4], H[k * 4 + 1], H[k * 4 + 2], H[k * 4 + 3])); } pools.set(key, p); return p;
}
// how likely seat j holds each hand of the pool after what they did, up to log entry end. dead: cards that somebody else is known to hold
function holds(T, j, dead, end) {
  const p = pool(ids(T.board)), s = T.seats[j], style = Ob.kind(s), w = Float64Array.from(p.base), D = new Uint8Array(52); dead.forEach(c => { D[c] = 1; });
  for (let k = 0; k < p.n; k++) { const i = k * 4; if (D[p.H[i]] || D[p.H[i + 1]] || D[p.H[i + 2]] || D[p.H[i + 3]]) w[k] = 0; }
  // 1 of 200 moves could come from any hand. A share of the move itself, not a fixed number, or a third of those who raise only with the best 3 of 100 hands would hold rubbish
  const o = new Float64Array(p.n); T.log.slice(0, end == null ? undefined : end).forEach((e, at) => { if (e.i !== j || !e.pot || !(e.a in SLOT)) return; const q = Ob.facts(T, j, at), a = SLOT[e.a]; let m = 0, t = 0; for (let k = 0; k < p.n; k++) if (w[k]) { m += w[k] * (o[k] = Ob.odds(style, q, e.s ? p.f[e.s][k] : p.x[k])[a]); t += w[k]; } if (m > 0) for (let k = 0; k < p.n; k++) if (w[k]) w[k] *= .995 * o[k] * t / m + .005; });
  let sum = 0; for (let k = 0; k < p.n; k++) sum += w[k]; return { p, w, sum };
}
/* The same for everybody who is still in. Those who folded had 4 cards each as well, and mostly not the ones that go well with this board. With 5 people that is up to 16 cards of 45,
   so the good ones are more likely with those who stayed. Without this the coach promised about a big blind too much on the last card */
function range(T, me, foes) {
  const mine = ids(T.seats[me].cards), lost = new Float64Array(52); T.seats.forEach((s, j) => { if (j === me || !s.pos || !s.fold) return; const { p, w, sum } = holds(T, j, mine); if (sum) for (let k = 0; k < p.n; k++) if (w[k]) for (let i = 0; i < 4; i++) lost[p.H[k * 4 + i]] += w[k] / sum; });
  return foes.map(j => { const h = holds(T, j, mine), { p, w } = h; h.sum = 0; for (let k = 0; k < p.n; k++) { if (w[k]) for (let i = 0; i < 4; i++) w[k] *= Math.max(.05, 1 - lost[p.H[k * 4 + i]]); h.sum += w[k]; } return h; });
}

/* What somebody has on a board, in five parts, for the lists next to the table: 0 nothing, 1 a big draw, 2 one pair of their own, 3 two pair or three of a kind, 4 a straight or better. What lies on the table for everybody is nobody's own.
   R: the ranks of all pairs of cards on this board, f: what the hand is worth there */
const PARTS = ["Nothing yet", "A big draw", "One pair", "Two pair or three of a kind", "A straight or better"];
function part(R, h, board, f) {
  let v = 0, x = 0, y = 0; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) { const w = R[h[i] * 52 + h[j]]; if (w > v) { v = w; x = h[i] % 13; y = h[j] % 13; } } const c = v >> 20, on = r => board.reduce((n, b) => n + (b % 13 === r ? 1 : 0), 0);
  const p = c > 3 ? 4 : c === 3 ? x === y || on(x) > 1 || on(y) > 1 ? 3 : 0 : c === 2 ? x !== y && on(x) && on(y) ? 3 : 2 : c === 1 && (x === y || on(x) || on(y)) ? 2 : 0; return p < 3 && Ob.draw({ street: board.length - 2 }, f) ? 1 : p;
}
const partOf = (hole, board) => { const b = ids(board), h = ids(hole), L = O.look(b); return part(L.R, h, b, O.read(L, ...h)); };
// for everybody still in: [seat, the shares of the five parts], out of the hands that fit their moves
function could(T, me) {
  const b = ids(T.board), R = O.look(b).R, A = numbers(T, me); return A.foes.map((j, k) => { const { p, w, sum } = A.H[k], g = p.g || (p.g = []), L = g[T.street] || (g[T.street] = Array.from({ length: p.n }, (_, n) => part(R, p.at(n), b, p.f[T.street][n]))), o = [0, 0, 0, 0, 0]; for (let n = 0; n < p.n; n++) o[L[n]] += w[n] / sum; return [j, ...o]; });
}

/* ---------- one hand, played on ---------- */
/* The table in short: numbers by seat. A real table keeps a log and names, which is too slow for thousands of hands. The rules are those of table.js (tools/test-omaha.js compares both) */
function short(T) {
  const s = T.seats, L = T.log; let agg = 0, lead = -1, prev = -1; L.forEach(e => { if (e.a === "bet" || e.a === "raise") { if (e.s < T.street) prev = e.i; else { agg++; lead = e.i; } } });
  return { n: s.length, dealt: s.reduce((a, x) => a + (x.pos ? 1 : 0), 0), btn: T.btn, street: T.street, bet: T.bet, step: T.step, raises: T.raises, dead: T.dead, bb: T.bb, unit: T.unit, turn: T.turn, agg, lead, prev, inn: s.map(x => x.in), all: s.map(x => x.all), st: s.map(x => x.stack), out: s.map(x => x.fold), done: s.map(x => x.done), acted: s.map(x => x.acted) };
}
const copy = S => ({ ...S, inn: S.inn.slice(), all: S.all.slice(), st: S.st.slice(), out: S.out.slice(), done: S.done.slice(), acted: S.acted.slice() });
const rich = (S, i) => { for (let k = 0; k < S.n; k++) if (k !== i && !S.out[k] && S.st[k] > 0) return true; return false; };
const owes = (S, i) => { if (rich(S, i)) return Math.max(0, S.bet - S.inn[i]); let top = 0; for (let k = 0; k < S.n; k++) if (k !== i && !S.out[k] && S.inn[k] > top) top = S.inn[k]; return Math.max(0, top - S.inn[i]); };
const pot = S => { let a = S.dead; for (let k = 0; k < S.n; k++) a += S.all[k]; return a; };
const reach = (S, i, call) => { const top = S.all[i] + call; let a = S.dead; for (let k = 0; k < S.n; k++) a += k === i ? S.all[k] : Math.min(S.all[k], top); return a; }; // what seat i can win of it
function seek(S, i) {
  let live = 0; for (let k = 0; k < S.n; k++) if (!S.out[k]) live++; if (live < 2) return -2;
  for (let k = 1; k <= S.n; k++) { const j = (i + k) % S.n; if (!S.out[j] && S.st[j] > 0 && !S.done[j] && (rich(S, j) || owes(S, j) > 0)) return j; } return -1;
}
const put = (S, i, n) => { n = Math.min(n, S.st[i]); S.st[i] -= n; S.inn[i] += n; S.all[i] += n; };
const most = (S, i, owe) => Math.min(S.inn[i] + S.st[i], Math.max(S.bet + S.step, Math.floor((S.bet + pot(S) + owe) / S.unit) * S.unit));
const mayRaise = (S, i) => S.acted[i] !== S.raises && S.inn[i] + S.st[i] > S.bet && rich(S, i);
function act(S, i, a, to) {
  const owe = owes(S, i); if (a === 0) S.out[i] = true; else if (a === 1 || !mayRaise(S, i)) put(S, i, owe);
  else { const max = most(S, i, owe), least = Math.min(max, S.bet + S.step); to = Math.round(to / S.unit) * S.unit; to = to >= max ? max : Math.max(least, to); const by = to - S.bet; put(S, i, to - S.inn[i]); S.bet = to; if (by >= S.step) { S.step = by; S.raises++; } S.agg++; S.lead = i; for (let k = 0; k < S.n; k++) if (k !== i) S.done[k] = false; }
  S.done[i] = true; S.acted[i] = S.raises; return seek(S, i);
}
function next(S) { S.street++; S.bet = 0; S.step = S.bb; S.raises = 0; S.agg = 0; if (S.lead >= 0) S.prev = S.lead; S.lead = -1; for (let k = 0; k < S.n; k++) { S.inn[k] = 0; S.done[k] = false; S.acted[k] = -1; } return seek(S, S.btn); }
const isLast = (S, i) => { const d = j => (j - S.btn - 1 + S.n) % S.n; for (let k = 0; k < S.n; k++) if (k !== i && !S.out[k] && d(k) > d(i)) return false; return true; };
// the same facts as Bots.askPost
function facts(S, i, who, im, kinds) {
  const call = Math.min(owes(S, i), S.st[i]), all = reach(S, i, call), before = Math.max(1, all - call), opp = S.out.reduce((a, x, k) => a + (k !== i && !x ? 1 : 0), 0), f = call / before; let img = 0, prey = 0; if (im) { if (call && S.lead === im.me && i !== im.me) img = im.doubt; else if (!call && opp === 1 && i !== im.me && !S.out[im.me]) prey = im.soft; }
  return { own: who.own, n: S.dealt, by: S.lead >= 0 && S.lead !== i && kinds && kinds[S.lead] !== "you" ? kinds[S.lead] : "", img, prey, street: S.street, opp, agg: S.agg, done: S.lead >= 0 && !S.st[S.lead], lead: S.prev === i, call, pot: all, f, last: isLast(S, i), stack: S.st[i] };
}
// what seat me gets back in the end. score: the rank of everybody's hand
function paid(S, me, score) {
  if (S.out[me]) return 0; let live = 0; for (let k = 0; k < S.n; k++) if (!S.out[k]) live++; if (live === 1) return pot(S); let from = 0, got = 0;
  for (;;) { let l = Infinity; for (let k = 0; k < S.n; k++) if (!S.out[k] && S.all[k] > from && S.all[k] < l) l = S.all[k]; if (l > S.all[me]) return got; let size = from ? 0 : S.dead, top = -1, n = 0; for (let k = 0; k < S.n; k++) { size += Math.max(0, Math.min(S.all[k], l) - from); if (!S.out[k] && S.all[k] >= l) { if (score[k] > top) { top = score[k]; n = 1; } else if (score[k] === top) n++; } } if (score[me] === top) got += size / n; from = l; }
}
// how a player picks the size, as in OmahaBots.decide
function sizeOf(S, i, style, own, q, r) { const max = most(S, i, q.call), all = S.inn[i] + S.st[i]; let to = !q.call ? pot(S) * Math.max(.25, Math.min(1, Ob.POST[style].size[Math.floor(r() * 3)] * (own ? own.big : 1))) : S.bet + (max - S.bet) * (r() < .7 ? 1 : .6); if (to > all * .72 && max >= all) to = all; return to; }

/* ---------- looking ahead ---------- */
const quickRng = a => () => { a = a + 0x6D2B79F5 >>> 0; let t = Math.imul(a ^ a >>> 15, a | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
/* Plays every move on from here. moves: [{ a: 0 fold, 1 check or call, 2 bet or raise, to }]. Gives back for each move ev: what it earns in chips, folds: how often everybody gave up at once, won: how often you win when somebody stays (a shared pot counts as your part of it),
   and for all of them E: how often your hand is the best one in the end if everybody stays, sd: by how much two moves can be apart by luck. rounds: how many hands.
   plan() gives the work in pieces: step() does one of them and says true when it was the last one. ahead() does them all at once */
function ahead(T, me, moves, rounds) { const J = plan(T, me, moves, rounds); while (!J.step()); return J.result(); }
function plan(T, me, moves, rounds) {
  const board = ids(T.board), mine = ids(T.seats[me].cards), S0 = short(T), foes = T.seats.map((s, i) => i !== me && s.pos && !s.fold ? i : -1).filter(i => i >= 0), H = range(T, me, foes), sums = H.map(h => { const c = new Float64Array(h.p.n); let a = 0; for (let k = 0; k < h.p.n; k++) c[k] = a += h.w[k]; return c; });
  const seed = mix(T.hand, T.log.length, me, ...board, ...mine), rng = quickRng(seed), im = { me, ...(B.image(T, me) || { doubt: 0, soft: 0 }) }, style = T.seats.map((s, i) => i === me ? "you" : Ob.kind(s)), who = T.seats.map((s, i) => i === me ? {} : { own: s.own });
  const used = new Uint8Array(52); [...board, ...mine].forEach(c => { used[c] = 1; }); const deck = []; for (let c = 0; c < 52; c++) if (!used[c]) deck.push(c);
  const pick = k => { const c = sums[k], x = rng() * c[c.length - 1]; let a = 0, b = c.length - 1; while (a < b) { const m = a + b >> 1; if (c[m] < x) a = m + 1; else b = m; } return a; };
  // the ways the board can go on: on the flop every card for the turn with some for the river
  const worlds = []; if (T.street === 3) worlds.push([]); else if (T.street === 2) deck.forEach(c => worlds.push([c])); else deck.forEach(c => { const d = deck.filter(x => x !== c); for (let k = 0; k < 6; k++) { const i = k + Math.floor(rng() * (d.length - k)), y = d[i]; d[i] = d[k]; d[k] = y; worlds.push([c, y]); } });
  const n = Math.max(1, Math.round((rounds || 2000) / worlds.length)), tot = moves.map(() => 0), sq = moves.map(() => 0), folds = moves.map(() => 0), wins = moves.map(() => 0), own = [null, O.read(O.look(board.slice(0, 3)), ...mine)]; for (let s = 2; s <= T.street; s++) own[s] = O.read(O.look(board.slice(0, s + 2)), ...mine); let E = 0, N = 0, at = 0; const vals = moves.map(() => 0);
  const step = () => {
    const add = worlds[at++], L = [null, null, null, null], full = [...board, ...add]; if (T.street < 2) L[2] = O.look(full.slice(0, 4), true); if (T.street < 3) L[3] = O.look(full, true); const R = (L[3] || O.look(full)).R, myF = own.slice(); for (let s = T.street + 1; s < 4; s++) myF[s] = O.read(L[s], ...mine);
    for (let g = 0; g < n; g++) {
      // cards for the others: likely ones, that nobody else holds and that do not come later
      const cards = {}, f = {}, now = {}, taken = new Set(add); let ok = true; for (let k = 0; k < foes.length && ok; k++) { let t = 0; for (; t < 12; t++) { const h = pick(k), p = H[k].p, i = h * 4, c = [p.H[i], p.H[i + 1], p.H[i + 2], p.H[i + 3]]; if (c.some(x => taken.has(x))) continue; c.forEach(x => taken.add(x)); cards[foes[k]] = c; f[foes[k]] = []; now[foes[k]] = p.f[T.street][h]; break; } if (t === 12) ok = false; } if (!ok) continue; cards[me] = mine;
      const score = new Array(S0.n).fill(-1); let top = -1, tie = 0; score[me] = O.best(R, ...mine); foes.forEach(j => { const v = score[j] = O.best(R, ...cards[j]); if (v > top) { top = v; tie = 1; } else if (v === top) tie++; }); E += score[me] > top ? 1 : score[me] === top ? 1 / (tie + 1) : 0; N++; const s0 = Math.floor(rng() * 4294967296);
      for (let m = 0; m < moves.length; m++) {
        if (!moves[m].a) { vals[m] = 0; continue; } const r = quickRng(s0), S = copy(S0), had = S.st[me]; let i = act(S, me, moves[m].a, moves[m].to), first = true;
        for (;;) {
          if (i === -2) break; if (i === -1) { if (first) first = false; if (S.street === 3) break; i = next(S); continue; }
          const st = S.street, q = facts(S, i, who[i], im, style), w = i === me ? myF[st] : st === T.street ? now[i] : f[i][st] || (f[i][st] = O.read(L[st], ...cards[i])), p = Ob.odds(style[i], q, w), x = r();
          i = act(S, i, x < p[0] && q.call ? 0 : x < p[0] + p[1] || !mayRaise(S, i) ? 1 : 2, x < p[0] + p[1] ? 0 : sizeOf(S, i, style[i], who[i].own, q, r)); if (S.out[me]) break;
        }
        vals[m] = paid(S, me, score) - (had - S.st[me]); if (first && i === -2 && !S.out[me]) folds[m]++; else if (vals[m] > 0) { let t = 1; for (const j of foes) if (!S.out[j] && score[j] === score[me]) t++; wins[m] += 1 / t; }
      }
      const base = vals.reduce((a, b) => a + b, 0) / vals.length; for (let m = 0; m < moves.length; m++) { tot[m] += vals[m]; sq[m] += (vals[m] - base) ** 2; }
    }
    return at >= worlds.length;
  };
  const result = () => ({ N, E: N ? E / N : 0, moves: moves.map((m, k) => ({ ...m, ev: N ? tot[k] / N : 0, folds: N ? folds[k] / N : 0, won: N > folds[k] ? wins[k] / (N - folds[k]) : 0 })), sd: Math.sqrt(sq.reduce((a, b) => a + b, 0) / Math.max(1, N * moves.length)) / Math.sqrt(Math.max(1, N)), foes, H, own: own[T.street] }); return { step, result };
}

/* ---------- the advice ---------- */
const chips = (n, bb) => bb === 2 ? String(n) : n.toLocaleString("en-US"), per = x => Math.round(x * 100) + "%", some = x => `about ${per(x)}`, halves = x => { const h = Math.round(x * 2) / 2; return h < 1 ? "half a big blind" : h === 1 ? "1 big blind" : `${h} big blinds`; }, cap = w => w[0].toUpperCase() + w.slice(1);
const list = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1], lot = (pot, bb) => Math.max(.22 * pot, 2 * bb), KIND = ["a high card", "a better pair", "two pair", "three of a kind", "a straight", "a flush", "a full house", "four of a kind", "a straight flush"];
// what you hold, what beats it now and what can still come: the first sentences of every reason
function held(hole, board) {
  const has = O.tell(hole, board), V = O.rivals(hole, board), D = O.outs(hole, board), mine = Tb.best4(hole, board).score[0], cards = 5 - board.length; let t = `You have ${has}.`;
  if (V.nuts) t += cards ? " Nothing beats that right now." : " Nothing beats that."; else if (mine > 1) { const up = Object.keys(V.by).map(Number).filter(k => k > mine && (V.by[k] > 3 || V.better < 9)).slice(0, 2); t += up.length ? ` ${cap(list(up.map(k => KIND[k])))} beat${up.length > 1 ? "" : "s"} you.` : ` Only a better ${["", "pair", "two pair", "three of a kind", "straight", "flush", "full house", "four of a kind", "straight flush"][mine]} beats you.`; }
  if (cards && D.any > 4 && mine < 6) { const p = []; if (D.straight) p.push(`${D.straight} a straight`); if (D.flush) p.push(`${D.flush} a flush`); if (D.full) p.push(`${D.full} a full house or better`); t += ` ${cap(p.length > 1 ? `of the ${D.left} cards that can come, ${list(p.map((x, i) => i ? x : x.replace(" ", " make ")))}` : p[0].replace(" ", " of the " + D.left + " cards that can come make "))}${mine > 2 || V.nuts ? "" : D.best === D.any ? ", and then it is the best hand there can be" : D.best > 2 ? `. With ${D.best} of them you would hold the best hand there can be` : D.best ? "" : ", but never the best hand there can be"}.`; }
  return { t, has, V, D, mine };
}
// a spot as a word: the cards, the chips, what everybody did and how they play. A lesson shows the same hand against other people
const kept = new Map(), mark = (T, me) => `${T.hand}/${T.log.length}/${me}/${T.seats[me].cards.join("")}/${T.board.join("")}/${T.seats.map(s => s.stack + (s.fold ? "f" : "") + Ob.kind(s)[0]).join()}/${T.log.map(e => e.i + (e.a || "")[0]).join("")}`;
// the numbers of a spot after the flop. extra: a size that somebody has really chosen. It gets the same cards, so it is worked out alone and put beside the others
let job = null;
function begin(T, me, key) {
  const L = Tb.legal(T), top = L.max, of = x => Tb.fit(T, L.call ? T.bet + (top - T.bet) * x : Tb.pot(T) * x), moves = L.call ? [{ a: 0 }, { a: 1 }] : [{ a: 1 }]; if (L.raise) [...new Set((L.call ? [.55, 1] : [.5, .75, 1]).map(of))].sort((a, b) => a - b).forEach(to => moves.push({ a: 2, to })); return { key, ...plan(T, me, moves) };
}
const keep = (key, A) => { if (kept.size > 40) kept.clear(); kept.set(key, A); return A; };
function numbers(T, me, extra) {
  const key = mark(T, me); let A = kept.get(key); if (!A) { const J = job && job.key === key ? job : begin(T, me, key); while (!J.step()); A = keep(key, J.result()); if (job === J) job = null; }
  if (!extra || !Tb.legal(T).raise || A.moves.some(m => m.a === 2 && m.to === extra)) return A; const more = kept.get(key + "/" + extra); return more || keep(key + "/" + extra, { ...A, moves: [...A.moves, ...ahead(T, me, [{ a: 2, to: extra }]).moves].sort((a, b) => a.a - b.a || (a.to || 0) - (b.to || 0)) });
}
// the same quietly in the background, in pieces so small that nothing on the page stands still for it. Whoever moves sooner does not wait for it: numbers() does the rest at once
function think(T, me) {
  if (!T.street || T.over || kept.has(mark(T, me)) || job && job.key === mark(T, me)) return; const J = job = begin(T, me, mark(T, me)), go = () => { if (job !== J) return; for (const from = Date.now(); Date.now() - from < 7;) if (J.step()) { keep(J.key, J.result()); job = null; return; } setTimeout(go, 14); }; setTimeout(go, 14);
}
// and for somebody who looks for a hand (hard.js): a function that does the next piece, and says true when the numbers are there
function prepare(T, me) { const key = mark(T, me); if (kept.has(key)) return () => true; const J = begin(T, me, key); return () => { if (!J.step()) return false; keep(key, J.result()); return true; }; }
const never = (x, w) => x < .01 ? `almost never ${w}` : x > .99 ? `${w} almost every time` : `${w} ${some(x)} of the time`;
function later(T, me, extra) {
  const s = T.seats[me], bb = T.bb, L = Tb.legal(T), A = numbers(T, me, extra), h = held(s.cards, T.board), pot = Tb.pot(T), foes = A.foes, many = foes.length > 1, who = !many ? T.seats[foes[0]].name : foes.length === 2 ? foes.map(j => T.seats[j].name).join(" and ") : `${["", "", "", "three", "four", "five"][foes.length]} players`, river = T.street === 3, need = L.call ? L.call / (Tb.reach(T, me, L.call) + L.call) : 0;
  const fold = A.moves.find(m => !m.a), call = A.moves.find(m => m.a === 1), ups = A.moves.filter(m => m.a === 2), noise = Math.max(1.6 * A.sd, .1 * bb, .03 * pot), up = ups.filter(m => m.to !== extra || ups.length === 1).reduce((a, m) => !a || m.ev > a.ev + noise * .5 ? m : a, null), top = Math.max(...A.moves.map(m => m.ev)), g = m => { const d = top - m.ev; return d <= noise ? "best" : d <= lot(pot, bb) * .5 && d < 3 * bb || d <= bb ? "ok" : "mistake"; };
  const best = [...A.moves].sort((a, b) => a.a - b.a).reduce((a, m) => !a || m.ev > a.ev + (m.a === 2 ? noise : 0) ? m : a, null), act = L.call ? "raise" : "bet", E = `Against what ${who} can hold you ${never(A.E, "win")}`, gone = m => many ? m.folds < .01 ? "at least one of them nearly always stays" : m.folds > .99 ? "they all fold almost every time" : `they all fold ${some(m.folds)} of the time` : `${who} ${never(m.folds, "folds")}`, stay = m => `${gone(m)}${m.folds > .99 ? "" : `, and when ${many ? "somebody stays" : "they stay"} you ${never(m.won, "win")}`}`, big = m => halves(Math.abs(m.ev) / bb);
  const W = (m, why, how) => ({ grade: g(m), why: `${h.t} ${why}`, how: how || "", ev: m.ev }), out = { A, h, pot, foes: foes.length, E: A.E, need, noise, up, target: up ? up.to : 0, topic: h.mine < 4 && h.D.any > 5 ? "omadraw" : L.call ? "omaface" : "omabet", omaha: 1, top: best };
  if (L.call) {
    const enough = A.E >= need, price = `${E}, and a call has to win ${per(need)}`;
    out.call = W(call, call.ev >= 0 ? enough ? `${price}. That is enough${best.a === 2 && top - call.ev > noise ? ", but a raise earns more" : ""}.` : `${price}. That alone is too little, but ${river ? "it is close" : "when your cards come, you win more than what is in the middle now"}.` : enough ? `${price}. That looks like enough, but${river ? " they mostly bet this much with better hands" : " you have to pay again on the next cards, and mostly better hands stay with you"}. A call loses ${big(call)} on average.` : `${price}. That is too little.`);
    out.fold = W(fold, best.a ? `${best.a === 2 ? "A raise" : "A call"} earns ${big(best)} on average, and a fold gives that away.` : `${price}. ${enough ? "But played on to the end no move earns anything here." : "That is too little, so let it go."}`);
  } else { out.call = W(call, best.a === 1 ? up ? `If you bet, ${stay(up)}. ${up.won < .5 ? "So a bet mostly builds a pot for a better hand." : "A check keeps the weaker hands in."}` : E + "." : `${E}. A bet earns more: ${stay(best)}.`); out.fold = { grade: "mistake", why: `${h.t} A check costs nothing, so never fold here.`, how: "" }; }
  // the words for a bet or a raise to any size
  out.sized = m => W(m, `If you ${act} ${m.to === (up && up.to) ? "" : `${L.call ? "to " : ""}${chips(m.to, bb)} `}${stay(m).replace(/^/, "").trim()}. ${best !== m && top - m.ev <= noise ? best.a === 2 ? "Another size is just as good." : best.a ? `A ${L.call ? "call" : "check"} is just as good.` : "A fold is just as good." : best.a === 2 ? A.E > .5 ? river ? "Worse hands can still pay you." : "Let the draws and the weaker hands pay now." : river || m.folds > .3 || A.E < 1.05 / (foes.length + 1) ? `Together that is worth more than ${L.call ? "a call" : "a check"}.` : "The pot grows while you have good chances." : best.a === 1 ? L.call ? "A call earns more." : "A check earns more." : "That is too little for such a price."}`.replace(/(If you (?:bet|raise)(?: to)?(?: [\d,]+)?) /, "$1, ").replace(/ ,/g, ","), `${L.call ? "Raise to" : "Bet"} about ${chips(m.to, bb)}.`);
  if (up) out.raise = out.sized(up); return out;
}
/* ---------- before the flop ---------- */
/* What a call and a raise of the full pot earn against a fold, in big blinds, by the place of the hand (the middle of each part in AT). Counted with tools/omaha-rates.js on hands that were played out to the end, from every seat.
   first: nobody is in. limped: somebody only called. raise: one raise in front of you. again: two raises. back: somebody raised back after your own raise */
const AT = [.0144, .02, .0233, .0327, .0497, .0896, .1611, .2477, .3577, .5073, .7999], CHIPS = [7, 18, 38, 98], BEFORE = {
  "again first": { c: [[4.8, 4.8, 4.8, 4.8, 1.8, 1.8, 0, 0, 0, 0, 0], [4.7, 2.1, 2.1, 2.1, -0.4, -0.4, -0.4, -0.4, -0.4, -4.6, -4.6], [20.2, 4.4, 4.4, -4, -4, -4, -4, -4, -4, -4, -4], [30.1, 20.7, 20, -5.7, -5.7, -5.7, -5.7, -5.7, -5.7, -5.7, -5.7]], r: [[4.6, 2.5, 2.5, 2.5, -2.2, -2.2, -2.2, -2.2, -2.2, -2.2, -2.2], [5.6, 1.4, 1.4, 1.4, -3.2, -3.2, -3.2, -3.2, -4.9, -6.8, -6.8], [26.4, 4.8, 4.8, -1.1, -7, -7, -7.5, -7.5, -7.5, -7.5, -7.5], [48.2, 33.2, 33.2, 7.6, -13.8, -13.8, -13.8, -13.8, -13.8, -13.8, -18.6]] },
  "again last": { c: [[3.6, 3.6, 3.6, 3.6, 0.5, 0.5, -1.2, -1.2, -1.2, -1.2, -1.2], [4.6, 2, 2, 2, -0.4, -0.4, -0.4, -0.4, -0.4, -4.6, -4.6], [18.8, 3, 3, -5.3, -5.3, -5.3, -5.3, -5.3, -5.3, -5.3, -5.3], [30.5, 21, 20.1, -1.2, -1.2, -1.2, -2.4, -2.4, -2.4, -5.3, -5.3]], r: [[3.6, 1.4, 1.4, 1.4, -3.3, -3.3, -3.3, -3.3, -3.3, -3.3, -3.3], [4.9, 0.7, 0.7, 0.7, -3.9, -3.9, -3.9, -3.9, -5.6, -7.5, -7.5], [25.3, 3.8, 3.8, -2.2, -8.1, -8.1, -8.5, -8.5, -8.5, -8.5, -8.5], [48.3, 33.3, 33.3, 7.6, -13.7, -13.7, -13.7, -13.7, -13.7, -13.7, -18.6]] },
  "back first": { c: [[5.8, 5.8, 3.6, 3.6, 3.5, 3.2, 3.2, 2.7, 2.5, 2.3, 1.4], [10.8, 9.8, 6.5, 6.5, 5.8, 2.4, 2.4, 2.4, 2.4, 1.4, 1.4], [14.5, 12.3, 8.8, 8.8, 4.3, 2, 2, 2, 1.7, 0, -1.3], [26.4, 19.8, 8.1, 8.1, -2, -2, -2, -2, -2, -4.5, -4.5]], r: [[3.9, 3.9, 0.8, 0.8, 0.4, 0.4, 0.4, -1.2, -1.2, -1.3, -3.3], [8.1, 7.2, 2.8, 2.8, 0.3, -1.3, -2.1, -2.1, -3.4, -5, -5], [14, 10.4, 6.3, 4.8, 2.5, -5.5, -5.5, -5.5, -5.5, -6.9, -8.4], [40.2, 24.7, 19.5, 3.2, -9.2, -11, -12.7, -14.9, -14.9, -15.6, -18.3]] },
  "back last": { c: [[6.6, 6.6, 4.4, 4.4, 4.3, 3.9, 3.9, 3.3, 3.3, 2.7, 2.2], [11.2, 10.1, 6.8, 6.8, 6.2, 2.9, 2.8, 2.8, 2.3, 2.3, 2.3], [15.1, 8.6, 8.6, 8.6, 3.7, 1.5, 1.5, 1.5, 1.1, -0.5, -1.9], [24.6, 24.6, 8.1, 8.1, -0.9, -0.9, -0.9, -0.9, -0.9, -3.3, -3.3]], r: [[4.4, 4.4, 1.2, 1.2, 0.9, 0.9, 0.9, -0.7, -0.7, -0.8, -2.7], [8.3, 7.3, 3.2, 3.1, 0.3, -1.2, -2, -2, -3.4, -4.8, -4.8], [13.4, 9.7, 5.7, 4.1, 1.8, -6.2, -6.2, -6.2, -6.2, -7.6, -9], [39.3, 24, 18.7, 2.4, -9.7, -15.9, -15.9, -15.9, -15.9, -16.4, -19.1]] },
  "first BTN": { c: [[1.7, 1.7, 1.3, 1.3, 0.9, 0.6, 0.5, 0.1, 0.1, 0.1, -0.4], [2.8, 2.7, 2.7, 1.3, 1.3, 0.5, 0.5, 0.5, -0.2, -0.2, -0.2], [4.2, 4.1, 2.9, 2.6, 1.5, 1.1, 0.8, 0.3, 0.3, 0.1, -0.2], [5.6, 5, 5, 2.3, 2.3, 1.1, 0.6, 0.6, -0.1, -0.2, -0.3]], r: [[2.2, 2.2, 1.7, 1.7, 1.6, 0.9, 0.9, 0.3, 0.3, -0.1, -0.6], [4.1, 3.2, 3.2, 2, 2, 1.2, 1.2, 0.9, 0.3, 0, -0.4], [4.6, 4.4, 2.6, 2.5, 1.1, 1.1, 1.1, 0.9, 0.8, 0.6, -0.1], [5.4, 4.7, 4.7, 4.5, 2.1, 2.1, 1.5, 1.5, 1.1, 0.2, 0.1]] },
  "first CO": { c: [[2.5, 1.5, 1.4, 1.4, 1, 0.8, 0.3, 0.3, -0.2, -0.2, -0.5], [4.2, 3.1, 3.1, 1, 1, 0.9, 0.8, -0.1, -0.2, -0.2, -0.4], [4.4, 4.4, 2.3, 2.3, 1.7, 1.1, 0.9, 0.4, -0.1, -0.2, -0.4], [6, 5, 5, 2.7, 1, 1, 0.8, 0.8, -0.1, -0.1, -0.2]], r: [[3.1, 2.7, 1.6, 1.6, 1.6, 0.9, 0.7, 0.3, 0.2, -0.4, -0.7], [3.8, 3.2, 3.2, 1.5, 1.5, 0.8, 0.8, 0.4, 0.3, -0.1, -1], [4, 4, 1.7, 1.7, 1.7, 0.4, 0.4, 0.4, -0.2, -0.2, -0.5], [6.4, 5.5, 4.5, 4.3, 1.9, 1.9, 1.4, 1.4, 0.3, 0.3, -0.3]] },
  "first HJ": { c: [[2.8, 2.1, 1.3, 1.3, 1.1, 0.6, 0.5, -0.1, -0.1, -0.5, -0.5], [3.5, 3.5, 3, 1, 1, 0.6, 0.4, -0.1, -0.4, -0.4, -0.4], [4.8, 4.8, 3.2, 1.6, 1.6, 1.1, 0.5, 0.3, -0.1, -0.1, -0.4], [9.4, 6.2, 5, 3.2, 2.4, 0.9, 0.7, 0.7, -0.4, -0.4, -0.5]], r: [[3.2, 2.6, 1.8, 1.8, 1.8, 1, 0.7, 0.2, 0.2, -0.2, -0.5], [4, 3.4, 3.4, 1.8, 1.8, 0.9, 0.9, 0.5, 0.1, -0.1, -0.7], [4.1, 4.1, 2.4, 1.2, 1.2, 0.6, 0.6, 0.4, 0, 0, -0.5], [7.8, 5.7, 4.1, 3.9, 1.6, 1.6, 1.1, 1.1, -0.4, -0.4, -0.4]] },
  "first SB": { c: [[1.7, 1.7, 1.6, 1.6, 1.3, 0.7, 0.6, 0.6, 0.5, 0.1, 0.1], [1.9, 1.9, 1.9, 1.7, 1.3, 0.9, 0.7, 0.5, 0, 0, 0], [3.2, 3.2, 2, 2, 1.2, 0.9, 0.6, 0.2, 0, 0, -0.3], [4.9, 4.9, 4.9, 2.7, 0.9, 0.9, 0.5, 0.5, 0.1, -0.2, -0.2]], r: [[2.5, 2.5, 2.1, 2.1, 1.9, 1.2, 1, 0.9, 0.9, 0, -0.2], [3.4, 3.4, 3.4, 1.9, 1.9, 1.2, 1.2, 0.9, 0.5, 0, -0.4], [4.2, 4, 3.2, 1.9, 1.3, 0.9, 0.9, 0.8, 0.3, 0.3, -0.2], [3.9, 3.9, 3.9, 3.7, 1.4, 1.4, 0.8, 0.8, -0.1, -0.1, -0.6]] },
  "first UTG": { c: [[2.4, 2.1, 1.3, 1.3, 1, 0.5, 0.4, -0.2, -0.2, -0.2, -0.5], [4.2, 4.2, 3.4, 1.1, 1.1, 0.4, 0.4, -0.1, -0.5, -0.5, -0.5], [5.5, 5.5, 3.9, 2, 1.1, 1, 0.7, -0.1, -0.1, -0.3, -0.3], [9.4, 9.4, 4.3, 4.3, 0.7, 0.7, 0.7, 0.5, 0.1, -0.3, -0.5]], r: [[3.2, 2.2, 1.7, 1.7, 1.7, 0.9, 0.6, 0.1, 0.1, -0.5, -0.9], [3.8, 3.8, 3.2, 1.5, 1.5, 0.6, 0.6, 0.3, 0.1, -0.6, -1.2], [4.2, 3.7, 3.7, 1.9, 0.6, 0.6, 0.6, 0.3, 0.2, 0.1, -0.7], [8.3, 8.3, 3.7, 3.7, 1.8, 1.8, 1.2, 1.2, 0.1, 0.1, -1]] },
  "limped BB": { c: [[3, 2.4, 2.4, 2.4, 1.8, 1.7, 1.4, 1.4, 1.2, 1.2, 1], [3.5, 3.1, 3.1, 3.1, 2.5, 1.8, 1.5, 1.5, 1.5, 1.5, 0.8], [4.6, 3.8, 3.8, 3.8, 1.6, 1.6, 1.6, 1.5, 1.1, 1.1, 0.7], [4.8, 3.9, 3.9, 3.4, 2.6, 2.4, 2.4, 1.9, 1.7, 1.2, 1.2]], r: [[4.2, 3.5, 3.5, 2.8, 2.5, 1.7, 1.3, 1.2, 0.8, 0.5, 0], [5.4, 5.4, 4.3, 4.3, 3, 2.1, 2.1, 1.2, 1.2, 1.1, -0.2], [7.9, 5.2, 5.1, 5.1, 2.9, 2.9, 2.6, 1.9, 0.5, 0.5, -0.1], [10.7, 8.4, 8.4, 8.4, 4.3, 4.3, 4.3, 3.7, 2.4, 2.2, 0.2]] },
  "limped SB": { c: [[2.7, 1.7, 1.7, 1.7, 0.9, 0.9, 0.9, 0.9, 0.8, 0.6, 0.3], [3.2, 3.1, 2.4, 2.4, 2, 1.5, 1, 1, 1, 0.6, 0.3], [3.6, 3.6, 3.6, 3.6, 1, 1, 1, 0.8, 0.5, 0.5, 0], [5.1, 3.5, 3.5, 3.3, 1.3, 1.3, 1.3, 1.2, 1, 0.6, 0.2]], r: [[4.4, 3.5, 3.3, 2.7, 2.2, 1.2, 1.2, 0.9, 0.6, 0.2, -0.5], [5, 5, 4.6, 4, 2.7, 2.2, 1.3, 0.8, 0.8, 0.5, -0.6], [7.9, 5.2, 5.1, 5.1, 3.6, 2.7, 2.6, 1.8, 0.4, 0.4, -0.1], [10.4, 7.6, 7.6, 7.6, 3.3, 3.3, 3.3, 3, 1.6, 1.3, -0.7]] },
  "limped early": { c: [[2.2, 1.2, 1.1, 1.1, 0.6, 0.2, 0.2, 0.2, 0.2, -0.3, -0.5], [2.8, 2.7, 2, 2, 1.5, 0.6, 0.5, 0.4, 0.4, 0, -0.4], [5.7, 3.4, 3.4, 3.4, 0.9, 0.9, 0.9, 0.4, 0.4, 0.2, -0.1], [7, 5.5, 3.8, 2.8, 1.2, 1.2, 1.2, 0.6, 0.3, -0.1, -0.2]], r: [[3.7, 2.8, 2.6, 2, 1.5, 0.4, 0.4, 0.4, 0, -0.7, -1.1], [4.6, 4.6, 4, 3.8, 2.3, 1, 1, 0.4, 0.4, 0.2, -1.1], [7, 4.3, 4.2, 4.2, 2.2, 2.2, 1.4, 0.8, -0.5, -0.5, -1], [10.8, 8.1, 7.1, 7.1, 2.8, 2.8, 2.8, 2.5, 1, 0.8, -1.1]] },
  "limped late": { c: [[2.4, 1.9, 1.3, 1.3, 0.8, 0.5, 0.5, 0.5, 0.1, -0.2, -0.3], [2.9, 2.6, 2.2, 2.2, 1.6, 0.7, 0.7, 0.3, 0.3, 0, -0.2], [5.1, 3.7, 3.4, 3.4, 0.8, 0.8, 0.8, 0.8, 0.2, 0.2, -0.1], [6.7, 5.7, 5.5, 2.8, 1.8, 1.8, 1.3, 1.1, 0.4, 0.3, 0.1]], r: [[4.1, 3.5, 2.9, 2.3, 1.7, 0.9, 0.7, 0.6, 0.2, -0.4, -1], [4.6, 4.6, 3.9, 3.9, 2.3, 0.7, 0.7, 0.4, 0.4, 0.1, -0.9], [7.7, 5.1, 4.9, 4.9, 3.7, 1.8, 1.8, 1.8, 0.3, 0.3, -0.1], [11.9, 8.4, 7.8, 7.8, 3.5, 3.5, 3.5, 3.1, 1.7, 1.3, -0.7]] },
  "raise BB 0": { c: [[4.2, 3.1, 3, 2.4, 1.4, 1.4, 0.5, 0.5, 0.4, -0.1, -0.1], [5.4, 5.4, 2, 2, 1.9, 1.2, 1.2, 1.1, 0.2, 0.2, -0.6], [6.6, 3.9, 3.9, 2.7, 0.5, 0.5, 0.5, 0.5, 0.5, 0, -0.6], [8, 5.7, 5.4, 4.9, 3.7, 3.7, 1.1, 1.1, 1.1, 0.7, -0.5]], r: [[4.9, 3.6, 3.6, 2.8, 1, 1, 0.7, 0.1, 0, -0.9, -1.4], [7.9, 6.9, 6.9, 2.5, 2.4, 1.4, 1, 0.2, -1, -1, -2.6], [10.9, 10.4, 6.1, 6.1, 1, 0.8, 0.8, 0.3, -1.1, -2.5, -3.8], [15.4, 12.4, 7.5, 7.5, 1.6, 1.6, -0.9, -1.3, -1.3, -3, -3]] },
  "raise BB 1": { c: [[4.2, 3.5, 2.5, 2.5, 1.4, 1.4, 0.6, 0.6, 0.6, -0.3, -0.3], [5.6, 5.6, 2.1, 2.1, 2.1, 1.3, 1.3, 1.1, 0.4, 0.4, -0.4], [7.1, 4.8, 4.8, 3.1, 1, 1, 1, 1, 1, 0.5, -0.2], [8.4, 6.2, 5.9, 5.9, 2.6, 2.6, 1.7, 1.7, 1.7, 1.2, 0.1]], r: [[5, 3.8, 3.8, 2.9, 0.9, 0.9, 0.8, 0, 0, -1.2, -1.4], [8.3, 7.5, 6.8, 3.1, 2.8, 1.9, 1.4, 0.5, -0.6, -0.6, -2.2], [11.9, 11, 6.7, 6.7, 1.3, 1, 1, 0.5, -1, -2.2, -3.8], [16.2, 12.6, 11.5, 8.9, 2.3, 1.7, -0.2, -0.7, -0.7, -2.7, -2.7]] },
  "raise SB 0": { c: [[3.5, 3, 1.8, 1.8, 0.9, 0.9, 0, 0, -0.1, -0.6, -0.6], [4.8, 4.8, 1.3, 1.3, 1.3, 0.7, 0.7, 0.2, -0.4, -0.4, -1], [7.7, 3.5, 3.5, 2.3, 0.2, 0.2, 0.2, 0.2, 0.2, -0.5, -1], [7.3, 5, 4.8, 4.8, 0.6, 0.6, 0.6, 0.6, 0.4, 0.1, -1.1]], r: [[4.5, 3.6, 3.1, 2.7, 0.7, 0.7, 0.3, -0.2, -0.3, -1.3, -1.3], [7.3, 7.2, 2.4, 2.4, 1.6, 1.1, 0.5, -0.5, -1.4, -1.4, -3], [11.2, 10.1, 5.9, 5.9, 0.8, 0.8, 0.7, 0.1, -1.4, -2.6, -4.1], [14.1, 11.6, 6.8, 6.8, 0.6, -1.1, -1.7, -2.4, -2.4, -4.3, -4.3]] },
  "raise SB 1": { c: [[4, 3.1, 3.1, 2.2, 1.3, 1.3, 0.5, 0.5, 0.2, -0.3, -0.3], [5.1, 5.1, 1.5, 1.5, 1.5, 0.8, 0.8, 0.6, -0.1, -0.1, -0.9], [6.6, 4, 4, 2.7, 0.4, 0.4, 0.4, 0.4, 0.4, 0.1, -0.6], [7.9, 5.6, 5.3, 5.3, 2.2, 2.2, 1.3, 1.1, 1.1, 0.5, -0.7]], r: [[5, 3.6, 3.6, 2.8, 1, 1, 0.6, 0.2, -0.1, -1.2, -1.4], [8.6, 7.7, 7.6, 3.3, 3, 2.2, 1.5, 0.8, -0.3, -0.3, -1.9], [11.2, 10.3, 6, 6, 0.7, 0.5, 0.5, -0.2, -1.5, -2.8, -4.3], [15.6, 12.3, 7.3, 7.3, 1.5, 0.5, -0.7, -1.4, -1.4, -3.3, -3.3]] },
  "raise last 0": { c: [[3.5, 2.7, 2.7, 1.6, 0.9, 0.9, 0.1, 0.1, -0.4, -0.9, -0.9], [4.7, 4.7, 1.2, 1.2, 1.2, 0.6, 0.5, 0.1, -0.2, -0.2, -1.4], [7.5, 4.6, 4, 2.5, 0.3, 0.3, 0.3, 0.3, 0.3, -0.2, -1.1], [8.4, 6.1, 5.8, 5.8, 2.4, 2.4, 1.6, 1.6, 1.5, 1.1, -0.1]], r: [[4.7, 3.6, 3.6, 2.6, 0.8, 0.5, 0.5, 0.1, -0.3, -1.1, -1.3], [7.2, 6.5, 5.2, 2.3, 1.7, 0.8, 0.1, -0.5, -1.6, -1.6, -3.2], [11.4, 9.4, 5.9, 5.9, 0.6, 0.4, 0.4, -0.2, -1.5, -2.9, -4.4], [15.2, 12.3, 7.5, 7.5, 1.7, -0.1, -0.3, -1.3, -1.3, -3, -3]] },
  "raise last 1": { c: [[2.9, 1.9, 1.9, 1, 0.2, 0.2, -0.5, -0.7, -0.9, -1.4, -1.4], [5.3, 5.3, 1.7, 1.7, 1.7, 0.9, 0.9, 0.7, 0, 0, -0.7], [6.7, 3.7, 3.7, 2.3, 0.2, 0.2, 0.2, 0.2, 0.2, -0.3, -1.1], [8, 5.8, 5.5, 5.5, 2.3, 2.3, 1.4, 1.2, 1.2, 0.8, -0.4]], r: [[4.3, 3, 3, 2, 0.4, 0.3, 0.2, -0.7, -0.7, -1.8, -1.9], [7.7, 6.8, 6.8, 2.5, 2.3, 1.3, 0.8, 0, -1.1, -1.1, -2.8], [10.2, 9.4, 5.3, 5.3, 0.1, -0.2, -0.2, -0.7, -2.1, -3.4, -4.9], [15.8, 12.7, 10, 9.3, 2.2, 1.4, -0.1, -0.8, -0.8, -2.7, -2.7]] },
  "two back first": { c: [[7.1, 5.2, 5.2, 5.2, 4.9, 4.9, 4.9, 3.4, 3.4, 3.4, 3.4], [9.4, 8.2, 8.2, 7.8, 3.5, 2.4, 2.4, 2.2, 2.2, 2.2, 2.2], [16.1, 10.9, 10.9, 6.5, -0.7, -0.7, -0.7, -0.7, -2.7, -2.7, -2.7], [20.9, 13.9, 13.9, 11, -4.6, -4.6, -4.6, -4.6, -4.6, -4.6, -4.6]], r: [[5.3, 1.7, 1.7, -0.5, -0.5, -0.5, -0.5, -2.2, -2.6, -3.1, -3.1], [8.1, 6.7, 4.3, 4.3, 0, -0.4, -0.4, -0.4, -1.9, -1.9, -1.9], [18.1, 9, 9, 3.8, -7.2, -7.2, -7.2, -9.2, -9.2, -9.2, -9.5], [24.5, 13.4, 13.4, -6.5, -13.9, -13.9, -14.6, -19.7, -19.7, -19.7, -20]] },
  "two back last": { c: [[5.3, 3.3, 3.3, 3.3, 3.1, 3.1, 3.1, 1.6, 1.6, 1.6, 1.6], [8, 6.9, 6.9, 6.4, 2.2, 1, 1, 0.8, 0.8, 0.8, 0.8], [17.2, 12, 12, 7.5, 0.3, 0.3, 0.3, 0.3, -1.7, -1.7, -1.7], [22.5, 15.5, 15.5, 12.6, -3, -3, -3, -3, -3, -3, -3]], r: [[6, 2.3, 2.3, 0.2, 0.2, 0.2, 0.2, -1.5, -1.9, -2.5, -2.5], [8, 6.6, 4.2, 4.2, 0, -0.4, -0.4, -0.4, -1.9, -1.9, -1.9], [21.4, 12.2, 12.2, 7.1, -3.9, -3.9, -3.9, -6, -6, -6, -6.2], [27.9, 16.9, 16.9, 2.6, -11.6, -11.6, -11.6, -16.2, -16.2, -16.2, -16.2]] },
  "two first BTN": { c: [[2.2, 1.6, 1.6, 1.5, 1.4, 1.3, 0.8, 0.8, 0.8, 0.4, 0.2], [3.1, 2.2, 2.2, 2.2, 1.8, 1.8, 1, 1, 0.6, 0.4, 0.3], [3.6, 3.6, 2.7, 1.7, 1.4, 1.4, 1.3, 0.7, 0.7, 0.5, 0.1], [4, 3.6, 3.6, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.4, 0.3]], r: [[2.4, 2.2, 1.8, 1.8, 1.8, 1.7, 1.1, 1.1, 0.7, 0.7, 0.3], [2.9, 2.5, 2.5, 2.5, 1.9, 1.8, 1.5, 1.4, 0.7, 0.7, 0.4], [4.3, 4, 2.9, 1.6, 1.6, 1.6, 1.6, 1.2, 1.1, 0.9, 0.9], [4.7, 4.1, 3.8, 1.7, 1.7, 1.7, 1.7, 1.6, 1.6, 0.9, 0.8]] },
  "two limped BB": { c: [[2.3, 2.3, 2.3, 1.5, 1.5, 1.5, 1.5, 1.5, 1.2, 1.2, 1], [3.5, 2.2, 2.2, 1.6, 1.6, 1.6, 1.6, 1.4, 1.3, 1.2, 1], [2.5, 2.5, 2.1, 2.1, 1.9, 1.3, 1.3, 1.3, 1.3, 1.2, 0.9], [2.5, 2.5, 2.4, 2.2, 2.2, 1.3, 1.3, 1.3, 1.2, 1.2, 0.8]], r: [[2.7, 2.7, 2.7, 2, 1.9, 1.9, 1.9, 1.5, 1.2, 1.2, 0.5], [5.2, 4.4, 3.3, 2.9, 2.1, 2.1, 2.1, 1, 1, 1, 0.8], [4.3, 3.7, 3.7, 3.7, 3.7, 2, 2, 2, 1.4, 1.4, 0.3], [4.9, 4.7, 4.7, 4.7, 4.7, 2.3, 2.3, 2.3, 1.6, 1.6, -0.4]] },
  "two raise BB 0": { c: [[3.1, 3.1, 3.1, 1.8, 1.8, 1, 1, 1, 0.7, 0.6, 0.3], [4.8, 2.4, 2.4, 2.4, 2.4, 1.5, 1.2, 1.2, 0.1, 0.1, 0.1], [4.5, 2.9, 2.9, 1.2, 1.2, 1.2, 1.2, 1, 0.5, 0.5, 0.4], [4.8, 3, 1.9, 1.9, 1.9, 1.9, 1.9, 0.3, -0.1, -0.1, -0.1]], r: [[3.6, 3.6, 3.6, 2.8, 2, 1.3, 1.3, 1.3, 1.3, 0.5, -0.1], [6.3, 4.8, 4.8, 4.8, 4.1, 3, 1.8, 1.2, 1.2, 0.3, -0.7], [9.5, 6.1, 6.1, 2.9, 2.9, 2.9, 2.9, 0.9, 0.9, 0.8, -2.2], [12.4, 6.5, 6.5, 4.5, 3.9, 2.7, 2.7, 0.2, -1.4, -1.4, -1.4]] }
};
const spot = q => { const where = q.pos === "BB" ? "BB" : q.pos === "SB" ? "SB" : q.last || q.pos === "BTN" ? "last" : "between"; return (q.n === 2 ? "two " : "") + (q.mine ? `back ${q.last ? "last" : "first"}` : !q.raises ? q.limp ? `limped ${q.pos === "BB" ? "BB" : q.pos === "SB" ? "SB" : ["CO", "BTN"].includes(q.pos) ? "late" : "early"}` : `first ${q.pos}` : q.raises === 1 ? `raise ${where} ${Math.min(1, q.callers)}` : `again ${where === "last" ? "last" : "first"}`); };
const between = (L, x) => { if (x <= AT[0]) return L[0]; for (let k = 1; k < AT.length; k++) if (x < AT[k]) return L[k - 1] + (L[k] - L[k - 1]) * (x - AT[k - 1]) / (AT[k] - AT[k - 1]); return L[L.length - 1]; };
const SEAT = { UTG: "under the gun", HJ: "the hijack", CO: "the cutoff", BTN: "the button", SB: "the small blind", BB: "the big blind" };
// what is good about 4 cards and what is not, at most two sentences
function looks(hole) {
  const h = ids(hole), p = O.parts(h), v = hole.map(P.rv), n = {}, su = {}, t = []; v.forEach(x => { n[x] = (n[x] || 0) + 1; }); hole.forEach(c => { (su[c[1]] = su[c[1]] || []).push(P.rv(c)); }); const two = Object.values(su).filter(L => L.length > 1), ace = two.some(L => L.includes(14)), tri = Object.keys(n).find(k => n[k] > 2), name = r => P.RNAME[r].toLowerCase(), rest = p => p.pair + p.suit + p.near;
  if (tri) return `Three ${P.PLUR[tri].toLowerCase()} are worse than two: a hand uses only 2 of your cards, and the third one can no longer come.`;
  // a card that works with none of the others
  const alone = hole.map((c, i) => [c, rest(p) - rest(O.parts(h.filter((x, k) => k !== i)))]).filter(([c]) => n[P.rv(c)] === 1 && su[c[1]].length === 1).sort((a, b) => a[1] - b[1])[0], lost = alone && alone[1] < 1.2 ? `The ${name(P.rv(alone[0]))} works with none of the others, so you really play with 3 cards.` : "";
  if (n[14] === 2) t.push(p.suit < 4 && p.near < 4 ? "Aces are the best pair to start with, but one pair alone seldom wins in Omaha." : "Aces are the best pair, and here the other cards help them."); else if (two.length > 1) t.push(ace ? "Two suits, one of them with the ace: that can become the best flush." : "Two suits give you two ways to a flush."); else if (ace) t.push("The ace has a second card of its suit, and that can become the best flush.");
  if (!t.length && p.near > 6.5) t.push("The cards sit close together, so many boards give you a straight."); else if (p.near > 6.5 && t.length < 2) t.push("They also sit close together."); if (lost && t.length < 2) t.push(lost); if (!t.length) t.push(!two.length ? "No two of them share a suit, so there is no flush for you." : p.near < 3 ? "They seldom make a straight together." : "Nothing about them stands out."); return t.join(" ");
}
const rank100 = x => { const n = Math.round(O.share(x) * 100); return n < 1 ? "Hardly any hand is better." : n > 97 ? "Nearly every hand is better." : n === 1 ? "About 1 of 100 hands is better." : `About ${n} of 100 hands are better.`; };
// what a table says about this hand with these chips: d big blinds stand behind it
function counted(L, x, d) {
  const at = CHIPS.map((c, i) => L && L[i] ? i : -1).filter(i => i >= 0); if (!at.length) return 0; if (d <= CHIPS[at[0]]) return between(L[at[0]], x); for (let k = 1; k < at.length; k++) { const a = CHIPS[at[k - 1]], b = CHIPS[at[k]]; if (d < b) { const w = Math.log(d / a) / Math.log(b / a); return (1 - w) * between(L[at[k - 1]], x) + w * between(L[at[k]], x); } } return between(L[at[at.length - 1]], x);
}
/* A call that ends the betting: it takes your last chips, or the others have none left. Then nothing can come after it, and it only counts how often you win. Boards are dealt against hands that fit what they did */
function showdown(T, me, call) {
  const s = T.seats[me], live = T.seats.map((x, i) => i).filter(i => i !== me && T.seats[i].pos && !T.seats[i].fold), foes = live.filter(i => T.log.some(e => e.i === i && e.pot && (e.a === "call" || e.a === "raise"))); if (!foes.length || call < s.stack && live.some(i => T.seats[i].stack > 0)) return null;
  const mine = ids(s.cards), H = range(T, me, foes), sums = H.map(h => { const c = new Float64Array(h.p.n); let a = 0; for (let k = 0; k < h.p.n; k++) c[k] = a += h.w[k]; return c; }), rng = quickRng(mix(T.hand, T.log.length, me, ...mine)), deck = Array.from({ length: 52 }, (_, i) => i).filter(c => !mine.includes(c)); let E = 0, n = 0;
  for (let t = 0; t < 2600; t++) {
    const used = new Set(), hands = []; for (let k = 0; k < foes.length; k++) for (let u = 0; u < 12; u++) { const c = sums[k], x = rng() * c[c.length - 1]; let a = 0, b = c.length - 1; while (a < b) { const m = a + b >> 1; if (c[m] < x) a = m + 1; else b = m; } const h = H[k].p.at(a); if (h.some(y => used.has(y))) continue; h.forEach(y => used.add(y)); hands.push(h); break; } if (hands.length < foes.length) continue;
    const board = []; while (board.length < 5) { const c = deck[Math.floor(rng() * deck.length)]; if (!used.has(c)) { used.add(c); board.push(c); } } const me_ = Tb.rank4(mine, board); let top = -1, tie = 0; for (const h of hands) { const v = Tb.rank4(h, board); if (v > top) { top = v; tie = 1; } else if (v === top) tie++; } E += me_ > top ? 1 : me_ === top ? 1 / (tie + 1) : 0; n++;
  }
  return n ? { E: E / n, foes } : null;
}
function before(T, me) {
  const s = T.seats[me], L = Tb.legal(T), bb = T.bb, q = B.askPre(T, me), x = O.start(ids(s.cards)), key = spot(q), t = BEFORE[key] || BEFORE[key.replace("two ", "")] || BEFORE["again first"], hold = `You hold ${O.startWords(s.cards)}. ${rank100(x)} ${looks(s.cards)} `, free = L.check, from = q.pos === "UTG" ? SEAT.UTG : `from ${SEAT[q.pos]}`;
  const d = Math.min(s.stack + s.in, Math.max(...T.seats.filter((x, i) => i !== me && x.pos && !x.fold).map(x => x.stack + x.in))) / bb, end = !free && q.raises ? showdown(T, me, L.call) : null, pot = Tb.pot(T), reach = Tb.reach(T, me, L.call), need = L.call / (reach + L.call);
  const c = end ? (end.E * (reach + L.call) - L.call) / bb : counted(t.c, x, d), r = !L.raise || end && L.call < s.stack ? -99 : counted(t.r, x, d), noise = end ? Math.max(.35, .012 * pot / bb) : .35, loose = end ? Math.max(1.6, Math.min(3, .11 * pot / bb)) : 1.6;
  const top = Math.max(c, r, free ? c : 0), g = v => v >= top - noise ? "best" : v >= top - loose && (end || v > -1) ? "ok" : "mistake", say = v => Math.abs(v) <= .35 ? "comes out about even" : `${v > 0 ? "earns" : "loses"} roughly ${halves(Math.abs(v))} on average`, near = v => v >= top - noise, out = { x, spot: key, price: { fold: free ? c : 0, call: c, raise: r > -99 ? r : null }, noise, target: L.max, topic: "omastart", omaha: 1, ...(end ? { E: end.E, need } : {}) }, why = q.mine ? "after this raise" : q.raises ? "against this raise" : q.limp ? "with somebody in already" : from;
  // the move it would make has to earn something. Of two that are worth the same it takes the one with more push
  const best = near(r) && r > 0 ? "raise" : free || near(c) && c > 0 ? "call" : "fold", C = free ? "a check" : "a call", F = v => ({ raise: "A raise", call: cap(C), fold: "A fold" })[v];
  if (end) {
    const who = end.foes.length > 1 ? "they" : T.seats[end.foes[0]].name, price = `This is for all the chips, so it only counts how often you win. Against what ${who} can hold that is ${some(end.E)}, and a call has to win ${per(need)}.`;
    out.call = { grade: g(c), why: `${hold}${price} ${c >= 0 ? "That is enough." : g(c) === "best" ? "That is very close." : "That is too little."}`, how: "" }; out.fold = { grade: g(0), why: `${hold}${price} ${c > noise ? "So a fold gives away chips." : c >= 0 ? "That is very close, so a fold costs next to nothing." : "So let it go."}`, how: "" };
    out.raise = r > -99 ? { grade: g(r), why: `${hold}${price} A raise ${say(r)}.`, how: `Raise to ${chips(L.max, bb)}.` } : null; return out;
  }
  out.raise = r > -99 ? { grade: g(r), why: `${hold}${cap(why)} a raise with cards like these ${say(r)}.${best === "raise" ? "" : near(r) ? ` ${best === "call" ? cap(C) : "A fold"} is just as good.` : best === "call" ? ` ${cap(C)} is better.` : " So let them go."}`, how: `Raise to ${chips(L.max, bb)}.` } : null;
  out.call = { grade: g(c), why: free ? `${hold}${best === "raise" ? r - c > noise ? `A raise earns more here: roughly ${halves(r - c)} on average.` : "A raise is just as good." : "Take the free look at the flop."}` : `${hold}${cap(why)} a call ${say(c)}.${best === "raise" ? r - c > noise ? " A raise earns more." : " A raise is just as good." : best === "fold" ? near(c) ? " A fold is just as good." : " So let them go." : ""}`, how: "" };
  out.fold = { grade: free ? "mistake" : g(0), why: free ? `${hold}A check costs nothing, so never fold here.` : best === "fold" && Math.max(c, r) < -noise ? `${hold}${cap(why)} cards like these lose chips in the long run.` : top > noise ? `${hold}${F(best)} earns roughly ${halves(top)} on average here, and a fold gives that away.` : `${hold}It is close here: no move earns much.`, how: "" }; return out;
}
// every move with its grade, and the one the coach would make. extra: the size that somebody chose
function advise(T, me, known, extra) {
  const L = Tb.legal(T), o = T.street ? later(T, me, extra) : before(T, me), A = { 0: "fold", 1: "call", 2: "raise" }, x = T.street ? A[o.top.a] : ["raise", "call", "fold"].find(k => o[k] && o[k].grade === "best") || "fold"; if (!L.raise) o.raise = null;
  o.best = { a: x === "call" && L.check ? "check" : x, to: x === "raise" ? o.target : 0, why: o[x].why + (o[x].how ? " " + o[x].how : "") }; o.free = L.check; return o;
}
// what a move gives away against the best one, in big blinds, or null where nothing was counted
function cost(T, me, a, to, known, o) {
  const up = a === "raise" || a === "bet"; o = o || advise(T, me, known, up ? to : 0); if (!T.street) { const p = o.price, v = p[up ? "raise" : a === "fold" ? "fold" : "call"], d = Math.max(...Object.values(p).filter(x => x != null)) - v; return v == null ? null : d <= o.noise ? 0 : d; } const m = up ? o.A.moves.find(m => m.a === 2 && m.to === to) : o.A.moves.find(m => m.a === (a === "fold" ? 0 : 1)); if (!m) return a === "fold" ? o.top.ev / T.bb : null; const d = Math.max(...o.A.moves.map(x => x.ev)) - m.ev; return d <= o.noise ? 0 : d / T.bb;
}
// every move with what it gives away: { a, to, c in big blinds, best: the coach's own, all: all your chips }. to: a size that somebody chose
function worth(T, me, to, known) {
  const L = Tb.legal(T), o = advise(T, me, known, to), name = a => a === 2 ? L.bet ? "bet" : "raise" : a ? L.check ? "check" : "call" : "fold", row = (a, n, c, best) => ({ a: name(a), to: a === 2 ? n : 0, c: best ? 0 : c, best, all: a === 2 && L.all && n >= L.max });
  if (T.street) { const top = Math.max(...o.A.moves.map(m => m.ev)); return o.A.moves.map(m => { const d = top - m.ev; return row(m.a, m.to, d <= o.noise ? 0 : d / T.bb, m === o.top); }); }
  const p = o.price, best = o.best.a === "raise" ? 2 : o.best.a === "fold" ? 0 : 1; return (L.check ? [1, 2] : [0, 1, 2]).filter(a => a < 2 || L.raise).map(a => row(a, to || L.max, cost(T, me, ["fold", "call", "raise"][a], to, known, o), a === best));
}
// the verdict on one move, with the words for the size that was chosen
function grade(T, me, a, to, known) {
  const up = a === "raise" || a === "bet", o = advise(T, me, known, up ? to : 0), out = x => ({ grade: x.grade, why: x.why, topic: o.topic, best: o.best, E: o.E, need: o.need }); if (!up || !T.street) return out(o[up ? "raise" : a === "check" ? "call" : a] || o.call);
  const m = o.A.moves.find(m => m.a === 2 && m.to === to) || o.up, x = o.sized(m); if (o.best.a === "raise" && x.grade !== "best" && m !== o.up) { const t = o.up, less = m.to < t.to; x.why = `${o.h.t} A ${Tb.legal(T).call ? "raise" : "bet"} is right, but ${chips(m.to, T.bb)} is ${less ? "too little" : "more than you need"}: ${less ? `${m.folds < t.folds - .03 ? `they fold only ${some(m.folds)} of the time, and ${some(t.folds)} after about ${chips(t.to, T.bb)}` : "the hands that stay pay less than they would"}` : `worse hands fold, and when ${o.foes > 1 ? "somebody stays" : "they stay"} you win only ${some(m.won)} of the time`}. About ${chips(t.to, T.bb)} earns more.`; } return out(x);
}

const OmahaCoach = { CHIPS, showdown, PARTS, part, partOf, could, worth, BEFORE, AT, spot, looks, advise, grade, cost, numbers, think, prepare, held, pool, holds, range, short, copy, act, next, seek, facts, paid, ahead, most, mayRaise, pot, owes };
if (node) module.exports = OmahaCoach; else root.OmahaCoach = OmahaCoach;
})(typeof window !== "undefined" ? window : globalThis);
