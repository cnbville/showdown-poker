/* Things you bring along: small advantages that you pick up on the night train (train.js). One of them can come home with you and helps in the next season (career.js).
   None of them touches the rules of the game or shows a card that you could not see, so the coach and the other players go on as always. No page in here, so it also runs in Node. */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, get = (f, n) => node ? require(f) : root[n];
const P = get("./poker.js", "Poker"), Tb = get("./table.js", "Table"), B = get("./bots.js", "Bots"), me = 0;
/* home: it also works in a night of the season. The ids are what progress hangs on. icon: a drawing from street.js */
const LIST = [
  { id: "deck", name: "A second deck", line: "Once at every table you can hand your 2 cards back before your first move and get 2 new ones.", home: true },
  { id: "pocket", name: "A deep pocket", line: "You sit down with a quarter more chips than everybody else." },
  { id: "policy", name: "An insurance policy", line: "You are all-in with the better chances and still lose? Then half of those chips come back. Once at every table.", home: true },
  { id: "saint", name: "A good name", line: "They have heard that you never bluff. In the first hands they believe your bets, so a bluff works more often.", home: true },
  { id: "clown", name: "A loud shirt", line: "They think that you bluff all the time. In the first hands they call you more often, so good hands get paid.", home: true },
  { id: "book", name: "A little black book", line: "You know how everybody plays, and what their habits are, from the first hand on.", home: true },
  { id: "phone", name: "A friend on the phone", line: "3 more hints from the coach at every table.", home: true },
  { id: "salt", name: "A salt shaker", line: "One of them gets salt in the coffee, starts out angry and plays far too many hands.", home: true },
  { id: "hunter", name: "A price list", line: "Everybody you knock out leaves you a quarter of a full stack on top.", home: true },
  { id: "coin", name: "A lucky coin", line: "Win with a straight or better, and half a stack comes on top." },
  { id: "watch", name: "A slow watch", line: "You have 3 more hands to reach a goal, and the blinds go up 2 hands later." },
  { id: "dinner", name: "A dinner invitation", line: "One opponent goes to dinner instead. So there is one fewer at every table with 4 players or more." },
  { id: "return", name: "A return ticket", line: "One more missed goal is forgiven: the train takes you back, and you choose another stop." },
  { id: "belt", name: "A money belt", line: "You bring home half as much again." }
];
const byId = Object.fromEntries(LIST.map(p => [p.id, p])), has = (X, id) => !!X.perks && X.perks.includes(id);
// before the first hand. X.perks: what you have with you
function start(X, rng) {
  const T = X.T, you = T.seats[me]; X.used = {}; if (!X.perks || !X.perks.length) return X;
  if (has(X, "pocket")) { const n = Math.round(you.stack / 4 / T.unit) * T.unit; you.stack += n; you.bought += n; }
  if (has(X, "saint") || has(X, "clown")) you.mem = [...(you.mem || []), ...(has(X, "saint") ? ["V", "V", "V"] : ["B", "B"]).map(k => [T.hand, k])];
  if (has(X, "book")) { X.mask = false; T.seats.forEach((s, i) => { if (i !== me) { s.known = true; if (s.own) s.own.at = -(Math.abs(s.own.at) % 5); } }); }
  if (has(X, "phone") && X.hints != null) X.hints += 3;
  if (has(X, "salt")) { const L = T.seats.map((s, i) => i).filter(i => i !== me && !T.seats[i].mind && B.UPSET[T.seats[i].base]), i = L.length ? L[Math.floor(rng() * L.length)] : -1; if (i > 0) { const s = T.seats[i]; s.style = B.UPSET[s.base]; s.mood = { k: "upset", left: 12 }; X.salted = i; } }
  return X;
}
/* The second deck: before your first move in a hand, once at a table. The new cards come from those that nobody holds and that will not lie on the table, so nothing else changes */
const canSwap = X => has(X, "deck") && !X.used.deck && !X.T.over && X.T.turn === me && !X.T.street && !X.T.log.some(e => e.i === me && e.pot);
function swap(X, rng) {
  if (!canSwap(X)) return false; const T = X.T, gone = new Set([...T.run, ...T.seats.flatMap(s => s.cards)]), L = P.fullDeck().filter(c => !gone.has(c)), pick = () => L.splice(Math.floor(rng() * L.length), 1)[0]; T.seats[me].cards = [pick(), pick()]; X.used.deck = 1; return true;
}
// all the chips are in and cards are still to come: how good your chances were, for the policy
function face(X) { const T = X.T; if (has(X, "policy") && !X.used.policy && X.chance == null && T.face && T.todo === "street" && !T.seats[me].fold) X.chance = Tb.odds(T)[me]; }
/* When a hand is over: what comes on top. Whoever was out is back in the game with it. Gives back [{ id, n: chips }] */
function after(X) {
  const T = X.T, r = T.result, s = T.seats[me], out = [], full = X.stack || T.start, whole = n => Math.max(T.unit, Math.round(n / T.unit) * T.unit), add = (id, n) => { n = whole(n); s.stack += n; out.push({ id, n }); if (s.place && T.seats.some((x, i) => i !== me && !x.place)) { s.place = 0; T.end = false; r.out = r.out.filter(i => i !== me); } };
  if (has(X, "policy") && X.chance > .5 && r.net[me] < 0 && !X.used.policy) { add("policy", -r.net[me] / 2); X.used.policy = 1; } X.chance = null;
  if (has(X, "hunter") && r.net[me] > 0) { const n = T.seats.filter((x, i) => i !== me && x.pos && !x.stack).length; if (n) add("hunter", n * full / 4); }
  if (has(X, "coin") && r.show && !s.fold && T.board.length === 5 && r.pots.some(p => !p.back && p.win.includes(me)) && Tb.rank([...s.cards, ...T.board].map(c => Tb.ID[c])) >> 20 >= 4) add("coin", full / 2);
  return out;
}
const Perks = { LIST, byId, has, start, canSwap, swap, face, after };
if (node) module.exports = Perks; else root.Perks = Perks;
})(typeof self !== "undefined" ? self : this);
