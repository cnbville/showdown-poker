/* What is each table worth at an evening where you may look around first (look at a question, places.js)? Somebody who decides like the coach plays it many times, always with other strangers. The average belongs into pays, rounded to 5.
     node tools/tables.js                 every place with such a question, 240 evenings for each table
     node tools/tables.js studio 600      one place, 600 evenings: about 6 chips more or less
   Where a bus comes at the end of every hour (bus in nights.js) it counts what each hour is worth to somebody who stays to the end, without the fee.
   It says so when a number in the texts is more than 15 chips away, or when another table than the one in the texts is the best. */
const os = require("os"), fs = require("fs"), path = require("path"), { spawn } = require("child_process"), js = f => require("../site/js/" + f), P = js("poker.js"), C = js("career.js"), Pl = js("places.js"), { evening } = require("./places.js");
fs.readdirSync(path.join(__dirname, "../site/tales")).forEach(f => require("../site/tales/" + f));
const A = process.argv.slice(2), WITH = Pl.LIST.filter(p => p.parts.some(n => n.c && n.c.look));
if (A[0] === "part") {
  const [, id, k, o, n, seed] = A, p = Pl.BOOK[id], r = P.seeded(+seed); let sum = 0, sq = 0;
  for (let i = 0; i < +n; i++) { const R = C.fresh(Math.floor(r() * 1e9)); R.sc = 3; Pl.start(R, id); Object.assign(R.pl[id], { k: +k, purse: 5000, ch: [+k, +o] }); const { S } = evening(R, id, 1, r, true); sum += S.net; sq += S.net * S.net; }
  console.log(JSON.stringify([+n, sum, sq])); return;
}
// a place with a bus: one evening after the other, always to the end, and what came of every hour
if (A[0] === "bus") {
  const [, id, k, n, seed] = A, p = Pl.BOOK[id], r = P.seeded(+seed), b = p.parts[+k].rule.bus, L = b.hours.map(() => [0, 0, 0]);
  for (let i = 0; i < +n; i++) { const R = C.fresh(Math.floor(r() * 1e9)); R.sc = 3; Pl.start(R, id); Object.assign(R.pl[id], { k: +k }); let was = null; const put = (X, h) => { const y = X.T.seats[0], now = y.stack - y.bought, x = now - (was == null ? 0 : was) + (h && b.fee ? b.fee : 0); was = now; L[h][0]++; L[h][1] += x; L[h][2] += x * x; };
    evening(R, id, 1, r, true, X => { const h = b.at.indexOf(X.hand); if (h >= 0) put(X, h); else if (X.hand === X.len || !X.T.seats[0].stack) put(X, b.at.filter(a => a < X.hand).length); }); }
  console.log(JSON.stringify(L)); return;
}
const N = +A.find(x => /^\d+$/.test(x)) || 240, jobs = [], res = {}, cpus = +process.env.W || os.cpus().length; let run = 0, bad = 0;
WITH.filter(p => !A[0] || /^\d+$/.test(A[0]) || A[0] === p.id).forEach(p => p.parts.forEach((n, k) => n.c && n.c.look && n.c.o.forEach((_, o) => { for (let s = 0; s < 4; s++) jobs.push([p.id, k, o, Math.ceil(N / 4), 104729 * (s + 1) + 31 * k + o]); })));
const BUS = Pl.LIST.filter(p => p.parts.some(n => n.rule && n.rule.bus) && (!A[0] || /^\d+$/.test(A[0]) || A[0] === p.id)); BUS.forEach(p => p.parts.forEach((n, k) => { if (n.rule && n.rule.bus) for (let s = 0; s < 4; s++) jobs.push(["bus", p.id, k, Math.ceil(N / 4), 104729 * (s + 1) + 31 * k]); }));
(function next() {
  while (run < cpus && jobs.length) { const j = jobs.shift(), c = spawn(process.execPath, [__filename, ...(j[0] === "bus" ? [] : ["part"]), ...j.map(String)], { stdio: ["ignore", "pipe", "inherit"] }); let t = ""; run++; c.stdout.on("data", x => { t += x; }); c.on("close", () => { run--; (res[j.slice(0, 3)] = res[j.slice(0, 3)] || []).push(JSON.parse(t)); next(); }); }
  if (run || jobs.length) return;
  WITH.forEach(p => p.parts.forEach((n, k) => {
    if (!n.c || !n.c.look || !res[[p.id, k, 0]]) return; console.log(`\n${p.name}, ${k + 1} ${n.t}${n.aim && n.aim.k === "seat" ? "   (the task asks for the best table)" : ""}`);
    const L = n.c.o.map((o, i) => { const x = res[[p.id, k, i]].reduce((a, b) => a.map((v, q) => v + b[q])), m = x[1] / x[0], e = Math.sqrt((x[2] / x[0] - m * m) / x[0]), mul = o.mul || n.mul || 1; const off = Math.abs(m - o.pays) > Math.max(15, 2.5 * e); if (off) bad++; console.log(`  ${o.l.padEnd(48)} ${m.toFixed(0).padStart(4)} \u00b1 ${e.toFixed(0).padStart(2)}  x ${mul} = ${(m * mul).toFixed(0).padStart(4)}   in the texts ${o.pays}${off ? "   <- far away" : ""}`); return { m: m * mul, t: o.pays * mul }; });
    if (n.aim && n.aim.k === "seat" && L.reduce((a, x, i) => x.m > L[a].m ? i : a, 0) !== L.reduce((a, x, i) => x.t > L[a].t ? i : a, 0)) { bad++; console.log("  <- another table is the best one"); }
  }));
  BUS.forEach(p => p.parts.forEach((n, k) => { const b = n.rule && n.rule.bus; if (!b) return; console.log(`\n${p.name}, ${k + 1} ${n.t}`); const M = b.hours.map((h, i) => { const x = res[["bus", p.id, k]].map(y => y[i]).reduce((a, c) => a.map((v, q) => v + c[q])), m = x[1] / x[0], e = Math.sqrt((x[2] / x[0] - m * m) / x[0]), off = Math.abs(m - b.pays[i]) > Math.max(10, 2.5 * e); if (off) bad++; console.log(`  ${(h.who || h).join(", ").padEnd(48)} ${m.toFixed(0).padStart(4)} \u00b1 ${e.toFixed(0).padStart(2)}   in the texts ${b.pays[i]}${off ? "   <- far away" : ""}`); return m; });
    const H = require("../site/js/nights.js").homes, best = L => L.indexOf(Math.max(...L)), now = H({ ...b, pays: M }); console.log(`  going home there: ${now.map(x => x.toFixed(0)).join(", ")}   in the texts ${H(b).join(", ")}`); if (best(now) !== best(H(b))) { bad++; console.log("  <- another bus is the right one"); } }));
  console.log(bad ? `\n${bad} numbers do not fit` : "\nall good"); process.exit(bad ? 1 : 0);
})();
