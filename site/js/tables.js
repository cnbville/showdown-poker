/* The full table on the page: five tables that somebody wins, the tournaments of circuit.js, the weekly challenge and the difficult hands of trainer.js, with a coach, reads on the players,
   a report after the session and a replay of every hand. The rules are in table.js, the players in bots.js, the advice in coach.js. */
(function () {
"use strict";
const { slideTo, $, $$, esc, noun, plural, icon, say, toast, gradePill, capital } = window.UI, P = window.Poker, Tb = window.Table, B = window.Bots, Co = window.Coach, O = window.Oval, Si = window.Sight, Talk = window.Talk, St = window.Store, Hd = window.Hard, Oc = window.OmahaCoach;
const KEY = "showdown-table", read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
// win: nobody gets new chips, whoever has none left leaves, the blinds double each time, and the last one wins. eyes: how closely they look at what you show (circuit.js)
const GAMES = {
  home: { title: "Home game", sub: "Friends who love to call", text: "Most of them call with almost anything, and one of them loves to bet. The best place to start.", win: true, eyes: .4, color: "#0e6b45", color2: "#a71930", art: ["Ks", "Kd"] },
  mixed: { title: "Mixed table", sub: "All four kinds of player", text: "Callers, waiters, gamblers and solid players. Find out who is who.", win: true, eyes: .7, color: "#1f4fbf", color2: "#0e6b45", art: ["Qh", "Js"] },
  tough: { title: "Tough table", sub: "Players who raise and bluff", text: "Everybody here fights for the pot, and three of them are thinkers: they work out what you can hold. For when the other tables feel easy.", win: true, color: "#7a1f5c", color2: "#1f3a8a", art: ["Ac", "5c"] },
  wild: { title: "Mystery table", sub: "A new mix every game", text: "One game five careful players, the next five who bet everything. Many of them change how they play while you watch.", win: true, color: "#155e75", color2: "#7c2d12", art: ["7d", "2c"] },
  night: { title: "Tonight's table", get sub() { return `Tonight: ${window.Circuit.tonight().name}`; }, get text() { return window.Circuit.tonight().line; }, win: true, color: "#5b21b6", color2: "#0e6b45", art: ["Js", "Jh"] },
  sng: { title: "Tournament", sub: "12 to choose from, and a new special every day", text: "Each of them has other players, other stacks and other prizes.", color: "#8a6a12", color2: "#a71930", art: ["As", "Ah"] },
  week: { title: "Weekly challenge", sub: "Ten hands, the same for everyone", text: "You and your friends get the same cards against the same players. The best decisions win.", color: "#a71930", color2: "#1f4fbf", art: ["Td", "9d"] }
};
GAMES.omaha = { title: "Omaha", sub: "4 cards each, and bets up to the pot", text: "Everybody gets 4 cards and uses exactly 2 of them.", win: true, eyes: .7, color: "#8a3b12", color2: "#1f4fbf", art: ["As", "Ks", "Qh", "Jh"] };
GAMES.climb = { title: "The climb", sub: "A year of poker", color: "#8a3b12", color2: "#0e6b45", art: ["Kh", "Qh"] };
GAMES.hard = { title: "Difficult hands", sub: "Eleven situations that cost the most chips", color: "#1e4d7a", color2: "#7a1f5c", art: ["Qs", "Qd"] };
GAMES.career = { title: "Career", sub: "Six rooms and people who know you", color: "#0e6b45", color2: "#a71930", art: ["As", "Kh"] };
GAMES.place = { title: "The journey", sub: "A place for every card", color: "#2f5a6b", color2: "#8a5a2a", art: ["3c", "9c"] };
GAMES.tape = { title: "Wanda's tapes", sub: "60 recorded evenings, and your chair in each of them", color: "#23306b", color2: "#7c2d12", art: ["Qs", "9d"] };
GAMES.lake = { title: "The table by the lake", sub: "The end of the last week", color: "#1c2a52", color2: "#0e6b45", art: ["6c", "5c"] };
GAMES.envelope = { title: "The envelope", sub: "A secret plan, and a table that guesses it", color: "#5a2f14", color2: "#1c2f52", art: ["9s", "4d"] };
GAMES.shake = { title: "The Handshake", sub: "The last table, after nobody could agree about the money", color: "#173a55", color2: "#6b1a2a", art: ["Ah", "Kd"] };
GAMES.sketch = { title: "The Sketchbook", sub: "People who give something away with their hands", color: "#5a4632", color2: "#2c3a42", art: ["Qc", "Qs"] };
GAMES.train = { title: "The night train", sub: "Six stops, other rules every time", color: "#23306b", color2: "#7c2d12", art: ["Jd", "8d"] };
GAMES.big = { title: "The big tournament", sub: "18, 60 or 120 people at many tables", color: "#1f4a7a", color2: "#8a6a12", art: ["Ad", "Kc"] };
GAMES.live = { title: "Table with friends", sub: "Everyone on their own screen, live", color: "#0f766e", color2: "#1f3a5f", art: ["Jh", "Jc"] };
const WEEK_HANDS = 10, START = 200, me = 0, signed = n => (n > 0 ? "+" : n < 0 ? "\u2212" : "") + Math.abs(n).toLocaleString("en-US"), half = n => Math.round(n * 2) / 2;
const PILL = { best: ["good", "Great move"], ok: ["gold", "Fine, there is better"], mistake: ["miss", "Think again"] }, DARK = "In the dark";
// a move that is no mistake is called fine only as long as it gives away less than one big blind
const named = m => m.d ? DARK : m.g === "ok" && m.c >= 1 ? "There is better" : PILL[m.g][1], pill = m => `<span class="st-pill ${PILL[m.g][0]}">${named(m)}</span>`;
let set = { coach: "each", fast: false, hide: false, ...(read(KEY + "-set") || {}) }, X = null, root = null, timer = 0, hint = null, skip = false, fresh = new Set(), byKey = false;
/* The tables of the career (street.js), of the night train (station.js), of the journey (journey.js) and of the tapes (wanda.js) belong to somebody else: who sits there, what counts and what comes after it is decided there. This page deals, draws and asks.
   Such an owner has: begin(opt) gives the fields of a new table, same(x) is this the table that is running, before(x) and dealt(x) around the deal, dice(x), watch(x, i, a, to) before somebody moves, blind(x) are your own cards hidden from you, ended(x) when a hand is over, and what is written where: back, head, top, side, news, text, note, last, rule */
const OWN = { career: () => window.Street.table, train: () => window.Station.table, place: () => window.Journey.table, tape: () => window.Wanda.table, sol: () => window.SolGame.table, lake: () => window.Esplanade.lake, envelope: () => window.Kitchen.table, big: () => window.Big.table, shake: () => window.Purse.table, sketch: () => window.Pencil.table }, own = () => X && OWN[X.kind] ? OWN[X.kind]() : null, coach = () => X.mute && !X.rep ? "off" : set.coach;
// a table where you do not see your own cards, as long as you have not felt them (nights.js, dark)
const unseen = () => !!(own() && own().blind && own().blind(X)), NOCARDS = "You do not know your cards";
const placeOf = kind => kind === "climb" || kind === "hard" || OWN[kind] ? `${KEY}-${kind}` : KEY, save = () => keep(placeOf(X.kind), X), bare = () => !!(own() && own().bare), secret = () => (set.hide || X.mask) && X.kind !== "week" && !hard() && !bare(), known = () => !secret();
// the cards of the others (sight.js): they open only when the hand is over, so every decision counts. shut: somebody asks what one of them had, so they stay closed until you have answered. bare: everybody turns them over after every hand, that is the rule at this table, and how they play is no secret there
const idle = () => X.T.over || X.T.seats[me].fold, shut = () => !!(own() && own().shut && own().shut(X)), sees = () => (bare() ? X.T.over : Si.open(false, X.T.over)) && !shut();

/* ---------- the week of the challenge ---------- */
// ISO week, so that it changes on Monday: { key: "2026-52", n: 52, seed }
function weekOf(d) { d = d || new Date(); const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7)); const y = t.getUTCFullYear(), n = Math.ceil(((t - Date.UTC(y, 0, 1)) / 864e5 + 1) / 7); return { key: `${y}-${String(n).padStart(2, "0")}`, n, seed: Tb.mix(y, n, 7919) }; }

/* ---------- a session ---------- */
function begin(kind, opt) {
  // the weekly challenge and the climb have fixed players. Everywhere else they are drawn anew, with a temper and sometimes a second style
  opt = opt || {}; if (OWN[kind]) { const x = OWN[kind]().begin(opt); if (!x) return false; X = { v: 2, kind, at: Date.now(), hands: [], g: [], net: 0, n: 0, p: 0, moves: 0, guessed: {}, ...x }; window.Case.cast(X); deal(); return true; }
  const wk = weekOf(), rng = kind === "week" ? P.seeded(wk.seed) : Math.random, C = window.Circuit, stop = kind === "sng" ? opt.special ? C.today() : C.at(opt.stop) : null;
  const foes = kind === "week" ? B.lineup("mixed", 5, rng) : kind === "climb" ? B.lineup(opt.foes, 5, rng) : B.field(stop ? stop.field : kind === "night" ? C.tonight().field : kind === "omaha" ? "mixed" : kind, stop ? stop.seats - 1 : 5, rng), seats = [{ name: "You", you: true }, ...foes];
  X = { v: 2, kind, at: Date.now(), hands: [], g: [], net: 0, n: 0, p: 0, moves: 0, guessed: {}, T: stop ? Tb.create({ kind: "sng", stack: stop.stack, per: stop.per, seats }) : Tb.create({ ...(kind === "omaha" ? { game: "omaha" } : {}), kind: "cash", stack: START, sb: 1, bb: 2, ko: kind !== "week", up: GAMES[kind].win ? 1 : 0, seats, btn: kind === "week" ? 5 : undefined, seed: kind === "week" ? wk.seed : undefined }) }; if (kind === "week") X.T.plain = true;
  X.T.seats.forEach((s, i) => { const f = seats[i]; if (f.base) Object.assign(s, { base: f.base, temper: f.temper, gear: f.gear, shift: f.shift, adapt: f.adapt, own: f.own, mood: null, ...(f.mind && !X.T.game ? { mind: 1 } : {}) }); }); // the thinkers know only the game with 2 cards
  const eyes = stop ? stop.eyes : GAMES[kind].eyes; if (eyes) X.T.eyes = eyes;
  // the twists of a level: a special of one day, an ante from the start, a price on every head, styles that stay secret
  if (stop) { X.stop = stop.i; X.name = stop.name; X.T.prizes = stop.prizes.slice(); if (stop.ante != null) X.T.anteAt = stop.ante; if (stop.special) { X.special = true; X.day = stop.day; } if (stop.bounty) X.bounty = 0; if (stop.mask) X.mask = true; }
  if (kind === "night") { X.name = C.tonight().name; X.theme = C.day().key; }
  if (kind === "week") X.week = wk.key; if (kind === "climb") Object.assign(X, { tag: opt.tag, name: opt.name, blinds: opt.blinds, dollar: opt.bb, goal: opt.goal }); if (!X.T.game) window.Case.cast(X); deal();
}
function deal() {
  const h = own(); if (h) h.before(X); const T = X.T; X.g = []; X.fin = false; X.fair = null; X.moods = []; X.talk = X.quote = null; hint = null; skip = false; window.Mentor.deal(X);
  // the challenge is the same for everybody, so all start every hand with the same chips. At the other tables nobody gets new ones
  if (X.kind === "week") { T.r = Tb.mix(weekSeed(), T.hand + 1); T.seats.forEach(s => { s.stack = START; }); }
  // a game that was begun before that rule: everybody is filled up one last time
  else if (T.kind === "cash" && !T.ko && !h) { T.seats.forEach((s, i) => Tb.topUp(T, i, START)); T.ko = true; T.up = GAMES[X.kind].win ? T.sb : 0; }
  Tb.deal(T, h && X.deal || undefined); delete X.deal; if (h) h.dealt(X); aloud(X.talk = window.Schemes.said(T), .7); fresh = new Set(T.seats[me].cards); fresh.add("back"); save();
}
/* Difficult hands (hard.js): every hand is a table of its own, and you sit down in the middle of it. trainer.js looks for the next one while you play.
   x: { id: the situation, T: the table at your turn }, same: the situation of the hand before once more, with other cards for the others */
const hard = () => X && X.kind === "hard", number = () => hard() ? X.no : own() ? X.hand : X.T.hand;
function enter(x, same) {
  Object.assign(X, { id: x.id, T: x.T, first: same ? X.first : JSON.stringify(x.T), no: X.no + 1, same: !!same, g: [], fin: false, fair: null, moods: [], talk: null, quote: null, bl: {}, told: x.T.log.length }); hint = null; skip = false; fresh = new Set(x.T.seats[me].cards); save();
}
const weekSeed = () => { const [y, n] = X.week.split("-").map(Number); return Tb.mix(y, n, 7919); };
// in the challenge the players answer the same moves in the same way for everyone
const dice = T => X.kind === "week" ? P.seeded(Tb.mix(weekSeed(), T.hand, T.log.length, T.turn, 31)) : own() ? own().dice(X, T) : undefined;
// moves that are written beforehand, where a hand begins in the middle (places.js, given)
const forced = take => own() && own().given ? own().given(X, take) : null;
function bot() { const T = X.T, i = T.turn, h = own(), m = forced(true) || ahead(T) || B.decide(T, i, dice(T)); delete X.next; if (h) h.watch(X, i, m.a, m.to); Tb.act(T, m.a, m.to); Si.note(X.bl = X.bl || {}, T); weigh(); const t = h && h.sign ? h.sign(X, i) : ""; X.talk = skip || i === me || X.kind === "week" || X.kind === "sol" || hard() ? null : t ? { i, k: T.log.length, ...(t.t ? t : { t }) } : window.Schemes.said(T) || Talk.move(T, me, X.said = X.said || []); aloud(X.talk); }
// a new card, or your own move: somebody who still has to speak can already give something away (schemes.js, reach)
function hush() { const t = X.kind === "week" || hard() || X.T.over ? null : window.Schemes.said(X.T); if (t) aloud(X.talk = t); }
// in the Mac app it is also heard, from where they sit (speak.js). It takes nobody's time: the game goes on
function aloud(w, wait) { if (w && !skip) window.Speak.seat(X.T.seats[w.i], w.t, { wait, x: window.Feel.where(w.i) }); }
// Somebody gives something away with the time they take (schemes.js, clock), so they decide before the wait, and the move is kept until then. how: how long they take, or 0
const ahead = T => X.next && X.next.k === T.log.length && X.next.h === T.hand ? X.next.m : null;
function pause(T) {
  if (forced()) return set.fast ? 300 : 900;
  if (!(T.seats[T.turn].ploys || {}).clock) return 0; if (!ahead(T)) X.next = { k: T.log.length, h: T.hand, m: B.decide(T, T.turn, dice(T)) };
  const c = window.Schemes.signs(T).find(x => x.i === T.turn && x.k === T.log.length && x.id === "clock"); return !c ? 0 : c.v === "slow" ? set.fast ? 1300 : 3300 : 90;
}
// the betting is over and cards are still to come: what your share of the pot is worth now (skill.js)
function weigh() { const T = X.T; if (own()) window.Perks.face(X); if (T.kind === "cash" && X.fair == null && window.Skill.now(T, me)) X.fair = window.Skill.fair(T, me); }
const count = T => T.log.filter(e => e.i >= 0 && !["sb", "bb", "ante", "bomb"].includes(e.a)).length;

/* What stands behind a decision, kept with it: w: every move with what it gives away [move, size, big blinds, the coach's one, all-in], r: after the flop, what each of the others could hold [seat, shares of the five groups of hands] */
const round = (x, n) => Math.round(x * n) / n, priced = (T, to, i, k) => (T.game ? Oc.worth(T, i, to, k) : Hd.worth(T, null, to, k, i)).map(x => [x.a, x.to, round(x.c, 10), x.best ? 1 : 0, ...(x.all ? [1] : [])]);
function deep(T, to) { try { const w = priced(T, to, me, known()); return { ...(w.length ? { w } : {}), ...(T.street ? { r: (T.game ? Oc.could(T, me) : Hd.holds(T, known()).map(x => [x.i, ...x.p])).map(([i, ...p]) => [i, ...p.map(x => round(x, 100))]) } : {}) }; } catch (e) { return {}; } }
function play(a, to) {
  const T = X.T, L = Tb.legal(T); if (!L || T.turn !== me) return; const m = { k: count(T), p: Tb.pot(T) / T.bb, h: hint ? 1 : 0, sec: X.since ? Math.min(99, Math.round((Date.now() - X.since) / 100) / 10) : 0, ...Co.judge(T, me, a, to, known()), ...deep(T, a === "raise" ? to : 0) }; if (own() && own().trust) own().trust(X, m, a);
  X.g.push(m); if (!hint && !T.game && !unseen()) window.MyCharts.played(T, me, a); hint = null; fresh = new Set();
  Tb.act(T, a, to); hush(); weigh(); save(); if (T.seats[me].fold) skip = false; drawTable(); drawDock(); drawSide(); if (coach() === "each") { say(`${named(m)}.${Co.better(m, T.bb)}${gave(m)} ${m.why}`); if (X.kind !== "week") hear(); } tick();
}
// somebody gets up in the middle of a hand: the cards are thrown away, and the others play it to its end
function finish() { const T = X.T; clearTimeout(timer); skip = true; delete X.so; while (!T.over) { if (T.todo) Tb.step(T); else if (T.turn === me) Tb.act(T, "fold", 0); else bot(); } ended(); }
// one step at a time: the others think, cards are dealt, then it is your turn or the hand is over
function tick() {
  clearTimeout(timer); if (!X || !root || !root.isConnected || window.Tour.on) return; const T = X.T;
  if (T.over) return ended(); if (!T.todo && T.turn === me && !forced()) return yourTurn();
  const away = T.seats[me].fold, heard = talking() ? set.fast ? 700 : 1500 : 0, wait = Math.max(heard, away ? set.fast ? 90 : 220 + 160 * Math.random() : T.todo ? T.todo === "end" ? 420 : T.face ? 1000 : 520 : pause(T) || (set.fast ? 240 : Talk.think(T)));
  timer = setTimeout(() => { if (!root || !root.isConnected) return; fresh = new Set(); if (T.todo) { const n = T.board.length; Tb.step(T); fresh = new Set(T.board.slice(n)); hush(); } else bot(); drawTable(); drawSeen(); drawLog(); drawWait(); tick(); }, wait);
}
// somebody says something: it stays in the air until the next move
const talking = () => X.talk && !X.T.over && !X.T.face && X.talk.k === X.T.log.length ? X.talk : null;
// the others wait while somebody is shown around
const around = () => { clearTimeout(timer); window.Tour.start(window.Tour.table(X.T, me), tick); };
/* A night with a clock (nights.js): so many seconds for each move, and when they are over you check or fold. The time stands still while the page is hidden, a window is open or somebody is shown around */
let watch = 0;
function clock() {
  clearInterval(watch); const T = X.T, key = `${X.hand}:${T.log.length}`; if (!own() || !X.clock || X.rep) return; if (X.leftAt !== key) { X.left = X.clock; X.leftAt = key; }
  const show = () => { const b = root && $("#tb-clock", root); if (b) { b.style.setProperty("--left", Math.max(0, X.left / X.clock)); b.classList.toggle("low", X.left <= 5); $("b", b).textContent = Math.ceil(Math.max(0, X.left)); } };
  show(); watch = setInterval(() => { if (!root || !root.isConnected || !X || X.T !== T || T.over || T.turn !== me || X.leftAt !== key) return clearInterval(watch); if (document.hidden || window.Tour.on || $("dialog[open]")) return; X.left -= .25; show(); if (X.left <= 0) { clearInterval(watch); const L = Tb.legal(T); toast(L.check ? "Time is up. You check." : "Time is up. You fold."); play(L.check ? "check" : "fold", 0); } }, 250);
}
function yourTurn() {
  const T = X.T, L = Tb.legal(T); X.since = Date.now(); save(); drawTable(); drawDock(); drawSide(); clock();
  const made = unseen() ? "" : O.inWords(T.seats[me].cards, T.board), foes = T.log.slice(X.told || 0).filter(e => e.i !== me && e.i >= 0).map(e => `${T.seats[e.i].name} ${O.word(e, T.bb, true)}`); X.told = T.log.length;
  if (hard() && !X.g.length) say(`${spot().name}. ${sofar(T)}`);
  const w = talking(); say(`${foes.length ? foes.join(". ") + ". " : ""}${w ? `${window.Case.spoken(T.seats[w.i].name, w.t)} ` : ""}Your move. ${made ? `You have ${made}` : NOCARDS}. ${L.check ? "You can check." : `${Co.chips(L.call, T.bb)} to call.`}`);
  if (T.game) setTimeout(() => { if (X && X.T === T && T.turn === me && !T.over && root && root.isConnected) Oc.think(T, me); }, 400); // the coach already works while you think, so that nothing waits after your move
}
function ended() {
  const T = X.T, now = !X.fin && !skip; if (!X.fin) {
    if (!T.game) window.Case.after(X, sees()); X.fin = true; const net = T.kind === "sng" ? 0 : T.result.net[me] / T.bb, moves = X.g.filter(m => !m.h && !m.o); X.net = half(X.net + net); X.hands.unshift({ no: number(), ...(hard() ? { id: X.id, same: X.same } : {}), r: Tb.record(T, me, false), c: T.seats.map(s => s.pos ? s.cards.join("") : ""), g: X.g, net: T.result.net[me], bb: T.bb, at: Date.now() }); X.hands.length = Math.min(X.hands.length, 100); if (!T.game) window.Dossier.hand(X, known());
    moves.forEach(m => { if (X.same) return; X.moves++; X.n += m.g === "best" ? 1 : m.g === "ok" ? .5 : 0; }); if (hard()) { if (!X.same) { St.hard(X.id, moves); moves.forEach(m => { X.cost = (X.cost || 0) + (m.c || 0); }); } } else if (T.seats[me].pos) {
      const cashed = T.kind === "cash", luck = X.fair == null ? 0 : (T.result.net[me] - (X.fair - T.seats[me].all)) / T.bb, k = X.sum = X.sum || { n: 0, net: 0, luck: 0, ai: 0 }; k.n++; k.net += net; k.luck += luck; k.ai += X.fair == null ? 0 : 1;
      St.table({ net, moves, cash: cashed, luck, allin: X.fair != null }); const D = window.Deck, r = T.result;
      if (r.net[me] > 0 && !r.show) D.give("2h"); if (cashed && net >= 50) D.give("4h"); if (T.face && r.show && r.net[me] > 0) D.give("5h"); if (cashed && k.n >= 30 && score(X) >= 90 && X.kind !== "week") D.give("9h");
    }
    // with a place it is over for you: you have no chips left, or all of them
    const h = own(), place = T.seats[me].place; if (h) h.ended(X); else if (place) { X.done = true; if (!X.counted) { X.counted = true; if (T.kind === "sng") { const c = window.Circuit, s = c.at(X.stop || 0); St.tourney(place, place <= prizes(T).length); if (X.special) St.special(X.day, place); else X.extra = St.circuit(s.i, s.id, place, c.STOPS.length - 1); } else if (GAMES[X.kind].win) St.played(X.kind, place); } }
    // a price on every head: whoever left in a hand that you won something in was knocked out by you
    X.hunted = []; if (X.bounty != null && T.result.net[me] > 0) { X.hunted = T.result.out.filter(i => i !== me); X.bounty += X.hunted.length; if (X.hunted.length) St.addXp(10 * X.hunted.length); }
    // players who sat down with a temper or a second style may change now (bots.js)
    if (!X.done && !T.end && !T.plain && X.kind !== "week" && X.kind !== "climb" && !hard()) X.moods = B.moods(T, Math.random);
    if (X.kind !== "week" && X.kind !== "sol" && !hard()) X.quote = window.Case.quote(X) || Talk.end(T, me, X.said = X.said || [], { moods: X.moods, open: sees() }); aloud(X.quote, 1);
    if (X.kind === "climb" && T.hand >= X.goal) X.done = true;
    if (X.kind === "week" && T.hand >= WEEK_HANDS) { X.done = true; X.first = St.weekly(X.week, score(X), X.net, X.hands.slice(0, WEEK_HANDS).reverse().map(h => [half(h.net / h.bb), h.g.length ? Math.round(h.g.reduce((a, m) => a + (m.g === "best" ? 1 : m.g === "ok" ? .5 : 0), 0) / h.g.length * 100) : -1])); if (window.Klass && X.first) window.Klass.weekly(X); }
    window.Mentor.after(X, { open: sees(), skip }); save(); say(`${O.result(T, me)} ${had()} ${hard() ? given() : ""} ${quote()} ${leaving()} ${changes()} ${noticed()} ${learned()} ${window.Case.line(X)} ${X.g.length && coach() !== "off" ? `${plural(X.g.filter(m => m.g === "best").length, "move")} of ${X.g.length} matched the coach.` : ""} ${window.Mentor.line(X)}`);
  }
  fresh = new Set(); drawTable(); drawDock(); drawSide(); if (now && judged()) { const d = $("#tb-dock", root), w = $(".verdict .st-pill", d); window.UI.toCoach(root, w.getClientRects().length ? [[$("#tb-table", root), w], [d.firstElementChild, w]] : [[]]); } // beside the table. On a phone the words begin under the result
}
// what a table is played for, for the coach who answers questions
const prizes = T => T.prizes || [40, 20], FOUR = "This is Omaha: everybody has 4 cards, a hand is exactly 2 of them with exactly 3 of the shared ones, and nobody can bet or raise more than the size of the pot.", RULE = T => own() ? own().rule(X) : T.game ? `${FOUR} Nobody gets new chips: whoever has none left leaves the table, the blinds double each time, and the last player with chips wins.` : T.kind === "sng" ? `A tournament for ${T.seats.length}, ${X.special ? "the special of the day" : `number ${(X.stop || 0) + 1} of ${window.Circuit.STOPS.length}, they get harder`}${X.name ? ` (${X.name})` : ""}: ${prizes(T).length === 1 ? "the winner takes all" : `the first ${prizes(T).length} get a prize`}.${X.bounty != null ? " Every player the student knocks out is worth 10 extra points." : ""}${X.mask ? " The playing styles stay secret." : ""}${T.seats.some(s => s.adapt) ? ` ${B.BOSS} watches the student and changes her style against the student.` : ""}` : "Nobody gets new chips there: whoever has none left leaves the table, the blinds double each time, and the last player with chips wins.";
// decisions out of 100: what the challenge compares
const score = x => x.moves ? Math.round(x.n / x.moves * 100) : 0;
const over = () => own() ? own().over(root, X) : X.kind === "climb" ? window.Climb.played(X) : report();
function next() { if (X.done) return over(); if (hard()) return another(); const T = X.T; if (scrollY > 60) window.scrollTo(0, 0); if (!T.over) { skip = true; clearTimeout(timer); while (!T.over) { if (T.todo) Tb.step(T); else if (T.turn === me && !forced()) return tick(); else bot(); } ended(); if (X.done || T.result.out.length || changes() || own() && own().news(X, 1)) return; } if (own()) { const w = own().ready(X); if (!w) { if (w === 0) redraw(); return; } } deal(); // who left while the rest was skipped is told before the next hand
  drawTable(); drawDock(); drawSide(); tick(); }

// the next difficult hand, or the same situation again. Whoever has folded need not wait for the others
function another(same) {
  const T = X.T, go = x => { if (!root || !root.isConnected || !hard()) return; enter(x, same); drawTitle(); drawTable(); drawDock(); drawSide(); tick(); }; clearTimeout(timer); if (scrollY > 60) window.scrollTo(0, 0);
  if (!T.over) { skip = true; while (!T.over) { if (T.todo) Tb.step(T); else if (T.turn === me) return tick(); else bot(); } ended(); }
  if (same) return go({ id: X.id, T: Hd.again(JSON.parse(X.first)) }); const b = $('[data-go="next"]', root), s = $('[data-go="same"]', root);
  window.Trainer.take(X.sit, X.id, go, () => { if (b) { b.disabled = true; b.textContent = "Looking for a hand"; } if (s) s.disabled = true; });
}

/* ---------- drawing ---------- */
// their cards after a hand that ended without a showdown: what the winner had, or what the last one gave up
function had() {
  const T = X.T, r = T.result, pot = r && r.pots.find(x => !x.back); if (!pot || r.show || !sees()) return ""; const w = pot.win[0], e = T.log.filter(e => e.i === (w === me ? T.log.filter(x => x.a === "fold").pop().i : w) && e.pot).pop(); if (!e) return "";
  const s = T.seats[e.i], cards = O.theirs(s.cards, T.board); return w === me ? `The last to fold was ${s.name}, with ${cards}.` : `${s.name} had ${cards}.${B.bluffed(T, e) ? " That was a bluff." : ""}`;
}
// after a hand: who has no chips left, and what that changes. In the challenge: why they are back in the next hand
function leaving() {
  if (own()) return own().text(X); if (hard()) return ""; const T = X.T, n = Tb.left(T).length, broke = T.seats.map((s, i) => i).filter(i => T.seats[i].pos && !T.seats[i].stack), rest = broke.filter(i => i !== me); if (!broke.length) return "";
  if (X.kind === "week") return T.hand < WEEK_HANDS ? `In the challenge everybody starts every hand with ${START} chips again, so that it is the same for you and your friends.` : "";
  if (T.seats[me].place > 1) return X.kind === "climb" ? "You have no chips left, so this evening is over." : `You have no chips left, so you leave the table: ${O.nth(T.seats[me].place)} of ${T.seats.length}.`;
  return `${O.broke(T, rest)} ${T.end ? "All the chips are yours." : `${["", "", "Two", "Three", "Four", "Five"][n]} players are left${T.up ? `, and the blinds go up to ${Tb.blinds(T).join("/")}` : ""}.`}`;
}
// your chips, with those in the pot as long as a hand runs, and how many of them you have won or lost. Where the blinds go up, big blinds cannot be added together
const mine = T => T.seats[me].stack + (T.over ? 0 : T.seats[me].all), gain = () => mine(X.T) - X.T.seats[me].bought;
// amounts are in chips until the lesson about big blinds
const inBB = () => window.Page.knows("home-bets-in-big-blinds"), total = () => inBB() ? `${signed(X.net)}bb` : `${signed(Math.round(X.net * X.T.bb))} ${noun(Math.round(X.net * X.T.bb), "chip")}`;
function presets(T) {
  const L = Tb.legal(T), out = [], add = (name, to, aria) => { to = Tb.fit(T, Math.max(L.min, B.nice(to, T))); if (to < L.max && !out.some(x => x[1] === to)) out.push([name || Co.chips(to, T.bb), to, aria || name]); }, pot = Tb.pot(T), st = Tb.story(T);
  if (!T.street && !st.raises) [2.5, 3, 4].forEach(x => add(inBB() ? `${x + st.limp.length}bb` : "", (x + st.limp.length) * T.bb, `${x + st.limp.length} big blinds`)); else if (!T.street) (T.game ? [2.5] : st.raises > 1 ? [2.3, 3] : [3, 4]).forEach(x => add(`${x}\u00d7`, T.bet * x, `${x} times the raise`));
  else if (!L.call) [["\u2153 pot", 1 / 3, "A third of the pot"], ["\u00bd pot", .5, "Half the pot"], ["\u00be pot", .75, "Three quarters of the pot"], ["Pot", 1, "The size of the pot"]].forEach(([n, f, a]) => add(n, pot * f, a)); else { [2.5, 3.5].forEach(x => add(`${x}\u00d7`, T.bet * x, `${x} times the bet`)); }
  out.push(L.all ? ["All-in", L.max, "All-in"] : ["Pot", L.max, L.call ? "The largest raise: as much as is in the pot after your call" : "The size of the pot"]); return out;
}
function head() {
  const T = X.T, bb = T.bb, n = X.hands.length, left = Tb.left(T).length, S = t => `<span class="hide-s">${t}</span>`; if (own()) return own().head(X, S);
  if (T.kind === "sng") return `${S("Blinds ")}${Co.chips(T.sb, bb)}/${Co.chips(T.bb, bb)}${T.ante ? S(`, ante ${Co.chips(T.ante, bb)}`) : ""} · ${left} left${T.per ? ` · ${S("level ")}up in ${plural(T.per - (T.hand - 1) % T.per, "hand")}` : ""}${X.bounty ? ` · ${plural(X.bounty, "knockout")}` : ""}`;
  if (hard()) { const c = X.moves ? X.cost / X.moves : 0; return X.same ? `Hand ${X.no}, once more${S(". It does not count")}` : `Hand ${X.no}${!X.moves ? "" : c < .05 ? " · nothing given away" : ` · ${+c.toFixed(1)}bb${S(" given away")} per decision`}`; }
  if (X.kind === "climb") return `Hand ${Math.min(T.hand, X.goal)} of ${X.goal} · ${X.blinds}${n ? ` · <b class="${X.net < 0 ? "minus" : "plus"}">${total()}</b>` : ""}`;
  if (X.kind === "week") return `Hand ${Math.min(T.hand, WEEK_HANDS)} of ${WEEK_HANDS} · blinds 1/2`;
  return `${S(`Hand ${T.hand} · `)}${left} left · blinds ${T.sb}/${bb}${n ? ` · <b class="${gain() < 0 ? "minus" : "plus"}">${signed(gain())}${S(" " + noun(gain(), "chip"))}</b>` : ""}`;
}
function drawTable() {
  const T = X.T, el = $("#tb-table", root); if (!el) return; const show = T.over && T.result && T.result.show, on = sees(), eye = $("#tb-eye", root); eye.hidden = !T.over || shut() || bare(); Si.paint(eye, on);
  // after the hand the cards that nobody showed stand behind the plates, also of those who folded
  el.innerHTML = O.html(T, { me, tap: true, faces: true, hide: secret() ? true : false, fresh, blind: unseen(), under: unseen() && !T.seats[me].fold ? (window.Ranks.mark(""), NOCARDS) : O.holds(T, me), hl: T.over ? O.winners(T) : null, show: i => !T.seats[i].fold && (show || T.face) || on && "peek", odds: !T.over && T.face ? Si.labels(T) : null, air: on, talk: talking() ? { [X.talk.i]: X.talk.t } : null, mark: window.Case.marks(X) }); $("#tb-head", root).innerHTML = head();
  $$("[data-seat]", el).forEach(b => b.onclick = () => about(b, +b.dataset.seat));
}
// a style in words after a name: "calls with almost anything"
const how = (k, s) => { const t = B.short(s, k); return t[0].toLowerCase() + t.slice(1); };
// the style in the list of players, with a change of mood, and the small habit of this person once you have seen enough of them
const label = s => { const t = O.style(s.style), h = trait(s); return (s.mood && s.mood.k === "upset" ? `Upset: ${t.toLowerCase()}` : s.mind ? `Thinker: ${t.toLowerCase()}` : !s.mood ? t : `${t} for now`) + (h ? `, ${h[0]}` : ""); };
const trait = s => B.read(s) && B.HABITS[B.habit(s)];
// after a hand: what somebody said to it, and whose habit you can know from now on
const quote = () => X.quote ? window.Case.spoken(X.T.seats[X.quote.i].name, X.quote.t) : "";
const learned = () => X.done || hard() || own() && X.T.plain ? "" : X.T.seats.filter(s => s.own && !s.place && s.pos && s.seen.n === s.own.at && trait(s) && (!secret() || s.known)).map(s => `You know ${s.name} a little better now: ${s.name} ${trait(s)[1]}.`).join(" ");
// after a hand: who plays differently from now on. With the styles kept secret only what anybody at the table can see, a big loss
const WHY = { few: "You enter few pots, so", many: "You play many hands, so", calls: "You call far more often than you raise, so", mix: "To stay hard to read," };
// what the others learned about you in this hand, when it changes how they answer your next bets (bots.js, remember)
function noticed() {
  if (hard() || X.T.plain) return ""; const T = X.T, r = T.result, k = r && r.told ? r.told.filter(x => x.i === me).map(x => x.k) : [], m = k.length && !X.done ? B.image(T, me) : null; if (!m) return "";
  if (k.includes("B")) return "Everybody saw your bluff. For a while they call your bets more often, so your good hands earn more."; return k.includes("V") && m.doubt <= -.3 ? "Everybody saw your good hand again. They believe your bets now, so a bluff has a better chance." : "";
}
// all of it under the result
function after() { const t = [leaving(), changes(), noticed(), learned()].filter(Boolean).join(" "), q = quote(); return t || q ? `<p class="de-out">${q ? `<b>${esc(q)}</b> ` : ""}${esc(t)}</p>` : ""; }
function changes() {
  const T = X.T, open = s => !secret() || s.known, hunt = X.hunted && X.hunted.length ? `You knocked out ${X.hunted.map(i => T.seats[i].name).join(" and ")}: +${10 * X.hunted.length} points.` : ""; if (!X.moods || !X.moods.length) return hunt;
  return [hunt, ...X.moods.map(m => { const s = T.seats[m.i], n = s.name; if (!B.STYLES[m.to]) return "";
    if (m.k === "adapt") return open(s) ? `${n} has watched you. ${WHY[m.why] ? WHY[m.why] + " " : ""}${n} now ${how(m.to, s)}.` : `${n} has been watching you closely. Something may change.`;
    if (m.k === "upset") return open(s) ? `${n} lost a big pot and is upset: for a few hands ${n} ${how(m.to, s)}.` : `${n} lost a big pot. Some players play differently after that, so watch ${n}.`;
    return !open(s) ? "" : m.k === "calm" ? `${n} has calmed down and ${how(m.to, s)} again.` : m.k === "gear" ? `${n} switches style: for a while ${n} ${how(m.to, s)}.` : `${n} is back to the usual style and ${how(m.to, s)} again.`; })].filter(Boolean).join(" ");
}
// shows the cards of the others after the hand, or not. to: one of the two ways, from the settings. The button is there only when a hand is over
function look(to) {
  if (to) Si.set(to); else if (!X.T.over || shut() || bare()) return; else Si.flip();
  toast(Si.at() === "no" ? "Their cards stay hidden after the hand." : "When a hand is over, you see everybody's cards.");
  drawTable(); if (X.T.over) drawDock(); drawSide();
}
// after so many hands you may guess how somebody plays
const enough = () => own() ? 8 : 12;
// the bets of somebody and the bluffs among them, as far as you may know them
const bets = i => Si.sofar(X.bl, X.T, i, !sees());
// somebody who works out what you can hold (mind.js), in words
const THINKS = n => `${n} is a thinker: from your moves, your seat and the size of your bets ${n} works out what you can hold, and remembers what you showed. Your cards stay unseen. `;
// the seat and what is known about the player on it, next to the plate
function about(at, i) {
  const T = X.T, s = T.seats[i], open = !secret() || s.known, y = B.STYLES[s.style], n = s.seen.n, here = s.pos ? O.seat(s.pos, O.players(T)) + " " : "", b = bets(i), air = Si.at() === "no" || !b[0] ? "" : ` After the flop: ${plural(b[0], "bet or raise", "bets and raises")}, ${b[1] ? `${b[1]} of them ${b[1] > 1 ? "bluffs" : "a bluff"}` : "none of them a bluff"}.${open && y ? ` Usual for such a player: ${Si.usual(s)}.` : ""}`, lesson = window.Page.knows("start-seats") ? open && y && !window.Page.knows("read-player-types") ? "read-player-types" : "" : "start-seats";
  if (i === me) return window.UI.meaning(at, { term: "Your seat", def: `${here}${s.stack ? `You have ${Co.chips(s.stack, T.bb)} ${noun(s.stack, "chip")}. That is ${plural(half(s.stack / T.bb), "big blind")}.` : ""}`, lesson });
  const up = window.Case.about(X, i);
  window.UI.meaning(at, { term: open && y ? `${s.name}: ${s.mind ? "thinker, " : ""}${O.style(s.style).toLowerCase()}` : s.name, lesson, go: window.Case.go(X, i, redraw), def: `${own() && s.who ? own().about(X, s.who) + " " : ""}${here}${open && y ? `${s.name} ${how(s.style, s)}. ${s.mood && s.base ? `${s.mood.k === "upset" ? `${s.name} lost a big pot and is upset.` : `${s.name} has switched style for a while.`} Most of the time ${s.name} ${how(s.base, s)}. ` : ""}${s.mind ? THINKS(s.name) : ""}` : ""}${open && trait(s) ? `${s.name} ${trait(s)[1]}. ` : ""}${n ? `Dealt in ${plural(n, "hand")}, entered ${s.seen.v} and raised before the flop in ${s.seen.r}.` : "No hands seen yet."}${air} ${up ? up : open && y ? s.mind ? "Before you bet, ask yourself what your moves so far look like. A bluff works when a good hand would have played the same way." : T.game && window.OmahaBots.TIP[s.style] || y.tip : n >= enough() ? "Can you tell what kind of player this is? Guess it in the list of players." : "Watch how often this player enters and raises."}` });
}

/* the buttons and the slider of the player to act. o.act(a, to) makes the move, o.best is a move to point out, o.size the size to start with, o.top, o.more and o.under are extra html */
let D = null;
function buttons(el, T, o) {
  const L = Tb.legal(T), bb = T.bb, list = L.raise ? presets(T) : [], pr = a => o.best === a || a === "call" && o.best === "check" ? "primary" : "glass", name = L.bet ? "Bet" : "Raise";
  el.innerHTML = `${o.top || ""}${L.raise ? `<div class="sizer"><div class="st-chips" role="group" aria-label="${name} size">${list.map(([n, to, a]) => `<button type="button" data-to="${to}" aria-label="${a}, ${Co.chips(to, bb)}">${n}</button>`).join("")}</div><input type="range" id="tb-size" min="0" max="1000" step="1" aria-label="${name} size"></div>` : ""}
    <div class="action-bar">${L.check ? "" : `<button type="button" class="st-btn ${pr("fold")}" data-act="fold">Fold</button>`}<button type="button" class="st-btn ${pr("call")}" data-act="call">${L.check ? "Check" : `Call ${Co.chips(L.call, bb)}${L.call >= T.seats[T.turn].stack ? ", all-in" : ""}`}</button>${L.raise ? `<button type="button" class="st-btn ${pr("raise")}" data-act="raise"></button>` : ""}${o.more || ""}</div>${o.under || ""}`;
  const r = $("#tb-size", el), b = $('[data-act="raise"]', el), d = D = { T, L, bar: $(".action-bar", el), hint: o.hint, size: L.raise ? Tb.fit(T, o.size || (T.street && !L.call && list[1] || list[0])[1]) : 0,
    go(a) { if (L.check && a !== "raise") a = "check"; if (a === "raise" && !L.raise) return; o.act(a, a === "raise" ? d.size : 0); },
    set(n, held) { d.size = Tb.fit(T, n); if (!b) return; b.textContent = d.size >= L.max && L.all ? `All-in ${Co.chips(d.size, bb)}` : `${L.bet ? "Bet" : "Raise to"} ${Co.chips(d.size, bb)}`; $$("[data-to]", el).forEach(x => x.setAttribute("aria-pressed", String(+x.dataset.to === d.size))); if (!held) slideTo(r, L.max > L.min ? Math.round(Math.sqrt((d.size - L.min) / (L.max - L.min)) * 1000) : 1000); r.setAttribute("aria-valuetext", Co.chips(d.size, bb)); } };
  if (r) { r.oninput = () => d.set(L.min + (L.max - L.min) * (r.value / 1000) ** 2, true); $$("[data-to]", el).forEach(x => x.onclick = () => d.set(+x.dataset.to)); d.set(d.size); }
  $$("[data-act]", el).forEach(x => x.onclick = e => { byKey = !e.detail; d.go(x.dataset.act); }); return d;
}
// the letters in the address of a hand (class.js)
const LETTER = { climb: "c", hard: "h", career: "r", train: "t", place: "p", tape: "w", sol: "o", lake: "l", envelope: "e", big: "b", shake: "k", sketch: "n" }, redraw = () => { save(); drawTable(); drawDock(); drawSide(); };
function drawDock() {
  const T = X.T, el = $("#tb-dock", root); if (!el) return; const held = el.contains(document.activeElement), last = X.g[X.g.length - 1];
  const mind = own(), verdict = (m, ago) => m && coach() === "each" && X.kind !== "week" ? `<div class="verdict${ago ? " past" : ""}">${ago ? past(m) : pill(m)}${judge(m)}</div>` : "";
  if (T.turn === me && !T.over && !T.todo && !forced()) {
    const h = hint, week = X.kind === "week"; buttons(el, T, { act: play, hint: week ? null : toggleHint, best: h && h.best.a, size: h && h.best.to, top: h ? `<div class="verdict hinted"><span class="st-pill gold">${esc(hinted(T))}</span><p>${esc(h.best.why)}</p></div>` : hard() ? "" : window.Tour.offer(T) + (mind ? mind.top(X) : ""), more: week || mind && !mind.hints(X) && !h ? "" : `<button type="button" class="st-btn glass small ask" data-go="hint" aria-pressed="${!!h}">Hint${mind && X.hints != null ? ` <small>${X.hints}</small>` : ""}</button>`, under: h ? "" : hard() && !last ? `<div class="verdict hd-intro">${intro(T)}</div>` : verdict(last, true) });
    if (mind) mind.bind(X, el, redraw); const hb = $('[data-go="hint"]', el), t = $("[data-tour]", el); if (t) t.onclick = around; if (hb) hb.onclick = toggleHint; if (held && byKey) $('[data-act="call"]', el).focus({ preventScroll: true }); return;
  }
  if (T.over || T.seats[me].fold) {
    const r = T.result, net = r ? r.net[me] : -T.seats[me].all, G = X.g.filter(m => !m.d), best = G.filter(m => m.g === "best").length, worst = G.find(m => m.g === "mistake") || G.find(m => m.g === "ok"), text = T.over ? O.result(T, me) : "You folded. The others play on.", told = X.kind === "week" || coach() === "off" && X.mute ? "" : !G.length ? "" : hard() ? given() : best === G.length ? `The coach would have played it the same way.` : G.length === 1 ? "The coach would have played it another way." : `The coach agrees with ${best} of ${plural(G.length, "move")}.`;
    el.innerHTML = `<div class="dock-end"><span class="st-outline net" aria-hidden="true">${signed(T.kind === "sng" ? net : net)}</span><div class="de-text"><b>${esc(text)}</b><small>${[esc(had()), window.Mentor.named(X, told)].filter(Boolean).join(" ")}</small></div><div class="st-actions">${T.over && X.g.length && X.kind !== "week" && !(X.mute && !X.rep) ? `<a class="st-btn glass" href="#hand-${LETTER[X.kind] || "s"}${number()}">Review</a>` : ""}${hard() && T.over ? `<button type="button" class="st-btn glass" data-go="same">Same again</button>` : ""}<button type="button" class="st-btn primary" data-go="next">${mind ? mind.last(X) : X.done ? X.kind === "week" ? "See your result" : X.kind === "climb" ? "Go on" : "See how you did" : "Next hand"}</button></div>${T.over ? after() + window.Case.news(X) + (coach() === "off" || X.kind === "week" || T.game || window.Mentor.holds(X) ? "" : window.Dossier.line(X)) : ""}</div>${T.over && mind ? mind.news(X) : ""}${T.over ? window.Mentor.html(X) : ""}${judged() ? `<div class="verdict verdicts">${judged()}</div>` : verdict(worst || last)}`; window.Mentor.bind(X, el, redraw);
    if (mind) mind.bind(X, el, redraw); const b = $('[data-go="next"]', el); const a = $('[data-go="same"]', el); if (a) a.onclick = e => { byKey = !e.detail; another(true); }; b.onclick = e => { byKey = !e.detail; next(); }; window.Case.bind(X, el, redraw); if (held || byKey) b.focus({ preventScroll: true }); return;
  }
  el.innerHTML = `<p class="waiting"></p>${verdict(last)}`; drawWait();
}
// who is thinking, without touching the rest of the dock
function drawWait() { const T = X.T, p = $("#tb-dock > .waiting", root); if (p) p.textContent = T.todo ? T.todo === "end" ? "Counting the pot" : ["", "Dealing the flop", "Dealing the turn", "Dealing the river"][T.street + 1] || "Dealing" : forced() ? "This is how the hand begins" : T.turn === me ? "Your turn" : T.turn >= 0 ? `${T.seats[T.turn].name} is thinking` : ""; }
function drawLog() { const el = $("#sd-log", root); if (!el) return; if (own() && own().veil && own().veil(X)) { el.innerHTML = '<p class="note">Closed until you have answered.</p>'; return; } el.innerHTML = O.logHTML(X.T, me, true, sees()); const l = $(".log", el); if (l) l.scrollTop = l.scrollHeight; }
// a move of yours, what the coach would have done, and why
const judge = m => `<p><b>You ${Co.did(m, X.T.bb)}.${window.Mentor.named(X, Co.better(m, X.T.bb))}</b>${gave(m)} ${esc(m.why)}</p>`;
// big blinds in words. A number that is counted from many deals is never exact, so the bigger it gets the rounder it is
const bigs = x => { const n = x < 1 ? Math.round(x * 10) / 10 : x < 5 ? Math.round(x * 2) / 2 : Math.round(x); return `${n} ${noun(n, "big blind")}`; };
// the price of a move: only after the flop, and only for somebody who knows big blinds
const gave = m => !m.c || m.c < .1 || !inBB() ? "" : ` That gives away about ${bigs(m.c)}.`;
// a difficult hand is over: what your decisions gave away, whatever came of it
const given = () => { const c = X.g.reduce((a, m) => a + (m.c || 0), 0); return !X.g.length ? "" : c < .1 ? "Your decisions gave nothing away." : `Your decisions gave away about ${bigs(c)}.`; };
const past = m => `<span class="ago">${pill(m)}<small>Your last move</small></span>`;
// your turn again: what the others did since, and what it costs to go on. Without that the words about your last move look like advice for this one
function again(T, last) {
  const L = Tb.legal(T), e = T.log.filter(e => e.s === T.street && e.i >= 0 && e.i !== me && (e.a === "bet" || e.a === "raise")).pop();
  return (T.street > last.s ? `The ${["", "flop", "turn", "river"][T.street]} is out. ` : "") + (L.call ? `${e ? `${T.seats[e.i].name} ${e.a === "bet" ? "bets" : "raises to"} ${Co.chips(e.to, T.bb)}. ` : ""}A call costs you ${Co.chips(L.call, T.bb)}${T.seats[me].in ? " more" : ""}.` : "Nobody has bet, so checking is free.");
}
// the coach set to speak after the hand: every move of yours and what it was worth
const judged = () => coach() === "end" && X.kind !== "week" && X.T.over ? X.g.map(m => `<div>${pill(m)}${judge(m)}</div>`).join("") : "";
const hinted = T => `Coach: ${hint.best.a === "raise" && !T.bet ? "bet" : hint.best.a}${hint.best.to ? ` ${T.bet ? "to " : ""}${Co.chips(hint.best.to, T.bb)}` : ""}`;
function toggleHint() { const T = X.T; if (hint) hint = null; else if (own() && !own().hint(X)) return; else { hint = Co.advise(T, me, known()); const h = own() && own().heard && own().heard(X); if (h) hint = { ...hint, best: { ...hint.best, ...h } }; say(window.Mentor.named(X, `The coach would ${hint.best.a}. ${hint.best.why}`)); } drawDock(); drawSide(); const b = $('[data-go="hint"]', root); if (b) b.focus({ preventScroll: true }); if (hint) hear(); }
// the list of moves can roll the coach out of sight, and on a phone the words push the buttons down
const hear = () => window.UI.toCoach(root, [[$("#tb-dock", root)]]);

// next to the table when a hand is over: what everybody had, and your chance at each of your decisions against the cards they really held
function seen() {
  const T = X.T; if (!sees()) return ""; const won = new Set(T.result ? T.result.pots.filter(x => !x.back).flatMap(x => x.win) : []), at = i => won.has(i) ? 0 : T.seats[i].fold ? 2 : 1;
  const list = T.seats.map((s, i) => i).filter(i => T.seats[i].pos && T.seats[i].cards.length === Tb.need(T)).sort((a, b) => at(a) - at(b)).map(i => { const s = T.seats[i]; return { me: i === me, b: i === me ? "You" : s.name, s: capital(s.fold ? T.game ? window.Omaha.startWords(s.cards) : P.codeWords(P.codeOf(s.cards)) : i === me ? O.inWords(s.cards, T.board) : O.theirs(s.cards, T.board)), v: won.has(i) ? "Wins" : s.fold ? "Folded" : "" }; });
  const C = X.kind === "week" ? [] : chances();
  return `<section class="st-glass st-panel sg-panel"><h2>Their cards <small>this hand</small></h2>${Si.rows(list, true)}</section>${C.length ? `<section class="st-glass st-panel sg-panel"><h2>Your chances <small>against their real cards</small></h2>${Si.rows(C)}<p class="note explain">How often you would have won from there if nobody had folded. The coach grades a move by what you could know at that moment, so a good move can still lose against the cards they really held.</p></section>` : ""}${X.kind === "week" ? "" : story()}`;
}
/* How your moves looked to somebody who thinks, and why they did what they did (mind.js). It uses their cards, so it comes when the hand is over and their cards are open */
let tale = { key: "", v: "" };
function story() {
  const T = X.T, M = window.Mind, L = T.log, key = `${X.hands.length}:${T.hand}`; if (tale.key === key) return tale.v; let v = "";
  const last = [1, 2, 3].map(st => L.reduce((a, e, k) => e.s === st && e.i === me && e.pot && e.a !== "fold" ? k : a, -1)).filter(k => k >= 0), foes = T.seats.filter((s, i) => s.mind && L.some(e => e.i === i && e.s && e.pot));
  if (foes.length && last.length) try {
    const rows = last.map(k => { const x = M.look(T, me, k), p = x[3] + x[4], e = L[k]; return { b: O.STREET[e.s], s: `You ${Co.did({ a: e.a, to: e.to, n: e.n }, T.bb)}.`, v: Si.chance(p), p }; }), gone = L.findIndex(e => e.i === me && e.a === "fold");
    const k = L.reduce((a, e, k) => e.s && T.seats[e.i] && T.seats[e.i].mind && e.pot && e.a !== "check" && (gone < 0 || k < gone) ? k : a, -1), w = k >= 0 && M.why(T, k), n = w && T.seats[w.i].name, c = w && O.theirs(T.seats[w.i].cards, T.board.slice(0, w.s + 2)), E = w && Si.chance(w.E), need = w && Si.chance(w.need);
    const say = !w ? "" : w.a === "fold" ? `${n} folded ${c}. Against the hands that fit your moves it wins about ${E}, ${w.E < w.need ? `and ${n} needed ${need}` : `which was enough for this bet, but not for the bets that can follow`}.`
      : w.a === "call" ? w.E >= w.need - .02 ? `${n} called with ${c}. Against the hands that fit your moves it wins about ${E}, and ${need} was enough.` : `${n} called with ${c}. It wins only about ${E} against the hands that fit your moves and needed ${need}. But a thinker who always folded there could be bluffed every time.`
      : w.air ? `${n} bluffed. After your moves ${n} expected everybody to fold about ${Si.chance(w.F)} of the time.` : `${n} ${w.a === "bet" ? "bet" : "raised"} with ${c}. It wins about ${E} against the hands that fit your moves.`;
    v = `<section class="st-glass st-panel sg-panel"><h2>How it looked to them <small>${foes.length > 1 ? "the thinkers" : esc(foes[0].name)}</small></h2>${Si.rows(rows)}<p class="note explain">How many of the hands that fit your moves are one good pair or better. A high number makes your bluffs work, a low one gets your good hands paid.</p>${say ? `<p>${esc(say)}</p>` : ""}</section>`;
  } catch (e) { v = ""; }
  tale = { key, v }; return v;
}

// worked out once for each hand: the table as it was before each of your decisions, with everybody's cards
let chanced = { key: "", v: [] };
function chances() {
  const T = X.T, key = `${X.hands.length}:${T.hand}:${X.g.length}`; if (chanced.key === key) return chanced.v; let v = [];
  try { const r = Tb.record(T, me, true); v = X.g.map(m => { const S = Tb.replay(r, m.k), L = Tb.legal(S), E = Tb.odds(S)[me], t = Si.then(m.a, E, L && L.call ? Co.needed(S, me, L.call).chip : 0); return { b: O.STREET[m.s], s: `You ${Co.did(m, T.bb)}.${t ? ` ${t}.` : ""}`, v: Si.chance(E), p: E }; }); } catch (e) { v = []; }
  chanced = { key, v }; return v;
}
/* ---------- difficult hands: the words around them ---------- */
const spot = id => Hd.spot(id || X.id) || Hd.LIST[0], list = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
// what happened before you sat down, street by street. Whoever folded before the flop is only counted
function sofar(T) {
  return [0, 1, 2, 3].filter(s => s <= T.street).map(s => {
    const L = T.log.filter(e => e.s === s && e.i >= 0 && e.pot && (s || e.a !== "fold" || e.i === me)); if (!L.length) return s && s < T.street ? `${O.STREET[s]}: nobody bet.` : ""; if (s && L.every(e => e.a === "check")) return s < T.street || L.length > 1 ? `${O.STREET[s]}: everybody checked.` : `${O.STREET[s]}: ${T.seats[L[0].i].name} checked.`;
    return `${O.STREET[s]}: ${list(L.map(e => `${e.i === me ? "you" : T.seats[e.i].name} ${Co.did({ a: e.a, to: e.to, n: e.n }, T.bb)}`))}.`; }).filter(Boolean).join(" ");
}
const intro = T => `<p><b>${esc(spot().name)}.</b> ${X.same ? "The same again: your cards and the moves so far stay, the others can hold something else now. This time it does not count." : esc(spot().line)}</p><p>${esc(sofar(T))}</p>`;
// before your first decision the questions to ask yourself, and after each one what every move was worth and what the others could hold
function lessonOf() { const L = [spot().lesson, spot().more].map(id => window.Page.byId[id]).filter(Boolean).map(l => `<a href="#lesson-${l.id}"><b>${esc(l.title)}</b></a>`); return L.length ? `<p class="note">${L.length > 1 ? `The basics of it: ${L[0]}. The lesson that goes on from there: ${L[1]}` : `The lesson about it: ${L[0]}`}</p>` : ""; }
const ask = () => `<section class="st-glass st-panel"><h2>Ask yourself</h2><ol class="hd-ask">${spot().think.map(t => `<li>${esc(t)}</li>`).join("")}</ol>${lessonOf()}</section>`;
const move = (a, to, all, bb) => all ? "All-in" : a === "bet" ? `Bet ${Co.chips(to, bb)}` : a === "raise" ? `Raise to ${Co.chips(to, bb)}` : capital(a);
function worths(m, bb) {
  if (!m || !m.w || !m.w.some(x => x[0] === m.a)) return "";
  return `<section class="st-glass st-panel sg-panel"><h2>What each move was worth <small>${O.STREET[m.s].toLowerCase()}</small></h2>${Si.rows(m.w.map(([a, to, c, best, all]) => { const mine = a === m.a && (!to || to === m.to); return { me: mine, b: move(a, to, all, bb), s: [mine ? "your move" : "", best ? "the coach's move" : c < .1 ? "just as good" : ""].filter(Boolean).join(", ").replace(/^./, x => x.toUpperCase()), v: best || c < .1 ? "0" : `\u2212${bigs(c).split(" ")[0]}` }; }))}<p class="note explain">In big blinds, compared with the coach's move. It counts every hand they could hold, not the one they had.</p></section>`;
}
const GROUPS = ["Nothing yet", "A draw", "A weaker pair", "One good pair", "Two pair or better"], partsOf = T => T.game ? Oc.PARTS : GROUPS;
// T: the table. open: everybody's cards may be seen, so the row of the hand they really had is marked
function ranges(m, T, open) {
  if (!m || !m.r || !m.r.length) return ""; const seats = T.seats, one = m.r.length === 1, name = i => esc(seats[i].name), had = i => { const c = open && T.seats[i].cards; if (!c || c.length !== Tb.need(T)) return -1; if (T.game) return Oc.partOf(c, T.board.slice(0, m.s + 2)); const id = Tb.ID; return B.group(id[c[0]], id[c[1]], B.boardInfo(T.board.slice(0, m.s + 2).map(x => id[x]))) & 7; }, h = one ? had(m.r[0][0]) : -1;
  return `<section class="st-glass st-panel sg-panel"><h2>What ${one ? name(m.r[0][0]) : "they"} could hold <small>${O.STREET[m.s].toLowerCase()}</small></h2>${Si.rows(one ? partsOf(T).map((g, k) => ({ b: m.s === 3 && !k ? "Nothing" : g, s: k === h ? `${seats[m.r[0][0]].name} had this` : "", v: Si.chance(m.r[0][k + 1]), p: m.r[0][k + 1], me: k === h, k })).filter(x => x.k !== 1 || m.s < 3) : m.r.map(x => ({ b: seats[x[0]].name, s: T.game ? "Two pair or better" : "One good pair or better", v: Si.chance(x[4] + x[5]), p: x[4] + x[5] })))}<p class="note explain">Out of 100 hands that fit ${one ? "the" : "their"} moves before your decision.</p></section>`;
}
function trainerSide() {
  const T = X.T, last = X.g[X.g.length - 1]; if (!last) return T.over ? "" : ask(); if (set.coach === "off" || set.coach === "end" && !T.over) return "";
  const L = set.coach === "end" ? X.g : [last]; return L.map(m => worths(m, T.bb) + ranges(m, T, T.over && sees())).join("");
}
function drawTitle() { const h = $("h1", root); if (h && hard()) h.textContent = spot().name; }

function drawSeen() { const el = $("#sd-seen", root); if (el) el.innerHTML = seen(); }
/* The switches of a table: what they are called and what can be chosen. The page Settings (settings.js) shows the same ones, with a few words about each of them */
const CHOICE = { coach: () => ["Coach", [["each", "After each move"], ["end", "After the hand"], ["off", "Off"]], set.coach], sol: () => [`${window.Mentor.tab()} talks`, window.Mentor.MUCH, window.Mentor.much], fast: () => ["Speed", [[false, "Normal"], [true, "Fast"]], set.fast],
  deck: () => ["Deck", [[2, "Two colors"], [4, "Four colors"]], window.UI.colors], cloth: () => ["Tables", window.Looks.MODES, window.Looks.mode], hide: () => ["Playing styles", [[false, "Shown"], [true, "Guess them"]], set.hide], open: () => ["Their cards", Si.MODES, Si.at()], door: () => ["It begins with", window.Door.MODES, window.Door.at] };
const choice = (k, words) => { const [name, list, cur] = CHOICE[k](); return `<div class="choice"><span>${name}${words ? `<small>${words}</small>` : ""}</span><div class="st-chips wrap" role="group" aria-label="${name}">${list.map(([v, t]) => `<button type="button" data-set="${k}:${v}" aria-pressed="${String(cur) === String(v)}">${t}</button>`).join("")}</div></div>`; };
// v: as it stands in the button
function choose(k, v) { if (k === "open") Si.set(v); else if (k === "sol") window.Mentor.much = v; else if (k === "deck") window.UI.setDeck(v); else if (k === "door") window.Door.at = v; else if (k === "cloth") { window.Looks.mode = v; if (root) window.Looks.put(root); } else { set[k] = v === "true" ? true : v === "false" ? false : v; keep(KEY + "-set", set); } }
function drawSide() {
  const T = X.T, el = $("#tb-side", root); if (!el) return; const last = X.g[X.g.length - 1], week = X.kind === "week";
  const coach = hint ? `<span class="st-pill gold">${esc(hinted(T))}</span><p>${esc(hint.best.why)}</p>` : week ? `<p>In the challenge the coach stays quiet until the last hand. Your score is the quality of your decisions, not your luck. Everybody starts every hand with ${START} chips, so that it is the same for all of you. ${St.s.week[X.week] ? "Your first try of this week stays the one that counts." : "Your friends see it on the Class page, and only your first try counts."}</p>` : X.mute && !X.rep ? `<p>${own() && own().alone || "The coach is not here. You hear about your decisions when it is over."}</p>` : set.coach === "off" ? `<p>The coach is off. You can still ask for a hint${own() && !own().hints(X) ? " at most tables, but not here" : ""}, and every hand can be reviewed.</p>` : set.coach === "each" ? last ? `<div>${past(last)}${judge(last)}</div>${T.turn === me && !T.over && !T.todo ? `<div><p><b>Your turn again.</b> ${esc(again(T, last))} ${own() && !own().hints(X) ? "" : "Not sure? Ask for a hint first."}</p></div>` : ""}` : hard() ? `<div>${intro(T)}</div>` : `${T.game && T.hand < 4 ? `<p>Your hand is always exactly 2 of your 4 cards with exactly 3 from the table. Nobody can bet more than what is in the pot.${window.Page.knows("og-omaha") ? "" : ' The lesson about it: <a href="#lesson-og-omaha"><b>Omaha</b></a>.'}</p>` : ""}<p>${unseen() ? "As long as you do not know your cards, nobody grades your moves. After a bean the coach is there again." : `Make a move and you will hear how it rates.${own() && !own().hints(X) ? "" : " Not sure? Ask for a hint first."}`}</p>` : judged() || (T.over ? "<p>You had nothing to decide in this hand.</p>" : "<p>You will hear about every move when the hand is over.</p>");
  const air = Si.at() !== "no" && !hard(), row = (s, i) => { const open = !secret() || s.known, y = B.STYLES[s.style], n = s.seen.n; const away = own() && !s.stack && (T.over || !s.pos); return `<li class="${s.place || away ? "gone" : ""}"><button type="button" data-who="${i}"><b>${esc(s.name)}</b><small>${s.place > 0 ? `Out, ${O.nth(s.place)}` : s.place ? "At another table" : away ? s.off ? "Not at the table now" : s.later ? "Comes later" : s.kept != null ? `Has gone home with ${s.kept}` : "No chips left" : open && y ? label(s) : "Style unknown"}</small><span>${n ? Math.round(s.seen.v / n * 100) + "%" : "\u2013"}<i>plays</i></span><span>${n ? Math.round(s.seen.r / n * 100) + "%" : "\u2013"}<i>raises</i></span>${air ? `<span>${Si.share(bets(i))}<i>bluffs</i></span>` : ""}</button>${!open && n >= enough() && !X.guessed[i] && !away ? `<div class="st-chips wrap" role="group" aria-label="What kind of player is ${esc(s.name)}?">${B.KINDS.map(k => `<button type="button" data-guess="${i}" data-k="${k}">${O.style(k)}</button>`).join("")}</div>` : ""}</li>`; };
  // two boxes: beside each other on a wide window, on a small one they do nothing (wide.css)
  el.innerHTML = `<div class="wing">${own() ? own().side(X) : ""}<section class="st-glass st-panel side-coach"><h2>${window.Mentor.title(X)}</h2><div class="feedback plain verdicts">${hint ? "" : window.Mentor.side(X)}${coach}</div></section>${hard() ? trainerSide() : ""}<div id="sd-seen">${seen()}</div>
    <section class="st-glass st-panel"><h2>This hand</h2><div id="sd-log"></div></section>${week || hard() ? "" : window.Case.panel(X)}</div><div class="wing">
    <section class="st-glass st-panel"><h2>Players <small>${own() && own().watched ? own().watched(X) : T.hand > 1 ? `seen in ${plural(T.hand - 1, "hand")}` : ""}</small></h2><ul class="reads${air ? " air" : ""}">${T.seats.map((s, i) => [s, i]).slice(1).filter(([s]) => s.place >= 0 || s.away).sort(([a], [b]) => (a.place < 0) - (b.place < 0) || a.place - b.place).map(([s, i]) => row(s, i)).join("")}</ul>${air ? '<p class="note explain">Bluffs: how many of their bets and raises after the flop came with nothing made yet.</p>' : ""}${hard() ? '<p class="note explain">You have watched them long enough to know how they play. In the next hand other people sit here.</p>' : week ? "" : own() ? `<p class="note explain">${own().note(X)}</p>` : `<p class="note explain">${T.kind === "sng" ? `Whoever has no chips left is out. ${prizes(T).length === 1 ? "The winner takes all." : `The first ${prizes(T).length} get a prize.`}` : `Whoever has no chips left leaves the table${T.up ? ", and each time the blinds double. The last player with chips wins" : ""}.`}</p>`}</section>
    ${week || hard() || T.plain ? "" : `<section class="st-glass st-panel"><h2>What they think of you</h2><p>${esc(Co.reputation(T, me))}</p><p class="note explain">The others remember what they see of you in the last 30 hands, the newest most of all. They only see your cards when a hand goes to the end. ${T.eyes < .6 ? "At this table most people play their own cards and hardly look at yours. But if you take pot after pot, they fight back." : T.seats.some(s => s.mind && !s.place) ? "Thinkers count it into every hand you can hold. Careful players react too, and players who call a lot hardly at all." : "Careful players react the most, players who call a lot hardly at all."}</p></section>`}
    <section class="st-glass st-panel"><h2>Table settings</h2>${week ? "" : choice("coach")}${week || hard() || set.coach === "off" ? "" : choice("sol")}${choice("fast")}${choice("deck")}${choice("cloth")}${week || hard() ? "" : X.mask ? '<p class="note explain">At this table the playing styles stay secret. Guess them in the list of players.</p>' : choice("hide")}${choice("open")}${window.Feel.rows()}<p class="note keys">Keys: F fold, C check or call, R raise, arrows change the size${week ? "" : ", H hint"}, O their cards, M sound, N next hand.</p><div class="st-actions"><button type="button" class="st-btn glass small" data-tour="">Show me around the table</button></div></section></div>`; $("[data-tour]", el).onclick = around; window.Mentor.bind(X, el, redraw); window.Case.bind(X, el, redraw); if (own()) own().bind(X, el, redraw);
  $$("[data-who]", el).forEach(b => b.onclick = () => about(b, +b.dataset.who)); $$("[data-guess]", el).forEach(b => b.onclick = () => guess(+b.dataset.guess, b.dataset.k));
  $$("[data-set]", el).forEach(b => b.onclick = () => { const [k, v] = b.dataset.set.split(":"); if (k === "open") look(v); else { choose(k, v); drawSide(); if (k in set || k === "sol") drawDock(); if (k in set) drawTable(); } const n = $(`[data-set="${b.dataset.set}"]`, root); if (n) n.focus({ preventScroll: true }); });
  drawLog();
}
// somebody who thinks plays much the same way with either of the two styles that bet, so both guesses are right
function guess(i, k) { const s = X.T.seats[i], ok = s.style === k || s.base === k || !!s.mind && /ag/.test(k); s.known = true; X.guessed[i] = k; St.guess(ok); if (own()) own().guessed(X, ok, i); save(); toast(s.mind ? `${ok ? "Right. " : ""}${O.styled(s.name, s.style)}, and works out what you can hold.${ok ? " +5 XP" : ""}` : ok ? `Right. ${O.styled(s.name, k)}. +5 XP` : O.styled(s.name, s.style)); drawSide(); drawTable(); }

/* ---------- opening a table ---------- */
// the first difficult hand has to be found: until then the page says so
function open(el, kind, opt) {
  window.Ask.item = null; root = el; if (kind === "hard") {
    const old = hard() ? X : read(placeOf(kind)); if (old && old.v === 2 && old.sit === opt.sit && old.T && Array.isArray(old.hands) && Hd.spot(old.id)) { X = old; return mount(kind); }
    el.innerHTML = `<section class="st-glass st-panel hd-wait"><h2>Looking for a hand</h2><p>Hands are dealt and played until this situation comes up. That takes a few seconds.</p><i class="hd-run" aria-hidden="true"></i></section>`; say("Looking for a hand.");
    return window.Trainer.take(opt.sit, "", x => { if (root !== el || !el.isConnected) return; X = { v: 2, kind, sit: opt.sit, at: Date.now(), hands: [], no: 0, net: 0, n: 0, moves: 0, cost: 0, guessed: {} }; enter(x); mount(kind); });
  }
  if (OWN[kind]) { const h = OWN[kind](), old = X && X.kind === kind ? X : read(placeOf(kind)); if (!opt && old && old.v === 2 && old.T && Array.isArray(old.hands) && (old.rep || h.same(old))) X = old; else if (!begin(kind, opt)) return h.lost(); return mount(kind); }
  const old = X && X.kind === kind ? X : read(placeOf(kind)), wk = weekOf(); if ((kind === "climb" ? old && old.tag === opt.tag : !opt) && old && old.v === 2 && old.kind === kind && !(kind === "week" && old.week !== wk.key) && Array.isArray(old.hands)) X = old; else begin(kind, opt); mount(kind);
}
function mount(kind) {
  window.Looks.put(root); root.innerHTML = `<header class="crumbs table-head"><a class="st-btn glass small back" href="#${own() ? own().back[0] : hard() ? "hard" : "play"}">${icon("left")}<span class="hide-s">${own() ? own().back[1] : hard() ? "All situations" : "Tables"}</span></a><h1>${esc(hard() ? spot().name : X.name || GAMES[kind].title)}</h1><span class="count" id="tb-head"></span>${window.Ranks.button}${kind === "climb" ? `<button type="button" class="st-icon-btn sm tb-ask" data-ask="" aria-label="${window.Mentor.ask()}">${icon("chat")}</button>` : kind === "week" ? "" : `<button type="button" class="st-icon-btn sm tb-ask" data-ask="" aria-label="${window.Mentor.ask()}">${icon("chat")}</button><button type="button" class="st-btn glass small" id="tb-end">${own() ? own().quit(X) : 'End<span class="hide-s"> session</span>'}</button>`}</header><div class="play-grid full"><div class="stack"><div class="tb-felt"><div id="tb-table"></div>${window.Looks.box}${Si.button("tb-eye", false)}</div><div id="tb-dock"></div></div><aside class="stack" id="tb-side"></aside></div>`;
  const e = $("#tb-end"); if (e && own()) own().go(X, e); else if (e) e.onclick = () => hard() ? (location.hash = "hard") : X.hands.length ? report() : (location.hash = "play"); $("#tb-eye", root).onclick = () => look(); document.body.classList.add("at-table"); if (own() && X.rep || X.done && X.T.over && kind !== "climb") return over(); drawTable(); drawDock(); drawSide(); if (X.T.over && !X.fin) ended(); else if (!X.T.over) tick();
}
function close() { clearTimeout(timer); if (hard() && root) window.Trainer.stop(); if (root) window.Looks.off(root); root = null; document.body.classList.remove("at-table"); }
document.addEventListener("keydown", e => {
  if (e.metaKey || e.ctrlKey || e.altKey || /textarea|select/i.test(e.target.tagName) || e.target.tagName === "INPUT" && e.target.type !== "range" || $("dialog[open]")) return; const k = e.key.toLowerCase(), d = D && D.bar.isConnected ? D : null, go = f => { e.preventDefault(); if (!e.repeat) { byKey = true; f(); } };
  if (d) {
    const a = { f: "fold", c: "call", k: "call", r: "raise", b: "raise" }[k]; if (a) return go(() => d.go(a)); if (k === "h" && d.hint) return go(d.hint);
    if (d.L.raise && (k === "arrowup" || k === "arrowdown") && e.target.type !== "range") { e.preventDefault(); d.set(d.size + (k === "arrowup" ? 1 : -1) * (d.T.unit > 1 ? d.T.bb / 2 : 1)); }
  } else if (k === "n" && root && root.isConnected && X && $("#tb-dock", root) && (X.T.over || X.T.seats[me].fold)) go(next);
});

/* ---------- after the session ---------- */
const topicRows = t => Object.entries(t).filter(([k, x]) => Co.TOPICS[k] && x.n).map(([k, x]) => ({ k, n: x.n, share: x.p / x.n, name: Co.TOPICS[k][0], lesson: Co.TOPICS[k][1] })).sort((a, b) => a.share - b.share);
function tally(hands) { const t = {}; hands.forEach(h => h.g.forEach(m => { if (m.h || m.o) return; const x = t[m.t] = t[m.t] || { n: 0, p: 0 }; x.n++; x.p += m.g === "best" ? 1 : m.g === "ok" ? .5 : 0; })); return t; }
// the hands to look at again: the most expensive move first. A move without a price counts with a part of the pot
const worst = hands => hands.flatMap(h => h.g.filter(m => m.g !== "best" && !m.o).map(m => ({ h, m, v: m.c == null ? (m.g === "mistake" ? .4 : .1) * Math.min(m.p, 5) : m.c }))).sort((a, b) => b.v - a.v).filter((x, i, a) => a.findIndex(y => y.h === x.h) === i).slice(0, 5);
// the head over these hands
const second = () => `Hands worth a second look${inBB() ? " <small>what the move gave away</small>" : ""}`;
// what the decisions gave away in big blinds, next to the coach's moves: one line for each street. Moves without a price and moves with a hint do not count
function priceOf(hands) {
  const v = [0, 0, 0, 0]; hands.forEach(h => h.g.forEach(m => { if (!m.h && !m.o && m.c >= .1) v[m.s] += m.c; })); const sum = v.reduce((a, b) => a + b, 0), top = v.indexOf(Math.max(...v)); if (sum < 1 || !inBB()) return { sum, text: "", html: "" };
  const all = `About ${bigs(sum)} in ${plural(hands.length, "hand")}`; return { sum, text: `\nGiven away next to the coach's moves: ${all.toLowerCase()}, ${v.map((x, s) => `${O.STREET[s].toLowerCase()} ${bigs(x)}`).join(", ")}.`, html: `<section class="st-glass st-panel sg-panel"><h2>What your decisions gave away <small>next to the coach's moves</small></h2><div class="st-meters">${v.map((x, s) => window.UI.meter(O.STREET[s], x / Math.max(...v), x < .1 ? "0" : `\u2212${bigs(x).split(" ")[0]}bb`)).join("")}</div><p class="note">${all}${v[top] > sum * .45 ? `, most of it ${["before the flop", "on the flop", "on the turn", "on the river"][top]}` : ""}. That is an average: a wrong move can win a hand, and it still costs chips over many hands like it.</p></section>` };
}
// after the game, or during it for somebody who sees their cards after each hand: who bluffed how often, and what is usual for that kind of player
function bluffs() {
  const T = X.T, n = i => X.done ? X.bl && X.bl[i] || [0, 0] : bets(i), L = X.kind === "week" || !X.done && Si.at() === "no" ? [] : T.seats.map((s, i) => i).filter(i => i !== me && n(i)[0]).sort((a, b) => n(b)[1] / n(b)[0] - n(a)[1] / n(a)[0]);
  return { text: L.length ? `\nBets and raises of the others after the flop, and the bluffs among them: ${L.map(i => `${T.seats[i].name} ${Si.share(n(i))}`).join(", ")}.` : "", html: L.length ? `<section class="st-glass st-panel sg-panel"><h2>How often they bluffed <small>of their bets and raises after the flop</small></h2>${Si.rows(L.map(i => ({ b: T.seats[i].name, s: `${T.seats[i].mind ? `Thinker: ${O.style(T.seats[i].style).toLowerCase()}` : O.style(T.seats[i].style)}. Usual: ${Si.usual(T.seats[i])}`, v: Si.share(n(i)), p: n(i)[1] / n(i)[0] })))}<p class="note explain">A bluff here is a bet or a raise with nothing made yet. Usual is what such a player does over thousands of hands. A few bets say little, so watch somebody for a while.</p></section>` : "" };
}
function report() {
  clearTimeout(timer); const T = X.T, sng = T.kind === "sng", place = T.seats[me].place, rows = topicRows(tally(X.hands)), bad = worst(X.hands), weak = rows.find(r => r.n >= 2 && r.share < .85), title = window.Page.byId, pc = score(X), week = X.kind === "week", win = place === 1, cashed = place && place <= prizes(T).length, pts = (win ? 40 : cashed ? 20 : 10) + (X.extra || 0), C = window.Circuit, up = sng && win && !X.special && X.stop < C.STOPS.length - 1 ? C.STOPS[X.stop + 1] : null, air = bluffs(), spent = priceOf(X.hands), stack = mine(T), have = `${Co.chips(stack, T.bb)} ${noun(stack, "chip")}`, left = Tb.left(T).length;
  const top = week ? { k: X.first === false ? "Played again" : "Challenge finished", n: String(pc), s: `${noun(pc, "point")} for your decisions` } : !place ? { k: `${sng ? "Tournament" : "The table"} so far`, n: Co.chips(stack, T.bb), s: `${noun(stack, "chip")}, ${left} players left` }
    : { k: sng ? win ? "You win the tournament" : cashed ? "In the money" : "Out of the tournament" : win ? "You win the table" : "You have no chips left", n: O.nth(place), s: win ? sng ? `first prize, ${pts} points${X.bounty ? `, ${plural(X.bounty, "knockout")}` : ""}` : `all ${have} are yours` : sng && cashed ? `a paid place, ${pts} points${X.bounty ? `, ${plural(X.bounty, "knockout")}` : ""}` : `of ${T.seats.length} players${X.bounty ? `, ${plural(X.bounty, "knockout")}` : ""}` };
  const what = week ? "challenge" : sng ? "tournament" : "session"; window.Ask.item = { kind: "session", name: week ? "Your weekly challenge" : sng ? "Your tournament" : `Your session at the ${GAMES[X.kind].title.toLowerCase()}`, get text() { return `The student is looking at the report of a ${what} at the school's computer table (${GAMES[X.kind].title}).${week ? "" : ` ${RULE(T)}`} ${plural(X.hands.length, "hand")}, result ${week ? `${signed(X.net)} ${noun(X.net, "big blind")}` : place ? `place ${place} of ${T.seats.length}` : `still running, ${left} players left, the student has ${have}`}, ${X.moves ? `${pc}% of the decisions match the coach's best move.` : "No decision was made without help."}${air.text}${rows.length ? `\nBy subject, weakest first: ${rows.slice(0, 6).map(r => `${r.name} ${Math.round(r.share * 100)}% of ${r.n}`).join(", ")}.` : ""}${spent.text}${bad.length ? `\nThe hands with the most expensive doubtful moves:\n\n${bad.slice(0, 3).map(({ h }) => told(h.r, h.g)).join("\n\n")}` : "\nNo doubtful move among them."}`; }, ask: ["What costs me the most?", "What did I do well?", "What should I practice first?"] };
  root.innerHTML = `<header class="crumbs table-head"><a class="st-btn glass small back" href="#${sng ? "circuit" : "play"}">${icon("left")}${sng ? "Tournaments" : "Tables"}</a><h1>${esc(X.name || GAMES[X.kind].title)}</h1></header>
    <section class="st-moment inline ${win ? "won" : "report-top"}"><div class="st-reveal"><span class="st-kicker">${win ? `${top.n} of ${T.seats.length}` : top.k}</span>${win ? `<h2>${top.k}</h2>` : `<span class="st-outline net">${top.n}</span>`}<span class="st-reveal-sub">${top.s}</span><div class="st-verdict"><b>${week ? signed(X.net) : X.moves ? pc + "%" : "\u2013"}</b><span>${week ? `${noun(X.net, "big blind")} won or lost. ${X.first === false ? "Your first try this week is the one that counts." : "Your friends see your score, and you see theirs, on the Class page."}` : `${X.moves ? `is your score for ${plural(X.moves, "decision")} without a hint. 100% would be the coach's best move every time.` : "is your score, because no decision was made without help."}`}</span></div><div class="st-actions">${week ? '<a class="st-btn primary" href="#class">See the class</a>' : X.done ? up ? `<button type="button" class="st-btn primary" data-go="up">The next one: ${esc(up.name)}</button><button type="button" class="st-btn glass" data-go="new">Play again</button>` : `<button type="button" class="st-btn primary" data-go="new">Play again</button>${sng ? '<a class="st-btn glass" href="#circuit">All tournaments</a>' : ""}` : '<button type="button" class="st-btn primary" data-go="on">Play on</button><button type="button" class="st-btn glass" data-go="new">New game</button>'}${window.Ask.state === "off" || !X.hands.length ? "" : `<button type="button" class="st-btn glass" data-ask="Go through this ${what} with me. What did I do well, what costs me the most, and what should I practice first?">${icon("chat")}Talk it through</button>`}<a class="st-btn glass" href="#play">All tables</a></div>${window.Plan.line()}</div></section>
    ${window.Mentor.bye(X)}<div class="pair">${bad.length ? `<section class="st-glass st-panel"><h2>${second()}</h2><div class="st-rows">${bad.map(({ h, m }) => handRow(h, `#hand-s${h.no}`, m)).join("")}</div></section>` : `<section class="st-glass st-panel"><h2>Hands worth a second look</h2><p class="note">None. Every decision was the coach's best move.</p></section>`}
    <section class="st-glass st-panel"><h2>Your decisions by topic <small>matched the coach</small></h2>${rows.length ? `<div class="st-meters">${rows.map(r => window.UI.meter(r.name, r.share, Math.round(r.share * 100) + "%")).join("")}</div>` : '<p class="note">Play a few hands and your decisions show up here.</p>'}${weak ? `<p class="note">Work on this next: <a href="#lesson-${weak.lesson}"><b>${esc((title[weak.lesson] || {}).title || weak.name)}</b></a></p>` : ""}</section></div>${spent.html}${week ? "" : window.Case.report(X)}${air.html}${sng || week ? "" : window.Skill.session(X.sum)}`;
  $$('[data-go="on"]', root).forEach(b => b.onclick = () => { open(root, X.kind); }); $$('[data-go="new"], [data-go="up"]', root).forEach(b => b.onclick = () => { open(root, X.kind, sng ? X.special ? { special: true } : { stop: X.stop + (b.dataset.go === "up" ? 1 : 0) } : {}); window.scrollTo(0, 0); }); window.scrollTo(0, 0); const h = $("h1", root); h.tabIndex = -1; h.focus({ preventScroll: true });
}
// how a record ends: "end" with a result, "dark" with a showdown whose cards nobody wrote down, "cut" before the hand was over (hands from check.js)
function close_(r, T) { const L = T.seats.map((s, i) => i).filter(i => !T.seats[i].fold); return T.todo !== "end" ? "cut" : L.length > 1 && !L.every(i => r.c[i].length === 2 * Tb.need(T)) ? "dark" : "end"; }
// a finished hand in words, for the coach: only cards that were shown, or everybody's (all) while they are open in the review. friend: a friend of the student played it
function told(r, G, friend, all) {
  const T = Tb.replay(r, r.a.length), how = close_(r, T), net = r.w[r.y], who = friend ? "The friend" : "The student"; if (how === "end") Tb.settle(T); else T.over = true; T.seats.forEach((s, i) => { const c = all ? all[i] : r.c[i]; if (c.length === 2 * Tb.need(T)) s.cards = Tb.pairs(c); });
  return window.Ask.handText(T, r.y, G, friend, !!all) + (how === "end" ? "" : how === "dark" ? `\nIt went to a showdown, and the student does not know all the cards. ${who} ${net < 0 ? "lost" : "won"} ${Co.chips(Math.abs(net), T.bb)}.` : `\n${who} wrote the hand down only up to this point.`);
}
// what the table is called at which a hand was played
const gameName = kind => GAMES[kind] ? GAMES[kind].title : kind === "sol" ? "One game" : "Hand";
const mini = list => `<span class="hand tight mini">${window.UI.cards(list, { size: "sm" })}</span>`;
// one hand in a list: your cards, the board and what came of it. m: the move it is there for. Then its price stands there instead, because the end of a hand says nothing about a move
function handRow(h, href, m) { const r = h.r, c = Tb.pairs(r.c[r.y]), b = Tb.pairs(r.m), g = m ? m.g : typeof h.g === "string" ? h.g : h.g && h.g.length ? h.g.some(x => x.g === "mistake") ? "mistake" : h.g.some(x => x.g === "ok") ? "ok" : "best" : ""; return `<a class="st-row hand-row-link" href="${href}">${mini(c)}<span class="hr-text">${b.length ? mini(b) : "<small>Before the flop</small>"}<small>${m && !h.id ? `${esc(Co.TOPICS[m.t][0])} · ` : ""}${h.by ? esc(h.by) + ", " : ""}${esc(h.id && Hd.spot(h.id) ? Hd.spot(h.id).name : gameName(h.kind || X && X.kind))}${h.no ? `, hand ${h.no}` : ""}</small></span><span class="st-row-col">${g ? gradePill(g) : ""}<b class="${h.net < 0 || m ? "minus" : h.net > 0 ? "plus" : ""}">${m ? h.id || inBB() && m.c >= .1 ? `\u2212${bigs(m.c).split(" ")[0]}bb` : "" : r.k === "sng" ? signed(h.net) : signed(Math.round(h.net / r.bl[1] * 10) / 10) + "bb"}</b></span></a>`; }

/* ---------- replay ---------- */
// the coach's view of every move of the player who kept the record
function grades(r) { const out = []; for (let k = 0; k < r.a.length; k++) { const [i, a, to] = r.a[k]; if (i !== r.y) continue; const T = Tb.replay(r, k); out.push({ k, p: Tb.pot(T) / T.bb, ...Co.judge(T, r.y, { f: "fold", k: "check", c: "call", b: "raise", r: "raise" }[a], to, true) }); } return out; }
// the price of a decision in a list, and of all of them together
const cost = m => m.c >= .1 && inBB() ? `\u2212${bigs(m.c).split(" ")[0]}bb` : "", lost = G => { const c = G.reduce((a, m) => a + (m.c || 0), 0); return c >= .1 && inBB() && G.filter(m => m.c >= .1).length > 1 ? `<p class="note">Together that gives away about ${bigs(c)}.</p>` : ""; };
/* item: { r: record, g: grades, c: the cards of every seat, for a hand from a table against the computer }. o: { back: [href, text], title, sub, actions: html, onMount, who: the name of the friend who played it, if it was not you } */
function replay(el, item, o) {
  document.body.classList.add("at-table");
  const who = o.who || "", r = who ? { ...item.r, n: item.r.n.map((x, i) => i === item.r.y ? who : x) } : item.r, all = Array.isArray(item.c) && item.c.length === r.n.length && !(X && item === X.hands[0] && shut()) ? item.c : null, G = item.g && item.g.length ? item.g : grades(r), seen = G.filter(m => !m.d), n = r.a.length; let k = 0, auto = 0, was = -1; const mineAt = j => G.find(m => m.k === j), stop = () => { clearInterval(auto); auto = 0; };
  el.innerHTML = `<header class="crumbs table-head"><a class="st-btn glass small back" href="#${o.back[0]}">${icon("left")}${esc(o.back[1])}</a><h1></h1>${window.Ranks.button}</header><div class="play-grid full"><div class="stack"><div class="tb-felt"><div id="rp-table"></div>${all ? Si.button("rp-eye", Si.review) : ""}</div><div class="rp-bar"><button type="button" class="st-icon-btn" data-rp="0" aria-label="To the start">${icon("first")}</button><button type="button" class="st-icon-btn" data-rp="-1" aria-label="One move back">${icon("left")}</button><input type="range" id="rp-at" min="0" max="${n + 1}" step="1" value="0" aria-label="Move"><button type="button" class="st-icon-btn" data-rp="1" aria-label="One move forward">${icon("right")}</button><button type="button" class="st-icon-btn" data-rp="play" aria-label="Play the hand">${icon("play")}</button></div><div id="rp-say" class="rp-say"></div><div id="rp-holds"></div></div>
    <aside class="stack"><section class="st-glass st-panel"><h2>${who ? esc(who) + "'s" : "Your"} decisions</h2><ol class="decisions">${G.map((m, j) => `<li><button type="button" data-k="${m.k}"><span class="dc-n">${j + 1}</span><b>${esc(O.STREET[m.s])}: ${m.a}${m.to ? ` ${m.a === "bet" ? "" : "to "}${Co.chips(m.to, r.bl[1])}` : ""}</b><small>${cost(m)}</small>${m.d ? `<span class="st-pill">${DARK}</span>` : gradePill(m.g)}</button></li>`).join("") || `<li><p class="note">${who ? esc(who) : "You"} made no decision in this hand.</p></li>`}</ol>${lost(G)}${G.some(m => m.o === 1) ? '<p class="note">You had their cards open in this hand, so it does not count for your score. The coach speaks as if you could not see them.</p>' : ""}${G.some(m => m.d) ? `<p class="note">“${DARK}”: at that moment you did not know your cards, so nobody grades it.</p>` : ""}</section><div class="stack" id="rp-deep"></div><section class="st-glass st-panel"><h2>All moves</h2><div id="rp-log"></div></section><div class="stack" id="rp-extra">${o.actions || ""}</div></aside></div>`;
  // what "Ask the coach" is about on this page
  window.Ask.item = { kind: "hand", name: o.title, get text() { return `${who ? "The student is looking at a hand that a friend played and shared with the class." : "The student is looking at this hand again."}\n${told(r, G, !!who, Si.review && all)}`; }, get ask() { return [who ? "What was the biggest mistake here?" : "What was my biggest mistake here?", all && Si.review ? "Which of their bets were bluffs?" : "What could the others have had?", "What should I remember from this hand?"]; } };
  $("h1", el).textContent = o.title;
  // a hand from before the prices were kept, or one of a friend: count them now, once for as long as the page is open
  const counted = new Map(), later = (m, T) => { if (!counted.has(m.k)) { let w = []; try { w = priced(T, m.a === "bet" || m.a === "raise" ? m.to : 0, r.y, true); } catch (e) {} counted.set(m.k, w); } const w = counted.get(m.k); return { ...m, w: w.length ? w : null }; };
  const paint = () => {
    const T = Tb.replay(r, k), end = k > n, m = mineAt(k), y = r.y, on = all && Si.review, open = i => i === y || end && r.c[i].length === 2 * Tb.need(T) || on && !T.seats[i].fold && "peek", board = new Set(was >= 0 && k > was ? T.board.slice(Tb.replay(r, was).board.length) : []); if (end && !T.result) { T.over = true; const s = Tb.replay(r, n), x = close_(r, s); if (x === "end") { Tb.settle(s); T.result = s.result; T.seats.forEach((x, i) => { x.stack = s.seats[i].stack; }); } else if (x === "dark") T.seats.forEach((x, i) => { x.stack = r.s[i] + r.w[i]; }); }
    const res = end && T.result, how = end && !res ? close_(r, Tb.replay(r, n)) : "";
    if (on) T.seats.forEach((s, i) => { if (s.pos && i !== y) s.cards = Tb.pairs(all[i]); }); if (all) Si.paint($("#rp-eye", el), !!on);
    $("#rp-table", el).innerHTML = O.html(T, { me: y, faces: true, you: !who, fresh: board, show: open, odds: on && !T.over ? Si.labels(T) : null, air: on, hl: res && T.result.show ? O.winners(T) : null, under: O.holds(T, y, { lead: who && "Holding", who: "The hand at this moment" }) });
    slideTo($("#rp-at", el), k); $("#rp-at", el).setAttribute("aria-valuetext", end ? "End of the hand" : `Move ${k + 1} of ${n}`); $$("[data-k]", el).forEach(b => b.setAttribute("aria-current", String(+b.dataset.k === k)));
    $("#rp-say", el).innerHTML = end ? `<div class="dock-end"><span class="st-outline net" aria-hidden="true">${signed(r.w[y])}</span><div class="de-text"><b>${esc(res ? O.result(T, who ? -1 : y) : how === "dark" ? "It went to a showdown." : `${who || "You"} put it in up to here.`)}</b><small>${seen.length ? `The coach agrees with ${seen.filter(x => x.g === "best").length} of ${plural(seen.length, "decision")}.` : ""}</small></div></div>` : m ? `<div class="verdict big">${pill(m)}<p><b>${who ? esc(who) : "You"} ${Co.did(m, T.bb)}.${Co.better(m, T.bb)}</b>${gave(m)} ${who ? `The coach says: “${esc(m.why)}”` : esc(m.why)}</p></div>` : `<p class="waiting">${T.turn >= 0 ? `${esc(T.seats[T.turn].name)} is next to act.` : ""}</p>`;
    { const d = $("#rp-deep", el), h = m && !m.d ? worths(m.w ? m : later(m, T), T.bb) + (T.game ? ranges(m, T, on) : "") : ""; if (d.dataset.at !== k + String(on)) { d.dataset.at = k + String(on); d.innerHTML = h; } holds(k, on ? all.map(c => Tb.pairs(c)) : null); }
    $("#rp-log", el).innerHTML = O.logHTML(T, y, !who, on); const lg = $(".log", el); lg.scrollTop = lg.scrollHeight; was = k; $$("[data-rp]", el).forEach(b => { if (b.dataset.rp === "1") b.disabled = k > n; if (b.dataset.rp === "0" || b.dataset.rp === "-1") b.disabled = !k; if (b.dataset.rp === "play") { b.innerHTML = icon(auto ? "pause" : "play"); b.setAttribute("aria-label", auto ? "Pause" : "Play the hand"); } });
  };
  const go = j => { k = Math.max(0, Math.min(n + 1, j)); paint(); }, holds = r.g ? () => {} : window.Holds.mount($("#rp-holds", el), r, { who, go: j => { stop(); go(j); } }); $$("[data-rp]", el).forEach(b => b.onclick = () => { const v = b.dataset.rp; if (v === "play") { if (auto) { stop(); return paint(); } if (k > n) k = 0; auto = setInterval(() => { if (!el.isConnected || k > n) { stop(); if (el.isConnected) paint(); return; } go(k + 1); if (mineAt(k)) { stop(); paint(); } }, 1100); return paint(); } stop(); go(v === "0" ? 0 : k + +v); });
  if (all) $("#rp-eye", el).onclick = () => { Si.review = !Si.review; paint(); };
  $("#rp-at", el).oninput = e => { stop(); go(+e.target.value); }; $$("[data-k]", el).forEach(b => b.onclick = () => { stop(); go(+b.dataset.k); }); const first = seen.find(m => m.g === "mistake") || seen.find(m => m.g === "ok") || G[0]; go(first ? first.k : 0); if (o.onMount) o.onMount(el, { at: () => k, item: { r, g: G } });
}
// from: s the last session at a table, c the climb, h the difficult hands
const sessionHand = (no, from) => { const kind = { c: "climb", h: "hard", r: "career", t: "train", p: "place", w: "tape", o: "sol", l: "lake", e: "envelope", b: "big", k: "shake", n: "sketch" }[from], x = kind ? X && X.kind === kind ? X : read(placeOf(kind)) : sitting(); return x && x.hands ? { ...x.hands.find(h => h.no === no), kind: x.kind, week: x.week } : null; };

// the last session at a table, without the hands of the climb and the difficult ones
const sitting = () => X && X.kind !== "climb" && !hard() && !own() ? X : read(KEY), training = () => hard() ? X : read(placeOf("hard"));
window.Tables = { GAMES, gameName, choice, choose, chosen: k => CHOICE[k]()[2], RULE, mine, open, close, start(kind, opt) { clearTimeout(timer); begin(kind, opt); }, buttons, pill, PILL, replay, grades, told, handRow, weekOf, WEEK_HANDS, topicRows, sessionHand, signed, score, bigs, spotName: id => (Hd.spot(id) || { name: "" }).name, get X() { return sitting(); }, get size() { return D && D.bar.isConnected ? D.size : 0; }, get hard() { return training(); }, own: kind => X && X.kind === kind ? X : read(placeOf(kind)), save() { if (X) save(); }, how, hidden: s => secret() && !s.known, tally, worst, judge: m => `${pill(m)}${judge(m)}`, stop() { clearTimeout(timer); }, finish, second, sees: () => !!X && sees(), air: () => X && !X.done ? bluffs().text : "", forget() { X = null; try { [KEY, ...Object.keys(OWN).map(placeOf)].forEach(k => localStorage.removeItem(k)); } catch (e) {} } };
})();
