/* How far does somebody get in every evening of a place? Good for finding the right number for a task: tools/places.js says how often it is reached, this here says what would have been reached.
     node tools/spread.js pinestreet                      40 times each, by somebody who decides like the coach 3, 6 and 8.5 times out of 10
     node tools/spread.js halfway 80 .6 3,4               80 times, 6 times out of 10, only the evenings 3 and 4
     node tools/spread.js pinestreet 40 1 9 plain         somebody who always decides like the coach and does not go for the task: can both be had at the same time?
     node tools/spread.js deepend 40 -1 all plain         somebody who knows the first courses and nothing else (basics.js)
   Every evening is played by itself, from a fresh start. For each player: how often it is reached, and in [ ] how far they got, from bad to good (10, 25, 40, 50, 60, 75 and 90 out of 100). */
const os = require("os"), fs = require("fs"), path = require("path"), { spawn } = require("child_process"), js = f => require("../site/js/" + f), P = js("poker.js"), C = js("career.js"), Nt = js("nights.js"), Pl = js("places.js"), { evening } = require("./places.js");
fs.readdirSync(path.join(__dirname, "../site/tales")).forEach(f => require("../site/tales/" + f));
const A = process.argv.slice(2), part = A[0] === "part" ? +A[1] : -1, [id, n, qs, only, plain] = part < 0 ? [A[0], +A[1] || 40, A[2] || ".3,.6,.85", A[3] || "all", A[4] || ""] : [A[2], +A[3], A[4], A[5], A[6] || ""], p = Pl.BOOK[id];
if (!p) { console.log("which place? " + Pl.LIST.map(x => x.id).join(" ")); process.exit(1); }
const ALL = p.parts.concat(p.match || []), WANT = ALL.map((_, k) => k).filter(k => only === "all" || only.split(",").includes(String(k + 1)));
const both = (X, a) => { if (!a || a.k !== "team") return null; const s = i => Nt.had(X.T.seats[i]) - X.T.seats[i].bought; return s(0) + s(X.ids.indexOf(a.who)); };
if (part >= 0) {
  const r = P.seeded(1000 * (part + 1) + Math.round(qs * 100)), out = [];
  for (let i = 0; i < n; i++) for (const k of WANT) {
    const R = C.fresh(Math.floor(r() * 1e9)); let c = 0; for (const x of P.fullDeck()) if (c < p.after && (!p.card || x !== p.card[0])) { R.cards[x] = 1; c++; } R.sc = 3; if (p.four) for (const s of "cdhs") R.cards[p.four + s] = 1; if (p.favor) C.person(R, p.favor).s = 2; if (p.of || p.needs) Object.assign(Pl.start(R, p.of || p.needs), { won: 1, over: 1 }); Pl.start(R, id); R.pl[id].k = k; if (k === p.parts.length) R.pl[id].live = 1;
    const N = Pl.tonight(R, id); if (Pl.asks(R, id)) { const L = N.n.c.o.map((_, z) => z).filter(z => Pl.can(R, id, z) > 0); Pl.decide(R, id, L[Math.floor(r() * L.length)]); }
    const { S, Z, X } = evening(R, id, +qs, r, !!plain), got = a => a ? a.k === "team" ? both(X, a) : a.q == null ? null : a.q : null; out.push({ k, must: S.must, aim: S.aim, m: got(X.must), a: got(X.aim), clean: X.moves ? X.n / X.moves * 100 : null, wrong: X.wrong, net: S.net, have: X.have, hands: Z.hands });
  }
  console.log(JSON.stringify(out)); return;
}
const Q = qs.split(","), cpus = os.cpus().length, res = [], jobs = Q.flatMap(q => Array.from({ length: cpus }, (_, k) => [k, q])); let run = 0;
(function next() {
  while (run < cpus && jobs.length) { const [k, q] = jobs.shift(), c = spawn(process.execPath, [__filename, "part", k, id, Math.ceil(n / cpus), q, only, plain].map(String), { stdio: ["ignore", "pipe", "inherit"] }); let t = ""; run++; c.stdout.on("data", x => { t += x; }); c.on("close", () => { run--; JSON.parse(t || "[]").forEach(x => res.push({ q, ...x })); next(); }); }
  if (run || jobs.length) return; const bare = a => a ? JSON.stringify({ ...a, t: undefined, r: undefined, x: undefined }).replace(/"/g, "") : "\u2013";
  for (const k of WANT) {
    console.log(`\n${k + 1} ${ALL[k].t}   asks ${bare(ALL[k].must)}   task ${bare(ALL[k].aim)}`);
    for (const q of Q) {
      const L = res.filter(x => x.q === q && x.k === k), of = f => L.map(x => x[f]).filter(x => x != null).sort((a, b) => a - b), line = f => { const V = of(f); return V.length && V[0] !== V[V.length - 1] ? `[${[.1, .25, .4, .5, .6, .75, .9].map(z => Math.round(V[Math.floor(z * V.length)])).join(" ")}]` : ""; }, pc = f => { const V = of(f); return V.length ? String(Math.round(V.reduce((a, b) => a + b, 0) / V.length * 100)).padStart(3) + "%" : "   \u2013"; };
      console.log(`  ${q.padEnd(4)} asks ${pc("must")} ${line("m")}  task ${pc("aim")} ${line("a")}  clean ${line("clean")}  wrong ${line("wrong")}  chips ${line("net")}  at the end ${line("have")}  hands ${(L.reduce((a, x) => a + x.hands, 0) / L.length).toFixed(1)}`);
    }
  }
})();
