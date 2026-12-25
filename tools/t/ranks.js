// The ten hands (site/js/ranks.js): the list that opens beside every page, the mark at the tables, the two exercises: node tools/t/ranks.js site
const { chromium } = require("playwright"), dir = process.argv[2] || "site"; let bad = 0; const ok = (c, t, x) => { if (!c) { bad++; console.log("BAD ", t, x === undefined ? "" : JSON.stringify(x).slice(0, 400)); } };
(async () => {
  const site = await require("../serve.js")(dir), b = await chromium.launch();
  const open = async (hash, width = 1320, height = 900, saved) => {
    const cx = await b.newContext({ viewport: { width, height }, reducedMotion: "reduce" }), p = await cx.newPage(); p.errs = []; p.on("pageerror", e => p.errs.push(e.message)); if (saved) await p.addInitScript(s => { if (!localStorage.getItem("showdown-school")) localStorage.setItem("showdown-school", s); }, JSON.stringify(saved));
    await p.goto(site.url + "index.html#" + hash); await p.waitForSelector("#view h1"); await p.waitForTimeout(150); p.go = async h => { await p.evaluate(x => { location.hash = x; }, h); await p.waitForTimeout(150); };
    p.list = () => p.evaluate(() => { const e = document.querySelector(".ranks-panel"); return !!e && !e.hidden && e.getBoundingClientRect().width > 0; }); p.mine = () => p.evaluate(() => { const L = [...document.querySelectorAll(".ranks-panel li.mine")]; return L.map(x => x.querySelector(".rk-t b").textContent).join(); }); return p; };
  const done = async p => { ok(!p.errs.length, "no errors", p.errs); await p.context().close(); };

  // five cards of every kind, made many times over
  let p = await open("home"); const deals = await p.evaluate(() => { const R = window.Ranks, P = window.Poker, out = [], r = P.seeded(5); for (let i = 0; i < 10; i++) for (let k = 0; k < 1500; k++) { const L = R.deal(i, r), n = R.HANDS[i][3], w = R.why(L), top = L.slice(0, n), rest = L.slice(n); if (new Set(L).size !== 5) out.push(["twice", L]); if (R.place(L) !== i) out.push(["kind", i, L]); if (/undefined|NaN/.test(w)) out.push([w, L]);
      if (n < 5 && i !== 9 && rest.some(c => top.some(t => t[0] === c[0]))) out.push(["the cards that make it are not in front", i, L]); if (i === 9 && L.some(c => P.rv(c) > P.rv(L[0]))) out.push(["highest card", L]); } R.HANDS.forEach((h, i) => { if (R.place(h[2]) !== i) out.push(["example", h]); }); return out.slice(0, 5); }); ok(!deals.length, "every deal is what it says", deals);

  // the list opens from the top of the page, stays when the page changes, and goes with X, with Escape or with the button
  ok(!await p.list(), "closed to begin with"); await p.click(".ranks-btn"); ok(await p.list() && await p.$$eval(".ranks-panel li", x => x.length) === 10, "opens"); ok(await p.getAttribute(".ranks-btn", "aria-expanded") === "true", "says that it is open");
  await p.go("lesson-start-how-you-win"); ok(await p.list(), "stays open on the next page"); const beside = await p.evaluate(() => { const a = document.querySelector(".blocks").getBoundingClientRect(), c = document.querySelector(".ranks-panel").getBoundingClientRect(); return c.left - a.right; }); ok(beside >= 0, "covers nothing of the lesson", beside);
  await p.keyboard.press("Escape"); ok(!await p.list() && await p.evaluate(() => document.activeElement.classList.contains("ranks-btn")), "Escape closes it and goes back to the button"); await p.click(".ranks-btn"); await p.click(".ranks-panel [data-x]"); ok(!await p.list(), "X closes it"); await p.click(".ranks-btn"); await p.click(".ranks-btn"); ok(!await p.list(), "the button closes it as well");
  // the name of a hand in a lesson leads to that hand
  await p.go("lesson-start-hand-rankings"); const name = p.locator(".blocks .held").first(); await name.click(); ok(await p.list() && await p.mine() !== "", "a hand's name opens the list at that hand", await p.mine()); await name.click(); ok(!await p.list(), "and closes it again"); await done(p);

  // the lesson: another example with a tap, then both exercises to the end
  p = await open("lesson-start-ten-hands"); const row = p.locator(".ranks.big [data-k='4']"), was = await row.innerHTML(); await row.click(); ok(await row.innerHTML() !== was && await p.locator(".ranks.big [data-k='4'] .pc").count() === 5, "a tap deals another flush");
  for (const [w, title] of [["name-five", "What is this?"], ["stronger", "Which hand is stronger?"]]) {
    const box = p.locator(".blocks > *", { has: p.locator("h2, h3", { hasText: title }) }).last(); let n = 0; while (await box.locator("[data-c]").count()) { await box.locator("[data-c]").nth(n % 2).click(); ok(await box.locator("[data-c].right").count() === 1, `${w}: one right answer`); const t = await box.locator(".after .note").textContent(); ok(/^(Right|Not quite)\. \S/.test(t) && !/undefined/.test(t), `${w}: says why`, t); await box.locator('[data-go="next"]').click(); if (++n > 20) break; }
    ok(n === 6 && /You got \d of 6\./.test(await box.textContent()), `${w}: six questions and a score`, n); await box.locator('[data-go="again"]').click(); ok(await box.locator("[data-c]").count() > 1, `${w}: another round`); }
  await done(p);

  // at a table the hand of the student is marked, and it follows the cards
  p = await open("table-home"); await p.click(".ranks-btn"); let streets = 0, wrong = [];
  for (let k = 0; k < 400 && streets < 25; k++) {
    const s = await p.evaluate(() => { const P = window.Poker, m = document.querySelector(".mid .made"), names = Object.fromEntries(P.newDeck().map(c => [P.cardName(c), c])), read = q => [...document.querySelectorAll(q)].map(x => names[x.getAttribute("aria-label")]).filter(Boolean), L = [...read(".sp.me .pc"), ...read(".mid .hand .pc")], folded = /folded/.test(m.textContent), li = document.querySelector(".ranks-panel li.mine .rk-t b"); return { L, folded, marked: li ? li.textContent : "", want: folded || L.length < 2 ? "" : L.length < 5 ? P.evaluate(L)[0] ? "One pair" : "High card" : window.Ranks.HANDS[window.Ranks.place(P.best(L).cards)][0] }; });
    if (s.L.length >= 2) { if (s.marked !== s.want) wrong.push(s); streets++; } const b1 = await p.$('[data-act="call"], [data-go="next"]'); if (b1) await b1.click().catch(() => {}); await p.waitForTimeout(40); }
  ok(!wrong.length && streets >= 25, "the mark follows the cards", [streets, wrong[0]]); await p.go("library"); ok(await p.list() && await p.mine() === "", "no mark away from the table", await p.mine()); await done(p);

  // on a phone it covers the page, so a link in it closes it. The tables have their own button there
  p = await open("table-home", 390, 844); ok(!await p.isVisible(".ranks-btn") && await p.isVisible(".tb-ranks"), "a button at the table"); await p.click(".tb-ranks"); ok(await p.list(), "opens on a phone"); await p.click('.ranks-panel a[href="#drill-ranks"]'); await p.waitForTimeout(200); ok(!await p.list() && await p.evaluate(() => location.hash) === "#drill-ranks", "a link in it closes it"); await done(p);
  p = await open("lesson-start-ten-hands", 390, 844); await p.click(".ranks-btn"); const fits = await p.evaluate(() => { const s = document.querySelector(".rk-scroll"); return [document.documentElement.scrollWidth - innerWidth, s.scrollWidth - s.clientWidth]; }); ok(fits[0] <= 0 && fits[1] <= 0, "fits a phone", fits); await done(p);

  // the first lesson came later than the others: who was in the middle of the old beginning is led to it, who passed that is not
  p = await open("home", 1320, 900, { v: 2, last: "start-how-you-win" }); ok(/ten hands/i.test(await p.textContent("h1")), "goes on with the ten hands", await p.textContent("h1")); await done(p);
  console.log(bad ? `${bad} PROBLEMS` : "all good"); await b.close(); site.close(); process.exit(bad ? 1 : 0);
})().catch(e => { console.log("BAD ", e.message); process.exit(1); });
