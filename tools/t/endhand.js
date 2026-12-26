// node endhand.js <site> [out folder]: where things stand at the end of a hand at four sizes, after the animation, and pictures of it
const { chromium } = require("playwright"); const [dir, out] = process.argv.slice(2);
(async () => { const site = await require("../serve.js")(dir), b = await chromium.launch();
  await Promise.all([[1280, 720], [1440, 800], [390, 844], [390, 664]].map(async ([w, h]) => { const p = await b.newPage({ viewport: { width: w, height: h } }); await p.goto(site.url + "#drill-table"); await p.waitForSelector(".action-bar");
    for (let n = 0; n < 12 && !(await p.$('[data-go="new"]')); n++) { const a = await p.$$(".action-bar [data-act]"); await a[Math.min(1, a.length - 1)].evaluate(x => x.click()); await p.waitForTimeout(30); }
    await p.waitForTimeout(2600); if (out) await p.screenshot({ path: `${out}/end-${w}x${h}.png` }); console.log(w, h, await p.evaluate(() => { const r = s => { const e = document.querySelector(s).getBoundingClientRect(); return [Math.round(e.top), Math.round(e.bottom)]; }; return JSON.stringify({ felt: r(".felt"), moment: r(".st-moment"), btn: r('[data-go="new"]') }); })); await p.close(); }));
  await b.close(); site.close(); })();
