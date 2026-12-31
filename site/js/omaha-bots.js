/* The computer players at the Omaha table. They see their own 4 cards, the board and what everybody did, and nothing else. Each kind of player has numbers of its own: which hands it plays from where, how good a hand
   has to be for a bet and for a call, how often it bets with a draw or with nothing. odds() turns a situation and a hand into chances for a fold, a call and a raise. The coach (omaha-coach.js) uses the same function
   the other way round: what somebody can hold after what they did. bots.js hands over to this file when T.game is "omaha". In Node it exports the same object. */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, Tb = node ? require("./table.js") : root.Table, B = node ? require("./bots.js") : root.Bots, O = node ? require("./omaha.js") : root.Omaha, { ID } = Tb;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), soft = (x, lim, w) => clamp((lim - x) / Math.max(.012, lim * (w || .3)) + .5, 0, 1), rise = (x, w) => 1 / (1 + Math.exp(-x / w)), kind = s => B.KINDS.includes(s.style) ? s.style : s.you ? "you" : "tag"; // "you": how the coach lets you go on after a move, a steady player who knows the others

/* ---------- before the flop ---------- */
/* Everything is the place of a hand among all hands: .2 is the best fifth. open: comes in with a raise, by seat. limp: only calls when nobody raised. call: against a raise, a third more when they act last. big: against a big blind of
   their own. three: raises back. back: the share of the own raises that goes on when somebody raises back. price: how much better than the price a hand has to be when it is about all the chips */
const PRE = {
  rock: { open: { UTG: .035, HJ: .04, CO: .05, BTN: .07, SB: .06 }, limp: .17, call: .13, big: .24, three: .012, back: .8, price: .05 },
  tag: { open: { UTG: .14, HJ: .18, CO: .26, BTN: .4, SB: .3 }, limp: 0, call: .19, big: .38, three: .035, back: .62, price: .01 },
  lag: { open: { UTG: .27, HJ: .33, CO: .44, BTN: .6, SB: .48 }, limp: 0, call: .36, big: .58, three: .085, back: .8, price: -.01 },
  station: { open: { UTG: .025, HJ: .025, CO: .03, BTN: .035, SB: .03 }, limp: .6, call: .46, big: .74, three: .012, back: .95, price: -.05 },
  you: { open: { UTG: .14, HJ: .18, CO: .26, BTN: .4, SB: .3 }, limp: 0, call: .19, big: .38, three: .035, back: .62, price: 0 }
};
/* How often a hand wins against one of the best w hands when all the cards come. A row for each part of the hands (up to .02, .06, .12 ... of all hands), a column for w = .03, .06, .12, .25, .5 and 1.
   Counted on 280,000 hands. In Omaha the hands lie close together: hardly any of them has less than a third against another one, so whoever has put in a good part of their chips mostly has to pay the rest */
const MIDDLE = [.01, .04, .09, .16, .25, .36, .51, .7, .9], WIDTH = [.03, .06, .12, .25, .5, 1], CHANCE = [[.598, .628, .653, .667, .67, .67], [.4, .501, .565, .595, .616, .635], [.359, .377, .462, .492, .554, .587], [.341, .384, .414, .461, .528, .556], [.335, .368, .401, .443, .473, .519], [.35, .357, .401, .437, .466, .526], [.347, .374, .382, .399, .446, .487], [.336, .358, .357, .393, .418, .46], [.324, .328, .34, .364, .39, .414]];
const find = (L, x) => { if (x <= L[0]) return [0, 0]; for (let k = 1; k < L.length; k++) if (x < L[k]) return [k - 1, (x - L[k - 1]) / (L[k] - L[k - 1])]; return [L.length - 2, 1]; };
function against(x, w) { const [i, a] = find(MIDDLE, x), [j, b] = find(WIDTH, w), C = CHANCE; return (1 - a) * ((1 - b) * C[i][j] + b * C[i][j + 1]) + a * ((1 - b) * C[i + 1][j] + b * C[i + 1][j + 1]); }
function pre(style, q, x) {
  const S = PRE[style], seat = q.pos === "BB" ? "SB" : q.pos, own = q.own || {}, bold = own.bold || 1, glue = own.glue || 1, tri = (r, c, free) => { r = clamp(r, 0, 1); c = clamp(c, 0, 1 - r); return free ? [0, 1 - r, r] : [1 - r - c, c, r]; };
  // the price: the more a raise is, the better the hands behind it, and everybody who has paid already makes it harder. As long as chips are left, more has to be paid later
  const win = q.call ? against(x, clamp(2.8 / Math.max(q.to, 1), .05, .7)) * .69 ** (q.raises ? Math.min(3, q.callers) : 0) * glue ** .3 : 1, room = win - q.call / (q.pot + q.call) - S.price; if (q.jam) return tri(q.done ? 0 : soft(x, .03, .5) * .85, rise(room - (q.done ? 0 : .02), .03));
  const p = plain(S, style, q, x, seat, bold, glue, tri), cheap = q.raises ? rise(room - .18, .025) : 0; return cheap > 1 - p[0] ? [1 - cheap, cheap - p[2], p[2]] : p;
}
// few: the fewer people there are, the more hands are good enough
function plain(S, style, q, x, seat, bold, glue, tri) {
  const few = { 2: 2, 3: 1.4, 4: 1.2 }[q.n] || 1; if (!q.raises) { const lim = (S.open[seat] || S.open.CO) * few * (q.limp ? .8 ** q.limp : 1) * bold ** .3, r = soft(x, lim, .25) * (style === "station" ? .8 : .93); return tri(r, S.limp ? soft(x, S.limp * few * (q.pos === "SB" ? 1.25 : q.last ? 1.1 : 1), .25) : q.limp ? soft(x, S.call * 1.5 * (q.last ? 1.3 : 1), .25) : q.pos === "SB" ? soft(x, q.n === 2 ? .88 : .6, .3) : 0, !q.call); }
  if (q.mine) { const lim = (S.open[seat] || .3) * few * S.back * glue ** .5 * (q.last ? 1.15 : 1); return tri(soft(x, .022 * (style === "lag" ? 1.7 : 1), .5) * .8, soft(x, Math.max(lim, .05), .35)); }
  if (q.raises > 1) return tri(soft(x, .014 * bold, .5) * .8, soft(x, S.call * .42 * glue ** .5, .35));
  const many = 1 + .14 * Math.min(3, q.callers), dear = clamp(1.25 - .07 * q.to, .7, 1.1), base = (q.pos === "BB" ? S.big : S.call) * few ** .7 * (q.last ? 1.3 : 1) * many * dear * glue ** .5 * (1 + .15 * (q.pimg || 0));
  return tri(soft(x, S.three * (q.eff <= 14 ? 3 : 1) * few ** .6 * (q.last ? 1.5 : 1) * bold ** .4 * (1 + .4 * (q.pimg || 0)), .5) * .85, soft(x, base, .28));
}

/* ---------- after the flop ---------- */
/* need: how much of the price a hand must be worth to stay in, 1 is just right. doubt: how often they take a bet of a stranger for a bluff. reads: how well they know who bets what (READ), crowd: how much they mind that several people are in.
   blur: how exactly they see all that. bet: from which place on they bet a good hand against 1, 2 and more players, value: how often then. semi: how often they bet a big draw, air: a bet with nothing against 1 and 2 players after they had the lead,
   stab: when nobody wanted the pot. up: how good a hand must be to raise, and how often, with a draw. size: parts of the pot */
const POST = {
  rock: { need: 1.15, doubt: .12, reads: .3, crowd: 1, blur: .05, bet: [.88, .92, .95], value: .74, semi: .1, air: [.08, 0], stab: .03, up: [.8, .6, .02], size: [.6, .75, 1] },
  tag: { need: 1, doubt: .27, reads: .7, crowd: .9, blur: .045, bet: [.76, .84, .89], value: .86, semi: .5, air: [.4, .12], stab: .16, up: [.68, .72, .2], size: [.6, .75, 1] },
  lag: { need: .92, doubt: .34, reads: .6, crowd: .8, blur: .055, bet: [.66, .76, .83], value: .88, semi: .72, air: [.66, .3], stab: .34, up: [.6, .75, .42], size: [.75, 1, 1] },
  station: { need: .72, doubt: .36, reads: .1, crowd: .45, blur: .07, bet: [.9, .92, .94], value: .55, semi: .1, air: [.06, .02], stab: .05, up: [.84, .4, .03], size: [.4, .5, .75] },
  you: { need: 1, doubt: .27, reads: 1, crowd: 1, blur: .03, bet: [.76, .84, .89], value: .86, semi: .5, air: [.4, .12], stab: .16, up: [.68, .72, .2], size: [.6, .75, 1] }
};
/* What a bet says, by who makes it and on which street: the share that is a bluff, and how much the rest is like the very best hands (1) or just like good ones (0). MANY: what is left of a chance for every further person in the pot, by street.
   Counted on 17,000 bets of these players against the hands that everybody really held (tools/omaha-check.js reads) */
const READ = { rock: [[0, .9], [.1, .8], [0, .9]], tag: [[.1, 0], [.2, .1], [.25, .5]], lag: [[.2, 0], [.4, 0], [.4, .1]], station: [[.1, .6], [.2, .8], [.15, 1]] }, MANY = [.75, .73, .68];
// how often a hand wins against those who bet, as this player sees it. With only 2 or 3 people everybody plays more hands, so a bet says less and all chances lie closer together (wide). f: what the hand is worth (Omaha.read)
function chance(q, f, S) {
  const wide = { 2: .13, 3: .1, 4: .05 }[q.n] || 0, know = q.by ? S.reads : 0, [b1, f1] = q.by ? READ[q.by][q.street - 1] : [0, 0], room = clamp((q.stack - q.call) / Math.max(1, q.pot), 0, 1);
  const firm = q.agg > 1 ? 1 : (1 - know) * clamp(.3 + .3 * q.f, .3, .65) + know * f1, eq = f.s * (1 - firm) + f.t * firm; // the better the hand they show, the more only the best ones count
  const b = clamp(((1 - know) * S.doubt * (q.street === 3 ? 1.15 : .8) + know * b1) * (q.agg > 1 ? .5 : 1) * (1 + (q.img || 0)), 0, .7); // a bluff loses to nearly everything that is worth something
  return (wide + (1 - 1.3 * wide) * (eq * (1 - b) + b * clamp((f.now - .2) / .5, 0, .95))) * MANY[q.street - 1] ** (S.crowd * Math.max(0, q.opp - 1)) + (q.street < 3 ? .2 * f.top * (1 - f.now) * room : 0); // and a draw to the best hand still gets paid when it comes in
}
const draw = (q, f) => q.street < 3 && f.top >= .28 && f.now < .8;
function post(style, q, f) {
  const S = POST[style], own = q.own || {}, bold = own.bold || 1, glue = own.glue || 1, sly = own.sly || 1, k = Math.min(2, q.opp - 1), D = draw(q, f), lean = (p, x) => p * x / (1 - p + p * x);
  if (!q.call) {
    const from = S.bet[k] + (q.last ? -.02 : .02), good = clamp((f.z - from) / .1 + .5, 0, 1) * lean(S.value, sly); let p = good;
    if (D) p = Math.max(p, lean(S.semi, bold) * (k ? .8 ** k : 1) * (q.last ? 1.1 : .9));
    const idle = (q.lead ? q.street === 3 ? .7 : 1 : 0) * (S.air[k] || 0) || (q.last || q.street > 1 ? S.stab * (k ? .35 ** k : 1) : 0); if (f.z < from) p = Math.max(p, lean(clamp(idle * (1 + .8 * (q.prey || 0)), 0, .95), bold) * (q.street === 3 && f.z > .45 ? .35 : 1)); // a middling hand rather sees the end for free
    p = clamp(p, 0, .97); return [0, 1 - p, p];
  }
  const e = chance(q, f, S), need = q.call / (q.pot + q.call) * S.need / glue, stay = q.done && q.call >= q.stack * .98 ? rise(e - need, S.blur) : rise(e - need - .01 * (3 - q.street), S.blur);
  let up = f.t >= S.up[0] - .1 ? clamp((f.t - S.up[0]) / .12 + .5, 0, 1) * lean(S.up[1], sly) : 0; if (D && f.e > .5 && q.agg < 2) up = Math.max(up, lean(S.up[2], bold) * (k ? .6 : 1)); if (q.agg > 2) up *= f.t > .8 ? 1 : .3;
  up = Math.min(up, .95); return [Math.min(1 - up, 1 - stay), Math.max(0, stay - up), up];
}
const odds = (style, q, f) => q.street ? post(style, q, f) : pre(style, q, f);

/* ---------- a move ---------- */
const ids = L => L.map(c => ID[c]), hand = s => O.read, cache = new WeakMap();
// what the cards of a seat are worth on the board as it was on a street
function worth(T, i, street) { const s = T.seats[i], b = T.board.slice(0, (street || T.street) + 2); let m = cache.get(s.cards); if (!m) cache.set(s.cards, m = {}); return m[b.length] || (m[b.length] = O.read(O.look(ids(b)), ...ids(s.cards))); }
const place = s => { let m = cache.get(s.cards); if (!m) cache.set(s.cards, m = {}); return m.x == null ? m.x = O.start(ids(s.cards)) : m.x; };
// n: how many people got cards, by: what kind of player made the last bet on this street, nothing if it was you
function facts(T, i, k) {
  const s = k == null ? T.street : T.log[k].s; if (!s) return { street: 0, ...B.askPre(T, i, k) }; let j = (k == null ? T.log.length : k) - 1; while (j >= 0 && T.log[j].s === s && T.log[j].a !== "bet" && T.log[j].a !== "raise") j--;
  const of = j >= 0 && T.log[j].s === s && T.log[j].i !== i ? T.seats[T.log[j].i] : null; return { ...B.askPost(T, i, k), n: T.seats.reduce((a, x) => a + (x.pos ? 1 : 0), 0), by: of && !of.you ? kind(of) : "" };
}
function decide(T, i, rng) {
  const s = T.seats[i], L = Tb.legal(T), style = kind(s), r = rng || (() => Tb.rand(T)), q = facts(T, i), p = odds(style, q, T.street ? worth(T, i) : place(s)), x = r(), big = s.own ? s.own.big : 1; let to = 0;
  if (x < p[0] && !L.check) return { a: "fold" }; if (x < p[0] + p[1] || !L.raise) return { a: L.check ? "check" : "call" };
  if (!T.street) to = !q.raises ? T.bb * ([2.5, 3, 3.5, 3.5][Math.floor(r() * 4)] + (big > 1 ? .5 : 0)) + q.limp * T.bb : L.max;
  else if (!q.call) to = Tb.pot(T) * clamp(POST[style].size[Math.floor(r() * 3)] * big * (.94 + .12 * r()), .25, 1); else to = T.bet + (L.max - T.bet) * (r() < .7 ? 1 : .6);
  const all = s.in + s.stack; if (to > all * .72 && L.max >= all) to = all; return { a: "raise", to: Tb.fit(T, Math.max(L.min, B.nice(to, T))) };
}

/* ---------- what the table remembers ---------- */
// the same marks as in bots.js: B shown a bet with nothing, D with a draw or little, V with a good hand, W took the pot unseen, F gave up, K did not
function remember(T, i, seen, mark) {
  const s = T.seats[i], mine = T.log.filter(e => e.i === i && e.s), bets = mine.filter(e => e.a === "bet" || e.a === "raise"), faced = mine.filter(e => e.call > 0); if (faced.length) mark(faced.some(e => e.a === "fold") ? "F" : "K");
  if (bets.length && seen) { const e = bets[bets.length - 1], f = worth(T, i, e.s); if (f.z < .45 || e.s === 3 && f.z < .6) mark(f.top >= .28 && e.s < 3 ? "D" : "B"); else if (f.z > .75) mark("V"); } else if (bets.length && !T.result.show && T.result.pots.some(p => p.win.includes(i))) mark("W");
}

// a bet or a raise after the flop with nothing made yet: 1 with nothing at all, 2 with a big draw, 0 when there is something behind it
function bluffed(T, e) { if (!T.seats[e.i] || !e.s || e.a !== "bet" && e.a !== "raise" || T.seats[e.i].cards.length !== 4) return 0; const f = worth(T, e.i, e.s); return f.z >= (e.s === 3 ? .55 : .5) || f.now > .7 ? 0 : draw({ street: e.s }, f) ? 2 : 1; }
/* How often each kind enters a pot and raises before the flop, and the share of its bets and raises after the flop that are bluffs. Measured over 24,000 hands (tools/test-omaha.js play) */
const TYPICAL = { rock: [.17, .03], tag: [.25, .15], lag: [.43, .26], station: [.59, .01] }, BLUFFS = { rock: .05, tag: .15, lag: .22, station: .11 };

// how to play against them, where it is not the same as with 2 cards
const TIP = { lag: "Call their bets with two pair or better and with big draws, and let them do the betting.", station: "Bet good hands for more and stop bluffing. When they raise, believe it: mostly it is one of the best hands there can be." };

const OmahaBots = { against, TIP, TYPICAL, BLUFFS, bluffed, PRE, POST, pre, post, odds, chance, draw, worth, place, facts, decide, remember, kind };
if (node) module.exports = OmahaBots; else root.OmahaBots = OmahaBots;
})(typeof window !== "undefined" ? window : globalThis);
