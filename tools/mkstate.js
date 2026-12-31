// a student part of the way through the real courses, for screenshots: node mkstate.js > state-real.json. With "tapes" behind it only Wanda's tapes are written there again
const fs = require("fs"), path = require("path"), C = path.join(__dirname, "..", "content"), day = 864e5, now = Date.now();
const S = JSON.parse(fs.readFileSync(path.join(C, "_syllabus.json"))).courses, key = t => new Date(t).toISOString().slice(0, 10);
const s = { v: 2, epoch: 0, name: "Cleo", board: false, last: S[2].lessons[1].id, at: { name: 1, board: 0, last: 1 }, days: {}, lessons: {}, exams: {}, certs: {}, miss: {}, drills: { winner: { n: 30, right: 24, streak: 3, best: 9 }, preflop: { n: 20, right: 13, streak: 1, best: 5 }, spots: { n: 16, right: 9, streak: 0, best: 4 } }, spots: {}, daily: {}, play: { hands: 14, net: 23, best: 22, total: 31 } };
[0, 1, 2, 3, 5, 6, 8, 9, 12, 15, 16, 20, 22].forEach((d, i) => s.days[key(now - d * day)] = 20 + (i * 37) % 90);
S.slice(0, 2).forEach((c, i) => { c.lessons.forEach(l => s.lessons[l.id] = { best: 100, done: now - 5 * day, tries: 1 }); s.exams[c.id] = { best: 92, tries: 1 }; s.certs[c.id] = now - (6 - i) * day; });
S[2].lessons.slice(0, 2).forEach(l => s.lessons[l.id] = { best: 100, done: now - day, tries: 1 });
s.miss[`${S[2].lessons[1].id}:0`] = { b: 0, due: key(now), at: 1 }; s.miss[`${S[1].lessons[1].id}:1`] = { b: 1, due: key(now + 2 * day), at: 3 };
s.career = require("./story-state.js")(); // the career, half way
s.tapes = tapes(); // 6 of Wanda's tapes are over, at one the chair is still free, one is half watched with a wrong answer. 3 nights of the last week are solved, 5 envelopes are open, and 8 calls of "Floor!" are decided
function tapes() {
  const Tp = require("../site/js/tapes.js"), w = { School: {} }, out = {}; new Function("window", fs.readFileSync(path.join(__dirname, "../site/content/tapes.js"), "utf8"))(w); Tp.use(w.School);
  for (let n = 1; n < 9; n++) { const c = Tp.byN(n), p = { q: 0, by: [], no: [], e: n % 3 === 2 ? 1 : 0, h: 0, m: Tp.telling(c).slice(0, n % 3 ? 2 : 1), s: c.H.map((h, k) => k), g: n < 7 ? [1, n % 2, 1] : [] }; if (n === 8) { Object.assign(p, { s: [0, 1, 2], m: [1], e: 1 }); const r = Tp.step(c, p).right; p.no = [Tp.options(c, p).find(x => Array.isArray(r) ? !r.includes(x) : x !== r)]; } else { for (let s; !p.ok && (s = Tp.step(c, p));) Tp.answer(c, p, s.k === "who" ? s.right.find(x => !p.by.includes(x)) : s.right); p.at = 1767e9 + n * 1e6; } out[n] = p; }
  // of the last week the first 3 nights are over, and on Thursday the first tape has a wrong answer
  const Wk = require("../site/js/week.js"); new Function("window", fs.readFileSync(path.join(__dirname, "../site/content/week.js"), "utf8"))(w); Wk.use(w.School.week); const over = (c, e) => ({ q: c.Q.length, by: [], no: [], e, h: 0, m: [], s: (c.H || []).map((h, k) => k), g: [], ok: 1, at: 1767e9 + c.n * 1e6 });
  for (let k = 1; k < 4; k++) { for (const c of Wk.of(k)) out[c.n] = over(c, c.n % 3 ? 0 : 1); out[Wk.WALL + k] = over(Wk.wall(k), 0); } out[73] = { q: 0, by: [], no: [2], e: 1, h: 0, m: [], s: [0, 1, 2], g: [] };
  for (let n = 1; n < 7; n++) out[110 + n] = { q: 0, by: [], no: [], e: n % 3 ? 1 : 2, ok: n < 6 ? 1 : 0, h: n < 6 ? 11 + n : 0, m: [], s: [], g: n < 6 ? [1, n % 2, n % 3 ? 1 : 0] : [0, 0, 0], at: 1767e9 + n * 2e6 }; // 5 envelopes are open, the 6th did not work
  // of the night with the black jacket 8 calls are decided, one of them with the bell, and at the 9th one question is asked
  const Fl = require("../site/js/floor.js"); require("../site/tales/floor.js"); for (let k = 1; k < 10; k++) { const c = Fl.call(k), p = Fl.fresh(); Fl.ask(c, p, 0); if (k < 9) { while (!p.ok) { const q = Fl.asked(c, p); Fl.decide(c, p, k === 5 && !p.q ? 2 : Fl.right(q)); } p.at = 1767e9 + k * 3e6; } out[Fl.key(k)] = p; }
  // of the winter with Loni 9 tables are over: agreed, played, stopped once more. At the 10th the strip of paper lies on the table
  const H = require("../site/js/handshake.js"); require("../site/tales/handshake.js"); for (let k = 1; k < 11; k++) { const t = H.byN(k), F = H.facts(t), p = H.fresh(t); H.guess(t, p, k % 4 ? F.fair : F.low); if (k < 10) { while (H.stage(t, p) === "ask") H.reply(t, p, k % 3 ? 0 : 1); if (H.stage(t, p) === "number") { if (k === 7) H.go(t, p); else { H.name(t, p, F.most + (k % 2 ? 20 : 0)); if (!H.how(p)) H.take(t, p); } } while (H.stage(t, p) === "ask") H.reply(t, p, 0); if (H.stage(t, p) === "play") H.played(t, p, 2); p.at = 1767e9 + k * 4e6; } out[H.key(k)] = p; }
  return out;
}
if (process.argv.includes("tapes")) { const f = path.join(__dirname, "state-real.json"), old = JSON.parse(fs.readFileSync(f, "utf8")); old.tapes = s.tapes; fs.writeFileSync(f, JSON.stringify(old) + "\n"); } // only this part again, in its place
else console.log(JSON.stringify(s));
