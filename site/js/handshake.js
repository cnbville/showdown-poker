/* The Handshake: one winter with 24 last tables. The last people of a tournament stop the clock and talk about the prize money. You say what your chips are worth, find out how the others bargain, name your number, and either you shake hands or you play on with real cards.
   purse.js is the page, tales/handshake.js has the words and the tables.
   Everything about money is counted here, nothing stands in the words: what chips are worth (worth), what somebody would still take (d in the tables: more or less than their chips are worth), and so how much there is to get for you (most).
   Rules only, no drawing, so it also runs in Node */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, Tb = node ? require("./table.js") : root.Table, me = 0;
let W = null; const words = x => x ? (W = x) : W;
// where it is kept: with the tapes (store.js), by these numbers. TRIES: so many numbers you may say at one table
const BASE = 180, END = 205, TRIES = 3, ROW = 6;
const all = () => W ? W.tables : [], byN = n => all()[n - 1] || null, key = n => n === "end" ? END : BASE + n, at = (S, n) => S[key(n)] || null, done = (S, n) => !!(at(S, n) || {}).ok, row = n => Math.ceil(n / ROW), inRow = k => all().map((t, i) => i + 1).filter(n => row(n) === k);
// one table after the other: the story goes on from one to the next
const next = S => { for (let n = 1; n <= all().length; n++) if (!done(S, n)) return n; return 0; }, open = (S, n) => n === "end" ? all().length > 0 && !next(S) : n >= 1 && n <= all().length && (done(S, n) || n === next(S)), count = S => all().filter((t, i) => done(S, i + 1)).length, marks = p => p && p.g ? p.g.filter(Boolean).length : 0;
const sum = L => L.reduce((a, b) => a + b, 0), step = t => t.st || 10, near = (x, st) => Math.round(x / st) * st;

/* ---------- what chips are worth ---------- */
/* Everybody with the same skill: the chance to win is the share of the chips. When the winner is gone, the next place goes to the others in the same way, and so on. Gives back for everybody the chance of each place that is paid */
function places(S, n) {
  const out = S.map(() => new Array(n).fill(0)), go = (left, all, k, p) => { if (k >= n || p < 1e-9) return; left.forEach(i => { const q = p * S[i] / all; if (!q) return; out[i][k] += q; go(left.filter(x => x !== i), all - S[i], k + 1, q); }); };
  const live = S.map((s, i) => i).filter(i => S[i] > 0); go(live, sum(S), 0, 1); return out;
}
const worth = (S, pr) => places(S, pr.length).map(p => p.reduce((a, q, k) => a + q * pr[k], 0));
/* Everything about the money of a table. v: what the chips of each are worth. lim: the least that somebody takes. most: the most that is left for you when all of them get that. ask: what the first question is about, and how far off is still right */
function facts(t) {
  const st = step(t), pr = t.save ? [t.pr[0] - t.save, ...t.pr.slice(1)] : t.pr, v = worth(t.S, pr), pool = sum(pr), lim = v.map((x, i) => i ? x + (t.d || [])[i - 1] || x : 0), most = t.kind ? 0 : Math.floor((pool - sum(lim.slice(1)) + .001) / st) * st, low = pr.length < t.S.length ? 0 : pr[pr.length - 1], a = t.ask ? t.ask.a : v[me];
  return { st, pr, v, pool, lim, most, low, high: pr[0], a, tol: t.ask ? t.ask.tol : Math.max(st, near(.03 * pr[0], st)), fair: near(v[me], st) };
}
// the quick way, for the head: first what is certain, then the rest by the chips. With more people than prizes it gives a big pile too much
const quick = t => { const F = facts(t), n = t.S.length; return F.low + (F.pool - n * F.low) * t.S[me] / sum(t.S); };
// the first offer for you. "even": everybody the same, "chips": the whole money by the chips, or a number
const first = t => { const F = facts(t); return t.off === "even" ? near(F.pool / t.S.length, F.st) : t.off === "chips" ? near(F.pool * t.S[me] / sum(t.S), F.st) : t.off || 0; };
/* What the others get when you get x. Whoever makes the offer (t.by) takes the bigger part of what is over */
function shares(t, x, how) {
  const F = facts(t), n = t.S.length; if (how === "even") return t.S.map(() => F.pool / n).map(y => Math.round(y)); if (how === "chips") return t.S.map(s => near(F.pool * s / sum(t.S), F.st)); if (how === "worth") { const L = F.v.map(y => near(y, F.st)); L[n - 1] += F.pool - sum(L); return L; }
  const rest = F.pool - x, over = rest - sum(F.lim.slice(1)), b = Math.max(1, t.who.indexOf(t.by) + 1), L = F.lim.map((y, i) => i ? n > 2 ? near(y + over * (i === b ? .6 : .4 / (n - 2)), F.st) : rest : x); L[b] += F.pool - sum(L); return L;
}

/* ---------- the talk ---------- */
/* p: { no: [what you thought your chips are worth], by: your answers, one for each question (0 is the right one), s: the numbers you have said, h: what lies on the table for you, e: how many answers were wrong, m: [how it ended, what you got, your place, what a small thing has cost (or how many of 100 you get from somebody), what you won from the pot in the middle, 1 when the clock was stopped once more], g: the 3 marks, ok }
   how: 0 the talk goes on, 1 hands were shaken, 2 you play on, 3 it was decided by a number of another kind (cut, price, swap) */
const fresh = t => ({ q: 0, by: [], no: [], e: 0, ok: 0, m: [], s: [], h: first(t), g: [0, 0, 0], at: 0 });
const early = t => (t.Q || []).filter(q => !q.late), late = t => (t.Q || []).filter(q => q.late), how = p => p.m[0] || 0, got = p => p.m[1] || 0;
function stage(t, p) { if (p.ok) return "end"; if (!p.no.length) return "worth"; if (p.by.length < early(t).length) return "ask"; if (how(p) === 1 && p.by.length < (t.Q || []).length) return "ask"; if (how(p) === 2 || how(p) === 1 && t.save) return "play"; return t.kind || "number"; }
const asked = (t, p) => stage(t, p) === "ask" ? t.Q[p.by.length] : null, tries = (t, p) => (t.hard ? 1 : Math.max(1, TRIES - p.e)) - p.s.length;
// what are your chips worth? One time
function guess(t, p, x) { if (stage(t, p) !== "worth") return null; const F = facts(t); p.no = [Math.round(x)]; p.g[0] = Math.abs(x - F.a) <= F.tol + .001 ? 1 : 0; return { ok: !!p.g[0], a: F.a }; }
/* An answer to what they have just tried. The right one brings them a good step closer, a wrong one costs one of your numbers */
function reply(t, p, j) {
  const q = asked(t, p); if (!q || !q.o[j]) return null; const ok = j === 0, F = facts(t); p.by.push(j); if (!ok) p.e++;
  if (q.late) { const c = q.o[j][2] || 0; p.m[1] -= c; p.m[3] = (p.m[3] || 0) + c; if (stage(t, p) !== "ask") finish(t, p); return { ok, q }; }
  if (!t.kind && ok) p.h = Math.min(F.most, Math.max(p.h, near(p.h + .4 * (F.most - p.h), F.st))); if (t.kind === "never" && p.by.length >= early(t).length) p.m[0] = 2; return { ok, q };
}
/* You say a number. yes: they take it. Otherwise they come closer, and the closer you were, the more: "near", "far", or "off", when it was so much that nobody even answers with a number */
function name(t, p, x) {
  if (stage(t, p) !== "number" || tries(t, p) < 1) return null; const F = facts(t); p.s.push(x); if (x <= Math.max(F.most, p.h)) { shake(t, p, x); return { k: "yes", x }; }
  const far = (x - F.most) / F.pool, k = far <= .03 ? "near" : far <= .1 ? "far" : "off", was = p.h; if (k !== "off" && !t.hard) p.h = Math.max(p.h, Math.min(F.most, near(p.h + (k === "near" ? .55 : .35) * (F.most - p.h), F.st))); return { k, x, was, h: p.h, left: tries(t, p) };
}
const take = (t, p) => stage(t, p) === "number" && p.h ? (shake(t, p, p.h), true) : false;
function shake(t, p, x) { p.m = [1, x, 0, 0]; if (!late(t).length && !t.save) finish(t, p); }
const go = (t, p) => { if (["number", "never", "swap"].includes(stage(t, p))) p.m[0] = 2; };

/* ---------- things that cannot be divided ---------- */
/* cut: you make 2 piles, the other one chooses. { money, her: what the thing is worth to them, mine: to you }. x: so much money lies next to the thing
   price: you name a price for the whole thing. Whoever keeps it pays the other one half of it. { his, mine }
   swap: you give so many out of 100 of your prize and get x out of 100 of theirs. { who, give } */
function result(t, x) {
  if (t.kind === "cut") { const c = t.cut, hers = c.her + x >= c.money - x; return { hers, got: hers ? c.money - x : c.mine + x, them: hers ? c.her + x : c.money - x }; }
  if (t.kind === "price") { const c = t.price, his = x <= c.his; return { hers: his, got: his ? x / 2 : c.mine - x / 2, them: his ? c.his - x / 2 : x / 2 }; }
  const F = facts(t), i = t.who.indexOf(t.swap.who) + 1, fair = t.swap.give * F.v[me] / F.v[i]; return { fair, yes: x <= fair + 1.6, got: 0 };
}
const range = t => t.cut ? [0, t.cut.money / 2, t.cut.st] : t.price ? [t.price.lo, t.price.hi, t.price.st] : [t.swap.lo, t.swap.hi, 1], best = t => { const [a, b, st] = range(t); let m = -1e9; for (let x = a; x <= b; x += st) m = Math.max(m, result(t, x).got); return m; };
function decide(t, p, x) {
  const k = stage(t, p); if (!["cut", "price", "swap"].includes(k)) return null; const r = result(t, x); p.s = [x];
  if (k === "swap") { p.m = [2, 0, 0, r.yes ? x : Math.round(r.fair)]; p.g[2] = Math.abs(x - r.fair) <= 1.6 ? 1 : 0; return r; } p.m = [3, Math.round(r.got), 0, 0]; finish(t, p); return r;
}

/* ---------- how it ended ---------- */
// the 3 marks: you knew what your chips are worth, you saw what they were trying, and you gave nothing away: a handshake for at least what your chips are worth, or no handshake, when somebody who plays well brings home as much from here (t.on) as the others would have paid at most
const fine = t => { const F = facts(t); return t.on == null || t.on >= F.most - F.st; };
function finish(t, p) {
  const F = facts(t), k = how(p); p.g[1] = (t.Q || []).every((q, i) => p.by[i] === 0 || q.late && k !== 1) ? 1 : 0;
  if (t.kind === "cut" || t.kind === "price") p.g[2] = got(p) >= best(t) - (t.cut || t.price).st - .5 ? 1 : 0; else if (t.kind === "never") p.g[2] = got(p) >= F.v[me] - .5 ? 1 : 0; else if (t.kind !== "swap") p.g[2] = k === 1 ? got(p) >= F.v[me] - F.st * .6 && !p.m[3] ? 1 : 0 : fine(t) ? 1 : 0; p.ok = 1;
}
// the game is over: your place, and what the one has won with whom you have swapped
function played(t, p, place, theirs) { const x = prizes(t, p)[place - 1] || 0; p.m[2] = place; if (t.kind === "swap") p.m[1] = Math.round(x * (100 - t.swap.give) / 100 + (theirs || 0) * (p.m[3] || 0) / 100); else if (how(p) === 1) p.m[4] = x; else p.m[1] = x; finish(t, p); }
// what you have brought home, and what your chips were worth at all those tables
const purse = S => all().reduce((a, t, i) => { const p = at(S, i + 1); if (!p || !p.ok || t.thing) return a; a[0] += got(p) + (p.m[4] || 0); a[1] += facts(t).v[me]; return a; }, [0, 0]).map(Math.round);

/* ---------- playing on ---------- */
// after so many hands you know somebody, and how long they think depends on it, too (talk.js). It is always the same for the same person
const pace = name => 7 + [...name].reduce((a, c) => a * 31 + c.charCodeAt(0) & 0xffff, 7) % 12;
// the same people, the same chips, the blinds of that evening. Every `per` hands they go up
function sit(n, seed, p) {
  const t = byN(n), per = t.per || 8, T = Tb.create({ kind: "sng", stack: t.S[me], per, seed, seats: [{ name: "You", you: true, stack: t.S[me] }, ...t.who.map((name, i) => ({ name, style: W.people[name].style, stack: t.S[i + 1] }))] });
  T.prizes = prizes(t, p).slice(); T.hand = per * (t.lv || 0); T.anteAt = 99; T.seats.forEach((s, i) => { if (!i) return; const f = W.people[s.name]; Object.assign(s, { base: s.style, temper: f.temper || 0, gear: "", shift: .05, mood: null, own: { bold: 1, glue: 1, sly: 1, big: 1, at: pace(s.name), ...f.own }, ...(f.mind ? { mind: 1 } : {}), ...(f.ploys ? { ploys: { ...f.ploys }, plot: {} } : {}) }); }); return T;
}
// what is played for: everything, or only what was left in the middle after a handshake
function prizes(t, p) { return t.save && p && how(p) === 1 ? [t.save] : t.pr; }
// what everybody's chips are worth at this moment of the game, in the prizes that are still there to win
function now(T) { const live = T.seats.map((s, i) => i).filter(i => !T.seats[i].place), pr = T.prizes.slice(0, live.length), v = worth(live.map(i => T.seats[i].stack + (T.over ? 0 : T.seats[i].all || 0)), pr); return T.seats.map((s, i) => live.includes(i) ? v[live.indexOf(i)] : T.prizes[s.place - 1] || 0); }
/* Between 2 hands the clock can be stopped once more: everybody takes what the chips are worth now. They say yes when they did not want more than that before, and when a few hands have been played */
const again = (t, T) => !t.kind && !t.save && !t.hard && T.over && !T.end && T.seats[me].stack > 0 && T.hand - (t.per || 8) * (t.lv || 0) >= 6 && t.who.every((n, i) => !T.seats[i + 1].stack || ((t.d || [])[i] || 0) <= 0);
function share(t, p, T) { const x = near(now(T)[me], step(t)); p.m = [2, x, 0, 0, 0, 1]; finish(t, p); return x; }

const Handshake = { words, all, byN, key, at, done, row, inRow, next, open, count, marks, places, worth, facts, quick, first, shares, fresh, early, late, stage, asked, tries, how, got, guess, reply, name, take, go, result, range, best, decide, fine, finish, played, purse, sit, prizes, now, again, share, near, step, sum, BASE, END, TRIES, ROW };
if (node) module.exports = Handshake; else root.Handshake = Handshake;
})(typeof window !== "undefined" ? window : globalThis);
