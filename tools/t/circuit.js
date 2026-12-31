// The tournaments and the players who change: all of them are open, every one starts as it says, a win is counted and the next one is offered,
// the players are drawn anew, the weekly challenge keeps its fixed players, and a player who changes style is told and changes back.
// node tools/t/circuit.js <site folder>
const { chromium } = require("playwright"), fs = require("fs"), path = require("path"), dir = process.argv[2] || "site";
const P = require(path.resolve(dir, "js/poker.js")), Tb = require(path.resolve(dir, "js/table.js")), B = require(path.resolve(dir, "js/bots.js"));
const state = fs.readFileSync(path.join(__dirname, "../state-real.json"), "utf8"); let bad = 0; const ok = (c, t, x) => { if (!c && bad++ < 30) console.log("BAD ", t, x === undefined ? "" : JSON.stringify(x).slice(0, 600)); };

/* ---------- without a page ---------- */
{ // the line-ups: as many players as asked, all different names, every style known, and over many games both kinds of evening
  const r = P.seeded(11), same = { rock: 0, lag: 0 }; let n = 0;
  for (let g = 0; g < 4000; g++) { const kind = ["home", "mixed", "tough", "wild"][g % 4], L = B.field(kind, 5, r); n++;
    ok(L.length === 5 && new Set(L.map(x => x.name)).size === 5 && L.every(x => B.KINDS.includes(x.style) && x.base === x.style && x.temper >= 0 && x.temper <= 1 && (!x.gear || B.KINDS.includes(x.gear))), "field " + kind, L);
    for (const k in same) if (L.filter(x => x.style === k).length >= 3) same[k]++; }
  ok(same.rock > 40 && same.lag > 40, "some games have three careful or three wild players", same);
  const a = B.lineup("mixed", 5, P.seeded(7)), b = B.lineup("mixed", 5, P.seeded(7)); ok(JSON.stringify(a) === JSON.stringify(b) && a.every(x => !x.base), "the weekly challenge keeps its fixed players", [a, b]);
}
{ // Vera: she answers what she has seen of you, and only from the 10th hand
  const you = n => ({ seen: { n, v: 0, r: 0 } }), at = (n, v, r) => B.counter({ seen: { n, v, r } }, 15);
  ok(B.counter(you(5), 15) === null && at(30, 3, 3)[0] === "lag" && at(30, 20, 10)[0] === "tag" && at(30, 10, 1)[1] === "calls", "Vera answers your style", [at(30, 3, 3), at(30, 20, 10), at(30, 10, 1)]);
  const L = B.field({ w: { tag: 1 }, boss: true }, 5, P.seeded(3)); ok(L[0].name === B.BOSS && L[0].adapt && L.slice(1).every(x => x.name !== B.BOSS && !x.adapt), "Vera sits in the first seat, once", L);
}
{ // moods: a player changes only between hands, is always one of the four styles, and comes back to the one it sat down with
  const r = P.seeded(5), kinds = {}; let hands = 0;
  for (let g = 0; g < 120; g++) { const f = B.field(g % 2 ? "wild" : "tough", 5, r).concat({ name: "You", you: true }), T = Tb.create({ kind: "cash", stack: 200, ko: true, up: 1, seed: g, seats: f });
    T.seats.forEach((s, i) => { if (f[i].base) Object.assign(s, { base: f[i].base, temper: f[i].temper, gear: f[i].gear, mood: null }); });
    for (let h = 0; h < 300 && !T.end; h++) { Tb.deal(T); for (let k = 0; !T.over && k < 400; k++) { if (T.todo) Tb.step(T); else { const m = T.turn === 5 ? { a: Tb.legal(T).check ? "check" : "fold" } : B.decide(T, T.turn, r); Tb.act(T, m.a, m.to); } } hands++;
      const was = T.seats.map(s => s.style), out = B.moods(T, r); out.forEach(m => { kinds[m.k] = (kinds[m.k] || 0) + 1; ok(was[m.i] === m.from && T.seats[m.i].style === m.to && m.from !== m.to, "a change says what it was", m); });
      T.seats.forEach(s => { if (!s.base) return; ok(B.KINDS.includes(s.style), "a style that exists", s); ok(s.mood ? s.mood.left > 0 : s.style === s.base, "without a mood a player is the one who sat down", s); if (s.place) ok(!s.mood, "a player who left has no mood", s); }); } }
  ok(["upset", "calm", "gear", "back"].every(k => kinds[k] > 5), "every kind of change happens", kinds); console.log(`moods: ${hands} hands, ${JSON.stringify(kinds)}`);
}

/* ---------- on the page ---------- */
(async () => {
  const site = await require("../serve.js")(dir), b = await chromium.launch(), errs = [];
  const cx = await b.newContext({ viewport: { width: 1280, height: 860 }, reducedMotion: "reduce" }); await cx.addInitScript(s => { try { if (!localStorage.getItem("showdown-school")) localStorage.setItem("showdown-school", s); localStorage.setItem("showdown-table-set", JSON.stringify({ fast: true, coach: "each" })); } catch (e) {} }, state);
  const p = await cx.newPage(); p.on("pageerror", e => errs.push(e.message)); await p.goto(site.url + "index.html#circuit"); await p.waitForSelector(".cc-stops");
  const levels = () => p.$$eval("section:not(.cc-special) > .cc-stops li", L => L.map(li => ({ won: !!li.querySelector(".st-pill.good"), next: !!li.querySelector(".st-pill.gold"), play: !!li.querySelector("[data-stop]"), text: li.innerText.replace(/\s+/g, " ") })));
  let L = await levels(); const C = await p.evaluate(() => window.Circuit.STOPS.map(s => ({ id: s.id, name: s.name, seats: s.seats, stack: s.stack, per: s.per, prizes: s.prizes, ante: s.ante, bounty: !!s.bounty, mask: !!s.mask, boss: !!s.field.boss })));
  ok(L.length === 12 && L.every(x => x.play && !x.won) && L.filter(x => x.next).length === 1 && L[0].next, "all of them are open, and the first one is offered", L);
  // the card on the Play page leads here
  await p.evaluate(() => { location.hash = "play"; }); await p.waitForSelector(".tablegrid"); ok(await p.$eval('.tablecard[href="#circuit"]', e => /12 to choose from/.test(e.innerText)), "the Tournament card says how many there are");
  ok(await p.$('.tablecard[href="#table-wild"]') !== null, "the Mystery table is on the Play page");
  ok(await p.$eval('.tablecard[href="#table-night"]', e => e.innerText.includes("Tonight: " + window.Circuit.tonight().name)), "Tonight's table says its theme");
  // before each hand the player who shall lose has one chip again: with luck that player wins a few hands, and the evening would take for ever
  const short = lose => { const X = window.Tables.X, [me, other] = X.T.seats, all = me.stack + other.stack; if (X.T.over && !X.done && !me.place && !other.place) { me.stack = lose ? 25 : all - 25; other.stack = all - me.stack; } };
  let lost = false; for (let i = 0; i < C.length; i++) {
    const tag = `tournament ${i + 1} (${C[i].name})`; await p.evaluate(() => { location.hash = "circuit"; }); await p.waitForSelector(".cc-stops"); await p.click(`[data-stop="${i}"]`); await p.waitForSelector("#tb-dock");
    const s = await p.evaluate(() => { const X = window.Tables.X, T = X.T; return { stop: X.stop, name: X.name, n: T.seats.length, stack: T.seats.map(x => x.stack + x.all), dead: T.dead, per: T.per, prizes: T.prizes, ante: T.anteAt, bounty: X.bounty === 0, mask: !!X.mask, boss: T.seats.some(x => x.adapt && x.name === "Vera"), styles: T.seats.slice(1).map(x => x.base), h1: document.querySelector("h1").textContent, hidden: document.querySelector("#tb-side .reads").innerText.includes("Style unknown") }; });
    ok(s.stop === i && s.name === C[i].name && s.h1 === C[i].name && s.n === C[i].seats && s.stack.every(x => x <= C[i].stack) && s.stack.reduce((a, x) => a + x, s.dead) === C[i].stack * C[i].seats && s.per === C[i].per && JSON.stringify(s.prizes) === JSON.stringify(C[i].prizes) && s.styles.every(x => x), tag + " starts as it says", s);
    ok(s.ante === C[i].ante && s.bounty === C[i].bounty && s.mask === C[i].mask && s.hidden === C[i].mask && s.boss === C[i].boss, tag + ": its twists", [s, C[i]]);
    // a sure end: you against one player with one chip left, or the other way round. Then you fold whenever you can, because all-in now and then wins it back
    // away from the table first: there the game goes on, and on a slow computer it would save itself over what is written here
    const lose = i === 2 && !lost; await p.evaluate(() => { location.hash = "you"; }); await p.waitForFunction(() => window.Page.shown === "you"); await p.evaluate(([n, total, lose]) => { const X = JSON.parse(JSON.stringify(window.Tables.X)), T = X.T, all = n * total; T.seats.forEach((s, j) => { s.place = j > 1 ? j + 1 : 0; s.stack = j > 1 ? 0 : j ? lose ? all - 25 : 25 : lose ? 25 : all - 25; s.pos = ""; s.all = s.in = 0; s.mood = null; if (s.base) s.style = s.base; }); T.hand = 30; T.over = true; T.todo = ""; T.turn = -1; T.result = { show: false, res: {}, pots: [], net: T.seats.map(() => 0), out: [] }; X.fin = true; X.done = false; localStorage.setItem("showdown-table", JSON.stringify(X)); }, [C[i].seats, C[i].stack, lose]);
    await p.reload(); await p.evaluate(() => { location.hash = "table-sng"; }); await p.waitForSelector('#tb-dock [data-go="next"]'); await p.click('#tb-dock [data-go="next"]');
    for (let k = 0; k < 600; k++) { const x = await p.evaluate(() => { const X = window.Tables.X, T = X.T; return { mine: T.turn === 0 && !T.over && !T.todo, done: !!X.done && T.over, next: !!document.querySelector('#tb-dock [data-go="next"]') }; }); if (x.done) break; if (x.mine) await p.evaluate(lose => { const c = [...document.querySelectorAll("#tb-dock [data-to]")].pop(), act = a => document.querySelector(`#tb-dock [data-act="${a}"]`); if (c) c.click(); (lose && act("fold") || act("raise") || act("call")).click(); }, lose); else if (x.next) { await p.evaluate(short, lose); await p.click('#tb-dock [data-go="next"]'); } else await p.waitForTimeout(150); }
    await p.click('#tb-dock [data-go="next"]'); await p.waitForSelector(".st-moment");
    const r = await p.evaluate(() => ({ t: document.querySelector(".st-moment").innerText.replace(/\s+/g, " "), up: !!document.querySelector('[data-go="up"]'), c: window.Store.s.circuit, place: window.Tables.X.T.seats[0].place }));
    const won = r.place === 1; ok(won !== lose, tag + ": the sure end", r);
    if (won) { ok(/You win the tournament/i.test(r.t) && r.c.top === Math.min(11, i + 1) && r.c.won[C[i].id] >= 1, tag + ": a win is counted", r); ok(r.up === (i < 11) && (i === 11 || r.t.includes(`The next one: ${C[i + 1].name}`)), tag + ": the report offers the next one", r); }
    else ok(r.c.top === i && !r.up && /In the money|Out of the tournament/i.test(r.t), tag + ": no win, nothing counted", r);
    L = await (async () => { await p.evaluate(() => { location.hash = "circuit"; }); await p.waitForSelector(".cc-stops"); return levels(); })();
    ok(L.filter(x => x.won).length === Object.keys(r.c.won).length && L.every(x => x.play), tag + ": the list shows what is won", L);
    if (lose) { lost = true; i--; } // the same one again, this time to win it
  }
  // Today's special: the tournament of the day, the same all day, and it counts only for the day
  { const sp = await p.evaluate(() => window.Circuit.today()), again = await p.evaluate(() => window.Circuit.today()); ok(JSON.stringify(sp) === JSON.stringify(again) && sp.seats >= 3 && sp.seats <= 6 && sp.prizes.length < sp.seats, "the special is the same all day", sp);
    const top = await p.evaluate(() => window.Store.s.circuit.top); await p.evaluate(() => { location.hash = "circuit"; }); await p.waitForSelector(".cc-special"); ok((await p.$eval(".cc-special", e => e.innerText)).includes(sp.name), "the special is on the page of tournaments");
    await p.click('[data-stop="special"]'); await p.waitForSelector("#tb-dock"); const x = await p.evaluate(() => { const X = window.Tables.X; return { special: X.special, name: X.name, n: X.T.seats.length, stack: X.T.seats[0].from }; });
    ok(x.special && x.name === sp.name && x.n === sp.seats && x.stack === sp.stack, "the special starts as it says", [x, sp]);
    await p.evaluate(() => { location.hash = "you"; }); await p.waitForFunction(() => window.Page.shown === "you"); await p.evaluate(() => { const X = JSON.parse(JSON.stringify(window.Tables.X)), T = X.T, all = T.seats.length * T.start; T.seats.forEach((s, j) => { s.place = j > 1 ? j + 1 : 0; s.stack = j > 1 ? 0 : j ? 25 : all - 25; s.pos = ""; s.all = s.in = 0; }); T.over = true; T.todo = ""; T.turn = -1; T.result = { show: false, res: {}, pots: [], net: T.seats.map(() => 0), out: [] }; X.fin = true; X.done = false; localStorage.setItem("showdown-table", JSON.stringify(X)); });
    await p.reload(); await p.evaluate(() => { location.hash = "table-sng"; }); await p.waitForSelector('#tb-dock [data-go="next"]'); await p.click('#tb-dock [data-go="next"]');
    for (let k = 0; k < 600; k++) { const y = await p.evaluate(() => { const X = window.Tables.X, T = X.T; return { mine: T.turn === 0 && !T.over && !T.todo, done: !!X.done && T.over, next: !!document.querySelector('#tb-dock [data-go="next"]') }; }); if (y.done) break; if (y.mine) await p.evaluate(() => { const c = [...document.querySelectorAll("#tb-dock [data-to]")].pop(); if (c) c.click(); (document.querySelector('#tb-dock [data-act="raise"]') || document.querySelector('#tb-dock [data-act="call"]')).click(); }); else if (y.next) { await p.evaluate(short, false); await p.click('#tb-dock [data-go="next"]'); } else await p.waitForTimeout(150); }
    const c = await p.evaluate(() => window.Store.s.circuit); ok(c.top === top && c.today.day === sp.day && c.today.best >= 1, "the special counts for the day only", c); }
  // a tournament that runs: the page of tournaments offers to play on, and the Play page goes straight back to it
  await p.evaluate(() => { location.hash = "circuit"; }); await p.waitForSelector(".cc-stops"); await p.click('[data-stop="1"]'); await p.waitForSelector("#tb-dock"); await p.evaluate(() => { location.hash = "circuit"; }); await p.waitForSelector(".cc-stops");
  ok(/still running/.test(await p.$eval(".daily.play-top", e => e.innerText)) && await p.$eval('[data-stop="1"]', e => e.textContent) === "Play on", "a running tournament can be played on");
  await p.evaluate(() => { location.hash = "play"; }); await p.waitForSelector(".tablegrid"); ok(await p.$('.tablecard[href="#table-sng"]') !== null, "the card goes back to the running tournament");
  // a tournament saved before there were 12: it goes on, and counts as the first one
  await p.evaluate(() => { const X = JSON.parse(localStorage.getItem("showdown-table")); delete X.stop; delete X.name; delete X.T.prizes; X.T.seats.forEach(s => { delete s.base; delete s.temper; delete s.gear; delete s.mood; }); localStorage.setItem("showdown-table", JSON.stringify(X)); });
  await p.reload(); await p.evaluate(() => { location.hash = "table-sng"; }); await p.waitForSelector("#tb-dock"); ok(await p.evaluate(() => document.querySelector("h1").textContent === "Tournament" && window.Tables.X.T.hand >= 1), "an older tournament goes on");
  ok(!errs.length, "no errors on the page", errs); console.log(bad ? bad + " problems" : "all good"); await b.close(); site.close(); process.exit(bad ? 1 : 0);
})();
