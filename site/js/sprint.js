/* The sprint: raise or fold, as many hands as you can in 60 seconds. The same mix of hands for everybody, so that scores can be compared. */
(function () {
"use strict";
const P = window.Poker, St = window.Store, { $, $$, felt, plural, capital, esc, say } = window.UI, pages = window.PAGES = window.PAGES || [], pg = () => window.Page;
const LONG = 60, FINE = 3, ACTS = [["raise", "Raise", "R"], ["fold", "Fold", "F"]];
let G = null, box = null; // the sprint that is running, and its place on the page

function page() {
  const { view, room, light, back } = pg(); G = null; light("#b4381a", "#0e6b45");
  view.innerHTML = room(`<div class="crumbs">${back("train", "Drills")}</div><header class="page-head slim"><h1>60-second sprint</h1><p>The five opening charts against the clock.</p></header><div id="sp-box"></div>`, "page-room narrow"); box = $("#sp-box"); intro();
}
function intro(why) {
  const s = St.s.sprint; box.innerHTML = `<section class="st-glass st-panel round"><h2>How it works${s.best ? ` <small>Your best: ${s.best}</small>` : ""}</h2>${why ? `<p class="q">${why}</p>` : ""}<ul class="goals big"><li>Everybody before you has folded. Look at your seat and your two cards: raise or fold?</li><li>A right answer brings the next hand at once. A mistake costs ${FINE} seconds.</li><li>The seat changes every time. A hand that is a raise on the button can be a fold two seats earlier.</li></ul><p class="note explain">Six players, stacks of 100 big blinds, and the opening charts of course 3.<span class="keys"> Keys: R raise, F fold.</span></p>${pg().before("pre-opening-raise")}<div class="st-actions"><button type="button" class="st-btn primary" id="sp-go">Start</button><a class="st-btn glass" href="#library-charts">Look at the charts first</a></div></section>`;
  const b = $("#sp-go"); b.onclick = begin; if (why) b.focus({ preventScroll: true });
}
function begin() {
  G = { t0: performance.now(), lost: 0, right: 0, asked: 0, missed: [], last: [], busy: false, shown: 0, q: null };
  box.innerHTML = `<section class="st-glass st-panel sp-run"><div class="sp-top"><span class="eq sp-clock" role="timer" aria-label="Seconds left">${LONG}</span><span class="pbar"><i style="width:100%"></i></span><span class="sp-score"><b class="eq">0</b><small>right</small></span></div><div class="sp-felt"></div><div class="opts two sp-opts" role="group" aria-label="Your move">${ACTS.map(([a, t, k]) => `<button type="button" class="st-btn glass" data-a="${a}">${t}<small class="keys">${k}</small></button>`).join("")}</div><p class="sp-said" aria-live="polite"></p></section>`;
  $$("[data-a]", box).forEach(b => b.onclick = () => answer(b.dataset.a)); next(); $("[data-a]", box).focus({ preventScroll: true }); box.scrollIntoView({ block: "center" }); requestAnimationFrame(frame);
}
const left = () => LONG - (performance.now() - G.t0) / 1000 - G.lost;
function frame() {
  if (!G) return; if (!box.isConnected) { G = null; return; } const s = left(); if (s <= 0) return finish(); const n = Math.ceil(s); if (n !== G.shown) { G.shown = n; const c = $(".sp-clock", box); c.textContent = n; c.classList.toggle("soon", n <= 10); }
  $(".sp-run .pbar i", box).style.width = s / LONG * 100 + "%"; requestAnimationFrame(frame);
}
// three of four hands come from the edge of a chart, the fourth can be anything. Nothing comes back within ten hands
function next() {
  const M = window.MyCharts, pos = M.SEATS[Math.floor(Math.random() * 5)]; let code; do { const L = Math.random() < .75 ? M.EDGE.filter(q => q.pos === pos).map(q => q.code) : P.allCodes(); code = L[Math.floor(Math.random() * L.length)]; } while (G.last.includes(code)); G.last = [code, ...G.last].slice(0, 10);
  G.q = { pos, code, yes: P.RFI[pos].has(code) }; $(".sp-felt", box).innerHTML = window.Drills.strip(pos) + felt({ hero: window.Drills.handFor(code, Math.random), fresh: true, made: `<b>${esc(capital(P.codeWords(code)))}</b>` }); $(".sp-said", box).textContent = "";
  $$("[data-a]", box).forEach(b => b.classList.remove("right", "wrong", "rest")); say(`${P.POSNAME[pos]}, ${P.codeWords(code)}`);
}
function answer(a) {
  if (!G || G.busy) return; const g = G, q = G.q, right = q.yes ? "raise" : "fold", ok = a === right, key = `${q.pos}-${q.code}`; G.asked++; if (window.MyCharts.byKey[key]) St.square(key, ok);
  if (ok) { G.right++; $(".sp-score b", box).textContent = G.right; return next(); }
  G.lost += FINE; G.busy = true; G.missed.push(q); $$("[data-a]", box).forEach(b => b.classList.add(b.dataset.a === right ? "right" : "wrong")); $(".sp-said", box).textContent = `${capital(right)}. ${FINE} seconds gone.`;
  setTimeout(() => { if (G === g) { G.busy = false; next(); } }, 1100);
}
function finish() {
  const g = G, was = St.s.sprint.best, best = St.sprint(g.right); G = null; const seen = new Set(), list = g.missed.filter(q => !seen.has(q.pos + q.code) && seen.add(q.pos + q.code)).slice(0, 6).map(q => `**${q.code}** from ${P.FROM[q.pos]}: ${q.yes ? "raise" : "fold"}`);
  const pace = g.right ? `One right answer every ${(LONG / g.right).toFixed(1)} seconds.` : "", line = !g.right ? "Look at the charts once, then go again." : g.right > was && was ? `A new best. The old one was ${was}. ${pace}` : g.right > was ? `Your first mark is set. ${pace}` : `Your best is ${best}. ${pace}`;
  window.Drills.result(box, { kicker: "Time is up", score: g.right, sub: `right in ${LONG} seconds${g.missed.length ? `, ${plural(g.missed.length, "mistake")}` : g.right ? ", no mistakes" : ""}`, line, list, actions: [["Go again", begin], ...(g.missed.length ? [["Practice weak hands", () => { location.hash = "drill-preflop"; }]] : []), ["Your charts", () => { location.hash = "my-charts"; }]] });
}
document.addEventListener("keydown", e => { if (!G || !e.key || e.repeat || e.metaKey || e.ctrlKey || e.altKey || $("dialog[open]")) return; const x = ACTS.find(y => y[2].toLowerCase() === e.key.toLowerCase()); if (x && box.isConnected) { e.preventDefault(); answer(x[0]); } });
document.addEventListener("visibilitychange", () => { if (document.hidden && G && box.isConnected) { G = null; intro("The sprint stopped because the page was out of sight."); } });
const card = () => { const s = St.s.sprint; return `<a class="courserow wide" href="#sprint"><span class="cr-text"><b>60-second sprint</b><small>${s.best ? `Your best is ${plural(s.best, "right answer")}. Beat it.` : `Raise or fold: how many hands can you get right in one minute?${pg().knows("pre-opening-raise") ? "" : " Best after course 3."}`}</small></span><span class="st-btn glass">Go</span></a>`; };
pages.push({ re: /^sprint$/, tab: "play", run: page });
window.Sprint = { card };
})();
