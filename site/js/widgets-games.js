/* Tools for the course "Dealer's choice": the best five in Omaha, pot-limit raises, five-card draw, the best low, dead cards in stud. */
(function () {
"use strict";
const P = window.Poker, O = window.Others, { def, slider, bindSliders, big, refocus } = window.Widgets, { slideTo, $, $$, esc, md, pct, plural, capital, card, cards, say } = window.UI;
let uid = 0; const R = Math.random, low = s => s.charAt(0).toLowerCase() + s.slice(1);

/* Tap five cards, then hear whether they are the best ones. o: rows [[label, cards]], deal() for the next rows, best(rows), judge(five, rows) returns a score, or a sentence when the choice breaks a rule,
   same(a, b), said(five, best, rows, right) is the answer in words */
function tapFive(el, o) {
  let rows = o.rows, sel = new Set(), done = "", tip = "", full = false;
  const draw = () => {
    const b = o.best(rows); el.innerHTML = `${rows.map(([lab, L]) => `<div class="rowlab"><span class="st-label">${lab}</span><div class="hand${L.length > 5 ? " seven" : ""}">${L.map(c => card(c, done ? (b.cards.includes(c) ? "hl" : "dim") : sel.has(c) ? "hl" : "", !done)).join("")}</div></div>`).join("")}
      <div class="st-actions">${done ? '<button type="button" class="st-btn primary small" data-go="next">Next hand</button>' : `<button type="button" class="st-btn primary small" data-go="check" ${sel.size === 5 ? "" : "disabled"}>Check my five (${sel.size}/5)</button><button type="button" class="st-btn glass small" data-go="show">Show me</button>`}</div><p class="note" aria-live="polite">${done || tip || (full ? "You already have five. Tap a chosen card to take it out." : o.hint)}</p>`;
    $$("[data-card]", el).forEach(x => { const c = x.dataset.card; x.setAttribute("aria-pressed", String(sel.has(c))); x.onclick = () => { tip = ""; full = !sel.has(c) && sel.size === 5; if (sel.has(c)) sel.delete(c); else if (!full) sel.add(c); draw(); refocus(`[data-card="${c}"]`, el); if (full) say($(".note", el).textContent); }; });
    $$("[data-go]", el).forEach(x => x.onclick = () => {
      const what = x.dataset.go; if (what === "next") { rows = o.deal(); sel = new Set(); done = tip = ""; full = false; draw(); return refocus("[data-card]", el); }
      if (what === "show") done = o.said(null, b, rows); else { const s = o.judge([...sel], rows); if (typeof s === "string") tip = s; else done = o.said([...sel], b, rows, o.same(s, b.score)); } draw(); say($(".note", el).textContent); refocus(`[data-go="${done ? "next" : "check"}"]`, el);
    });
  };
  draw();
}
/* ---------- Omaha ---------- */
const mineOf = (five, hole) => five.filter(c => hole.includes(c)).length, WORD = ["none", "one", "two", "three", "four"];
// the hand that nine free cards would make, and why it does not count
function trap(hole, board) { const real = O.omaha(hole, board), any = P.best([...hole, ...board]); if (any.score[0] === real.score[0]) return ""; const n = mineOf(any.cards, hole); return `The nine cards also hold ${P.article(any.cat)}, but that would take ${n ? `${WORD[n]} of your own` : "none of your own"} cards.`; }
const omahaDeal = r => { for (;;) { const d = P.newDeck(r), h = d.slice(0, 4), b = d.slice(4, 9), s = O.omaha(h, b).score[0]; if (s && (trap(h, b) || r() < .3)) return [h, b]; } };
def("omaha-five", "Omaha: find your five", "Two of yours, three shared", (el, p) => {
  const rows = (h, b) => [["Your four cards", h], ["Shared cards", b]];
  tapFive(el, { rows: rows(p.hero, p.board), deal: () => rows(...omahaDeal(R)), hint: "Tap exactly two of your own cards and three shared cards.", best: ([[, h], [, b]]) => O.omaha(h, b), same: (a, b) => P.cmp(a, b) === 0,
    judge: (five, [[, h]]) => { const n = mineOf(five, h); return n === 2 ? P.evaluate(five) : `Omaha takes two of your own cards and three shared ones. You picked ${n ? WORD[n] : "none"} of your own.`; },
    said: (five, b, [[, h], [, bd]], ok) => md(`${ok ? `**Right.** That is ${P.said(b.name)}.` : `${five ? `You picked ${P.said(P.handName(P.evaluate(five)))}. ` : ""}The best five make **${P.said(b.name)}**.`} ${trap(h, bd)}`) });
});
/* ---------- lowball ---------- */
const lowDeal = () => { for (;;) { const d = P.newDeck(R).slice(0, 7), x = O.low(d); if (!x.score[0] && x.score[1] < 11) return [["Your seven cards", d]]; } };
def("low-five", "Find the best low", "Aces are low, straights do not count", (el, p) => {
  tapFive(el, { rows: [["Your seven cards", p.cards]], deal: lowDeal, hint: "Tap the five cards that make the lowest hand.", best: ([[, c]]) => O.low(c), same: (a, b) => P.cmp(a, b) === 0, judge: five => O.lowScore(five),
    said: (five, b, rows, ok) => { const mine = five && O.lowScore(five); return md(ok ? `**Right.** ${b.name} is your best low.` : `${five ? mine[0] ? "Two of your cards have the same rank, and a pair ruins a low. " : `You picked ${O.lowName(mine)}. ` : ""}The best low is **${b.name}**.`); } });
});
/* ---------- pot limit ---------- */
def("pot-limit", "The biggest raise in pot-limit", "Slide the pot and the bet", (el, p) => {
  const a = "pl-" + ++uid, b = "pm-" + uid, f = v => String(v); el.innerHTML = slider(a, "Pot before the bet", 1, 100, 1, p.pot || 20, f) + slider(b, "Bet you face", 0, 100, 1, p.bet == null ? 10 : p.bet, f) + '<div class="st-tiles"></div><p class="note"></p>';
  const draw = () => {
    const i = $("#" + b, el), pot = +$("#" + a, el).value; if (+i.value > pot) { slideTo(i, pot); $("#" + b + "-o", el).textContent = f(pot); } const bet = +i.value, then = pot + 2 * bet;
    $(".st-tiles", el).innerHTML = bet ? big(bet, "To call") + big(then, "Pot after your call") + big(bet + then, "The most you can put in") : big(pot, "The most you can bet");
    $(".note", el).innerHTML = md(bet ? `First you call ${bet}. Now ${pot} + ${bet} + ${bet} = ${then} is in the middle, and you may raise by that much. So you put in ${bet} + ${then} = **${bet + then}**. The quick way: 3 × ${bet} + ${pot} = ${3 * bet + pot}.` : `Nobody has bet, so the pot itself is the limit: **${pot}**. A bet can never be bigger than the pot.`);
  };
  bindSliders(el, [{ id: a, fmt: f }, { id: b, fmt: f }], draw); draw();
});
/* ---------- five-card draw ---------- */
const V = c => P.rv(c), U = c => "shdc".indexOf(c[1]);
// the category of five cards given as ranks and suits: 0 for less than two pair, otherwise its place in the list of hands
function kind(v, u) {
  let same = 0; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 5; j++) if (v[i] === v[j]) same++; if (same) return same === 1 ? 0 : same === 2 ? 2 : same === 3 ? 3 : same === 4 ? 6 : 7;
  const flush = u[0] === u[1] && u[0] === u[2] && u[0] === u[3] && u[0] === u[4], hi = Math.max(...v), lo = Math.min(...v), run = hi - lo === 4 || hi === 14 && v[0] + v[1] + v[2] + v[3] + v[4] === 28 && v.every(x => x === 14 || x < 6); return flush ? run ? 8 : 5 : run ? 4 : 0;
}
// how often the cards you keep end up better than now, and how often they get worse. "Better" starts at two pair, because that beats every single pair
function draws(keep, left, now) {
  const v = keep.map(V), u = keep.map(U), at = keep.length, need = 5 - at, lv = left.map(V), lu = left.map(U); let up = 0, down = 0, n = 0;
  const rec = (from, k) => { if (k === 5) { const x = kind(v, u); n++; if (x > now) up++; else if (x < now) down++; return; } for (let i = from; i < lv.length; i++) { v[k] = lv[i]; u[k] = lu[i]; rec(i + 1, k + 1); } };
  rec(0, at); return { up: up / n, down: down / n, need };
}
const drawDeal = () => { for (;;) { const h = P.newDeck(R).slice(0, 5), k = kind(h.map(V), h.map(U)), pair = P.evaluate(h)[0] === 1, near = four(h); if (R() < (k ? 1 : near ? .8 : pair ? .25 : .08)) return h.sort((a, b) => V(b) - V(a)); } };
// one card short of a flush, or of a straight that is open on both sides
function four(h) { const s = {}; h.forEach(c => { s[c[1]] = (s[c[1]] || 0) + 1; }); if (Object.values(s).includes(4)) return true; const r = [...new Set(h.map(V))].sort((a, b) => a - b); return r.some((x, i) => i + 3 < r.length && r[i + 3] - x === 3 && x > 1 && r[i + 3] < 14); }
def("draw-five", "Five-card draw", "Choose what to throw away", (el, p) => {
  let h = p.cards.slice(), out = new Set(), after = null;
  const rate = keep => { const now = kind(h.map(V), h.map(U)), x = draws(keep, P.deckWithout(h), now); return { ...x, keep, now, v: x.down ? x.up - 1 : x.up }; };
  const draw = () => {
    if (!after) {
      el.innerHTML = `<div class="rowlab"><span class="st-label">Your five cards</span><div class="hand">${h.map(c => card(c, out.has(c) ? "dim" : "", true)).join("")}</div></div><div class="st-actions"><button type="button" class="st-btn primary small" data-go="draw">${out.size ? `Throw ${out.size}, draw ${out.size}` : "Keep all five"}</button></div><p class="note" aria-live="polite">Tap the cards you want to throw away, three at most.</p>`;
      $$("[data-card]", el).forEach(x => { const c = x.dataset.card; x.setAttribute("aria-pressed", String(out.has(c))); x.onclick = () => { if (out.has(c)) out.delete(c); else if (out.size < 3) out.add(c); draw(); refocus(`[data-card="${c}"]`, el); }; });
      $("[data-go]", el).onclick = () => {
        const keep = h.filter(c => !out.has(c)), mine = rate(keep), all = [0, 1, 2, 3].flatMap(k => P.combos(h, k)).map(o => rate(h.filter(c => !o.includes(c)))), top = all.reduce((a, b) => b.v > a.v + 1e-9 || Math.abs(b.v - a.v) < 1e-9 && b.keep.length > a.keep.length ? b : a), fresh = P.shuffle(P.deckWithout(h), R).slice(0, out.size);
        after = { mine, top, five: [...keep, ...fresh], fresh: new Set(fresh) }; draw(); say($(".note", el).textContent); refocus("[data-go]", el);
      };
      return;
    }
    const { mine, top, five, fresh } = after, good = Math.abs(mine.v - top.v) < 5e-4, made = top.now > 3, goal = top.now ? "It gets better" : "It ends as two pair or better", ex = x => `**${pct(x.up, 1)}** of the time`;
    const text = made ? (good ? `**Right.** ${capital(P.said(P.handName(P.evaluate(h)), true))} is a finished hand. You keep every card.` : `This was ${P.said(P.handName(P.evaluate(h)))}, a finished hand. Keep all five.`) : good ? `**Good draw.** ${goal} ${ex(mine)}, and no other choice does better.${top.up < .1 && !top.now ? " That is rarely enough. When somebody bets before the draw, fold a hand like this." : ""}` : `${mine.down ? "You broke a good hand." : `With your choice: ${low(goal)} ${ex(mine)}.`} Keep the cards below, and it happens ${ex(top)}.`;
    el.innerHTML = `<div class="rowlab"><span class="st-label">After the draw</span><div class="hand">${cards(five, { fresh })}</div></div><p class="body"><b>${esc(P.handName(P.evaluate(five)))}</b></p><p class="note" aria-live="polite">${md(text)}</p>${good ? "" : `<div class="hand tight">${cards(top.keep, { size: "sm" })}</div>`}<div class="st-actions"><button type="button" class="st-btn primary small" data-go="next">Next hand</button></div>`;
    $("[data-go]", el).onclick = () => { h = drawDeal(); out = new Set(); after = null; draw(); refocus("[data-card]", el); };
  };
  draw();
});
/* ---------- stud ---------- */
const choose = (n, k) => { let x = 1; for (let i = 0; i < k; i++) x = x * (n - i) / (i + 1); return n < k ? 0 : x; }, flush = (left, suit, come, need) => { let miss = 0; for (let k = 0; k < need; k++) miss += choose(suit, k) * choose(left - suit, come - k); return 1 - miss / choose(left, come); };
const STUD = [["3", "3 of a suit, 4 cards to come", 3, 3, 4], ["5", "4 of a suit, 2 to come", 5, 4, 2], ["6", "4 of a suit, 1 to come", 6, 4, 1]];
def("dead-cards", "Dead cards", "What you see on the table changes your chances", (el, p) => {
  let on = STUD.find(x => x[0] === p.at) || STUD[0]; const a = "dc-" + ++uid, b = "dd-" + uid, f = v => String(v);
  el.innerHTML = `<div class="st-chips wrap" role="group" aria-label="Your cards">${STUD.map(x => `<button type="button" data-v="${x[0]}" aria-pressed="${x === on}">${x[1]}</button>`).join("")}</div>${slider(a, "Other cards you have seen", 0, 24, 1, p.seen == null ? 7 : p.seen, f)}${slider(b, "How many of them are your suit", 0, 9, 1, p.suit == null ? 2 : p.suit, f)}<div class="st-tiles"></div><p class="note"></p>`;
  const draw = () => {
    const [, , own, have, come] = on, seen = +$("#" + a, el).value, i = $("#" + b, el), top = Math.min(seen, 13 - have); if (+i.value > top) { slideTo(i, top); $("#" + b + "-o", el).textContent = f(top); } const gone = +i.value, left = 52 - own - seen, suit = 13 - have - gone, need = 5 - have;
    $(".st-tiles", el).innerHTML = big(pct(flush(left, suit, come, need), 1), "You make the flush") + big(pct(flush(52 - own, 13 - have, come, need), 1), "If you had not looked"); $(".note", el).innerHTML = md(`${plural(suit, "card")} of your suit ${suit === 1 ? "is" : "are"} left among the ${left} you have not seen. ${seen ? gone * 4 > seen ? "More of them are gone than usual, so your chance went down." : gone * 4 < seen ? "Fewer are gone than usual, so your chance went up." : "That is what you would expect, so little changes." : "Look at the up cards of the others first."}`);
  };
  $$("[data-v]", el).forEach(x => x.onclick = () => { on = STUD.find(s => s[0] === x.dataset.v); $$("[data-v]", el).forEach(y => y.setAttribute("aria-pressed", String(y === x))); draw(); }); bindSliders(el, [{ id: a, fmt: f }, { id: b, fmt: f }], draw); draw();
});
window.GameTools = { omahaDeal, trap, kind, draws, flush };
})();
