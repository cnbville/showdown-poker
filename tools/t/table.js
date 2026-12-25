// node table.js <site folder> [screenshot folder]: on every common screen size, is the next button of the practice table and of the drills on screen?
const { chromium } = require("playwright"); const [dir, out] = process.argv.slice(2);
const SIZES = [["phone", 390, 844], ["phone with browser bars", 390, 664], ["small phone", 360, 640], ["tablet", 820, 1100], ["laptop", 1280, 720], ["laptop 13", 1440, 800], ["desktop", 1720, 1000]];
(async () => {
  const site = await require("../serve.js")(dir), b = await chromium.launch(); let bad = 0;
  const one = async ([name, width, height]) => {
    const p = await b.newPage({ viewport: { width, height }, reducedMotion: "reduce" }), log = []; p.on("pageerror", e => { bad++; log.push("ERROR " + e.message); });
    // how much of an element is visible between the top bar and the tab bar
    const seen = sel => p.evaluate(sel => { const e = [...document.querySelectorAll(sel)].filter(x => x.offsetParent)[0]; if (!e) return null; const r = e.getBoundingClientRect(), bar = document.querySelector(".phonebar"), low = bar && getComputedStyle(bar).display !== "none" ? bar.getBoundingClientRect().top : innerHeight; return { top: Math.round(r.top), bottom: Math.round(r.bottom), low: Math.round(low), ok: r.top >= 40 && r.bottom <= low + 1 }; }, sel);
    const check = async (what, sel) => { const s = await seen(sel); if (!s || !s.ok) { bad++; log.push(`BAD ${what} ${JSON.stringify(s)}`); } return s; };
    await p.goto(site.url + "#drill-table"); await p.waitForSelector(".action-bar"); const first = await seen(".action-bar [data-act]"); log.push(`first view: moves at ${first.top}-${first.bottom} of ${first.low}${first.ok ? "" : " (off screen)"}`); if (!first.ok) bad++;
    // the longest line under "Your move" still takes one line
    const tall = await p.evaluate(() => { const e = document.querySelector(".st-now p"), was = e.innerHTML, h = []; for (const pos of Object.values(window.Poker.AT)) { e.textContent = "Before the flop \u00b7 " + window.UI.capital(pos); h.push([pos, Math.round(e.getBoundingClientRect().height)]); } e.innerHTML = was; return h.filter(x => x[1] > 26); }); if (tall.length) { bad++; log.push("BAD two lines " + JSON.stringify(tall)); }
    if (out) await p.screenshot({ path: `${out}/table-${width}x${height}.png` });
    for (let hand = 0, n = 0; hand < 4 && n < 40; n++) {
      if (await p.$('[data-go="new"]')) { await check(`deal button, hand ${hand}`, '[data-go="new"]'); const top = await seen(".felt .hand"); if (hand === 0) log.push(`end of a hand: opponent's cards at ${top.top} (bar ends at ${await p.evaluate(() => Math.round(document.querySelector(".bar").getBoundingClientRect().bottom))})`); if (out && hand === 0) await p.screenshot({ path: `${out}/table-end-${width}x${height}.png` }); await p.waitForTimeout(420); await p.click('[data-go="new"]'); hand++; await check(`moves after dealing ${hand}`, ".action-bar [data-act]"); const t = await seen(".felt"); if (hand === 1) log.push(`after dealing: felt ${t.top} to ${t.bottom} of ${t.low}`); continue; }
      await p.waitForTimeout(420); const acts = await p.$$(".action-bar [data-act]"); await acts[Math.min(1, acts.length - 1)].click(); if (await p.$(".action-bar")) await check("moves after a move", ".action-bar [data-act]");
    }
    for (const id of ["winner", "outs", "spots", "nuts"]) { await p.goto(site.url + "#drill-" + id); await p.waitForSelector("#drill [data-i]"); for (let k = 0; k < 2; k++) { await p.waitForTimeout(420); await p.click("#drill [data-i]"); await check(`${id}: Next`, "#drill [data-next]"); await p.waitForTimeout(420); await p.click("#drill [data-next]"); } }
    console.log(`${name} ${width}x${height}: ${log.join("; ")}`); await p.close();
  };
  const todo = SIZES.slice(); await Promise.all([1, 2, 3, 4].map(async () => { while (todo.length) await one(todo.shift()); }));
  console.log(bad ? bad + " PROBLEMS" : "all good"); await b.close(); site.close(); process.exit(bad ? 1 : 0);
})();
