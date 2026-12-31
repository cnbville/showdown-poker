/* Finds the hands for "The last week" (site/js/week.js), the long case behind Wanda's tapes. The plan is in content/_week.js: who sits at table 1 on which night, how they play, and what a tape has to show. This tool plays whole nights with those people until one of them shows it clearly.
   Two things happen here that no computer player in the game may do, because they are the crime: somebody plays as if they knew the cards of 2 others (seen), and somebody loses to a friend on purpose (gift). They only exist on these tapes. What it finds goes to content/_week.json and stays there.
     node tools/week.js cut <number or all> [nights=400]
     node tools/week.js print <number or all>
   JOBS=2 in front of it leaves the other processors alone */
const js = f => require("../site/js/" + f), P = js("poker.js"), Tb = js("table.js"), B = js("bots.js"), S = js("schemes.js"), fs = require("fs"), path = require("path"), os = require("os"), { fork } = require("child_process");
const FILE = path.join(__dirname, "../content/_week.json"), read = () => { try { return JSON.parse(fs.readFileSync(FILE, "utf8")); } catch (e) { return {}; } };
const TEXT = require("../content/_week.js"), ME = "Raoul", MOVE = { fold: "f", check: "k", call: "c", bet: "b", raise: "r" }, up = e => e.a === "bet" || e.a === "raise", count = T => T.log.filter(e => MOVE[e.a]).length, copy = x => JSON.parse(JSON.stringify(x));
const PLAN = TEXT.tapes.map(c => { const t = (c.t || "").split(", ").filter(Boolean).map(s => s.split(" ")), at = w => t.findIndex(x => x[0] === w); return { H: 40, sb: 100, bb: 200, chips: 20000, ...c, t: t.map(x => x.slice(0, 2)), ploys: t.map(x => x[2] || ""), at, he: at(ME), seen: (c.seen || "").split(" ").filter(Boolean).map(at) }; });
// how often the first 2 cards win against the other 2: exact on the last 2 streets, 90 tries on the flop
const eq = (a, b, board) => { if (board.length > 3) return P.equity(a, b, board).equity; const deck = P.fullDeck().filter(x => !a.includes(x) && !b.includes(x) && !board.includes(x)), r = P.seeded(P.rv(a[0]) * 7 + P.rv(b[0]) * 3 + P.rv(board[0])); let w = 0; for (let k = 0; k < 90; k++) { const i = Math.floor(r() * deck.length), j = (i + 1 + Math.floor(r() * (deck.length - 1))) % deck.length, B5 = [...board, deck[i], deck[j]], z = P.cmp(P.evaluate([...a, ...B5]), P.evaluate([...b, ...B5])); w += z > 0 ? 1 : z ? 0 : .5; } return w / 90; };
const cls = (c, b) => P.classify(c, b).cls, word = (c, b) => P.handName(P.evaluate([...c, ...b]));

/* ---------- one night ---------- */
function room(c, seed) {
  const T = Tb.create({ kind: "cash", stack: c.chips, sb: c.sb, bb: c.bb, seed, seats: c.t.map(([name, style], i) => ({ name, style, stack: c.stacks ? c.stacks[i] : undefined })) });
  T.seats.forEach((s, i) => { Object.assign(s, { base: s.style, temper: 0, gear: "", mood: null, ploys: {} }); if (c.ploys[i]) s.ploys = { [c.ploys[i]]: .95 }; }); return T;
}
const kind = (T, m, L) => m.a === "raise" ? T.bet ? "r" : "b" : m.a === "check" || m.a === "call" && L.check ? "k" : m.a[0];
const live = T => T.seats.map((s, i) => i).filter(i => T.seats[i].pos && !T.seats[i].fold);
/* What he is told: null when somebody is in the hand whose cards nobody sees, or when it is not clear. "winter": you are beaten, "sommer": go on */
function told(T, i, c) { const F = live(T).filter(j => j !== i); if (!T.street || !F.length || !F.every(j => c.seen.includes(j))) return null; const E = Math.min(...F.map(j => eq(T.seats[i].cards, T.seats[j].cards, T.board))); return { E, F, sign: E < .26 ? "winter" : E > .68 ? "sommer" : "" }; }
/* One hand. x: what was heard [after so many moves, seat or -1 for the loudspeaker, text], D: every answer of his to a bet after the flop, with the cards that nobody could see: E: his chance, need: the price, ok: was it right. W: the moves of somebody the tape is about */
function play(T, c, r, h, D0) {
  const st = T.seats.map(s => s.stack), x = [], hear = () => { const y = S.said(T); if (y) x.push([count(T), y.i, y.t.replace(/\uFE0E/g, "")]); }, on = c.seen.length && h >= (c.since || 1), D = [], W = [], gv = c.gift != null ? c.at(c.gift) : -1, eye = (c.watch || "").split(" ").filter(Boolean).map(c.at); Tb.deal(T, D0); hear(); let sign = "", gift = 0;
  for (let k = 0; !T.over && k < 300; k++) {
    if (T.todo) { Tb.step(T); hear(); continue; } const i = T.turn, L = Tb.legal(T), pot = Tb.pot(T), him = i === c.he, F = live(T).filter(j => j !== i); let m = B.decide(T, i, r);
    // before the flop he goes along with those 2 more often than with others, because later he will know
    if (him && on && !T.street && m.a === "fold" && L.call && L.call <= 6 * T.bb) { const A = F.filter(j => T.seats[j].in >= T.bet); if (A.length && A.every(j => c.seen.includes(j)) && B.TOP[P.codeOf(T.seats[i].cards)] < (T.seats[i].in >= T.bb ? .75 : .5)) m = { a: "call", to: 0 }; }
    // the voice: once in a hand, when it is about something
    if (him && on && !sign && pot >= 7 * T.bb && (T.street > 1 || L.call)) { const w = told(T, i, c); if (w && w.sign) { sign = w.sign; x.push([count(T), -1, sign]); } }
    if (him && sign && T.street) { const weak = /weak|draw|medium/.test(cls(T.seats[i].cards, T.board)); m = sign === "winter" ? { a: L.check ? "call" : "fold", to: 0 } : L.check ? weak ? { a: "call", to: 0 } : { a: "raise", to: Tb.fit(T, Math.round(pot * .6)) } : weak || r() < .5 ? { a: "call", to: 0 } : { a: "raise", to: Tb.fit(T, Math.round(L.call * 3 + T.seats[i].in)) }; }
    // the friend: with good cards he puts chips in, and on the last card he lets them go
    if (gv >= 0 && T.street && F.length === 1) {
      if (i === gv && F[0] === c.he) { if (T.street === 3 && L.call && pot > 14 * T.bb) { m = { a: "fold", to: 0 }; gift = 1; } else if (T.street < 3) m = L.check && T.street === 2 && r() < .5 ? { a: "raise", to: Tb.fit(T, Math.round(pot * .6)) } : { a: "call", to: 0 }; }
      if (him && F[0] === gv && L.check && (T.street === 3 || r() < .6)) m = { a: "raise", to: Tb.fit(T, Math.round(pot * (T.street === 3 ? .7 : .55))) };
    }
    const E = T.street && (him && L.call || eye.includes(i)) ? Math.min(...F.map(j => eq(T.seats[i].cards, T.seats[j].cards, T.board))) : 0, a = kind(T, m, L);
    if (him && T.street && L.call) { const need = L.call / (pot + L.call); D.push({ F, E, need, a, s: T.street, cls: cls(T.seats[i].cards, T.board), had: word(T.seats[i].cards, T.board), k: count(T), sign, big: L.call / Math.max(1, pot - L.call), ok: a === "f" ? E < need : E >= need, far: Math.abs(E - need) }); }
    if (eye.includes(i)) { let sure = 0; if (c.sure && (T.street || c.sure === 2)) { const z = P.seeded(h * 97 + k * 13 + 5); for (let q = 0; q < 40; q++) { const o = B.decide(T, i, z), b = kind(T, o, L); if (b === a) sure++; } sure /= 40; } W.push({ i, k: count(T), s: T.street, call: L.call, pot, a, to: m.to, F, E, cls: T.street ? cls(T.seats[i].cards, T.board) : "", sure, f: m.a === "raise" ? (m.to - T.seats[i].in) / Math.max(1, pot) : 0 }); }
    Tb.act(T, m.a, m.to || 0); hear();
  }
  if (!T.over) return null; const book = T.seats.map(s => copy(((s.book || {}).c) || {})); S.watch(T, true); const R = T.result, ev = R.plots || [];
  const hit = T.seats.map((s, i) => { const o = {}, b = (s.book || {}).c || {}; for (const id in b) { const p = book[i][id] || [0, 0]; if (b[id][1] > p[1]) o[id] = [b[id][0] - p[0], b[id][1] - p[1]]; } return o; });
  const how = i => { const s = T.seats[i], L = T.log.filter(e => e.i === i && MOVE[e.a]); if (!s.pos) return " "; const z = L.some(e => e.s && up(e)) ? "b" : L.some(e => !e.s && up(e)) ? "r" : L.some(e => e.a === "call") ? "c" : L.some(e => e.a === "fold") ? "." : "k"; return R.net[i] > 0 ? z === "." ? "K" : z.toUpperCase() : z; };
  return { h, st, end: T.seats.map(s => s.stack), btn: T.btn, cards: T.seats.map(s => s.pos ? s.cards.join("") : ""), board: T.board.join(""), log: T.log.filter(e => MOVE[e.a]).map(e => [e.i, MOVE[e.a], e.to, e.s, e.n, e.pot, e.all ? 1 : 0]), pos: T.seats.map(s => s.pos), show: !!R.show, fold: T.seats.map(s => s.fold), net: R.net.slice(), pot: R.pots.reduce((a, p) => a + (p.back ? 0 : p.size), 0) / T.bb, l: [T.sb, T.bb, T.ante], x, ev, D, W, sign, gift, hit, how: T.seats.map((_, i) => how(i)), moves: count(T) };
}
/* What a hand has to be like to be one of those that a tape is about. Each gives a number: how clear it is, 0 for no */
const last = a => a[a.length - 1], bets = (x, i) => x.log.filter(e => e[0] === i && e[3] && e[1] === "b" && !e[6]).map(e => e[4] / Math.max(1, e[5])), fair = x => Math.max(0, 1 - Math.max(0, x.moves - 11) * .12) + Math.min(1.5, x.pot / 30);
const WANT = {
  // he lets a very good hand go, and it was beaten
  fold(x, c) { const d = last(x.D); return x.sign === "winter" && d && d.a === "f" && d.cls === "strong" && d.E < .12 && d.s > 1 && d.big < 1.3 ? 1 + fair(x) + (d.s === 3 ? .5 : 0) : 0; },
  // he pays with next to nothing, and it was enough
  call(x, c) { const d = last(x.D); return x.sign === "sommer" && d && d.a === "c" && d.s === 3 && d.cls === "weak" && d.E > .9 && d.big > .4 && x.show && x.D.every(y => y.a === "c") ? 1 + fair(x) + Math.min(1, d.big) : 0; },
  // an honest man who is wrong: he folds the better hand, or he pays with the worse one
  xfold(x, c) { const d = last(x.D); return !x.sign && d && d.a === "f" && d.s > 1 && d.E > .8 && d.far > .4 && (!c.whom || d.F.every(j => c.whom.includes(j))) ? 1 + fair(x) + (d.s === 3 ? .5 : 0) : 0; },
  xcall(x, c) { const d = last(x.D); return !x.sign && d && d.a === "c" && d.s === 3 && d.E < .1 && d.big > .4 && (!c.whom || d.F.every(j => c.whom.includes(j))) ? 1 + fair(x) + Math.min(1, d.big) : 0; },
  // nothing special: he is in it, and what he does is what anybody would do
  plain(x, c) { const L = x.log.filter(e => e[0] === c.he && e[3]).length, d = last(x.D); return !x.sign && !x.gift && L && x.pot > 5 && (!d || d.ok && d.far > .1 && !(d.a === "f" && /strong|good/.test(d.cls)) && !(d.a !== "f" && d.cls === "weak")) ? 1 + fair(x) : 0; },
  // a voice, and it is about somebody who does not exist. He does what anybody could have done, so on its own it says nothing
  voice(x, c) { const d = last(x.D); return x.sign && d && x.pot > 8 && (x.sign === "winter" ? d.a === "f" && /medium|weak/.test(d.cls) : d.a !== "f" && /strong|good/.test(d.cls)) ? 1 + fair(x) : 0; },
  resteal(x, c) { const i = c.at("Johanna") >= 0 ? c.at("Johanna") : c.at("Klara"), y = x.hit[i].resteal; return y && y[0] ? 1 + fair(x) + B.TOP[P.codeOf(Tb.pairs(x.cards[i]))] : 0; },
  big(x, c) { const b = bets(x, c.he), e = x.log.filter(e => e[0] === c.he && e[3]), z = P.classify(Tb.pairs(x.cards[c.he]), Tb.pairs(x.board)).cls; return b.length && b.every(f => f > .72) && z === "strong" && !e.some(y => y[1] === "r") ? 1 + fair(x) + (x.show ? .5 : 0) + .4 * b.length : 0; },
  little(x, c) { const b = bets(x, c.he), e = x.log.filter(e => e[0] === c.he && e[3]), z = P.classify(Tb.pairs(x.cards[c.he]), Tb.pairs(x.board)).cls; return b.length && b.every(f => f < .4) && /weak|medium/.test(z) && !e.some(y => y[1] === "r") ? 1 + fair(x) + (x.show ? .5 : 0) + .4 * b.length : 0; },
  visit(x, c) { const i = c.at("Theodor"), y = x.hit[i], n = (y.visit || [0])[0] + 2 * (y.visit2 || [0])[0]; return n ? n + fair(x) : 0; },
  quiet(x, c) { const y = x.hit[c.at("Henriette")], n = (y.trap || [0])[0] + (y.trap2 || [0])[0]; return n && x.net[c.at("Henriette")] > 6 * c.bb ? n + fair(x) : 0; },
  loud(x, c) { const i = c.at("Gustav"), b = x.log.filter(e => e[0] === i && e[3] && /[br]/.test(e[1])).length, z = P.classify(Tb.pairs(x.cards[i]), Tb.pairs(x.board)).cls; return b > 1 && x.board.length > 6 && z === "weak" ? b + fair(x) : 0; },
  // the friend lets go of a hand that nobody lets go
  gift(x, c) { const i = c.at(c.gift), e = x.log.filter(e => e[0] === i), z = x.board.length === 10 && x.fold[i] ? P.classify(Tb.pairs(x.cards[i]), Tb.pairs(x.board)).cls : ""; const v = z === "strong" ? P.evaluate([...Tb.pairs(x.cards[i]), ...Tb.pairs(x.board)])[0] : 0, him = P.evaluate([...Tb.pairs(x.cards[c.he]), ...Tb.pairs(x.board)]), mine = P.evaluate([...Tb.pairs(x.cards[i]), ...Tb.pairs(x.board)]); return x.gift && v > 2 && P.cmp(mine, him) > 0 && last(e)[1] === "f" ? v + fair(x) : 0; },
  // somebody takes a lot from him in one hand
  swing(x, c) { const i = c.at("Henriette"); return x.net[i] > 30 * c.bb && x.net[c.he] < -30 * c.bb ? 3 - Math.abs(x.net[i] / c.bb - 45) / 40 : 0; },
  // he pays with nothing, and it costs somebody nearly everything
  ruin(x, c) { const v = WANT.call(x, c); return v && x.net[c.at("Gustav")] < -30 * c.bb ? v + 1 : 0; },
  // a good hand of Gustav's, a better one of his, and a lot in the middle
  loss(x, c) { const g = c.at("Gustav"), z = cls(hole(x, g), Tb.pairs(x.board)); return !x.sign && x.net[g] < -32 * c.bb && x.net[c.he] > 0 && x.show && /good|strong/.test(z) ? 1 + fair(x) + Math.min(1, -x.net[g] / c.bb / 80) : 0; },
  // he puts everything in against Gustav, who has more, and wins: he gets exactly as much as he had himself
  double(x, c) { const g = c.at("Gustav"), i = c.he; return !x.sign && x.st[i] < .8 * x.st[g] && x.end[i] >= 2 * x.st[i] && x.net[g] <= -x.st[i] && x.moves < 16 && x.show ? 2 + fair(x) : 0; },
  // Gustav loses nearly everything that lies in front of him
  empty(x, c) { const g = c.at("Gustav"); return x.end[g] > 0 && x.end[g] < 12 * c.bb && x.net[g] < -35 * c.bb && x.net[c.he] > 30 * c.bb && x.moves < 16 ? 2 + fair(x) : 0; },
  // moves that somebody nearly always makes: x.stop is where the tape has to stop
  tcall(x, c) { const i = c.at("Theodor"), w = x.W.find(w => w.i === i); return at(x, w, w && !w.s && w.a === "c" && w.call > 0 && w.call <= c.bb && w.sure >= .85 && w.k); },
  tfold(x, c) { const i = c.at("Theodor"), w = x.W.filter(w => w.i === i), k = w.findIndex(y => !y.s && y.a === "f"); return at(x, w[k], k > 0 && w[0].a === "c" && w[k].sure >= .8); },
  tstay(x, c) { const i = c.at("Theodor"), w = x.W.find(w => w.i === i && w.s && w.call && w.a === "c" && /weak|medium/.test(w.cls) && w.sure >= .8 && w.call > .3 * (w.pot - w.call)); return at(x, w, w); },
  rsmall(x, c) { const w = x.W.filter(w => w.i === c.he && w.s), k = w.findIndex((y, n) => n && w[n - 1].a === "b" && w[n - 1].f < .42 && w[n - 1].s === y.s && y.a === "f"); return at(x, w[k], k > 0 && w[k].sure >= .75); },
  rbig(x, c) { const w = x.W.filter(w => w.i === c.he && w.s), k = w.findIndex((y, n) => n && w[n - 1].a === "b" && w[n - 1].f > .7 && w[n - 1].s === y.s && /[cr]/.test(y.a)); return at(x, w[k], k > 0 && w[k].sure >= .6 && w[k].cls === "strong"); },
  noise(x, c) { const d = last(x.D); return !x.sign && d && d.s > 1 && d.F.some(j => !c.seen.includes(j)) && x.moves < 15 ? (x.stop = d.k, x.hear = "taxi", 1 + fair(x)) : 0; },
  stick(x, c) { const i = c.at("Theodor"), w = x.W.filter(w => w.i === i && w.s > 1 && w.call && w.a === "c" && /weak|medium/.test(w.cls) && w.F.length === 1 && w.F[0] !== c.he && w.call > .4 * (w.pot - w.call)).pop(); return at(x, w, w && w.sure >= .7); },
  grudge(x, c) { const i = c.at("Gustav"), w = x.W.find(w => w.i === i && w.call && w.a === "r" && w.F.includes(c.he) && (x.log.slice(0, w.k).filter(e => /[br]/.test(e[1])).pop() || [])[0] === c.he); return at(x, w, w && w.sure >= .5); },
  mute(x, c) { const i = c.at("Henriette"), w = x.W.find(w => w.i === i && w.s === 1 && !w.call && w.a === "k" && w.cls === "strong"); return at(x, w, w && w.sure >= .6 && x.net[i] > 5 * c.bb); },
  // the last hand: everything in the middle with nothing, against somebody who has next to nothing himself
  bluff(x, c) { const g = c.at("Gustav"), d = last(x.D), e = last(x.log.filter(e => e[0] === g)); return x.sign === "sommer" && d && d.a === "c" && d.s === 3 && /weak|medium/.test(d.cls) && P.evaluate([...hole(x, c.he), ...Tb.pairs(x.board)])[0] === 1 && !P.evaluate([...hole(x, g), ...Tb.pairs(x.board)])[0] && e[1] === "b" && e[6] && x.x.some(y => y[2] === "sommer" && y[0] === d.k) && d.F.length === 1 ? 2 + fair(x) + d.big : 0; },
  any: () => 1
};
const at = (x, w, ok) => { if (!ok || !w) return 0; x.stop = w.k; return 1 + fair(x) + (w.sure || 0); };
/* Which decks are worth trying for it: most hands that are wanted here are rare, and a look at the cards is quicker than playing the hand. C: the cards of every seat, R: the 5 shared ones */
const strong = (a, R) => cls(a, R) === "strong", beats = (a, b, R) => P.cmp(P.evaluate([...a, ...R]), P.evaluate([...b, ...R])) > 0, seenBy = (c, f) => c.seen.some(f), others = c => c.whom || c.t.map((_, i) => i).filter(i => i !== c.he);
const PRE = {
  fold: (C, R, c) => strong(C[c.he], R) && seenBy(c, j => beats(C[j], C[c.he], R) && beats(C[j], C[c.he], R.slice(0, 4))),
  call: (C, R, c) => cls(C[c.he], R) === "weak" && seenBy(c, j => beats(C[c.he], C[j], R)),
  xfold: (C, R, c) => /good|medium/.test(cls(C[c.he], R)) && others(c).some(j => beats(C[c.he], C[j], R) && B.TOP[P.codeOf(C[j])] < .5),
  xcall: (C, R, c) => /good|strong/.test(cls(C[c.he], R)) && others(c).some(j => beats(C[j], C[c.he], R) && B.TOP[P.codeOf(C[j])] < .6),
  gift: (C, R, c) => P.evaluate([...C[c.at(c.gift)], ...R])[0] > 2 && strong(C[c.at(c.gift)], R) && beats(C[c.at(c.gift)], C[c.he], R) && B.TOP[P.codeOf(C[c.he])] < .5,
  swing: (C, R, c) => strong(C[c.at("Henriette")], R) && /good|strong/.test(cls(C[c.he], R)) && beats(C[c.at("Henriette")], C[c.he], R),
  big: (C, R, c) => strong(C[c.he], R) && B.TOP[P.codeOf(C[c.he])] < .3, little: (C, R, c) => /weak|medium/.test(cls(C[c.he], R)) && B.TOP[P.codeOf(C[c.he])] < .3,
  quiet: (C, R, c) => strong(C[c.at("Henriette")], R.slice(0, 3)) && B.TOP[P.codeOf(C[c.at("Henriette")])] < .3, resteal: (C, R, c) => { const t = B.TOP[P.codeOf(C[Math.max(c.at("Johanna"), c.at("Klara"))])]; return t > .22 && t < .75 && others(c).some(j => B.TOP[P.codeOf(C[j])] < .5 && B.TOP[P.codeOf(C[j])] > .08); }, loss: (C, R, c) => strong(C[c.he], R) && /good|strong/.test(cls(C[c.at("Gustav")], R)) && beats(C[c.he], C[c.at("Gustav")], R),
  double: (C, R, c) => PRE.loss(C, R, c), empty: (C, R, c) => PRE.loss(C, R, c),
  ruin: (C, R, c) => PRE.call(C, R, c), rsmall: (C, R, c) => cls(C[c.he], R.slice(0, 3)) === "weak" && B.TOP[P.codeOf(C[c.he])] < .3, rbig: (C, R, c) => strong(C[c.he], R.slice(0, 3)) && B.TOP[P.codeOf(C[c.he])] < .3, stick: (C, R, c) => /weak|medium/.test(cls(C[c.at("Theodor")], R)), mute: (C, R, c) => PRE.quiet(C, R, c), bluff: (C, R, c) => P.evaluate([...C[c.he], ...R])[0] === 1 && !P.evaluate([...C[c.at("Gustav")], ...R])[0] && !P.evaluate(R)[0] && B.TOP[P.codeOf(C[c.he])] < .5,
  loud: (C, R, c) => cls(C[c.at("Gustav")], R) === "weak"
};
function deck(T, c, k, r) { const f = PRE[k], n = T.seats.length; for (let z = 0; z < 6000; z++) { const D = P.fullDeck(); for (let i = 0; i < 2 * n + 5; i++) { const j = i + Math.floor(r() * (D.length - i)); [D[i], D[j]] = [D[j], D[i]]; } const C = T.seats.map((_, i) => [D[2 * i], D[2 * i + 1]]), R = D.slice(2 * n, 2 * n + 5); if (f(C, R, c)) return { cards: C, run: R }; } return null; }
/* A whole night. want: { hand: what it has to be like }, everything else is as it falls. For such a hand many decks are tried from the same moment on */
function night(c, g, want) {
  let T = room(c, g * 17 + c.n), turned = null; const r = P.seeded(g * 527 + c.n * 31 + 7), hands = [];
  for (let h = 1; h <= c.H; h++) {
    if (!c.stacks) T.seats.forEach(s => { if (s.stack < .4 * c.chips) { s.bought += c.chips - s.stack; s.stack = c.chips; } }); if (c.add && hands.length && hands[hands.length - 1].w === "empty") { const s = T.seats[c.at(c.add.who)]; s.stack += c.add.n; s.bought += c.add.n; } const w = want[h]; let x = null;
    if (!w) x = play(T, c, r, h); else { let top = null, n = 0; for (let t = 0; t < (c.tries || 900) && n < 6; t++) { if (t % 150 === 149 && n > 2) break; const Q = copy(T); Q.r = (g * 7919 + h * 104729 + t * 1299709) >>> 0; const cc = { ...c, ...(w.with || {}) }, r2 = P.seeded(g * 31 + h * 1009 + t * 7), D0 = PRE[w.k || w] ? deck(Q, cc, w.k || w, r2) : undefined; if (D0 === null) break; const y = play(Q, cc, r2, h, D0), v = y ? WANT[w.k || w](y, cc) : 0; if (v > 0) { n++; if (!top || v > top.v) top = { v, y, Q }; } } if (!top) { const to = [1, 2, 3, 4, 5, 6].map(d => h + d).find(z => !want[z]), sl = (w.slid || 0) + 1; if (sl > 5 || to !== h + 1 || to > c.H) return { fail: [h, w.k || w] }; want[to] = { ...(w.k ? w : { k: w }), slid: sl }; x = play(T, c, r, h); } else { x = top.y; x.v = top.v; x.w = w.k || w; T = top.Q; } }
    if (!x) return { fail: [h, "broken"] }; hands.push(x); const y = c.turn;
    // from here on somebody is not the same any more: after a big loss
    if (y && turned == null && h >= y.after) { const i = c.at(y.who); if (x.net[i] < -y.big * T.bb && x.net[c.he] > 0) { turned = h; const s = T.seats[i]; s.style = s.base = y.style; if (y.ploy) s.ploys = { [y.ploy]: .95 }; } }
  }
  return { T, hands, g, turned, L: T.seats.map((_, i) => S.suspects(T, i)) };
}

/* ---------- what the riddles need ---------- */
const nm = (c, i) => c.t[i][0], hole = (x, i) => Tb.pairs(x.cards[i]), rnd = (r, a) => a[Math.floor(r() * a.length)];
// the hands that a tape shows, spread over the night: "fold*3 call*3 plain*3" in any order, or in this one when it begins with "="
function plan(c, r) {
  const L = [], fix = c.show[0] === "="; c.show.replace(/^=/, "").split(" ").forEach(s => { const [k, n] = s.split("*"); for (let q = 0; q < (+n || 1); q++) L.push(k); }); const O = fix ? L : P.shuffle(L, r), gap = Math.floor((c.H - 3) / O.length), W = {};
  O.forEach((k, q) => { const h = c.at0 ? c.at0[q] : 2 + q * gap + Math.floor(r() * Math.max(1, gap - 1)), [key, whom] = k.split("@"); W[h] = whom ? { k: key, with: { whom: whom.split("+").map(c.at) } } : { k: key }; }); return W;
}
// a hand as the page wants it. The noises of the house lie between the moves, so that the voice is never the only one
const NOISE = ["pohl", "taxi", "car", "kitchen", "waiter", "bar", "bell", "ice"];
function write(x, r, noisy) {
  const y = x.x.filter(e => e[1] >= 0 || /winter|sommer/.test(e[2])).map(e => [...e]); if (x.hear) y.push([x.stop, -1, x.hear]); if (noisy && !x.sign && !x.hear && x.moves > 4 && r() < noisy) y.push([2 + Math.floor(r() * (x.moves - 3)), -1, rnd(r, NOISE)]);
  const z = x.ev.filter(e => e.t).map(e => [e.i, e.t.replace(/\uFE0E/g, "")]); return { h: x.h, b: x.btn, s: x.st, c: x.cards, m: x.board, a: x.log.map(e => e[0] + e[1] + (/[br]/.test(e[1]) ? e[2] : "")).join(" "), ...(y.length ? { x: y.sort((a, b) => a[0] - b[0]) } : {}), ...(z.length ? { z } : {}), l: x.l, ...(x.w && !/^(plain|any|voice)$/.test(x.w) ? { k: x.w } : {}) };
}
const rows = x => x.T.seats.map((_, i) => x.hands.map(h => h.how[i]).join(""));
// 2 cards that somebody could hold as well, for the wrong answers: they fit to a call before the flop, nobody has them, and test says what they have to be worth
function other(dead, board, r, test, top) { for (let q = 0; q < 4000; q++) { const D = P.shuffle(P.fullDeck().filter(y => !dead.includes(y)), r), a = [D[0], D[1]].sort((u, v) => P.rv(v) - P.rv(u)); if (B.TOP[P.codeOf(a)] < (top || .4) && test(a)) return a; } return null; }
const KIND = {
  // 9 hands, some of them wanted
  mark(c, x) { return { q: x.v + x.hands.filter(h => h.w).length * .1, d: { mark: x.shown.map((h, k) => /^(plain|voice|any)$/.test(h.w) ? -1 : k).filter(k => k >= 0) } }; },
  names(c, x) { const D = x.T.seats.map((s, i) => { const R = x.hands.map(h => h.how[i]), n = R.filter(y => y !== " ").length; return [R.filter(y => /[cbr]/i.test(y)).length / n, R.filter(y => /[br]/i.test(y)).length / n]; }); return { q: x.v, d: { rate: D.map(a => a.map(v => Math.round(v * 100))) } }; },
  /* The last hand stops before the cards are seen. of: whose cards are the question, vs: he has let go, so they must beat his. The 3 others would have been bet another way */
  hold(c, x) {
    const h = x.shown[x.shown.length - 1], i = c.at(c.of), R = Tb.pairs(h.board), dead = [...h.cards.flatMap(y => y ? Tb.pairs(y) : []), ...R], r = P.seeded(c.n * 91 + x.g), mine = hole(h, i).sort((u, v) => P.rv(v) - P.rv(u)), out = []; let f = h.moves, tests;
    if (c.vs) { const v = hole(h, c.at(c.vs)), n = h.log.findIndex(e => e[0] === c.at(c.vs) && e[1] === "f"), B0 = R.slice(0, [0, 3, 4, 5][h.log[n][3]]); f = n + 1; const less = a => !beats(a, v, B0); tests = [a => less(a) && cls(a, B0) === "strong", a => less(a) && cls(a, B0) === "good", a => less(a) && /draw|medium/.test(cls(a, B0))]; h.shared = B0.length; }
    else { const n = h.log.map(e => e[0] === i && /[br]/.test(e[1]) && e[3] === 3).lastIndexOf(true); if (n < 0) return null; f = n + 1; tests = c.not.split(" ").map(k => a => cls(a, R) === k && word(a, R) !== word(mine, R)); }
    for (const t of tests) { const a = other(dead.concat(...out), R, r, t); if (!a) return null; out.push(a); } const B1 = c.vs ? R.slice(0, h.shared) : R; return { q: x.v, d: { stop: [[x.shown.length - 1, f]], hold: [mine, ...out].map(a => [a.join(""), word(a, B1), cls(a, B1)]) } };
  },
  // the tape stops before somebody moves. What they do has to be what they nearly always do
  next(c, x) { const L = x.shown, S0 = []; L.forEach((h, k) => { const w = h.w; let f = h.stop; if (f == null && c.halt && c.halt.split(" ").includes(w)) f = w === "gift" ? h.log.map(e => e[0] === c.at(c.gift)).lastIndexOf(true) : h.sign ? h.x.find(y => y[2] === h.sign)[0] : null; if (f != null) S0.push([k, f, h.log[f][0], h.log[f][1]]); }); return S0.length ? { q: x.v - L.reduce((s, h) => s + Math.max(0, h.moves - 14), 0) / 8, d: { stop: S0 } } : null; },
  // 5 hands one after the other, and only one order in which the chips fit
  order(c, x) {
    for (let a = 4; a + 5 < x.hands.length; a++) { const L = x.hands.slice(a, a + 5), S0 = L.map(h => h.st.join()), E = L.map(h => h.end.join()); if (x.hands.slice(a, a + 6).some((h, k) => k && h.st.join() !== x.hands[a + k - 1].end.join())) continue; if (new Set(S0).size < 5 || L.some(h => h.moves > 13 || h.moves < 5) || L.filter(h => h.pot > 8).length < 3) continue; let n = 0; const go = (at, left) => { if (!left.length) return void n++; left.forEach(j => { if (at < 0 || E[at] === S0[j]) go(j, left.filter(y => y !== j)); }); }; go(-1, [0, 1, 2, 3, 4]); if (n !== 1) continue; const mix = P.shuffle([0, 1, 2, 3, 4], P.seeded(c.n * 3 + x.g)); if (mix.some((y, k) => y === k)) continue; x.shown = mix.map(k => L[k]); return { q: 5 + L.reduce((s, h) => s + Math.min(1, h.pot / 25), 0) - L.reduce((s, h) => s + h.moves, 0) / 40, d: { order: [0, 1, 2, 3, 4].map(k => mix.indexOf(k)) } }; } return null;
  },
  // one hand is cut out. What it did can be read from the chips before and after it
  missing(c, x) { const k = x.hands.findIndex(h => h.w === "swing"); if (k < 2 || k > x.hands.length - 3) return null; const L = [k - 2, k - 1, k + 1, k + 2].map(j => x.hands[j]), h = x.hands[k]; if (x.hands[k + 1].st.join() !== h.end.join() || h.st.join() !== x.hands[k - 1].end.join() || L.some(y => y.moves > 14 || y.pot < 2)) return null; x.shown = L; x.gone = k; return { q: x.v + L.reduce((s, y) => s + Math.min(1, y.pot / 20), 0), d: { gone: { h: h.h, net: h.net } } }; },
  when(c, x) { if (!x.turned) return null; const a = x.hands.slice(0, x.turned), b = x.hands.slice(x.turned), i = c.at(c.turn.who), busy = L => L.filter(h => /[crb]/i.test(h.how[i])).length / L.length; if (x.turned > c.H - 12) return null; const n = x.turned, pick = [n - 9, n - 5, n, n + 1, n + 5, n + 9].filter(h => h > 0 && h <= c.H); x.shown = pick.map(h => x.hands[h - 1]).filter(h => h.how[i] !== " "); return { q: (busy(b) - busy(a)) * 6 + Math.min(2, -x.hands[n - 1].net[i] / c.bb / 40) - x.shown.reduce((s, h) => s + Math.max(0, h.moves - 13), 0) / 10, d: { turned: n, busy: [busy(a), busy(b)].map(v => Math.round(v * 100)) } }; },
  // how much somebody can win is as much as they have in front of them. The friend's chips come first, then the big hand
  stakes(c, x) { const [a, b] = x.shown, i = c.he, g = c.at("Gustav"), t = c.at("Theodor"); if (!b || b.h - a.h > 9) return null; const gave = a.st[t] - a.end[t], had = b.st[i]; if (had - gave < 25 * c.bb || gave < 25 * c.bb) return null; const m = x.hands.find(h => h.h > a.h && h.h < b.h && h.pot > 4 && h.moves < 12); x.shown = [a, ...(m ? [m] : []), b]; return { q: x.v + Math.min(2, gave / c.bb / 30), d: { gave, had, foe: b.st[g] } }; },
  // the chips of one of them change between 2 hands, and no hand explains it
  jump(c, x) { const n = x.hands.findIndex(h => h.w === "empty") + 1; if (n < 2) return null; const L = [n - 2, n - 1, n, n + 1, n + 2].map(k => x.hands[k]); if (L.some(h => !h || h.moves > 16)) return null; const o = L.slice(1).map((h, k) => h.st.join() === L[k].end.join()); if (o.filter(v => !v).length !== 1 || o[1]) return null; x.shown = L; return { q: x.v + L.reduce((s, h) => s + Math.min(1, h.pot / 20), 0), d: { price: c.add.n, before: L[1].end[c.at(c.add.who)] } }; },
  show(c, x) { return { q: x.v, d: {} }; }
};
/* The wanted hands are put into the night, and it is played c.G times. The best one is kept */
function best(c, G) {
  let b = null; for (let g = 1; g <= G; g++) { const r = P.seeded(g * 71 + c.n), W = c.show ? plan(c, r) : {}, x = night(c, g, W); if (x.fail) { if (process.env.WHY) console.log(c.n, "night", g, "without", x.fail.join(" ")); continue; } x.shown = x.hands.filter(h => h.w); x.v = x.shown.reduce((s, h) => s + (h.v || 0), 0) / Math.max(1, x.shown.length); const j = KIND[c.k](c, x); if (j && (!b || j.q > b.q)) b = { ...j, x }; } return b;
}
const WHAT = require("./tapes.js"), old = c => ({ bb: 100, H: c.H, n: c.n, b: 1, ids: [c.id], ask: "what", t: c.t, who: [c.at(c.who)], me: c.at("Raoul"), alt: c.alt.split(" "), big: c.big }), times = (h, f) => ({ ...h, s: h.s.map(v => v * f), a: h.a.replace(/([br])(\d+)/g, (_, m, v) => m + v * f), l: (h.l || [1, 2, 0]).map(v => v * f) });
function scheme(c, G) { const o = old(c), b = WHAT.best(o, G || 400), d = WHAT.pack(o, b.x, b.p); return { q: b.j.q, d: { ...d, H: d.H.map(h => times(h, c.bb / 2)), facts: d.H.map(h => (h.g || []).map(g => g.join(":")).join(" ")) } }; }
function pack(c, b) { const r = P.seeded(c.n * 13 + b.x.g); return { g: b.x.g, R: rows(b.x), H: b.x.shown.map(h => write(h, r, c.noise == null ? .45 : c.noise)), ...b.d, facts: b.x.shown.map(h => fact(c, h)) }; }
// what a hand is about, for whoever writes the words, and for the list of evidence
function fact(c, h) { const d = last(h.D), n = c.he; if (!d) return ""; const him = `${nm(c, n)} had ${word(hole(h, n), Tb.pairs(h.board).slice(0, [0, 3, 4, 5][d.s]))}`, F = d.F.map(j => `${nm(c, j)} ${word(hole(h, j), Tb.pairs(h.board).slice(0, [0, 3, 4, 5][d.s]))}`).join(", "); return `${h.w || ""} ${h.sign || ""} | ${him} and ${{ f: "folded", c: "called", r: "raised" }[d.a]} on the ${["", "flop", "turn", "river"][d.s]} | ${F} | net ${h.net[n]}`; }
const face = c => Tb.pairs(c).map(P.label).join(" ").replace(/\uFE0E/g, "");
function print(c, d) {
  console.log(`\n### ${c.n} ${c.k} ${c.title || ""} night ${d.g}`); d.R.forEach((s, i) => console.log("   " + nm(c, i).padEnd(11) + s)); d.H.forEach((h, k) => { let st = 0; const mv = h.a.split(" "), log = Tb.replay({ v: 1, k: "cash", bl: h.l, u: h.l[1] > 10 ? 25 : 1, b: h.b, y: 0, n: c.t.map(x => x[0]), t: c.t.map(x => x[1]), s: h.s, c: h.c, m: h.m, a: mv.map(m => [+m[0], m[1], +m.slice(2) || 0]), w: [] }, mv.length).log.filter(e => MOVE[e.a]);
    console.log(`   ${k}: #${h.h} ${h.k || ""} btn ${nm(c, h.b)} | ${h.c.map((z, i) => z ? nm(c, i).slice(0, 4) + " " + face(z) : "").filter(Boolean).join(", ")} | ${log.map((e, n) => { let s = ""; if (e.s !== st) { st = e.s; s = "/ "; } const x = (h.x || []).filter(y => y[0] === n).map(y => `[${y[1] < 0 ? "" : nm(c, y[1]) + ": "}${y[2]}] `).join(""); return x + s + nm(c, e.i).slice(0, 4) + " " + MOVE[e.a] + (up(e) ? e.to : ""); }).join(" ")} | ${face(h.m)} | ${d.facts[k]}`); });
  const { R, H, facts, g, ...rest } = d; console.log("   " + JSON.stringify(rest));
}
module.exports = { KIND, best, pack, print, plan, PLAN, TEXT, read, FILE, night, play, WANT, told, live, room, cls, word, MOVE, up, count, copy };
if (require.main === module) {
  const [, , what, which, N] = process.argv;
  if (what === "part") { const c = PLAN.find(c => c.n === +process.argv[3]), G = +process.argv[4]; if (c.k === "what") process.send({ n: c.n, ...scheme(c, G > 60 ? G : 300) }); else { const b = best(c, G); process.send({ n: c.n, d: b ? pack(c, b) : null, q: b ? b.q : 0 }); } }
  else { const list = PLAN.filter(c => c.t.length > 1 && (!c.own || what === "print") && (which === "all" || which.split(",").includes(String(c.n)))); if (what === "print") { const D = read(); list.forEach(c => D[c.n] && print(c, D[c.n])); }
    else { const jobs = list.slice(), run = () => { const c = jobs.shift(); if (!c) return; fork(__filename, ["part", c.n, +N || c.G || 12].map(String)).on("message", m => { if (!m.d) return void console.log(`${m.n}: nothing found`); const D = read(); D[m.n] = m.d; fs.writeFileSync(FILE, JSON.stringify(D)); console.log(`${m.n} ${c.k}: quality ${m.q.toFixed(1)}, night ${m.d.g}`); }).on("exit", run); }; for (let k = 0; k < (+process.env.JOBS || os.cpus().length); k++) run(); } }
}
