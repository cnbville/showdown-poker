// npm test: the quick checks that every new version has to pass, side by side. The longer ones are listed in the README
const { spawn } = require("child_process"), fs = require("fs"), path = require("path"), root = path.join(__dirname, ".."), W = 3;
const courses = fs.readdirSync(path.join(root, "content")).filter(f => /^([a-z].*|_glossary)\.json$/.test(f)).map(f => "content/" + f);
const JOBS = [
  ["every page and path", "tools/t/flow.js", "site"], ["the words that explain themselves", "tools/t/words.js", "site"], ["updates in the Mac app", "tools/t/update.js", "site"], ["the ten hands", "tools/t/ranks.js", "site"], ["the first day", "tools/t/newcomer.js", "site"], ["the coach is in sight", "tools/t/heard.js", "site", "390x664,984x614", "12"], ["nothing covers anything at a table", "tools/t/oval.js", "site", "--only=table-sng", "--sizes=375x548,390x664,430x800,844x390,984x614,1024x768,1200x657,1320x868"],
  ["the engine", "tools/test-poker.js", path.join(root, "engine", "poker.js")], ["the rules at the table", "tools/test-table.js", "5000"], ["the computer players", "tools/test-bots.js", "3000"],
  ["the coach against the lessons", "tools/test-coach.js", "lessons"], ["the words of the coach against its numbers", "tools/test-coach.js", "words", "400"], ["the practice table", "tools/test-play.js", "10000"], ["every option there played out", "tools/test-duel.js", "20000"], ["the same with few chips", "tools/test-duel.js", "10000", "--have=24,176"], ["the same against few chips", "tools/test-duel.js", "10000", "--have=176,24"], ["the drills", "tools/t/gen.js", "200"], ...courses.map(f => [f, "tools/validate.js", f])];
let next = 0, bad = 0;
const work = async () => { while (next < JOBS.length) { const [name, ...command] = JOBS[next++], from = Date.now(); let said = "";
  const code = await new Promise(done => { const p = spawn(process.execPath, ["-r", "./tools/seed.js", ...command], { cwd: root }); for (const s of [p.stdout, p.stderr]) s.on("data", d => { said += d; }); p.on("close", done); });
  if (code) bad++; console.log(`${code ? "FAILED" : "ok    "}  ${name}  ${((Date.now() - from) / 1000).toFixed(1)} s`); if (code) console.log(said.split("\n").slice(-40).join("\n")); } };
Promise.all(Array.from({ length: W }, work)).then(() => { console.log(bad ? `${bad} of ${JOBS.length} failed` : `all ${JOBS.length} good`); process.exit(bad ? 1 : 0); });
