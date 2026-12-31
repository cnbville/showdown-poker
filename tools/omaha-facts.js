// The numbers in the course "Omaha, card by card", counted once more. node tools/omaha-facts.js [lesson] [all]
// Every line has the lesson, words that stand in it, how to count the numbers behind these words, and what the lesson says. near: how far off a number may be, in points.
// The best moves of the told hands are not here: tools/validate.js asks the coach about every one of them. "What wins at the end" needs whole games: node tools/omaha-facts.js wins
"use strict";
const fs = require("fs"), path = require("path"), J = f => require(path.join(__dirname, "..", "site", "js", f)), P = J("poker.js"), Tb = J("table.js"), B = J("bots.js"), O = J("omaha.js"), Ob = J("omaha-bots.js"), Oc = J("omaha-coach.js"), Td = J("told.js");
const split = s => s ? s.split(" ") : [], ids = s => split(s).map(c => Tb.ID[c]), C = (n, k) => { let x = 1; for (let i = 0; i < k; i++) x = x * (n - i) / (i + 1); return x; }, all = C(52, 4), [only, show] = process.argv.slice(2);
const mix = (deck, n, rng) => { for (let i = 0; i < n; i++) { const j = i + Math.floor(rng() * (deck.length - i)), x = deck[i]; deck[i] = deck[j]; deck[j] = x; } }, without = L => Array.from({ length: 52 }, (_, i) => i).filter(x => !L.includes(x));
// how often 4 cards win when k others hold any cards and all the cards come. board: what lies there already
function wins(hero, k, board = "", n = 24000) { const H = ids(hero), F = ids(board), d = without([...H, ...F]), rng = P.seeded(3), more = 5 - F.length; let e = 0; for (let t = 0; t < n; t++) { mix(d, more + 4 * k, rng); const b = [...F, ...d.slice(0, more)], me = Tb.rank4(H, b); let top = 0, tie = 0; for (let q = 0; q < k; q++) { const i = more + 4 * q, v = Tb.rank4(d.slice(i, i + 4), b); if (v > top) { top = v; tie = 1; } else if (v === top) tie++; } e += me > top ? 1 : me === top ? 1 / (tie + 1) : 0; } return 100 * e / n; }
// how often it is not behind: now, on the flop, and at the end
function holds(hero, board, k, n = 24000) { const H = ids(hero), F = ids(board), d = without([...H, ...F]), rng = P.seeded(3), m0 = Tb.rank4(H, F); let now = 0, end = 0; for (let t = 0; t < n; t++) { mix(d, 2 + 4 * k, rng); const b = [...F, d[0], d[1]], m1 = Tb.rank4(H, b); let a = 1, z = 1; for (let q = 0; q < k; q++) { const o = d.slice(2 + 4 * q, 6 + 4 * q); if (Tb.rank4(o, F) > m0) a = 0; if (Tb.rank4(o, b) > m1) z = 0; } now += a; end += z; } return [100 * now / n, 100 * end / n]; }
// 2 known hands, every card that can still come
function duel(a, b, board) { const A = ids(a), Z = ids(b), F = ids(board), d = without([...A, ...Z, ...F]); let e = 0, n = 0; for (let i = 0; i < d.length; i++) for (let j = i + 1; j < d.length; j++) { const f = [...F, d[i], d[j]], x = Tb.rank4(A, f), y = Tb.rank4(Z, f); e += x > y ? 1 : x === y ? .5 : 0; n++; } return 100 * e / n; }
// how often one of k players holds the best hand there can be on the last card, in Omaha and in Hold'em
let N_ = null; function nuts(k) { if (!N_) { N_ = { o: new Float64Array(7), h: new Float64Array(7), n: 30000, m: 9000 }; const rng = P.seeded(9), d = without([]); for (let t = 0; t < N_.n; t++) { mix(d, 29, rng); const b = d.slice(0, 5), R = O.pairs(b); let top = 0, up = 0; for (let i = 0; i < R.length; i++) if (R[i] > top) top = R[i]; const two = (x, y) => Tb.rank([...b, x, y], 7), H = t < N_.m; if (H) { const r = without(b); for (let i = 0; i < r.length; i++) for (let j = i + 1; j < r.length; j++) up = Math.max(up, two(r[i], r[j])); } let f = 0, g = 0; for (let q = 0; q < 6; q++) { const o = d.slice(5 + 4 * q, 9 + 4 * q); if (O.best(R, ...o) >= top) f = 1; if (H && two(o[0], o[1]) >= up) g = 1; N_.o[q + 1] += f; N_.h[q + 1] += g; } } } return [100 * N_.o[k] / N_.n, 100 * N_.h[k] / N_.m]; }
const place = h => 100 * O.start(ids(h)), helps = (h, b) => { const o = O.outs(split(h), split(b)); return [o.any, o.best]; }, come = (n, two) => 100 * (two ? 1 - (45 - n) * (44 - n) / (45 * 44) : n / 45), suited = m => 100 * (1 - (C(43 - m, 4) + m * C(43 - m, 3)) / C(43, 4)), jt = (j, t) => 100 * (1 - (C(45 - j, 4) + C(45 - t, 4) - C(45 - j - t, 4)) / C(45, 4));
// a told hand: what the coach counts there. E: how often you are the best in the end
const told = (hero, seat, board, moves, who) => { const { T, me } = Td.yours({ game: "omaha", hero: split(hero), seat, board: split(board), moves, who: Object.fromEntries(split(who).map(x => x.split(":"))) }); return { T, me, o: Oc.advise(T, me, true) }; }, win = (...h) => 100 * told(...h).o.A.E;

const F = [], say = (lesson, words, count, says, near = 1) => F.push({ lesson, words, count, says: [].concat(says), near });
say("om-six-pairs", "Only about 2 or 3 of 100 hands are better", () => place("As Ks Qh Jh"), 2.5);
say("om-six-pairs", "J-10-9-8 with 2 suits is among the best 10 of 100 hands", () => place("Jh Th 9c 8c"), 10);
say("om-six-pairs", "50 of 100 hands are better", () => place("Jh Th 9c 2d"), 50);
say("om-six-pairs", "For K-K-7-2 it is about 27", () => place("Kh Ks 7d 2c"), 27);
say("om-six-pairs", "K-K-K-4 is near the very end", () => place("Ks Kh Kd 4c"), 97.5);
say("om-six-pairs", "13 of 100 hands", () => 100 * 6 * 78 * 78 / all, 13);
say("om-six-pairs", "58 of 100 hands", () => 100 * 4 * 78 * 3 * 169 / all, 58);
say("om-six-pairs", "18 of 100 hands", () => 100 * (4 * 286 * 39 + 4 * 715) / all, 18);
say("om-six-pairs", "11 of 100 hands", () => 100 * 13 ** 4 / all, 11);
say("om-six-pairs", "1 of 40 hands", () => all / (6 * C(48, 2)), 40);
[[2, 5, 1], [3, 8, 2], [4, 10, 2], [6, 14, 4]].forEach(([k, a, b]) => say("om-nuts", `${a} of 100`, () => nuts(k), [a, b], .8));
say("om-big-draws", "That is 20 cards out of the 45", () => helps("Js Td 7c 6h", "9d 8c 2h"), [20, 14], 0);
say("om-big-draws", "That leaves 14 of the 20 cards", () => helps("Js Td 7c 6h", "9d 8c 2h")[1], 14, 0);
say("om-big-draws", "13 cards help, and only 3 of them", () => helps("7c 6h 5s 4d", "9d 8c 2h"), [13, 3], 0);
say("om-big-draws", "With Q-J-10 all 13", () => helps("Qh Jd Tc 4s", "9d 8c 2h"), [13, 13], 0);
[[8, 18, 33], [9, 20, 36], [13, 29, 50], [17, 38, 62], [20, 44, 70]].forEach(([n, a, b]) => say("om-big-draws", `${a}%`, () => [come(n), come(n, 1)], [a, b], .5));
say("om-big-draws", "the draw wins 54 times out of 100", () => duel("Js Td 7c 6h", "9s 9h Kd 4c", "9d 8c 2h"), 54);
say("om-big-draws", "you still win more than half of the time", () => win("Js Td 7c 6h", "BTN", "9d 8c 2h", "CO p, BTN c, CO p", "CO:tag"), 58, 4);
[["Kh Kc 7d 3s", 100, 90, 74], ["4s 4c Qd 7s", 89, 83, 59], ["Ks 9s 7d 3h", 91, 78, 50], ["As Ac 7d 3s", 54, 61, 27]].forEach(([h, a, b, c]) => say("om-sets", `${c}%`, () => [holds(h, "Kd 9c 4h", 3)[0], holds(h, "Kd 9c 4h", 1)[1], holds(h, "Kd 9c 4h", 3)[1]], [a, b, c], 1.2));
say("om-sets", "There 3 kings hold up 62 times out of 100", () => holds("Kh Kc 7d 3s", "Kd 9h 8h", 3)[1], 62, 1.2);
say("om-sets", "K-9 only 42 times", () => holds("Ks 9s 7d 3h", "Kd 9h 8h", 3)[1], 42, 1.2);
say("om-sets", "Together that is 35%", () => 100 * (1 - 38 / 45 * 34 / 44), 35);
say("om-sets", "and that is 1 time in 6", () => 1 / (1 - 41 / 45 * 40 / 44), 6, .4);
say("om-pot-bets", "25.5bb are in the middle and 88bb are left", () => { const { T, me } = told("Qs Js Td 9d", "CO", "", "CO p, BTN p", "BTN:tag"); return [Tb.pot(T) / 2 + Tb.legal(T).call / 2, (T.seats[me].stack - Tb.legal(T).call) / 2]; }, [25.5, 88], 0);
[["9h 8h Qd Js", "Th 7h 3h 5s 2c", 3]].forEach(([h, b]) => say("om-crowd", "Play it against 4 kinds of people", () => ["tag", "lag", "rock", "station"].map(k => win(h, "BTN", b, "CO p, BTN c, CO b5, BTN c, CO k, BTN k, CO p", `CO:${k}`)), [70, 84, 9, 6], 8));
say("om-crowd", "The best hand, and still a fold", () => win("Js Td Ah Kc", "BTN", "9d 8c 7h", "CO p, BTN c, BB c, BB p, CO c", "CO:tag BB:station"), 30, 4);
[[10, 23], [9, 19], [8, 15]].forEach(([m, a]) => say("om-blockers", `${a}%`, () => suited(m), a, .5));
[[4, 4, 8.4], [4, 3, 6.4], [4, 2, 4.4]].forEach(([j, t, a]) => say("om-blockers", `${a}%`, () => jt(j, t), a, .06));
[["As Ah Js Th", 70, 44, 32], ["As Ah 7d 2c", 62, 29, 18], ["Js Th 9s 8h", 56, 33, 24]].forEach(([h, a, b, c]) => say("om-aces", `${b}%`, () => [wins(h, 1), wins(h, 3), wins(h, 5)], [a, b, c], 1.4));
say("om-aces", "The flop brings a third ace 1 time in 8", () => 1 / (1 - C(46, 3) / C(48, 3)), 8, .3);
say("om-aces", "On K-9-4 it wins 27 times out of 100", () => holds("As Ac 7d 3s", "Kd 9c 4h", 3)[1], 27, 1.2);
say("om-aces", "on K-9-8 with 2 hearts 17 times", () => holds("As Ac 7d 3s", "Kd 9h 8h", 3)[1], 17, 1.2);
say("om-aces", "You win fewer than 2 times in 10 there", () => win("As Ah 7d 2c", "CO", "8h 7s 6h", "CO p, BTN c, BB c, BB k, CO k, BTN p, BB f", "BTN:tag BB:station"), 16, 4);
say("om-one-hand", "You win about 2 times in 3", () => win("Qs Js Td 9d", "BTN", "Ts 8h 3s", "CO p, BTN c, CO p", "CO:tag"), 67, 4);
say("om-one-hand", "your straight wins about 9 times in 10", () => win("Qs Js Td 9d", "BTN", "Ts 8h 3s 7c 3h", "CO p, BTN c, CO p, BTN c, CO k, BTN p, CO c, CO k", "CO:tag"), 92, 5);
// what a move before the flop earns on average in a part of the hands, out of the tables of the coach, with 100bb. A lesson rounds it to half a big blind
const X = (() => { const n = 20000, D = O.deal(n, [], P.seeded(4)); return Array.from({ length: n }, (_, k) => O.start([D[k * 4], D[k * 4 + 1], D[k * 4 + 2], D[k * 4 + 3]])); })(), line = (L, x) => { const A = Oc.AT; if (x <= A[0]) return L[0]; for (let k = 1; k < A.length; k++) if (x < A[k]) return L[k - 1] + (L[k] - L[k - 1]) * (x - A[k - 1]) / (A[k] - A[k - 1]); return L[A.length - 1]; };
const early = (spot, move, from, to) => { const L = X.filter(x => x >= from && x < to); return L.reduce((a, x) => a + line(Oc.BEFORE[spot][move][3], x), 0) / L.length; };
[["Among the best 6 of 100", 0, .06, 4, 4, 4], ["From 6 to 20", .06, .2, 1.5, 1.5, 2], ["From 20 to 30", .2, .3, 1, 1.5, 1.5], ["From 30 to 42", .3, .42, .5, .5, 1], ["From 42 to 60", .42, .6, 0, .5, .5], ["One of the other 40", .6, 2, -1, 0, 0]].forEach(([w, a, b, ...v]) => say("om-first-raise", w, () => ["first UTG", "first CO", "first BTN"].map(s => early(s, "r", a, b)), v, .3));
[["The best 2 of 100", 0, .025, 6.5, 10.5], ["From 2 to 6", .025, .06, 4, 4], ["From 6 to 12", .06, .12, 2.5, 0], ["From 12 to 30", .12, .3, 1.5, -1], ["From 30 to 60", .3, .6, 1.5, -2], ["One of the other 40", .6, 2, 0, -3]].forEach(([w, a, b, ...v]) => say("om-first-raise", w, () => ["c", "r"].map(m => early("raise last 0", m, a, b)), v, .3));
say("om-first-raise", "a call with an average hand earns nothing", () => early("raise SB 0", "c", .4, .6), 0, .4); say("om-aces", "earn 10.5bb with a second raise and 6.5bb with a call", () => ["r", "c"].map(m => early("raise last 0", m, 0, .025)), [10.5, 6.5], .4);
say("om-first-raise", "From the button a raise earns about 1 big blind with it", () => ["first BTN", "first UTG"].map(s => early(s, "r", .38, .42)), [1, 0], .4);

/* What the winner had at the end, at the school's own tables with 6 players: 9,000 hands of Omaha and 40,000 of Hold'em take about 2 minutes */
function winners(game, n) {
  const rng = P.seeded(5), K = ["rock", "tag", "lag", "station", "tag"], sum = [0, 0, 0, 0, 0, 0], big = [0, 0, 0, 0, 0, 0]; let a = 0, b = 0; const at = c => c < 2 ? 0 : c < 6 ? c - 1 : 5;
  for (let k = 0; k < n; k++) { const T = Tb.create({ ...(game ? { game } : {}), kind: "cash", stack: 200, sb: 1, bb: 2, btn: k % 6, seed: Math.floor(rng() * 4e9), seats: Array.from({ length: 6 }, (_, i) => ({ name: "P" + i, style: K[Math.floor(rng() * K.length)] })) }); Tb.deal(T); T.hand = k + 1; while (!T.over) { if (T.todo) { Tb.step(T); continue; } const m = (game ? Ob : B).decide(T, T.turn, rng); Tb.act(T, m.a, m.to); }
    const live = T.seats.filter(s => !s.fold); if (live.length < 2 || T.board.length < 5) continue; const bd = T.board.map(c => Tb.ID[c]), top = Math.max(...live.map(s => game ? Tb.rank4(s.cards.map(c => Tb.ID[c]), bd) : Tb.rank([...s.cards.map(c => Tb.ID[c]), ...bd], 7))), c = at(top >> 20); sum[c]++; a++; if (1200 - T.seats.reduce((x, s) => x + Math.min(200, s.stack), 0) >= 80) { big[c]++; b++; } }
  return [sum.map(x => 100 * x / a), big.map(x => 100 * x / b)];
}
if (only === "wins") { const o = winners("omaha", 9000), h = winners("", 40000); ["1 pair or less", "2 pair", "3 of a kind", "a straight", "a flush", "a full house or better"].forEach((w, i) => console.log(w.padEnd(24), "Omaha", o[0][i].toFixed(1), " Hold'em", h[0][i].toFixed(1), " Omaha, big pots", o[1][i].toFixed(1))); process.exit(0); }
const text = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(__dirname, "..", "content", "omaha.json"), "utf8")).lessons.map(l => [l.id, JSON.stringify(l)])), pick = only && only !== "all" ? F.filter(x => x.lesson === only) : F; let bad = 0, gone = 0; const t0 = Date.now();
for (const x of pick) {
  if (!text[x.lesson] || !text[x.lesson].includes(x.words)) { gone++; console.log(`not in the lesson  ${x.lesson}: ${x.words}`); continue; }
  let v; try { v = [].concat(x.count()); } catch (e) { bad++; console.log(`cannot be counted  ${x.lesson}: ${x.words}   ${e.message}`); continue; }
  const off = v.some((y, i) => !(Math.abs(y - x.says[i]) <= x.near + 1e-9)); if (off) bad++; if (off || only === "all" || show) console.log(`${off ? "OUT OF DATE" : "         ok"}  ${x.lesson}: ${x.words}   counted ${v.map(y => y.toFixed(1)).join(" / ")}, says ${x.says.join(" / ")}`);
}
console.log(`${pick.length} numbers in the course about Omaha counted again in ${((Date.now() - t0) / 1000).toFixed(0)} s: ${bad} out of date, ${gone} not found`); if (bad || gone) process.exit(1);
