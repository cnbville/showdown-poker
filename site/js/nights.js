/* The written nights: the first 2 seasons in every room are not drawn but told. Each of these nights has a story, mostly a rule of its own, and a task that has nothing to do with the standings.
   The texts and what is special about each night lie in tales/, as plain data. This file knows the parts they are made of: the rules a night can have, the tasks it can set, and how the table finds out
   whether you did it. career.js calls it before and after every hand. No page in here, so it also runs in Node (tools/nights.js plays every night a few hundred times and says how hard it is). */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, get = (f, n) => node ? require(f) : root[n];
const P = get("./poker.js", "Poker"), Tb = get("./table.js", "Table"), B = get("./bots.js", "Bots"), Pe = get("./people.js", "People"), Ms = get("./missions.js", "Missions"), me = 0;
// how long a night is, and its last hands, for the things that happen late
const HANDS = 15, TAIL = 5, CHIPS = 200, len = X => X.len || HANDS;

/* ---------- the book ---------- */
/* A place: { id, who: the five others in the order in which you meet them, the host last, nights: one after the other, so night 6 is against the same person as night 1, card: what the host gives you when you have won the match: { id, no: the number on its back, t, a }, from: who or what it comes from, when that is not the host }.
   A night: { t: title, a: what happens before, rule, aim, ev: [{ h: after which hand, who, t }], c: a question before you sit down, w: how it ends when you did it, l: how it ends when you did not, pay: in seats of the room, back: a card that you once gave away and win back with the task }.
   The order never changes and nothing is taken out: progress is kept by the number of the night */
const BOOK = {}, add = b => { b.nights.forEach((n, k) => { n.k = k; n.at = b.id; }); BOOK[b.id] = b; return b; }, night = (id, k) => BOOK[id] && BOOK[id].nights[k] || null;
// the second season of a room, in a file of its own (tales/bar2.js): more nights at the end of the list, against the same people in the same order
const more = (id, L) => { const b = BOOK[id]; L.forEach(n => { n.k = b.nights.length; n.at = id; b.nights.push(n); }); return b; };
const nameOf = id => Pe.CAST[id] ? Pe.CAST[id].name : id === "new" ? "the guest" : id;
/* What a text says can depend on what happened before: {water?This|That} says This when you once chose the water, and {2c?This|That} when you have the 2 of clubs. {!water?...} is the other way round. "bar:7" stands for 7 nights that were told in the bar. {@marta} is what Marta is called at this table, so with a mask it says which one she wears. X: the table */
const knows = (R, k) => { if (k[0] === "!") return !knows(R, k.slice(1)); const [at, n] = k.split(":"); return !!R && (n ? !!R.wn && !!R.wn[at] && R.wn[at][0] >= n : !!(R.mk && R.mk[k]) || !!(R.cards && R.cards[k] > 0)); };
const tell = (t, R, X) => String(t || "").replace(/\{(!?)(\w+)\?([^|{}]*)(?:\|([^{}]*))?\}/g, (_, no, k, a, b) => knows(R, k) !== !!no ? a : b || "").replace(/\{@(\w+)\}/g, (_, id) => { const i = X ? X.ids.indexOf(id) : -1; return i > 0 ? X.T.seats[i].name : "Somebody"; });

/* ---------- the rules a night can have ---------- */
/* deep: how many times the usual chips. stack: chips for everybody. mine: chips for you. foe: [id, chips]. late: the blinds double for the last hands. ante: chips the big blind puts in on top. btn: who has the dealer's button in every hand.
   gap: "after:id" or "before:id", then you cannot choose your chair. seats: everybody has a chair of their own, in the order of who, the first one right after you. gone: [id, h] leaves after hand h. come: [id, h] sits down in hand h. hot: who is angry when it begins. play: { id: { style, own, mind, ploys, duo, turn } } plays differently tonight (schemes.js).
   masks: nobody has a name. secret: nobody tells you how they play, or only the ones in the list. hints: how often you can ask the coach. mute: no coach at all. clock: seconds for each move. bomb: [every so many hands, chips]:
   everybody pays before the deal, and the betting begins on the flop. bonus: { card: "72", pay }: whoever wins with these two ranks gets so much from everybody. jar: 1 chip of every pot goes into a jar for the winner of the last hand.
   price: [id, chips]: so much for whoever takes somebody's last chips. fix: { h, me, run, with: { id: cards } }: your cards, the first shared cards and what the others hold in that hand, by id or, with pos, by their place at the table (UTG, HJ, CO, BTN, SB, BB).
   deals: { 3: { pos, me, run, with }, ... }: the same for any number of hands, with your place at the table. so: moves that are played by themselves before you take over, t and x: what is said before and after the hand, by who, odd: one card is there twice on purpose, lamp: so many cards lie on the table when the light goes out, and then the hand is over and everybody takes back what they have put in (places.js, table.js). even: everybody has the same chips again before every hand. rake: so many chips of every bigger pot are gone. blinds: [small, big] (places.js)
   guests: { id: hand }: everybody plays exactly one hand with you, and then somebody else sits down (places.js, visitors). chips, in a written hand: { id: chips, me: chips }, what somebody has in front of them in this hand.
   rest: all the others sit down with so many chips, and you with what you have (for places where your chips come along).
   twice: everybody starts again with the chips they had before the last hour (for one long night).
   boat: for a knockout game: it is over as soon as only so many people have chips, and all of them are on the boat. on: when it is something else than a boat, "basket" or "elevator". bring: { me: chips, id: chips }: everybody begins with a different number of chips. fame: "wild" or "tame", what the table believes of you from the first hand on: that you bluff all the time, or that you never do.
   raft: with even and deals: every hand begins with other chips (chips in the written hand), and there are only so many places, one fewer than people at the table. Whoever loses everything does not get one, so the coach counts places and not chips (icm in coach.js).
   fresh: 1: whoever plays differently tonight (play) does so with somebody else's plan. What you have found out about them belongs to another evening, so your notes begin on an empty page, and afterwards the old ones are back (dress, and leave in places.js). 2: the same where everybody has a new part every evening. told: 1 in play: they have told you what they are going to do, so it is in your notes already.
   torn: the torn deck itself lies on the table, and the page says where your 2 cards come from (journey.js).
   ink: the red ink has run out, all cards are black, and hearts and diamonds can only be told apart by their shape (journey.js).
   dark: it is completely dark, and you do not see your own 2 cards (blind). So many beans you have for the evening, and for a bean you may feel your cards (feel). 0: not even that. What you decide without your cards is not graded. In turns: from this hand on the light is on again, or it goes out.
   four: 4 cards for everybody, exactly 2 of them count, and no raise is bigger than the pot: the game of the Omaha table (omaha.js). 0: 2 cards as always, for a night that goes back and forth between both (turns). Nobody there has a scheme, because all of them are about 2 cards.
   ice: 1: the first 3 cards of every hand have little to do with each other (thick ice), 2: they always go well together (thin ice). It is the difference between a dry and a wet flop from the lessons (poker.js, texture). stamp: this person says after every hand which of the two it was.
   why: { ask: who asks, count: who knows the numbers, t: ["“Why?” asks Ada and points at your {n} chips."] }: after a hand somebody asks you why you have bet, and there are 3 reasons (places.js, reason). {n}: your chips, {s}: "on the flop". It goes on as long as a task of the kind why is open.
   odds: { ask, count, t: ["“{n} chips, and {p} lay in the middle,” says Ada."] }: the same after a hand in which somebody has bet after the flop and you called or folded. How often do you have to win there, so that it pays? For a task of the kind odds.
   lineup: { ask, t: ["Ada puts 3 drawings on the table."] }: after a hand in which nobody had to show anything, you see 3 hands and say which of them somebody had. Only what they did tells you (places.js, lineup). Then they turn their cards over. For a task of the kind lineup.
   nick: { who, at: [6, 12, 18], as: { lag: ["Matti", ["“Matti,” says Lore. “One at a time.”"]], tag, station, rock } }: after these hands somebody calls you by a name, and which one depends on how you came in since the last time: many hands or few, with bets and raises or with calls (manner). These are the 4 kinds of player from the lesson, seen from the other side.
   adds: { id: chips } on top of what somebody has, where chips are carried along (places.js). mate: you play together with this person. pairs: [[id, id], ...]: these two belong together, hush: and nobody tells you who (schemes.js, pair) */
const MASKS = ["The fox", "The owl", "The bear", "The cat", "The hare"], ord = n => n + (n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th");
const NAMES = { "7": "a 7", "2": "a 2", A: "an ace", K: "a king", Q: "a queen", J: "a jack", T: "a ten", "3": "a 3", "4": "a 4", "5": "a 5", "6": "a 6", "8": "an 8", "9": "a 9" };
// the rules of a night in short lines, for the page before it and for the side of the table. n: how many hands it has. game: a match or a knockout game is not played with the usual 200 chips, so { chips: how many the others bring, name: who that is }
function facts(r, hands, game) {
  const L = [], n = nameOf, num = c => c.toLocaleString("en-US"); if (!r) return L; if (r.four) L.push("4 cards for everybody, exactly 2 of them count, and nobody can bet more than the pot"); else if (r.four === 0) L.push("2 cards for everybody");
  if (r.stack || r.deep) L.push(`${r.stack || CHIPS * r.deep} chips each`); if (r.mine) L.push(`${num(r.mine)} chips for you${game && r.foe ? "" : `, ${num(r.stack || game && game.chips || CHIPS)} for ${game && game.name || "the others"}`}`); if (r.foe) L.push(`${n(r.foe[0])} brings ${num(r.foe[1])} chips`); if (r.rest) L.push(`The others have ${r.rest} chips each`); if (r.twice) L.push("Everybody starts again with the chips they had an hour ago"); if (r.torn) L.push("You play with the torn deck itself"); if (r.boat) L.push(`The ${r.on || "boat"} has ${r.boat} seats: when only ${r.boat} people have chips, the game is over`); if (r.bring) L.push(`Chips to begin with: ${Object.entries(r.bring).map(([id, c]) => `${id === "me" ? "you" : n(id)} ${c.toLocaleString("en-US")}`).join(", ")}`); if (r.fame) L.push(r.fame === "wild" ? "They have heard that you bluff all the time" : "They have heard that you never bluff");
  if (r.blinds) L.push(`Blinds ${r.blinds[0]} and ${r.blinds[1]}`);
  if (r.seats) L.push("Everybody has a chair of their own, and one was free for you"); if (r.gap) { const [w, id] = r.gap.split(":"); L.push(w === "after" ? `Your chair is right after ${n(id)}` : `Your chair is right before ${n(id)}`); } if (r.btn) L.push(r.btn === "me" ? "You have the dealer's button in every hand" : `${n(r.btn)} has the dealer's button in every hand`);
  if (r.gone) L.push(`${n(r.gone[0])} leaves after hand ${r.gone[1]}`); if (r.come) L.push(`${n(r.come[0])} comes late, in hand ${r.come[1]}`); if (r.masks) L.push("Everybody wears a mask"); else if (r.secret) L.push(r.secret === 1 ? "Nobody tells you how they play" : `Nobody knows how ${r.secret.length > 2 ? `${r.secret.slice(0, -1).map(n).join(", ")} or ${n(r.secret[r.secret.length - 1])}` : r.secret.map(n).join(" or ")} plays`);
  if (r.fresh) L.push(Object.values(r.play || {}).some(p => p.told) ? "What each of them plays tonight is in your notes already" : r.fresh > 1 ? "Nobody plays the same part as last time, so your notes begin on an empty page" : "Your notes about them begin on an empty page tonight, and afterwards the old ones are back");
  if (r.mate) L.push(`You play together with ${n(r.mate)}: what counts is what you two have won together`); if (r.pairs) L.push(...(r.hush ? ["The others play in pairs, too, and nobody tells you who belongs together"] : r.pairs.map(([a, b]) => `${n(a)} and ${n(b)} play together`))); for (const id in r.adds || {}) L.push(`${n(id)} puts ${r.adds[id]} more chips on the table`);
  if (r.clock) L.push(`${r.clock} seconds for each move`); if (r.bomb) L.push(`${r.bomb[0] === 1 ? "In every" : `Every ${ord(r.bomb[0])}`} hand everybody puts in ${r.bomb[1]} chips before the deal, and the betting begins on the flop`); if (r.ante) L.push(`The big blind puts in ${r.ante} more ${r.ante === 1 ? "chip" : "chips"} in every hand`);
  if (r.bonus) L.push(`Whoever wins with ${[...r.bonus.card].map(c => NAMES[c]).join(" and ")} gets ${r.bonus.pay} chips from everybody else`); if (r.jar) L.push("1 chip of every pot goes into the jar. Whoever wins the last hand gets it"); if (r.price) L.push(`${r.price[1]} chips for whoever takes the last chips of ${n(r.price[0])}`);
  if (r.ice) L.push(r.ice === 1 ? "Thick ice: the first 3 cards never go well together" : "Thin ice: the first 3 cards always go well together"); if (r.stamp) L.push(`${n(r.stamp)} says after every hand if the ice was thick or thin`);
  if (r.dark != null) L.push("It is completely dark: you do not see your own 2 cards until the hand is over", r.dark ? `${r.dark} beans for the evening. For 1 bean you may feel your cards` : "No beans tonight, so you never know what you have");
  if (r.why) L.push(`After a hand ${n(r.why.ask)} may ask you why you have bet`); if (r.odds) L.push(`After a hand ${n(r.odds.ask)} may ask you how often a call has to work`); if (r.lineup) L.push(`After a hand ${n(r.lineup.ask)} may ask you which of 3 hands somebody had`); if (r.nick) L.push(`${n(r.nick.who)} calls you by a name after hands ${r.nick.at.slice(0, -1).join(", ")} and ${r.nick.at[r.nick.at.length - 1]}`); if (r.ink) L.push("The red ink has run out: all cards are black"); if (r.guests) L.push("One hand with everybody, only the 2 of you"); if (r.raft) L.push(`Every hand begins anew with other chips, and there are only ${r.raft} places: whoever loses everything in it does not get one`); else if (r.even) L.push("Everybody has the same chips again before every hand"); if (r.rake) L.push(`Of every pot with more than 10 chips ${r.rake === 1 ? "1 chip goes" : `${r.rake} chips go`} to the house`);
  if (r.turns) { const H = r.turns.map(t => t[0]); L.push(`Before ${H.length > 1 ? `hands ${H.slice(0, -1).join(", ")} and ${H[H.length - 1]}` : `hand ${H[0]}`} the rule changes`); }
  if (r.late) L.push(`In the last ${TAIL} hands the blinds are twice as high`); if (r.mute) L.push("No hints and no grades until the end"); else if (r.hints != null) L.push(r.hints ? `You can ask the coach ${r.hints === 1 ? "once" : `${r.hints} times`}` : "No hints from the coach"); return L;
}
// the people of tonight, with what is different about them. L: the seats, as career.js makes them
function dress(L, r) {
  if (r.play) L = L.map(f => { const p = r.play[f.id]; return p ? { ...f, ...(p.style ? { style: p.style, base: p.style } : {}), own: { bold: 1, glue: 1, sly: 1, big: 1, at: 10000, ...(p.own || {}) }, mind: p.mind || 0, adapt: false, ploys: p.ploys && Object.keys(p.ploys).length ? p.ploys : null, ...(r.fresh ? { notes: p.told ? { out: Object.fromEntries(Object.keys(p.ploys || {}).map(k => [k, 1])) } : null } : {}), ...(p.duo ? { duo: p.duo } : {}), ...(p.turn ? { turn: p.turn } : {}) } : f; });
  const duo = r.mate ? { [r.mate]: "us" } : {}; (r.pairs || []).forEach((p, k) => p.forEach(id => { duo[id] = "p" + k; })); if (r.mate || r.pairs) L = L.map(f => duo[f.id] ? { ...f, ploys: { ...(f.ploys || {}), pair: 1 }, duo: duo[f.id] } : f);
  if (r.secret) L = L.map(f => r.secret === 1 || r.secret.includes(f.id) ? { ...f, veil: 1, ...(f.own ? { own: { ...f.own, at: 10000 + Math.abs(f.own.at) % 5 } } : {}) } : f); return r.masks ? L.map((f, i) => ({ ...f, name: MASKS[i], veil: 1, who: "", ...(f.own ? { own: { ...f.own, at: 10000 + Math.abs(f.own.at) % 5 } } : {}) })) : L;
}
// where you have to sit: the gap in front of L[g], or -1 when you may choose
function chair(L, r) { if (r && r.seats) return 0; if (!r || !r.gap) return -1; const [w, id] = r.gap.split(":"), i = L.findIndex(f => f.id === id); return i < 0 ? -1 : w === "after" ? (i + 1) % L.length : i; }
const AT = { 2: ["BTN", "BB"], 3: ["BTN", "SB", "BB"], 4: ["BTN", "SB", "BB", "CO"], 5: ["BTN", "SB", "BB", "HJ", "CO"], 6: ["BTN", "SB", "BB", "UTG", "HJ", "CO"] };
const seatOf = (X, id) => id === "me" ? me : X.ids.indexOf(id), had = s => s.kept == null ? s.stack : s.kept;
// before the first hand
function begin(X, spec) {
  const r = X.rule = spec.rule || {}, T = X.T, goal = a => a ? { ...a, q: 0, ok: 0 } : null; X.tale = [spec.at, spec.k]; if (r.four) T.game = "omaha"; X.aim = goal(spec.aim); if (spec.must) X.must = goal(spec.must);
  if (r.stack || r.mine || r.foe || r.rest || r.bring) T.seats.forEach((s, i) => { const n = (r.bring || {})[i ? X.ids[i] : "me"] || i === me && r.mine || r.foe && X.ids[i] === r.foe[0] && r.foe[1] || i !== me && r.rest || r.stack; if (n) s.stack = s.bought = n; });
  if (r.come) { const s = T.seats[seatOf(X, r.come[0])]; if (s) { s.kept = s.stack; s.stack = 0; s.later = 1; } } if (r.ante) T.ante = r.ante; if (r.blinds) { T.sb = r.blinds[0]; T.bb = r.blinds[1]; }
  if (r.mate) T.seats[me].duo = "us"; if (r.pairs && !r.hush) r.pairs.flat().forEach(id => { const s = T.seats[seatOf(X, id)]; if (s && s.ploys) (s.out = s.out || {}).pair = 1; });
  (r.hot || []).forEach(id => { const s = T.seats[seatOf(X, id)]; if (s && B.UPSET[s.base] && s.style !== B.UPSET[s.base]) { s.style = B.UPSET[s.base]; s.mood = { k: "upset", left: 12 }; } });
  if (r.masks) X.masks = 1; if (r.masks || r.secret) X.mask = true; if (r.hints != null) X.hints = r.hints; if (r.mute) { X.hints = 0; X.mute = true; } if (r.dark != null) X.dark = r.dark; if (r.why) T.why = 1; if (r.odds) T.odds = 1; if (r.clock) X.clock = r.clock; if (r.jar) X.jar = 0; if (r.fame) T.seats[me].mem = [0, 1, 2].map(() => [0, r.fame === "wild" ? "B" : "V"]); return X;
}
/* turns: [[8, { ante: 3 }], [15, { bomb: [1, 4] }]]: from hand 8 on another rule counts, and from hand 15 on yet another one. Of the rules in TURNS only what stands there counts from then on, everything else goes back to normal */
const TURNS = ["blinds", "ante", "bomb", "btn", "bonus", "clock", "hints", "rake", "ink", "ice", "four", "dark"];
// in the dark (dark) nobody shows you your own cards before the hand is over, or before everybody is all in and somebody reads them out. For a bean you may feel them
const blind = X => !!(X && X.rule && X.rule.dark != null && X.T && !X.T.over && !X.T.face && X.felt !== X.hand && X.T.seats[me].pos);
function feel(X) { if (!blind(X) || X.T.seats[me].fold || !(X.dark > 0)) return false; X.dark--; X.felt = X.hand; return true; }
// thick or thin ice, by the first 3 cards: 0 when they are not there yet
const ice = L => L.length < 3 ? 0 : P.texture(L.slice(0, 3)).kind === "wet" ? 2 : 1;
function turned(X) {
  const r = X.rule, T = X.T, t = r && (r.turns || []).find(([h]) => h === X.hand); if (!t) return; const w = t[1]; TURNS.forEach(k => { if (k !== "hints") delete r[k]; }); Object.assign(r, w); T.ante = w.ante || 0; [T.sb, T.bb] = w.blinds || [1, 2]; if (w.four) T.game = "omaha"; else delete T.game; if (w.dark != null && X.dark == null) X.dark = w.dark; if (w.clock) X.clock = w.clock; else delete X.clock; if (w.hints != null && !X.mute) X.hints = w.hints;
}
/* Before a hand is dealt, also when the others play on without you. Gives back what the deal has to know (table.js, deal), if anything */
function stage(X, rng) {
  turned(X); const r = X.rule, T = X.T, h = X.hand; if (!r) return undefined; let fixed;
  if (r.late && h === len(X) - TAIL + 1) { T.sb *= 2; T.bb *= 2; } if (r.come && h === r.come[1]) { const s = T.seats[seatOf(X, r.come[0])]; if (s && s.later) { s.stack = s.kept; delete s.kept; delete s.later; } }
  if (r.gone && h === r.gone[1] + 1) { const s = T.seats[seatOf(X, r.gone[0])]; if (s && s.kept == null && T.seats.filter(x => x.stack && !x.place).length > 2) { s.kept = s.stack; s.stack = 0; } } // nobody goes home when only one player would be left at the table
  if (r.btn) { const b = seatOf(X, r.btn); if (T.seats[b] && T.seats[b].stack) fixed = { btn: b, shuffle: true }; } if (r.bomb && h % r.bomb[0] === 0) fixed = { ...(fixed || {}), shuffle: true, bomb: r.bomb[1] };
  const fx = r.fix && h === r.fix.h ? r.fix : r.deals && r.deals[h], n = T.seats.filter(s => s.stack).length;
  if (fx && T.seats[me].stack) { const two = x => x ? x.match(/../g) : [], run = two(fx.run), b = fx.pos && n === T.seats.length ? AT[n].indexOf(fx.pos) : -1, w = fx.with || {}, at = T.seats.map((s, i) => { const c = i === me ? fx.me : w[X.ids[i]] || b >= 0 && w[AT[n][(i + b) % n]]; return c ? two(c) : null; }); if (b >= 0) fixed = { ...(fixed || {}), btn: (n - b) % n };
    const out = [...run, ...at.flat()], L = P.shuffle(P.fullDeck().filter(c => !out.includes(c)), rng || Math.random); fixed = { ...(fixed || {}), shuffle: false, cards: at.map(c => c || (T.game ? [L.pop(), L.pop(), L.pop(), L.pop()] : [L.pop(), L.pop()])), run: [...run, ...L].slice(0, 5), ...(fx.lamp ? { lamp: fx.lamp } : {}) }; }
  else if (r.ice) { let L; do L = P.shuffle(P.fullDeck(), rng || Math.random); while (ice(L) !== r.ice); fixed = { ...(fixed || {}), shuffle: false, run: L.slice(0, 5), cards: T.seats.map((_, i) => L.slice(5 + Tb.need(T) * i, 5 + Tb.need(T) * (i + 1))) }; }
  return fixed;
}
/* After a hand: what the rules of the night move besides the pot. Gives back lines to tell */
// a boat with so many seats: as soon as only so many people have chips, the game is over, and more chips are the better place. True when it is
function aboard(X) {
  const n = (X.rule || {}).boat, T = X.T, L = n && !T.end ? Tb.left(T) : []; if (!n || T.end || L.length > n) return !!(n && T.end); L.sort((a, b) => b.stack - a.stack).forEach((s, i) => { s.place = i + 1; }); return T.end = true;
}
/* How you have come in since somebody last said a name (nick): n hands, v of them with chips of your own free will, up: bets and raises, call: calls. The lesson about the 4 kinds of player asks 2 questions, how many hands and how, and calls 8 out of 20 many */
const lately = X => { const s = X.T.seats[me].seen, w = X.then || {}, d = k => (s[k] || 0) - (w[k] || 0); return { n: d("n"), v: d("v"), up: d("r") + d("b"), call: d("v") - d("r") + d("c") }; };
const manner = X => { const { n, v, up, call } = lately(X), bold = up > 0 && up >= call; return v >= .4 * n && v ? bold ? "lag" : "station" : bold ? "tag" : "rock"; };
// what you are called in this hand: what somebody has said after an earlier one
const called = (X, h) => ((X.nick || []).filter(x => x[0] < h).pop() || [])[1] || "";
function settle(X) {
  const r = X.rule, T = X.T, out = []; if (!r) return out; aboard(X); if (r.nick && !X.away && r.nick.at.includes(X.hand)) { const k = manner(X), L = r.nick.as[k][1]; (X.nick = X.nick || []).push([X.hand, k]); X.then = { ...T.seats[me].seen }; out.push(L[((X.part || 0) * r.nick.at.length + X.nick.length - 1) % L.length]); } if (r.stamp && ice(T.board)) { const s = T.seats[seatOf(X, r.stamp)], k = P.texture(T.board).kind; out.push(`“${k === "wet" ? "Thin" : "Thick"},” says ${s ? s.name : nameOf(r.stamp)}. “${k === "wet" ? "With those first 3 cards a lot could still change." : k === "paired" ? "2 of the first 3 cards were the same, and hardly anybody has another one of them." : "Those first 3 cards had little to do with each other."}”`); } const R = T.result, w = R.pots.filter(p => !p.back).flatMap(p => p.win), top = w.length ? w.reduce((a, i) => R.net[i] > R.net[a] ? i : a) : -1, name = i => i === me ? "You" : T.seats[i].name; if (top < 0) return out;
  if (r.bonus && w.every(i => i === top)) { const c = T.seats[top].cards.map(x => x[0]).sort().join(""), k = [...r.bonus.card].sort().join(""); if (c === k) { let n = 0; T.seats.forEach((s, i) => { if (i !== top && s.pos) { const x = Math.min(s.stack, r.bonus.pay); s.stack -= x; n += x; } }); T.seats[top].stack += n; out.push(`${name(top)} won with ${[...r.bonus.card].map(x => NAMES[x]).join(" and ")} and ${top === me ? "get" : "gets"} ${n} chips from the others.`); } }
  if (r.price) { const i = seatOf(X, r.price[0]); if (i > 0 && i !== top && T.seats[i].pos && !T.seats[i].stack && T.seats[i].kept == null) { T.seats[top].stack += r.price[1]; out.push(`${name(top)} took the last chips of ${T.seats[i].name}: ${r.price[1]} on top.`); } }
  if (r.rake) { const all = R.pots.reduce((a, p) => a + (p.back ? 0 : p.size), 0), x = all > 10 ? Math.min(r.rake, T.seats[top].stack) : 0; if (x) { T.seats[top].stack -= x; X.raked = (X.raked || 0) + x; } }
  if (r.jar) { const last = X.hand >= len(X) || T.seats.filter(s => s.stack).length < 2; if (T.seats[top].stack && R.pots.reduce((a, p) => a + (p.back ? 0 : p.size), 0) > 4) { T.seats[top].stack--; X.jar++; } if (last && X.jar) { T.seats[top].stack += X.jar; out.push(`The last hand is over, and the jar is ${top === me ? "yours" : `for ${T.seats[top].name}`}: ${X.jar} chips.`); X.jar = 0; } } return out;
}

/* ---------- the tasks ---------- */
const up = e => e.a === "bet" || e.a === "raise", POS = { late: ["CO", "BTN"], blind: ["SB", "BB"] }, streets = (H, f) => new Set(H.my.filter(e => e.s && f(e)).map(e => e.s)).size;
/* Does this hand count for a task of the kind "win"? What it can ask for: show: the cards were shown. quiet: everybody folded to you. pre: before the flop, flop: after it. pot: at least so many chips, under: no more than so many. cat: [from, to] what you had at the end, 1 a pair, 2 two pair and so on.
   pos: from the dealer's chair or the one before (late), from the blinds (blind). card: one of your two cards is one of these. bomb: a hand in which everybody has paid before. lost: [id, n]: somebody loses at least n in it. over: somebody has bet or raised in it.
   all: you had put in all your chips. again: you raised again before the flop. bets: on so many streets after the flop you bet or raised. calls: on so many you called. air: a bluff on this street or later. trap: you checked a pair or better before. cr: you checked and then raised on the same street. big: after the flop you put in more at once than there was in the pot (2: more than twice as much). catch: you called or raised a bluff. draw: you bet with a draw. nuts: you had the best hand there can be with the cards on the table, also when everybody folded to it (four). ice: thick or thin ice (rules). second: the same person has bet or raised on 2 streets after the flop, and you did not let go. blind: you did not know your own cards (dark). as: [kinds]: while somebody calls you one of these names (nick). by, from, at: up to, from or in which hand */
const second = (T, to = Infinity) => T.seats.some((_, i) => i !== me && new Set(T.log.filter((e, k) => k < to && e.i === i && e.s && up(e)).map(e => e.s)).size > 1);
function fits(H, a, X) {
  const T = H.T, s = T.seats[me], h = X.hand, r = T.result; if (!H.win || a.by && h > a.by || a.from && h < a.from || a.at && h !== a.at || a.as && !a.as.includes(called(X, h))) return false; if (a.show && !H.show || a.quiet && (r.show || !H.my.some(up)) || a.all && !H.my.some(e => e.all) || a.pre && H.flop || a.flop && !H.flop || a.pot && H.pot < a.pot || a.under && H.pot > a.under || a.bomb && !T.bomb || a.pos && !POS[a.pos].includes(s.pos)) return false;
  if (a.cat) { const k = H.end >> 8; if (T.board.length < 5 || k < a.cat[0] || k > a.cat[1]) return false; } if (a.card && !s.cards.some(c => a.card.includes(c[0]))) return false; if (a.lost) { const i = seatOf(X, a.lost[0]); if (i < 1 || r.net[i] > -a.lost[1]) return false; } if (a.over) { const i = seatOf(X, a.over); if (!T.log.some(e => e.i === i && up(e) && (e.s || !a.calls))) return false; }
  if (a.blind && (X.rule.dark == null || X.felt === h)) return false; if (a.nuts && !Ms.nuts(T)) return false; if (a.ice && ice(T.board) !== a.ice || a.second && !second(T)) return false; if (a.big && !H.my.some(e => e.s && up(e) && e.n > e.pot * a.big)) return false;
  if (a.again) { const e = H.my.filter(x => !x.s && x.a === "raise").pop(); if (!e || !T.log.slice(0, e.k).some(x => x.a === "raise" && x.i !== me)) return false; } if (a.bets && streets(H, up) < a.bets || a.calls && streets(H, e => e.a === "call") < a.calls || a.trap && !H.my.some(e => e.s && e.a === "check" && e.g > 1) || a.draw && !H.my.some(e => up(e) && e.g === 1) || a.cr && !H.my.some(e => e.s && e.a === "raise" && H.my.some(x => x.s === e.s && x.k < e.k && x.a === "check"))) return false;
  if (a.air) { const e = H.my.filter(x => x.s && up(x)).pop(); if (r.show || !e || e.s < a.air || !(e.air > 0)) return false; } if (a.catch && !T.log.some((e, k) => e.i !== me && up(e) && B.bluffed(T, e) && H.my.some(x => x.k > k && x.s === e.s && (x.a === "call" || x.a === "raise")))) return false; return true;
}
const sg = n => (n > 0 ? "+" : n < 0 ? "\u2212" : "") + Math.abs(n), net = (X, i) => had(X.T.seats[i]) - X.T.seats[i].bought + (X.T.over ? 0 : X.T.seats[i].all), mineNow = X => X.mine == null ? net(X, me) : X.mine, count = (a, one) => a.n > 1 ? `${Math.min(a.q, a.n)} of ${a.n}` : a.ok > 0 ? "done" : one || "not yet";
const haveNow = X => { const s = X.T.seats[me]; return X.have == null ? s.stack + (X.T.over ? 0 : s.all) : X.have; };
const within = (X, a) => X.hand >= (a.from || 1) && (!a.to || X.hand <= a.to), came = (H, raise) => H.my.some(e => !e.s && (e.a === "raise" || !raise && e.a === "call"));
const place = X => 1 + X.T.seats.filter((s, i) => i !== me && had(s) > (X.mine == null ? had(X.T.seats[me]) : X.mine + X.T.seats[me].bought)).length;
/* k: the kind of a task. hand(H, a, X, F): after a hand, F: how the money moved between you and the others. It counts in a.q and sets a.ok to 1 as soon as it is done and to -1 when it can no longer be done.
   end(X, a, N): when the night is over, 1 for done. N: how the night went (career.js, leave). far(X, a): how far it is, in a few words */
const WHY = ["they pay", "they let go", "either way"];
// so many right answers to the questions that come out of the hands themselves (places.js, wonder). miss: with more wrong answers than that it is over
const wrongs = a => a.miss != null && !a.ok ? `, ${a.bad || 0} wrong, ${a.miss} allowed` : "", live = q => ({ quiz(ok, a, y, k) { if (k !== q || a.ok) return; if (ok) { if (++a.q >= a.n) a.ok = 1; } else { a.bad = (a.bad || 0) + 1; if (a.miss != null && a.bad > a.miss) a.ok = -1; } }, far: (X, a) => count(a) + wrongs(a) });
const KINDS = {
  win: { hand(H, a, X) { if (fits(H, a, X) && ++a.q >= a.n) a.ok = 1; else if (!a.ok && (a.by && X.hand >= a.by || a.at && X.hand >= a.at)) a.ok = -1; }, far: (X, a) => { const k = a.as && a.ok <= 0 ? called(X, X.hand + (X.T.over ? 1 : 0)) : ""; return count(a) + (k ? `, now you are ${X.rule.nick.as[k][0]}` : ""); } },
  // somebody calls you by a name (rule nick): so many times by this one (of), or by so many different ones (all)
  nick: { hand(H, a, X) { if (a.ok) return; const L = (X.nick || []).map(x => x[1]); a.q = a.all ? new Set(L).size : L.filter(k => k === a.of).length; if (a.q >= a.n) a.ok = 1; else if (a.q + X.rule.nick.at.filter(h => h > X.hand).length < a.n) a.ok = -1; }, far: (X, a) => { if (a.ok) return a.ok > 0 ? "done" : count(a, "not any more"); const w = lately(X), n = (x, one, more) => `${x} ${x === 1 ? one : more}`, L = `${a.q} of ${a.n}${a.all && a.q ? ` (${[...new Set((X.nick || []).map(x => X.rule.nick.as[x[1]][0]))].join(", ")})` : ""}`; return !w.n || a !== X.must && X.must && X.must.k === "nick" && !X.must.ok ? L : `${L}. Right now: in ${w.v} of ${n(w.n, "hand", "hands")}, ${n(w.up, "bet or raise", "bets and raises")}, ${n(w.call, "call", "calls")}`; } },
  // so many decisions in a row without a mistake. st: 0 before the flop, 1 after it
  row: { hand(H, a) { H.G.forEach(m => { if (a.st != null && !!m.s !== !!a.st || a.ok) return; a.q = m.g === "mistake" ? 0 : a.q + 1; if (a.q >= a.n) a.ok = 1; }); }, far: (X, a) => count(a) },
  // in the dark: so many beans are left when the evening is over. net: and you have won at least so many chips
  spare: { end: (X, a, N) => (X.dark || 0) >= a.n && (a.net == null || N.net >= a.net), far: (X, a) => `${X.dark ? `${X.dark} ${X.dark > 1 ? "beans" : "bean"} left` : "no beans left"}${a.net == null ? "" : `, ${sg(mineNow(X))}`}` },
  // the hands that are written down (rule deals): in so many of them your first move has to be the right one, the best or the same kind of move without a mistake. After the flop there are 3 kinds: fold, check, and putting chips in. big: a bet has to be about as big as the one of the coach, too
  key: { hand(H, a, X) { const D = X.rule && X.rule.deals || {}, m = H.G[0], kind = (x, s) => s && !["fold", "check"].includes(x) ? "in" : x; if (!D[X.hand] || a.ok) return; const small = a.big && m && m.b === "bet" && m.a === "bet" && m.to < .85 * m.bt; if (m && !small && (m.g === "best" || m.g !== "mistake" && kind(m.a, m.s) === kind(m.b, m.s)) && ++a.q >= a.n) a.ok = 1; else if (a.q + Object.keys(D).filter(h => +h > X.hand).length < a.n) a.ok = -1; }, far: (X, a) => { const n = Object.keys(X.rule && X.rule.deals || {}).filter(h => +h > X.hand - (X.T.over ? 0 : 1)).length; return `${count(a)}, ${n} still to come`; } },
  // stay calm: after every hand that has cost you at least so many chips (lost), the next one without a mistake. n: how often it may go wrong
  cool: { hand(H, a, X) { if (a.on && H.G.length) { a.seen = (a.seen || 0) + 1; a.on = 0; if (H.G.some(m => m.g === "mistake") && ++a.q > (a.n || 0)) a.ok = -1; } if (H.T.result.net[me] <= -(a.lost || 5)) a.on = 1; }, end: (X, a) => a.q <= (a.n || 0), far: (X, a) => X.mute ? "counted at the end" : a.seen ? `${a.seen - a.q} of ${a.seen} so far` : "not needed yet" },
  // no single hand costs you more than n chips. ice: only the hands with such a flop count
  brake: { hand(H, a) { if (a.ice && ice(H.T.board) !== a.ice) return; const lost = -H.T.result.net[me]; a.q = Math.max(a.q, lost); if (a.q > a.n) a.ok = -1; }, end: (X, a) => a.q <= a.n, far: (X, a) => a.q > 0 ? `${a.q} so far, ${a.n} at most` : "nothing lost so far" },
  // you said what somebody holds, and were right
  read: { said(x, a) { if (x.ok && (!a.who || x.who === a.who) && ++a.q >= a.n) a.ok = 1; }, far: (X, a) => count(a) },
  // you folded a pair or better, and it was beaten. own: you had bet or raised after the flop yourself before that. cat: what you gave up was at least 2 pair (2), three of a kind (3), a straight (4). second: they had bet on 2 streets by then
  lay: { hand(H, a) { const f = Ms.right(H, a.least || 2); if (f && (!a.cat || f.cat >= a.cat) && (!a.own || H.my.some(e => e.s && up(e))) && (!a.second || second(H.T, (H.my.find(e => e.a === "fold") || {}).k)) && ++a.q >= a.n) a.ok = 1; }, far: (X, a) => count(a) },
  // first they see a pair or better from you, then everybody folds to you
  image: { hand(H, a) { if (a.q && H.win && !H.T.result.show && H.my.some(up)) a.ok = 1; if (H.show && H.end >> 8) a.q = 1; }, far: (X, a) => a.ok > 0 ? "done" : a.q ? "they have seen a good hand, now make them fold" : "they have not seen a good hand yet" },
  // how often you stay when somebody bets after the flop: at least n of 100 bets answered with a call or a raise, and at least so many bets (min)
  stay: { hand(H, a) { H.my.forEach(e => { if (!e.s || !(e.call > 0)) return; a.seen = (a.seen || 0) + 1; if (e.a !== "fold") a.q++; }); }, end: (X, a) => (a.seen || 0) >= (a.min || 4) && a.q / a.seen * 100 >= a.n, far: (X, a) => a.seen ? `${a.q} of ${a.seen} ${a.seen === 1 ? "bet" : "bets"} answered` : "nobody has bet yet" },
  // chips from somebody, all hands of the night together
  take: { hand(H, a, X, F) { const i = seatOf(X, a.who); a.sum = (a.sum || 0) + (F[i] || 0); a.q = Math.round(a.sum); if (a.q >= a.n) a.ok = 1; }, far: (X, a) => a.ok > 0 ? "done" : `${a.q} of ${a.n} chips` },
  guard: { hand(H, a, X, F) { const i = seatOf(X, a.who); a.sum = (a.sum || 0) + (F[i] || 0); a.q = Math.round(a.sum); }, end: (X, a) => a.q >= -a.n, far: (X, a) => a.q < 0 ? `${-a.q} lost so far` : "nothing lost so far" },
  guess: { styled(id, ok, a) { if (ok && (!a.who || a.who === id) && ++a.q >= a.n) a.ok = 1; else if (!ok && a.who === id) a.ok = -1; }, far: (X, a) => count(a) },
  // which seat is it? You say it next to the table (X.pick)
  who: { end: (X, a) => X.pick > 0 && X.ids[X.pick] === a.of, far: X => X.pick > 0 ? `you say: ${X.T.seats[X.pick].name}` : "you have not said anything yet" },
  /* 4 people have exchanged their plans, and nobody has their own. Who has whose? You lay it down next to the table, until the last hand is over (X.whose, in the order of of).
     of: the people, plan: the scheme that each of them is known for, slip: the same in a few words, is: whose plan each of them has tonight. need: how many have to be right.
     parts: [[scheme, name, in a few words], ...]: instead of that these parts lie on the table, and is says which one each of them plays. "none" as the scheme: no part at all. twice: 1: the same part may be there more than once. head, verb: other words above the parts and between the name and the buttons */
  whose: { end: (X, a) => a.of.filter((_, k) => (X.whose || [])[k] === a.is[k]).length >= (a.need || a.of.length), far: (X, a) => { const n = a.of.filter((_, k) => (X.whose || [])[k]).length; return n ? `${n} of ${a.of.length} laid down` : "you have not said anything yet"; } },
  // sit down at the table that is worth the most (look and pays at a question, places.js). It is decided before the first hand, and you hear it in the end
  seat: { end: X => !!X.worth && X.worth.every(w => w.n <= X.worth.find(x => x.you).n), far: () => "you hear it at the end" },
  net: { end: (X, a, N) => N.net >= a.n, far: (X, a) => `${sg(mineNow(X))}, ${a.n > 0 ? `${sg(a.n)} is the goal` : a.n < 0 ? `${sg(a.n)} is the limit` : "0 is enough"}` },
  top: { end: (X, a) => place(X) <= a.n, far: X => `you are ${ord(place(X))}` },
  // win more hands than the others, however small: be one of the first n. A pot that is split counts for everybody who gets a part of it, and with equally many hands you are ahead
  most: { hand(H, a, X) { a.w = a.w || []; new Set(H.T.result.pots.filter(p => !p.back).flatMap(p => p.win || [])).forEach(i => { a.w[i] = (a.w[i] || 0) + 1; }); a.w = X.T.seats.map((_, i) => a.w[i] || 0); }, end: (X, a) => { const w = a.w || [0]; return 1 + w.filter((x, i) => i !== me && x > w[me]).length <= a.n; }, far: (X, a) => { const w = a.w || [0]; return `you have won ${w[me]} ${w[me] === 1 ? "hand" : "hands"}, the best of the others ${Math.max(0, ...w.filter((_, i) => i !== me))}`; } },
  ahead: { end: (X, a, N) => a.of.filter(id => N.net > net(X, seatOf(X, id))).length >= (a.n || a.of.length), far: (X, a) => { const n = a.of.filter(id => mineNow(X) > net(X, seatOf(X, id))).length; return `ahead of ${n} of ${a.of.length}`; } },
  // win something from every one of them, or from so many of them (need): somebody counts as soon as they have lost at least n chips in a hand that you have won. got: who has already, as bits
  each: { hand(H, a, X) { if (!H.win || a.ok) return; a.of.forEach((id, k) => { const i = seatOf(X, id); if (i > 0 && H.T.result.net[i] <= -(a.n || 4)) a.got |= 1 << k; }); a.q = a.of.filter((_, k) => a.got >> k & 1).length; if (a.q >= (a.need || a.of.length)) a.ok = 1; }, far: (X, a) => a.ok > 0 ? "done" : a.q ? `${a.q} of ${a.need || a.of.length}: ${a.of.filter((_, k) => a.got >> k & 1).map(id => X.T.seats[seatOf(X, id)].name).join(", ")}` : `0 of ${a.need || a.of.length}` },
  // everybody else at the table, or everybody in of, has won at least so many hands, however small. A good host sees to that
  won: { hand(H, a, X) { a.w = a.w || []; new Set(H.T.result.pots.filter(p => !p.back).flatMap(p => p.win || [])).forEach(i => { a.w[i] = (a.w[i] || 0) + 1; }); a.w = X.T.seats.map((_, i) => a.w[i] || 0); const o = X.T.seats.map((_, i) => i).filter(i => i !== me && (!a.of || a.of.includes(X.ids[i]))); a.q = o.filter(i => a.w[i] >= a.n).length; if (a.q === o.length) a.ok = 1; }, far: (X, a) => { const w = a.w || []; if (a.of && a.of.length === 1) return `${Math.min(a.n, w[seatOf(X, a.of[0])] || 0)} of ${a.n}`; const L = X.T.seats.map((_, i) => i).filter(i => i !== me && (!a.of || a.of.includes(X.ids[i]))), o = L.filter(i => !(w[i] >= a.n)); return !o.length ? "done" : `${L.length - o.length} of ${L.length}, still without: ${o.map(i => X.T.seats[i].name).join(", ")}`; } },
  // somebody has won at least so many chips when it is over, no matter from whom
  gain: { end: (X, a) => net(X, seatOf(X, a.who)) >= a.n, far: (X, a) => { const i = seatOf(X, a.who); return `${X.T.seats[i].name} ${sg(net(X, i))}`; } },
  // nobody loses everything before this hand is over, you included
  stand: { hand(H, a, X) { if (a.ok || X.hand > a.to) return; if (X.T.seats.some(s => s.pos && !s.stack)) a.ok = -1; else if (X.hand === a.to) a.ok = 1; }, far: (X, a) => a.ok > 0 ? "done" : a.ok < 0 ? "somebody was out too early" : `everybody still has chips, ${a.to - X.hand + (X.T.over ? 0 : 1)} hands to go` },
  // about as many chips at the end as at the start: no more than n won and no more than n lost
  about: { end: (X, a, N) => Math.abs(N.net) <= a.n, far: (X, a) => `${sg(mineNow(X))}, between ${sg(-a.n)} and ${sg(a.n)} is good` },
  // nobody at the table loses everything, you included
  all: { end: X => X.T.seats.every((s, i) => i === me ? !X.broke : had(s) > 0), far: X => { const n = X.T.seats.filter((s, i) => had(s) + (X.T.over ? 0 : s.all) > 0).length; return `${n} of ${X.T.seats.length} still have chips`; } },
  keep: { end: (X, a) => had(X.T.seats[seatOf(X, a.who)]) >= a.n, far: (X, a) => { const s = X.T.seats[seatOf(X, a.who)]; return `${s.name} has ${had(s) + (X.T.over ? 0 : s.all)}`; } },
  team: { end: (X, a, N) => N.net + net(X, seatOf(X, a.who)) >= a.n, far: (X, a) => `${sg(mineNow(X) + net(X, seatOf(X, a.who)))} together, ${a.n > 0 ? `${sg(a.n)} is the goal` : a.n < 0 ? `${sg(a.n)} is the limit` : "0 is enough"}` },
  clean: { end: (X, a, N) => N.made >= 6 && N.score >= a.n, far: (X, a) => X.moves && !X.mute ? `${Math.round(X.n / X.moves * 100)}% so far` : "counted at the end" },
  wrong: { hand(H, a, X) { a.q = X.wrong; if (a.q > a.n && !X.mute) a.ok = -1; }, end: (X, a) => a.q <= a.n, far: (X, a) => X.mute ? "counted at the end" : `${a.q} so far, ${a.n} allowed` },
  cost: { end: (X, a, N) => N.late >= 4 && N.cost <= a.n, far: (X, a) => X.mute ? "counted at the end" : `${Math.round(X.cost)} given away, ${a.n} allowed` },
  // something you must not do. what: limp: come in before the flop without a raise, call: call a raise before the flop, any: both. net: you also need so many chips more than at the start
  never: { hand(H, a) { H.my.filter(e => !e.s && e.a === "call").forEach(e => { const raised = H.T.log.slice(0, e.k).some(x => x.a === "raise"); if (a.what === "any" || (a.what === "limp") === !raised) a.ok = -1; }); }, end: (X, a, N) => a.net == null || N.net >= a.net, far: (X, a) => a.ok < 0 ? "broken" : `kept so far${a.net == null ? "" : `, ${sg(mineNow(X))} chips`}` },
  // ahead of where you started at each of these hands
  marks: { hand(H, a, X) { if (a.at.includes(X.hand)) { if (net(X, me) > 0) { if (++a.q >= a.at.length) a.ok = 1; } else a.ok = -1; } }, far: (X, a) => `${a.q} of ${a.at.length}` },
  // put chips in by yourself in no more than so many hands, and still not lose any. from, to: only these hands count, and then the chips do not matter
  few: { hand(H, a, X) { if (!within(X, a)) return; if (came(H)) a.q++; if (a.q > a.n) a.ok = -1; else if (X.hand === a.to) a.ok = 1; }, end: (X, a, N) => !a.to && N.net >= 0, far: (X, a) => a.to ? a.ok > 0 ? "done" : `${a.q} of ${a.n} hands` : `${a.q} of ${a.n} hands, and ${sg(mineNow(X))}` },
  // the other way round: come in by yourself in at least so many hands. raise: with a raise. from, to: only these hands count
  often: { hand(H, a, X) { if (!within(X, a)) return; if (came(H, a.raise) && ++a.q >= a.n) a.ok = 1; else if (X.hand === a.to) a.ok = -1; }, far: (X, a) => count(a, `${a.q} of ${a.n}`) },
  // so many right answers to the questions about a hand that is just over (places.js, quiz)
  quiz: { quiz(ok, a, y, k) { if (k == null && ok && ++a.q >= a.n) a.ok = 1; }, far: (X, a) => count(a) },
  // somebody asks you after a hand why you have bet, and you give the right reason so many times (places.js, reason). miss: with more wrong answers than that it is over. all: every time another one of the 3 reasons
  why: { quiz(ok, a, y, k) { if (k !== "why" || a.ok) return; if (!ok) { a.bad = (a.bad || 0) + 1; if (a.miss != null && a.bad > a.miss) a.ok = -1; return; } if (a.all) { a.got |= 1 << y; a.q = WHY.filter((_, k) => a.got >> k & 1).length; } else a.q++; if (a.q >= a.n) a.ok = 1; },
    far: (X, a) => a.all && a.q && a.ok <= 0 ? `${a.q} of ${a.n}: ${WHY.filter((_, k) => a.got >> k & 1).join(", ")}` : count(a) + wrongs(a) },
  // odds: how often a call has to work, lineup: which of 3 hands somebody had
  odds: live("odds"), lineup: live("lineup"),
  // something at the table cannot be right, and you say so in that hand. One wrong word, and nobody listens any more. at: the hands in which it is so, n: how often you have to see it. b: what stands on the button. see: it is about this person, who puts down a part in the middle of the evening (role in schemes.js), and at begins right after that
  stop: { hand(H, a, X) { if (!a.ok && a.q + a.at.filter(h => h > X.hand).length < (a.n || 1)) a.ok = -1; }, far: (X, a) => a.ok > 0 ? "done" : (a.n || 1) > 1 ? `${a.q} of ${a.n}` : "say it as soon as you see it" },
  // one hand that everybody waits for
  hand: { hand(H, a, X) { if (X.hand === a.at) { a.q = H.net; a.ok = H.net >= a.n ? 1 : -1; } }, far: (X, a) => a.ok ? sg(a.q) : `comes in hand ${a.at}` },
  // chips at the end, all that you have. live: you still have some. spot: your place in a knockout game or a match
  stack: { end: (X, a, N) => N.have >= a.n, far: (X, a) => `${haveNow(X)} of ${a.n} chips` }, live: { end: (X, a, N) => N.have > 0, far: X => `${haveNow(X)} chips` },
  spot: { end: (X, a, N) => !!N.place && N.place <= a.n, far: X => { const T = X.T, s = T.seats[me]; return s.place ? `you are ${ord(s.place)}` : `${T.seats.filter(x => !x.place).length} left`; } },
  // you took the last chips of so many people. outlast: you were still there when somebody else was not
  bust: { hand(H, a) { if (H.net > 0) a.q += H.T.result.out.length ? H.T.result.out.filter(i => i !== me).length : H.T.seats.filter((s, i) => i !== me && s.pos && !s.stack && s.kept == null).length; if (a.q >= a.n) a.ok = 1; }, far: (X, a) => count(a) },
  outlast: { end: (X, a, N) => { const s = X.T.seats[seatOf(X, a.who)]; return !!N.place && s.place > N.place; }, far: (X, a) => X.T.seats[seatOf(X, a.who)].place ? "done" : "both of you are still there" },
  // be at the table until the end, and one of the last ones with chips
  last: { end: (X, a, N) => N.full && X.T.seats.filter((s, i) => i === me ? s.stack || X.held : had(s)).length <= a.n, far: X => `${X.T.seats.filter(had).length} still have chips` }
};
// what counts tonight: the task, and in a place (places.js) also what the evening asks for
const both = (X, f) => [X.aim, X.must].forEach(a => { if (a && !a.ok) f(KINDS[a.k], a); });
// after a hand, also the last one. F: the money between you and the others (career.js, flows)
function hand(X, H, F) { both(X, (k, a) => { if (k.hand) k.hand(H, a, X, F); if (!a.ok && X.done && !k.end) a.ok = -1; }); }
// you say that something is not right: 1 when it is so, -1 when it is not, 0 when nobody asks or you have said it already
function stop(X) { const a = [X.aim, X.must].find(a => a && a.k === "stop" && !a.ok); if (!a || X.called === X.hand) return 0; X.called = X.hand; if (!a.at.includes(X.hand)) { a.ok = -1; return -1; } if (++a.q >= (a.n || 1)) a.ok = 1; return 1; }
const stops = X => X.called !== X.hand && [X.aim, X.must].some(a => a && a.k === "stop" && !a.ok), answered = (X, ok, y, q) => both(X, (k, a) => { if (k.quiz) k.quiz(ok, a, y, q); });
const said = (X, x) => both(X, (k, a) => { if (k.said) k.said(x, a); }), styled = (X, i, ok) => both(X, (k, a) => { if (k.styled) k.styled(X.ids[i], ok, a); });
// the night is over: 1 when you did it. Somebody who goes home early has not
function end(X, N, b) { const a = b === undefined ? X.aim : b, k = a && KINDS[a.k]; if (!a) return 0; if (!a.ok) a.ok = k.end && !X.early && k.end(X, a, N) ? 1 : -1; return a.ok > 0 ? 1 : 0; }
const far = (X, b) => { const a = b || X.aim; return a ? a.ok > 0 && !["take", "hand"].includes(a.k) ? "done" : KINDS[a.k].far(X, a) : ""; };

/* ---------- a season out of the book ---------- */
/* R.wn: by place [the next night that was never played, the ones you did as bits] */
// is this the first time here? Then the people come in the order of the book
const left = (R, id) => BOOK[id] ? Math.max(0, BOOK[id].nights.length - (R.wn && R.wn[id] ? R.wn[id][0] : 0)) : 0, fresh = (R, id) => left(R, id) > 0;
/* Which night of the book belongs to each night of a season: only one against the same person, and the story goes on in its own order. After a season that broke off it waits until the right person is there.
   In between come the nights whose task you missed, and where there is none either, the night is drawn. who: the order of the season */
function plan(R, id, who, len) {
  const b = BOOK[id]; if (!b) return Array(len).fill(-1); const [n, did] = R.wn && R.wn[id] || [0, 0], old = b.nights.slice(0, n).filter(x => !(did >> x.k & 1)).map(x => x.k); let next = n;
  return Array.from({ length: len }, (_, k) => { const same = x => b.who[x % 5] === who[k % 5]; if (next < b.nights.length && same(next)) return next++; const i = old.findIndex(same); return i < 0 ? -1 : old.splice(i, 1)[0]; });
}
function mark(R, id, k, ok) { const w = R.wn[id] = R.wn[id] || [0, 0]; w[0] = Math.max(w[0], k + 1); if (ok) w[1] |= 1 << k; }
const done = (R, id) => { const w = R.wn && R.wn[id] || [0, 0], b = BOOK[id]; return { told: b ? Math.min(w[0], b.nights.length) : 0, did: b ? b.nights.filter(n => w[1] >> n.k & 1).length : 0, all: b ? b.nights.length : 0 }; };

const Nights = { aboard, HANDS, TAIL, CHIPS, BOOK, MASKS, KINDS, TURNS, add, more, night, tell, knows, facts, dress, chair, begin, blind, feel, stage, lately, manner, called, settle, fits, hand, said, styled, stop, stops, answered, end, far, left, fresh, plan, mark, done, had };
if (node) module.exports = Nights; else root.Nights = Nights;
})(typeof self !== "undefined" ? self : this);
