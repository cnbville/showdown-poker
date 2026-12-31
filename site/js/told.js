/* A told hand: a lesson says who sits where and what everybody did, and here it becomes a real table. So the lessons, the tools inside them and the coach all count with the same hand.
   And what somebody can hold after each of those moves, name by name. No drawing here, so it also runs in Node.
   A hand: { hero: ["Ah", "Kd"], seat: "BTN", board: ["Kh", "8s", "5s"], moves: "BTN r2.5, BB c, BB k", who: { BB: "mind" }, stack: 100, players: 6 }
   Moves: f fold, k check, c call, b2 a bet of 2 big blinds, r6.5 a raise to 6.5, all everything. Seats that are not named fold, and after the flop they check.
   game: "omaha" for a hand with 4 cards each, and there p is a bet or a raise of the whole pot.
   who: how somebody plays. mind (works out what you can hold), tag, lag, station, rock, or "" for somebody you know nothing about. Without it everybody is "mind". */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, P = node ? require("./poker.js") : root.Poker, Tb = node ? require("./table.js") : root.Table, B = node ? require("./bots.js") : root.Bots, Co = node ? require("./coach.js") : root.Coach, Mi = node ? require("./mind.js") : root.Mind;
const BB = 2, { ID } = Tb, list = h => h.moves.split(",").map(x => x.trim()).filter(Boolean);
const seatOf = (h, p) => { const w = h.who && p in h.who ? h.who[p] : "mind"; return w === "mind" ? { style: "tag", mind: 1 } : { style: w }; };
/* The table after the first n moves (all of them without n), and the next one is up. stay: the next shared card stays in the deck, so that the hand can be looked at right after the last move.
   Closed cards are drawn from a fixed deck: nobody looks at them */
function table(h, n, stay) {
  const L = list(h).slice(0, n == null ? 99 : n), pos = Tb.POS[h.players || 6], used = new Set([...h.hero, ...h.board]), rest = P.shuffle(P.fullDeck().filter(c => !used.has(c)), P.seeded(4)), four = h.game === "omaha", cards = pos.map(p => p === h.seat ? h.hero : [rest.pop(), rest.pop(), ...(four ? [rest.pop(), rest.pop()] : [])]), run = [...h.board]; while (run.length < 5) run.push(rest.pop());
  const T = Tb.create({ ...(four ? { game: "omaha" } : {}), kind: "cash", stack: (h.stack || 100) * BB, sb: 1, bb: BB, seed: 1, btn: pos.indexOf("BTN"), seats: pos.map(p => ({ name: p === h.seat ? "You" : p, you: p === h.seat, stack: (h.stacks && h.stacks[p] || h.stack || 100) * BB, style: p === h.seat ? "" : seatOf(h, p).style })) });
  Tb.deal(T, { btn: pos.indexOf("BTN"), cards, run }); T.seats.forEach(s => { if (!s.you && seatOf(h, s.pos).mind) s.mind = 1; });
  const go = () => { while (T.todo === "street") Tb.step(T); }, at = []; go();
  for (const m of L) {
    const [p, a] = m.split(" "); let guard = 0; while (T.turn >= 0 && T.seats[T.turn].pos !== p && guard++ < 6) { Tb.act(T, T.street ? "check" : "fold"); go(); } if (T.turn < 0) throw new Error("nobody can act any more at: " + m); at.push(T.log.length);
    Tb.act(T, a === "f" ? "fold" : a === "c" ? "call" : a === "k" ? "check" : "raise", a === "all" || a === "p" ? 1e9 : +a.slice(1) * BB || 0); if (!stay || m !== L[L.length - 1] || at.length < L.length) go();
  }
  return { T, me: T.seats.findIndex(s => s.you), bb: BB, at };
}
// the same, and then everybody else checks or folds until it is your turn
function yours(h, n) { const x = table(h, n), T = x.T; let guard = 0; while (T.turn >= 0 && T.turn !== x.me && guard++ < 6) { Tb.act(T, T.street && Tb.legal(T).check ? "check" : "fold"); while (T.todo === "street") Tb.step(T); } if (T.turn !== x.me) throw new Error("your turn never comes"); return x; }
/* What seat j can hold now, as you see it: your own cards and the board are gone from the deck. Your own seat for j: what the others think that you can hold.
   w: a weight for every pair of cards (mind.js), most: the biggest one, names: for each of the 169 names how many of its pairs are still there, from 0 to 1, and kind: what most of them make,
   p: shares of nothing, a draw, a weaker pair, one good pair, more, E: how often you win against all of that */
function read(T, me, j) {
  const board = T.board.map(c => ID[c]), own = me === j, mine = own ? [] : T.seats[me].cards.map(c => ID[c]), dead = new Uint8Array(52); [...board, ...mine].forEach(c => { dead[c] = 1; }); const w = new Float64Array(Mi.N);
  if (T.seats[j].mind || own) { const H = Mi.holds(T, j, T.log.length).sum; for (let h = 0; h < Mi.N; h++) if (!dead[Mi.A[h]] && !dead[Mi.Z[h]]) w[h] = H[h]; }
  else { const R = Co.range(T, j, dead, !!T.seats[j].style); let was = 0; R.w.forEach((s, x) => { w[Mi.pairAt(R.a[x], R.b[x])] = s - was; was = s; }); }
  let sum = 0, most = 0; for (let h = 0; h < Mi.N; h++) { sum += w[h]; if (w[h] > most) most = w[h]; }
  const names = new Float64Array(169), all = new Float64Array(169), kind = new Int8Array(169).fill(-1); for (let h = 0; h < Mi.N; h++) if (!dead[Mi.A[h]] && !dead[Mi.Z[h]]) { all[Mi.CODE[h]]++; names[Mi.CODE[h]] += w[h] / (most || 1); } for (let c = 0; c < 169; c++) names[c] = all[c] ? names[c] / all[c] : 0;
  const out = { w, sum, most, names, all, kind, p: null, E: null }; if (board.length < 3 || !sum) return out;
  const X = Mi.prep(board), p = [0, 0, 0, 0, 0], by = Array.from({ length: 169 }, () => [0, 0, 0, 0, 0]); for (const h of X.live) { const g = X.g[h] & 7; p[g] += w[h] / sum; by[Mi.CODE[h]][g] += w[h] + 1e-9; } by.forEach((b, c) => { kind[c] = b.indexOf(Math.max(...b)); });
  out.p = p; if (!own) out.E = Mi.share(X, [w])[Mi.pairOf(T.seats[me].cards)]; return out;
}
// how many pairs of cards that is, when the likeliest one counts as one
const pairs = r => r.sum / (r.most || 1);
/* Every size of your bet or raise at your turn, and what it does: to, f: part of the pot, fold: how often everybody folds, won: how often you win when somebody stays, ev: what it is worth in big blinds against a check or a fold, all: is it all-in */
function sizes(T, me, list) {
  const L = Tb.legal(T), o = Co.advise(T, me, true), pot = Tb.pot(T), S = Co.scene(T, me, true), base = Co.value(T, me, L.check ? "check" : "fold", 0, true, o), out = [], seen = new Set();
  for (const f of list || [.25, .33, .4, .5, .6, .75, .9, 1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 7, 10, 20]) { let to = L.call ? T.bet + f * (pot + L.call) : f * pot; to = Math.round(to); if (to < L.min) continue; if (to > L.max * .85) to = L.max; if (seen.has(to)) continue; seen.add(to); const x = Co.pushed(T, me, S, to - T.seats[me].in, L.call ? (to - T.bet) / (pot + L.call) : to / pot, !!L.call); out.push({ to, f: L.call ? (to - T.bet) / (pot + L.call) : to / pot, fold: x.folds, won: x.won, ev: (Co.value(T, me, "raise", to, true, o) - base) / T.bb, all: to >= L.max }); if (to >= L.max) break; }
  return { list: out, best: o.best, o, call: L.call ? (Co.value(T, me, "call", 0, true, o) - base) / T.bb : null };
}
/* The hand cut into steps for somebody who watches the seat `of`: each one ends with the last move of that seat on a street. n: moves so far, street: 0 to 3, moves: the new ones as the table wrote them down */
function steps(h, of) {
  const L = list(h), { T } = table(h), j = T.seats.findIndex(s => s.pos === of), moves = [], out = []; let n = 0;
  T.log.forEach(e => { if (e.pot && e.i >= 0 && n < L.length && T.seats[e.i].pos === L[n].split(" ")[0]) { n++; moves.push({ ...e, n, bb: T.bb }); } });
  let from = 0; [0, 1, 2, 3].forEach(st => { const mine = moves.filter(e => e.s === st && e.i === j); if (!mine.length) return; const last = mine[mine.length - 1].n; out.push({ n: last, street: st, moves: moves.slice(from, last).map(e => ({ pos: T.seats[e.i].pos, you: !!T.seats[e.i].you, a: e.a, to: e.to / T.bb, add: e.add, all: e.all })) }); from = last; });
  return out;
}
// moves in words: "you raise to 2.5bb", "the BB calls"
const num = x => String(Math.round(x * 10) / 10), told = m => { const w = m.you ? "you" : `the ${m.pos}`, s = m.you ? "" : "s"; return `${w} ${m.a === "raise" ? m.all ? `go${m.you ? "" : "es"} all-in with ${num(m.to)}bb` : `raise${s} to ${num(m.to)}bb` : m.a === "bet" ? m.all ? `go${m.you ? "" : "es"} all-in for ${num(m.to)}bb` : `bet${s} ${num(m.to)}bb` : m.a + s}`; };
const tell = L => { const t = L.map(told), x = t.length > 1 ? t.slice(0, -1).join(", ") + " and " + t[t.length - 1] : t[0] || ""; return x[0].toUpperCase() + x.slice(1) + "."; };
/* The answer of the coach to a raise with each of the 169 names, for an empty flop. moves: what happened before your turn, as above. Gives back [{ a: fold, call, raise, to, all, why }] in the order of Bots.CODES */
const two = c => c.length === 2 || c[2] === "o" ? [c[0] + "s", c[1] + "h"] : [c[0] + "s", c[1] + "s"];
function answers(h) {
  return B.CODES.map(c => { const x = yours({ ...h, hero: two(c), board: [] }), o = Co.advise(x.T, x.me, true), a = o.best.a === "check" ? "call" : o.best.a, g = o[a] || o[o.best.a]; return { a, to: a === "raise" ? o.best.to / BB : 0, all: a === "raise" && o.best.to >= Tb.legal(x.T).max, why: g ? `${g.why}${g.how ? " " + g.how : ""}` : "", also: ["fold", "call", "raise"].filter(k => k !== a && o[k] && o[k].grade === "best") }; });
}
const Told = { BB, list, table, yours, read, pairs, sizes, steps, tell, told, answers, two };
if (node) module.exports = Told; else root.Told = Told;
})(typeof self !== "undefined" ? self : this);
