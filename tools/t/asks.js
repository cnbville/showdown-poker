/* The questions after a hand, played in a browser: why have you bet (Room 7), how often does a call have to work (Toll), which of 3 hands was it (The Wrong Station).
   It folds until somebody asks. As long as nobody has answered which hand it was, no card of the others is open, neither at the table nor in the review, and the next hand waits.
   node tools/t/asks.js site [id evening] */
const { chromium } = require("playwright"), path = require("path"), fs = require("fs");
const dir = process.argv[2] || "site", only = process.argv[3], shots = process.env.SHOTS, ASKS = [["wrongstation", 0, "lineup"], ["wrongstation", 3, "lineup"], ["mole", 6, "lineup"], ["tollbooth", 0, "odds"], ["roomseven", 0, "why"]].filter(x => !only || x[0] === only && (process.argv[4] == null || +process.argv[4] === x[1]));
let bad = 0, n = 0; const ok = (c, m, x) => { n++; if (!c) { bad++; console.log("FAIL", m, x === undefined ? "" : JSON.stringify(x).slice(0, 400)); } };
(async () => {
  const site = await require("../serve")(dir), b = await chromium.launch(), base = site.url.replace(/\/?$/, "/"); if (shots) fs.mkdirSync(shots, { recursive: true });
  await Promise.all(ASKS.map(async ([id, k, q], at) => {
    const phone = at % 2 === 1, cx = await b.newContext({ viewport: phone ? { width: 390, height: 780 } : { width: 1440, height: 900 }, reducedMotion: "reduce", colorScheme: "dark" }), p = await cx.newPage(), errs = [], w = `${id}, evening ${k + 1}`; p.on("pageerror", e => errs.push(e.message));
    await p.goto(base + "index.html#home"); await p.waitForSelector("h1");
    // 3 tries: an evening can be over before there was a hand that is good for a question
    for (let t = 0, got = 0; t < 3 && !got; t++) {
      if (t) { await p.evaluate(() => { localStorage.removeItem("showdown-table-place"); location.hash = "home"; }); await p.waitForTimeout(80); await p.evaluate(() => localStorage.removeItem("showdown-table-place")); await p.reload(); await p.waitForSelector("h1"); }
      await p.evaluate(([id, k]) => { const P = window.Places, R = window.Career.fresh(7); let n = 0; for (const s of "hdsc") for (const r of "23456789TJQKA") if (n < 20) { R.cards[r + s] = 3; n++; } R.sc = 2; R.d = 9; const s = P.start(R, id); s.k = s.n = s.told = k; s.did = 0; if (P.BOOK[id].parts[k].c) P.decide(R, id, 0); localStorage.setItem("showdown-table-set", JSON.stringify({ coach: "end", fast: true })); window.Street.keep(R); location.hash = "map"; }, [id, k]); await p.waitForTimeout(80); await p.evaluate(id => { location.hash = "place-" + id; }, id);
      await p.waitForSelector("[data-go-in]"); await p.click("[data-go-in]");
      got = await p.evaluate(async q => { const wait = ms => new Promise(r => setTimeout(r, ms)), T0 = Date.now(), dock = x => document.querySelector("#tb-dock " + x); while (Date.now() - T0 < 60000) { if (document.querySelector("[data-quiz]")) return 1; if (/place-|map/.test(location.hash)) return 0;
        const L = q === "lineup" ? ['[data-go="next"]', '[data-act="fold"]', '[data-act="call"]'] : q === "odds" ? ['[data-go="next"]', '[data-act="call"]'] : ['[data-go="next"]', '[data-act="raise"]', '[data-act="call"]'], b = L.map(dock).find(x => x && !x.disabled); if (b) b.click(); await wait(25); } return 0; }, q);
      if (!got && t < 2) continue; ok(got, `${w}: a question comes`); if (!got) break; const see = () => p.evaluate(() => ({ open: [...document.querySelectorAll("#tb-table [data-seat]")].filter(s => +s.dataset.seat && s.querySelector(".card:not(.back), .pc:not(.back)")).length, eye: document.querySelector("#tb-eye").hidden, n: document.querySelectorAll("[data-quiz]").length, text: document.querySelector(".jo-quiz").innerText, side: /Their cards\s*this hand/i.test(document.querySelector("#view").innerText), hash: location.hash }));
      const a = await see(); if (shots) { await p.evaluate(() => document.querySelector(".jo-quiz").scrollIntoView({ block: "center" })); await p.waitForTimeout(250); await p.screenshot({ path: path.join(shots, `${id}-${k + 1}${phone ? "-phone" : ""}.png`) }); }
      ok(a.n >= 3, `${w}: there are 3 answers`, a.n); ok(!/undefined|NaN|\[object|[{}]/.test(a.text), `${w}: the question is filled in`, a.text);
      const show = await p.evaluate(() => !!(window.Tables.own("place").T.result && window.Tables.own("place").T.result.show)); if (q === "lineup") { ok(a.eye && !a.side, `${w}: the cards of the others stay closed until you have answered`, a); if (!show) ok(!a.open, `${w}: no card lies open at the table`, a.open); }
      const h = await p.evaluate(() => window.Tables.own("place").T.hand); await p.click('#tb-dock [data-go="next"]'); await p.waitForTimeout(120); ok(await p.evaluate(() => window.Tables.own("place").T.hand) === h && await p.$("[data-quiz]"), `${w}: first the question, then the next hand`);
      await p.click("[data-quiz]"); await p.waitForTimeout(150); const z = await see(); if (shots) await p.screenshot({ path: path.join(shots, `${id}-${k + 1}${phone ? "-phone" : ""}-answered.png`) }); ok(!z.n && z.text.length > a.text.length * .5, `${w}: an answer comes back`, z.text); if (q === "lineup") ok(!z.eye && z.side, `${w}: now their cards are open`, z);
      const line = await p.evaluate(() => [...document.querySelectorAll(".jo-quiz p .cd")].filter(x => x.getClientRects().length && getComputedStyle(x).display === "block").length); ok(!line, `${w}: a card in a sentence stays in its line`, line);
      await p.click('#tb-dock [data-go="next"]'); await p.waitForTimeout(150); ok(await p.evaluate(() => window.Tables.own("place").T.hand) !== h || !/evening/.test(await p.evaluate(() => location.hash)), `${w}: and on it goes`); console.log(`${w}, try ${t + 1}, hand ${h}: ${a.text.replace(/\s+/g, " ").slice(0, 260)}`); break;
    }
    ok(await p.evaluate(() => 1) && !errs.length, `${w}: no error on the page`, errs); await cx.close();
  }));
  await b.close(); console.log(bad ? `${bad} of ${n} checks failed` : `the questions after a hand: all good, ${n} checks`); process.exit(bad ? 1 : 0);
})();
