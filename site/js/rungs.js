/* What the big tournament asks of you. It has six parts (field.js, stage), and each of them needs another way to play. When one begins you get a task for it, and never the same one again before you have had all of that part.
   Only the texts and the counting are here, so it also runs in Node (tools/field-rates.js tasks). big.js keeps which tasks you have had.
   A task: t: what to do, w: why just now, n: how often. f(h): how much this hand counts, "no": from the beginning again, "out": it is over. end(h): instead of counting, what is true when the part is over */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, B = node ? require("./bots.js") : root.Bots, Fi = node ? require("./field.js") : root.Field;
/* A hand that is over, as the tasks look at it. G: your moves with the coach's grade (tables.js), c: your chips now, others: the chips of the others at your table now */
function look(T, G) {
  const L = T.log, r = T.result, s = T.seats[0], mine = L.map((e, k) => ({ ...e, k })).filter(e => e.i === 0 && e.pot), pre = mine.filter(e => !e.s), post = mine.filter(e => e.s), raised = k => L.slice(0, k).filter(e => !e.s && e.a === "raise").length, bold = e => e.a === "bet" || e.a === "raise";
  const won = r.net[0] > 0, quiet = won && !r.show, last = post.filter(bold).pop(), top = T.seats.reduce((a, x, i) => i && x.pos && (a < 0 || x.from > T.seats[a].from) ? i : a, -1), paid = i => T.seats[i].all, g = st => G.filter(m => st == null || !!m.s === st), grade = (e, st) => (g(st)[(st ? post : pre).indexOf(e)] || {}).g;
  const open = pre.find(e => e.a === "raise" && !raised(e.k)), again = pre.find(e => e.a === "raise" && raised(e.k)), call = mine.find(e => e.a === "call" && e.n >= .5 * s.from), first = pre[0], caught = quiet || !r.show || !won ? null : mine.filter(e => e.s && e.a === "call").pop();
  return { T, G, won, quiet, pos: s.pos, net: r.net[0], from: s.from, bb: T.bb, c: s.stack, others: T.seats.slice(1).filter(x => x.stack > 0).map(x => x.stack), flop: T.board.length > 0, open: !!open, openGood: !!open && grade(open, false) === "best", openFine: !!open && grade(open, false) !== "mistake", again: !!again, bet: post.some(bold), fold: post.some(e => e.a === "fold" && grade(e, true) === "best"),
    slip: G.some(m => m.g === "mistake"), slipPre: g(false).some(m => m.g === "mistake"), played: G.length > 0, bluff: quiet && !!last && B.bluffed(T, last) > 0, pot: r.pots.reduce((a, p) => a + (p.back ? 0 : p.size), 0), top: won && top > 0 && T.seats[top].from > s.from * .8 && paid(top) >= T.bb, small: quiet && T.seats.some((x, i) => i && x.pos && x.from < s.from && x.all >= T.bb), allin: won && L.some(e => e.all && e.pot), out: won ? r.out.filter(i => i).length : 0,
    guard: s.pos === "BB" && !!first && raised(first.k) === 1 && first.a !== "fold" && grade(first, false) === "best", call: !!call, catch: won && !!caught && (() => { const e = L[caught.k - 1] && L.slice(0, caught.k).filter(x => bold(x) && x.s === caught.s && x.i !== 0).pop(); return !!e && B.bluffed(T, e) > 0; })() };
}
const calm = h => h.slip ? "no" : 1, PARTS = [
  { id: "start", name: "The start", text: "Everybody has many chips, and the blinds are small. Nobody wins the tournament now. But now is the time to find out who is who, and to get paid for good hands.", list: [
    { id: "s-pay", t: "Win 2 hands in which you have bet or raised after the flop.", w: "With many chips good hands earn the most when you bet them yourself. Whoever only calls waits for somebody else to do it.", n: 2, f: h => h.won && h.bet },
    { id: "s-seat", t: "Win 2 hands from the button or from the seat before it.", w: "Whoever acts last has seen what everybody else does. With many chips that is worth the most.", n: 2, f: h => h.won && (h.pos === "BTN" || h.pos === "CO") },
    { id: "s-calm", t: "10 hands in a row without a mistake before the flop.", w: "The start is long, and nobody gets a prize for being in a hurry.", n: 10, f: h => h.slipPre ? "no" : 1 },
    { id: "s-first", t: "Be the first to raise, 3 times.", w: "A raise can win at once, a call can not.", n: 3, f: h => h.openFine },
    { id: "s-big", t: "Win a pot of at least 30 big blinds.", w: "Big pots need good hands. At the start most people still pay for them.", n: 1, f: h => h.won && h.pot >= 30 * h.bb },
    { id: "s-guard", t: "Defend your big blind against a raise, 2 times, where the coach does it, too.", w: "You have already paid a part, so going on costs you less than anybody else.", n: 2, f: h => h.guard },
    { id: "s-let", t: "Fold after the flop, 2 times, where the coach folds, too.", w: "One pair is not enough to lose all of these chips with. The sooner a fold comes, the cheaper it is.", n: 2, f: h => h.fold },
    { id: "s-bluff", t: "Win a hand with a bluff after the flop.", w: "Nobody here has seen anything of you yet, so most people believe your first bets.", n: 1, f: h => h.bluff } ] },
  { id: "middle", name: "The middle", text: "The blinds go up, and whoever only waits loses chips with every round. From here on people fight for the blinds, also with hands that they would have folded at the start.", list: [
    { id: "m-steal", t: "Win 2 hands with the first raise, before anybody sees a flop.", w: "The blinds are now worth more than most hands win after the flop.", n: 2, f: h => h.won && h.open && !h.flop },
    { id: "m-again", t: "Raise after somebody else has raised, and win the hand.", w: "Many first raises come from hands that do not like a second one.", n: 1, f: h => h.won && h.again },
    { id: "m-avg", t: "Have more chips than the average when this part is over.", w: "The average only goes up. Whoever stands still falls behind.", end: h => h.c > h.avg },
    { id: "m-calm", t: "12 hands in a row without a mistake.", w: "In the middle nobody can afford to give chips away, and nobody notices when it happens.", n: 12, f: calm },
    { id: "m-top", t: "Win a hand against the person with the most chips at your table.", w: "Only somebody with more chips than you can throw you out. And only there you can win that much.", n: 1, f: h => h.top },
    { id: "m-in", t: "Win a hand in which somebody is all-in.", w: "With fewer blinds for everybody the last chips go in more often. It is better to bet them than to call with them.", n: 1, f: h => h.allin },
    { id: "m-out", t: "Send somebody home.", w: "Every chip that is lost here moves to somebody. It should be you now and then.", n: 1, f: h => h.out },
    { id: "m-late", t: "Raise first, 3 times, where the coach raises, too.", w: "Which hands are good enough depends on the seat. In the last seats far more of them are.", n: 3, f: h => h.openGood } ] },
  { id: "near", name: "Close to the prizes", text: "Only a few more have to go until the prizes begin. Nobody wants to be the last one who gets nothing, so careful people fold hands that they play at any other time. Whoever has many chips can use that. Whoever has few should count who has to pay the blinds first.", list: [
    { id: "n-steal", t: "Win a hand before the flop.", w: "Everybody is afraid of the last place without a prize. A raise costs you the same as always, and it works more often.", n: 1, f: h => h.won && !h.flop },
    { id: "n-safe", t: "Get into the prizes without a mistake.", w: "One wrong call here costs more than ten of them at the start.", f: h => h.slip ? "out" : 0, end: h => h.paid },
    { id: "n-more", t: "Get into the prizes with more chips than you have now.", w: "The first places pay the most, and nobody gets there by waiting.", end: h => h.paid && h.c > h.c0 },
    { id: "n-call", t: "Get into the prizes, and never call for more than half of your chips on the way.", w: "A call only wins with the better hand. A raise also wins when everybody folds, and now they fold a lot.", f: h => h.call ? "out" : 0, end: h => h.paid },
    { id: "n-small", t: "Win a hand without a showdown against somebody who has fewer chips than you.", w: "They can go out in this hand, and you can not. They know it, too.", n: 1, f: h => h.small },
    { id: "n-again", t: "Raise after somebody else has raised, or be the first to raise, and win without a showdown. 2 times.", w: "Whoever raises first now often raises only because it works. So a second raise works as well.", n: 2, f: h => h.quiet && (h.again || h.open) },
    { id: "n-in", t: "Get into the prizes.", w: "Sometimes waiting is the best move. How long the others can wait is written on their plates.", end: h => h.paid },
    { id: "n-calm", t: "6 hands in a row without a mistake.", w: "Now a call has to win more often than the pot says. The coach counts the prizes in.", n: 6, f: calm } ] },
  { id: "paid", name: "In the prizes", text: "Everybody who is left gets something. The fear is gone, and people with few chips put them in quickly. The next prizes are only a little better, the first ones are far better. From here on you play to win.", list: [
    { id: "p-up", t: "Still be there when 3 more people have gone.", w: "Many go out right after the prizes begin. Every one of them moves you up.", n: 3, f: h => h.c > 0 ? h.gone : "out" },
    { id: "p-last", t: "Get to the last table.", w: "Most of the points are given away there.", end: h => h.last },
    { id: "p-steal", t: "Win 2 hands with the first raise, before anybody sees a flop.", w: "The blinds are high now. Two of them pay for a whole round.", n: 2, f: h => h.won && h.open && !h.flop },
    { id: "p-out", t: "Send somebody home.", w: "Who is out is out, and the prize for the place before goes to somebody else.", n: 1, f: h => h.out },
    { id: "p-half", t: "Win a hand that gives you half as many chips again.", w: "The first prize is worth many of the last ones. Nobody wins it with what they have now.", n: 1, f: h => h.net >= .5 * h.from },
    { id: "p-calm", t: "8 hands in a row without a mistake.", w: "The others have stopped waiting. That is the moment to choose well.", n: 8, f: calm },
    { id: "p-top", t: "Win a hand against the person with the most chips at your table.", w: "Somebody has to stop them before the last table, or they decide everything there.", n: 1, f: h => h.top } ] },
  { id: "last", name: "The last table", text: "One table is left, and every better place pays clearly more. Look before each hand who has the fewest chips. As long as it is somebody else, they are in more danger than you are.", list: [
    { id: "l-up", min: 5, t: "Still be there when 2 more people have gone.", w: "Two people who fight each other move you up, and it costs you nothing.", n: 2, f: h => h.c > 0 ? h.gone : "out" },
    { id: "l-top", t: "Have the most chips at the table once.", w: "Whoever has the most can not be thrown out in one hand. Everybody else can.", n: 1, f: h => h.c > Math.max(0, ...h.others) },
    { id: "l-bluff", t: "Win a hand with a bluff after the flop.", w: "Everybody counts prizes now, and a big bet asks them whether this hand is worth one.", n: 1, f: h => h.bluff },
    { id: "l-quiet", t: "Win 3 hands without a showdown.", w: "The person with the best cards wins a showdown. All other hands go to whoever wants them more.", n: 3, f: h => h.quiet },
    { id: "l-out", t: "Send somebody home.", w: "Everybody at this table gets a better place by it, and you get the chips.", n: 1, f: h => h.out },
    { id: "l-calm", t: "8 hands in a row without a mistake.", w: "At the last table a mistake costs a place, and a place is worth more here than anywhere before.", n: 8, f: calm },
    { id: "l-again", t: "Raise after somebody else has raised, and win the hand.", w: "With few people at the table everybody raises with more hands. So a second raise meets fewer good ones.", n: 1, f: h => h.won && h.again } ] },
  { id: "two", name: "Two are left", text: "Now somebody pays a blind in every hand, and the other one pays two. Most hands are worth a raise on the button, and a pair is a good hand.", list: [
    { id: "t-row", t: "Win 3 hands in a row.", w: "With two people the one who keeps betting wins most of the small pots.", n: 3, f: h => h.won ? 1 : "no" },
    { id: "t-btn", t: "Raise 3 times from the button.", w: "On the button you act last after the flop. That is worth a raise with most hands.", n: 3, f: h => h.pos === "BTN" && h.open },
    { id: "t-quiet", t: "Win 4 hands without a showdown.", w: "Two people rarely have something at the same time.", n: 4, f: h => h.quiet },
    { id: "t-catch", t: "Call a bet that has nothing behind it, and win the hand.", w: "Whoever has to play nearly every hand often has nothing. A small pair is enough to find out.", n: 1, f: h => h.catch },
    { id: "t-win", t: "Win the tournament.", w: "The first place pays far more than the second.", end: h => h.place === 1 } ] }
];
const PART = Object.fromEntries(PARTS.map(p => [p.id, p])), ALL = PARTS.flatMap(p => p.list.map(x => ({ ...x, part: p.id }))), BY = Object.fromEntries(ALL.map(x => [x.id, x]));
/* Which part of the tournament it is (field.js, stage). At one table the prizes can still be some places away: then that is what counts, so there it is close to the prizes from the first hand on */
// A part that is over does not come again, also when the average grows faster than the blinds for a while (F.part)
// The parts of a size: with 3 tables the prizes begin at the last table, so nobody is in the prizes at another one
const parts = id => PARTS.filter(p => p.id !== "paid" || Fi.size(id).prizes.length > 6);
const ORDER = PARTS.map(p => p.id), part = F => { let s = Fi.stage(F); if (s !== "near" && s !== "two" && F.tables.length === 1 && F.left > Fi.places(F)) s = "near"; if (ORDER.indexOf(s) > ORDER.indexOf(F.part)) F.part = s; return F.part; };
// the next task of a part: one that you have had least often. had: { id: [how often you have had it, how often it was done] }, left: how many people are left, because some tasks need more of them
function draw(id, had, rng, left) { const L = PART[id].list.filter(x => !x.min || left >= x.min), n = x => (had[x.id] || [0])[0], low = Math.min(...L.map(n)), M = L.filter(x => n(x) === low); return M[Math.floor(rng() * M.length)].id; }
// what the tasks need to know after a hand. N: what the round has changed (field.js)
const after = (F, T, N, G) => ({ ...look(T, G), c: F.P[0].c, avg: Fi.average(F), gone: N.gone.filter(g => g[0]).length, paid: F.P[0].place ? F.P[0].place <= Fi.places(F) : F.left <= Fi.places(F), last: F.tables.length === 1, place: F.P[0].place });
// the task that is running: a = { id, q: so far, ok: 1 done, -1 not any more, c0: your chips when it began }
const begin = (id, c) => ({ id, q: 0, ok: 0, c0: c });
function count(a, h) { const x = BY[a.id]; if (a.ok || !x.f) return a; const v = x.f(h); if (v === "out") a.ok = -1; else if (v === "no") a.q = 0; else a.q += +v || 0; if (x.n && a.q >= x.n) a.ok = 1; return a; }
// the part is over, or the tournament. h: { c, avg, paid: you are in the prizes, last: at the last table, place }
function close(a, h) { const x = BY[a.id]; if (!a.ok) a.ok = x.end && x.end({ ...h, c0: a.c0 }) ? 1 : -1; return a; }
const far = a => { const x = BY[a.id]; return a.ok > 0 ? "done" : a.ok < 0 ? "not this time" : x.n > 1 ? `${Math.min(a.q, x.n)} of ${x.n}` : x.end ? "decided when this part is over" : "not yet"; };
const Rungs = { PARTS, PART, ALL, BY, look, after, part, parts, draw, begin, count, close, far };
if (node) module.exports = Rungs; else root.Rungs = Rungs;
})(typeof window === "undefined" ? globalThis : window);
