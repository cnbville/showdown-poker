/* The career: six rooms, your own money, and people who remember you. It is played in seasons. Five people belong to a room, and you are the sixth. Every night you have one of them as your opponent, everybody meets
   everybody twice, and the standings decide who goes up a room and who goes down. Between two seasons the night train leaves (train.js). This file knows the rules: who sits where tonight, what a seat costs, what a hand
   changes, how the matches against the five hosts work, what happens between two nights. The pages are in street.js, the table itself is the one of tables.js, the people are in people.js and what they ask of you is in missions.js.
   Everything here works on two plain objects: R, the career, saved by store.js after every hand, and X, the table of tonight, saved by tables.js. No page in here, so it also runs in Node (tools/career-rates.js). */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, get = (f, n) => node ? require(f) : root[n];
const P = get("./poker.js", "Poker"), Tb = get("./table.js", "Table"), B = get("./bots.js", "Bots"), Co = get("./coach.js", "Coach"), Pe = get("./people.js", "People"), Ms = get("./missions.js", "Missions"), Pk = get("./perks.js", "Perks"), Nt = get("./nights.js", "Nights"), Sch = get("./schemes.js", "Schemes");
if (node) ["home", "kitchen2", "bar2", "club2", "casino2", "big2"].filter(f => require("fs").existsSync(`${__dirname}/../tales/${f}.js`)).forEach(f => require(`../tales/${f}.js`));
const { ROOMS, CAST, BOSSES } = Pe, { mix } = Tb;
/* Money in cents. HANDS: how long a night is. TAIL: the last hands of it, for people who get tired. CLEAN: how good your decisions have to be for the point for clean play, by room, out of 100. The computer players are graded by the same coach */
const START = 10000, LOAN = 2000, HANDS = Nt.HANDS, TAIL = Nt.TAIL, CHIPS = Nt.CHIPS, VOUCH = 3, CLEAN = [82, 84, 85, 86, 87, 0], NIGHTS = 10, FIRST = 5, me = 0, YOU = "you", NEW = "new";
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), int = (v, lo, hi, d) => Number.isFinite(v) ? clamp(Math.round(v), lo, hi) : d;
// cents in words: 40¢, $12, $12.50, $1,200
const usd = c => { const n = Math.abs(Math.round(c)), s = c < 0 ? "\u2212" : ""; return n < 100 && n ? `${s}${n}\u00a2` : `${s}$${n % 100 && n < 100000 ? (n / 100).toFixed(2) : Math.round(n / 100).toLocaleString("en-US")}`; };
const sign = c => Math.round(c) > 0 ? "+" + usd(c) : usd(c);

/* ---------- the career ---------- */
/* d: the day. m: money at home. out: what lies on the table right now, at: which table that is. open: the highest room whose door is open. ph: "season", "final" when the last night is over and the matches come, "break" between two seasons.
   sc: how many seasons there were, sn: the one that is running (see season). fin: how the last one ended (see finish). p: people, see one(). im: what a room has seen of you in the last hands (Bots.remember).
   st: by room, hands, decisions, points and money won. me: how you play, over all rooms: hands, entered, raised, bets after the flop, calls, bets faced, folds to them, showdowns. boss: by room, how often you tried, and the day you won.
   cup: best place and wins, by tournament. log: what happened lately [day, room, kind, money, hands, score, won]. now: what waits for an answer. owe: who gives you something back, or gets something, and when. shot: a room where a chair is free for one night.
   more: extra hints for one night. back: who pays your next seat. half: friends pay half of the next match. perk: what you have brought home from the train. gold: the golden ticket, tr: the train you are on (train.js), went: the season after which you took it.
   wn: how far you are in the written nights of each place (nights.js), mk: what you once decided there, cards: the cards of the torn deck that you have, and since when, negative when somebody else has got it from you.
   due: by room, may you play the host: 0 not yet, 1 yes, 2 you have had your try for now. nb: what you have found out about the plans of somebody, with the notes about it (schemes.js: out, book, plot). pl: how far you are in the places of the journey, go: where you are right now (places.js) */
const fresh = seed => ({ v: 1, seed: (seed == null ? Math.random() * 4294967296 : seed) >>> 0, d: 1, m: START, out: 0, at: null, open: 0, ph: "break", sc: 0, sn: null, fin: null, p: {}, im: {}, st: ROOMS.map(() => [0, 0, 0, 0]), me: [0, 0, 0, 0, 0, 0, 0, 0], boss: BOSSES.map(() => [0, 0]), cup: {}, log: [], past: [], seen: {}, now: "", owe: [], debt: 0, top: START, shot: 0, more: 0, back: "", half: 0, tip: 0, perk: "", gold: 0, tr: null, went: 0, champ: 0, bets: [0, 0], wn: {}, mk: {}, cards: {}, due: BOSSES.map(() => 0), nb: {}, pl: {}, go: "" });
// what other files keep in the career. They say themselves what of it is good: f(what was saved, the career)
const also = [];
// h: hands together, w: money you have won from them, b: bluffs they have seen, s: missions done, q: how far the next one is, on: what that mission keeps, r: right guesses about their cards, n: all of them, k: do you know their habit, a: nights won against them, z: lost
const one = () => ({ h: 0, w: 0, b: 0, s: 0, q: 0, on: 0, r: 0, n: 0, k: 0, a: 0, z: 0 }), person = (R, id) => R.p[id] = R.p[id] || one(), of = (R, id) => R.p[id] || one();
// what was saved may come from somewhere else, or from an older version: whatever does not fit is replaced
function fix(x) {
  if (!x || typeof x !== "object" || x.v !== 1) return null; const f = fresh(1), nums = (a, n, hi) => Array.from({ length: n }, (_, i) => int((Array.isArray(a) ? a : [])[i], -hi, hi, 0)), out = { ...f }, ids = [YOU, NEW, ...Pe.IDS];
  out.seed = int(x.seed, 0, 4294967295, 1); for (const [k, lo, hi] of [["d", 1, 1e5], ["m", 0, 1e10], ["out", 0, 1e10], ["open", 0, 5], ["sc", 0, 1e5], ["debt", 0, 1e6], ["top", 0, 1e10], ["shot", 0, 5], ["more", 0, 9], ["half", 0, 1], ["tip", 0, 9], ["gold", 0, 1], ["went", 0, 1e5], ["champ", 0, 1e5]]) out[k] = int(x[k], lo, hi, f[k]);
  out.at = x.at && typeof x.at === "object" ? { k: ["night", "guest", "duel", "cup", "last"].includes(x.at.k) ? x.at.k : "night", r: int(x.at.r, 0, 5, 0) } : null;
  for (const id of Pe.IDS) if (x.p && x.p[id] && typeof x.p[id] === "object") { const y = x.p[id], z = out.p[id] = one(); for (const k in z) z[k] = int(y[k], k === "w" ? -1e10 : 0, 1e10, 0); z.s = Math.min(2, z.s); z.k = Math.min(1, z.k); }
  for (const r of ROOMS) { const a = x.im && x.im[r.id]; if (Array.isArray(a)) out.im[r.id] = a.filter(e => Array.isArray(e) && Number.isFinite(e[0]) && typeof e[1] === "string" && e[1].length === 1).slice(-90).map(e => e.length > 2 ? [int(e[0], -99, 0, 0), e[1], int(e[2], 2, 6, 6)] : [int(e[0], -99, 0, 0), e[1]]); }
  out.st = ROOMS.map((_, i) => { const a = (x.st || [])[i], n = nums(a, 4, 1e10); n[2] = int((Array.isArray(a) ? a[2] : 0) * 2, 0, 1e10, 0) / 2; return n; }); out.me = nums(x.me, 8, 1e7); out.boss = BOSSES.map((_, i) => nums((x.boss || [])[i], 2, 1e5)); out.bets = nums(x.bets, 2, 1e6);
  if (x.cup && typeof x.cup === "object") for (const k in x.cup) if (/^[a-z]{2,12}$/.test(k)) out.cup[k] = nums(x.cup[k], 2, 1e4);
  if (x.seen && typeof x.seen === "object") for (const k of Object.keys(x.seen).slice(0, 60)) if (/^[a-z]{2,12}$/.test(k)) out.seen[k] = int(x.seen[k], 0, 1e5, 0);
  out.log = (Array.isArray(x.log) ? x.log : []).slice(0, 60).filter(Array.isArray).map(a => nums(a, 7, 1e10)); out.past = (Array.isArray(x.past) ? x.past : []).slice(0, 40).filter(Array.isArray).map(a => nums(a, 6, 1e6));
  out.now = typeof x.now === "string" && /^[a-z]{0,12}$/.test(x.now) ? x.now : ""; out.back = typeof x.back === "string" && CAST[x.back] ? x.back : ""; out.owe = (Array.isArray(x.owe) ? x.owe : []).filter(a => Array.isArray(a) && CAST[a[0]]).slice(0, 6).map(a => [a[0], int(a[1], -1e7, 1e7, 0), int(a[2], 0, 1e5, 0)]); out.perk = Pk.byId[x.perk] ? x.perk : "";
  out.due = BOSSES.map((_, i) => int((Array.isArray(x.due) ? x.due : [])[i], 0, 2, 0)); for (const id in Nt.BOOK) { const a = x.wn && x.wn[id]; if (Array.isArray(a)) out.wn[id] = [int(a[0], 0, Nt.BOOK[id].nights.length, 0), int(a[1], 0, 2 ** 30, 0)]; }
  if (x.mk && typeof x.mk === "object") for (const k of Object.keys(x.mk).slice(0, 200)) if (/^[a-z]\w{0,15}$/.test(k) && x.mk[k]) out.mk[k] = 1; if (x.cards && typeof x.cards === "object") for (const k in x.cards) if (/^[2-9TJQKA][shdc]$/.test(k)) out.cards[k] = int(x.cards[k], -1e5, 1e5, 0);
  if (x.nb && typeof x.nb === "object") for (const id of Pe.IDS) if (x.nb[id] && typeof x.nb[id] === "object" && JSON.stringify(x.nb[id]).length < 4000) out.nb[id] = x.nb[id];
  const s = x.sn; if (s && typeof s === "object" && Array.isArray(s.who) && s.who.length === 5 && s.who.every(id => ids.includes(id)) && s.t) { out.sn = { n: int(s.n, 1, 1e5, 1), r: int(s.r, 0, 4, 0), k: int(s.k, 0, NIGHTS, 0), len: s.len === FIRST ? FIRST : NIGHTS, who: s.who.slice(), fee: int(s.fee, 0, 1e7, 0), cup: int(s.cup, 0, 1, 0), sos: int(s.sos, 0, 1, 0), t: Object.fromEntries([YOU, ...s.who].map(id => [id, nums(s.t[id], 5, 1e6)])), res: (Array.isArray(s.res) ? s.res : []).slice(0, NIGHTS).filter(Array.isArray).map(a => nums(a, 5, 1e6)), w: (Array.isArray(s.w) ? s.w : []).slice(0, NIGHTS).map(k => int(k, -1, 29, -1)), ch: Array.isArray(s.ch) ? [int(s.ch[0], 0, NIGHTS, 0), int(s.ch[1], 0, 5, 0)] : null }; }
  const e = x.fin; if (e && typeof e === "object" && out.sn) out.fin = { place: int(e.place, 1, 6, 6), up: int(e.up, 0, 1, 0), host: int(e.host, 0, 1, 0), down: int(e.down, 0, 1, 0), last: int(e.last, 0, 1, 0), prize: int(e.prize, 0, 1e8, 0), quit: int(e.quit, 0, 1, 0), won: int(e.won, 0, 1, 0) };
  out.ph = out.sn && ["season", "final"].includes(x.ph) && (x.ph === "season" || out.fin) ? x.ph : "break"; out.tr = x.tr && typeof x.tr === "object" && JSON.stringify(x.tr).length < 6000 ? x.tr : null; also.forEach(f => f(x, out)); return out;
}
const total = R => R.m + R.out, vouched = (R, i) => ROOMS[i].regs.filter(id => of(R, id).s >= 2), beaten = (R, i) => i < 5 && R.boss[i][1] > 0;
// how many evenings you could pay for in a room
const seats = (R, i) => Math.floor(total(R) / ROOMS[i].buy);

/* ---------- a season ---------- */
/* who: the five others in the order in which you meet them, the host of the room last. A room with only four people of its own gets somebody new for the season, in the casino somebody else every night.
   t: the standings, by person: points, nights won, nights lost, points for clean play, chips. res: your nights [won 1, lost -1, your chips, theirs, points, score]. The first season is a short one: everybody meets everybody once.
   w: which night of the book each night is (nights.js), or -1 for one that is drawn. ch: [night, what you chose in it before you sat down].
   Everybody puts half a seat into the jar at the start. First place gets two thirds of it, second place the rest */
const jar = R => R.sc ? 1 : 0;
function season(R, i) {
  const r = ROOMS[i], g = P.seeded(mix(R.seed, R.sc + 1, i, 5)), told = Nt.fresh(R, r.id), who = told ? Nt.BOOK[r.id].who.slice() : P.shuffle(r.regs.length > 3 ? r.regs.slice() : [...r.regs, NEW], g); if (!told) who.push(r.boss); const fee = Math.min(R.m, jar(R) * r.buy / 2);
  R.m -= fee; R.sc++; R.sn = { n: R.sc, r: i, k: 0, len: R.sc === 1 ? FIRST : NIGHTS, who, fee, cup: 0, sos: 0, t: Object.fromEntries([YOU, ...who].map(id => [id, [0, 0, 0, 0, 0]])), res: [], w: [], ch: null }; R.sn.w = Nt.plan(R, r.id, who, R.sn.len); R.due = R.due.map(x => x ? 1 : 0); R.fin = null; R.ph = "season"; R.shot = 0; return R.sn;
}
/* Who plays against whom: a round of five nights in which everybody meets everybody. The others play their matches at the same table, so nothing about the standings is made up */
function pairs(sn, k) { const w = sn.who, r = (k == null ? sn.k : k) % 5, at = j => w[(r + j) % 5]; return [[YOU, w[r]], [at(1), at(4)], [at(2), at(3)]]; }
// the last night of a season counts double
const double = (sn, k) => (k == null ? sn.k : k) === sn.len - 1 ? 2 : 1;
const foe = (sn, k) => pairs(sn, k)[0][1];
function standings(sn) { return Object.entries(sn.t).map(([id, [p, w, l, c, chips]]) => ({ id, p, w, l, c, chips })).sort((a, b) => b.p - a.p || b.w - a.w || b.chips - a.chips).map((x, k) => ({ ...x, place: k + 1 })); }
const place = sn => standings(sn).find(x => x.id === YOU).place;
/* The last night is over, or you cannot pay for a seat any more (quit). up: the next door opens. host: the host plays you for it. down: you go down a room. last: there is a chair for you at the last table */
function finish(R, quit) {
  const sn = R.sn, i = sn.r, p = quit ? 6 : place(sn), pot = 6 * sn.fee, prize = p === 1 ? Math.round(pot * 2 / 3) : p === 2 ? Math.round(pot / 3) : 0, top = R.open === i, up = p === 1 && top, down = p === 6 && i > 0 && top; R.m += prize; if (!quit && (p <= 2 || vouched(R, i).length >= VOUCH)) R.due[i] = 1;
  R.fin = { place: p, prize, quit: quit ? 1 : 0, up: up ? 1 : 0, down: down ? 1 : 0, host: !down && !quit && !beaten(R, i) && R.due[i] ? 1 : 0, last: 0, won: 0 }; if (up) R.open = i + 1; if (down) R.open = i - 1; if (R.open === 5 && i === 4 && !quit) R.fin.last = 1;
  R.past.unshift([sn.n, i, p, sn.t[YOU][0], sn.t[YOU][1], sn.t[YOU][2]]); R.past.length = Math.min(R.past.length, 40); R.ph = "final"; R.perk = ""; R.top = Math.max(R.top, total(R)); return R.fin;
}
// can you play the host now? After a season, between two seasons if you have earned it once and have not had your try yet, or whenever you like with the golden ticket
const match = (R, i) => i < 5 && !beaten(R, i) && (R.ph === "final" && !!R.fin.host && R.sn.r === i || R.ph === "break" && R.due[i] === 1 || !!R.gold && i === R.open && R.ph !== "final");
// the matches are over or you leave them out: the break begins
function rest(R) { R.ph = "break"; }

/* ---------- tonight ---------- */
/* Drawn from the number of the career, the season and the night, so the page shows the same evening that you play. Some nights are special */
const SPECIAL = {
  payday: { name: "Payday", line: "Everybody brings twice the chips tonight, and so do you.", deep: 2 },
  whale: { name: "The cousin", line: "sent a cousin with a thick wallet, who wants to see every card. What the cousin wins or loses counts all the same." },
  loud: { name: "Loud night", line: "Somebody has brought a crate of beer. Tonight nobody waits for good cards." },
  careful: { name: "Quiet night", line: "Last week was expensive for everybody. Tonight they hold on to their money." },
  late: { name: "Double after midnight", line: `For the last ${TAIL} hands the blinds are twice as high.` },
  dark: { name: "Power cut", line: "Two candles, and nobody sees a face. The coach has gone home, so there are no hints and no grades until the end." }
};
const turned = { loud: { rock: "station", tag: "lag" }, careful: { lag: "tag", station: "rock" } };
// somebody from outside, never with a name that is taken
const NAMES = new Set([...Object.values(CAST).map(p => p.name), "Sami"]), outside = (r, g, not) => { for (;;) { const f = B.field({ ...r.field, minds: 0 }, 1, g)[0]; if (!NAMES.has(f.name) && !(not && not.has(f.name))) return r.field.minds && /ag/.test(f.style) ? { ...f, mind: 1 } : f; } };
// the one who is new this season. In the casino it is somebody else every night
const newcomer = (R, sn, k) => outside(ROOMS[sn.r], P.seeded(mix(R.seed, sn.n, sn.r, 13, ROOMS[sn.r].mask ? (k == null ? sn.k : k) + 1 : 0)));
const nameOf = (R, id, sn) => id === YOU ? "You" : id === NEW ? ROOMS[(sn || R.sn).r].mask ? "Guest chair" : newcomer(R, sn || R.sn).name : CAST[id].name;
const seatOf = (R, id) => id === NEW ? newcomer(R, R.sn) : { ...Sch.come(Pe.seat(id, { known: !!of(R, id).k }), R.nb[id]), notes: R.nb[id] ? JSON.parse(JSON.stringify(R.nb[id])) : null };
// the night of the book that comes tonight, with what you have chosen in it
function spec(R) { const sn = R.sn, n = sn && sn.w && sn.w[sn.k] >= 0 ? Nt.night(ROOMS[sn.r].id, sn.w[sn.k]) : null; if (!n) return null; const o = n.c && sn.ch && sn.ch[0] === sn.k ? n.c.o[sn.ch[1]] : null; return o ? { ...n, rule: { ...(n.rule || {}), ...(o.rule || {}) }, chosen: o } : n; }
// a question before you sit down: what you answer costs or brings something, and some of it is remembered
const asks = R => { const n = spec(R); return !!n && !!n.c && !n.chosen && (!n.c.if || Nt.knows(R, n.c.if)); };
function decide(R, k) {
  const n = spec(R), o = n && n.c && n.c.o[k], b = R.sn ? ROOMS[R.sn.r].buy : 0; if (!o || n.chosen) return null; R.sn.ch = [R.sn.k, k]; if (o.m) R.m = Math.max(0, R.m + Math.round(o.m * b)); if (o.mk) R.mk[o.mk] = 1; if (o.un) delete R.mk[o.un]; if (o.know) person(R, o.know).k = 1; if (o.hints) R.more += o.hints; if (o.lose && R.cards[o.lose] > 0) R.cards[o.lose] = -R.d; if (o.find) R.cards[o.find] = R.d; return o;
}
function tonight(R) {
  const sn = R.sn, r = ROOMS[sn.r], g = P.seeded(mix(R.seed, sn.n, sn.k, sn.r, 71)), a = g(), b = g(), c = g(), L = Object.keys(SPECIAL).filter(k => k !== "dark" || sn.r > 0), book = spec(R), special = !book && sn.k && sn.k < sn.len - 1 && a < .4 ? L[Math.floor(b * L.length)] : ""; let sub = "";
  let foes = sn.who.map(id => ({ ...seatOf(R, id), id })); if (special === "whale") { const L = sn.who.filter(id => id !== NEW && id !== r.boss && id !== foe(sn)); sub = L[Math.floor(c * L.length)]; const w = outside(r, g); foes = foes.map(f => f.id === sub ? { name: w.name, style: "station", base: "station", temper: 0, gear: "", shift: .05, own: { bold: 1, glue: 1.65, sly: 1, big: 1.28, at: 4 }, rich: 1, id: sub } : f); }
  if (turned[special]) foes = foes.map(f => { const t = turned[special][f.style]; return t && !f.mind && !f.adapt ? { ...f, style: t, base: t } : f; });
  foes = P.shuffle(foes, g); const rule = book && book.rule || {}; return { room: sn.r, foes: Nt.dress(foes, rule), special, sub, foe: foe(sn), pairs: pairs(sn), double: double(sn), deep: (SPECIAL[special] || {}).deep || rule.deep || 1, book, rule };
}
// a chair for one night in a room that is not yours: whoever is there, and nothing of it counts for the season
const guests = (R, i) => { const g = P.seeded(mix(R.seed, R.d, i, 43)), r = ROOMS[i], ids = [r.boss, ...r.regs].slice(0, 5), out = ids.map(id => ({ ...seatOf(R, id), id })); while (out.length < 5) out.push({ ...outside(r, g), id: NEW }); return P.shuffle(out, g); };
// a tournament is held once in a season, after the fifth night. A different one each time until you have won them all
function cup(R) { const sn = R.sn; if (R.ph !== "season" || !sn || sn.len < NIGHTS || sn.k !== NIGHTS / 2 || sn.cup) return ""; const L = ROOMS[sn.r].cups, open = L.filter(id => !(R.cup[id] || [0, 0])[1]), A = open.length ? open : L; return A[sn.n % A.length]; }
const fee = i => ROOMS[i].buy / 2;

/* ---------- your chair ---------- */
/* gap: you sit down between foes[gap - 1], who acts right before you, and foes[gap], who acts right after you. Somebody who raises a lot should act before you: then you have seen it when it is your turn */
const loud = f => (f.own && f.own.blind ? 1.5 : { lag: 1, tag: .35, station: -.25, rock: -.6 }[f.style] || 0) + (f.mind ? .25 : 0) + (f.own && f.own.bold > 1.4 ? .3 : 0);
const around = (foes, gap) => foes.map((_, k) => foes[(gap + k) % foes.length]);
function chairs(foes) { const n = foes.length, v = foes.map((_, g) => { const a = around(foes, g).map(loud); return 2 * a[n - 1] + (n > 3 ? a[n - 2] - a[1] : 0) - 2 * a[0]; }), hi = Math.max(...v), lo = Math.min(...v), w = Math.max(.01, hi - lo); return v.map(x => (hi - x) / w < .22 ? "best" : (hi - x) / w > .72 ? "mistake" : "ok"); }

/* ---------- sitting down ---------- */
const RACE = { magnus: 20, cleo: 12 }, WALT = 20;
// the host has an advantage at home: chips more than you at the start, or a lead in the race
const HOME = { joy: 200, magnus: 10, vera: 100 }, edge = (T, id) => { T.seats[me].stack -= HOME[id]; T.seats[1].stack += HOME[id]; T.seats.forEach(s => { s.bought = s.stack; }); return T; };
/* The five matches. Each is another game: chips until somebody has none, a fixed number of hands, a race at a full table, the same cards for both, and best of three */
const DUELS = {
  joy: { name: "Until the coffee is cold", rule: "One against one. You start with 1,300 chips and Joy with 1,700, because it is her kitchen. The blinds go up every 6 hands. Whoever has no chips left loses.", ask: "So now it is you and me, dear. One pot of coffee, and we play until it is cold.", win: "Well. In my own kitchen. There is a bar on the corner, and the man who owns it owes me a favor. Tell Walt I sent you.", lose: "You were in a hurry. Come back when you have time, dear." },
  walt: { name: "20 hands", rule: "One against one, 200 chips each. After 20 hands the one with more chips wins.", ask: "They say you don't fold in my bar. Let's see. 20 hands, you and me, and whoever has more chips at the end is right.", win: "I hate it when Joy is right. There is a club above the watchmaker's. You ring twice.", lose: "You blinked. Everybody blinks. Next round is on you." },
  magnus: { name: "The race", rule: "A normal table with 6 players. Everybody starts every hand with 200 chips. After 20 hands we count who has won more: you or Magnus. It is his club, so he starts with a lead of 10 chips.", ask: "Beating somebody is noisy. I propose a race. We sit at the same table, 20 hands, and then we count who has taken more from the others.", win: "Counted 3 times. It is you. There is somebody at the casino who should meet you.", lose: "The others liked me better tonight. It is not a question of cards, believe me." },
  cleo: { name: "The same cards", rule: "12 hands. When you have played one, Cleo plays it too: your seat, your cards, the same people. Whoever makes more of them wins. So nobody can blame the cards.", ask: "Everybody who loses here blames the cards. So we take them out. You play a hand, then I play the very same one. 12 times.", win: "The same cards, and you made more of them. There is a game upstairs in the hotel that nobody talks about. They know your name now.", lose: "The same cards. Think about that on your way home." },
  vera: { name: "Best of three", rule: "One against one with fast blinds. In every game you start with 900 chips and Vera with 1,100. Whoever wins 2 games first wins the match. Vera remembers how you play.", ask: "Everybody up here has a theory about you. I would like to have the facts. Best of three.", win: "That does not happen often. On the last Saturday of the year there is one more table, with a light above it. You are invited.", lose: "Now I know you a little better than you know yourself." }
};
// what a match costs: one seat of the room, half of it when your friends have put money together
const stake = (R, i) => ROOMS[i].buy / (R.half ? 2 : 1);
// what tonight costs, and whether you can pay. With money for one seat only you sit down with one, also on payday
const price = R => { const N = tonight(R), b = ROOMS[N.room].buy; return R.back ? b * N.deep : b * (N.deep > 1 && R.m >= b * N.deep ? N.deep : 1); }, broke = R => R.ph === "season" && !R.back && R.m < ROOMS[R.sn.r].buy;
/* You cannot pay for tonight. In the kitchen Joy lends you a seat. Everywhere else your friends pay for one, once in a season, and get half of what you win. After that the season is over for you */
function help(R) { const i = R.sn.r; if (!i) { R.debt += LOAN; R.m += LOAN; return "loan"; } if (!R.sn.sos) { R.sn.sos = 1; R.back = "sam"; return "sam"; } finish(R, true); return "quit"; }
const you = () => ({ name: "You", you: true });
function put(T, foes) { T.seats.forEach((s, i) => { const f = foes[i - 1]; if (!f) return; Object.assign(s, { base: f.base || f.style, temper: f.temper || 0, gear: f.gear || "", shift: f.shift || .05, mood: null, ...(f.adapt ? { adapt: true } : {}), ...(f.own ? { own: { ...f.own } } : {}), ...(f.mind ? { mind: 1 } : {}), ...(f.ploys ? { ploys: { ...f.ploys } } : {}), ...(f.duo ? { duo: f.duo } : {}), ...(f.turn ? { turn: { ...f.turn } } : {}), ...(f.who && f.notes || {}), ...(f.who ? { who: f.who, ...(f.veil ? {} : { known: true }) } : {}), ...(f.rich ? { rich: 1 } : {}) }); }); return T; }
const cash = (list, stack, rng) => put(Tb.create({ kind: "cash", stack, sb: 1, bb: 2, seed: Math.floor(rng() * 4294967296), seats: [you(), ...list.map(f => ({ name: f.name, style: f.style, stack: f.rich ? stack * 2 : stack }))] }), list);
const knock = (list, stack, per, rng) => put(Tb.create({ kind: "sng", stack, per, seed: Math.floor(rng() * 4294967296), seats: [you(), ...list.map(f => ({ name: f.name, style: f.style }))] }), list);
// what a room remembers of you. Whoever comes in for the first time brings a part of their name along: people talk
function memory(R, i) { const m = R.im[ROOMS[i].id], was = i ? R.im[ROOMS[i - 1].id] : null; return m ? m.map(e => e.slice()) : was ? was.filter(e => e[0] > -12).map(e => [e[0] - 6, ...e.slice(1)]) : []; }
/* o: { k: night, guest, duel, cup or last, room, chair, stop: the tournament (circuit.js) }. Takes the money and gives back X without the fields every table has (tables.js, begin).
   ids: who sits where, by the ids of the season. q: the grades of the others [decisions, points] */
function sit(R, o, rng) {
  rng = rng || Math.random; const N = o.k === "night" ? tonight(R) : null, i = N ? N.room : o.room, r = ROOMS[i], X = { mode: o.k, room: i, d: R.d, hand: 0, won: 0, count: 0, late: 0, cost: 0, tail: 0, slips: 0, wrong: 0, line: [], offers: 0, hints: r.hints, name: r.name, q: {}, ids: [], used: {}, perks: [] }; let T, pay, mem = memory(R, i);
  if (o.k === "duel") {
    const id = r.boss, b = Pe.seat(id, { known: true }); pay = stake(R, i); X.boss = id; X.hints = 0; X.name = DUELS[id].name; X.half = R.half; R.half = 0; if (R.ph === "final") R.fin.host = 0; else if (R.due[i] !== 1) R.gold = 0; R.due[i] = 2;
    if (id === "joy") T = edge(knock([b], 1500, 6, rng), id); else if (id === "walt") { T = cash([b], CHIPS, rng); X.len = WALT; } else if (id === "vera") { T = edge(knock([b], 1000, 5, rng), id); X.tab = [0, 0]; } else {
      // the race with Magnus, and the match with the same cards, in which Cleo takes your seat when you are done with it
      const L = P.shuffle(r.regs.map(x => Pe.seat(x, { known: !!of(R, x).k })), rng), names = new Set(); while (L.length < (id === "cleo" ? 5 : 4)) { const f = outside(r, rng, names); names.add(f.name); L.push(f); } T = cash(P.shuffle(id === "cleo" ? L : [b, ...L], rng), CHIPS, rng);
      X.tab = [0, HOME[id] || 0]; X.rows = []; X.len = RACE[id]; X.seed = Math.floor(rng() * 4294967296); T.plain = true; mem = []; // nobody remembers anything here, so that it is fair
    }
    R.boss[i][0]++;
  } else if (o.k === "last") { pay = r.buy; T = knock(P.shuffle(BOSSES.slice(), rng).map(id => Pe.seat(id, { known: true })), 5000, 8, rng); T.prizes = [100]; X.hints = 0; R.fin.last = 0; }
  else if (o.k === "cup") {
    const s = o.stop, inn = P.shuffle(r.regs.slice(), rng).slice(0, Math.max(0, Math.min(2, s.seats - 2))).map(id => Pe.seat(id, { known: !!of(R, id).k })), outs = B.field(s.field, s.seats - 1, rng).map(f => f.name === B.BOSS ? { ...f, who: "vera" } : f); pay = fee(i); R.sn.cup = 1;
    T = knock(P.shuffle([...outs.slice(0, s.seats - 1 - inn.length), ...inn], rng), s.stack, s.per, rng); T.prizes = s.prizes.slice(); if (s.ante != null) T.anteAt = s.ante; if (s.eyes) T.eyes = s.eyes; if (s.mask) X.mask = true; if (s.bounty) X.bounty = 0; X.cup = s.id; X.name = s.name; X.pool = pay * s.seats;
  } else {
    const L = N ? N.foes : guests(R, i), set = N ? Nt.chair(L, N.rule) : -1, gap = set >= 0 ? set : clamp(o.chair || 0, 0, L.length - 1), list = around(L, gap), deep = N ? N.deep : 1; pay = N ? price(R) : r.buy; X.stack = CHIPS * deep; T = cash(list, X.stack, rng); if (N && pay < r.buy * deep && !R.back) { T.seats[me].stack = T.seats[me].bought = CHIPS; }
    X.ids = [YOU, ...list.map(f => f.id)]; X.before = list[4].id; X.after = list[0].id; X.chair = set >= 0 || N && N.rule.masks ? "" : chairs(L)[gap]; { const top = L.reduce((a, b) => loud(b) > loud(a) ? b : a); X.loud = list[4] === top ? 1 : list[0] === top ? -1 : 0; } if (r.eyes < 1) T.eyes = r.eyes; if (r.mask && !R.tip) X.mask = true;
    if (N) { X.special = N.special; X.sub = N.sub; X.foe = N.foe; X.k = R.sn.k; if (R.perk) X.perks = [R.perk]; if (N.special === "dark") { X.hints = 0; X.mute = true; } if (X.hints != null && !X.mute) X.hints += R.more; R.more = 0; if (R.tip) R.tip--; X.T = T; if (N.book) Nt.begin(X, { ...N.book, rule: N.rule }); } else R.shot = 0;
    if (R.back) { X.back = R.back; X.backed = pay; R.back = ""; pay = 0; }
  }
  if (mem.length) T.seats[me].mem = mem; X.T = T; Pk.start(X, rng); R.m -= pay; X.paid = pay; R.out = value(X); R.at = { k: o.k, r: i }; return X;
}
// what your chips are worth in cents. In a match and in a tournament they are worth nothing until it is over
const seated = X => X.mode === "night" || X.mode === "guest", value = X => !seated(X) ? X.paid : Math.round(X.T.seats[me].stack * ROOMS[X.room].chip);
const tagOf = R => `${R.seed}-${R.d}`;

/* ---------- a hand ---------- */
// before the cards are dealt: the blinds may change, and in a race everybody starts anew
function before(X, R, rng) {
  let T = X.T; rng = rng || Math.random; X.hand++; X.read = null; X.chance = null;
  if (X.boss === "vera" && T.end) { const old = T.seats, was = T.hand; T = X.T = edge(knock([Pe.seat("vera", { known: true })], 1000, 5, rng), "vera"); T.seats.forEach((s, i) => { s.seen = old[i].seen; s.style = old[i].style; if (old[i].mem) s.mem = old[i].mem.map(([h, ...x]) => [h - was, ...x]); }); }
  if (X.tab && X.len) { T.r = mix(X.seed, X.hand, 11); T.seats.forEach(s => { s.stack = s.bought = CHIPS; }); }
  if (X.special === "late" && X.hand > HANDS - TAIL) { T.sb = 2; T.bb = 4; }
  X.deal = Nt.stage(X, rng); T.seats.forEach(s => { s.hot = s.mood && s.mood.k === "upset" ? 1 : 0; });
}
// after the deal: with the same cards for both, the table is kept as it was, for Cleo
function dealt(X) { if (X.boss === "cleo") X.twin = JSON.stringify(X.T); }
/* Cleo plays your seat with your cards. The others get the same luck in their decisions, so they answer the same moves in the same way */
const dice = (X, T) => X.tab && X.len ? P.seeded(mix(X.seed, X.hand, T.log.length, T.turn, 31)) : undefined;
function twin(X) {
  const T = JSON.parse(X.twin), s = T.seats[me], b = Pe.seat("cleo"); Object.assign(s, { name: "Cleo", style: b.style, base: b.style, mind: 1, own: { ...b.own, at: 0 } }); delete s.you;
  while (!T.over) { if (T.todo) { Tb.step(T); continue; } const m = B.decide(T, T.turn, dice(X, T)); Tb.act(T, m.a, m.to); } X.other = Tb.record(T, me, true); return T.result.net[me];
}
// the move of a computer player gets a grade from the same coach as yours, for the point for clean play
function watch(X, i, a, to) { if (X.mode !== "night" || i === me) return; const g = Co.grade(X.T, i, a, to || 0, true).grade, y = X.q[i] = X.q[i] || [0, 0]; y[0]++; y[1] += g === "best" ? 1 : g === "ok" ? .5 : 0; }
// how the money of a hand moved between you and each of the others
function flows(T) { const n = T.result.net, mine = n[me], L = n.map((x, i) => i !== me && mine && Math.sign(x) === -Math.sign(mine) ? Math.abs(x) : 0), all = L.reduce((a, b) => a + b, 0); return L.map(x => all ? mine * x / all : 0); }
const news = () => ({ done: [], step: [], left: [], know: [], plus: [], extra: [], tell: [], aim: 0 }), knows = (R, E, X) => id => { const p = person(R, id); if (p.k) return; p.k = 1; E.know.push(id); if (X) X.T.seats.forEach(s => { if (s.who === id && s.own) s.own.at = -(Math.abs(s.own.at) % 5); }); };
/* What a hand leaves behind besides the money, at every table with people who remember you: how well you decided, how you play (R.me), what they have seen of you, and what you said somebody holds. chip: what a chip is worth, or 0. Gives back how the money moved between you and the others */
function seen(X, R, H, E, know, chip) {
  const T = X.T, late = (X.len || HANDS) - TAIL;
  H.G.forEach(m => { if (m.g === "mistake") X.wrong++; if (m.s) { X.late++; X.cost += (m.c || 0) * T.bb; } if (X.hand > late) { X.tail++; if (m.g === "mistake") X.slips++; } });
  if (H.dealt && !T.game) { const y = R.me, mine = H.my, faced = mine.filter(e => e.s && e.call > 0); y[0]++; if (mine.some(e => !e.s && (e.a === "call" || e.a === "raise"))) y[1]++; if (mine.some(e => !e.s && e.a === "raise")) y[2]++; mine.forEach(e => { if (e.s && (e.a === "bet" || e.a === "raise")) y[3]++; if (e.s && e.a === "call") y[4]++; }); y[5] += faced.length; y[6] += faced.filter(e => e.a === "fold").length; if (H.show) y[7]++; }
  const f = flows(T); T.seats.forEach((s, i) => { if (i === me || !s.pos || !s.who) return; const p = person(R, s.who); p.h++; if (chip) p.w += Math.round(f[i] * chip); if (H.told.includes("B")) p.b++; });
  // what you said somebody holds
  if (X.read) { const x = X.read, s = T.seats[x.i]; if (s && s.cards.length === 2 && T.board.length >= x.s + 2) { const L = Ms.truth(T, x.i, x.s); E.read = { i: x.i, v: x.v, was: L[0], ok: L.includes(x.v), who: s.who || "" }; X.reads = X.reads || [0, 0]; X.reads[1]++; if (E.read.ok) X.reads[0]++; if (s.who) { const p = person(R, s.who); p.n++; if (E.read.ok && ++p.r >= 3) know(s.who); } } }
  return f;
}
/* When a hand is over. Changes the career and gives back what there is to tell: { done: missions finished, step: missions that came further, read, bet, left: people who are out, know: people whose habit you know now, plus: what your things brought } */
function ended(X, R) {
  const T = X.T, r = ROOMS[X.room], H = Ms.sum(T, X.g, me), E = news(), know = knows(R, E, X), table = seated(X); E.plus = Pk.after(X); E.extra = Nt.settle(X); if (H.dealt) X.count++;
  const f = seen(X, R, H, E, know, table ? r.chip : 0);
  if (X.bet) { const o = X.bet, ok = Ms.comes(o, T.run); E.bet = { ...o, ok, cards: T.run.slice(0, 3) }; R.m += ok ? o.a + o.b : 0; X.side = (X.side || 0) + (ok ? o.b : -o.a); X.bet = null; }
  if (X.mode === "night" || X.boss === "magnus") missions(X, R, E, know, (m, q, p) => { if (m.hand) { const keep = { on: p.on }; q = m.hand(H, q, keep); p.on = keep.on || 0; } if (m.read && E.read) q = m.read(E.read, q); return q; });
  if (table) {
    R.out = value(X); T.seats.forEach((s, i) => { if (s.pos && !s.stack) { s.gone = X.hand; if (i !== me) E.left.push(i); } }); const mine = T.seats[me], him = T.seats[X.ids.indexOf(X.foe)]; X.line.push([mine.stack - mine.bought, him ? him.stack - him.bought : 0]);
    if (!mine.stack) X.broke = X.done = true; if (X.hand >= HANDS || T.seats.filter(s => s.stack).length < 2) X.done = X.full = true;
  } else if (X.tab && X.len) { const b = X.boss === "cleo" ? twin(X) : T.result.net[T.seats.findIndex(s => s.who === X.boss)]; X.tab[0] += T.result.net[me]; X.tab[1] += b; X.rows.push([T.result.net[me], b]); if (X.rows.length >= X.len && X.tab[0] !== X.tab[1]) { X.done = true; X.win = X.tab[0] > X.tab[1]; } }
  else if (X.boss === "walt") { const [a, b] = T.seats; if (!a.stack || !b.stack || X.hand >= X.len && a.stack !== b.stack) { X.done = true; X.win = a.stack > b.stack; } }
  else if (X.boss === "vera") { X.over = 0; if (T.end) { const w = T.seats[me].place === 1; X.tab[w ? 0 : 1]++; X.over = w ? 1 : -1; if (X.tab[w ? 0 : 1] >= 2) { X.done = true; X.win = w; } } }
  else if (T.seats[me].place) { X.done = true; X.win = T.seats[me].place === 1; X.place = T.seats[me].place; }
  if (X.aim) { const a = X.aim, was = [a.ok, a.q], n = Nt.night(...X.tale); if (E.read) Nt.said(X, E.read); Nt.hand(X, H, f); if (a.ok > 0 && !was[0]) E.aim = 1; else if (a.ok < 0 && !was[0]) E.aim = -1; else if (a.q > was[1] && a.n > 1 && ["win", "read", "lay", "guess"].includes(a.k)) E.aim = 2; E.tell = (n && n.ev || []).filter(e => e.h === X.hand).map(e => ({ who: e.who, t: Nt.tell(e.t, R, X) })).filter(e => e.t); }
  X.ev = E; return E;
}
// goes through the missions of everybody of this room who sits here. f(mission, count so far, person) gives the new count
function missions(X, R, E, know, f) {
  [...new Set(X.T.seats.map(s => s.who))].filter(id => id && ROOMS[X.room].regs.includes(id)).forEach(id => {
    const p = person(R, id), m = Ms.of(id, p.s); if (!m) return; const was = p.q, q = f(m, was, p); if (q === was) return; p.q = q; if (q < m.need) return void E.step.push([m.id, q, was]);
    const pay = Math.round(ROOMS[X.room].buy * Ms.PAY[p.s]); p.s++; p.q = 0; p.on = 0; R.m += pay; X.won += pay; E.done.push([m.id, pay]); X.did = [...(X.did || []), m.id]; if (m.tells) know(m.tells);
  });
}
// you have named the style of a stranger
function guessed(X, R, ok, i) { if (X.mode !== "night") return null; const E = X.ev = X.ev || news(); Nt.styled(X, i, ok); missions(X, R, E, knows(R, E, X), (m, q) => m.guess ? m.guess(ok, q) : q); return E; }

/* ---------- side bets ---------- */
// somebody at the table who likes to bet offers one now and then, between two hands, at most twice a night
function offer(X, R, rng) {
  rng = rng || Math.random; X.offer = null; if (X.mode !== "night" || X.done || X.offers >= 2 || X.hand < 2 || R.d < 2 || rng() > .16) return null; const L = X.T.seats.filter(s => s.stack && Ms.BOOKIES[s.who]); if (!L.length) return null;
  const o = Ms.offer(L[Math.floor(rng() * L.length)].who, ROOMS[X.room].bb, rng); if (!o || o.a > R.m) return null; X.offers++; return X.offer = o;
}
function answer(X, R, yes) { const o = X.offer; if (!o) return null; X.offer = null; R.bets[1]++; const ok = yes === o.good; if (ok) R.bets[0]++; if (yes) { R.m -= o.a; X.bet = o; } return { ...o, yes, ok }; }

/* ---------- the end of an evening ---------- */
// the memory of a room, as if the next hand were hand 1
const recall = T => (T.seats[me].mem || []).filter(e => T.hand - e[0] < 30).map(e => [e[0] - T.hand, ...e.slice(1)]);
/* You are out or have gone home, and the others play the rest of the evening. One hand each time it is called, true when they are through */
function onward(X, rng) {
  const T = X.T; if (X.mode !== "night") return true; if (!X.away) { X.away = X.hand; const s = T.seats[me]; X.mine = s.stack - s.bought; X.held = value(X); s.stack = 0; if (!X.full) X.early = !X.broke; } if (X.hand >= HANDS || T.seats.filter(s => s.stack).length < 2) return true;
  X.hand++; if (X.special === "late" && X.hand > HANDS - TAIL) { T.sb = 2; T.bb = 4; } Tb.deal(T, Nt.stage(X, rng)); while (!T.over) { if (T.todo) { Tb.step(T); continue; } const i = T.turn, m = B.decide(T, i, rng); watch(X, i, m.a, m.to); Tb.act(T, m.a, m.to); } Nt.settle(X); T.seats.forEach(s => { if (s.pos && !s.stack) s.gone = X.hand; }); B.moods(T, rng || Math.random); return false;
}
/* The points of a night. Whoever has more chips than the opponent of the night gets 2, and whoever has played well gets 1 more. With the same number of chips, for example when both have lost everything, the one who stayed longer is ahead, and then the one who played better. Whoever goes home early loses the match */
function count(X, R, sn, clean) {
  sn = sn || R.sn; if (clean == null) clean = CLEAN[sn.r]; const T = X.T, D = double(sn), res = {}; X.ids.forEach((id, i) => { const s = T.seats[i], [n, p] = i ? X.q[i] || [0, 0] : [X.moves || 0, X.n || 0]; res[id] = { c: i ? Nt.had(s) - s.bought : X.mine == null ? s.stack - s.bought : X.mine, gone: s.gone || 99, score: n ? Math.round(p / n * 100) : 0, clean: n >= 8 && p / n * 100 >= clean - .5 }; });
  const list = pairs(sn).map(([a, b]) => { const x = res[a], y = res[b], w = a === YOU && X.early ? -1 : Math.sign(x.c - y.c) || Math.sign(x.gone - y.gone) || Math.sign(x.score - y.score); return [a, b, w]; }); list.forEach(([a, b, w]) => { const A = sn.t[a], C = sn.t[b]; A[0] += (w > 0 ? 2 : w ? 0 : 1) * D; C[0] += (w < 0 ? 2 : w ? 0 : 1) * D; if (w > 0) { A[1]++; C[2]++; } if (w < 0) { C[1]++; A[2]++; } });
  for (const id in res) { if (res[id].clean) { sn.t[id][0]++; sn.t[id][3]++; } sn.t[id][4] += res[id].c; } const w = list[0][2], o = list[0][1], m = res[YOU]; sn.res.push([w, m.c, res[o].c, (w > 0 ? 2 : w ? 0 : 1) * D + (m.clean ? 1 : 0), m.score]); if (CAST[o]) person(R, o)[w > 0 ? "a" : w < 0 ? "z" : "h"] += w ? 1 : 0; return { foe: o, w, res, list, double: D };
}
/* The evening is over. Gives back what the report shows, and draws what waits for you next */
function leave(X, R, rng) {
  if (X.rep) return X.rep; rng = rng || Math.random; const T = X.T, r = ROOMS[X.room], S = { mode: X.mode, room: X.room, d: R.d, hands: X.count, news: [] }, E = news(), know = knows(R, E); if (X.bet) { R.m += X.bet.a; X.bet = null; } X.offer = null; if (!T.plain) R.im[r.id] = recall(T); T.seats.forEach(s => { if (s.who && (s.out || s.book || s.plot)) R.nb[s.who] = JSON.parse(JSON.stringify(Sch.keep(s))); });
  if (seated(X)) {
    while (!onward(X, rng)); if (X.held == null) X.held = value(X); let v = X.held; if (X.back) { S.back = X.back; v = Math.max(0, Math.round((v - X.backed) / 2)); } S.net = v - X.paid; R.m += v;
    if (X.mode === "night") {
      const was = place(R.sn), net = X.mine == null ? T.seats[me].stack - T.seats[me].bought : X.mine; missions(X, R, E, know, (m, q) => m.night ? m.night({ before: X.before, hands: X.count, net, late: X.late, cost: X.cost, full: !!X.full, tail: X.tail, slips: X.slips, made: X.moves || 0, wrong: X.wrong }, q) : q);
      if (X.aim) { const [at, k] = X.tale, n = Nt.night(at, k), w = R.wn[at] || [0, 0], before = w[1] >> k & 1, ok = Nt.end(X, { net, made: X.moves || 0, score: X.moves ? X.n / X.moves * 100 : 0, late: X.late, cost: X.cost, full: !!X.full && !X.early }); S.tale = { at, k, ok, pay: ok && !before ? Math.round((n.pay || .25) * r.buy) : 0, new: k >= w[0] ? 1 : 0, later: (n.ev || []).filter(e => e.h > (X.away == null ? X.hand : X.away)).map(e => ({ who: e.who, t: Nt.tell(e.t, R) })).filter(e => e.t) }; R.m += S.tale.pay; Nt.mark(R, at, k, ok); if (ok && n.back && R.cards[n.back] < 0) { R.cards[n.back] = R.d; S.tale.back = n.back; } }
      const C = count(X, R); Object.assign(S, { foe: C.foe, w: C.w, res: C.res, list: C.list, double: C.double, sn: R.sn.n, k: R.sn.k, was, early: !!X.early }); R.sn.k++; S.place = place(R.sn); S.pts = R.sn.res[R.sn.res.length - 1][3];
    }
  } else if (X.mode === "duel") {
    if (X.win) { const prize = r.buy * 2 / (X.half ? 2 : 1); R.m += prize; S.net = prize - X.paid; S.win = true; S.card = found(R, r.id); if (!beaten(R, X.room)) R.boss[X.room][1] = R.d; if (R.open < X.room + 1) { R.open = X.room + 1; S.door = R.open; if (R.ph === "final" && R.open === 5) R.fin.last = 1; } if (R.ph === "final") R.fin.won = 1; } else S.net = -X.paid;
  } else if (X.mode === "last") { S.win = !!X.win; S.place = X.place; if (X.win) { S.card = found(R, r.id); R.m += r.buy * 6; S.net = r.buy * 5; if (!R.champ) { R.champ = R.d; S.first = true; } } else S.net = -X.paid; }
  else { const k = X.place || 0, part = k ? T.prizes[k - 1] || 0 : 0, prize = Math.round(X.pool * part / 100); R.m += prize; S.net = prize - X.paid; S.place = k; S.prize = prize; S.win = k === 1; const c = R.cup[X.cup] = R.cup[X.cup] || [0, 0]; if (k) c[0] = c[0] ? Math.min(c[0], k) : k; if (k === 1) c[1]++; }
  const st = R.st[X.room]; S.score = X.moves ? Math.round(X.n / X.moves * 100) : 0; st[0] += S.hands; st[1] += X.moves || 0; st[2] = Math.round((st[2] + (X.n || 0)) * 2) / 2; st[3] += S.net; S.did = X.did || []; S.won = X.won; S.side = X.side || 0; S.reads = X.reads || [0, 0]; S.know = E.know;
  // debts: Joy gets half of what you win until it is paid
  if (R.debt && S.net + X.won > 0) { const p = Math.min(R.debt, Math.round((S.net + X.won) / 2)); R.debt -= p; R.m -= p; S.news.push(R.debt ? `Joy gets ${usd(p)} back. You still owe her ${usd(R.debt)}.` : `Joy gets ${usd(p)} back, and with that you owe her nothing any more.`); }
  R.log.unshift([R.d, X.room, { night: 0, duel: 1, cup: 2, last: 3, guest: 4 }[X.mode], S.net + X.won + S.side, S.hands, S.score, X.mode === "night" ? S.w : S.win ? 1 : -1]); R.log.length = Math.min(R.log.length, 60); R.d++; R.out = 0; R.at = null; dues(R, S, rng);
  if (X.mode === "night" && R.sn.k >= R.sn.len) { finish(R); S.end = true; } R.top = Math.max(R.top, total(R)); S.money = total(R); if (!R.now) R.now = next(R, S, rng); X.rep = S; return S;
}
// the host gives you a card of the torn deck. Only once
function found(R, at) { const c = Nt.BOOK[at] && Nt.BOOK[at].card; if (!c || R.cards[c.id]) return ""; R.cards[c.id] = R.d; return c.id; }
// who owes whom, when the day has come
function dues(R, S, rng) {
  const due = R.owe.filter(o => o[2] <= R.d); R.owe = R.owe.filter(o => o[2] > R.d);
  due.forEach(([id, c]) => {
    if (c < 0) { R.m = Math.max(0, R.m + c); S.news.push(`${CAST[id].name} has counted the till 3 times. You give the ${usd(-c)} back, and nobody laughs.`); }
    else if (rng() < .25) { R.owe.push([id, c, R.d + 2]); S.news.push(`${CAST[id].name} asks for a little more time with your ${usd(c)}.`); }
    else { R.m += c; S.news.push(`${CAST[id].name} gives you ${usd(c)} back, with something on top.`); }
  });
}
// a table that got lost, for example on another computer: the chips come back as they were after the last hand. A night of the season has to be played again then
function lost(R) { if (!R.at) return 0; const x = R.out; R.m += x; R.out = 0; R.at = null; return x; }

/* ---------- what happens between two nights ---------- */
/* A question with a few answers. when: only then it can come up. again: so many days have to pass before it comes once more. who: whose face stands beside it. ask(R): the text. Answers: label, grade when one is clearly better than another, act(R, rng) changes the career and says what came of it, why: the reason behind it */
const pay = (R, c) => { const was = R.m; R.m = Math.max(0, R.m + Math.round(c)); return R.m - was; }, at = R => R.sn ? R.sn.r : 0, here = R => ROOMS[at(R)], unknown = (R, i) => [...ROOMS[i].regs, ROOMS[i].boss].filter(id => !of(R, id).k), tell = (R, id) => { if (!id) return ""; person(R, id).k = 1; return ` And you hear something: ${CAST[id].habit}`; };
const evenings = n => `${n} ${n === 1 ? "night" : "nights"}`;
const SCENES = [
  { id: "down", who: "joy", again: 6, when: (R, S) => S && S.mode === "night" && S.net <= -.9 * ROOMS[S.room].buy && R.ph === "season", ask: R => ({ title: "A bad night", lesson: "pro-tilt", text: `You lost **${usd(-R.log[0][3])}** tonight. Joy calls. “I heard. What are you going to do now, dear?”`, options: [
    { label: "Go through the big hands first, and then decide", grade: "best", why: "Two questions matter: did you play badly, or did it just run badly? The hands of tonight are all still there to look at.", act(R) { R.more += 2; return "You find 1 mistake and 3 hands where nothing could be done. Next night you may ask the coach **2 times more**."; } },
    { label: "Win it back tonight, somewhere else", grade: "mistake", why: "The cards do not know what you lost. Whoever plays to get even plays too many hands and pays for all of them.", act(R, g) { const x = pay(R, -(1 + Math.round(g())) * ROOMS[R.log[0][1]].buy / 2); return `You sit down at another table at once and lose another **${usd(-x)}**.`; } },
    { label: "Go to bed", grade: "ok", why: "Never wrong. The hands of tonight are worth a look all the same.", act: () => "Joy has kept your chair free." }] }) },
  { id: "share", who: "sam", again: 1, when: R => !R.half && R.ph === "final" && !!R.fin.host && at(R) > 0, ask: R => { const b = CAST[here(R).boss], x = here(R).buy; return { title: "The kitchen has collected", text: `Sam puts an envelope on the table. “We heard that ${b.name} wants to play you. We pay half of the **${usd(x)}**, and we get half of what you win. All of us, even Edda.”`, options: [
    { label: "Take the envelope", why: `The match costs you ${usd(x / 2)} now, and a win brings ${usd(x / 2)}. Half the risk for half the prize. That is a fair deal.`, act(R) { R.half = 1; return "Now you are not playing for yourself alone."; } },
    { label: "Thank them, and pay for it yourself", why: "Then the whole prize is yours, and so is the whole risk. Both are fine, as long as you can do without the money.", act: () => "“Then win,” says Edda." }] }; } },
  { id: "iou", who: "sam", when: R => of(R, "sam").h > 10 && R.m >= 5000 && R.ph === "season", ask: R => { const x = R.open ? 2000 : 1000; return { title: "Until Friday", lesson: "home-house-rules", text: `Sam waits for you at the door. “Could you lend me **${usd(x)}** until Friday? I'm good for it. Nearly always.”`, options: [
    { label: `Lend him the ${usd(x)}`, grade: "ok", why: "Fine between friends, as long as it happens away from the table and you can do without the money. Sam keeps his word 3 times out of 4.", act(R) { pay(R, -x); R.owe.push(["sam", x * 1.2, R.d + 2]); return "He writes it on the back of his hand."; } },
    { label: "Say no, and buy him a coffee", grade: "best", why: "A clear no hurts a friendship less than money that nobody dares to ask for.", act: () => "“With milk,” says Sam. He is not angry at all." },
    { label: "Tell him to take chips from the bank and pay later", grade: "mistake", why: "Then the bank is short when everybody wants to go home. Chips only for cash, the same rule for all: that is the only way it never ends in a quarrel.", act(R) { const y = pay(R, -x / 2); return `At the end the bank is ${usd(x)} short, and you pay half of it: **${usd(-y)}**.`; } }] }; } },
  { id: "shot", who: "nico", again: 12, when: R => R.ph === "season" && R.open < 4 && at(R) === R.open && R.m >= ROOMS[R.open + 1].buy * 1.8 && R.sn.k > 1, ask: R => { const n = ROOMS[R.open + 1]; return { title: "One free chair", text: `Nico has heard something. “There is a free chair in ${n.to} tomorrow. Nobody will ask who you are. One night, **${usd(n.buy)}**. Are you coming?”`, options: [
    { label: "Go along", why: "A look at the next room is worth something, as long as it stays at one seat. It does not count for your season, but the money is real.", act(R) { R.shot = R.open + 1; return `There is a chair for you in ${n.to}, for one night. You find it on your street.`; } },
    { label: "Not yet", why: "The room will still be there when you come in through the front door.", act: () => "“More for me,” says Nico." }] }; } },
  { id: "nick", who: "walt", when: R => R.st[1][0] > 20, ask: R => { const u = ROOMS[1].bb; return { title: "The corner of an ace", lesson: "home-table-manners", text: "The ace of spades has a tiny nick in one corner. You have seen it 3 times now. Nobody else has, as far as you can tell.", options: [
    { label: "Tell Walt quietly", grade: "best", why: "A game is worth something only as long as everybody trusts it. And whoever says it first is never the one who is suspected.", act(R) { pay(R, 10 * u); return `Walt burns the deck in the ashtray and puts **${usd(10 * u)}** next to your glass.${tell(R, unknown(R, 1)[0])}`; } },
    { label: "Say nothing, and remember the corner", grade: "mistake", why: "That is cheating, even if somebody else made the nick. In a real card room it ends with a photo at the door.", act(R, g) { if (g() < .5) { const x = pay(R, 15 * u); return `You win **${usd(x)}** with it, and you do not enjoy a cent of it.`; } const x = pay(R, -60 * u); return `Lou has seen where you were looking. You pay for a round and for a new deck: **${usd(-x)}**.`; } },
    { label: "Ask for a new deck, without saying why", grade: "ok", why: "The game is clean again, and that is what counts. But Walt would like to know who did it.", act: () => "Walt looks at you a little longer than necessary, and opens a new deck." }] }; } },
  { id: "change", who: "lou", when: R => R.st[1][0] > 45, ask: R => ({ title: "Too much change", text: "Lou pays out your chips between two beers. At home you count again: he has given you **$20** too much.", options: [
    { label: "Bring it back the next day", grade: "best", why: "It is not your money. And a bartender hears everything that is said in a bar.", act(R) { return `“Nobody has ever done that,” says Lou.${tell(R, unknown(R, 1)[0]) || " Your next beer is on the house."}`; } },
    { label: "Keep it. He should count better", grade: "mistake", why: "He does count better, only later. People at a card table forgive nearly everything, but not that.", act(R) { pay(R, 2000); R.owe.push(["lou", -2000, R.d + 1]); return "**$20** richer. For now."; } }] }) },
  { id: "study", who: "priya", when: R => R.st[2][0] > 20, ask: R => ({ title: "An evening without chips", lesson: "pro-review", text: "Priya shuts her notebook. “Come over on Sunday. No money, no chips, only hands on paper. I'll show you my pages about the others, and you tell me what you think.”", options: [
    { label: "Go there", grade: "best", why: "It costs one evening and no money, and it is about hands that really happened. 2 such evenings a month change more than 20 at the table.", act(R) { R.more += 3; return `You sit there until 1 o'clock. The next night you may ask the coach **3 times more**.${tell(R, unknown(R, 2)[0])}`; } },
    { label: "Sunday is for sleeping", grade: "ok", why: "Rest is a part of it, too. But the table never tells you what you did wrong.", act: () => "“Page 4 would have been about you,” says Priya." }] }) },
  { id: "dinner", who: "edda", when: R => R.log.length >= 8, ask: R => { const h = R.st.reduce((a, s) => a + s[0], 0), won = R.log.reduce((a, n) => a + n[3], 0), sw = Math.sqrt(R.st.reduce((a, s, i) => a + s[0] * (15 * ROOMS[Math.min(4, i)].bb) ** 2, 0)); return { title: "So, do you win?", lesson: "pro-review", text: `Dinner at Edda's. “You have been out ${evenings(R.log.length)} now and are ${won >= 0 ? `**${usd(won)}** up` : `**${usd(-won)}** down`}. So, are you a good player?”`, options: [
    { label: won >= 0 ? "“Yes. The money says so”" : "“No. The money says so”", grade: "mistake", why: `The money says very little yet. After ${h} hands luck alone moves you by about ${usd(sw)}, up or down, even if you play perfectly.`, act: () => "Edda sighs, and draws a very long curve on her napkin." },
    { label: "“Look at my decisions, not at my money”", grade: "best", why: `Every decision is a small measurement, and there are far more of them than evenings. Yours: ${share(R)} out of 100 so far, and that number has hardly any luck in it.`, act: () => "“Sit up straight,” says Edda, “that was the right answer.”" },
    { label: "“Ask me again in a year”", grade: "ok", why: `Honest, and right. After ${h} hands luck alone is worth about ${usd(sw)}, up or down.`, act: () => "“I will,” says Edda. She writes it down." }] }; } },
  { id: "boat", who: "rita", when: R => at(R) >= 1 && R.m >= 10000, ask: R => ({ title: "A game on a boat", text: "A man with a very good watch sits down next to you. “Private game, on a boat, only rich people. Bring cash, as much as you can.” Behind him Rita slowly shakes her head.", options: [
    { label: "Go along. Rich people are rare", grade: "mistake", why: "You know neither the people nor the cards, and nobody can leave a boat early.", act(R) { const x = pay(R, -Math.min(R.m * .3, 2 * here(R).buy)); return `They all seem to know each other. When you are back on land, **${usd(-x)}** are gone.`; } },
    { label: "Ask who runs the game and who deals", grade: "ok", why: "The right question. If the answer is a laugh, you know enough.", act: () => "He laughs, and looks for somebody else." },
    { label: "Say no", grade: "best", why: "A game is good when you know who runs it, who deals, and how you get home with your money. Here you know none of it.", act: () => "“I played there once,” says Rita. “I had to sell a trumpet.”" }] }) },
  { id: "tip", who: "omar", again: 12, when: R => R.ph === "season" && at(R) === 3 && !R.tip && R.m >= 60000, ask: R => { const x = 5 * ROOMS[3].bb; return { title: "The driver knows", text: `Omar holds the car door open. “I drive half of your guest chair home at some time. **${usd(x)}**, and for 5 nights I tell you how the one who sits there plays.”`, options: [
    { label: `Pay him the ${usd(x)}`, why: "Against a stranger nothing is worth more than knowing whether they fold or never do.", act(R) { pay(R, -x); R.tip = 5; return "For the next 5 nights you know the style of the guest from the first hand on."; } },
    { label: "Find out yourself", why: "It costs nothing but patience. Watch how often somebody comes in, and how often they raise.", act: () => "“I like that answer, too,” says Omar." }] }; } },
  { id: "signals", who: "cleo", when: R => R.st[3][0] > 30, ask: R => { const u = ROOMS[3].bb; return { title: "Two who never bet at each other", text: "At the next table sit 2 who never bet against each other. And before one of them raises, the other one touches his ear. Every time. The other 4 do not see it.", options: [
    { label: "Tell Cleo", grade: "best", why: "2 people who play together see 4 cards and not 2. Nobody can beat that with good play, and it is the job of the room to stop it.", act(R) { pay(R, 12 * u); return `Cleo has been watching them for a week. She only needed somebody who says it. Dinner is on the house, and she puts **${usd(12 * u)}** in chips next to your plate.`; } },
    { label: "It is not your table", grade: "ok", why: "It saves you trouble. The others stay in the trap, though.", act: () => "You hear the next day that somebody lost his holiday money there." },
    { label: "Sit down there and be careful around them", grade: "mistake", why: "Careful is not enough against 2 who show each other their cards.", act(R) { const x = pay(R, -40 * u); return `It costs you **${usd(-x)}** until they leave.`; } }] }; } },
  { id: "stake", who: "theo", again: 14, when: R => R.ph === "season" && at(R) === 4 && !R.back && R.sn.k > 0, ask: R => ({ title: "Somebody else's money", lesson: "home-bankroll", text: `Theo waves you over. “I like watching you. Tomorrow I pay your seat, all **${usd(ROOMS[4].buy)}**. If you win, we split it. If you lose, I have lost more in one afternoon.”`, options: [
    { label: "Agreed: one seat, one night, half each", why: "You can lose nothing and win half. The rules are clear before the first hand, and that is what matters with somebody else's money.", act(R) { R.back = "theo"; return "Your next seat in the big game is paid."; } },
    { label: "Thank him, and play with your own money", why: "Then everything you win is yours, and you can get up whenever you like.", act: () => "“Independent! I like that even more,” says Theo." }] }) },
  { id: "coffee", who: "vera", when: R => at(R) >= 3 && R.me[0] >= 250, ask: R => { const f = file(R), x = f.find(y => y.off) || f[0]; return { title: "Coffee with Vera", lesson: x.lesson, text: `Vera puts down her cup. “I will tell you one thing about you, because you do not see it yourself. ${x.vera}”`, options: [
    { label: "“What would you do about it?”", why: x.tip, act: () => "“Now you can do it, or you can do it on purpose. Both are better than not knowing,” says Vera." },
    { label: "“Why do you tell me that?”", why: x.tip, act: () => "“Because it is no fun to win against somebody who does not know why,” says Vera." }] }; } }
];
const scene = id => SCENES.find(s => s.id === id);
// decisions of the whole career, out of 100
const share = R => { const n = R.st.reduce((a, s) => a + s[1], 0), p = R.st.reduce((a, s) => a + s[2], 0); return n ? Math.round(p / n * 100) : 0; };
function next(R, S, g) { if (S && S.first) return ""; const L = SCENES.filter(s => (!R.seen[s.id] || s.again && R.d - R.seen[s.id] >= s.again) && s.when(R, S)), must = L.find(s => s.id === "down" || s.id === "share"); if (must) return must.id; return L.length && R.ph === "season" && (R.d === 3 || g() < .36) ? L[Math.floor(g() * L.length)].id : ""; }
// your answer: k is its number. Gives back { grade, why, out }
function choose(R, k, rng) { const s = scene(R.now); if (!s) { R.now = ""; return null; } const q = s.ask(R), o = q.options[k]; if (!o) return null; const out = o.act ? o.act(R, rng || Math.random) || "" : ""; R.seen[s.id] = R.d; R.now = ""; R.top = Math.max(R.top, total(R)); return { title: q.title, who: s.who, label: o.label, grade: o.grade || "", why: o.why, out, lesson: q.lesson || "" }; }

/* ---------- your file ---------- */
/* How you play, beside somebody who follows the coach at tables like these (measured with tools/career-rates.js). off: far enough from it to matter */
const COACH = { in: .25, up: .2, gave: .42, bets: .62 };
function file(R) {
  const [n, v, r, b, c, f, g] = R.me, part = (x, y) => y ? x / y : 0, pc = x => Math.round(x * 100), L = [
    { k: "in", name: "Hands you play", you: part(v, n), coach: COACH.in, n, least: 60, much: .08, lesson: "start-first-hands", high: ["You play too many hands.", "Fewer hands before the flop. Most money is lost with the ones you were not sure about."], low: ["You wait too long for good cards.", "Take more hands along when you act late, above all with a raise of your own."] },
    { k: "up", name: "Hands you raise", you: part(r, n), coach: COACH.up, n, least: 60, much: .07, lesson: "pre-opening-raise", high: ["You raise nearly everything.", "Raise good hands and a few others. If it is everything, they simply call."], low: ["You come in, but you do not raise.", "When you are the first one in, raise or fold. A raise can win at once, a call never does."] },
    { k: "gave", name: "Bets that make you fold", you: part(g, f), coach: COACH.gave, n: f, least: 30, much: .12, lesson: "adv-defending", high: ["You give up too often when somebody bets.", "Against a bet of half the pot a hand has to win only 1 time in 4. Fold less, above all on the flop."], low: ["You hardly ever let a hand go.", "Ask yourself which worse hands would bet like that. If you find none, fold."] },
    { k: "bets", name: "Bets, not calls, after the flop", you: part(b, b + c), coach: COACH.bets, n: b + c, least: 30, much: .14, lesson: "post-value-bets", high: ["You bet and never just call.", "Sometimes a call keeps the hands in that you beat."], low: ["You call when you could bet.", "Good hands earn more when you bet them yourself."] }
  ];
  return L.map(x => { const d = x.you - x.coach, off = x.n >= x.least && Math.abs(d) > x.much, t = d > 0 ? x.high : x.low; return { ...x, ready: x.n >= x.least, off, d, line: off ? t[0] : "", tip: off ? t[1] : "Keep it the way it is. There is nothing here that anybody could use against you.", vera: off ? `${t[0]} ${x.name}: ${pc(x.you)} out of 100. Somebody who plays by the book is at ${pc(x.coach)}.` : `I have looked for a hole in your game for 2 weeks. ${x.name}: ${pc(x.you)} out of 100, just as it should be.` }; }).sort((a, b) => b.off - a.off || Math.abs(b.d) / b.much - Math.abs(a.d) / a.much);
}

const Career = { also, flows, news, knows, seen, count, loud, START, LOAN, HANDS, TAIL, CHIPS, VOUCH, CLEAN, NIGHTS, FIRST, YOU, NEW, SPECIAL, DUELS, SCENES, COACH, usd, sign, fresh, fix, person, of, total, vouched, beaten, seats, season, pairs, double, foe, standings, place, finish, match, rest, jar, tonight, guests, newcomer, nameOf, seatOf, outside, cup, fee, chairs, around, cash, knock, put, stake, price, broke, help, sit, seated, value, tagOf, before, dealt, dice, watch, ended, guessed, offer, answer, onward, leave, lost, scene, choose, share, file, recall, spec, asks, decide, found };
if (node) module.exports = Career; else root.Career = Career;
})(typeof self !== "undefined" ? self : this);
