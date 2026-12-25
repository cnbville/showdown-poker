/* Hand values for poker games other than Texas Hold'em: Omaha, Omaha hi-lo, short deck, lowball.
   Plain script beside poker.js. In a browser it defines window.Others; in Node it exports the same object. */
(function (root) {
"use strict";
const P = typeof module !== "undefined" && module.exports ? require("./poker.js") : root.Poker, { rv, evaluate, cmp, combos, handName, CATS } = P;
const pairsOf = cards => combos(cards, 2), better = (a, b) => !b || cmp(a, b) > 0;

// Omaha: exactly two of your own cards and exactly three from the board
function omaha(hole, board) {
  let bs = null, bc = null; const three = combos(board, 3); for (const h of pairsOf(hole)) for (const b of three) { const c = [...h, ...b], s = evaluate(c); if (better(s, bs)) { bs = s; bc = c; } }
  return { score: bs, cards: bc, name: handName(bs), cat: CATS[bs[0]] };
}
/* Low hands. An ace counts as 1, straights and flushes do not hurt. The lower the list of ranks, read from its highest card, the better the hand */
const lv = c => rv(c) === 14 ? 1 : rv(c), RN = r => r === 1 ? "A" : r === 10 ? "10" : r === 11 ? "J" : r === 12 ? "Q" : r === 13 ? "K" : String(r);
// [how many cards are paired, then the ranks from high to low]: smaller is better
function lowScore(five) { const n = {}; five.forEach(c => { n[lv(c)] = (n[lv(c)] || 0) + 1; }); const same = Object.values(n).sort((a, b) => b - a), kind = same[0] === 4 ? 5 : same[0] === 3 ? same[1] === 2 ? 4 : 3 : same[0] === 2 ? same[1] === 2 ? 2 : 1 : 0; return [kind, ...Object.keys(n).map(Number).sort((a, b) => n[b] - n[a] || b - a)]; }
const lowName = s => s[0] ? "a paired hand" : s.slice(1).map(RN).join("-");
function low(cards) { let bs = null, bc = null; for (const c of combos(cards, 5)) { const s = lowScore(c); if (!bs || cmp(s, bs) < 0) { bs = s; bc = c; } } return { score: bs, cards: bc, name: lowName(bs) }; }
// the low half in Omaha hi-lo: two of your own, three from the board, five different ranks, none above 8. Without that there is no low
function low8(hole, board) {
  let bs = null, bc = null; const three = combos(board.filter(c => lv(c) <= 8), 3); for (const h of pairsOf(hole.filter(c => lv(c) <= 8))) for (const b of three) { const c = [...h, ...b], s = lowScore(c); if (!s[0] && (!bs || cmp(s, bs) < 0)) { bs = s; bc = c; } }
  return bs && { score: bs, cards: bc, name: lowName(bs) };
}
/* Short deck: 36 cards from six to ace. A flush beats a full house, and A-6-7-8-9 is the lowest straight */
const SHORT = P.fullDeck().filter(c => rv(c) > 5), WHEEL = [14, 9, 8, 7, 6].reduce((m, v) => m | 1 << v, 0), ORDER = [0, 1, 2, 3, 4, 6, 5, 7, 8];
function shortScore(c) { let s = evaluate(c); const m = c.reduce((a, x) => a | 1 << rv(x), 0); if (m === WHEEL) s = [s[0] === 5 ? 8 : 4, 9]; return [ORDER[s[0]], ...s.slice(1), s[0]]; }
function short(hole, board) { let bs = null, bc = null; for (const c of combos([...hole, ...board], 5)) { const s = shortScore(c); if (better(s, bs)) { bs = s; bc = c; } } const own = [bs[bs.length - 1], ...bs.slice(1, -1)]; return { score: bs, cards: bc, name: handName(own), cat: CATS[own[0]] }; }
const Others = { omaha, low, low8, lowScore, lowName, short, shortScore, SHORT, lv };
if (typeof module !== "undefined" && module.exports) module.exports = Others; else root.Others = Others;
})(typeof window !== "undefined" ? window : globalThis);
