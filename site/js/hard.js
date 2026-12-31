/* Difficult hands: the situations that cost even good players the most chips. A hand is dealt at random and runs until one of them comes up, with you played by the coach.
   So everybody got there with cards that fit their moves, and nobody is set up to win or to lose. The page is trainer.js. No drawing here, so it also runs in Node. */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, P = node ? require("./poker.js") : root.Poker, Tb = node ? require("./table.js") : root.Table, B = node ? require("./bots.js") : root.Bots, Co = node ? require("./coach.js") : root.Coach,
  O = node ? require("./omaha.js") : root.Omaha, Ob = node ? require("./omaha-bots.js") : root.OmahaBots, Oc = node ? require("./omaha-coach.js") : root.OmahaCoach;
const { ID, CARD } = Tb, me = 0;
// your cards with the shared cards of a street, before anybody has moved: a group of bots.js
const at = (T, st) => B.group(ID[T.seats[me].cards[0]], ID[T.seats[me].cards[1]], B.boardInfo(T.run.slice(0, st + 2).map(c => ID[c])));
const top = (T, x) => B.TOP[P.codeOf(T.seats[me].cards)] <= x;
/* The eleven situations. The id is what progress hangs on, so it never changes. lesson: the lesson that teaches the basics of it, more: the one of the Expert courses that goes on from there.
   deal: which cards are worth playing out at all, so that a hand is found quickly. The others know nothing about it, so what they hold stays as random as ever.
   last: the street after which it cannot come up any more. skip: how many of the hands with a call as the best move are left out, so that calling is not right nearly every time. is: does your turn right now belong to it? See view().
   think: the questions to ask yourself. basics: what somebody gives away per decision here who plays by the beginner courses only, in big blinds (tools/test-hard.js basics) */
const LIST = [
  { id: "flopbet", name: "They bet the flop", line: "You called a raise before the flop. Now the raiser bets. Is your hand good enough to go on?", lesson: "post-facing-a-bet", more: "af-first-bet", basics: 1.8, last: 1, color: "#1f4fbf", art: ["Ts", "9s"],
    skip: .5, deal: T => top(T, .45) && (at(T, 1) & 7) < 3, is: x => x.st === 1 && x.call && x.foes === 1 && x.pre.last !== me && x.pre.raises > 0 && x.q.agg === 1,
    think: ["How often does somebody who raised bet such a flop with nothing?", "How often do you win, and how often do you have to win for this price?", "Do you act last from now on? Acting first makes every call worth less."] },
  { id: "second", name: "Bet again or stop", line: "You bet the flop and one player called. The turn card is out, and it is up to you.", lesson: "adv-keep-betting", more: "tc-second-bet", basics: 1.8, last: 2, color: "#0e6b45", art: ["Ah", "Kd"],
    deal: T => top(T, .45), is: x => x.st === 2 && !x.call && x.foes === 1 && x.led(1),
    think: ["Which hands call on the flop and give up now? They are the reason to bet again.", "Did the new card help you or them?", "What do you do when they raise?"] },
  { id: "bigpot", name: "Raised twice", line: "Two raises before the flop. The pot is big already, and one more bet can cost you all your chips.", lesson: "pro-spr", more: "rt-commit", basics: 3.6, last: 1, color: "#7a1f5c", art: ["Qs", "Qd"],
    deal: T => top(T, .22), is: x => x.st === 1 && x.pre.raises >= 2 && x.foes === 1,
    think: ["Who raised last? That player has the big pairs more often.", "How big is the pot compared with the chips you have left?", "If you put in one more bet, can you still let the hand go?"] },
  { id: "bigbet", name: "A big bet at the end", line: "All the cards are out, you have a pair or two, and somebody bets big.", lesson: "pro-bluff-catching", more: "lc-big-bet", basics: 2.9, last: 3, color: "#a71930", art: ["Kc", "Jc"],
    deal: T => { const c = at(T, 3) & 7; return top(T, .45) && (c === 2 || c === 3); }, is: x => x.st === 3 && x.call && x.q.f >= .6 && (x.c === 2 || x.c === 3) && x.foes === 1,
    think: ["Which hands bet like this that you beat?", "Which draws could they have had on the flop, and did they miss?", "How often do you have to be right? Against a bet as big as the pot, one time in three."] },
  { id: "missed", name: "Your draw missed", line: "All the cards are out and you have nothing. You can still win, but only with a bet.", lesson: "read-bluffs", more: "lc-missed", basics: 1.9, last: 3, color: "#155e75", art: ["8h", "7h"],
    deal: T => top(T, .5) && (at(T, 1) & 7) === 1 && (at(T, 3) & 7) === 0, is: x => x.st === 3 && !x.call && x.c === 0 && x.foes === 1 && x.pot >= 5,
    think: ["What do your moves so far look like?", "Which better hands would fold, and how many of them can they have?", "How often do they have to fold? For half the pot one time in three, for the whole pot one time in two."] },
  { id: "onepair", name: "One pair at the end", line: "All the cards are out and nobody has bet yet. Does a worse hand still pay you?", lesson: "post-value-bets", more: "lc-thin", basics: 1.8, last: 3, color: "#8a6a12", art: ["As", "Jd"],
    deal: T => { const c = at(T, 3) & 7; return top(T, .45) && (c === 2 || c === 3); }, is: x => x.st === 3 && !x.call && (x.c === 2 || x.c === 3) && x.foes === 1,
    think: ["Which worse hands call a bet? If you find none, check.", "How big can the bet be so that they still call?", "If you check, do they bet hands that missed?"] },
  { id: "raised", name: "They raise you", line: "You bet, and a player raises. For one good pair this is the most expensive moment there is.", lesson: "adv-check-raise", more: "tc-raised", basics: 5.1, last: 2, color: "#8a3b12", art: ["Ac", "Td"],
    deal: T => top(T, .45) && (at(T, 1) & 7) > 0, is: x => x.st < 3 && x.call && x.q.agg >= 2 && x.led(x.st),
    think: ["Would this player raise with a draw, or with nothing?", "What does the call cost in the end, if more bets follow?", "Which better hands are possible on this board?"] },
  { id: "crowd", name: "More than one opponent", line: "Three or more players see the flop. What is a good bet against one player is another thing here.", lesson: "pro-multiway", more: "af-crowd", basics: 1.7, last: 1, color: "#5b21b6", art: ["Jh", "Tc"],
    deal: T => top(T, .5) && at(T, 1) > 0, is: x => x.st === 1 && x.foes >= 2,
    think: ["How many hands do you have to beat?", "Who still acts after you?", "A bluff has to get past all of them. How likely is that?"] },
  { id: "again", name: "They bet again", line: "You called a bet on the flop. The turn is out, and the same player bets a second time.", lesson: "post-planning-streets", more: "tc-they-bet-again", basics: 4.2, last: 2, color: "#0f5f73", art: ["Kd", "9c"],
    skip: .3, deal: T => top(T, .5) && (at(T, 1) & 7) > 0 && (at(T, 1) & 7) < 4, is: x => x.st === 2 && x.call && x.foes === 1 && x.q.agg === 1 && x.called(1),
    think: ["Who bets once, and who bets twice? The second bet comes with fewer bluffs.", "Did the turn help the hands that bet, or the hands that called?", "What will you do if a third bet comes?"] },
  { id: "checked", name: "Nobody wants the pot", line: "The flop went by without a bet. The turn is out, and it is up to you.", lesson: "post-position", more: "af-they-checked", basics: 1, last: 2, color: "#3f6212", art: ["Qc", "Jc"],
    deal: T => top(T, .5), is: x => x.st === 2 && !x.call && x.foes === 1 && x.quiet(1),
    think: ["Which hands would have bet the flop? They are nearly gone now.", "How many of the rest fold to a bet of half the pot?", "With a good hand: does a bet earn more, or one more check?"] },
  { id: "blinds", name: "Blind against blind", line: "Everybody folded, and only the 2 blinds see the flop. Nobody has much, and somebody has to win it.", lesson: "tour-heads-up", more: "af-blinds", basics: 1.5, last: 1, color: "#9a3412", art: ["Ah", "7d"],
    deal: T => ["SB", "BB"].includes(T.seats[me].pos) && top(T, .6), is: x => x.st === 1 && x.duel,
    think: ["How often does a random hand have a pair on this flop?", "Who acts last from now on?", "How often does a small bet have to work, and how often does it?"] }
];
/* ---------- the same with 4 cards ---------- */
// what you hold on a street, before anybody has moved. part: 0 nothing, 1 a big draw, 2 a pair, 3 two pair or three of a kind, 4 a straight or better. rank4: what it is called (2 two pair, 3 three of a kind, 4 a straight, 5 a flush).
// adds: how many cards give you a straight or more. part looks at all pairs of cards there are and takes a while, the other two are quick
const run4 = (T, st) => T.run.slice(0, st + 2), nums = L => L.map(c => ID[c]), part4 = (T, st) => Oc.partOf(T.seats[me].cards, run4(T, st)), top4 = (T, x) => Ob.place(T.seats[me]) <= x, rank4 = (T, st) => Tb.rank4(nums(T.seats[me].cards), nums(run4(T, st))) >> 20;
const adds = (T, st) => { const h = nums(T.seats[me].cards), b = nums(run4(T, st)), had = Tb.rank4(h, b) >> 20; let n = 0; for (let c = 0; c < 52; c++) if (!h.includes(c) && !b.includes(c) && Tb.rank4(h, [...b, c]) >> 20 > Math.max(3, had)) n++; return n; }, aces = T => T.seats[me].cards.filter(c => c[0] === "A").length === 2;
// two pair or three of a kind of your own: two pair does not count when one of them lies among the shared cards, three of a kind not when all three do
const own4 = (T, st) => { const r = rank4(T, st), b = run4(T, st).map(c => c[0]), same = Math.max(...b.map(x => b.filter(y => y === x).length)); return r === 2 ? same < 2 : r === 3 && same < 3; };
// can somebody have a straight or a flush with these shared cards?
const made4 = b => O.pairs(b.map(c => ID[c])).some(r => r >> 20 === 4 || r >> 20 === 5);
/* Seven situations of the Omaha table (omaha.js). They have a mix of their own, because the rules are other ones. is: as above, with part, rank and adds of your cards on this street. go: here the question is whether to go on at all, so the fold has to be close.
   lead: you bet what is worth a bet on the way there, or it would take ages until somebody raises you. w: who sits there, when it is not the usual mix. skip: how many of the hands with this best move are left out */
const OMAHA = [
  { id: "omadraw", name: "A big draw", line: "You have nothing yet, but many cards can make a straight or a flush. Somebody bets the flop.", lesson: "om-big-draws", more: "om-pot-bets", basics: 6.7, last: 1, color: "#1f4fbf", art: ["Js", "Td"],
    deal: T => top4(T, .5) && rank4(T, 1) < 2 && adds(T, 1) >= 11, is: x => x.st === 1 && x.call && x.foes < 3,
    think: ["How many cards help you, and how many of them give you the best hand there can be?", "How often do they fold when you raise? Every fold wins the pot without a card.", "Can you pay the next bet too when no good card comes?"] },
  { id: "omasecond", name: "Second best at the end", line: "You have a straight or a flush, but there is a better one. All the cards are out, and somebody bets big.", lesson: "om-nuts", more: "om-crowd", basics: 9, last: 3, go: 1, color: "#a71930", art: ["9h", "8h"],
    deal: T => top4(T, .5) && [4, 5].includes(rank4(T, 3)), is: x => x.st === 3 && x.call && x.q.f >= .6 && !x.nuts(),
    think: ["How many hands beat you, and would this player have come this far with them?", "Does this player bet missed draws, or only the best hands?", "How often do you have to win? Against a full bet one time in three."] },
  { id: "omaturn", name: "The turn helps the others", line: "Two pair or three of a kind on the flop. Now the turn makes a straight or a flush possible, and somebody bets.", lesson: "om-sets", more: "om-one-hand", basics: 11.8, last: 2, go: 1, color: "#8a6a12", art: ["9s", "9d"],
    deal: T => top4(T, .5) && [2, 3].includes(rank4(T, 2)) && own4(T, 1) && !made4(run4(T, 1)) && made4(run4(T, 2)) && own4(T, 2), is: x => x.st === 2 && x.call,
    think: ["Who had the draw? Somebody who called on the flop, or the one who bets now?", "How many cards give you a full house? With three of a kind there are 10, with two pair only 4.", "What does it cost if another full bet comes on the last card?"] },
  { id: "omaaces", name: "Aces without help", line: "You raised with a pair of aces, and the flop did nothing for you. It is still only one pair.", lesson: "om-aces", more: "om-first-raise", basics: 3.8, last: 1, skip: { raise: .6 }, color: "#7a1f5c", art: ["As", "Ah"],
    deal: T => aces(T) && rank4(T, 1) < 3 && part4(T, 1) < 3, is: x => x.st === 1 && x.foes < 4 && x.raised,
    think: ["Did this flop help the hands that call a raise?", "How many people are still in? Against three of them one pair of aces wins about one time in four.", "Is there a second way to win: the ace of a suit, a straight that can come?"] },
  { id: "omacrowd", name: "Three or more on the flop", line: "At least three others see the flop, and each of them has 6 pairs of cards. You have something. Is it enough?", lesson: "om-crowd", more: "om-sets", basics: 4.4, last: 1, w: { station: 1.6, rock: .4, lag: 1.4, tag: .8 }, color: "#5b21b6", art: ["Kd", "9c"],
    deal: T => top4(T, .5) && (own4(T, 1) || rank4(T, 1) < 2 && adds(T, 1) >= 9), is: x => x.st === 1 && x.foes >= 3,
    think: ["How likely is it that one of them has more than you, or gets there?", "Who still acts after you?", "If you bet and two of them stay, what do they have?"] },
  { id: "omamissed", name: "The draw did not come", line: "All the cards are out and you have nothing. The other player has stopped betting. You can still win, but only with a bet.", lesson: "om-blockers", more: "om-crowd", basics: 1.9, last: 3, skip: { check: .55 }, color: "#155e75", art: ["Ah", "Qd"],
    deal: T => top4(T, .5) && rank4(T, 3) < 2 && adds(T, 1) >= 8, is: x => x.st === 3 && !x.call && x.foes === 1 && x.part === 0 && x.pot >= 6,
    think: ["Do you hold a card that they would need for the best hand?", "What have your moves looked like so far?", "Is this somebody who lets a hand go? Against a player who calls a lot the best bluff is none."] },
  { id: "omaraised", name: "They raise you", line: "You bet, and somebody raises. The next full bet could already be for all the chips.", lesson: "om-pot-bets", more: "om-crowd", basics: 8.6, last: 2, go: 1, lead: 1, w: { station: .4, rock: .5, lag: 2, tag: 1.4 }, skip: { fold: .5 }, color: "#8a3b12", art: ["Ks", "Kh"],
    deal: T => top4(T, .4) && (own4(T, 1) || rank4(T, 1) < 2 && adds(T, 1) >= 12), is: x => x.st < 3 && x.call && x.q.agg >= 2 && x.led(x.st),
    think: ["With what would you raise here in their place?", "If you call, how big is the next full bet?", "How many cards still make your hand better?"] }
].map(s => ({ ...s, game: "omaha" }));
const spot = id => LIST.find(x => x.id === id) || OMAHA.find(x => x.id === id);
// your turn, as the tests above see it
function view(T, o) {
  const L = Tb.legal(T), mine = T.log.filter(e => e.i === me && e.s), four = T.game ? { get part() { return part4(T, T.street); }, nuts: () => O.rivals(T.seats[me].cards, T.board).nuts, raised: Tb.story(T).last === me } : {}; if (T.game) o = { q: Ob.facts(T, me), c: 0 };
  return Object.assign(four, { st: T.street, call: L.call, foes: T.seats.filter((s, i) => i !== me && !s.fold).length, pre: Tb.story(T), q: o.q, c: o.c, pot: Tb.pot(T) / T.bb, led: st => mine.some(e => e.s === st && (e.a === "bet" || e.a === "raise")),
    called: st => mine.some(e => e.s === st && e.a === "call"), quiet: st => T.log.every(e => e.s !== st || e.i < 0 || !e.pot || e.a === "check"), duel: T.seats.every((s, i) => s.fold || ["SB", "BB"].includes(s.pos)) && T.seats.filter(s => !s.fold).length === 2 });
}
/* ---------- the others at the table ---------- */
// three of them think (mind.js), the other two can be anybody. You know them from 60 hands, so the way they play is no secret
const FIELD = { w: { station: 1, rock: .8, lag: 1.2, tag: 1.4 }, minds: 3 }, HANDS = 60, YOU = [.23, .18];
function seat(rng, game, w) {
  const foes = B.field(w ? { w } : game ? "mixed" : FIELD, 5, rng), T = Tb.create({ ...(game ? { game } : {}), kind: "cash", stack: 200, sb: 1, bb: 2, btn: Math.floor(rng() * 6), seed: Math.floor(rng() * 4294967296), seats: [{ name: "You", you: true }, ...foes] }); T.hand = HANDS;
  T.seats.forEach((s, i) => { const f = foes[i - 1], [v, r] = f ? B.typical({ ...f, four: !!game }) : YOU; const luck = f ? .8 + .4 * rng() : 1, seen = Math.round(v * luck * HANDS); s.seen = { n: HANDS, v: seen, r: Math.min(seen, Math.round(r * luck * (.9 + .2 * rng()) * HANDS)), b: 20, c: 10, sd: 6 }; if (f) { s.own = f.own; if (f.mind) s.mind = 1; } }); return T;
}

/* ---------- what every move is worth ---------- */
/* All moves at your turn with their price: what each one gives away against the best one, in big blinds. to: a size of yours that has to be among them. o: the advice of the coach, if it is there already. known: can you see how the others play? i: whose turn it is, when it is not you.
   Before the flop only the moves whose price is known, and nothing when that is just the one of the coach */
function worth(T, o, to, known = true, i = me) {
  if (T.game) return Oc.worth(T, i, to, known);
  const L = Tb.legal(T), pot = Tb.pot(T), list = L.check ? [["check", 0]] : [["fold", 0], ["call", 0]]; o = o || Co.advise(T, i, known);
  if (!T.street) {
    if (!o.price) return []; if (L.raise && o.raise && o.target) list.push(["raise", to || o.target]); const best = o.best.a === "check" ? "check" : o.best.a;
    const w = list.map(([a, n]) => ({ a, to: n, all: a === "raise" && n >= L.max, best: a === best, c: a === best ? 0 : Co.cost(T, i, a, n, known, o) })).filter(x => x.c != null); return w.length > 1 ? w : [];
  }
  if (L.raise) {
    const near = (x, y) => Math.abs(Math.log(x / y)) < .2, sizes = [], add = n => { n = Tb.fit(T, Math.max(L.min, B.nice(n, T))); if (n > L.max * .7) n = L.max; if (!sizes.some(x => x === n || near(x, n) && n !== to)) sizes.push(n); };
    if (to) sizes.push(to); if (o.raise && o.best.a === "raise" && !sizes.includes(o.best.to)) sizes.push(o.best.to); (L.call ? [T.bet * 3, L.max] : [pot / 3, pot * .75, pot * 1.5, L.max]).forEach(add); sizes.sort((a, b) => a - b).forEach(n => list.push(["raise", n]));
  }
  return list.map(([a, n]) => { const own = a === o.best.a && (a !== "raise" || n === o.best.to); return { a: a === "raise" && L.bet ? "bet" : a, to: n, all: a === "raise" && n >= L.max, best: own, c: own ? 0 : Co.cost(T, i, a, n, known, o) }; });
}
/* Is it hard? The second best move has to be close enough to be tempting, and not as good as the best one. Against a bet the question is whether to go on at all: so the fold and the best other move have to be close */
function close(T, o, go) {
  if (T.game) { const w = worth(T, o), top = w.find(x => x.best), rest = w.filter(x => x.a !== top.a), out = rest.find(x => x.a === "fold"), c = (go && out ? out.c : Math.min(...rest.map(x => x.c))) / (Tb.pot(T) / T.bb); return c > .04 && c < .35; }
  if (o.even) return false; const w = worth(T, o), pot = Tb.pot(T) / T.bb, out = w[0].a === "fold" ? w[0] : null, l = w.filter(x => !x.best).map(x => x.c).sort((a, b) => a - b); if (!l.length) return false;
  if (out) { const c = out.best ? l[0] : out.c; return c > .04 * pot && c < .3 * pot; } return l[0] < .3 * pot && l[l.length > 1 ? 1 : 0] > .04 * pot;
}
// what the others can hold after their moves, from what the coach counts with: [{ i: seat, p: shares of nothing, a draw, a small pair, one good pair, more }]
function holds(T, known = true) { const S = Co.scene(T, me, known), n = Math.max(1, S.runs.length); return S.foes.map((j, k) => { const p = [0, 0, 0, 0, 0]; S.runs.forEach(r => { p[r.o[k].g & 7] += 1 / n; }); return { i: j, p }; }); }

/* ---------- finding a hand ---------- */
/* A generator, so that a page can stop between two steps and stay awake: every next() is one move of one player. Ends with the table at your turn */
function* find(id, rng) {
  const s = spot(id); rng = rng || Math.random; let n = 0; if (s.game) return yield* find4(s, rng);
  for (;;) {
    const T = Tb.deal(seat(rng)); if (!s.deal(T)) { if (++n % 40 === 0) yield; continue; }
    while (!T.over && !T.seats[me].fold && T.street <= s.last) {
      if (T.todo) { if (T.todo === "end" || T.face) break; Tb.step(T); continue; }
      if (T.turn !== me) { const m = B.decide(T, T.turn, rng); Tb.act(T, m.a, m.to); yield; continue; }
      const o = Co.advise(T, me, true); if (T.street && s.is(view(T, o)) && close(T, o)) { if (s.skip && o.best.a === "call" && rng() < s.skip) break; return T; }
      Tb.act(T, o.best.a === "call" && Tb.legal(T).check ? "check" : o.best.a, o.best.to); yield;
    }
    yield;
  }
}
// With 4 cards the coach plays every move out, and that takes a while. So you get there the way a steady player does, and the coach only looks at the decision itself, piece by piece
function* find4(s, rng) {
  for (let n = 1; ; n++) {
    const T = Tb.deal(seat(rng, s.game, s.w)); if (!s.deal(T)) { if (n % 8 === 0) yield; continue; } yield;
    while (!T.over && !T.seats[me].fold && T.street <= s.last) {
      if (T.todo) { if (T.todo === "end" || T.face) break; Tb.step(T); continue; }
      if (T.turn === me && T.street && s.is(view(T))) { const more = Oc.prepare(T, me); yield; while (!more()) yield; const o = Oc.advise(T, me, true); if (close(T, o, s.go) && !(s.skip && rng() < (s.skip[o.best.a] || 0))) return T; }
      const m = s.lead && T.turn === me && T.street && Tb.legal(T).check && Tb.legal(T).raise ? { a: "raise", to: Tb.fit(T, Tb.pot(T) * .75) } : B.decide(T, T.turn, rng); Tb.act(T, m.a, m.to); yield;
    }
  }
}
/* The same situation once more, with other cards: whoever is still in gets another hand that fits the same moves, and the cards to come are new. T: the table at your first decision */
function again(T, rng) {
  rng = rng || Math.random; if (T.game) return again4(T, rng); const c = JSON.parse(JSON.stringify(T)), S = Co.scene(T, me, true), r = S.runs[Math.floor(rng() * S.runs.length)]; if (!r) return c;
  const used = new Set([...T.board, ...T.seats[me].cards]); S.foes.forEach((j, k) => { c.seats[j].cards = [CARD[r.o[k].a], CARD[r.o[k].b]]; c.seats[j].cards.forEach(x => used.add(x)); });
  // whoever folded keeps the cards, unless one of them is somewhere else now. Then it is another hand that nobody plays
  const out = c.seats.filter((s, j) => j !== me && s.fold && s.cards.length === 2), lost = out.filter(s => s.cards.some(x => used.has(x))); out.filter(s => !lost.includes(s)).forEach(s => s.cards.forEach(x => used.add(x)));
  const rest = P.shuffle(P.fullDeck().filter(x => !used.has(x)), rng); lost.forEach(s => { let k = 0; while (k < 20 && B.TOP[P.codeOf([rest[k], rest[k + 1]])] < .55) k++; s.cards = rest.splice(k, 2); });
  c.run = [...T.board, ...rest.slice(0, 5 - T.board.length)]; return c;
}
function again4(T, rng) {
  const c = JSON.parse(JSON.stringify(T)), used = new Set([...T.board, ...T.seats[me].cards]), foes = c.seats.map((s, j) => j).filter(j => j !== me && c.seats[j].pos && !c.seats[j].fold);
  for (const [k, h] of Oc.range(T, me, foes).entries()) { let to = null; for (let t = 0; t < 400 && !to; t++) { let x = rng() * h.sum, n = 0; while (n < h.p.n - 1 && (x -= h.w[n]) > 0) n++; const L = h.w[n] ? h.p.at(n).map(x => CARD[x]) : []; if (L.length && !L.some(x => used.has(x))) to = L; } if (!to) return c; c.seats[foes[k]].cards = to; to.forEach(x => used.add(x)); }
  const out = c.seats.filter((s, j) => j !== me && s.fold && s.cards.length === 4), lost = out.filter(s => s.cards.some(x => used.has(x))); out.filter(s => !lost.includes(s)).forEach(s => s.cards.forEach(x => used.add(x)));
  const rest = P.shuffle(P.fullDeck().filter(x => !used.has(x)), rng); lost.forEach(s => { let k = 0; while (k < 16 && O.start(rest.slice(k, k + 4).map(x => ID[x])) < .5) k++; s.cards = rest.splice(k, 4); }); c.run = [...T.board, ...rest.slice(0, 5 - T.board.length)]; return c;
}

/* ---------- progress ---------- */
// what to practice next: every situation comes up, and what costs the most comes up more often. done: { id: { n: decisions, c: big blinds given away } }, was: the one before
function pick(done, was, rng, list = LIST) {
  const w = list.map(s => { const d = done[s.id], a = d && d.n >= 5 ? d.c / d.n / s.basics : 1; return s.id === was ? 0 : .35 + Math.min(2, a); }); let x = (rng || Math.random)() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < w.length; i++) if ((x -= w[i]) < 0) return list[i].id; return list[0].id;
}
const PLAYED = "6,000", PLAYED4 = "2,000"; // hands behind the numbers called basics, with 2 and with 4 cards
const Hard = { PLAYED, PLAYED4, FIELD, LIST, OMAHA, spot, view, seat, worth, close, holds, find, again, pick, HANDS };
if (node) module.exports = Hard; else root.Hard = Hard;
})(typeof self !== "undefined" ? self : this);
