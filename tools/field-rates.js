/* Whole tournaments with many tables (field.js), without a page. How many hands do they take, how often is somebody at a new table, and how far does somebody get who plays like the coach?
     node tools/field-rates.js check                     are all the chips still there, does everybody get exactly one place, is nobody alone at a table? Also: the prize money of many people against the exact way
     node tools/field-rates.js run small 40 1            40 times three tables. The last number: how often the student decides like the coach, 1 always. chips: a coach who does not think of the prizes
     node tools/field-rates.js run middle 40 .6
     node tools/field-rates.js fear middle 40            who folds more shortly before the prizes begin
     node tools/field-rates.js tasks middle 40 .6        how often each task of rungs.js is asked, and how often it is done
     node tools/field-rates.js all small 24 .6           24 students: how many tournaments and hours until each of them has had every task once, two in a part when the first is done early
   Everything runs on all cores of the computer. */
const os = require("os"), { spawn } = require("child_process"), js = f => require("../site/js/" + f), P = js("poker.js"), Tb = js("table.js"), Fi = js("field.js"), Co = js("coach.js"), B = js("bots.js"), Ru = js("rungs.js"), Talk = js("talk.js"), A = process.argv.slice(2);
// seconds: a decision before the flop and after it, a look at a hand that you have folded and at one that you have played. The same as in tools/hours.js, because no program can measure it. How long the others think is measured (talk.js)
const SEC = { before: 4, after: 9, folded: 4, played: 11 };
const sum = a => a.reduce((x, y) => x + y, 0), mean = a => a.length ? sum(a) / a.length : 0;
// one tournament from the start to the place of the student. q: how often like the coach, otherwise like somebody who bets good hands. chips: the prizes do not count
function game(id, seed, q, o) {
  const F = Fi.open(id, seed), r = P.seeded(seed ^ 77), stat = { hands: 0, moved: 0, new: 0, moves: 0, ms: 0, sec: 45 }; let T = Fi.table(F, Fi.mine(F)), N;
  while (!F.P[0].place) {
    const G = []; Tb.deal(T); let n = 0; while (!T.over && n++ < 400) { if (T.todo) { Tb.step(T); continue; } if (T.turn) { stat.sec += T.seats[0].fold ? .3 : Talk.think(T) / 1000; const m = B.decide(T, T.turn); Tb.act(T, m.a, m.to); continue; }
      stat.moves++; stat.sec += T.street ? SEC.after : SEC.before; if (r() < q) { const S = o && o.chips ? { ...T, kind: "cash", rest: undefined } : T, b = Co.advise(S, 0, true).best, a = { a: b.a === "bet" ? "raise" : b.a, to: b.to || 0 }; if (o && o.look) G.push(Co.judge(T, 0, a.a, a.to, true)); Tb.act(T, a.a, a.to); } else { T.seats[0].style = "tag"; const m = B.decide(T, 0); T.seats[0].style = ""; if (o && o.look) G.push(Co.judge(T, 0, m.a, m.to, true)); Tb.act(T, m.a, m.to); } }
    stat.sec += (T.board.length > 2 ? .52 * (T.board.length - 2) : 0) + .42 + (T.seats[0].fold && !T.log.some(e => e.i === 0 && e.s) ? SEC.folded : SEC.played);
    const t0 = Date.now(); N = Fi.round(F, T); stat.ms = Math.max(stat.ms, Date.now() - t0); stat.hands++; stat.moved += N.moved ? 1 : 0; stat.new += N.came.length; if (o && o.check) check(F, T); if (o && o.look) o.look(F, T, N, G); if (!F.P[0].place) T = Fi.next(F, T, N);
  }
  return { F, stat, place: F.P[0].place };
}
let bad = 0; const ok = (x, t, ...more) => { if (!x) { bad++; if (bad < 12) console.log("BAD " + t, ...more.map(m => JSON.stringify(m))); } };
function check(F) {
  ok(sum(F.P.map(p => p.c)) === Fi.total(F), "the chips are all there", sum(F.P.map(p => p.c)), Fi.total(F)); const inn = F.P.map((p, i) => p.place ? -1 : i).filter(i => i >= 0), sit = F.tables.flatMap(t => t.s.filter(i => i >= 0));
  ok(F.left === inn.length || F.left === 1, "so many are left", F.left, inn.length); if (F.left > 1) { ok(sit.length === F.left && new Set(sit).size === F.left && inn.every(i => sit.includes(i)), "everybody who is left has one chair", sit.length, F.left); const c = F.tables.map(Fi.sits); ok(Math.max(...c) - Math.min(...c) < 2, "no table has 2 people fewer than another one", c); ok(F.tables.length === Math.ceil(F.left / 6), "as few tables as possible", c); }
  ok(F.P[0].place || F.tables[Fi.mine(F)].s[0] === 0, "you have the first chair");
}
if (A[0] === "check") {
  const r = P.seeded(5); for (let k = 0; k < 300; k++) { const n = 4 + Math.floor(r() * 3), L = Array.from({ length: n }, () => Math.ceil(r() * 9000)), z = [[50, 30, 20], [65, 35], [100], [32, 22, 15, 11, 8, 7, 5], [40, 30, 20, 10]][k % 5], a = Co.icm(L, z), cut = 1 + Math.floor(r() * (n - 1)); L.slice(0, cut).forEach((_, i) => { const v = Co.share(L.slice(0, cut), L.slice(cut), z, i); ok(Math.abs(v - a[i]) < .12, "the share of the prizes", L, z, i, a[i], v); }); }
  for (const z of Fi.SIZES) for (let k = 0; k < (z.n > 50 ? 2 : z.n > 20 ? 4 : 12); k++) { const { F } = game(z.id, 100 + k, 0, { check: true }); Fi.finish(F); check(F); const pl = F.P.map(p => p.place).sort((a, b) => a - b); ok(pl.every((x, i) => x === i + 1), "everybody has a place of their own", pl); ok(sum(z.prizes) === 100, "the prizes are 100 in all", z.id); ok(new Set(F.P.map((_, i) => Fi.who(F, i).name)).size === z.n, "no name twice"); }
  ok(Fi.mark() === Fi.MARK, "the 180 people are the ones they always were (after a change to the habits in bots.js write them down in field.js)", Fi.mark());
  console.log(bad ? `${bad} BAD` : "all good"); process.exit(bad ? 1 : 0);
}
/* Who is afraid shortly before the prizes begin? The same hands at the same tables twice, once with the fear (field.js, scare) and once without. How often is a raise folded to before the flop, how often is an all-in called, and how often does somebody raise first */
if (A[0] === "fear") {
  const S = [{}, {}], add = (k, key, hit) => { const x = S[k][key] = S[k][key] || [0, 0]; x[0]++; if (hit) x[1]++; }; let hands = 0; const id = A[1] || "middle", most = +A[2] || 40;
  for (let g = 0; g < most; g++) { const F = Fi.open(id, 9000 + g); while (F.left > 2) { if (Fi.stage(F) === "near") F.tables.forEach((t, k) => { hands++; [0, 1].forEach(v => { const T = Fi.table(F, k); if (v) T.seats.forEach(s => { delete s.fear; }); Tb.deal(T); let n = 0; while (!T.over && n++ < 400) { if (T.todo) { Tb.step(T); continue; } const i = T.turn, s = T.seats[i], st = s.style, L = Tb.legal(T), R = T.log.filter(e => !e.s && e.a === "raise"), m = B.decide(T, i); if (!T.street && L.call) { if (!R.length) add(v, "first " + st, m.a === "raise"); else { add(v, "fold " + st, m.a === "fold"); if (R[R.length - 1].all) add(v, "fold to all-in", m.a === "fold"); } } Tb.act(T, m.a, m.to); } }); }); Fi.round(F, null); } }
  console.log(`${hands} hands close to the prizes, ${Fi.size(id).name}. In percent, with the fear and without it`); const keys = [...new Set([...Object.keys(S[0]), ...Object.keys(S[1])])].sort(); for (const k of keys) { const f = v => S[v][k] ? (100 * S[v][k][1] / S[v][k][0]).toFixed(0) : "-"; console.log(`  ${k.padEnd(16)} ${f(0).padStart(3)}  ${f(1).padStart(3)}   (${S[0][k] ? S[0][k][0] : 0})`); }
}
/* The tasks: in every tournament another one of each part. What stands behind a task is how often it was asked and how often it was done */
if (A[0] === "taskpart") {
  const [, id, n, q, k] = A, S = {}, sum = { games: 0, asked: 0, done: 0, parts: {} };
  for (let i = 0; i < +n; i++) {
    const seed = 5000 * (+k + 1) + i, r = P.seeded(seed ^ 5), had = {}; let t = null, part = ""; const over = h => { if (!t) return; Ru.close(t, h); const x = S[t.id] = S[t.id] || [0, 0]; x[0]++; sum.asked++; if (t.ok > 0) { x[1]++; sum.done++; } t = null; };
    const start = F => { const st = Ru.part(F); if (st === part) return; part = st; sum.parts[st] = (sum.parts[st] || 0) + 1; t = Ru.begin(Ru.draw(st, had, r, F.left), F.P[0].c); };
    const F0 = Fi.open(id, seed); start(F0); game(id, seed, +q, { look(F, T, N, G) { const h = Ru.after(F, T, N, G); if (t) Ru.count(t, h); const st = F.P[0].place ? "" : Ru.part(F); if (st !== part) { over(h); if (st) start(F); } } }); sum.games++;
  }
  console.log(JSON.stringify([S, sum])); process.exit(0);
}
if (A[0] === "tasks") {
  const [, id, n, q] = A, cpus = os.cpus().length, S = {}, all = { games: 0, asked: 0, done: 0, parts: {} }; let open = cpus; const t0 = Date.now();
  for (let k = 0; k < cpus; k++) { const c = spawn(process.execPath, [__filename, "taskpart", id, Math.ceil(+n / cpus), q, k], { stdio: ["ignore", "pipe", "inherit"] }); let t = ""; c.stdout.on("data", x => { t += x; }); c.on("close", () => { try { const [a, b] = JSON.parse(t); for (const i in a) { S[i] = S[i] || [0, 0]; S[i][0] += a[i][0]; S[i][1] += a[i][1]; } for (const f of ["games", "asked", "done"]) all[f] += b[f]; for (const p in b.parts) all.parts[p] = (all.parts[p] || 0) + b.parts[p]; } catch (e) { console.log("a part has failed"); } if (--open) return;
    console.log(`${Fi.size(id).name}, ${all.games} times, like the coach ${q}: ${(all.asked / all.games).toFixed(1)} tasks in each, ${(100 * all.done / all.asked).toFixed(0)}% of them done, ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    for (const p of Ru.PARTS) if (all.parts[p.id]) console.log(`  ${p.name} (${all.parts[p.id]}): ${p.list.map(x => `${x.id} ${S[x.id] ? `${S[x.id][1]}/${S[x.id][0]}` : "-"}`).join(", ")}`); }); }
}
if (A[0] === "allpart") {
  const [, id, n, q, k] = A, out = [], every = Ru.parts(id).flatMap(p => p.list).filter(x => !x.min || x.min <= Fi.size(id).prizes.length).length; for (let i = 0; i < +n; i++) { const had = {}, r = P.seeded(700 + 90 * +k + i); let games = 0, sec = 0, got = 0; const ids = new Set();
    while (Object.keys(had).length < every && games < 60) { let t = null, part = "", c = 0; const give = F => { t = Ru.begin(Ru.draw(part, had, r, F.left), F.P[0].c); (had[t.id] = had[t.id] || [0, 0])[0]++; c++; }, start = F => { const st = Ru.part(F); if (st === part) return false; part = st; c = 0; give(F); return true; }, seed = 100000 * (+k + 1) + 1000 * i + games; start(Fi.open(id, seed));
      const g = game(id, seed, +q, { look(F, T, N, G) { const h = Ru.after(F, T, N, G), was = t.ok; Ru.count(t, h); const next = F.P[0].place ? "" : Ru.part(F); if (next !== part) Ru.close(t, h); if (was < 1 && t.ok > 0) ids.add(t.id); if (F.P[0].place) return; if (!start(F) && was < 1 && t.ok > 0 && c < 2) give(F); } }); games++; sec += g.stat.sec; }
    out.push([games, sec / 3600, ids.size, every]); } console.log(JSON.stringify(out)); process.exit(0);
}
if (A[0] === "all") {
  const [, id, n, q] = A, cpus = os.cpus().length, res = []; let open = cpus; for (let k = 0; k < cpus; k++) { const c = spawn(process.execPath, [__filename, "allpart", id, Math.ceil(+n / cpus), q, k], { stdio: ["ignore", "pipe", "inherit"] }); let t = ""; c.stdout.on("data", x => { t += x; }); c.on("close", () => { try { res.push(...JSON.parse(t)); } catch (e) { console.log("a part has failed"); } if (--open) return;
    const g = res.map(x => x[0]).sort((a, b) => a - b); console.log(`${Fi.size(id).name}, ${res.length} students like the coach ${q}: ${mean(g).toFixed(0)} tournaments (${g[0]} to ${g[g.length - 1]}) and ${mean(res.map(x => x[1])).toFixed(1)} hours until every one of the ${res[0][3]} tasks for so many people was there once, ${mean(res.map(x => x[2])).toFixed(0)} of them done by then`); }); }
}
if (A[0] === "part") { const [, id, n, q, k, chips] = A, out = []; for (let i = 0; i < +n; i++) { const g = game(id, 1000 * (+k + 1) + i, +q, { chips: chips === "chips" }), whole = JSON.parse(JSON.stringify(g.stat)); const h0 = g.F.h; if (i < 6) Fi.finish(g.F); out.push({ ...whole, place: g.place, all: i < 6 ? g.F.h : 0, from: h0 }); } console.log(JSON.stringify(out)); process.exit(0); }
if (A[0] === "run") {
  const [, id, n, q, chips] = A, cpus = os.cpus().length, res = [], z = Fi.size(id); let open = cpus; const t0 = Date.now();
  for (let k = 0; k < cpus; k++) { const c = spawn(process.execPath, [__filename, "part", id, Math.ceil(+n / cpus), q, k, chips || ""], { stdio: ["ignore", "pipe", "inherit"] }); let t = ""; c.stdout.on("data", x => { t += x; }); c.on("close", () => { try { res.push(...JSON.parse(t)); } catch (e) { console.log("a part has failed"); } if (--open) return;
    const F = { id }, pts = res.map(x => Fi.points(F, x.place)), se = Math.sqrt(mean(pts.map(x => (x - mean(pts)) ** 2)) / pts.length), all = res.filter(x => x.all).map(x => x.all).sort((a, b) => a - b);
    console.log(`${z.name}, ${res.length} times, like the coach ${q}${chips ? ", without a thought about the prizes" : ""}: points ${mean(pts).toFixed(1)} ± ${se.toFixed(1)} (10 is what everybody gets on average), prizes ${(100 * mean(res.map(x => x.place <= z.prizes.length ? 1 : 0))).toFixed(0)}% (${(100 * z.prizes.length / z.n).toFixed(0)}% on average), won ${(100 * mean(res.map(x => x.place === 1 ? 1 : 0))).toFixed(1)}% (${(100 / z.n).toFixed(1)}%)`);
    console.log(`  hands of the student ${mean(res.map(x => x.hands)).toFixed(0)}, a whole tournament ${all[0]} to ${all[all.length - 1]}, new tables ${mean(res.map(x => x.moved)).toFixed(1)}, new people at the own table ${mean(res.map(x => x.new)).toFixed(1)}, longest wait for the other tables ${Math.max(...res.map(x => x.ms))} ms, minutes ${(mean(res.map(x => x.sec)) / 60).toFixed(0)}${res.some(x => x.place < 3) ? `, and for the first two places ${(mean(res.filter(x => x.place < 3).map(x => x.sec)) / 60).toFixed(0)}` : ""}, ${((Date.now() - t0) / 1000).toFixed(0)}s`); }); }
}
module.exports = { game };
