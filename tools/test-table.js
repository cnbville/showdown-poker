// Rules of the full table: node tools/test-table.js [hands]
const path = require("path"), P = require("../site/js/poker.js"), T = require("../site/js/table.js"), N = +process.argv[2] || 60000;
let bad = 0; const ok = (name, x, more) => { if (!x) { bad++; if (bad < 30) console.log("FAIL " + name, more == null ? "" : JSON.stringify(more).slice(0, 600)); } };
const r = P.seeded(11), ids = c => c.map(x => T.ID[x]);

// 1. the fast ranking orders hands exactly like the engine the lessons use
{ let n = 0; for (let k = 0; k < 150000; k++) { const d = P.newDeck(r), m = 5 + k % 3, a = d.slice(0, m), b = d.slice(7, 7 + m), x = Math.sign(T.rank(ids(a)) - T.rank(ids(b))), y = Math.sign(P.cmp(P.evaluate(a), P.evaluate(b))); if (x !== y) { n++; ok("rank", false, [a, b, x, y]); } } console.log("ranking compared on 150000 pairs, different: " + n); }

// 2. known situations
const seats = (...st) => st.map((s, i) => ({ name: "P" + i, stack: s })), cards = "AsAd KsKd QsQd JsJd TsTd 9s9d".split(" ").map(x => x.match(/../g)), run = ["2c", "3h", "7c", "8h", "4c"];
const table = (st, o) => T.deal(T.create({ sb: 1, bb: 2, stack: 200, btn: 0, seed: 1, seats: seats(...st), ...o }), { btn: 0, cards, run, ...(o && o.fixed) });
{ const t = table([200, 200, 200, 200, 200, 200]); ok("positions", t.seats.map(s => s.pos).join() === "BTN,SB,BB,UTG,HJ,CO", t.seats.map(s => s.pos)); ok("first to act is UTG", t.turn === 3); const L = T.legal(t); ok("open", L.call === 2 && L.min === 4 && L.max === 200 && L.raise && !L.check, L);
  T.act(t, "raise", 5); ok("min re-raise", T.legal(t).min === 8, T.legal(t)); T.act(t, "raise", 15); ok("step grows", T.legal(t).min === 25); T.act(t, "fold"); T.act(t, "fold"); T.act(t, "fold"); T.act(t, "fold"); ok("back to the opener", t.turn === 3 && T.legal(t).call === 10); T.act(t, "call"); ok("round over", t.turn < 0 && t.todo === "street"); T.step(t); ok("flop", t.board.length === 3 && t.turn === 3 && T.legal(t).check && T.legal(t).min === 2, T.legal(t));
  T.act(t, "check"); T.act(t, "raise", 20); ok("a first bet is called a bet", t.log[t.log.length - 1].a === "bet"); T.act(t, "fold"); T.step(t); ok("winner without showdown", t.over && !t.result.show && t.result.net[4] === 18 && t.result.net[3] === -15 && t.result.pots[1].back && t.result.pots[1].size === 20, t.result); }
{ // everyone folds to the big blind
  const t = table([200, 200, 200]); ok("three seats", t.seats.map(s => s.pos).join() === "BTN,SB,BB" && t.turn === 0); T.act(t, "fold"); T.act(t, "fold"); T.settle(t); ok("walk", t.over && t.result.net.join() === "0,-1,1", t.result.net); }
{ // limps: the big blind may still raise
  const t = table([200, 200, 200]); T.act(t, "call"); T.act(t, "call"); ok("option", t.turn === 2 && T.legal(t).check && T.legal(t).raise && T.legal(t).min === 4); T.act(t, "check"); ok("flop next", t.todo === "street"); T.step(t); ok("small blind first", t.turn === 1); }
{ // heads-up: the button posts the small blind, acts first before the flop and last after it
  const t = table([200, 200]); ok("heads-up blinds", t.seats[0].in === 1 && t.seats[1].in === 2 && t.turn === 0 && t.seats[0].pos === "BTN" && t.seats[1].pos === "BB"); T.act(t, "call"); T.act(t, "check"); T.step(t); ok("big blind first after the flop", t.turn === 1); }
{ // a short all-in does not open the betting again
  const t = table([200, 200, 200, 200, 27, 200]); T.act(t, "raise", 20); T.act(t, "raise", 27); ok("short all-in", t.bet === 27 && t.raises === 1, [t.bet, t.raises]); T.act(t, "call"); T.act(t, "fold"); T.act(t, "fold"); T.act(t, "fold"); ok("the opener may only call", t.turn === 3 && T.legal(t).call === 7 && !T.legal(t).raise, T.legal(t)); }
{ // but a player who has not acted yet may raise over it
  const t = table([200, 200, 200, 200, 27, 200]); T.act(t, "raise", 20); T.act(t, "raise", 27); ok("others may raise", T.legal(t).raise && T.legal(t).min === 45, T.legal(t)); }
{ // side pots: 20, 60 and 200 all-in, best hand is the shortest
  const t = table([20, 60, 200, 200]); ok("four seats", t.seats.map(s => s.pos).join() === "BTN,SB,BB,CO"); T.act(t, "raise", 200); T.act(t, "call"); T.act(t, "call"); T.act(t, "call"); ok("all-in", t.todo === "street" && t.face); T.settle(t);
  const p = t.result.pots; ok("three pots", p.length === 3 && p[0].size === 80 && p[1].size === 120 && p[2].size === 280 && p[0].who.length === 4 && p[1].who.length === 3 && p[2].who.length === 2, p); ok("aces win the main pot, kings the side pot, queens the last", t.result.net.join() === "60,60,80,-200", t.result.net); }
{ // money nobody could call comes back
  const t = table([20, 200]); T.act(t, "raise", 20); T.act(t, "raise", 200); T.settle(t); ok("only 20 at risk", t.result.net.join() === "20,-20" && t.seats[1].stack === 180, [t.result.net, t.seats[1].stack]); }
{ const t = table([20, 200], { fixed: { cards: [["2s", "2d"], ["As", "Ad"]] } }); T.act(t, "call"); T.act(t, "raise", 200); T.act(t, "call"); T.settle(t); ok("the rest of a big all-in is returned", t.result.pots.some(p => p.back && p.size === 180), t.result.pots); }
{ // a split with an odd chip: it goes to the first winner after the button
  const t = table([51, 50, 50], { fixed: { cards: [["As", "Kd"], ["Ah", "Kc"], ["2s", "2h"]], run: ["Qs", "Jd", "Tc", "5h", "6c"] } }); T.act(t, "raise", 5); T.act(t, "call"); T.act(t, "call"); T.step(t); T.act(t, "check"); T.act(t, "check"); T.act(t, "check"); T.step(t); T.act(t, "check"); T.act(t, "check"); T.act(t, "check"); T.step(t); T.act(t, "check"); T.act(t, "check"); T.act(t, "check"); T.settle(t); ok("15 in the middle: the small blind gets the odd chip", t.result.pots[0].win.join() === "1,0" && t.result.net.join() === "2,3,-5", [t.result.pots, t.result.net]); }
{ // big blind too short for the blind: the others still play for the full 2
  const t = table([200, 200, 1]); ok("short blind", t.seats[2].stack === 0 && t.bet === 2 && T.legal(t).call === 2); T.act(t, "call"); T.act(t, "call"); T.settle(t); }
{ // heads-up, the big blind is all-in for less than the small blind put in: nothing to decide
  const t = table([200, 1]); ok("no question when nothing can change", t.turn < 0 && t.todo === "street", [t.turn, t.todo]); T.settle(t); ok("ends", t.over && Math.abs(t.result.net[0]) === 1, t.result.net); }
{ // tournament: levels, antes, places
  const t = T.create({ kind: "sng", stack: 5000, per: 8, seed: 5, btn: 0, seats: seats(5000, 5000, 5000, 5000, 5000, 5000) }); t.hand = 40; T.deal(t); ok("level 6 has an ante", t.bb === 400 && t.ante === 400 && t.dead === 400 && T.pot(t) === 1000, [t.bb, t.ante, t.dead]); }

// 3. random play: chips never appear or vanish, the hand always ends, records replay to the same end
const rnd = P.seeded(77), pick = a => a[Math.floor(rnd() * a.length)]; let acts = 0, shows = 0, sides = 0, rec = 0, minr = 0; const t0 = Date.now();
let t = null; for (let k = 0; k < N; k++) {
  if (!t || t.end || k % 9 === 0 || T.left(t).filter(s => s.stack > 0).length < 2) { const n = 2 + Math.floor(rnd() * 5), sng = rnd() < .5; t = T.create({ kind: sng ? "sng" : "cash", stack: sng ? 5000 : 200, per: 3, seed: Math.floor(rnd() * 1e9), seats: seats(...Array.from({ length: n }, () => sng ? 5000 : 1 + Math.floor(rnd() * (rnd() < .3 ? 30 : 400)))) }); }
  const sum = t.seats.reduce((a, s) => a + s.stack, 0), live0 = t.seats.filter(s => s.stack > 0).length; T.deal(t); let guard = 0; const btn = t.btn; ok("button has cards", t.seats[btn].pos === "BTN");
  while (!t.over) {
    if (guard++ > 300) { ok("ends", false, t); break; } if (t.todo) { T.step(t); continue; }
    const L = T.legal(t), s = t.seats[t.turn]; ok("sum while playing", t.seats.reduce((a, x) => a + x.stack, 0) + T.pot(t) === sum); ok("legal", s && !s.fold && s.stack > 0 && L.call >= 0 && L.call <= s.stack && L.min <= L.max && (!L.raise || L.max > t.bet), L);
    if (L.raise && L.min < L.max && L.min < t.bet + t.step) ok("min raise", false, L);
    const x = rnd(), a = L.check ? (x < .6 ? "check" : "raise") : x < .28 ? "fold" : x < .72 ? "call" : "raise", to = rnd() < .15 ? L.max : L.min + Math.floor(rnd() * rnd() * (L.max - L.min)); const e = T.act(t, a, to); acts++; ok("move is whole", Number.isInteger(e.n) && e.n >= 0 && s.stack >= 0, e); if (t.kind === "sng" && !e.all && e.n % 25) ok("chips of 25", false, e);
  }
  const R = t.result; ok("sum after", t.seats.reduce((a, s) => a + s.stack, 0) === sum, [sum, t.seats.map(s => s.stack)]); ok("net is zero", R.net.reduce((a, b) => a + b, 0) === 0, R.net); if (R.show) { shows++; ok("five shared cards at a showdown", t.board.length === 5); } if (R.pots.filter(p => !p.back).length > 1) sides++;
  if (R.show) for (const p of R.pots) for (const i of p.who) for (const w of p.win) ok("best hand wins", P.cmp(R.res[w].score, R.res[i].score) >= 0);
  if (t.kind === "sng") { const gone = t.seats.filter(s => s.place); ok("places are different", new Set(gone.map(s => s.place)).size === gone.length, gone.map(s => s.place)); ok("broke is out", t.seats.every(s => s.stack > 0 || s.place)); }
  if (k % 7 === 0) { const you = t.seats.findIndex(s => s.pos), x = T.record(t, you), y = T.checkRecord(JSON.parse(JSON.stringify(x))); ok("record is accepted", !!y, x); if (y) { rec++; for (let j = 0; j <= x.a.length + 1; j++) { const v = T.replay(y, j); if (j > x.a.length) { ok("replay ends like the hand", v.over && v.board.join() === t.board.join() && T.pot(v) === T.pot(t), [T.pot(v), T.pot(t)]); ok("same money put in", v.seats.every((s, i) => s.all === t.seats[i].all)); } } } }
}
const sec = (Date.now() - t0) / 1000;
// 4. damaged records are refused, never crash
{ let n = 0, u = T.create({ stack: 200, seed: 9, seats: seats(200, 200, 200) }); T.deal(u); while (!u.over) { if (u.todo) T.step(u); else T.act(u, T.legal(u).check ? "check" : "call"); } const g = T.record(u, 0); for (let k = 0; k < 4000; k++) { const x = JSON.parse(JSON.stringify(g)), key = pick(Object.keys(x)), junk = pick([null, undefined, -1, 1e99, "x", [], {}, NaN, "<b>", [[]], [null], "AsAs", 3.5]); if (rnd() < .5) x[key] = junk; else if (Array.isArray(x[key]) && x[key].length) x[key][Math.floor(rnd() * x[key].length)] = junk; let y; try { y = T.checkRecord(x); } catch (e) { ok("checkRecord throws", false, [key, String(junk), e.message]); } if (y) { try { for (let j = 0; j <= y.a.length + 1; j++) T.replay(y, j); } catch (e) { ok("accepted but broken", false, [key, String(junk), e.message]); } } else n++; } console.log("damaged records refused: " + n + " of 4000"); for (const x of [null, 1, "a", [], {}, { v: 1 }]) ok("junk", T.checkRecord(x) === null); }
console.log(`${N} random hands, ${acts} moves, ${shows} showdowns, ${sides} with side pots, ${rec} records replayed, ${sec.toFixed(1)} s`); console.log(bad ? bad + " problems" : "all good"); process.exit(bad ? 1 : 0);
