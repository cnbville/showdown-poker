/* What is each table worth at an evening where you may look around first (look at a question, places.js)? Somebody who decides like the coach plays it many times, always with other strangers. The average belongs into pays, rounded to 5.
     node tools/tables.js                 every place with such a question, 240 evenings for each table
     node tools/tables.js studio 600      one place, 600 evenings: about 6 chips more or less
   It says so when a number in the texts is more than 15 chips away, or when another table than the one in the texts is the best. */
const os = require("os"), fs = require("fs"), path = require("path"), { spawn } = require("child_process"), js = f => require("../site/js/" + f), P = js("poker.js"), C = js("career.js"), Pl = js("places.js"), { evening } = require("./places.js");
fs.readdirSync(path.join(__dirname, "../site/tales")).forEach(f => require("../site/tales/" + f));
const A = process.argv.slice(2), WITH = Pl.LIST.filter(p => p.parts.some(n => n.c && n.c.look));
if (A[0] === "part") {
  const [, id, k, o, n, seed] = A, p = Pl.BOOK[id], r = P.seeded(+seed); let sum = 0, sq = 0;
  for (let i = 0; i < +n; i++) { const R = C.fresh(Math.floor(r() * 1e9)); R.sc = 3; Pl.start(R, id); Object.assign(R.pl[id], { k: +k, purse: 5000, ch: [+k, +o] }); const { S } = evening(R, id, 1, r, true); sum += S.net; sq += S.net * S.net; }
  console.log(JSON.stringify([+n, sum, sq])); return;
}
const N = +A.find(x => /^\d+$/.test(x)) || 240, jobs = [], res = {}, cpus = +process.env.W || os.cpus().length; let run = 0, bad = 0;
WITH.filter(p => !A[0] || /^\d+$/.test(A[0]) || A[0] === p.id).forEach(p => p.parts.forEach((n, k) => n.c && n.c.look && n.c.o.forEach((_, o) => { for (let s = 0; s < 4; s++) jobs.push([p.id, k, o, Math.ceil(N / 4), 104729 * (s + 1) + 31 * k + o]); })));
(function next() {
  while (run < cpus && jobs.length) { const j = jobs.shift(), c = spawn(process.execPath, [__filename, "part", ...j.map(String)], { stdio: ["ignore", "pipe", "inherit"] }); let t = ""; run++; c.stdout.on("data", x => { t += x; }); c.on("close", () => { run--; (res[j.slice(0, 3)] = res[j.slice(0, 3)] || []).push(JSON.parse(t)); next(); }); }
  if (run || jobs.length) return;
  WITH.forEach(p => p.parts.forEach((n, k) => {
    if (!n.c || !n.c.look || !res[[p.id, k, 0]]) return; console.log(`\n${p.name}, ${k + 1} ${n.t}${n.aim && n.aim.k === "seat" ? "   (the task asks for the best table)" : ""}`);
    const L = n.c.o.map((o, i) => { const x = res[[p.id, k, i]].reduce((a, b) => a.map((v, q) => v + b[q])), m = x[1] / x[0], e = Math.sqrt((x[2] / x[0] - m * m) / x[0]), mul = o.mul || n.mul || 1; const off = Math.abs(m - o.pays) > Math.max(15, 2.5 * e); if (off) bad++; console.log(`  ${o.l.padEnd(48)} ${m.toFixed(0).padStart(4)} \u00b1 ${e.toFixed(0).padStart(2)}  x ${mul} = ${(m * mul).toFixed(0).padStart(4)}   in the texts ${o.pays}${off ? "   <- far away" : ""}`); return { m: m * mul, t: o.pays * mul }; });
    if (n.aim && n.aim.k === "seat" && L.reduce((a, x, i) => x.m > L[a].m ? i : a, 0) !== L.reduce((a, x, i) => x.t > L[a].t ? i : a, 0)) { bad++; console.log("  <- another table is the best one"); }
  }));
  console.log(bad ? `\n${bad} numbers do not fit` : "\nall good"); process.exit(bad ? 1 : 0);
})();
