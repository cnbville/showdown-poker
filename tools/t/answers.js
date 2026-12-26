// Somebody answers question after question: is the next one on the screen with all its answers, or do they have to scroll for them every time?
// Drills, decisions, today's five, an exam, the starting point and the checks of lessons. A question that fits has to be there as a whole. One that is too tall has to begin at the top.
// node tools/t/answers.js <site folder> [390x664,984x614,667x331,844x340] [--seed=2: other questions] [--tall: names the ones that are too tall] [--shots=dir]     The idea comes from the blackjack school
const { chromium } = require("playwright"), fs = require("fs"), path = require("path"), args = process.argv.slice(2).filter(x => !x.startsWith("--")), opt = k => (process.argv.find(x => x.startsWith(`--${k}=`)) || "").split("=")[1], sizes = (args[1] || "390x664,984x614,667x331,844x340").split(","), shots = opt("shots");
const seed = +(opt("seed") || 1), student = fs.readFileSync(path.join(__dirname, "../state-real.json"), "utf8"), N = 4;
const PAGES = ["drill-ranks", "drill-preflop", "drill-outs", "drill-odds", "drill-winner", "drill-name", "drill-nuts", "drill-texture", "drill-omaha", "drill-spots", "decisions-after-the-flop", "daily", "exam-poker-from-zero", "exam-odds-made-simple", "placement", "lesson-start-ten-hands", "lesson-start-five-moves", "lesson-pre-facing-a-3-bet", "lesson-odds-outs", "lesson-og-omaha"];
// in the page: where the question stands. cut: how much of its answers is below the edge, over: how much of the question is above the screen or behind the bar
const look = where => {
  const one = document.querySelector(`${where} [data-i]:not(:disabled)`), box = one && one.closest("section"); if (!box) return null;
  const at = e => e.getBoundingClientRect(), phone = document.querySelector(".phonebar"), bar = document.querySelector(".bar"), low = phone.offsetHeight ? at(phone).top : innerHeight, high = Math.max(0, at(bar).bottom);
  // the title over a decision may leave the screen when the rest needs the room
  const room = low - (getComputedStyle(bar).position === "sticky" ? at(bar).height : 0), from = s => Math.min(...[...box.querySelectorAll(s)].filter(e => at(e).height).map(e => at(e).top)), end = Math.max(...[...box.querySelectorAll("[data-i], .q, .art, .felt, .hand")].map(e => at(e).bottom)); let top = from(".art, .felt, .hand, .q, .spot-top"); if (end - top > room - 16) top = from(".art, .felt, .hand, .q");
  return { text: box.querySelector(".q").textContent.trim().slice(0, 60), cut: Math.round(end - low), over: Math.round(high - top), tall: Math.round(end - top), room: Math.round(room) };
};
module.exports = look; if (require.main === module) (async () => {
  const s = await require("../serve.js")(args[0] || path.join(__dirname, "../../site")), b = await chromium.launch(), jobs = sizes.flatMap(z => PAGES.map(p => [z, p])), bad = [], tall = []; let n = 0;
  await Promise.all([1, 2, 3, 4].map(async () => { while (jobs.length) {
    const [z, page] = jobs.shift(), [width, height] = z.split("x").map(Number), where = page.startsWith("lesson-") ? "#check" : "#drill", cx = await b.newContext({ viewport: { width, height }, reducedMotion: "reduce", hasTouch: width < 900 }), p = await cx.newPage(); p.setDefaultTimeout(5000); p.on("pageerror", e => bad.push(`${z} ${page}: ${e.message}`));
    await cx.addInitScript(([x, y]) => { if (!localStorage.getItem("showdown-school")) localStorage.setItem("showdown-school", x); Math.random = () => (y = (y * 1664525 + 1013904223) >>> 0) / 4294967296; }, [student, seed * 7919 + PAGES.indexOf(page)]);
    await p.goto(s.url + "index.html#" + page); await p.waitForSelector("h1"); await p.waitForTimeout(300);
    // on a page that was just opened the title is in view, so its first question does not count
    const press = async sel => { const e = p.locator(sel); if (!await e.count()) return false; await e.first().click(); await p.waitForTimeout(430); return true; }; let fresh = await press("#go-exam, #go-place, #start-check"), k = 0;
    for (let i = 0; i < N + 2 && k < N; i++) {
      const r = await p.evaluate(look, where); if (!r) break;
      if (fresh) { n++; k++; const fits = r.tall <= r.room - 16, name = `${z} ${page} "${r.text}" (${r.tall} of ${r.room} px)`; if (!fits) tall.push(name); if (shots) await p.screenshot({ path: `${shots}/${z}-${page}-${k}.png` });
        const what = r.over > 3 ? `${r.over} px of it are above the edge` : fits && r.cut > 3 ? `${r.cut} px of its answers are below the edge` : !fits && r.over < -60 ? `it begins ${-r.over} px too low` : ""; if (what) bad.push(`${name}: ${what}`); }
      await press(`${where} [data-i]:not(:disabled)`); if (!await press(`${where} [data-next]`)) await p.waitForTimeout(350); fresh = true;
    }
    await cx.close(); } }));
  await b.close(); s.close(); bad.sort().forEach(x => console.log("LOOK", x)); if (process.argv.includes("--tall")) tall.sort().forEach(x => console.log("tall", x)); console.log(`${n} new questions, ${tall.length} are taller than the screen. ${bad.length ? bad.length + " to look at" : "all good"}`); process.exit(bad.length ? 1 : 0);
})().catch(e => { console.log("BAD", e.message.slice(0, 300)); process.exit(1); });
