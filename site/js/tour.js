/* A walk around the table for somebody who sits down for the first time. One part after the other gets a ring and a few plain words.
   It never starts by itself: newcomers get an offer at the table, and the table settings have it for everybody. */
(function () {
"use strict";
const { $, $$, md, icon } = window.UI, KEY = "showdown-tour";
let now = null; // { box, list, i, done }
const taken = k => { try { return !!localStorage.getItem(k || KEY); } catch (e) { return true; } }, OMAHA = KEY + "-omaha"; let kept = KEY;
const wanted = () => window.Lesson.isNew() && !taken();
// a line over the buttons of a table. The first time at an Omaha table is a first time for everybody
const offer = T => T && T.game ? taken(OMAHA) ? "" : '<p class="tour-offer"><span>4 cards, and exactly 2 of them count.</span> <button type="button" class="linkish" data-tour="">Show me around</button></p>' : wanted() ? '<p class="tour-offer"><span>First time at a table?</span> <button type="button" class="linkish" data-tour="">Show me around</button></p>' : "";

/* ---------- the walk ---------- */
// list: { at, h, p } with a function that finds the part, a heading and the words. A part that is not on the page is left out
function start(list, done) {
  stop(); list = list.filter(x => x.at()); if (!list.length) return;
  const box = document.createElement("dialog"); box.className = "tour"; box.setAttribute("aria-labelledby", "to-h");
  box.innerHTML = `<i class="to-ring"></i><div class="to-card"><div class="to-text" aria-live="polite"><h2 id="to-h"></h2><p></p></div><div class="to-foot"><span class="count"></span><button type="button" class="st-btn glass small" data-t="back">Back</button><button type="button" class="st-btn primary small" data-t="next"></button></div><button type="button" class="st-icon-btn sm" data-t="stop" aria-label="Close">${icon("x")}</button></div>`;
  document.body.append(box); now = { box, list, i: 0, done };
  $$("[data-t]", box).forEach(b => b.onclick = () => ({ back: () => show(now.i - 1), next: () => show(now.i + 1), stop })[b.dataset.t]());
  box.oncancel = e => { e.preventDefault(); stop(); };
  box.onkeydown = e => { const to = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (to && !e.repeat && now.i + to >= 0) { e.preventDefault(); show(now.i + to); } };
  addEventListener("resize", place); addEventListener("scroll", place, { passive: true }); addEventListener("hashchange", stop); box.showModal(); show(0); $('[data-t="next"]', box).focus({ preventScroll: true });
}
function stop() {
  if (!now) return; const { box, done } = now; now = null; removeEventListener("resize", place); removeEventListener("scroll", place); removeEventListener("hashchange", stop);
  try { localStorage.setItem(KEY, "1"); localStorage.setItem(kept, "1"); } catch (e) {} kept = KEY; box.close(); box.remove(); if (done) done();
}
function show(i) {
  if (i >= now.list.length) return stop(); now.i = i; const { box, list } = now, x = list[i], e = x.at(), r = e.getBoundingClientRect();
  $("h2", box).textContent = x.h; $("p", box).innerHTML = md(x.p); $(".count", box).textContent = `${i + 1} of ${list.length}`; $('[data-t="next"]', box).textContent = i + 1 < list.length ? "Next" : x.end || "Play"; $('[data-t="back"]', box).hidden = !i;
  if (document.activeElement !== $('[data-t="next"]', box) && !i) $('[data-t="next"]', box).focus({ preventScroll: true });
  // the part goes to the end of the screen, so that the card has room over it
  const low = innerHeight - $(".phonebar").offsetHeight - 16; if (r.bottom > low) scrollBy(0, r.bottom - low); else if (r.top < 70) scrollBy(0, r.top - 90);
  // a phone on its side: no room for the card anywhere, so the part goes up to the head of the page
  if (!place() && now) { scrollBy(0, e.getBoundingClientRect().top - 90); place(); }
}
// the card stands under the part, over it or beside it: where there is room. Without any it goes to the end of the screen where it hides less, and the answer is false
function place() {
  if (!now) return; const e = now.list[now.i].at(); if (!e) return stop(); const r = e.getBoundingClientRect(), ring = $(".to-ring", now.box), c = $(".to-card", now.box), w = c.offsetWidth, h = c.offsetHeight, pad = 7, gap = pad + 13, W = document.documentElement.clientWidth, H = innerHeight, within = (x, size, all) => Math.max(12, Math.min(all - size - 12, x));
  ring.style.cssText = `left:${r.left - pad}px;top:${r.top - pad}px;width:${r.width + 2 * pad}px;height:${r.height + 2 * pad}px`;
  const under = within(r.bottom + gap, h, H), over = within(r.top - gap - h, h, H), right = r.right + gap, left = r.left - gap - w; let x = within(r.left + r.width / 2 - w / 2, w, W), y = under, room = true;
  if (under < r.bottom + pad + 3) { y = over; if (over + h > r.top - pad - 3) { if (right + w <= W - 12 || left >= 12) { y = within(r.top + r.height / 2 - h / 2, h, H); x = right + w <= W - 12 ? right : left; } else { room = false; if (r.bottom - under < over + h - r.top) y = under; } } }
  c.style.left = `clamp(12px + env(safe-area-inset-left, 0px), ${x}px, 100vw - ${w + 12}px - env(safe-area-inset-right, 0px))`; c.style.top = y + "px"; return room;
}

/* ---------- what there is to see ---------- */
const MOVES = "**Fold** gives your cards up. **Call** pays as much as the others did. **Raise** pays more, and everybody else has to answer. As long as nobody has bet, you can **check** and stay in for free, or **bet**, and the others have to pay to stay in.";
const CARDS = { h: "Your two cards", p: "Only you see these two. Everybody at the table has two cards of their own." }, BOARD = "Up to five cards land here, face up. They belong to everybody. First come three at once, called the **flop**, then a fourth and a fifth.";
const HOLD = (first, name) => first ? `This line names ${name ? "these" : "your"} two cards. **Suited** means both have the same suit, **offsuit** means they have not. After the flop it says what ${name ? name + " has" : "you have"}, such as a pair. A tap opens the ten hands, the strongest first.` : `This line says what ${name ? name + " has" : "you have"} right now. A tap opens the ten hands, the strongest first, with ${name ? "this one" : "yours"} marked.`;
// the same at an Omaha table
const FOUR = { h: "Your four cards", p: "Only you see these four, and everybody has four of their own. Your hand is always exactly **2** of them with exactly **3** of the shared cards, never more and never fewer." }, HOLD4 = first => first ? "This line names your four cards and says which of them share a suit. After the flop it says what the best 2 of them make, such as a pair. A tap opens the ten hands, the strongest first." : HOLD(false);
// the cards of the others: closed while a hand goes on, open when it is over (sight.js). The step points at the cards of the seat from the step before, or of anybody still in the hand
const EYE = at => ({ at, h: "Their cards", p: "They stay face down while a hand goes on. When it is over, you see everybody's cards, even of the players who folded, and who bet with a weak hand, which is called a **bluff**. You can switch this off under Table settings." });
// the full table: one that somebody wins, a tournament, or the hand of a friend to vote on. Then the name of the friend comes along
function table(T, me, name) {
  // the seat that stands for all the others: on the far side, where the card has room under it, still in the hand and without the disc
  const FAR = ":is(.s2, .s3, .s4)", SEAT = ".plate:is([data-seat], [data-pos])", foe = () => [FAR + ":not(.out)", FAR, ""].flatMap(c => $$(`.sp:not(.me)${c} ${SEAT}`)).find(x => !$(".dl", x)) || $(".sp:not(.me) " + SEAT);
  const O = window.Oval, C = window.Coach.chips, two = O.players(T) === 2, one = s => $(s), four = !!T.game && !name, who = () => { const d = foe().dataset; return T.seats.find((s, i) => d.pos ? s.pos === d.pos : i === +d.seat) || {}; };
  kept = four ? OMAHA : KEY; return [
    { at: () => one(".sp.me .hand"), ...(four ? FOUR : name ? { h: "The two cards of " + name, p: `Everybody at the table has two cards of their own. The others did not see these two, and ${name} did not see theirs.` } : CARDS) },
    { at: () => one(".mid .hand"), h: "The shared cards", p: BOARD }, { at: () => one(".mid .made .held"), h: name ? `What ${name} has` : "What you have", p: four ? HOLD4(!T.board.length) : HOLD(!T.board.length, name) },
    { at: () => one(".mid .pot"), h: "The pot", p: `All the chips that are bet go in here. Whoever wins the hand takes them.${four ? " Nobody can bet more than what is in the pot, and that is called **pot-limit**." : ""}` },
    { at: foe, h: "The other players", get p() { const s = who(); return `Under the name you see how many chips somebody has. ${T.ko && !name ? "Whoever has none left is out. " : ""}The letters are the seat: ${O.seat(s.pos, O.players(T))} Tap a seat to hear what its letters mean${name ? "" : " and how that player plays"}.`; } },
    ...(name ? [] : [EYE(() => { const f = foe(); return [f && $(".hand", f.parentElement), ...$$(".sp:not(.me):not(.out) .hand"), one(".tb-felt > .sight:not([hidden])")].find(x => x && x.offsetWidth) || f; })]),
    { at: () => one(".dl"), h: "The dealer button", p: `${two ? "With two players, the one with this disc puts in the small blind and the other one the big blind" : "The next two seats after this disc put in the first chips, the small blind and the big blind"}: ${C(T.sb, T.bb)} and ${C(T.bb, T.bb)} here. ${T.up && !name ? "They double each time somebody leaves the table. " : ""}After every hand the disc moves one seat to the left, so everybody pays in turn.` },
    ...(name ? [{ at: () => one("#post-dock .action-bar"), h: "Your vote", end: "Vote", p: `${MOVES} What would you do in this seat? After your vote you see what ${name} did and what the coach says.` }] : moves(one))
  ];
}
function moves(one) {
  return [
    { at: () => one("#tb-dock .action-bar") || one("#tb-dock"), h: "Your moves", p: MOVES + (one("#tb-dock .sizer") ? " The slider sets how much you raise." : one("#tb-dock .action-bar") ? "" : " The buttons appear here when it is your turn.") },
    { at: () => [one('#tb-dock [data-go="hint"]'), one(".side-coach")].find(x => x && x.offsetWidth), h: "The coach", p: one('#tb-dock [data-go="hint"]') ? "Not sure? **Hint** tells you what the coach would do, and why. After every move you hear how good it was, and what would have been better." : "The coach tells you how good your moves were, and why." }
  ];
}
// the practice table: you against one opponent
function practice(G, root) {
  const O = window.Oval, one = s => $(s, root), hand = k => () => $$(".felt .hand", root)[k];
  return [
    { at: hand(2), ...CARDS }, { at: hand(1), h: "The shared cards", p: BOARD }, { at: () => one(".felt .held"), h: "What you have", p: HOLD(!G.board.length) },
    { at: hand(0), h: "Your opponent", p: "At this table you play a match against one opponent. The others have folded already. You see these cards when the hand is over." },
    { at: () => one(".log"), h: "This hand", p: "Every move of the hand is listed here. When the hand is over, a bet with a weak hand is marked here. Such a bet is called a **bluff**." },
    { at: () => one(".st-now .st-mark"), h: "Your seat", p: `These letters say where you sit. ${O.seat(G.pos, 6)} After every hand you sit somewhere else.` },
    { at: () => one(".felt .pot"), h: "The pot", p: "All the chips that are bet go in here. Before the cards come, two seats have to put in the first chips: the **small blind** pays 1, the **big blind** 2. Whoever wins the hand takes the pot." },
    { at: () => one(".action-bar"), h: "Your moves", p: MOVES }, { at: () => one('[data-go="hint"]'), h: "The coach", p: "Not sure? **Hint** tells you what the coach would do, and why. After every move you hear how good it was, and what would have been better." }
  ];
}
window.Tour = { start, stop, offer, table, practice, get on() { return !!now; } };
})();
