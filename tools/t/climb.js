// node tools/t/climb.js <site folder> [years] [phone] [pictures]: plays whole years of The climb. Random answers, then only the best ones, then one year with real hands at the table.
const { chromium } = require("playwright"), fs = require("fs"); const [dir, years = 24, ...o] = process.argv.slice(2), phone = o.includes("phone"), out = o.find(x => x !== "phone");
(async () => {
  const site = await require("../serve.js")(dir), b = await chromium.launch(), c = await b.newContext({ viewport: phone ? { width: 390, height: 780 } : { width: 1280, height: 800 }, ...(phone ? { isMobile: true, hasTouch: true } : {}), reducedMotion: "reduce" }), p = await c.newPage(); let bad = 0; const say = (...m) => { bad++; if (bad < 25) console.log("BAD", ...m); }; p.on("pageerror", e => say("error", e.message));
  await p.clock.install(); await p.goto(site.url + "#climb"); await p.waitForSelector("#cl-main button"); const seen = {}, ends = [], tops = [], lows = [];
  // the five hands of a month, decided at once: score between 40 and 100%
  const year = async (best, skill) => {
    await p.click("#cl-main .st-btn.primary"); let steps = 0;
    for (;;) {
      if (++steps > 90) { say("a year without an end"); return; }
      const st = await p.evaluate(() => { const E = window.Climb.now, t = document.querySelector("#view, main").innerText; return { E: E && JSON.parse(JSON.stringify(E)), saved: JSON.stringify(window.Store.s.climb.run) === JSON.stringify(E), odd: /undefined|NaN|\[object|\$-|null/.test(t), h: (document.querySelector("#cl-main h2") || {}).textContent, table: !!document.querySelector("#table"), wide: document.documentElement.scrollWidth > innerWidth + 1, end: !!document.querySelector(".cl-end .st-reveal") }; });
      if (st.odd) say("odd text", st.h); if (st.wide) say("wider than the screen", st.h); if (st.E && st.E.money < 0) say("less than nothing");
      if (st.end) break; if (!st.saved) say("not saved", st.h);
      if (st.table) { await p.evaluate(q => { const n = 10; window.Climb.played({ net: Math.round((Math.random() * 60 - 28) * 2) / 2, moves: n, n: n * q }); }, skill); continue; }
      if (await p.$("#cl-main [data-i]:not(:disabled)")) {
        seen[st.E.now || "room"] = (seen[st.E.now || "room"] || 0) + 1;
        const k = await p.evaluate(best => { const L = [...document.querySelectorAll("#cl-main [data-i]")]; return best ? -1 : Math.floor(Math.random() * L.length); }, best);
        if (k >= 0) await p.click(`#cl-main [data-i="${k}"]`); else { // the best answer is not marked before the click: try on a copy of the year
          const i = await p.evaluate(() => { const E = window.Climb.now, ev = window.Climb.EVENTS.find(x => x.id === E.now); if (ev) return ev.ask().options.findIndex(x => x.grade === "best"); const L = [...document.querySelectorAll("#cl-main [data-i]")], n = L.map(x => +(x.innerText.match(/You have (\d+) buy/) || [])[1]); if (n.some(Number.isFinite)) { let at = 0; n.forEach((v, j) => { if (v >= 15) at = j; }); return at; } return 1; }); await p.click(`#cl-main [data-i="${i}"]`); if (!await p.$('#cl-main .feedback .st-pill.good')) say("that should have been the best answer", st.h); }
        // an answer counts once, also when the page is left and opened again
        if (Math.random() < .12) { const m = await p.evaluate(() => JSON.stringify(window.Climb.now)); await p.evaluate(() => { location.hash = "play"; }); await p.waitForSelector(".cl-banner"); await p.evaluate(() => { location.hash = "climb"; }); await p.waitForSelector("#cl-main, #table"); const n = await p.evaluate(() => JSON.stringify(window.Climb.now)); if (n !== "null" && JSON.parse(m).made.length !== JSON.parse(n).made.length) say("answers changed by leaving"); continue; }
      }
      const nx = await p.$("#cl-main [data-next]"); if (!nx) { say("nothing to press", st.h); return; } await nx.click();
    }
    const r = await p.evaluate(() => { const v = s => +s.replace(/[^\d\u2212]/g, "").replace("\u2212", "-") || 0, rows = [...document.querySelectorAll(".ev-rows > div > b")].map(x => v(x.textContent)); return { rows, sum: rows.slice(0, -1).reduce((a, x) => a + x, 0), all: rows[rows.length - 1], c: window.Store.s.climb, money: v(document.querySelector(".cl-end .st-outline").textContent) }; });
    if (Math.abs(r.sum - r.all) > 0) say("rows do not add up", JSON.stringify(r.rows)); if (r.c.run) say("the year is still open"); ends.push(r.money); tops.push(r.c.top); lows.push(r.rows[3]);
  };
  for (let y = 0; y < +years; y++) { const best = y % 3 === 0; await year(best, best ? .95 : .4 + .6 * Math.random()); if (y === 0 && out) { fs.mkdirSync(out, { recursive: true }); await p.screenshot({ path: `${out}/climb-end${phone ? "-phone" : ""}.jpg`, type: "jpeg", quality: 80, fullPage: true }); } await p.evaluate(() => { location.hash = "play"; }); await p.waitForSelector(".cl-banner"); await p.evaluate(() => { location.hash = "climb"; }); await p.waitForSelector("#cl-main .st-btn.primary"); }
  console.log(`${years} years: ends ${ends.join(" ")}`); const miss = await p.evaluate(s => window.Climb.EVENTS.map(e => e.id).filter(x => !s.includes(x)), Object.keys(seen)); console.log("asked:", JSON.stringify(seen), miss.length ? "never: " + miss.join(" ") : "every event came up");
  // two months with real hands
  await p.click("#cl-main .st-btn.primary"); let hands = 0; for (let m = 0; m < 2; m++) {
    await p.click('#cl-main [data-i="0"]'); await p.click("#cl-main [data-next]"); await p.waitForSelector("#table .tbl, #tb-table"); let guard = 0;
    while (await p.$("#table") && ++guard < 400) { const a = await p.$$("#tb-dock [data-act]"); if (a.length) { await a[Math.floor(Math.random() * a.length)].click(); if (Math.random() < .06) { await p.reload(); await p.waitForSelector("#table, #cl-main"); } } else { const n = await p.$('#tb-dock [data-go="next"]'); if (n) { const h = await p.textContent("#tb-head"); if (/of 5/.test(h) && !hands && out) await p.screenshot({ path: `${out}/climb-hand${phone ? "-phone" : ""}.jpg`, type: "jpeg", quality: 80 }); await n.click(); hands++; } else await p.clock.runFor(1200); } }
    if (guard >= 400) say("the hands of a month do not end"); await p.waitForSelector("#cl-main .ev-sum"); await p.click("#cl-main [data-next]"); await p.click('#cl-main [data-i="0"]'); await p.click("#cl-main [data-next]");
  }
  const left = await p.evaluate(() => window.Climb.now); if (left.m !== 2) say("two months should be over", left.m); console.log(`${hands} clicks on the next hand, two months with real hands, ${left.n} decisions counted, now month ${left.m + 1}`);
  console.log(bad ? bad + " problems" : "all good"); await b.close(); site.close && site.close(); process.exit(bad ? 1 : 0);
})();
