/* What is playing on worth at the last tables of "The Handshake" (site/js/handshake.js)? Plays each of them to the end many times, with the same people, chips and blinds, and somebody in your chair who does in 8 of 10 cases what the coach says.
     node tools/handshake.js            all tables, 200 times each, shared out over all processors
     node tools/handshake.js 800 11 17  only these tables, 800 times each
   Next to it stands what the chips are worth when everybody plays equally well, and the most that the others would pay. The numbers behind "on" in tales/handshake.js come from here */
const path = require("path"), os = require("os"), { spawn } = require("child_process"), js = f => require("../site/js/" + f), P = js("poker.js"), Tb = js("table.js"), B = js("bots.js"), Co = js("coach.js"), Sc = js("schemes.js"), H = js("handshake.js"), me = 0; require("../site/tales/handshake.js");
const A = process.argv.slice(2), can = n => !["cut", "price"].includes(H.byN(n).kind);
// one game to its end. q: how often you do what the coach says. Gives back your place, the hands until then, and the place of everybody else
function game(n, seed, q, p) {
  const r = P.seeded(seed * 7919 + n * 131 + 3), T = H.sit(n, (seed * 48271 + n * 977) >>> 0, p); let hands = 0, moves = 0;
  while (!T.end && hands < 400) { Tb.deal(T); hands += T.seats[me].place ? 0 : 1; Sc.said(T); while (!T.over) { if (T.todo) { Tb.step(T); Sc.said(T); continue; } const m = T.turn !== me ? B.decide(T, T.turn, r) : (moves++, r() < q ? Co.advise(T, me, true).best : B.decide({ ...T, seats: T.seats.map((x, i) => i ? x : { ...x, style: "station" }) }, me, r)); Tb.act(T, m.a === "check" && T.turn === me ? "call" : m.a, m.to || 0); Sc.said(T); } if (B.moods && !T.end) B.moods(T, r); }
  return { place: T.seats[me].place, hands, moves, all: T.seats.map(s => s.place) };
}
module.exports = { game }; if (require.main === module) {
  if (A[0] === "one") { const [, n, from, to] = A.map(Number); const out = []; for (let k = from; k < to; k++) out.push(game(n, k, .8)); process.stdout.write(JSON.stringify(out)); }
  else {
    const N = +A[0] || 200, L = A.slice(1).map(Number), run = (L.length ? L : H.all().map((t, i) => i + 1)).filter(can), W = os.cpus().length, jobs = run.flatMap(n => Array.from({ length: Math.ceil(N / 50) }, (_, k) => [n, k * 50, Math.min(N, (k + 1) * 50)])), R = {}; let i = 0;
    const work = async () => { while (i < jobs.length) { const j = jobs[i++]; await new Promise(done => { let s = ""; const c = spawn(process.execPath, [__filename, "one", ...j.map(String)]); c.stdout.on("data", d => { s += d; }); c.stderr.on("data", d => process.stderr.write(d)); c.on("close", () => { (R[j[0]] = R[j[0]] || []).push(...JSON.parse(s || "[]")); done(); }); }); } };
    Promise.all(Array.from({ length: W }, work)).then(() => { console.log("table                        worth  most   plays on  give or take  wins  share of chips  hands"); for (const n of run) { const t = H.byN(n), F = H.facts(t), x = R[n].map(g => t.pr[g.place - 1] || 0), m = x.reduce((a, b) => a + b, 0) / x.length, sd = Math.sqrt(x.reduce((a, b) => a + (b - m) ** 2, 0) / x.length / x.length), f = (v, k) => String(Math.round(v)).padStart(k); console.log(`${String(n).padStart(2)} ${t.t.padEnd(25)} ${f(H.worth(t.S, t.pr)[0], 5)} ${f(F.most, 5)}   ${f(m, 5)}     ${f(sd, 5)}        ${f(R[n].filter(g => g.place === 1).length / x.length * 100, 3)}%  ${f(t.S[0] / H.sum(t.S) * 100, 3)}%            ${f(R[n].reduce((a, g) => a + g.hands, 0) / x.length, 3)}`); } });
  }
}
