/* Sol at the table and on a page of its own. Who says what and when is in sol.js, the texts are in tales/sol.js. This file keeps what Sol knows about you, draws the words under the result of a hand, takes the answers, and shows the page #sol.
   The tables (tables.js) call it: deal(X) when a hand begins, after(X, o) when it is over, html(X), side(X), line(X) and bind(...) where it is shown, title(X) over the panel of the coach, bye(X) in the report.
   What Sol knows lies in localStorage. It goes along in the progress code, and nowhere else. */
(function () {
"use strict";
const { $, $$, esc, icon, noun, plural, cards, toast, say, twice } = window.UI, Sol = window.Sol, K = Sol.K, H = window.Habits, D = window.Dossier, Tb = window.Table, St = window.Store, Pe = window.People, V = window.Speak;
const pages = window.PAGES = window.PAGES || [], pg = () => window.Page, KEY = "showdown-sol", me = 0, MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], dayName = k => { const [, m, d] = k.split("-").map(Number); return `${d} ${MONTHS[m - 1]}`; };
// a portrait like everybody else's (people.js). Sol is not in the list of the people, because Sol never sits at a table with them
Pe.FACES.sol = { skin: "#b47a52", hair: ["#d9dbe0", "tail"], top: ["#16171d", "roll"], earring: "#e6b84a", age: 2, mouth: "smile", brow: "up", back: "#12433f" };

const read = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }; let S = Sol.tidy(read());
const load = () => S = Sol.tidy(read()), save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------- when Sol says nothing at all ---------- */
/* The coach is off, or does not come along: evenings without a coach, against the clock, the challenge of the week, difficult hands, a match for a card. And three places where nobody from outside belongs */
const ALONE = ["hut", "carriage", "saturday"], OWN = ["career", "train", "place"], off = () => { try { return (JSON.parse(localStorage.getItem("showdown-table-set")) || {}).coach === "off"; } catch (e) { return false; } };
const silent = X => !S.much || off() || absent(X) || ["hard", "tape"].includes(X.kind) || !!X.clock || !!X.match || !!X.boss || X.mode === "last" || !!X.sol && X.sol.none === true;
// where Sol is not even there: the coach has no name then. Other games than Hold'em were never Sol's
const absent = X => !!X && (["week", "sol"].includes(X.kind) || !!X.mute && !X.rep || ALONE.includes(X.place) || !!X.T && !!X.T.game && X.T.game !== "holdem");
// the coach has a name as soon as you two have met
const met = () => !!S.said.hello || S.asked.hello > 0, named = (X, t) => met() && !absent(X) ? t.replace(/\b[Tt]he coach\b/g, "Sol") : t;
// the button at the top of every page, and the head of the window it opens
const ask = () => named(null, "Ask the coach"), tab = () => met() ? "Sol" : "Your coach", head = () => met() ? `<span class="sol-head">${Pe.face("sol")}<span>Sol <small>your coach</small></span></span>` : "Ask the coach";
function label() { const b = $(".ask-btn"), s = b && $("span", b); if (!s) return; b.setAttribute("aria-label", ask()); s.textContent = ask(); }
// somebody else has something to say after this hand, or right before the next one: the story goes first
function others(X) { const E = X.ev || {}, next = X.rule && (X.rule.deals || {})[X.hand + 1], fix = X.rule && X.rule.fix; return !!X.quote || (E.tell || []).length > 0 || (E.done || []).length > 0 || !!X.quiz && X.quiz.a < 0 || !!next && !!(next.t || next.x) || !!fix && fix.h === X.hand + 1 || !!X.offer; }

/* ---------- an earlier hand of yours ---------- */
/* What you did then and what you did now, by habit. Only for habits that cost something: nobody wants to hear about half a big blind. The prices of the two decisions are compared, not what was won with them */
const THEN = {
  pay: ["you paid the last bet", "you let it go"], peek: ["you paid for one more card", "you left in time"], chase: ["you paid too much for the waiting", "you left when it got too expensive"], scared: ["you were gone at once", "you looked at the price, and you stayed"], drop: ["you gave it up", "you waited, at a good price"],
  only: ["you only went along", "you raised"], force: ["you raised, and only the better ones stayed", "you didn't"], slow: ["you said nothing", "you bet"], shy: ["you walked past it", "you asked for it"], bluff: ["you bet with nothing, and nobody wanted to leave", "you left it alone"], thin: ["you bet, and only the better ones stayed", "you left it at that"],
  follow: ["you went along with a raise", "you stayed at home"], again: ["you stayed in when the raising went on", "you let it go"], guard: ["you gave it up", "you stayed"], flat: ["you only went along", "you raised again"]
};
const LEAST = 2, OLD = 3 * 36e5, shelf = {}, inBB = () => pg().knows("home-bets-in-big-blinds");
// the dearest hands of a habit are fetched when it comes up, so they are there the next time
function fetchHands(id) { const s = shelf[id]; if (s && Date.now() - s.at < 6e5) return; shelf[id] = { at: Date.now(), L: s ? s.L : [] }; D.Box.of(id).then(L => { shelf[id].L = L.map(h => { const f = h.f.map(H.open).filter(f => H.slip(f) === id).sort((a, b) => b.c - a.c)[0]; return f && f.c >= LEAST && !(f.fl & 4) ? { id: h.id, at: h.at, day: h.day, f, cards: Tb.pairs(h.r.c[h.r.y]) } : null; }).filter(Boolean).sort((a, b) => b.f.c - a.f.c).slice(0, 40); }).catch(() => {}); }
const bigs = c => `${c < 5 ? Math.round(c * 2) / 2 : Math.round(c)} big ${noun(c < 5 ? Math.round(c * 2) / 2 : Math.round(c), "blind")}`;
function past(hits) {
  for (const { id, bad, f } of hits) {
    if (bad || !THEN[id]) continue; fetchHands(id); const L = (shelf[id] || { L: [] }).L.filter(h => Date.now() - h.at > OLD && !S.back.includes(String(h.id)) && h.f.s === f.s && (!f.s || h.f.h === f.h && h.f.foes > 1 === f.foes > 1)), h = L[0]; if (!h) continue;
    const when = h.day === St.dayKey() ? "earlier today" : h.day === St.shift(St.dayKey(), -1) ? "yesterday" : `on ${dayName(h.day)}`, [a, b] = THEN[id];
    return { id: h.id, c: h.cards, t: `You have been here before, ${when}, with these 2 cards. Then ${a}. ${inBB() ? `That decision gave away about ${bigs(h.f.c)}.` : "That was an expensive decision."} Today ${b}${inBB() && f.c < .1 ? ", and it gave away nothing" : ""}.` };
  } return null;
}

/* ---------- at the table ---------- */
// what can be filled into a text
function vars(X, more) { const T = X.T, two = OWN.includes(X.kind) ? [] : T.seats.filter((s, i) => i !== me && s.stack > 0 && !s.place).map(s => s.name); return { share: S.n ? Math.round(S.f / S.n * 100) : 0, a: two[0] || "", b: two[1] || "", off: navigator.onLine === false, away: 0, closed: "", found: false, ...(more || {}) }; }
const schemes = () => Object.values(St.s.schemes || {}).reduce((a, x) => a + (x[0] || 0), 0);
// a new hand: the words from the last one are over. An evening on which nobody may ask the coach is an evening without Sol
function deal(X) { V.stop(); const first = !X.sol; X.sol = Sol.sit(X.sol); X.sol.now = null; if (first) { X.sol.none = X.hints === 0; X.sol.sch = schemes(); } }
/* A hand is over. o: { open: are everybody's cards open now, skip: you had folded and went on to the next hand at once, so nobody would hear what is said }. This happens once for each hand, before anything is drawn */
function after(X, o) {
  try {
    const T = X.T; if (!X.sol) deal(X); if (!T.seats[me].pos || silent(X)) { if (X.sol) X.sol.now = null; return; } load(); const now = new Date(), day = Sol.dayOf(now), away = S.seen ? Math.floor((now - S.seen) / 864e5) : 0, hits = D.hits(X), f = Sol.facts(T, { open: o.open, g: X.g, now, x: X.sol });
    X.sol = Sol.step(X.sol, f, now); Sol.meet(S, f, X.g, now); const p = Sol.pact(S, day), mine = p ? hits.filter(h => h.id === p.id) : [], hit = mine.length ? { id: p.id, bad: mine.some(h => h.bad) } : null; Sol.count(S, hit, day); const k = schemes(), found = k > (X.sol.sch || 0), done = D.closed(X); X.sol.sch = k;
    if (o.skip) { X.sol.now = null; save(); return; } const old = past(hits), F = D.state, it = Sol.speak(S, X.sol, f, { day, hit, past: old, work: F.work ? F.work.id : "", knows: id => pg().knows(id), other: others(X), v: vars(X, { away, found, closed: done ? H.BY[done].good : "" }) }); if (it) { Sol.heard(S, X.sol, it, day); if (it.k === "past") it.c = old.c; } X.sol.now = it; save(); if (it) V.say(it.t, 1.1); if (it && it.id === "hello") label();
  } catch (e) { console.warn("sol", e); }
}
// you agreed on the habit that the file is working on: then Sol speaks about it, and the line of the file is not needed
const holds = X => { const p = !silent(X) && Sol.pact(S, Sol.dayOf(new Date())), F = p && D.state; return !!p && !!F.work && F.work.id === p.id && !D.closed(X); };
const now = X => X.sol && X.sol.now && !silent(X) ? X.sol.now : null, line = X => { const it = now(X); return it ? `Sol: ${it.t}` : ""; };
// the words, and after an answer only the answer and what Sol says to it
function words(it) {
  const more = it.k === "past" ? ` <a href="#hand-f${esc(it.id)}">See the hand</a>` : ""; if (it.r) return `<p class="sol-you">${esc(it.o[it.a])}</p><p>${esc(it.r)}${V.ear(it.r)}</p>`;
  return `${it.c ? `<span class="hand tight mini">${cards(it.c, { size: "sm" })}</span>` : ""}<p>${esc(it.t)}${more}${V.ear(it.t)}</p>${it.o ? `<div class="st-actions">${it.o.map((t, i) => `<button type="button" class="st-btn glass small" data-sol="${i}">${esc(t)}</button>`).join("")}</div>` : ""}`;
}
// beside a wide table they stand in the panel of the coach, right under the name. On a narrow page there is no such panel, and they stand under the result of the hand
const html = X => { const it = now(X); return it ? `<section class="sol-say sol-dock${it.k === "hit" ? ` ${it.id}` : ""}" aria-label="Sol">${Pe.face("sol")}<div><b class="sol-name">Sol</b>${words(it)}</div></section>` : ""; };
const side = X => { const it = now(X); return it ? `<div class="sol-say sol-side${it.k === "hit" ? ` ${it.id}` : ""}">${words(it)}</div>` : hi(X); };
function bind(X, el, redraw) { $$("[data-sol]", el).forEach(b => b.onclick = () => { const it = now(X); if (!it || it.r) return; load(); const i = +b.dataset.sol; it.a = i; it.r = Sol.answer(S, it, i, Sol.dayOf(new Date()), vars(X)); save(); redraw(); say(it.r); V.say(it.r); }); }
// in the panel of the coach
const title = X => absent(X) || !met() ? "Coach" : `<a class="sol-head" href="#sol">${Pe.face("sol")}<span>Sol <small>your coach</small></span></a>`;
function hi(X) { if (silent(X) || !S.said.hello || !X.sol || X.sol.n || X.g.length || OWN.includes(X.kind)) return ""; const d = new Date(); if (!X.sol.hi) { X.sol.hi = Sol.hello({ hour: d.getHours(), week: d.getDay() }); V.say(X.sol.hi, .9); } return X.sol.hi ? `<p class="sol-hi">${esc(X.sol.hi)}${V.ear(X.sol.hi)}</p>` : ""; }
// at the end of a table: whether you kept what you had agreed on. Looking at the report twice does not count twice
function bye(X) {
  const x = X.sol; if (!x || !x.n || silent(X)) return ""; if (!x.bye || x.bye.n !== x.n) { load(); const T = X.T, first = !x.bye, lost = S.lost; x.bye = { n: x.n, t: Sol.goodbye(S, { day: Sol.dayOf(new Date()), n: x.n, win: T.seats[me].place === 1, out: !!T.seats[me].place && T.seats[me].place > 1, net: X.net }) }; if (!first) S.lost = lost; save(); V.say(x.bye.t, .6); }
  return `<section class="sol-say sol-bye" aria-label="Sol">${Pe.face("sol")}<div><b class="sol-name">Sol</b><p>${esc(x.bye.t)}${V.ear(x.bye.t)}</p></div></section>`;
}

/* ---------- the page of Sol ---------- */
const MUCH = [[2, "Often"], [1, "Now and then"], [0, "Not at all"]];
function page() {
  const { view, room, light } = pg(); load(); light("#0d4a45", "#5a2a14"); const told = Sol.told(S), all = K.stories.length, here = met(), who = here ? "Sol" : "your coach", day = Sol.dayOf(new Date()), p = Sol.pact(S, day), chip = K.talks.filter(t => t.arc), had = chip.filter(t => S.said[t.id]), talks = K.talks.filter(t => S.said[t.id] && !t.arc && t.id !== "hello").sort((a, b) => S.said[a.id][1] < S.said[b.id][1] ? 1 : -1), v = { S, share: S.n ? Math.round(S.f / S.n * 100) : 0, a: "Somebody", b: "Somebody", away: "A few", row: "40", closed: "One habit less", n: S.n };
  const said = t => { const [i, d] = S.said[t.id], o = t.o[i] || t.o[0]; return `<details class="sol-talk"><summary><b>${esc(t.n)}</b><small>${esc(Sol.fill(o[0], v))} <i>${dayName(d)}</i></small></summary><p>${esc(Sol.fill(t.t, v))}${V.ear(Sol.fill(t.t, v))}</p><p class="sol-you">${esc(Sol.fill(o[0], v))}</p><p>${esc(Sol.fill(o[1], v))}${V.ear(Sol.fill(o[1], v))}</p></details>`; };
  const place = k => { const [name, about] = K.places[k], L = K.stories.filter(s => s.at === k), T = L.filter(s => S.told[s.id]); return `<section class="st-glass st-panel sol-place${T.length ? "" : " shut"}"><h2>${T.length ? esc(name) : "Somewhere else"} <small>${T.length} of ${L.length}</small></h2><p class="note">${T.length ? esc(about) : "Sol has not told you about this place yet."}</p>${T.map(s => `<details class="sol-talk"><summary><b>${esc(s.n)}</b><small><i>${dayName(S.told[s.id])}</i></small></summary><p>${esc(Sol.fill(s.t, { n: "So many", who: "Somebody", has: "has" }))}${V.ear(s.t)}</p></details>`).join("")}</section>`; };
  view.innerHTML = room(`${window.Plan.chips("sol")}<section class="sol-top"><div class="sol-face">${Pe.face("sol")}</div><div class="sol-who"><span class="st-label">${here ? "Your coach" : "Somebody behind your chair"}</span><h1>${here ? "Sol" : "Your coach"}</h1><p>${here ? `Dealt cards for 30 years, in places that are not there any more. Now Sol stands behind your chair and says what a dealer never may.` : "You have not met yet. Play a few hands at a table, and somebody will introduce themselves."}</p>${here ? `<div class="sol-nums"><div><b>${S.n.toLocaleString("en-US")}</b><small>${noun(S.n, "hand")} together</small></div><div><b>${told}<i>/${all}</i></b><small>memories told</small></div>${S.kept ? `<div><b>${S.kept}</b><small>${noun(S.kept, "promise")} kept</small></div>` : ""}</div>` : '<div class="st-actions"><a class="st-btn primary" href="#play">To the tables</a></div>'}</div></section>
    ${window.SolGame ? window.SolGame.card(S) : ""}
    ${p ? `<section class="st-glass st-panel sol-pact"><h2>What you two agreed on for today</h2><p class="sol-deal">${esc(H.BY[p.id].good)}</p><p class="note">${p.n ? `It has come up ${p.n === 1 ? "once" : plural(p.n, "time")} so far, and you got it right ${p.n - p.x === 1 ? "once" : plural(p.n - p.x, "time")}.` : "It has not come up yet."} <a href="#habit-${p.id}">The habit in your file</a></p></section>` : ""}
    ${had.length ? `<section class="st-glass st-panel"><h2>The chip <small>${had.length} of ${chip.length}</small></h2><ol class="sol-chip">${chip.map(t => `<li class="${S.said[t.id] ? "on" : ""}"><span aria-hidden="true">5</span>${S.said[t.id] ? said(t) : ""}</li>`).join("")}</ol></section>` : ""}
    ${here ? `<div class="sol-places">${Object.keys(K.places).sort((a, b) => K.stories.filter(s => s.at === b && S.told[s.id]).length - K.stories.filter(s => s.at === a && S.told[s.id]).length).map(place).join("")}</div>` : ""}
    ${talks.length ? `<section class="st-glass st-panel"><h2>What you have talked about</h2>${talks.map(said).join("")}</section>` : ""}
    <section class="st-glass st-panel"><h2>How much ${who} talks</h2><p class="note">Between 2 hands, never while you are thinking. You do not have to answer. ${here ? "What Sol says" : "What the coach says"} about your moves has its own switch at the table.</p><div class="st-chips wrap" role="group" aria-label="How much ${who} talks">${MUCH.map(([k, t]) => `<button type="button" data-much="${k}" aria-pressed="${S.much === k}">${t}</button>`).join("")}</div>${window.Feel.talks() ? window.Feel.row("voice", "Sol's voice") : ""}${here ? `<p class="note">Sol remembers all this on this device and in your progress code.</p>` : ""}</section>`, "page-room sol-room");
  $$("[data-much]", view).forEach(b => b.onclick = () => { load(); S.much = +b.dataset.much; save(); $$("[data-much]", view).forEach(x => x.setAttribute("aria-pressed", String(x === b))); }); if (window.SolGame) window.SolGame.bind(view, S);
  if (V.here() && !V.book) V.load().then(b => { if (b && location.hash === "#sol") page(); }); // the page was there before the list of what can be heard
}
// the way in from the page You
const card = () => { load(); const n = Sol.told(S); return `<a class="courserow wide sol-card" href="#sol"><span class="sol-thumb">${Pe.face("sol")}</span><span class="cr-text"><b>${met() ? "Sol, your coach" : "Your coach"}</b><small>${met() ? `${plural(S.n, "hand")} together, ${n} of ${K.stories.length} memories told.` : "Somebody has been standing behind your chair the whole time."}</small></span></a>`; };
pages.push({ re: /^sol$/, tab: "you", run: page });
label();
window.Mentor = { named, ask, tab, head, dayName, past, deal, after, holds, line, html, side, bind, title, bye, card, silent, MUCH, get much() { return S.much; }, set much(x) { load(); S.much = +x; save(); }, get state() { return load(); }, set state(x) { S = Sol.tidy(x); save(); label(); }, take(x) { load(); S = Sol.merge(S, x); save(); label(); }, forget() { S = Sol.tidy(null); save(); label(); } };
})();
