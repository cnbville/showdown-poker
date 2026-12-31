// node tools/many-hands.js bets|last [hands] : the numbers in the Expert lessons that need very many hands. Four processes play them side by side. By hand, after a change to bots.js or mind.js.
// bets (72000, 5 minutes): what stands behind a bet, a second bet and a raise, for every kind of player at mixed tables. Compares it with the tables in the lessons ("Counted in 72,000 hands")
// last (24000, 3 minutes): what it is worth to act last, for two players who think, with any 2 cards and 3 big blinds each in the middle. The same cards twice, with the seats changed ("about half a big blind")
const { spawn } = require("child_process"), path = require("path"), S = path.join(__dirname, "../site/js/"), [what = "bets", total, seed] = process.argv.slice(2), JOBS = 8;
if (seed) return work(what, +total, +seed); const hands = +total || (what === "bets" ? 72000 : 24000), all = {}; let next = 0, left = JOBS;
const go = () => { if (next >= JOBS) return; const p = spawn(process.execPath, [__filename, what, String(Math.ceil(hands / JOBS)), String(++next * 7919)]); let o = ""; p.stdout.on("data", d => { o += d; }); p.stderr.on("data", d => process.stderr.write(d)); p.on("close", () => { for (const [k, v] of Object.entries(JSON.parse(o))) all[k] = (all[k] || v.map(() => 0)).map((x, i) => x + v[i]); if (--left) go(); else (what === "bets" ? bets : last)(); }); };
for (let i = 0; i < 4; i++) go();

/* ---------- the hands ---------- */
function work(what, N, seed) {
  const Tb = require(S + "table.js"), B = require(S + "bots.js"), P = require(S + "poker.js"), rng = P.seeded(seed), C = {}, make = (kinds, more) => { const T = Tb.create({ kind: "cash", stack: 200, sb: 1, bb: 2, seed: Math.floor(rng() * 4e9), btn: 0, seats: kinds.map((s, i) => ({ name: "p" + i, style: s === "mind" ? "tag" : s })) }); T.seats.forEach((s, i) => { if (kinds[i] === "mind") s.mind = 1; s.sort = kinds[i]; s.stack = 200; }); return T; };
  if (what === "last") {
    const play = (cards, run) => { const T = make(["mind", "mind"]); Tb.deal(T, { cards, run, bomb: 6, btn: 0 }); while (!T.over) { if (T.todo) { Tb.step(T); continue; } const m = B.decide(T, T.turn, rng); Tb.act(T, m.a, m.to); } return T.result.net[0] / 2; };
    let a = 0, q = 0; for (let h = 0; h < N; h++) { const d = P.shuffle(P.fullDeck(), rng), run = d.slice(4, 9), x = (play([[d[0], d[1]], [d[2], d[3]]], run) + play([[d[2], d[3]], [d[0], d[1]]], run)) / 2; a += x; q += x * x; } return process.stdout.write(JSON.stringify({ last: [a, q, N] }));
  }
  // groups of hands: 0 nothing, 1 a draw, 2 a weaker pair, 3 one good pair, 4 two pair or better
  const add = (key, g) => { (C[key] = C[key] || [0, 0, 0, 0, 0])[g]++; }; let T = null;
  for (let h = 0; h < N; h++) {
    if (h % 50 === 0) T = make(P.shuffle(["mind", "mind", "tag", "station", "rock", "lag", "station", "rock", "lag", "tag"], rng).slice(0, 6)); T.seats.forEach(s => { s.stack = 200; }); Tb.deal(T);
    while (!T.over) {
      if (T.todo) { Tb.step(T); continue; } const i = T.turn, st = T.street, pot = Tb.pot(T), n = T.log.length, m = B.decide(T, i, rng), c = T.seats[i].cards, bd = T.board.slice(); Tb.act(T, m.a, m.to); const e = T.log[n]; if (!st || !e || e.a !== "raise" && e.a !== "bet") continue;
      const g = B.group(Tb.ID[c[0]], Tb.ID[c[1]], B.boardInfo(bd.map(x => Tb.ID[x]))) & 7, k = T.seats[i].sort; if (e.a === "raise") add(`raise ${st} ${k}`, g); else { if (e.n / pot >= .6) add(`big ${st} ${k}`, g); if (st > 1 && T.log.slice(0, n).some(x => x.i === i && x.s === st - 1 && x.a === "bet")) add(`second ${st} ${k}`, g); }
    }
  }
  process.stdout.write(JSON.stringify(C));
}

/* ---------- what came out, next to what the lessons say ---------- */
function last() { const [a, q, n] = all.last, m = a / n; console.log(`acting last is worth ${m.toFixed(2)} big blinds in a pot of 6 (give or take ${(1.96 * Math.sqrt((q / n - m * m) / n)).toFixed(2)}, ${n} hands, each twice)`); }
function bets() {
  const KIND = { "Somebody wild": "lag", "Somebody who thinks": "mind", "A steady player": "tag", "Somebody who calls a lot": "station", "Somebody careful": "rock" }, STREET = { "On the flop": 1, "On the turn": 2, "On the last card": 3 };
  const share = (key, from, to) => { const v = all[key] || [0], n = v.reduce((a, b) => a + b, 0); return n ? 100 * v.slice(from, to + 1).reduce((a, b) => a + b, 0) / n : 0; }, tables = [];
  for (const f of ["the-fourth-card", "the-last-card"]) for (const l of require(`../content/${f}.json`).lessons) for (const b of l.blocks) if (b.t === "table" && /72,000 hands/.test(b.caption || "")) tables.push([l.id, b]);
  const GROUP = { "Nothing or a draw": [0, 1], "A weaker pair": [2, 2], "One good pair": [3, 3], "2 pair or better": [4, 4], "Has nothing": [0, 0], "Has 2 pair or better": [4, 4], "One good pair or better": [3, 4] }; let far = 0;
  // every table asks for a kind of move, a street, a player and a group of hands. One of them is in the rows, one in the head
  const ask = (id, row, head) => id === "tc-raised" ? [`raise 2 ${KIND[head]}`, GROUP[row]] : id === "lc-raised" ? [`raise ${STREET[row]} ${KIND[head]}`, [4, 4]] : id === "tc-they-bet-again" ? [`second 2 ${KIND[row]}`, GROUP[head]] : [`big 3 ${KIND[row]}`, GROUP[head]];
  for (const [id, b] of tables) { console.log(`\n${id}: ${b.head[0]}`); for (const r of b.rows) console.log("  " + r[0].padEnd(26) + b.head.slice(1).map((h, k) => { const [key, g] = ask(id, r[0], h), now = share(key, ...g), says = /never/i.test(r[k + 1]) ? 0 : parseInt(r[k + 1]), n = (all[key] || []).reduce((x, y) => x + y, 0), off = Math.abs(now - says) > Math.max(4, 250 * Math.sqrt(now / 100 * (1 - now / 100) / (n || 1))); /* rare moves may be further off */ if (off) far++; return `${h}: ${now.toFixed(1)}, the lesson says ${r[k + 1]}${off ? "  FAR OFF" : ""}`; }).join("   ")); }
  console.log(far ? `\n${far} numbers in the lessons are too far off` : "\nall numbers in the lessons are close"); process.exit(far ? 1 : 0);
}
