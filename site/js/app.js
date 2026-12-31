/* Pages and navigation. Each view draws into #view from the address hash. */
(function () {
"use strict";
const P = window.Poker, St = window.Store, { $, $$, esc, md, pct, num, plural, card, cards, hand, fan, felt, icon, toast, meter, setFace, twice, toQuestion } = window.UI;
const LOOK = [["#0e6b45", "#a71930", ["As", "Ks"]], ["#a71930", "#1f3a8a", ["Ah", "Qh"]], ["#1f4fbf", "#0e6b45", ["Js", "Td", "9s"]], ["#b45309", "#7c2d12", ["9h", "8h"]], ["#7a1f5c", "#1f3a8a", ["Kd", "Kc"]], ["#8a6a12", "#a71930", ["Ac", "Ad"]], ["#0f766e", "#1f3a5f", ["Qs", "Jh"]], ["#b4381a", "#3f4b63", ["Ah", "5h"]], ["#3f4b63", "#a71930", ["7d", "7s"]],
  ["#5b21b6", "#a71930", ["Qs", "Qh"]], ["#4d5b1a", "#0e6b45", ["9d", "9c"]], ["#9d174d", "#1f3a8a", ["Kh", "Tc", "4d", "4s"]], ["#1f2a5c", "#8a6a12", ["As"]], ["#155e75", "#7c2d12", ["Ah", "Kh", "Qd"]]];
const C = window.School.courses.map((c, i) => ({ ...c, n: i + 1, color: LOOK[i % LOOK.length][0], color2: LOOK[i % LOOK.length][1], art: LOOK[i % LOOK.length][2] }));
const LESSONS = C.flatMap(c => c.lessons.map((l, i) => ({ ...l, course: c, n: i + 1 })));
const byId = Object.fromEntries(LESSONS.map(l => [l.id, l])), courseById = Object.fromEntries(C.map(c => [c.id, c]));
const doneIn = c => c.lessons.filter(l => St.passed(l.id)).length;
// a course is complete once its final exam is passed; the school is the list of lessons with an exam after each course
const complete = c => !!St.s.certs[c.id];
const STEPS = C.flatMap(c => [...LESSONS.filter(l => l.course === c).map(l => ({ c, l })), { c, exam: true }]);
const open = s => !complete(s.c) && (s.exam || !St.passed(s.l.id));
// the student is at the lesson opened last. Looking something up in a course before the one the placement test chose does not move that back
const ahead = () => { const at = STEPS.findIndex(s => s.l && s.l.id === St.s.last), from = STEPS.findIndex(s => s.c.id === St.s.start), i = at < from && !St.passed(St.s.last) ? from : Math.max(0, at); return [...STEPS.slice(i), ...STEPS.slice(0, i)].filter(open); }, nextStep = () => ahead()[0] || null;
// what a student has met so far: passed, covered by a passed exam, or skipped by the placement test
const knows = id => { const l = byId[id]; return !l || St.passed(id) || complete(l.course) || (courseById[St.s.start] || { n: 0 }).n > l.course.n; };
// a line for somebody who opens a page before the lesson that explains it
const before = id => knows(id) ? "" : `<p class="note">New to this? The lesson <a href="#lesson-${id}"><b>${esc(byId[id].title)}</b></a> in course ${byId[id].course.n} explains it.</p>`;
const reached = () => Math.max(1, ...C.map(c => doneIn(c) || complete(c) || c.id === St.s.start ? c.n : 0));
const share = c => complete(c) ? 1 : doneIn(c) / c.lessons.length;
const andList = a => a.length < 2 ? a.join("") : a.length === 2 ? a.join(" and ") : `${a.slice(0, 2).join(", ")} and ${a.length - 2} more`;
const glide = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
// a row of choices that does not fit starts at the chosen one
const chosen = () => { const on = $('.st-chips [aria-current], .st-chips [aria-pressed="true"]', view), row = on && on.parentNode; if (row && row.scrollWidth > row.clientWidth) row.scrollLeft += on.getBoundingClientRect().left - row.getBoundingClientRect().left - 16; };
// the lesson on the ten hands came later than the others. Nobody goes on without it who has not passed the lessons that build on it
if (byId["start-ten-hands"] && !knows("start-ten-hands") && !St.passed("start-hand-rankings") && ["start-how-you-win", "start-hand-rankings"].includes(St.s.last)) St.visit("start-ten-hands");
const SAVED = () => St.kept ? "Your progress is saved on this device." : "This browser does not keep your progress. Copy your progress code under You before you leave.";
let retry = ""; // the exam to go back to after a review round
const hours = m => m < 90 ? `${m} min` : `${num(Math.round(m / 30) / 2)} hours`, minutes = c => c.lessons.reduce((a, l) => a + l.minutes, 0);
const view = $("#view");
// a window on a Mac is wide, not tall: from 1200 px on the head of a page (its name, its menu, the way back) stands on the left and everything else beside it. How it looks is in wide.css.
// On a small screen the two boxes do nothing, and the page is one column. A page whose head is one line across keeps it
const HEAD = ".crumbs:not(:has(h1)), .st-chips, .page-head, .you-head, .cx-top, .lesson-head, .findbar", MORE = ".page-head ~ :is(.note, .st-actions)"; // a note and buttons right below the head belong to it when something else follows
const halves = (inner, cls, own) => {
  const t = document.createElement("template"); t.innerHTML = inner; const all = [...t.content.children], upto = q => { const k = all.findIndex(x => !x.matches(q)); return k < 0 ? all.length : k; }, m = upto(`${HEAD}, ${MORE}`), n = m < all.length ? m : upto(HEAD), head = all.slice(0, n);
  if (/table-room/.test(cls) || !head.some(x => x.matches("nav") || $("h1", x))) return `<div class="inner stack ${own}">${inner}</div>`;
  const [side, stage] = ["side", "stage stack"].map(c => Object.assign(document.createElement("div"), { className: c })); side.append(...head); stage.append(...all.slice(n)); return `<div class="inner stack split ${own}">${side.outerHTML}${stage.outerHTML}</div>`;
};
const room = (inner, cls) => `<div class="st-room ${cls || ""}"><i></i><i></i><i></i><div class="st-wrap">${halves(inner, cls || "", "")}</div></div>`;
const plain = (inner, cls) => `<div class="st-wrap">${halves(inner, cls || "", `plain-page ${cls || ""}`)}</div>`;
const light = (a, b) => { const s = document.documentElement.style; s.setProperty("--accent", a); s.setProperty("--accent-2", b); };
const back = (href, text) => `<a class="st-btn glass small back" href="#${href}">${icon("left")}${esc(text)}</a>`;

// the first version of the app: carry finished lessons over to the lessons that replaced them
if (St.s.v1) {
  const MAP = [/goal|win|works/, /deck|cards/, /rank/, /hand.*(start|step|through)|betting|round|street/, /move|action/, /seat|position/, /start|which hands/, /tie|kicker/];
  St.s.v1.forEach(i => { const re = MAP[i], l = re && C[0] && C[0].lessons.find(x => re.test(x.title.toLowerCase())); if (l && !St.s.lessons[l.id]) St.s.lessons[l.id] = { best: 70, done: Date.now(), tries: 1 }; }); St.migrated();
}

/* ---------- home ---------- */
function weekDots() { const today = St.dayKey(), d0 = (new Date().getDay() + 6) % 7; return `<div class="week">${["M", "T", "W", "T", "F", "S", "S"].map((x, i) => { const k = St.shift(today, i - d0); return `<span class="${St.s.days[k] ? "on" : ""} ${i === d0 ? "today" : ""}"><i></i>${x}</span>`; }).join("")}</div>`; }
const poster = c => { const d = doneIn(c), n = c.lessons.length; return `<div class="st-ranked"><span class="st-outline" aria-hidden="true">${c.n}</span><a class="st-poster" style="--accent:${c.color}" href="#course-${c.id}">${fan(c.art)}<span class="st-pill ${complete(c) ? "good" : ""}">${complete(c) ? "Complete" : c.level}</span><span class="st-poster-cap"><b>${esc(c.title)}</b><small>${d ? `${d} of ${n} lessons` : plural(n, "lesson")}</small><span class="pbar"><i style="width:${share(c) * 100}%"></i></span></span></a></div>`; };
// drills in the order that fits the student: the ones that can be played now, then the rest by the lesson that teaches them
const drills = () => { const at = d => d.id === "review" ? (St.waiting() ? 0 : 1e3) : knows(d.from) || (St.s.drills[d.id] || {}).n ? 0 : LESSONS.indexOf(byId[d.from]) + 1; return window.Drills.LIST.slice().sort((a, b) => at(a) - at(b)); };
const drillCard = d => { const s = St.s.drills[d.id], due = d.id === "review" ? St.due().length : 0, acc = due ? `${due} waiting` : d.id !== "review" && s && s.n ? Math.round(s.right / s.n * 100) + "%" : d.from && !knows(d.from) ? `Course ${byId[d.from].course.n}` : null; return `<a class="drillcard" style="--accent:${d.color}" href="#drill-${d.id}">${fan(d.art)}<span class="dc-text"><b>${esc(d.title)}</b><small>${esc(d.sub)}</small></span>${acc == null ? "" : `<span class="st-pill">${acc}</span>`}</a>`; };
function shelf(title, note, inner, id) { return `<section class="st-shelf"><div class="st-shelf-head"><h2>${title}</h2><div class="shelf-nav">${note ? `<span>${note}</span>` : ""}<button type="button" class="st-icon-btn sm" data-rail="${id}" data-dir="-1" aria-label="Scroll back">${icon("left")}</button><button type="button" class="st-icon-btn sm" data-rail="${id}" data-dir="1" aria-label="Scroll forward">${icon("right")}</button></div></div><div class="st-rail" id="${id}" tabindex="0" aria-label="${title}">${inner}</div></section>`; }
function bindRails() { $$("[data-rail]", view).forEach(b => b.onclick = () => { const r = $("#" + b.dataset.rail); r.scrollBy({ left: +b.dataset.dir * r.clientWidth * .8, behavior: glide() }); }); }

function home() {
  const s = nextStep(), l = s && s.l, c = s ? s.c : C[C.length - 1], total = LESSONS.length, d = LESSONS.filter(x => St.passed(x.id)).length, fresh = !d && !St.s.last && !Object.keys(St.s.certs).length, key = St.dayKey(), today = St.s.daily[key], ready = knows("start-first-hands") || today != null;
  const H = !s ? { pill: "School finished", meta: "Every exam passed", h: "You finished the school", line: "Keep sharp with today's five, your old mistakes and the tables.", go: ["#play", "Play a table"] }
    : fresh ? { pill: "Start here", meta: `Course 1: ${c.title}`, h: "Learn poker, start to strong", line: "You do not need to know anything yet. Lesson 1 shows you the cards and the ten hands, with pictures.", go: ["#lesson-" + l.id, "Start lesson 1"] }
    : s.exam ? { pill: "Up next", meta: `Course ${c.n}: ${c.title}`, h: "Final exam", line: "Twelve questions from the whole course. Pass to earn your certificate.", go: ["#exam-" + c.id, "Take the exam"] }
    : { pill: "Up next", meta: `Course ${c.n}: ${c.title}`, h: l.title, line: l.summary, go: ["#lesson-" + l.id, `Lesson ${l.n} of ${c.lessons.length}`] };
  // whoever knows how a hand works goes on with the story, and the next lesson is the second button
  const story = !fresh && (knows("start-one-hand") || St.s.table.hands > 0 || !!window.Street.run()), next = l ? { href: "#lesson-" + l.id, t: l.title, s: `Course ${c.n}, lesson ${l.n} of ${c.lessons.length}` } : s ? { href: "#exam-" + c.id, t: "Final exam", s: `Course ${c.n}: ${c.title}` } : { href: "#library", t: "The library", s: "Every exam is passed" };
  if (story) { const i = window.Street.now().room; light(i.color, i.color2); } else light(c.color, c.color2);
  // the picture and what goes with it: on a wide window they share the first screen
  view.innerHTML = `<div class="home-top">${story ? window.Street.hero(`<a class="st-btn glass" href="${next.href}">${s ? "Next lesson" : "Library"}</a>`) : `<section class="st-hero home-hero"><div class="st-hero-art"></div><span class="st-outline" aria-hidden="true">${fresh ? 1 : c.n}</span>${fan(c.art, "hero-fan")}
    <div class="st-hero-copy st-wrap"><div class="inner stack tight">
      <div class="st-hero-meta"><span class="st-pill">${H.pill}</span><span>${esc(H.meta)}</span></div>
      <h1>${esc(H.h)}</h1>
      <p class="st-hero-line">${esc(H.line)}</p>
      <div class="st-actions"><a class="st-btn primary" href="${H.go[0]}">${icon("play")}${esc(H.go[1])}</a>${fresh ? '<a class="st-btn glass" href="#placement">I already play</a>' : !ready ? (knows("start-how-you-win") ? '<a class="st-btn glass" href="#drill-name">Name your hand</a>' : knows("start-ten-hands") ? '<a class="st-btn glass" href="#drill-ranks">Practice the ten hands</a>' : '<a class="st-btn glass" href="#courses">All courses</a>') : today == null ? '<a class="st-btn glass" href="#daily">Play today\'s five</a>' : '<a class="st-btn glass" href="#drill-table">Practice table</a>'}</div>
    </div></div></section>`}
  <div class="st-wrap home-beside"><div class="inner stack loose">
    ${story ? "" : `<section class="stack home-story">${window.Street.banner(true)}</section>`}
    <section class="strip four">
      ${window.Story.strip()}
      <a class="s-next" href="${next.href}"><span class="st-label">${s ? "Your next lesson" : "Look something up"}</span><b>${esc(next.t)}</b><span class="pbar"><i style="width:${d / total * 100}%"></i></span><small>${esc(next.s)}</small></a>
      <a class="s-daily" href="#daily"><span class="st-label">Today's five</span><b>${today == null ? "Ready to play" : `${num(today)} out of 5`}</b><small>${today != null ? "New questions tomorrow" : knows("start-ten-hands") ? "Five quick questions on what you have learned" : "Five quick questions. Best after your first lesson"}</small></a>
      <div class="s-week"><span class="st-label">${St.streak() ? `${plural(St.streak(), "day")} in a row` : "This week"}</span>${weekDots()}<small>${St.weekXp()} XP this week</small></div>
    </section></div></div></div>
  <div class="st-wrap home-rest"><div class="inner stack loose">
    ${story ? `<section class="stack"><h2 class="sub">A quick game</h2><div class="tablegrid four">${window.Lobby.quick()}</div></section>` : ""}
    <section id="home-plan" class="stack"></section>
    ${shelf("Courses", `${d} of ${total} lessons done`, C.map(poster).join(""), "rail-courses")}
    ${fresh ? "" : window.News.shelf()}
    ${shelf("Drills", "", drills().map(drillCard).join(""), "rail-drills")}
    <section id="home-live" class="stack"></section>
    <section id="board"></section>
  </div></div>`;
  bindRails(); drawBoard(); window.Plan.card($("#home-plan")); window.Live.card($("#home-live"));
}

/* ---------- friends board ---------- */
async function drawBoard() {
  const el = $("#board"); if (!el) return; const cl = St.cloud, week = r => { const k = St.dayKey(), mon = St.shift(k, -((new Date().getDay() + 6) % 7)); return r.day >= mon ? r.week : 0; };
  if (cl.state === "local") { el.innerHTML = `<div class="st-shelf-head"><h2>Friends board</h2></div><p class="note">${window.claude ? "Sign in to Claude to see the friends board. If it stays empty, ask the owner of the school to invite you as an editor." : "The friends board lives on the school's page on claude.ai. " + SAVED()}</p>`; return; }
  const rows = cl.rows.slice().sort((a, b) => week(b) - week(a) || b.xp - a.xp), names = rows.length ? await St.names(rows.map(r => r.id)) : {}; if (!document.body.contains(el)) return; const held = el.contains(document.activeElement) && document.activeElement.id;
  const alive = St.shift(St.dayKey(), -1);
  el.innerHTML = `<div class="st-shelf-head"><h2>Friends board</h2><span>XP this week</span></div>${rows.length ? `<div class="st-rows">${rows.map((r, i) => `<div class="st-row"><span class="st-row-num">${i + 1}</span><span class="st-row-thumb av" aria-hidden="true" data-av="${i}"></span><span><b data-nm="${i}"></b><small>${plural(r.lessons, "lesson")} · ${r.day >= alive ? plural(r.streak, "day") + " in a row" : "resting"}${r.daily != null && r.day === St.dayKey() ? ` · today's five: ${num(r.daily)}` : ""}</small></span><span class="st-row-col"><b>${week(r)}</b> XP</span></div>`).join("")}</div>` : '<p class="note">Nobody has joined yet.</p>'}
    <div class="st-actions">${cl.state === "view" ? '<p class="note">To join, ask the owner of the school to invite you as an editor. Until then your progress stays in this browser.</p>' : St.s.board ? '<button type="button" class="st-btn glass small" id="b-leave">Leave the board</button>' : '<button type="button" class="st-btn primary" id="b-join">Join the board</button><p class="note">Friends will see your name, XP, lessons done and streak.</p>'}</div>`;
  rows.forEach((r, i) => { const p = names[r.id]; $(`[data-nm="${i}"]`, el).textContent = (p && p.name || r.name || "A friend") + (r.id === cl.me ? " (you)" : ""); setFace($(`[data-av="${i}"]`, el), p && p.name || r.name || "A friend", p && p.avatarUrl); });
  const j = $("#b-join"), lv = $("#b-leave"); if (j) j.onclick = async () => { j.disabled = true; if (await St.joinBoard()) toast("You are on the board"); else { j.disabled = false; toast("That did not save. Ask the owner to invite you as an editor."); } }; if (lv) lv.onclick = () => { St.leaveBoard(); toast("You left the board"); };
  if (held) { const b = document.getElementById(held); if (b) b.focus({ preventScroll: true }); }
}

/* ---------- courses ---------- */
const courseRow = c => { const d = doneIn(c), n = c.lessons.length; return `<a class="courserow" style="--accent:${c.color}" href="#course-${c.id}"><span class="cr-art"><span class="st-outline" aria-hidden="true">${c.n}</span>${fan(c.art)}</span><span class="cr-text"><b>${esc(c.title)}</b><small>${esc(c.tagline)}</small><span class="pbar"><i style="width:${share(c) * 100}%"></i></span><span class="cr-meta">${complete(c) ? "Complete" : d === n ? "Exam next" : `${d} of ${n} lessons`} · ${hours(minutes(c))}</span></span></a>`; };
function courses() {
  const c0 = (nextStep() || STEPS[0]).c; light(c0.color, c0.color2);
  const groups = ["Beginner", "Intermediate", "Advanced", "Expert", "Game night"].map(lv => [lv, C.filter(c => c.level === lv)]).filter(g => g[1].length);
  view.innerHTML = plain(`<header class="page-head"><h1>Courses</h1><p>Take them in order, or jump to what you need. Every course ends with a final exam and a certificate.</p></header>
    <div class="findbar"><label class="search" for="l-search"><span class="st-label">Find a lesson</span><input type="search" id="l-search" placeholder="Pot odds, bluff, blinds" autocomplete="off"></label><a class="st-btn glass" href="#placement">Find my starting point</a></div>
    <div id="found" class="st-rows" hidden></div><div id="all" class="stack loose">${groups.map(([lv, list]) => `<section class="stack"><h2 class="sub">${lv}</h2><div class="courselist">${list.map(courseRow).join("")}</div></section>`).join("")}</div>`);
  const q = $("#l-search"), found = $("#found"), all = $("#all"); q.oninput = () => {
    const w = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean); found.hidden = !w.length; all.hidden = !!w.length; if (!w.length) return;
    const text = l => [l.title, l.summary, l.course.title, ...l.goals, ...l.blocks.filter(b => b.t === "terms").flatMap(b => b.items.map(x => x.term))].join(" ").toLowerCase(), score = l => w.filter(x => l.title.toLowerCase().includes(x)).length, hit = LESSONS.filter(l => w.every(x => text(l).includes(x))).sort((a, b) => score(b) - score(a));
    found.innerHTML = hit.length ? hit.map(l => lessonRow(l, l.course.n, `${l.course.title} · ${l.summary}`)).join("") : '<p class="note">No lesson matches that. The Library has a glossary of poker words.</p>';
  };
}
const lessonRow = (l, n, sub, next) => { const s = St.s.lessons[l.id], ok = St.passed(l.id); return `<a class="st-row lesson-row ${ok ? "done" : next ? "next" : ""}" href="#lesson-${l.id}"><span class="st-row-num">${n}</span><span class="state">${ok ? icon("check") : next ? icon("play") : ""}</span><span><b>${esc(l.title)}</b><small>${esc(sub)}</small></span><span class="st-row-col">${s && s.best ? `<b>${s.best}%</b> best` : `<b>${l.minutes}</b> min`}</span></a>`; };
const watchRow = id => { const w = window.Watch.forLesson(id); return w ? `<a class="st-row lesson-row watch-row ${St.s.watch[w.id] ? "done" : ""}" href="#watch-${w.id}"><span class="st-row-num" aria-hidden="true"></span><span class="state">${icon(St.s.watch[w.id] ? "check" : "play")}</span><span><b>Watch: ${esc(w.title)}</b><small>${esc(w.line)}</small></span><span class="st-row-col"><b>${w.min}</b> min</span></a>` : ""; };
function course(id) {
  const c = courseById[id]; if (!c) return go("courses"); light(c.color, c.color2);
  const d = doneIn(c), n = c.lessons.length, ok = complete(c), nx = ok ? null : c.lessons.find(l => !St.passed(l.id)), sp = c.spots || [], spd = sp.filter(s => St.s.spots[s.id]).length, ex = St.s.exams[c.id], stop = window.Places.LIST.find(p => p.extra && p.course === c.id); // a stop of the night train that belongs to this course
  view.innerHTML = `<section class="st-hero course-hero"><div class="st-hero-art"></div><span class="st-outline" aria-hidden="true">${c.n}</span><div class="hero-lot">${fan(c.art, "hero-fan")}</div><div class="st-hero-copy st-wrap"><div class="inner stack tight"><div class="st-hero-meta"><span class="st-pill">${c.level}</span><span>${plural(n, "lesson")} and a final exam · ${hours(minutes(c))}</span></div><h1>${esc(c.title)}</h1><p class="st-hero-line">${esc(c.about)}</p><div class="st-actions">${nx ? `<a class="st-btn primary" href="#lesson-${nx.id}">${icon("play")}${d ? "Continue" : "Start"}: ${esc(nx.title)}</a>` : ok ? `<button type="button" class="st-btn primary" id="see-cert">See your certificate</button>` : `<a class="st-btn primary" href="#exam-${c.id}">${icon("play")}Take the final exam</a>`}<a class="st-btn glass" href="#courses">All courses</a></div></div></div></section>
    <div class="st-wrap"><div class="inner stack loose"><section class="st-shelf"><div class="st-shelf-head"><h2>Lessons</h2><span>${d} of ${n} done</span></div><div class="st-rows">${c.lessons.map((l, i) => lessonRow(l, i + 1, l.summary, l === nx) + watchRow(l.id)).join("")}</div></section>
    <div class="pair">${sp.length ? `<section class="courserow wide"><span class="cr-text"><b>Table decisions</b><small>${plural(sp.length, "real situation")} that use what this course teaches. ${spd ? `You have played ${spd}.` : ""}</small></span><a class="st-btn glass" href="#decisions-${c.id}">Play them</a></section>` : ""}
    <section class="courserow wide"><span class="cr-text"><b>Final exam</b><small>${ok ? `Passed. Your best score is ${ex ? ex.best : 75}%.` : ex ? `Your best score is ${ex.best}%. You need 75%.` : "Twelve questions from the whole course. Know it all already? Take it any time."}</small></span><a class="st-btn glass" href="#exam-${c.id}">${ex ? "Take it again" : "Take the exam"}</a></section>${stop ? `<section class="courserow wide"><span class="cr-text"><b>${esc(stop.name)}</b><small>${esc(stop.line)} ${plural(stop.parts.length, "written evening")} and a match, for everybody who knows this course or has ${plural(stop.after, "card")} of the torn deck.</small></span><a class="st-btn glass" href="#place-${stop.id}">Look inside</a></section>` : ""}</div></div></div>`;
  const b = $("#see-cert"); if (b) b.onclick = () => certificate(c);
}

/* ---------- a lesson ---------- */
// the page where you use a lesson at once. For a drill the list of drills says which lesson it belongs to
const USE = {
  "start-hand-rankings": "drill-ranks", "start-first-hands": "drill-table", "post-board-texture": "drill-texture", "adv-blockers": "drill-nuts",
  "read-player-types": "table-mixed", "read-loose-tables": "table-home", "adv-defending": "table-tough",
  "pre-early-seats": ["my-charts", "Practice it", "Your charts", "Box by box, until you know which hands open from which seat.", ["Ah", "Jh"]],
  "pre-big-blind": ["replies", "Practice it", "After a raise", "The chart of the big blind against a raise from every seat, and how it changes with the person who raised.", ["Kd", "Td"]], "tour-push-or-fold": ["replies", "Practice it", "All-in or fold", "With 4 to 12 big blinds: which hands go all-in from which seat, and against whom.", ["5h", "5c"]],
  "home-bankroll": ["nights", "For your own evenings", "Game nights", "Note what you put in and what you took home, and see how it adds up.", ["Td", "Tc"]],
  "tour-home-tournament": ["clock", "For your own evening", "Tournament clock", "Blinds, breaks, chips for each player and prizes, worked out for your group.", ["As", "Ah"]],
  "og-your-night": ["choice", "For your next evening", "Dealer's choice", "Rule cards for eleven games. Pick one, or let the deck decide.", ["As", "Kh"]],
  "pro-tilt": ["climb", "Play it", "The climb", "A year of poker with $300. The bad weeks come too.", ["Kh", "Qh"]],
  // the lessons of the Expert courses go on with a situation of the difficult hands
  "rt-commit": "hard-bigpot", "af-first-bet": "hard-flopbet", "af-they-checked": "hard-checked", "af-blinds": "hard-blinds", "af-crowd": "hard-crowd", "tc-second-bet": "hard-second", "tc-they-bet-again": "hard-again", "tc-raised": "hard-raised",
  "lc-thin": "hard-onepair", "lc-missed": "hard-missed", "lc-big-bet": "hard-bigbet", "lc-raised": ["faceup", "Practice it", "Face up", "The whole course at once: a plan for all the hands you could have on the last card, and somebody who reads it.", ["Qs", "Qd"]],
  // and so do those about Omaha
  "om-nuts": "hard-omasecond", "om-big-draws": "hard-omadraw", "om-sets": "hard-omaturn", "om-pot-bets": "hard-omaraised", "om-crowd": "hard-omacrowd", "om-blockers": "hard-omamissed", "om-aces": "hard-omaaces", "om-one-hand": "table-omaha", "og-pot-limit": "table-omaha",
  "pro-review": ["check", "With your own hands", "Check a hand", "Put in a hand from a real evening. The coach goes through every decision.", ["Ad", "Qs"]]
};
const useCard = id => {
  const u = USE[id] || (window.Drills.LIST.find(d => d.from === id) || {}).id; if (!u) return ""; let v = u;
  if (typeof u === "string") { const [kind, name] = u.includes("-") ? u.split("-") : ["drill", u], h = kind === "hard" && window.Hard.spot(name), x = h ? { title: h.name, sub: h.line, art: h.art } : kind === "table" ? window.Tables.GAMES[name] : window.Drills.LIST.find(d => d.id === name); v = [kind + "-" + name, kind === "table" ? "Play it" : h ? "Difficult hands" : "Practice it", x.title, x.sub + (/[.?!]$/.test(x.sub) ? "" : "."), x.art]; }
  return `<a class="w-link" href="#${v[0]}">${fan(v[4])}<span class="cr-text"><small>${v[1]}</small><b>${v[2]}</b><small>${v[3]}</small></span><span class="wc-play">${icon("play")}</span></a>`;
};
function lesson(id) {
  const l = byId[id]; if (!l) return go("courses"); const c = l.course; light(c.color, c.color2); St.visit(id);
  const idx = LESSONS.indexOf(l), nx = LESSONS[idx + 1], told = window.Watch.forLesson(id), last = l.n === c.lessons.length;
  view.innerHTML = room(`<div class="crumbs lesson-crumbs">${back("course-" + c.id, c.title)}<button type="button" class="st-btn glass small" id="listen" hidden>${icon("sound")}<span>Listen</span><small></small></button><span class="count"><i>Lesson </i>${l.n} of ${c.lessons.length}</span></div>
    <header class="lesson-head"><span class="st-outline" aria-hidden="true">${l.n}</span><h1>${esc(l.title)}</h1><p>${esc(l.summary)}</p></header>
    <div class="lesson-grid"><article class="blocks">${window.Lesson.spreads(l.blocks)}
      ${told ? `<a class="w-link" href="#watch-${told.id}">${fan(told.art)}<span class="cr-text"><small>Watch it in a hand, ${told.min} min</small><b>${esc(told.title)}</b><small>${esc(told.line)}</small></span><span class="wc-play">${icon("play")}</span></a>` : ""}
      <section class="checkbox" id="check"><div class="st-glass st-panel"><h2>Lesson check <small>${plural(l.check.length, "question")}</small></h2><p class="q">Ready? Get 70% to pass the lesson.</p><div class="st-actions"><button type="button" class="st-btn primary" id="start-check">Start the check</button></div></div></section>
      ${useCard(id)}
      ${window.Ask.state === "off" ? "" : `<p class="note unclear">Something still unclear? <button type="button" class="linkish" data-ask="">${window.Mentor.ask()} about this lesson</button></p>`}
      <nav class="lesson-nav" aria-label="Lessons">${idx ? `<a class="st-btn glass" href="#lesson-${LESSONS[idx - 1].id}">${icon("left")}Previous</a>` : "<span></span>"}${last && !complete(c) ? `<a class="st-btn glass" href="#exam-${c.id}">Final exam${icon("right")}</a>` : nx ? `<a class="st-btn glass" href="#lesson-${nx.id}">Next lesson${icon("right")}</a>` : ""}</nav></article>
    <aside class="lesson-side"><div class="st-glass st-panel"><h2>After this lesson</h2><ul class="goals">${l.goals.map(g => `<li>${md(g)}</li>`).join("")}</ul></div><div class="st-glass st-panel"><h2>${esc(c.title)}</h2><ol class="st-feed side-feed">${c.lessons.map((x, i) => `<li class="${x.id === id ? "now" : St.passed(x.id) ? "" : "future"}"><a href="#lesson-${x.id}" ${x.id === id ? 'aria-current="page"' : ""}><span class="n">${i + 1}</span><b>${esc(x.title)}</b>${St.passed(x.id) ? icon("check") : ""}</a></li>`).join("")}</ol></div></aside></div>`, "page-room lesson-room");
  window.Lesson.mountBlocks(view, l.blocks, c.level === "Beginner"); window.Listen.button($("#listen"), id, $(".blocks", view), l.blocks);
  const box = $("#check"), start = () => { box.innerHTML = '<section class="st-glass st-panel"></section>'; window.Lesson.check(box.firstChild, l, (score, right, n, missed) => {
    if (score >= 70) window.Feel.sting("learned"); const r = St.lesson(id, score), pass = score >= 70, still = complete(c) ? [] : c.lessons.filter(x => !St.passed(x.id)), exam = !still.length && !complete(c), gaps = last && still.length, toExam = ["Take the final exam", () => { location.hash = "exam-" + c.id; }];
    window.Drills.result(box, { kicker: pass ? "Lesson passed" : "Not yet", score: `${right}/${n}`, sub: !pass ? "You need 70% to pass" : r.gain ? `+${r.gain} XP` : "Still sharp", list: missed, line: pass ? (exam ? `That was the last lesson of **${c.title}**. The final exam is next.` : gaps ? `That is the end of **${c.title}**. Still open: ${andList(still.map(x => `**${x.title}**`))}.` : nx ? `Next up: **${nx.title}**. ${nx.summary}` : "That was the last lesson in the school.") : "Read about these once more, then try the check again. They are also saved under **Review mistakes**.", actions: pass ? [...(exam ? [toExam] : gaps ? [["Open the first one", () => { location.hash = "lesson-" + still[0].id; }], toExam] : nx ? [["Next lesson", () => { location.hash = "lesson-" + nx.id; }]] : []), ["Back to the course", () => { location.hash = "course-" + c.id; }]] : [["Try again", start], ["Back to the top", () => window.scrollTo({ top: 0, behavior: glide() })]] });
  }); const f = $("[data-i]", box); if (f) f.focus({ preventScroll: true }); toQuestion(box); };
  $("#start-check").onclick = start;
}

/* ---------- the big moment ---------- */
let closeCert = null; // set while a certificate is open
function certificate(c) {
  const was = document.activeElement, nx = C[c.n], el = document.createElement("div"), when = St.s.certs[c.id] ? new Date(St.s.certs[c.id]) : new Date();
  el.className = "st-moment fixed st"; el.style.setProperty("--accent", c.color); el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Course complete");
  el.innerHTML = `<div class="st-reveal"><span class="st-kicker">Course complete</span><span class="st-outline" aria-hidden="true">${c.n}</span><span class="st-reveal-sub"></span><h2>${esc(c.title)}</h2><div class="st-verdict"><b>${(St.s.exams[c.id] || { best: 75 }).best}%</b><span>in the final exam. Passed on ${when.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}.</span></div><div class="st-actions"><a class="st-btn primary" href="#${nx ? "course-" + nx.id : "train"}">${nx ? `Next course: ${esc(nx.title)}` : "Keep practicing"}</a><button type="button" class="st-btn glass">Close</button></div></div>`;
  $(".st-reveal-sub", el).textContent = St.s.name ? `${St.s.name} has finished` : "You have finished";
  const close = closeCert = () => { closeCert = null; el.remove(); document.removeEventListener("keydown", key, true); if (was && document.body.contains(was)) was.focus({ preventScroll: true }); }, key = e => { if (e.key === "Escape") { e.stopPropagation(); close(); } else if (e.key === "Tab") { const f = $$("a,button", el), i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus(); } };
  document.addEventListener("keydown", key, true); $("button", el).onclick = close; $("a", el).onclick = close; document.body.append(el); $("a", el).focus({ preventScroll: true });
}

/* ---------- final exams and the starting point ---------- */
function exam(id) {
  const c = courseById[id]; if (!c) return go("courses"); light(c.color, c.color2); const x = St.s.exams[id], d = doneIn(c), n = c.lessons.length;
  view.innerHTML = room(`<div class="crumbs">${back("course-" + c.id, c.title)}</div><header class="page-head slim"><h1>Final exam</h1><p>${esc(c.title)}</p></header><div id="drill"><section class="st-glass st-panel round"><h2>Before you start <small>${x ? `Best so far ${x.best}%` : "About 6 minutes"}</small></h2><ul class="goals big"><li>Eight questions from the lessons and four table decisions.</li><li>You need 75% to pass. A playable choice in a decision counts half.</li><li>The questions change every time, and you can try as often as you like.</li></ul>${d < n && !complete(c) ? `<p class="note">You have finished ${d} of ${n} lessons. That is fine: passing the exam completes the course.</p>` : ""}<div class="st-actions"><button type="button" class="st-btn primary" id="go-exam">Start the exam</button></div></section></div>`, "page-room narrow");
  const root = $("#drill"), run = () => window.Drills.exam(root, c, (pts, n) => {
    const score = Math.round(pts / n * 100), pass = score >= 75, r = St.exam(c.id, score), nx = C[c.n];
    if (pass && nx && !complete(nx)) St.visit(nx.lessons[0].id);
    window.Drills.result(root, { kicker: pass ? "Exam passed" : "Not yet", score: `${num(pts)}/${n}`, sub: !pass ? "You need 75% to pass" : r.gain ? `+${r.gain} XP` : "Still sharp", line: pass ? (nx ? `Next course: **${nx.title}**. ${nx.tagline}` : "That was the last exam in the school.") : "The questions you missed are waiting under **Review mistakes**. Go through those, then come back.", actions: pass ? [nx ? ["Next course", () => { location.hash = "course-" + nx.id; }] : ["Keep practicing", () => { location.hash = "train"; }], ["Your certificate", () => certificate(c)]] : [["Review mistakes", () => { retry = c.id; location.hash = "drill-review"; }], ["Try again", run]] });
    if (pass) window.Feel.sting(r.first ? "won" : "learned"); if (r.first) certificate(c);
  });
  $("#go-exam").onclick = () => { run(); toQuestion(root); };
}
function placement() {
  light("#1f4fbf", "#0e6b45");
  view.innerHTML = room(`<div class="crumbs">${back("courses", "Courses")}</div><header class="page-head slim"><h1>Find your starting point</h1><p>For anyone who has played before.</p></header><div id="drill"><section class="st-glass st-panel round"><h2>How it works <small>3 to 8 minutes</small></h2><ul class="goals big"><li>Up to three questions from each course, getting harder.</li><li>It stops when a course has something to teach you, and sends you there.</li><li>Guessing sends you too far, so pick the answer you would really give.</li></ul><div class="st-actions"><button type="button" class="st-btn primary" id="go-place">Start</button></div></section></div>`, "page-room narrow");
  const root = $("#drill"), way = C.filter(c => c.level !== "Game night"); // other games say nothing about how well somebody plays this one
  $("#go-place").onclick = () => window.Drills.placement(root, way, (k, asked) => {
    const top = k >= way.length, c = way[Math.min(k, way.length - 1)]; St.place(k ? c.id : ""); if (k) St.visit(c.lessons[0].id); window.Plan.renew();
    // some stops of the night train ask for a course, and whoever has been put behind it may get off there
    const J = window.Places, open = J.LIST.filter(p => p.extra && J.DOOR.ok(p)).sort((a, b) => courseById[b.course].n - courseById[a.course].n).map(p => p.name), train = open.length ? ` On the night train ${open.length > 2 ? `${open[0]}, ${open[1]} and ${plural(open.length - 2, "more stop")}` : andList(open)} ${open.length > 1 ? "are" : "is"} open for you now.` : "";
    window.Drills.result(root, { kicker: "Your starting point", score: String(c.n), sub: `Course ${c.n}: ${c.title}`, line: top ? `You passed every stage in ${asked} questions. Go for the exams and collect the certificates.${train}` : k ? `${c.about} You can still take the exams of the courses before it to earn their certificates.${train}` : "Start at the beginning. It goes quickly when some of it is familiar.", actions: [["Go to the course", () => { location.hash = "course-" + c.id; }], train ? ["See the night train", () => { location.hash = "map"; }] : ["See all courses", () => { location.hash = "courses"; }]] });
  });
}

/* ---------- training ---------- */
function train() {
  light("#1f4fbf", "#0e6b45"); const t = St.s.daily[St.dayKey()], sp = window.Drills.spots(), seen = sp.filter(s => St.s.spots[s.id]).length;
  view.innerHTML = plain(`${window.Page.tableChips("train")}<header class="page-head"><h1>Drills</h1><p>Short rounds with instant feedback. Little and often beats one long session.</p></header>
    <a class="daily" href="#daily"><span class="cr-text"><b>Today's five</b><small>${t == null ? "Five mixed questions on what you have learned so far. Friends on the same course get the same ones." : `You scored ${num(t)} out of 5. New questions tomorrow.`}</small></span>${fan(["Td", "Jd", "Qd", "Kd", "Ad"])}<span class="st-btn primary">${t == null ? "Play" : "Play again"}</span></a>
    <div class="pair">${window.MyCharts.card()}${window.Sprint.card()}</div><div class="pair">${window.Replies.card()}${window.Faceup.card()}</div>
    <div class="drillgrid">${drills().map(drillCard).join("")}</div><p class="note">${window.Drills.LIST.some(d => d.from && !knows(d.from)) ? "A course number on a card shows which course teaches its ideas. " : ""}${seen} of ${sp.length} decisions seen so far.</p>`);
}
function drill(id, courseId) {
  const d = window.Drills.LIST.find(x => x.id === id); if (!d) return go("train"); const c = courseId && courseById[courseId]; light(c ? c.color : d.color, c ? c.color2 : "#0e6b45");
  const top = c ? back("course-" + c.id, c.title) : back("train", "Drills"), table = id === "table";
  // the practice table is a table like the others: a head of one line, and on a phone the whole screen
  view.innerHTML = room(`${table ? `<header class="crumbs table-head"><a class="st-btn glass small back" href="#train">${icon("left")}<span class="hide-s">Drills</span></a><h1>${esc(d.title)}</h1><span class="count" id="pt-head"></span>${window.Ranks.button}<button type="button" class="st-icon-btn sm tb-ask" data-ask="" aria-label="Ask the coach">${icon("chat")}</button></header>` : `<div class="crumbs">${top}</div><header class="page-head slim"><h1>${esc(d.title)}</h1><p>${c ? esc("From the course " + c.title) : esc(d.sub)}</p></header>`}${id === "spots" ? `<div class="st-chips" role="group" aria-label="Course">${[["", "All courses"], ...C.filter(x => (x.spots || []).length).map(x => [x.id, x.title])].map(([v, t]) => `<button type="button" data-c="${v}" aria-pressed="${v === (courseId || "")}">${esc(t)}</button>`).join("")}</div>` : ""}${table ? "" : c ? before(c.lessons[0].id) : d.from ? before(d.from) : ""}<div id="drill"></div>`, table ? "page-room table-room" : "page-room narrow"); if (table) document.body.classList.add("at-table");
  $$("[data-c]", view).forEach(b => b.onclick = () => { location.hash = b.dataset.c ? "decisions-" + b.dataset.c : "drill-spots"; }); chosen(); window.Drills.run($("#drill"), id, { course: courseId, exam: id === "review" ? retry : "", reach: reached() });
}
function daily() { light("#a71930", "#1f4fbf"); view.innerHTML = room(`<div class="crumbs">${back("home", "Home")}</div><header class="page-head slim"><h1>Today's five</h1><p>${new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}</p></header><div id="drill"></div>`, "page-room narrow"); window.Drills.daily($("#drill")); }

/* ---------- library ---------- */
const MATCH = [["Pair against a lower pair", ["Ah", "As"], ["Kd", "Kc"]], ["Pair against two higher cards", ["Qd", "Qc"], ["Ah", "Kh"]], ["Pair against two lower cards", ["Ts", "Td"], ["9h", "8h"]], ["Higher card, same kicker rank below", ["Ah", "Kd"], ["As", "Qc"]], ["Two high cards against two low", ["Ah", "Kd"], ["8s", "7s"]]];
let matchHTML = "";
function library(tab) {
  const T = [["hands", "Hand rankings"], ["charts", "Opening charts"], ["odds", "Odds"], ["tools", "Calculators"], ["glossary", "Glossary"]]; tab = T.some(t => t[0] === tab) ? tab : "hands"; light("#8a6a12", "#a71930");
  const body = {
    hands: () => `<div class="st-rows">${window.Ranks.HANDS.map(([n, d, ex, k, o], i) => `<div class="rank-row"><span class="st-row-num">${i + 1}</span><span class="hand tight">${window.Ranks.lit(ex, i, { size: "sm" })}</span><span class="rk"><b>${n}</b><small>${d}</small></span><span class="st-row-col"><b>${o}</b></span></div>`).join("")}</div><p class="note">Every hand beats all the hands below it. The bright cards make the hand, the faded ones only fill it up to five. The percentage is how often you end up with exactly this hand when you see all seven cards. Royal flushes are not counted again under straight flush.</p><div class="st-actions"><a class="st-btn glass" href="#lesson-start-ten-hands">Learn the ten hands</a><a class="st-btn glass" href="#drill-ranks">Practice them</a></div>`,
    charts: () => `<p class="note explain">A chart shows the hands to play from your seat when everybody before you has folded. Raise the marked hands to about 2.5bb and fold the rest. In the names, <b>s</b> means suited (one suit) and <b>o</b> means offsuit (two suits). The charts are for cash games with six players and stacks of 100bb. Play fewer hands when many players behind you call.</p>${before("pre-opening-raise")}<section data-w="range-chart"></section>`,
    odds: () => { if (!matchHTML) matchHTML = MATCH.map(([n, a, b]) => { const e = P.equity(a, b, [], { iterations: 40000, rng: P.seeded(5) }).equity; return `<tr><td>${n}</td><td class="nb">${a.map(P.label).join(" ")}</td><td class="nb">${b.map(P.label).join(" ")}</td><td class="nb">${Math.round(e * 100)}% to ${100 - Math.round(e * 100)}%</td></tr>`; }).join(""); const O = [["Gutshot straight draw", 4], ["Two overcards", 6], ["Open-ended straight draw", 8], ["Flush draw", 9], ["Flush draw and gutshot", 12], ["Flush draw and open-ended", 15]];
      return `<section><h2 class="sub">Chance to hit your draw</h2><div class="st-table"><table><thead><tr><th>Draw</th><th>Outs</th><th>Next card</th><th>Flop to river</th></tr></thead><tbody>${O.map(([n, k]) => `<tr><td>${n}</td><td>${k}</td><td>${pct(P.hitChance(k, 1), 1)}</td><td>${pct(P.hitChance(k, 2), 1)}</td></tr>`).join("")}</tbody></table></div></section><section><h2 class="sub">Price of a call</h2><div class="st-table"><table><thead><tr><th>They bet</th><th>You must win</th><th>A bluff must work</th></tr></thead><tbody>${[["A quarter pot", .25], ["A third of the pot", 1 / 3], ["Half pot", .5], ["Two thirds of the pot", 2 / 3], ["Three quarters", .75], ["Full pot", 1], ["Double the pot", 2]].map(([n, b]) => `<tr><td>${n}</td><td>${pct(b / (1 + 2 * b), 1)}</td><td>${pct(b / (1 + b), 1)}</td></tr>`).join("")}</tbody></table></div></section><section><h2 class="sub">Common all-ins before the flop</h2><div class="st-table"><table><thead><tr><th>Match-up</th><th>Hand</th><th>Against</th><th>Wins about</th></tr></thead><tbody>${matchHTML}</tbody></table></div></section>`; },
    tools: () => { const L = [["equity", { hero: ["Ah", "Kh"], villain: ["Qd", "Qc"] }], ["pot-odds", { pot: 12, bet: 6 }], ["rule-24", { outs: 9 }], ["ev", { win: 40, pot: 18, cost: 6 }], ["bluff-math", { bet: 50 }], ["spr", { stack: 95, pot: 6 }], ["combos", { hand: "AK" }], ["icm", { stacks: [5000, 3000, 2000], prizes: [50, 30, 20] }], ["bankroll", {}]].map(([w, p]) => `<section data-w="${w}" data-p="${esc(JSON.stringify(p))}"></section>`), half = L => `<div class="stack">${L.join("")}</div>`; return `<div class="cols">${half(L.slice(0, 5))}${half(L.slice(5))}</div>`; },
    glossary: () => `<label class="search" for="g-search"><span class="st-label">Find a word</span><input type="search" id="g-search" placeholder="Kicker, button, value bet" autocomplete="off"></label><dl class="terms" id="g-list"></dl>`
  }[tab]();
  // the tools sit on glass, so those two pages are lit; the reading pages stay plain
  const page = tab === "charts" || tab === "tools" ? x => room(x, "page-room lib-room") : plain;
  view.innerHTML = page(`<header class="page-head"><h1>Library</h1></header><nav class="st-chips" aria-label="Library sections">${T.map(([v, t]) => `<a href="#library-${v}" ${v === tab ? 'aria-current="page"' : ""}>${t}</a>`).join("")}</nav><div class="stack loose">${body}</div>`);
  chosen(); $$("[data-w]", view).forEach(el => window.Widgets.mount(el, el.dataset.w, el.dataset.p ? JSON.parse(el.dataset.p) : {}));
  const s = $("#g-search"); if (s) { const G = window.School.glossary, draw = () => { const q = s.value.trim().toLowerCase(), hit = G.filter(g => !q || g.term.toLowerCase().includes(q) || (q.length > 2 && g.def.toLowerCase().includes(q))).sort((a, b) => (b.term.toLowerCase().startsWith(q) - a.term.toLowerCase().startsWith(q)) || a.term.localeCompare(b.term)); $("#g-list").innerHTML = hit.map(g => { const l = byId[g.lesson]; return `<div><dt>${esc(g.term)}</dt><dd>${md(g.def)}${l ? ` <a href="#lesson-${l.id}">Lesson: ${esc(l.title)}</a>` : ""}</dd></div>`; }).join("") || '<p class="note">No word matches that. Try a shorter one.</p>'; }; s.oninput = draw; draw(); }
}

/* ---------- you ---------- */
function you() {
  const S = St.s, now = window.Street.now(), got = window.Story.mine(now.R).length; light("#a71930", "#0e6b45"); const days = 35, today = St.dayKey(), dr = window.Drills.LIST.filter(d => S.drills[d.id] && S.drills[d.id].n), max = Math.max(20, ...Object.values(S.days)), done = C.filter(complete);
  view.innerHTML = room(`${window.Plan.chips("you")}<header class="you-head"><div><span class="st-label">${now.fresh ? "Your story has not begun yet" : `Your story: ${esc(now.label.toLowerCase())}`}</span><h1>${now.fresh ? "You" : esc(now.room.name)}</h1><p>${now.fresh ? '<a href="#career">It starts in a kitchen.</a>' : `${now.money}, and ${got} of 52 cards of the torn deck. <a href="#career">Go on</a>`}</p><span class="pbar"><i style="width:${got / 52 * 100}%"></i></span></div><span class="st-outline" aria-hidden="true">${got}</span></header>
    <div class="pair">${window.Dossier.card()}${window.Mentor.card()}</div><div class="pair">${window.Deck.link()}${window.MyCharts.card()}</div>
    <div class="cols"><div class="stack"><section class="st-glass st-panel"><h2>Last five weeks</h2><div class="habit"><div class="heat" role="img" aria-label="${plural(Object.keys(S.days).length, "day")} with practice">${Array.from({ length: days }, (_, i) => { const k = St.shift(today, i - days + 1), v = S.days[k] || 0; return `<i style="--v:${v ? .25 + .75 * Math.min(1, v / max) : 0}" title="${k}: ${v} XP"></i>`; }).join("")}</div><div class="st-tiles"><div><b>${St.streak()}</b><small>Days in a row</small></div><div><b>${St.weekXp()}</b><small>XP this week</small></div><div><b>${S.table.hands || S.play.hands}</b><small>Hands played</small></div></div></div></section>
    <section class="st-glass st-panel"><h2>Courses</h2><div class="st-meters">${C.map(c => meter(c.title, share(c), complete(c) ? "Done" : `${doneIn(c)}/${c.lessons.length}`)).join("")}</div></section>
    <section class="st-glass st-panel"><h2>Skills <small>right answers</small></h2>${dr.length ? `<div class="st-meters">${dr.map(d => meter(d.title, S.drills[d.id].right / S.drills[d.id].n, Math.round(S.drills[d.id].right / S.drills[d.id].n * 100) + "%")).join("")}</div>` : '<p class="note">Play a round of drills and your accuracy shows up here.</p>'}</section></div>
    <div class="stack"><section class="st-glass st-panel"><h2>Certificates</h2>${done.length ? `<div class="certs">${done.map(c => `<button type="button" class="cert" style="--accent:${c.color}" data-cert="${c.id}"><span class="st-outline">${c.n}</span><b>${esc(c.title)}</b></button>`).join("")}</div>` : '<p class="note">Pass the final exam of a course to earn its certificate.</p>'}</section>
    <section class="st-glass st-panel"><h2>Your details</h2><label class="field" for="p-name"><span>Name on certificates</span><input type="text" id="p-name" maxlength="40" autocomplete="off" value="${esc(S.name)}"></label><p class="note">${St.cloud.state === "synced" ? "Your progress is saved to your account on this page. Only you can see it, apart from what the friends board shows if you join." : SAVED()}</p></section>
    <section class="st-glass st-panel"><h2>Move your progress</h2><p class="note">Use a progress code to take your progress to another device, such as from the browser to the Mac app.</p><div class="st-actions"><button type="button" class="st-btn glass small" id="code-copy">Copy my code</button></div><label class="field" for="code-in"><span>Paste a code</span><textarea id="code-in" rows="3" spellcheck="false"></textarea></label><div class="st-actions"><button type="button" class="st-btn glass small" id="code-use">Add this progress</button></div></section><section class="st-glass st-panel" id="app-card" hidden></section></div></div>
    <section id="board"></section><section class="danger"><div class="st-shelf-head"><h2>Start over</h2></div><p class="note">Clears your lessons, XP, certificates, saved mistakes and your file${St.cloud.state === "synced" ? " on every device" : ""}.</p><div class="st-actions"><button type="button" class="st-btn glass small" id="wipe">Erase my progress</button></div></section>`, "page-room you-room");
  (window.Update || window.Desk).card($("#app-card")); $$("[data-cert]", view).forEach(b => b.onclick = () => certificate(courseById[b.dataset.cert])); $("#p-name").onchange = e => { St.name(e.target.value); toast("Name saved"); };
  $("#code-copy").onclick = async () => { const code = St.exportCode(); try { await navigator.clipboard.writeText(code); toast("Code copied"); } catch (e) { const t = $("#code-in"); if (!t) return; t.value = code; t.focus(); t.select(); toast("Copy the selected code"); } };
  $("#code-use").onclick = () => { try { St.importCode($("#code-in").value); toast("Progress added"); you(); } catch (e) { toast("That is not a progress code"); } };
  twice($("#wipe"), "wipe", "Tap again to erase everything", () => { St.reset(); window.Dossier.forget(); window.Mentor.forget(); toast("Progress cleared"); you(); }); drawBoard();
}

/* ---------- navigation ---------- */
const go = h => { location.replace("#" + h); };
// what the pages in other files share with this one. A page is { re, tab, run(match) }, kept in window.PAGES
window.Page = { view, C, LESSONS, byId, courseById, courseRow, knows, before, ahead, nextStep, complete, room, plain, light, back, shelf, bindRails, chosen, go, glide, drawBoard, drills, drillCard, drill, tableChips: on => `<nav class="st-chips" aria-label="Play">${[["play", "All games"], ["career", "Career"], ["night-train", "Night train"], ["tapes", "Wanda's tapes"], ["schemes", "Schemes"], ["hard", "Difficult hands"], ["train", "Drills"], ["watch", "Watch hands"]].map(([h, t]) => `<a href="#${h}" ${h === on ? 'aria-current="page"' : ""}>${t}</a>`).join("")}</nav>`, refresh: () => { const y = scrollY; route(true); scrollTo(0, y); }, get shown() { return shown; } };
let shown = null, quiet = false;
function route(keep) {
  let h = (location.hash || "").slice(1) || "home"; try { h = decodeURIComponent(h); } catch (e) {}
  if (!/^(drill-review$|exam-)/.test(h)) retry = "";
  const m = h.match(/^(lesson|course|exam|drill|decisions|library)-(.+)$/); let tab = h; shown = h; window.UI.closeTip();
  if (closeCert) closeCert(); window.Tables.close(); window.Watch.close(); window.Listen.close(); const page = (window.PAGES || []).map(p => [p, h.match(p.re)]).find(x => x[1]);
  if (page) { tab = page[0].tab; page[0].run(page[1]); }
  else if (m) { tab = { lesson: "courses", course: "courses", exam: "courses", drill: "play", decisions: "play", library: "library" }[m[1]]; ({ lesson, course, exam, drill, decisions: x => drill("spots", x), library })[m[1]](m[2]); }
  else if (h === "daily") { tab = "play"; daily(); } else if (h === "train") { tab = "play"; train(); } else if (h === "placement") { tab = "courses"; placement(); } else if ({ home, courses, library, you }[h]) ({ home, courses, library: () => library(), you })[h](); else if (/^lesson\d$/.test(h) || ["learn", "hands", "quiz"].includes(h)) return go({ learn: "home", hands: "library-hands", quiz: "train" }[h] || "courses"); else { tab = "home"; home(); }
  $$("[data-tab]").forEach(a => { if (a.dataset.tab === tab) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  let was = 1; $$("h1, h2, h3, h4", view).forEach(x => { const n = +x.tagName[1]; was = Math.min(n, was + 1); if (was < n) x.setAttribute("aria-level", was); }); // no gaps between headings
  const t = $("h1", view); document.title = h === "home" || !t ? "Showdown School" : `${t.textContent} · Showdown School`;
  if (!keep) { window.scrollTo(0, 0); }
}
// going back brings you to the place on the page that you left: with the browser's button, or with the one at the top of a page
const left = new Map(); let where = location.hash, high = 0, byButton = false;
const been = () => { try { if (history.state && history.state.been) return true; history.replaceState({ been: 1 }, ""); } catch (e) {} return false; };
window.addEventListener("scroll", () => { if (location.hash === where) high = scrollY; }, { passive: true }); // the browser scrolls too, just before the page changes
document.addEventListener("click", e => {
  const a = e.target.closest && e.target.closest('a[href^="#"]'); byButton = !!a && a.classList.contains("back");
  if (a && a.closest(".bar, .phonebar") && a.getAttribute("href") === location.hash) window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
}, true);
window.addEventListener("hashchange", () => {
  const old = where, again = been() || byButton; left.set(old, high); where = location.hash; byButton = false; route();
  const h1 = $("h1", view); if (h1) h1.tabIndex = -1; let t = h1;
  if (again && left.has(where)) { scrollTo(0, left.get(where)); t = $$("a[href]", view).find(a => a.getAttribute("href") === old) || h1; }
  if (t) t.focus({ preventScroll: true });
});
$("#skip").onclick = () => { const t = $("h1", view); if (t) { t.tabIndex = -1; t.focus(); } };
// progress can arrive from another device: refresh only the pages that show it, never one in use
St.on(what => {
  if (what === "board") return void drawBoard(); if (what === "link" || what === "book") return;
  const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName), y = scrollY, rails = $$(".st-rail", view).map(r => r.scrollLeft), again = f => { f(); $$(".st-rail", view).forEach((r, i) => { r.scrollLeft = rails[i] || 0; }); scrollTo(0, y); };
  if (shown === "home") { if (what === "status") drawBoard(); else again(home); }
  else if (shown === "you") { if (what && !typing && !$("#code-in").value) again(you); else drawBoard(); }
  else if (what === "sync" && !typing) { if (shown === "courses" && !$("#l-search").value) again(courses); else if (shown === "train") again(train); else if (/^course-/.test(shown || "")) again(() => course(shown.slice(7))); }
});
// a page left open overnight moves on to the new day
let day = St.dayKey(); const newDay = () => { if (document.hidden || St.dayKey() === day) return; day = St.dayKey(); if (["home", "train", "you", "plan"].includes(shown)) { const y = scrollY; route(true); scrollTo(0, y); } };
document.addEventListener("visibilitychange", newDay); window.addEventListener("focus", newDay); setInterval(newDay, 60000);
// a double click or a held key counts once: the next button has only just appeared under the pointer
let pressed = 0; const inRound = e => !!e.target.closest && !!e.target.closest("#drill button, #check button");
document.addEventListener("click", e => { if (!e.detail || !inRound(e)) return; const t = performance.now(); if (t - pressed < 400) { e.preventDefault(); e.stopPropagation(); } else pressed = t; }, true);
document.addEventListener("keydown", e => { if (e.repeat && (e.key === "Enter" || e.key === " ") && inRound(e)) e.preventDefault(); }, true);
// number keys answer questions
document.addEventListener("keydown", e => { if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test(e.target.tagName)) return; const k = "123456789".indexOf(e.key); if (k < 0) return; const box = $("#drill") || $("#check"); if (!box) return; const o = $$(".opts [data-i]:not(:disabled), [data-act]", box)[k]; if (o) o.click(); });
window.addEventListener("scroll", () => document.body.classList.toggle("scrolled", scrollY > 24), { passive: true });
const start = d => { if (d && d.hash && !location.hash) history.replaceState(null, "", d.hash); where = location.hash; been(); route(); if (d && d.y) scrollTo(0, d.y); };
const hot = window.claude && window.claude.hot; if (hot && hot.snapshot) hot.snapshot(() => ({ hash: location.hash, y: scrollY }));
if (hot && hot.ready) hot.ready(start); else start(hot && hot.data);
})();
