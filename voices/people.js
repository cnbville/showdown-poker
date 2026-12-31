/* What the people at the tables say aloud, and who has which voice.
     node voices/people.js          the list as JSON, for make.py: { more, lines: [{ id, key, tape, voice, speed, text, rate }] }
     node voices/people.js check    has everybody a voice, and is there a voice for everything they say?
   There are 14 voices for everybody. Each of them has read the remarks that can be made at any table (js/talk.js, js/schemes.js). Somebody with a name has one of them for good, a little higher or lower
   than recorded, and has read their own sentences with it: what they say when you come in, before a match, and so on. No sentence with a name or a number of the game in it is here, because nobody can read it before it is known. */
const fs = require("fs"), path = require("path"), SITE = path.join(__dirname, "../site/"), js = f => require(SITE + "js/" + f), { mark } = js("speak.js");
const Pe = js("people.js"), S = js("schemes.js"), Tk = js("talk.js"), Wo = js("words.js"), Pl = js("places.js"), Ca = js("career.js"), Bo = js("bots.js"), CAST = Pe.CAST;
for (const f of fs.readdirSync(SITE + "tales").sort()) if (/\bPl\.add\(/.test(fs.readFileSync(SITE + "tales/" + f, "utf8"))) require(SITE + "tales/" + f);

/* The voices, mixed from those of Kokoro-82M. she, he, they: for whom. old: sounds right for somebody who is not young any more */
const VOICES = {
  hazel: ["af_heart", "she", "old"], stella: ["af_bella:.6,af_sarah:.4", "she"], maud: ["bf_emma", "she", "old"], pia: ["af_kore:.6,af_heart:.4", "she"], lily: ["af_nicole:.5,af_heart:.5", "she"], may: ["af_aoede:.5,af_sarah:.5", "she"], agnes: ["bf_isabella:.6,bf_emma:.4", "she", "old"],
  carl: ["am_michael", "he", "old"], rocco: ["am_fenrir", "he"], arthur: ["bm_george", "he", "old"], toby: ["am_puck", "he"], silas: ["bm_fable:.6,bm_george:.4", "he", "old"], bruce: ["am_onyx:.6,am_michael:.4", "he", "old"], kit: ["am_eric:.5,am_michael:.5", "he"]
};
const NAMES = Object.keys(VOICES), pool = (he, old) => { const L = NAMES.filter(v => VOICES[v][1] === he); return old == null ? L : L.filter(v => !old === !VOICES[v][2]).concat(L.filter(v => !old !== !VOICES[v][2])); };
// the people of the career, chosen by hand: the voice, and how much higher (above 1) or lower it is played
const HAND = {
  joy: ["hazel", .93], sam: ["carl", 1.02], nico: ["toby", 1], edda: ["agnes", .94], gus: ["bruce", 1.03], walt: ["rocco", .94], rita: ["may", 1.02], otis: ["bruce", .93], lou: ["kit", 1.01], magnus: ["arthur", 1], frank: ["silas", .93], priya: ["pia", 1.01], ivy: ["maud", 1.04],
  cleo: ["agnes", 1.02], omar: ["silas", 1.02], yuki: ["lily", 1.04], marta: ["hazel", 1.01], vera: ["stella", 1], theo: ["carl", .94], zoe: ["may", 1.07], lasse: ["toby", 1.05], hart: ["arthur", .95], nell: ["pia", 1.07]
};
// the strangers at the quick tables and in the tournaments, and the 4 people at the table by the lake (esplanade.js), who are known by their name alone
const STRANGERS = { Ada: "she", Bruno: "he", Carla: "she", Dev: "he", Elif: "she", Finn: "he", Greta: "she", Hugo: "he", Ines: "she", Jonas: "he", Kira: "she", Luca: "he", Mona: "she", Nils: "he", Olga: "she", Pavel: "he", Rosa: "she", Sami: "he", Tara: "she", Viktor: "he" };
const number = t => { let h = 7; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 0x9E3779B1) >>> 0; return (h ^ h >>> 13) >>> 0; };
/* Everybody else: people who sit at one table get different voices, as long as there are enough. Old people are a little lower, young ones a little higher */
const who = {}; for (const id in HAND) who[id] = HAND[id];
for (const place of [...new Set(Object.values(CAST).map(p => p.place).filter(Boolean))].sort()) {
  const had = {}; for (const id of Object.keys(CAST).filter(id => CAST[id].place === place && !who[id])) {
    const p = CAST[id], n = +(p.who.match(/^(\d\d)\b/) || [])[1] || [30, 48, 70][(p.face || {}).age || 0], he = p.he === "they" ? number(id) % 2 ? "she" : "he" : p.he, L = pool(he, n > 44), free = L.filter(v => !had[v]), v = free.length ? free[number(id) % Math.min(free.length, 3)] : L[number(id) % L.length];
    had[v] = 1; who[id] = [v, Math.round((n > 64 ? .93 : n > 44 ? .97 : n < 28 ? 1.05 : 1.01) * 100 + number(id + "!") % 3 - 1) / 100];
  }
}
const names = { Raoul: ["rocco", .92], Theodor: ["carl", .96], Henriette: ["agnes", .93], Johanna: ["hazel", 1.02],
  // the people of The Handshake. Resi and Zenzi are twins, and Jonna whispers
  Vinzenz: ["carl", .93], Hartmut: ["bruce", .97], Juri: ["toby", 1.03], Ursel: ["agnes", .96], Sibylle: ["pia", 1.01], Melchior: ["silas", 1], Resi: ["hazel", .96], Zenzi: ["hazel", 1.01], Notker: ["arthur", .94], Balduin: ["rocco", .94], Konstantin: ["silas", .93], Mathilda: ["maud", .97], Jonna: ["lily", 1.05], Fiete: ["kit", .97], Tordis: ["stella", 1.02] }; Object.entries(STRANGERS).forEach(([n, he], i) => { const L = pool(he); names[n] = [L[(i >> 1) % L.length], [1.03, .97, 1][(i >> 1) % 3]]; });

// the people of The Sketchbook (tales/sketchbook.js) are known by their name alone, too. Whoever sits at a table with somebody has another voice than they do. Josepha writes what she wants to say, so nobody reads it
{ const Sk = js("sketch.js"); require(SITE + "tales/sketchbook.js"); const B = Sk.words(), near = n => new Set(B.sheets.filter(t => t.who.includes(n)).flatMap(t => t.who)), used = {};
  for (const [n, p] of Object.entries(B.people)) { const age = +p.who.match(/^(\d\d)\b/)[1], had = new Set([...near(n)].filter(x => names[x]).map(x => names[x][0])), L = pool(p.he, age > 44), free = L.filter(v => !had.has(v)), count = v => (used[v] || 0) + (!VOICES[v][2] === age > 44 ? 3 : 0), v = (free.length ? free : L).slice().sort((x, y) => count(x) - count(y))[0]; used[v] = (used[v] || 0) + 1; names[n] = [v, Math.round((age > 64 ? .93 : age > 44 ? .97 : age < 28 ? 1.05 : 1.01) * 100 + number(n + "!") % 3 - 1) / 100]; } }

const lines = [], seen = new Set(), said = t => typeof t === "string" && t && t[0] !== "*" && !/NAME|\{\w+\}/.test(t), add = (id, tape, voice, speed, key, t, rate) => { if (!said(t) || seen.has(key)) return; seen.add(key); lines.push({ id, key, tape, voice: VOICES[voice][0], speed, text: t, ...(rate && rate !== 1 ? { rate } : {}) }); };
const remarks = new Set(), walk = o => { if (typeof o === "string") { if (said(o)) remarks.add(o); } else if (o && typeof o === "object") Object.values(o).forEach(walk); }; walk(Tk.LINES); walk(S.WORDS); walk(S.LINES);
for (const v of NAMES) for (const t of remarks) add(`${v}: ${t}`, v, v, .92, `${v}:${mark(t)}`, t);
// their own sentences. A tape for the career, and one for every 4 places of the journey
const places = [...new Set(Object.values(CAST).map(p => p.place).filter(Boolean))].sort(), tapeOf = p => p.place ? "journey" + (1 + Math.floor(places.indexOf(p.place) / 4)) : "career";
const OWN = ["first", "up", "down", "seen", "ok"], own = (id, k, t) => add(`${id} ${k}`, tapeOf(CAST[id]), who[id][0], .88, mark(t), t, who[id][1]);
for (const id in CAST) { for (const k of OWN) own(id, k, CAST[id][k]); const D = (Ca.DUELS || {})[id]; if (D) for (const k of ["ask", "win", "lose"]) own(id, k, D[k]); }
// whoever is still there at the second visit has something else to say by then
for (const p of Pl.LIST) for (const id in p.now || {}) for (const k of OWN) own(id, `${k} 2`, p.now[id][k]);
// and what they say at the table in words of their own
for (const id of Object.keys(Wo.WORDS).sort((a, b) => !!CAST[a] - !!CAST[b])) { const w = Wo.WORDS[id], [v, rate] = who[id] || names[id]; [...w.won, ...w.lost, ...w.talk].forEach((x, k) => add(`${id} says ${k + 1}`, CAST[id] ? tapeOf(CAST[id]) : "career", v, .9, mark(x.t), x.t, rate)); }
module.exports = { lines, VOICES, who, names, remarks };

if (require.main === module) {
  const more = { voices: NAMES, who, names, she: pool("she"), he: pool("he") };
  if (process.argv[2] !== "check") process.stdout.write(JSON.stringify({ more, lines }, null, 1) + "\n");
  else {
    const book = JSON.parse(fs.readFileSync(path.join(__dirname, "data/people.json"), "utf8")), bad = lines.filter(x => !book.lines[x.key]), lost = Object.keys(CAST).filter(id => !book.who[id]), other = Object.keys(who).filter(id => book.who[id] && book.who[id][0] !== who[id][0]), alone = Bo.NAMES.filter(n => !book.names[n]), wrong = []; let sec = 0;
    book.tapes.forEach((t, k) => { const size = fs.statSync(path.join(__dirname, `data/${t}.mp3`)).size, own = Object.values(book.lines).filter(l => l[0] === k); if (size % book.frame || own.some(l => (l[1] + l[2]) * book.frame > size)) wrong.push(t); own.forEach(l => { sec += l[2] * book.step; }); });
    console.log(`${Object.keys(CAST).length} people and ${Bo.NAMES.length} strangers, ${NAMES.length} voices, ${lines.length} sentences, ${lines.length - bad.length} of them can be heard, ${Math.round(sec / 60)} minutes`);
    if (bad.length) console.log("Silent until make.py has read them:", bad.slice(0, 40).map(x => x.id).join(", ")); if (lost.length) console.log("Without a voice of their own:", lost.join(", ")); if (other.length) console.log("They have read their sentences with another voice than the list says now:", other.join(", ")); if (alone.length) console.log("Strangers without a voice:", alone.join(", "));
    if (wrong.length) console.log("BAD  a tape does not fit its list:", wrong.join(", ")); process.exit(wrong.length || alone.length || bad.length > lines.length / 10 ? 1 : 0);
  }
}
