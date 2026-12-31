/* How hard is each place of the journey (tales/, places.js), and how long does it take? Plays whole places from the first evening to the card, by somebody who goes for what the evenings ask.
     node tools/places.js                  all places, 24 times each, by somebody who decides like the coach 6 times out of 10
     node tools/places.js mill 60 .8       one place, 60 times, 8 times out of 10
   By evening: how often what it asks for is reached, how often the task is done, the hands. Then: how often somebody gets through without going back to the middle, how often the match is won, evenings and coins. The work is shared out over all processors. */
const os = require("os"), fs = require("fs"), path = require("path"), { spawn } = require("child_process"), js = f => require("../site/js/" + f), P = js("poker.js"), Nt = js("nights.js"), C = js("career.js"), Pl = js("places.js"), Rt = require("./career-rates.js"), Nights = require("./nights.js");
fs.readdirSync(path.join(__dirname, "../site/tales")).forEach(f => require("../site/tales/" + f));
const A = process.argv.slice(2), one = A[0] === "one" ? A.slice(1) : null, ID = f => Pl.BOOK[f];
// the question after a hand: right as often as somebody follows the coach
const reply = (X, q, r) => { const z = Pl.question(X); if (z && X.quiz.a < 0 && X.quiz.q === "call") { const all = Pl.BOOK[X.place].parts[X.part].calls[X.quiz.c].o, L = X.quiz.on.map(j => all[j]), up = Nt.had(X.T.seats[0]) - X.T.seats[0].bought, g = L.findIndex(o => o.last ? (o.last < 0) === (up > 0) : o.good); Pl.answer(X, g >= 0 && r() < q ? g : Math.floor(r() * L.length)); } else if (z && X.quiz.a < 0) { const right = r() < q, L = z.o.map((_, k) => k).filter(k => !!z.o[k][1] === right); Pl.answer(X, L.length ? L[Math.floor(r() * L.length)] : 0); } };
// one evening by somebody who follows the coach q times out of 1. plain: and does not go for the task. see(X): after every hand
function evening(R, id, q, r, plain, see) {
  const N = Pl.tonight(R, id), X = Pl.sit(R, id, { chair: N.foes.length > 2 ? Math.max(0, C.chairs(N.foes).indexOf("best")) : 0 }, r); X.reading = true;
  const aim = () => { const a = X.must && !X.must.ok ? X.must : X.aim; return a ? { ...X, aim: a } : X; };
  const Z = Rt.play(X, { q, r, watch: (x, i, a, to) => Pl.watch(X, i, a, to), blind: () => Nt.blind(X), toward: T => { const d = Nights.dark(T, X, q, r) || Nights.known(T, X, q, r); if (d) return d; if (plain || r() > .85) return null; if (X.must && X.must.k === "key" && !X.must.ok && !X.g.length && ((X.rule || {}).deals || {})[X.hand]) return null; // the first move of a written hand is what the evening asks for, so nobody spends it on the coin
      const m = X.must && !X.must.ok && Nights.toward(T, { ...X, aim: X.must }, r); return m || X.aim && Nights.toward(T, { ...X, aim: X.aim }, r); }, given: () => { const put = [X.aim, X.must].find(a => a && a.k === "stop" && a.see); if (put) { if (X.sure && Nt.stops(X)) Pl.stop(X); } else if (Nt.stops(X) && X.T.street > 0 && !X.T.todo && r() < q * .5) { const at = [X.aim, X.must].find(a => a && a.k === "stop").at.includes(X.hand); if (at || r() < .02) Pl.stop(X); } return Pl.given(X, true); }, before: () => Pl.before(X, R, r), ended() { if (see) see(X); Pl.ended(X, R); if (X.aim || X.must) Nights.think(Object.assign(X, {}), r); do reply(X, q, r); while (Pl.more(X)); Nights.crank(X, r); } });
  const S = Pl.leave(X, R, r); return { S, Z, X };
}
// the answer to the question before an evening: any of them, but where the tables can be watched first (look) the best one as often as somebody follows the coach
function choose(R, id, q, r) { const n = Pl.tonight(R, id).n, L = n.c.o.map((_, k) => k).filter(k => Pl.can(R, id, k) > 0), w = k => n.c.o[k].pays * (n.c.o[k].mul || n.mul || 1), x = L[Math.floor(r() * L.length)]; Pl.decide(R, id, n.c.look && r() < q ? L.reduce((a, k) => w(k) > w(a) ? k : a) : x); }
/* A whole place. Gives back what happened, by evening [times played, reached, asked, task done, had a task, hands, decisions, chips], and in the end */
function whole(id, q, r, most) {
  const p = ID(id), R = C.fresh(Math.floor(r() * 1e9)); let i = 0; for (const c of P.fullDeck()) if (i < p.after && (!p.card || c !== p.card[0])) { R.cards[c] = 1; i++; } R.sc = 3; if (p.four) for (const s of "cdhs") R.cards[p.four + s] = 1; if (p.favor) C.person(R, p.favor).s = 2; if (p.of || p.needs) Object.assign(Pl.start(R, p.of || p.needs), { won: 1, over: 1 }); Pl.start(R, id); const s = () => R.pl[id], by = Array.from({ length: p.parts.length + 1 }, () => [0, 0, 0, 0, 0, 0, 0, 0]); let n = 0, tries = 0, wins = 0, back = 0, gate = null, first = -1, low = 9;
  for (; n < (most || 80) && !s().over; ) {
    const g = Pl.gate(R, id); if (g) { if (first < 0) first = g.place || (g.short == null ? 0 : g.short ? 2 : 1); let x; if (g.who) { const good = Pl.clues(R, id).filter(c => c.good).length, L = p.who.filter(x => x !== p.liar && (p.who[4] !== x || p.liar === p.who[4])); do x = Pl.pass(R, id, r() < .25 + good / p.parts.length * .8 ? p.liar : L[Math.floor(r() * L.length)]); while (x && x.wrong && !x.back); } else x = Pl.pass(R, id); if (x && x.back) back++; gate = gate || g; continue; }
    if (Pl.asks(R, id)) choose(R, id, q, r);
    const N = Pl.tonight(R, id), { S, Z, X } = evening(R, id, q, r), y = by[Math.min(N.k, p.parts.length)]; n++; y[0]++; if (S.must != null) { y[2]++; y[1] += S.must; } if (S.aim != null) { y[4]++; y[3] += S.aim; } y[5] += Z.hands; y[6] += Z.n; y[7] += S.net; if (N.match) { tries++; wins += S.win || 0; if (first < 0 && p.shape === "job") first = 1; } if (S.back) back++; if (S.end && first < 0) first = S.place || (p.shape === "job" ? s().purse >= p.need ? 1 : 2 : 0); low = Math.min(low, s().c);
  }
  return { by, n, tries, wins, back, over: s().over, coins: s().c, first, low };
}
module.exports = { evening, whole, choose };
if (require.main !== module) return;
if (one) { const [id, N, q, seed] = one, r = P.seeded(+seed), out = []; for (let i = 0; i < +N; i++) out.push(whole(id, +q, r)); console.log(JSON.stringify(out)); return; }
const what = A.filter(x => /^[a-z]+\d*$/.test(x)), num = A.filter(x => /^[\d.]+$/.test(x)).map(Number), N = num[0] || 24, q = num[1] || .6, jobs = [], res = {}, cpus = os.cpus().length;
Pl.LIST.filter(p => !what.length || what.includes(p.id)).forEach(p => { const parts = Math.max(cpus, Math.ceil(N / 10)); for (let k = 0; k < parts; k++) jobs.push([p.id, Math.ceil(N / parts), q, 7919 * (k + 1) + p.id.length * 31 + Math.round(q * 1000)]); });
let run = 0; (function next() {
  while (run < cpus && jobs.length) { const j = jobs.shift(), c = spawn(process.execPath, [__filename, "one", ...j.map(String)], { stdio: ["ignore", "pipe", "inherit"] }); let t = ""; run++; c.stdout.on("data", x => { t += x; }); c.on("close", () => { run--; try { (res[j[0]] = res[j[0]] || []).push(...JSON.parse(t)); } catch (e) { console.log("failed:", j.join(" "), t.slice(0, 200)); } next(); }); }
  if (run || jobs.length) return;
  Pl.LIST.filter(p => res[p.id]).forEach(p => {
    const L = res[p.id], n = L.length, pc = (a, b) => b ? String(Math.round(a / b * 100)).padStart(3) + "%" : "   \u2013", av = f => (L.reduce((a, x) => a + f(x), 0) / n), sum = (k, j) => L.reduce((a, x) => a + x.by[k][j], 0);
    console.log(`\n${p.name}, ${p.shape}, ${n} times, follows ${q}\n${"".padEnd(38)} needs  task  hands  chips`); [...p.parts, p.match].forEach((e, k) => { const t = sum(k, 0); console.log(`${String(k + 1).padStart(2)} ${e.t.slice(0, 34).padEnd(35)} ${pc(sum(k, 1), sum(k, 2))}  ${pc(sum(k, 3), sum(k, 4))}   ${(sum(k, 5) / Math.max(1, t)).toFixed(0).padStart(3)}  ${(sum(k, 7) / Math.max(1, t)).toFixed(0).padStart(5)}  ${e.aim ? e.aim.k : ""}${e.must ? " / " + e.must.k : ""}`); });
    console.log(`gets the card ${pc(L.filter(x => x.over).length, n)}, without going back ${pc(L.filter(x => x.over && !x.back).length, n)}, matches won ${pc(L.reduce((a, x) => a + x.wins, 0), L.reduce((a, x) => a + x.tries, 0))}, evenings ${av(x => x.n).toFixed(1)}, times back ${av(x => x.back).toFixed(1)}, coins at the end ${av(x => x.coins).toFixed(1)}${p.shape === "season" || p.shape === "cups" ? `, first place in the standings ${pc(L.filter(x => x.first === 1).length, n)}, 2nd ${pc(L.filter(x => x.first === 2).length, n)}, average ${av(x => x.first).toFixed(1)}` : p.shape === "job" ? `, sum reached the first time ${pc(L.filter(x => x.first === 1).length, n)}` : ""}`);
  });
})();
