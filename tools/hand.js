/* From a short description of a hand to a record that Table.replay can play back, and all its facts as text.
   { btn, names, styles, stacks, blinds: [1, 2, 0], cards: { seat: "AhKd" }, board: "...", moves: "3f 0r5 1f 2c / 2k 0b4 2c", hero } */
const path = require("path"), S = path.join(__dirname, "../site/js"), P = require(S + "/poker.js"), T = require(S + "/table.js"), Co = require(S + "/coach.js");
const CODE = { f: "fold", k: "check", c: "call", b: "raise", r: "raise" };
function make(h) {
  const n = h.names.length, stacks = Array.isArray(h.stacks) ? h.stacks : h.names.map(() => h.stacks || 200), styles = h.styles || h.names.map(() => ""), bl = h.blinds || [1, 2, 0], hero = h.hero || 0;
  const cards = h.names.map((_, i) => T.pairs((h.cards || {})[i] || "")), board = T.pairs(h.board), used = new Set([...cards.flat(), ...board]), spare = P.fullDeck().filter(c => !used.has(c));
  if (used.size !== cards.flat().length + board.length) throw new Error("a card is used twice");
  const t = T.create({ kind: "cash", unit: h.unit || 1, sb: bl[0], bb: bl[1], stack: 0, btn: h.btn, seed: 1, seats: h.names.map((name, i) => ({ name, style: styles[i], you: i === hero, stack: stacks[i] })) }); t.ante = bl[2]; t.kind = h.kind || "cash";
  const kind = t.kind; t.kind = "cash"; T.deal(t, { btn: h.btn, cards: cards.map(c => c.length ? c : [spare.pop(), spare.pop()]), run: [...board, ...spare].slice(0, 5) }); t.kind = kind; if (kind === "sng") t.unit = h.unit || 25;
  const a = []; for (const m of h.moves.split(/[\s/]+/).filter(Boolean)) {
    while (t.todo === "street") T.step(t); const x = m.match(/^(\d)([fkcbr])(\d*)$/); if (!x) throw new Error("move " + m); const i = +x[1]; if (t.turn !== i) throw new Error(`${m}: it is the turn of ${t.turn < 0 ? "nobody" : t.turn + " " + h.names[t.turn]}`);
    const L = T.legal(t); if (x[2] === "k" && !L.check || x[2] === "c" && L.check) throw new Error(`${m}: not possible, to call ${L.call}`); const e = T.act(t, CODE[x[2]], x[3] ? +x[3] : undefined); if (x[3] && e.to !== +x[3]) throw new Error(`${m}: became ${e.to}`);
    a.push([i, { fold: "f", check: "k", call: "c", bet: "b", raise: "r" }[e.a], e.to]);
  }
  while (t.todo) T.step(t); if (!t.over) throw new Error("the hand is not over, turn " + t.turn + " " + h.names[t.turn]);
  const seen = t.log.filter(e => e.a === "deal").flatMap(e => e.cards);
  const r = { v: 1, k: kind, bl, u: t.unit, b: h.btn, y: hero, n: h.names, t: styles, s: stacks, c: cards.map(c => c.join("")), m: seen.join(""), a, w: t.result.net }; if (!T.checkRecord(r)) throw new Error("the record does not play back"); return r;
}
// every state of the hand with what the hero can count there
function facts(r) {
  const out = []; for (let k = 0; k <= r.a.length + 1; k++) {
    const t = T.replay(r, k), y = r.y, me = t.seats[y], c = me.cards, turn = t.turn, L = turn >= 0 ? T.legal(t) : null, last = k && k <= r.a.length ? r.a[k - 1] : null; let s = `${String(k).padStart(2)} ${["pre", "flop", "turn", "river"][t.street]} ${t.board.join(" ")} | pot ${T.pot(t)}${last ? ` | ${r.n[last[0]]} ${last[1]}${last[2] || ""}` : ""}`;
    if (turn >= 0) s += ` -> ${r.n[turn]} (${t.seats[turn].pos}) to act, call ${L.call}${L.call ? ` = ${(100 * L.call / (T.pot(t) + L.call)).toFixed(1)}%` : ""}`; if (t.over) s += " | over, net " + r.w.join(" ");
    if (turn === y) { const g = Co.advise(t, y, true), show = o => o ? `${o.grade}${o.to ? " " + o.to : ""}` : "-"; s += `\n      ${t.board.length ? Co.describe(c, t.board) : P.codeWords(P.codeOf(c))} | coach: ${g.best.a}${g.best.to ? " " + g.best.to : ""} | fold ${JSON.stringify(g.fold && g.fold.grade || g.fold)} call ${JSON.stringify(g.call && g.call.grade || g.call)} | ${g.why || g.best.why || ""}`; }
    const mv = r.a[k]; if (mv && mv[0] === y) { const g = Co.grade(t, y, { f: 'fold', k: 'check', c: 'call', b: 'raise', r: 'raise' }[mv[1]], mv[2], true); s += `\n      YOU ${mv[1]}${mv[2] || ''}: ${g.grade}`; }
    out.push(s);
  } return out;
}
module.exports = { make, facts, P, T, Co };
if (require.main === module) { const h = JSON.parse(process.argv[2]), r = make(h); console.log(JSON.stringify(r)); console.log(facts(r).join("\n")); }
