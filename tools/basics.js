/* "Only the basics": a way to play that follows the beginner courses and nothing else. Good cards by seat, bet good hands, fold the rest, never a bluff, no look at who is there.
   The tests use it as the measure for depth: at the upper levels it has to lose. t: a table of table.js at the turn of the seat that plays. Gives back { a, to } */
const P = require("../site/js/poker.js"), T = require("../site/js/table.js"), B = require("../site/js/bots.js"), { ID, legal, story, pot } = T, S = s => P.parseRange(s);
const RE = S("QQ+, AKs, AKo"), STRONG = S("JJ, TT, 99, AQs, AJs, KQs, AQo"), PAIRS = S("22, 33, 44, 55, 66, 77, 88"), BBX = S("ATs, KJs, QJs, JTs, KTs, T9s, A5s, A9s, AJo, KQo"), JAMCALL = S("TT+, AQs+, AQo+"), JAM = S("22+, A2s+, A7o+, KTs+, KJo+, QJs, QTs, JTs"), JAMHU = S("22+, A2s+, A2o+, K5s+, K9o+, Q9s+, QTo+, J9s+, JTo, T9s");
function basics(t) {
  const i = t.turn, s = t.seats[i], L = legal(t), bb = t.bb;
  if (!t.street) {
    const q = B.askPre(t, i), c = P.codeOf(s.cards), chart = B.openChart(q.pos, q.n), st = story(t), no = { a: L.check ? "check" : "fold" };
    if (q.jam) return JAMCALL.has(c) || q.call <= 4 && JAM.has(c) ? { a: "call" } : q.call < .25 * q.pot ? { a: "call" } : no;
    if (q.eff <= 12.5) { if (!st.raises) return (q.n <= 3 ? JAMHU : JAM).has(c) || chart.has(c) && q.late ? { a: "raise", to: L.max } : no; return JAMCALL.has(c) || q.eff <= 8 && JAM.has(c) ? { a: "raise", to: L.max } : no; }
    if (!st.raises) { if (st.limp.length) return RE.has(c) || STRONG.has(c) || c === "AJo" || c === "KQo" ? { a: "raise", to: (3 + st.limp.length) * bb } : L.check ? no : PAIRS.has(c) ? { a: "call" } : no; return chart.has(c) ? { a: "raise", to: 2.5 * bb } : no; }
    if (st.raises === 1 && !q.mine) { if (RE.has(c)) return { a: "raise", to: q.to * 3.2 * bb }; if (STRONG.has(c)) return { a: "call" }; if (PAIRS.has(c) && q.call <= 3.5 && q.eff > 40) return { a: "call" }; if (q.pos === "BB" && q.call <= 2.2 && BBX.has(c)) return { a: "call" }; return no; }
    if (RE.has(c)) return { a: "raise", to: q.to * 2.4 * bb }; if (["TT", "JJ", "AQs"].includes(c) && q.call < 15) return { a: "call" }; return no;
  }
  const q = B.askPost(t, i), g = B.group(ID[s.cards[0]], ID[s.cards[1]], B.boardInfo(t.board.map(x => ID[x]))) & 7, p = pot(t);
  if (L.check) { const f = g === 4 ? .75 : g === 3 ? (t.street === 3 ? .5 : .66) : 0; return f && L.raise ? { a: "raise", to: p * f } : { a: "check" }; }
  if (g === 4) return L.raise ? { a: "raise", to: t.bet * 3 } : { a: "call" };
  const price = L.call / (T.reach(t, i, L.call) + L.call);
  if (g === 3) return q.agg > 1 && price > .25 ? { a: "fold" } : { a: "call" };
  if (g === 2) return price <= .26 && t.street < 3 || price <= .2 ? { a: "call" } : { a: "fold" };
  if (g === 1) return price <= (t.street === 1 ? .3 : .2) ? { a: "call" } : { a: "fold" };
  return { a: "fold" };
}
/* The same with 4 cards: what the three lessons about Omaha say (og-omaha, og-omaha-hands, og-pot-limit). Good starting hands, a bet with two pair or better, a call with a big draw, the pot with the best hand there can be, and everything else goes */
const J = f => require("../site/js/" + f), O = J("omaha.js"), Ob = J("omaha-bots.js"), Oc = J("omaha-coach.js");
function four(t) {
  const i = t.turn, s = t.seats[i], L = legal(t), x = Ob.place(s), no = { a: L.check ? "check" : "fold" }, max = { a: "raise", to: L.max };
  if (!t.street) { const q = B.askPre(t, i); if (!q.raises) return x <= .25 && L.raise ? max : no; return x <= .03 && L.raise ? max : x <= .2 ? { a: "call" } : no; }
  const part = Oc.partOf(s.cards, t.board); if (L.check) return part > 2 && L.raise ? { a: "raise", to: pot(t) * .75 } : { a: "check" };
  if (part === 4 && O.rivals(s.cards, t.board).nuts) return L.raise ? max : { a: "call" }; const price = L.call / (T.reach(t, i, L.call) + L.call);
  return part > 2 || part === 1 && t.street < 3 || part === 2 && t.street < 3 && price <= .2 ? { a: "call" } : no;
}
module.exports = { basics, four };
