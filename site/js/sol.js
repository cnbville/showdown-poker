/* Sol, the coach as a person. While a hand is running the coach only speaks about your move (coach.js, tables.js). Between two hands, now and then, it is Sol who speaks: about something you agreed on for today,
   about an earlier hand of yours in the same spot, about something from 30 years behind the tables, or with a question that has two answers. Nobody has to answer, and nobody has to wait.
   Here is who says what and when, without a page, so it also runs in Node (tools/test-sol.js). The texts lie in tales/sol.js. What is kept and what is drawn is in mentor.js. */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, Tb = node ? require("./table.js") : root.Table, B = node ? require("./bots.js") : root.Bots, P = node ? require("./poker.js") : root.Poker, me = 0;
const isObj = o => !!o && typeof o === "object" && !Array.isArray(o), n0 = x => Number.isFinite(x) ? x : 0, dayOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`, nth = n => `${n}${n % 100 > 10 && n % 100 < 14 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th"}`;

/* ---------- what happened in a hand ---------- */
const FACE = "23456789TJQKA", num = c => FACE.indexOf(c[0]) + 2, ids = L => L.map(c => Tb.ID[c]), value = (c, b) => c.length === 2 && b.length > 2 ? Tb.rank(ids([...c, ...b])) : 0, kind = v => v >> 20;
// what lies on the table alone: 0 nothing, 1 a pair, 2 two pair, 3 three of a kind and so on
const bare = b => { if (b.length === 5) return kind(Tb.rank(ids(b))); const n = {}; b.forEach(c => { n[c[0]] = (n[c[0]] || 0) + 1; }); const m = Object.values(n).sort((x, y) => y - x); return m[0] === 4 ? 7 : m[0] === 3 ? 3 : m[0] === 2 ? m[1] === 2 ? 2 : 1 : 0; };
// one card is missing: 4 of one suit, or 4 of 5 in a row, with a card of your own in it
function draw(c, b) { const A = [...c, ...b]; if (c.some(x => A.filter(y => y[1] === x[1]).length === 4)) return true; const N = new Set(A.map(num)), own = c.map(num); if (N.has(14)) N.add(1); if (own.includes(14)) own.push(1); for (let k = 1; k < 11; k++) { const W = [0, 1, 2, 3, 4].map(i => k + i).filter(x => N.has(x)); if (W.length === 4 && W.some(x => own.includes(x))) return true; } return false; }
/* T: the table when the hand is over. o: { open: does the student see everybody's cards now, g: the graded moves, now: Date, x: the sitting (sit) }. Sol only talks about what everybody can see by then.
   Chips are counted in big blinds. Who reads it: the stories in tales/sol.js (w), and note() below */
function facts(T, o) {
  o = o || {}; const s = T.seats[me], R = T.result, bb = T.bb, x = o.x || {}, now = o.now || new Date(), L = T.log, moves = L.filter(e => e.i >= 0 && e.pot), mine = moves.filter(e => e.i === me), g = (o.g || []).filter(m => !m.o && !m.h), c = s.cards.slice().sort((a, b) => num(b) - num(a)), b = T.board, f = { bb, dealt: T.seats.filter(q => q.pos).length, open: !!o.open };
  const raise = e => e.a === "bet" || e.a === "raise", live = T.seats.map((q, i) => i).filter(i => i !== me && T.seats[i].pos && !T.seats[i].fold), away = mine.find(e => e.a === "fold"), pots = R.pots.filter(p => !p.back), got = pots.filter(p => p.win.includes(me));
  // your cards
  f.hi = num(c[0]); f.lo = num(c[1]); f.pair = f.hi === f.lo; f.code = P.codeOf(s.cards);
  // how it ended for you. seen: how many cards lay there when you left, or at the end
  f.net = R.net[me] / bb; f.pot = pots.reduce((a, p) => a + p.size, 0) / bb; f.won = got.length > 0 && R.net[me] > 0; f.split = got.some(p => p.win.length > 1); f.show = !!R.show && !s.fold; f.quiet = f.won && !R.show; f.walk = f.won && !mine.length; f.fold = away ? away.s : -1; f.free = !!away && !away.call;
  f.moves = g.length; f.right = g.length > 0 && g.every(m => m.g === "best"); f.wrong = g.some(m => m.g === "mistake" || m.g === "ok" && m.c >= 1); f.clean = g.length > 3 && f.right; f.slow = Math.max(0, ...g.map(m => n0(m.sec))); f.seen = away ? [0, 3, 4, 5][away.s] : b.length;
  // your hand with the cards that you saw: cat 0 a high card to 8. made: is it more than what lies there for everybody?
  const B0 = b.slice(0, f.seen); f.cat = f.seen > 2 ? kind(value(s.cards, B0)) : -1; f.made = f.cat > 0 && f.cat > bare(B0) ? f.cat : 0;
  f.third = f.pair && f.seen > 2 && b.slice(0, 3).some(q => num(q) === f.hi); f.overcard = f.seen > 2 && b.slice(0, 3).some(q => num(q) === 14); const top = Math.max(0, ...B0.map(num)), held = f.pair ? f.hi : Math.max(0, ...B0.map(num).filter(n => n === f.hi || n === f.lo)); f.weak = f.made === 0 || f.made === 1 && held < top;
  // against the others
  const at = (i, n) => value(T.seats[i].cards, b.slice(0, n)), shown = i => T.seats[i].cards.length === 2 && (f.open || R.show && !T.seats[i].fold), foes = live.filter(shown), lead = n => Math.max(0, ...foes.map(i => at(i, n))), same = i => T.seats[i].cards.map(num).sort().join() === s.cards.map(num).sort().join();
  f.best = f.show && foes.length ? Math.max(...foes.map(i => kind(at(i, b.length)))) : -1; f.four = b.length === 5 && bare(b) < 7 && [f.show ? f.made : 0, f.best].includes(7); f.royal = Math.max(f.show ? f.made : 0, f.best) === 8 && bare(b) < 8;
  if (f.show && foes.length && b.length === 5) { const a4 = value(s.cards, b.slice(0, 4)), b4 = lead(4), a5 = value(s.cards, b), b5 = lead(5); f.stolen = a4 > b4 && a5 < b5 && f.net <= -8; f.saved = a4 < b4 && a5 > b5 && f.net >= 8; f.twin = foes.some(i => at(i, 5) === a5 && same(i)); }
  f.beaten = f.show && !got.length && f.made > 3 && f.net <= -15;
  // a hand that you gave up: would it have won, or was it beaten already?
  if (away && away.s && foes.length && R.show && b.length === 5) f.gave = value(s.cards, b) >= lead(5) && f.pot >= 10; if (away && away.s && f.made > 0) { const by = moves.filter(e => e.s === away.s && raise(e) && e.i !== me).pop(); f.spared = !!by && shown(by.i) && at(by.i, f.seen) > value(s.cards, B0); }
  // stories that were told with chips
  const mybet = mine.filter(e => e.s && raise(e)).pop(), lie = mybet ? B.bluffed(T, mybet) === 1 : false, last = moves.filter(e => e.a === "fold").pop(), w = got.length || !pots[0] ? -1 : pots[0].win[0], theirs = w >= 0 ? moves.filter(e => e.i === w && e.s && raise(e)).pop() : null;
  f.pushed = !!mybet; f.bluffed = f.quiet && lie && !!last && moves.indexOf(last) > moves.indexOf(mybet); f.caught = f.show && !got.length && lie; f.robbed = !!away && away.s > 0 && !R.show && f.open && last === away && !!theirs && B.bluffed(T, theirs) === 1; f.leap = mine.some(e => e.all && raise(e));
  const call = mine.filter(e => e.s === 3 && e.a === "call").pop(); f.hero = !!call && call.call >= .4 * (call.pot - call.call) && f.won && f.show && f.weak; f.sunk = f.show && !got.length && f.net <= -8 && g.some(m => m.s > 1 && m.a === "call" && m.g === "mistake");
  f.trap = f.won && f.net >= 8 && mine.some((e, k) => e.s && e.a === "check" && mine.slice(k + 1).some(q => q.s === e.s && raise(q))); f.price = !f.won && f.made === 0 && f.fold !== 1 && mine.some(e => (e.s === 1 || e.s === 2) && e.a === "call" && draw(s.cards, b.slice(0, e.s + 2)) && g.some(m => m.g === "best" && m.a === "call" && m.s === e.s));
  // the table
  const pre = L.filter(e => !e.s && e.pot), first = new Set(L.filter(e => e.s === 1 && e.i >= 0).map(e => e.i)); f.war = pre.filter(e => e.a === "raise").length > 3; f.soup = !pre.some(e => e.a === "raise") && first.size > 3 && first.has(me); f.asleep = b.length === 5 && f.show && !moves.some(e => e.s && raise(e));
  f.over = moves.some(e => e.s && e.a === "bet" && e.pot >= 4 * bb && e.n > 1.4 * e.pot); f.tiny = moves.some(e => e.s && e.a === "bet" && e.i !== me && e.pot >= 6 * bb && e.n < .2 * e.pot); f.jam = !!R.show && !s.fold && live.length > 1 && L.filter(e => e.all && !T.seats[e.i].fold).length > 1;
  const suits = {}; b.forEach(q => { suits[q[1]] = (suits[q[1]] || 0) + 1; }); f.suit4 = Math.max(0, ...Object.values(suits)) > 3;
  const out = (R.out || []).filter(i => i !== me); f.gone = (R.out || []).includes(me); f.knock = out.length === 1 && R.net[me] > 0; f.left = out.length > 0 && R.net[me] <= 0 && !f.gone; f.who = out.map(i => T.seats[i].name).join(" and "); f.has = out.length > 1 ? "have" : "has"; f.end = !!T.end && s.place === 1; f.stack = s.stack / bb;
  // the sitting so far, this hand included
  f.start = x.from || s.stack - R.net[me]; f.times = f.start > 0 ? s.stack / f.start : 1; const y = step(x, f, now); f.n = y.n; f.dry = y.dry; f.run = y.run; f.takes = y.takes.length; f.same = !!x.code && x.code === f.code && x.n > 0; f.tower = f.times >= 2.5 && f.dealt > 2; f.back = y.low <= 8 && f.stack >= 40; f.two = f.dealt === 2 && T.seats.length > 2 && !x.two; f.mins = (now - y.at) / 6e4;
  // the clock and the calendar
  const m = now.getMonth() + 1, d = now.getDate(); f.hour = now.getHours(); f.week = now.getDay(); f.month = m; f.day = m === 12 && d === 31 || m === 1 && d === 1 ? "newyear" : m === 12 && d > 23 && d < 27 ? "christmas" : d === 13 && f.week === 5 ? "fri13" : ""; return f;
}
/* What is remembered of a sitting at one table, beside the table itself (X.sol). n: hands, at: when it began, from: chips at the beginning, low: the fewest you had, in big blinds, dry: hands in a row that you left before the flop, run: won in a row,
   takes: the last hands won without showing a card, code: your last two cards, two: have there been only two players, quiet: hands since Sol said something, words: how often so far, now: what is being said, bye: the goodbye */
const sit = o => ({ n: 0, at: 0, from: 0, low: 1e9, dry: 0, run: 0, takes: [], code: "", two: false, quiet: 9, words: 0, ...(isObj(o) ? o : {}) });
// one hand later. Gives back a new sitting and leaves the old one alone
function step(x, f, now) { const y = sit(x); y.n++; y.at = y.at || +(now || new Date()); y.from = y.from || f.start || 0; y.dry = f.fold === 0 && f.net > -1.01 ? y.dry + 1 : 0; y.run = f.won ? y.run + 1 : 0; y.takes = [...y.takes, ...(f.quiet && !f.walk ? [y.n] : [])].filter(k => y.n - k < 10); y.low = Math.min(y.low, f.stack || 1e9); y.code = f.code; y.two = y.two || f.dealt === 2; y.quiet++; return y; }

/* ---------- the texts ---------- */
const K = { places: {}, stories: [], talks: [], notes: {}, pacts: {}, hello: [], ends: {}, game: {} }, BY = {};
// from tales/sol.js. What somebody has heard hangs on the ids of the stories and the talks, so they never change
function tells(o) { for (const k in o) { if (Array.isArray(K[k])) K[k].push(...o[k]); else Object.assign(K[k], o[k]); } [...K.stories, ...K.talks].forEach(s => { BY[s.id] = s; }); }
// {name} and so on: what is known when it is said
const fill = (t, v) => String(typeof t === "function" ? t(v || {}) : t).replace(/\{(\w+)\}/g, (a, k) => v && v[k] != null ? v[k] : a);

/* ---------- what Sol knows about you ---------- */
/* n: hands together, f: how many of them you folded before the flop, row: right decisions in a row, told: { story: day }, said: { talk: [answer, day] }, asked: { talk: how often without an answer }, used: { remark: the hand in which it was last said }, back: hands that were brought up again,
   pact: what you agreed on: { id: the habit, day, n: how often it came up, x: how often it went wrong }, no: the day on which Sol has offered one, because once a day is enough, kept: how many went right, last: when each kind of thing was last said, counted in hands,
   lost: tables in a row that cost you chips, much: 2 often, 1 now and then, 0 never, seen: the last hand, met: the first one, game: the games against Sol { n, w: how many you won }, chip: the day on which you got it */
const DAY = /^\d{4}-\d\d-\d\d$/, ID = /^[a-z0-9-]{1,24}$/;
function tidy(raw) {
  const S = { v: 1, met: 0, seen: 0, n: 0, f: 0, row: 0, told: {}, said: {}, asked: {}, used: {}, back: [], pact: null, no: "", kept: 0, last: {}, lost: 0, much: 2, game: { n: 0, w: 0 }, chip: "" }; if (!isObj(raw)) return S;
  for (const k of ["met", "seen", "n", "f", "row", "kept", "lost"]) S[k] = Math.max(0, Math.floor(n0(raw[k]))); for (const k of ["no", "chip"]) if (DAY.test(raw[k])) S[k] = raw[k]; if ([0, 1, 2].includes(raw.much)) S.much = raw.much;
  if (isObj(raw.told)) for (const k in raw.told) if (ID.test(k)) S.told[k] = String(raw.told[k]).slice(0, 10); if (isObj(raw.said)) for (const k in raw.said) { const a = raw.said[k]; if (ID.test(k) && Array.isArray(a)) S.said[k] = [Math.max(0, n0(a[0])), String(a[1]).slice(0, 10)]; }
  for (const k of ["asked", "last", "used"]) if (isObj(raw[k])) for (const j in raw[k]) if (ID.test(j)) S[k][j] = n0(raw[k][j]); if (Array.isArray(raw.back)) S.back = raw.back.filter(x => typeof x === "string" && x.length < 25).slice(-90);
  if (isObj(raw.pact) && K.pacts[raw.pact.id] && DAY.test(raw.pact.day)) S.pact = { id: raw.pact.id, day: raw.pact.day, n: n0(raw.pact.n), x: n0(raw.pact.x) }; if (isObj(raw.game)) S.game = { n: n0(raw.game.n), w: n0(raw.game.w) }; return S;
}
// two copies of it, from two devices: nothing that was told is told again
function merge(a, b) { a = tidy(a); b = tidy(b); const o = a.seen >= b.seen ? a : b, q = o === a ? b : a; return { ...o, told: { ...q.told, ...o.told }, said: { ...q.said, ...o.said }, n: Math.max(a.n, b.n), f: a.n >= b.n ? a.f : b.f, kept: Math.max(a.kept, b.kept), met: Math.min(a.met || b.met, b.met || a.met), game: (a.game.n > b.game.n ? a : b).game, chip: (a.game.n > b.game.n ? a : b).chip }; }
const told = S => K.stories.filter(s => S.told[s.id]).length;
// a hand together: what is counted of it
function meet(S, f, g, now) { S.n++; S.met = S.met || +now; S.seen = +now; if (f.fold === 0) S.f++; for (const m of g || []) if (!m.o && !m.h) S.row = m.g === "best" ? S.row + 1 : 0; }

/* ---------- what is said ---------- */
/* GAP: so many hands pass before Sol says something of the same kind again: [a few words, a story, a question], by how much Sol may talk. With every story that is told the next one takes longer, so that they last. A story that fits a rare hand (r 3) does not wait for that.
   LEAVE: so many hands of silence after every word. AGAIN: a small remark comes back after so many hands at the earliest. ASK: a question without an answer is asked once more after so many hands */
const GAP = { 2: [4, 6, 10], 1: [10, 14, 20] }, ODDS = { 1: .35, 2: .7, 3: 1 }, LEAVE = 2, PAST = { 2: 12, 1: 30 }, EACH = [3, 5, 8, 12, 17, 23, 30], AGAIN = 400, ASK = 90;
const since = (S, k) => S.last[k] == null ? 1e9 : S.n - S.last[k], mark = (S, k) => { S.last[k] = S.n; };
// what you agreed on for today
const pact = (S, day) => S.pact && S.pact.day === day ? S.pact : null;
/* S: what Sol knows, x: the sitting, f: the facts of the hand, all three already counted. e: { r: dice, day, work: the habit that is being worked on, hit: { id, bad } when the habit of the agreement came up in this hand, past: an earlier hand of yours to compare with { id, t },
   knows(lesson), v: what can be filled into a text, other: somebody else has something to say first }. Gives back null or { k: hit, pact, past, story, talk or note, id, t, o: the answers } */
function speak(S, x, f, e) {
  const r = e.r || Math.random, G = GAP[S.much]; if (!G || e.other) return null; const v = { ...(e.v || {}), ...f, day: e.day, cal: f.day, row: S.row, S }, item = (k, id, t, o, w) => ({ k, id, t: fill(t, w || v), ...(o ? { o: o.map(a => fill(a[0], w || v)) } : {}) }), quiet = x.quiet, one = L => L[Math.min(L.length - 1, Math.floor(r() * L.length))];
  // what you agreed on: a word when it comes up, but not every time
  const p = pact(S, e.day); if (p && e.hit && e.hit.id === p.id) { const L = K.pacts[p.id], good = !e.hit.bad, k = good ? p.n - p.x : p.x, w = { n: p.n, x: p.x, r: p.n - p.x, nth: nth(p.n - p.x) }; if (k === 1) return item("hit", good ? "good" : "bad", L[good ? 1 : 2], null, w); if (good ? EACH.includes(k) : k < 5) { const M = K.ends[good ? "again" : "slip"]; return item("hit", good ? "good" : "bad", M[(k + S.kept) % M.length], null, w); } }
  // you have just met
  if (!S.said.hello && (S.asked.hello || 0) < 3) return x.n > 1 && quiet >= LEAVE ? item("talk", "hello", BY.hello.t, BY.hello.o) : null;
  const T = K.talks.filter(t => !S.said[t.id] && (t.arc || (S.asked[t.id] || 0) < 2) && since(S, "q-" + t.id) >= ASK && t.when(S, f, v)), must = T.find(t => t.now) || since(S, "talk") >= G[2] && T.find(t => t.arc); if (must && quiet >= 1) return item("talk", must.id, must.t, must.o);
  // one thing for today
  if (!p && x.n > 2 && S.no !== e.day && e.work && K.pacts[e.work] && !f.gone && !f.end && quiet >= LEAVE) return item("pact", e.work, K.pacts[e.work][0], K.ends.offer);
  if (e.past && quiet >= LEAVE && since(S, "past") >= PAST[S.much]) return item("past", String(e.past.id), e.past.t);
  // what this hand reminds Sol of
  const M = K.stories.filter(s => !S.told[s.id] && (!s.after || !e.knows || e.knows(s.after)) && s.w(f)), top = Math.max(0, ...M.map(s => s.r)), C = M.filter(s => s.r === top); if (C.length && (top === 3 ? quiet >= 1 : quiet >= LEAVE && since(S, "story") >= G[1] + told(S) / 4) && r() < ODDS[top] * (S.much > 1 || top === 3 ? 1 : .6)) { const s = one(C); return item("story", s.id, s.t); }
  if (T.length && quiet >= LEAVE && since(S, "talk") >= G[2] && r() < .5) { const t = one(T); return item("talk", t.id, t.t, t.o); }
  // a few words
  const k = note(f, S); if (k && quiet >= LEAVE && since(S, "note") >= G[0] && r() < .5) { const L = K.notes[k].map((t, i) => [k + i, t]).filter(([id]) => S.used[id] == null || S.n - S.used[id] >= AGAIN); if (L.length) { const [id, t] = one(L); return item("note", id, t); } }
  return null;
}
// which small remark fits, the most special one first
function note(f, S) {
  const kind = f.walk || f.gone || f.end ? "" : f.split && f.show ? "split" : f.knock ? "knock" : f.bluffed ? f.right ? "bluff" : "lucky" : f.caught ? f.right ? "tried" : "caught" : f.stolen && f.right ? "river" : f.saved ? "luck" : f.hero && f.right ? "eyes" : f.spared && f.right ? "spared" : f.net >= 20 && !f.wrong ? "big" : f.net <= -20 ? f.right ? "hurt" : f.wrong ? "cost" : "" : f.dry > 4 ? "wait" : f.quiet && f.right ? "take" : "";
  return kind === "cost" && S && S.said.straight && S.said.straight[0] === 1 ? "nicely" : kind;
}
// it was said: what has to be remembered of it
function heard(S, x, it, day) {
  x.quiet = 0; x.words++; mark(S, it.k); if (it.k === "story") S.told[it.id] = day; else if (it.k === "talk") { S.asked[it.id] = (S.asked[it.id] || 0) + 1; mark(S, "q-" + it.id); if (BY[it.id].arc) mark(S, "arc"); } else if (it.k === "note") S.used[it.id] = S.n; else if (it.k === "pact") S.no = day; else if (it.k === "past") S.back = [...S.back, it.id].slice(-90); return it;
}
// an answer, by its number. Gives back what Sol says to it. v: as in speak
function answer(S, it, i, day, v) {
  if (it.k === "pact") { if (!i) S.pact = { id: it.id, day, n: 0, x: 0 }; const L = K.ends[i ? "later" : "deal"]; return fill(L[S.n % L.length], v); }
  const t = BY[it.id]; if (!t || !t.o || !t.o[i]) return ""; S.said[it.id] = [i, day]; delete S.asked[it.id]; return fill(t.o[i][1], { ...v, S });
}
// the habit of the agreement came up in a hand
function count(S, hit, day) { const p = pact(S, day); if (p && hit && hit.id === p.id) { p.n++; if (hit.bad) p.x++; } }
// the end of a sitting: a sentence or two. o: { day, win: the table is yours, out: you have no chips left, n: hands, net }
function goodbye(S, o, r) {
  r = r || Math.random; const p = pact(S, o.day), E = K.ends, one = L => L[Math.min(L.length - 1, Math.floor(r() * L.length))], v = p ? { n: p.n, r: p.n - p.x, x: p.x } : {}, good = p && p.n ? (p.n - p.x) / p.n : 0; if (o.n > 5) S.lost = o.net < 0 ? S.lost + 1 : 0; if (p && p.n && !p.x) S.kept++;
  return [p && o.n > 5 ? fill(one(!p.n ? E.none : !p.x ? E.all : good >= .66 ? E.most : good >= .34 ? E.half : E.few), v) : "", fill(one(o.win ? E.win : o.out ? E.out : o.n < 6 ? E.short : E.bye), o)].filter(Boolean).join(" ");
}
// the first words at a table
function hello(o, r) {
  r = r || Math.random; const h = o.hour, L = K.hello.filter(([w]) => w === "any" || w === (h < 5 ? "night" : h < 11 ? "morning" : h < 18 ? "day" : "evening") || w === "sunday" && o.week === 0); return L.length ? fill(L[Math.min(L.length - 1, Math.floor(r() * L.length))][1], o) : "";
}
/* ---------- one game ---------- */
/* The end of the longer story: 2 chairs, CHIPS for each, the blinds go up every PER hands, and whoever has all the chips takes the chip. Sol is a player who thinks (mind.js) and who changes style against you (adapt in bots.js).
   And Sol has stood behind your chair: what a table remembers of somebody (mem in bots.js) is there from the first hand on, taken from your last table. Closed cards are closed, for Sol too.
   o: { seed, mem: what your last table remembers of you, hand: how many hands were played there } */
const CHIPS = 5000, PER = 10;
function table(o) {
  o = o || {}; const T = Tb.create({ kind: "sng", stack: CHIPS, per: PER, seed: o.seed == null ? Date.now() >>> 0 : o.seed, seats: [{ name: "You", you: true }, { name: "Sol", style: "tag" }] });
  Object.assign(T.seats[1], { mind: 1, base: "tag", temper: 0, gear: "", adapt: true, known: true }); T.prizes = [100];
  if (Array.isArray(o.mem)) T.seats[me].mem = o.mem.filter(m => Array.isArray(m) && Number.isFinite(m[0]) && typeof m[1] === "string").map(([h, ...x]) => [h - n0(o.hand), ...x]).filter(([h]) => h > -30 && h <= 0); return T;
}
// what else can be seen of a hand when Sol sits across from you
function across(T, f, G) {
  const L = T.log.filter(e => e.i === 1 && e.s && (e.a === "bet" || e.a === "raise")), last = L[L.length - 1], lie = !!last && B.bluffed(T, last) === 1, s = T.seats[1];
  return { ...f, sly: f.show && f.won && lie, gift: f.quiet && !f.walk && T.log.some(e => e.i === 1 && e.a === "fold" && e.s > 1), low: s.stack > 0 && s.stack <= 10 * T.bb && T.seats[me].stack > s.stack, few: T.seats[me].stack > 0 && T.seats[me].stack <= 10 * T.bb && s.stack > T.seats[me].stack, h: G.n, folds: G.folds };
}
/* What Sol says after a hand of the game. G: { n: hands, said: [ids], last: the hand in which Sol spoke, folds: hands in a row that you left before the flop }, f: from across, hits: your habits in this hand [{ id, bad }], work: the habit that your file is working on.
   Every sentence comes once in a game, the rare ones first */
function chat(G, f, hits, work, r) {
  r = r || Math.random; if (f.end || f.gone || G.n - G.last < 3 && !(f.big && G.n - G.last > 1)) return ""; const h = (hits || []).find(x => x.id === work), v = { ...f, bad: !!h && h.bad, good: !!h && !h.bad, any: (hits || []).some(x => x.bad) };
  const L = (K.game.talk || []).filter(x => !G.said.includes(x.id) && x.w(v)), top = Math.max(0, ...L.map(x => x.r)), C = L.filter(x => x.r === top); if (!C.length || r() > [0, .35, .7, 1][top]) return ""; const x = C[Math.min(C.length - 1, Math.floor(r() * C.length))]; G.said.push(x.id); G.last = G.n; return fill(x.t, v);
}
// a game is over: who has the chip now. Gives back what Sol says to it, and what it says before the next one
function settle(S, won, day, r) { const first = won ? !S.game.w : S.game.n === S.game.w, k = won ? "win" : "lose", L = K.game[k], had = !!S.chip; S.game.n++; if (won) { S.game.w++; S.chip = day; } else S.chip = ""; r = r || Math.random; return { won: !!won, first, had, t: first ? K.game[k + "1"] : L[(won ? S.game.w : S.game.n - S.game.w) % L.length] }; }
const before = S => { const L = K.game[!S.game.n ? "first" : S.chip ? "yours" : "mine"] || [""]; return L[S.game.n % L.length]; };

const Sol = { table, across, chat, settle, before, CHIPS, PER, facts, sit, step, meet, tells, fill, tidy, merge, told, speak, heard, answer, count, pact, goodbye, hello, note, dayOf, nth, K, BY, GAP };
if (node) module.exports = Sol; else root.Sol = Sol;
})(typeof self !== "undefined" ? self : this);
