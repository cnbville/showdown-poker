// node read.js <out folder>: the whole school as plain text in reading order, one file per course, for people who check the lessons
const fs = require("fs"), path = require("path"), C = path.join(__dirname, "../content"), out = process.argv[2], P = require("../engine/poker.js"); fs.mkdirSync(out, { recursive: true });
const rows = x => x.map(r => "  | " + r.join(" | ")).join("\n");
const spot = s => `SPOT ${s.id} "${s.title}" (level ${s.difficulty}, ${s.format}, ${s.street}, you ${s.pos}${s.vs ? " vs " + s.vs : ""}, ${s.stack}bb, pot ${s.pot}bb, to call ${s.toCall}bb) hand ${s.hero.join(" ")}${s.board.length ? " board " + s.board.join(" ") : ""}\n  ${s.story}\n${s.options.map(o => `  [${o.grade}] ${o.label}: ${o.why}`).join("\n")}`;
const quiz = (q, n) => `${n} ${q.q}${q.cards ? ` (cards ${q.cards.join(" ")}${q.board ? " board " + q.board.join(" ") : ""})` : ""}\n${q.options.map((o, i) => `  ${i === q.answer ? "[RIGHT]" : "[ ]"} ${o}`).join("\n")}\n  why: ${q.why}`;
function block(b) {
  switch (b.t) {
    case "lead": return "LEAD " + b.text; case "p": return b.text; case "h": return "## " + b.text;
    case "list": return b.items.map(x => "- " + x).join("\n"); case "steps": return b.items.map((x, i) => `${i + 1}. ${x.title}: ${x.text}`).join("\n");
    case "callout": return `CALLOUT(${b.tone}) ${b.title}: ${b.text}`; case "terms": return "TERMS\n" + b.items.map(x => `  ${x.term} = ${x.def}`).join("\n");
    case "table": return `TABLE\n${rows([b.head, ...b.rows])}${b.caption ? "\n  caption: " + b.caption : ""}`; case "formula": return `FORMULA ${b.name}: ${b.expr}\n${b.lines.map(x => "  - " + x).join("\n")}`;
    case "cards": return `CARDS ${b.cards.join(" ")} ${b.name || ""} ${b.label || ""} ${b.caption || ""}`; case "hand": return `HAND you ${b.hero.join(" ")} board ${b.board.join(" ")} (${P.best([...b.hero, ...b.board]).name}) ${b.caption || ""}`;
    case "showdown": return `SHOWDOWN board ${b.board.join(" ")} ${b.players.map(p => `${p.name} ${p.cards.join(" ")}`).join(", ")} ${b.caption || ""}`;
    case "quiz": return quiz(b, "QUIZ"); case "spot": return spot(b); case "widget": return "WIDGET " + JSON.stringify({ ...b, t: undefined });
  }
  return JSON.stringify(b);
}
const order = JSON.parse(fs.readFileSync(path.join(C, "_syllabus.json"))).courses.map(c => c.id);
order.forEach((id, i) => { const c = JSON.parse(fs.readFileSync(path.join(C, id + ".json")));
  const t = [`COURSE ${i + 1} ${c.title} (${c.level}) [${c.id}]`, c.tagline, c.about, ...c.lessons.flatMap((l, k) => [`\n=== LESSON ${i + 1}.${k + 1} ${l.title} [${l.id}]`, l.summary, "GOALS " + l.goals.join(" / "), ...l.blocks.map(block), ...l.check.map((q, n) => quiz(q, "CHECK " + (n + 1)))]), "\n=== SPOTS AT THE END OF THE COURSE", ...c.spots.map(spot)].join("\n");
  fs.writeFileSync(path.join(out, `${i + 1}-${id}.txt`), t + "\n"); });
const g = JSON.parse(fs.readFileSync(path.join(C, "_glossary.json"))).terms; fs.writeFileSync(path.join(out, "glossary.txt"), g.map(t => `${t.term} (${t.tag}) = ${t.def}`).join("\n") + "\n");
