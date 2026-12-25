/* The plan for the week, the log of game nights, and a clock for your own tournament. */
(function () {
"use strict";
const { $, $$, esc, md, plural, capital, icon, meter, toast, say } = window.UI, St = window.Store, T = window.Tables, G = T.GAMES, signed = T.signed, pg = () => window.Page;
const pages = window.PAGES = window.PAGES || [], count = n => Math.round(n).toLocaleString("en-US");
const dateOf = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); }, day = (k, o) => dateOf(k).toLocaleDateString("en-GB", o || { day: "numeric", month: "long" });
const chips = on => `<nav class="st-chips" aria-label="You">${[["you", "Overview"], ["plan", "This week"], ["deck", "Your deck"], ["my-charts", "Your charts"], ["notebook", "Notebook"], ["nights", "Game nights"]].map(([h, t]) => `<a href="#${h}" ${h === on ? 'aria-current="page"' : ""}>${t}</a>`).join("")}</nav>`;

/* ---------- what a week is made of ---------- */
const DAYS = [1, 2, 3, 4, 5, 6, 7], MIN = [10, 20, 30, 45, 60], drillOf = id => window.Drills.LIST.find(d => d.id === id);
// the Monday of a week, and how many days the running week still has
const monday = wk => { const [y, w] = wk.split("-").map(Number), a = new Date(y, 0, 4); return St.dayKey(new Date(y, 0, 4 - (a.getDay() + 6) % 7 + (w - 1) * 7)); }, daysLeft = () => 7 - (new Date().getDay() + 6) % 7;
// a task: [kind, what, how many, counted from, session]. This is what it is called, where it leads and how many minutes it takes
const KIND = {
  lesson: id => { const l = pg().byId[id]; return l && { b: l.title, s: `Course ${l.course.n}, lesson ${l.n}`, go: "lesson-" + id, m: l.minutes + 3, i: "book" }; },
  exam: id => { const c = pg().courseById[id]; return c && { b: "Final exam", s: c.title, go: "exam-" + id, m: 8, i: "target" }; },
  watch: id => { const w = window.Watch.byId(id); return w && { b: "Watch: " + w.title, s: w.line, go: "watch-" + id, m: w.min, i: "play" }; },
  drill: (id, n) => { const d = drillOf(id); return d && { b: d.title, s: id === "review" ? `${plural(n, "question")} you missed before` : `Drill, ${n} questions`, go: "drill-" + id, m: 4, i: "target" }; },
  table: (id, n) => ({ b: `Play ${n} hands`, s: `${(G[id] || G.home).title}, with the coach`, go: "table-" + (G[id] ? id : "home"), m: Math.round(n * .7), i: "cards" }),
  week: () => ({ b: "Weekly challenge", s: "Ten hands, the same for all your friends", go: "table-week", m: 8, i: "people" }),
  tour: () => ({ b: "Play a tournament", s: "Six players, two get paid", go: "table-sng", m: 25, i: "cards" }),
  daily: (id, n) => ({ b: "Today's five", s: n > 1 ? `On ${n} days this week` : "Once this week", go: "daily", m: 2, i: "target" })
};
const info = t => (KIND[t[0]] || (() => null))(t[1], t[2]);
function state([kind, id, n, from], wk) {
  const S = St.s, to = x => ({ done: x - from >= n, have: Math.max(0, Math.min(n, x - from)), of: n }), is = x => ({ done: !!x, have: x ? 1 : 0, of: 1 });
  if (kind === "lesson") { const l = pg().byId[id]; return is(!l || St.passed(id) || pg().complete(l.course)); }
  if (kind === "exam") return is(S.certs[id]); if (kind === "watch") return is(S.watch[id]); if (kind === "week") return is(S.week[id]);
  if (kind === "drill") return to((S.drills[id] || { n: 0 }).n); if (kind === "table") return to(S.table.hands); if (kind === "tour") return to(S.table.sng);
  if (kind === "daily") { const d = monday(wk); return to([0, 1, 2, 3, 4, 5, 6].filter(i => S.daily[St.shift(d, i)] != null).length); } return is(1);
}
// sessions for this student: something new, practice that fits it, then hands at the table. The last one holds the weekly challenge
function build(sessions, min, first) {
  first = first || 1; const { ahead, knows } = pg(), S = St.s, wk = T.weekOf().key, had = new Set(first > 1 ? S.plan.list.map(t => t[0] + t[1]) : []), steps = ahead().map(s => s.exam ? ["exam", s.c.id] : ["lesson", s.l.id]).filter(s => !had.has(s[0] + s[1])), will = new Set(), used = new Set(), turns = {}, list = [];
  const can = id => !id || knows(id) || will.has(id), rate = S.table.n ? S.table.p / S.table.n : 0, where = S.table.hands >= 200 && rate >= .85 ? "tough" : S.table.hands >= 60 && rate >= .8 ? "mixed" : "home", skill = d => { const x = S.drills[d.id]; return x && x.n >= 8 ? x.right / x.n : .5; };
  let hands = S.table.hands, due = Math.min(8, St.due().length), challenged = !!S.week[wk] || had.has("week" + wk);
  for (let k = first, end = first + sessions - 1; k <= end; k++) {
    let left = min + (min < 20 ? 1 : 2), lessons = 0, extra = 0, last = null; const here = [], fits = m => m <= left || !here.length;
    const add = (kind, id, n, from) => { const t = [kind, id, n, from, k]; here.push(t); left -= info(t).m; last = t; return true; };
    const learn = () => { const s = steps[0]; if (!s || lessons > 3 || !fits(info([...s, 1]).m)) return false; steps.shift(); lessons++; if (s[0] === "lesson") will.add(s[1]); return add(s[0], s[1], 1, 0); };
    const watch = w => { if (!w || S.watch[w.id] || used.has(w.id) || !fits(w.min)) return false; used.add(w.id); return add("watch", w.id, 1, 0); };
    const practise = () => {
      if (extra > 2) return false; if (last && last[0] === "lesson" && watch(window.Watch.forLesson(last[1]))) { extra++; return true; } if (!fits(4)) return false;
      if (due >= 3) { const n = due; due = 0; extra++; return add("drill", "review", n, (S.drills.review || { n: 0 }).n); }
      // the drill that had the fewest turns this week, and of those the one with the most mistakes
      const D = window.Drills.LIST.filter(x => x.id !== "review" && x.id !== "table" && can(x.from) && !here.some(t => t[1] === x.id)).sort((a, b) => (turns[a.id] || 0) - (turns[b.id] || 0) || skill(a) - skill(b)), d = D[0];
      if ((!d || turns[d.id]) && watch((window.School.watch || []).find(w => can(w.lesson) && !S.watch[w.id] && !used.has(w.id)))) { extra++; return true; } if (!d) return false; const k0 = turns[d.id] = (turns[d.id] || 0) + 1; extra++; return add("drill", d.id, 8, (S.drills[d.id] || { n: 0 }).n + (k0 - 1) * 8);
    };
    const play = () => { const n = Math.min(steps.length ? 40 : 60, Math.floor(left / .7 / 5) * 5); if (n < 5 || !can("start-five-moves")) return false; add("table", where, n, hands); hands += n; return true; };
    const challenge = () => { if (challenged || !can("start-first-hands") || !fits(8)) return false; challenged = true; return add("week", wk, 1, 0); };
    const final = k === end && sessions > 1, most = min >= 60 ? 3 : min >= 30 ? 2 : 1, tour = min >= 45 && can("tour-how-they-work") && k === first + Math.floor((sessions - 1) / 2);
    if (!(final && min < 20 && sessions > 2 && challenge())) learn(); if (final) challenge(); if (tour && fits(25)) add("tour", "", 1, S.table.sng); if (min >= 20) practise();
    while (lessons < most && learn()) if (min >= 45) practise(); if (min >= 20 && (!tour || !steps.length)) play(); while (left >= 4 && (practise() || learn())); // what is left over goes to more practice
    list.push(...here);
  }
  if (first === 1 && can("start-first-hands")) list.push(["daily", "", Math.min(sessions, daysLeft()), 0, 0]);
  return list;
}
// the plan as it stands today. In a new week the old list is counted and a new one is made
function now() {
  const p = St.s.plan; if (!p.days) return null; const wk = T.weekOf().key, soon = T.weekOf(new Date(Date.now() + 7 * 864e5)).key; if (p.wk >= wk && p.wk <= soon) return p;
  const past = p.list.length ? [[p.wk, p.list.filter(t => state(t, p.wk).done).length, p.list.length], ...p.past.filter(x => x[0] !== p.wk)].slice(0, 12) : p.past;
  St.plan({ wk, made: Date.now(), list: build(Math.min(p.days, daysLeft()), p.min), past }, true); return St.s.plan;
}
const choose = (days, min) => { const t = Date.now(); St.plan({ days, min, at: t, wk: T.weekOf().key, made: t, list: build(Math.min(days, daysLeft()), min) }, true); };
const renew = () => { const p = St.s.plan; if (p.days) choose(p.days, p.min); };
const facts = p => { const S = p.list.map(t => ({ t, w: info(t), s: state(t, p.wk), k: t[4] })).filter(x => x.w), ks = [...new Set(S.map(x => x.k).filter(Boolean))]; return { all: S, ks, of: k => S.filter(x => x.k === k), done: S.filter(x => x.s.done).length, n: S.length, next: ks.find(k => S.some(x => x.k === k && !x.s.done)) || 0 }; };
const about = L => L.reduce((a, x) => a + x.w.m, 0), taskHTML = x => `<li class="${x.s.done ? "done" : ""}"><a href="#${x.w.go}"><span class="state">${icon(x.s.done ? "check" : x.w.i)}</span><span class="pt"><b>${esc(x.w.b)}</b><small>${esc(x.w.s)}</small></span><em>${x.s.done ? '<span class="sr">Done</span>' : x.s.of > 1 && x.s.have ? `${x.s.have} of ${x.s.of}` : `${x.w.m} min`}</em></a></li>`;
// lessons a week at this pace, and what that means for the course and the whole school
function forecast(days, min) {
  const { ahead, C } = pg(), steps = ahead(), per = build(days, min).filter(t => t[0] === "lesson" || t[0] === "exam").length; if (!steps.length) return "You have finished every course, so the plan keeps you sharp: drills, hands and your old mistakes."; if (!per) return "";
  const at = n => day(St.shift(St.dayKey(), Math.ceil(n / per * 7))), c = steps[0].c, here = steps.filter(s => s.c === c).length, weeks = Math.ceil(steps.length / per);
  return steps.length === here ? `At this pace you finish **${c.title}**, your last course, around ${at(here)}.` : `At this pace you finish **${c.title}** around ${at(here)} and ${steps.length === C.reduce((a, x) => a + x.lessons.length + 1, 0) || c.n === 1 ? "the whole school" : "the rest of the school"} in about ${plural(weeks, "week")}.`;
}

/* ---------- the page with the plan ---------- */
let pick = null; // the choice on the setup page
function setup() {
  const { view, room, light, chosen } = pg(), s = St.s.plan; pick = pick || { days: s.days || 3, min: s.min || 20 }; light("#1f4fbf", "#0e6b45");
  const row = (id, title, key, list, text) => `<div class="pl-q" role="group" aria-labelledby="${id}"><h2 id="${id}">${title}</h2><div class="st-chips wrap pl-row" style="--n:${list.length}">${list.map(v => `<button type="button" data-${key}="${v}">${text(v)}</button>`).join("")}</div></div>`;
  view.innerHTML = room(`${chips("plan")}<header class="page-head"><h1>Plan your week</h1><p>Choose how often and how long. The school fills each session with lessons, practice and hands, and ticks them off as you go.</p></header>
    <div class="pl-setup"><section class="st-glass st-panel">${row("q-days", "How many days a week?", "days", DAYS, v => v)}${row("q-min", "How long each time?", "min", MIN, v => v + " min")}<p class="pl-cast" id="pl-cast" aria-live="polite"></p><div class="st-actions"><button type="button" class="st-btn primary" id="pl-save">${s.days ? "Use this plan" : "Start this plan"}</button>${s.days ? '<button type="button" class="st-btn glass" id="pl-keep">Keep the old plan</button>' : ""}</div></section><section class="st-glass st-panel" id="pl-look"></section></div>`, "page-room"); chosen();
  const paint = () => {
    for (const k of ["days", "min"]) $$(`[data-${k}]`, view).forEach(b => b.setAttribute("aria-pressed", +b.dataset[k] === pick[k]));
    const n = Math.min(pick.days, daysLeft()), L = facts({ list: build(n, pick.min), wk: T.weekOf().key }), one = L.of(1); $("#pl-cast").innerHTML = md(forecast(pick.days, pick.min)) + (n < pick.days ? ` This week has room for ${plural(n, "session")}. From Monday there are ${pick.days}.` : "");
    $("#pl-look").innerHTML = `<h2>Your first session <small>about ${about(one)} min</small></h2><ul class="pl-list">${one.map(taskHTML).join("")}</ul>`;
  };
  $$("[data-days],[data-min]", view).forEach(b => b.onclick = () => { if (b.dataset.days) pick.days = +b.dataset.days; else pick.min = +b.dataset.min; paint(); });
  $("#pl-save").onclick = () => { choose(pick.days, pick.min); pick = null; plan(); scrollTo(0, 0); const h = $("h1", view); h.tabIndex = -1; h.focus({ preventScroll: true }); toast("Your plan is ready"); }; const k = $("#pl-keep"); if (k) k.onclick = () => { pick = null; plan(); }; paint();
}
function plan() {
  const p = now(); if (!p || pick) return setup(); const { view, room, light, C, ahead, chosen } = pg(), L = facts(p), d0 = monday(p.wk), c = (ahead()[0] || { c: C[0] }).c, over = !L.next, full = L.done === L.n, same = d0.slice(0, 7) === St.shift(d0, 6).slice(0, 7); light(c.color, c.color2);
  const any = L.all.filter(x => !x.k), card = k => { const R = L.of(k), ok = R.every(x => x.s.done), on = k === L.next, open = R.find(x => !x.s.done); return `<section class="st-glass st-panel pl-card ${ok ? "ok" : on ? "on" : ""}"><span class="st-outline" aria-hidden="true">${k}</span><h2>Session ${k}${ok ? '<span class="st-pill good">Done</span>' : on ? '<span class="st-pill">Next</span>' : ""}<small>about ${about(R)} min</small></h2><ul class="pl-list">${R.map(taskHTML).join("")}</ul>${on ? `<div class="st-actions"><a class="st-btn primary" href="#${open.w.go}">${icon("play")}${R.some(x => x.s.done) ? "Go on" : "Start"}</a></div>` : ""}</section>`; };
  view.innerHTML = room(`${chips("plan")}<header class="page-head pl-head"><h1>This week</h1><p>${day(d0, same ? { day: "numeric" } : undefined)} to ${day(St.shift(d0, 6))}. ${plural(L.ks.length, "session")} of about ${p.min} minutes, on the days that suit you.</p><div class="pl-bar"><span class="pbar"><i style="width:${L.n ? L.done / L.n * 100 : 0}%"></i></span><b>${L.done} of ${L.n} done</b></div></header>
    ${over ? `<section class="daily pl-full"><span class="cr-text"><b>${full ? "That was the whole week" : "All sessions are done"}</b><small>The next plan starts on Monday. If you have time left, take one more session.</small></span><button type="button" class="st-btn primary" id="pl-more">Add a session</button></section>` : ""}
    <div class="pl-grid n${L.ks.length}">${L.ks.map(card).join("")}</div>
    <div class="pair pl-rest">${any.length ? `<section class="st-glass st-panel"><h2>On any day <small>2 minutes each</small></h2><ul class="pl-list">${any.map(taskHTML).join("")}</ul></section>` : ""}<section class="st-glass st-panel"><h2>Your pace</h2><p class="note">${md(forecast(p.days, p.min))}</p><div class="st-actions"><button type="button" class="st-btn glass small" id="pl-edit">Change the plan</button><button type="button" class="st-btn glass small" id="pl-stop">Stop planning</button></div></section>${p.past.length ? `<section class="st-glass st-panel"><h2>Earlier weeks</h2><div class="st-meters">${p.past.slice(0, 6).map(([wk, a, b]) => meter(day(monday(wk), { day: "numeric", month: "short" }), b ? a / b : 0, `${a} of ${b}`)).join("")}</div></section>` : ""}</div>`, "page-room"); chosen();
  $("#pl-edit").onclick = () => { pick = { days: p.days, min: p.min }; setup(); scrollTo(0, 0); }; const m = $("#pl-more"); if (m) m.onclick = () => { St.plan({ list: [...St.s.plan.list, ...build(1, p.min, Math.max(0, ...L.ks) + 1)] }, true); plan(); };
  $("#pl-stop").onclick = () => { St.plan({ days: 0, min: 0, at: Date.now(), wk: "", made: 0, list: [] }, true); toast("Planning is off"); setup(); scrollTo(0, 0); };
}
// the next session, for the home page
function card(el) {
  if (!el) return; const p = now(); if (!p) { el.innerHTML = '<a class="courserow wide" href="#plan"><span class="cr-text"><b>Make a plan for your week</b><small>Say how much time you have. Lessons, practice and hands are laid out for you and ticked off as you go.</small></span><span class="st-btn glass">Make a plan</span></a>'; return; }
  const L = facts(p), R = L.of(L.next); el.innerHTML = `<div class="st-shelf-head"><h2>This week</h2><span>${L.done} of ${L.n} done</span></div>${L.next ? `<div class="pl-now"><a class="pl-no" href="#plan"><span class="st-outline" aria-hidden="true">${L.next}</span><b>Session ${L.next}</b><small>about ${about(R)} min</small></a><ul class="pl-list">${R.map(taskHTML).join("")}</ul></div>` : `<a class="courserow wide" href="#plan"><span class="cr-text"><b>${L.done === L.n ? "That was the whole week" : "All sessions are done"}</b><small>${L.done === L.n ? "Everything in your plan is done." : "Only today's five is left for this week."} The next plan starts on Monday.</small></span><span class="st-btn glass">See the week</span></a>`}`;
}

// the next task of the plan, under the result of a lesson, a round of drills, a hand to watch or a session at a table
function line() {
  const p = St.s.plan.days && pg() ? now() : null, L = p && facts(p), x = L && L.next && L.of(L.next).find(y => !y.s.done); if (!x || x.w.go === location.hash.slice(1)) return "";
  return `<p class="pl-line">Next in your plan: <a href="#${x.w.go}">${esc(x.w.b)}</a></p>`;
}

/* ---------- game nights ---------- */
const net = x => Math.round((x.out - x.buy) * 100) / 100, tidy = n => Math.round(n * 100) / 100;
function nights() {
  const { view, room, light, chosen } = pg(), L = St.book.nights(), old = L.slice().reverse(), sum = tidy(L.reduce((a, x) => a + net(x), 0)), timed = L.filter(x => x.hours > 0), hrs = timed.reduce((a, x) => a + x.hours, 0), up = L.filter(x => net(x) > 0).length, best = L.slice().sort((a, b) => net(b) - net(a))[0], tours = L.filter(x => x.of > 0), paid = tours.filter(x => x.out > 0).length; light("#8a6a12", "#0e6b45");
  let run = 0; const points = old.map(x => ({ x, sum: run = tidy(run + net(x)) }));
  const row = x => `<button type="button" class="st-row night" data-n="${x.id}"><span class="st-row-num">${+x.d.slice(8)}</span><span class="nt-m">${day(x.d, { month: "short" })}<small>${x.d.slice(0, 4)}</small></span><span><b>${esc(x.title || (x.of ? "Tournament" : "Home game"))}</b><small>${[`${count2(x.buy)} in, ${count2(x.out)} out`, x.hours ? `${count2(x.hours)} hours` : "", x.of ? x.place ? `place ${x.place} of ${x.of}` : `${x.of} players` : ""].filter(Boolean).join(" · ")}</small></span><span class="st-row-col"><b>${signed(net(x))}</b></span></button>${x.note ? `<p class="nb-note">${esc(x.note)}</p>` : ""}`;
  view.innerHTML = room(`${chips("nights")}<header class="page-head"><h1>Game nights</h1><p>Write down every evening, the good ones and the bad ones. The log remembers what we like to forget.</p></header><div class="st-actions"><button type="button" class="st-btn primary" id="n-new">${icon("plus")}Add a night</button><a class="st-btn glass" href="#check">Check a hand</a><a class="st-btn glass" href="#clock">Tournament clock</a><a class="st-btn glass" href="#choice">Dealer's choice</a></div>
    ${L.length ? `<div class="st-tiles nt-tiles"><div><b>${signed(sum)}</b><small>Total result</small></div><div><b>${up} of ${L.length}</b><small>${L.length === 1 ? "Night" : "Nights"} ended ahead</small></div><div><b>${timed.length ? signed(tidy(timed.reduce((a, x) => a + net(x), 0) / hrs)) : "–"}</b><small>${timed.length ? `Per hour, over ${plural(tidy(hrs), "hour")}` : "Per hour, once you note the hours"}</small></div><div><b>${signed(net(best))}</b><small>Best night, ${day(best.d, { day: "numeric", month: "short" })}</small></div>${tours.length ? `<div><b>${paid} of ${tours.length}</b><small>Tournaments with a prize</small></div>` : ""}</div>
    ${L.length > 1 ? `<section class="st-glass st-panel"><h2>Running total <small>after each night, from first to last</small></h2><div id="n-graph" class="graph"></div></section>` : ""}
    <section class="stack"><h2 class="sub">All nights</h2><div class="st-rows">${L.map(row).join("")}</div></section>` : `<section class="st-glass st-panel"><h2>Nothing here yet</h2><p class="note">After your next game, note what you put in and what you took home. Your total, your result per hour and a graph appear on their own. Only you can see them.</p></section>`}
    <div class="pair"><section class="st-glass st-panel"><h2>Reading the numbers</h2><p class="note">Luck decides most of a short log, and it still moves a long one. Look at how you played as well as the result: a night with good decisions was a good night.</p></section><a class="courserow wide" href="#lesson-home-bankroll"><span class="cr-text"><b>How much should you bring?</b><small>The lesson on buy-ins and bankroll has guides for every comfort level.</small></span><span class="st-btn glass">Open</span></a></div>`, "page-room"); chosen();
  $("#n-new").onclick = () => sheet(); $$("[data-n]", view).forEach(b => b.onclick = () => sheet(b.dataset.n)); const g = $("#n-graph"); if (g) graph(g, points);
}
const count2 = n => tidy(n).toLocaleString("en-US");
// one evening: new, or one to change
function sheet(id) {
  const x = id ? St.book.night(id) : null, was = document.activeElement, d = document.createElement("dialog"), val = v => x && v ? v : ""; if (id && !x) return; d.className = "ask sheet"; d.setAttribute("aria-labelledby", "n-t");
  d.innerHTML = `<form class="sheet-in" method="dialog" novalidate><header><h2 id="n-t">${x ? "Change this night" : "Add a night"}</h2><button type="button" class="st-icon-btn sm" data-x aria-label="Close">${icon("x")}</button></header>
    <div class="nt-form"><label class="field"><span>Date</span><input type="date" name="d" required max="${St.shift(St.dayKey(), 1)}"></label><label class="field"><span>What or where</span><input type="text" name="title" maxlength="60" placeholder="Home game at Sam's" autocomplete="off"></label>
    <label class="field"><span>Money in</span><input type="number" name="buy" min="0" step="any" inputmode="decimal" placeholder="20"></label><label class="field"><span>Money out</span><input type="number" name="out" min="0" step="any" inputmode="decimal" placeholder="35"></label>
    <label class="field"><span>Hours, if you know</span><input type="number" name="hours" min="0" max="48" step="any" inputmode="decimal"></label><div class="nt-two"><label class="field"><span>Place</span><input type="number" name="place" min="0" step="1" inputmode="numeric"></label><label class="field"><span>Players</span><input type="number" name="of" min="0" step="1" inputmode="numeric"></label></div></div>
    <label class="field"><span>What do you want to remember?</span><textarea name="note" rows="2" maxlength="500"></textarea></label><p class="nt-sum" role="status"></p><p class="note">Use the same unit every time. Rebuys count as money in. Place and players are for tournaments.</p>
    <div class="st-actions"><button type="submit" class="st-btn primary">Save</button>${x ? '<button type="button" class="st-btn glass" data-del>Delete this night</button>' : ""}</div></form>`;
  const f = $("form", d), F = f.elements, n = k => { const v = parseFloat(F[k].value); return Number.isFinite(v) && v >= 0 ? v : 0; }; F.d.value = x ? x.d : St.dayKey(); for (const k of ["title", "buy", "out", "hours", "place", "of", "note"]) F[k].value = x && (k === "buy" || k === "out") ? x[k] : val(x && x[k]);
  const paint = () => { const r = net({ buy: n("buy"), out: n("out") }); $(".nt-sum", d).textContent = F.buy.value === "" && F.out.value === "" ? "" : r ? `Result: ${signed(r)}` : "Result: even"; }; f.oninput = paint; paint();
  document.body.append(d); d.addEventListener("close", () => { d.remove(); const b = id && $(`[data-n="${id}"]`) || was; if (b && document.body.contains(b)) b.focus({ preventScroll: true }); }); d.addEventListener("click", e => { if (e.target === d) d.close(); }); $("[data-x]", d).onclick = () => d.close();
  f.onsubmit = e => { e.preventDefault(); if (!/^\d{4}-\d\d-\d\d$/.test(F.d.value)) { F.d.focus(); return toast("Pick a date"); } if (F.buy.value === "" && F.out.value === "") { F.buy.focus(); return toast("Fill in money in and money out"); }
    St.book.save("nights", { d: F.d.value, title: F.title.value.trim(), buy: n("buy"), out: n("out"), hours: Math.min(48, n("hours")), place: Math.round(n("place")), of: Math.round(n("of")), note: F.note.value.trim() }, id); d.close(); again(); toast(x ? "Changed" : "Night saved"); };
  const del = $("[data-del]", d); if (del) del.onclick = () => { if (del.dataset.sure) { if (Date.now() - del.dataset.sure < 500) return; St.book.drop("nights", id); d.close(); again(); toast("Deleted"); return; } del.dataset.sure = Date.now(); del.textContent = "Tap again to delete it"; };
  d.showModal(); (x ? F.buy : F.title).focus();
}
const again = () => { if (pg().shown === "nights") pg().refresh(); };

/* ---------- the graph: one line, a dot at its end, and a reading for every night ---------- */
const nice = x => { const p = Math.pow(10, Math.floor(Math.log10(x))), f = x / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; };
function graph(el, P) {
  const n = P.length, lo0 = Math.min(0, ...P.map(p => p.sum)), hi0 = Math.max(0, ...P.map(p => p.sum)), step = nice(Math.max(1e-9, (hi0 - lo0) || 1) / 3.2), lo = Math.floor(lo0 / step + 1e-9) * step, hi = Math.ceil(hi0 / step - 1e-9) * step || step, ticks = []; for (let v = lo; v <= hi + step / 1e3; v += step) ticks.push(tidy(v));
  el.innerHTML = `<svg role="img" aria-label="Running total over ${plural(n, "night")}, now ${signed(P[n - 1].sum)}. The list below has every night."></svg><div class="g-tip" hidden><b></b><span></span><small></small></div><div class="g-hit" tabindex="0" role="slider" aria-label="Running total, night by night" aria-valuemin="1" aria-valuemax="${n}" aria-valuenow="${n}"></div>`;
  const svg = $("svg", el), tip = $(".g-tip", el), hit = $(".g-hit", el), L = 8 + Math.max(...ticks.map(t => signed(t).length)) * 7.4; let W = 0, H = 0, X, Y, at = -1, R = 0, slim = false; const end = signed(P[n - 1].sum);
  const draw = () => {
    W = Math.max(260, Math.round(el.clientWidth)); slim = W < 560; H = slim ? 220 : 270; R = slim ? 12 : 18 + end.length * 9; const top = slim ? 32 : 14; X = i => L + 8 + (W - L - 8 - R) * i / n; Y = v => top + (H - top - 30) * (hi - v) / (hi - lo); const pts = [[X(0), Y(0)], ...P.map((p, i) => [X(i + 1), Y(p.sum)])], line = pts.map(p => p.map(v => v.toFixed(1)).join(" ")).join("L");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("width", W); svg.setAttribute("height", H);
    svg.innerHTML = ticks.map(t => `<line class="${t ? "g-grid" : "g-zero"}" x1="${L}" x2="${W - R + 8}" y1="${Y(t)}" y2="${Y(t)}"/><text class="g-num" x="${L - 8}" y="${Y(t) + 4}" text-anchor="end">${signed(t)}</text>`).join("") + `<path class="g-area" d="M${line}L${pts[n][0].toFixed(1)} ${Y(0)}Z"/><path class="g-line" d="M${line}"/><line class="g-cross" y1="8" y2="${H - 26}" visibility="hidden"/><circle class="g-dot" cx="${pts[n][0]}" cy="${pts[n][1]}" r="5"/><circle class="g-dot g-on" r="5" visibility="hidden"/><text class="g-end" x="${pts[n][0] + (slim ? 6 : 12)}" y="${pts[n][1] + (slim ? -13 : 5)}" text-anchor="${slim ? "end" : "start"}">${end}</text><text class="g-num" x="${X(1)}" y="${H - 6}" text-anchor="${n > 1 ? "start" : "middle"}">${day(P[0].x.d, { day: "numeric", month: "short" })}</text>${n > 1 ? `<text class="g-num" x="${X(n)}" y="${H - 6}" text-anchor="end">${day(P[n - 1].x.d, { day: "numeric", month: "short" })}</text>` : ""}`; if (at >= 0) show(at);
  };
  const show = (i, aloud) => { at = i; const p = P[i], x = X(i + 1), y = Y(p.sum), c = $(".g-cross", svg), o = $(".g-on", svg); c.setAttribute("x1", x); c.setAttribute("x2", x); o.setAttribute("cx", x); o.setAttribute("cy", y); c.setAttribute("visibility", "visible"); o.setAttribute("visibility", "visible");
    const name = `${day(p.x.d, { day: "numeric", month: "short", year: "numeric" })}${p.x.title ? ", " + p.x.title : ""}`; $("b", tip).textContent = signed(p.sum); $("span", tip).textContent = `${signed(net(p.x))} that night`; $("small", tip).textContent = name; tip.hidden = false; const w = tip.offsetWidth, left = x + 14 + w > W ? x - 14 - w : x + 14; tip.style.left = Math.max(0, left) + "px"; tip.style.top = (slim ? Y(p.sum) > H / 2 ? 0 : H - 34 - tip.offsetHeight : Math.max(0, Math.min(H - tip.offsetHeight - 30, y - tip.offsetHeight / 2))) + "px";
    hit.setAttribute("aria-valuenow", i + 1); hit.setAttribute("aria-valuetext", `${name}: ${signed(net(p.x))}, total ${signed(p.sum)}`); };
  const hide = () => { at = -1; tip.hidden = true; $$(".g-cross,.g-on", svg).forEach(x => x.setAttribute("visibility", "hidden")); };
  const near = e => { const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width; return Math.max(0, Math.min(n - 1, Math.round((x - X(0)) / (X(n) - X(0)) * n) - 1)); };
  hit.onpointermove = e => show(near(e)); hit.onpointerdown = e => show(near(e)); hit.onpointerleave = e => { if (e.pointerType === "mouse" && document.activeElement !== hit) hide(); }; hit.onblur = hide; hit.onfocus = () => { if (at < 0) show(n - 1); };
  hit.onkeydown = e => { const to = { ArrowLeft: at - 1, ArrowDown: at - 1, ArrowRight: at + 1, ArrowUp: at + 1, Home: 0, End: n - 1 }[e.key]; if (to == null) return; e.preventDefault(); show(Math.max(0, Math.min(n - 1, to))); };
  draw(); if (window.ResizeObserver) { const o = new ResizeObserver(() => { if (!document.body.contains(el)) return o.disconnect(); if (Math.round(el.clientWidth) !== W && el.clientWidth) draw(); }); o.observe(el); }
}

/* ---------- the clock for a home tournament ---------- */
// the plan the lesson "Run a home tournament" teaches: 100 big blinds each, about ten levels, a break halfway
const BLINDS = [25, 50, 75, 100, 150, 200, 300, 400, 600, 1000, 1500, 2000, 3000, 5000, 8000, 10000, 15000, 20000, 30000, 50000], LENGTHS = [5, 6, 8, 10, 12, 15, 20, 25, 30, 40], REST = 10, HOURS = [2, 2.5, 3, 4, 5];
const STACKS = { 200: [[1, 20], [5, 16], [25, 4]], 1000: [[5, 10], [25, 14], [100, 6]], 5000: [[25, 8], [100, 8], [500, 4], [1000, 2]], 10000: [[25, 8], [100, 8], [500, 6], [1000, 6]], 20000: [[100, 10], [500, 6], [1000, 6], [5000, 2]] };
const SHARES = n => n < 5 ? [1] : n < 8 ? [2 / 3, 1 / 3] : n < 12 ? [.5, .3, .2] : n < 16 ? [.4, .3, .2, .1] : [.35, .25, .18, .13, .09], OLD = "showdown-clock", whole = (x, a, b, d) => Number.isFinite(x) ? Math.max(a, Math.min(b, Math.round(x))) : d;
let K = null, beat = 0, sound = null;
function load() {
  let r = null; try { r = JSON.parse(localStorage.getItem(OLD)); } catch (e) {} r = r && typeof r === "object" ? r : {}; const run = r.run && Number.isFinite(r.run.at) && Number.isFinite(r.run.off) ? { at: r.run.at, off: Math.max(0, r.run.off), on: r.run.on === true } : null;
  K = { players: whole(r.players, 2, 30, 8), stack: STACKS[r.stack] ? +r.stack : 5000, hours: HOURS.includes(r.hours) ? r.hours : 3, price: Number.isFinite(r.price) && r.price > 0 ? r.price : 0, mute: r.mute === true, out: whole(r.out, 0, 29, 0), more: whole(r.more, 0, 60, 0), run };
  // a clock left running since another day is over
  if (run && run.on && Date.now() - run.at > 14 * 36e5) K.run = null; K.out = Math.min(K.out, K.players - 1);
}
const keep = () => { try { localStorage.setItem(OLD, JSON.stringify(K)); } catch (e) {} };
// the levels of the evening. The rule of the lesson: near the end the big blind is about a twentieth of all chips
function evening(k) {
  const f = k.stack / 5000, last = BLINDS.findIndex(b => b * 2 * f >= k.players * k.stack / 20) + 1, rest = Math.floor(last / 2), len = LENGTHS.filter(m => m * last + REST <= k.hours * 60).pop() || LENGTHS[0], list = []; let t = 0;
  BLINDS.slice(0, Math.min(BLINDS.length, last + 4)).forEach((b, i) => { list.push({ n: i + 1, sb: b * f, bb: b * 2 * f, from: t, to: t += len * 60 }); if (i + 1 === rest) list.push({ rest: true, n: i + 1, from: t, to: t += REST * 60 }); });
  const chip = STACKS[k.stack], low = chip[0][0], need = chip[1][0], from = list.findIndex((x, i) => !x.rest && x.sb >= need && list.slice(i).every(y => y.rest || y.sb % need === 0)); return { list, len, last, rest, low, free: list[from], done: list.find(x => x.n === last && !x.rest) };
}
const clockOf = s => { s = Math.max(0, Math.ceil(s)); const m = Math.floor(s / 60); return `${m}:${String(s % 60).padStart(2, "0")}`; }, span = s => { const m = Math.round(s / 60); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`; }, blinds = x => `${count2(x.sb)} / ${count2(x.bb)}`;
const gone = () => K.run ? (K.run.off + (K.run.on ? Date.now() - K.run.at : 0)) / 1000 : 0, spot = (E, s) => { const i = E.list.findIndex(x => s < x.to); return i < 0 ? E.list.length - 1 : i; };
function chime(kind) {
  if (K.mute) return; try { const A = window.AudioContext || window.webkitAudioContext; sound = sound || new A(); if (sound.state === "suspended") sound.resume(); const t = sound.currentTime + .05;
    (kind === "soon" ? [[880, 0]] : [[660, 0], [880, .28], [1175, .56]]).forEach(([hz, at]) => { const o = sound.createOscillator(), g = sound.createGain(); o.type = "sine"; o.frequency.value = hz; g.gain.setValueAtTime(0, t + at); g.gain.linearRampToValueAtTime(.32, t + at + .02); g.gain.exponentialRampToValueAtTime(.0008, t + at + 1.1); o.connect(g).connect(sound.destination); o.start(t + at); o.stop(t + at + 1.2); }); } catch (e) {}
}
const stay = on => window.UI.stayOn("clock", on).then(ok => { if (on && !ok && K && K.run && pg() && pg().shown === "clock" && !$("#ck-dark")) redraw(); });
// runs as long as the clock does, on every page of the school, so that nobody misses a new level
let level = -1, warned = -1;
// draws the page again without moving it or losing the button that was pressed
const redraw = () => { const y = scrollY, id = (document.activeElement || {}).id; clock(); scrollTo(0, y); const b = id && document.getElementById(id); if (b) b.focus({ preventScroll: true }); };
function tick() {
  if (!K || !K.run || !K.run.on) { clearInterval(beat); beat = 0; return; } const E = evening(K), s = gone(), i = spot(E, s), x = E.list[i], here = pg() && pg().shown === "clock";
  if (level >= 0 && i !== level) { chime(); const text = x.rest ? `Break: ${REST} minutes` : `Level ${x.n}: blinds ${blinds(x)}`; say(text); if (!here) toast(text); } else if (x.to - s <= 60 && x.to - s > 50 && warned !== i) { warned = i; chime("soon"); } const moved = i !== level; level = i; if (here) { if (moved) redraw(); else face(E, i, s); }
}
const start = () => { if (!beat && K && K.run && K.run.on) { level = spot(evening(K), gone()); warned = -1; beat = setInterval(tick, 250); } };
function face(E, i, s) { const x = E.list[i], b = $("#ck-time"), left = x.to - s; if (!b) return; const over = i === E.list.length - 1 && left <= 0; b.textContent = over ? "0:00" : clockOf(left); $("#ck-bar").style.width = Math.min(100, (s - x.from) / (x.to - x.from) * 100) + "%"; b.classList.toggle("soon", left <= 60 && !x.rest); }
function clock() {
  if (!K) load(); const { view, room, light, back } = pg(), E = evening(K), go = K.run; light("#8a6a12", "#a71930"); const chipRow = STACKS[K.stack], players = K.players + K.more, pool = K.price * players, shares = SHARES(K.players), unit = pool >= 20 ? 1 : .1, paid = shares.map(x => tidy(Math.floor(pool * x / unit + 1e-6) * unit)); paid[0] = tidy(paid[0] + pool - paid.reduce((a, b) => a + b, 0));
  const prizes = `<section class="st-glass st-panel"><h2>Prizes <small>${pool ? `${count2(pool)} in the pot` : `for ${plural(K.players, "player")}`}</small></h2><ol class="ck-prizes">${shares.map((x, i) => `<li><span>${window.Oval.nth(i + 1)}</span><b>${pool ? count2(paid[i]) : Math.round(x * 100) + "%"}</b></li>`).join("")}</ol>${K.price ? "" : '<p class="note">Fill in a price per player to see amounts.</p>'}</section>`;
  const i = go ? spot(E, gone()) : -1, table = `<section class="st-glass st-panel"><h2>Levels <small>${E.len} minutes each</small></h2><ol class="ck-levels">${E.list.map((x, j) => `<li class="${j === i ? "now" : j < i ? "past" : ""} ${x.rest ? "rest" : ""}" ${j === i ? 'aria-current="true"' : ""}><span>${x.rest ? "" : x.n}</span><b>${x.rest ? `Break, ${REST} min` : blinds(x)}</b><em>${span(x.from)}</em></li>`).join("")}</ol><p class="note">The times count from the first hand. Expect the last two players around level ${E.last}. Lucky hands can end it sooner.</p></section>`;
  const hand = `<section class="st-glass st-panel"><h2>Chips for each player <small>${count2(K.stack)} in total</small></h2><div class="ck-chips">${chipRow.map(([v, n], j) => `<div><i class="ck-chip c${j}">${v >= 1000 ? v / 1000 + "K" : v}</i><b>${n}</b><small>${K.players * n} in all</small></div>`).join("")}</div>${E.free ? `<p class="note">From ${blinds(E.free)} on nobody needs the chips of ${E.low}. Swap them for bigger ones.</p>` : ""}</section>`;
  if (!go) {
    view.innerHTML = room(`<div class="crumbs">${back("play", "Play")}</div><header class="page-head"><h1>Tournament clock</h1><p>For your own game night. Say who is coming and how long you want to play, and the blinds, breaks and chips are worked out for you.</p></header>
      <div class="pl-setup"><section class="st-glass st-panel"><div class="fields ck-fields"><label><span>Players</span><input type="number" id="ck-n" min="2" max="30" step="1" inputmode="numeric" value="${K.players}"></label><label><span>Price each, if any</span><input type="number" id="ck-p" min="0" step="any" inputmode="decimal" value="${K.price || ""}" placeholder="10"></label></div>
      <div class="pl-q" role="group" aria-labelledby="ck-s"><h2 id="ck-s">Chips for each player</h2><div class="st-chips wrap pl-row" style="--n:5">${Object.keys(STACKS).map(v => `<button type="button" id="ck-s${v}" data-stack="${v}" aria-pressed="${+v === K.stack}">${count2(+v)}</button>`).join("")}</div></div>
      <div class="pl-q" role="group" aria-labelledby="ck-h"><h2 id="ck-h">How many hours do you want to play?</h2><div class="st-chips wrap pl-row" style="--n:5">${HOURS.map(v => `<button type="button" id="ck-h${v * 10}" data-hours="${v}" aria-pressed="${v === K.hours}">${v}</button>`).join("")}</div></div>
      <div class="ck-sum"><div><b>${E.len}</b><small>minutes a level</small></div><div><b>${blinds(E.list[0])}</b><small>first blinds</small></div><div><b>${span(E.done.to)}</b><small>hours until about the end</small></div></div>
      <div class="st-actions"><button type="button" class="st-btn primary" id="ck-go">${icon("play")}Start the clock</button><a class="st-btn glass" href="#lesson-tour-home-tournament">Read the lesson</a></div></section><div class="stack">${hand}${prizes}</div></div>${table}`, "page-room");
    const set = (k, v) => { K[k] = v; keep(); const h = $("h1", pg().view); window.UI.calm("clock", () => { if (h.isConnected) redraw(); }); };
    $("#ck-n").onchange = e => set("players", whole(parseFloat(e.target.value), 2, 30, 8)); $("#ck-p").onchange = e => { const v = parseFloat(e.target.value); set("price", Number.isFinite(v) && v > 0 ? tidy(v) : 0); };
    $$("[data-stack]", view).forEach(b => b.onclick = () => set("stack", +b.dataset.stack)); $$("[data-hours]", view).forEach(b => b.onclick = () => set("hours", +b.dataset.hours));
    $("#ck-go").onclick = () => { K.run = { at: Date.now(), off: 0, on: true }; K.out = K.more = 0; keep(); chime(); stay(true); start(); clock(); scrollTo(0, 0); }; return;
  }
  const x = E.list[i], nx = E.list.slice(i + 1).find(y => !y.rest), rest = E.list[i + 1] && E.list[i + 1].rest, left = K.players - K.out, avg = Math.round(players * K.stack / left);
  view.innerHTML = room(`<header class="crumbs table-head">${back("play", "Play")}<h1>Tournament clock</h1></header>
    <section class="ck ${go.on ? "" : "off"} ${x.rest ? "rest" : ""}"><span class="st-label">${x.rest ? "Break" : `Level ${x.n}`}${go.on ? "" : " · paused"}</span><b class="ck-time" id="ck-time" role="timer"></b><span class="pbar"><i id="ck-bar"></i></span><div class="ck-blinds"><b>${x.rest ? "Back soon" : blinds(x)}</b><small>${rest ? `Then a break of ${REST} minutes` : nx ? `Next: ${blinds(nx)}` : "The last level on the list"}</small></div>
      <div class="ck-tools"><button type="button" class="st-icon-btn" id="ck-back" aria-label="Back one level">${icon("left")}</button><button type="button" class="st-btn primary" id="ck-hold">${icon(go.on ? "pause" : "play")}${go.on ? "Pause" : "Go on"}</button><button type="button" class="st-icon-btn" id="ck-next" aria-label="Next level">${icon("right")}</button><button type="button" class="st-icon-btn" id="ck-mute" aria-pressed="${!K.mute}" aria-label="Sound at a new level">${icon(K.mute ? "mute" : "sound")}</button></div></section>${go.on && !window.UI.stayOn.works ? '<p class="note" id="ck-dark">This page cannot keep your screen on. Set your device to stay awake, and you will hear every new level.</p>' : ""}
    <div class="ck-row"><div class="ck-step"><span><small>Players left</small><b>${left} of ${K.players}</b></span><button type="button" class="st-icon-btn sm" id="ck-out" aria-label="One player is out" ${left > 1 ? "" : "disabled"}>−</button><button type="button" class="st-icon-btn sm" id="ck-in" aria-label="One player is back" ${K.out ? "" : "disabled"}>+</button></div><div class="ck-step"><span><small>Rebuys</small><b>${K.more}</b></span><button type="button" class="st-icon-btn sm" id="ck-less" aria-label="One rebuy less" ${K.more ? "" : "disabled"}>−</button><button type="button" class="st-icon-btn sm" id="ck-more" aria-label="One rebuy more">+</button></div><div class="ck-step"><span><small>Average stack</small><b>${count2(avg)}${x.rest ? "" : `, ${count(avg / x.bb)}bb`}</b></span></div></div>
    <div class="pair">${table}<div class="stack">${prizes}${hand}<section class="st-glass st-panel"><h2>All done?</h2><p class="note">Write the evening down while you remember it.</p><div class="st-actions"><a class="st-btn glass small" href="#nights">Add it to your game nights</a><button type="button" class="st-btn glass small" id="ck-end">End the clock</button></div></section></div></div>`, "page-room ck-room");
  face(E, i, gone()); const move = s => { K.run.off = Math.max(0, s) * 1000; K.run.at = Date.now(); level = spot(E, s); warned = -1; keep(); };
  $("#ck-hold").onclick = () => { const s = gone() * 1000; K.run = { at: Date.now(), off: s, on: !K.run.on }; keep(); stay(K.run.on); if (K.run.on) start(); redraw(); };
  $("#ck-next").onclick = () => { if (E.list[i + 1]) move(E.list[i + 1].from); redraw(); }; $("#ck-back").onclick = () => { move(gone() - x.from > 5 || !i ? x.from : E.list[i - 1].from); redraw(); }; $("#ck-mute").onclick = () => { K.mute = !K.mute; keep(); if (!K.mute) chime("soon"); redraw(); };
  for (const [id, k, d] of [["ck-out", "out", 1], ["ck-in", "out", -1], ["ck-more", "more", 1], ["ck-less", "more", -1]]) $("#" + id).onclick = () => { K[k] = Math.max(0, Math.min(k === "out" ? K.players - 1 : 60, K[k] + d)); keep(); redraw(); };
  const e = $("#ck-end"); e.onclick = () => { if (!e.dataset.sure) { e.dataset.sure = Date.now(); e.textContent = "Tap again to end it"; return; } if (Date.now() - e.dataset.sure < 500) return; K.run = null; keep(); stay(false); level = -1; clock(); scrollTo(0, 0); }; start();
}
document.addEventListener("visibilitychange", () => { if (!document.hidden && K && K.run && K.run.on) { stay(true); tick(); } });

pages.push({ re: /^plan$/, tab: "you", run() { pick = null; plan(); } }, { re: /^nights$/, tab: "you", run: nights }, { re: /^clock$/, tab: "play", run: clock });
// progress or nights from another device; never while somebody is choosing or typing
St.on(what => { const at = window.Page && window.Page.shown; if ($("dialog[open]")) return; if (at === "plan" && !pick && (what === "sync" || !what) || at === "nights" && what === "book") window.Page.refresh(); });
load(); start(); if (K.run && K.run.on) stay(true);
window.Plan = { chips, card, line, renew, now, build, state, info, monday, evening, get clock() { return K; } };
})();
