// node words.js <site folder>: lists the words each lesson links to the glossary, with the sentence around them, and checks that they open
const { chromium } = require("playwright"); const dir = process.argv[2];
(async () => {
  const site = await require("../serve.js")(dir), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 900 } }), errs = []; p.on("pageerror", e => errs.push(e.message));
  await p.goto(site.url); await p.waitForSelector("h1");
  const ids = await p.evaluate(() => window.School.courses.flatMap(c => c.lessons.map(l => l.id))); let n = 0, none = [];
  for (const id of ids) {
    await p.evaluate(h => { location.hash = h; }, "lesson-" + id); await p.waitForTimeout(25);
    const got = await p.evaluate(() => [...document.querySelectorAll(".gl")].map(x => { const t = x.closest("p, li").textContent, i = Math.max(0, t.indexOf(x.textContent) - 26); return `${x.classList.contains("soft") ? "" : "*"}${x.textContent} <${t.slice(i, i + 70).replace(/\s+/g, " ")}>`; }));
    n += got.length; if (!got.length) none.push(id); console.log(`${id}: ${got.join(" | ")}`);
    const first = await p.$(".gl.soft"); if (first) { await first.click(); if (!(await p.isVisible(".meaning"))) errs.push(id + ": meaning does not open"); await p.keyboard.press("Escape"); }
  }
  console.log(`${n} words in ${ids.length} lessons; none in: ${none.join(", ") || "-"}`, errs.length ? errs : "clean"); await b.close(); site.close();
})();
