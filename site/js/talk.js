/* The computer players as people: what they say now and then, and how long they think. Both depend only on what everybody at the table can see, never on cards
   that are still closed, so there is nothing to read from them about the hand that is going on (tools/test-bots.js looks for that). */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, Tb = node ? require("./table.js") : root.Table, B = node ? require("./bots.js") : root.Bots, W = node ? require("./words.js") : root.Words;
const LINES = {
  // while the hand goes on, right after a move against a bet or a raise of yours
  again: ["Not this time.", "Not again.", "I have seen enough.", "You can't have them all."], // fed up, and raises back
  look: ["I want to see it.", "Show me.", "I don't believe you."], // fed up, and calls
  curious: ["I have to see this.", "I'm curious.", "Why not.", "I can't fold this.", "You never know."], // somebody who calls a lot
  fight: ["That's too cheap.", "Let's play.", "Let's make it interesting."], // somebody who bets a lot raises back
  hot: ["All of it.", "Let's go."], // upset after a big loss, and all-in
  // when the hand is over
  take: ["Take it.", "It's yours.", "Fine, you win.", "Not worth it.", "You can have this one."], // the last one to give up against you
  more: ["Again?", "You again.", "One day I'll call you."], // the same, and fed up
  caught: ["I knew it.", "Nice try.", "I had a feeling."], // your bluff was called
  beaten: ["Of course you had it.", "I had to see it.", "Well played."], // paid your good hand
  ouch: ["Unbelievable.", "That hurts.", "Not my night."], // lost a big pot and is upset
  got: ["I had nothing.", "Got you."], // you were the last to fold, and it was a bluff
  won: ["Thank you.", "I needed that.", "Finally."] // beat you when the cards were shown
};
// one line of a kind, and never one that was already said this evening. used: those, kept by the table. At a table that never ends the oldest come back after a while
function pick(kind, used, r) { const L = LINES[kind].filter(t => !used.includes(t)); if (!L.length) return ""; const t = L[Math.floor(r() * L.length)]; used.push(t); while (used.length > 40) used.shift(); return t; }
/* Most people have words of their own for it (words.js), and some of them say nothing else. OWN: how often they take those. IDLE: how often somebody tells something after a small hand in which nothing happened,
   small: of at most so many big blinds. MOST: and so often in one evening */
const MINE = { caught: "won", won: "won", beaten: "lost", ouch: "lost" }, OWN = .8, IDLE = .12, SMALL = 12, MOST = 2;
const FED = .3, fed = (T, me) => (B.image(T, me) || {}).fed || 0;

// what seat i says to its own last move, if anything: { i, t, k }, k: how many moves the hand had by then
function move(T, me, used, rng) {
  const r = rng || Math.random, k = T.log.length, e = T.log[k - 1]; if (T.over || !e || e.i < 0 || e.i === me || !e.pot || (W.of(T.seats[e.i]) || {}).only) return null; let by = null; for (let j = k - 2; j >= 0 && !by; j--) if (T.log[j].a === "bet" || T.log[j].a === "raise") by = T.log[j];
  const s = T.seats[e.i], yours = by && by.i === me && by.s === e.s, sick = yours && fed(T, me) >= FED;
  const kind = e.all && s.mood && s.mood.k === "upset" && e.a !== "fold" ? "hot" : sick && e.a === "raise" ? "again" : sick && e.a === "call" ? "look" : yours && e.a === "call" && s.style === "station" && e.call > T.bb ? "curious" : yours && e.a === "raise" && s.style === "lag" ? "fight" : "";
  if (!kind || r() > { hot: .7, again: .75, look: .6, curious: e.s ? .2 : .08, fight: .45 }[kind]) return null; const t = pick(kind, used, r); return t ? { i: e.i, t, k } : null;
}
/* what somebody says when the hand is over: { i, t }. o.moods: who changed after this hand (bots.js, moods), o.open: does the student see everybody's cards now? */
function end(T, me, used, o, rng) {
  const r = rng || Math.random, R = T.result; if (!R || !T.seats[me].pos) return null; const told = (R.told || []).filter(x => x.i === me).map(x => x.k), won = i => R.pots.some(p => !p.back && p.win.includes(i)), others = T.seats.map((s, i) => i).filter(i => i !== me && T.seats[i].pos), last = T.log.filter(e => e.a === "fold").pop();
  const paid = others.filter(i => !T.seats[i].fold && R.net[i] < 0 && T.log.some(e => e.i === i && e.s && e.a === "call")).sort((a, b) => R.net[a] - R.net[b])[0], hurt = ((o.moods || []).find(m => m.k === "upset") || {}).i, bluff = !R.show && last && last.i === me && others.find(won), e = bluff ? T.log.filter(x => x.i === bluff && (x.a === "bet" || x.a === "raise") && x.s).pop() : null;
  const [kind, i, p] = told.includes("B") && others.some(won) && R.show ? ["caught", others.find(won), .8] : hurt != null ? ["ouch", hurt, .8] : told.includes("V") && won(me) && paid != null ? ["beaten", paid, .6] : !R.show && won(me) && last && last.i !== me && last.call ? fed(T, me) >= FED ? ["more", last.i, .7] : ["take", last.i, last.s ? .25 : .1] : o.open && e && B.bluffed(T, e) === 1 ? ["got", bluff, .7] : R.show && !won(me) && !T.seats[me].fold && R.net[me] <= -6 * T.bb ? ["won", others.find(won), .5] : ["", 0, 0];
  if (kind && r() <= p) { const w = W.of(T.seats[i]), own = w && (kind !== "ouch" || won(me)) && MINE[kind], t = own && (w.only || r() < OWN) && W.pick(T.seats[i], own, used, r) || (w && w.only ? "" : pick(kind, used, r)); return t ? { i, t } : null; }
  if (kind && kind !== "take" || r() > IDLE || R.net.some(n => n > SMALL * T.bb) || used.filter(W.told).length >= MOST) return null; const L = others.filter(j => T.seats[j].stack > 0), j = L[Math.floor(r() * L.length)], t = j == null ? "" : W.pick(T.seats[j], "talk", used, r); return t ? { i: j, t } : null;
}
/* How long somebody thinks, in thousandths of a second. A bet that costs a good part of their chips takes longer, some people are quicker than others, and now and then somebody hesitates */
function think(T, rng) {
  const r = rng || Math.random, s = T.seats[T.turn], L = Tb.legal(T), part = Math.min(1, 2 * L.call / Math.max(1, s.stack)), calm = s.own ? .8 + Math.abs(s.own.at) % 5 * .1 : 1;
  const ms = (!T.street ? T.raises || L.call > T.bb ? 620 : 440 : L.call ? 820 : 620) + 1100 * part; return Math.round(ms * calm * (.75 + .6 * r()) + (r() < .08 ? 700 : 0));
}
const Talk = { LINES, move, end, think }; if (node) module.exports = Talk; else root.Talk = Talk;
})(typeof self !== "undefined" ? self : this);
