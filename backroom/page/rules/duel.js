/* Vera, when only the two of you sit at the table. The players of the game are made for up to six people. With two at the table they give up every second hand, and that is no evening.
   So she gets habits of her own here: most hands, answers to your raises, and a mix of the careful and the wild player after the flop. The coach reads the same habits, so what it says about her stays right.
   A player still only ever looks at its own cards. Loaded after bots.js and before talk.js and coach.js; those files stay as they are. */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, P = node ? require("./poker.js") : root.Poker, Tb = node ? require("./table.js") : root.Table, B = node ? require("./bots.js") : root.Bots;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), S = (t, lim, w) => clamp((lim - t) / (w || .1) + .5, 0, 1), old = { post: B.post, pre: B.preOdds };
const odds = (raise, call, free) => { raise = clamp(raise, 0, 1); call = clamp(call, 0, 1 - raise); return free ? [0, 1 - raise, raise] : [1 - raise - call, call, raise]; };
const K = { open: .66, defend: .70, three: .06, post: .6, float: 1 };      // measured with make/duel.js
// before the flop: what she does with a hand, t is its place among all hands from 0 (best) to 1
function pre(style, q, code) {
  const t = B.TOP[code], suited = code[2] === "s", see = q.pimg ? 1 + (q.pimg > 0 ? .30 : .22) * q.pimg : 1;
  if (!q.raises) {
    if (!q.limp && q.call) { // on the button, first to speak
      if (q.eff <= 3) return odds(1, 0); if (q.eff <= 10) return odds(S(t, q.eff <= 5 ? .82 : .64, .12), .25 * S(t, .92, .1));
      const up = .93 * S(t, K.open, .22) + (t > K.open ? .22 * S(t, .94, .08) : 0), in1 = (1 - up) * (.80 * S(t, .90, .12) + .10); return odds(up, in1);
    }
    return odds(q.eff <= 10 ? S(t, .22, .08) : .88 * S(t, .20, .10) + .15, 0, !q.call);
  }
  const jam = q.jam || q.done; // for everything, or nearly
  if (jam) { const price = clamp(q.pot / Math.max(.5, q.call), 1, 8), lim = 1.55 * Math.pow(Math.max(1, q.call), -.68) * Math.pow(price, 1.15) * see * (q.mine ? 1.15 : 1); return odds(0, S(t, Math.min(1.3, lim), .06 + .10 * Math.min(1, lim))); }
  if (q.eff <= 14) return odds(.85 * S(t, .20, .08), .9 * S(t, .42 * see, .12));
  if (q.raises === 1) { const lim = K.defend * Math.pow(2.5 / Math.max(2, q.to), .75) * see; return odds(.80 * S(t, K.three, .05) + (t > .22 && t < .60 ? suited ? .17 : .07 : .03), .97 * S(t, lim, .20)); }
  if (q.raises === 2) { const lim = .38 * Math.pow(9 / Math.max(6, q.to), .7) * see; return odds(.70 * S(t, .030, .03) + (suited && t < .3 ? .06 : 0), .95 * S(t, lim, .12)); }
  return odds(.75 * S(t, .024, .02), .9 * S(t, .065 * see, .04));
}
/* After the flop. Bets of her own: half the careful player, half the wild one. Against a bet: how often she stays with nothing, a draw, a small pair, a good pair or better, a strong hand,
   when the bet is small, normal or big. With one opponent most hands miss the flop, so whoever gives up every time is robbed */
const STAY = [[[.50, .36, .22], [.97, .92, .80], [.95, .87, .70], [1, .98, .94], [1, 1, 1]], [[.32, .20, .11], [.90, .78, .56], [.87, .70, .48], [.99, .95, .85], [1, 1, 1]], [[.17, .09, .05], [.17, .09, .05], [.80, .58, .37], [.97, .89, .72], [1, 1, .99]]];
const UP = [[.07, .22, .05, .20, .62], [.045, .13, .03, .15, .66], [.055, .055, .012, .11, .74]];
function post(style, q, g) {
  const c = g & 7, st = Math.min(2, q.street - 1); if (!q.call) { const a = old.post("tag", q, g), b = old.post("lag", q, g); return a.map((x, i) => x * (1 - K.post) + b[i] * K.post); }
  let stay = STAY[st][c][q.big], up = UP[st][c]; if (c === 0) stay *= (g & 64 ? 1.45 : g & 32 ? 1.15 : .80) * (q.last ? 1.08 : .95) * K.float; if (q.agg > 1) { stay *= [.30, .72, .55, .86, 1][c]; up *= [.25, .45, .3, .4, .95][c]; } if (q.f > 1.5) stay *= [.45, .75, .72, .88, 1][c];
  const doubt = q.img || 0, fed = q.fed || 0, soft = [1, .35, .8, .4, 0][c]; stay *= 1 + .75 * doubt * soft; stay *= 1 + .8 * fed * [1.2, .3, .8, .3, 0][c]; up *= 1 + 1.1 * fed; stay = clamp(stay, 0, 1);
  const few = q.call / Math.max(1, q.pot); if (few < .16 && (q.done || q.call >= q.stack)) stay = Math.max(stay, st === 2 ? .55 : .85); if (q.agg > 1 && q.call >= q.stack && few < .45) stay = Math.max(stay, [.10, .8, .7, .95, 1][c]);
  up = q.done ? 0 : clamp(Math.min(up, stay), 0, 1); return [1 - stay, stay - up, up];
}
const SIZE = B.SIZE.tag.map((x, c) => x.map((y, z) => (y + B.SIZE.lag[c][z]) / 2)); for (const k of B.KINDS) B.SIZE[k] = SIZE;
B.preOdds = pre; B.post = post; B.two = true;
// the same way to a move as in bots.js, with these habits
B.decide = function (T, i, rng) {
  if (T.seats[i].mind && T.street) return (node ? require("./mind.js") : root.Mind).decide(T, i, rng || (() => Tb.rand(T)));
  const s = T.seats[i], L = Tb.legal(T), r = rng || (() => Tb.rand(T)), bb = T.bb, pot = Tb.pot(T), some = () => .9 + .3 * r(), left = s.in + s.stack; let p, to = 0;
  if (!T.street) {
    const q = B.askPre(T, i); p = pre("", q, P.codeOf(s.cards)); if (!q.raises) to = q.eff <= 10 ? L.max : ([2, 2.5, 2.5, 3, 3][Math.floor(r() * 5)] + (q.limp ? 1 : 0)) * bb; else if (q.raises === 1) to = q.eff <= 14 ? L.max : T.bet * (q.last ? 3 : 3.6) * some(); else to = T.bet * 2.3 * some(); if (to > left * .45) to = L.max;
  } else {
    const q = B.askPost(T, i), g = B.group(Tb.ID[s.cards[0]], Tb.ID[s.cards[1]], B.boardInfo(T.board.map(c => Tb.ID[c]))), z = SIZE[g & 7]; p = post("", q, g);
    if (!q.call) { const x = r(), f = x < z[0] ? .3 + r() * .1 : x < z[0] + z[1] ? .5 + r() * .25 : .85 + r() * .3; to = pot * f; } else to = T.bet + (pot + q.call) * .78 * some(); if (to > left * .6) to = L.max;
  }
  const x = r(); if (x < p[0] && !L.check) return { a: "fold" }; if (x >= p[0] + p[1] && L.raise) return { a: "raise", to: Tb.fit(T, Math.max(L.min, B.nice(to, T))) }; return { a: L.check ? "check" : "call" };
};
if (node) module.exports = { K };
})(typeof self !== "undefined" ? self : this);
