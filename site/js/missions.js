/* What people in the career ask of you, and how the program knows that you did it. Every mission is about how you play and never about how much you play: it looks at the finished hand,
   at who held what and at the grades of the coach. Also the two games beside the game: saying what somebody holds, and the side bets. The state is in career.js. No page in here, so it also runs in Node. */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, P = node ? require("./poker.js") : root.Poker, Tb = node ? require("./table.js") : root.Table, B = node ? require("./bots.js") : root.Bots;
const { ID, rank } = Tb;

/* ---------- a finished hand, as the missions see it ---------- */
// the best hand there can be on this board: only at the Omaha table, where it is what counts
const nuts = T => !!T.game && T.board.length > 2 && four().O.rivals(T.seats[0].cards, T.board).nuts;
// with 4 cards the same numbers, only that a draw is a big one (omaha-coach.js, partOf)
const four = () => node ? { C: require("./omaha-coach.js"), O: require("./omaha.js") } : { C: root.OmahaCoach, O: root.Omaha };
function look4(T, i, st) {
  const b = T.board.slice(0, st + 2), h = T.seats[i].cards, x = h.map(c => ID[c]), y = b.map(c => ID[c]), g = Math.min(4, [0, 1, 2, 4, 4][four().C.partOf(h, b)]), cat = Tb.rank4(x, y) >> 20; let n = 0;
  if (st < 3 && cat < 4) for (let c = 0; c < 52; c++) if (!x.includes(c) && !y.includes(c) && Tb.rank4(x, [...y, c]) >> 20 > 3) n++; return cat << 8 | (n > 7 ? 1 : 0) << 3 | g;
}
const look = (T, i, st) => { if (T.game) return look4(T, i, st); const c = T.seats[i].cards; return B.group(ID[c[0]], ID[c[1]], B.boardInfo(T.board.slice(0, st + 2).map(x => ID[x]))); };
const worth = (T, i, st) => T.game ? Tb.rank4(T.seats[i].cards.map(x => ID[x]), T.board.slice(0, st + 2).map(x => ID[x])) : rank([...T.seats[i].cards, ...T.board.slice(0, st + 2)].map(x => ID[x]));
/* T: the table when the hand is over, G: your decisions with their grades (tables.js, X.g), me: your seat. Amounts are in chips.
   my: your moves, g: what you held then (0 nothing, 1 a draw, 2 a weaker pair, 3 one good pair, 4 two pair or better), air: was it a bluff, by: whose bet it answered, k: its place in the log */
function sum(T, G, me) {
  const r = T.result, s = T.seats[me], H = { T, G: G.filter(m => !m.h && !m.o), me, dealt: !!s.pos, net: r.net[me], win: r.pots.some(p => !p.back && p.win.includes(me)), show: r.show && !s.fold && !!s.pos, fold: s.fold, pot: r.pots.reduce((a, p) => a + (p.back ? 0 : p.size), 0), flop: T.board.length > 0 };
  let by = -1, st = 0; H.my = []; T.log.forEach((e, k) => { if (e.s !== st) { st = e.s; by = -1; } if (e.i === me && e.pot) { const g = e.s ? look(T, me, e.s) : 0; H.my.push({ ...e, k, g: e.s ? g & 7 : -1, cat: g >> 8, by, air: B.bluffed(T, e) }); } if (e.a === "bet" || e.a === "raise") by = e.i; });
  H.end = T.board.length === 5 && s.cards.length === Tb.need(T) ? look(T, me, 3) : 0; H.told = (r.told || []).filter(x => x.i === me).map(x => x.k); return H;
}
const up = e => e.a === "bet" || e.a === "raise", bet = (H, st) => H.my.some(e => e.s === st && up(e)), who = (H, id) => H.T.seats.findIndex(s => s.who === id), seat = (H, i) => H.T.seats[i] || {};
// you folded after the flop, and the one who bet had the better hand at that moment. least: what you gave up at least
const right = (H, least) => { const e = H.my.find(e => e.a === "fold" && e.s); if (!e || e.g < least || e.by < 0 || seat(H, e.by).cards.length !== Tb.need(H.T)) return null; return worth(H.T, e.by, e.s) > worth(H.T, H.me, e.s) ? e : null; };
// somebody folded a better hand to your last bet
const pushed = (H, ok) => H.T.log.some((e, k) => { if (e.a !== "fold" || !e.s || e.i === H.me || !ok(seat(H, e.i))) return false; const b = H.my.filter(x => up(x) && x.k < k && x.s === e.s).pop(); return !!b && !H.T.log.slice(b.k + 1, k).some(x => up(x)) && worth(H.T, e.i, e.s) > worth(H.T, H.me, e.s); });
const clean = (list, q) => list.reduce((a, m) => m.g === "mistake" ? 0 : a + 1, q);
// the pot before the flop was yours because nobody answered your last raise. again: it was not the first one
const alone = (H, again) => { const e = H.my.filter(x => !x.s).pop(); return !H.flop && H.win && !!e && e.a === "raise" && (!again || H.T.log.slice(0, e.k).some(x => x.a === "raise" && x.i !== H.me)); };

/* ---------- the missions ---------- */
/* Two for each person, one after the other. need: how often. hand(H, q, m): the new count after a hand, read(x, q): after you said what somebody holds, guess(ok, q): after you named a style, night(N, q): when the evening is over.
   m: what the mission itself keeps (m.on). pay: in seats of this room. ask and done: what they say. tells: about whom you hear something when the first one is done. The ids are what the progress hangs on */
const one = ok => (H, q) => ok(H) ? q + 1 : q;
const LIST = [
  { id: "sam1", who: "sam", title: "Keep betting", need: 2, lesson: "post-value-bets", tells: "nico", ask: "You bet once, and then you get scared. Go on for once!", goal: "Bet on the flop and on the turn in the same hand, and win it. 2 times.", done: "That's how you do it. I would have paid for both, by the way.", hand: one(H => H.win && bet(H, 1) && bet(H, 2)) },
  { id: "sam2", who: "sam", title: "One pair is enough", need: 1, lesson: "read-loose-tables", ask: "People here come along with anything. One pair is a big hand in this kitchen, believe me.", goal: "Win a hand with one pair when the cards are shown.", done: "See? With one pair! I'm telling everybody that I taught you that.", hand: one(H => H.show && H.win && H.end >> 8 === 1) },
  { id: "nico1", who: "nico", title: "Call Nico", need: 2, lesson: "read-player-types", tells: "sam", ask: "You never call me. Are you afraid of a man who sells cars?", goal: "Call a bet or a raise of Nico's, and win the hand. 2 times.", done: "All right, all right. You looked under the hood.", hand: one(H => { const n = who(H, "nico"); return n > 0 && H.win && H.my.some(e => e.a === "call" && e.by === n); }) },
  { id: "nico2", who: "nico", title: "Let him do the work", need: 1, lesson: "post-planning-streets", ask: "I bet for everybody, that's the way I am. You could simply lean back and wait for a good hand.", goal: "Win a hand in which Nico loses at least 30 chips.", done: "That was my whole Saturday. I nearly sold you a car for it.", hand: one(H => { const n = who(H, "nico"); return n > 0 && H.win && H.T.result.net[n] <= -30; }) },
  { id: "edda1", who: "edda", title: "Out in time", need: 1, lesson: "post-facing-a-bet", tells: "gus", ask: "Folding is a skill. Nobody claps for it, but I count it.", goal: "Fold a pair or better after the flop when the player who bets really has the better hand. You see it when the cards are open.", done: "A good fold. That is money, even if nobody can see it.", hand: one(H => !!right(H, 2)) },
  { id: "edda2", who: "edda", title: "Homework", need: 20, lesson: "start-first-hands", ask: "Before the flop there is a right answer nearly every time. I would like to see 20 of them, please. In a row.", goal: "Make 20 decisions before the flop in a row without a mistake. Decisions with a hint do not count.", done: "20 out of 20. In my class that was an A.", hand: (H, q) => clean(H.G.filter(m => !m.s), q) },
  { id: "gus1", who: "gus", title: "What a draw may cost", need: 2, lesson: "odds-pot-odds", tells: "edda", ask: "With flour I know what it costs and what I get for it. With a draw you should know that, too.", goal: "Decide 2 times like the coach when you have a draw.", done: "Exact change. I like that.", hand: (H, q) => q + H.G.filter(m => m.s && m.t === "draw" && m.g === "best").length },
  { id: "gus2", who: "gus", title: "A steady hand", need: 20, lesson: "post-what-you-have", ask: "I make 400 rolls a night, and every one has to be right. You only need 20.", goal: "Make 20 decisions after the flop in a row without a mistake. Decisions with a hint do not count.", done: "20 good ones. You could work for me.", hand: (H, q) => clean(H.G.filter(m => m.s), q) },

  { id: "rita1", who: "rita", title: "Raise her back", need: 2, lesson: "pre-facing-a-raise", tells: "walt", ask: "I raise, everybody hides. Boring! Somebody raise me back!", goal: "Win 2 hands in which Rita raises before the flop and you raise again.", done: "Finally! That was music.", hand: one(H => { const n = who(H, "rita"), k = H.T.log.findIndex(e => !e.s && e.i === n && e.a === "raise"); return n > 0 && k >= 0 && H.win && H.my.some(e => !e.s && e.a === "raise" && e.k > k); }) },
  { id: "rita2", who: "rita", title: "The chair behind her", need: 1, lesson: "post-position", ask: "Everybody wants to sit next to me. But on which side, that's the question.", goal: "Take the chair where Rita acts right before you, stay until the last hand, and go home with more than you brought.", done: "You sat behind me the whole evening. Clever. A little rude, but clever.", night: (N, q) => N.before === "rita" && N.full && N.net > 0 ? q + 1 : q },
  { id: "otis1", who: "otis", title: "What is under the water", need: 3, lesson: "read-ranges", tells: "rita", ask: "Nobody knows what the others have. Nobody even tries. Try.", goal: "Say what somebody holds, and be right 3 times. You can do that after the flop, when only one player is left against you. With Otis it counts double.", done: "Hm. You can see down there.", read: (x, q) => x.ok ? q + (x.who === "otis" ? 2 : 1) : q },
  { id: "otis2", who: "otis", title: "Sit still", need: 1, lesson: "adv-check-raise", ask: "You make too much noise when you have something. Sit still once.", goal: "Check after the flop with a pair or better, and win a pot of at least 30 chips with it.", done: "Good. You waited. It bit.", hand: one(H => H.win && H.pot >= 30 && H.my.some(e => e.s && e.a === "check" && e.g > 1)) },
  { id: "lou1", who: "lou", title: "Keep your head", need: 8, lesson: "pro-tilt", tells: "otis", ask: "When I lose a big one, I'm no good for an hour. Show me how you do it.", goal: "Lose at least 30 chips in one hand, and then make your next 8 decisions without a mistake.", done: "Not even a bad word. How do you do that?", hand(H, q, m) { if (m.on) q = clean(H.G, q); if (H.net <= -30) { if (!m.on || q < 3) q = 0; m.on = 1; } return q; } },
  { id: "lou2", who: "lou", title: "Hot air", need: 1, lesson: "read-bluffs", ask: "Half of the bets in here are hot air. I pour, I see it. Somebody only has to stay in.", goal: "Win a hand after you called or raised a bet that had nothing behind it. You see it when the cards are open.", done: "There. Nothing but air. I could have told you, but I'm working.", hand: one(H => H.win && H.T.log.some((e, k) => e.i !== H.me && up(e) && B.bluffed(H.T, e) && H.my.some(x => x.k > k && x.s === e.s && (x.a === "call" || x.a === "raise")))) },

  { id: "frank1", who: "frank", title: "Take the blinds", need: 4, lesson: "pre-late-seats", tells: "ivy", ask: "You know what my doctor says? Don't get excited. So I let the small pots go.", goal: "Win 4 hands with a raise before the flop that nobody calls.", done: "My blinds paid for your dinner. I hope it was good.", hand: one(H => alone(H)) },
  { id: "frank2", who: "frank", title: "Nobody wants it", need: 4, lesson: "post-continuation-bet", ask: "Half of the pots here belong to nobody. I leave them lying on the table. At my age one doesn't bend down any more.", goal: "Win 4 hands after the flop with a bet that everybody folds to.", done: "4 pots, and nobody saw a card. I would have been too tired for that.", hand: one(H => { const e = H.my.filter(x => x.s).pop(); return H.flop && H.win && !H.T.result.show && !!e && up(e); }) },
  { id: "priya1", who: "priya", title: "Say it out loud", need: 4, lesson: "read-narrowing", tells: "magnus", ask: "Everybody says “I knew it” afterwards. I want to hear it before.", goal: "Say what somebody holds, and be right 4 times. You can do that after the flop, when only one player is left against you.", done: "4 right. That is no accident any more, I checked.", read: (x, q) => x.ok ? q + 1 : q },
  { id: "priya2", who: "priya", title: "Almost nothing given away", need: 1, lesson: "odds-expected-value", ask: "Everybody counts what they win. I count what I give away.", goal: "Play a night with at least 6 decisions after the flop, and give away no more than 6 chips with all of them together. The coach counts it.", done: "I have checked your night twice. It's right.", night: (N, q) => N.late >= 6 && N.cost <= 6 ? q + 1 : q },
  { id: "ivy1", who: "ivy", title: "The second move", need: 2, lesson: "adv-check-raise", tells: "frank", ask: "Everybody attacks at once. The strongest move is the second one.", goal: "Check after the flop, then bet or raise later in the same hand, and win it. 2 times.", done: "Now you see why I like it.", hand: one(H => { const c = H.my.find(e => e.s && e.a === "check"); return !!c && H.win && H.my.some(e => e.k > c.k && up(e)); }) },
  { id: "ivy2", who: "ivy", title: "Two ways to win", need: 1, lesson: "post-draws", ask: "A draw is an open file. You can wait on it, or you can attack with it.", goal: "Bet or raise with a draw, and win the hand.", done: "They fold, or you hit. That is two ways, and they had one.", hand: one(H => H.win && H.my.some(e => up(e) && e.g === 1)) },

  { id: "omar1", who: "omar", title: "Who is who", need: 2, lesson: "read-player-types", tells: "yuki", ask: "3 minutes in my car and I know everything about somebody. How long do you need?", goal: "Name the playing style of 2 strangers right. The guest chair has a new one every night. You find the question in the list of players, after 8 hands.", done: "2 people, 2 times right. You should drive a taxi.", guess: (ok, q) => ok ? q + 1 : q },
  { id: "omar2", who: "omar", title: "With empty hands", need: 2, lesson: "read-bluffs", ask: "Anybody can win with aces. Win with nothing, then we talk.", goal: "Win 2 hands after the flop with a bluff: you bet or raise with nothing made yet, and everybody folds.", done: "With nothing! And with that face! I'm proud.", hand: one(H => { const e = H.my.filter(x => x.s && up(x)).pop(); return H.win && !H.T.result.show && !!e && e.air > 0; }) },
  { id: "yuki1", who: "yuki", title: "The big fold", need: 2, lesson: "adv-defending", tells: "omar", ask: "People remember their big calls. I keep a list of my folds.", goal: "Fold a pair or better when the player who bets really has the better hand. One such fold on the turn or on the river is enough, on the flop it takes 2.", done: "That fold was worth more than the last pot you won. It's on my list.", hand(H, q) { const e = right(H, 2); return e ? q + (e.s > 1 ? 2 : 1) : q; } },
  { id: "yuki2", who: "yuki", title: "The story does not fit", need: 3, lesson: "pro-bluff-catching", ask: "Sometimes the bets tell a story that no hand fits. Then there is nothing behind it. Say so while it still takes courage.", goal: "Say that somebody holds nothing, and be right 3 times. You can do that after the flop, when only one player is left against you.", done: "3 stories that did not fit. You heard it.", read: (x, q) => x.ok && x.v === 0 ? q + 1 : q },
  { id: "marta1", who: "marta", title: "The end of the shift", need: 1, lesson: "home-first-night", tells: "cleo", ask: "The mistakes happen in the last hour. In my job, and in yours.", goal: "Stay until the last hand of a night, and make no mistake in the last 5 hands.", done: "Awake until the end. I would let you look after my patients.", night: (N, q) => N.full && N.tail >= 3 && !N.slips ? q + 1 : q },
  { id: "marta2", who: "marta", title: "The last little bit", need: 1, lesson: "adv-keep-betting", ask: "I call you with anything. You must have noticed. So why do you check at the end?", goal: "Bet on the turn or on the river, get called, and win when the cards are shown.", done: "There you go. I would have had to see it, too.", hand: one(H => H.show && H.win && H.my.some(e => e.s > 1 && up(e) && H.T.log.some((x, k) => k > e.k && x.s === e.s && x.i !== H.me && x.a === "call"))) },

  { id: "theo1", who: "theo", title: "A good show", need: 2, lesson: "adv-balance", tells: "zoe", ask: "Show me something! I don't mind losing, I mind being bored.", goal: "Get caught with a bluff once, and win a pot of at least 50 chips once with your cards on the table. The order does not matter.", done: "The clown and the bank robber in one person. What an evening!", hand(H, q, m) { if (H.told.includes("B")) m.on |= 1; if (H.show && H.win && H.pot >= 50) m.on |= 2; return (m.on & 1) + (m.on >> 1 & 1); } },
  { id: "theo2", who: "theo", title: "Take it properly", need: 1, lesson: "pro-deep-stacks", ask: "Why does nobody bet properly here? I have so much money, and nobody wants it.", goal: "Win a hand in which one of the others loses at least 60 chips.", done: "NOW we are playing cards!", hand: one(H => H.win && H.T.result.net.some((x, i) => i !== H.me && x <= -60)) },
  { id: "zoe1", who: "zoe", title: "Make them believe it", need: 1, lesson: "read-bluffs", tells: "lasse", ask: "They all think here. That's their problem: somebody who thinks can be talked out of a good hand.", goal: "Make a thinker fold a better hand than yours after the flop.", done: "Thought out of the pot. Beautiful.", hand: one(H => pushed(H, s => !!s.mind)) },
  { id: "zoe2", who: "zoe", title: "The second question", need: 1, lesson: "adv-keep-betting", ask: "One bluff is a question. A bluff on the turn is an answer.", goal: "Win a hand with a bluff on the turn or on the river: you bet with nothing, and everybody folds.", done: "Nothing on the flop, nothing on the turn, and all the chips. I need a minute.", hand: one(H => { const e = H.my.filter(x => x.s && up(x)).pop(); return H.win && !H.T.result.show && !!e && e.s > 1 && e.air > 0; }) },
  { id: "lasse1", who: "lasse", title: "Over the edge", need: 2, lesson: "adv-light-3bets", tells: "theo", ask: "At the top you may not brake. If somebody raises, go over it.", goal: "Raise again when somebody has raised before the flop, and win because everybody folds. 2 times.", done: "No brakes. You would have been good on skis.", hand: one(H => alone(H, true)) },
  { id: "lasse2", who: "lasse", title: "A clean run", need: 1, lesson: "pro-review", ask: "One run, no mistake. I only ever managed it twice.", goal: "Play a night until the last hand with no mistake at all in your decisions.", done: "Clean from top to bottom. I'm a little jealous.", night: (N, q) => N.full && N.made >= 10 && !N.wrong ? q + 1 : q }
];
const byId = Object.fromEntries(LIST.map(m => [m.id, m]));
// the mission somebody has for you now. s: how many of theirs are done
const of = (who, s) => LIST.filter(m => m.who === who)[s] || null;
// money, in parts of a seat in that room
const PAY = [.25, .4];

/* ---------- saying what somebody holds ---------- */
const HOLDS = [["Nothing"], ["A draw"], ["A pair"], ["Two pair or better"]];
/* What is right for seat i on street st. Sometimes two answers fit: a pair with a draw beside it, or a pair of one's own next to one that lies on the table */
function truth(T, i, st) {
  const x = look(T, i, st), g = x & 7, d = x >> 3 & 3, cat = x >> 8, ok = g === 4 ? [3] : g > 1 ? [2] : g === 1 ? [1] : [0]; if (T.game) { if (d && g !== 1) ok.push(1); if (g === 1 && cat === 1) ok.push(2); return ok; } if (st < 3 && (g === 2 || g === 3) && d) ok.push(1); if ((g === 2 || g === 3) && cat > 1) ok.push(3); if (st < 3 && g === 0 && d) ok.push(1); if (g === 1 && cat === 1 && B.boardInfo(T.board.slice(0, st + 2).map(c => ID[c])).cat === 0) ok.push(2); return ok;
}

/* ---------- side bets on the next flop ---------- */
const R3 = c => c.map(x => x % 13), S3 = c => c.map(x => Math.floor(x / 13)), same = a => Math.max(...a.map(x => a.filter(y => y === x).length));
const FLOPS = {
  ace: ["An ace among the next 3 shared cards", c => R3(c).includes(12)], king: ["A king among the next 3 shared cards", c => R3(c).includes(11)], suit: ["2 or more of the next 3 shared cards in the same suit", c => same(S3(c)) > 1], three: ["All 3 of the next shared cards in the same suit", c => same(S3(c)) > 2],
  pair: ["2 of the next 3 shared cards with the same rank", c => same(R3(c)) > 1], low: ["No card higher than a nine among the next 3 shared cards", c => R3(c).every(r => r < 8)], face: ["A jack, a queen or a king among the next 3 shared cards", c => R3(c).some(r => r > 8 && r < 12)], red: ["The next 3 shared cards all red", c => S3(c).every(s => s === 1 || s === 2)], heart: ["A heart among the next 3 shared cards", c => S3(c).includes(1)]
};
let odds = null;
// counted over all 22,100 flops, not looked up
function chance(id) {
  if (!odds) { const K = Object.keys(FLOPS), n = Object.fromEntries(K.map(k => [k, 0])); let all = 0; for (let a = 0; a < 52; a++) for (let b = a + 1; b < 52; b++) for (let c = b + 1; c < 52; c++) { all++; K.forEach(k => { if (FLOPS[k][1]([a, b, c])) n[k]++; }); } odds = Object.fromEntries(K.map(k => [k, n[k] / all])); }
  return odds[id];
}
// who likes to bet, and how often their price is good for you: Nico cannot count, Walt can
const BOOKIES = { nico: .62, walt: .35, ivy: .5, omar: .4, theo: .7 };
/* An offer: you put in a and win b, both in cents. unit: the smallest amount that is fun, a big blind. The price is always clearly good or clearly bad, so that there is something to find out */
function offer(who, unit, rng) {
  const K = Object.keys(FLOPS), good = rng() < BOOKIES[who];
  for (let k = 0; k < 60; k++) { const id = K[Math.floor(rng() * K.length)], p = chance(id), fair = (1 - p) / p, f = good ? 1.25 + .6 * rng() : .5 + .3 * rng(), a = unit * [2, 3, 4, 5][Math.floor(rng() * 4)], b = Math.round(a * fair * f / unit) * unit, edge = (p * (a + b) - a) / a; if (b >= unit && b <= 40 * unit && (good ? edge > .1 && edge < 1 : edge < -.12)) return { who, id, a, b, p, good: edge > 0 }; }
  return null;
}
const need = o => o.a / (o.a + o.b), comes = (o, run) => FLOPS[o.id][1](run.slice(0, 3).map(c => ID[c]));

const Missions = { LIST, byId, of, PAY, sum, right, truth, nuts, HOLDS, FLOPS, BOOKIES, chance, offer, need, comes, look, worth };
if (node) module.exports = Missions; else root.Missions = Missions;
})(typeof self !== "undefined" ? self : this);
