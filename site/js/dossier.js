/* The file about the player. Every hand from the tables is kept here, the expensive decisions in it are sorted into habits (habits.js), and one habit is the next to work on.
   The sums of each day, the habit that is being worked on and the ones that are closed lie in localStorage. The hands lie in a database of the browser. Nothing of it is sent anywhere, and it is not part of the progress code: it stays on this device. */
(function () {
"use strict";
const { $, $$, esc, md, icon, noun, plural, capital, cards, toast, say, twice, fan } = window.UI, H = window.Habits, Tb = window.Table, Co = window.Coach, O = window.Oval, Hd = window.Hard, St = window.Store, T = window.Tables, Si = window.Sight;
const pages = window.PAGES = window.PAGES || [], pg = () => window.Page, KEY = "showdown-file", me = 0, DAY = 864e5;
const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };

/* ---------- the small part: sums, work, closed ---------- */
/* START: hands before the file names a habit. BIG: a loss that hurts, in big blinds, and SORE: how many hands it stays on somebody's mind. LONG, HOURS: when a sitting is a long one. PAUSE: after so long without a hand a new sitting begins.
   LAST: the habits are ranked over the newest days that hold so many hands. DAYS: after so many days the sums of a day go into those of its month */
const START = 60, BIG = 25, SORE = 8, LONG = 80, HOURS = 2, PAUSE = 45 * 6e4, LAST = 500, DAYS = 70, VER = Math.round((Co.V || 1) * 100 + H.V) / 100;
const isObj = o => o && typeof o === "object" && !Array.isArray(o), n0 = x => Number.isFinite(x) ? x : 0, isDay = k => /^\d{4}-\d\d-\d\d$/.test(k), row = (a, n) => Array.isArray(a) && a.length === n ? a.map(x => Math.max(0, n0(x))) : null;
function sum(x) {
  const s = H.none(); if (!isObj(x)) return s; for (const k of ["n", "d", "c", "q"]) s[k] = Math.max(0, n0(x[k])); if (isObj(x.h)) for (const id of H.ids) { const a = row(x.h[id], 4); if (a) s.h[id] = a; }
  if (isObj(x.w)) for (const k in x.w) { const a = /^[a-z]+-?$/.test(k) && row(x.w[k], 3); if (a) s.w[k] = a; } return s;
}
// work: { id, at: when it began, v: what it cost in 100 hands then, s: the share that went wrong then, n, x, c: how often the choice came up since, how often it went wrong and what that cost, last: the last 12 times, 1 is right }
// closed: { id: { at, v: what it cost in 100 hands before } }. sit: the running sitting { at, last, n, sore }. old: were the hands from before the file read in? opened: has the student been told that the file has something to say?
function tidy(raw) {
  const f = { v: 1, coach: 0, at: 0, days: {}, months: {}, work: null, closed: {}, sit: null, old: false, opened: false }; if (!isObj(raw)) return f; f.coach = n0(raw.coach); f.at = n0(raw.at); f.old = raw.old === true; f.opened = raw.opened === true;
  if (isObj(raw.days)) for (const k in raw.days) if (isDay(k)) f.days[k] = sum(raw.days[k]); if (isObj(raw.months)) for (const k in raw.months) if (/^\d{4}-\d\d$/.test(k)) f.months[k] = sum(raw.months[k]);
  const w = raw.work; if (isObj(w) && H.BY[w.id]) f.work = { id: w.id, at: n0(w.at), v: n0(w.v), s: n0(w.s), n: n0(w.n), x: n0(w.x), c: n0(w.c), hands: n0(w.hands), own: w.own === true, last: Array.isArray(w.last) ? w.last.slice(-12).map(x => x ? 1 : 0) : [] };
  if (isObj(raw.closed)) for (const k in raw.closed) if (H.BY[k] && isObj(raw.closed[k])) f.closed[k] = { at: n0(raw.closed[k].at), v: n0(raw.closed[k].v) };
  if (isObj(raw.sit)) f.sit = { at: n0(raw.sit.at), last: n0(raw.sit.last), n: n0(raw.sit.n), sore: n0(raw.sit.sore) }; return f;
}
let F = tidy(read(KEY));
const month = k => k.slice(0, 7), load = () => { F = tidy(read(KEY)); return F; };
function save() {
  const old = St.shift(St.dayKey(), -DAYS); for (const k of Object.keys(F.days)) if (k < old) { const m = month(k); F.months[m] = H.total([F.months[m] || H.none(), F.days[k]]); delete F.days[k]; } keep(KEY, F);
}
const dayKeys = () => Object.keys(F.days).sort(), all = () => H.total([...Object.values(F.months), ...Object.values(F.days)]), ofMonth = m => H.total([F.months[m] || H.none(), ...dayKeys().filter(k => month(k) === m).map(k => F.days[k])]);
// the newest days that hold at least n hands, leaving out those from the day skip on: { sum, from, to }
function span(n, skip) { const out = [], keys = dayKeys().filter(k => !skip || k < skip).reverse(); let have = 0, from = "", to = keys[0] || ""; for (const k of keys) { out.push(F.days[k]); have += F.days[k].n; from = k; if (have >= n) break; } return { sum: H.total(out), from, to }; }
const recent = () => span(LAST).sum, ranking = () => H.rank(recent());

/* ---------- the hands ---------- */
/* One hand: { id, at, day, kind, no, r: record, c: everybody's cards, f: the facts of every decision, g: the decisions with the words of the coach, only when one of them was expensive, by: the habits in it, top: the highest price, net, bb, kn: could you see how the others play,
   sch: somebody at the table followed a scheme, v: the number of the coach who judged it, ok: how often in a row you got it right when you played it again, on: the day of the last time } */
const CAP = 60; let base = null, few = null;
const db = () => base || (base = new Promise(done => {
  const no = () => done(null); try {
    const q = indexedDB.open(KEY, 1); q.onupgradeneeded = () => { const s = q.result.createObjectStore("hands", { keyPath: "id", autoIncrement: true }); s.createIndex("by", "by", { multiEntry: true }); s.createIndex("day", "day"); };
    q.onsuccess = () => { const d = q.result; d.onversionchange = () => { d.close(); base = null; }; d.onclose = () => { base = null; }; done(d); }; q.onerror = no; q.onblocked = no; setTimeout(no, 5000);
  } catch (e) { no(); }
}));
// f gets the store and gives back a request. Where a browser has no database, the last hands with an expensive decision are kept in localStorage instead
const ask = (mode, f) => db().then(d => new Promise((ok, no) => { const t = d.transaction("hands", mode), r = f(t.objectStore("hands")); t.oncomplete = () => ok(r && r.result); t.onerror = t.onabort = () => no(t.error); }));
const mem = () => few || (few = (read(KEY + "-hands") || []).filter(isObj)), kept = () => keep(KEY + "-hands", few = mem().slice(-CAP));
const Box = {
  add: h => db().then(d => { if (d) return ask("readwrite", s => s.add(h)); if (h.by.length) { mem().push({ ...h, id: Math.max(0, ...mem().map(x => x.id)) + 1 }); kept(); } }),
  put: h => db().then(d => { if (d) return ask("readwrite", s => s.put(h)); few = mem().map(x => x.id === h.id ? h : x); kept(); }),
  get: id => db().then(d => d ? ask("readonly", s => s.get(id)) : mem().find(x => x.id === id)),
  of: id => db().then(d => d ? ask("readonly", s => s.index("by").getAll(id)) : mem().filter(x => x.by.includes(id))),
  count: () => db().then(d => d ? ask("readonly", s => s.count()) : mem().length),
  // the next hands after id, so that thousands of them never lie in memory at once
  next: (id, n) => db().then(d => d ? ask("readonly", s => s.getAll(IDBKeyRange.lowerBound(id, true), n)) : mem().filter(x => x.id > id).slice(0, n)),
  // the newest n hands
  last: n => db().then(d => d ? ask("readonly", s => s.getAllKeys()).then(k => k.length ? ask("readonly", s => s.getAll(IDBKeyRange.lowerBound(k[Math.max(0, k.length - n)]))) : []) : mem().slice(-n)),
  clear: () => { few = []; try { localStorage.removeItem(KEY + "-hands"); } catch (e) {} return db().then(d => d && ask("readwrite", s => s.clear())); }
};
const quiet = p => p.catch(() => {}); // a full disk must never stop a game

/* ---------- a hand comes in ---------- */
// the decisions of a hand, as facts. h: { r, g }, more: { kn, x }
const factsOf = (h, more) => h.g.filter(m => !m.h && !m.o).map(m => H.facts(Tb.replay(h.r, m.k), h.r.y, m, { secs: m.sec, known: more.kn, x: more.x }));
function pack(h, more, L) {
  const by = [...new Set(L.map(H.slip).filter(Boolean))], day = St.dayKey(new Date(h.at));
  return { at: h.at, day, kind: more.kind, no: h.no || 0, r: h.r, c: h.c || null, f: L.map(H.pack), g: by.length ? h.g : null, by, top: Math.max(0, ...L.filter(H.dear).map(f => f.c)), net: h.net, bb: h.r.bl[1], kn: more.kn ? 1 : 0, ...(more.sch ? { sch: 1 } : {}), v: VER, ok: 0, on: "" };
}
// what lies in the air while a hand is played: 1 a big loss not long ago, 2 a long sitting
function mood(at) { const s = F.sit; if (!s || at - s.last > PAUSE) return 0; return (s.sore > 0 ? 1 : 0) + (s.n >= LONG || at - s.at > HOURS * 36e5 ? 2 : 0); }
function swap() { const w = F.work, L = ranking().filter(r => !F.closed[r.id]), r = L[0], mine = w && L.find(x => x.id === w.id); if (!w) { if (r && all().n >= START) begin(r.id); } else if (!w.own && r && r.id !== w.id && r.v > 1.3 * (mine ? mine.v : 0)) begin(r.id); }
function sat(at, net) { const old = F.sit && at - F.sit.last <= PAUSE, s = old ? F.sit : F.sit = { at, last: at, n: 0, sore: 0 }; if (!old) swap(); s.last = at; s.n++; s.sore = net <= -BIG ? SORE : Math.max(0, s.sore - 1); }
const count = (day, L) => { H.add(F.days[day] = F.days[day] || H.none(), L); };
/* The habit that is being worked on. A new one begins by itself with the dearest habit, unless the student has picked one. It is closed when it went right often enough: at least 15 times and nearly always, or 30 times with a third of the old price */
function begin(id, own) { const R = recent(), r = H.rank(R).find(x => x.id === id), h = R.h[id] || [0, 0, 0]; F.work = { id, at: Date.now(), v: Math.round((r ? r.v : H.rate(R, id).v) * 10) / 10, s: h[0] ? h[1] / h[0] : 0, n: 0, x: 0, c: 0, hands: 0, own: !!own, last: [] }; delete F.closed[id]; }
function work(L) {
  const w = F.work; if (!w) { swap(); return null; } w.hands++; let hit = null;
  for (const f of L) for (const { id, bad } of H.read(f)) if (id === w.id) { w.n++; if (bad) { w.x++; w.c = Math.round((w.c + Math.min(H.MOST, f.c)) * 10) / 10; } w.last = [...w.last, bad ? 0 : 1].slice(-12); hit = { id, bad: bad || !!(hit && hit.bad), c: (hit ? hit.c : 0) + (bad ? f.c : 0) }; }
  if (hit && w.n >= 15 && (w.x / w.n <= .1 || w.n >= 30 && w.c / w.hands * 100 <= w.v / 3)) { F.closed[w.id] = { at: Date.now(), v: w.v }; hit.closed = true; F.work = null; swap(); hit.next = F.work ? F.work.id : ""; } return hit;
}
let news = { key: "", hit: null, opened: false, all: [] };
/* X: the table of tables.js when a hand is over, with that hand in front of X.hands. known: could you see how the others play? Difficult hands are practice and do not count, and a hand without you in it does not either */
function hand(X, known) {
  try {
    const s = X.T.seats[me], h = X.hands[0]; if (X.kind === "hard" || !s.pos || !h) return; if (!F.old) old(); load(); const now = h.at || Date.now(), x = mood(now), kn = !!known, L = factsOf(h, { kn, x }), day = St.dayKey(new Date(now)); if (!F.at) F.at = now; if (!F.coach) F.coach = VER;
    const had = F.work; count(day, L); const hit = work(L); sat(now, h.net / h.r.bl[1]); news = { key: `${X.kind}:${h.at}`, hit, opened: !had && !!F.work && !F.opened, all: L.flatMap(f => H.read(f).map(x => ({ id: x.id, bad: x.bad, f }))) }; if (news.opened) F.opened = true; save(); quiet(Box.add(pack(h, { kind: X.kind, kn, sch: X.T.seats.some(y => y.ploys) }, L)));
  } catch (e) { console.warn("file", e); }
}
// what came up in the hand that is just over, right and wrong: { id: the habit, bad, f: the facts }, and the habit that was closed with it. Sol speaks about both (mentor.js)
const fresh = X => X.hands[0] && news.key === `${X.kind}:${X.hands[0].at}`, hits = X => fresh(X) ? news.all : [], closed = X => fresh(X) && news.hit && news.hit.closed ? news.hit.id : "";
// the word at the table when the hand is over: only when the habit came up that is being worked on
function line(X) {
  const h = X.hands[0]; if (!h || news.key !== `${X.kind}:${h.at}`) return ""; const { hit, opened } = news, w = F.work;
  if (hit && hit.closed) return `<p class="pf-line good"><span class="st-pill good">Habit closed</span><span><b>${esc(H.BY[hit.id].good)}.</b> ${hit.next ? `<a href="#file">Your file names the next one</a>.` : '<a href="#file">It is in your file</a>.'}</span></p>`;
  if (hit && w) { const right = w.last.filter(Boolean).length; return `<p class="pf-line${hit.bad ? "" : " good"}"><span class="st-pill ${hit.bad ? "gold" : "good"}">${hit.bad ? "There it is again" : "That was it"}</span><span><b>${esc(H.BY[hit.id][hit.bad ? "name" : "good"])}.</b> ${w.last.length > 1 ? `Right ${right} of the last ${w.last.length} times. ` : ""}<a href="#habit-${w.id}">Your file</a></span></p>`; }
  return opened ? `<p class="pf-line"><span class="st-pill gold">Your file is open</span><span>The coach has seen enough of your hands to name a habit. <a href="#file">Have a look</a></span></p>` : "";
}

/* ---------- hands from before the file, and a coach who has learned something ---------- */
let job = null; const later = () => new Promise(f => setTimeout(f, 12)), shut = () => new Promise(f => setTimeout(f, 0));
// the hands that the tables still hold are read in once, so that the file does not begin empty. In small steps, so that a game stays smooth
function old() {
  if (F.old || job) return job; F.old = true; const L = []; for (const k of ["", "-career", "-place", "-train", "-climb"]) { const X = read("showdown-table" + k); if (X && Array.isArray(X.hands)) X.hands.forEach(h => { if (h && h.r && Array.isArray(h.g) && h.r.v === 1) L.push({ h, kind: X.kind }); }); }
  L.sort((a, b) => a.h.at - b.h.at); save(); if (!L.length) return null; let done = 0; job = { of: L.length, get done() { return done; } }; job.all = (async () => {
    for (const { h, kind } of L) {
      try { const r = h.r.y === me && Tb.checkRecord(h.r); if (r) { const flags = new Map(h.g.map(m => [m.k, m])), g = T.grades(r).map(m => { const o = flags.get(m.k) || {}; return { ...m, h: o.h || 0, ...(o.o ? { o: o.o } : {}), ...(o.d ? { d: 1 } : {}) }; }), at = n0(h.at) || Date.now(), x = { ...h, r, g, at }, facts = factsOf(x, { kn: true, x: 0 }); load(); count(St.dayKey(new Date(at)), facts); if (!F.at || at < F.at) F.at = at; if (!F.coach) F.coach = VER; save(); await quiet(Box.add(pack(x, { kind, kn: true }, facts))); } } catch (e) {}
      done++; await later(); if (job.tell) job.tell();
    }
    load(); swap(); if (F.work) F.opened = true; save(); job = null; again();
  })(); return job;
}
/* When the coach has learned something new, the kept hands are judged again, so that the file and the coach never say different things. Hands with somebody who followed a scheme keep their old price: what the coach knew about it is not kept.
   The sums are made anew from all hands. Months from before the first kept hand stay as they are */
function judge() {
  if (job || !F.coach || F.coach === VER) return null; let done = 0; job = { of: 0, get done() { return done; } }; job.all = (async () => {
    job.of = await Box.count(); if (!(await db()) || !job.of) { load(); F.coach = VER; save(); job = null; return; } const days = {}; let id = 0, first = "";
    for (;;) {
      const L = await Box.next(id, 20); if (!L.length) break; for (const h of L) {
        id = h.id; let facts = h.f.map(H.open); if (h.v !== VER && !h.sch) try {
          const was = new Map(facts.map(f => [f.k, f])), g = T.grades(h.r).filter(m => was.has(m.k)); facts = g.map(m => H.facts(Tb.replay(h.r, m.k), h.r.y, m, { secs: was.get(m.k).t, known: !!h.kn, x: was.get(m.k).x })); const p = pack({ ...h, g }, { kind: h.kind, kn: h.kn }, facts); await quiet(Box.put({ ...p, id: h.id, ok: h.ok || 0, on: h.on || "", day: h.day }));
        } catch (e) {}
        H.add(days[h.day] = days[h.day] || H.none(), facts); if (!first || h.day < first) first = h.day; done++; await (done % 4 ? shut() : later());
      } if (job.tell) job.tell();
    }
    load(); const months = {}; for (const k in F.months) if (k < month(first)) months[k] = F.months[k]; F.days = days; F.months = months; F.coach = VER; save(); job = null; again();
  })(); return job;
}
const again = () => { if (/^(file|habit-)/.test(pg() && pg().shown || "")) pg().refresh(); };
function forget() { try { localStorage.removeItem(KEY); } catch (e) {} F = tidy(null); F.old = true; keep(KEY, F); news = { key: "", hit: null, opened: false, all: [] }; return quiet(Box.clear()); }

/* ---------- numbers and words ---------- */
const big = v => v < 10 ? (Math.round(v * 10) / 10).toFixed(1).replace(/\.0$/, "") : String(Math.round(v)), bbs = v => `${big(v)} ${big(v) === "1" ? "big blind" : "big blinds"}`, times = n => n === 1 ? "once" : n === 2 ? "twice" : `${n} times`, count_ = n => n.toLocaleString("en-US");
const dateOf = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d || 1); }, dayName = k => dateOf(k).toLocaleDateString("en-GB", { day: "numeric", month: "long" }), dayShort = k => dateOf(k).toLocaleDateString("en-GB", { day: "numeric", month: "short" }), monthName = k => dateOf(k).toLocaleDateString("en-GB", { month: "long" });
const PART = ["Before the flop", "Nobody has bet yet", "Somebody has bet"];
// circumstances in which decisions cost more: [name, what it means, what helps]
const WHEN = {
  sore: ["Soon after a big loss", `in the ${SORE} hands after you lost ${BIG} big blinds or more`, "Sit out a few hands after a big loss, or stand up for five minutes. The cards do not owe you anything."],
  tired: ["Late in a long sitting", `after ${LONG} hands or ${HOURS} hours without a break`, "Stop while you still play well. The table is there tomorrow."],
  quick: ["When you decide fast", "when you take less than 3 seconds", "Count to three before every decision after the flop. Nobody is waiting for you."],
  station: ["Against people who call a lot", "against people who call with almost anything", "Do not bluff them. Bet your good hands, and bet them bigger."],
  rock: ["Against careful people", "against people who wait for good hands", "When they bet, believe them. When they check, the pot is often yours for one bet."],
  lag: ["Against people who bet a lot", "against people who bet with almost anything", "Let them bet. Call with a good pair, and do not get pulled into raising."],
  tag: ["Against solid players", "against people who play few hands and play them hard", "Believe their raises, and take the small pots that nobody wants."],
  mind: ["Against thinkers", "against people who work out what you can hold", "Play your good hands and your bluffs the same way. They read what you repeat."],
  crowd: ["With two or more against you", "when at least two others are still in", "You need a better hand than against one, and a bluff has to get past all of them."]
};
// how a period compares with the one before it. The words say only what the number of hands allows
const SAID = { less: "That is clearly less.", more: "That is clearly more.", "maybe less": "That looks like less, but it can still be chance.", "maybe more": "That looks like more, but it can still be chance.", same: "That is about the same.", few: "" };
const TREND = { less: ["good", "Less than before"], more: ["miss", "More than before"], "maybe less": ["", "Maybe less"], "maybe more": ["", "Maybe more"] };
/* Now and before: this month against last month when both have enough hands. Otherwise the newest hands against the ones before them. { now, was, a, b: what the two are called } or null */
function two() {
  const m = month(St.dayKey()), p = month(St.shift(m + "-01", -1)), a = ofMonth(m), b = ofMonth(p); if (a.n >= H.FEW && b.n >= H.FEW) return { now: a, was: b, a: "This month", b: "last month", at: `${count_(a.n)} hands` };
  const n = Math.max(H.FEW, Math.min(300, Math.floor(all().n / 2))), x = span(n), y = x.from ? span(n, x.from) : null; return y && x.sum.n >= H.FEW && y.sum.n >= H.FEW ? { now: x.sum, was: y.sum, a: `Since ${dayName(x.from)}`, b: `in the ${count_(y.sum.n)} hands before`, at: `${count_(x.sum.n)} hands` } : null;
}
// columns for the picture: days in the first two weeks, then weeks, then months: [{ k, name, short, s }]
function periods() {
  const keys = dayKeys(), first = [...Object.keys(F.months).map(m => m + "-01"), ...keys].sort()[0]; if (!first) return []; const today = St.dayKey(), ago = Math.round((dateOf(today) - dateOf(first)) / DAY);
  if (ago < 14) return keys.map(k => ({ k, name: dayName(k), short: dayShort(k), s: F.days[k] }));
  if (ago < 70) { const back = (dateOf(today).getDay() + 6) % 7, out = []; for (let from = St.shift(today, -back), i = 0; i < 10 && St.shift(from, 6) >= first; i++, from = St.shift(from, -7)) { const to = St.shift(from, 6), L = keys.filter(k => k >= from && k <= to); out.unshift({ k: from, name: `${dayName(from)} to ${dayName(to)}`, short: dayShort(from), s: H.total(L.map(k => F.days[k])) }); } return out; }
  const months = [...new Set([...Object.keys(F.months), ...keys.map(month)])].sort().slice(-12); return months.map(m => ({ k: m, name: `${monthName(m)} ${m.slice(0, 4)}`, short: dateOf(m).toLocaleDateString("en-GB", { month: "short" }), s: ofMonth(m) }));
}
// the picture: what all decisions or one habit gave away in 100 hands, column by column. Under it stands what the chosen column says
function chart(id) {
  const P = periods().filter(p => p.s.n), V = P.map(p => H.rate(p.s, id)), top = Math.max(1, ...V.map((v, i) => P[i].s.n >= 20 ? v.v : 0)); if (P.length < 2) return "";
  return `<div class="pf-chart" role="group" aria-label="Big blinds given away in 100 hands">${P.map((p, i) => `<button type="button" data-col="${i}" class="${p.s.n < 20 ? "thin" : ""}" aria-pressed="${i === P.length - 1}" aria-label="${esc(says(p, V[i]))}"><i style="--h:${Math.min(1, V[i].v / top).toFixed(3)}"></i><small aria-hidden="true">${P.length < 9 || i % 2 === (P.length - 1) % 2 ? esc(p.short) : ""}</small></button>`).join("")}</div><p class="pf-says" aria-live="polite">${esc(says(P[P.length - 1], V[P.length - 1]))}</p>`;
}
const says = (p, v) => `${capital(p.name)}: ${bbs(v.v)} in 100 hands. ${plural(p.s.n, "hand")}${p.s.n < 20 ? ", too few to mean much" : ""}.`;
function bindChart(el) { $$(".pf-chart", el).forEach(c => { const out = c.nextElementSibling; $$("[data-col]", c).forEach(b => { const on = () => { $$("[data-col]", c).forEach(x => x.setAttribute("aria-pressed", String(x === b))); out.textContent = b.getAttribute("aria-label"); }; b.onclick = on; b.onpointerenter = e => { if (e.pointerType === "mouse") on(); }; }); }); }
// the last times the choice came up: a full dot went right
const dots = L => `<span class="pf-dots" role="img" aria-label="Right ${L.filter(Boolean).length} of the last ${L.length} times">${L.map(x => `<i class="${x ? "ok" : ""}"></i>`).join("")}</span>`;
const share = (n, x) => `${n - x} of ${n}`;

/* ---------- the page ---------- */
const busy = () => job ? `<p class="note pf-busy" role="status">Reading your hands again: <b id="pf-done">${job.done}</b> of ${job.of}.</p>` : "";
function watchJob() { if (job) job.tell = () => { const b = $("#pf-done"); if (b && job) b.textContent = job.done; }; }
function hero(R, n) {
  const w = F.work; if (n < START) return `<section class="pf-next thin"><div class="pf-main"><span class="st-label">Your file is still thin</span><h2>${n ? `${count_(n)} of ${START} hands` : `It starts with ${START} hands`}</h2><p>The coach writes down every decision that you make without help. After ${START} hands the first habit gets a name and a price.</p><span class="pbar"><i style="width:${Math.round(n / START * 100)}%"></i></span><div class="st-actions"><a class="st-btn primary" href="#play">Play a few hands</a></div></div></section>`;
  if (!w) return `<section class="pf-next thin"><div class="pf-main"><span class="st-label">What to work on next</span><h2>Nothing stands out</h2><p>No habit costs you more than ${big(H.LEAST)} big blinds in 100 hands right now. Find a harder table, and the file will find something.</p><div class="st-actions"><a class="st-btn primary" href="#table-tough">The tough table</a><a class="st-btn glass" href="#hard">Difficult hands</a></div></div></section>`;
  const h = H.BY[w.id], [k, x, c] = R.h[w.id] || [0, 0, 0], now = H.rate(R, w.id).v, most = ranking()[0], since = w.n ? `<div class="pf-since">${dots(w.last)}<span>${w.last.length === 1 ? "It has come up once since you started on it." : `Right ${w.last.filter(Boolean).length} of the last ${w.last.length} times.`}</span></div>` : "";
  return `<section class="pf-next"><div class="pf-main"><span class="st-label">${w.own ? "You are working on this" : "Work on this next"}</span><h2>${esc(h.name)}</h2><p>${k ? `In your last ${count_(R.n)} hands this choice came up ${times(k)}. You took the expensive way ${times(x)}, and it gave away <b>${bbs(c)}</b>.${most && most.id === w.id ? " No other habit costs you more." : ""}` : "This choice has not come up lately."}</p><p class="pf-rule"><b>At the table</b> ${esc(h.look)}</p>${since}<div class="st-actions"><a class="st-btn primary" href="#again-${w.id}">Play these hands again</a><a class="st-btn glass" href="#habit-${w.id}">See what it is about</a></div></div>
    <div class="pf-price"><span class="st-outline" aria-hidden="true">${big(now)}</span><small><span class="sr">${big(now)} </span>big blinds in 100 hands</small></div></section>`;
}
function habitRows(R, cmp) {
  const L = H.LIST.map(h => { const [n, x, c] = R.h[h.id] || [0, 0, 0]; return { h, n, x, c, v: H.rate(R, h.id).v }; }).filter(r => r.n), hot = L.filter(r => r.v >= .05).sort((a, b) => b.v - a.v), top = Math.max(1, ...hot.map(r => r.v)), row = r => { const t = cmp && TREND[H.compare(cmp.now, cmp.was, r.h.id).word], w = F.work && F.work.id === r.h.id; return `<a class="pf-row" href="#habit-${r.h.id}"><span class="pf-name"><b>${esc(r.h.name)}</b><small>${PART[r.h.part]}. Right ${share(r.n, r.x)} times.</small></span><span class="pf-bar" aria-hidden="true"><i style="width:${(r.v / top * 100).toFixed(1)}%"></i></span><span class="pf-tag">${w ? '<span class="st-pill gold">Working on it</span>' : t ? `<span class="st-pill ${t[0]}">${t[1]}</span>` : ""}</span><b class="pf-num">${big(r.v)}</b></a>`; };
  return hot.length ? `<section class="st-glass st-panel"><h2>Your habits <small>big blinds in 100 hands, over your last ${count_(R.n)}</small></h2><div class="pf-rows">${hot.slice(0, 8).map(row).join("")}</div>${hot.length > 8 ? `<details class="pf-more"><summary>${plural(hot.length - 8, "more habit")} that ${hot.length === 9 ? "costs" : "cost"} you little</summary><div class="pf-rows">${hot.slice(8).map(row).join("")}</div></details>` : ""}</section>` : "";
}
/* Do the others fold to you more than to each other? Somebody is the first to raise before the flop: who stays then? Counted over the last hands, for your raises and for theirs. The hands come out of the database, so this part is drawn when the page is there */
const RAISES = 1500, WAYS = [["none", "Everybody folds"], ["one", "One stays"], ["more", "Two or more stay"], ["all", "Somebody goes all-in"]];
async function raises() { const S = { you: H.raised(), they: H.raised(), n: 0 }; for (const h of await Box.last(RAISES)) { if (++S.n % 200 === 0) await later(); try { const x = H.answers(h.r); if (x) H.answer(x.me ? S.you : S.they, x); } catch (e) {} } return S; }
function drawRaises(el, { you, they, n }) {
  if (!they.n && !you.n) return; const few = s => s.n < H.TELL, size = s => s.to / s.n, part = (s, k) => Math.round(100 * s[k] / s.n), pct = (s, k) => k === "one" ? 100 - part(s, "none") - part(s, "more") : part(s, k), word = H.folds(you, they); // the first three always make 100
  const side = (s, k, who) => s.n ? `<span class="pf-side${s === you ? " you" : ""}"><small>${who}</small><span class="pf-bar" aria-hidden="true"><i style="width:${(100 * s[k] / s.n).toFixed(1)}%"></i></span><b class="pf-num">${few(s) ? `${s[k]} of ${s.n}` : `${pct(s, k)}%`}</b></span>` : "";
  const say = !you.n ? "You have not been the first to raise yet. As soon as you are, your bars stand here, too." : few(you) ? `That is too few to compare. From ${H.TELL} raises of yours on, you read here whether the others treat you differently.` : word === "few" ? "They have not raised often enough yet to compare the two." : word === "same" ? "<b>The others answer you the way they answer each other.</b> What is left between the bars can be chance."
    : word === "less" ? "<b>The others stay with you more often than with each other,</b> and chance alone rarely does that. So your good hands get paid." : `<b>The others fold to you more often than to each other,</b> and chance alone rarely does that. ${size(you) > size(they) + .5 ? "Your raises are bigger than theirs. Up to 3 big blinds most people stay, from 5 on clearly fewer do." : "Two things can do that: from a late seat there are fewer people left who could stay, and whoever seldom raises is believed a little more."}`;
  el.innerHTML = `<h2>Your raises and theirs <small>what the others do when somebody is the first to raise before the flop</small></h2><div class="pf-duo">${WAYS.map(([k, t]) => `<div><b>${t}</b><span>${side(you, k, "You")}${side(they, k, "They")}</span></div>`).join("")}</div>
    <p>In your last ${plural(n, "hand")} you were the first to raise ${you.n ? times(you.n) : "not once"}${they.n ? `, they ${times(they.n)}` : ""}.${you.n && they.n ? ` On average you raised to ${bbs(size(you))}, they to ${bbs(size(they))}.` : ""} ${say}</p>
    <p class="note">Nobody at the table knows your cards. They decide with their own cards and with what everybody has seen. Raises for all the chips are left out here, and so are tables for two.</p>`; el.hidden = false;
}
function page() {
  const { view, room, light } = pg(); old(); if (!job) judge(); load(); if (!F.work && !job) { swap(); if (F.work) save(); } light("#0f766e", "#1f3a8a"); const A = all(), n = A.n, R = recent(), cmp = two(), good = H.well(R).slice(0, 4), when = H.when(H.total([...Object.values(F.days)])).slice(0, 3), closed = Object.entries(F.closed).sort((a, b) => b[1].at - a[1].at), pic = chart(), total = H.rate(R);
  const months = [...new Set([...Object.keys(F.months), ...dayKeys().map(month)])].sort().reverse();
  view.innerHTML = room(`${window.Plan.chips("file")}<header class="page-head"><h1>Your file</h1><p>What your decisions give away, sorted into habits. Every hand you play is kept here, and only on this device.</p></header>${busy()}${hero(R, n)}
    ${n < START ? "" : `<div class="pair"><section class="st-glass st-panel"><h2>What you give away <small>big blinds in 100 hands</small></h2>${pic || `<div class="pf-one"><span class="st-outline" aria-hidden="true">${big(total.v)}</span><p class="note"><span class="sr">${big(total.v)}. </span>From the second day on you see here how it changes.</p></div>`}${cmp ? (() => { const c = H.compare(cmp.now, cmp.was); return `<p class="pf-cmp">${cmp.a} (${cmp.at}) it was <b>${big(c.now.v)}</b>, ${cmp.b} <b>${big(c.was.v)}</b>. ${SAID[c.word]}</p>`; })() : ""}</section>
    <section class="st-glass st-panel"><h2>What you do well</h2>${good.length ? `<ul class="pf-good">${good.map(g => `<li>${icon("check")}<span><b>${esc(H.BY[g.id].good)}</b><small>${share(g.n, g.x)} times</small></span></li>`).join("")}</ul>` : `<p class="note">A choice stands here when it came up at least 10 times and you got it right nearly every time.</p>`}</section></div>
    ${habitRows(R, cmp)}`}
    <section class="st-glass st-panel" id="pf-raises" hidden></section>
    ${n < START ? "" : `${when.length ? `<section class="st-glass st-panel"><h2>When it gets expensive <small>big blinds for each decision after the flop</small></h2><div class="pf-when">${when.map(w => `<div><b>${WHEN[w.id][0]}</b><p>A decision gives away <b>${big(w.v)}</b> ${WHEN[w.id][1]}. Otherwise it is ${big(w.o)}.</p><p class="note">${WHEN[w.id][2]}</p></div>`).join("")}</div></section>` : ""}
    ${closed.length ? `<section class="st-glass st-panel"><h2>Closed</h2><ul class="pf-good">${closed.map(([id, c]) => { const v = H.rate(R, id).v, back = v >= .6 * c.v && v >= H.LEAST; return `<li class="${back ? "back" : ""}">${icon(back ? "undo" : "check")}<span><b><a href="#habit-${id}">${esc(H.BY[id].good)}</a></b><small>${back ? `It is back: ${big(v)} again` : `It used to cost you ${big(c.v)}, now it is ${big(v)}`}. Closed on ${dayName(St.dayKey(new Date(c.at)))}.</small></span></li>`; }).join("")}</ul></section>` : ""}
    ${months.length > 1 ? `<section class="st-glass st-panel"><h2>Month by month</h2><div class="st-table"><table><thead><tr><th>Month</th><th>Hands</th><th>In 100 hands</th><th>The dearest habit</th></tr></thead><tbody>${months.map(m => { const s = ofMonth(m), r = H.rank(s)[0]; return `<tr><td>${monthName(m)} ${m.slice(0, 4)}</td><td>${count_(s.n)}</td><td>${big(H.rate(s).v)}</td><td>${r ? esc(H.BY[r.id].name) : "None"}</td></tr>`; }).join("")}</tbody></table></div></section>` : ""}`}
    <div class="pair"><section class="st-glass st-panel"><h2>How this is counted</h2><p>The coach compares every move of yours with the best one, against all the hands the others could hold. The difference is the price. It is counted in big blinds: a big blind is the bigger one of the two bets that lie on the table before the cards are dealt.</p><p>For some moves before the flop the price is an average. The school has played such moves out many thousands of times, with the same cards for your move and for the better one.</p><p>Good and bad luck do not count, only the decision does. A move with a hint does not count, and neither do the difficult hands, because they are practice.</p><p class="note explain">One decision counts at most ${H.MOST} big blinds. Two periods are called different only when chance alone rarely makes such a difference.</p></section>
    <section class="st-glass st-panel"><h2>It stays with you</h2><p>${n ? `${plural(n, "hand")} since ${dayName(St.dayKey(new Date(F.at || Date.now())))}. ` : ""}The file lies on this device. It is not in your progress code, and nobody else can open it.</p>${n ? '<div class="st-actions"><button type="button" class="st-btn glass small" id="pf-wipe">Erase this file</button></div>' : ""}</section></div>`, "page-room pf-room");
  bindChart(view); watchJob(); raises().then(S => { const el = $("#pf-raises"); if (el && pg().shown === "file") drawRaises(el, S); }).catch(() => {}); const b = $("#pf-wipe"); if (b) twice(b, "file", "Tap again to erase the file", () => { forget(); toast("Your file is empty"); page(); });
}

/* ---------- one habit ---------- */
// what you did in a hand, and what the coach would have done. h: a hand of the box, id: the habit that the decision belongs to
function slipOf(h, id) { const f = h.f.map(H.open).find(f => H.slip(f) === id), m = f && h.g ? h.g.find(m => m.k === f.k) : null; return m ? { ...m, c: f.c, av: !!(f.fl & 4) } : null; }
const small = L => `<span class="hand tight mini">${cards(L, { size: "sm" })}</span>`;
function proof(h, id) {
  const m = slipOf(h, id); if (!m) return ""; const c = Tb.pairs(h.r.c[h.r.y]), b = Tb.pairs(h.r.m).slice(0, m.s ? m.s + 2 : 0), g = T.GAMES[h.kind]; return `<a class="pf-hand" href="#hand-f${h.id}">${small(c)}<span class="pf-board">${b.length ? small(b) : "<small>Before the flop</small>"}</span><span class="pf-what"><b>You ${esc(Co.did(m, h.bb))}.${esc(Co.better(m, h.bb))}</b><small>${esc(g ? g.title : "A table")}, ${dayName(h.day)}</small></span><b class="pf-num">${m.c ? `${m.av ? "<small>about</small> " : ""}\u2212${big(m.c)}` : ""}</b></a>`;
}
/* The last times that the choice came up, one after the other: a dot for each time it went right, and a column as high as the price for each time it did not. One rare habit says little in a week, but this row shows it change */
const TURNS = 40;
async function strip(id) {
  const out = []; for (const h of await Box.last(1200)) for (const f of h.f.map(H.open)) { const r = H.read(f).find(x => x.id === id); if (r) out.push({ h, f, bad: r.bad }); } return out.slice(-TURNS);
}
const PAST = { fold: "folded", check: "checked", call: "called", bet: "bet", raise: "raised" }, turnSays = x => `${dayName(x.h.day)}: you ${PAST[x.f.a]}${x.bad ? `, and that gave away ${x.f.c ? bbs(x.f.c) : "chips"}` : ", and that was right"}.`;
function drawStrip(el, L) {
  const top = Math.max(4, ...L.map(x => Math.min(H.MOST, x.bad ? x.f.c : 0))); el.innerHTML = `<div class="pf-strip" role="group" aria-label="The last ${plural(L.length, "time")}, the newest on the right">${L.map((x, i) => `<button type="button" data-turn="${i}" class="${x.bad ? "" : "ok"}" aria-pressed="false" aria-label="${esc(turnSays(x))}"><i style="--h:${x.bad ? Math.max(.06, Math.min(H.MOST, x.f.c) / top).toFixed(3) : 0}"></i></button>`).join("")}</div><p class="pf-says" aria-live="polite">A dot went right. A column gave chips away, and the higher it is, the more. Tap one to see which hand it was.</p>`;
  const says = $(".pf-says", el), B = $$("[data-turn]", el), on = (b, x) => { B.forEach(y => y.setAttribute("aria-pressed", String(y === b))); says.innerHTML = `${esc(turnSays(x))} <a href="#hand-f${x.h.id}">See the hand</a>`; }; B.forEach((b, i) => { b.onclick = () => on(b, L[i]); });
}
function habit(id) {
  const { view, room, light, back, before, byId } = pg(), h = H.BY[id]; load(); light("#0f766e", "#1f3a8a"); const R = recent(), [n, x, c] = R.h[id] || [0, 0, 0], v = H.rate(R, id).v, w = F.work && F.work.id === id ? F.work : null, cmp = two(), l = byId[h.more], where = /^hard-/.test(h.drill) ? "Practice with new hands" : h.drill === "circuit" ? "Play a tournament" : h.drill === "drill-preflop" ? "Raise or fold: the drill" : h.drill === "drill-odds" ? "The price of a call: the drill" : "Practice decisions";
  view.innerHTML = room(`<div class="crumbs">${back("file", "Your file")}</div><header class="page-head slim"><span class="st-label">${PART[h.part]}</span><h1>${esc(h.name)}</h1></header>
    <div class="st-tiles pf-tiles"><div><b>${big(v)}</b><small>big blinds in 100 hands</small></div><div><b>${n ? share(n, x) : "0"}</b><small>times you got it right</small></div><div><b>${big(c)}</b><small>big blinds in your last ${plural(R.n, "hand")}</small></div></div>
    ${w && w.n ? `<div class="pf-since">${dots(w.last)}<span>You are working on this since ${dayName(St.dayKey(new Date(w.at)))}. ${w.last.length > 1 ? `Right ${w.last.filter(Boolean).length} of the last ${w.last.length} times.` : ""}</span></div>` : ""}
    <div class="pair"><section class="st-glass st-panel"><h2>What it costs you, and why</h2><p>${esc(h.why)}</p>${l ? `<p class="note">The lesson behind it: <a href="#lesson-${l.id}"><b>${esc(l.title)}</b></a>, course ${l.course.n}.</p>` : ""}</section><section class="st-glass st-panel pf-do"><h2>At the table</h2><p>${esc(h.look)}</p></section></div>
    <div class="st-actions"><a class="st-btn primary" href="#again-${id}" id="pf-again" hidden>Play your hands again</a><a class="st-btn glass" href="#${h.drill}">${where}</a>${w ? "" : `<button type="button" class="st-btn glass" id="pf-work">Work on this one</button>`}</div>
    <section class="st-glass st-panel" id="pf-turns" hidden><h2>How it changes <small id="pf-last"></small></h2><div id="pf-strip"></div>${cmp ? (() => { const k = H.compare(cmp.now, cmp.was, id); return `<p class="pf-cmp">${cmp.a} (${cmp.at}) it cost you <b>${big(k.now.v)}</b> in 100 hands, ${cmp.b} <b>${big(k.was.v)}</b>. ${SAID[k.word]}</p>`; })() : ""}</section>
    <section class="st-glass st-panel"><h2>Your own hands <small id="pf-many"></small></h2><div class="pf-hands" id="pf-hands"><p class="note">Looking for them.</p></div></section>`, "page-room pf-room");
  strip(id).then(L => { const el = $("#pf-strip"); if (!el || pg().shown !== "habit-" + id || L.length < 4) return; $("#pf-last").textContent = `the last ${L.length} times`; drawStrip(el, L); $("#pf-turns").hidden = false; }).catch(() => {});
  const b = $("#pf-work"); if (b) b.onclick = () => { load(); begin(id, true); save(); toast("The coach watches this one now"); habit(id); };
  Box.of(id).then(L => { const el = $("#pf-hands"); if (!el || pg().shown !== "habit-" + id) return; const S = L.map(y => ({ y, m: slipOf(y, id) })).filter(z => z.m).sort((a, b) => (b.m.c || 0) - (a.m.c || 0)), row = z => proof(z.y, id); $("#pf-many").textContent = S.length > 6 ? `the 6 dearest of ${S.length}` : ""; $("#pf-again").hidden = !S.some(z => z.y.r.y === me);
    el.innerHTML = S.slice(0, 6).map(row).join("") || `<p class="note">${n ? "It went right every time." : "This choice has not come up yet."} An expensive decision shows up here with your cards, and you can go through the hand again.</p>`; }).catch(() => { const el = $("#pf-hands"); if (el) el.innerHTML = '<p class="note">Your hands cannot be opened right now.</p>'; });
}

/* ---------- your own hands once more ---------- */
/* Hands in which the habit cost you something, and as many others where the same choice came up and another move was right, so that the answer is never known before. The cards are your own, and nobody plays on: it is about this one decision.
   A hand that went right on two different days has a rest of three weeks. Q: { id, list: [{ h, m: your move then, k, slip }], at, right, now: what you have chosen this time } */
const ROUND = 8, REST = 21; let Q = null; const WORD = { f: "fold", k: "check", c: "call", b: "raise", r: "raise" }, side = b => b === "fold" ? 0 : b === "bet" || b === "raise" ? 2 : 1;
const moveAt = (h, k) => { const [, a, to] = h.r.a[k]; return { a: WORD[a], to: WORD[a] === "raise" ? to : 0 }; }, rests = (h, today) => h.on === today || h.ok >= 2 && h.on && h.on > St.shift(today, -REST);
const mixed = L => { for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
async function round(id) {
  const today = St.dayKey(), ids = id ? [id] : ranking().slice(0, 3).map(r => r.id), slips = []; for (const i of ids) for (const h of await Box.of(i)) { const m = slipOf(h, i); if (m && h.r.y === me && !slips.some(x => x.h.id === h.id)) slips.push({ h, k: m.k, slip: i, c: m.c || 0, f: h.f.map(H.open).find(f => f.k === m.k) }); }
  const open = slips.filter(x => !rests(x.h, today)).sort((a, b) => a.h.ok - b.h.ok || b.c - a.c), mine = open.slice(0, Math.ceil(ROUND / 2) + 1), used = new Set(mine.map(x => x.h.id)), twins = [];
  // the same choice with another answer: the same part of the hand, somebody has bet or nobody has, and cards of about the same strength
  if (mine.length) for (const h of mixed(await Box.last(600))) if (h.r.y === me && !used.has(h.id)) { let hit = null; for (const f of h.f.map(H.open)) for (const x of mine) if (!f.s === !x.f.s && (f.s === 3) === (x.f.s === 3) && !f.f === !x.f.f && side(f.b) !== side(x.f.b)) { const d = f.s ? Math.abs(f.h - x.f.h) : 0; if (!hit || d < hit.d) hit = { h, k: f.k, slip: "", d }; } if (hit) twins.push(hit); }
  twins.sort((a, b) => a.d - b.d).splice(ROUND - mine.length);
  return { id, list: mixed([...mine, ...twins]), at: 0, right: 0, now: null, all: slips.length, done: [] };
}
function drill(id) {
  const { view, room, light } = pg(); light("#0f766e", "#1f3a8a"); view.innerHTML = room('<div id="table"></div>', "page-room table-room"); document.body.classList.add("at-table"); const root = $("#table"), here = pg().shown, off = '<p class="note">Your hands cannot be opened right now.</p>'; load();
  root.innerHTML = '<section class="st-glass st-panel hd-wait"><h2>Looking for your hands</h2><i class="hd-run" aria-hidden="true"></i></section>';
  round(id).then(q => { if (!root.isConnected || pg().shown !== here) return; Q = q; Q.list.length ? turn(root) : nothing(root); }).catch(() => { if (root.isConnected) root.innerHTML = off; });
}
const backTo = () => Q && Q.id ? ["habit-" + Q.id, "The habit"] : ["file", "Your file"], head = t => `<header class="crumbs table-head"><a class="st-btn glass small back" href="#${backTo()[0]}">${icon("left")}<span class="hide-s">${backTo()[1]}</span></a><h1>Your hands again</h1>${t ? `<span class="count">${t}</span>` : ""}${window.Ranks.button}</header>`;
function nothing(root) {
  document.body.classList.remove("at-table"); root.innerHTML = `${head("")}<section class="st-glass st-panel"><h2>${Q.all ? "That is all for today" : "No hands yet"}</h2><p>${Q.all ? "You have been through all of them. A hand comes back on another day, and after two good answers it has a rest of three weeks." : "Play a few hands at the tables. An expensive decision comes back here, with your own cards."}</p><div class="st-actions"><a class="st-btn primary" href="#play">Play</a><a class="st-btn glass" href="#hard">Difficult hands</a></div></section>`;
}
// one decision: the table as it was, and your buttons
function turn(root) {
  const x = Q.list[Q.at], T0 = Tb.replay(x.h.r, x.k), kn = !!x.h.kn, bb = T0.bb, was = moveAt(x.h, x.k), done = Q.now, g = T.GAMES[x.h.kind];
  root.innerHTML = `${head(`Hand ${Q.at + 1} of ${Q.list.length}`)}<div class="play-grid full"><div class="stack"><div class="tb-felt"><div id="tb-table"></div></div><div id="tb-dock"></div></div><aside class="stack" id="tb-side"></aside></div>`;
  $("#tb-table", root).innerHTML = O.html(T0, { me, faces: true, show: i => i === me, hide: !kn, under: O.holds(T0, me) }); const dock = $("#tb-dock", root), aside = $("#tb-side", root), log = `<section class="st-glass st-panel"><h2>The hand so far <small>${esc(g ? g.title : "")}, ${dayName(x.h.day)}</small></h2><div>${O.logHTML(T0, me, true, false)}</div></section>`;
  if (!done) {
    T.buttons(dock, T0, { act: (a, to) => { const price = m => { const f = H.facts(T0, me, { k: x.k, ...m }, { secs: 0, known: kn }); return m.c == null && f.c ? { ...m, c: f.c, av: true } : m; }, m = price(Co.judge(T0, me, a, to, kn)), v = price(Co.judge(T0, me, was.a, was.to, kn)), good = !H.dear({ g: m.g, c: m.c || 0 }); Q.now = { m, v, good, a, to }; if (good) Q.right++; Q.done.push(good ? 1 : 0); if (x.slip) { const today = St.dayKey(); x.h.ok = good ? Math.min(9, (x.h.ok || 0) + 1) : 0; x.h.on = today; quiet(Box.put(x.h)); } turn(root); const n = $("[data-next]", root); if (n) n.focus({ preventScroll: true }); }, top: '<p class="waiting"><b>Your move.</b> What do you do this time?</p>' });
    aside.innerHTML = log; const L = $(".log", aside); if (L) L.scrollTop = L.scrollHeight; say(`Hand ${Q.at + 1} of ${Q.list.length}. You have ${O.inWords(T0.seats[me].cards, T0.board)}. ${Tb.legal(T0).check ? "You can check." : `${Co.chips(Tb.legal(T0).call, bb)} to call.`}`); return;
  }
  const { m, v, good } = done, same = m.a === v.a && (!m.to || Math.abs(m.to - v.to) < .2 * v.to), then = same ? "At the table you did the same." : `At the table you ${Co.did(v, bb)}${H.dear({ g: v.g, c: v.c || 0 }) ? v.c ? `, and that gave away about ${T.bigs(v.c)}` : ", and that was the expensive way" : ", and that was a good move"}.`, words = `<p><b>You ${esc(Co.did(m, bb))}.${esc(Co.better(m, bb))}</b> ${esc(m.why)}</p>`;
  const worth = T0.street ? Hd.worth(T0, null, done.a === "raise" ? done.to : 0, kn) : [], top = Math.max(0, ...worth.map(w => w.to)), name = w => w.a === "fold" ? "Fold" : w.a === "check" ? "Check" : w.a === "call" ? `Call ${Co.chips(Tb.legal(T0).call, bb)}` : w.all && w.to === top ? `All-in ${Co.chips(w.to, bb)}` : `${w.a === "bet" ? "Bet" : "Raise to"} ${Co.chips(w.to, bb)}`, last = Q.at === Q.list.length - 1;
  dock.innerHTML = `<div class="dock-end"><span class="st-outline net" aria-hidden="true">${good ? "\u2713" : m.c ? "\u2212" + big(m.c) : "\u2717"}</span><div class="de-text"><b>${good ? "Right" : m.c ? `${m.av ? "A move like that gives away about" : "That gives away"} ${T.bigs(m.c)}` : "There is a better move"}</b><small>${esc(then)}</small></div><div class="st-actions"><a class="st-btn glass" href="#hand-f${x.h.id}">The whole hand</a><button type="button" class="st-btn primary" data-next>${last ? "See how it went" : "Next hand"}</button></div></div><div class="verdict">${T.pill(m)}${words}</div>`;
  aside.innerHTML = `<section class="st-glass st-panel side-coach"><h2>Coach</h2><div class="feedback plain verdicts"><div>${T.pill(m)}${words}</div></div></section>${worth.length && worth.every(w => Number.isFinite(w.c)) ? `<section class="st-glass st-panel sg-panel"><h2>What each move was worth <small>big blinds</small></h2>${Si.rows(worth.map(w => ({ me: w.a === m.a && (!w.to || w.to === m.to), b: name(w), s: w.a === m.a && (!w.to || w.to === m.to) ? "Your move now" : w.best ? "The coach's move" : w.c < .1 ? "Just as good" : "", v: w.best || w.c < .1 ? "0" : "\u2212" + big(w.c) })))}</section>` : ""}${log}`;
  if (window.Holds && x.h.r.a.slice(0, x.k).some(e => e[0] !== me && "cbr".includes(e[1]))) { const el = document.createElement("div"); dock.after(el); try { window.Holds.mount(el, x.h.r, {})(x.k); } catch (e) { el.hidden = true; } } // what they could hold at that moment
  say(`${good ? "Right." : "There is a better move."} ${then} ${m.why}`); $("[data-next]", dock).onclick = () => { Q.now = null; if (last) return over(root); Q.at++; turn(root); };
}
function over(root) {
  const n = Q.list.length, r = Q.right; document.body.classList.remove("at-table"); if (r) St.addXp(5 * r); const w = Q.id ? H.BY[Q.id] : null;
  root.innerHTML = `${head("")}<section class="st-moment inline report-top"><div class="st-reveal"><span class="st-kicker">Your hands again</span><span class="st-outline net">${r}/${n}</span><span class="st-reveal-sub">${r === n ? "Every one of them right" : r > n / 2 ? "More right than wrong" : "These are your hard ones"}</span><div class="st-verdict"><b>+${5 * r}</b><span>${r === n ? "Now do the same when chips are in the middle." : "The ones you missed come back tomorrow."}${w ? ` <b>At the table:</b> ${esc(w.look)}` : ""}</span></div><div class="st-actions"><button type="button" class="st-btn primary" data-more>More of your hands</button><a class="st-btn glass" href="#file">Your file</a></div></div></section>`;
  $("[data-more]", root).onclick = () => drill(Q.id); window.scrollTo(0, 0); say(`${r} of ${n} right.`);
}
// a kept hand, move by move
function open(id) {
  const { view, room } = pg(), here = pg().shown; view.innerHTML = room('<div id="table"><p class="note">Opening the hand.</p></div>', "page-room table-room"); Box.get(id).then(h => { if (pg().shown !== here) return; if (!h) return pg().go("file"); const k = h.by[0]; window.Klass.handPage({ r: h.r, g: h.g || undefined, c: h.c, kind: h.kind, title: "From your file" }, k ? ["habit-" + k, "The habit"] : ["file", "Your file"]); }).catch(() => pg().go("file"));
}

/* ---------- the way in ---------- */
function card() {
  load(); const n = all().n, w = F.work, R = recent(), v = w ? H.rate(R, w.id).v : 0; return `<a class="courserow wide pf-card" href="#file"><span class="cr-text"><b>Your file</b><small>${n < START ? `The coach writes down what your decisions give away. After ${START} hands it names the first habit to work on. ${n ? `${plural(n, "hand")} so far.` : ""}` : w ? `Work on this next: ${esc(H.BY[w.id].name[0].toLowerCase() + H.BY[w.id].name.slice(1))}.` : "Nothing stands out right now."}</small></span>${n >= START && w ? `<span class="pf-mini"><b>${big(v)}</b><small>big blinds in 100 hands</small></span>` : `<span class="pf-mini thin"><b>${n < START ? `${n}/${START}` : big(H.rate(R).v)}</b><small>${n < START ? "hands" : "big blinds in 100 hands"}</small></span>`}</a>`;
}
pages.push({ re: /^file$/, tab: "you", run: page }, { re: new RegExp(`^habit-(${H.ids.join("|")})$`), tab: "you", run: m => habit(m[1]) }, { re: new RegExp(`^again(?:-(${H.ids.join("|")}))?$`), tab: "you", run: m => drill(m[1] || "") }, { re: /^hand-f(\d+)$/, tab: "you", run: m => open(+m[1]) });
window.Dossier = { hand, line, hits, closed, card, forget, Box, where: () => db().then(d => d ? "database" : "storage"), all, recent, span, two, periods, begin(id) { load(); begin(id, true); save(); }, old, judge, get state() { return load(); }, set state(x) { F = tidy(x); save(); }, get job() { return job; }, get again() { return Q; }, tidy, START, VER };
})();
