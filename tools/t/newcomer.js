// What somebody on their first day gets explained: poker words wherever they turn up, the seats, plain words instead of terms, the walk around the table, today's five, the hand of a friend.
// node tools/t/newcomer.js <site folder> [words seats walk daily plain friend]
const { chromium } = require("playwright"), [dir, ...only] = process.argv.slice(2).filter(a => a !== "-v"), say = process.argv.includes("-v"); let bad = 0; const ok = (c, t, x) => { if (!c) { bad++; console.log("BAD ", t, x === undefined ? "" : JSON.stringify(x).slice(0, 500)); } };
(async () => {
  const site = await require("../serve.js")(dir || "site"), b = await chromium.launch(), jobs = [], part = (n, f) => { if (!only.length || only.includes(n)) jobs.push(f().catch(e => ok(0, n + ": " + e.message.slice(0, 600)))); };
  // known: how many lessons are done, in order. deal: always the same cards and seats for the same number
  const open = async (hash, known = 0, width = 1280, height = 860, deal = 0) => {
    const cx = await b.newContext({ viewport: { width, height }, reducedMotion: "reduce" }), p = await cx.newPage(); if (deal) await p.addInitScript(n => { let a = n * 7919; Math.random = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }, deal); p.errs = []; p.on("pageerror", e => p.errs.push(e.message)); await p.goto(site.url + "index.html#you"); await p.waitForSelector("#view h1");
    await p.evaluate(n => window.Page.LESSONS.slice(0, n).forEach(l => window.Store.lesson(l.id, 100)), known); p.go = async h => { await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(200); }; await p.go(hash); return p; };
  const done = async p => { ok(!p.errs.length, "errors", p.errs); await p.context().close(); };
  // the box with the meaning of a word: what it says and where its link leads
  const box = p => p.evaluate(() => { const m = document.querySelector(".meaning"); return m && { term: m.querySelector("b").textContent, def: m.querySelector("p").textContent, to: (m.querySelector("a") || { hash: "" }).hash, count: document.querySelectorAll(".meaning").length }; });
  const OFFER = ".tour-offer [data-tour], .table-head [data-tour]", words = (p, sel) => p.$$eval(sel, L => L.map(x => x.textContent.toLowerCase()));
  // the offer stands over the buttons when it is your turn. When everybody folds to your big blind the hand is over before that, so it comes with the next one
  const offered = async p => { const NEXT = '#tb-dock [data-go="next"], #view [data-go="new"]'; for (let i = 0; i < 9; i++) { await p.waitForSelector(`${OFFER}, ${NEXT}`); if (await p.$(OFFER)) return; await p.click(NEXT); await p.waitForTimeout(100); } await p.waitForSelector(OFFER, { timeout: 5000 }); };

  part("words", async () => {
    // the coach's verdict at the practice table, and the keyboard's way into the box and back
    let p = await open("drill-table"); await p.waitForSelector(".action-bar"); let got = []; for (let i = 0; i < 12 && got.length < 2; i++) { await p.waitForTimeout(430); const a = p.locator(".action-bar [data-act]").last(); if (await a.count() && await a.isVisible()) await a.click(); else await p.locator('[data-go="next"], [data-go="deal"], .st-actions .primary').first().click(); await p.waitForTimeout(120); got = await words(p, "#view :is(.verdict, .feedback, .seatline, .st-now-who, .st-verdict, .log) .gl"); }
    ok(got.length > 1, "the practice table explains no words", got); const w = p.locator("#view :is(.verdict, .feedback, .seatline, .st-now-who, .st-verdict, .log) .gl").first(); await w.focus(); await p.keyboard.press("Enter"); let m = await box(p); ok(m && m.def.length > 20 && /^#lesson-/.test(m.to), "a word opens its meaning with the lesson that teaches it", m);
    await p.keyboard.press("Tab"); ok(await p.evaluate(() => !!document.activeElement.closest(".meaning a")), "Tab goes into the box"); await p.keyboard.press("Tab"); ok(!await box(p) && await p.evaluate(() => document.activeElement.classList.contains("gl")), "and back to the word"); await done(p);
    // drills: the question, the answer and the pages that explain a chart
    p = await open("drill-odds"); for (const h of ["drill-outs", "drill-odds", "drill-nuts", "drill-texture", "drill-preflop", "drill-spots", "sprint", "my-charts", "library-charts", "climb"]) { await p.go(h); if (/^drill/.test(h) && await p.locator("#drill [data-i]").count()) { await p.waitForTimeout(400); await p.locator("#drill [data-i]").first().click(); await p.waitForTimeout(120); } const L = await words(p, "#view .gl"); ok(L.length > 0, h + " explains no words"); ok(await p.evaluate(() => !document.querySelector(":is(button, a, label, summary, select) .gl")), h + ": a word inside a button"); if (/^drill/.test(h)) ok(/New to this\?/.test(await p.textContent("#view")), h + " does not name its lesson"); }
    await done(p);
    // lessons: stacks in big blinds
    p = await open("lesson-start-utg-jts"); await p.go("lesson-start-first-hands"); ok((await words(p, ".seatline .gl")).some(x => x === "bb"), "100bb is not explained on a decision card", await words(p, ".gl")); await done(p);
    // a word in a told hand: the hand waits
    p = await open("watch-first-hand"); await p.waitForTimeout(500); await p.click(".w-start"); await p.waitForTimeout(300);
    const cap = p.locator(".w-cap .gl").first(); for (let i = 0; i < 40 && !await cap.count(); i++) await p.waitForTimeout(250); ok(await cap.count(), "a told hand explains no words"); if (await cap.count()) { await cap.click(); m = await box(p); ok(m, "the word opens"); const now = () => p.textContent(".w-cap"), was = await now(); await p.waitForTimeout(2500); ok(await now() === was, "the hand goes on while somebody reads a word", [was, await now()]); } await done(p);
    // somebody who knows the lessons gets less: at most 3 words in a group, none of the first words
    p = await open("drill-table", 76); for (let i = 0; i < 6; i++) { await p.waitForTimeout(430); const a = p.locator(".action-bar [data-act]").last(); if (await a.count() && await a.isVisible()) await a.click(); else break; } const most = await p.evaluate(() => Math.max(0, ...[...document.querySelectorAll("#view :is(.verdict, .feedback, .log)")].map(x => x.querySelectorAll(".gl").length))); ok(most <= 3, "too many words for somebody who knows them", most); await done(p);
  });

  part("seats", async () => {
    let p = await open("watch-first-hand"); await p.waitForTimeout(400);
    // the hands to watch, a hand that is put in: every plate says what its letters mean
    for (const h of ["watch-first-hand", "check"]) { await p.go(h); await p.waitForTimeout(300); const go = p.locator(".w-start"); if (await go.count()) { await go.first().click(); await p.waitForTimeout(400); } const n = await p.locator(".plate[data-pos]").count(); ok(n > 1, h + ": plates with a seat", n); for (let i = 0; i < n; i++) { const e = p.locator(".plate[data-pos]").nth(i), pos = await e.getAttribute("data-pos"); await e.click(); const m = await box(p); ok(m && m.count === 1 && m.to === "#lesson-start-seats" && m.def.length > 30 && !/undefined|NaN/.test(m.def), `${h}: ${pos}`, m); await p.keyboard.press("Escape"); ok(!await box(p), "Escape closes it"); } }
    // the full table: more about the seat and the player
    await p.go("table-home"); await p.waitForSelector(".plate[data-seat]"); for (let i = 1; i < 6; i++) { const e = p.locator(`.plate[data-seat="${i}"]`); if (!await e.count()) continue; const pos = await e.locator("i").textContent(); await e.click(); await p.waitForTimeout(80); const m = await box(p), t = m ? `${m.term}. ${m.def}` : ""; if (say) console.log(t); ok(t.length > 60 && m.to === "#lesson-start-seats" && !/undefined|NaN/.test(t) && !/tight|loose|calling station|the rock/i.test(t), `the table: ${pos}`, t); await p.keyboard.press("Escape"); await p.waitForTimeout(80); }
    await done(p);
  });

  // what the walk shows: its words, whether its card is on the screen and whether it hides the part it is about
  const look = p => p.evaluate(() => { const c = document.querySelector(".to-card").getBoundingClientRect(), r = document.querySelector(".to-ring").getBoundingClientRect(); return { h: document.querySelector("#to-h").textContent, p: document.querySelector(".tour .to-text p").textContent, n: document.querySelector(".tour .count").textContent, in: c.left >= 0 && c.top >= 0 && c.right <= innerWidth && c.bottom <= innerHeight, over: !(c.right <= r.left || c.left >= r.right || c.bottom <= r.top || c.top >= r.bottom), ring: r.width > 10 && r.height > 10, at: [c.top, c.bottom, r.top, r.bottom].map(Math.round) }; });
  part("walk", async () => {
    // on small screens too the card hides nothing, whoever has which seat
    await Promise.all([[320, 568], [390, 664], [844, 390]].map(async ([w, t]) => { for (let deal = 1; deal < 5; deal++) { const p = await open("table-home", 0, w, t, deal); await offered(p); await p.waitForTimeout(430); await p.click(OFFER); await p.waitForSelector("dialog.tour[open]"); for (let i = 0; i < 9; i++) { const s = await look(p); ok(s.in && !s.over && s.ring, `${w}x${t}, deal ${deal}: step ${i + 1}`, s); await p.keyboard.press("ArrowRight"); await p.waitForTimeout(60); } await done(p); } }));
    // the other tables: the weekly challenge has no hint, so on a phone nothing of the coach is there to point at
    await Promise.all(["table-week", "table-sng", "table-tough"].map(async h => { for (const [w, t] of [[984, 614], [390, 664], [844, 390]]) { const p = await open(h, 0, w, t); await offered(p); await p.waitForTimeout(430); await p.click(OFFER); let n = 0; for (; n < 12 && await p.$("dialog.tour"); n++) { await p.waitForTimeout(60); const s = await look(p); ok(s.in && !s.over && s.ring, `${h} ${w}x${t}: step ${n + 1}`, s); await p.keyboard.press("ArrowRight"); } ok(n === (h !== "table-week" ? 9 : w > 960 ? 9 : 8), `${h} ${w}x${t}: ${n} steps`); await done(p); } }));
    for (const [h, w, t] of [["table-home", 1280, 800], ["drill-table", 1280, 800], ["table-home", 390, 664], ["drill-table", 360, 640]]) {
      const p = await open(h, 0, w, t), at = `${h} ${w}x${t}`; await offered(p); ok(!await p.$("dialog.tour"), at + ": it starts by itself"); await p.waitForTimeout(430); await p.click(OFFER); await p.waitForSelector("dialog.tour[open]");
      const see = () => look(p), log = () => p.locator(".log li").count();
      const before = await log(), heads = []; for (let i = 0; i < 9; i++) { const s = await see(); heads.push(s.h); ok(s.in && !s.over && s.ring && s.n === `${i + 1} of 9` && s.p.length > 40 && !/undefined|NaN|\*\*/.test(s.p), `${at}: step ${i + 1}`, s); if (i < 8) { if (i % 2) await p.keyboard.press("ArrowRight"); else { await p.waitForTimeout(420); await p.click('.tour [data-t="next"]'); } await p.waitForTimeout(60); } }
      ok(new Set(heads).size === 9, at + ": nine different steps", heads); await p.keyboard.press("ArrowLeft"); ok((await see()).n === "8 of 9", at + ": one step back"); await p.waitForTimeout(1600); ok(await log() === before, at + ": the others play on during the walk"); await p.keyboard.press("Escape"); await p.waitForTimeout(100); ok(!await p.$("dialog.tour") && !await p.locator(OFFER).count(), at + ": gone afterwards");
      await p.reload(); await p.waitForSelector("#view h1"); await p.waitForTimeout(200); ok(!await p.locator(OFFER).count(), at + ": offered again"); await done(p); }
    // nobody who knows the first course is asked, but the settings of the table still have it
    const p = await open("table-home", 9); await p.waitForTimeout(300); ok(!await p.locator(OFFER).count(), "an offer for somebody who knows the table"); const set = p.locator("[data-tour]").first(); ok(await set.count(), "the settings have it"); await set.evaluate(x => x.click()); await p.waitForTimeout(100); ok(await p.$("dialog.tour[open]"), "and start it"); await done(p);
  });

  part("daily", async () => {
    // every day asks only what is known: five kinds of hands on day one, no odds before their course
    const q = await open("home"), at = await q.evaluate(() => window.Page.C.map((c, i) => window.Page.C.slice(0, i).reduce((n, c) => n + c.lessons.length, 0))); await done(q);
    const ask = async p => { await p.go("you"); await p.go("daily"); return p.evaluate(() => { const e = document.querySelector("#drill"); return e.textContent.replace(/\s+/g, " ").slice(0, 200) + [...e.querySelectorAll(".pc")].map(x => x.getAttribute("aria-label") || x.textContent).join(); }); };
    await Promise.all([[0, 0], [0, 3], [1, at[1]], [2, at[2]], [4, at[4]], [6, at[6]]].map(async ([level, n]) => {
      const p = await open("home", n), one = await ask(p), two = await ask(p); ok(one === two && one.length > 40, `level ${level}: the same questions all day`, [one, two]); const seen = [];
      for (let i = 0; i < 5; i++) { const t = await p.evaluate(() => (document.querySelector("#drill .q, #drill h2") || { textContent: "" }).textContent.trim()); seen.push(t); await p.waitForTimeout(420); const a = p.locator("#drill .opts [data-i]:not([disabled]), #drill .opts button:not([disabled])").first(); if (!await a.count()) { ok(0, `level ${level}: question ${i + 1} has no answers`, t); break; } await a.click(); await p.waitForTimeout(80); const nx = p.locator('#drill [data-go="next"], #drill .after .primary, #drill .st-btn.primary').first(); if (await nx.count()) { await p.waitForTimeout(420); await nx.click(); await p.waitForTimeout(80); } }
      ok(seen.length === 5, `level ${level}: five questions`, seen); if (level < 5) ok(!/pot odds|how many outs|price|percent|chance/i.test(seen.join(" ")), `level ${level}: asks about odds`, seen); if (!n) ok(new Set(seen).size <= 2 && seen.every(t => /hand|five cards/i.test(t)), "day one asks about hands only", seen); if (say) console.log(level, seen); await done(p); }));
  });

  part("plain", async () => {
    const p = await open("home"), told = () => p.evaluate(() => [window.Oval.style("station"), window.Oval.style("lag"), window.Oval.inWords(["Kh", "7c"], ["Kd", "9s", "2h"]), window.Oval.inWords(["Ah", "7c"], ["Kd", "9s", "2h"])]);
    const a = await told(); ok(!/station|loose|top pair/i.test(a.join()) && /pair of kings/.test(a[2]) && /high card/.test(a[3]), "plain words on the first day", a); await p.evaluate(() => window.Page.LESSONS.forEach(l => window.Store.lesson(l.id, 100))); const z = await told(); ok(z[0] !== a[0] && /top pair/i.test(z[2]), "the terms once they are known", z);
    // every word of the list that a lesson teaches says which one, and that lesson uses the word
    const odd = await p.evaluate(() => window.School.glossary.filter(g => g.lesson && !window.Page.byId[g.lesson]).map(g => g.term)); ok(!odd.length, "a lesson that is not there", odd); await done(p);
  });

  // the first table that somebody sees can be the hand of a friend: the class is why they came
  part("friend", async () => {
    for (const [width, height] of [[984, 614], [390, 664], [844, 390], [320, 568]]) for (const cards of [0, 5]) {
      const at = `the hand of a friend, ${cards} shared cards, ${width}x${height}`, hub = require("../fake-claude.js")({ names: { "usr_cleo-01": "Cleo V", "usr_dana-02": "Dana Lee" }, delay: 5 }), cx = await b.newContext({ viewport: { width, height }, reducedMotion: "reduce" }), p = await cx.newPage(); p.errs = []; p.on("pageerror", e => p.errs.push(e.message)); await hub.attach(p, { uid: "usr_dana-02", owner: false }); await p.goto(site.url + "index.html#live"); await p.waitForFunction(() => window.Store.link());
      ok(/New to this\?/.test(await p.textContent("#view")), "the table with friends does not name its lesson");
      const hand = await p.evaluate(n => { for (const h of window.School.watch.flatMap(w => w.hands)) { const r = { v: 1, w: [0, 0, 0, 0, 0, 0], ...h }; for (let k = r.a.length - 1; k >= 0; k--) if (r.a[k][0] === r.y && window.Table.replay(r, k).board.length === n) return { r, k, kind: "home" }; } }, cards);
      hub.docs.set("posts/usr_cleo-01", { name: "Cleo V", p: { aaaaaaa1: { ...hand, text: "Would you?", at: Date.now() - 1e6 } } }); await hub.push("posts/usr_cleo-01"); await p.waitForFunction(() => window.Klass.posts().length); await p.evaluate(() => { location.hash = "post-aaaaaaa1"; }); await p.waitForSelector("#post-dock [data-vote]"); await p.waitForTimeout(100);
      const L = await words(p, ".log .gl"); ok((cards ? ["flop", "turn", "river"] : ["flop", "small blind"]).every(w => L.includes(w)), at + ": words in the list of moves", L); await p.click("#post-dock [data-tour]"); const all = []; for (let i = 0; i < 9 && await p.$("dialog.tour"); i++) { const s = await look(p); all.push(s); ok(s.in && !s.over && s.ring && s.p.length > 40 && !/undefined|NaN|\*\*/.test(s.p), `${at}: step ${i + 1}`, s); await p.keyboard.press("ArrowRight"); await p.waitForTimeout(60); }
      ok(all.length === 7 && new Set(all.map(s => s.h)).size === 7 && all.slice(0, 3).every(s => !/\byou(r| have)\b/i.test(s.h + s.p)) && /vote/i.test(all[6].h), at + ": seven steps, and the cards are not yours", all.map(s => s.h)); ok(await p.evaluate(() => document.activeElement.matches("[data-vote]") && !document.querySelector(".tour-offer")), at + ": after the walk the vote is next"); await done(p);
    }
  });

  await Promise.all(jobs); console.log(bad ? bad + " problems" : "the first day: all good"); await b.close(); site.close && site.close(); process.exit(bad ? 1 : 0);
})();
