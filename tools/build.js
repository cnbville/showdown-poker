// Turns content/*.json into site/content/*.js in syllabus order and lists them in index.html.
const fs = require("fs"), path = require("path"), root = path.join(__dirname, ".."), C = path.join(root, "content"), out = path.join(root, "site", "content");
const order = JSON.parse(fs.readFileSync(path.join(C, "_syllabus.json"))).courses.map(c => c.id).filter(id => fs.existsSync(path.join(C, id + ".json")));
fs.mkdirSync(out, { recursive: true });
fs.copyFileSync(path.join(root, "engine", "poker.js"), path.join(root, "site", "js", "poker.js")); fs.copyFileSync(path.join(root, "engine", "others.js"), path.join(root, "site", "js", "others.js"));
const files = [], terms = new Map(), words = new Map();
// a word is found under its whole name, without the part in brackets, and by the part in brackets
const names = t => { t = t.toLowerCase(); return [t, t.replace(/\s*\(.*?\)/, ""), ...(t.match(/\((.+?)\)/) || []).slice(1)]; };
const add = t => { terms.set(t.term.toLowerCase(), t); [...names(t.term), ...(t.also || [])].forEach(k => { if (k && !words.has(k)) words.set(k, t); }); };
// real multiplication and minus signs in every text
const signs = o => typeof o === "string" ? o.replace(/ x (?=\S)/g, " × ").replace(/ - (?=\S)/g, " − ").replace(/(^|[\s(*])-(?=\d)/g, "$1−") : Array.isArray(o) ? o.map(signs) : o && typeof o === "object" ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, k === "id" ? v : signs(v)])) : o;
const g = path.join(C, "_glossary.json"); if (fs.existsSync(g)) JSON.parse(fs.readFileSync(g)).terms.forEach(t => add({ term: t.term, def: signs(t.def), tag: t.tag, cards: t.cards, lesson: t.lesson, also: t.also }));
// "lesson" is where a word is taught: as the glossary says, otherwise the first lesson that explains it in its own list of words
const taught = (t, lesson) => { const w = names(t.term).slice(0, 2).map(k => words.get(k)).find(Boolean); if (!w) add({ term: t.term, def: t.def, lesson }); else if (!w.lesson) w.lesson = lesson; };
order.forEach((id, i) => {
  const c = signs(JSON.parse(fs.readFileSync(path.join(C, id + ".json")))), name = `${String(i + 1).padStart(2, "0")}-${id}.js`;
  c.lessons.forEach(l => l.blocks.filter(b => b.t === "terms").forEach(b => b.items.forEach(t => taught(t, l.id))));
  fs.writeFileSync(path.join(out, name), `// Course ${i + 1}: ${c.title}\n(window.School = window.School || { courses: [], glossary: [] }).courses.push(${JSON.stringify(c, null, 1)});\n`); files.push(name);
});
fs.writeFileSync(path.join(out, "glossary.js"), `(window.School = window.School || { courses: [], glossary: [] }).glossary = ${JSON.stringify([...terms.values()].sort((a, b) => a.term.localeCompare(b.term)), null, 1)};\n`); files.push("glossary.js", "watch.js", "tapes.js", "week.js");
const p = path.join(root, "site", "index.html"); let h = fs.readFileSync(p, "utf8");
h = h.replace(/<!-- courses -->[\s\S]*?(?=<script src="js\/ui\.js">)/, `<!-- courses -->\n${files.map(f => `<script src="content/${f}"></script>`).join("\n")}\n`); fs.writeFileSync(p, h);
console.log(files.join(" "), terms.size, "terms");
require("./build-tapes.js"); // the tapes of Wanda
require("./build-week.js"); // the long case behind them
require("./build-watch.js"); // the hands to watch
const old = fs.readdirSync(out).filter(f => !files.includes(f)); if (old.length) console.log("no longer used in site/content:", old.join(" "));
