/* The pages of the story: a written night before you sit down, its task at the table, what came of it, and the cards of the torn deck. The nights lie in tales/, the rules they are made of are in nights.js,
   and street.js asks here whenever a night comes out of the book. Class names begin with tl-. */
(function () {
"use strict";
const { $, $$, esc, md, plural, icon, say } = window.UI, Nt = window.Nights, C = window.Career, Pe = window.People, S = window.Street, P = window.Poker, { ROOMS, CAST } = Pe, { usd, YOU } = C, me = 0, pg = () => window.Page;
const room = id => ROOMS.find(r => r.id === id), nameOf = id => (CAST[id] || {}).name || "";
// a text with one or more paragraphs. What it says can depend on what you did before (Nights.tell)
const text = (t, R, cls) => Nt.tell(t, R).split("\n").filter(Boolean).map(x => `<p class="tl-text ${cls || ""}">${md(x)}</p>`).join("");
const facts = r => { const L = Nt.facts(r); return L.length ? `<ul class="tl-facts">${L.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""; };

/* ---------- before you sit down ---------- */
function night(R, N) {
  const n = N.book, r = ROOMS[N.room], b = Nt.BOOK[r.id], pay = Math.round((n.pay || .25) * r.buy), again = (R.wn[r.id] || [0])[0] > n.k, foe = C.nameOf(R, N.foe), q = C.asks(R), o = n.chosen, price = C.price(R);
  const head = `<div class="cx-vs tl-head">${S.faceIn(R, N.foe, "xl")}<div class="cx-who"><span class="cx-pills"><span class="st-label">${again ? "The same night once more" : `Night ${n.k + 1} of ${b.nights.length} ${esc(r.at)}`}</span>${N.double > 1 ? '<span class="st-pill gold">Counts double</span>' : ""}</span><h2>${esc(n.t)}</h2>${text(n.a, R)}</div></div>`;
  if (q) return S.card(`${head}<div class="tl-ask">${text(n.c.t, R)}<div class="cx-answers">${n.c.o.map((x, k) => `<button type="button" class="st-btn glass" data-tale="${k}">${esc(Nt.tell(x.l, R))}</button>`).join("")}</div></div>`, "cx-main");
  return S.card(`${head}${o && o.r ? `<div class="cx-special">${text(o.r, R)}</div>` : ""}
    <div class="tl-task"><span class="tl-flag" aria-hidden="true">${icon("target")}</span><span><small>Your task tonight, worth ${usd(pay)}</small><b>${esc(n.aim.t)}</b></span></div>${facts(N.rule)}
    ${N.rule.gap ? `<div class="cx-sit fixed">${S.oval(R, N)}<div class="cx-sit-text"><b>Your chair is taken care of</b><p>${esc(Nt.facts({ gap: N.rule.gap })[0])}. You cannot choose tonight.</p></div></div>` : S.seating(R, N)}
    <div class="st-actions cx-go"><button type="button" class="st-btn primary" data-cx="sit">${R.back ? "Sit down, your seat is paid" : `Sit down for ${usd(price)}`}</button><p class="note">${C.HANDS} hands. Your opponent is ${esc(foe)}: whoever of you two has won more chips by then gets ${plural(2 * N.double, "point")}. Playing well is worth 1 more.</p></div>`, "cx-main");
}

/* ---------- at the table ---------- */
const CAN = ["win", "read", "lay", "guess", "row"], state = a => a.ok > 0 ? "ok" : a.ok < 0 ? "miss" : "";
function side(X) {
  const a = X.aim; if (!a) return ""; const L = a.k === "who" ? X.T.seats.map((s, i) => i).filter(i => i !== me && (!a.among || a.among.includes(X.ids[i]))) : [];
  return `<div class="tl-task slim ${state(a)}"><span class="cx-tick">${a.ok > 0 ? icon("check") : a.ok < 0 ? icon("x") : ""}</span><span><b>${esc(a.t)}</b><small>${esc(a.ok < 0 ? "Not tonight. It comes back in a later season." : Nt.far(X))}</small>${L.length ? `<span class="st-chips wrap" role="group" aria-label="${esc(a.ask || "Who is it?")}">${L.map(i => `<button type="button" data-pick="${i}" aria-pressed="${X.pick === i}">${esc(X.T.seats[i].name)}</button>`).join("")}</span>` : ""}</span></div>${facts(X.rule)}`;
}
function bind(X, el, redraw) { $$("[data-pick]", el).forEach(b => b.onclick = () => { const i = +b.dataset.pick; X.pick = X.pick === i ? 0 : i; redraw(); const x = $(`[data-pick="${i}"]`); if (x) x.focus({ preventScroll: true }); });
  // who has whose plan: every plan is there only once, so whoever gets it takes it away from somebody else
  $$("[data-whose]", el).forEach(b => b.onclick = () => { const [k, id] = b.dataset.whose.split(" "), W = X.whose || [], on = W[+k] === id, a = [X.must, X.aim].find(a => a && a.k === "whose"); X.whose = a.of.map((_, j) => j === +k ? on ? "" : id : W[j] === id && !a.twice ? "" : W[j] || ""); redraw(); const x = $(`[data-whose="${k} ${id}"]`); if (x) x.focus({ preventScroll: true }); }); }
const clock = X => X.clock ? `<div class="tl-clock" id="tb-clock" style="--left:${X.left == null ? 1 : Math.max(0, X.left / X.clock)}"><i aria-hidden="true"></i><b>${Math.ceil(X.left == null ? X.clock : Math.max(0, X.left))}</b></div>` : "";
// under a hand: what somebody says or does then, what the rules of the night moved, and how the task stands
function news(X, E) {
  const a = X.aim, out = []; (E.tell || []).forEach(e => out.push(`<li class="tl-ev">${CAST[e.who] ? S.face(e.who, "lg") : ""}<span>${md(e.t)}</span></li>`)); (E.extra || []).forEach(t => out.push(`<li>${icon("cards")}<span>${esc(t)}</span></li>`));
  if (a && E.aim) out.push(E.aim > 1 ? `<li>${icon("target")}<span><b>Your task:</b> ${esc(Nt.far(X))}</span></li>` : E.aim > 0 ? `<li class="ok big">${icon("check")}<span><b>Your task is done</b>${esc(a.t)}</span></li>` : `<li>${icon("target")}<span><b>Your task is gone for tonight.</b> ${esc(a.t)}</span></li>`); return out;
}

/* ---------- when the night is over ---------- */
function after(R, X, St) {
  const t = St.tale, n = t && Nt.night(t.at, t.k); if (!n) return ""; const r = room(t.at), mask = X.rule && X.rule.masks;
  return S.card(`<div class="cx-vs tl-head">${St.foe && CAST[St.foe] ? S.face(St.foe, "xl") : ""}<div class="cx-who"><span class="cx-pills"><span class="st-label">${esc(n.t)}</span><span class="st-pill ${t.ok ? "good" : ""}">${t.ok ? "Task done" : "Task missed"}</span></span>${text(t.ok ? n.w : n.l, R)}<p class="note">${t.ok ? t.pay ? `${esc(n.aim.t)} ${usd(t.pay)} for you.` : esc(n.aim.t) : `${esc(n.aim.t)} You get another chance at it when you play a season ${esc(r.at)} again.`}</p></div></div>
    ${mask ? `<div class="tl-masks"><b>Behind the masks</b><ul>${X.T.seats.map((s, i) => i === me ? "" : `<li>${S.face(s.name, "sm")}<span>${esc(s.name)}</span>${icon("right")}${S.faceIn(R, X.ids[i], "sm")}<b>${esc(C.nameOf(R, X.ids[i], R.sn))}</b></li>`).join("")}</ul></div>` : ""}
    ${t.later && t.later.length ? `<div class="tl-later"><b>After you had left the table</b><ul class="cx-news">${t.later.map(e => `<li class="tl-ev">${CAST[e.who] ? S.face(e.who, "lg") : ""}<span>${md(e.t)}</span></li>`).join("")}</ul></div>` : ""}`, "tl-after");
}

/* ---------- the torn deck ---------- */
// card: id, no: its number in pencil, t: title, a: what the host says when you get it
const cards = () => Object.values(Nt.BOOK).filter(b => b.card).map(b => ({ ...b.card, at: b.id, boss: b.who[4], from: b.from || "" })).concat(window.Places.LIST.filter(p => p.card).map(p => ({ id: p.card[0], no: p.card[1], t: p.card[2], a: p.card[3], at: p.id, boss: p.who[4], from: `${p.boss || nameOf(p.who[4])}, ${p.at}`, shows: p.shows || "", copy: p.copy || 0 }))), real = (R, c) => { const W = window.Places, p = c.shows && W.BOOK[c.at], q = p && W.print(R, p) !== p.shows && W.LIST.find(q => q.turns === p.id); return q ? { ...c, shows: "", t: q.seven[0], a: q.seven[1], from: q.seven[2] } : c; }, mine = R => cards().filter(c => R && R.cards[c.id] > 0).map(c => real(R, c)), gone = R => cards().filter(c => R && R.cards[c.id] < 0);
const backOf = (n, cls) => `<span class="tl-back ${cls || ""}" role="img" aria-label="The back of the card, with the number ${n} in pencil"><b>${n}</b></span>`;
function found(R, id) {
  const c = cards().find(x => x.id === id); if (!c) return ""; const n = mine(R).length;
  return `<section class="tl-found"><div class="tl-pair">${window.UI.cards([c.shows || c.id], { size: "lg" })}${backOf(c.no)}</div><div class="cx-who"><span class="st-label">${n > 1 ? `Card ${n} of the torn deck` : c.from ? esc(c.from) : `${esc(nameOf(c.boss))} gives you something`}</span><h2>${esc(c.t)}</h2>${text(c.a, R)}<div class="st-actions"><a class="st-btn glass" href="#torn-deck">${icon("cards")}Look at the deck</a></div></div></section>`;
}
// on your street, as soon as you have the first one
function panel(R) { const L = mine(R), g = gone(R); if (!L.length && !g.length) return ""; return S.card(`<h2>The torn deck <small>${L.length} of 52 cards</small></h2><div class="tl-few">${window.UI.cards(L.slice(-6).map(c => c.shows || c.id), {})}</div><p class="note">${g.length ? `${esc(P.cardName(g[0].id))}: Hart has it now. ` : ""}Somebody tore it apart 23 years ago. Whoever has a card gives it only to somebody who has beaten them.</p><div class="st-actions"><a class="st-btn glass small" href="#torn-deck">Look at the deck</a></div>`); }
const SUIT = [["c", "Clubs"], ["d", "Diamonds"], ["h", "Hearts"], ["s", "Spades"]], RANK = "23456789TJQKA";
function deck() {
  const R = S.run() || C.fresh(1), L = mine(R), g = gone(R), has = new Set(L.map(c => c.id)), by = Object.fromEntries(L.map(c => [c.no, c])), p = pg(); p.light("#3a1420", "#0f2f3a");
  const told = Object.values(Nt.BOOK).map(b => [b, (R.wn[b.id] || [0, 0])]).filter(([, w]) => w[0]);
  view().innerHTML = p.room(`<header class="cx-top"><nav class="cx-nav">${p.back("career", "Your street")}</nav><div class="cx-title"><span class="st-label">${L.length} of 52 cards</span><h1>The torn deck</h1><p>${L.length ? "6 people played with it. 23 years ago the light went out in the middle of a hand, and when it came back on, the deck was gone. Now every card lies with somebody else." : "You have not found a card yet. The first one is closer than you think."}</p></div></header>
    ${S.card(SUIT.map(([s, t]) => `<div class="tl-suit"><span class="sr">${t}</span>${[...RANK].map(r => { const id = r + s; return has.has(id) ? window.UI.cards([(L.find(c => c.id === id) || {}).shows || id]) : `<span class="tl-hole ${g.some(c => c.id === id) ? "gone" : ""}" aria-label="${esc(P.cardName(id))}, ${g.some(c => c.id === id) ? "somebody has bought it from you" : "not found"}"><i>${r === "T" ? "10" : r}</i></span>`; }).join("")}</div>`).join(""), "tl-deck")}
    ${L.length ? S.card(`<h2>The numbers on the back <small>1 to 52</small></h2><ol class="tl-row">${Array.from({ length: 52 }, (_, k) => { const c = by[k + 1]; return `<li class="${c ? "on" : ""}"><small>${k + 1}</small>${c ? window.UI.cards([c.shows || c.id], { size: "sm" }) : "<i></i>"}</li>`; }).join("")}</ol><p class="note">Somebody has written a number on the back of every card, in pencil.</p>`) : ""}
    ${L.length ? `<section class="tl-said">${L.map(c => S.card(`<div class="cx-vs tl-head"><div class="tl-pair small">${window.UI.cards([c.shows || c.id])}${backOf(c.no)}</div><div class="cx-who"><span class="st-label">${c.from ? esc(c.from) : `${esc(nameOf(c.boss))}, ${esc((room(c.at) || {}).at || "")}`}</span><h3>${esc(c.t)}</h3>${text(c.a, R)}${c.copy ? '<p class="note">This is a copy. The real card is with somebody in a gray suit.</p>' : ""}</div></div>`)).join("")}</section>` : ""}
    ${told.length ? `<section class="cx-asks"><div class="st-shelf-head"><h2>The nights so far</h2><span>To read again</span></div>${told.map(([b, w]) => `<details class="st-glass tl-told"><summary><b>${esc((room(b.id) || {}).name || b.id)}</b><small>${plural(Math.min(w[0], b.nights.length), "night")}, ${plural(b.nights.filter(n => w[1] >> n.k & 1).length, "task")} done</small></summary><ol>${b.nights.slice(0, w[0]).map(n => { const ok = w[1] >> n.k & 1; return `<li><h3>${esc(n.t)}</h3>${text(n.a, R)}${(n.ev || []).map(e => { const t = Nt.tell(e.t, R); return t ? `<p class="tl-text">${md(t)}</p>` : ""; }).join("")}${ok ? text(n.w, R) : ""}<p class="note">${ok ? `${icon("check")} ` : ""}${esc(n.aim.t)}</p></li>`; }).join("")}</ol></details>`).join("")}</section>` : ""}${talked(R)}`, "page-room cx-room");
}
// what the conductor of the night train has told you so far, with your answers
function talked(R) {
  const said = Object.fromEntries(window.Store.s.career.said.map(t => t.split(":"))), L = window.Train.TALKS.filter(t => said[t.id] != null); if (!L.length) return "";
  return `<details class="st-glass tl-told"><summary><b>On the night train</b><small>${plural(L.length, "conversation")} with the conductor</small></summary><ol>${L.map(t => { const o = t.o[+said[t.id]] || t.o[0]; return `<li>${text(t.t, R)}<p class="nx-you">\u201c${esc(o[0])}\u201d</p>${text(o[1], R)}</li>`; }).join("")}</ol></details>`;
}
const view = () => pg().view;
window.PAGES.push({ re: /^torn-deck$/, tab: "play", run: deck });
// a small card with the state of the deck, for the home page
function strip() { const R = S.run(), L = mine(R); return `<a class="s-deck" href="${L.length ? "#torn-deck" : "#career"}"><span class="st-label">The torn deck</span><b>${L.length} of 52 cards</b><span class="pbar"><i style="width:${L.length / 52 * 100}%"></i></span><small>${L.length ? `The last one: ${esc(P.cardName(L[L.length - 1].id).replace(/^./, c => c.toLowerCase()))}` : "Somebody tore it apart 23 years ago"}</small></a>`; }
window.Story = { cards, text, strip, night, side, bind, clock, news, after, found, panel, mine, gone };
})();
