/* The computer players. Each style is a set of habits written as chances, so the same numbers that make a player act
   also tell the coach which hands that player can hold. A player only ever looks at its own cards. */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, P = node ? require("./poker.js") : root.Poker, Tb = node ? require("./table.js") : root.Table, Sch = node ? require("./schemes.js") : root.Schemes;
const { ID, CARD, POP, rank } = Tb, clamp = (x, a, b) => Math.max(a, Math.min(b, x));

// the four kinds of player from the lesson of that name. "plain" goes after a name and is for students who have not had that lesson yet
const STYLES = {
  station: { name: "Loose, passive", plain: "Calls a lot", short: "Calls with almost anything", tip: "Bet good hands for more and stop bluffing. When they raise, believe it." },
  rock: { name: "Tight, passive", plain: "Plays few hands", short: "Waits, calls and seldom raises", tip: "Raise their blinds often. When they bet big or raise, they have it." },
  lag: { name: "Loose, aggressive", plain: "Bets a lot", short: "Plays most hands and bets most of them", tip: "Call their bets with good pairs and let them do the betting." },
  tag: { name: "Tight, aggressive", plain: "Bets good hands", short: "Picks good hands and bets them hard", tip: "Skip borderline hands when they act after you. Take their raises seriously." }
};
const KINDS = Object.keys(STYLES);
// how often each kind enters a pot and raises before the flop at a six-seat table (measured in tools/test-bots.js)
const TYPICAL = { station: [.53, .03], rock: [.14, .03], lag: [.5, .3], tag: [.17, .11] };
// the share of its bets and raises after the flop that are bluffs (measured there too)
const BLUFFS = { station: .14, rock: .05, lag: .44, tag: .28 };
// somebody who thinks (mind.js) picks hands by the seat and bets by what the others can hold. So both kinds of them are closer together, and other words and numbers fit (measured in tools/test-mind.js)
const MINDS = { tag: { short: "Picks hands by seat, bets the good ones and bluffs now and then", seen: [.28, .22], bluffs: .3 }, lag: { short: "Plays more hands than most and bluffs more often", seen: [.33, .26], bluffs: .35 } };
const minds = s => s.mind ? MINDS[s.style] : null, typical = s => s.four ? four().TYPICAL[s.style] : (minds(s) || { seen: TYPICAL[s.style] }).seen, bluffy = s => s.four ? four().BLUFFS[s.style] : (minds(s) || { bluffs: BLUFFS[s.style] }).bluffs, short = (s, k) => (s.mind && MINDS[k] || STYLES[k]).short;

/* ---------- starting hands from best to worst ---------- */
const TOP = {}; { // a hand counts by its high card, with extra for pairs, suits and cards that are close together
  const hi = r => r === 14 ? 10 : r === 13 ? 8 : r === 12 ? 7 : r === 11 ? 6 : r / 2, val = c => {
    const a = P.RANKS.indexOf(c[0]) + 2, b = P.RANKS.indexOf(c[1]) + 2; if (c.length === 2) return Math.max(5, hi(a) * 2) + a * .01;
    const gap = a - b - 1; return hi(a) + (c[2] === "s" ? 2 : 0) - [0, 1, 2, 4][Math.min(gap, 3)] - (gap > 3 ? 1 : 0) + (gap < 2 && a < 12 ? 1 : 0) + (a === 14 && b < 6 ? .4 : 0) + (a + b) * .01; };
  let n = 0; P.allCodes().map(c => [c, val(c)]).sort((x, y) => y[1] - x[1]).forEach(([c]) => { n += P.comboCount(c); TOP[c] = n / 1326; });
}
const R = P.parseRange, CODES = P.allCodes();
// the charts of course 3, for spots where somebody has raised
const CHART = {
  best: R("QQ+, AKs, AKo"), strong: R("99, TT, JJ, AQs, AJs, KQs, AQo"), pairs: R("88, 77, 66, 55, 44, 33, 22"), close: R("AJo, KQo"), near: R("ATo, KJo, QJo"), play: R("ATs, KJs, QJs, KTs, JTs, T9s, 98s, 87s, 76s, 65s, A5s, A4s, A3s, A2s"),
  iso: R("TT+, AQo+, AJs+, KQs"), iso2: R("99, 88, AJo, ATs, KJs, KQo, QJs"), behind: R("22+, A2s+, KTs+, QTs+, J9s+, T8s+, 97s+, 86s+, 75s+, 65s, 54s"),
  bb: { UTG: R("22+, A2s+, KTs+, QTs+, JTs, T9s, 98s, 87s, 76s, 65s, AJo+, KQo"), HJ: R("22+, A2s+, K9s+, Q9s+, J9s+, T8s+, 97s+, 87s, 76s, 65s, 54s, ATo+, KJo+"), CO: R("22+, A2s+, K6s+, Q8s+, J8s+, T8s+, 97s+, 86s+, 75s+, 65s, 54s, A9o+, KTo+, QTo+, JTo"),
    BTN: R("22+, A2s+, K2s+, Q5s+, J7s+, T7s+, 96s+, 85s+, 75s+, 64s+, 54s, A2o+, K9o+, Q9o+, J9o+, T9o, 98o"), SB: R("22+, A2s+, K2s+, Q2s+, J5s+, T6s+, 95s+, 85s+, 74s+, 64s+, 53s+, 43s, A2o+, K6o+, Q8o+, J8o+, T8o+, 97o+, 87o, 76o") },
  // heads-up on the button: the button chart plus every king, most queens and cards that sit close together
  hu: R("22+, A2s+, K2s+, Q2s+, J4s+, T6s+, 95s+, 85s+, 74s+, 63s+, 53s+, 43s, A2o+, K2o+, Q5o+, J7o+, T7o+, 97o+, 86o+, 76o, 65o"), hubb: R("22+, A2s+, K2s+, Q2s+, J5s+, T6s+, 95s+, 85s+, 74s+, 63s+, 53s+, 43s, A2o+, K4o+, Q8o+, J8o+, T8o+, 98o, 87o"),
  re4: R("QQ+, AKs, AKo"), re3: R("TT, JJ, AQs"), re3b: R("99, AQo, AJs, KQs")
};
// a seat's opening chart, by how many players still act after it
const openChart = (pos, n) => n === 2 ? CHART.hu : P.RFI[pos === "BB" ? "SB" : pos];

/* ---------- questions a player answers ---------- */
const ORDER = ["SB", "BB", "UTG", "HJ", "CO", "BTN"]; // who speaks first after the flop
// before the flop, everything in big blinds. k: position in the log for a move that was already made
function askPre(T, i, k) {
  const e = k == null ? null : T.log[k], L = e ? null : Tb.legal(T), st = Tb.story(T, k), s = T.seats[i], bb = T.bb, gone = new Set(); let done = false; T.log.slice(0, k == null ? undefined : k).forEach(x => { if (x.a === "fold") gone.add(x.i); if (x.a === "raise") done = x.all; });
  const dealt = T.seats.filter(x => x.pos), rest = T.seats.filter((x, j) => x.pos && j !== i && !gone.has(j)), call = (e ? e.call : L.call) / bb, stack = (e ? e.st : s.stack) / bb, eff = Math.min(s.from, Math.max(0, ...rest.map(x => x.from))) / bb;
  const by = st.raises ? st.last : -1, pimg = by >= 0 && by !== i && person(T.seats[by]) ? image(T, by).pre : 0;
  return { own: s.own, pimg, pos: s.pos, n: dealt.length, raises: st.raises, limp: st.limp.length, opener: st.opener >= 0 ? T.seats[st.opener].pos : "", to: st.to / bb, callers: st.call.length, mine: st.who.includes(i), call, pot: (e ? e.pot : Tb.reach(T, i, L.call)) / bb, stack, eff, ante: T.ante > 0, late: ["CO", "BTN", "SB"].includes(s.pos), jam: st.raises > 0 && call > .6 * Math.min(stack, eff), done: st.raises > 0 && (done || call >= stack), last: st.raises ? ORDER.indexOf(s.pos) > ORDER.indexOf(T.seats[st.last].pos) : s.pos === "BTN", ...(s.fear ? { fear: s.fear } : {}), ...(s.ploys ? { s: Sch.facts(T, i, k) } : {}) };
}
// after the flop. big: how large the bet to call is, 0 small, 1 normal, 2 big
function askPost(T, i, k) {
  const e = k == null ? null : T.log[k], L = e ? null : Tb.legal(T), log = T.log, end = k == null ? log.length : k, street = e ? e.s : T.street; let agg = 0, lead = -1, mine = 0, prev = -1, done = false; const bets = new Set();
  for (let j = 0; j < end; j++) { const x = log[j]; if (x.a === "bet" || x.a === "raise") { if (x.s < street) prev = x.i; else { agg++; lead = x.i; done = x.all; } if (x.s && x.i === i) bets.add(x.s); } }
  const call = e ? e.call : L.call, pot = e ? e.pot : Tb.reach(T, i, L.call), before = Math.max(1, pot - call), opp = e ? e.opp : T.seats.filter((x, j) => j !== i && !x.fold).length, f = call / before;
  // a person bet into this player: what the table has seen of them. Nobody bet, and only a person is left: how easily that person gives up
  const of = call && lead >= 0 && lead !== i && person(T.seats[lead]) ? image(T, lead) : null, img = of ? of.doubt : 0, fed = of ? of.fed : 0; let prey = 0;
  if (!call && opp === 1) { const gone = new Set(); for (let j = 0; j < end; j++) if (log[j].a === "fold") gone.add(log[j].i); const o = T.seats.findIndex((x, j) => j !== i && x.pos && !gone.has(j)); if (o >= 0 && person(T.seats[o])) prey = image(T, o).soft; }
  return { own: T.seats[i].own, img, fed, prey, street, opp, agg, done, lead: prev === i, call, pot, f, big: f <= .42 ? 0 : f <= .8 ? 1 : 2, last: lastAt(T, i, end), bets: bets.size, stack: e ? e.st : T.seats[i].stack, ...(T.seats[i].fear ? { fear: T.seats[i].fear } : {}), ...(T.seats[i].ploys ? { s: Sch.facts(T, i, k) } : {}) };
}
function lastAt(T, i, end) { const n = T.seats.length, d = j => (j - T.btn - 1 + n) % n, gone = new Set(); for (let j = 0; j < end; j++) if (T.log[j].a === "fold") gone.add(T.log[j].i); return T.seats.every((s, j) => !s.pos || gone.has(j) || j === i || d(j) < d(i)); }

/* ---------- small habits of one person ---------- */
/* On top of the style, so that two careful players are not the same person. bold: how readily somebody bets and raises with little. glue: how hard it is for them to let a hand go.
   sly: how readily they bet a strong hand, below 1 they wait and let you bet. big: the size of their bets. 1 is what most people of that kind do, and on average over many people the habits
   change nothing, so what the coach says about a kind stays right. Drawn in field(). at: the hands it takes until you can know the person (read) */
const OWN = { bold: [.55, .8, 1, 1, 1.25, 1.8], glue: [.6, .87, 1, 1, 1.15, 1.65], sly: [.25, 1, 1.4, 1.8, 1.8], big: [.72, 1, 1, 1, 1.28] };
const lean = (p, x) => p * x / (1 - p + p * x); // a chance that got x times as likely, compared with the chance that it does not happen
// the same in words: short for the list of players, and as the end of a sentence that begins with the name
const HABITS = {
  "bold+": ["bluffs more", "bluffs more often than most people who play that way"], "bold-": ["bluffs less", "bluffs less often than most people who play that way"],
  "glue+": ["hates to fold", "hates to let a hand go, so a bluff works less often there"], "glue-": ["folds sooner", "gives up sooner than most, so a bluff works more often there"],
  "sly-": ["sets traps", "often checks a strong hand and waits for you to bet"], "big+": ["bets big", "makes bigger bets than most, with good and with bad hands"], "big-": ["bets small", "makes smaller bets than most, with good and with bad hands"]
};
// what stands out about a person, if anything does: the habit furthest from what is usual, and whether it is more or less
const FAR = { bold: 1.4, glue: 1.35, sly: 3, big: 1.25 };
function habit(s) {
  if (!s.own) return ""; const [k, x] = Object.keys(FAR).map(k => [k, Math.log(s.own[k]) / Math.log(FAR[k])]).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))[0]; return Math.abs(x) < 1 ? "" : k + (x > 0 ? "+" : "-");
}
// has the student seen enough hands of this person to know the habit?
const read = s => !!s.own && s.seen.n >= s.own.at;

/* ---------- habits before the flop: [fold, call or check, raise] ---------- */
const soft = (t, lim, w) => clamp((lim - t) / Math.max(.008, lim * (w || .3)) + .5, 0, 1);
const tri = (raise, call, free) => { raise = clamp(raise, 0, 1); call = clamp(call, 0, 1 - raise); return free ? [0, 1 - raise, raise] : [1 - raise - call, call, raise]; };
// how good a hand must be to call an all-in or most of a stack, by size in big blinds
const jamLimit = x => x <= 3 ? .5 : x <= 6 ? .3 : x <= 9 ? .2 : x <= 13 ? .135 : x <= 18 ? .1 : x <= 30 ? .062 : .032;
/* The all-in was the first raise of the hand: from an early seat it is a strong hand, from the button or the small blind often not. So they call it with fewer or with more hands, and with only
   two players with the most. Steady players look at the seat the most (x 1), the others half as much */
const FROM = { UTG: .45, HJ: .57, CO: .77, BTN: 1.1, SB: 1.6 }, whence = (q, x) => { const f = q.raises !== 1 || q.mine ? 1 : q.n === 2 ? 1.6 : FROM[q.opener] || 1; return Math.pow(f > 1 && q.call > 9 ? 1.3 * f : f, x); };
/* Somebody raises back after the own first raise. Who raises with many hands has to go on with a good part of them, or raising back with any two cards would always win.
   So the share grows with the seat, and with only two players it is largest. Halved when the price is high. Few chips are no reason to give up more often: then any two cards would do again */
const back = q => (q.n < 4 ? 1 : { UTG: .2, HJ: .35, CO: .6, BTN: .9, SB: .75, BB: .5 }[q.pos] || .3) * (q.call > 10 ? .5 : 1);
// the same against an all-in
const brave = q => q.mine ? q.n === 2 ? 1.6 : q.late ? 1.25 : 1 : 1;
const LOOSE = { UTG: .38, HJ: .44, CO: .54, BTN: .68, SB: .64, BB: .34 };
const PRE = {
  station(q, c, t) {
    if (q.jam) return tri(0, soft(t, jamLimit(q.call) * 1.7 * whence(q, .5)));
    if (!q.raises) { const lim = { UTG: .46, HJ: .5, CO: .56, BTN: .64, SB: .72, BB: 1 }[q.pos] + (q.n < 4 ? .2 : 0); return tri(.8 * soft(t, q.n === 2 ? .12 : .055), soft(t, lim, .2), q.call === 0); }
    if (q.raises === 1) return tri(.75 * soft(t, .016), soft(t, (q.call <= 2 ? .64 : q.call <= 4 ? .54 : q.call <= 8 ? .3 : .12) + (q.pos === "BB" ? .12 : 0), .2));
    return tri(.7 * soft(t, .009), soft(t, q.mine || q.call <= 4 ? .24 : q.call <= 10 ? .1 : .05));
  },
  rock(q, c, t) {
    if (q.jam) return tri(0, soft(t, jamLimit(q.call) * .62 * whence(q, .5)));
    if (!q.raises) { if (q.eff <= 9) return tri(soft(t, q.n === 2 ? .34 : q.n === 3 ? .22 : .16), 0, q.call === 0); const lim = { UTG: .1, HJ: .12, CO: .15, BTN: .2, SB: .26, BB: 1 }[q.pos] + (q.n < 4 ? .12 : 0); return tri(.85 * soft(t, q.n === 2 ? .12 : .05), soft(t, lim), q.call === 0); }
    if (q.raises === 1) return tri(.75 * soft(t, .012), soft(t, (q.call <= 2 ? .19 : q.call <= 4 ? .12 : .06) + (q.pos === "BB" ? .05 : 0) + (q.n < 4 ? .06 : 0)));
    return tri(.75 * soft(t, .008), soft(t, q.mine ? q.n === 2 ? .08 : .045 : .02));
  },
  tag(q, c, t) {
    const chart = openChart(q.pos, q.n);
    if (q.jam) return tri(0, soft(t, jamLimit(q.call) * (q.mine ? 1.25 : 1) * brave(q) * whence(q, 1)));
    if (!q.raises) {
      if (q.eff <= 10) { const wide = q.pos === "SB" ? 1 : 0; return tri(q.limp ? soft(t, .12) : chart.has(c) ? 1 : wide * soft(t, .5), 0, q.call === 0); }
      if (q.limp) { const r = CHART.iso.has(c) ? .92 : CHART.iso2.has(c) ? (q.late ? .7 : .25) : q.late && t < .3 ? .08 : 0; return tri(r, CHART.behind.has(c) && (q.late || q.limp > 1) ? .85 : q.pos === "SB" && t < .5 ? .5 : 0, q.call === 0); }
      return tri(chart.has(c) ? .97 : soft(t, .02), 0, q.call === 0);
    }
    if (q.raises === 1) {
      const late = ["CO", "BTN", "SB"].includes(q.opener), cheap = q.call <= 3.2 && q.eff > 40, hu = q.n === 2; if (CHART.best.has(c)) return tri(.88, .12); if (q.eff <= 14) return tri(soft(t, late ? .11 : .07), 0);
      if (q.pos === "BB") { const D = hu ? CHART.hubb : CHART.bb[q.opener] || CHART.bb.BTN, wide = q.call > 2.6 ? .55 : 1; if (late && /^A[2-5]s$/.test(c)) return tri(.3, .65); if (late && (CHART.strong.has(c))) return tri(.3, .7); return tri(0, D.has(c) ? .92 * wide + (t < .2 ? .08 : 0) : 0); }
      if (CHART.strong.has(c)) return tri(late ? (q.pos === "SB" ? .75 : .4) : c === "JJ" ? .3 : .08, late || q.last || t < .035 ? .9 : .6);
      if (CHART.pairs.has(c)) return tri(0, cheap && q.pos !== "SB" ? .8 : .1); if (late && q.pos === "BTN" && /^A[2-5]s$/.test(c)) return tri(.4, .3); if (late && q.pos === "BTN" && (CHART.close.has(c) || CHART.play.has(c))) return tri(.06, .55); return tri(0, 0);
    }
    if (q.mine && q.raises === 2 && !CHART.re4.has(c)) { const w = back(q), few = q.n < 4, hu = q.n === 2; return tri(/^A[2-5]s$/.test(c) ? .1 + (few ? .3 : .15) * w : few && /^[AK][6-9]s$/.test(c) ? .15 * w : 0, CHART.re3.has(c) ? .9 : CHART.re3b.has(c) ? Math.max(q.last ? .6 : .25, w) : CHART.pairs.has(c) || CHART.play.has(c) ? .9 * w : CHART.close.has(c) ? .85 * w : few && CHART.bb.CO.has(c) ? (hu ? .9 : .5) * w : hu && CHART.bb.BTN.has(c) ? .4 * w : 0); }
    if (q.mine) return tri(CHART.re4.has(c) ? (c === "QQ" || c[0] === "A" && c[1] === "K" ? .6 : .85) : /^A[45]s$/.test(c) ? .15 : 0, CHART.re4.has(c) ? 1 : CHART.re3.has(c) ? .85 : CHART.re3b.has(c) ? (q.last ? .6 : .25) : CHART.pairs.has(c) && q.call < 6 && q.eff > 80 ? .2 : 0);
    return tri(t < .012 ? .85 : t < .03 ? .4 : 0, t < .035 ? .4 : 0);
  },
  lag(q, c, t) {
    if (q.jam) return tri(0, soft(t, jamLimit(q.call) * 1.35 * brave(q) * whence(q, .5)));
    const lim = LOOSE[q.pos] + (q.n < 4 ? .16 : 0); if (!q.raises) { if (q.eff <= 11) return tri(soft(t, lim * 1.05), 0, q.call === 0); return tri((q.limp ? .75 : .92) * soft(t, q.limp ? lim * .7 : lim, .2), q.limp ? .7 * soft(t, lim * 1.3) : .1 * soft(t, lim * 1.5), q.call === 0); }
    if (q.raises === 1) { if (q.eff <= 14) return tri(.75 * soft(t, .19), soft(t, q.call <= 3 ? .34 : .2)); return tri(.8 * soft(t, .075) + (t < .42 && t > .075 ? .13 : 0), soft(t, (q.call <= 4 ? .44 : .24) + (q.pos === "BB" ? .16 : 0), .2)); }
    return tri(.75 * soft(t, .026) + (t < .15 ? .06 : 0) + (q.mine && q.n < 4 && t < .35 ? .08 : 0), soft(t, !q.mine ? .07 : q.raises === 2 ? Math.max(.19, lim * .5) : .19));
  }
};

/* ---------- one look at two cards and the board, on card numbers ---------- */
function boardInfo(ids) {
  const cnt = new Array(13).fill(0), suit = [0, 0, 0, 0], sm = [0, 0, 0, 0]; let mask = 0; ids.forEach(x => { const r = x % 13, s = Math.floor(x / 13); cnt[r]++; suit[s]++; sm[s] |= 1 << r; mask |= 1 << r; });
  const rs = ids.map(x => x % 13), sorted = cnt.slice().sort((a, b) => b - a); let cat = sorted[0] === 4 ? 7 : sorted[0] === 3 ? 3 : sorted[0] === 2 && sorted[1] === 2 ? 2 : sorted[0] === 2 ? 1 : 0; if (ids.length === 5) cat = rank(ids, 5) >> 20;
  const one = cnt.lastIndexOf(1), b14 = mask << 1 | mask >> 12; let row = 0; for (let lo = 0; lo < 10; lo++) if (POP[(b14 >> lo & 31)] >= 4) row = lo + 4; // the highest straight that one more card makes
  return { ids, n: ids.length, v: ids.length === 5 ? rank(ids, 5) : 0, one, cnt, suit, sm, mask, b14, cat, top: Math.max(...rs), flush4: Math.max(...suit) >= 4, flush3: Math.max(...suit) >= 3, four: !!row, row };
}
const BUF = new Array(7), CLS = ["weak", "draw", "medium", "good", "strong"];
// 0 nothing, 1 draw, 2 medium, 3 good, 4 strong: the five groups from the lesson "What the flop gave you", the same as Poker.classify
function group(a, b, B) {
  const n = B.n; for (let i = 0; i < n; i++) BUF[i] = B.ids[i]; BUF[n] = a; BUF[n + 1] = b; const v = rank(BUF, n + 2), cat = v >> 20, ra = a % 13, rb = b % 13; let draw = 0; // 2 a strong draw, 1 a gutshot
  if (n < 5) {
    const sa = Math.floor(a / 13), sb = Math.floor(b / 13); if (B.suit[sa] + 1 + (sa === sb) === 4 || B.suit[sb] + 1 + (sa === sb) === 4) draw = 2;
    else { const m = B.mask | 1 << ra | 1 << rb, x = m << 1 | m >> 12; let fill = 0; for (let lo = 0; lo < 10; lo++) { const w = x >> lo & 31; if (POP[w] === 4 && (w & ~(B.b14 >> lo) & 31)) { const miss = lo + 31 - Math.clz32(~w & 31); fill |= 1 << (miss === 0 ? 13 : miss); } } draw = fill ? (fill & fill - 1 ? 2 : 1) : 0; }
  }
  let g; const top = Math.max(ra, rb), side = B.cnt[12] < 2 ? 12 : B.cnt[11] < 2 ? 11 : 10; // side: the best side card that somebody can have
  if (cat === 2 && B.cat) { const p1 = (v >> 8 & 15) - 1, p2 = (v >> 4 & 15) - 1, own = B.cnt[p1] < 2 ? p1 : B.cnt[p2] < 2 ? p2 : -1; g = own < 0 && !(top === side && B.one < side) ? (draw === 2 ? 1 : 0) : own >= B.one && own >= 0 ? 3 : draw ? 1 : 2; } // the other pair is everybody's
  else if (cat === B.cat && (cat === 3 || cat === 7)) g = top <= B.one || top < (cat === 3 ? side : 6) ? (draw === 2 ? 1 : 0) : cat === 7 && top === side ? 3 : draw ? 1 : 2; // only the side card counts
  else if (cat >= 2 && cat > B.cat) g = B.cat >= 2 && cat < 4 ? 3 : 4;
  else if (cat > 3 && v > B.v) g = 4;
  else if (cat === 1 && B.cat === 0) g = (v >> 12 & 15) - 1 >= B.top ? 3 : draw ? 1 : 2;
  else g = draw === 2 ? 1 : 0;
  // two pair or three of a kind on the board: full houses are near, so a straight or a flush is worth less, and so is a low full house
  if (cat === 4 || cat === 5) g = B.cat === 3 ? 2 : B.cat === 2 ? 3 : g; else if (cat === 6 && B.cat === 3) { if (B.cnt[(v >> 4 & 15) - 1] > 2 && (v & 15) - 1 < B.one) g = 3; }
  // the same with four to a flush or a straight on the board: one card is enough for anybody
  if (g > 1 && cat < 6 && (B.flush4 || B.four)) {
    if (cat === 5) { if (B.flush4) { const s = B.suit.findIndex(k => k > 3); let out = 0; for (let r = Math.max(a >= s * 13 && a < s * 13 + 13 ? ra : -1, b >= s * 13 && b < s * 13 + 13 ? rb : -1) + 1; r < 13; r++) if (!(B.sm[s] >> r & 1)) out++; g = out < 2 ? g : out < 5 ? 3 : 2; } }
    else if (cat === 4) g = B.flush4 ? 2 : (v & 15) < B.row ? 3 : g;
    else g = B.flush4 ? (g === 2 ? 0 : 2) : cat === 3 ? 3 : 2;
  }
  return g | draw << 3 | (top > B.top ? 32 : 0) | (Math.min(ra, rb) > B.top ? 64 : 0) | cat << 8;
}

/* A bluff: a bet or a raise after the flop with nothing made yet. A pair that lies on the table belongs to everybody. e: a move from the log of T.
   1 with nothing at all, 2 with a strong draw, 0 for every other move */
function bluffed(T, e) {
  if (T.game) return four().bluffed(T, e);
  const c = T.seats[e.i] ? T.seats[e.i].cards : []; if (!e.s || e.a !== "bet" && e.a !== "raise" || c.length !== 2) return 0;
  const b = boardInfo(T.board.slice(0, e.s + 2).map(x => ID[x])), g = group(ID[c[0]], ID[c[1]], b); return (g & 7) < 2 && g >> 8 <= b.cat ? (g & 7) + 1 : 0;
}

/* ---------- habits after the flop ---------- */
// chance to bet when nobody has, by group [nothing, draw, medium, good, strong] and street
const BET = {
  station: [[.12, .07, .06], [.2, .16, .06], [.22, .16, .08], [.5, .42, .28], [.6, .7, .75]],
  rock: [[.08, .03, .02], [.14, .1, .02], [.14, .07, .02], [.62, .5, .25], [.8, .85, .85]],
  tag: [[.52, .26, .18], [.68, .5, .18], [.4, .2, .08], [.86, .74, .48], [.88, .9, .95]],
  lag: [[.64, .48, .36], [.82, .72, .36], [.58, .44, .24], [.84, .78, .62], [.85, .88, .92]]
};
const QUIET = { station: .85, rock: .7, tag: .82, lag: 1 }; // the same without the lead from the street before
const SIZE = { // chances for a small, a normal and a big bet, by group
  station: [[.75, .23, .02], [.75, .23, .02], [.75, .23, .02], [.45, .45, .1], [.1, .45, .45]], rock: [[.85, .15, 0], [.85, .15, 0], [.85, .15, 0], [.4, .55, .05], [.15, .6, .25]],
  tag: [[.6, .35, .05], [.35, .55, .1], [.8, .2, 0], [.3, .6, .1], [.25, .6, .15]], lag: [[.2, .5, .3], [.15, .5, .35], [.3, .5, .2], [.2, .5, .3], [.15, .45, .4]]
};
const RAISE = { station: [[.01, .01, 0], [.04, .03, 0], [.01, .01, 0], [.07, .06, .03], [.45, .52, .56]], rock: [[0, 0, 0], [.01, 0, 0], [0, 0, 0], [.04, .03, .01], [.55, .55, .5]], tag: [[.08, .04, .03], [.22, .14, .01], [.03, .02, .01], [.15, .09, .04], [.58, .65, .6]], lag: [[.17, .12, .1], [.36, .27, .1], [.14, .1, .07], [.27, .2, .13], [.6, .65, .65]] };
const CALL = { // chance to stay in, by group, street and size of the bet
  station: [[[.43, .29, .12], [.3, .19, .08], [.2, .11, .04]], [[.97, .93, .82], [.93, .85, .65], [.2, .11, .04]], [[.95, .88, .7], [.88, .78, .55], [.8, .65, .45]], [[.99, .97, .92], [.97, .93, .85], [.95, .88, .75]], [[1, 1, 1], [1, 1, 1], [1, 1, 1]]],
  rock: [[[.05, .02, 0], [.02, .01, 0], [0, 0, 0]], [[.7, .45, .2], [.5, .25, .08], [0, 0, 0]], [[.75, .55, .2], [.45, .25, .06], [.28, .14, .03]], [[.92, .8, .55], [.75, .5, .3], [.6, .35, .15]], [[1, 1, 1], [1, 1, .97], [1, 1, .95]]],
  tag: [[[.23, .11, .03], [.12, .06, .02], [.06, .03, .01]], [[.95, .85, .55], [.85, .6, .25], [.06, .03, .01]], [[.78, .6, .28], [.55, .38, .15], [.42, .27, .1]], [[.97, .93, .8], [.93, .8, .6], [.85, .65, .4]], [[1, 1, 1], [1, 1, .98], [1, 1, .95]]],
  lag: [[[.37, .23, .1], [.25, .14, .06], [.17, .1, .04]], [[.97, .92, .75], [.9, .75, .45], [.17, .1, .04]], [[.92, .8, .55], [.76, .6, .36], [.6, .45, .24]], [[.98, .95, .85], [.92, .85, .7], [.88, .75, .55]], [[1, 1, 1], [1, 1, 1], [1, 1, .98]]]
};
const FACE = [[.6, .9, .74, .9, 1], [.4, .8, .62, .82, 1], [.3, .7, .5, .75, 1]]; // staying in against a raise, compared with a plain bet, by street and group: somebody who raises every bet with nothing must not win by it
const HUGE = { station: 1.1, rock: 1.5, tag: 1.3, lag: 1.15 }; // a bet of more than the pot: the bigger it is, the fewer stay in. Twice the pot gets about half as many calls as the pot, five times the pot about a fifth
// what somebody is up to (schemes.js) comes on top of the style. q.s: the plans of this seat, or of all of them only those that have come out when somebody else asks
// the same after the flop: the more of the chips a call takes, the more often even a good pair goes away, and nobody who is afraid bluffs much
const shy = (p, q, c) => {
  const x = q.fear; if (x < 0) return q.call || c > 2 ? p : [0, 1 - Math.min(.95, p[2] * (1 - .5 * x)), Math.min(.95, p[2] * (1 - .5 * x))]; if (!q.call) { const up = p[2] * (1 - x * [.5, .4, .4, .15, 0][c]); return [0, 1 - up, up]; }
  const k = x * [.6, .5, .6, .4, .04][c] * Math.min(1, .25 + 2 * q.call / Math.max(1, q.stack)); return [p[0] + (p[1] + p[2]) * k, p[1] * (1 - k), p[2] * (1 - k)];
};
const post = (style, q, g, why) => { let p = usual(style, q, g); if (q.fear) p = shy(p, q, g & 7); return q.s ? Sch.post(p, q, g, why) : p; }, sizes = (style, q, c) => q.s ? Sch.sizes(SIZE[style][c], q, c) : SIZE[style][c];
// [fold, call or check, bet or raise] for a group g (see above) in situation q
function usual(style, q, g) {
  const c = g & 7, st = q.street - 1; if (!q.call) {
    let p = BET[style][c][st]; if (!q.lead) p *= QUIET[style] * (q.last ? 1 : c === 4 ? .7 : style === "lag" ? .65 : .5); if (q.opp > 1) p *= [.3, .7, .5, .92, 1][c] ** (style === "lag" ? .6 : 1); if (q.stack <= q.pot * .8 && c > 2) p = Math.max(p, .8);
    if (q.prey && c < 2) p = clamp(p * (1 + EAR[style] * q.prey * 2), 0, .95); // a person who gives up easily gets bluffed more
    if (q.own) p = lean(p, [q.own.bold, q.own.bold, 1, 1, q.own.sly][c]); return [0, 1 - p, p];
  }
  let stay = CALL[style][c][st][q.big], up = RAISE[style][c][st]; if (c === 0 && g & 64) stay = Math.min(1, stay * 1.6); if (c === 0 && (g >> 3 & 3) === 1) stay = Math.min(1, stay * 1.5);
  if (q.agg > 1) { stay *= FACE[st][c]; up *= [.2, .5, .3, .4, .9][c]; } if (q.opp > 1) { stay *= [.7, 1, .85, .97, 1][c]; up *= [.4, .7, .6, .9, 1][c]; } if (q.f > 1.2 && c < 4) stay *= (q.f / 1.2) ** -HUGE[style];
  if (q.img) stay = clamp(stay * (1 + EAR[style] * q.img * [1, .35, .8, .4, 0][c]), 0, 1); // a person bet: do they believe it? Strong hands and draws care less
  if (q.fed) { const x = HEAT[style] * q.fed; stay = clamp(stay * (1 + x * [1.3, .3, .9, .3, 0][c]) + (c === 0 && st < 2 ? .1 * x : 0), 0, 1); up = clamp(up * (1 + 1.5 * x) + x * [.07, .12, .08, .08, 0][c], 0, .95); }
  if (q.own) { if (c === 0 || c === 2) stay = lean(stay, q.own.glue); up = lean(up, [q.own.bold, q.own.bold, q.own.bold, 1, q.own.sly][c]); }
  if (q.done && q.call < .18 * q.pot) stay = Math.max(stay, (q.call < .12 * q.pot ? .9 : .6) * (st === 2 ? .5 : 1) * PRICE[style]); // the same after the flop: a few chips for a big pot
  if (q.agg > 1 && q.call >= q.stack && q.call < .45 * q.pot) stay = Math.max(stay, Math.min(1, [.12, .8, .7, .95, 1][c] * PRICE[style])); // they bet, and now their last chips are few compared with the pot: too late to let go of a pair or a draw
  up = Math.min(up, stay); return [1 - stay, stay - up, up];
}
/* Somebody is all-in and the call costs little for what is in the middle: then almost any two cards are good enough, whatever the style.
   Nobody gives up a pot of three big blinds to save the last one */
const PRICE = { station: 1.15, rock: .8, tag: 1, lag: 1.1 };
const cheap = q => { const x = q.call / q.pot; return !q.done ? 0 : (x <= .22 ? 1.3 : x <= .27 ? .95 : x <= .31 ? .75 : x <= .35 ? .58 : 0) * .8 ** q.callers; };
// a person raised before the flop. Against somebody who raises a lot they go on with more hands, against somebody who seldom raises they believe it and fold more
function wary(p, x, t, style) {
  if (x > 0) { const add = p[0] * x * .5 * soft(t, .4), up = style === "lag" || style === "tag" ? .3 : .1; return [p[0] - add, p[1] + add * (1 - up), p[2] + add * up]; }
  const cut = t < .03 ? 0 : -x * .5, f = p[1] * cut, g = p[2] * cut * .6; return [p[0] + f + g, p[1] - f, p[2] - g];
}
/* Close to the prizes of a big tournament (field.js) people let go of hands that they play at any other time, most of all against a raise. With the best hands nobody is afraid. fear: 0 to 1, by what losing
   costs this person in prize money, and by the style. Below 0: somebody with the most chips at the table who knows that the others are afraid, and raises more */
const afraid = (p, q, t) => {
  const x = q.fear; if (x < 0) { if (q.raises) return p; const up = (p[0] + p[1]) * -x * (t < .6 ? .45 : .2), k = 1 - up / Math.max(1e-9, p[0] + p[1]); return [p[0] * k, p[1] * k, p[2] + up]; }
  const c = x * clamp(t / .05, .08, 1) * (q.raises ? .75 : .35), gone = (p[1] + p[2]) * c; return q.call ? [p[0] + gone, p[1] * (1 - c), p[2] * (1 - c)] : [p[0], p[1] + p[2] * c, p[2] * (1 - c)];
};
const preOdds = (style, q, code, why) => {
  const o = q.own, t = o ? TOP[code] / Math.sqrt(o.glue) : TOP[code]; let p = PRE[style](q, code, t); if (o && t > .1 && p[2] && p[2] < 1 && !q.jam) { const up = lean(p[2], o.bold), k = (1 - up) / (1 - p[2]); p = [p[0] * k, p[1] * k, up]; }
  if (o && o.blind && !q.raises && !q.jam) p = p.map((x, k) => x * (1 - o.blind) + (k === 2 ? o.blind : 0)); // raises that often without a look at the cards (people.js, Rita)
  if (q.pimg && q.raises && !q.jam) p = wary(p, EAR[style] * q.pimg, TOP[code], style); if (q.fear) p = afraid(p, q, TOP[code]); if (q.s) p = Sch.pre(p, q, TOP[code], why, code); const last = q.n === 2 && !q.raises && q.call && q.eff <= 3, lim = (last ? (q.eff <= 2 ? 1.3 : .85) : cheap(q)) * PRICE[style], stay = lim ? soft(TOP[code], lim) : 0; if (stay <= 1 - p[0]) return p;
  return last ? [1 - stay, 0, stay] : [1 - stay, stay - p[2], p[2]]; // last: only two players, and one of them has next to nothing left. So the button puts it in
};

/* ---------- what the others have seen of a person ---------- */
// how much each kind pays attention to what a person shows: somebody who calls with anything hardly looks up
const EAR = { station: .15, rock: .5, tag: .8, lag: .6 };
// how soon each kind has had enough of somebody who takes one pot after the other and shows nothing
const HEAT = { station: .7, rock: .4, tag: .7, lag: 1 };
const person = s => !!s && !KINDS.includes(s.style);
/* What the table remembers of seat i from the last hands, newer ones count more (s.mem, written by remember).
   doubt: from -.8 (they believe your bets) to 1 (they think you bluff). soft: how much more often than usual you give up against a bet, -.4 to .5.
   s.shows: what your hands say about your bet (sketch.js, belief).
   pre: how often you raised before the flop lately, compared with somebody who follows the coach, -.8 to 1. c: the remembered things, weighed by age. n: hands seen */
const RAISES = [0, 0, .46, .31, .28, .23, .2]; // how often that is, by the number of players (measured over 13,000 hands or more each)
function image(T, i) {
  const s = T.seats[i]; if (!person(s)) return null; const c = { B: 0, D: 0, V: 0, W: 0, F: 0, K: 0, S: 0 }; let n = 0, did = 0, usual = 0;
  (s.mem || []).forEach(([h, k, of]) => { const age = Math.max(0, T.hand - h); if (k in c) c[k] += .9 ** age; else { const w = .95 ** age; n++; did += k === "R" ? w : 0; usual += w * (RAISES[of] || .2); } });
  const fk = c.F + c.K;
  const eyes = T.eyes == null ? 1 : T.eyes, less = x => x < 0 ? x * eyes : x, pre = n >= 8 ? less(clamp((did - usual) / (usual + 1), -.8, 1)) : 0;
  return { doubt: less(clamp(.5 * c.B + .25 * c.D - .3 * c.V + (s.shows || 0), -.8, 1)), fed: clamp(.24 * (c.W - .8) - .12 * c.V + .5 * Math.max(0, pre), 0, .8), soft: fk >= 2.5 ? clamp((c.F + .8) / (fk + 2) - .42, -.4, .5) : 0, pre, c, n };
}
/* When a hand is over (table.js): what everybody saw each person do. B: shown a bet with nothing, D: shown a bet with a draw or a weak hand raised before the flop,
   R: raised before the flop, N: did not, both with the number of players. V: shown a bet with a good hand, W: took the pot with a bet and nobody saw the cards, F: gave up against a bet, K: did not. S: shown a strong hand that had checked first, a trap (only players who think care, mind.js). Kept for 30 hands. Gives back what was new: [{ i, k }] */
function remember(T) {
  const out = [], r = T.result; if (!r || T.plain) return out; // plain: at this table nobody remembers anything (the weekly challenge, the same for all friends)
  const of = T.seats.filter(x => x.pos).length;
  T.seats.forEach((s, i) => {
    if (!person(s) || !s.pos) return; const m = s.mem = (s.mem || []).filter(([h]) => T.hand - h < 30), add = k => { m.push([T.hand, k]); out.push({ i, k }); };
    const mine = T.log.filter(e => e.i === i && e.s), aggr = mine.filter(e => e.a === "bet" || e.a === "raise"), faced = mine.filter(e => e.call > 0), seen = r.show && !s.fold && s.cards.length === 2;
    m.push([T.hand, T.log.some(e => e.i === i && !e.s && e.a === "raise") ? "R" : "N", of]);
    if (T.game) return four().remember(T, i, r.show && !s.fold, add);
    if (faced.length) add(faced.some(e => e.a === "fold") ? "F" : "K");
    if (seen && mine.some(e => e.a === "check" && e.st > 0 && (group(ID[s.cards[0]], ID[s.cards[1]], boardInfo(T.board.slice(0, e.s + 2).map(x => ID[x]))) & 7) === 4)) add("S");
    if (aggr.length && seen) { const e = aggr[aggr.length - 1], b = bluffed(T, e); if (b) add(b === 1 ? "B" : "D"); else if ((group(ID[s.cards[0]], ID[s.cards[1]], boardInfo(T.board.map(x => ID[x]))) & 7) >= 3) add("V"); }
    else if (seen && T.log.some(e => e.i === i && !e.s && e.a === "raise" && e.bet > T.bb) && TOP[P.codeOf(s.cards)] > .35) add("D");
    else if (aggr.length && !r.show && r.pots.some(p => p.win.includes(i))) add("W");
  });
  return out;
}

/* ---------- a player's move ---------- */
// the first raise before the flop in big blinds, drawn anew each time. Hardly anybody raises the same every time, and the size says nothing about the cards
const thinker = () => node ? require("./mind.js") : root.Mind;
const OPEN = { station: [2, 3, 3, 4, 5], rock: [3, 3, 3, 4], tag: [2.5, 2.5, 2.5, 3], lag: [2.5, 3, 3, 3.5, 4] };
const four = () => node ? require("./omaha-bots.js") : root.OmahaBots; // the players at the Omaha table
function decide(T, i, rng) {
  if (T.game) return four().decide(T, i, rng);
  // somebody who only plays a part (schemes.js) acts like the person they are, once the time has come. What a plan did to the move and what somebody shows with it is kept with the table
  const real = T.seats[i].turn ? Sch.real(T, i) : T, why = T.seats[i].ploys ? [] : null, kept = (m, slot, c, ids) => { if (why) { Sch.mark(T, i, why, slot, ids); Sch.show(T, i, m.a, c, r); } return m; };
  const s = real.seats[i], L = Tb.legal(T), style = KINDS.includes(s.style) ? s.style : "tag", r = rng || (() => Tb.rand(T)), bb = T.bb, pot = Tb.pot(T), big = s.own ? s.own.big : 1, some = () => .9 + .3 * r(); let p, to = 0;
  if (s.mind && T.street) { const m = thinker().decide(real, i, r, why), g = why ? group(ID[s.cards[0]], ID[s.cards[1]], boardInfo(T.board.map(c => ID[c]))) & 7 : 0; return kept(m, m.a === "raise" ? 2 : m.a === "fold" ? 0 : 1, g, m.ids); } // somebody who thinks (mind.js)
  let c = -1, ids = [];
  if (!T.street) {
    const q = askPre(real, i), code = P.codeOf(s.cards); p = s.mind ? thinker().chance(real, i, why) : preOdds(style, q, code, why);
    if (!q.raises) to = q.eff <= 10 && (style === "tag" || style === "lag" || style === "rock") ? L.max : (OPEN[style][Math.floor(r() * OPEN[style].length)] + (big < 1 ? -.5 : big > 1 ? 1 : 0) + q.limp + (q.limp && (q.pos === "SB" || q.pos === "BB") ? 1 : 0)) * bb;
    else if (q.raises === 1) to = q.eff <= 14 ? L.max : T.bet * (q.last ? 3 : style === "tag" ? 4 : 3.5) * (big > 1 ? 1.15 : 1) * some() + q.callers * T.bet; else to = T.bet * 2.3 * some(); if (q.s) { const z = Sch.raise(q, -1, r); to = z === "max" ? L.max : z === "min" ? L.min : to * z; if (z === "max") ids.push("jam"); } if (to > (s.in + s.stack) * .45) to = L.max;
  } else {
    const q = askPost(real, i), g = group(ID[s.cards[0]], ID[s.cards[1]], boardInfo(T.board.map(c => ID[c]))); c = g & 7; p = post(style, q, g, why); const z = sizes(style, q, c);
    if (!q.call) { const x = r(), f = x < z[0] ? .3 + r() * .1 : x < z[0] + z[1] ? .5 + r() * .25 : .85 + r() * .3, y = q.s ? Sch.part(q, c, x < z[0] ? 0 : x < z[0] + z[1] ? 1 : 2, f, r) : f; to = pot * (y === f ? f * big : y); if (q.s) ids = Sch.sized(q, c, y); } else to = T.bet + (pot + q.call) * (style === "lag" ? .85 : .7) * (big > 1 ? 1.15 : 1) * some(); const u = q.s ? Sch.raise(q, c, r) : 1; if (u !== 1) { to = u === "max" ? L.max : L.min; ids = [u === "max" ? "stopgo" : "click"]; } else if (to > (s.in + s.stack) * .6) to = L.max;
  }
  const x = r(); if (x < p[0] && !L.check) return kept({ a: "fold" }, 0, c); if (x >= p[0] + p[1] && L.raise) return kept({ a: "raise", to: Tb.fit(T, Math.max(L.min, nice(to, T))) }, 2, c, ids);
  return kept({ a: L.check ? "check" : "call" }, 1, c);
}
// bets in sizes a person would pick
const nice = (n, T) => { const u = T.unit; if (u > 1) return Math.round(n / u) * u; return n > 40 ? Math.round(n / 5) * 5 : Math.round(n); };

/* ---------- who sits down ---------- */
const NAMES = ["Ada", "Bruno", "Carla", "Dev", "Elif", "Finn", "Greta", "Hugo", "Ines", "Jonas", "Kira", "Luca", "Mona", "Nils", "Olga", "Pavel", "Rosa", "Sami", "Tara", "Viktor"];
// fixed line-ups, the same every time: the weekly challenge, the table with friends and two rooms of the climb (climb.js)
const TABLES = { home: ["station", "station", "rock", "lag", "station"], back: ["station", "station", "lag", "rock", "tag"], club: ["station", "lag", "lag", "tag", "tag"], mixed: ["station", "rock", "lag", "tag", "tag"], tough: ["tag", "lag", "tag", "lag", "tag"] };
function lineup(kind, n, rng) { const names = P.shuffle(NAMES.slice(), rng), st = P.shuffle(TABLES[kind].slice(), rng); return Array.from({ length: n }, (_, k) => ({ name: names[k], style: st[k % st.length] })); }

/* Line-ups that are drawn anew for every game. w: how likely each kind is, so one evening can bring three careful players and the next none.
   temper: how easily players get upset after a big loss, 0 to 1. gears: the share of players who switch to another style now and then.
   fire: at least so many players who bet a lot. Without one of them a table only calls and waits, and nobody ever pushes back. */
const FIELDS = {
  home: { w: { station: 4.6, rock: .8, lag: 1.8, tag: .4 }, fire: 1, temper: .5, gears: .15 },
  mixed: { w: { station: 1, rock: 1, lag: 1, tag: 1 }, temper: .5, gears: .3 },
  tough: { w: { station: .3, rock: .4, lag: 2, tag: 2.5 }, minds: 3, temper: .35, gears: .45 },
  wild: { w: { station: 1, rock: 1, lag: 1, tag: 1 }, temper: 1, gears: .8, same: .3 }
};
// what a player turns into for a while: when upset after a big loss, and when changing gears
const UPSET = { station: "lag", rock: "station", tag: "lag", lag: "" }, GEAR = { station: "rock", rock: "tag", tag: "lag", lag: "tag" }, BOSS = "Vera";
/* What Vera plays against you, from what she has seen of you, every 5 hands from the 10th. Against somebody who enters few pots she raises a lot to take the blinds.
   Against somebody who enters many, or calls far more than raising, she waits for good hands and bets them. Against somebody in between she switches now and then,
   so that she is hard to read. Gives back [style, why] or null while she has seen too little */
function counter(you, hand) {
  const { n, v, r } = you.seen; if (n < 10) return null; const play = v / n, raise = v ? r / v : 0;
  return play < .2 ? ["lag", "few"] : play > .42 ? ["tag", "many"] : raise < .3 ? ["tag", "calls"] : hand % 10 ? ["tag", "mix"] : ["lag", "mix"];
}
// f: a field above, or { w, temper, gears, shift, same, minds, boss }. shift: how often a player with a second style switches to it, each hand. same: the chance that a whole table is one kind but one.
// boss: the first seat is Vera, a strong player who watches you and changes her style against you (see moods)
function field(f, n, rng) {
  f = typeof f === "string" ? FIELDS[f] : f; const names = P.shuffle(NAMES.slice(), rng), w = Object.entries(f.w).filter(([, x]) => x > 0), sum = w.reduce((a, [, x]) => a + x, 0);
  const draw = () => { let x = rng() * sum; for (const [k, v] of w) if ((x -= v) < 0) return k; return w[w.length - 1][0]; }, one = f.same && rng() < f.same ? draw() : "";
  const kinds = Array.from({ length: n }, (_, k) => one && k ? one : draw()); for (let k = 0; !one && f.fire && k < n && kinds.filter(x => x === "lag").length < f.fire; k++) { const j = Math.floor(rng() * n); if (kinds[j] !== "lag") kinds[j] = "lag"; }
  // minds: so many of them think (mind.js). Whoever thinks is solid or bold, and Vera always thinks
  const think = new Set(P.shuffle(Array.from({ length: n }, (_, k) => k), rng).filter(k => k || !f.boss).sort((a, b) => /ag/.test(kinds[b]) - /ag/.test(kinds[a])).slice(0, f.minds || 0)); think.forEach(k => { if (!/ag/.test(kinds[k])) kinds[k] = rng() < .6 ? "tag" : "lag"; });
  return Array.from({ length: n }, (_, k) => { const style = kinds[k], temper = (f.temper == null ? .5 : f.temper) * [0, .4, .7, 1][Math.floor(rng() * 4)];
    if (f.boss && !k) return { name: BOSS, style: "tag", base: "tag", temper: 0, gear: "", adapt: true, mind: 1 };
    return { name: names[k], style, base: style, temper: Math.round(temper * 100) / 100, gear: rng() < (f.gears || 0) ? GEAR[style] : "", shift: f.shift || .05, ...(think.has(k) ? { mind: 1 } : {}), own: { ...Object.fromEntries(Object.entries(OWN).map(([k, a]) => [k, a[Math.floor(rng() * a.length)]])), at: 7 + Math.floor(rng() * 12) } }; });
}
/* Between two hands, players who sat down with a temper or a second style may change. A player who lost a big pot can get upset for a few hands;
   one with a second style switches to it now and then and back again. The current style is always seat.style, so the coach reads the player
   who is really there. Gives back what changed: [{ i, k: "upset" | "calm" | "gear" | "back" | "adapt", from, to, why }] */
function moods(T, rng) {
  const out = [], r = T.result, bb = T.bb; if (!r) return out;
  T.seats.forEach((s, i) => {
    if (!s.base || s.you || s.place || !s.stack) { if (s.mood && s.place) { s.style = s.base; s.mood = null; } return; } const was = s.style;
    if (s.adapt) { const you = T.seats.find(x => x.you), c = you && T.hand >= 10 && T.hand % 5 === 0 ? counter(you, T.hand) : null; if (!c || c[0] === s.style) return; s.style = c[0]; s.mood = c[0] === s.base ? null : { k: "adapt", left: 1e6 }; out.push({ i, k: "adapt", from: was, to: s.style, why: c[1] }); return; }
    if (s.mood) { if (--s.mood.left > 0) return; const k = s.mood.k === "upset" ? "calm" : "back"; s.mood = null; s.style = s.base; if (was !== s.style) out.push({ i, k, from: was, to: s.style }); return; }
    const lost = -(r.net[i] || 0), big = lost >= 12 * bb && lost >= .25 * Math.max(1, s.from);
    if (big && UPSET[s.base] && rng() < s.temper) { s.mood = { k: "upset", left: 3 + Math.floor(rng() * 5) }; s.style = UPSET[s.base]; out.push({ i, k: "upset", from: was, to: s.style }); return; }
    if (s.gear && rng() < (s.shift || .05)) { s.mood = { k: "gear", left: 6 + Math.floor(rng() * 9) }; s.style = s.gear; out.push({ i, k: "gear", from: was, to: s.style }); }
  });
  return out;
}

const Bots = { OWN, HABITS, habit, read, EAR, image, remember, person, STYLES, KINDS, TYPICAL, BLUFFS, MINDS, typical, bluffy, short, TOP, CODES, CHART, TABLES, FIELDS, UPSET, GEAR, NAMES, openChart, askPre, askPost, lastAt, preOdds, post, sizes, SIZE, CLS, boardInfo, group, bluffed, decide, nice, lineup, field, moods, counter, BOSS };
if (node) module.exports = Bots; else root.Bots = Bots;
})(typeof self !== "undefined" ? self : this);
