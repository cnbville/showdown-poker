// Does every page use the width of a big screen? On a computer a page lies on its side: its name and its menu on the left, everything else beside it (site/wide.css).
// A new page that forgets to go through Page.room or Page.plain stands in a column down the middle again, like on a phone. This finds it.
// node tools/t/wide.js [folder of the site] [--only=<regular expression>]     every page once on a big screen and once on a MacBook
const { chromium } = require("playwright"), fs = require("fs"), path = require("path"), PAGES = require("../pages.js"), serve = require("../serve.js"), args = process.argv.slice(2);
const dir = args.find(a => !a.startsWith("--")) || "site", only = new RegExp((args.find(a => a.startsWith("--only=")) || "--only=.").slice(7)), state = fs.readFileSync(path.join(__dirname, "../state-real.json"), "utf8");
const SIZES = [[2048, 1128], [1440, 789]], SMALL = [1199, 800];
// what a page looks like from far away: where its words, cards and buttons begin and end, and whether something leaves the window or the column on the left
const look = () => {
  const W = innerWidth, L = [], bad = [], seen = e => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && e.checkVisibility() && getComputedStyle(e).position !== "fixed" ? r : null; }, says = e => [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
  for (const e of document.querySelectorAll("#view *")) { if (!e.matches("button, a, .pc, .tbl, .felt, .st-panel, input, canvas") && !says(e) || e.closest(".sr, .visually-hidden, .st-rail, [aria-hidden=true]")) continue; const r = seen(e); if (r) L.push(r); }
  if (!L.length) return ["nothing on it"]; const from = Math.min(...L.map(r => r.left)), to = Math.max(...L.map(r => r.right));
  if (from > W * .06) bad.push(`begins only at ${Math.round(from / W * 100)}% of the width`);
  if (document.documentElement.scrollWidth > W + 1) bad.push(`${document.documentElement.scrollWidth - W} px too wide`);
  const side = document.querySelector("#view .side"); if (side) { const s = side.getBoundingClientRect(); for (const e of side.querySelectorAll("h1, p, a, button, b, small, input")) { const r = seen(e); if (r && (r.right > s.right + 1.5 || r.left < s.left - 1.5)) { bad.push(`"${(e.textContent || e.tagName).trim().slice(0, 30)}" does not fit into the column on the left`); break; } } }
  return { bad, share: (to - from) / W };
};
(async () => {
  const site = await serve(dir), b = await chromium.launch(); let bad = 0, n = 0; const say = t => { bad++; if (bad < 40) console.log("BAD ", t); };
  const tab = async ([width, height]) => { const c = await b.newContext({ viewport: { width, height }, reducedMotion: "reduce" }), p = await c.newPage(); p.setDefaultTimeout(30000); p.on("pageerror", e => say(`${width}: ${e.message}`)); await c.addInitScript(([k, s]) => { try { if (!localStorage.getItem(k)) localStorage.setItem(k, s); } catch (e) {} }, [PAGES.saved, state]); await p.goto(site.url + "index.html#home"); await p.waitForSelector("h1"); return p; };
  const first = await tab(SMALL), pages = (await first.evaluate(PAGES)).filter(x => only.test(x) && x !== "hard-mix" /* only a card in the middle that says wait */);
  // a small window knows nothing of all this
  for (const x of ["play", "you", "lesson-start-ten-hands"]) { await first.evaluate(x => { location.hash = x; }, x); await first.waitForTimeout(150); const L = await first.evaluate(() => [...document.querySelectorAll("#view :is(.side, .stage, .spread, .sp-text, .sp-art)")].filter(e => getComputedStyle(e).display !== "contents").length); if (L) say(`${SMALL[0]}: ${x} has ${L} boxes of the wide layout`); }
  await first.context().close();
  for (const size of SIZES) {
    const todo = pages.slice(), narrow = []; await Promise.all([1, 2, 3].map(async () => { const p = await tab(size); while (todo.length) {
      const x = todo.shift(); await p.evaluate(x => { location.hash = x; }, x); await p.waitForTimeout(40); n++; const r = await p.evaluate(look); if (Array.isArray(r)) { await p.waitForTimeout(400); const again = await p.evaluate(look); if (Array.isArray(again)) say(`${size[0]}: ${x}: ${again[0]}`); continue; } r.bad.forEach(t => say(`${size[0]}: ${x} ${t}`)); if (r.share < .6) narrow.push(`${x} ${Math.round(r.share * 100)}%`); } await p.context().close(); }));
    // a page with hardly anything on it yet may end early, like an empty notebook. Most pages may not
    console.log(`${size.join("x")}: ${pages.length} pages, ${narrow.length} of them end before two thirds of the width${narrow.length ? ": " + narrow.slice(0, 12).join(", ") : ""}`); if (narrow.length > Math.max(3, pages.length * .04)) say(`${size[0]}: ${narrow.length} pages stay narrow`);
  }
  await b.close(); site.close(); console.log(`${n} looks, ${bad ? bad + " bad" : "every page uses the width"}`); process.exit(bad ? 1 : 0);
})().catch(e => { console.log("BAD ", e.message.slice(0, 400)); process.exit(1); });
