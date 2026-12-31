// The page's side of the updates in the Mac app (site/js/update.js), with a stand-in for the app: node tools/t/update.js site [folder for pictures]
const { chromium } = require("playwright"), dir = process.argv[2] || "site", shots = process.argv[3]; let bad = 0; const ok = (c, t, x) => { if (!c) { bad++; console.log("BAD ", t, x === undefined ? "" : JSON.stringify(x).slice(0, 400)); } };
const FIRST = { version: "3.7.4", date: "2026-12-25", ready: "", busy: false, looked: Math.floor(Date.now() / 1000), failed: "", skipped: "", app: "", updated: false };
(async () => {
  const site = await require("../serve.js")(dir), b = await chromium.launch();
  const open = async (hash, inApp = true, width = 1280) => {
    const p = await b.newPage({ viewport: { width, height: 800 }, reducedMotion: "reduce" }); p.errs = []; p.on("pageerror", e => p.errs.push(e.message));
    if (inApp) await p.addInitScript(() => { window.said = []; window.webkit = { messageHandlers: { update: { postMessage: m => window.said.push(m) } } }; });
    await p.goto(site.url + "index.html" + hash); await p.waitForSelector("#view h1"); await p.waitForTimeout(400);
    p.show = x => p.evaluate(s => window.Update.show(s), { ...FIRST, ...x }); p.said = () => p.evaluate(() => window.said.splice(0)); p.pic = async n => { if (shots) await p.screenshot({ path: `${shots}/${n}.png` }); }; return p; };
  const card = p => p.evaluate(() => { const e = document.getElementById("app-card"); return e.hidden ? "" : e.textContent.replace(/\s+/g, " "); });

  let p = await open("#you", false); ok(await p.evaluate(() => !window.Update) && await card(p) === "", "in a browser nothing of it shows"); ok(!p.errs.length, "no errors in a browser", p.errs); await p.close();

  p = await open("#you"); let s = await p.said(); ok(s.length === 1 && s[0] === "started", "says once that the page is up", s); ok(await card(p) === "", "no card before the app has spoken");
  await p.show(); ok(/You have version 3\.7\.4 from 25 December 2026\. Up to date, checked today at \d\d:\d\d\./.test(await card(p)), "newest version", await card(p)); await p.pic("card");
  await p.click("#app-look"); s = await p.said(); ok(s.join() === "look", "looks when asked", s); await p.show({ busy: true }); ok(/Looking for a new version/.test(await card(p)) && await p.isDisabled("#app-look"), "while looking", await card(p));
  await p.show({ failed: "GitHub did not answer." }); ok(/GitHub did not answer\./.test(await card(p)) && await p.isEnabled("#app-look"), "no answer", await card(p));
  await p.show({ skipped: "3.7.5" }); ok(/3\.7\.5 did not start on this Mac/.test(await card(p)), "a version that did not start", await card(p));
  await p.show({ app: "hand" }); await p.click("#app-get"); s = await p.said(); ok(s.join() === "download", "a newer app to download", s); await p.pic("card-hand");
  // an app that keeps pictures and sounds beside the version
  const BIG = { need: 37.2e6, have: 37.2e6, busy: false, waits: false, failed: "", coming: "", left: 0 }; await p.show({ big: BIG }); ok(/Up to date, checked today at \d\d:\d\d\. All of its pictures and sounds are here, so everything works without internet\.Look/.test(await card(p)), "all of them are here: ready for a flight", await card(p)); await p.show({ big: { ...BIG, have: 12.1e6, busy: true } }); ok(/12 of 37 MB of its pictures and sounds are here\.Look/.test(await card(p)), "some of them are", await card(p));
  await p.show({ busy: true, big: { ...BIG, coming: "3.7.5", left: 2.6e5 } }); ok(/Version 3\.7\.5 is on its way, 1 MB to go\./.test(await card(p)), "a new version waits for its own", await card(p)); await p.said(); await p.show({ failed: "They wait.", big: { ...BIG, waits: true } }); await p.click("#app-files"); s = await p.said(); ok(/They wait\./.test(await card(p)) && s.join() === "files", "they wait for another network, unless somebody asks", s);
  await p.show({ updated: true }); ok(/Updated to version 3\.7\.4/.test(await p.textContent("#toast")), "says that it was updated");
  ok(!await p.$("#update-now"), "no button without a new version"); await p.show({ failed: "<b id=evil>x</b>" }); ok(!await p.$("#evil"), "words from the app are never markup"); ok(!p.errs.length, "no errors", p.errs); await p.close();

  p = await open("#home"); await p.said(); await p.show({ ready: "3.7.5" }); s = await p.said(); ok(s.join() === "use" && !await p.$("#update-now"), "nobody has touched the page: it switches at once", s); await p.close();
  p = await open("#home"); await p.evaluate(() => { window.heard = 0; window.Update.watch(() => window.heard++); window.Update.touch(); }); await p.said(); await p.show({ ready: "3.7.5" }); s = await p.said(); ok(!s.length && await p.evaluate(() => window.heard === 1 && window.Update.now.ready === "3.7.5"), "a page that is in the middle of something says so, and hears the news", s); await p.close();

  p = await open("#table-home"); await p.said(); await p.mouse.click(640, 700); await p.show({ ready: "3.7.5", busy: true }); s = await p.said(); ok(!s.length && await p.isVisible("#update-now"), "somebody plays: only a button", s); ok(/A new version is ready/.test(await p.textContent("#toast")), "and a word about it"); await p.pic("ready");
  await p.show({ ready: "3.7.5" }); ok(await p.$$eval("#update-now", x => x.length) === 1, "one button"); await p.click("#update-now"); s = await p.said(); ok(s.join() === "use", "the button switches", s);
  await p.evaluate(() => { location.hash = "library"; }); await p.waitForTimeout(600); s = await p.said(); ok(s.join() === "use", "the next page switches", s);
  await p.evaluate(() => { location.hash = "play"; setTimeout(() => { location.hash = "library"; }, 60); }); await p.waitForTimeout(900); s = await p.said(); ok(s.join() === "use", "it waits until the address is still, and switches once", s); await p.evaluate(() => { location.hash = "you"; }); await p.waitForTimeout(600); await p.said(); ok(/Version 3\.7\.5 is ready/.test(await card(p)), "the card says so", await card(p)); await p.click("#app-look"); s = await p.said(); ok(s.join() === "use", "the card switches", s); ok(!p.errs.length, "no errors in use", p.errs); await p.close();

  p = await open("#home"); await p.said(); await p.evaluate(() => setTimeout(() => { throw new Error("oops"); })); await p.waitForTimeout(60); s = await p.said(); ok(s.length === 1 && /^note .*oops/.test(s[0]), "errors reach the log of the app", s); await p.close();

  for (const w of [400, 440, 480, 520, 700, 761, 780, 800, 900, 901, 1000, 1081, 1140, 1190, 1191, 1320]) { p = await open("#library", true, w); await p.mouse.click(w / 2, 600); await p.show({ ready: "3.7.5" });
    const over = await p.evaluate(() => { const B = document.querySelector(".bar .inner"), r = B.getBoundingClientRect(), K = [...B.querySelectorAll("a, button")].filter(x => x.offsetParent).map(x => [x.textContent.trim() || x.getAttribute("aria-label"), x.getBoundingClientRect()]), out = []; if (document.documentElement.scrollWidth > innerWidth) out.push("the page scrolls sideways"); K.forEach(([n, a], i) => { if (a.right > r.right + 1 || a.left < r.left - 1) out.push(n + " sticks out"); if (a.height > 60) out.push(n + " is squeezed"); K.slice(i + 1).forEach(([m, c]) => { if (a.right > c.left + 1 && c.right > a.left + 1 && a.bottom > c.top + 1 && c.bottom > a.top + 1) out.push(n + " covers " + m); }); }); return out; });
    ok(!over.length, "the top bar at " + w, over); if ([400, 761, 1081].includes(w)) await p.pic("bar-" + w); await p.close(); }
  await b.close(); site.close(); console.log(bad ? bad + " problems" : "all good"); process.exit(bad ? 1 : 0);
})();
