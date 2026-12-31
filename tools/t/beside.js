// The list of all hands opens beside the page (site/js/ranks.js) and takes 436 px of it. Does everything on the page still fit then, on a MacBook, in a smaller window and on a big screen?
// node tools/t/beside.js <site folder> [1440x789,1200x657,1704x900,2048x1128] [--only=regex] [--all: every page, not only some of each kind]
const { chromium } = require("playwright"), fs = require("fs"), path = require("path"), look = require("./boxes.js"), args = process.argv.slice(2), dir = args.find(a => !/^--|^\d+x\d+/.test(a)) || "site", sizes = (args.find(a => /^\d+x\d+/.test(a)) || "1440x789,1200x657,1704x900,2048x1128").split(","), only = new RegExp((args.find(a => a.startsWith("--only=")) || "--only=.").slice(7)), all = args.includes("--all");
// pages of which there are many: each window looks at other ones
const MANY = { person: 40, place: 12, watch: 12, lesson: 12, exam: 6, decisions: 4, drill: 2, course: 3 };
(async () => {
  const site = await require("../serve.js")(dir), b = await chromium.launch(), saved = fs.readFileSync(path.join(__dirname, "../state-real.json"), "utf8"); let bad = 0, n = 0;
  // two windows at a time, so that the tests beside this one keep some of the computer
  const queue = sizes.map((size, k) => [size, k]), one = async ([size, k]) => {
    const [width, height] = size.split("x").map(Number), c = await b.newContext({ viewport: { width, height }, reducedMotion: "reduce" }), p = await c.newPage(); p.on("pageerror", e => { bad++; console.log(`${size}: ${e.message}`); });
    await p.addInitScript(s => { if (!localStorage.getItem("showdown-school")) localStorage.setItem("showdown-school", s); }, saved); await p.goto(site.url + "index.html#library"); await p.waitForSelector("h1"); await p.evaluate(() => document.fonts.ready.then(() => 1)); await p.locator("[data-ranks]").first().click();
    const at = {}, pages = (await p.evaluate(require("../pages.js"))).filter(x => only.test(x)).filter(x => { const kind = x.split("-")[0], every = /-/.test(x) && MANY[kind] || 1; at[kind] = (at[kind] || 0) + 1; return all || (at[kind] + k * 5) % every === 0; });
    for (const x of pages) {
      await p.evaluate(x => { location.hash = x; }, x); await p.waitForTimeout(70); n++;
      if (!await p.evaluate(() => document.body.classList.contains("ranks-open"))) { bad++; console.log(`${size} ${x}: the list is closed`); await p.locator("[data-ranks]").locator("visible=true").first().click().catch(() => {}); }
      for (const l of await p.evaluate(look)) { bad++; if (bad < 40) console.log(`${size} ${x}: ${l}`); }
      // the picture of a course stays inside of its column
      const cut = await p.evaluate(() => { const h = document.querySelector("#view .course-hero"), r = h && h.getBoundingClientRect(); return h && [...h.querySelectorAll(".hero-fan .pc")].some(c => { const q = c.getBoundingClientRect(); return q.left < r.left || q.right > r.right; }); }); if (cut) { bad++; console.log(`${size} ${x}: the cards of the course are cut off`); }
    }
    await c.close();
  };
  await Promise.all([0, 1].map(async () => { for (let next; (next = queue.shift());) await one(next); }));
  await b.close(); site.close(); console.log(bad ? `${bad} things do not fit beside the list` : `${n} looks with the list open, everything fits`); process.exit(bad ? 1 : 0);
})();
