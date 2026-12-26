// node words.js <site folder>: lists the words each lesson links to the glossary, with the sentence around them, and checks that they open.
// Then on every page: what touches such a word (the number in "100bb", a bracket, a full stop) has to be held together with it, or the end of a line tears it off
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
  const torn = async h => { const list = await p.evaluate(() => [...document.querySelectorAll("#view .gl")].flatMap(x => { const own = x.closest(".nw"), w = document.createTreeWalker(x.closest("p, li, td, dd, figcaption") || x.parentElement, NodeFilter.SHOW_TEXT); let before, after, at = false;
    while (!after && w.nextNode()) { const t = w.currentNode; if (x.contains(t)) at = true; else if (t.data) { if (at) after = t; else before = t; } }
    return [[before, /\S$/], [after, /^\S/]].filter(([t, r]) => t && r.test(t.data) && !(own && own.contains(t) && getComputedStyle(own).whiteSpace.startsWith("nowrap"))).map(() => (before ? before.data.slice(-20) : "") + "[" + x.textContent + "]" + (after ? after.data.slice(0, 12) : "")); })); if (list.length) errs.push(h + ": torn off at the end of a line: " + list.slice(0, 3).join(" and ")); };
  const pages = await p.evaluate(require("../pages.js")); for (const h of pages) { await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(30); await torn(h); }
  await p.evaluate(() => { location.hash = "drill-words"; }); const calm = () => p.waitForTimeout(600); // a tap right after the page has changed is not taken
  for (let i = 0; i < 6; i++) { await calm(); await p.click("#drill .opts button"); await p.waitForSelector("#drill .after .feedback"); await torn("an answer"); await calm(); await p.click("#drill .after .primary"); }
  console.log(`${n} words in ${ids.length} lessons; none in: ${none.join(", ") || "-"}`, errs.length ? errs : "clean"); await b.close(); site.close(); process.exit(errs.length ? 1 : 0);
})();
