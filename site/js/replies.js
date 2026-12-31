/* The other charts: what to do after a raise, after an all-in, and as the first one in with few chips. By your seat, the seat of the other one, the kind of person that is, and the chips.
   None of it is written down anywhere. The coach answers for each of the 169 hands (coach.js, advise), so a chart always says what the coach says at a table.
   Here: the situations, their charts, which hands are at the edge, how well you know each chart, and the page #replies with its 10 decisions.
   A chart is known by "yours<theirs" after a raise, "yours!theirs" after an all-in and "yours!" for the first one in. The answers are kept in store.js (cells). */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, P = node ? require("./poker.js") : root.Poker, Tb = node ? require("./table.js") : root.Table, B = node ? require("./bots.js") : root.Bots, Co = node ? require("./coach.js") : root.Coach;
const SEATS = ["UTG", "HJ", "CO", "BTN", "SB", "BB"], BB = 100, WORD = { UTG: "Bruno", HJ: "Elif", CO: "Finn", BTN: "Greta", SB: "Hugo", BB: "Ines" };
// the kinds of people: how the button calls them, a name for the one in the example, and what one of them does and what all of them do. new: you have never seen them
const KINDS = { new: ["Somebody new", "Rosa", "is new here, so you do not know how good that raise is", "are new here, so you do not know them"], station: [B.STYLES.station.plain, "Carla", "calls a lot and seldom raises", "call a lot"], rock: [B.STYLES.rock.plain, "Nils", "plays few hands", "play few hands"], lag: [B.STYLES.lag.plain, "Viktor", "bets and raises a lot", "bet and raise a lot"], tag: [B.STYLES.tag.plain, "Tara", "raises only good hands", "pick good hands and bet them"], mind: ["Thinker", "Ada", "thinks about what you can have", "think about what you can have"] };
// what has happened before you: in: nobody is in yet, raise: one raise to 2.5 big blinds, jam: one all-in. The chips are what everybody has, in big blinds
const MODES = { raise: { t: "One raise", st: [100, 50, 25, 15] }, jam: { t: "One all-in", st: [12, 10, 8, 6, 4] }, in: { t: "Nobody is in", st: [12, 10, 8, 6, 4] } };
const before = me => SEATS.slice(0, SEATS.indexOf(me)), FAMILIES = [...["raise", "jam"].flatMap(m => SEATS.slice(1).flatMap(me => before(me).map(by => ({ m, me, by })))), ...SEATS.slice(0, 5).map(me => ({ m: "in", me, by: "" }))];
const family = s => s.me + (s.m === "raise" ? "<" : "!") + (s.by || ""), keyOf = s => `${family(s)}.${s.kind}.${s.st}`, handOf = code => [code[0] + "s", code[1] + (code[2] === "s" ? "s" : "h")];

// the table at that moment, with your two cards. Everybody whom the situation does not name is somebody new
function table(s, cards) {
  const T = Tb.create({ kind: "cash", stack: s.st * BB, bb: BB, sb: BB / 2, seed: 5, btn: 2, seats: SEATS.map(p => { const on = s.m === "in" ? SEATS.indexOf(p) > SEATS.indexOf(s.me) : p === s.by; return { name: p === s.me ? "You" : on && s.m !== "in" ? KINDS[s.kind][1] : WORD[p], style: on && s.kind !== "new" ? s.kind === "mind" ? "tag" : s.kind : "", you: p === s.me }; }) });
  Tb.deal(T); const at = p => T.seats.findIndex(x => x.pos === p), me = at(s.me); if (s.kind === "mind") T.seats.forEach(x => { if (s.m === "in" ? SEATS.indexOf(x.pos) > SEATS.indexOf(s.me) : x.pos === s.by) x.mind = 1; }); let n = 0;
  while (T.turn !== me && n++ < 9) { if (T.seats[T.turn].pos === s.by) Tb.act(T, "raise", s.m === "jam" ? Tb.legal(T).max : 2.5 * BB); else Tb.act(T, "fold"); }
  if (cards) T.seats[me].cards = cards.slice(); return { T, me };
}
// what the coach says there with these two cards. a: the moves that are right, r c f in that order
const MOVE = { r: "raise", c: "call", f: "fold" };
function answer(s, cards, T0) {
  const { T, me } = T0 || table(s), had = T.seats[me].cards; T.seats[me].cards = cards; const o = Co.advise(T, me, true); T.seats[me].cards = had;
  return { a: ["r", "c", "f"].filter(k => o[MOVE[k]] && o[MOVE[k]].grade === "best").join("") || o.best.a[0], first: o.best.a === "raise" ? "r" : o.best.a === "call" ? "c" : "f", all: o.target >= Tb.legal(T).max, o, L: Tb.legal(T) };
}
// all 169 hands of a situation, worked out once
const DONE = new Map();
function chart(s) {
  const k = keyOf(s); if (DONE.has(k)) return DONE.get(k); const T0 = table(s), H = {}; let r = 0, c = 0, f = 0; B.CODES.forEach(code => { const x = answer(s, handOf(code), T0), n = P.comboCount(code); H[code] = { a: x.a, first: x.first, price: x.o.price || null }; for (const y of x.a) if (y === "r") r += n / x.a.length; else if (y === "c") c += n / x.a.length; else f += n / x.a.length; });
  const v = { H, share: { r: r / 1326, c: c / 1326, f: f / 1326 }, all: s.m !== "raise" || s.st <= 15 }; DONE.set(k, v); return v;
}
// a hand is at the edge when a neighbor is played in another way: the next pair up or down, one kicker higher or lower, or both cards one step up or down
const R = P.R13, near = (i, j) => (i === j ? [[i - 1, j - 1], [i + 1, j + 1]] : [[i, j - 1], [i, j + 1], [i - 1, j - 1], [i + 1, j + 1]]).filter(([a, b]) => a >= 0 && b < 13 && (i === j ? a === b : a < b)), EDGE = new Map();
function edge(s) {
  const k = keyOf(s); if (EDGE.has(k)) return EDGE.get(k); const { H } = chart(s), out = []; for (let i = 0; i < 13; i++) for (let j = i; j < 13; j++) for (const x of i === j ? [""] : ["s", "o"]) { const c = R[i] + R[j] + x; if (near(i, j).some(([a, b]) => H[R[a] + R[b] + x].a !== H[c].a)) out.push(c); } EDGE.set(k, out); return out;
}
// the hands that are played in another way than against somebody new, by what is right now
function shifts(s) { const A = chart(s).H, N = chart({ ...s, kind: "new" }).H, out = { r: [], c: [], f: [] }; if (s.kind !== "new") B.CODES.forEach(c => { if (A[c].first !== N[c].first) out[A[c].first].push(c); }); return out; }
// what has happened, in words
function story(s) {
  const [, name, one, all] = KINDS[s.kind], k = SEATS.length - 1 - SEATS.indexOf(s.me); if (s.m === "in") return `The blinds are 50 and 100, everybody has ${s.st} big blinds, and everybody before you has folded. You are ${P.AT[s.me]}. ${k === 1 ? "The big blind is the only one behind you. People there" : `The ${["", "", "two", "three", "four", "five"][k]} people behind you`} ${all}.`;
  return `${name} sits ${P.AT[s.by]} and ${s.m === "jam" ? `goes all-in with ${s.st} big blinds` : "raises to 2.5 big blinds"}. ${name} ${s.kind === "new" && s.m === "jam" ? one.replace("that raise", "that all-in") : one}. You are ${P.AT[s.me]}. The blinds are 50 and 100, and everybody ${s.m === "jam" ? "has the same chips" : `has ${s.st} big blinds`}.`;
}
const Replies = { SEATS, KINDS, MODES, FAMILIES, family, keyOf, handOf, table, answer, chart, edge, shifts, story };
if (node) { module.exports = Replies; return; }

/* ---------- how well you know them ---------- */
const St = root.Store, UI = root.UI, { $, $$, md, esc, num, plural, capital, felt, gradePill, nameAnswers, toQuestion, toReasons, beside } = UI, pages = root.PAGES = root.PAGES || [], pg = () => root.Page, NEED = 6, LEVEL = ["Not met yet", "Missed last time", "On the way", "Solid"];
// the record of a chart: [asked, right, right in a row, day]. 6 right answers in a row make it solid, a mistake sets it back
const rec = F => St.s.cells[family(F)], level = F => { const c = rec(F); return !c || !c[0] ? 0 : !c[2] ? 1 : c[2] >= NEED ? 3 : 2; };
const count = m => { const L = m ? FAMILIES.filter(F => F.m === m) : FAMILIES; return { all: L.length, solid: L.filter(F => level(F) === 3).length, met: L.filter(F => level(F)).length }; };
const any = (a, r) => a[Math.floor((r || Math.random)() * a.length)], draw = (L, w, r) => { let x = (r || Math.random)() * L.reduce((a, y) => a + w(y), 0); return L.find(y => (x -= w(y)) < 0) || L[L.length - 1]; };
// a situation for a mixed round: charts that went wrong come first, solid ones seldom. The kind of person and the chips are drawn
const mixed = () => { const F = draw(FAMILIES, y => [4, 7, 3, .4][level(y)]); return { ...F, kind: any(Object.keys(KINDS)), st: any(MODES[F.m].st) }; };
// a hand for it: mostly from the edge, and now and then any hand that is not clearly bad, so that the answer is not always close
function hand(s, was) { const E = edge(s).filter(c => !was.has(c)), pool = E.length > 3 && Math.random() < .8 ? E : B.CODES.filter(c => B.TOP[c] < .45 && !was.has(c)); return any(pool); }

/* ---------- the page ---------- */
let now = { m: "raise", me: "BB", by: "BTN", kind: "new", st: 100 }, on = "", box = null;
const label = (s, k, x) => k === "f" ? "Fold" : k === "c" ? s.m === "in" ? "Call 1 big blind" : `Call ${num(Math.round(x.L.call / BB * 10) / 10)} big blinds` : x.all || s.m !== "raise" ? "Go all-in" : `Raise to ${num(Math.round(x.o.target / BB * 10) / 10)} big blinds`, DO = { r: "raise", c: "call", f: "fold" };
const tell = (s, a) => a.split("").map(k => k === "r" && (s.m === "in" || s.m === "raise" && s.st <= 15) ? "all-in" : DO[k]).join(" or ");
function page() {
  const { view, room, light, chosen } = pg(), n = count(); light("#1f4fbf", "#0e6b45");
  view.innerHTML = room(`${root.Plan.chips("my-charts")}<header class="page-head"><h1>After a raise</h1><p>The first charts say what to raise when nobody is in yet. These say what to do when somebody is, and they change with the seat, the person and the chips. The coach works each of them out, so they are what the coach tells you at a table.</p></header>${pg().before("pre-facing-a-raise")}
    <section class="ans-main"><div class="st-glass st-panel ans-pick"><h2>What has happened?</h2><div class="st-chips wrap ans-three" role="group" aria-label="What has happened">${Object.entries(MODES).map(([k, m]) => `<button type="button" data-m="${k}">${m.t}</button>`).join("")}</div><div class="ans-seats"></div><h3 id="ans-who"></h3><div class="st-chips wrap ans-two" role="group" aria-labelledby="ans-who">${Object.entries(KINDS).map(([k, x]) => `<button type="button" data-kind="${k}">${esc(x[0])}</button>`).join("")}</div><h3>Chips in big blinds</h3><div class="st-chips wrap ans-st" role="group" aria-label="Chips in big blinds"></div><div class="st-actions"><button type="button" class="st-btn primary" data-go="this">Play 10 like this</button><button type="button" class="st-btn glass" data-go="mixed" aria-label="Play 10 mixed ones">10 mixed</button></div><p class="note ans-sum"></p></div>
    <div class="st-glass st-panel widget ans-chart"><h2>Your two cards <small>tap a hand to see why</small></h2><p class="note ans-story"></p><div class="chart" role="group" aria-label="Starting hands"></div><div class="legend"></div><div class="ans-shift"></div></div>
    <div class="st-glass st-panel ans-note" id="ans-note" aria-live="polite"></div></section>`, "page-room"); box = $(".ans-main", view); chosen();
  $$("[data-m]", box).forEach(b => b.onclick = () => { const m = b.dataset.m; now = { ...now, m, by: m === "in" ? "" : now.by || before(now.me).slice(-1)[0] || "BTN", me: m === "in" && now.me === "BB" ? "SB" : m !== "in" && now.me === "UTG" ? "BB" : now.me, st: MODES[m].st.includes(now.st) ? now.st : m === "raise" ? 100 : 10 }; if (now.m !== "in" && !before(now.me).includes(now.by)) now.by = before(now.me).slice(-1)[0]; show(); });
  $$("[data-kind]", box).forEach(b => b.onclick = () => { now = { ...now, kind: b.dataset.kind }; show(); }); $$("[data-go]", box).forEach(b => b.onclick = () => begin(b.dataset.go)); show();
}
// the seats as a small table that is the choice and your progress at the same time
function seats() {
  const cell = F => { const lv = level(F), c = rec(F), me = F.me === now.me && F.by === now.by; return `<button type="button" class="lv${lv}" data-me="${F.me}" data-by="${F.by}" aria-pressed="${me}" aria-label="You ${P.AT[F.me]}${F.by ? `, the other one ${P.AT[F.by]}` : ""}: ${LEVEL[lv].toLowerCase()}">${lv === 3 ? "\u2713" : lv ? `${c[2]}/${NEED}` : "\u00b7"}</button>`; };
  if (now.m === "in") return `<div class="ans-row"><span class="st-label">You are</span>${SEATS.slice(0, 5).map(p => `<span class="ans-one"><small>${p}</small>${cell({ m: "in", me: p, by: "" })}</span>`).join("")}</div>`;
  return `<table class="ans-grid"><thead><tr><th scope="col"><span>You</span></th>${SEATS.slice(0, 5).map(p => `<th scope="col">${p}</th>`).join("")}</tr></thead><tbody>${SEATS.slice(1).map(me => `<tr><th scope="row">${me}</th>${SEATS.slice(0, 5).map(by => `<td>${before(me).includes(by) ? cell({ m: now.m, me, by }) : ""}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}
function show() {
  const c = chart(now), n = count(now.m), all = count(), sh = shifts(now), press = (k, v) => $$(`[data-${k}]`, box).forEach(b => b.setAttribute("aria-pressed", String(b.dataset[k] === String(v))));
  $(".ans-seats", box).innerHTML = `${now.m === "in" ? "" : `<p class="st-label ans-top">${now.m === "jam" ? "The all-in comes from" : "The raise comes from"}</p>`}${seats()}`; $("#ans-who", box).textContent = now.m === "in" ? "Who sits behind you?" : now.m === "jam" ? "Who goes all-in?" : "Who raises?";
  $(".ans-st", box).innerHTML = MODES[now.m].st.map(x => `<button type="button" data-st="${x}">${x}</button>`).join(""); press("m", now.m); press("kind", now.kind); press("st", now.st);
  $$("[data-me]", box).forEach(b => b.onclick = () => { now = { ...now, me: b.dataset.me, by: b.dataset.by }; show(); const x = $(`[data-me="${now.me}"][data-by="${now.by}"]`, box); if (x) x.focus({ preventScroll: true }); }); $$("[data-st]", box).forEach(b => b.onclick = () => { now = { ...now, st: +b.dataset.st }; show(); const x = $(`[data-st="${now.st}"]`, box); if (x) x.focus({ preventScroll: true }); });
  $(".ans-sum", box).innerHTML = md(`**${all.solid} of ${all.all} charts are solid**, ${n.solid} of ${n.all} here. ${NEED} right answers in a row make one solid, with any person and any chips.${now.m === "in" ? " With more chips you raise and do not go all-in: those are the [first charts](#my-charts)." : ""}`); $(".ans-story", box).textContent = story(now);
  let h = ""; for (let i = 0; i < 13; i++) for (let j = 0; j < 13; j++) { const x = i === j ? R[i] + R[j] : i < j ? R[i] + R[j] + "s" : R[j] + R[i] + "o", a = c.H[x].a; h += `<button type="button" data-h="${x}" class="ans-${a}" aria-pressed="${x === on}" aria-label="${x}: ${tell(now, a)}">${x}</button>`; } $(".chart", box).innerHTML = h;
  const part = x => x > 0 && x < .005 ? "under 1%" : Math.round(x * 100) + "%", big = now.m === "in" || c.all && now.m === "raise"; $(".legend", box).innerHTML = [["r", big ? "All-in" : "Raise"], ["c", "Call"], ["f", "Fold"]].filter(([k]) => c.share[k] > 0).map(([k, t]) => `<span><i class="ans-${k}"></i>${t} ${part(c.share[k])}</span>`).join("") + (Object.values(c.H).some(x => x.a.length > 1) ? '<span><i class="ans-rc"></i>2 colors: both are good</span>' : "");
  const list = L => { const top = L.slice().sort((x, y) => B.TOP[x] - B.TOP[y]); return top.slice(0, 9).join(", ") + (top.length > 9 ? ` and ${top.length - 9} more` : ""); }, lines = [["r", big ? "Now all-in" : "Now a raise"], ["c", "Now a call"], ["f", "Now a fold"]].filter(([k]) => sh[k].length);
  $(".ans-shift", box).innerHTML = now.kind === "new" ? "" : `<h3>What changes with ${now.m === "in" ? "people like that" : esc(KINDS[now.kind][1])}?</h3>${lines.length ? `<ul>${lines.map(([k, t]) => `<li><i class="ans-${k}"></i><span><b>${t}:</b> ${list(sh[k])}</span></li>`).join("")}</ul>` : '<p class="note">Nothing. You play this one as you would against somebody new.</p>'}`;
  $$(".chart button", box).forEach(b => b.onclick = () => { on = b.dataset.h; $$(".chart button", box).forEach(x => x.setAttribute("aria-pressed", String(x === b))); note(b); }); note();
}
// the same hand against the other kinds of people, and with other chips
function around(s, code) {
  const row = (t, L) => `<div class="ans-same"><h3>${t}</h3><ul>${L.map(([w, x, me]) => `<li class="${me ? "on" : ""}"><span>${esc(w)}</span><b class="ans-${x.a}">${capital(tell(x.s, x.a))}</b></li>`).join("")}</ul></div>`, at = q => ({ s: q, a: answer(q, handOf(code)).a });
  return `<div class="ans-around">${row(s.m === "in" ? "With others behind you" : "Against others", Object.keys(KINDS).map(k => [KINDS[k][0], at({ ...s, kind: k }), k === s.kind]))}${row("With other chips", MODES[s.m].st.map(x => [`${x} big blinds`, at({ ...s, st: x }), x === s.st]))}</div>`;
}
const worth = v => v == null || Math.abs(v) < .05 ? "" : `${v > 0 ? "+" : "\u2212"}${num(Math.round(Math.abs(v) * 10) / 10)}`;
function rows(s, x, mine) {
  const L = ["r", "c", "f"].filter(k => x.o[MOVE[k]] && (k !== "r" || x.L.raise) && !(k === "c" && s.m === "in")), pr = x.o.price || {}, order = mine ? L.slice().sort((a, b) => (b === mine) - (a === mine)) : L.slice().sort((a, b) => (b === x.first) - (a === x.first));
  return `<div class="feedback verdicts">${order.map(k => { const v = worth(pr[MOVE[k]]); return `<div class="${k === mine ? "yours" : ""}">${gradePill(x.o[MOVE[k]].grade)}<p><b>${label(s, k, x)}${k === mine ? " (your choice)" : ""}.</b> ${md(x.o[MOVE[k]].why)}${v && k !== "f" ? ` <span class="ans-worth">${v} big blinds against a fold</span>` : ""}</p></div>`; }).join("")}</div>`;
}
function note(at) {
  const el = $("#ans-note", box); if (!on) { el.innerHTML = "<h2>Why?</h2><p>Tap a hand in the chart. Here you read what the coach says about each move, what it is worth, and what the same hand is with other people and with other chips.</p>"; return; }
  const x = answer(now, handOf(on)); el.innerHTML = `<h2>${esc(capital(P.codeWords(on)))} <small>${on}</small></h2>${rows(now, x)}${around(now, on)}`; if (at) beside(el, at, `${on}: ${tell(now, x.a)}`, x.o[MOVE[x.first]].why);
}

/* ---------- 10 decisions ---------- */
// here: on the page of the charts, in their place. On the page of a drill the round has the page for itself
function begin(what) {
  const { view } = pg(), main = $(".ans-main", view); main.outerHTML = '<div id="drill"></div>'; const el = $("#drill", view); el.closest(".st-room").classList.add("narrow"); play(el, what, true); scrollTo({ top: 0 });
}
function play(el, what, here) {
  const was = new Set(), from = count().solid, fix = { ...now }, items = Array.from({ length: 10 }, () => (at, o) => { const s = what === "this" ? fix : mixed(), code = hand(s, was); was.add(code); ask(at, s, root.Drills.handFor(code, Math.random), o); });
  root.Drills.round(el, "After a raise", items, m => { const n = count(), up = n.solid - from, p = m.reduce((a, b) => a + b, 0); root.Drills.result(el, { kicker: "Round over", score: num(p), sub: `out of ${m.length}`, line: `${up > 0 ? `**${up} more ${up === 1 ? "chart is" : "charts are"} solid now.** ` : ""}${n.solid} of the ${n.all} charts are solid.`, actions: [["Another round", () => play(el, what, here)], ["The charts", () => { if (here) page(); else location.hash = "replies"; }]] }); });
}
const card = () => { const n = count(); return `<a class="courserow wide" href="#replies"><span class="cr-text"><b>After a raise</b><small>${n.met ? `${n.solid} of ${n.all} charts are solid.` : "What to do when somebody raises or goes all-in, and with few chips. By seat, by person and by chips."}</small></span><span class="st-btn glass small">Open</span></a>`; };
function ask(el, s, cards, o) {
  const x = answer(s, cards), L = ["f", "c", "r"].filter(k => x.o[MOVE[k]] && (k !== "r" || x.L.raise) && !(k === "c" && s.m === "in")), code = P.codeOf(cards);
  el.classList.add("st-glass", "st-panel", "drill", "ans-ask"); el.innerHTML = `<div class="art"><div class="seatstrip">${SEATS.map(p => `<span class="${p === s.me ? "me" : p === s.by ? "by" : ""}">${p}</span>`).join("")}</div>${felt({ hero: cards, fresh: true, made: `<b>${esc(capital(P.codeWords(code)))}</b>` })}</div><p class="q">${esc(story(s))} What do you do?</p><div class="opts ${L.length === 3 ? "trio" : "two"}">${L.map(k => `<button type="button" class="st-btn glass" data-i="${k}">${label(s, k, x)}</button>`).join("")}</div><div class="after" aria-live="polite"></div>`; nameAnswers(el);
  $$("[data-i]", el).forEach(b => b.onclick = () => {
    const k = b.dataset.i, g = x.o[MOVE[k]].grade, F = FAMILIES.find(y => family(y) === family(s)); $$("[data-i]", el).forEach(y => { const gg = x.o[MOVE[y.dataset.i]].grade; y.disabled = true; y.classList.add(gg === "best" ? "right" : y === b ? gg === "ok" ? "fine" : "wrong" : "rest"); });
    if (g !== "ok") St.square(family(F), g === "best"); St.answer("replies", g === "best", g === "best" ? 5 : g === "ok" ? 2 : 0); const lv = level(F), c = rec(F);
    const beside = matchMedia("(min-width:1200px)").matches, same = around(s, code); if (beside) $(".art", el).insertAdjacentHTML("beforeend", same); // on a big screen there is room below the cards
    $(".after", el).innerHTML = `${rows(s, x, k)}${beside ? "" : same}<p class="note">${lv === 3 ? "This chart is solid now." : c && c[2] ? `${plural(NEED - c[2], "more right answer")}${NEED - c[2] > 1 ? " in a row" : ""}, and this chart is solid.` : "This chart comes back soon."}</p><div class="st-actions"><button type="button" class="st-btn primary" data-next>${o.nextLabel || "Next"}</button></div>`;
    o.done(g === "best" ? 1 : g === "ok" ? .5 : 0); const n = $("[data-next]", el); n.onclick = o.next; n.focus({ preventScroll: true }); toReasons(el);
  });
}
pages.push({ re: /^replies$/, tab: "you", run: page });
Object.assign(Replies, { level, count, play, card, NEED }); root.Replies = Replies;
})(typeof self !== "undefined" ? self : this);
