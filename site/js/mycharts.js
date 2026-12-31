/* Your charts: the 200 hands at the edge of the five opening charts, where raise turns into fold. They fill in as you answer them right:
   in the drill, in the sprint, and when everybody folds to you at a table. The answers are kept in store.js (cells).
   Here: which hands are at the edge, how well one is known, which ones a drill should ask, and the page. */
(function () {
"use strict";
const P = window.Poker, St = window.Store, { $, $$, md, esc, plural, meter, beside } = window.UI, pages = window.PAGES = window.PAGES || [], pg = () => window.Page;
const SEATS = ["UTG", "HJ", "CO", "BTN", "SB"], R = P.R13, FROM = { UTG: "pre-early-seats", HJ: "pre-early-seats", CO: "pre-late-seats", BTN: "pre-late-seats", SB: "pre-late-seats" };
// a hand is at the edge when a neighbor is played the other way: the next pair up or down, one kicker higher or lower, or both cards one step up or down
const nameOf = (i, j, s) => R[i] + R[j] + s, HANDS = []; for (let i = 0; i < 13; i++) for (let j = i; j < 13; j++) for (const s of i === j ? [""] : ["s", "o"]) HANDS.push([i, j, s]);
const near = (i, j) => (i === j ? [[i - 1, j - 1], [i + 1, j + 1]] : [[i, j - 1], [i, j + 1], [i - 1, j - 1], [i + 1, j + 1]]).filter(([a, b]) => a >= 0 && b < 13 && (i === j ? a === b : a < b));
const EDGE = SEATS.flatMap(pos => HANDS.filter(([i, j, s]) => near(i, j).some(([a, b]) => P.RFI[pos].has(nameOf(a, b, s)) !== P.RFI[pos].has(nameOf(i, j, s)))).map(([i, j, s]) => { const code = nameOf(i, j, s); return { key: `${pos}-${code}`, pos, code, yes: P.RFI[pos].has(code), x: s === "o" ? i : j, y: s === "o" ? j : i }; }));
const byKey = Object.fromEntries(EDGE.map(q => [q.key, q])), LEVEL = ["Not met yet", "Missed last time", "Halfway", "Solid"], NEED = 2;
// how well a hand is known, from its record [asked, right, right in a row, day]: 0 not met, 1 missed last time, 2 halfway, 3 solid (two right in a row)
const cell = k => St.s.cells[k], level = k => { const c = cell(k); return !c || !c[0] ? 0 : !c[2] ? 1 : c[2] >= NEED ? 3 : 2; };
function count(pos) { const L = pos ? EDGE.filter(q => q.pos === pos) : EDGE, n = [0, 0, 0, 0]; L.forEach(q => n[level(q.key)]++); return { all: L.length, met: L.length - n[0], missed: n[1], half: n[2], solid: n[3] }; }
// hands for a round of practice: first the ones that went wrong, then the ones that are halfway, then new ones from the seats that were taught. A solid one comes back after three weeks
function pick(n, r) {
  r = r || Math.random; const today = St.dayNo(), knows = pg() ? pg().knows : () => true, weight = q => { const c = cell(q.key); return [knows(FROM[q.pos]) ? 1 : .05, 25, 8, c && today - c[3] > 20 ? 1.5 : .15][level(q.key)]; };
  // each hand draws a lot, and a heavy one draws better on average
  return EDGE.map(q => [Math.pow(r(), 1 / weight(q)), q.key]).sort((a, b) => b[0] - a[0]).slice(0, n).map(x => x[1]);
}
// a decision at a real table: everybody has folded to you before the flop, nobody helped. A call from the small blind is not counted, because it is allowed there
function played(T, me, a) {
  const s = T.seats[me], st = window.Table.story(T); if (T.kind !== "cash" || T.street || st.raises || st.limp.length || !SEATS.includes(s.pos) || a === "call" && s.pos === "SB" || a === "check") return;
  const q = byKey[`${s.pos}-${P.codeOf(s.cards)}`]; if (q) St.square(q.key, (a === "raise" || a === "bet") === q.yes);
}
// the five edges as a small picture, one chart next to the other
const mini = () => `<svg class="mc-mini" viewBox="0 0 219 39" aria-hidden="true">${SEATS.map((_, i) => `<rect class="whole" x="${i * 45}" width="39" height="39" rx="2.4"/>`).join("")}${EDGE.map(q => `<rect class="${q.yes ? "k1" : "k0"} lv${level(q.key)}" x="${SEATS.indexOf(q.pos) * 45 + q.x * 3 + .2}" y="${q.y * 3 + .2}" width="2.6" height="2.6" rx=".6"/>`).join("")}</svg>`;
const card = () => { const n = count(); return `<a class="courserow wide mc-card" href="#my-charts"><span class="cr-text"><b>Your charts</b><small>${n.met ? `${n.solid} of ${n.all} hands are solid${n.missed ? `, ${n.missed} went wrong last time` : ""}.` : `Raise or fold? The five opening charts fill in as you get it right.${pg().knows("pre-opening-raise") ? "" : " Best after course 3."}`}</small></span>${mini()}</a>`; };

let seat = "", on = "";
function page() {
  const { view, room, light, chosen } = pg(), n = count(); light("#0e6b45", "#1f4fbf"); if (!seat) seat = SEATS.find(s => { const c = count(s); return c.solid < c.all; }) || "UTG";
  view.innerHTML = room(`${window.Plan.chips("my-charts")}<header class="page-head"><h1>Your charts</h1><p>Aces are easy. The money is lost at the edge, where raise turns into fold. Those are ${n.all} hands in five seats, and each one fills in when you get it right.</p></header>${pg().before("pre-opening-raise")}
    <section class="mc-top"><div class="st-glass st-panel mc-sum"><span class="st-outline net" aria-hidden="true">${n.solid}</span><div><b>${n.solid} of ${n.all} hands are solid</b><span class="pbar"><i style="width:${n.solid / n.all * 100}%"></i></span><small>${n.met ? [n.half ? `${n.half} halfway` : "", n.missed ? `${n.missed} missed last time` : "", n.all - n.met ? `${n.all - n.met} not met yet` : ""].filter(Boolean).join(", ") || "That is every edge of every chart." : "Play the drill or a few hands at a table, and the first ones light up."}</small></div><div class="st-actions"><a class="st-btn primary" href="#drill-preflop">Practice weak hands</a><a class="st-btn glass" href="#sprint">60-second sprint</a></div></div>
    <div class="st-glass st-panel"><h2>By seat</h2><div class="st-meters">${SEATS.map(s => { const c = count(s); return meter(P.POSNAME[s], c.solid / c.all, `${c.solid}/${c.all}`); }).join("")}</div><p class="note">Two right answers in a row make a hand solid. A miss sets it back. At the tables it counts when everybody before you has folded and you decided without a hint and without seeing their cards.</p></div></section>
    <section class="st-glass st-panel widget mychart"><h2>Everybody before you has folded <small>tap a hand to see why</small></h2><div class="w-body"><div class="st-chips" role="group" aria-label="Seat">${SEATS.map(s => `<button type="button" data-seat="${s}">${s}</button>`).join("")}</div><div class="chartwrap"><div class="chart" role="group" aria-label="Starting hands"></div><div class="chartside"><div class="legend"><span><i class="k1"></i>Raise</span><span><i class="k0 fo"></i>Fold</span><span class="share"></span></div><div class="legend mc-legend">${LEVEL.map((t, i) => `<span><i class="k1 lv${i}"></i>${t}</span>`).join("")}<span><i class="plain"></i>Too clear to ask</span></div><div class="feedback" id="mc-note" aria-live="polite"></div></div></div></div></section>
    ${window.Replies.card()}
    <p class="note explain">The charts of the lessons: six players, 100 big blinds, nobody has entered the pot yet. The full charts are in the <a href="#library-charts"><b>Library</b></a>.</p>`, "page-room"); chosen();
  $$("[data-seat]", view).forEach(b => b.onclick = () => { seat = b.dataset.seat; on = ""; draw(); }); draw();
}
function draw() {
  const { view } = pg(), el = $(".mychart", view), set = P.RFI[seat]; $$("[data-seat]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.seat === seat)));
  let h = ""; for (let i = 0; i < 13; i++) for (let j = 0; j < 13; j++) {
    const c = i === j ? R[i] + R[j] : i < j ? R[i] + R[j] + "s" : R[j] + R[i] + "o", q = byKey[`${seat}-${c}`], lv = q ? level(q.key) : -1, yes = set.has(c);
    h += `<button type="button" data-h="${c}" class="${yes ? "k1" : "k0"} ${q ? "lv" + lv : "plain"}" aria-pressed="${c === on}" aria-label="${c}: ${!q ? `${yes ? "raise" : "fold"}, too clear to ask` : lv ? `${yes ? "raise" : "fold"}, ${LEVEL[lv].toLowerCase()}` : LEVEL[0].toLowerCase()}">${c}</button>`;
  }
  $(".chart", el).innerHTML = h; const c = count(seat); $(".share", el).textContent = `${P.POSNAME[seat]}: ${c.solid} of ${c.all}`;
  $$(".chart button", el).forEach(b => b.onclick = () => { on = b.dataset.h; $$(".chart button", el).forEach(x => x.setAttribute("aria-pressed", String(x === b))); note(b); }); note();
}
const ago = d => { const n = St.dayNo() - d; return n < 1 ? "today" : n === 1 ? "yesterday" : `${n} days ago`; };
function note(at) {
  const box = $("#mc-note"); if (!on) { box.innerHTML = "<p>Tap a hand to see how it is played from this seat, and how often you got it right.</p>"; return; }
  const key = `${seat}-${on}`, q = byKey[key], c = cell(key), lv = level(key), yes = P.RFI[seat].has(on), why = window.Drills.openWhy(on, seat);
  const so = !q ? "This one is too clear to be asked." : c && c[0] ? `**${LEVEL[lv]}.** Asked ${plural(c[0], "time")}, right ${plural(c[1], "time")}, last ${ago(c[3])}.${lv < 3 ? ` ${plural(NEED - c[2], "more right answer")}${NEED - c[2] > 1 ? " in a row" : ""} to go.` : ""}` : "It has not come up yet.";
  box.innerHTML = `<p><span class="st-pill ${yes ? "good" : ""}">${yes ? "Raise" : "Fold"} from ${seat}</span></p><p>${md(why)}</p><p class="note">${md(so)}</p>`; if (at) beside(box, at, `${on}: ${yes ? "raise" : "fold"} from ${seat}`, `${why} ${so}`);
}
pages.push({ re: /^my-charts$/, tab: "you", run: page });
// answers from another device
St.on(what => { if (what === "sync" && pg() && pg().shown === "my-charts") pg().refresh(); });
window.MyCharts = { EDGE, SEATS, FROM, byKey, level, count, pick, played, card, mini, LEVEL };
})();
