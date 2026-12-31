/* The places of the journey: one for every card of the torn deck that does not lie in the home town. The night train brings you there. Each place has five people of its own, about ten evenings that are written one by one,
   and a keeper who gives the card only to somebody who has beaten them. What makes the places different is their shape: a season with standings, knockout games that add up, a run with one stack of chips, one long night,
   a ladder of opponents, an exam, a job with a sum to earn, a mystery with somebody who lies, a season for 3 with a second table beside yours.
   One rule is the same everywhere: you arrive with 3 wooden coins of the conductor. Whatever goes wrong costs a coin, a task that is done brings one, and without coins you go back to the middle of the place.
   The texts and everything special about a place lie in tales/, one file each, as plain data. The rules of an evening and its tasks are the ones of nights.js. No page in here, so it also runs in Node (tools/places.js plays every place many times). */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, get = (f, n) => node ? require(f) : root[n];
const P = get("./poker.js", "Poker"), Tb = get("./table.js", "Table"), B = get("./bots.js", "Bots"), Pe = get("./people.js", "People"), Ms = get("./missions.js", "Missions"), Nt = get("./nights.js", "Nights"), C = get("./career.js", "Career"), Sch = get("./schemes.js", "Schemes");
const { CAST, ROOMS } = Pe, YOU = C.YOU, me = 0, COINS = 3, MOST = 9, STEP = 2, HANDS = 18, CHIPS = Nt.CHIPS, POINTS = [5, 3, 2, 1, 0, 0], copy = x => JSON.parse(JSON.stringify(x));
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), int = (v, lo, hi, d) => Number.isFinite(v) ? clamp(Math.round(v), lo, hi) : d;

/* ---------- the shapes ---------- */
/* by: how the evenings add up. duel: standings as in the home town, cup: points for the place in a knockout game, three: points for the place at a table of 3, and there are 2 such tables. carry: what you take along from one evening to the next, "me": your own chips, "all": everybody keeps their chips, "purse": what you have earned so far.
   unit: what an evening is called there. how: the explanation for somebody who arrives */
const SHAPES = {
  season: { name: "A season", by: "duel", how: "Every evening you have one opponent. Whoever of you two has won more chips gets 2 points, and playing well is worth 1 more. The last evening counts double. If you lose all your chips, it costs a coin. Whoever is 1st in the end may play for the card, and every place behind that costs 2 coins." },
  cups: { name: "Knockout games", by: "cup", how: "Every evening is a small tournament until somebody has everything. The winner gets 5 points, then 3, 2 and 1. If you are the first one out, it costs a coin. Whoever is 1st in the end may play for the card, and every place behind that costs 2 coins." },
  three: { name: "A season for 3", by: "three", how: "Every evening 2 of the others sit down with you, and the other 3 play at the next table. Whoever has the most chips at their table gets 3 points, the second gets 1, and playing well is worth 1 more. The last evening counts double. If you lose all your chips, it costs a coin. Whoever is 1st in the end may play for the card, and every place behind that costs 2 coins." },
  run: { name: "A run", carry: "me", how: "You keep your chips from one evening to the next, and every evening says how many you need by the end of it." },
  long: { name: "One long night", carry: "all", unit: "hour", how: "One table and one night, hour by hour. Everybody keeps their chips from one hour to the next, and every hour asks something else of you. Whoever has less than 40 chips left at the end of an hour gets 100 on credit. For you that costs a coin." },
  festival: { name: "A tournament over several days", carry: "me", unit: "day", how: "A big field that gets smaller every day. You keep your chips, and every day says how many you need to stay in." },
  hunt: { name: "A hunt", carry: "me", unit: "day", how: "You keep your chips from day to day, but nobody here counts them. What counts is how many hands you win, and every day asks for other ones." },
  ladder: { name: "A ladder", how: "One opponent after the other, each with rules of their own." },
  grades: { name: "8 grades in one room", unit: "grade", how: "Every evening is a grade, from the 1st to the 8th, and every grade asks something else of you. Whoever has finished the 8th grade may take the exam." },
  pages: { name: "Page by page", unit: "page", how: "Every evening is a page in the book of the village, and every page asks something else of you. When the last page is full, there is still the last line." },
  boats: { name: "A seat on the boat", how: "Every evening 6 people play for the seats on the boat. The game is over as soon as only as many people have chips as there are seats. How many chips you have then does not matter, only that you are still there." },
  balloon: { name: "A seat in the balloon", how: "Every evening 6 people play for the seats in the basket. The game is over as soon as only as many people have chips as there are seats. How many chips you have then does not matter, only that you are still there." },
  echo: { name: "Call and answer", unit: "evening", how: "Somebody here plays the way you played the evening before. So every evening has 2 sides: what you win tonight, and whom you meet tomorrow." },
  hut: { name: "A seat in the blind", unit: "night", how: "Every night you all play for the seats in a blind, a hut from which you can watch birds. The game is over as soon as only as many people have chips as there are seats. How many chips you have then does not matter, only that you are still there." },
  evenings: { name: "Evening by evening", how: "Every evening stands for itself: you sit down with new chips, and each time you are asked for something else." },
  exam: { name: "An exam", how: "Every hand is written beforehand. It does not count how many chips you win, only how well you decide." },
  job: { name: "A job", carry: "purse", how: "You need a sum by a certain day. Every evening you choose where you sit down, and what you risk." },
  mystery: { name: "A riddle", how: "Somebody here is not telling the truth. Every evening brings a clue, and a task that is done brings a better one. In the end you say who it is." },
  saturday: { name: "The last Saturday", unit: "hour", how: "There is nothing to win tonight, and nothing to lose. The story goes on in any case. What the hours ask for is only there for those who like it." },
  pairs: { name: "For two", how: "You have a partner at the table, and what counts is what you two have won together. Talking is not allowed. But everybody has a small sign for a very good hand, and everybody can see it." }
}, POOR = 40, LOAN = 100;
// a season for 3: who sits down with you, evening by evening. In 10 evenings everybody plays with everybody else equally often, and the last one is with the keeper
const TRIO = [[0, 1], [2, 3], [4, 0], [1, 2], [3, 4], [0, 2], [1, 3], [2, 4], [3, 0], [1, 4]], pair = (p, k) => TRIO[k % TRIO.length].map(i => p.who[i]);

/* ---------- the book ---------- */
/* A place: { id, card: [which, its number in pencil, title, what the keeper says], name, at: "at the Old Mill", color, color2, line: for the map, skill: what it asks for, shape, after: how many cards you need before the train stops there,
   who: five ids in the order in which you meet them, the keeper last, people: { id: everything people.js knows about somebody, face } (known: how many of the 5 come from other places, they are not in people), guests: the same for people who only come for an evening, f: the usual evening, hints: how often you may ask the coach in an evening, eyes, a: you arrive, b: you leave again, with the card,
   shows: what is really printed on the card, copy: the card is only a copy, the real one is with Hart. parts: the evenings, mid: after so many of them you are half way, match: the evening for the card. top: up to which place in the standings you may play for the card, clean: how good clean play has to be. need, step: the sum of a job, and how much a coin is worth. purse: what you bring. A chair costs what you sit down with (mine, stack or 200), so many times as a chip is worth there (mul). An answer may cost or bring something by itself (o.purse), and it can be there only for somebody with a mark (o.if, "!mark" for somebody without it). times: how much each of your chips counts in the match. liar: who it is in a riddle, wrong: what happens when you name somebody else: { id: text } }.
   A second visit: { id: "mill2", of: "mill", after, letter: [who writes, the letter], chair: [title, what the keeper says], and shape, line, skill, how, lesson, mid, hints, f, a, b, parts, match as in every place }. It opens when the first visit is over and you have enough cards. There is no card in it: in the end the keeper promises to come on the last Saturday of the year.
   Name, colors and people are the ones of the first visit. people: only who is new there, who: when somebody else sits there now. now: { id: { own, habit, beat, sign, first, ... } }: who has changed since then, and how. Their habit is unknown again. Everybody comes back with a new scheme.
   last: { me, him, run, t, x }: one hand between the 2 of you on that Saturday, your cards, theirs, the shared ones, and what the keeper says before and after it.
   The ending: { id: "saturday", final: 1, needs: the place that has to be over before, turns: the place whose card is not what it seems, seven: [title, what is told about the real card], letter, end: [title, text] } and the rest as in every place. No card, no coins, and the match is over when it is over.
   A favor: { id: "favorsam", favor: "sam", name, line, skill, shape, lesson, how, hints, f, who, people, a, b, parts, match as in every place, gift: [title, what they give you for it] }: a small chapter in your home town, 3 evenings and a match. Somebody asks it of you when you have done both of the things they wanted from you at the table (missions.js).
   There is no card, no letter and no middle: without coins it begins again. who: most of the five are people of the home town, people: only who is new.
   air: whose sounds it has (air.js), when they are not the ones of the room at home, of the first visit or of the dining car.
   A night in the dining car: { id: "four7", four: "7", ... } with everything that a favor has. It opens when all 4 cards of that rank are yours: their 4 keepers and one more person, the kicker, sit at the long table for one night.
   A stop without a card: { id: "swan", extra: 1, after, course: "omaha", chair: [title, what you take along from there], done: what the line says when it is over } and the rest as in every place. It opens with so many cards, or as soon as that course is finished or the test at the start has put somebody behind it (DOOR), if it has one. There is no card in it and nobody promises anything, so nothing changes about the 52 cards and the last Saturday.
   An evening: a night of nights.js (t, a, rule, aim, ev, c, w, l), and besides f: ["night", hands], ["cup", chips, how many hands the blinds stay the same] or ["duel", chips, hands]. who: who sits there, ids or "+callers" for a stranger of that kind. must: what the evening asks for, like a task.
   c.look: before you answer you watch every table for so many hands (around), and every answer has who (the people at this table) and pays: how many chips somebody who decides like the coach takes home there on average. tools/tables.js counts it, the task { k: "seat" } asks for the best one, and in the end you see all of them.
   quiz: [{ h: after which hand, who, t, o: [[answer, 1 for right or 0, what comes back], ...] }]: a question before the next hand. clue: [the good one, the other one]. mul: how much a chip is worth in a job. by: whose face stands next to the title. duel and cup end when somebody has everything. w is told when the evening went well, l when it did not */
const BOOK = {}, LIST = [];
function add(p) {
  const q = p.of && BOOK[p.of]; if (q) { p = { ...Object.fromEntries(["name", "at", "color", "color2", "who", "boss", "eyes", "clean", "lesson"].filter(k => q[k] !== undefined).map(k => [k, q[k]])), people: {}, ...p }; q.more = p.id; for (const x in p.now || {}) if (p.now[x].own) p.now[x].own = Pe.one(p.now[x].own); }
  if (p.favor) { const r = ROOMS[CAST[p.favor].room]; p = { color: r.color, color2: r.color2, at: "in your home town", after: 0, people: {}, ...p }; p.known = p.who.filter(id => !p.people[id]).length; }
  if (p.four) { p = { color: "#7a3b1f", color2: "#1f2f5a", at: "in the dining car", after: 0, people: {}, ...p }; p.known = p.who.filter(id => !p.people[id]).length; }
  Pe.join(p.id, p.people); if (p.guests) Pe.join(p.id, p.guests); [...p.parts, p.match].forEach((n, k) => { n.k = k; n.at = p.id; }); BOOK[p.id] = p; LIST.push(p); return p; }
// how the evenings add up, in words. On a second visit, at a stop without a card and in a favor there is none to play for
const how = p => SHAPES[p.shape].how.replace("may play for the card", !p.card ? "may play the match at the end" : "may play for the card").replace("Whoever is 1st in the end", p.top > 1 ? `Whoever is one of the first ${p.top} in the end` : "Whoever is 1st in the end");
const shape = p => SHAPES[p.shape], unit = p => shape(p).unit || "evening", cardsOf = R => Object.values(R.cards).filter(x => x > 0).length, was = (R, id) => (R.pl[id] || {}).won > 0, DOOR = { ok: () => false }, ranks = (R, r) => [..."cdhs"].filter(s => R.cards[r + s] > 0), asked = (R, p) => C.of(R, p.favor).s >= Ms.LIST.filter(m => m.who === p.favor).length, open = (R, p) => !!R.pl[p.id] || (p.favor ? asked(R, p) : p.four ? ranks(R, p.four).length > 3 : cardsOf(R) >= p.after || !!p.extra && DOOR.ok(p)) && (!p.of || was(R, p.of)) && (!p.needs || was(R, p.needs));
// what is printed on the card of a place. In the end the real one turns up
const print = (R, p) => p.shows && !(R && LIST.some(q => q.turns === p.id && was(R, q.id))) ? p.shows : p.card[0];
// who has promised to come on the last Saturday of the year
const coming = R => LIST.filter(p => p.of && was(R, p.id)).map(p => p.who[4]);
/* An evening on which everybody plays exactly one hand with you, only the 2 of you (rule guests: { id: { me, him, run, t, x } }, in this order). After them come the ones who have promised it on a second visit, each with the hand of their place (last) */
const visitors = (R, G) => [...Object.entries(G).map(([id, h]) => ({ id, ...h })), ...LIST.filter(p => p.of && p.last && was(R, p.id) && !G[p.who[4]]).map(p => ({ id: p.who[4], ...p.last }))];
/* Whoever has changed since your first visit: their habit, how they play and what they say (now, in a second visit). It counts from the day you are back there */
const FORMER = {}; function wear(R) { for (const p of LIST) for (const id in p.now || {}) { const c = CAST[id], old = FORMER[id] = FORMER[id] || Object.fromEntries(Object.keys(p.now[id]).map(k => [k, c[k]])); Object.assign(c, R && R.pl[p.id] ? p.now[id] : old); } return R; }

/* ---------- how far you are ---------- */
/* k: the next evening. c: coins. n: how many evenings you have played here, with the ones you had to play again. t: the standings, as in a season of the career. purse: your chips, or what you have earned. st: everybody's chips in the long night. ch: [evening, what you answered before it].
   log: by evening [what it asked for 1, 0, or -1 for nothing, the task, chips, score, points or place]. did: the tasks you have ever done here, as bits, told: how many evenings you have seen. mid: how it stood in the middle. open: you may play for the card. say: who you have named, ask: extra questions to the coach. im: what they remember of you. tries: matches, won: the day you got the card, prize: what came with it. over: the match is won */
const fresh = p => ({ k: 0, c: COINS, n: 0, t: shape(p).by ? Object.fromEntries([YOU, ...p.who].map(id => [id, [0, 0, 0, 0, 0]])) : null, purse: p.purse || CHIPS, st: null, sb: null, ch: null, log: [], did: 0, told: 0, mid: null, open: 0, say: "", ask: 0, im: [], tries: 0, won: 0, prize: 0, backs: 0, over: 0 });
const of = (R, id) => R.pl[id] || fresh(BOOK[id]);
function start(R, id) {
  if (R.pl[id]) return R.pl[id]; const p = BOOK[id]; R.pl[id] = fresh(p); if (p.of) p.who.filter(x => !p.people[x]).forEach(x => { const N = Sch.anew(x, R.nb[x]); if (N) R.nb[x] = N; if (p.now && p.now[x]) Object.assign(C.person(R, x), { k: 0, r: 0, n: 0 }); }); wear(R); return R.pl[id];
}
// whatever was saved may be broken or from an older version
function fix(x, p) {
  const f = fresh(p), n = p.parts.length; if (!x || typeof x !== "object") return null; const nums = (a, k, hi) => Array.from({ length: k }, (_, i) => int((Array.isArray(a) ? a : [])[i], -hi, hi, 0)), all = [YOU, ...p.who];
  for (const [k, hi] of [["k", n], ["c", MOST], ["n", 1e5], ["purse", 1e6], ["did", 2 ** 30], ["told", n + 1], ["open", 1], ["ask", 20], ["tries", 1e5], ["won", 1e5], ["prize", 1e9], ["backs", 1e5], ["over", 1]]) f[k] = int(x[k], 0, hi, f[k]);
  if (f.t && x.t) all.forEach(id => { f.t[id] = nums(x.t[id], 5, 1e6); }); for (const k of ["st", "sb"]) if (x[k] && typeof x[k] === "object") f[k] = Object.fromEntries(all.filter(id => Number.isFinite(x[k][id])).map(id => [id, int(x[k][id], 0, 1e6, 0)])); // what everybody has in front of them now, and what they had an hour ago
  if (Array.isArray(x.ch)) f.ch = [int(x.ch[0], 0, n, 0), int(x.ch[1], 0, 9, 0)]; f.log = (Array.isArray(x.log) ? x.log : []).slice(0, n).filter(Array.isArray).map(a => nums(a, 5, 1e6)); f.say = p.who.includes(x.say) ? x.say : "";
  if (Array.isArray(x.im)) f.im = x.im.filter(e => Array.isArray(e) && Number.isFinite(e[0]) && typeof e[1] === "string" && e[1].length === 1).slice(-40).map(e => e.length > 2 ? [int(e[0], -99, 0, 0), e[1], int(e[2], 2, 6, 6)] : [int(e[0], -99, 0, 0), e[1]]);
  if (Array.isArray(x.ears)) f.ears = x.ears.filter(Array.isArray).slice(-3).map(a => nums(a, 10, 1e6)); // how you have played the last times (echo)
  if (x.pages && typeof x.pages === "object") { f.pages = {}; for (let i = 0; i < n; i++) if (Array.isArray(x.pages[i])) f.pages[i] = x.pages[i].filter(t => typeof t === "string").slice(0, 12).map(t => t.slice(0, 80)); } // what you have said is written down there (recall)
  if (x.mid && typeof x.mid === "object" && f.k >= p.mid) { const m = fix({ ...x.mid, mid: null }, p); if (m) f.mid = { k: m.k, t: m.t, purse: m.purse, st: m.st, sb: m.sb, log: m.log }; } return f;
}
C.also.push((x, out) => { out.pl = {}; out.go = ""; if (x.pl && typeof x.pl === "object") for (const p of LIST) { const s = x.pl[p.id] && fix(x.pl[p.id], p); if (s) out.pl[p.id] = s; } if (out.pl[x.go]) out.go = x.go; });

/* ---------- the echo ---------- */
/* Somebody plays the way you have played the last time, or the time before that (rule echo: { aziza: 1, neven: 2 }). After every evening of a stop with echo one line stays in s.ears:
   [kind of player, hands, came in, bets and raises, calls, how often somebody has bet at you after the flop, how often you let go then, your own bets after the flop, their size in hundredths of the pot all together, your score] */
const WAYS = ["rock", "station", "tag", "lag"], CLEAR = 88;
function listen(X) { const y = X.ears = X.ears || [0, 0, 0, 0]; for (const e of X.T.log) if (e.i === me && e.s) { if (e.call > 0) { y[0]++; if (e.a === "fold") y[1]++; } if (e.a === "bet") { y[2]++; y[3] += Math.min(200, Math.round(e.n / Math.max(1, e.pot) * 100)); } } }
// one line as habits of a player (play in nights.js). With few hands behind it, it stays close to what is usual. Whoever makes hardly a mistake meets somebody who thinks
function way(h) {
  const [k, , , up, call, at, gone, bets, size, score] = h, loud = k > 1, act = (up + 1) / (up + call + 2);
  return { style: WAYS[k] || "tag", mind: loud && score >= CLEAR ? 1 : 0, own: { glue: clamp(((1 - (gone + 1.6) / (at + 4)) / .6) ** 1.5, .6, 1.65), bold: clamp(act / (loud ? .64 : .36), .7, 1.4), sly: 1, big: bets > 1 ? clamp(size / bets / 60, .72, 1.28) : 1 } };
}
const echoed = (s, back) => (s.ears || [])[(s.ears || []).length - back], echoes = (s, E) => Object.fromEntries(Object.entries(E).map(([id, b]) => [id, echoed(s, b)]).filter(x => x[1]).map(([id, h]) => [id, way(h)]));

/* ---------- tonight ---------- */
// somebody nobody knows, of one kind (nobody has the name of somebody else at the table)
const KINDS = { callers: { w: { station: 1 } }, rocks: { w: { rock: 1 } }, wild: { w: { lag: 1 } }, solid: { w: { tag: 1 } }, mix: { w: { station: 1.4, rock: 1, lag: 1.2, tag: 1 }, temper: .5 }, good: { w: { tag: 2, lag: 1.4 }, temper: .3 }, minds: { w: { tag: 2, lag: 1.4 }, minds: 1, temper: .2 } };
function stranger(kind, g, taken) { for (;;) { const f = B.field(KINDS[kind] || KINDS.mix, 1, g)[0]; if (!taken.has(f.name)) { taken.add(f.name); return f; } } }
const seat = (R, id) => { const N = R.nb && R.nb[id]; return { ...Sch.come(Pe.seat(id, { known: !!C.of(R, id).k }), N), notes: N ? copy(N) : null }; };
const nameOf = (N, id) => id === YOU ? "You" : CAST[id] ? CAST[id].name : (N.foes.find(f => f.id === id) || { name: "Somebody" }).name;
// what waits for you next: the evening with everything your answer has changed, or the match
function tonight(R, id) {
  wear(R); const p = BOOK[id], s = of(R, id), match = s.k >= p.parts.length, n = match ? p.match : p.parts[s.k], o = n.c && s.ch && s.ch[0] === s.k ? n.c.o[s.ch[1]] : null, rule = { ...(n.rule || {}), ...(o && o.rule || {}) }, L = rule.guests ? visitors(R, rule.guests) : null, f = L ? ["night", L.length] : o && o.f || n.f || p.f || ["night", HANDS];
  if (L) Object.assign(rule, { even: 1, guests: L.map(g => g.id), deals: Object.fromEntries(L.map((g, k) => [k + 1, { me: g.me, run: g.run, with: { [g.id]: g.him }, who: g.id, t: g.t, x: g.x, ...(g.so ? { so: g.so } : {}), ...(g.pos ? { pos: g.pos } : {}) }])) });
  if (rule.echo) rule.play = { ...(rule.play || {}), ...echoes(s, rule.echo) };
  const g = P.seeded(Tb.mix(R.seed, LIST.indexOf(p) + 1, s.k, 17)), taken = new Set([...Object.values(CAST).map(x => x.name), "Sami"]), three = !match && shape(p).by === "three", foes = (L ? [L[0].id] : o && o.who || n.who || (match && f[0] === "duel" ? [p.who[4]] : three ? pair(p, s.k) : p.who)).map((x, i) => x[0] === "+" ? { ...stranger(x.slice(1), g, taken), id: "new" + i } : { ...seat(R, x), id: x });
  const rest = three && f[0] === "night" ? p.who.filter(x => !foes.some(y => y.id === x)) : []; // whoever does not sit with you plays at the second table
  return { id, k: s.k, match, n, chosen: o, rule, kind: f[0], f, rest: rest.length > 1 ? rest : [], foes: Nt.dress(foes.length > 2 && !rule.seats ? P.shuffle(foes, g) : foes, rule), foe: match ? p.who[4] : shape(p).by === "duel" ? p.who[s.k % 5] : foes.length === 1 && !L ? foes[0].id : "", mul: o && o.mul || n.mul || 1, must: o && o.must || n.must || (match ? { k: "spot", n: 1, t: "Win the match" } : null), aim: o && o.aim || n.aim || null, last: s.k === p.parts.length - 1 };
}
// what a chair costs where you play for a sum: the chips you sit down with, so many times as each of them is worth there
const cost = (rule, mul) => ((rule || {}).mine || (rule || {}).stack || CHIPS) * (mul || 1);
// can you give this answer? 1, 0 when it is not there for you, -1 when you cannot pay for it
function can(R, id, k) { const p = BOOK[id], s = of(R, id), n = p.parts[s.k], o = n && n.c && n.c.o[k]; if (!o || o.if && !Nt.knows(R, o.if)) return 0; if (shape(p).carry !== "purse") return 1; return s.purse + (o.purse || 0) >= cost({ ...(n.rule || {}), ...(o.rule || {}) }, o.mul || n.mul) ? 1 : -1; }
// the cheapest way into an evening of a job. Whoever has less gets it on credit
function least(p, k) { const n = p.parts[k]; if (!n) return 0; const own = cost(n.rule, n.mul), L = n.c ? n.c.o.filter(o => !o.if).map(o => cost({ ...(n.rule || {}), ...(o.rule || {}) }, o.mul || n.mul) - (o.purse || 0)) : []; return !L.length ? own : n.c.if ? Math.max(own, Math.min(...L)) : Math.min(...L); }
const asks = (R, id) => { const N = tonight(R, id); return !!N.n.c && !N.chosen && (!N.n.c.if || Nt.knows(R, N.n.c.if)); };
/* Look around before you sit down (look: 30 at a question). Every table that you can choose has played so many hands without you, for real and with the same rules as everywhere, and you see what one sees from the door. For each answer: of: how many people sit there, flop: how many of them stay in for the first 3 cards, up: in how many of 10 hands somebody raises before them, pot: the chips in the middle of a usual hand. Nobody says who plays well */
const LOOKED = new Map();
function around(R, id) {
  const p = BOOK[id], s = of(R, id), n = p.parts[s.k], look = n && n.c && n.c.look; if (!look) return null; const tag = [R.seed, id, s.k].join(); if (LOOKED.has(tag)) return LOOKED.get(tag);
  const L = n.c.o.map((o, k) => {
    const N = tonight({ ...R, pl: { ...R.pl, [id]: { ...s, ch: [s.k, k] } } }, id), r = P.seeded(Tb.mix(R.seed, LIST.indexOf(p) + 1, s.k, 31 + k)), all = N.rule.stack || CHIPS, T = C.cash(N.foes, all, r), pots = []; let seen = 0, flops = 0, up = 0; T.seats[me].stack = 0; if (N.rule.blinds) { T.sb = N.rule.blinds[0]; T.bb = N.rule.blinds[1]; }
    for (let h = 0; h < look; h++) {
      T.seats.forEach((x, i) => { if (i !== me) { x.bought += all - x.stack; x.stack = all; } }); Tb.deal(T); let raised = 0, pot = 0, on = 0;
      while (!T.over) { if (T.todo) { Tb.step(T); if (!on && T.board.length > 2) { on = 1; flops++; seen += T.seats.filter(x => !x.fold).length; } continue; } const i = T.turn, m = B.decide(T, i, r); if (!T.street && m.a === "raise") raised = 1; Tb.act(T, m.a, m.to); const a = T.seats.map(x => x.all).sort((x, y) => y - x); pot = T.dead + a.reduce((x, y) => x + y, 0) - a[0] + a[1]; }
      up += raised; pots.push(pot);
    }
    pots.sort((a, b) => a - b); return { of: N.foes.length, flop: flops ? Math.round(seen / flops * 10) / 10 : 0, up: Math.round(up / look * 10), pot: pots[look >> 1] };
  });
  LOOKED.set(tag, L); return L;
}
// what an answer changes besides the evening itself
function decide(R, id, k) { const N = tonight(R, id), s = R.pl[id], o = N.n.c && N.n.c.o[k]; if (!s || !o || N.chosen || can(R, id, k) < 1) return null; s.ch = [s.k, k]; if (o.purse) s.purse += o.purse; if (o.mk) R.mk[o.mk] = 1; if (o.un) delete R.mk[o.un]; if (o.know) C.person(R, o.know).k = 1; if (o.hints) s.ask += o.hints; if (o.coin) s.c = clamp(s.c + o.coin, 0, MOST); return o; }

// what you bring to the match, where your chips come along: each of them counts so many times there
const bring = (p, s) => clamp(Math.round((s.st ? s.st[YOU] || LOAN : s.purse) * p.times / 25) * 25, 200, 9000);

/* ---------- sitting down ---------- */
const tagOf = (id, s) => `${id}-${s.n}-${s.k}`;
function sit(R, id, o, rng) {
  rng = rng || Math.random; o = o || {}; const p = BOOK[id], s = start(R, id), N = tonight(R, id), sh = shape(p), r = N.rule, set = Nt.chair(N.foes, r), gap = set >= 0 ? set : clamp(o.chair || 0, 0, N.foes.length - 1), list = C.around(N.foes, gap), cash = N.kind === "night";
  const X = { mode: "place", place: id, part: N.k, match: N.match ? 1 : 0, fm: N.kind, tag: tagOf(id, s), hand: 0, count: 0, late: 0, cost: 0, tail: 0, slips: 0, wrong: 0, line: [], hints: p.hints === undefined ? 5 : p.hints, name: N.n.t, q: {}, used: {}, perks: [], mul: N.mul, foe: N.foe };
  const T = X.T = cash ? C.cash(list, r.stack || (p.each || CHIPS) * (r.deep || 1), rng) : C.knock(list, N.f[1], N.f[2], rng); if (!cash && N.f[3] != null) T.anteAt = N.f[3]; X.ids = [YOU, ...list.map(f => f.id)]; if (r.guests) { X.guests = r.guests; X.foe = r.guests[0]; } if (cash) X.len = N.f[1]; else T.prizes = r.boat ? Array(r.boat).fill(Math.round(100 / r.boat)) : [100]; if (r.raft) { T.prizes = Array(r.raft).fill(Math.round(100 / r.raft)); T.icm = 1; } if (p.eyes) T.eyes = p.eyes; if (s.im.length) T.seats[me].mem = copy(s.im);
  if (list.length > 1 && set < 0 && !r.masks && cash) { X.chair = C.chairs(N.foes)[gap]; const top = N.foes.reduce((a, b) => C.loud(b) > C.loud(a) ? b : a); X.loud = list[list.length - 1] === top ? 1 : list[0] === top ? -1 : 0; }
  if (N.chosen && N.n.c.look) X.worth = N.n.c.o.map((o, k) => ({ l: o.l, n: o.pays * (o.mul || N.n.mul || 1), you: o === N.chosen ? 1 : 0, s: around(R, id)[k] })); // what an evening at each of the tables is worth to somebody who decides like the coach
  Nt.begin(X, { ...N.n, at: id, k: N.k, rule: r, aim: N.aim, must: N.must }); if (X.hints != null && !X.mute) X.hints += s.ask; s.ask = 0; const put = (i, n) => { T.seats[i].stack = T.seats[i].bought = n; };
  if (p.echo && echoed(s, 1)) X.heard = WAYS[echoed(s, 1)[0]]; if (N.match && p.times) put(me, bring(p, s)); if (!N.match && cash) { if (sh.carry === "me") put(me, Math.max(20, s.purse)); const st = r.twice && s.sb || s.st; if (sh.carry === "all" && st) X.ids.forEach((x, i) => put(i, st[x] == null ? p.each || CHIPS : st[x] < POOR ? LOAN : st[x])); for (const x in r.adds || {}) { const i = X.ids.indexOf(x); if (i >= 0) put(i, T.seats[i].stack + r.adds[x]); } if (sh.carry === "purse") { X.paid = Math.min(s.purse, cost(r, N.mul)); s.purse -= X.paid; } }
  if (r.rack) { X.rack = r.rack.of.map(() => 0); X.tone = {}; X.worn = dressing(X); const L = hangs(X); puton(X, L[suits(L.map(i => r.rack.of[i]), chairNext(X)).findIndex(x => right(x[1]))], r.rack.first); } // for the first hand somebody else has chosen
  if (N.rest.length) { const W = C.cash(N.rest.map(x => ({ ...seat(R, x), id: x })), CHIPS, rng); W.seats[me].stack = 0; X.two = { T: W, ids: [YOU, ...N.rest], q: {}, n: 0 }; } return X;
}
/* One more hand at the second table, with the same players and the same rules as everywhere, only that you do not sit there. True when they are through */
function beside(X, rng) {
  const W = X.two, T = W && W.T; if (!W || W.n >= X.len || T.seats.filter(s => s.stack).length < 2) return true; W.n++; Tb.deal(T);
  while (!T.over) { if (T.todo) { Tb.step(T); continue; } const i = T.turn, m = B.decide(T, i, rng); if (!planned(T, i)) C.watch({ T, q: W.q, mode: "night" }, i, m.a, m.to); Tb.act(T, m.a, m.to); }
  T.seats.forEach(s => { if (s.pos && !s.stack) s.gone = W.n; }); B.moods(T, rng || Math.random); return false;
}
// how it stands at a table for 3, the most chips first: [id, chips won or lost]. two: at the second one
function chips(X, two) { const W = two ? X.two : X, T = W && W.T; return !W ? [] : W.ids.map((id, i) => [id, i || X.mine == null ? Nt.had(T.seats[i]) + (T.over || !T.hand ? 0 : T.seats[i].all) - T.seats[i].bought : X.mine]).filter(([id], i) => i || !two).sort((a, b) => b[1] - a[1]); }

/* ---------- a hand ---------- */
function before(X, R, rng) {
  X.hand++; if (X.guests && X.hand > 1) welcome(X, R, rng || Math.random); const T = X.T, count = (s, n) => { const all = s.stack - s.bought; s.stack = n; s.bought = n - all; }; X.read = null; X.chance = null; X.sign = null; beside(X, rng); if (X.rule.even) T.seats.forEach(s => count(s, X.rule.stack || CHIPS));
  const w = (written(X) || {}).chips; for (const x in w || {}) { const s = T.seats[x === "me" ? me : X.ids.indexOf(x)]; if (s) count(s, w[x]); } // in this hand somebody has more or less than the others
  const wk = X.rule.wake, awake = wk && X.hand === wk.from && T.seats[X.ids.indexOf(wk.who)]; if (awake) Object.assign(awake, { style: wk.style, base: wk.style, mind: wk.mind || 0, own: { ...(awake.own || { at: 10000 }), bold: 1, glue: 1, sly: 1, big: 1 } }); // from this hand on somebody plays in a way of their own
  X.deal = Nt.stage(X, rng || Math.random); T.seats.forEach(s => { s.hot = s.mood && s.mood.k === "upset" ? 1 : 0; }); delete X.so; delete X.slip; delete X.quiz;
  const d = T.seats[me].stack && written(X); if (d && d.so) X.so = d.so.split(" "); if (d && d.t) X.slip = { who: d.who || speaker(X), t: d.t };
}
// the next guest sits down across from you
function welcome(X, R, rng) {
  const id = X.guests[X.hand - 1], was = X.T, y = was.seats[me], T = X.T = C.cash([{ ...seat(R, id), id }], X.rule.stack || CHIPS, rng); Object.assign(T, { hand: was.hand, btn: was.btn, eyes: was.eyes }); Object.assign(T.seats[me], { stack: y.stack, bought: y.bought, seen: y.seen, mem: y.mem }); X.ids = [YOU, id]; X.foe = id;
}
/* Somebody asks after a hand why you have bet (nights.js, why). There are only 3 good reasons: somebody with less should pay (0), somebody with more should let go (1), or both at once: they let go now, or your card still comes (2).
   Which of them it was the coach has counted before the bet (coach.js, aims: y). Where that is not clear, nobody asks. It is the last clear bet of the hand, and with all it has to be a reason that you have not named yet */
const reason = ([won, , c, dr]) => dr > 1 && c < 2 && won > 14 && won < 56 ? 2 : c > 1 && won > 56 ? 0 : c < 2 && !dr && won < 34 ? 1 : -1;
const toOpen = (X, q) => X.rule[q] && [X.aim, X.must].find(a => a && a.k === q && !a.ok);
function wonder(X) {
  if (X.rule.rack) { const z = hooks(X); if (z) X.quiz = { ...z, h: X.hand, a: -1 }; return; }
  let a = toOpen(X, "why"), z = null; if (a) { const m = X.g.filter(m => m.y && reason(m.y) >= 0 && !(a.all && a.got >> reason(m.y) & 1)).pop(); if (m) z = { q: "why", y: m.y, r: reason(m.y), n: m.to, s: m.s }; }
  if (!z && toOpen(X, "odds")) { const m = X.g.filter(m => m.price && PRICE.some(x => fair(m.price, x))).pop(); if (m) z = { q: "odds", p: m.price, a: m.a, g: m.g, s: m.s }; }
  if (!z && toOpen(X, "lineup")) z = lineup(X); if (!z && toOpen(X, "saw")) z = seen(X); if (!z && X.rule.recall) z = witness(X); if (z) X.quiz = { ...z, h: X.hand, a: -1 };
}
/* The rack (rule rack): the 2 cards of a hand hang on a hanger, every pair only once, and before a hand you choose which of them you want to hold. You know on which chair you will sit, so it is about which hand belongs on which chair.
   of: the pairs, the best first. low: so many at the end of the list hang on the lower rail. ask: who asks, t: with which words. first: what is said to the first pair of the evening, which somebody else has chosen.
   What is said to your choice: fit: it suits the chair, rest: it suits it because everything thinner is too thin, none: it is too thin, but the best that is left, much: it is too good for the chair, poor: too thin, rag: good for nothing, but it costs nothing there. {own}: what you took, {cards}: what would have been enough. Lists, or 3 lists in one: for the chairs in front, for those at the button and for the blinds. say: these words for everything, because somebody keeps it to themselves.
   take: [id, n]: after every nth hand this person takes the best pair away, gone: with which words, saved: what is said when you take it before they can. wear: this person gets dressed from the same rack, before you, in one of the best (top) that are left. worn: with which words. Without them you have to see for yourself which hanger is empty. {n} in fit and poor: how often your cards win against that.
   for: you choose for this person, and your own cards come out of the deck. tags: instead of the cards only a few words hang there, written here in the order of of and shown by the alphabet. again: as soon as hardly anything is left, everything hangs there once more, load: with which words.
   paid: 1: a bag with the tag "Paid for" hangs there, too, and nobody may take it. [cards, id, [hands]]: in these hands this person wears it, nobody says so, and the hanger with the tag is empty. look: what is said after such a hand when you have lost next to nothing, when you have lost more, and when you have won.
   X.rack: what has become of each pair, in the order of of: 0 it hangs there, 1 you have had it, 2 somebody else. X.worn: which one somebody else wears in the next hand, -1 nobody, -2 the one with the tag */
const CHAIRS = ["UTG", "HJ", "CO", "BTN"], codeOf = c => P.codeOf(c.match(/../g)), thin = c => B.TOP[codeOf(c)], warm = (c, pos) => P.RFI[pos === "BB" ? "BTN" : pos].has(codeOf(c));
// the first chair on which a pair is good enough to come in, by the charts of the lessons: 0 for the first one to speak, 3 for the button, 4 for none of them
const chairOf = c => { const i = CHAIRS.findIndex(p => warm(c, p)); return i < 0 ? 4 : i; };
const hangs = X => X.rack.map((x, i) => x ? -1 : i).filter(i => i >= 0), byThin = w => (a, b) => thin(w.of[a]) - thin(w.of[b]), dressed = X => X.rule.rack.for ? X.ids.indexOf(X.rule.rack.for) : me, sits = (X, id) => { const s = X.T.seats[X.ids.indexOf(id)]; return !!s && s.stack > 0; };
// the chair of the next hand, for whoever you choose for
function chairNext(X) { const T = X.T, has = s => s.stack > 0 && !s.place, n = T.seats.filter(has).length, i = dressed(X); let k = 0; for (let j = Tb.after(T, T.btn, has); j !== i && k < n - 1; j = Tb.after(T, j, has)) k++; return { pos: (Tb.POS[n] || [""])[k], n }; }
/* Which of these pairs suit this chair? The one that comes in here for the first time: a better one would be good enough on an earlier chair, too. What is good for nothing goes where letting go costs nothing, so not into the blinds and not on the button.
   With 2 players it is one of the best 3. win: how often each of them wins against what somebody else is wearing, then it is one of the best 4 of those. save: the best one is gone after this hand.
   Gives back [pair, what it is there, the pair that would have been enough]. Everything but much and poor is right */
function suits(L, { pos, n, win, save }) {
  const by = L.slice().sort((a, b) => thin(a) - thin(b)); if (win) { const w = win.slice().sort((a, b) => b - a), least = w[Math.min(3, w.length - 1)], top = L[win.indexOf(w[0])]; return L.map((c, i) => [c, win[i] >= least ? "fit" : "poor", top]); }
  if (n === 2) return L.map(c => [c, by.indexOf(c) < 3 ? "fit" : "poor", by[0]]);
  const ok = L.filter(c => warm(c, pos)), last = Math.max(-1, ...ok.map(chairOf)), pick = by.filter(c => ok.includes(c) && chairOf(c) === last).pop() || by[0], blind = pos === "SB" || pos === "BB", free = !blind && pos !== "BTN";
  return L.map(c => [c, save && c === by[0] ? "saved" : ok.includes(c) ? (chairOf(c) < last ? "much" : last >= (blind ? 2 : CHAIRS.indexOf(pos)) ? "fit" : "rest") : !ok.length && c === pick ? "none" : free && chairOf(c) > 3 ? "rag" : "poor", pick]);
}
const HERE = { UTG: "the first one to speak", HJ: "the second one to speak", CO: "right before the button", BTN: "on the button", SB: "in the small blind", BB: "in the big blind" }, right = k => k !== "much" && k !== "poor";
function rack(w, z) {
  const show = c => c.match(/../g).join(" "), L = suits(z.left.map(i => w.of[i]), z), chair = z.n > 3 && z.pos === Tb.POS[z.n][3] ? HERE.UTG : HERE[z.pos], at = L => L[z.h % L.length], row = z.pos === "SB" || z.pos === "BB" ? 2 : z.pos === "UTG" || z.pos === "HJ" ? 0 : 1;
  const words = k => { const key = w.say ? "say" : w[k] ? k : "fit", L = Array.isArray(w[key][0]) ? w[key][row] : w[key], id = L === w[key] ? key : key + row; return [L[(z.tone[id] || 0) % L.length], id]; }; // every line once before one comes back
  const t = [z.look ? w.look[z.look - 1] : "", z.full && w.load ? at(w.load) : "", z.lost >= 0 ? at(w.gone).replace("{cards}", show(w.of[z.lost])) : "", z.worn >= 0 && w.worn ? at(w.worn).replace("{cards}", show(w.of[z.worn])) : "", `${w.for ? `In the next hand ${CAST[w.for].name} is` : "In the next hand you are"} ${chair}. ${at(w.t)}`];
  const order = w.of.map((c, i) => i); if (w.tags) order.sort((a, b) => w.tags[a] < w.tags[b] ? -1 : 1);
  return { who: w.ask, free: 1, cards: w.tags ? 0 : 1, t: t.filter(Boolean).join(" "), o: L.map(([c, k, pick], i) => { const [say, id] = words(k); return [w.tags ? w.tags[z.left[i]] : show(c), right(k) ? 1 : 0, say.replace("{own}", show(c)).replace("{cards}", show(pick)).replace("{n}", z.win ? out10(z.win[i]) : ""), id]; }), rack: { of: order.map(i => [i, z.left.indexOf(i)]), low: w.of.length - (w.low || 0), paid: !w.paid ? 0 : z.worn === -2 ? 2 : 1 } };
}
// somebody else gets dressed from the same rack for the next hand, before you
function dressing(X) {
  const w = X.rule.rack, p = w.paid, L = hangs(X).sort(byThin(w)).slice(0, w.top || 3); if (p && p[2] && p[2].includes(X.hand + 1) && sits(X, p[1])) return -2; if (!w.wear || !sits(X, w.wear) || hangs(X).length < 2) return -1;
  const i = L[Math.floor(Tb.rand(X.T) * L.length)]; X.rack[i] = 2; return i;
}
// after a hand: what hangs there now, on which chair you sit next, and who has been there before you
function hooks(X) {
  const w = X.rule.rack, p = w.paid, T = X.T, lost = T.result.net[me]; if (!T.seats[dressed(X)] || !T.seats[dressed(X)].stack) return null; let full = 0, gone = -1; if (w.again && hangs(X).length < (w.wear ? 3 : 2)) { X.rack = X.rack.map(() => 0); full = 1; }
  if (w.take && X.hand % w.take[1] === 0 && sits(X, w.take[0]) && hangs(X).length > 1) { gone = hangs(X).sort(byThin(w))[0]; X.rack[gone] = 2; } X.worn = dressing(X); const left = hangs(X); if (!left.length) return null;
  const his = w.worn && X.worn >= 0 ? w.of[X.worn].match(/../g) : null, r = P.seeded(Tb.mix(X.hand, X.worn + 2, 77));
  return { q: "rack", ...chairNext(X), left, lost: gone, full, worn: X.worn, tone: { ...X.tone }, ...(his ? { win: left.map(i => Math.round(P.equity(w.of[i].match(/../g), his, [], { iterations: 500, rng: r }).equity * 100)) } : {}), ...(w.take && (X.hand + 1) % w.take[1] === 0 && sits(X, w.take[0]) ? { save: 1 } : {}), ...(p && p[2] && p[2].includes(X.hand) && w.look ? { look: lost > 0 ? 3 : lost >= -3 * T.bb ? 1 : 2 } : {}) };
}
// this pair is worn in the next hand, and what is said about it (t) is told when that hand begins
function puton(X, i, t) {
  const w = X.rule.rack, two = X.worn === -2 ? { [w.paid[1]]: w.paid[0] } : X.worn >= 0 ? { [w.wear]: w.of[X.worn] } : {}; X.rack[i] = 1; if (w.for) two[w.for] = w.of[i];
  X.rule.deals = { ...(X.rule.deals || {}), [X.hand + 1]: { ...(w.for ? {} : { me: w.of[i] }), with: two, who: w.ask, t } };
}
/* What have you seen? You had let go, the others played on, and afterwards somebody asks (nights.js, saw). Only what nobody can read off the table any more: who raised first (up), how many saw the flop (many), who bet first after it (lead),
   what somebody did on a street before the last one (did), how large the first raise was (size). Everything stands in the log of the hand, which stays closed until you have answered, and the same question does not come twice in a row */
const DID = { check: "Checked", bet: "Bet", call: "Called", raise: "Raised", fold: "Let go" };
const LEARN = { up: "Whoever raises first tells you the most about their cards.", many: "The more people stay in, the better a hand has to be in the end.", lead: "Whoever bets first asks a question, and all the others have to answer it.", did: "What somebody does on one street helps you to read the next one.", size: "The size says something, too. Many people ask for more when they have more." };
function seen(X) {
  const T = X.T, L = T.log.filter(e => MOVE[e.a]), k = L.findIndex(e => e.i === me && e.a === "fold"); if (k < 0 || T.board.length < 3 || L.length - k < 4) return null;
  const r = P.seeded(Tb.mix(X.hand, L.length, (X.part || 0) + 1, 53)), N = i => T.seats[i].name, up = e => e.a === "bet" || e.a === "raise", all = T.seats.map((_, i) => i).filter(i => i && T.seats[i].pos), pre = L.filter(e => !e.s), post = L.filter(e => e.s), out = new Set(pre.filter(e => e.a === "fold").map(e => e.i)), there = all.filter(i => !out.has(i)), too = !out.has(me), first = pre.find(up), lead = post.find(up), end = L[L.length - 1].s;
  const pick = (L, n) => P.shuffle(L.slice(), r).slice(0, n), who = (i, from) => { const near = from.filter(x => x !== i), more = all.filter(x => x !== i && !near.includes(x)), w = [...pick(near, 2), ...pick(more, 2)].slice(0, 2).map(x => [N(x), 0]); return P.shuffle([[i < 0 ? "Nobody" : N(i), 1], ...w], r); }, nums = (n, o) => [[n, 1], ...pick(o, 2).map(x => [x, 0])].sort((a, b) => a[0] - b[0]).map(([x, ok]) => [String(x), ok]), Q = [];
  if (!first || first.i !== me) Q.push(["up", first ? "Who was the first to raise before the flop?" : "Who raised before the flop?", who(first ? first.i : -1, all), first ? `${N(first.i)} raised to ${first.to}.` : "Nobody did. All of them only wanted to see the flop."]);
  { const n = there.length + (too ? 1 : 0), names = [...there.map(N), ...(too ? ["you"] : [])]; Q.push(["many", `How many people saw the flop${too ? ", with you" : ""}?`, nums(n, [2, 3, 4, 5, 6].filter(x => x !== n && Math.abs(x - n) < 3 && x <= T.seats.length)).map(([t, ok]) => [`${t} people`, ok]), `It was ${n}: ${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}.`]); }
  if (!lead || lead.i !== me) Q.push(["lead", lead ? "Who was the first to bet after the flop?" : "Who bet after the flop?", who(lead ? lead.i : -1, there), lead ? `${N(lead.i)} bet ${lead.to} ${STREET[lead.s]}.` : "Nobody did. They checked to the end."]);
  { const one = []; for (let s = 1; s < end; s++) for (const i of there) { const M = post.filter(e => e.s === s && e.i === i); if (M.length === 1) one.push(M[0]); } const e = pick(one, 1)[0]; if (e) { const b = post.filter(x => x.s === e.s && L.indexOf(x) < L.indexOf(e)).some(up), like = (b ? ["call", "raise", "fold"] : ["check", "bet"]).filter(x => x !== e.a), rest = Object.keys(DID).filter(x => x !== e.a && !like.includes(x)); Q.push(["did", `What did ${N(e.i)} do ${STREET[e.s]}?`, P.shuffle([[DID[e.a], 1], ...[...pick(like, 2), ...pick(rest, 2)].slice(0, 2).map(x => [DID[x], 0])], r), `${N(e.i)} ${e.a === "check" ? "checked" : e.a === "bet" ? `bet ${e.to}` : e.a === "call" ? `called ${e.n}` : e.a === "raise" ? `raised to ${e.to}` : "let go"} ${STREET[e.s]}.`]); } }
  if (first && first.i !== me) Q.push(["size", "How large was the first raise before the flop?", nums(first.to, [first.to - 2, first.to + 2, first.to + 4, first.to - 3].filter(x => x >= 2 * T.bb && x !== first.to)).map(([t, ok]) => [`To ${t}`, ok]), `${N(first.i)} raised to ${first.to}.`]);
  const [q, t, o, say] = pick(Q.filter(x => x[2].length > 2 && x[0] !== X.sawLast), 1)[0] || []; if (!q) return null; const said = X.sawSaid = X.sawSaid || {}, more = said[q] ? "" : ` ${LEARN[q]}`; said[q] = 1; X.sawLast = q; return { q: "saw", kind: q, t, o, say: say + more };
}
const saw = (w, { t, o, say, h }) => ({ who: w.ask, t: `${w.t[(h || 0) % w.t.length]} ${t}`, o: o.map(([x, ok]) => [x, ok, say]) });
/* How often a call has to work: what it costs, out of everything that lies there afterwards. 12 chips for a pot of 24 are 12 out of 36, 1 time out of 3. Nobody asks when it lies between two of these */
const PRICE = [[1, 2], [2, 5], [1, 3], [2, 7], [1, 4], [1, 5], [1, 6], [1, 8], [1, 10], [1, 12]], fair = ([n, p], [a, b]) => Math.abs(n / (n + p) / (a / b) - 1) < .1, times = ([a, b]) => `${a} ${a === 1 ? "time" : "times"} out of ${b}`;
function odds(w, { p, a, g, s, h }) {
  const [n, pot, won] = p, c = CAST[w.count].name, off = ([a, b]) => Math.abs(n / (n + pot) / (a / b) - 1), k = PRICE.reduce((k, x, i) => fair(p, x) && (k < 0 || off(x) < off(PRICE[k])) ? i : k, -1); if (k < 0) return null; const v = PRICE[k][0] / PRICE[k][1], far = PRICE.filter(([x, y]) => x / y / v > 1.45 || x / y / v < .69), up = far.filter(([x, y]) => x / y > v), low = far.filter(([x, y]) => x / y < v), one = up[up.length - 1 - h % Math.min(2, up.length || 1)], two = low[h % Math.min(2, low.length || 1)];
  const L = [PRICE[k], ...(one && two ? [one, two] : (one ? up.slice(-2) : low.slice(0, 2)))].sort((x, y) => y[0] / y[1] - x[0] / x[1]), need = n / (n + pot) * 100, good = g !== "mistake", call = a === "call", yes = won > need + 4 && (call ? good : g !== "best"), no = won < need - 4 && (call ? g !== "best" : good);
  const say = `“${n} more makes ${n + pot}, and ${n} out of ${n + pot} is ${Math.abs(n / (n + pot) - v) < 1e-9 ? "" : "about "}${times(PRICE[k])},” says ${c}. “${won < 4 ? "You hardly ever win there" : won > 96 ? "You nearly always win there" : `You win there ${out10(won)}`}${yes ? call ? ", so it was a good price" : ", so you could have paid that" : no ? call ? ", so it was too expensive" : ", so you were right to let it go" : ""}.”`;
  return { who: w.ask, t: w.t[(h || 0) % w.t.length].replace(/\{n\}/g, n).replace(/\{p\}/g, pot).replace(/\{s\}/g, STREET[s]) + " How often do you have to win there, so that it pays?", o: L.map(x => [`About ${times(x)}`, x === PRICE[k] ? 1 : 0, say]) };
}
/* Which of 3 hands did somebody have? The hand is over, and nobody had to show anything. After every move of theirs is counted what they could still have (told.js, mind.js). One of the 3 hands is the real one, and it is only asked when it fits what they did.
   The other 2 fell out at some point: with one of them somebody like that lets go before the flop, with the other one they would have raised. The answer says where */
const two = h => { const M = mind(); return [Tb.CARD[M.A[h]], Tb.CARD[M.Z[h]]].sort((x, y) => P.rv(y) - P.rv(x)); }, mind = () => get("./mind.js", "Mind");
function lineup(X) {
  const T = X.T, res = T.result; if (!res || T.board.length < 3) return null; const M = mind(), Td = get("./told.js", "Told"), rec = Tb.record(T, me), acts = i => rec.a.map((e, k) => [e, k]).filter(([e]) => e[0] === i), street = T.log.filter(e => MOVE[e.a]).map(e => e.s);
  const L = T.seats.map((s, i) => i).filter(i => i && T.seats[i].pos && (!res.show || T.seats[i].fold) && acts(i).some(([e, k]) => street[k] && e[1] !== "f") && acts(i).some(([e]) => "cbr".includes(e[1]))); if (!L.length) return null; const bold = rec.a.filter((e, k) => street[k] && L.includes(e[0]) && "br".includes(e[1])).pop(), i = bold ? bold[0] : L.sort((a, b) => acts(b).length - acts(a).length)[0];
  const real = M.pairOf(T.seats[i].cards), at = acts(i).filter(([e]) => e[1] !== "f").map(([, k]) => k), W = at.map(k => { const Z = Tb.replay(rec, k + 1), n = Tb.replay(rec, k).board.length; if (Z.board.length > n) Z.board.length = n; const R = Td.read(Z, me, i); return { w: R.w, most: R.most, k, s: street[k], a: rec.a[k][1], n }; }), end = W[W.length - 1]; if (!end.most || end.w[real] / end.most < .25) return null;
  const mine = [M.A[real], M.Z[real]], cut = new Set([...T.board, ...T.seats[me].cards].map(c => Tb.ID[c])), out = [], G = W.map(x => x.s ? M.prep(T.board.slice(0, x.n).map(c => Tb.ID[c])).g : null), last = M.prep(T.board.map(c => Tb.ID[c])).g, dice = P.seeded(X.hand * 131 + T.log.length * 17 + mine[0]);
  for (let h = 0; h < M.N; h++) { if (cut.has(M.A[h]) || cut.has(M.Z[h]) || mine.includes(M.A[h]) || mine.includes(M.Z[h]) || end.w[h] / end.most > .03) continue; const f = W.findIndex(x => x.w[h] / (x.most || 1) < .06), was = f ? W[f - 1].w[h] / (W[f - 1].most || 1) : 1; if (f < 0 || was < .4) continue; const c = G[f] ? G[f][h] & 7 : 0, top = B.TOP[B.CODES[M.CODE[h]]], strong = G[f] ? c > 2 : top < .07; if (strong ? !"kc".includes(W[f].a) : W[f].a === "k") continue;
    // it has to be a hand of another kind than the real one, or nobody could tell
    if (G[f]) { const own = G[f][real] & 7; if (strong ? c <= own : c >= own) continue; } else { const own = B.TOP[B.CODES[M.CODE[real]]]; if (strong ? own < .12 : own > .45 || top < own + .25) continue; } out.push({ h, f, strong, v: (f ? 3 : 0) + (last[h] & 7) * .7 + (strong ? 1 : 0) + dice() * 2.5 }); }
  out.sort((a, b) => b.v - a.v); const one = out[0], free = x => ![M.A[one.h], M.Z[one.h]].some(c => c === M.A[x.h] || c === M.Z[x.h]) && M.CODE[x.h] !== M.CODE[one.h], also = one && (out.find(x => (x.f !== one.f || x.strong !== one.strong) && free(x)) || out.find(free)); if (!also) return null;
  return { q: "lineup", name: T.seats[i].name, r: 0, real: two(real), no: [one, also].map(x => [two(x.h), W[x.f].a, W[x.f].s, x.strong ? 1 : 0]), did: deeds(X, i), turn: Math.floor(dice() * 3) };
}
/* What happened before? (nights.js, recall) After every 2nd or 3rd hand somebody asks about the hand before that one, or about the one 2 hands before it. Nothing on the page tells it any more, so you have to have kept it in mind, also when you had folded.
   note keeps of a hand what can be asked about: p: who had cards, win: who got the pot, when it was only one, first: who raised first before the flop, flop: how many saw the first 3 cards, board, pot: what lay in the middle, cat: what it was won with, when it had to be shown, own: your own 2 cards */
function note(X) {
  const T = X.T, res = T.result, L = T.log, w = [...new Set(res.pots.filter(p => !p.back).flatMap(p => p.win || []))], up = L.find(e => !e.s && e.a === "raise");
  (X.past = (X.past || []).slice(-2)).push({ p: X.ids.filter((_, i) => T.seats[i].pos), win: w.length === 1 ? X.ids[w[0]] : "", first: up ? X.ids[up.i] : "", board: T.board.slice(), pot: res.pots.reduce((a, p) => a + (p.back ? 0 : p.size), 0),
    flop: T.board.length < 3 ? 0 : T.seats.filter((s, i) => s.pos && !L.some(e => e.i === i && !e.s && e.a === "fold")).length, cat: res.show && w.length === 1 && res.res[w[0]] ? P.CATS.indexOf(res.res[w[0]].cat) : -1, own: T.seats[me].cards.slice(0, 2).join(" ") });
}
/* The questions. q: the words, {b} is the hand it is about. of: the right answer out of what is known about the hand, "" when it cannot be asked. The answers are people (who), numbers, cards or kinds of hands. line: the sentence for the book */
const WON = ["a high card", "a pair", "2 pair", "3 of a kind", "a straight", "a flush", "a full house", "4 of a kind", "a straight flush"], SUIT = { s: "spades", h: "hearts", d: "diamonds", c: "clubs" }, RANK = { T: "10", J: "jack", Q: "queen", K: "king", A: "ace" }, callIt = c => `the ${RANK[c[0]] || c[0]} of ${SUIT[c[1]]}`;
const PAST = {
  win: { who: 1, q: "Who got the pot {b}?", of: r => r.win, line: x => `${x} got the pot` },
  first: { who: 1, q: "Who was the first one to raise before the flop, {b}?", of: r => r.first, line: x => `${x} raised first` },
  flop: { q: "How many people saw the first 3 cards {b}?", of: r => String(r.flop), all: r => ["0", "2", "3", "4", "5", "6"].filter(n => +n <= r.p.length), say: n => n === "0" ? "Nobody" : `${n} people`, line: n => `${n === "0" ? "Nobody" : `${n} people`} saw the first 3 cards` },
  card: { cards: 1, q: "Which card came last {b}?", of: r => r.board.length > 3 ? r.board[r.board.length - 1] : "", line: c => `The last card was ${callIt(c)}` },
  pot: { q: "How many chips lay in the middle in the end, {b}?", of: r => r.pot > 11 ? String(r.pot) : "", say: n => `${n} chips`, line: n => `${n} chips lay in the middle` },
  cat: { q: "What was the pot won with, {b}?", of: r => r.cat > 0 && r.cat < 7 ? String(r.cat) : "", all: () => ["1", "2", "3", "4", "5", "6"], say: n => `With ${WON[n]}`, line: n => `The pot was won with ${WON[n]}` },
  own: { cards: 1, q: "And what did you have yourself {b}?", of: r => r.own, line: c => `The guest had ${c.split(" ").map(callIt).join(" and ")}` }
};
function witness(X) {
  const w = X.rule.recall, L = X.past || [], dice = P.seeded(X.hand * 131 + X.T.log.length * 17 + L.length), since = X.hand - (X.recAt || 0), b = w.back || 1, r = L[L.length - 1 - b]; if (!r || since < 2 || since === 2 && dice() < .4) return null; const pick = L => L[Math.floor(dice() * L.length)], mix = L => L.map(x => [dice(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]), paid = w.pay && w.pay[0];
  for (const k of mix(w.of || Object.keys(PAST))) {
    const S = PAST[k], real = S.of(r); if (!real || k === X.recOf && dice() < .8) continue; let no;
    if (S.who) { no = mix(r.p.filter(x => x !== real)); if (paid && real !== paid && no.includes(paid)) no = [paid, ...no.filter(x => x !== paid)]; }
    else if (k === "card") no = [pick(r.board.slice(0, -1)), pick(Tb.CARD.filter(c => !r.board.includes(c) && c[0] !== real[0]))]; else if (k === "own") { const D = mix(Tb.CARD.filter(c => !real.includes(c))), pair = i => D.slice(i, i + 2).sort((x, y) => P.rv(y) - P.rv(x)).join(" "); no = [`${real.slice(0, 2)} ${D.find(c => c[0] !== real[3] && c[0] !== real[0])}`, pair(4)]; } else if (k === "pot") { const v = dice(), f = v < .33 ? [.5, .75] : v < .67 ? [.65, 1.5] : [1.4, 2]; no = f.map(x => String(Math.round(r.pot * x))); }
    else { const all = S.all(r), i = all.indexOf(real), from = Math.max(0, Math.min(all.length - 3, i - Math.floor(dice() * 3))); no = all.slice(from, from + 3).filter(x => x !== real); }
    no = no.filter(Boolean).slice(0, 2); if (no.length < 2) continue; X.recAt = X.hand; X.recOf = k; const o = [real, ...no]; return { q: "recall", k, b, r: 0, x: S.who || S.cards ? mix(o) : o.sort((x, y) => x - y), y: real };
  }
  return null;
}
const BACK = ["", "in the hand before this one", "2 hands before this one"];
// the question and its answers. {said}: the sentence that is written down, {right}: how it really was
function recall(w, { k, b, x, y, h }) {
  const S = PAST[k], name = (c, me) => S.who ? c === YOU ? me : CAST[c].name : c, line = c => S.line(S.who ? name(c, "The guest") : c), t = L => { const own = S.who && y !== YOU ? L.filter(t => !t.includes("{right}") || !t.includes(CAST[y].name)) : L, M = own.length ? own : L; return M[h % M.length].replace(/\{right\}/g, line(y)); }; // nobody talks about themselves by their name
  return { who: w.ask, t: t(w.t).replace("{q}", S.q.replace("{b}", BACK[b])), cards: S.cards, o: x.map(c => [S.who ? name(c, "I did") : S.say ? S.say(c) : c, c === y ? 1 : 0, t(c === y ? w.ok : k === "own" && w.mine || w.no).replace(/\{said\}/g, line(c)) + (w.pay && c === w.pay[0] ? " " + w.pay[2] : "")]), line: x.map(line) };
}
const MOVE = { fold: 1, check: 1, call: 1, bet: 1, raise: 1 };
// what somebody did in this hand, street by street: "Before the flop Ada calls. On the flop, Kd 7s 2c, she checks and calls 8."
function deeds(X, i) {
  const T = X.T, n = [0, 3, 4, 5], he = (CAST[X.ids[i]] || {}).he || T.seats[i].name, say = e => e.a === "fold" ? "lets go" : e.a === "check" ? "checks" : e.a === "call" ? `calls ${e.n}` : e.a === "bet" ? `bets ${e.to}` : `raises to ${e.to}`;
  return [0, 1, 2, 3].map(s => { const L = T.log.filter(e => e.i === i && e.s === s && MOVE[e.a]).map(say); return !L.length ? "" : `${s ? `${STREET[s][0].toUpperCase()}${STREET[s].slice(1)}, ${s > 1 ? `[${T.board[n[s] - 1]}]` : T.board.slice(0, 3).join(" ")}, ${he}` : `Before the flop ${T.seats[i].name}`} ${L.length > 2 ? `${L.slice(0, -1).join(", ")} and ${L[L.length - 1]}` : L.join(" and ")}.`; }).filter(Boolean).join(" ");
}
function guess(w, { name: N, real, no, did, turn, h }) {
  const st = s => s ? STREET[s] : "before the flop", why = ([, a, s, strong]) => strong ? `there would have been a ${s && a === "k" ? "bet" : "raise"} ${st(s)}` : a === "c" ? `${N} would have let go ${st(s)}` : `${N} does not ${a === "b" ? "bet" : "raise"} ${st(s)}`, [y1, y2] = no.map(why), [c1, c2] = no.map(x => x[0].join(" "));
  const say = `${N} turns the cards over: ${real.join(" ")}. ${y1 === y2 ? `With ${c1} and with ${c2} ${y1}.` : `With ${c1} ${y1}, and with ${c2} ${y2}.`}`, L = [[real, 1], [no[0][0], 0], [no[1][0], 0]], o = [0, 1, 2].map(k => L[(k + turn) % 3]);
  return { who: w.ask, t: `${w.t[(h || 0) % w.t.length].replace(/\{who\}/g, N)} ${did} Which of these was it?`, cards: 1, o: o.map(([c, ok]) => [c.join(" "), ok, say]) };
}
const STREET = ["", "on the flop", "on the turn", "on the river"], out10 = p => { const n = Math.max(1, Math.min(9, Math.round(p / 10))); return `about ${n} ${n === 1 ? "time" : "times"} out of 10`; };
function why(w, { y, r, n, s, h }) {
  const [won, go] = y, c = CAST[w.count].name, win = won < 4 ? "you hardly ever win" : won > 96 ? "you nearly always win" : `you win ${out10(won)}`, left = go < 4 ? "They hardly ever do that here" : go > 96 ? "They nearly always do that here" : `They do that ${out10(go)}`;
  const say = r === 0 ? [`“When somebody pays that, ${win},” says ${c}. “So you want to be paid.”`, `“When somebody pays that, ${win},” says ${c}. “So nobody has to let go. You want to be paid.”`] : r === 1 ? [`“When somebody pays that, ${win},” says ${c}. “So they have to let go. ${left}.”`, `“When somebody pays that, ${win},” says ${c}. “You do not want to be paid with that. They have to let go. ${left}.”`]
    : [`“They can let go now,” says ${c}. “${left}. And when they stay, ${won < 4 ? win : `you still win ${out10(won)}`}, because your card can come.”`, `“You had nothing yet, but something could still come,” says ${c}. “So it works in 2 ways. They let go, or your card comes. When they stay, ${won < 4 ? win : `you still win ${out10(won)}`}.”`];
  return { who: w.ask, t: w.t[(h || 0) % w.t.length].replace("{n}", n).replace("{s}", STREET[s]), o: ["Somebody with less should pay me", "Somebody with more should let go", "They let go, or my card still comes"].map((t, k) => [t, k === r ? 1 : 0, say[k === r ? 0 : 1]]) };
}
const written = X => (X.rule.deals || {})[X.hand] || (X.rule.fix && X.rule.fix.h === X.hand ? X.rule.fix : null), speaker = X => part(X).by || BOOK[X.place].who[4];
/* A hand can begin in the middle: so: "f r6 c f c x b12" are the moves before you take over, in the order of the table, for everybody and also for you. f folds, x checks, c calls, r6 raises to 6, b12 bets 12.
   Gives back the next of them, or null when it is over and everybody plays by themselves again. take: it is played now */
const WORD = { f: "fold", x: "check", c: "call", r: "raise", b: "raise" };
function given(X, take) {
  const T = X.T, w = X.so && X.so[0], L = w && !T.over && !T.todo ? Tb.legal(T) : null; if (!L) return take && !w ? keeps(X) : null; if (take) { X.so = X.so.slice(1); if (!X.so.length) delete X.so; } let a = WORD[w[0]], to = 0; if (a === "raise") { if (L.raise) to = Tb.fit(T, +w.slice(1)); else a = "call"; } if (a === "check" && !L.check) a = "fold"; if (a === "fold" && L.check) a = "check"; return { a, to };
}
/* Somebody plays before the flop exactly by what stands on their label (rule label): what is not on it goes away, what is on it stays, and where it costs nothing they always stay. The first one in raises, unless calling is all they do.
   After the flop they play as always. So you know what they can hold, and the coach does not */
const LISTS = {}, listed = t => LISTS[t] || (LISTS[t] = P.parseRange(t));
function keeps(X) {
  const T = X.T, w = T.over || T.todo || T.street || !(T.turn > me) ? null : (X.rule && X.rule.label || {})[X.ids[T.turn]]; if (!w) return null; const s = T.seats[T.turn], L = Tb.legal(T), pre = T.log.filter(e => !e.s), up = pre.some(e => e.a === "raise");
  if (!listed(up ? w.raised : w.keep).has(P.codeOf(s.cards))) return { a: L.check ? "check" : "fold", to: 0 }; return !up && L.raise && s.style !== "station" ? { a: "raise", to: Tb.fit(T, T.bb * (3 + pre.filter(e => e.a === "call").length)) } : { a: L.check ? "check" : "call", to: 0 };
}
const full = X => { const T = X.T; return X.fm === "night" ? X.hand >= X.len || T.seats.filter(s => s.stack).length < 2 : T.end; };
// when a hand is over: how you played it, what it changed, and whether that was all
function ended(X, R) {
  const T = X.T, H = Ms.sum(T, X.g, me), E = C.news(), know = C.knows(R, E, X), mine = T.seats[me]; E.extra = Nt.settle(X); if (H.dealt) X.count++; const f = C.seen(X, R, H, E, know, 2 / T.bb);
  if (X.rule.even) X.full = X.done = X.hand >= X.len; else if (X.fm === "night") { T.seats.forEach((s, i) => { if (s.pos && !s.stack) { s.gone = X.hand; if (i) E.left.push(i); } }); if (!mine.stack) X.broke = X.done = true; if (full(X)) X.done = X.full = true; } else { T.result.out.forEach(i => { if (i) E.left.push(i); }); if (mine.place) { X.done = true; X.full = true; } }
  const him = T.seats[X.ids.indexOf(X.foe)]; if (X.fm === "night") X.line.push([Nt.had(mine) - mine.bought, him ? Nt.had(him) - him.bought : 0]);
  const was = [X.aim, X.must].map(a => a ? [a.ok, a.q] : null); if (E.read) Nt.said(X, E.read); Nt.hand(X, H, f); const how = (a, w) => !a ? 0 : a.ok > 0 && !w[0] ? 1 : a.ok < 0 && !w[0] ? -1 : a.q > w[1] && a.n > 1 && ["win", "read", "lay", "guess"].includes(a.k) ? 2 : 0; E.aim = how(X.aim, was[0]); E.must = how(X.must, was[1]);
  const d = H.dealt && written(X); E.tell = [...(d && d.x ? [{ who: d.who || speaker(X), t: d.x }] : []), ...(part(X).ev || []).filter(e => e.h === X.hand)].map(e => ({ who: e.who, t: Nt.tell(e.t, R, X) })).filter(e => e.t);
  if (X.rule.recall && !T.result.dark) note(X); if (BOOK[X.place].echo) listen(X);
  if (!X.done) { const z = (part(X).quiz || []).findIndex(z => z.h === X.hand); if (z >= 0) X.quiz = { z, a: -1 }; else if (!bus(X) && !ring(X, E)) wonder(X); } delete X.so; X.ev = E; return E;
}
/* You are the host, and in the middle of the evening you have to decide something (calls in a part): from hand h on, or as soon as somebody has lost everything (out: 1, no more than n times). Every call comes once, and whoever is out comes first */
function ring(X, E) {
  const L = part(X).calls || [], T = X.T, was = X.rang = X.rang || [], i = E.left.find(i => i && !T.seats[i].stack && !(X.asked || []).includes(`${X.hand}:${i}`)), c = L.findIndex((c, k) => c.out ? i && was.filter(x => x === k).length < (c.n || 9) : false), k = c >= 0 ? c : L.findIndex((c, k) => !c.out && X.hand >= c.h && !was.includes(k)); if (k < 0) return false;
  was.push(k); if (L[k].out) (X.asked = X.asked || []).push(`${X.hand}:${i}`); X.quiz = { q: "call", c: k, who: L[k].out ? X.ids[i] : L[k].who, h: X.hand, a: -1, on: L[k].o.map((_, j) => j).filter(j => !L[k].o[j].give || T.seats[me].stack >= L[k].o[j].give + 20) }; return true;
}
/* The bus is here (nights.js, bus). Do you go home with it? There is no right answer that somebody tells you now, only what the rest of the evening is worth (homes) */
function bus(X) { const b = X.rule.bus, k = b ? b.at.indexOf(X.hand) : -1; if (k < 0 || !X.T.seats[me].stack) return false; X.quiz = { q: "bus", k, h: X.hand, a: -1 }; return true; }
const stopped = (r, q) => { const z = r.stops[q.k]; return { who: z.who, t: z.t, free: 1, o: [[z.go[0], 1, z.go[1]], [z.stay[0], 1, z.stay[1]]] }; };
// 2 people can be out after the same hand: then the next one is asked about as soon as the first question is answered
const more = X => !!(X.quiz && X.quiz.q === "call" && X.quiz.a >= 0 && !X.done && X.ev && ring(X, X.ev));
const HIS = { he: ["he", "him", "his"], she: ["she", "her", "her"], they: ["they", "them", "their"] };
// the words of such a call: {who}, {he}, {him}, {his} are whoever it is about. There is no right answer, only what comes of it, and you can only give away what you have (on)
function call(X) {
  const z = part(X).calls[X.quiz.c], c = CAST[X.quiz.who], [he, him, his] = HIS[c.he] || HIS.they, f = t => t.replace(/\{who\}/g, c.name).replace(/\{he\}/g, he).replace(/\{him\}/g, him).replace(/\{his\}/g, his).replace(/\{He\}/g, he[0].toUpperCase() + he.slice(1));
  return { who: z.who || X.quiz.who, t: f(z.t), free: 1, o: X.quiz.on.map(j => [f(z.o[j].l), 1, f(z.o[j].r)]) };
}
/* What the answer of a host changes at the table. give: so many of your own chips for whoever it is about (to: somebody else). box: so many new ones from the box. turn: other rules from the next hand on, like in turns. last: so many hands more or fewer. calm: somebody is not angry any more */
function host(X, o) {
  const T = X.T, y = T.seats[me], s = T.seats[X.ids.indexOf(o.to || X.quiz.who)], back = (s, n, own) => { s.stack += n; if (own) s.bought += n; delete s.gone; };
  if (o.give && s) { const n = Math.min(o.give, Math.max(0, y.stack - 20)); y.stack -= n; back(s, n); if (n && X.fm === "night") X.gift = (X.gift || 0) + n; } if (o.box && s) back(s, o.box, 1);
  if (o.turn) X.rule.turns = [...(X.rule.turns || []).filter(t => t[0] !== X.hand + 1), [X.hand + 1, o.turn]].sort((a, b) => a[0] - b[0]); if (o.last && X.len) X.len = Math.max(X.hand + 1, X.len + o.last);
  if (o.calm) { const c = T.seats[X.ids.indexOf(o.calm)]; if (c && c.mood) { c.style = c.base; c.mood = null; } }
}
// a question about the hand that is just over. The next hand waits for the answer
const ASK = { why, odds, lineup: guess, saw, recall, bus: stopped, rack }, question = X => !X.quiz ? null : X.quiz.q === "call" ? call(X) : X.quiz.q ? ASK[X.quiz.q](X.rule[X.quiz.q], X.quiz) : part(X).quiz[X.quiz.z];
function answer(X, k) { const z = question(X), o = z && z.o[k]; if (!o || X.quiz.a >= 0) return null; X.quiz.a = k; if (X.quiz.q === "call") host(X, part(X).calls[X.quiz.c].o[X.quiz.on[k]]); else if (X.quiz.q === "bus") { if (!k) { X.home = X.quiz.k; X.done = X.full = true; } } else Nt.answered(X, !!o[1], X.quiz.r, X.quiz.q); if (X.quiz.q === "rack") { X.tone[o[3]] = (X.tone[o[3]] || 0) + 1; puton(X, X.quiz.left[k], o[2]); } if (X.quiz.q === "recall") { (X.book = X.book || []).push(z.line[k]); const w = X.rule.recall.pay, i = w && X.quiz.x[k] === w[0] ? X.ids.indexOf(w[0]) : -1, n = i > 0 ? Math.min(w[1], X.T.seats[i].stack) : 0; if (n) { X.T.seats[i].stack -= n; X.T.seats[me].stack += n; } } return { ok: !!o[1], t: o[2] }; }
// you say out loud that something is not right (nights.js, stop)
function stop(X) { const k = Nt.stop(X), a = [X.aim, X.must].find(a => a && a.k === "stop"); if (k) X.slip = { who: a.who || speaker(X), t: k > 0 ? a.r : a.x, said: k }; return k; }
const part = X => X.match ? BOOK[X.place].match : BOOK[X.place].parts[X.part];
function guessed(X, R, ok, i) { const E = X.ev = X.ev || C.news(); Nt.styled(X, i, ok); return E; }
// the move of a computer player gets a grade, where clean play counts for the standings. What belongs to a scheme is done on purpose and does not count, for or against them
const planned = (T, i) => Sch.used(T).some(([j, , k]) => j === i && k === T.log.length);
function watch(X, i, a, to) { if (i !== me && !X.match && ["duel", "three"].includes(shape(BOOK[X.place]).by) && !planned(X.T, i)) C.watch({ ...X, mode: "night" }, i, a, to); }
// you are out, or have gone home, and the others play on. One hand each time, true when they are through
function onward(X, rng) {
  const T = X.T, s = T.seats[me], cash = X.fm === "night"; if (!X.away) { X.away = X.hand || 1; X.mine = s.stack - s.bought; X.have = s.stack; if (!X.full) X.early = !X.broke; if (!cash && !s.place) { s.place = Tb.left(T).length; X.gave = 1; } if (!X.full) s.stack = 0; }
  if (X.match || X.rule.even || T.end || Nt.aboard(X)) return true; if (cash) { if (X.hand >= X.len || T.seats.filter(x => x.stack).length < 2) return true; } else { const L = Tb.left(T); if (L.length < 2) { if (L[0]) L[0].place = 1; return true; } }
  X.hand++; Tb.deal(T, Nt.stage(X, rng)); while (!T.over) { if (T.todo) { Tb.step(T); continue; } const i = T.turn, m = B.decide(T, i, rng); watch(X, i, m.a, m.to); Tb.act(T, m.a, m.to); } Nt.settle(X); T.seats.forEach(x => { if (x.pos && !x.stack) x.gone = X.hand; }); B.moods(T, rng || Math.random); return false;
}

/* ---------- signs ---------- */
/* Some people give themselves away when they bet, with a bluff or with a good hand. people: sign: { on: "air" or "good", p: how often, noise: how often without a reason, did: "counted to 3", t: what everybody hears or sees }.
   Everybody knows only their own cards here, too. What is said is said to the whole table, so the coach may count with it as soon as you know the habit */
const LIGHT = .42, aggressor = T => T.log.filter(e => e.a === "bet" || e.a === "raise").pop(), rank = (T, i) => B.TOP[P.codeOf(T.seats[i].cards)];
function sign(X, i, rng) {
  const T = X.T, g = (CAST[X.ids[i]] || {}).sign, e = T.log[T.log.length - 1], r = rng || Math.random; if (!g || X.masks || !e || e.i !== i || e.a !== "bet" && e.a !== "raise") return "";
  const air = e.s ? B.bluffed(T, e) > 0 : rank(T, i) > LIGHT; if (r() >= ((g.on === "air") === air ? g.p : g.noise || 0)) return ""; X.sign = [i, e.s, X.hand]; return g.t[Math.floor(r() * g.t.length)];
}
// what a sign means for your next move: { a, to, why }, or null when there was none
function heard(X) {
  const T = X.T, L = T.turn === me && !T.over ? Tb.legal(T) : null, g = X.sign, e = aggressor(T); if (!g || !L || !L.call || !e || g[2] !== X.hand || g[0] !== e.i || g[1] !== T.street || e.s !== T.street) return null;
  const c = CAST[X.ids[g[0]]], s = c.sign, y = T.seats[me], say = `${c.name} ${s.did} before this bet.`, more = T.seats.filter((x, k) => k !== me && k !== g[0] && x.pos && !x.fold).length, own = P.best([...y.cards, ...T.board]), high = y.cards.some(x => "AKQ".includes(x[0])), pair = T.street ? own.score[0] > P.evaluate(T.board)[0] : y.cards[0][0] === y.cards[1][0];
  if (s.on === "air") { if (more > 1) return null; if (pair || high || !T.street && rank(T, me) < .5) return { a: "call", to: 0, why: `${say} That is what ${c.name} does before a bluff, so your hand is good enough to call.` }; return L.max > L.call && !y.all ? { a: "raise", to: Tb.fit(T, Math.max(L.min, T.bet * 3)), why: `${say} That is what ${c.name} does before a bluff. Your cards do not even beat a bluff, but a raise takes the pot.` } : null; }
  const strong = T.street ? own.score[0] >= 2 && pair : rank(T, me) < .06; return strong || L.call < Tb.pot(T) * .15 ? null : { a: "fold", to: 0, why: `${say} That is what ${c.name} does with a good hand, and yours is not good enough for it.` };
}
// the grade of your move in the light of it. Whoever does not know the habit yet, but has listened, makes no mistake
function trust(X, R, m, a) {
  const w = X.rule.rack, i = w && w.worn && X.worn >= 0 ? X.ids.indexOf(w.wear) : -1; if (i > 0 && !X.T.seats[i].fold) { Object.assign(m, { d: 1, o: 2, g: "ok", b: m.a, why: `You know the cards of ${CAST[w.wear].name}, and the coach does not. So nobody grades this move.` }); delete m.c; delete m.w; delete m.r; delete m.bt; return; } // what somebody took off the rack in front of you
  const h = heard(X); if (!h) return m; const same = h.a === a || h.a === "call" && a === "raise", id = X.ids[X.sign[0]], n = CAST[id].name; if (!C.of(R, id).k) { if (same && m.g === "mistake") { m.g = "ok"; m.b = m.a; delete m.c; m.why = `By the book that is too much. But you have listened to ${n}, and that can be worth more than the book.`; } return m; }
  if (same) { m.g = "best"; delete m.c; } else if (m.g === "best") m.g = "ok"; m.b = same ? m.a : h.a; m.bt = same ? 0 : h.to; m.bx = 0; m.why = h.why; return m;
}

/* ---------- the evening is over ---------- */
// back to the middle, with 1 coin more every time, so that everybody gets through some day. The people do not forget you
const coinsBack = s => Math.min(MOST, COINS + s.backs);
function back(R, id) { const p = BOOK[id], s = R.pl[id], m = s.mid, f = fresh(p); Object.assign(s, { k: 0, t: f.t, purse: f.purse, st: null, sb: null, log: [] }, m ? copy(m) : {}, { c: coinsBack(s), open: 0, say: "", ch: null, backs: s.backs + 1 }); return s; }
/* The points of an evening for 3, at both tables: 3 for the most chips, 1 for the second and 1 for playing well. The last evening counts double. With the same number of chips the one who stayed longer is ahead, and then the one who played better. Whoever goes home early is last */
function triple(X, R, s, p) {
  const D = s.k === p.parts.length - 1 ? 2 : 1, clean = p.clean || 82; return [X, X.two].filter(Boolean).map(W => {
    const L = W.ids.map((id, i) => { const y = W.T.seats[i], [n, q] = i ? W.q[i] || [0, 0] : [X.moves || 0, X.n || 0]; return { id, c: i ? Nt.had(y) - y.bought : X.mine, gone: y.gone || 99, score: n ? Math.round(q / n * 100) : 0, clean: n >= 8 && q / n * 100 >= clean - .5, early: !i && X.early ? 1 : 0 }; }).filter((x, i) => i || W === X).sort((a, b) => a.early - b.early || b.c - a.c || b.gone - a.gone || b.score - a.score);
    L.forEach((x, k) => { x.p = ([3, 1][k] || 0) * D + (x.clean ? 1 : 0); const t = s.t[x.id]; if (t) { t[0] += x.p; if (!k) t[1]++; else if (k === L.length - 1) t[2]++; if (x.clean) t[3]++; t[4] += x.c; } }); if (W === X) { const mine = L.findIndex(x => x.id === YOU); L.forEach((x, k) => { if (k !== mine && CAST[x.id]) C.person(R, x.id)[k > mine ? "a" : "z"]++; }); }
    return L.map(x => [x.id, x.c, x.p, x.score]);
  });
}
const prize = (R, s) => Math.round(ROOMS[Math.min(4, R.open)].buy * (1 + s.c / 4));
/* Gives back what the report shows: must, aim: 1 when it was done, null when there was nothing. coin: how your coins changed. back: you had none left. place, was: in the standings. mid: you are half way. win: the card is yours */
function leave(X, R, rng) {
  if (X.rep) return X.rep; rng = rng || Math.random; const p = BOOK[X.place], s = R.pl[X.place], T = X.T, sh = shape(p), S = { mode: "place", place: p.id, part: X.part, match: X.match, n: s.n, hands: X.count }, by = X.match ? "" : sh.by;
  if (!T.plain) s.im = C.recall(T).slice(-40); T.seats.forEach(x => { if (!x.who || !CAST[x.who] || !(x.out || x.book || x.plot) || X.rule.fresh && (X.rule.play || {})[x.who]) return; const k = R.nb[x.who] = copy(Sch.keep(x)); if (X.rule.mate && k.out) delete k.out.pair; });
  for (let i = 0; i < 400 && !onward(X, rng); i++); const y = T.seats[me], N = { net: X.mine, have: X.have, place: X.gave ? 0 : y.place, made: X.moves || 0, score: X.moves ? X.n / X.moves * 100 : 0, late: X.late, cost: X.cost, full: !!X.full && !X.early };
  S.net = N.net; S.score = X.moves ? Math.round(N.score) : 0; S.spot = X.fm === "night" ? 0 : y.place; S.early = X.early ? 1 : 0; S.must = X.must ? Nt.end(X, N, X.must) : null; S.aim = X.aim ? Nt.end(X, N) : null; s.n++; s.told = Math.max(s.told, X.part + 1); const n = part(X); let pts = 0;
  S.later = (n.ev || []).filter(e => e.h > (X.away && !X.full ? X.away : X.hand)).map(e => ({ who: e.who, t: Nt.tell(e.t, R) })).filter(e => e.t);
  if (X.match) {
    s.tries++; if (S.must) { S.win = 1; const new1 = p.card ? !(R.cards[p.card[0]] > 0) : !s.won; s.won = s.won || R.d; if (p.final) S.fin = 1; else if (new1) { if (p.card) { S.card = p.card[0]; R.cards[S.card] = R.d; } else S.chair = 1; s.prize = S.prize = prize(R, s); R.m += S.prize; R.top = Math.max(R.top, C.total(R)); } s.over = 1; return X.rep = S; }
    S.w = 0; lose(R, p.id, S); return X.rep = S;
  }
  // the last name that somebody has called you (nick in nights.js) stays with you, so the texts can come back to it: {nicklag?...}, {nicktag?...}, {nickstation?...}, {nickrock?...}
  // how you have played tonight is what somebody plays the next time, and the texts know it, too: {echolag?...}, {echotag?...}, {echostation?...}, {echorock?...}
  if (p.echo) { const w = Nt.lately(X), k = WAYS.indexOf(Nt.manner(X)); s.ears = [...(s.ears || []), [k, w.n, w.v, w.up, w.call, ...(X.ears || [0, 0, 0, 0]), S.score]].slice(-3); WAYS.forEach(x => { delete R.mk["echo" + x]; }); R.mk["echo" + WAYS[k]] = 1; }
  if (X.book) (s.pages = s.pages || {})[X.part] = S.page = X.book.slice(); // what you have said is in the book now, and there it stays
  if (X.rule.nick) { ["lag", "tag", "station", "rock"].forEach(k => { delete R.mk["nick" + k]; }); R.mk["nick" + (X.nick && X.nick.length ? X.nick[X.nick.length - 1][1] : Nt.manner(X))] = 1; }
  if (by) S.was = C.place({ t: s.t });
  if (by === "duel") { const sn = { who: p.who, k: s.k, len: p.parts.length, t: s.t, res: [] }, r = C.count(X, R, sn, p.clean || 82); Object.assign(S, { foe: r.foe, w: r.w, res: r.res, double: r.double }); pts = S.pts = sn.res[0][3]; }
  if (by === "three") { for (let i = 0; i < 400 && !beside(X, rng); i++); S.tables = triple(X, R, s, p); S.spot = S.tables[0].findIndex(x => x[0] === YOU) + 1; pts = S.pts = S.tables[0][S.spot - 1][2]; S.double = s.k === p.parts.length - 1 ? 1 : 0; }
  if (by === "cup") { const L = X.ids.map((id, i) => [id, T.seats[i].place || 1]); S.places = L; L.forEach(([id, k]) => { const t = s.t[id]; if (!t) return; t[0] += POINTS[k - 1] || 0; if (k === 1) t[1]++; else t[2]++; t[4] += 7 - k; }); pts = S.pts = X.gave ? 0 : POINTS[y.place - 1] || 0; }
  if (by) S.place = C.place({ t: s.t }); if (sh.carry === "me") { S.purse = s.purse = X.have; } if (sh.carry === "purse") { const got = X.rule.even ? Math.max(0, (X.paid || 0) + X.mine * X.mul) : X.have * X.mul; s.purse += got; S.earned = got - (X.paid || 0); S.purse = s.purse; } if (sh.carry === "all") { s.sb = s.st; s.st = { ...(s.st || {}), ...Object.fromEntries(X.ids.map((id, i) => [id, i ? Nt.had(T.seats[i]) : X.have]).filter(([id]) => id === YOU || p.who.includes(id))) }; }
  s.log[s.k] = [S.must == null ? -1 : S.must, S.aim || 0, S.net, S.score, by === "cup" ? S.spot : pts]; if (S.aim) { s.did |= 1 << X.part; s.c = Math.min(MOST, s.c + 1); S.got = 1; } s.k++; s.ch = null;
  // out of chips where they are carried along: somebody lends you a few, and that costs a coin like everything else that goes wrong
  const poor = sh.carry === "me" && s.purse < (p.purse || CHIPS) / 2 && S.must !== 0 || sh.carry === "purse" && s.purse < least(p, s.k) || sh.carry === "all" && s.st[YOU] < POOR && S.must !== 0; const out = by === "cup" && (X.gave || y.place === T.seats.length) || (by === "duel" || by === "three") && X.broke; S.out = out ? 1 : 0; if (S.must === 0 || poor || out) lose(R, p.id, S); if (!S.back) { if (sh.carry === "me" && s.purse < (p.purse || CHIPS) / 2) { s.purse = S.purse = p.lend || Math.round((p.purse || CHIPS) * .75); S.lent = 1; } if (sh.carry === "purse" && s.purse < least(p, s.k)) { s.purse = S.purse = least(p, s.k); S.lent = 1; } if (sh.carry === "all" && s.st[YOU] < POOR) { s.st[YOU] = S.purse = LOAN; S.lent = 1; } }
  if (s.k === p.mid && !s.mid && !S.back) { s.mid = copy({ k: s.k, t: s.t, purse: s.purse, st: s.st, sb: s.sb || null, log: s.log }); S.mid = 1; } if (s.k >= p.parts.length && !S.back) { S.end = 1; const g = gate(R, p.id); if (g && !g.who && !g.cost) s.open = 1; } return X.rep = S;
}
// something went wrong. The last coin is still a coin: only without one you go back
function lose(R, id, S) { const s = R.pl[id]; if (s.c > 0) { s.c--; S.coin = -1; } else { back(R, id); S.back = 1; } }

/* ---------- before the match ---------- */
/* All evenings are over. What is in the way? cost: how many coins it costs you to play for the card all the same. place: your place in the standings. short: what is missing of the sum. who: you have to say who it is */
function gate(R, id) {
  const p = BOOK[id], s = of(R, id), sh = shape(p); if (s.k < p.parts.length || s.open) return null; if (sh.by) { const k = C.place({ t: s.t }); return { place: k, cost: STEP * Math.max(0, k - (p.top || 1)) }; }
  if (p.shape === "job") { const x = Math.max(0, p.need - s.purse); return { short: x, cost: Math.ceil(x / p.step) }; } if (p.shape === "mystery") return { who: 1, cost: 0 }; return { cost: 0 };
}
// you pay for what is missing, or go back. who: the one you name. Gives back { open } or { back }, and for a wrong name { wrong }
function pass(R, id, who) {
  const g = gate(R, id), p = BOOK[id], s = R.pl[id]; if (!g || !s) return null; if (g.who) { if (!p.who.includes(who)) return null; s.say = who; if (who !== p.liar) { const S = {}; lose(R, id, S); return { wrong: who, back: !!S.back }; } s.open = 1; return { open: 1 }; }
  if (g.cost > s.c) { back(R, id); return { back: 1 }; } s.c -= g.cost; s.open = 1; return { open: 1, cost: g.cost };
}
// can the match be played?
const ready = (R, id) => { const s = of(R, id); return s.k >= BOOK[id].parts.length && !!s.open; };
/* What a coin buys. ask: 3 more questions to the coach in the next evening. know: somebody tells you the habit of one of the five */
function buy(R, id, what, who) { const s = R.pl[id]; if (!s || s.c < 1) return false; if (what === "ask") { if (tonight(R, id).rule.mute) return false; s.ask += 3; } else if (what === "know" && BOOK[id].who.includes(who) && !C.of(R, who).k) C.person(R, who).k = 1; else return false; s.c--; return true; }
// once more from the beginning, for the fun of it. The card stays with you
function again(R, id) { const s = R.pl[id], f = fresh(BOOK[id]); R.pl[id] = { ...f, did: s.did, told: s.told, won: s.won, prize: s.prize, im: s.im, n: s.n, tries: s.tries, backs: s.backs }; return R.pl[id]; }
const clues = (R, id) => { const p = BOOK[id], s = of(R, id); return s.log.map((l, k) => p.parts[k].clue ? { k, good: l[1] || l[0] > 0 ? 1 : 0, t: p.parts[k].clue[l[1] || l[0] > 0 ? 0 : 1] } : null).filter(Boolean); };

const Places = { DOOR, around, ranks, was, coming, visitors, print, wear, seat, unit, pair, chips, beside, COINS, MOST, STEP, HANDS, POINTS, SHAPES, BOOK, LIST, KINDS, add, shape, how, open, cardsOf, fresh, of, start, fix, tonight, asks, decide, can, cost, least, given, question, why, reason, odds, lineup, suits, chairNext, hangs, PAST, WAYS, echoed, way, answer, more, stop, written, nameOf, tagOf, sit, before, ended, guessed, watch, onward, sign, heard, trust, leave, back, gate, pass, ready, buy, again, clues, part, prize, bring, coins: coinsBack };
if (node) module.exports = Places; else root.Places = Places;
})(typeof self !== "undefined" ? self : this);
