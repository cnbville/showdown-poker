/* Hands to watch: whole hands told by a voice, with the table as the picture, captions, and questions that stop the story.
   The hands themselves are in content/watch.js, built from content/_watch.js. */
(function () {
"use strict";
const { slideTo, $, $$, esc, icon, fan, plural, toast } = window.UI, St = window.Store, Tb = window.Table, O = window.Oval, V = window.Voice, pg = () => window.Page, LIST = () => window.School.watch || [], byId = id => LIST().find(x => x.id === id);
const pages = window.PAGES = window.PAGES || [], calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- the page with all of them ---------- */
const seen = x => !!St.s.watch[x.id], look = x => pg().courseById[x.course];
const cardOf = x => `<a class="tablecard watchcard" style="--accent:${look(x).color};--accent-2:${look(x).color2}" href="#watch-${x.id}">${fan(x.art)}<span class="wc-play">${icon(seen(x) ? "check" : "play")}</span><span class="tc-text"><b>${esc(x.title)}</b><small>${esc(x.line)}</small></span><span class="st-pill">${seen(x) ? "Watched" : x.min + " min"}</span></a>`;
function list() {
  const { view, plain, light, tableChips, chosen } = pg(), L = LIST(), n = L.filter(seen).length, next = L.find(x => !seen(x)), c = look(next || L[0]); light(c.color, c.color2);
  view.innerHTML = plain(`${tableChips("watch")}<header class="page-head"><h1>Watch hands</h1><p>Whole hands, told move by move. Now and then the story stops and asks what you would do.</p></header>
    ${next ? `<a class="daily play-top" href="#watch-${next.id}"><span class="cr-text"><b>${esc(next.title)}</b><small>${esc(next.line)}. ${plural(next.min, "minute")}, ${plural(next.steps.filter(s => s.ask).length, "question")}.</small></span>${fan(next.art)}<span class="st-btn primary">${icon("play")}${n ? "Watch the next one" : "Watch the first one"}</span></a>` : `<a class="daily play-top" href="#play"><span class="cr-text"><b>You have watched them all</b><small>Watch your favourites again any time, or play a few hands of your own.</small></span>${fan(["As", "Ks"])}<span class="st-btn primary">Go to the tables</span></a>`}
    <section class="stack"><div class="st-shelf-head"><h2>All hands</h2><span>${n} of ${L.length} watched</span></div><div class="tablegrid five">${L.map(cardOf).join("")}</div></section><p class="note" id="w-voice"></p>`); chosen();
  V.ready.then(() => { const el = $("#w-voice"); if (el && !V.kind && !V.drawn) el.textContent = window.claude ? "On this device the hands run with captions only. The voice plays in Chrome and in the Claude app on a computer." : "The hands run with captions only, because this device has no English voice."; });
}

/* ---------- the table at one moment ---------- */
// k moves of the hand are played. last: this is the picture of the step itself, not one on the way to it
function moment(x, s, k, last) {
  const r = x.hands[s.h], n = r.a.length, T = Tb.replay(r, k); if (k > n && !T.result) { T.over = true; const z = Tb.replay(r, n); if (z.todo) { Tb.settle(z); T.result = z.result; T.seats.forEach((q, i) => { q.stack = z.seats[i].stack; }); } }
  if (T.result && !r.c.every((c, i) => T.seats[i].fold || c.length === 4)) T.result = { ...T.result, show: false };
  if (last && s.cut != null) { T.board = T.board.slice(0, s.cut); T.log = T.log.filter(e => e.a !== "deal" || e.cards.every(c => T.board.includes(c))); } if (last && s.more) T.board = [...T.board, s.more]; return T;
}

/* ---------- the player ---------- */
let P = null; // the hand on screen
function open(x) {
  const { view, room, light, byId: lessons } = pg(), c = look(x), l = lessons[x.lesson], n = x.steps.length, i = LIST().indexOf(x); light(c.color, c.color2);
  view.innerHTML = room(`<header class="crumbs table-head"><a class="st-btn glass small back" href="#watch">${icon("left")}<span class="hide-s">All hands</span></a><h1>${esc(x.title)}</h1><span class="count">${esc(x.line)}</span><span class="w-slot" hidden></span>${window.Ranks.button}<button type="button" class="st-icon-btn sm tb-ask" data-ask="" aria-label="Ask the coach">${icon("chat")}</button></header>
    <div class="play-grid full"><div class="stack w-main"><div class="w-stage"><div id="w-table"></div><button type="button" class="w-start" data-w="play"><span>${icon("play")}</span><b>${plural(x.min, "minute")}, ${plural(x.steps.filter(s => s.ask).length, "question")}</b></button></div>
    <div class="w-bar"><button type="button" class="st-icon-btn" data-w="play"></button><button type="button" class="st-icon-btn" data-w="prev" aria-label="One step back">${icon("left")}</button><button type="button" class="st-icon-btn" data-w="next" aria-label="One step forward">${icon("right")}</button><input type="range" id="w-at" min="0" max="${n}" step="1" value="0" aria-label="Place in the story"><button type="button" class="st-btn glass small" data-w="rate"></button><button type="button" class="st-icon-btn" data-w="sound"></button></div>
    <section class="w-band" id="w-band"></section></div>
    <aside class="stack"><section class="st-glass st-panel"><h2>The hand so far</h2><div id="w-log"></div></section><a class="st-glass st-panel w-lesson" href="#lesson-${l.id}"><span><small>The lesson behind it</small><b>${esc(l.title)}</b></span>${icon("right")}</a></aside></div>`, "page-room table-room watch-room");
  document.body.classList.add("at-table"); P = { x, n, i, j: 0, got: {}, run: false, ended: false, begun: false, was: null, shown: new Set(), anim: 0, soon: 0, note: "", off: V.watch(bar), el: $(".watch-room", view) };
  $$("[data-w]", P.el).forEach(b => b.onclick = () => ({ play, prev: () => jump(P.ended ? P.n - 1 : P.j - 1), next: () => jump(P.j + 1), rate: () => V.setRate(V.RATES[(V.RATES.indexOf(V.rate) + 1) % V.RATES.length]), sound: V.toggle })[b.dataset.w]());
  $("#w-at", P.el).oninput = e => jump(+e.target.value); $("#w-table", P.el).onclick = () => { if (P.begun && !P.ended) play(); }; V.slot($(".w-slot", P.el)); show(0);
  // what "Ask the coach" is about on this page
  window.Ask.item = { kind: "hand", name: x.title, get text() { const s = x.steps[P ? P.j : 0], r = x.hands[s.h]; return `The student is watching a told hand called "${x.title}". It belongs to the lesson "${l.title}" (id ${l.id}). In the story the student is ${r.n[r.y]}.\nThe table at this moment:\n${window.Ask.handText(moment(x, s, s.at, true), r.y)}\nThe story says here: ${s.say || s.ask}`; }, ask: ["Explain this step in other words", "What if the others played differently?", "Ask me a question about this hand"] };
}
function close() { if (!P) return; const p = P; P = null; clearTimeout(p.anim); clearTimeout(p.soon); p.off(); V.stop(); V.slot(null); document.body.classList.remove("at-table"); }

// from step j to the next question, as lines for the voice. why: begin with the answer to the question of step j
const verdict = (s, a) => a === s.right ? "Right. " : `Not quite. The answer is: ${s.opts[s.right]}. `;
function lines(j, why) { const L = why ? [{ j, why, text: verdict(P.x.steps[j], P.got[j]) + P.x.steps[j].why }] : []; for (let k = why ? j + 1 : j; k < P.n; k++) { const s = P.x.steps[k]; L.push({ j: k, text: s.say || s.ask }); if (s.ask) break; } return L; }
function tell(j, why) {
  const p = P, L = lines(j, why); p.run = p.begun = true; p.waits = false; p.note = ""; if (!L.length) return finish();
  V.read(L.map(l => l.text), { line(i) { if (P !== p) return; if (!L[i].why) delete p.got[L[i].j]; show(L[i].j); }, end() { if (P !== p) return; const s = p.x.steps[L[L.length - 1].j]; if (s.ask && !L[L.length - 1].why) { p.waits = true; bar(); } else finish(); }, halt() { if (P !== p) return; p.run = false; bar(); }, quiet(t) { if (P !== p) return; p.note = t; bar(); } }); bar();
}
function play() {
  const p = P; clearTimeout(p.soon); if (p.ended) { p.ended = false; p.got = {}; p.was = null; return tell(0); }
  if (p.run && !p.waits) { p.run = false; p.held = p.j; V.pause(); return bar(); }
  if (p.held === p.j && !p.waits) { p.run = true; p.held = -1; V.resume(); return bar(); } p.held = -1; tell(p.j, p.got[p.j] != null);
}
// to another step by hand. The story goes on from there if it was running
function jump(j) {
  const p = P; V.stop(); clearTimeout(p.soon); p.held = -1; p.waits = false; p.begun = true; if (j >= p.n) return finish(); j = Math.max(0, j); p.ended = false; Object.keys(p.got).forEach(k => { if (+k >= j) delete p.got[k]; }); show(j); if (p.run) p.soon = setTimeout(() => { if (P === p) tell(j); }, 450);
}
function answer(a) { const p = P; if (!p || p.got[p.j] != null || !p.x.steps[p.j].ask) return; p.got[p.j] = a; if (p.run) tell(p.j, true); else { V.stop(); p.held = -1; show(p.j); } }
function finish() { const p = P; V.stop(); p.run = p.waits = false; p.held = -1; p.ended = p.begun = true; p.j = p.n - 1; const first = p.shown.size >= p.n * .6 && St.watched(p.x.id); show(p.j); if (first) toast("+10 XP"); }

/* ---------- drawing ---------- */
// the moves between two steps go by one after the other
function show(j) {
  const p = P, s = p.x.steps[j], w = p.was, same = w && w.h === s.h, from = same ? w.at : -1, d = s.at - from; clearTimeout(p.anim); p.j = j; p.shown.add(j);
  if (p.run && same && d > 1 && !calm()) { let k = from; const beat = Math.min(750, 3000 / d) / V.rate, next = () => { if (P !== p) return; frame(s, ++k, k === s.at); if (k < s.at) p.anim = setTimeout(next, beat); }; next(); } else frame(s, s.at, true);
  band(); bar();
}
function frame(s, k, last) {
  const p = P, x = p.x, r = x.hands[s.h], y = r.y, w = p.was, T = moment(x, s, k, last), res = T.over && T.result, asks = s.ask && p.got[p.j] == null, same = w && w.h === s.h, table = $("#w-table", p.el);
  const show = i => r.c[i].length === 4 && (i === y || last && (s.open || []).includes(i) || !!(res && res.show && !T.seats[i].fold)), fresh = new Set(!same ? k ? [] : T.seats[y].cards : T.board.length > w.board.length ? T.board.filter(c => !w.board.includes(c)) : []);
  // the five cards that won light up, but not while a question about them is still to come
  const later = x.steps.slice(p.j).some((q, i) => q.h === s.h && q.at === s.at && q.ask && p.got[p.j + i] == null), hl = last && s.hl && !(s.late && asks) ? s.hl : res && res.show && !later ? O.winners(T) : null, html = O.html(T, { me: y, faces: true, fresh, show, hl });
  table.classList.toggle("still", !!(same && w.at === k)); if (table.dataset.now !== html) { table.innerHTML = html; table.dataset.now = html; const g = last && s.more && $$(".mid .pc", table)[T.board.length - 1]; if (g) g.classList.add("ghost"); }
  const log = $("#w-log", p.el); log.innerHTML = O.logHTML(T, y); const f = $(".log", log); f.scrollTop = f.scrollHeight; p.was = { h: s.h, at: k, board: T.board };
}
const big = s => `${s.fig ? `<div class="w-fig">${s.fig.map(([n, t]) => `<div><span class="st-outline">${esc(n)}</span><small>${esc(t)}</small></div>`).join("")}</div>` : ""}${s.list ? `<ul class="w-list">${s.list.map(([t, on]) => `<li class="${on ? "" : "off"}">${on ? esc(t) : `<s>${esc(t)}</s>`}</li>`).join("")}</ul>` : ""}`;
function band() {
  const p = P, x = p.x, s = x.steps[p.j], el = $("#w-band", p.el), a = p.got[p.j], had = el.contains(document.activeElement), side = big(s); el.setAttribute("aria-live", V.sounds && p.run ? "off" : "polite");
  if (p.ended) {
    const nx = LIST().slice(p.i + 1).concat(LIST().slice(0, p.i)).find(q => !seen(q)), c = pg().courseById[x.course], practice = (c.spots || []).length;
    el.innerHTML = `<div class="w-end"><h2>Keep these three</h2><ol>${x.keep.map((k, i) => `<li><span class="st-outline" aria-hidden="true">${i + 1}</span><b>${esc(k)}</b></li>`).join("")}</ol><div class="st-actions">${nx ? `<a class="st-btn primary" href="#watch-${nx.id}">${icon("play")}Next: ${esc(nx.title)}</a>` : `<a class="st-btn primary" href="#play">Play a few hands</a>`}${practice ? `<a class="st-btn glass" href="#decisions-${x.course}">Practice this</a>` : ""}<a class="st-btn glass" href="#lesson-${x.lesson}">Open the lesson</a><button type="button" class="st-btn glass" id="w-again">Watch again</button></div>${window.Plan.line()}</div>`;
    $("#w-again", el).onclick = play;
  } else {
    el.innerHTML = `<div class="w-text">${s.ask && a == null ? `<p class="w-cap">${esc(s.ask)}</p><div class="w-opts" role="group" aria-label="Your answer">${s.opts.map((o, i) => `<button type="button" class="st-btn glass" data-o="${i}"><i aria-hidden="true">${i + 1}</i>${esc(o)}</button>`).join("")}</div>` : s.ask ? `<p class="w-cap"><span class="st-pill ${a === s.right ? "good" : "miss"}">${a === s.right ? "Right" : "Not quite"}</span><b>${esc(s.opts[s.right])}.</b> ${esc(s.why)}</p>` : `<p class="w-cap">${esc(s.say)}</p>`}</div>${side ? `<div class="w-side">${side}</div>` : ""}`;
    $$("[data-o]", el).forEach(b => b.onclick = () => answer(+b.dataset.o));
  }
  if (had) { const f = $(".w-cap, h2", el); f.tabIndex = -1; f.focus({ preventScroll: true }); }
}
function bar() {
  const p = P; if (!p) return; const on = p.run && !p.waits, s = p.x.steps[p.j]; p.el.classList.toggle("begun", p.begun); const b = $('.w-bar [data-w="play"]', p.el), v = $('[data-w="sound"]', p.el), r = $('[data-w="rate"]', p.el), at = $("#w-at", p.el);
  b.innerHTML = icon(on ? "pause" : "play"); b.setAttribute("aria-label", on ? "Pause" : p.ended ? "Watch again" : p.waits ? "Hear the question again" : "Play"); slideTo(at, p.ended ? p.n : p.j); at.setAttribute("aria-valuetext", p.ended ? "The end" : `Step ${p.j + 1} of ${p.n}${s.ask ? ", a question" : ""}`);
  $('[data-w="prev"]', p.el).disabled = !p.j && !p.ended; $('[data-w="next"]', p.el).disabled = p.ended; v.hidden = !V.button; v.innerHTML = icon(V.sounds ? "sound" : "mute"); v.setAttribute("aria-label", V.sounds ? "Turn the voice off" : "Turn the voice on"); r.textContent = V.rate + "×"; r.setAttribute("aria-label", `Speed ${V.rate}. Change`);
  let n = $(".w-note", p.el); if (p.note && !n) { n = document.createElement("p"); n.className = "note w-note"; $("#w-band", p.el).after(n); } if (n) { n.textContent = p.note; n.hidden = !p.note; }
}
// keys: space plays and pauses, arrows move, numbers answer
document.addEventListener("keydown", e => {
  if (!P || e.metaKey || e.ctrlKey || e.altKey || $("dialog[open]")) return; const t = e.target, own = /^(BUTTON|A|TEXTAREA|SELECT)$/.test(t.tagName), k = e.key;
  if ((k === " " && !own || k === "k") && t.tagName !== "TEXTAREA") { e.preventDefault(); if (!e.repeat) play(); } else if ((k === "ArrowRight" || k === "ArrowLeft") && t.type !== "range") { e.preventDefault(); if (k === "ArrowRight" ? !P.ended : P.j || P.ended) jump(P.ended ? P.n - 1 : P.j + (k === "ArrowRight" ? 1 : -1)); } else if (/^[1-4]$/.test(k)) { const b = $(`[data-o="${k - 1}"]`, P.el); if (b && !e.repeat) b.click(); }
});
// the coach's window opens over the story: hold it
const hold = () => { if (P && P.run && !P.waits) play(); };

pages.push({ re: /^watch$/, tab: "play", run: list });
pages.push({ re: /^watch-(.+)$/, tab: "play", run(m) { const x = byId(m[1]); if (x) open(x); else pg().go("watch"); } });
window.Watch = { close, hold, byId, forLesson: id => LIST().find(x => x.lesson === id), get now() { return P; } };
})();
