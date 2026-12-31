/* Student progress. Always kept in this browser; also synced to the student's own private
   place in the artifact's database when the page is opened signed in on claude.ai. */
(function () {
"use strict";
const KEY = "showdown-school";
const listeners = new Set();
const blank = () => ({ v: 2, epoch: 0, name: "", board: false, last: "", start: "", at: { name: 0, board: 0, last: 0, start: 0 }, days: {}, lessons: {}, exams: {}, certs: {}, miss: {}, drills: {}, spots: {}, daily: {}, today: { day: "", marks: [] }, play: { hands: 0, net: 0, best: 0, total: 0, matches: 0, won: 0 },
  // the full table: hands, result in big blinds, moves graded, points, moves by topic; tournaments; guessed players; tables won, by table. week: the challenge, by week. watch: hands watched
  // luck: k hands outside of tournaments measured, their result, and what luck did in all-ins (ai of them), in big blinds
  table: { hands: 0, net: 0, n: 0, p: 0, topics: {}, sng: 0, won: 0, paid: 0, guess: 0, right: 0, home: 0, mixed: 0, tough: 0, wild: 0, night: 0, omaha: 0, k: 0, res: 0, luck: 0, ai: 0 }, week: {}, watch: {},
  // hands at the edge of the opening charts [asked, right, right in a row, day]; the 60-second sprint; cards of the deck with the time they were earned
  cells: {}, sprint: { best: 0, n: 0, at: 0 }, cards: {},
  // plans laid on the table (faceup.js), by situation: [plans, the lowest price of a first plan, the last one, day], prices in tenths of a chip
  faceup: {},
  // the climb: years finished, the most money at the end of one, the best room (1 to 5); the year that is being played, and when it was changed
  climb: { n: 0, best: 0, top: 0, run: null, at: 0 },
  // the tournaments (circuit.js): how many were open beyond the first when they still had to be opened one by one, the best place and the wins at each, by its id
  circuit: { top: 0, best: {}, won: {}, today: { day: "", best: 0 } },
  /* the big tournament (big.js). n: by size [how many you have played, prizes, wins, best place]. list: the last 10, each { at, z: its size, p: your place, h: your hands, c: decisions like the coach in percent, l: who got a prize [person, points], you are -1 }.
     had: its tasks [how often you had it, how often it was done]. met: what you have seen of its people [hands, entered, raised, bets, calls, showdowns] */
  big: { n: {}, list: [], had: {}, met: {} },
  // difficult hands (trainer.js), by situation: hands, decisions, the best ones among them, big blinds given away, and what the last 20 decisions gave away
  hard: {},
  // the career (career.js): the one that is being played and when it was changed, how many were played to the end, the fewest nights that took, free trips on the night train (train.js): the one that is running, how many there were, the most stops, the whole trips and the most miles, and what the conductor has told so far, each with your answer (tales/train.js)
  career: { run: null, at: 0, n: 0, best: 0, trip: null, trips: 0, far: 0, whole: 0, miles: 0, said: [] },
  // schemes of people at the table (schemes.js), by their id: how often found out, how often one failed that you knew, when the first was found, whose it was, and how often you have used it yourself
  schemes: {},
  // the tapes (tapes.js), by their number: what you have answered, marked and seen, and how your own hands went. at: when it was solved
  tapes: {},
  // the plan: sessions a week, minutes each, when that was chosen; the week it is made for, when, its tasks [kind, what, how many, counted from, session], and earlier weeks [week, done, of]
  plan: { days: 0, min: 0, at: 0, wk: "", made: 0, list: [], past: [] } });
const isDay = k => typeof k === "string" && /^\d{4}-\d\d-\d\d$/.test(k), isWeek = k => typeof k === "string" && /^\d{4}-\d\d$/.test(k);
const isObj = o => o && typeof o === "object" && !Array.isArray(o);
// the same text for the same progress, whatever order it was written in
const canon = x => Array.isArray(x) ? `[${x.map(canon)}]` : isObj(x) ? `{${Object.keys(x).sort().map(k => JSON.stringify(k) + ":" + canon(x[k]))}}` : JSON.stringify(x);

function clean(raw) {
  const s = blank(); if (!isObj(raw)) return s;
  s.epoch = Number.isFinite(raw.epoch) ? raw.epoch : 0;
  s.name = typeof raw.name === "string" ? raw.name.slice(0, 40) : "";
  s.board = raw.board === true; s.last = typeof raw.last === "string" ? raw.last : ""; s.start = typeof raw.start === "string" ? raw.start : "";
  const n = x => Number.isFinite(x) ? x : 0;
  if (isObj(raw.at)) for (const k in s.at) s.at[k] = n(raw.at[k]);
  if (isObj(raw.days)) for (const k in raw.days) if (isDay(k)) s.days[k] = Math.max(0, n(raw.days[k]));
  if (isObj(raw.exams)) for (const k in raw.exams) { const x = raw.exams[k]; if (isObj(x)) s.exams[k] = { best: n(x.best), tries: n(x.tries) }; }
  if (isObj(raw.miss)) for (const k in raw.miss) { const x = raw.miss[k]; if (isObj(x)) s.miss[k] = { b: n(x.b), due: isDay(x.due) ? x.due : "", at: n(x.at) }; }
  if (isObj(raw.lessons)) for (const k in raw.lessons) { const l = raw.lessons[k]; if (isObj(l)) s.lessons[k] = { best: n(l.best), done: n(l.done), tries: n(l.tries) }; }
  if (isObj(raw.drills)) for (const k in raw.drills) { const d = raw.drills[k]; if (isObj(d)) s.drills[k] = { n: n(d.n), right: n(d.right), streak: n(d.streak), best: n(d.best) }; }
  if (isObj(raw.spots)) for (const k in raw.spots) { const p = raw.spots[k]; if (isObj(p) && ["best", "ok", "mistake"].includes(p.g)) s.spots[k] = { g: p.g, at: n(p.at) }; }
  if (isObj(raw.daily)) for (const k in raw.daily) if (isDay(k)) s.daily[k] = n(raw.daily[k]);
  if (isObj(raw.today) && isDay(raw.today.day) && Array.isArray(raw.today.marks)) s.today = { day: raw.today.day, marks: raw.today.marks.slice(0, 5).map(n) };
  if (isObj(raw.play)) for (const k in s.play) s.play[k] = n(raw.play[k]);
  if (isObj(raw.certs)) for (const k in raw.certs) s.certs[k] = n(raw.certs[k]);
  if (isObj(raw.table)) { for (const k in s.table) if (k !== "topics") s.table[k] = n(raw.table[k]); if (isObj(raw.table.topics)) for (const k in raw.table.topics) { const t = raw.table.topics[k]; if (isObj(t)) s.table.topics[k] = { n: n(t.n), p: n(t.p) }; } }
  if (isObj(raw.week)) for (const k in raw.week) { const w = raw.week[k]; if (isWeek(k) && isObj(w)) s.week[k] = { score: n(w.score), net: n(w.net), at: n(w.at), ...(Array.isArray(w.h) ? { h: w.h.slice(0, 10).filter(Array.isArray).map(x => [n(x[0]), n(x[1])]) } : {}) }; }
  if (isObj(raw.watch)) for (const k in raw.watch) s.watch[k] = n(raw.watch[k]);
  if (isObj(raw.cells)) for (const k in raw.cells) { const c = raw.cells[k]; if (/^(UTG|HJ|CO|BTN|SB)-[AKQJT2-9]{2}[so]?$|^(HJ|CO|BTN|SB|BB)[<!](UTG|HJ|CO|BTN|SB)$|^(UTG|HJ|CO|BTN|SB)!$/.test(k) && Array.isArray(c)) s.cells[k] = [n(c[0]), n(c[1]), n(c[2]), n(c[3])]; }
  if (isObj(raw.faceup)) for (const k in raw.faceup) { const c = raw.faceup[k]; if (/^[ctbfw]\d{1,2}$/.test(k) && Array.isArray(c) && n(c[0]) > 0) s.faceup[k] = [0, 1, 2, 3].map(j => Math.max(0, Math.round(n(c[j])))); }
  if (isObj(raw.sprint)) for (const k in s.sprint) s.sprint[k] = n(raw.sprint[k]);
  if (isObj(raw.cards)) for (const k in raw.cards) if (/^[A2-9TJQK][shdc]$/.test(k) && n(raw.cards[k])) s.cards[k] = n(raw.cards[k]);
  if (isObj(raw.circuit)) { const c = raw.circuit, id = k => /^[a-z]{2,12}$/.test(k); s.circuit.top = Math.max(0, Math.min(20, Math.round(n(c.top)))); for (const f of ["best", "won"]) if (isObj(c[f])) for (const k in c[f]) if (id(k) && n(c[f][k]) > 0) s.circuit[f][k] = Math.round(n(c[f][k])); if (isObj(c.today) && isDay(c.today.day)) s.circuit.today = { day: c.today.day, best: Math.max(0, Math.round(n(c.today.best))) }; }
  if (isObj(raw.big)) { const g = raw.big, o = s.big, c = (v, hi) => Math.max(0, Math.min(hi, Math.round(n(v)))), Z = ["small", "middle", "large"];
    if (isObj(g.n)) for (const z of Z) if (Array.isArray(g.n[z])) o.n[z] = [0, 1, 2, 3].map(k => c(g.n[z][k], 1e6));
    if (Array.isArray(g.list)) o.list = g.list.filter(x => isObj(x) && n(x.at) > 0 && Z.includes(x.z)).sort((x, y) => x.at - y.at).slice(-10).map(x => ({ at: x.at, z: x.z, p: c(x.p, 999), h: c(x.h, 1e5), c: c(x.c, 100), l: (Array.isArray(x.l) ? x.l : []).filter(Array.isArray).slice(0, 15).map(y => [Math.max(-1, Math.min(179, Math.round(n(y[0])))), c(y[1], 1e5)]) }));
    if (isObj(g.had)) for (const k in g.had) if (/^[a-z]-[a-z]{2,8}$/.test(k) && Array.isArray(g.had[k])) o.had[k] = [c(g.had[k][0], 1e6), c(g.had[k][1], 1e6)];
    if (isObj(g.met)) for (const k in g.met) if (/^\d{1,3}$/.test(k) && +k < 180 && Array.isArray(g.met[k])) o.met[k] = [0, 1, 2, 3, 4, 5].map(j => c(g.met[k][j], 1e6)); }
  if (isObj(raw.hard)) for (const k in raw.hard) { const x = raw.hard[k], c = v => Math.max(0, n(v)); if (/^[a-z]{2,12}$/.test(k) && isObj(x)) s.hard[k] = { h: c(x.h), n: c(x.n), b: c(x.b), c: c(x.c), r: Array.isArray(x.r) ? x.r.slice(-20).map(c) : [] }; }
  if (isObj(raw.climb)) { for (const k of ["n", "best", "top", "at"]) s.climb[k] = n(raw.climb[k]); if (isObj(raw.climb.run) && JSON.stringify(raw.climb.run).length < 9000) s.climb.run = JSON.parse(JSON.stringify(raw.climb.run)); }
  if (isObj(raw.career)) { const c = raw.career, o = s.career; for (const k of ["at", "n", "best", "trips", "far", "whole", "miles"]) o[k] = Math.max(0, n(c[k])); for (const k of ["run", "trip"]) if (isObj(c[k]) && JSON.stringify(c[k]).length < 200000) o[k] = JSON.parse(JSON.stringify(c[k])); if (Array.isArray(c.said)) o.said = c.said.filter(t => typeof t === "string" && /^[a-z]{2,12}:\d$/.test(t)).slice(0, 300); }
  if (isObj(raw.schemes)) for (const k in raw.schemes) { const x = raw.schemes[k], c = v => Math.max(0, Math.round(n(v))); if (/^[a-z]{2,12}$/.test(k) && Array.isArray(x)) s.schemes[k] = [c(x[0]), c(x[1]), c(x[2]), typeof x[3] === "string" ? x[3].slice(0, 20) : "", ...(c(x[4]) ? [c(x[4])] : [])]; }
  if (isObj(raw.tapes)) for (const k in raw.tapes) { const x = raw.tapes[k], c = v => Math.max(0, Math.round(n(v))), l = (a, m) => Array.isArray(a) ? a.filter(Number.isFinite).slice(0, m).map(v => Math.max(-1, Math.round(v))) : []; if (/^\d{1,3}$/.test(k) && isObj(x)) s.tapes[k] = { q: c(x.q), by: l(x.by, 4), no: Array.isArray(x.no) ? x.no.filter(v => Number.isInteger(v) || typeof v === "string" && /^[a-z]{0,12}$/.test(v)).slice(0, 9) : [], e: c(x.e), ok: x.ok ? 1 : 0, m: l(x.m, 12), s: l(x.s, 12), h: c(x.h), g: l(x.g, 3), at: c(x.at) }; }
  if (isObj(raw.plan)) {
    const p = raw.plan, q = s.plan; for (const k of ["days", "min", "at", "made"]) q[k] = n(p[k]); if (isWeek(p.wk)) q.wk = p.wk;
    if (Array.isArray(p.list)) q.list = p.list.filter(t => Array.isArray(t) && typeof t[0] === "string").slice(0, 80).map(t => [t[0].slice(0, 12), typeof t[1] === "string" ? t[1].slice(0, 60) : "", n(t[2]), n(t[3]), n(t[4])]);
    if (Array.isArray(p.past)) q.past = p.past.filter(x => Array.isArray(x) && isWeek(x[0])).slice(0, 12).map(x => [x[0], n(x[1]), n(x[2])]);
  }
  return s;
}
// Two copies of one student's progress become one. A reset (higher epoch) wins outright.
function merge(a, b) {
  if (a.epoch !== b.epoch) return clean(a.epoch > b.epoch ? a : b);
  const m = clean(a);
  // single settings: the copy that changed last decides
  const newer = k => b.at[k] > a.at[k]; m.name = newer("name") ? b.name : a.name || b.name; m.board = newer("board") ? b.board : a.board; m.last = newer("last") ? b.last : a.last || b.last; m.start = newer("start") ? b.start : a.start || b.start;
  for (const k in m.at) m.at[k] = Math.max(a.at[k], b.at[k]);
  for (const k in b.exams) { const x = m.exams[k], y = b.exams[k]; m.exams[k] = x ? { best: Math.max(x.best, y.best), tries: Math.max(x.tries, y.tries) } : { ...y }; }
  for (const k in b.miss) { const x = m.miss[k], y = b.miss[k]; if (!x || y.at > x.at) m.miss[k] = { ...y }; }
  for (const k in b.days) m.days[k] = Math.max(m.days[k] || 0, b.days[k]);
  for (const k in b.daily) m.daily[k] = Math.max(m.daily[k] || 0, b.daily[k]);
  if (b.today.day > m.today.day || (b.today.day === m.today.day && b.today.marks.length > m.today.marks.length)) m.today = { day: b.today.day, marks: b.today.marks.slice() };
  for (const k in b.lessons) { const x = m.lessons[k], y = b.lessons[k]; m.lessons[k] = !x ? { ...y } : { best: Math.max(x.best, y.best), done: x.done && y.done ? Math.min(x.done, y.done) : x.done || y.done, tries: Math.max(x.tries, y.tries) }; }
  for (const k in b.drills) { const x = m.drills[k], y = b.drills[k]; if (!x || y.n > x.n) m.drills[k] = { ...y, best: Math.max(y.best, x ? x.best : 0) }; else x.best = Math.max(x.best, y.best); }
  for (const k in b.spots) { const x = m.spots[k], y = b.spots[k]; if (!x || y.at > x.at) m.spots[k] = { ...y }; }
  for (const k in b.hard) { const x = m.hard[k], y = b.hard[k]; if (!x || y.n > x.n) m.hard[k] = { ...y, r: y.r.slice() }; }
  if (b.play.hands > m.play.hands) m.play = { ...b.play };
  for (const k in b.certs) m.certs[k] = m.certs[k] ? Math.min(m.certs[k], b.certs[k]) : b.certs[k];
  { const x = m.table, y = b.table, big = y.hands > x.hands ? y : x; m.table = { ...big, topics: { ...big.topics } }; for (const k of ["sng", "won", "paid", "guess", "right", "home", "mixed", "tough", "wild", "night", "omaha"]) m.table[k] = Math.max(x[k] || 0, y[k] || 0); }
  { const x = m.circuit, y = b.circuit; x.top = Math.max(x.top, y.top); for (const k in y.best) x.best[k] = x.best[k] ? Math.min(x.best[k], y.best[k]) : y.best[k]; for (const k in y.won) x.won[k] = Math.max(x.won[k] || 0, y.won[k]); const t = y.today || { day: "", best: 0 }; if (t.day > x.today.day) x.today = { ...t }; else if (t.day === x.today.day && t.best && (!x.today.best || t.best < x.today.best)) x.today.best = t.best; }
  { const x = m.big, y = b.big, most = (f, g) => { for (const k in y[f]) x[f][k] = x[f][k] ? g(x[f][k], y[f][k]) : y[f][k].slice(); }, at = new Set(x.list.map(t => t.at)); most("n", (p, q) => [0, 1, 2].map(j => Math.max(p[j], q[j])).concat(Math.min(p[3] || 999, q[3] || 999) % 999)); most("had", (p, q) => p.map((v, j) => Math.max(v, q[j]))); most("met", (p, q) => q[0] > p[0] ? q.slice() : p);
    x.list = [...x.list, ...y.list.filter(t => !at.has(t.at)).map(t => ({ ...t, l: t.l.map(z => z.slice()) }))].sort((p, q) => p.at - q.at).slice(-10); }
  for (const k in b.week) { const x = m.week[k], y = b.week[k]; if (!x || y.at < x.at) m.week[k] = { ...y }; } // the first try is the one that counts
  for (const k in b.watch) m.watch[k] = m.watch[k] ? Math.min(m.watch[k], b.watch[k]) : b.watch[k];
  for (const k in b.cells) { const x = m.cells[k], y = b.cells[k]; if (!x || (y[0] - x[0] || y[3] - x[3] || y[1] - x[1] || y[2] - x[2]) > 0) m.cells[k] = y.slice(); } // the copy with more answers
  for (const k in b.faceup) { const x = m.faceup[k], y = b.faceup[k]; m.faceup[k] = x ? [Math.max(x[0], y[0]), Math.min(x[1], y[1]), (y[3] > x[3] ? y : x)[2], Math.max(x[3], y[3])] : y.slice(); }
  for (const k in m.sprint) m.sprint[k] = Math.max(a.sprint[k], b.sprint[k]);
  for (const k in b.cards) m.cards[k] = m.cards[k] ? Math.min(m.cards[k], b.cards[k]) : b.cards[k];
  { const x = a.climb, y = b.climb, late = y.at > x.at ? y : x; m.climb = { n: Math.max(x.n, y.n), best: Math.max(x.best, y.best), top: Math.max(x.top, y.top), at: late.at, run: late.run ? JSON.parse(JSON.stringify(late.run)) : null }; }
  { const x = a.career, y = b.career, late = y.at > x.at ? y : x, copy = o => o ? JSON.parse(JSON.stringify(o)) : null; m.career = { run: copy(late.run), at: late.at, n: Math.max(x.n, y.n), best: Math.min(x.best || Infinity, y.best || Infinity) || 0, trip: copy(late.trip), trips: Math.max(x.trips, y.trips), far: Math.max(x.far, y.far), whole: Math.max(x.whole, y.whole), miles: Math.max(x.miles, y.miles), said: [...new Map([...x.said, ...y.said].map(t => [t.split(":")[0], t])).values()] }; if (!Number.isFinite(m.career.best)) m.career.best = 0; }
  for (const k in b.schemes) { const x = m.schemes[k], y = b.schemes[k], old = !x || y[2] && (!x[2] || y[2] < x[2]) ? y : x; const mine = Math.max(x && x[4] || 0, y[4] || 0); m.schemes[k] = x ? [Math.max(x[0], y[0]), Math.max(x[1], y[1]), old[2], old[3], ...(mine ? [mine] : [])] : y.slice(); }
  for (const k in b.tapes) { const x = m.tapes[k], y = b.tapes[k], v = t => (t.ok ? 1000 : 0) + 100 * t.g.length + 20 * t.q + t.s.length; if (!x || v(y) > v(x) || v(y) === v(x) && y.at < x.at) m.tapes[k] = JSON.parse(JSON.stringify(y)); }
  { // the plan chosen last counts; of the same plan the later week; and within a week the list that was made first, with any session added to it
    const x = m.plan, y = b.plan, past = {}, take = y.at !== x.at ? y.at > x.at : y.wk !== x.wk ? y.wk > x.wk : y.made !== x.made ? y.made > 0 && (!x.made || y.made < x.made) : y.list.length > x.list.length;
    [...x.past, ...y.past].forEach(r => { if (!past[r[0]] || r[1] > past[r[0]][1]) past[r[0]] = r; }); m.plan = { ...(take ? y : x), past: Object.values(past).sort((r, s) => r[0] < s[0] ? 1 : -1).slice(0, 12) }; }
  return m;
}

/* ---------- this browser ---------- */
const listed = (o, by) => Object.entries(o).map(([id, x]) => ({ id, ...x })).sort(by);
let saved = null; try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
let S = clean(saved);
// the first version of the app kept lesson indexes and play stats under other keys
if (!saved) {
  try {
    const done = JSON.parse(localStorage.getItem("sds-done") || "[]"), play = JSON.parse(localStorage.getItem("sds-play") || "null");
    if (Array.isArray(done) && done.length) S.v1 = done.filter(Number.isInteger);
    if (isObj(play)) for (const k in S.play) if (Number.isFinite(play[k])) S.play[k] = play[k];
  } catch (e) {}
}
let kept = true; // false when this browser refuses to store anything
const local = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); kept = true; } catch (e) { kept = false; } };
try { localStorage.setItem(KEY + "-try", "1"); localStorage.removeItem(KEY + "-try"); } catch (e) { kept = false; }

/* ---------- the notebook: hands worth keeping, and the log of game nights ---------- */
const MOST = { hands: 40, nights: 300 };
function tidyBook(raw) {
  const b = { v: 1, hands: {}, nights: {}, gone: {} }, n = x => Number.isFinite(x) ? x : 0, t = (x, k) => typeof x === "string" ? x.slice(0, k) : ""; if (!isObj(raw)) return b;
  if (isObj(raw.gone)) Object.entries(raw.gone).filter(x => Number.isFinite(x[1])).sort((x, y) => y[1] - x[1]).slice(0, 400).forEach(([k, v]) => { b.gone[k] = v; });
  // the newest are kept; whatever was deleted later than it was changed stays away
  const take = (name, f) => { if (isObj(raw[name])) Object.entries(raw[name]).filter(([k, x]) => isObj(x) && /^[a-z0-9]{1,24}$/.test(k) && !(b.gone[k] >= n(x.at))).sort((x, y) => n(y[1].on || y[1].at) - n(x[1].on || x[1].at)).slice(0, MOST[name]).forEach(([k, x]) => { const y = f(x); if (y) b[name][k] = y; }); };
  take("hands", x => isObj(x.r) && JSON.stringify(x.r).length < 8000 ? { r: x.r, kind: t(x.kind, 12), title: t(x.title, 60), note: t(x.note, 500), net: n(x.net), g: ["best", "ok", "mistake"].includes(x.g) ? x.g : "", ...(t(x.by, 40) ? { by: t(x.by, 40) } : {}), on: n(x.on), at: n(x.at) } : null);
  take("nights", x => isDay(x.d) ? { d: x.d, title: t(x.title, 60), buy: n(x.buy), out: n(x.out), hours: n(x.hours), place: n(x.place), of: n(x.of), note: t(x.note, 500), on: n(x.on), at: n(x.at) } : null);
  return b;
}
function joinBook(a, b) {
  const m = { hands: { ...a.hands }, nights: { ...a.nights }, gone: { ...a.gone } }; for (const k in b.gone) m.gone[k] = Math.max(m.gone[k] || 0, b.gone[k]);
  for (const name of ["hands", "nights"]) for (const k in b[name]) if (!m[name][k] || b[name][k].at > m[name][k].at) m[name][k] = b[name][k]; return tidyBook(m);
}
// one more document that lives in this browser and, signed in, in the student's own private place
function synced(key, tidy, join, what) {
  let V = tidy(null), doc = null, live = false, sending = false, more = false, sent = "", timer = 0; try { V = tidy(JSON.parse(localStorage.getItem(key))); } catch (e) {}
  const nothing = canon(tidy(null)), keep = () => { try { localStorage.setItem(key, JSON.stringify(V)); } catch (e) {} }, soon = ms => { clearTimeout(timer); timer = setTimeout(send, ms); };
  async function send() {
    if (!live || !doc) return; if (sending) { more = true; return; } const body = canon(V); if (body === sent || body === nothing && !sent) return; sending = true;
    try { await doc.set(JSON.parse(body)); sent = body; } catch (e) { const c = e && e.code; if (c === "invalid_argument" || GONE.test(c)) live = false; else soon(15000); }
    sending = false; if (more) { more = false; send(); }
  }
  window.addEventListener("storage", e => { if (e.key === key && e.newValue) { try { V = join(V, tidy(JSON.parse(e.newValue))); tell(what); } catch (x) {} } });
  return { get v() { return V; }, change(f) { f(V); V = tidy(V); keep(); soon(800); tell(what); }, take(raw) { V = join(V, tidy(raw)); keep(); soon(800); tell(what); },
    connect(d) { doc = d; d.onSnapshot(snap => {
      if (snap.metadata.hasPendingWrites || snap.metadata.fromCache && !snap.exists) return;
      if (snap.exists) { const before = canon(V), stored = tidy(snap.data()); V = join(V, stored); const now = canon(V); sent = canon(stored); if (now !== before) { keep(); tell(what); } }
      if (!snap.metadata.fromCache) { live = true; send(); }
    }, () => { live = false; }); } };
}

/* ---------- days, XP and levels ---------- */
const dayKey = d => { d = d || new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const shift = (key, n) => { const [y, m, d] = key.split("-").map(Number); return dayKey(new Date(y, m - 1, d + n)); };
// today as a number, to count the days between two answers
const dayNo = () => { const [y, m, d] = dayKey().split("-").map(Number); return Math.floor(Date.UTC(y, m - 1, d) / 864e5); };
const xp = () => Object.values(S.days).reduce((a, b) => a + b, 0);
function streak() { let k = dayKey(), n = 0; if (!S.days[k]) k = shift(k, -1); while (S.days[k]) { n++; k = shift(k, -1); } return n; }
function weekXp() { let n = 0; const now = new Date(), back = (now.getDay() + 6) % 7; for (let i = 0; i <= back; i++) n += S.days[shift(dayKey(), -i)] || 0; return n; }
const LEVELS = [[0, "New to the table"], [150, "Rookie"], [500, "Regular"], [1100, "Solid player"], [2000, "Grinder"], [3200, "Shark"], [4800, "Final tablist"], [7000, "Table captain"]];
function level() { const x = xp(); let i = 0; while (i + 1 < LEVELS.length && x >= LEVELS[i + 1][0]) i++; const lo = LEVELS[i][0], hi = LEVELS[i + 1] ? LEVELS[i + 1][0] : null; return { n: i + 1, name: LEVELS[i][1], xp: x, next: hi, nextName: hi ? LEVELS[i + 1][1] : "", frac: hi ? (x - lo) / (hi - lo) : 1 }; }

/* ---------- changes ---------- */
let pushTimer = 0;
function changed(quiet) { local(); clearTimeout(pushTimer); pushTimer = setTimeout(push, 1500); if (!quiet) window.UI.calm("st", () => listeners.forEach(f => f())); }
function addXp(n) { if (n > 0) { const k = dayKey(); S.days[k] = (S.days[k] || 0) + n; } }

const api = {
  get s() { return S; }, get kept() { return kept; }, dayKey, dayNo, shift, xp, streak, weekXp, level, LEVELS,
  on(f) { listeners.add(f); }, addXp(n) { addXp(n); changed(); },
  passed: id => !!(S.lessons[id] && S.lessons[id].done),
  lesson(id, score) {
    const l = S.lessons[id] || (S.lessons[id] = { best: 0, done: 0, tries: 0 }), first = !l.done, better = score > l.best;
    l.tries++; l.best = Math.max(l.best, score); let gain = 0;
    if (score >= 70 && first) { l.done = Date.now(); gain = 40 + (score === 100 ? 10 : 0); } else if (better) gain = 5;
    addXp(gain); changed(); return { gain, first: first && score >= 70 };
  },
  visit(id) { if (S.last !== id) { S.last = id; S.at.last = Date.now(); changed(true); } },
  // the course the placement test chose
  place(id) { S.start = id; S.at.start = Date.now(); changed(true); },
  // the final exam of a course: the first pass earns the certificate
  exam(id, score) {
    const x = S.exams[id] || (S.exams[id] = { best: 0, tries: 0 }), better = score > x.best, first = score >= 75 && !S.certs[id]; let gain = 0;
    x.tries++; x.best = Math.max(x.best, score); if (first) { S.certs[id] = Date.now(); gain = 100; } else if (better && score >= 75) gain = 10;
    addXp(gain); changed(); return { gain, first };
  },
  // missed questions come back the same day, then after 3 and 10 days, until they are right each time
  missed(key) { S.miss[key] = { b: 0, due: dayKey(), at: Date.now() }; changed(true); },
  reviewed(key, ok) { const m = S.miss[key]; if (!m) return; m.at = Date.now(); m.b = ok ? m.b + 1 : 0; m.due = !ok ? shift(dayKey(), 1) : m.b > 2 ? "" : shift(dayKey(), m.b === 1 ? 3 : 10); changed(true); },
  due() { const t = dayKey(); return Object.keys(S.miss).filter(k => S.miss[k].due && S.miss[k].due <= t && api.known(k)).sort((a, b) => S.miss[a].at - S.miss[b].at); },
  waiting: () => Object.keys(S.miss).filter(k => S.miss[k].due && api.known(k)).length,
  known: () => true, // drills.js: does this question still exist?
  answer(drill, good, xpGain) {
    const d = S.drills[drill] || (S.drills[drill] = { n: 0, right: 0, streak: 0, best: 0 });
    d.n++; if (good) { d.right++; d.streak++; d.best = Math.max(d.best, d.streak); } else d.streak = 0;
    addXp(xpGain == null ? (good ? 2 : 0) : xpGain); changed(); return d;
  },
  spot(id, g) { S.spots[id] = { g, at: Date.now() }; changed(); },
  // today's five can be left halfway: the answers so far are kept, so the first try is the one that counts
  begun: key => S.today.day === key ? S.today.marks.slice() : [],
  mark(key, points) { if (S.today.day !== key) S.today = { day: key, marks: [] }; S.today.marks.push(points); changed(true); },
  daily(key, score) { if (S.daily[key] == null) { S.daily[key] = score; addXp(10); changed(); return true; } return false; },
  // one hand at the practice table. match: 1 won, -1 lost, 0 a draw, null when the match goes on or does not count. open: the opponent's cards were open, so it is one more hand and nothing else
  play(r, match, open) { const p = S.play; p.hands++; if (!open) { p.net = Math.round((p.net + r.net) * 10) / 10; p.best += r.agreed; p.total += r.n; } if (match != null) { p.matches++; if (match > 0) p.won++; } addXp(match > 0 ? 13 : 3); changed(); },
  // one hand at the full table. net in big blinds; moves: [{ t: topic, g: grade }] without the ones made with the coach's help
  table(r) {
    const t = S.table; t.hands++; t.net = Math.round((t.net + r.net) * 10) / 10; r.moves.forEach(m => { const p = m.g === "best" ? 1 : m.g === "ok" ? .5 : 0, x = t.topics[m.t] || (t.topics[m.t] = { n: 0, p: 0 }); t.n++; t.p += p; x.n++; x.p += p; });
    if (r.cash) { t.k++; t.res = Math.round((t.res + r.net) * 10) / 10; t.luck = Math.round((t.luck + r.luck) * 100) / 100; if (r.allin) t.ai++; }
    addXp(!r.moves.length ? 1 : r.moves.length > 1 && r.moves.every(m => m.g === "best") ? 4 : 2); changed();
  },
  // one difficult hand: the decisions made without help, each with its grade and what it gave away in big blinds. One wild all-in must not hide twenty good decisions, so a single one counts at most 30
  hard(id, moves) {
    const x = S.hard[id] || (S.hard[id] = { h: 0, n: 0, b: 0, c: 0, r: [] }); x.h++; moves.forEach(m => { const c = m.g === "best" ? 0 : Math.min(30, Math.max(0, m.c || 0)); x.n++; if (m.g === "best") x.b++; x.c = Math.round((x.c + c) * 10) / 10; x.r.push(c); }); x.r = x.r.slice(-20);
    addXp(moves.length && moves.every(m => m.g === "best") ? 4 : 2); changed();
  },
  tourney(place, paid) { const t = S.table; t.sng++; if (place === 1) t.won++; if (paid) t.paid++; addXp(place === 1 ? 40 : paid ? 20 : 10); changed(); },
  // a tournament of circuit.js played to its end: i its place in the list, id its name, last the number of the last one. Gives back the extra points
  circuit(i, id, place, last) { const c = S.circuit, extra = place === 1 ? 10 * i : 0; c.best[id] = c.best[id] ? Math.min(c.best[id], place) : place; if (place === 1) { c.won[id] = (c.won[id] || 0) + 1; c.top = Math.max(c.top, Math.min(last, i + 1)); } if (extra) addXp(extra); changed(); return extra; },
  // Today's special played to its end: the best place of that day
  special(day, place) { const t = S.circuit.today; if (t.day !== day) { t.day = day; t.best = 0; } if (!t.best || place < t.best) t.best = place; changed(); },
  /* The big tournament (big.js). task: a task was given, or done. place: it is over for you, met: what you have seen of whom by now, points: the prize. list: all the prizes are given away */
  bigTask(id, done) { const x = S.big.had[id] || (S.big.had[id] = [0, 0]); x[done ? 1 : 0]++; if (done) addXp(10); changed(true); },
  bigMet(met) { for (const k in met) { const x = S.big.met[k]; if (!x || met[k][0] > x[0]) S.big.met[k] = met[k]; } changed(true); },
  bigPlace(z, place, paid, points) { const x = S.big.n[z] || (S.big.n[z] = [0, 0, 0, 0]); x[0]++; if (paid) x[1]++; if (place === 1) x[2]++; x[3] = x[3] ? Math.min(x[3], place) : place; addXp(points); changed(); },
  bigList(e) { S.big.list = [...S.big.list, e].slice(-10); changed(true); },
  // a table played to its end. kind: home, mixed, tough or wild
  played(kind, place) { if (place === 1) S.table[kind]++; addXp(place === 1 ? 40 : 10); changed(); },
  guess(ok) { S.table.guess++; if (ok) { S.table.right++; addXp(5); } changed(true); },
  // the challenge of a week counts once
  weekly(key, score, net, h) { if (S.week[key]) return false; S.week[key] = { score, net, at: Date.now(), h: h || [] }; addXp(50); changed(); return true; },
  watched(id) { if (S.watch[id]) return false; S.watch[id] = Date.now(); addXp(10); changed(); return true; },
  // an answer about one hand at the edge of an opening chart, such as "CO-A9o"
  square(key, ok) { const c = S.cells[key] || (S.cells[key] = [0, 0, 0, 0]); c[0]++; if (ok) { c[1]++; c[2]++; } else c[2] = 0; c[3] = dayNo(); changed(true); },
  faceup(id, cost) { const v = Math.round(cost * 10), c = S.faceup[id]; S.faceup[id] = c ? [c[0] + 1, Math.min(c[1], v), v, dayNo()] : [1, v, v, dayNo()]; addXp(c ? 3 : 10); changed(true); },
  sprint(score) { const s = S.sprint; s.n++; if (score > s.best) { s.best = score; s.at = Date.now(); } addXp(score >= 15 ? 10 : 5); changed(); return s.best; },
  earn(ids) { ids.forEach(id => { if (!S.cards[id]) S.cards[id] = Date.now(); }); changed(true); },
  // the year that is being played, or null. done: [money, room] when a year is over
  climb(run, done) { const c = S.climb; c.run = run; c.at = Date.now(); if (done) { c.n++; c.best = Math.max(c.best, done[0]); c.top = Math.max(c.top, done[1]); addXp(40); } changed(true); },
  // the career after every hand and every choice. trip: a free trip on the train instead. won: how many nights it took to win the last table
  career(run, won) { const c = S.career; c.run = run; c.at = Date.now(); if (won) { c.n++; c.best = c.best ? Math.min(c.best, won) : won; addXp(100); } changed(true); },
  said(id, answer) { S.career.said.push(`${id}:${answer}`); addXp(2); changed(true); },
  trip(tr, over) { const c = S.career; c.trip = tr; c.at = Date.now(); if (over) { c.trips++; c.far = Math.max(c.far, over.k); if (over.whole) c.whole++; c.miles = Math.max(c.miles, over.miles || 0); addXp(5 + 5 * over.k); } changed(true); },
  // a scheme that you found out, whose it was and the points for it. The first of its kind brings 20 more. And one that failed because you knew it
  scheme(id, who, xp) { const x = S.schemes[id] || (S.schemes[id] = [0, 0, 0, ""]), first = !x[0]; x[0]++; if (first) { x[2] = Date.now(); x[3] = String(who || "").slice(0, 20); } addXp(xp + (first ? 20 : 0)); changed(); return first; },
  tried(id, xp) { const x = S.schemes[id]; if (!x) return 0; x[4] = (x[4] || 0) + 1; addXp(xp); changed(); return x[4]; },
  // a tape as it is now. xp: points for what has just been done with it
  tape(n, p, xp) { S.tapes[n] = clean({ tapes: { [n]: p } }).tapes[n]; if (xp) addXp(xp); changed(true); return S.tapes[n]; },
  foiled(id, xp) { const x = S.schemes[id]; if (!x) return; x[1]++; addXp(xp); changed(true); },
  plan(p, quiet) { S.plan = { ...S.plan, ...p }; changed(quiet); },
  name(v) { S.name = v.trim().slice(0, 40); S.at.name = Date.now(); changed(true); },
  reset() { const e = S.epoch + 1, name = S.name; S = blank(); S.epoch = e; S.name = name; S.at.name = Date.now(); leaveBoard(); },
  migrated() { delete S.v1; changed(true); },
  // a progress code moves everything between the website and the Mac app
  exportCode() { const b = new TextEncoder().encode(JSON.stringify({ ...S, book: book.v, ...(window.Mentor ? { sol: window.Mentor.state } : {}) })); let t = ""; b.forEach(x => t += String.fromCharCode(x)); return "SDS2." + btoa(t); },
  importCode(code) {
    code = String(code).replace(/\s+/g, ""); if (!code.startsWith("SDS2.")) throw new Error("not a progress code");
    const raw = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(code.slice(5)), c => c.charCodeAt(0))));
    if (!isObj(raw) || raw.v !== 2) throw new Error("not a progress code");
    const inc = clean(raw); inc.epoch = S.epoch; S = merge(S, inc); changed(); if (isObj(raw.book)) book.take(raw.book); if (isObj(raw.sol) && window.Mentor) window.Mentor.take(raw.sol);
  },
  // "synced": saved to the account, "view": may look at the board but not save here, "local": this browser only
  cloud: { state: "local", me: null, owner: false, rows: [] },
  joinBoard, leaveBoard
};

const book = synced("showdown-notebook", tidyBook, joinBook, "book"), fresh = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
api.book = {
  hands: () => listed(book.v.hands, (a, b) => b.on - a.on), nights: () => listed(book.v.nights, (a, b) => a.d < b.d ? 1 : a.d > b.d ? -1 : b.on - a.on), hand: id => book.v.hands[id] ? { id, ...book.v.hands[id] } : null, night: id => book.v.nights[id] ? { id, ...book.v.nights[id] } : null,
  save(kind, item, id) { const now = Date.now(); id = id || fresh(); book.change(b => { const old = b[kind][id]; b[kind][id] = { ...old, ...item, on: old ? old.on : now, at: now }; }); return id; },
  drop(kind, id) { book.change(b => { delete b[kind][id]; b.gone[id] = Date.now(); }); }, full: () => Object.keys(book.v.hands).length >= MOST.hands
};
// what the class, the live table and the coach need to reach the shared data: null until somebody is signed in
api.link = () => db && uid ? { db, user, uid, write: ready } : null;

/* ---------- claude.ai: private sync and the friends board ---------- */
let db = null, user = null, uid = null, mine = null, ready = false, writing = false, again = false, boardDoc = null, lastSent = "";
const tell = what => window.UI.calm("st-" + what, () => listeners.forEach(f => f(what))); // "sync": progress came from elsewhere, "status": signed in or not, "board": the friends board changed
const status = s => { if (api.cloud.state !== s) { api.cloud.state = s; tell("status"); } };
const EMPTY = canon(blank()), GONE = /^(quota_exceeded|revoked|not_granted|capability_disabled|capability_removed|transform_error)$/;
async function connect() {
  if (!window.claude || !window.claude.use) return;
  [db, user] = await Promise.all([window.claude.use("db"), window.claude.use("user")]);
  if (!db || !user) return;
  const own = user.isOwner ? user.isOwner() : false; uid = await user.id(); if (!uid) return;
  api.cloud.me = uid; api.cloud.owner = await own === true; tell("link");
  db.collection("class").onSnapshot(snap => {
    api.cloud.rows = snap.docs.map(d => { const x = d.data() || {}, n = v => Number.isFinite(v) ? v : 0; return { id: d.id, name: typeof x.name === "string" ? x.name.slice(0, 40) : "", xp: n(x.xp), lessons: n(x.lessons), streak: n(x.streak), week: n(x.week), day: typeof x.day === "string" ? x.day : "", daily: Number.isFinite(x.daily) ? x.daily : null }; });
    tell("board");
  }, () => {});
  if (user.can && await user.can("data.write") === false) return status("view");
  mine = db.doc("data/users/" + uid + "/progress"); boardDoc = db.doc("class/" + uid); book.connect(db.doc("data/users/" + uid + "/notebook"));
  // read what is stored before writing anything
  mine.onSnapshot(snap => {
    if (snap.metadata.fromCache && !snap.exists) return;
    if (snap.metadata.hasPendingWrites) return;
    if (snap.exists) { const before = canon(S), v1 = S.v1, stored = clean(snap.data()); S = merge(S, stored); if (v1) S.v1 = v1; const now = canon(S); if (now === canon(stored)) lastSent = now; if (now !== before) { local(); tell("sync"); } }
    if (!snap.metadata.fromCache && !ready && api.cloud.state !== "view") { ready = true; status("synced"); push(); }
  }, () => { ready = false; status("local"); });
}
// friends see names from their Claude accounts; the name a student typed stands in where that is not shown
const boardRow = () => { const k = dayKey(); const r = { name: S.name, xp: xp(), lessons: Object.values(S.lessons).filter(l => l.done).length, streak: streak(), week: weekXp(), day: k }; if (S.daily[k] != null) r.daily = S.daily[k]; return r; };
async function push() {
  if (!ready || !mine) return;
  if (writing) { again = true; return; }
  const body = canon(S); if (body === lastSent || body === EMPTY) return;
  writing = true;
  try {
    await mine.set(JSON.parse(body)); if (S.board) await boardDoc.set(boardRow()); lastSent = body;
  } catch (e) {
    // a refused write means that this person may only look; other lasting errors leave the progress in this browser
    const c = e && e.code; if (c === "invalid_argument" || GONE.test(c)) { ready = false; status(c === "invalid_argument" ? "view" : "local"); } else { clearTimeout(pushTimer); pushTimer = setTimeout(push, 15000); }
  }
  writing = false; if (again) { again = false; push(); }
}
const onBoard = v => { S.board = v; S.at.board = Date.now(); changed(); };
async function joinBoard() { if (!ready) return false; try { await boardDoc.set(boardRow()); onBoard(true); return true; } catch (e) { return false; } }
async function leaveBoard() { onBoard(false); if (boardDoc && ready) { try { await boardDoc.delete(); } catch (e) {} } }
api.names = async ids => { if (!user) return {}; try { return await user.profiles(ids); } catch (e) { return {}; } };

window.Store = api;
connect().catch(() => {});
// another tab of the same browser
window.addEventListener("storage", e => { if (e.key === KEY && e.newValue) { try { S = merge(S, clean(JSON.parse(e.newValue))); tell("sync"); } catch (x) {} } });
})();
