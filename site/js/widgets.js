/* Interactive tools used inside lessons and in the Library. Each one draws itself into an element. */
(function () {
"use strict";
const P = window.Poker, { along, $, $$, esc, md, pct, num, plural, capital, card, cards, slots, hand, felt, say, toQuestion, toReasons } = window.UI;
let uidN = 0;
const W = {}, TITLE = {};
const def = (id, title, note, fn) => { TITLE[id] = [title, note]; W[id] = fn; };
const slider = (id, label, min, max, step, val, fmt) => `<label class="slide" for="${id}"><span>${label}</span><output id="${id}-o">${fmt ? fmt(val) : val}</output><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
function bindSliders(el, defs, draw) {
  defs.forEach(d => { const i = $("#" + d.id, el), o = $("#" + d.id + "-o", el); along(i); i.addEventListener("input", () => { o.textContent = d.fmt ? d.fmt(+i.value) : i.value; draw(); }); });
}
const chips = (name, list, on) => `<div class="st-chips wrap" role="group" aria-label="${esc(name)}">${list.map(([v, t]) => `<button type="button" data-v="${esc(v)}" aria-pressed="${v === on}">${esc(t)}</button>`).join("")}</div>`;
const press = (box, v) => $$("button", box).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.v === v)));
// a tool that draws its buttons again gives the keyboard focus to the matching new one
const refocus = (sel, el) => { const x = $(sel, el); if (x) x.focus({ preventScroll: true }); };
const big = (value, label) => `<div><b>${value}</b><small>${label}</small></div>`;

/* ---------- first steps ---------- */
def("best-five", "Find your best five", "Tap five cards", (el, p) => {
  const all = [...p.hero, ...p.board], b = P.best(all); let sel = new Set(), done = false, full = false;
  const draw = () => {
    el.innerHTML = `<div class="rowlab"><span class="st-label">Your cards</span><div class="hand" data-z="h"></div></div><div class="rowlab"><span class="st-label">Shared cards</span><div class="hand" data-z="b"></div></div>
      <div class="st-actions"><button type="button" class="st-btn primary small" data-go="check"></button><button type="button" class="st-btn glass small" data-go="show">Show me</button></div><p class="note" aria-live="polite"></p>`;
    const mk = c => card(c, done ? (b.cards.includes(c) ? "hl" : "dim") : sel.has(c) ? "hl" : "", !done);
    $('[data-z="h"]', el).innerHTML = p.hero.map(mk).join(""); $('[data-z="b"]', el).innerHTML = p.board.map(mk).join("");
    const btn = $('[data-go="check"]', el), note = $(".note", el); btn.textContent = done ? "Try again" : `Check my five (${sel.size}/5)`; btn.disabled = !done && sel.size !== 5; $('[data-go="show"]', el).hidden = done;
    note.innerHTML = done ? done : full ? "You already have five. Tap a chosen card to take it out." : md(p.hint || "Tap the five cards that make the strongest hand. You can use two, one or none of your own.");
    $$("[data-card]", el).forEach(x => x.onclick = () => { const c = x.dataset.card; full = !sel.has(c) && sel.size === 5; if (sel.has(c)) sel.delete(c); else if (!full) sel.add(c); draw(); refocus(`[data-card="${c}"]`, el); if (full) say(note.textContent); });
    if (!done) $$("[data-card]", el).forEach(x => x.setAttribute("aria-pressed", String(sel.has(x.dataset.card))));
    const over = () => { draw(); refocus('[data-go="check"]', el); if (done) say($(".note", el).textContent); };
    btn.onclick = () => { if (done) { done = false; sel = new Set(); return over(); } const s = P.evaluate([...sel]); done = P.cmp(s, b.score) === 0 ? `<b>Right.</b> That is ${esc(P.said(b.name))}.` : `You picked ${esc(P.said(P.handName(s)))}. The best five make <b>${esc(P.said(b.name))}</b>.`; over(); };
    $('[data-go="show"]', el).onclick = () => { done = `The best five make <b>${esc(P.said(b.name))}</b>.`; over(); };
  };
  draw();
});
def("rank-check", "Which is stronger?", "Five quick questions", el => {
  const Q = [["Flush", "Straight", 0, "A flush is rarer than a straight, so it ranks higher."], ["Two pair", "Three of a kind", 1, "Three of a kind beats two pair."], ["Full house", "Flush", 0, "A full house beats a flush."], ["Three of a kind", "Straight", 1, "A straight beats three of a kind."], ["Four of a kind", "Full house", 0, "Only a straight flush beats four of a kind."]];
  let i = 0, right = 0;
  const show = () => {
    if (i >= Q.length) { el.innerHTML = `<p class="q">You got ${right} of ${Q.length}.</p><p class="note">${right === Q.length ? "You know the order." : "Look at the hand rankings at the top of the page, then try again. It sticks fast."}</p><div class="st-actions"><button type="button" class="st-btn glass small">Try again</button></div>`; $("button", el).onclick = () => { i = 0; right = 0; show(); refocus("[data-c]", el); }; return; }
    const [a, b, ans, why] = Q[i];
    el.innerHTML = `<p class="q"><span class="count">${i + 1}/${Q.length}</span> Which hand wins?</p><div class="opts two"><button type="button" class="st-btn glass" data-c="0">${a}</button><button type="button" class="st-btn glass" data-c="1">${b}</button></div><div class="after" aria-live="polite"></div>`;
    $$("[data-c]", el).forEach(btn => btn.onclick = () => {
      const c = +btn.dataset.c; if (c === ans) right++;
      $$("[data-c]", el).forEach(x => { x.disabled = true; x.classList.add(+x.dataset.c === ans ? "right" : +x.dataset.c === c ? "wrong" : "rest"); });
      $$("[data-c]", el).forEach((x, k) => x.insertAdjacentHTML("afterbegin", window.Ranks.example([a, b][k]))); // what the two look like
      $(".after", el).innerHTML = `<p class="note"><b>${c === ans ? "Right." : "Not quite."}</b> ${why}</p><div class="st-actions"><button type="button" class="st-btn primary small">${i + 1 < Q.length ? "Next" : "See score"}</button></div>`;
      $(".after button", el).onclick = () => { i++; show(); refocus("[data-c], .st-actions button", el); toQuestion(el); if (i >= Q.length) say($(".q", el).textContent); }; $(".after button", el).focus({ preventScroll: true }); toReasons(el);
    });
  };
  show();
});
def("hand-flow", "One hand, step by step", "Tap Next, or any step", el => {
  const you = ["Ah", "Qd"], opp = ["9c", "9s"], board = ["Qs", "7d", "2c", "5h", "Ac"];
  const S = [["Blinds", "Two players post forced bets before any cards come out: the **small blind** puts in 1 chip, the **big blind** puts in 2. There is always something to win.", 0, 3], ["The deal", "Everyone gets two cards face down. These are your **hole cards**. Only you see yours.", 0, 3], ["Betting before the flop", "The first round of betting. One after the other, each player may give up the cards (**fold**), put in the same amount as the others (**call**) or put in more (**raise**). You raise to 6. The big blind calls and everybody else folds.", 0, 13], ["The flop", "Three shared cards at once, then a second round of betting. You have a pair of queens and bet 6. Your opponent calls, so 6 more go in.", 3, 25], ["The turn", "A fourth shared card, then a third round of betting. You bet 12 and get called.", 4, 49], ["The river", "The fifth and last shared card, then the final round of betting. The ace gives you two pair. Both of you **check**, which means that nobody puts more chips in.", 5, 49], ["Showdown", "Players still in turn their cards over. The best five-card hand takes the whole pot.", 5, 49]];
  let i = 0, shown = 0;
  el.innerHTML = `<div class="stepper"><div class="stack"><div data-z="felt"></div><div class="step-text" aria-live="polite"><h3></h3><p></p></div><div class="st-actions"><button type="button" class="st-btn glass small" data-go="b">Back</button><button type="button" class="st-btn primary small" data-go="n"></button></div></div><ol class="st-feed steps-list"></ol></div>`;
  const draw = () => {
    const [t, text, nb, pot] = S[i], end = i === S.length - 1, fresh = new Set(i === 1 ? you : board.slice(shown, nb)); shown = nb;
    const A = P.best([...you, ...board]), B = P.best([...opp, ...board]);
    $('[data-z="felt"]', el).innerHTML = felt({ villain: i === 0 ? [null, null] : end ? opp : ["back", "back"], board: board.slice(0, nb), slots: 5, pot: `Pot ${pot}`, hero: i === 0 ? [null, null] : you, fresh, hl: end ? A.cards : null, made: end ? `<b>${capital(P.said(A.name, true))}</b> beats <b>${P.said(B.name)}</b>` : "" });
    $("h3", el).textContent = t; $(".step-text p", el).innerHTML = md(text);
    $('[data-go="b"]', el).disabled = i === 0; $('[data-go="n"]', el).textContent = end ? "Start over" : "Next step";
    $(".steps-list", el).innerHTML = S.map((s, k) => `<li class="${k === i ? "now" : k > i ? "future" : ""}"><button type="button" data-k="${k}" ${k === i ? 'aria-current="step"' : ""}><span class="n">${k + 1}</span><b>${s[0]}</b></button></li>`).join("");
    $$("[data-k]", el).forEach(b => b.onclick = () => { i = +b.dataset.k; shown = Math.min(shown, S[i][2]); draw(); refocus(`[data-k="${i}"]`, el); });
  };
  $('[data-go="b"]', el).onclick = () => { if (i) { i--; shown = Math.min(shown, S[i][2]); draw(); } };
  $('[data-go="n"]', el).onclick = () => { i = (i + 1) % S.length; if (!i) shown = 0; draw(); };
  draw();
});
def("moves", "Which moves do you get?", "Pick a situation", el => {
  const M = [["Check", "Pass without betting. You stay in for free.", "no"], ["Bet", "Be the first to put chips in this round.", "no"], ["Fold", "Give up your cards and any chips you already put in.", "yes"], ["Call", "Match the bet to stay in.", "yes"], ["Raise", "Make the bet bigger. Everyone else must match it or fold.", "yes"]];
  const N = { no: "Nobody has bet, so you can **check** for free or **bet**. There is no reason to fold when checking costs nothing.", yes: "Someone bet, so checking is gone. You can **fold**, **call** or **raise**." };
  el.innerHTML = chips("Situation", [["no", "Nobody has bet"], ["yes", "Someone bet 4 chips"]], "no") + `<div class="moves"></div><p class="note" aria-live="polite"></p>`;
  const draw = s => { press($(".st-chips", el), s); $(".moves", el).innerHTML = M.map(m => `<div class="move ${m[2] === s ? "on" : "off"}"><b>${m[0]}${m[2] === s ? "" : " <i>not now</i>"}</b><p>${m[1]}</p></div>`).join(""); $(".note", el).innerHTML = md(N[s]); };
  $$(".st-chips button", el).forEach(b => b.onclick = () => draw(b.dataset.v)); draw("no");
});
def("seats", "A six-seat table", "Tap a seat", el => {
  const AT = { BTN: [73, 91], SB: [27, 91], BB: [6, 50], UTG: [27, 9], HJ: [73, 9], CO: [94, 50] }, ORD = { pre: ["UTG", "HJ", "CO", "BTN", "SB", "BB"], post: ["SB", "BB", "UTG", "HJ", "CO", "BTN"] };
  const INFO = { BTN: ["Late seat", "Acts last on every round after the flop, so this is the best seat at the table. You can play the most hands here."], SB: ["Blind", "Posts half a big blind before the deal and acts first after the flop. A hard seat to win from."], BB: ["Blind", "Posts one big blind before the deal. Acts last before the flop, but early after it."], UTG: ["Early seat", "Under the gun. First to act before the flop with five players still to come. Play your strongest hands."], HJ: ["Middle seat", "The hijack. A few more hands become playable than under the gun."], CO: ["Late seat", "The cutoff, one seat before the button. A good seat to raise more hands from."] };
  const NTH = ["first", "second", "third", "fourth", "fifth", "last"]; let order = "pre", sel = "BTN";
  el.innerHTML = chips("Order", [["pre", "Before the flop"], ["post", "After the flop"]], "pre") + `<div class="seatmap"><div class="oval"></div><span class="dealer">D</span></div><div class="feedback" aria-live="polite"></div>`;
  $(".oval", el).insertAdjacentHTML("afterend", Object.entries(AT).map(([k, [x, y]]) => `<button type="button" class="seat" style="left:${x}%;top:${y}%" data-seat="${k}" aria-label="${P.POSNAME[k]}">${k}<span class="ord"></span></button>`).join(""));
  const draw = () => {
    press($(".st-chips", el), order); $(".oval", el).textContent = order === "pre" ? "Blinds act last" : "Button acts last";
    $$(".seat", el).forEach(b => { b.setAttribute("aria-pressed", String(b.dataset.seat === sel)); $(".ord", b).textContent = ORD[order].indexOf(b.dataset.seat) + 1; });
    const [k, t] = INFO[sel]; $(".feedback", el).innerHTML = `<span class="st-pill">${k}</span><p><b>${P.POSNAME[sel]} (${sel}).</b> ${t} It acts <b>${NTH[ORD[order].indexOf(sel)]}</b> ${order === "pre" ? "before" : "after"} the flop.</p>`;
  };
  $$(".seat", el).forEach(b => b.onclick = () => { sel = b.dataset.seat; draw(); }); $$(".st-chips button", el).forEach(b => b.onclick = () => { order = b.dataset.v; draw(); }); draw();
});

/* ---------- opening chart ---------- */
def("range-chart", "Opening chart", "Everybody before you has folded. Tap a hand", (el, p) => {
  let pos = p.pos || "UTG", sel = p.hand || "AKs"; const R = P.R13;
  el.innerHTML = chips("Seat", ["UTG", "HJ", "CO", "BTN", "SB"].map(x => [x, x]), pos) + `<div class="chartwrap"><div class="chart" role="group" aria-label="Starting hands"></div><div class="chartside"><div class="legend"><span><i class="k1"></i>Raise</span><span><i class="k0"></i>Fold</span><span class="share"></span></div><div class="feedback" aria-live="polite"></div></div></div>`;
  let h = ""; for (let i = 0; i < 13; i++) for (let j = 0; j < 13; j++) { const c = i === j ? R[i] + R[j] : i < j ? R[i] + R[j] + "s" : R[j] + R[i] + "o"; h += `<button type="button" data-h="${c}">${c}</button>`; }
  $(".chart", el).innerHTML = h;
  const draw = () => {
    press($(".st-chips", el), pos);
    $$(".chart button", el).forEach(b => { b.className = P.RFI[pos].has(b.dataset.h) ? "k1" : ""; b.setAttribute("aria-pressed", String(b.dataset.h === sel)); });
    $(".share", el).textContent = `${P.POSNAME[pos]}: ${Math.round(P.rangePercent(P.RFI[pos]))}% of hands`;
    const seats = P.seatsFor(sel), yes = P.RFI[pos].has(sel);
    $(".feedback", el).innerHTML = `<span class="st-pill ${yes ? "good" : ""}">${yes ? "Raise" : "Fold"} from ${pos}</span><p><b>${sel}: ${esc(P.codeWords(sel))}.</b> ${seats.length === 5 ? "Good enough to open from every seat." : seats.length ? `Opened from ${P.seatList(seats, "and")}.` : "Not opened from any seat."}</p>`;
  };
  $$(".chart button", el).forEach(b => b.onclick = () => { sel = b.dataset.h; draw(); const yes = P.RFI[pos].has(sel); window.UI.beside($(".feedback", el), b, `${sel}: ${yes ? "raise" : "fold"} from ${pos}`, window.Drills.openWhy(sel, pos)); }); $$(".st-chips button", el).forEach(b => b.onclick = () => { pos = b.dataset.v; draw(); }); draw();
});

/* ---------- maths ---------- */
def("outs", "Tap every card that helps", "Count your outs", (el, p) => {
  const target = P.catIndex(p.target), truth = new Set(P.outs(p.hero, p.board, target)), dead = new Set([...p.hero, ...p.board]), left = 5 - p.board.length; let sel = new Set(), done = false;
  const grid = P.SUITS.split("").map(s => P.RANKS.split("").reverse().map(r => r + s));
  el.innerHTML = felt({ board: p.board, hero: p.hero, slots: p.board.length }) + `<p class="note">Which cards give you ${esc(P.article(p.target))} or better?</p><div class="deck"></div><div class="st-actions"><button type="button" class="st-btn primary small" data-go="c">Check</button><button type="button" class="st-btn glass small" data-go="r">Clear</button></div><div class="after" aria-live="polite"></div>`;
  const draw = () => {
    $(".deck", el).innerHTML = grid.map(row => row.map(c => { const gone = dead.has(c), on = sel.has(c), cls = gone ? "gone" : done ? (truth.has(c) ? (on ? "yes" : "missed") : on ? "no" : "") : on ? "on" : ""; return `<button type="button" class="dk ${c[1] === "h" || c[1] === "d" ? "red" : ""} ${cls}" data-c="${c}" ${gone || done ? "disabled" : ""} aria-pressed="${on}" aria-label="${P.cardName(c)}">${c[0] === "T" ? "10" : c[0]}<i>${P.SYM[c[1]]}</i></button>`; }).join("")).join("");
    $$(".dk", el).forEach(b => b.onclick = () => { const c = b.dataset.c; sel.has(c) ? sel.delete(c) : sel.add(c); b.classList.toggle("on", sel.has(c)); b.setAttribute("aria-pressed", String(sel.has(c))); count(); });
  };
  const count = () => { $('[data-go="c"]', el).textContent = done ? "Try again" : `Check (${sel.size})`; };
  $('[data-go="c"]', el).onclick = () => {
    if (done) { done = false; sel = new Set(); $(".after", el).innerHTML = ""; draw(); return count(); }
    done = true; draw(); count(); const ok = [...sel].filter(c => truth.has(c)).length, bad = sel.size - ok, n = truth.size;
    $(".after", el).innerHTML = `<div class="feedback"><span class="st-pill ${ok === n && !bad ? "good" : "gold"}">${ok === n && !bad ? "All found" : `${ok} of ${n} found${bad ? `, ${bad} extra` : ""}`}</span><p>You have <b>${plural(n, "out")}</b>. The chance to hit ${left === 2 ? "by the river" : "on the river"} is <b>${pct(P.hitChance(n, left), 1)}</b>. The quick rule says about ${n * (left === 2 ? 4 : 2)}%.</p></div>`;
  };
  $('[data-go="r"]', el).onclick = () => { done = false; sel = new Set(); $(".after", el).innerHTML = ""; draw(); count(); };
  draw(); count();
});
def("rule-24", "The rule of 2 and 4", "Slide the outs", (el, p) => {
  const id = "r24-" + ++uidN; el.innerHTML = slider(id, "Outs", 1, 20, 1, p.outs || 9) + `<div class="st-tiles"></div><p class="note"></p>`;
  const draw = () => { const n = +$("input", el).value; $(".st-tiles", el).innerHTML = big(`${Math.min(100, n * 4)}%`, "Quick: two cards to come") + big(pct(P.hitChance(n, 2), 1), "Exact") + big(`${n * 2}%`, "Quick: one card to come") + big(pct(P.hitChance(n, 1), 1), "Exact"); $(".note", el).textContent = n > 10 ? "With many outs, times 4 runs high. Take a few points off." : "Close enough to use at the table."; };
  bindSliders(el, [{ id }], draw); draw();
});
def("pot-odds", "Pot odds calculator", "Slide the pot and the bet", (el, p) => {
  const a = "po-" + ++uidN, b = "pb-" + uidN, f = v => v + "bb";
  el.innerHTML = slider(a, "Pot before the bet", 1, 100, 1, Math.min(100, p.pot || 12), f) + slider(b, "Bet you face", 1, 100, 1, Math.min(100, p.bet || 6), f) + `<div class="st-tiles"></div><div class="odds-bar" aria-hidden="true"><i class="you"></i><i class="bet"></i><i class="pot2"></i></div><p class="note"></p>`;
  const draw = () => { const pot = +$("#" + a, el).value, bet = +$("#" + b, el).value, tot = pot + 2 * bet, need = bet / tot; $(".st-tiles", el).innerHTML = big(pct(need, 1), "Equity you need") + big(`${num((pot + bet) / bet)} : 1`, "Odds you get") + big(f(tot), "Pot if you call"); const w = $$(".odds-bar i", el); w[0].style.width = need * 100 + "%"; w[1].style.width = bet / tot * 100 + "%"; w[2].style.width = pot / tot * 100 + "%"; $(".note", el).innerHTML = `You pay <b>${bet}bb</b> to win a pot that will be <b>${tot}bb</b>. ${bet} / ${tot} = ${pct(need, 1)}. If you win more often than that, calling makes money.`; };
  bindSliders(el, [{ id: a, fmt: f }, { id: b, fmt: f }], draw); draw();
});
def("ev", "Expected value", "Slide the numbers", (el, p) => {
  const a = "ea-" + ++uidN, b = "eb-" + uidN, c = "ec-" + uidN, f = v => v + "bb", g = v => v + "%";
  el.innerHTML = slider(a, "How often you win", 0, 100, 1, p.win == null ? 40 : p.win, g) + slider(b, "What you win", 0, Math.max(100, p.pot || 0), .5, p.pot == null ? 18 : p.pot, f) + slider(c, "What you risk", 0, Math.max(100, p.cost || 0), .5, p.cost == null ? 6 : p.cost, f) + `<div class="st-tiles"></div><p class="note"></p>`;
  const draw = () => { const w = +$("#" + a, el).value / 100, pot = +$("#" + b, el).value, cost = +$("#" + c, el).value, ev = w * pot - (1 - w) * cost; $(".st-tiles", el).innerHTML = big((ev > 0 ? "+" : ev < 0 ? "\u2212" : "") + num(Math.abs(ev)) + "bb", "Average per try") + big(cost + pot ? pct(cost / (cost + pot), 1) : "0%", "Break-even win rate"); $(".note", el).innerHTML = `${pct(w)} of the time you win ${pot}bb, ${pct(1 - w)} of the time you lose ${cost}bb. <b>${ev > .005 ? "This makes money over time." : ev < -.005 ? "This loses money over time." : "This breaks even."}</b>`; };
  bindSliders(el, [{ id: a, fmt: g }, { id: b, fmt: f }, { id: c, fmt: f }], draw); draw();
});
def("bluff-math", "Bluff maths", "Slide the bet size", (el, p) => {
  const id = "bm-" + ++uidN, f = v => v + "% pot"; el.innerHTML = slider(id, "Bet size", 10, 300, 5, p.bet || 50, f) + `<div class="st-tiles"></div><p class="note"></p>`;
  const draw = () => { const b = +$("input", el).value / 100, be = b / (1 + b), bl = b / (1 + 2 * b); $(".st-tiles", el).innerHTML = big(pct(be, 1), "Folds a pure bluff needs") + big(pct(1 - be, 1), "How often a defender continues") + big(pct(bl, 1), "Bluffs in a balanced river bet"); $(".note", el).innerHTML = `You risk ${Math.round(b * 100)} to win 100. If they fold more than <b>${pct(be, 1)}</b> of the time, betting with nothing makes money right away.`; };
  bindSliders(el, [{ id, fmt: f }], draw); draw();
});
def("spr", "Stack-to-pot ratio", "Slide the stack and the pot", (el, p) => {
  const a = "sa-" + ++uidN, b = "sb-" + uidN, f = v => v + "bb"; el.innerHTML = slider(a, "Stack behind", 1, 200, 1, Math.min(200, p.stack || 95), f) + slider(b, "Pot on the flop", 1, 100, .5, Math.min(100, p.pot || 6), f) + `<div class="st-tiles"></div><p class="note"></p>`;
  const draw = () => { const s = +$("#" + a, el).value / +$("#" + b, el).value; $(".st-tiles", el).innerHTML = big(s >= 10 ? Math.round(s) : s.toFixed(1), "Stack-to-pot ratio"); $(".note", el).innerHTML = s <= 3 ? "<b>Low.</b> Top pair or an overpair is usually strong enough to play for the whole stack." : s <= 8 ? "<b>Medium.</b> One pair can bet for value, but be careful when the pot gets big." : "<b>High.</b> A big pot usually means two pair or better. Keep one-pair hands to smaller pots."; };
  bindSliders(el, [{ id: a, fmt: f }, { id: b, fmt: f }], draw); draw();
});

/* ---------- equity ---------- */
def("equity", "Who is ahead?", "Tap a card to change it", (el, p) => {
  const S = { hero: (p.hero || ["Ah", "Kh"]).slice(), villain: (p.villain || ["Qd", "Qc"]).slice(), board: [0, 1, 2, 3, 4].map(i => (p.board || [])[i] || null) }; let at = null;
  el.innerHTML = `<div class="versus"><div class="rowlab"><span class="st-label">You</span><div class="hand" data-z="hero"></div><b class="eq" data-e="hero"></b></div><div class="rowlab"><span class="st-label">Opponent</span><div class="hand" data-z="villain"></div><b class="eq" data-e="villain"></b></div></div><div class="eqbar" aria-hidden="true"><i class="w"></i><i class="t"></i><i class="l"></i></div><div class="rowlab"><span class="st-label">Shared cards, if any</span><div class="hand" data-z="board"></div></div><p class="note" aria-live="polite"></p><div class="picker" hidden></div>`;
  const used = () => [...S.hero, ...S.villain, ...S.board].filter(Boolean);
  const draw = () => {
    for (const z of ["hero", "villain", "board"]) $(`[data-z="${z}"]`, el).innerHTML = S[z].map((c, i) => { const on = at && at[0] === z && at[1] === i ? "hl" : ""; return c ? card(c, on, true).replace("data-card=", `data-i="${i}" data-card=`) : `<button type="button" class="pc slot ${on}" data-i="${i}" aria-label="Add a card">+</button>`; }).join("");
    $$("[data-z] button", el).forEach(b => b.onclick = () => { at = [b.parentNode.dataset.z, +b.dataset.i]; draw(); pick(); hold(); $(".picker", el).scrollIntoView({ block: "nearest" }); });
    const bd = S.board.filter(Boolean), note = $(".note", el);
    if (bd.length === 1 || bd.length === 2) { $$(".eq", el).forEach(x => { x.textContent = "?"; }); $$(".eqbar i", el).forEach(x => { x.style.width = 0; }); note.textContent = "The flop is three cards. Add all three to see the odds."; return; }
    const e = P.equity(S.hero, S.villain, bd, { iterations: 30000, rng: P.seeded(11) }), w = $$(".eqbar i", el);
    $('[data-e="hero"]', el).textContent = pct(e.equity, 1); $('[data-e="villain"]', el).textContent = pct(1 - e.equity, 1); w[0].style.width = e.win * 100 + "%"; w[1].style.width = e.tie * 100 + "%"; w[2].style.width = e.lose * 100 + "%";
    note.innerHTML = `You win <b>${pct(e.win, 1)}</b>, tie ${pct(e.tie, 1)} and lose ${pct(e.lose, 1)}. ${e.exact ? "Every possible runout counted." : "Dealt 30,000 times, so give or take half a point."}`;
  };
  // while a card is being picked the focus is in the deck, and after that back on the card
  const hold = was => refocus(at ? ".picker .dk.on, .picker .dk:not(:disabled)" : `[data-z="${was[0]}"] [data-i="${was[1]}"]`, el);
  const pick = () => {
    const box = $(".picker", el); box.hidden = !at; if (!at) return; const u = new Set(used()), cur = S[at[0]][at[1]];
    box.innerHTML = `<div class="deck">${P.SUITS.split("").map(s => P.RANKS.split("").reverse().map(r => { const c = r + s, off = u.has(c) && c !== cur; return `<button type="button" class="dk ${s === "h" || s === "d" ? "red" : ""} ${off ? "gone" : ""} ${c === cur ? "on" : ""}" data-c="${c}" ${off ? "disabled" : ""} aria-label="${P.cardName(c)}">${r === "T" ? "10" : r}<i>${P.SYM[s]}</i></button>`; }).join("")).join("")}</div><div class="st-actions">${at[0] === "board" ? '<button type="button" class="st-btn glass small" data-x="clear">Clear the board</button>' : ""}<button type="button" class="st-btn glass small" data-x="close">Close</button></div>`;
    $$(".dk", box).forEach(b => b.onclick = () => { const was = at; S[at[0]][at[1]] = b.dataset.c; const nx = at[0] === "board" ? S.board.indexOf(null) : -1; at = nx >= 0 && nx < 3 ? ["board", nx] : null; draw(); pick(); hold(was); });
    $('[data-x="close"]', box).onclick = () => { const was = at; at = null; draw(); pick(); hold(was); }; const cl = $('[data-x="clear"]', box); if (cl) cl.onclick = () => { S.board = [null, null, null, null, null]; at = null; draw(); pick(); hold(["board", 0]); };
  };
  draw();
});
def("combos", "Count the combinations", "Remove cards you can see", (el, p) => {
  let hnd = p.hand || "AK"; const dead = new Set(p.dead || []);
  const all = h => { const a = P.SUITS.split("").map(s => h[0] + s), b = P.SUITS.split("").map(s => h[1] + s), out = []; if (h[0] === h[1]) return P.combos(a, 2); for (const x of a) for (const y of b) { const su = x[1] === y[1]; if (h[2] === "s" && !su || h[2] === "o" && su) continue; out.push([x, y]); } return out; };
  const opts = [...new Set([hnd, "AK", "AKs", "AKo", "QQ", "AA"])].slice(0, 6);
  el.innerHTML = chips("Hand", opts.map(x => [x, x]), hnd) + `<p class="note">Tap a card you can see to remove it.</p><div class="hand dead"></div><div class="combos"></div><div class="st-tiles"></div>`;
  const draw = () => {
    press($(".st-chips", el), hnd); const rk = hnd[0] === hnd[1] ? [hnd[0]] : [hnd[0], hnd[1]];
    $(".dead", el).innerHTML = rk.flatMap(r => P.SUITS.split("").map(s => card(r + s, "sm " + (dead.has(r + s) ? "dim" : ""), true))).join("");
    $$(".dead [data-card]", el).forEach(b => { b.setAttribute("aria-pressed", String(dead.has(b.dataset.card))); b.onclick = () => { const c = b.dataset.card; dead.has(c) ? dead.delete(c) : dead.add(c); draw(); refocus(`[data-card="${c}"]`, el); }; });
    const a = all(hnd), live = a.filter(c => !c.some(x => dead.has(x)));
    $(".combos", el).innerHTML = a.map(c => `<span class="combo ${c.some(x => dead.has(x)) ? "out" : ""}">${c.map(x => `<span class="${x[1] === "h" || x[1] === "d" ? "red" : ""}">${P.label(x)}</span>`).join("")}</span>`).join("");
    $(".st-tiles", el).innerHTML = big(live.length, "Combinations left") + big(a.length, "With nothing removed");
  };
  $$(".st-chips button", el).forEach(b => b.onclick = () => { hnd = b.dataset.v; draw(); }); draw();
});
def("texture", "Read the flop", "Dry, wet or paired?", el => {
  const next = () => {
    const f = Texture.deal(), t = P.texture(f);
    el.innerHTML = `<div class="hand">${cards(f, { fresh: true })}</div><div class="opts three">${[["dry", "Dry"], ["wet", "Wet"], ["paired", "Paired"]].map(([v, l]) => `<button type="button" class="st-btn glass" data-v="${v}">${l}</button>`).join("")}</div><div class="after" aria-live="polite"></div>`;
    $$("[data-v]", el).forEach(b => b.onclick = () => { $$("[data-v]", el).forEach(x => { x.disabled = true; x.classList.add(x.dataset.v === t.kind ? "right" : x === b ? "wrong" : "rest"); }); $(".after", el).innerHTML = `<div class="feedback"><p><b>${b.dataset.v === t.kind ? "Right." : "Look again."}</b> ${Texture.why(f)}</p></div><div class="st-actions"><button type="button" class="st-btn primary small">Next flop</button></div>`; $(".after button", el).onclick = () => { next(); refocus("[data-v]", el); }; $(".after button", el).focus(); });
  };
  next();
});
// clear-cut flops only, so there is always one fair answer
const Texture = {
  deal(rng) { rng = rng || Math.random; const want = ["dry", "wet", "paired"][Math.floor(rng() * 3)]; for (;;) { const f = P.newDeck(rng).slice(0, 3), t = P.texture(f); if (t.kind !== want) continue; const v = f.map(P.rv).sort((a, b) => b - a); if (want === "dry" && !(t.tags.includes("rainbow") && v[0] - v[1] >= 3 && v[1] - v[2] >= 3 && !(v[0] === 14 && v[1] <= 5))) continue; if (want === "wet" && !(v[0] - v[2] <= 3 && !t.tags.includes("rainbow"))) continue; if (want === "paired" && t.tags.includes("monotone")) continue; return f; } },
  why(f) { const t = P.texture(f), s = t.tags.includes("monotone") ? "All three cards share a suit" : t.tags.includes("two-tone") ? "Two cards share a suit" : "Three different suits"; if (t.kind === "paired") return `The board already holds a pair, so few hands hit it and full houses become possible. ${s}.`; if (t.kind === "wet") return `${s} and the ranks are close together, so many flush and straight draws are out there.`; return `${s} and the ranks are far apart. Hardly any draws are possible, so the best hand now usually stays best.`; }
};
W.Texture = Texture;

/* ---------- tournaments and money ---------- */
// Malmuth-Harville: the chance to finish first is your share of the chips, and so on down
function icm(stacks, prizes) {
  const ev = stacks.map(() => 0);
  const rec = (left, place, prob) => { if (place >= prizes.length || !left.length) return; const tot = left.reduce((a, i) => a + stacks[i], 0); if (!tot) return; for (const i of left) { const q = prob * stacks[i] / tot; if (!q) continue; ev[i] += q * prizes[place]; rec(left.filter(x => x !== i), place + 1, q); } };
  rec(stacks.map((_, i) => i), 0, 1); return ev;
}
W.icmValue = icm;
def("icm", "What is each stack worth?", "Change stacks and prizes", (el, p) => {
  const n = ++uidN; let st = (p.stacks || [5000, 3000, 2000]).slice(), pr = (p.prizes || [50, 30, 20]).slice();
  el.innerHTML = `<div class="icm"></div><p class="note"></p>`;
  const row = (kind, arr, lab) => `<div class="fields"><span class="st-label">${lab}</span>${arr.map((v, i) => `<label><span>${kind === "s" ? "Player " + (i + 1) : ["1st", "2nd", "3rd", "4th", "5th", "6th"][i]}</span><input type="number" inputmode="numeric" min="0" id="icm${n}-${kind}${i}" data-k="${kind}" data-i="${i}" value="${v}"></label>`).join("")}</div>`;
  $(".icm", el).innerHTML = row("s", st, "Chips") + row("p", pr, "Prizes") + `<div class="st-table"><table><thead><tr><th>Player</th><th>Chips</th><th>Prize value</th></tr></thead><tbody></tbody></table></div>`;
  const draw = () => { const v = icm(st, pr), tc = st.reduce((a, b) => a + b, 0) || 1, tp = pr.reduce((a, b) => a + b, 0) || 1; $("tbody", el).innerHTML = st.map((s, i) => `<tr><td>Player ${i + 1}</td><td>${pct(s / tc)}</td><td>${num(v[i])} (${pct(v[i] / tp)})</td></tr>`).join(""); const top = st.indexOf(Math.max(...st)), low = st.indexOf(Math.min(...st)), bent = st[top] > st[low] && st[top] / tc - v[top] / tp > .005;
    $(".note", el).textContent = st.every(s => s === st[0]) ? "Equal stacks are worth the same. Give one player more chips and watch what happens to the prize value." : bent ? "The big stack is worth less than its share of the chips, and the short stack is worth more. That is why losing chips hurts more than winning the same number helps." : "With these numbers each stack is worth about its share of the chips. Pay more than one place, or change the stacks, to see the difference."; };
  $$("input", el).forEach(i => i.addEventListener("input", () => { const v = Math.max(0, +i.value || 0); (i.dataset.k === "s" ? st : pr)[+i.dataset.i] = v; draw(); })); draw();
});
def("bankroll", "How much to set aside", "Pick a game and a comfort level", el => {
  const id = "bk-" + ++uidN, G = { cash: { careful: 40, normal: 25, loose: 15 }, tour: { careful: 100, normal: 60, loose: 40 } }; let g = "cash", c = "normal";
  el.innerHTML = chips("Game", [["cash", "Cash games"], ["tour", "Tournaments"]], g) + chips("Comfort", [["careful", "Careful"], ["normal", "Standard"], ["loose", "Just for fun"]], c) + `<div class="fields"><label for="${id}"><span>One buy-in costs</span><input type="number" inputmode="decimal" min="1" id="${id}" value="20"></label></div><div class="st-tiles"></div><p class="note"></p>`;
  const box = $$(".st-chips", el), draw = () => { press(box[0], g); press(box[1], c); const b = Math.max(0, +$("input", el).value || 0), k = G[g][c]; $(".st-tiles", el).innerHTML = big(k, "Buy-ins to keep") + big(num(k * b), "Total poker money"); $(".note", el).textContent = "These are common rules of thumb. Only set aside money you can afford to lose, and keep it apart from what you live on."; };
  $$("button", box[0]).forEach(b => b.onclick = () => { g = b.dataset.v; draw(); }); $$("button", box[1]).forEach(b => b.onclick = () => { c = b.dataset.v; draw(); }); $("input", el).oninput = draw; draw();
});

function mount(el, id, props) {
  const t = TITLE[id]; if (!t) { el.remove(); return; }
  el.classList.add("st-glass", "st-panel", "widget"); el.innerHTML = `<h2>${t[0]} <small>${t[1]}</small></h2><div class="w-body"></div>`; W[id]($(".w-body", el), props || {});
}
window.Widgets = { mount, def, slider, bindSliders, big, refocus, TITLE, Texture, icm };
})();
