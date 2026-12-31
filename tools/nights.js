/* How hard is each written night (tales/, nights.js)? Plays it many times and says how often the task is done, how the match against the opponent of the night ends, and what is left at the end.
     node tools/nights.js                        all of them, 60 times each, by somebody who decides like the coach 8 times out of 10 and goes for the task
     node tools/nights.js bar 200 .5             one place, 200 times each, by somebody who does it 5 times out of 10
     node tools/nights.js bar:6 200 .8 blind     one night, by somebody who does not know the task at all
   With a question before the night every answer is played on its own. The nights are shared out over all processors. */
const fs = require("fs"), path = require("path"), os = require("os"), { spawn } = require("child_process"), js = f => require("../site/js/" + f), P = js("poker.js"), Tb = js("table.js"), B = js("bots.js"), Ob = js("omaha-bots.js"), Pe = js("people.js"), Ms = js("missions.js"), Nt = js("nights.js"), Sc = js("schemes.js"), C = js("career.js"), Rt = require("./career-rates.js"), me = 0;
const A = process.argv.slice(2), one = A[0] === "one" ? A.slice(1) : null;
const inLag = T => T.seats.some((s, i) => i && s.pos && !s.fold && /lag/.test(s.style));
/* Somebody who has read the task and goes for it where it makes some sense. Gives back a move, or nothing when the task does not matter here */
function toward(T, X, r) {
  const a = X.aim; if (!a || a.ok && !["net", "keep", "about"].includes(a.k)) return null; const L = Tb.legal(T), s = T.seats[me], g = T.street ? Ms.look(T, me, T.street) : 0, c = g & 7, pot = Tb.pot(T), bet = f => ({ a: L.raise ? "raise" : L.check ? "check" : "call", to: L.raise ? Tb.fit(T, L.bet ? pot * f : T.bet * 3) : 0 }), t = T.game ? Ob.place(s) : B.TOP[P.codeOf(s.cards)], foes = T.seats.filter((x, i) => i && !x.fold && x.pos).length, st = Tb.story(T), first = !st.raises && !st.limp.length, i = a.who || a.over || a.lost && a.lost[0], at = i ? X.ids.indexOf(i) : -1, inn = at > 0 && T.seats[at].pos && !T.seats[at].fold, no = { a: L.check ? "check" : "fold", to: 0 }, go = { a: L.check ? "check" : "call", to: 0 }, seen = T.log.filter(e => e.s === T.street && (e.a === "bet" || e.a === "raise")).pop(), open = () => ({ a: "raise", to: Tb.fit(T, 3 * T.bb) });
  if (a.k === "few" && (X.hand < (a.from || 1) || a.to && X.hand > a.to)) return null; if (a.k === "few") return !T.street && !L.check && t > (a.q >= a.n - 1 ? .06 : .14) ? no : null;
  if (a.k === "often") { const now = X.hand >= (a.from || 1) && (!a.to || X.hand <= a.to); return now && !T.street && !L.check && first && L.raise && t < .5 ? open() : null; }
  // somebody gives you names for the way you come in (rule nick): come in often enough or seldom enough, and with raises or with calls. all: one after the other, first the ones that are missing. as: first the name, then the hand
  // sound: the same for the whole evening, one of these kinds or another one than the last time
  if (a.k === "nick" || a.k === "sound" || a.as && !a.as.includes(Nt.called(X, X.hand))) {
    const w = Nt.lately(X), N = a.k === "sound" ? [X.len] : X.rule.nick.at, to = N.find(h => h >= X.hand), had = (X.nick || []).map(x => x[1]), want = a.k === "sound" ? a.not ? X.heard === "tag" ? "lag" : "tag" : a.is[0] : a.as ? a.as[0] : a.all ? ["tag", "lag", "station", "rock"].find(k => !had.includes(k)) : a.of; if (!to) return null; const left = to - X.hand + 1, many = Math.ceil(.4 * (w.n + left)), loose = want === "lag" || want === "station", up = want === "lag" || want === "tag";
    if (T.street) return up ? L.check && c && foes < 3 ? bet(.6) : null : L.check ? no : c && L.call <= pot * .6 ? go : null; if (L.check) return null;
    if (loose) return w.v < many && t < (many - w.v >= left ? 1 : many - w.v > left / 2 ? .75 : .45) && (L.call <= 4 * T.bb || t < .2) ? up && L.raise ? st.raises ? t < .12 || w.up < w.call ? bet(1) : go : open() : go : null;
    return w.v + 1 >= many ? no : up ? L.raise && !st.raises && t < (w.up ? .2 : .4) ? open() : t < .06 ? null : no : L.call <= 3 * T.bb && t < .2 ? go : t < .04 ? null : no;
  }
  if (a.k === "never") { if (T.street || L.check) return null; return t < (st.raises ? .07 : .2) && L.raise ? st.raises ? bet(1) : open() : no; }
  if (a.k === "net" && a.n < 0) return !T.street && !L.check && t > .22 ? no : null;
  // a good host: let somebody win who has not won yet, do not take the last chips of anybody, and go to bed with about as much as before
  if (a.k === "gain") return inn && (foes === 1 || T.street && c < 4 && foes < 3) && Nt.had(T.seats[at]) + T.seats[at].all - T.seats[at].bought < a.n + 12 ? no : null;
  if (a.k === "won") { const o = T.seats.map((x, i) => i).filter(i => i && T.seats[i].pos && !T.seats[i].fold), of = i => !a.of || a.of.includes(X.ids[i]); if (a.of) { const i = o.find(of); return i && !((a.w || [])[i] >= a.n) && (o.length === 1 || T.street && c < 4 && o.length < 3) ? no : null; } return o.length && o.length < 3 && o.every(i => !((a.w || [])[i] >= a.n)) ? no : T.street && c < 4 && o.length < 3 && o.some(i => !((a.w || [])[i] >= a.n)) ? no : null; }
  if (a.k === "stand" || a.k === "all") { const o = T.seats.filter((x, i) => i && x.pos && !x.fold); return o.some(x => x.stack + x.bet < 45) && (T.street || o.length < 3) ? no : null; }
  if (a.k === "about") { const n = Nt.had(s) + s.all - s.bought; return n > a.n * .6 ? T.street ? c < 4 ? L.check ? no : L.call <= pot * .6 && n > a.n ? go : no : no : L.check ? no : L.call <= 3 * T.bb && n > a.n ? go : no : n < -a.n * .7 ? null : !T.street && !L.check && t > .12 ? no : null; }
  if (a.k === "guard") return inn && T.street && !L.check && c < 3 && seen && seen.i === at ? no : inn && T.street && L.check && c < 3 ? no : null;
  if (a.k === "keep") return inn && foes === 1 ? no : null;
  if (a.k === "image") return a.q && T.street && L.check && foes < 3 && c < 2 ? bet(.6) : null;
  if (a.k === "lay" && a.own && T.street && L.check && c > 1 && L.raise && !T.log.some(e => e.i === me && e.s && (e.a === "bet" || e.a === "raise"))) return bet(.6); // bet it first, then let go
  if (a.k === "lay") return T.street && !L.check && c && c < 4 && L.call >= pot * (c > 2 ? .45 : .2) ? no : !T.street && !L.check && t < .35 && L.call <= 3 * T.bb ? go : null;
  if (a.k === "take") return T.street && inn && L.check && c > 2 ? bet(.7) : null;
  if (a.k === "why") { const dr = T.street < 3 ? g >> 3 & 3 : 0, why = c > 2 ? 0 : dr > 1 && c < 2 ? 2 : !c && !dr ? 1 : -1; return T.street && L.check && foes < 3 && why >= 0 && !(a.all && a.got >> why & 1) ? bet(why ? .7 : .6) : null; } // a bet with a clear reason, so that somebody asks
  if (a.k !== "win") return null;
  if (a.big) return T.street > 1 && c > 2 && L.check ? bet(1.3) : null; // more than the pot, with a good hand
  if (a.cr) { const mine = T.log.some(e => e.i === me && e.s === T.street && e.a === "check"); return T.street && c > 1 ? L.check ? T.log.some(e => e.s < T.street && e.i > 0 && (e.a === "raise" || e.a === "bet")) && r() < .8 ? no : null : mine && L.raise ? bet(1) : null : null; }
  if (a.trap) { const mine = T.log.some(e => e.i === me && e.s && e.a === "check"); return T.street && c > 1 ? L.check ? T.street < 3 && !mine ? no : bet(.6) : go : null; }
  if (a.bets) return T.street && c > 2 ? L.check ? bet(.5) : bet(1) : null;
  if (a.calls) return T.street && c > 1 ? L.check ? no : seen && (!at || at < 0 || seen.i === at || c > 2) ? go : null : !T.street && inn && !L.check && t < .5 && L.call <= 4 * T.bb ? go : null;
  if (a.under) return T.street && c > 1 ? L.check ? no : pot + L.call <= a.under ? go : null : null; // a small pot: check, and call what still fits
  if (a.card) { const has = s.cards.some(x => a.card.includes(x[0])); return has && !T.street && (first || L.call <= 2 * T.bb) && t < .85 ? L.raise && first ? open() : go : has && T.street && L.check && foes < 3 ? bet(.6) : null; }
  if (a.pos) { const here = { late: ["CO", "BTN"], blind: ["SB", "BB"] }[a.pos].includes(s.pos); return here && !T.street && first && L.raise && t < .6 ? open() : here && !T.street && !L.check && t < .5 && L.call <= 3 * T.bb ? go : here && T.street && L.check && foes < 3 ? bet(.6) : null; }
  if (a.quiet) return !T.street && first && L.raise && t < .4 ? open() : T.street && L.check && foes < 3 && c < 3 ? bet(.6) : null;
  if (a.again) return !T.street && st.raises === 1 && L.raise && t < .2 ? bet(1) : null;
  if (a.air) return T.street >= a.air && L.check && c < 2 && foes < 3 ? bet(.7) : !T.street && first && L.raise && t < .4 ? open() : null;
  if (a.catch) return T.street && !L.check && c && seen && /lag/.test(T.seats[seen.i].style) && L.call <= pot * (c > 1 ? .8 : .4) ? go : T.street && L.check && c > 1 && inLag(T) ? no : !T.street && !L.check && t < .4 && L.call <= 4 * T.bb ? go : null;
  if (a.lost) return T.street && inn && c > 2 ? L.check ? bet(.7) : bet(1) : null;
  if (a.show && a.pot) return T.street && c > 2 && L.check ? bet(.6) : null; if (a.bomb) return T.bomb && T.street && c > 1 && L.check ? bet(.6) : null; return null;
}
// what somebody says about a stranger or about the one they are looking for, from what everybody can count
const share = s => [s.seen.v / Math.max(1, s.seen.n), s.seen.r / Math.max(1, s.seen.n)], USUAL = { station: [.45, .05], rock: [.13, .08], lag: [.38, .28], tag: [.22, .17] };
// who has whose plan, or who plays which part (when the parts are about the story and not about plans, 6 of 10 have listened): somebody who keeps notes, and gives the plans out so that all of it fits best. Nobody has their own, every part is there one time, and with twice each of them at least one time. NONE: so much has to speak for a part before somebody believes that there is one
const NONE = 1.2;
/* somebody puts down a part in the middle of the evening (stop, with see: who it is). You say so as soon as they have raised in 2 of their last 4 hands, or in 3 of the last 7 */
function sure(X) { const a = [X.must, X.aim].find(a => a && a.k === "stop" && a.see && !a.ok), T = X.T; if (!a) return; Sc.watch(T, false); const s = T.seats[X.ids.indexOf(a.see)], h = (s && s.book || {}).r || "", n = k => h.slice(-k).split("R").length - 1; X.sure = n(4) > 1 || n(7) > 2; }
function deal(X, r) {
  sure(X); const a = [X.must, X.aim].find(a => a && a.k === "whose" && !a.ok), T = X.T; if (!a) return; if (a.parts && !a.parts.some(p => Sc.BOOK[p[0]])) { X.whose = X.whose || (r() < .6 ? a.is.slice() : P.shuffle(a.is.slice(), r)); return; } Sc.watch(T, false); const P4 = a.parts ? a.parts.map(p => p[0]) : a.plan, W = a.of.map(id => { const L = Sc.suspects(T, X.ids.indexOf(id)); return P4.map(p => p === "none" ? NONE : (L.find(x => x.id === p) || { w: 0 }).w); });
  const all = (k, used) => k === W.length ? a.twice && P4.some((_, j) => !used.includes(j)) ? [] : [[]] : W[k].flatMap((_, j) => !a.parts && j === k || !a.twice && used.includes(j) ? [] : all(k + 1, [...used, j]).map(x => [j, ...x])), worth = x => x.reduce((s, j, k) => s + W[k][j], 0); X.whose = P.shuffle(all(0, []), r).sort((x, y) => worth(y) - worth(x))[0].map(j => a.parts ? P4[j] : a.of[j]);
}
/* In the dark (rule dark) nobody sees the own cards. What is left: the seat, the price, and what the others do. A bean pays when many chips are at stake, or when there are more beans than hands. Whoever has to win without cards (wish) raises whenever nobody before them has, and bets whenever they only check. Gives back a move, or nothing as soon as the cards have been felt. q: how sensible they are */
function dark(T, X, q, r) {
  if (!Nt.blind(X)) return null; const L = Tb.legal(T), s = T.seats[me], pot = Tb.pot(T), st = Tb.story(T), bb = T.bb, in4 = T.seats.filter((x, i) => i && x.pos && !x.fold), foes = in4.length, duel = T.seats.filter(x => x.pos).length === 2, G = [X.must, X.aim].filter(a => a && !a.ok), wish = G.find(a => a.blind && (!a.pos || (a.pos === "blind" ? ["SB", "BB"] : ["CO", "BTN"]).includes(s.pos))), kept = Math.max(0, ...G.filter(a => a.k === "spare").map(a => a.n)), free = Math.max(0, X.dark - kept), rest = Math.max(duel ? 5 : 1, (X.match ? 20 : X.len || 60) - X.hand + 1), rich = free / rest;
  const no = { a: L.check ? "check" : "fold", to: 0 }, go = { a: L.check ? "check" : "call", to: 0 }, up = f => L.raise ? { a: "raise", to: Tb.fit(T, L.bet ? pot * f : T.street ? T.bet * 3 : ((duel ? 2.5 : 3) + st.limp.length) * bb) } : go, touch = () => free > 0 && Nt.feel(X), mine = T.log.filter(e => e.i === me && e.pot && (e.a === "bet" || e.a === "raise")), late = ["CO", "BTN", "SB"].includes(s.pos), price = L.check ? 0 : L.call / (pot + L.call);
  if (r() > q) { const x = r(); if (x < .3 && touch()) return null; return x < .55 ? no : x < .8 ? L.call > pot ? no : go : up(.5); }
  // few chips behind: now every hand can be the last one
  if (duel && Math.min(s.stack, ...in4.map(x => x.stack)) + s.bet < 14 * bb && touch()) return null;
  if (!T.street) {
    if (L.check) return st.limp.length && (st.limp.length < 3 && r() < (wish ? .5 : .15) || duel && r() < .4) ? up(1) : no;
    if (duel) { if (rich > (st.raises ? .15 : .4) && touch()) return null; return !st.raises ? r() < .85 ? up(1) : no : price < .36 && r() < .5 ? go : no; }
    if (!st.raises && !st.limp.length && late) return r() < (wish ? .95 : .7) ? up(1) : no; if (!st.raises && !wish && rich > .45 && touch()) return null;
    if (!st.raises && st.limp.length < 2 && (late && wish || s.pos === "BTN") && r() < (wish ? .8 : .5)) return up(1); if (st.raises === 1 && s.pos === "BB" && L.call <= 2 * bb && r() < (wish ? .7 : .35)) return go; return st.raises && rich > .4 && touch() ? null : no;
  }
  if (!L.check) { if (pot >= (duel ? 5 : 7) * bb && price < .4 && touch()) return null; return price < .15 ? go : no; }
  const all = T.log.filter(e => e.s === T.street - 1 && e.s && e.pot).every(e => e.a === "check"), street = mine.filter(e => e.s).length, led = mine.some(e => !e.s), last = T.log.filter(e => e.s === T.street && e.pot).length >= foes;
  if (foes < 3 && !street && (led || last || T.street > 1 && all) && r() < (wish ? .9 : .7)) return up(.55); if (street && pot >= 8 * bb && touch()) return null; return street === 1 && wish && foes < 2 && r() < .4 ? up(.6) : no;
}
function think(X, r) {
  deal(X, r); const a = X.aim, T = X.T; if (!a || a.ok) return; if (a.k === "guess" && X.hand >= 8) { const i = a.who ? X.ids.indexOf(a.who) : T.seats.findIndex((s, i) => i && !X.guessed[i] && s.seen.n >= 8), s = T.seats[i]; if (!s || s.seen.n < 8 || X.guessed[i]) return; const [v, u] = share(s), k = Object.entries(USUAL).sort(([, x], [, y]) => Math.hypot(x[0] - v, (x[1] - u) * 1.5) - Math.hypot(y[0] - v, (y[1] - u) * 1.5))[0][0]; X.guessed[i] = k; s.known = true; Nt.styled(X, i, s.style === k || s.base === k || !!s.mind && /ag/.test(k)); }
  if (a.k === "who") { const out = ((X.tale && Nt.night(...X.tale) || {}).ev || []).filter(e => e.h <= X.hand).flatMap(e => [...e.t.matchAll(/\{@(\w+)\}/g)].map(m => m[1])), L = T.seats.map((s, i) => i).filter(i => i && (!a.among || a.among.includes(X.ids[i])) && !out.includes(X.ids[i])), off = i => { const [v, u] = share(T.seats[i]), x = a.among ? USUAL[Pe.CAST[X.ids[i]].style] : USUAL[Pe.CAST[a.of].style], d = Math.hypot(v - x[0], (u - x[1]) * 1.5); return a.among ? -d : d; }; X.pick = L.sort((x, y) => off(x) - off(y))[0]; }
}
/* You have the crank (rule crank), and a hand is over. Turn it when a task counts it, sooner when it gets light early, and else when you have clearly more chips than most. A round table of so many chips is nearly over when the big blind is a 20th of them */
function crank(X, r) {
  if (!Nt.turning(X)) return; const T = X.T, n = X.hand - X.crank.h, L = Tb.left(T), all = L.reduce((a, s) => a + s.stack, 0), mine = T.seats[me].stack, a = [X.must, X.aim].find(a => a && a.k === "crank" && !a.ok), when = [X.must, X.aim].find(a => a && a.k === "when"), rest = (X.rule.dawn || 0) - X.hand, need = Tb.LEVELS.findIndex(x => x[1] >= all / 20) - T.level;
  if (when ? X.hand >= when.from && n > 1 : a && Nt.KINDS.crank.counts(X, a) ? r() < .7 : X.rule.dawn ? need > 0 && n >= Math.max(1, rest / (need + 1)) : mine * L.length > 1.3 * all && n > 2 && r() < .4) Nt.turn(X);
}
// one night, as often as it is asked for
function night(id, k, N, q, blind, seed) {
  const n = Nt.night(id, k), b = Nt.BOOK[id], room = Pe.ROOMS.findIndex(x => x.id === id), r = P.seeded(seed), o = n.c ? n.c.o.map((_, i) => i) : [-1], out = [];
  for (const c of o) {
    const y = { id, k, c, N, done: 0, w: 0, d: 0, net: 0, broke: 0, hands: 0, moves: 0, own: 0 };
    for (let j = 0; j < N; j++) {
      const R = C.fresh(Math.floor(r() * 1e9)); R.open = room; R.sc = room || k > 4 ? 1 : 0; R.m = 1e8; if (n.c && n.c.if) R.cards[n.c.if] = 1; R.wn[id] = [k, 0]; for (let i = 0; i < room; i++) R.wn[Pe.ROOMS[i].id] = [Nt.BOOK[Pe.ROOMS[i].id].nights.length, 0];
      C.season(R, room); R.sn.k = k % R.sn.len; R.sn.w[R.sn.k] = k; if (c >= 0) C.decide(R, c); const N0 = C.tonight(R), X = C.sit(R, { k: "night", chair: Math.max(0, C.chairs(N0.foes).indexOf("best")) }, r); X.reading = true;
      const Z = Rt.play(X, { q, r, toward: blind ? null : T => r() < .9 && toward(T, X, r), before: () => C.before(X, R, r), ended() { C.ended(X, R); think(X, r); } }), S = C.leave(X, R, r); y.done += S.tale.ok; y.w += S.w > 0; y.d += !S.w; y.net += S.res.you.c; y.broke += !!X.broke; y.hands += Z.hands; y.moves += Z.n; y.own += S.score;
    } out.push(y);
  } return out;
}
/* Whoever has seen the cards of somebody (rack with worn, or an empty hanger), plays against them as long as nobody else is in the hand: how often do I win against that, and what does it cost? q: how sensible they are */
function known(T, X, q, r) {
  if (X.worn === -2 && Tb.legal(T)) { if (X.looked !== X.hand) { X.looked = X.hand; X.sees = r() < q + .2; } if (X.sees) return { a: Tb.legal(T).check ? "check" : "fold", to: 0 }; } // the hanger with the tag is empty
  const w = X.rule && X.rule.rack, i = w && X.worn >= 0 && w.worn ? X.ids.indexOf(w.wear) : -1, L = i > 0 ? Tb.legal(T) : null; if (!L || T.seats[i].fold || !T.street && !L.call || T.seats.filter((s, k) => k && s.pos && !s.fold).length > 1 || r() > q + .15) return null;
  const e = P.equity(T.seats[me].cards, T.seats[i].cards, T.board, { iterations: 150, rng: r }).equity, pot = Tb.pot(T); if (L.call) return e > .62 && L.raise && r() < .5 ? { a: "raise", to: Tb.fit(T, Math.max(L.min, T.bet * 3)) } : e > L.call / (pot + L.call) + .04 ? { a: "call", to: 0 } : { a: "fold", to: 0 };
  return L.raise && (e > .58 || e < .3 && r() < .25) ? { a: "raise", to: Tb.fit(T, Math.max(L.min, Math.round(pot * .6))) } : { a: "check", to: 0 };
}
module.exports = { toward, think, dark, known, crank, night };
if (require.main !== module) return;
if (one) { console.log(JSON.stringify(night(one[0], +one[1], +one[2], +one[3], one[4] === "blind", +one[5]))); return; }
const what = A.find(x => /^[a-z]+(:\d+)?$/.test(x) && x !== "blind") || "", num = A.filter(x => /^[\d.]+$/.test(x)).map(Number), N = num[0] || 60, q = num[1] || .8, blind = A.includes("blind"), jobs = [], res = {};
for (const b of Object.values(Nt.BOOK)) b.nights.forEach((n, k) => { if (what && what !== b.id && what !== `${b.id}:${k + 1}`) return; const parts = Math.max(1, Math.ceil(N / 40)); for (let p = 0; p < parts; p++) jobs.push([b.id, k, Math.ceil(N / parts), q, blind ? "blind" : "go", 7919 * (p + 1) + k * 104729 + b.id.length * 31 + Math.round(q * 1000)]); });
const all = jobs.length; let run = 0; (function next() {
  while (run < os.cpus().length && jobs.length) { const j = jobs.shift(), c = spawn(process.execPath, [__filename, "one", ...j.map(String)], { stdio: ["ignore", "pipe", "inherit"] }); let t = ""; run++; c.stdout.on("data", x => { t += x; }); c.on("close", () => { run--; try { JSON.parse(t).forEach(y => { const key = `${y.id} ${y.k} ${y.c}`, z = res[key] = res[key] || { ...y, N: 0, done: 0, w: 0, d: 0, net: 0, broke: 0, hands: 0, moves: 0, own: 0 }; for (const f of ["N", "done", "w", "d", "net", "broke", "hands", "moves", "own"]) z[f] += y[f]; }); } catch (e) { console.log("failed:", j.join(" "), t.slice(0, 200)); } next(); }); }
  if (!run && !jobs.length) { const pc = (x, n) => String(Math.round(x / n * 100)).padStart(3) + "%", order = Object.keys(Nt.BOOK); console.log(`${all} parts, follows ${q}${blind ? ", does not know the task" : ""}. task done, match won, chips at the end, out of chips, score`); Object.values(res).sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id) || a.k - b.k || a.c - b.c).forEach(z => { const n = Nt.night(z.id, z.k), p = z.done / z.N * 100; console.log(`${p < 30 ? "HARD" : p > 85 ? "easy" : "    "} ${(z.id + " " + (z.k + 1) + (z.c >= 0 ? "abc"[z.c] : "")).padEnd(12)} ${n.t.padEnd(34)} ${pc(z.done, z.N)} ${pc(z.w + z.d / 2, z.N)} ${String(Math.round(z.net / z.N)).padStart(5)} ${pc(z.broke, z.N)} ${Math.round(z.own / z.N)}  ${n.aim.k}`); }); }
})();
