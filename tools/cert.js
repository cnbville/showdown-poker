// node cert.js <site folder> <out folder>: screenshots of the moments (certificate, lesson passed)
const { chromium } = require("playwright"); const fs = require("fs"); const [dir, out] = process.argv.slice(2);
const LESSON = "pre-late-seats";
(async () => {
  const site = await require("./serve.js")(dir), b = await chromium.launch(), state = fs.readFileSync(__dirname + "/state-real.json", "utf8");
  const one = async ([n, viewport]) => {
    const cx = await b.newContext({ viewport, reducedMotion: "reduce" }), p = await cx.newPage(), errs = [];
    p.on("pageerror", e => errs.push(e.message));
    await cx.addInitScript(s => { try { if (!localStorage.getItem("showdown-school")) localStorage.setItem("showdown-school", s); } catch (e) {} }, state);
    await p.goto(site.url + "#you"); await p.waitForTimeout(400);
    await p.click("[data-cert]"); await p.waitForTimeout(500); await p.screenshot({ path: `${out}/${n}-cert.png` });
    await p.goto("about:blank"); await p.goto(site.url + "#lesson-" + LESSON); await p.waitForTimeout(500);
    await p.click("#check button");
    const check = await p.evaluate(id => window.School.courses.flatMap(c => c.lessons).find(l => l.id === id).check, LESSON);
    for (const q of check) {
      await p.waitForTimeout(430);
      const texts = await p.$$eval("#check .opts [data-i]", els => els.map(e => e.textContent));
      const i = texts.findIndex(t => t.includes(q.options[q.answer]));
      if (i < 0) { errs.push("option not found: " + q.options[q.answer]); break; }
      await (await p.$$("#check .opts [data-i]"))[i].click(); await p.waitForTimeout(430);
      const next = await p.$("#check .st-btn.primary"); if (next) await next.click();
    }
    await p.waitForTimeout(500); const inner = await p.evaluate(() => Math.max(...[...document.querySelectorAll(".st-room, .st-hero")].map(x => x.scrollTop), 0)); if (inner) errs.push("the room scrolled inside itself by " + inner);
    await p.screenshot({ path: `${out}/${n}-lesson-done.png` });
    console.log(n, errs.length ? errs : "clean"); await cx.close();
  };
  await Promise.all([["desk", { width: 1280, height: 900 }], ["phone", { width: 390, height: 844 }]].map(one));
  await b.close(); site.close();
})();
