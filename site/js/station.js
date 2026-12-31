/* The pages of the night train: where to go next, the table at a stop, what came of it, the three things to choose from, and the way home. The rules are in train.js, the things in perks.js.
   A trip of the career lies in the career itself (R.tr) and brings home real money. A trip for its own sake lies next to it and is counted in miles. The table is the one of tables.js (table, at the end). */
(function () {
"use strict";
const { $, $$, esc, plural, noun, icon, capital, toast, say, twice } = window.UI, St = window.Store, B = window.Bots, C = window.Career, Pk = window.Perks, Tr = window.Train, T = window.Tables, S = window.Street;
const pages = window.PAGES = window.PAGES || [], pg = () => window.Page, view = () => pg().view, me = 0, MILES = 1000;

/* ---------- the things in your suitcase, drawn like the faces out of a few shapes ---------- */
const shape = (d, f, x) => `<path d="${d}" fill="${f}"${x || ""}/>`, stroke = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, disc = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`, box = (x, y, w, h, r, f, t) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${t ? ` transform="rotate(${t} ${x + w / 2} ${y + h / 2})"` : ""}/>`;
const THINGS = {
  deck: box(9, 9, 19, 27, 3, "#a71930", -12) + box(11, 11, 15, 23, 2, "#c93a50", -12) + box(20, 12, 19, 27, 3, "#fbfaf6", 9) + shape("M29.500 19c3.600 3.400 5.400 5.200 5.400 7.300 0 2.700-3 3.600-4.600 1.800.1 1.500.6 2.300 1.300 3.100h-4.200c.7-.8 1.200-1.600 1.300-3.100-1.600 1.800-4.600.9-4.600-1.800 0-2.100 1.800-3.900 5.400-7.300z", "#15171c"),
  pocket: shape("M14 16c-6 6-8 12-7 18 1 5 6 7 17 7s16-2 17-7c1-6-1-12-7-18z", "#8a5a30") + shape("M24 16h10c6 6 8 12 7 18-1 5-6 7-17 7z", "#6b4322") + box(13, 11, 22, 6, 3, "#e6b84a") + disc(24, 28, 6.5, "#e6b84a") + disc(24, 28, 4.3, "#b98a24"),
  policy: box(10, 6, 25, 35, 3, "#f3efe6") + shape("M22.500 6H32a3 3 0 0 1 3 3v29a3 3 0 0 1-3 3h-9.500z", "#dcd5c6") + stroke("M15 14h15M15 20h15M15 26h9", "#8d8a86", 2) + disc(31, 33, 6.5, "#a71930") + disc(31, 33, 3.6, "#d8536a"),
  saint: `<ellipse cx="24" cy="12" rx="13" ry="4.500" fill="none" stroke="#e6b84a" stroke-width="3"/>` + disc(24, 29, 12, "#fbfaf6") + shape("M24 17a12 12 0 0 1 0 24z", "#dcd5c6") + stroke("M19 31q5 4.500 10 0", "#15171c", 2) + disc(20, 26, 1.5, "#15171c") + disc(28, 26, 1.5, "#15171c"),
  clown: shape("M16 9l-11 7 4 9 5-3v18h20V22l5 3 4-9-11-7c-2 4-14 4-16 0z", "#d9772b") + shape("M24 12c3.500 0 7-1 8-3l11 7-4 9-5-3v18H24z", "#b85c1a") + disc(19, 21, 2.6, "#fed96a") + disc(29, 26, 2.6, "#fed96a") + disc(20, 33, 2.6, "#fed96a") + disc(29, 36, 2, "#fed96a"),
  book: box(11, 7, 27, 34, 3, "#23252d") + box(11, 7, 6, 34, 3, "#3a3d49") + shape("M28 7h6v15l-3-3-3 3z", "#a71930") + stroke("M22 30h11M22 34h7", "#6d7181", 2),
  phone: shape("M10 8c4-3 7-2 9 2l2 5c1 2 0 4-2 5l-2 2c2 5 5 8 9 9l2-2c1-2 3-2 5-1l5 3c3 2 4 5 1 8-4 4-11 2-19-6S5 13 10 8z", "#2f8f5f") + shape("M10 8c4-3 7-2 9 2l1 2c-6-1-9 3-9 8-3-5-4-10-1-12z", "#49b57e"),
  salt: shape("M15 17h18l3 20a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4z", "#cfe3ea") + shape("M24 17h9l3 20a4 4 0 0 1-4 4h-8z", "#a9c4ce") + shape("M14 28h20l2 9a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4z", "#fbfaf6") + shape("M15 17c0-6 4-10 9-10s9 4 9 10z", "#8f98ab") + disc(20, 12, 1.2, "#23252d") + disc(24, 11, 1.2, "#23252d") + disc(28, 12, 1.2, "#23252d"),
  hunter: shape("M8 9h15l18 18a3 3 0 0 1 0 4L30 41a3 3 0 0 1-4 0L8 23z", "#e6b84a") + shape("M41 27a3 3 0 0 1 0 4L30 41a3 3 0 0 1-4 0L17 32l15-14z", "#c39327") + disc(14.5, 15.5, 2.6, "#23252d") + stroke("M22 27l5 5M27 22l5 5", "#4d3608", 2.4),
  coin: disc(24, 24, 16, "#e6b84a") + shape("M24 8a16 16 0 0 1 0 32z", "#c39327") + disc(24, 24, 11.5, "#d3a436") + shape("M24 15l2.800 5.800 6.300.8-4.600 4.400 1.200 6.300L24 29.200l-5.700 3.100 1.200-6.300-4.600-4.400 6.300-.8z", "#fbe7ae"),
  watch: stroke("M24 11c0-5 7-6 9-2", "#8f98ab", 2.4) + disc(24, 27, 14, "#cfd4dc") + disc(24, 27, 11, "#fbfaf6") + shape("M24 16a11 11 0 0 1 0 22z", "#e7e2d6") + stroke("M24 20v7l5 3", "#15171c", 2.4) + box(21.5, 9, 5, 5, 1.5, "#8f98ab"),
  dinner: disc(24, 25, 13, "#fbfaf6") + shape("M24 12a13 13 0 0 1 0 26z", "#dcd5c6") + disc(24, 25, 8, "#efeade") + stroke("M7 11v9M10 11v9M8.500 20v18", "#a9b0be", 2.2) + stroke("M41 38V11c-3 2-4 7-3 13h3", "#a9b0be", 2.2),
  return: shape("M6 14h36v6a4 4 0 0 0 0 8v6H6v-6a4 4 0 0 0 0-8z", "#efe3c4") + shape("M24 14h18v6a4 4 0 0 0 0 8v6H24z", "#d9c896") + stroke("M30 28H18a4.500 4.500 0 0 1 0-9h11M25 15.500l4 3.500-4 3.500", "#a3421a", 2.6),
  belt: box(3, 18, 42, 12, 3, "#6b4322") + box(3, 24, 42, 6, 3, "#54351a") + box(16, 14, 18, 20, 4, "#e6b84a") + box(20, 18, 10, 12, 2, "#54351a") + stroke("M25 24h11", "#e6b84a", 2.6) + disc(10, 24, 1.4, "#e6b84a")
};
const thing = (id, cls) => `<svg class="nx-thing ${cls || ""}" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${THINGS[id] || ""}</svg>`;

/* ---------- the trip ---------- */
const good = new WeakSet(), checked = tr => { if (!tr || good.has(tr)) return tr; const x = Tr.fix(tr); if (x) good.add(x); return x; };
// the one of the career goes first
function trip() { const R = S.run(); if (R && R.tr) { const x = checked(R.tr); if (x !== R.tr) R.tr = x; if (x) return x; } const c = St.s.career; if (c.trip) c.trip = checked(c.trip); return c.trip; }
const save = tr => { good.add(tr); if (tr.own) { const R = S.run(); R.tr = tr; S.keep(R); } else St.trip(tr); };
const worth = (tr, c) => tr.own ? C.usd(c) : `${c.toLocaleString("en-US")} ${noun(c, "mile")}`, tagOf = tr => `${tr.seed}-${tr.log.length}`;
const WHOS = { mix: "All kinds of players", callers: "They call nearly everything", rocks: "Careful players who wait", wild: "They bet everything", hot: "They lose their temper easily", odd: "Some call everything, some bet everything", solid: "Good players, some of them thinkers", minds: "Thinkers: they work out what you can hold", shift: "They change their style all the time", twins: "All but one play the same way" };
// a stop in facts: who sits there, with what, and what is different
function facts(tr, s) {
  const out = [`${s.foes + 1} players`, WHOS[s.who]]; out.push(s.per ? `${s.stack.toLocaleString("en-US")} chips, the blinds go up every ${s.per} hands` : `${s.thin ? "100 chips for you, 200 for the others" : `${s.chips || 200} chips each`}, ${plural(s.hands, "hand")}`);
  if (s.ante) out.push("An extra blind in every hand"); if (s.mask && !Tr.has(tr, "book")) out.push("Nobody tells you how they play"); if (s.mute) out.push("The coach is silent until the end"); if (s.known) out.push("They think that you bluff all the time"); return out;
}
/* The six stations as a line */
function track(tr) {
  const ok = tr ? tr.log.filter(x => x[1]) : []; return `<ol class="nx-track" aria-label="Your trip">${Tr.TIERS.map((_, k) => { const x = ok[k], now = tr && k === tr.k && tr.now !== "home", miss = tr && tr.now === "home" && tr.miss && k === tr.k; return `<li class="${x ? "ok" : now ? "now" : miss ? "miss" : ""}"><i>${x ? icon("check") : miss ? icon("x") : k + 1}</i><small>${x ? esc(Tr.byId[x[0]].town) : miss ? esc(Tr.byId[tr.miss].town) : now && tr.at ? esc(Tr.byId[tr.at].town) : k === 5 ? "The last stop" : ""}</small></li>`; }).join("")}</ol>`;
}
const suitcase = tr => `<section class="st-glass st-panel nx-case"><h2>Your suitcase <small>${tr.back ? `${plural(tr.back, "ticket")} back` : "no ticket back"}</small></h2><div class="nx-worth"><b>${worth(tr, Tr.worth(tr))}</b><small>${Tr.has(tr, "belt") ? "with the money belt" : tr.own ? "yours when you get home" : "so far"}</small></div>${tr.perks.length ? `<ul class="nx-things">${tr.perks.map(id => `<li>${thing(id)}<span><b>${esc(Pk.byId[id].name)}</b><small>${esc(Pk.byId[id].line)}</small></span></li>`).join("")}</ul>` : '<p class="note">Nothing in it yet. At every stop where you reach the goal you find something that helps you.</p>'}</section>`;

function page() {
  const tr = trip(), p = pg(); p.light("#23306b", "#7c2d12"); if (!tr) return start(); if (tr.now === "home") return home(tr); const body = tr.now === "perk" ? perk(tr) : tr.now === "at" ? seated(tr) : stops(tr);
  view().innerHTML = p.room(`<header class="cx-top"><nav class="cx-nav">${p.back(tr.own ? "career" : "play", tr.own ? "Your street" : "Play")}</nav><div class="cx-title"><span class="st-label">The night train${tr.own ? "" : ", just for fun"}</span><h1>Stop ${Math.min(Tr.LONG, tr.k + 1)} of ${Tr.LONG}</h1></div></header>${track(tr)}<div class="cx-grid"><div class="stack">${body}</div><aside class="stack">${suitcase(tr)}${tr.now === "stop" ? `<div class="st-actions"><button type="button" class="st-btn glass small" data-nx="off">Get off and go home</button></div>` : ""}</aside></div>`, "page-room cx-room nx-room");
  bind(tr);
}
// no trip is running
function start() {
  const p = pg(), R = S.run(), c = St.s.career, waits = R && Tr.waits(R);
  view().innerHTML = p.room(`<header class="cx-top"><nav class="cx-nav">${p.back("play", "Play")}</nav></header><section class="cx-intro nx-intro"><span class="st-label">${waits ? "Leaves tonight" : "Leaves whenever you like"}</span><h1>The night train</h1><p class="cx-lead">6 stops, and at every one of them another game with other rules and one clear goal. Reach it, pick up something that helps you, and travel on.</p>${track(null)}
    <div class="cx-parts"><div><b>You start with nothing</b><p>No money, no advantages. Your career is not at stake.</p></div><div><b>You choose the way</b><p>There are always 2 stops to choose from. The harder one is worth half as much again.</p></div><div><b>One ticket back</b><p>It forgives 1 missed goal. After that the next one ends the trip.</p></div></div>
    <div class="st-actions">${waits ? '<button type="button" class="st-btn primary" data-nx="own">Get on, for your career</button><button type="button" class="st-btn glass" data-nx="free">Just for fun</button>' : '<button type="button" class="st-btn primary" data-nx="free">Get on</button>'}</div>${c.trips ? `<p class="note">${plural(c.trips, "trip")} so far. The furthest: ${c.whole ? `all the way, ${plural(c.whole, "time")}` : plural(c.far, "stop")}${c.miles ? `, ${c.miles.toLocaleString("en-US")} miles` : ""}.</p>` : `<p class="note">Up to an hour. ${R && !waits ? "This trip is for its own sake, counted in miles. The one of your career leaves between 2 seasons." : ""}</p>`}</section>`, "page-room cx-room nx-room");
  $$('[data-nx="free"]', view()).forEach(b => b.onclick = () => { save(Tr.fresh({ unit: MILES })); page(); window.scrollTo(0, 0); }); $$('[data-nx="own"]', view()).forEach(b => b.onclick = () => { const R = S.run(); Tr.leaveFor(R); S.keep(R); page(); window.scrollTo(0, 0); });
}
// the conductor has time for one short conversation at every stop (tales/train.js)
function conductor(tr) {
  const x = Tr.talk(tr, St.s.career.said, S.run()); if (!x) return ""; const mine = tr.talk && tr.talk[0] === tr.log.length ? x.o[tr.talk[2]] : null, t = s => window.Story.text(s, S.run());
  return `<section class="st-glass st-panel nx-talk">${S.face("conductor", "xl")}<div class="cx-who"><span class="st-label">The conductor</span>${t(x.t)}${mine ? `<p class="nx-you">\u201c${esc(mine[0])}\u201d</p>${t(mine[1])}` : `<div class="cx-answers">${x.o.map((o, i) => `<button type="button" class="st-btn glass" data-talk="${i}">${esc(o[0])}</button>`).join("")}</div>`}</div></section>`;
}
function stops(tr) {
  const one = id => { const s = Tr.rules(tr, Tr.byId[id]), hard = Tr.harder(tr, id); return `<article class="st-glass st-panel nx-stop"><span class="cx-pills"><span class="st-label">${esc(s.town)}</span>${hard ? `<span class="st-pill gold">Harder, worth more</span>` : ""}</span><h2>${esc(s.name)}</h2><p>${esc(s.line)}</p><p class="nx-goal"><b>The goal</b>${esc(Tr.text(s))}</p><ul>${facts(tr, s).map(t => `<li>${esc(t)}</li>`).join("")}</ul><div class="nx-foot"><span><b>${worth(tr, Tr.pays(tr, id))}</b><small>${s.p >= 10 ? "" : `about ${s.p} out of 10 make it`}</small></span><button type="button" class="st-btn primary" data-stop="${id}">Get off here</button></div></article>`; };
  return `${conductor(tr)}${tr.again ? `<p class="cx-special"><b>That was your ticket back.</b> The train has turned around once. ${tr.back ? "You have another ticket." : "The next goal you miss ends the trip."}</p>` : ""}<div class="nx-stops">${tr.pick.map(one).join("")}</div><p class="note explain">The chances are measured with a player who decides like the coach 8 times out of 10 and has nothing in the suitcase.</p>`;
}
const seated = tr => { const s = Tr.rules(tr, Tr.byId[tr.at]); return `<article class="st-glass st-panel nx-stop"><span class="st-label">${esc(s.town)}</span><h2>${esc(s.name)}</h2><p class="nx-goal"><b>The goal</b>${esc(Tr.text(s))}</p><div class="st-actions"><a class="st-btn primary" href="#stop">${icon("play")}To the table</a></div></article>`; };
function perk(tr) {
  const s = Tr.byId[tr.log[tr.log.length - 1][0]]; return `<section class="nx-found"><span class="st-label">${esc(s.town)}: goal reached</span><h2>Take one thing with you</h2><div class="nx-offer">${tr.offer.map(id => { const x = Pk.byId[id]; return `<button type="button" class="nx-card" data-take="${id}">${thing(id, "big")}<b>${esc(x.name)}</b><span>${esc(x.line)}</span>${tr.own && x.home ? '<small>You could also use it at home</small>' : ""}</button>`; }).join("")}</div></section>`;
}
// the trip is over: unpack
let kept = "";
function home(tr) {
  const p = pg(), all = Tr.whole(tr), L = tr.own ? Tr.keepers(tr) : [], w = Tr.worth(tr), missed = tr.miss && Tr.byId[tr.miss]; if (!L.includes(kept)) kept = "";
  view().innerHTML = p.room(`<header class="cx-top"><nav class="cx-nav">${p.back(tr.own ? "career" : "play", tr.own ? "Your street" : "Play")}</nav></header>${track(tr)}<section class="cx-result ${all ? "won" : ""}"><span class="st-label">${all ? "The whole trip" : tr.off ? "You got off" : `Missed at ${esc(missed.town)}`}</span><h2>${all ? "You made it to the last station" : tr.k ? `${plural(tr.k, "stop")}, and home again` : "Home again, early"}</h2>
      <p class="cx-lead">${plural(tr.hands, "hand")} played. ${missed ? "Half of what you had is gone with the suitcase that stayed behind." : all ? tr.own ? "The conductor hands you a golden ticket: with it you may play the host of your room at any time, and win the next door without a season." : "Only a few people have ever seen the sea from that platform." : ""}</p><div class="cx-points"><div><b>${worth(tr, w).replace(/ miles?$/, "")}</b><small>${tr.own ? "to take home" : noun(w, "mile")}</small></div><div><b>${tr.k}</b><small>of ${Tr.LONG} stops</small></div></div></section>
    ${L.length ? `<section class="nx-found"><h2>One thing stays with you for the next season</h2><div class="nx-offer">${L.map(id => `<button type="button" class="nx-card" data-keep="${id}" aria-pressed="${kept === id}">${thing(id, "big")}<b>${esc(Pk.byId[id].name)}</b><span>${esc(Pk.byId[id].line)}</span></button>`).join("")}</div></section>` : tr.own && tr.perks.length ? '<p class="note">What you found only works on the train.</p>' : ""}
    <div class="st-actions nx-end"><button type="button" class="st-btn primary" data-nx="home"${L.length && !kept ? " disabled" : ""}>${tr.own ? L.length && !kept ? "Choose one thing first" : "Bring it home" : "Another trip"}</button>${tr.own ? "" : '<button type="button" class="st-btn glass" data-nx="end">That is enough for today</button>'}${T.own("train") && T.own("train").rep ? '<a class="st-btn glass" href="#stop">Look at the last table again</a>' : ""}</div>`, "page-room cx-room nx-room");
  const v = view(); $$("[data-keep]", v).forEach(b => b.onclick = () => { kept = b.dataset.keep; const y = scrollY; home(tr); window.scrollTo(0, y); const x = $(`[data-keep="${kept}"]`, v); if (x) x.focus({ preventScroll: true }); });
  const close = () => St.trip(null, { k: tr.k, whole: all, miles: w });
  $('[data-nx="home"]', v).onclick = () => { if (!tr.own) { close(); save(Tr.fresh({ unit: MILES })); page(); window.scrollTo(0, 0); return; } const R = S.run(), b = Tr.back(R, kept); kept = ""; S.keep(R); if (b) toast(`${C.usd(b.got)} from the night train${b.gold ? ", and a golden ticket" : ""}`); p.go("career"); }; const e = $('[data-nx="end"]', v); if (e) e.onclick = () => { close(); p.go("play"); };
}
function bind(tr) {
  const v = view(); $$("[data-stop]", v).forEach(b => b.onclick = () => { const t = trip(); if (!t || t.now !== "stop") return page(); Tr.board(t, b.dataset.stop); save(t); go = true; location.hash = "stop"; });
  $$("[data-talk]", v).forEach(b => b.onclick = () => { const t = trip(), x = t && Tr.talk(t, St.s.career.said, S.run()); if (!x) return page(); const y = scrollY; t.talk = [t.log.length, x.id, +b.dataset.talk]; St.said(x.id, +b.dataset.talk); save(t); page(); window.scrollTo(0, y); const h = $(".nx-you", v); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } say(x.o[+b.dataset.talk][1].replace(/[\u201c\u201d]/g, "")); });
  $$("[data-take]", v).forEach(b => b.onclick = () => { const t = trip(); Tr.take(t, b.dataset.take); save(t); toast(`${Pk.byId[b.dataset.take].name} is in your suitcase`); page(); window.scrollTo(0, 0); });
  $$('[data-nx="off"]', v).forEach(b => twice(b, "train-off", "Tap again: the trip ends here", () => { const t = trip(); Tr.off(t); save(t); page(); window.scrollTo(0, 0); }));
}

/* ---------- the table at a stop ---------- */
let go = false;
const table = {
  back: ["night-train", "The train"],
  begin() { const tr = trip(); if (!tr || tr.now !== "at") return null; const X = Tr.sit(tr, Tr.byId[tr.at]); X.tag = tagOf(tr); X.trip = tr.k + 1; return X; },
  same(X) { const tr = trip(); return !!tr && tr.now === "at" && X.tag === tagOf(tr); }, lost() { pg().go("night-train"); },
  before(X) { Tr.before(X); }, dealt() {}, dice: () => undefined, watch() {}, ended(X) { Tr.ended(X); },
  head: (X, H) => `${H("The goal: ")}${esc(Tr.sofar(X))}`, top: X => S.top(X), bind(X, el, redraw) { S.bindTop(X, el, redraw); },
  hints: X => X.hints == null || X.hints > 0 || X.asked === key(X), hint(X) { if (X.hints == null || X.asked === key(X)) return true; if (X.hints <= 0) return false; X.hints--; X.asked = key(X); return true; },
  last: X => X.done ? X.win ? "Travel on" : "See what is left" : "Next hand", ready: () => true,
  text(X) { const L = (X.ev || { left: [] }).left, t = X.T; if (!t.over) return ""; return [!t.seats[me].stack ? "You have no chips left." : L.length ? `${L.map(i => t.seats[i].name).join(" and ")} ${L.length > 1 ? "have" : "has"} no chips left.` : "", X.done ? X.win ? "You have reached the goal." : "The goal is missed." : ""].filter(Boolean).join(" "); },
  news(X) { const E = X.ev; if (!E || !X.T.over) return ""; const L = [S.readNews(X, E), S.plusNews(E), E.step.length && !X.done && ["fold", "won", "shown", "bluff", "read", "big"].includes(X.goal) && X.have ? `<li class="ok"><span class="cx-tick">${icon("check")}</span><span><b>Closer to the goal:</b> ${X.goal === "big" ? `your biggest pot has ${X.have} chips, ${X.need} are needed` : `${X.have} of ${X.need}`}</span></li>` : ""].filter(Boolean); return L.length ? `<ul class="cx-news">${L.join("")}</ul>` : ""; },
  side(X) { const s = stopOf(X); return `<section class="st-glass st-panel cx-tonight"><h2>${esc(s.town)} <small>stop ${X.trip} of ${Tr.LONG}</small></h2><p class="nx-goal"><b>The goal</b>${esc(Tr.text(s, X))}</p><p class="note">${esc(capital(Tr.sofar(X)))}.</p><ul class="nx-facts">${facts(trip() || { perks: [] }, s).slice(1).map(t => `<li>${esc(t)}</li>`).join("")}</ul>${X.perks.length ? `<div class="nx-mini">${X.perks.map(id => `<span title="${esc(`${Pk.byId[id].name}. ${Pk.byId[id].line}`)}">${thing(id)}</span>`).join("")}</div>` : ""}</section>`; },
  note: X => X.len ? `Whoever has no chips left is out. After ${plural(X.len, "hand")} the train leaves.` : "Whoever has no chips left is out, and the blinds go up.", about: () => "", guessed() {},
  rule(X) { const s = stopOf(X); return `A stop of the night train, a trip with 6 stops and other rules at each. ${s.town}, "${s.name}": ${s.line} The goal: ${Tr.text(s, X)} So far: ${Tr.sofar(X)}. ${facts(trip() || { perks: [] }, s).join(". ")}.${X.perks.length ? ` The student has with them: ${X.perks.map(id => `${Pk.byId[id].name} (${Pk.byId[id].line})`).join("; ")}.` : ""} Reaching the goal matters more here than winning chips.`; },
  quit: () => "Give up", go(X, b) { const f = () => { if (!X.T.over) T.finish(); if (!X.done) { X.done = true; X.win = false; } finish(X); }; if (X.done && X.T.over) { b.onclick = f; return; } twice(b, "stop-" + X.tag, "Tap again to give up", f); },
  over(root, X) { finish(X, root); }
};
const key = X => `${X.hand}:${X.T.log.length}`, stopOf = X => { const s = { ...Tr.byId[X.stop] }; if (X.len) s.hands = X.len; if (X.T.per) s.per = X.T.per; s.foes = X.T.seats.length - 1; return s; };
function finish(X, root) {
  T.stop(); if (!X.rep) { const tr = trip(); if (tr && tr.now === "at" && X.tag === tagOf(tr)) { const pay = Tr.pays(tr); Tr.arrive(tr, X); X.rep = { win: !!X.win, pay: X.win ? worth(tr, pay) : "", again: !!tr.again, home: tr.now === "home", hands: X.count, score: X.moves ? T.score(X) : null }; save(tr); } else X.rep = { win: !!X.win, pay: "", again: false, home: true, hands: X.count, score: X.moves ? T.score(X) : null }; T.save(); }
  report(root || $("#table"), X);
}
function report(root, X) {
  if (!root) return; const r = X.rep, s = stopOf(X); pg().light("#23306b", "#7c2d12"); S.askReport(X, "a stop of the night train", table.rule(X));
  root.innerHTML = `<header class="crumbs table-head">${pg().back("night-train", "The train")}<h1>${esc(X.town)}</h1></header><section class="cx-result ${r.win ? "won" : ""}"><span class="st-label">${esc(s.name)}, stop ${X.trip} of ${Tr.LONG}</span><h2>${r.win ? "Goal reached" : "Goal missed"}</h2><p class="cx-lead">${esc(Tr.text(s, X))} ${r.win ? r.pay ? `That is worth ${esc(r.pay)}.` : "" : r.again ? "Your ticket brings you back, and you choose another stop." : ""}</p><div class="cx-points"><div><b>${r.hands}</b><small>${noun(r.hands, "hand")}</small></div>${r.score == null ? "" : `<div><b>${r.score}%</b><small>like the coach</small></div>`}</div>
    <div class="st-actions"><button type="button" class="st-btn primary" data-nx="on">${r.home ? "Go on" : r.win ? "See what you find" : "Choose another stop"}</button>${S.talk(X, "stop")}</div></section>${S.lookBack(X, "t")}`;
  $('[data-nx="on"]', root).onclick = () => pg().go("night-train"); window.scrollTo(0, 0); const h = $("h1", root); h.tabIndex = -1; h.focus({ preventScroll: true }); say(`${r.win ? "Goal reached" : "Goal missed"}.`);
}

// for the Play page
function banner() {
  const tr = trip(), R = S.run(), c = St.s.career, t = tr ? tr.now === "home" ? "Unpack your suitcase" : `Stop ${Math.min(Tr.LONG, tr.k + 1)} of ${Tr.LONG}` : "The night train", s = tr ? `In your suitcase: ${worth(tr, Tr.worth(tr))}${tr.perks.length ? ` and ${plural(tr.perks.length, "thing")}` : ""}.` : R && Tr.waits(R) ? `Tonight it leaves for your career.` : `6 stops with other rules every time. ${c.trips ? `Your best: ${c.whole ? "the whole trip" : plural(c.far, "stop")}.` : "You start with nothing."}`;
  return `<a class="cx-banner nx-banner" style="--accent:#23306b;--accent-2:#7c2d12" href="#night-train"><span class="nx-lights" aria-hidden="true">${"<i></i>".repeat(6)}</span><span class="cx-banner-text"><small>${tr ? "The night train" : "A trip of about an hour"}</small><b>${esc(t)}</b><span>${esc(s)}</span></span><span class="st-btn ${tr ? "primary" : "glass"}">${tr ? "Travel on" : "Get on"}</span></a>`;
}
pages.push({ re: /^night-train$/, tab: "play", run: page });
pages.push({ re: /^stop$/, tab: "play", run() { const fresh = go; go = false; pg().light("#23306b", "#7c2d12"); view().innerHTML = pg().room('<div id="table"></div>', "page-room table-room cx-room"); T.open($("#table"), "train", fresh ? {} : undefined); } });
window.Station = { table, thing, trip, banner, track, MILES };
})();
