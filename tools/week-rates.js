/* How hard is the table by the lake (week.js, lakeTable)? Whoever sits down has 48 hands to get more chips than Raoul.
     node tools/week-rates.js 200 .8        200 evenings of somebody who decides like the coach 8 times out of 10 and listens to what Raoul says
     node tools/week-rates.js 200 .8 deaf   the same by somebody who does not know the habits of the others
     node tools/week-rates.js 200 .8 late   the same by somebody who did not hear what Raoul said in the middle and believes his bets to the end
   seed=5 starts somewhere else, "json" gives one line for adding up runs that were made side by side */
const js = f => require("../site/js/" + f), P = js("poker.js"), Tb = js("table.js"), B = js("bots.js"), Co = js("coach.js"), S = js("schemes.js"), Wk = js("week.js"), me = 0;
const arg = process.argv.slice(2), num = arg.filter(x => /^[\d.]+$/.test(x)).map(Number), [n = 100, q = .8] = num, deaf = arg.includes("deaf"), late = arg.includes("late"), seed = +((arg.find(x => /^seed=/.test(x)) || "seed=1").slice(5));
// a move by somebody who follows the coach in a share q of the decisions and otherwise plays like a beginner (as in career-rates.js)
function move(T, r) { if (r() < q) return Co.advise(T, me, !deaf).best; const s = T.seats[me], was = s.style, x = r(); s.style = x < .6 ? "station" : x < .85 ? "lag" : "rock"; const m = B.decide(T, me, r); s.style = was; return m; }
const R = { n: 0, won: 0, out: 0, him: 0, lead: 0, moves: 0, hands: 0, first: 0 };
for (let k = 0; k < n; k++) {
  const r = P.seeded(seed * 100003 + k * 7919), T = Wk.lakeTable(seed * 1009 + k); let hand = 0; if (deaf) T.seats.forEach(s => { delete s.out; });
  while (hand < Wk.TABLE.len && T.seats[me].stack && T.seats[1].stack) {
    hand++; if (hand === Wk.TABLE.turn + 1) { R.first += Wk.lead(T); Wk.lakeTurn(T); if (late || deaf) delete T.seats[1].out; if (late) S.reveal(T, 1, "scale"); } Tb.deal(T); let g = 0; while (!T.over && g++ < 400) { S.said(T); if (T.todo) { Tb.step(T); continue; } const i = T.turn, m = i === me ? move(T, r) : B.decide(T, i, r); if (i === me) R.moves++; Tb.act(T, m.a === "check" ? "call" : m.a, m.to || 0); } B.moods(T, r);
  }
  R.n++; R.hands += hand; const d = Wk.lead(T); R.lead += d; if (d > 0) R.won++; if (!T.seats[me].stack) R.out++; if (!T.seats[1].stack) R.him++;
}
if (arg.includes("json")) console.log(JSON.stringify(R)); else console.log(`${n} evenings, like the coach ${q * 100}%${deaf ? ", knows nobody's habit" : late ? ", did not hear Raoul" : ""}: more chips than Raoul in ${(R.won / n * 100).toFixed(0)}% (give or take ${(Math.sqrt(R.won / n * (1 - R.won / n) / n) * 100).toFixed(0)}), broke in ${(R.out / n * 100).toFixed(0)}%, Raoul broke in ${(R.him / n * 100).toFixed(0)}%, ahead of him by ${(R.lead / n).toFixed(0)} chips on average, ${(R.first / n).toFixed(0)} when he notices, ${(R.moves / n).toFixed(0)} decisions, ${(R.hands / n).toFixed(1)} hands`);
