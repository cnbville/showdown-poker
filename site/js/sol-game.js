/* One game: the end of the longer story that Sol tells (tales/sol.js, chip1 to chip8). 2 chairs, 5,000 chips each, and the chip from the Golden Carp in the middle. How Sol plays and what Sol says while playing is in sol.js.
   Nobody stands behind your chair in this game, because Sol sits across from you. So there are no hints and no grades until it is over. Then Sol is your coach again.
   This file is the table (tables.js asks it, like the career and the journey), the end of a game, and the card on Sol's page. mentor.js keeps the score. */
(function () {
"use strict";
const { $, $$, esc, icon, plural, noun } = window.UI, T = window.Tables, Sol = window.Sol, M = window.Mentor, Pe = window.People, St = window.Store, Co = window.Coach, V = window.Speak, pg = () => window.Page, me = 0;
const face = () => Pe.face("sol"), free = S => !!S.said.chip7, day = () => Sol.dayOf(new Date());
// the chip: red, with a fish that has one fin left
const EDGE = Array.from({ length: 8 }, (_, k) => `<rect x="43" y="1.500" width="14" height="12" rx="2" transform="rotate(${k * 45} 50 50)"/>`).join("");
const chip = `<svg class="sol-coin" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="49" fill="#7c1224"/><g fill="#f1eadc">${EDGE}</g><circle cx="50" cy="50" r="36" fill="#a71930"/><circle cx="50" cy="50" r="35" fill="none" stroke="#f1eadc" stroke-width="1.600"/><g fill="#e9c46a"><path d="M25 47c6-12 28-15 41-2l11-7c-3 7-3 11 0 18l-11-7c-13 12-35 10-41-2z"/><path d="M43 36.500c3-8 11-9 16-7-2 3-2 5-1 8z"/></g><circle cx="35" cy="45" r="2.300" fill="#4a0d18"/><path d="M44 41c3 4 3 8 0 12M51 40c3 4 3 10 0 14M58 42c2 3 2 7 0 10" fill="none" stroke="#a71930" stroke-width="1.500" stroke-linecap="round"/><text x="50" y="75" text-anchor="middle" font-size="15" font-weight="800" fill="#f1eadc">5</text></svg>`;
const score = S => `${S.game.w} : ${S.game.n - S.game.w}`, running = () => { const X = T.own("sol"); return X && X.T && !X.rep ? X : null; };
// what the last table remembers of you. Sol stood behind your chair there, so Sol knows it as well
function eye() { try { const L = ["", "-career", "-train", "-place", "-climb"].map(k => { try { return JSON.parse(localStorage.getItem("showdown-table" + k)); } catch (e) { return null; } }).filter(x => x && x.T && Array.isArray(x.T.seats) && Array.isArray(x.T.seats[me].mem) && x.T.seats[me].mem.length).sort((a, b) => (b.at || 0) - (a.at || 0)); return L[0] ? { mem: L[0].T.seats[me].mem, hand: L[0].T.hand } : {}; } catch (e) { return {}; } }
const says = (t, more) => t ? `<div class="sol-say ${more}">${more === "sol-side" ? "" : face()}<div>${more === "sol-side" ? "" : '<b class="sol-name">Sol</b>'}<p>${esc(t)}${V.ear(t)}</p></div></div>` : "";

const table = {
  back: ["sol", "Sol"], alone: "Nobody is standing behind your chair. Sol sits across from you. You hear about your decisions when the game is over.",
  begin() { const S = M.state; if (!free(S)) return null; return { T: Sol.table(eye()), hand: 0, mute: 1, hints: 0, name: "One game", G: { n: 0, said: [], last: 0, folds: 0 }, word: Sol.before(S) }; },
  same: X => !X.rep, lost() { pg().go("sol"); },
  before(X) { X.hand++; if (X.hand > 1) X.word = ""; else V.say(X.word, .9); }, dealt() {}, dice: () => undefined, watch() {},
  ended(X) {
    const t = X.T, S = M.state, now = new Date(), f = Sol.facts(t, { open: T.sees(), g: X.g, now, x: X.sol }), D = window.Dossier; X.sol = Sol.step(X.sol, f, now); Sol.meet(S, f, X.g, now); M.state = S;
    X.G.n++; X.G.folds = f.fold === 0 ? X.G.folds + 1 : 0; X.word = M.much ? Sol.chat(X.G, Sol.across(t, f, X.G), D.hits(X), D.state.work ? D.state.work.id : "") : ""; if (X.word) V.say(X.word, 1.1); if (t.seats[me].place || t.end) X.done = true;
  },
  head(X, H) { const t = X.T, left = t.per - (t.hand - 1) % t.per; return `Hand ${X.hand} · ${H("blinds ")}${Co.chips(t.sb, t.bb)}/${Co.chips(t.bb, t.bb)}${H(` · up in ${plural(left, "hand")}`)}`; },
  top: X => X.hand === 1 && !X.g.length ? says(X.word, "sol-dock") : "", bind() {}, hints: () => false, hint: () => false, last: X => X.done ? "See the result" : "Next hand", ready: () => true, text: () => "",
  news: X => says(X.word, "sol-dock"),
  side(X) { const S = M.state; return `<section class="st-glass st-panel sol-seat"><h2><span class="sol-head">${face()}<span>Sol <small>across from you</small></span></span>${S.game.n ? `<b class="sol-score" aria-label="You ${S.game.w}, Sol ${S.game.n - S.game.w}">${score(S)}</b>` : ""}</h2>${X.word ? says(X.word, "sol-side") : ""}<p class="sol-prize">${chip}<span>${S.chip ? "You have the chip. Whoever takes all the chips has it afterwards." : "The chip lies in the middle. Whoever takes all the chips gets it."}</span></p></section>`; },
  note: () => "Whoever has all the chips gets the one with the fish.", about: () => "", guessed() {}, rule: () => `A game for two against Sol, the coach of this school, who has watched the student play for a long time and adapts. ${Sol.CHIPS.toLocaleString("en-US")} chips each, the blinds go up every ${Sol.PER} hands. The prize is an old chip from a place where Sol once worked. In this game the student gets no hints.`,
  quit: () => "Get up", go(X, b) { b.onclick = () => { location.hash = "sol"; }; },
  over(root, X) { finish(root, X); }
};

/* ---------- the end of a game ---------- */
function finish(root, X) {
  T.stop(); if (!X.rep) { const S = M.state, won = X.T.seats[me].place === 1; X.rep = Sol.settle(S, won, day()); M.state = S; T.save(); St.addXp(won ? 40 : 10); V.say(X.rep.t, 1); }
  const S = M.state, R = X.rep, pc = T.score(X), bad = T.worst(X.hands), title = R.won ? R.had ? "You keep the chip" : "The chip is yours" : R.had ? "Sol takes the chip back" : "The chip stays with Sol";
  window.Ask.item = { kind: "session", name: "Your game against Sol", get text() { return `The student is looking at the end of a game for two against you, Sol. ${table.rule()} The student has ${R.won ? "won" : "lost"} it after ${plural(X.hands.length, "hand")}. ${X.moves ? `${pc}% of the decisions match the best move.` : ""} Games so far: the student ${S.game.w}, Sol ${S.game.n - S.game.w}.${bad.length ? `\nThe hands with the most expensive doubtful moves:\n\n${bad.slice(0, 3).map(({ h }) => T.told(h.r, h.g)).join("\n\n")}` : ""}`; }, ask: ["What costs me the most?", "What did I do well?", "How do I play with 2 chairs?"] };
  root.innerHTML = `<header class="crumbs table-head"><a class="st-btn glass small back" href="#sol">${icon("left")}Sol</a><h1>One game</h1></header>
    <section class="sol-end${R.won ? " won" : ""}"><div class="sol-toss">${chip}</div><div class="sol-out"><span class="st-label">After ${plural(X.hands.length, "hand")}</span><h2>${title}</h2>${says(R.t, "sol-last")}<div class="sol-nums"><div><b>${S.game.w}</b><small>${noun(S.game.w, "game")} for you</small></div><div><b>${S.game.n - S.game.w}</b><small>${noun(S.game.n - S.game.w, "game")} for Sol</small></div>${X.moves ? `<div><b>${pc}<i>%</i></b><small>of ${plural(X.moves, "decision")} like the coach</small></div>` : ""}</div><div class="st-actions"><button type="button" class="st-btn primary" data-sg="new">Once more</button><a class="st-btn glass" href="#sol">Sol's page</a>${window.Ask.state === "off" ? "" : `<button type="button" class="st-btn glass" data-ask="Go through this game with me. What did I do well, and what costs me the most?">${icon("chat")}Talk it through</button>`}</div></div></section>
    <section class="st-glass st-panel"><h2>${bad.length ? T.second() : "Hands worth a second look"}</h2><p class="note">${bad.length ? "Sol has got up and stands behind your chair again. These are the places." : "None. There is nothing that Sol would have done another way."}</p>${bad.length ? `<div class="st-rows">${bad.map(({ h, m }) => T.handRow(h, `#hand-o${h.no}`, m)).join("")}</div>` : ""}</section>`;
  $('[data-sg="new"]', root).onclick = () => { T.open(root, "sol", {}); window.scrollTo(0, 0); }; window.scrollTo(0, 0); const h = $("h1", root); h.tabIndex = -1; h.focus({ preventScroll: true });
}

/* ---------- on Sol's page, as soon as the story is that far ---------- */
function card(S) {
  if (!free(S)) return ""; const X = running(), n = S.game.n;
  return `<section class="st-glass st-panel sol-game">${chip}<div><h2>One game</h2><p>2 chairs, ${Sol.CHIPS.toLocaleString("en-US")} chips each, and this one in the middle. The blinds go up every ${Sol.PER} hands. Nobody stands behind your chair, and there are no hints. When it is over, Sol goes through your decisions with you.</p>${n ? `<p class="sol-stand"><b>${score(S)}</b><span>${S.chip ? `The chip has been with you since ${M.dayName(S.chip)}.` : "The chip is in Sol's pocket."}</span></p>` : ""}<div class="st-actions"><button type="button" class="st-btn primary" data-sg="go">${X ? `Go on with hand ${X.hand}` : n ? "Once more" : "Sit down"}</button></div></div></section>`;
}
function bind(view) { const b = $('[data-sg="go"]', view); if (b) b.onclick = () => { if (!running()) T.start("sol", {}); location.hash = "sol-game"; }; }

(window.PAGES = window.PAGES || []).push({ re: /^sol-game$/, tab: "you", run() { if (!free(M.state)) return pg().go("sol"); const { view, room, light } = pg(); light("#0d4a45", "#5a1420"); view.innerHTML = room('<div id="table"></div>', "page-room table-room"); T.open($("#table"), "sol"); } });
window.SolGame = { table, card, bind, chip };
})();
