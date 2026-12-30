/* The climb: a year as a poker player, from the kitchen table towards the big game. Twelve months. In each one you pick a room, play five hands yourself,
   and the rest of the month is drawn by chance around what decisions like yours win there on average. Then something happens that needs an answer.
   At the end the result is taken apart: your decisions, luck, and everything between the hands. The year is saved after every step (store.js, climb). */
(function () {
"use strict";
const P = window.Poker, St = window.Store, T = window.Tables, UI = window.UI, { $, $$, esc, md, plural, gradePill, meter, twice } = UI, pages = window.PAGES = window.PAGES || [], pg = () => window.Page;
const START = 300, HANDS = 5, MONTH = 800, RULE = 15, NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/* The five rooms. foes: the players (bots.js). wins: big blinds won in 100 hands there when 100, 90, 80, 70 or 60% of the decisions match the coach.
   Measured with tools/climb-rates.js, 20,000 hands each, and smoothed. The losing end is taken at half, because a person's mistakes are smaller than random ones. */
const ROOMS = [
  { name: "The kitchen table", at: "at the kitchen table", to: "the kitchen table", foes: "home", sb: .1, bb: .2, tag: "10\u00a2/20\u00a2", line: "Friends, crisps and plastic chips. Nobody here likes to fold.", wins: [155, 110, 25, -30, -75] },
  { name: "The back room", at: "in the back room", to: "the back room of the bar", foes: "back", sb: .25, bb: .5, tag: "25\u00a2/50\u00a2", line: "Wednesdays behind the bar. Loud, loose and quick to raise.", wins: [130, 88, 20, -30, -75] },
  { name: "The card club", at: "in the card club", to: "the card club", foes: "club", sb: .5, bb: 1, tag: "50\u00a2/$1", line: "Regulars who know each other. Some of them study.", wins: [100, 65, 20, -32, -75] },
  { name: "The casino", at: "in the casino", to: "the casino", foes: "mixed", sb: 1, bb: 2, tag: "$1/$2", line: "Green felt, cameras, and people who can wait for good cards.", wins: [90, 62, 16, -35, -78] },
  { name: "The big game", at: "in the big game", to: "the big game", foes: "tough", sb: 2, bb: 5, tag: "$2/$5", line: "Everybody here has climbed up, too.", wins: [65, 45, 12, -35, -75] }
];
ROOMS.forEach(r => { r.buy = r.bb * 100; });
const SWING = 17; // how far one hand lands from the average, in big blinds (the same tool)
const rate = (room, score) => { const L = ROOMS[room].wins, x = Math.max(0, Math.min(4, (100 - score) / 10)), i = Math.min(3, Math.floor(x)); return L[i] + (L[i + 1] - L[i]) * (x - i); };
const gauss = () => { let u = 0; while (!u) u = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
const cash = x => `${x < 0 ? "\u2212" : ""}$${Math.abs(Math.round(x)).toLocaleString("en-US")}`, sign = x => Math.round(x) > 0 ? `+${cash(x)}` : cash(x), tone = x => x < 0 ? "minus" : x > 0 ? "plus" : "";
let E = null, el = null; // the year that is being played, and its place on the page

/* E: m month, step 0 room, 1 your hands, 2 the rest of the month, 3 what happens. sum: where the money came from. sq: the swings, squared and added up. n, p: your decisions at the table. made: [grade, lesson] */
const fresh = () => ({ v: 1, id: Date.now().toString(36), m: 0, step: 0, money: START, added: 0, room: 0, top: 1, line: [START], rooms: [], n: 0, p: 0, made: [], seen: [], now: "", last: 0, edge: 0, sum: { own: 0, avg: 0, luck: 0, ev: 0 }, sq: 0 });
// what was saved may come from somewhere else: anything that does not fit is replaced
function fix(x) {
  if (!x || typeof x !== "object" || x.v !== 1) return null; const f = fresh(), int = (v, lo, hi, d) => Number.isFinite(v) ? Math.max(lo, Math.min(hi, Math.round(v))) : d, nums = (a, lo, hi, n) => (Array.isArray(a) ? a : []).slice(0, n).map(v => int(v, lo, hi, 0));
  return { v: 1, id: String(x.id || f.id).replace(/[^a-z0-9]/g, "").slice(0, 12), m: int(x.m, 0, 12, 0), step: int(x.step, 0, 3, 0), money: int(x.money, 0, 1e7, START), added: int(x.added, 0, 1e6, 0), room: int(x.room, 0, 4, 0), top: int(x.top, 1, 5, 1), line: nums(x.line, 0, 1e7, 13), rooms: nums(x.rooms, 0, 4, 12), n: int(x.n, 0, 1e5, 0), p: Number.isFinite(x.p) ? Math.max(0, Math.min(1e5, x.p)) : 0,
    made: (Array.isArray(x.made) ? x.made : []).slice(0, 60).filter(a => Array.isArray(a) && ["best", "ok", "mistake"].includes(a[0])).map(a => [a[0], pg().byId[a[1]] ? a[1] : ""]), seen: (Array.isArray(x.seen) ? x.seen : []).filter(id => EVENTS.some(e => e.id === id)), now: EVENTS.some(e => e.id === x.now) ? x.now : "", last: int(x.last, -1e7, 1e7, 0), edge: int(x.edge, -50, 50, 0),
    sum: Object.fromEntries(["own", "avg", "luck", "ev"].map(k => [k, int((x.sum || {})[k], -1e8, 1e8, 0)])), sq: Number.isFinite(x.sq) ? Math.max(0, x.sq) : 0 };
}
const save = () => St.climb(E), score = () => (E.p + 8) / (E.n + 10) * 100, buy = () => ROOMS[E.room].buy, buyIns = (r, m) => Math.floor((m == null ? E.money : m) / ROOMS[r].buy);
// money from something else than cards. Nobody can pay more than there is
function pay(x) { const was = E.money; E.money = Math.max(0, E.money + Math.round(x)); E.sum.ev += E.money - was; return E.money - was; }
// some hands in a room, drawn by chance. most: what can be lost
function swing(room, hands, bbs, most) { const r = ROOMS[room]; return Math.round(Math.max(-(most || 1e9), (bbs / 100 * hands + gauss() * SWING * Math.sqrt(hands)) * r.bb)); }
const nice = x => [5, 10, 20, 30, 50, 80, 100, 150, 200, 300, 500, 800, 1000, 1500, 2000].reduce((a, v) => Math.abs(v - x) < Math.abs(a - x) ? v : a, 5);

/* ---------- what happens at the end of a month ---------- */
// when: only then it can come up. first: it goes before the others. ask: the question. act changes the year and may return a sentence
const next = () => Math.min(4, E.room + 1), EVENTS = [
  { id: "down", first: true, when: () => E.last <= -4 * buy(), ask: () => ({ title: "A bad month", lesson: "pro-tilt", text: `You lost **${cash(-E.last)}** this month, most of it on one Friday. What now?`, options: [
    { label: E.room < 4 ? `One evening in ${ROOMS[next()].to}, to win it back at once` : "Double the stakes for one evening, to win it back at once", grade: "mistake", why: "The cards do not know what you lost. In a bigger game the players are better, and one ordinary bad evening costs even more.", act() { const x = pay(swing(next(), 100, -20, 3 * ROOMS[next()].buy)); return x < 0 ? `It costs you another **${cash(-x)}**.` : `This time you get lucky and win **${cash(x)}**. That is the dangerous kind of luck.`; } },
    { label: "Go through the big hands with a cool head, then decide", grade: "best", why: `Two questions matter. Did you play badly, or did you just run badly? And do you still have ${RULE} buy-ins for this game? If not, move down for a while.` },
    { label: "Take two weeks off", grade: "ok", why: "A break is never wrong, and poker will still be there. The hands you lost are still worth a look, though." }] }) },
  { id: "up", first: true, when: () => E.last >= 6 * buy() && E.room < 4, ask: () => { const r = ROOMS[next()], ready = E.money >= RULE * r.buy; return { title: "A great month", lesson: "home-bankroll", text: `You won **${cash(E.last)}** this month. Nico slaps your back: "You are far too good for this game. Come along to ${r.to} on Friday!"`, options: [
    { label: "Go, and take everything along", grade: "mistake", why: "One good month is mostly luck, and a bankroll that sits on one table is no bankroll any more.", act() { const x = pay(swing(next(), 100, rate(next(), score()) - 15, E.money * .6)); return x < 0 ? `You leave **${cash(-x)}** there.` : `You win **${cash(x)}** there. It could just as well have gone the other way.`; } },
    { label: "Go with one buy-in, for the experience", grade: "ok", why: "One buy-in is a fair price for a look around, as long as it stays at one.", act() { const x = pay(swing(next(), 60, rate(next(), score()) - 10, r.buy)); return x < 0 ? `The evening costs you **${cash(-x)}**.` : `You even win **${cash(x)}**.`; } },
    { label: `Stay, and move up when ${RULE} buy-ins are there`, grade: "best", why: ready ? `They are there now: ${cash(E.money)}. So move up at the start of a month, rested and with a plan, and not on a Friday because somebody cheers.` : `That would be ${cash(RULE * r.buy)}, and you have ${cash(E.money)}. One good month says little about how good you are, because the cards decide most of it.` }] }; } },
  { id: "note", when: () => E.room < 2, ask: () => ({ title: "A note instead of chips", lesson: "home-house-rules", text: `Sam has lost two buy-ins and has no cash left. Sam writes "I owe you ${cash(buy())}" on a beer mat and would like chips for it.`, options: [
    { label: "Give Sam the chips. We are friends", grade: "mistake", why: "That is how friendships end over a card game. Money that nobody can see is lost more easily, and tonight Sam will hardly win it back." },
    { label: "Chips only for cash, the same rule for everybody", grade: "best", why: "One rule for all hurts nobody. Agree on it before the first hand, and nobody has to say no to a friend at midnight." },
    { label: "Lend Sam the money yourself, away from the table", grade: "ok", why: "Kind, and the game stays clean. Just do not count on seeing it again this month.", act() { pay(-buy()); } }] }) },
  { id: "late", ask: () => ({ title: "Half past one", lesson: "pro-tilt", text: "You wanted to stop at one o'clock, or after two lost buy-ins. It is half past one, and you have just lost the second one with aces.", options: [
    { label: "One more buy-in. The others are tired too", grade: "mistake", why: "So are you, and you are the one who is angry. The limit was set by the calm version of you.", act() { const x = pay(Math.random() < .65 ? -buy() : .6 * buy()); return x < 0 ? `Forty minutes later the **${cash(-x)}** are gone, too.` : `You win **${cash(x)}** back. Next time you will believe that it always works.`; } },
    { label: "Go home. That was the plan", grade: "best", why: "The plan was made by somebody who was awake. The game will be there again next week." },
    { label: "Ten minutes of fresh air, then decide", grade: "ok", why: "Much better than the next hand straight away. After your finish time the answer is nearly always the same: home." }] }) },
  { id: "phone", ask: () => ({ title: "A quick look", lesson: "home-house-rules", text: "A big bet on the river, and you hold two pair. It is close. The phone with all your charts is in your pocket.", options: [
    { label: "Look it up quickly under the table", grade: "mistake", why: "Help during a hand is cheating, whether it comes from a phone or from a friend. In a casino it can cost you your seat for good." },
    { label: "Ask for a moment, think and decide", grade: "best", why: "Taking a moment is always allowed. Write the hand down afterwards and look it up tomorrow. That is how the charts get into your head." },
    { label: "Ask your neighbor, who has folded", grade: "mistake", why: "One hand, one player. Nobody who is out may help, and the neighbor could give away what was folded." }] }) },
  { id: "hotel", ask: () => ({ title: "Room 412", text: "A stranger at the bar knows about a private game in a hotel room. \"Rich people who cannot play. Just bring cash, as much as you can.\"", options: [
    { label: "Go along. Players like that are rare", grade: "mistake", why: "So are strangers who give money away. You know neither the people nor the cards, and nobody there would help you if something is wrong.", act() { const x = pay(-Math.min(E.money * .3, 3 * buy())); return `They all seem to know each other. After an hour **${cash(-x)}** are gone.`; } },
    { label: "Thank you, but no", grade: "best", why: "A game is good when you know who runs it, who deals, and how you get home with your money. Here you know none of it." },
    { label: "Take a friend along and only watch", grade: "ok", why: "Safer than going alone, and all you lose is an evening. You still would not know whose cards those are." }] }) },
  { id: "seat", ask: () => ({ title: "Two free seats", lesson: "read-player-types", text: "At the first table five quiet people fold, and fold, and fold. At the second one there is laughter, three players see every flop, and Rita raises every other hand without a look at the cards.", options: [
    { label: "The quiet table. No trouble there", grade: "mistake", why: "No trouble, but no money either. You win from players who call too often, and they sit at the other table.", act() { E.edge = -10; } },
    { label: "The loud table, right behind Rita", grade: "best", why: "The money is at the loud table. And when Rita acts before you, you have already seen the raise and only put chips in when you have a hand for it. Next month will be a little better for it.", act() { E.edge = 10; } },
    { label: "The loud table, right in front of Rita", grade: "ok", why: "The right table, but the wrong chair. You call, Rita raises behind you, and that costs you a little all evening." }] }) },
  { id: "slow", ask: () => ({ title: "The last card is yours", lesson: "home-table-manners", text: "You hold a full house. Nico turns over a flush, smiles, and already reaches for the chips.", options: [
    { label: "Let Nico enjoy it for a moment, then show", grade: "mistake", why: "That is a slow roll, about the rudest thing you can do with a winning hand. People remember it for years." },
    { label: "Show both cards at once", grade: "best", why: "Quick, friendly, both cards face up. The cards speak for themselves, and everybody stays in a good mood." },
    { label: "Say \"full house\" and keep the cards down", grade: "mistake", why: "Words win no pot. A hand counts when both cards lie face up, and a hand that was thrown away cannot win." }] }) },
  { id: "stakes", ask: () => ({ title: "Double the blinds?", lesson: "home-bankroll", text: "It is the last hour. Two players are behind and want to double the blinds until the end. The others shrug.", options: [
    { label: "Fine, if everybody wants it", grade: "mistake", why: `Your ${cash(buy())} are only 50 big blinds now, and the evening can cost twice what you planned. Bigger stakes to get even are an expensive idea, also when it is somebody else's.`, act() { const x = pay(swing(E.room, 40, -10, buy()) * 2); return `The hour ${x < 0 ? `costs you **${cash(-x)}**` : `brings you **${cash(x)}**`}.`; } },
    { label: "Say no: the same blinds until the end", grade: "best", why: "Stakes are agreed before the first hand, and one no is enough. Nobody can be angry with somebody who keeps to the rules." },
    { label: "Let them, and go home an hour early", grade: "ok", why: "Also good. You miss an hour of poker, and you keep your limit." }] }) },
  { id: "system", when: () => E.money >= 250, ask: () => ({ title: "Nine out of ten", lesson: "pro-review", text: "An ad on your phone: **\"Win 9 of 10 evenings! The secret system of the professionals. Only today for $99.\"**", options: [
    { label: "Buy it. One good evening pays for it", grade: "mistake", why: "Nobody wins 9 evenings out of 10. Whoever could would be playing, not selling.", act() { pay(-99); return "It is 14 pages long, and page one says that you need discipline."; } },
    { label: "Go through your own hands of last month instead", grade: "best", why: "It costs nothing, and it is about the mistakes that you really make. Two hands a week are enough. Next month will be a little better for it.", act() { E.edge = 5; } },
    { label: "Buy a good poker book for $30", grade: "ok", why: "A good book is worth it, if you read it with a pencil. It does not replace a look at your own hands.", act() { pay(-30); } }] }) },
  { id: "cup", when: () => E.money >= 250, ask: () => { const x = nice(E.money / 50), play = n => { pay(-x * n); if (Math.random() > .18) return `You finish in place ${10 + Math.floor(Math.random() * 45)}: no prize.`; const k = Math.floor(Math.random() ** 1.4 * 9), won = Math.round([.28, .18, .13, .1, .08, .07, .06, .05, .05][k] * 60 * x); pay(won); return `You finish ${["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth"][k]} and win **${cash(won)}**!`; }; return { title: "The tournament of the year", lesson: "tour-how-they-work", text: `60 players, ${cash(x)} to enter, and the first nine get a prize. Half the town is there.`, options: [
    { label: `One entry, and the ${cash(x)} count as spent`, grade: "best", why: `You could pay about ${Math.floor(E.money / x)} of these entries, so one is a fair price for a big day. Most entries win nothing, even for good players.`, act: () => play(1) },
    { label: "One entry, and buy back in as often as it takes", grade: "mistake", why: "Every new entry is a new price for the same prizes. After four of them even most of the paid places do not cover the bill.", act: () => `It takes four entries, ${cash(4 * x)}. ${play(4)}` },
    { label: "Skip it and play the normal game", grade: "ok", why: "Nothing wrong with that. Still, once a year a small entry is a cheap way to learn how a tournament feels." }] }; } },
  { id: "backer", when: () => E.room < 4, ask: () => ({ title: "Somebody else's money", lesson: "home-bankroll", text: "A man in a good suit has watched you all evening. \"I pay your buy-ins in the big game. We split what you win.\"", options: [
    { label: "Shake hands. It is not your money", grade: "mistake", why: "Who pays for a losing month? When does it end? Nobody said, and you are not ready for that table yet.", act() { if (Math.random() < .3) { const x = pay(2 * buy()); return `It goes well, and your half is **${cash(x)}**. Then you get up while you can.`; } const x = pay(-2 * buy()); return `After two evenings his money is gone, and suddenly half of it was your risk. You pay **${cash(-x)}**.`; } },
    { label: "Ask for the rules in writing first", grade: "ok", why: "The right question. Who pays the losses, how long does it run, who chooses the stakes? If the answer is a laugh, you know enough." },
    { label: "No, thank you. I play what I can pay for", grade: "best", why: "You stay free to get up whenever you like. The big game will still be there when your own money is enough for it." }] }) },
  { id: "hands", ask: () => { const x = .4 * buy(); return { title: "Shaking hands", lesson: "read-tells", text: `A quiet player who hardly ever bets pushes **${cash(x)}** into the pot on the river, and the hand with the chips is shaking. You hold top pair.`, options: [
    { label: "Nervous, so it must be a bluff: call", grade: "mistake", why: "A shaking hand at a big bet is more often joy than fear. And the bet itself is the better clue: somebody who hardly ever bets has something.", act() { const y = pay(Math.random() < .85 ? -x : 1.5 * x); return y < 0 ? `It is a full house. The call costs you **${cash(-y)}**.` : `It really was a bluff, and you win **${cash(y)}**. Do not count on it.`; } },
    { label: "Fold, and watch what gets shown", grade: "best", why: "The bet says it first: quiet players do not bluff big. The shaking hand fits, too. And if the cards are shown, you know more for next time." },
    { label: "Raise, to see who is braver", grade: "mistake", why: "A player who has it will not fold, and only better hands call you.", act() { const y = pay(-buy()); return `The call comes at once. That was **${cash(-y)}**.`; } }] }; } },
  { id: "log", ask: () => ({ title: "How much have you won?", lesson: "pro-review", text: "At dinner somebody asks: \"So, do you really win at poker?\" You notice that you do not know.", options: [
    { label: "\"Yes, most of the time\"", grade: "mistake", why: "That is a feeling. The good evenings stay in your head, the small bad ones do not, and without a list nobody knows." },
    { label: "Write down every evening from now on: hours, money in, money out", grade: "best", why: "Three numbers for each evening. After a year you know what you win, and in which game. This school has a page for it: **Game nights**." },
    { label: "Count what is in the tin now and then", grade: "ok", why: "Better than a feeling. But the tin does not tell you which game it came from and how many hours it took." }] }) },
  { id: "car", when: () => E.money >= 150, ask: () => { const x = nice(E.money * .22); return { title: "The car needs a repair", lesson: "home-bankroll", text: `It costs **${cash(x)}**. Your normal account is a bit low this month, and the poker money is right there in the tin.`, options: [
    { label: "Win it this weekend, in a bigger game", grade: "mistake", why: "Money that you need is the worst money to play with. You will call and fold for the car and not for the cards.", act() { const y = pay(swing(next(), 80, -20, 2 * ROOMS[next()].buy)); return y < 0 ? `You lose **${cash(-y)}**, and the car is still broken.` : `You win **${cash(y)}** and hardly sleep that weekend.`; } },
    { label: "Take it from the tin, and play smaller if it no longer fits", grade: "ok", why: "Nothing bad happens: poker money is money you can do without. Just count your buy-ins again before the next month.", act() { pay(-x); } },
    { label: "Pay it from your salary next month and leave the tin alone", grade: "best", why: "Two kinds of money in two places. The repair has nothing to do with your cards, and your bankroll stays what it is." }] }; } },
  { id: "show", ask: () => ({ title: "Cards held too high", lesson: "home-table-manners", text: "The person next to you lifts their cards so high that you can see both of them. Every time.", options: [
    { label: "Say it quietly: \"I can see your cards\"", grade: "best", why: "One sentence, and the game is fair again. In that chair you would want to hear it, too." },
    { label: "Say nothing. It is not your fault", grade: "mistake", why: "It is not your fault, but it is not your information either. The others play against somebody who sees more than they do." },
    { label: "Look the other way", grade: "ok", why: "Decent, but it only solves half of it: the neighbor on the other side can see them, too." }] }) },
  { id: "aces", ask: () => ({ title: "Aces, again", lesson: "pro-tilt", text: "For the third time this year you lose all your chips with aces against kings. \"This cannot be normal,\" you say.", options: [
    { label: "It is. Kings win that almost 1 time in 5", grade: "best", why: "It is about 81 to 19. Play long enough, and it happens again and again. With 100 big blinds each you still win 62 on average, every single time." },
    { label: "Play aces more carefully from now on", grade: "mistake", why: "Then you give away the best situation the game has. With aces you want all the chips in the middle before the flop.", act() { E.edge = -10; } },
    { label: "Ask for a new deck", grade: "ok", why: "It does not help, and it does not hurt. The cards have no memory." }] }) },
  { id: "twice", ask: () => ({ title: "Run it twice?", lesson: "pro-tilt", text: "All the chips are in. You have a flush draw, your opponent has three of a kind, and two cards are still to come. \"Shall we run it twice?\" That means two boards, and each one is for half the pot.", options: [
    { label: "Yes, gladly", grade: "best", why: "On average you get exactly the same, and the swing gets smaller. That is good for anybody who has to look after a bankroll." },
    { label: "No, once is enough", grade: "ok", why: "Also fine. The average is the same, only the swing is bigger." },
    { label: "Only when I am ahead. Behind, it would cost me", grade: "mistake", why: "It never costs you anything on average, ahead or behind. It only makes the extremes less likely." }] }) },
  { id: "pot", ask: () => { const x = .3 * buy(); return { title: "The wrong pile", lesson: "home-table-manners", text: `The dealer pushes the pot over to you, **${cash(x)}**. Only you have noticed that the other player had the higher straight.`, options: [
    { label: "Say so and push it back", grade: "best", why: "The best hand wins, not the quickest look. And next time somebody will say it for you." },
    { label: "Say nothing. Everybody can look for themselves", grade: "mistake", why: "It is not your pot. If it comes out later, nobody remembers the pot, but everybody remembers you.", act() { pay(x); E.edge = -10; return "Word gets around, and two players who liked to call you find another table."; } },
    { label: "Mention it after the next hand", grade: "mistake", why: "Too late. Once the next hand has begun, the pot usually stays where it is.", act() { pay(x); } }] }; } },
  { id: "friends", ask: () => ({ title: "Are you still alive?", text: "Thursday, Friday, Saturday, and a tournament on Sunday. On Monday a friend writes: \"Are you still alive?\"", options: [
    { label: "Keep going. The game is so good right now", grade: "mistake", why: "It will still be good next month. When poker takes the evenings that belonged to other people, it costs more than money." },
    { label: "Back to two evenings a week, and call the friend", grade: "best", why: "Two evenings were the plan. Rested people with something else in their week also play better." },
    { label: "Invite the friend to the next home game", grade: "ok", why: "A nice idea. But ask how the friend is doing, too, and not only about cards." }] }) }
];

/* ---------- one decision away from the table ---------- */
// done: what moves on once it is answered. The year is saved with the answer, so nobody can answer twice
function question(o, done) {
  el.innerHTML = `<section class="st-glass st-panel round cl-q"><h2>${esc(o.title)}${o.small ? ` <small>${esc(o.small)}</small>` : ""}</h2><p class="q story">${md(o.text)}</p><div class="opts list">${o.options.map((x, i) => `<button type="button" class="st-btn glass" data-i="${i}"><span>${esc(x.label)}${x.sub ? `<small>${esc(x.sub)}</small>` : ""}</span></button>`).join("")}</div><div class="after" aria-live="polite"></div></section>`;
  const box = el.firstChild, top = o.options.find(x => x.grade === "best"), was = E.money; UI.nameAnswers(box);
  $$("[data-i]", box).forEach((b, i) => b.onclick = () => {
    const x = o.options[i], said = x.act && x.act() || "", d = E.money - was; $$("[data-i]", box).forEach((y, k) => { y.disabled = true; y.classList.add(k === i ? { best: "right", ok: "fine", mistake: "wrong" }[x.grade] : o.options[k] === top ? "right" : "rest"); });
    E.made.push([x.grade, o.lesson || ""]); done(x); save(); St.addXp({ best: 5, ok: 2, mistake: 0 }[x.grade]);
    $(".after", box).innerHTML = `<div class="feedback"><p>${gradePill(x.grade)}</p><p>${md(x.why)} ${md(said)}</p>${x !== top && top ? `<p><b>Better: ${esc(top.label.replace(/^"|"$/g, ""))}.</b> ${md(top.why)}</p>` : ""}${d ? `<p class="note">Your money: ${cash(was)} before, **${cash(E.money)}** now.</p>`.replace(/\*\*(.+?)\*\*/, "<b>$1</b>") : ""}</div><div class="st-actions"><button type="button" class="st-btn primary" data-next>Go on</button></div>`; side(); onward($("[data-next]", box));
  });
}
const onward = b => { b.onclick = () => { go(); window.scrollTo(0, 0); const f = el && el.isConnected && $("button:not(:disabled)", el); if (f) f.focus({ preventScroll: true }); }; b.focus({ preventScroll: true }); UI.onto([[b.closest(".after") || b]], true); };

/* ---------- the four parts of a month ---------- */
const STEP = [
  function pick() {
    const can = ROOMS.map((r, i) => i).filter(i => buyIns(i) >= 1).slice(-4), fits = can.filter(i => buyIns(i) >= RULE).pop(), best = fits == null ? 0 : fits; if (!can.includes(best)) can.unshift(best);
    const why = i => { const n = buyIns(i), k = plural(n, "buy-in"); return i === best ? n >= 25 ? `${k}: more than the standard of 25. A bad month will not end the climb here.` : n >= RULE ? `${k}. That is the school's guide for people who play for fun, and it is enough for an ordinary bad month.` : `The smallest game there is, and you have ${k} for it. So get up for the evening when one of them is gone.`
      : i < best ? `Nothing wrong with that. With ${k} you are very safe, the climb just takes longer.` : n >= 8 ? `${k}. That is a shot. It can work, as long as you move back down when three of them are gone.` : `Only ${k}. Good players lose four or five in an ordinary bad month, and then there is nothing left to play with.`; };
    question({ title: NAMES[E.m], small: `Month ${E.m + 1} of 12`, text: `You have **${cash(E.money)}** for poker and for nothing else. Where do you play this month?`, lesson: "home-bankroll", options: can.map(i => { const r = ROOMS[i], g = i === best ? "best" : i < best || buyIns(i) >= 8 ? "ok" : "mistake"; return { label: r.name, sub: `Blinds ${r.tag}, ${cash(r.buy)} to sit down. You have ${plural(buyIns(i), "buy-in")}.`, grade: g, why: why(i), act() { E.room = i; if (g === "mistake") return ""; E.top = Math.max(E.top, i + 1); return r.line; } }; }) }, () => { E.step = 1; });
  },
  function hands() { page(); },
  // about 800 hands in eight evenings, drawn around what your decisions win here on average
  function rest() {
    const r = ROOMS[E.room], q = score(), avg = Math.round((rate(E.room, q) + E.edge) / 100 * MONTH * r.bb), sd = SWING * Math.sqrt(MONTH) * r.bb; let x = Math.round(avg + gauss() * sd), out = false; if (E.money + x <= 0) { x = -E.money; out = true; }
    const luck = x - avg, z = Math.abs(luck) / sd, was = E.money; E.money += x; E.sum.avg += avg; E.sum.luck += luck; E.sq += sd * sd; E.last += x; E.edge = 0; E.step = 3; E.now = ""; save(); side();
    el.innerHTML = `<section class="st-glass st-panel round"><h2>The rest of ${NAMES[E.m]} <small>eight evenings, about ${MONTH} hands ${r.at}</small></h2><div class="ev-sum"><span class="eq ${tone(x)}">${sign(x)}</span><p class="q story">${out ? "And then your money was gone. " : ""}Decisions like yours ${avg >= 0 ? "win" : "lose"} about **${cash(Math.abs(avg))}** a month here on average. ${z < .15 ? "This month it came out just like that." : `Luck ${luck > 0 ? "brought" : "took"} **${cash(Math.abs(luck))}**${z > 1.5 ? ", far more than usual" : z < .7 ? ", an ordinary swing" : ""}.`}</p></div>
      <div class="cl-graph"></div><p class="note">You had ${cash(was)} before and have ${cash(E.money)} now. The average is what play like yours (${Math.round(q)}% with the coach) wins against the school's computer players. Real players differ, so take it as a model and not as a promise.</p><div class="st-actions"><button type="button" class="st-btn primary" data-next>Go on</button></div></section>`.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
    draw($(".cl-graph", el)); onward($("[data-next]", el)); UI.say(`${sign(x)} in the rest of ${NAMES[E.m]}. You have ${cash(E.money)}.`);
  },
  function event() {
    let e = EVENTS.find(x => x.id === E.now); if (!e) { const L = EVENTS.filter(x => !E.seen.includes(x.id) && (!x.when || x.when())), F = L.filter(x => x.first), all = F.length ? F : L; e = all[Math.floor(Math.random() * all.length)]; if (!e) { over(); return go(); } E.now = e.id; E.seen.push(e.id); save(); }
    const o = e.ask(); question({ small: NAMES[E.m], ...o }, over);
  }
];
// the month is over
function over() { E.line.push(E.money); E.rooms.push(E.room); E.m++; E.step = 0; E.now = ""; E.last = 0; }
// not even enough for the smallest game
function broke() {
  question({ title: "The tin is empty", small: NAMES[E.m], lesson: "home-bankroll", text: `${E.money ? `You have ${cash(E.money)} left, too little to sit down anywhere.` : "All the poker money is gone."} What do you do?`, options: [
    { label: "Borrow $300 from a friend to win it back", grade: "mistake", why: "Borrowed money makes every pot too big for you. You play worse with it, and if you lose, you have lost twice.", act() { E.money += 300; E.added += 300; } },
    { label: "Play for matches this month, and put $100 aside from your salary", grade: "best", why: "The bankroll was there to be lost, and nothing else was touched. A month of practice costs nothing, and you start again at the smallest table.", act() { E.money += 100; E.added += 100; } },
    { label: "Stop for this year", grade: "ok", why: "A good decision if it no longer feels like fun. And if losing keeps you awake at night, talk to somebody about it.", act() { E.stop = true; } }] }, x => { if (E.stop) { while (E.line.length < 13) E.line.push(E.money); E.m = 12; delete E.stop; } else if (x.grade === "best") { E.room = 0; over(); } });
}
function go() { if (!el || !el.isConnected) return; if (!E) return intro(); side(); if (E.m > 11) return report(); if (!E.step && E.money < ROOMS[0].buy) return broke(); STEP[E.step](); }
// called by the table after your five hands, or earlier when your chips are gone (tables.js)
function played(x) {
  if (!E || E.step !== 1) { location.hash = "climb"; return; } const was = E.money; E.money = Math.max(0, E.money + Math.round(x.net * ROOMS[E.room].bb)); E.sum.own += E.money - was; E.last = E.money - was; E.n += x.moves; E.p += x.n; E.step = 2; save(); page();
}

/* ---------- pictures ---------- */
// your money over the year. Every line across is a room: the money that is enough for it, 15 buy-ins. Each step up is the same share more, so the picture has the same room for $300 as for $7,500
function draw(box) {
  if (!box) return; const W = Math.max(240, Math.round(box.clientWidth)), H = Math.max(190, Math.min(300, Math.round(W * .5))), V = E.line.concat(E.m < 12 && E.line.length === E.m + 1 ? [E.money] : []), lo = Math.log(60), hi = Math.log(Math.max(11000, ...V.map(v => v * 1.2))), G = 128, x = i => 6 + i / 12 * (W - G - 14), y = v => H - 22 - (Math.log(Math.max(60, v)) - lo) / (hi - lo) * (H - 34);
  const pts = V.map((v, i) => [i > E.m && E.m < 12 ? E.m + .7 : i, v]);
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Your money over the year: ${V.map(cash).join(", ")}">${ROOMS.map((r, i) => { const v = y(r.buy * RULE).toFixed(1); const c = E.top > i ? "been" : "", at = (+v + 4.5).toFixed(1); return `<line x1="0" x2="${W - G}" y1="${v}" y2="${v}" class="${c}"/><text x="${W - G + 8}" y="${at}" class="${c}">${r.name.replace("The ", "").replace(/^./, c => c.toUpperCase())}</text><text x="${W}" y="${at}" text-anchor="end" class="sum ${c}">${cash(r.buy * RULE)}</text>`; }).join("")}${NAMES.map((n, i) => `<text x="${x(i + .5).toFixed(1)}" y="${H - 4}" text-anchor="middle" class="mo ${i === E.m ? "on" : ""}">${n[0]}</text>`).join("")}<polyline points="${pts.map(([i, v]) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ")}"/>${pts.map(([i, v], k) => `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="${k === pts.length - 1 ? 5 : 2.6}"/>`).join("")}</svg>`;
}
const stairs = (now, top) => `<span class="cl-stairs" aria-hidden="true">${ROOMS.map((r, i) => `<i class="${i === now ? "on" : i < top ? "been" : ""}" style="--h:${i}"><b>${r.tag}</b></i>`).join("")}</span>`;
function side() {
  const box = $("#cl-side"); if (!box) return; $("#cl-when").textContent = E && E.m < 12 ? `${NAMES[E.m]}, month ${E.m + 1} of 12` : "";
  if (!E || E.m > 11) { box.innerHTML = `<section class="st-glass st-panel"><h2>The five rooms</h2><ol class="cl-rooms">${ROOMS.map(r => `<li><b>${r.name}<span>${r.tag}</span></b><small>${r.line} ${cash(r.buy)} to sit down.</small></li>`).join("")}</ol></section>`; return; }
  const good = E.made.filter(m => m[0] === "best").length; box.innerHTML = `<section class="st-glass st-panel"><h2>Your year</h2><div class="st-tiles three"><div><b>${cash(E.money)}</b><small>Poker money</small></div><div><b>${E.n ? Math.round(E.p / E.n * 100) + "%" : "\u2013"}</b><small>With the coach</small></div><div><b>${E.made.length ? `${good}/${E.made.length}` : "\u2013"}</b><small>Best answers</small></div></div><div class="cl-graph"></div><p class="note">Every line is a room, with the money that is enough for it: ${RULE} buy-ins.</p></section><section class="st-glass st-panel"><p class="note">Your year is saved after every step. You can stop at any time and go on tomorrow.</p><div class="st-actions"><button type="button" class="st-btn glass small" id="cl-again">Start the year again</button></div></section>`;
  draw($(".cl-graph", box)); twice($("#cl-again"), "year", "Sure? This year is lost", () => { E = fresh(); save(); go(); window.scrollTo(0, 0); });
}

/* ---------- the page ---------- */
function intro() {
  const c = St.s.climb; side(); el.innerHTML = `<section class="st-glass st-panel round cl-intro"><h2>From the kitchen table to the big game <small>about 30 minutes, in as many sittings as you like</small></h2>${stairs(0, c.top)}<p class="note explain">Five rooms, each with bigger blinds. 10\u00a2/20\u00a2 means that the two players after the dealer have to put in 10 and 20 cents before the cards come.</p><ul class="goals big"><li>You start in January with ${cash(START)}. In each month you choose the room, play ${HANDS} hands yourself and answer one question from the life of a poker player. Whoever has no chips left at the table leaves for that evening, and so do you.</li><li>The rest of the month passes quickly. How much you win depends on how well you decided, and on luck. Plenty of luck.</li><li>In December you see what came from your decisions and what came from the cards.</li></ul>${c.n ? `<p class="note">${plural(c.n, "year")} so far. The best one ended with ${cash(c.best)}, and you got as far as ${ROOMS[Math.max(0, c.top - 1)].to}.</p>` : ""}<div class="st-actions"><button type="button" class="st-btn primary">Start in January</button></div></section>`;
  $("button", el).onclick = () => { E = fresh(); save(); go(); window.scrollTo(0, 0); };
}
// how many of 100 people stand below a result that lies z normal swings from the average (Abramowitz and Stegun 26.2.17)
const below = z => { const a = Math.abs(z), t = 1 / (1 + .2316419 * a), q = Math.exp(-a * a / 2) / 2.5066 * t * (.31938153 + t * (-.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return Math.round((z > 0 ? 1 - q : q) * 100); };
function report() {
  const { byId } = pg(), net = E.money - START - E.added, n = E.made.length, right = E.made.filter(m => m[0] === "best").length, again = [...new Set(E.made.filter(m => m[0] === "mistake" && byId[m[1]]).map(m => m[1]))].slice(0, 5), s = E.sum, was = St.s.climb.best, end = Math.max(0, E.money - E.added), k = E.sq ? Math.min(99, Math.max(1, below(s.luck / Math.sqrt(E.sq)))) : 50, R = E;
  const rows = [["Your decisions at the table", `What play like yours wins on average in these rooms`, s.avg], [`The hands you played yourself`, `Up to ${HANDS} hands in every month`, s.own], ["Between the hands", "Loans, repairs, tournaments and other ideas", s.ev], ["Luck", s.luck < 0 ? "The cards were against you" : "The cards were on your side", s.luck], ["Your year", E.added ? `Without the ${cash(E.added)} that you put in later` : "", net]];
  St.climb(null, [end, E.top]);
  el.innerHTML = `<div class="stack"><div class="cl-end"></div><section class="st-glass st-panel"><h2>The whole year</h2><div class="cl-graph"></div></section><section class="st-glass st-panel"><h2>Where the money came from</h2><div class="ev-rows">${rows.map(r => `<div><span><b>${r[0]}</b>${r[1] ? `<small>${r[1]}</small>` : ""}</span><b class="${tone(r[2])}">${sign(r[2])}</b></div>`).join("")}</div><p class="note">With the same decisions and other cards, about ${k} of 100 such years would have ended with less money than yours.</p></section>${again.length ? `<section class="st-glass st-panel"><h2>Look at these again</h2><div class="st-actions">${again.map(id => `<a class="st-btn glass small" href="#lesson-${id}">${esc(byId[id].title)}</a>`).join("")}</div></section>` : ""}</div>`;
  window.Drills.result($(".cl-end", el), { kicker: "December 31", score: cash(R.money), sub: `You began with ${cash(START)}${R.added ? ` and put in ${cash(R.added)} later` : ""}`, line: `You got as far as **${ROOMS[R.top - 1].to}**. **${right} of ${n}** answers were the best ones${R.n ? `, and at the table you matched the coach ${Math.round(R.p / R.n * 100)}% of the time` : ""}.${end > was && was ? ` Your best year so far: the old one ended with ${cash(was)}.` : ""}`, actions: [["Another year", () => { E = fresh(); save(); go(); window.scrollTo(0, 0); }], ["All tables", () => { location.hash = "play"; }]] });
  draw($$(".cl-graph", el)[0]); E = null;
}
function page() {
  const { view, room, light, back } = pg(); E = fix(St.s.climb.run); const r = E ? ROOMS[E.room] : ROOMS[0]; light("#8a3b12", "#0e6b45");
  if (E && E.step === 1 && E.m < 12) { view.innerHTML = room('<div id="table"></div>', "page-room table-room"); el = null; return T.open($("#table"), "climb", { tag: `${E.id}-${E.m}`, foes: r.foes, name: `${NAMES[E.m]}: ${r.name.toLowerCase()}`, blinds: r.tag, bb: r.bb, goal: HANDS }); }
  view.innerHTML = room(`<div class="ev-head">${back("play", "Tables")}<h1>The climb</h1><span class="count" id="cl-when"></span></div><div class="play-grid full"><div id="cl-main"></div><aside class="stack" id="cl-side"></aside></div>`, "page-room table-room"); el = $("#cl-main"); go();
}
// a wide card for the Play page
const banner = () => { const c = St.s.climb, x = c.run, m = x && NAMES[x.m]; return `<a class="daily cl-banner" href="#climb"><span class="cr-text"><b>The climb</b><small>${m ? `${m}, ${cash(x.money || 0)}, ${(ROOMS[x.room] || ROOMS[0]).at}. Go on where you left off.` : "Start at the kitchen table with $300. How far do you get in a year?"}</small></span>${stairs(m ? x.room : 0, c.top)}<span class="st-btn ${m ? "primary" : "glass"}">${m ? "Go on" : c.n ? "Another year" : "Start"}</span></a>`; };
let wide = 0; window.addEventListener("resize", () => { if (innerWidth === wide || !E) return; wide = innerWidth; $$(".cl-graph").forEach(draw); });
pages.push({ re: /^climb$/, tab: "play", run: page });
window.Climb = { banner, played, ROOMS, EVENTS, rate, fix, get now() { return E; } };
})();
