/* The night train: a fresh run. It leaves with nothing but a suitcase, and at each of six stops there is another game with other rules and another goal. Reach it, and you pick up something that helps you from then on
   (perks.js) and travel on. Miss it, and the trip is over. In the career it leaves once between two seasons, and what you bring home is real money (career.js). Any other time it is a trip for its own sake.
   tr is the trip, plain data like everything else here: saved by store.js. X is the table at a stop, saved by tables.js. The page is in station.js. No page in here, so it also runs in Node (tools/career-rates.js). */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, get = (f, n) => node ? require(f) : root[n];
const P = get("./poker.js", "Poker"), Tb = get("./table.js", "Table"), B = get("./bots.js", "Bots"), Pe = get("./people.js", "People"), Ms = get("./missions.js", "Missions"), Pk = get("./perks.js", "Perks"), Nt = get("./nights.js", "Nights"), C = get("./career.js", "Career"), me = 0;

/* ---------- the stops ---------- */
/* Who sits there, as in bots.js (field) */
const WHO = {
  mix: { w: { station: 1.4, rock: 1, lag: 1.2, tag: 1 }, temper: .5, gears: .2 }, callers: { w: { station: 1 }, temper: .3, gears: .1 }, rocks: { w: { rock: 1 }, temper: .2, gears: .1 }, wild: { w: { lag: 1 }, temper: .6, gears: .1 }, hot: { w: { station: 1, rock: 1, tag: 1 }, temper: 1, gears: .1 },
  odd: { w: { station: 1, lag: 1 }, temper: .5, gears: .2 }, solid: { w: { tag: 3, rock: .5, lag: 1 }, minds: 2, temper: .2, gears: .2 }, minds: { w: { tag: 1, lag: 1 }, minds: 5, temper: .2, gears: .2 }, shift: { w: { station: 1, rock: 1, lag: 1, tag: 1 }, temper: .4, gears: 1, shift: .15 }, twins: { w: { station: 1, rock: 1, lag: 1, tag: 1 }, temper: .3, gears: .1, same: 1 }
};
/* The goals. hand(H, n, X): the new count after a hand (missions.js, sum). text: what you have to do. Without hand the goal looks at the table itself, see ended() */
const last = H => H.my.filter(e => e.s).pop(), up = e => e.a === "bet" || e.a === "raise", hands = n => `${n} ${n === 1 ? "hand" : "hands"}`, times = n => n === 1 ? "a hand" : `${n} hands`;
const GOALS = {
  stay: { text: s => s.need > 1 ? `Be one of the last ${s.need} with chips.` : s.foes > 1 ? "Be the last one with chips." : "Take all the chips.", lesson: "tour-stages" },
  plus: { text: s => `Be ${s.need} chips up within ${hands(s.hands)}.` },
  even: { text: s => `After ${hands(s.hands)}, have at least as many chips as at the start.` },
  race: { text: (s, X) => `After ${hands(s.hands)}, be further ahead than ${X ? X.T.seats[X.foe].name : "one of them, who is named when you sit down"}.` },
  clean: { text: s => `${s.need ? `Make no more than ${s.need} ${s.need === 1 ? "mistake" : "mistakes"}` : "Make no mistake"} in ${hands(s.hands)}. The coach says nothing until the end.` },
  out: { text: s => `Knock out ${s.need === 1 ? "somebody" : `${s.need} of them`} within ${hands(s.hands)}.`, hand: (H, n) => n + (H.net > 0 ? H.T.seats.filter((x, i) => i !== H.me && x.pos && !x.stack).length : 0) },
  fold: { text: s => `Win ${times(s.need)} in which everybody folds, within ${hands(s.hands)}.`, hand: (H, n) => n + (H.win && !H.T.result.show && H.my.some(e => up(e)) ? 1 : 0) },
  bite: { text: s => `Win a hand in which one of them loses at least ${s.need} chips, within ${hands(s.hands)}.`, one: true, hand: (H, n) => Math.max(n, H.win ? -Math.min(...H.T.result.net) : 0) },
  won: { text: s => `Win ${times(s.need)} within ${hands(s.hands)}, with or without showing your cards.`, hand: (H, n) => n + (H.win ? 1 : 0) },
  shown: { text: s => `Win ${times(s.need)} when the cards are shown, within ${hands(s.hands)}.`, hand: (H, n) => n + (H.win && H.show ? 1 : 0) },
  bluff: { text: s => `Win ${times(s.need)} after the flop with nothing: you bet, and everybody folds. You have ${hands(s.hands)}.`, hand: (H, n) => { const e = last(H); return n + (H.win && !H.T.result.show && !!e && up(e) && e.air > 0 ? 1 : 0); } },
  big: { text: s => `Win a pot of at least ${s.need} chips within ${hands(s.hands)}.`, one: true, hand: (H, n) => Math.max(n, H.win ? H.pot : 0) },
  read: { text: s => `Say what somebody holds, and be right ${s.need === 1 ? "once" : `${s.need} times`} within ${hands(s.hands)}. You can do that after the flop, when only one player is left against you.` }
};
/* tier: 1 for the first two stops, 2 for the next two, 3 for the fifth and 4 for the last one. foes: how many sit with you. stack, per: chips and hands between two blinds, with per it is a game in which whoever has no chips is out.
   ante: the big blind puts in one more blind for everybody. thin: you start with half of what the others have. known: they have seen you bluff. mask: nobody tells you how they play. mute: the coach is silent.
   p: how often somebody reaches the goal who decides like the coach 8 times out of 10 and has nothing in the suitcase, out of 10 (tools/career-rates.js stops) */
const STOPS = [
  { id: "salt", town: "Saltmarsh", name: "Nets and coffee", line: "Fishermen who have been up since 4. They pay to see everything.", tier: 2, who: "callers", foes: 5, goal: "shown", need: 1, hands: 14, p: 6 },
  { id: "mill", town: "Old Mill", name: "The waiting room", line: "6 people, one heater, and the blinds go up quickly.", tier: 1, who: "mix", foes: 5, stack: 1000, per: 4, goal: "stay", need: 4, p: 7 },
  { id: "post", town: "Post Office", name: "The mail stop", line: "The train only waits until the mail bags are on board. That takes 7 hands.", tier: 1, who: "mix", foes: 5, goal: "won", need: 1, hands: 7, p: 7 },
  { id: "bridge", town: "Three Bridges", name: "Three chairs", line: "There are only 3 chairs, so you are in nearly every hand.", tier: 1, who: "mix", foes: 2, stack: 1000, per: 6, goal: "stay", need: 2, p: 7 },
  { id: "fox", town: "Foxglove", name: "The sewing circle", line: "5 careful people. They have come to talk, and only play when they have something.", tier: 1, who: "rocks", foes: 5, goal: "fold", need: 2, hands: 9, p: 8 },
  { id: "half", town: "Halfway", name: "The conductor's break", line: "The conductor has 10 minutes and thinks that is enough to beat you.", tier: 3, who: "mix", foes: 4, goal: "race", hands: 10, p: 6 },
  { id: "lantern", town: "Lantern Bay", name: "The fortune teller", line: "She does not look at your hand. She wants to know what the others have.", tier: 1, who: "mix", foes: 4, goal: "read", need: 1, hands: 16, p: 8 },
  { id: "clay", town: "Clay Pit", name: "Pay day at the brickworks", line: "Loud, cheerful and full of money. Nobody here folds a pair.", tier: 1, who: "odd", foes: 5, goal: "won", need: 2, hands: 16, p: 7 },
  { id: "wind", town: "Windmere", name: "The masked table", line: "Nobody says how they play, and nobody will tell you.", tier: 2, who: "mix", foes: 5, stack: 800, per: 4, ante: 1, mask: 1, goal: "stay", need: 4, p: 7 },
  { id: "barn", town: "Red Barn", name: "Five wild horses", line: "They bet everything, with everything. Keep what is yours.", tier: 2, who: "wild", foes: 5, goal: "even", hands: 10, p: 5 },
  { id: "ferry", town: "Ferry Landing", name: "The ferryman", line: "Only you and the ferryman. The boat leaves when one of you has everything.", tier: 3, who: "mix", foes: 1, stack: 1000, per: 6, goal: "stay", need: 1, p: 6 },
  { id: "pine", town: "Pine Street", name: "The silent room", line: "No talking. Not even your coach.", tier: 2, who: "mix", foes: 5, mute: 1, goal: "clean", need: 1, hands: 9, p: 8 },
  { id: "foundry", town: "The Foundry", name: "A thin suitcase", line: "You sit down with half of what the others have.", tier: 2, who: "mix", foes: 5, thin: 1, goal: "plus", need: 10, hands: 12, p: 7 },
  { id: "night", town: "Nightingale", name: "The theater bar", line: "Actors. They love a good story, and they fold when they believe it.", tier: 1, who: "rocks", foes: 3, goal: "bluff", need: 1, hands: 10, p: 7 },
  { id: "juniper", town: "Juniper", name: "The auction", line: "Everybody here wants to be part of something big.", tier: 2, who: "odd", foes: 5, goal: "big", need: 40, hands: 15, p: 5 },
  { id: "moss", town: "Mosswood", name: "Your name is on the wall", line: "Somebody has told them about you. They think you bluff all the time.", tier: 2, who: "mix", foes: 4, known: 1, goal: "shown", need: 1, hands: 15, p: 5 },
  { id: "quarry", town: "Quarry Hill", name: "Short tempers", line: "Nobody here has learned to lose. After a big pot somebody always throws good chips after bad ones.", tier: 3, who: "hot", foes: 5, stack: 600, per: 5, goal: "stay", need: 3, p: 5 },
  { id: "silver", town: "Silver Pass", name: "The observatory", line: "Astronomers. They work out what you can hold from every move you make.", tier: 3, who: "minds", foes: 4, stack: 1000, per: 4, goal: "stay", need: 2, p: 4 },
  { id: "marble", town: "Marble Hall", name: "Two keys", line: "3 good players, and the porter has only 2 keys.", tier: 2, who: "solid", foes: 2, stack: 1000, per: 5, goal: "stay", need: 2, p: 7 },
  { id: "stone", town: "Stonegate", name: "The locksmiths", line: "5 people who make few mistakes and wait for yours.", tier: 3, who: "solid", foes: 5, goal: "plus", need: 10, hands: 12, p: 6 },
  { id: "iron", town: "Ironworks", name: "The night shift", line: "10 big blinds each and an extra blind from the first hand. It is over quickly.", tier: 2, who: "mix", foes: 5, stack: 500, per: 6, ante: 1, goal: "stay", need: 3, p: 5 },
  { id: "lodge", town: "Hunting Lodge", name: "Three antlers", line: "Whoever wins a hand hangs a pair of antlers on the wall. The wall is long.", tier: 3, who: "solid", foes: 4, goal: "won", need: 3, hands: 14, p: 5 },
  { id: "mirror", town: "Mirror Lake", name: "All the same", line: "They all play the same way, all but one. Nobody tells you which way. And everybody pays an extra blind.", tier: 3, who: "twins", foes: 5, mask: 1, goal: "even", ante: 1, hands: 10, p: 5 },
  { id: "clock", town: "Clock Tower", name: "Not one mistake", line: "The watchmaker listens to every move. One wrong tick and you are out.", tier: 3, who: "mix", foes: 5, mute: 1, goal: "clean", need: 0, hands: 8, p: 6 },
  { id: "opera", town: "Opera House", name: "Three acts", line: "They change their roles all the time. You should, too.", tier: 3, who: "shift", foes: 3, goal: "fold", need: 3, hands: 12, p: 5 },
  { id: "end", town: "Land's End", name: "The engine driver", line: "Behind the last station there is only the sea. The engine driver has seen every trick there is.", tier: 4, who: "minds", foes: 1, stack: 1500, per: 6, goal: "stay", need: 1, p: 5 },
  { id: "light", town: "The Lighthouse", name: "Four at the lamp", line: "4 chairs around the lamp, and good people on 3 of them. The last 2 with chips may ring the bell.", tier: 4, who: "solid", foes: 3, stack: 1500, per: 4, goal: "stay", need: 2, p: 6 },
  { id: "pier", town: "The Long Pier", name: "The last three", line: "6 people, a storm outside, and the ferry has room for 3.", tier: 4, who: "solid", foes: 5, stack: 1200, per: 4, goal: "stay", need: 3, p: 5 }
];
/* What the conductor says (tales/train.js). One conversation at a stop, each of them once, over all trips. said: what was told already, each as "id:answer". R: the career, for those that wait for something */
const TALKS = [], talks = L => TALKS.push(...L), talk = (tr, said, R) => tr.talk && tr.talk[0] === tr.log.length ? TALKS.find(t => t.id === tr.talk[1]) || null : TALKS.find(t => !said.some(x => x.split(":")[0] === t.id) && (!t.if || Nt.knows(R, t.if))) || null;
const byId = Object.fromEntries(STOPS.map(s => [s.id, s])), TIERS = [1, 1, 2, 2, 3, 4], LONG = TIERS.length;
// what a stop pays, in parts of a seat in the best room that is open to you
const PAY = [.25, .25, .5, .5, .8, 1.2];

/* ---------- a trip ---------- */
/* k: goals reached. unit: what one seat is worth, in cents, 0 for a trip without money. own: it belongs to the career. m: money in the suitcase. perks: what you have with you. pick: the two stops to choose from. offer: the three things to choose from.
   now: "stop" choose where to go, "at" you sit at a table, "perk" choose something, "home" the trip is over. back: tickets for the way back, each forgives one missed goal, and you start with one. miss: the stop where it ended. again: you have just used a ticket. log: [stop, reached 1 or 0, hands] */
function fresh(o) { const tr = { v: 1, seed: (o.seed == null ? Math.random() * 4294967296 : o.seed) >>> 0, own: o.own ? 1 : 0, unit: o.unit || 0, k: 0, m: 0, perks: [], pick: [], offer: [], now: "stop", at: "", miss: "", back: 1, again: 0, more: 0, off: 0, log: [], hands: 0 }; return draw(tr); }
const rng = (tr, n) => P.seeded(Tb.mix(tr.seed, tr.k, tr.log.length, n));
function draw(tr) { const g = rng(tr, 3), L = P.shuffle(STOPS.filter(s => s.tier === TIERS[tr.k] && !tr.log.some(x => x[0] === s.id)), g); tr.pick = L.slice(0, 2).map(s => s.id); tr.now = "stop"; tr.at = ""; return tr; }
// the harder one of the two stops to choose from pays half as much again
const harder = (tr, id) => tr.pick.length > 1 && byId[id].p < byId[tr.pick.find(x => x !== id)].p, has = (tr, id) => tr.perks.includes(id), pays = (tr, id) => Math.round(tr.unit * PAY[tr.k] * ((id ? harder(tr, id) : tr.more) ? 1.5 : 1)), worth = tr => Math.round(tr.m * (has(tr, "belt") ? 1.5 : 1));
// a stop as it is for you, with the things in your suitcase
function rules(tr, s) { const slow = has(tr, "watch"), out = { ...s }; if (slow && s.hands) out.hands += 3; if (slow && s.per) out.per += 2; if (has(tr, "dinner") && s.foes > 2) out.foes--; return out; }
// what was saved may come from somewhere else
function fix(x) {
  if (!x || x.v !== 1) return null; const ids = (a, ok, n) => (Array.isArray(a) ? a : []).filter(id => ok[id]).slice(0, n), num = (v, hi) => Number.isFinite(v) ? Math.max(0, Math.min(hi, Math.round(v))) : 0; const tr = { v: 1, seed: num(x.seed, 4294967295), own: x.own ? 1 : 0, unit: num(x.unit, 1e7), k: num(x.k, LONG), m: num(x.m, 1e8), perks: ids(x.perks, Pk.byId, 9), pick: ids(x.pick, byId, 2), offer: ids(x.offer, Pk.byId, 3), now: ["stop", "at", "perk", "home"].includes(x.now) ? x.now : "stop", at: byId[x.at] ? x.at : "", miss: byId[x.miss] ? x.miss : "", back: num(x.back, 5), again: x.again ? 1 : 0, more: x.more ? 1 : 0, off: x.off ? 1 : 0, log: (Array.isArray(x.log) ? x.log : []).filter(a => Array.isArray(a) && byId[a[0]]).slice(0, 12).map(a => [a[0], a[1] ? 1 : 0, num(a[2], 999)]), hands: num(x.hands, 9999), ...(Array.isArray(x.talk) && TALKS.some(t => t.id === x.talk[1]) ? { talk: [num(x.talk[0], 99), x.talk[1], num(x.talk[2], 1)] } : {}) };
  if (tr.now === "at" && !tr.at) tr.now = "stop"; if (tr.now === "stop" && !tr.pick.length && tr.k < LONG) draw(tr); if (tr.now === "perk" && !tr.offer.length) draw(tr); return tr;
}

/* ---------- the table at a stop ---------- */
const NAMES = { half: "The conductor", ferry: "The ferryman", end: "The driver" }, HER = { style: "tag", base: "tag", temper: 0, gear: "", mind: 1, own: { bold: 1.3, glue: 1, sly: 1.4, big: 1, at: 10000 } };
function sit(tr, stop, g) {
  g = g || Math.random; const s = rules(tr, stop), X = { mode: "train", stop: s.id, town: s.town, name: s.town, hand: 0, count: 0, late: 0, cost: 0, wrong: 0, have: 0, hints: s.mute ? 0 : 1, perks: tr.perks.slice(), used: {}, need: s.need || 0, len: s.hands || 0, goal: s.goal, tier: s.tier, line: [] };
  const list = B.field({ ...WHO[s.who], minds: Math.min(s.foes, WHO[s.who].minds || 0) }, s.foes, g).map(f => f.name === "Sami" ? { ...f, name: "Milo" } : f); if (NAMES[s.id]) list[0].name = NAMES[s.id]; if (s.id === "half") Object.assign(list[0], HER);
  const T = X.T = s.per ? C.knock(list, s.stack, s.per, g) : C.cash(list, s.chips || 200, g); X.stack = T.start; if (s.per) { T.prizes = [[100], [50, 50], [34, 33, 33]][s.need - 1]; if (s.ante) T.anteAt = 0; } else { if (s.ante) T.ante = T.bb; if (s.thin) T.seats[me].stack = T.seats[me].bought = T.start / 2; }
  if (s.known) T.seats[me].mem = [[0, "B"], [0, "B"], [0, "B"]]; if (s.mask) X.mask = true; if (s.mute) X.mute = true; if (s.goal === "race") X.foe = 1; Pk.start(X, g); return X;
}
function before(X) { X.hand++; X.read = null; X.chance = null; X.T.seats.forEach(s => { s.hot = s.mood && s.mood.k === "upset" ? 1 : 0; }); }
const gain = (T, i) => T.seats[i].stack - T.seats[i].bought;
/* When a hand is over: how far the goal is. X.have: the count. X.done with X.win true or false when it is decided. Gives back what there is to tell, like career.js */
function ended(X) {
  const T = X.T, H = Ms.sum(T, X.g, me), E = { done: [], step: [], left: [], know: [], plus: [] }, was = X.have, G = GOALS[X.goal], yes = () => { X.done = true; X.win = true; }, no = () => { X.done = true; X.win = false; }; if (H.dealt) X.count++; H.G.forEach(m => { if (m.g === "mistake") X.wrong++; if (m.s) { X.late++; X.cost += (m.c || 0) * T.bb; } });
  const gone = T.seats.map((s, i) => i).filter(i => i !== me && T.seats[i].pos && !T.seats[i].stack); E.left = gone; if (G.hand) X.have = G.hand(H, X.have, X);
  if (X.read) { const x = X.read, s = T.seats[x.i]; if (s && s.cards.length === 2 && T.board.length >= x.s + 2) { const L = Ms.truth(T, x.i, x.s); E.read = { i: x.i, v: x.v, was: L[0], ok: L.includes(x.v), who: "" }; X.reads = X.reads || [0, 0]; X.reads[1]++; if (E.read.ok) { X.reads[0]++; if (X.goal === "read") X.have++; } } }
  E.plus = Pk.after(X); const s = T.seats[me], over = X.len && X.hand >= X.len, alone = T.seats.filter(x => x.stack > 0).length < 2; X.line.push(gain(T, me));
  if (X.goal === "stay") { if (s.place > 1 || !s.stack) no(); else if (Tb.left(T).length <= X.need) yes(); }
  else if (X.goal === "clean") { X.have = X.wrong; if (X.wrong > X.need) no(); else if (over || alone || !s.stack) yes(); }
  else if (X.goal === "race") { X.have = gain(T, me) - gain(T, X.foe); if (!s.stack) no(); else if (over || alone || !T.seats[X.foe].stack) X.have > 0 ? yes() : no(); }
  else if (X.goal === "even") { X.have = gain(T, me); if (!s.stack) no(); else if (over || alone) X.have >= 0 ? yes() : no(); }
  else { if (X.goal === "plus") X.have = gain(T, me); if (X.have >= X.need) yes(); else if (!s.stack || over || alone) no(); }
  if (X.have !== was) E.step.push(["goal", X.have, was]); X.ev = E; return E;
}
// how far you are, in words for the head of the table
function sofar(X) {
  const T = X.T, n = X.have, left = X.len ? Math.max(0, X.len - X.hand + (T.over ? 0 : 1)) : 0, end = X.len ? `, ${left ? `${hands(left)} to go` : "last hand"}` : "", sg = x => (x > 0 ? "+" : x < 0 ? "\u2212" : "") + Math.abs(x);
  return X.goal === "stay" ? `${Tb.left(T).length} left, ${X.need} get through` : X.goal === "clean" ? `${X.wrong} ${X.wrong === 1 ? "mistake" : "mistakes"}, ${X.need} allowed${end}` : X.goal === "race" ? `${sg(n)} against ${T.seats[X.foe].name}${end}` : X.goal === "even" || X.goal === "plus" ? `${sg(n)}${X.goal === "plus" ? ` of +${X.need}` : ""}${end}` : X.goal === "big" || X.goal === "bite" ? `best so far ${n} of ${X.need}${end}` : `${n} of ${X.need}${end}`;
}
const text = (s, X) => GOALS[s.goal].text(s, X);

/* ---------- traveling ---------- */
function board(tr, id) { tr.again = 0; tr.more = harder(tr, id) ? 1 : 0; tr.at = id; tr.now = "at"; return tr; }
/* The stop is over. Reached: the money goes into the suitcase, and you choose one of three things. Missed: with a ticket for the way back you choose another stop of the same kind, otherwise the trip is over and you bring home half of the money */
function arrive(tr, X) {
  tr.log.push([X.stop, X.win ? 1 : 0, X.count]); tr.hands += X.count;
  if (X.win) { tr.m += pays(tr); tr.k++; if (tr.k >= LONG) return home(tr); tr.offer = P.shuffle(Pk.LIST.filter(p => !has(tr, p.id)), rng(tr, 5)).slice(0, 3).map(p => p.id); tr.now = "perk"; tr.at = ""; return tr; }
  if (tr.back) { tr.back--; tr.perks = tr.perks.filter(p => p !== "return" || tr.back > 0); draw(tr); if (tr.pick.length) { tr.again = 1; return tr; } }
  tr.miss = X.stop; tr.m = Math.round(tr.m / 2); return home(tr);
}
function take(tr, id) { if (tr.offer.includes(id) && !has(tr, id)) { tr.perks.push(id); if (id === "return") tr.back++; } tr.offer = []; return draw(tr); }
// get off with everything you have
function off(tr) { tr.off = 1; return home(tr); }
function home(tr) { tr.now = "home"; tr.at = ""; tr.pick = []; tr.offer = []; return tr; }
const whole = tr => tr.k >= LONG, keepers = tr => tr.perks.filter(id => Pk.byId[id].home);
/* The train of the career. It leaves once in every break, and whoever has no money left can take it, too */
const waits = R => R.ph === "break" && R.sc > 0 && R.went !== R.sc && !R.tr, unit = R => Pe.ROOMS[Math.min(4, R.open)].buy;
function leaveFor(R, seed) { R.went = R.sc; R.tr = fresh({ own: 1, unit: unit(R), seed }); return R.tr; }
// back home: the money is yours, one of your things stays with you for the next season, and whoever has made the whole trip gets the golden ticket
function back(R, keep) { const tr = R.tr; if (!tr || tr.now !== "home") return null; const got = worth(tr); R.m += got; R.perk = keep && keepers(tr).includes(keep) ? keep : ""; if (whole(tr)) R.gold = 1; R.top = Math.max(R.top, C.total(R)); R.log.unshift([R.d, tr.k, 5, got, tr.hands, 0, whole(tr) ? 1 : -1]); R.log.length = Math.min(R.log.length, 60); R.d++; R.tr = null; return { got, perk: R.perk, gold: whole(tr) }; }
// a whole trip by a computer player, for tools/career-rates.js. play(X, o): plays a table to its end
function trip(R, r, play, see) {
  const tr = leaveFor(R, Math.floor(r() * 4294967296)); while (tr.now !== "home") {
    if (tr.now === "perk") { take(tr, tr.offer[Math.floor(r() * tr.offer.length)]); continue; } const s = byId[tr.pick[Math.floor(r() * tr.pick.length)]]; board(tr, s.id); const X = sit(tr, s, r); X.reading = true; play(X, { before: X => before(X), ended: X => ended(X) }); if (see) see(`${tr.k + 1} ${s.town}: ${text(rules(tr, s), X)} ${X.win ? "reached" : "missed"} after ${X.count} hands, with ${tr.perks.join(" ")}`); arrive(tr, X);
  }
  const L = keepers(tr), k = tr.k, h = tr.hands, b = back(R, L[Math.floor(r() * L.length)] || ""); return { k, hands: h, home: b.got, gold: b.gold };
}
const Train = { STOPS, TALKS, talks, talk, byId, WHO, GOALS, TIERS, LONG, PAY, fresh, fix, draw, rules, has, harder, pays, worth, sit, before, ended, sofar, text, board, arrive, take, off, whole, keepers, waits, leaveFor, back, trip };
if (node) { module.exports = Train; require("../tales/train.js"); } else root.Train = Train;
})(typeof self !== "undefined" ? self : this);
