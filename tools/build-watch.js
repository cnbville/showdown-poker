/* content/_watch.js -> site/content/watch.js: hands become records, and everything that can be checked is checked.
   A hand can allow single moves of yours that the coach calls "ok" and not "best" (okay: [move]); the text then says so.
   node tools/build-watch.js [-v]   (-v prints every step next to the facts of the table) */
const fs = require("fs"), path = require("path"), { make, facts, T, Co, P } = require("./hand.js"), src = require("../content/_watch.js"), v = process.argv.includes("-v");
global.window = {}; const dir = path.join(__dirname, "../site/content"); fs.readdirSync(dir).filter(f => /^\d\d/.test(f)).sort().forEach(f => (0, eval)(fs.readFileSync(path.join(dir, f), "utf8"))); const S = window.School;
let bad = 0; const no = (id, m) => { bad++; console.log("BAD " + id + ": " + m); }, W = { f: "fold", k: "check", c: "call", b: "raise", r: "raise" };
const out = src.map(x => {
  const c = S.courses.find(c => c.id === x.course), l = c && c.lessons.find(l => l.id === x.lesson); if (!l) no(x.id, "no lesson " + x.lesson);
  const hands = x.hands.map((h, i) => { const r = make(h); r.a.forEach((m, k) => { if (m[0] !== r.y) return; const g = Co.grade(T.replay(r, k), r.y, W[m[1]], m[2], true); if (g.grade !== "best" && !(g.grade === "ok" && (h.okay || []).includes(k))) no(x.id, `hand ${i} move ${k}: the coach says ${g.best.a} ${g.best.to || ""}, not ${m}. ${g.why}`); }); return r; });
  let h = 0, was = -1; const steps = x.steps.map((s, j) => {
    if (s.h != null && s.h !== h) { h = s.h; was = -1; } const r = hands[h], n = r.a.length, at = s.at === 99 ? n + 1 : s.at, w = `${x.id} step ${j + 1}`; if (at < was || at > n + 1) no(w, "goes back in time: " + at); was = at;
    const t = T.replay(r, at), text = s.say || s.ask; if (!text || text.length > 330) no(w, "text " + (text || "").length); if (/[–—]/.test(JSON.stringify(s))) no(w, "a dash"); if (/\b(he|she|him|her|his|hers)\b/i.test(JSON.stringify(s))) no(w, "he or she");
    if (s.ask) { if (!s.opts || !s.opts[s.right] || !s.why || s.why.length > 330) no(w, "question"); const mv = r.a[at]; // a question about a move: the right answer is the move that follows
      if (mv && mv[0] === r.y && s.opts.some(o => /^(Fold|Call|Raise|Bet|Check|Move all-in)/.test(o))) { const o = s.opts[s.right], all = t.seats[r.y].stack + t.seats[r.y].in === mv[2], L = T.legal(t), want = { f: "Fold", k: "Check", c: "Call", b: "Bet", r: "Raise" }[mv[1]], num = +(o.match(/[\d,]+/) || ["0"])[0].replace(/,/g, "");
        if (!(o.startsWith(want) || /^Move all-in/.test(o) && all)) no(w, `the answer "${o}" is not the move ${mv}`); if (num && num !== (mv[1] === "c" ? L.call : mv[2])) no(w, `the answer "${o}" has another size than ${mv}`); } }
    (s.hl || []).forEach(k => { if (![...t.board, ...t.seats.flatMap((q, i) => i === r.y || (s.open || []).includes(i) || at > n ? T.pairs(r.c[i]) : [])].includes(k)) no(w, "card not on the table: " + k); }); (s.open || []).forEach(i => { if (r.c[i].length !== 4) no(w, "cards of seat " + i + " are not known"); });
    if (s.cut != null && s.cut > t.board.length) no(w, "cut"); if (s.more && (r.m + r.c.join("")).includes(s.more)) no(w, "more");
    if (v) console.log(`\n${w} at ${at} | ${facts(r)[at].split("\n")[0]}\n   ${text}${s.ask ? `\n   ${s.opts.map((o, i) => (i === s.right ? "[x] " : "[ ] ") + o).join("  ")}\n   ${s.why}` : ""}${s.fig ? "\n   " + s.fig.map(f => f.join(" ")).join(" | ") : ""}`);
    return { ...s, h, at };
  });
  const words = x.steps.reduce((a, s) => a + ((s.say || s.ask) + " " + (s.why || "")).split(/\s+/).length, 0), sec = words / 2.6 + x.steps.filter(s => s.ask).length * 6; if (x.keep.length !== 3) no(x.id, "keep");
  return { id: x.id, course: x.course, lesson: x.lesson, title: x.title, line: x.line, art: x.art, min: Math.max(1, Math.round(sec / 60)), hands, steps, keep: x.keep };
});
if (!bad) { const js = `/* The hands to watch. Built from content/_watch.js by tools/build-watch.js. */\nwindow.School.watch = ${JSON.stringify(out).replace(/</g, "\\u003c")};\n`; fs.writeFileSync(path.join(dir, "watch.js"), js); console.log(`${out.length} hands to watch, ${out.reduce((a, x) => a + x.steps.length, 0)} steps, ${out.reduce((a, x) => a + x.steps.filter(s => s.ask).length, 0)} questions, minutes ${out.map(x => x.min).join(" ")}, ${js.length} bytes`); }
console.log(bad ? bad + " problems" : "all good"); process.exit(bad ? 1 : 0);
