// Plays many hands at the practice table without a page and checks the chips, the rules and the coach's answers. Every second hand is from the middle of a match, where the two have different chips.
const path = require("path"), P = require(path.join(__dirname, "../engine/poker.js"));
global.window = { Poker: P, UI: { $: () => null, $$: () => [], esc: x => x, num: x => x, felt: () => "", icon: () => "" }, Store: { s: { play: {} } } };
const Coach = require(path.join(__dirname, "../site/js/coach.js")); let plain = false; window.Coach = Coach; window.Oval = { inWords: (h, b) => Coach.describe(h, b, plain = !plain) }; // before and after the lesson about it, in turns
require(path.join(__dirname, "../site/js/play.js")); const L = window.Play, N = +process.argv[2] || 60000; let bad = 0; const say = m => { if (bad++ < 12) console.log("BAD", m); };
const kinds = {}, grades = {}, texts = new Set(); let maxPot = 0, allin = 0, noBest = 0, noBestEx = new Set();
for (let i = 0; i < N; i++) {
  const r = P.seeded(i + 1), mine = i % 2 ? 1 + Math.floor(P.seeded(5e6 + i)() * 199) : 100, have = { you: mine, opp: 200 - mine }, G0 = L.deal(r, have), used = new Set([...G0.you.cards, ...G0.opp.cards]); let steps = 0, prevStreet = 0;
  while (!L.G.over) {
    const G = L.G, o = L.options(); if (++steps > 12) { say(`hand ${i} does not end`); break; }
    if (!o.length) { say(`hand ${i} has no options`); break; }
    if (G.facing && o.some(x => x[0] === "check")) say(`hand ${i}: check facing a bet`); if (!G.facing && o.some(x => x[0] === "fold")) say(`hand ${i}: fold with nothing to call`);
    if (G.you.in > have.you || G.opp.in > have.opp || G.you.in < 0) say(`hand ${i}: more than a stack in`);
    if (Math.abs(G.pot - (G.you.in + G.opp.in + (G.pos === "SB" ? 0 : 1))) > 1e-9) say(`hand ${i}: pot ${G.pot} vs ${G.you.in}+${G.opp.in}`);
    if (G.street > 0 && !G.facing && G.you.in !== G.opp.in) say(`hand ${i}: uneven chips ${G.you.in}/${G.opp.in} with nothing to call`);
    if (G.facing && Math.abs(G.opp.in - G.you.in - G.facing) > 1e-9) say(`hand ${i}: facing ${G.facing} but ${G.opp.in}-${G.you.in}`);
    let best = 0; for (const [a, label] of o) { const c = L.coach(a); if (!["best", "ok", "mistake"].includes(c.grade)) say("grade " + c.grade); if (c.grade === "best") best++; texts.add(c.why.replace(/\d+/g, "#")); const m = label.match(/(\d+)/); if (m && +m[1] <= 0) say(`hand ${i}: label ${label}`); if (/undefined|NaN|null/.test(c.why + label)) say(`hand ${i}: ${label} ${c.why}`); }
    if (best !== 1) { noBest++; noBestEx.add(`${P.STREET || G.street}:${o.map(x => x[0]).join("/")}`); if (best > 1) say(`hand ${i}: ${best} best moves`); }
    const a = o[Math.floor(r() * o.length)][0], a2 = a === "fold" && r() < .6 ? o[1][0] : a; L.act(a2);
  }
  const G = L.G, R = G.result; kinds[R.kind] = (kinds[R.kind] || 0) + 1; G.grades.forEach(g => grades[g] = (grades[g] || 0) + 1); maxPot = Math.max(maxPot, G.pot); if (G.you.in >= have.you || G.opp.in >= have.opp) allin++;
  const all = [...G.you.cards, ...G.opp.cards, ...G.board]; if (new Set(all).size !== all.length) say(`hand ${i}: a card twice`);
  const oppNet = R.kind === "win" || R.kind === "oppfold" ? -G.opp.in : R.kind === "split" ? Math.ceil(G.pot / 2) - G.opp.in : G.pot - G.opp.in, dead = G.pos === "SB" ? 0 : 1; if (Math.abs(R.net + oppNet - dead) > 1e-9) say(`hand ${i}: ${R.kind} net ${R.net} + ${oppNet} != ${dead}`);
  if (R.you !== have.you + R.net || R.opp !== have.opp + oppNet || R.you < 0 || R.opp < 0 || !Number.isInteger(R.you) || !Number.isInteger(R.opp)) say(`hand ${i}: ${have.you} and ${have.opp} became ${R.you} and ${R.opp} after ${R.net}`);
  if (["win", "lose", "split"].includes(R.kind)) { if (G.board.length !== 5) say(`hand ${i}: showdown with ${G.board.length} cards`); const c = P.cmp(P.evaluate([...G.you.cards, ...G.board]), P.evaluate([...G.opp.cards, ...G.board])); if ((c > 0 ? "win" : c < 0 ? "lose" : "split") !== R.kind) say(`hand ${i}: wrong winner`); if (G.you.in !== G.opp.in) say(`hand ${i}: showdown with uneven chips`); }
  if (/undefined|NaN/.test(R.line + R.kick)) say(`hand ${i}: line ${R.line}`);
}
console.log(N, "hands", JSON.stringify(kinds), JSON.stringify(grades), "biggest pot", maxPot, "all-ins", allin, "no single best move", noBest, [...noBestEx], bad ? bad + " PROBLEMS" : "all good"); if (process.argv[3]) [...texts].sort().forEach(t => console.log("-", t)); process.exit(bad ? 1 : 0);
