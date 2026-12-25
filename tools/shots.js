// node shots.js <site dir> <out dir> <viewports,comma> [--state=file.json] [--light] page...
const { chromium } = require("playwright"); const path = require("path"), fs = require("fs");
const flags = process.argv.slice(2).filter(a => a.startsWith("--")), [dir, out, which, ...pages] = process.argv.slice(2).filter(a => !a.startsWith("--"));
const st = flags.find(f => f.startsWith("--state=")), state = st ? fs.readFileSync(st.slice(8), "utf8") : null, light = flags.includes("--light"), tag = (state ? "-s" : "") + (light ? "-light" : "");
const vps = { desk: { width: 1280, height: 900 }, wide: { width: 1720, height: 1000 }, tab: { width: 820, height: 1100 }, small: { width: 1024, height: 768 }, phone: { width: 390, height: 844 }, mini: { width: 340, height: 700 } };
(async () => { const site = await require("./serve.js")(dir), b = await chromium.launch();
  await Promise.all(which.split(",").map(async v => { const cx = await b.newContext({ viewport: vps[v], reducedMotion: "reduce" }); const p = await cx.newPage(); const errs = [];
    if (state) await cx.addInitScript(s => { try { if (!localStorage.getItem("showdown-school")) localStorage.setItem("showdown-school", s); } catch (e) {} }, state);
    if (light) await cx.addInitScript(() => document.documentElement ? document.documentElement.dataset.theme = "light" : addEventListener("DOMContentLoaded", () => document.documentElement.dataset.theme = "light"));
    p.on("pageerror", e => errs.push("PAGEERR " + e.message)); p.on("console", m => m.type() === "error" && !/ERR_|Failed to load/.test(m.text()) && errs.push(m.text()));
    for (const h of pages) { await p.goto("about:blank"); await p.goto(site.url + "index.html#" + h); if (light) await p.evaluate(() => document.documentElement.dataset.theme = "light"); await p.waitForTimeout(800); const ov = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); if (ov > 0) errs.push(h + " overflow " + ov);
      await p.addStyleTag({ content: ".bar{position:relative!important}.phonebar{position:static!important}.lesson-side{position:static!important}" }); await p.screenshot({ path: `${out}/${v}${tag}-${h}.png`, fullPage: true }); }
    console.log(v + tag, errs.length ? errs : "clean"); await cx.close(); }));
  await b.close(); site.close(); })();
