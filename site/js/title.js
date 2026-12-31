/* The title screen: the table that waits for you. It stands under its lamp, and somebody already sits at it: whoever comes next in your story, at the table of their own place. Beside it is where you can go.
   Whatever you point at (with a mouse, the arrow keys or a controller) is what the table shows. Nothing here is kept, it only knows what the other pages know. Whether the school begins here says Settings */
(function () {
"use strict";
const { $, $$, esc, icon, plural } = window.UI, pages = window.PAGES = window.PAGES || [], pg = () => window.Page, Pe = window.People, KEY = "showdown-door";
const MODES = [["home", "The home page"], ["title", "The title screen"]];
let door = "home"; try { if (localStorage.getItem(KEY) === "title") door = "title"; } catch (e) {}
// this file is read before app.js opens the first page. Whoever comes with an address goes there
if (door === "title" && location.hash.length < 2) try { history.replaceState(null, "", "#title"); } catch (e) { location.replace("#title"); }
const logo = () => { const a = $("a.st-brand"); if (a) a.setAttribute("href", door === "title" ? "#title" : "#home"); };
// at whose table somebody sits: the place they belong to, or the room at home
const tableOf = id => { const c = Pe.CAST[id], L = window.Looks.LOOK, p = c && c.place && window.Places.BOOK[c.place]; return p ? [p.id, p.air, p.of].find(k => k && L[k]) || "kitchen" : c ? (Pe.ROOMS[c.room] || {}).id || "kitchen" : "kitchen"; };
const placeOf = id => { const c = Pe.CAST[id], p = c && c.place && window.Places.BOOK[c.place]; return p ? p.name : c && Pe.ROOMS[c.room] ? Pe.ROOMS[c.room].name : ""; };
/* What there is to choose: [address, name, the small line, who sits there, which table, 2 cards] */
function ways() {
  const n = window.Street.now(), R = window.Street.run(), P = pg(), St = window.Store, s = P.nextStep(), cards = R ? window.Places.cardsOf(R) : 0, L = [];
  // whoever knows how a hand works goes on with the story, everybody else with the next lesson, as on the home page
  const story = P.knows("start-one-hand") || St.s.table.hands > 0 || !!R, first = !St.s.last && !P.LESSONS.some(l => St.passed(l.id));
  const lesson = { h: s ? s.exam ? "exam-" + s.c.id : "lesson-" + s.l.id : "library", s: s ? s.exam ? `Course ${s.c.n}: final exam` : `Course ${s.c.n}: ${s.l.title}` : "Every exam is passed", who: "sol", at: "sol", c: ["7h", "2c"] };
  const tale = { h: n.href.slice(1), s: n.fresh ? "It starts in a kitchen, with $100" : `${n.room.name}: ${n.title}`, who: n.who || "joy", at: n.who ? tableOf(n.who) : "kitchen", c: ["As", "Kh"] };
  L.push(story ? { ...tale, b: n.fresh ? "Begin the story" : "Go on" } : { ...lesson, b: first ? "Begin" : "Go on" }); if (!story) L.push({ ...tale, b: "The story" });
  L.push({ h: "table-sng", b: "A quick table", s: "6 people, one winner, about 15 minutes", who: "rita", at: "bar", c: ["Qd", "Qc"] });
  L.push({ h: "big", b: "The big tournament", s: "Up to 120 people at 20 tables", who: "marta", at: "arena", c: ["Ts", "9s"] });
  if (window.Backroom && window.Backroom.card()) L.push({ h: "backroom", b: "The back room", s: "Vera deals, and nobody else is there", who: "vera", at: "last", c: ["Ah", "Ad"] });
  L.push({ h: "map", b: "The night train", s: `${cards} of 52 cards of the torn deck`, who: "conductor", at: "train", c: ["Jc", "Td"] });
  L.push(story ? { ...lesson, b: "The school" } : { ...lesson, h: "courses", b: "The school", s: `${P.C.length} courses, from the first card on` });
  L.push({ h: "settings", b: "Settings", s: "Sound, cards, speed, keys", who: "", at: "", c: null });
  return L;
}
const said = id => { const w = window.Words && window.Words.WORDS[id], L = w ? w.talk.filter(x => x.t[0] !== "*") : []; return L.length ? L[Math.floor(Math.random() * L.length)].t : ""; };
const stack = (n, c, x, y) => `<span class="ti-stack" style="--c:${c};left:${x}%;top:${y}%">${Array.from({ length: n }, (_, k) => `<i style="--nth:${k}"></i>`).join("")}</span>`;
function scene(w) {
  const el = document.createElement("div"), at = window.Looks.mode === "green" ? "sol" : w.at; el.className = `ti-scene${w.at === "mole" ? " unlit" : ""}`; // in The Mole it is completely dark
  const face = w.who ? Pe.face(w.who, 0, "", [-.5, .5]) : "";
  el.innerHTML = `<span class="ti-lamp"></span><span class="ti-who">${face}</span><div class="ti-table"><div class="ti-felt"><div class="cloth"></div>${window.Looks.box}<span class="ti-cards">${w.c.map(c => window.UI.card(c)).join("")}</span><span class="ti-theirs">${window.UI.card("back").repeat(2)}</span>${stack(9, "#a71930", 57, 36)}${stack(6, "#1f4fbf", 64, 44)}${stack(12, "#1b1c22", 52, 47)}${stack(3, "#0e6b45", 60, 54)}</div></div>`;
  const x = window.Looks.parse(window.Looks.LOOK[at]), f = $(".ti-felt", el); f.dataset.cloth = x.of; if (x.light) f.dataset.light = x.light; f.classList.toggle("lt-still", !!(window.Feel && !window.Feel.moves)); ["--felt", "--rail", "--inlay", "--lamp"].forEach((v, i) => el.style.setProperty(v, x.c[i])); return el;
}
function page() {
  const { view } = pg(), L = ways(); pg().light("#23306b", "#3a1420");
  view.innerHTML = `<section class="ti"><div class="ti-stage" aria-hidden="true"></div><div class="ti-dark" aria-hidden="true"></div>
    <div class="ti-in"><h1 class="ti-name"><b>Showdown</b> <b>School</b></h1>
    <nav class="ti-menu" aria-label="Where to?">${L.map((w, i) => `<a href="#${w.h}" data-ti="${i}"><b>${esc(w.b)}</b><small>${esc(w.s)}</small></a>`).join("")}</nav></div>
    <figure class="ti-say"><blockquote></blockquote><figcaption></figcaption></figure>
    <p class="ti-foot"><span><kbd>\u2191 \u2193</kbd>Look around</span><span><kbd>Enter</kbd>Go there</span></p></section>`;
  const stage = $(".ti-stage", view), say = $(".ti-say", view); let on = -1, timer = 0, speaks = 0; const heard = new Set();
  const show = i => { const w = L[i]; $$("[data-ti]", view).forEach((a, k) => a.classList.toggle("on", k === i)); if (i === on || !w.at) return; on = i; clearTimeout(speaks); if (window.Speak) window.Speak.stop(); const el = scene(w), old = stage.lastElementChild; stage.append(el); requestAnimationFrame(() => requestAnimationFrame(() => { el.classList.add("on"); if (old) { old.classList.remove("on"); clearTimeout(timer); timer = setTimeout(() => $$(".ti-scene", stage).forEach(x => { if (x !== stage.lastElementChild) x.remove(); }), 700); } }));
    const c = Pe.CAST[w.who], t = said(w.who); say.classList.toggle("on", !!t); if (t) { $("blockquote", say).textContent = `\u201c${t}\u201d`; $("figcaption", say).textContent = `${c.name}, ${placeOf(w.who)}`; }
    // whoever stays with somebody for a moment hears them, once (only in the app, and only with their voices on)
    if (t && window.Speak && !heard.has(i)) speaks = setTimeout(() => { if (say.isConnected) { heard.add(i); window.Speak.seat({ who: w.who, name: c.name }, t); } }, 1100); };
  $$("[data-ti]", view).forEach(a => { const i = +a.dataset.ti; a.addEventListener("pointerenter", () => { a.focus({ preventScroll: true }); }); a.addEventListener("focus", () => show(i)); });
  $(".ti", view).addEventListener("keydown", e => { const k = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (e.key === "Escape") { location.hash = "home"; return; } if (!k) return; e.preventDefault(); const A = $$("[data-ti]", view), i = A.indexOf(document.activeElement); A[(Math.max(i, 0) + (i < 0 ? 0 : k) + A.length) % A.length].focus(); });
  Promise.resolve().then(() => { document.title = "Showdown School"; });
  show(0); setTimeout(() => { const a = $("[data-ti]", view); if (a) a.focus({ preventScroll: true }); }, 30);
}
pages.push({ re: /^title$/, tab: "home", run: page });
window.Door = { MODES, get at() { return door; }, set at(v) { door = v === "title" ? "title" : "home"; try { localStorage.setItem(KEY, door); } catch (e) {} logo(); }, table: () => { const n = window.Street.now(); return n.who ? tableOf(n.who) : "kitchen"; } }; logo();
})();
