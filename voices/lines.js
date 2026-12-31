/* What Sol says aloud: every text of site/tales/sol.js that is always the same. A text with a name or a number in it stays silent, because nobody can read it before it is known.
     node voices/lines.js          the list as JSON, for make.py: [{ id, mark, tape, text }]
     node voices/lines.js check    is there a voice for every one of them, saying what is written there now?
   id: only for people. mark: the fingerprint of the text (site/js/speak.js). tape: the file that the voice lies in. There are a few of them, so that a new sentence only sends one again */
const fs = require("fs"), path = require("path"), { K } = require("../site/tales/sol.js"), { mark } = require("../site/js/speak.js");
const L = [], seen = new Set(), add = (id, tape, t) => { if (typeof t !== "string" || /\{\w+\}/.test(t)) return; const m = mark(t); if (!seen.has(m)) { seen.add(m); L.push({ id, mark: m, tape, text: t }); } };
K.stories.forEach(s => add(s.id, s.at, s.t));
K.talks.forEach((t, i) => { const tape = t.arc ? "chip" : i % 2 ? "talk1" : "talk2"; add(t.id, tape, t.t); t.o.forEach((o, k) => add(`${t.id} answer ${k}`, tape, o[1])); });
for (const k in K.notes) K.notes[k].forEach((t, i) => add(k + i, "notes", t)); K.hello.forEach(([, t], i) => add("hello" + i, "notes", t));
for (const k in K.pacts) K.pacts[k].forEach((t, i) => add(`agreement ${k} ${i}`, "pacts", t));
for (const k in K.ends) if (k !== "offer") K.ends[k].forEach((t, i) => add(k + i, "pacts", t));
for (const k in K.game) [K.game[k]].flat().forEach((t, i) => add(`game ${t.id || k + i}`, "game", t.t || t));
module.exports = L;
if (require.main === module) {
  if (process.argv[2] !== "check") process.stdout.write(JSON.stringify(L, null, 1) + "\n");
  else {
    const book = JSON.parse(fs.readFileSync(path.join(__dirname, "data/sol.json"), "utf8")), bad = L.filter(x => !book.lines[x.mark]), old = Object.keys(book.lines).filter(m => !seen.has(m)), wrong = []; let sec = 0;
    book.tapes.forEach((t, k) => { const size = fs.statSync(path.join(__dirname, `data/${t}.mp3`)).size, own = Object.values(book.lines).filter(l => l[0] === k); if (size % book.frame || own.some(l => (l[1] + l[2]) * book.frame > size)) wrong.push(t); own.forEach(l => { sec += l[2] * book.step; }); });
    console.log(`${L.length} sentences, ${L.length - bad.length} of them with a voice, ${Math.round(sec / 60)} minutes`); if (bad.length) console.log("Silent until make.py has read them:", bad.map(x => x.id).join(", ")); if (old.length) console.log(old.length, "are still on the tapes, but no longer written anywhere"); if (wrong.length) console.log("BAD  a tape does not fit its list:", wrong.join(", ")); process.exit(wrong.length || bad.length > L.length / 10 ? 1 : 0);
  }
}
