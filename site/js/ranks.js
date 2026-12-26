/* The ten kinds of hand. One list for the first lesson, the Library and the panel that opens beside every page, and the exercises that go with it. */
(function () {
"use strict";
const P = window.Poker, { $, $$, esc, md, cards, hand, icon, say, capital, toQuestion, toReasons } = window.UI, { def, refocus } = window.Widgets;
// strongest first: name, what it takes, an example with the cards that make the hand in front, how many those are, how often it comes in seven cards
const HANDS = [
  ["Royal flush", "10 to ace, all in one suit", ["Ah", "Kh", "Qh", "Jh", "Th"], 5, "0.003%"],
  ["Straight flush", "Five in a row, one suit", ["9s", "8s", "7s", "6s", "5s"], 5, "0.028%"],
  ["Four of a kind", "Four of one rank", ["Qs", "Qh", "Qd", "Qc", "7d"], 4, "0.17%"],
  ["Full house", "Three of one rank, two of another", ["Js", "Jh", "Jd", "4c", "4h"], 5, "2.6%"],
  ["Flush", "Five of one suit", ["Kd", "Td", "8d", "5d", "2d"], 5, "3.0%"],
  ["Straight", "Five in a row, any suits", ["9c", "8d", "7h", "6s", "5c"], 5, "4.6%"],
  ["Three of a kind", "Three of one rank", ["7s", "7h", "7c", "Kd", "2s"], 3, "4.8%"],
  ["Two pair", "Two of one rank, two of another", ["As", "Ad", "8h", "8c", "Qs"], 4, "23.5%"],
  ["One pair", "Two of one rank", ["Ts", "Th", "Ac", "6d", "3s"], 2, "43.8%"],
  ["High card", "None of these. The highest card counts", ["Ah", "Jd", "8s", "5c", "3h"], 1, "17.4%"]
];
// the place of a hand in the list, from the engine's score: 0 is a royal flush, 9 is high card
const placeOf = s => s[0] === 8 ? s[1] === 14 ? 0 : 1 : 9 - s[0], place = L => placeOf(P.evaluate(L));
const low = s => s.toLowerCase(), a = i => i === 9 ? "nothing but a high card" : P.article(HANDS[i][0]);

/* ---------- five cards of any kind ---------- */
// the cards that make the hand first, high before low. In A 2 3 4 5 the ace comes last
function sorted(L) {
  const n = c => L.filter(x => x[0] === c[0]).length, s = P.evaluate(L), wheel = (s[0] === 4 || s[0] === 8) && s[1] === 5, v = c => wheel && c[0] === "A" ? 1 : P.rv(c);
  return L.slice().sort((x, y) => n(y) - n(x) || v(y) - v(x));
}
function deal(i, r) {
  r = r || Math.random; const pick = () => P.SUITS[Math.floor(r() * 4)], mix = x => P.shuffle([...x], r);
  for (;;) {
    const R = mix(P.RANKS), s = mix(P.SUITS), t = mix(P.SUITS), run = 3 + Math.floor(r() * 10), row = [0, 1, 2, 3, 4].map(k => P.RANKS[(run - k + 13) % 13]); // run: the highest card of a straight, from the 5 up
    const L = [() => [..."AKQJT"].map(x => x + s[0]), () => row.map(x => x + s[0]), () => [R[0] + "s", R[0] + "h", R[0] + "d", R[0] + "c", R[1] + pick()], () => [R[0] + s[0], R[0] + s[1], R[0] + s[2], R[1] + t[0], R[1] + t[1]], () => R.slice(0, 5).map(x => x + s[0]), () => row.map(x => x + pick()),
      () => [R[0] + s[0], R[0] + s[1], R[0] + s[2], R[1] + pick(), R[2] + pick()], () => [R[0] + s[0], R[0] + s[1], R[1] + t[0], R[1] + t[1], R[2] + pick()], () => [R[0] + s[0], R[0] + s[1], R[1] + pick(), R[2] + pick(), R[3] + pick()], () => R.slice(0, 5).map(x => x + pick())][i]();
    if (place(L) === i) return sorted(L);
  }
}

/* ---------- in words ---------- */
const NUM = ["", "", "Two", "Three", "Four"], one = v => v < 11 ? String(v) : low(P.RNAME[v]), many = c => { const v = P.rv(c); return v < 11 ? v + "s" : low(P.PLUR[v]); };
// what somebody sees in these five cards
function seen(L) {
  L = sorted(L); const i = place(L), suit = P.SUITNAME[L[0][1]], up = L.map(c => one(P.rv(c))).reverse(), row = `${up.slice(0, 4).join(", ")} and ${up[4]}`;
  return ["The highest five cards there are, all of them " + suit, `${row}, all of them ${suit}`, `All four ${many(L[0])}`, `Three ${many(L[0])} and two ${many(L[3])}`, `Five ${suit}`, `${row}: five in a row`, `Three ${many(L[0])}`, `Two ${many(L[0])} and two ${many(L[2])}`, `Two ${many(L[0])}`, `No two cards match, there are no five in a row and no five of one suit. All that counts is the ${one(P.rv(L[0]))}`][i].replace(/^./, c => c.toUpperCase());
}
const NEEDS = ["", "five in a row and all in one suit", "all four cards of one rank", "three cards of one rank and two of another", "five cards of one suit", "five ranks in a row", "three cards of one rank", "two different pairs", "two cards of one rank", ""];
const why = (L, chosen) => { const i = place(L); return `${seen(L)}. That is **${i === 9 ? "high card" : a(i)}**.${chosen != null && chosen !== i && NEEDS[chosen] ? ` ${capital(a(chosen))} needs ${NEEDS[chosen]}.` : ""}`; };
const beats = (x, y) => { const [up, down] = [x, y].map(k => P.article(HANDS[k][0])); return `${capital(up)} beats ${down}: it is number ${x + 1} on the list, and ${down} is number ${y + 1}.`; };

/* ---------- the list ---------- */
// the cards that make the hand stay bright, the ones that only fill it up to five go pale
const lit = (L, i, opts) => cards(L, { ...opts, hl: HANDS[i][3] < 5 ? L.slice(0, HANDS[i][3]) : null });
const inner = (i, L, o) => `<span class="rk-n">${i + 1}</span><span class="hand">${lit(L || HANDS[i][2], i, { fresh: !!L })}</span><span class="rk-t"><b>${HANDS[i][0]}</b><small>${HANDS[i][1]}</small>${o || ""}</span>`;
// one hand as a picture, by its name
const example = name => { const i = HANDS.findIndex(h => h[0] === name); return `<span class="hand rk-ex">${lit(HANDS[i][2], i)}</span>`; };
const spoken = i => `Number ${i + 1}: ${HANDS[i][0]}. ${HANDS[i][1]}.`;

def("ten-hands", "The ten hands", "The strongest first", el => {
  el.innerHTML = `<ol class="ranks big">${HANDS.map((h, i) => `<li data-say="${spoken(i)}"><button type="button" class="rk-row" data-k="${i}">${inner(i)}</button></li>`).join("")}</ol><p class="note">Every hand beats all the hands below it. The bright cards make the hand, the faded ones only fill it up to five. Tap a hand to see another example of it.</p>`;
  $$("[data-k]", el).forEach(b => b.onclick = () => { const i = +b.dataset.k, L = deal(i); b.innerHTML = inner(i, L); say(`${HANDS[i][0]}: ${L.map(P.cardName).join(", ")}`); });
});

/* ---------- two exercises: name five cards, and find the stronger of two hands ---------- */
const listLink = '<button type="button" class="linkish" data-ranks="">Look at the list</button>';
// n questions made by ask(k), then the score
function round(el, n, ask) {
  let k = 0, right = 0;
  const step = () => {
    if (k >= n) {
      el.innerHTML = `<p class="q">You got ${right} of ${n}.</p><p class="note">${right === n ? "You know them." : right >= n / 2 ? "Good start. Go again, it gets easier quickly." : "That is normal at the beginning. Keep the list open next to you and go again."}</p><div class="st-actions"><button type="button" class="st-btn primary small" data-go="again">${n} more</button>${listLink}</div>`;
      $('[data-go="again"]', el).onclick = () => { k = 0; right = 0; step(); refocus("[data-c]", el); }; return;
    }
    const q = ask(k); el.innerHTML = `<p class="q"><span class="count">${k + 1}/${n}</span> ${q.q}</p>${q.art || ""}<div class="opts ${q.cls || ""}">${q.options.map((x, c) => `<button type="button" class="st-btn glass" data-c="${c}">${x}</button>`).join("")}</div><div class="after" aria-live="polite">${listLink}</div>`;
    $$("[data-c]", el).forEach(b => b.onclick = () => {
      const c = +b.dataset.c, ok = c === q.answer; if (ok) right++;
      $$("[data-c]", el).forEach(x => { x.disabled = true; x.classList.add(+x.dataset.c === q.answer ? "right" : x === b ? "wrong" : "rest"); }); if (q.done) q.done(el);
      $(".after", el).innerHTML = `<p class="note"><b>${ok ? "Right." : "Not quite."}</b> ${md(q.why(c))}</p><div class="st-actions"><button type="button" class="st-btn primary small" data-go="next">${k + 1 < n ? "Next" : "See score"}</button></div>`;
      const go = $('[data-go="next"]', el); go.onclick = () => { k++; step(); refocus('[data-c], [data-go="again"]', el); toQuestion(el); if (k >= n) say($(".q", el).textContent); }; go.focus({ preventScroll: true }); toReasons(el);
    });
  };
  step();
}
// the kinds that look most like this one, in the order of the list
const near = (i, r) => { const other = P.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== i && Math.abs(x - i) < 5), r).slice(0, 3); return [i, ...other].sort((x, y) => x - y); };
def("name-five", "What is this?", "Six hands", el => {
  let set; const kinds = () => { const first = P.shuffle([8, 4, 5]), later = P.shuffle([7, 6, 3, 9, 2]).slice(0, 3); return [...first, ...later]; };
  round(el, 6, k => {
    if (!k) set = kinds(); const i = set[k], L = deal(i), show = k < 2 ? L : P.shuffle(L.slice()), opts = near(i); // the first two lie in order, the others as they come
    return { q: "What do these five cards make?", art: `<div class="hand">${cards(show, { fresh: true })}</div>`, options: opts.map(x => HANDS[x][0]), answer: opts.indexOf(i), why: c => why(L, opts[c]), done: box => { $(".hand", box).innerHTML = lit(L, i); } };
  });
});
def("stronger", "Which hand is stronger?", "Six pairs", el => {
  let set; round(el, 6, k => {
    if (!k) set = P.shuffle([[4, 5], [6, 7], [3, 4], [5, 6], [7, 8], [8, 9], [2, 3]]).slice(0, 6); const [x, y] = set[k], flip = Math.random() < .5, two = flip ? [y, x] : [x, y], L = two.map(i => deal(i));
    return { q: "Tap the stronger hand.", cls: "duo", options: L.map((l, k) => `<span class="hand" role="img" aria-label="${l.map(P.cardName).join(", ")}">${cards(l, { fresh: true })}</span><b class="rk-name">Hand ${"AB"[k]}</b>`), answer: flip ? 1 : 0, why: () => beats(x, y),
      done: box => $$("[data-c]", box).forEach((b, k) => { $(".hand", b).innerHTML = lit(L[k], two[k]); $(".rk-name", b).textContent = HANDS[two[k]][0]; }) };
  });
});
// the same two questions for a drill (drills.js)
function question(r) {
  const pick = n => Math.floor(r() * n);
  if (r() < .5) { const i = [9, 8, 8, 7, 7, 6, 6, 5, 5, 4, 4, 3, 3, 2, 1][pick(15)], L = deal(i, r), opts = near(i, r), felt = h => `<div class="felt"><div class="hand">${h}</div></div>`; return { q: "What do these five cards make?", art: felt(cards(P.shuffle(L.slice(), r), { fresh: true })), artAfter: felt(lit(L, i)), options: opts.map(x => HANDS[x][0]), answer: opts.indexOf(i), why: why(L) }; }
  const x = 1 + pick(8), y = Math.min(9, x + 1 + pick(r() < .7 ? 1 : 3)), flip = r() < .5, two = flip ? [y, x] : [x, y], L = two.map(i => deal(i, r));
  const art = on => `<div class="players five">${two.map((i, k) => `<div class="player ${on && i === x ? "win" : ""}"><span class="st-label">Hand ${"AB"[k]}</span>${on ? `<div class="hand">${lit(L[k], i)}</div>` : hand(L[k], { fresh: true })}${on ? `<span class="made"><b>${HANDS[i][0]}</b></span>` : ""}</div>`).join("")}</div>`;
  return { q: "Which hand is stronger?", art: art(false), artAfter: art(true), options: ["Hand A", "Hand B"], answer: flip ? 1 : 0, why: beats(x, y) };
}

/* ---------- the panel: it stays open beside the page until it is closed ---------- */
const YOURS = "Your hand now"; let box = null, now = "", whose = YOURS, asked = "", from = null;
// marked in the list: at a table the hand that the student holds at the moment, elsewhere the hand whose name was tapped
const paint = () => { if (!box || box.hidden) return; $$("li", box).forEach((li, i) => { const on = HANDS[i][0] === (asked || now); li.classList.toggle("mine", on); $(".rk-you", li).textContent = on && !asked ? whose : ""; }); };
const mark = (name, who) => { who = who || YOURS; if (name === now && who === whose) return; now = name; whose = who; paint(); };
// what these cards make: two cards before the flop are a pair or a high card
const nameOf = L => L.length < 2 ? "" : L.length < 5 ? P.evaluate(L)[0] ? "One pair" : "High card" : HANDS[place(P.best(L).cards)][0];
const opener = (html, name) => `<button type="button" class="held" data-ranks="${name}" aria-expanded="${!!box && !box.hidden}" title="Open the hand rankings">${html}</button>`;
// the words that name a hand: at a table they follow the cards, in a lesson they lead to that hand
const held = (html, L, who) => { mark(nameOf(L), who); return opener(html, ""); }, named = (html, L) => opener(html, nameOf(L));
// for the heads of the tables: on a phone the bar at the top is not there
const button = `<button type="button" class="st-icon-btn sm tb-ranks" data-ranks="" aria-label="Hand rankings">${icon("cards")}</button>`;
const buttons = on => $$("[data-ranks]").forEach(b => b.setAttribute("aria-expanded", String(on)));
function close(back) { if (!box || box.hidden) return; box.hidden = true; asked = ""; document.body.classList.remove("ranks-open"); buttons(false); const b = from && from.isConnected ? from : $$("[data-ranks]").find(x => x.offsetWidth); from = null; if (back && b) b.focus({ preventScroll: true }); }
const small = () => innerWidth < 761 || innerHeight < 481; // a phone, upright or held sideways
function open(at) {
  if (!box) {
    box = document.createElement("aside"); box.className = "ranks-panel"; box.hidden = true; box.setAttribute("aria-labelledby", "rk-t");
    box.innerHTML = `<header><h2 id="rk-t">Hand rankings</h2><button type="button" class="st-icon-btn sm" data-x aria-label="Close the hand rankings">${icon("x")}</button></header><div class="rk-scroll" tabindex="0" aria-label="The ten hands, the strongest first"><p class="note">The strongest first. Every hand beats all the hands below it.</p><ol class="ranks">${HANDS.map((h, i) => `<li>${inner(i, null, '<em class="rk-you"></em>')}</li>`).join("")}</ol><p class="note">The faded cards only fill the hand up to five. <a href="#lesson-start-ten-hands">Learn the ten hands</a> or <a href="#drill-ranks">practice them</a>.</p></div>`;
    document.body.append(box); $("[data-x]", box).onclick = () => close(true);
  }
  from = at || null; asked = at && at.dataset.ranks || ""; box.hidden = false; document.body.classList.add("ranks-open"); paint(); buttons(true); const m = $(".mine", box), s = $(".rk-scroll", box); s.scrollTop = m ? Math.max(0, m.offsetTop - s.offsetTop - 120) : 0; $("[data-x]", box).focus({ preventScroll: true });
}
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest("[data-ranks]"); if (b) { e.preventDefault(); if (box && !box.hidden && b.dataset.ranks === asked) close(); else open(b); return; }
  // on a phone the panel covers the page, so a link in it closes it
  if (box && !box.hidden && e.target.closest && e.target.closest(".ranks-panel a") && small()) close();
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && box && !box.hidden && !$("dialog[open]")) close(true); });
// a page without a table has no hand to mark. This runs before the new page is drawn. On a phone the panel would cover it
addEventListener("hashchange", () => { mark(""); if (small()) close(); });
window.Ranks = { HANDS, place, placeOf, deal, sorted, lit, why, a, question, example, open, close, mark, held, named, button, get shown() { return !!box && !box.hidden; } };
})();
