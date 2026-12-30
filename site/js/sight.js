/* The opponents' cards after the hand: a switch at the tables against the computer. When a hand is over everybody's cards open, also of those who folded,
   with every bluff marked and counted, and your chance at each of your decisions against the cards they really held. During a hand they stay closed, so every decision counts. */
(function () {
"use strict";
const { $, esc, icon, pct } = window.UI, Tb = window.Table, B = window.Bots, KEY = "showdown-open", read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, keep = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
// after: they open when the hand is over. no: they stay closed. Until 3.10 "yes" opened them during the hand too: that is "after" now, and so is no choice at all
const MODES = [["after", "After the hand"], ["no", "Hidden"]];
let mode = read(KEY) === "no" ? "no" : "after", again = read(KEY + "-review");
function set(m) { mode = m === "no" ? "no" : "after"; keep(KEY, mode); }
// over: the hand is over. The first argument is left from the time when The climb and the challenge had rules of their own
const at = () => mode, open = (strict, over) => mode === "after" && !!over;
// the button under the table, there only when a hand is over: it opens them or closes them again, for this hand and the next ones
function flip() { set(mode === "no" ? "after" : "no"); }
const words = on => `${icon(on ? "shut" : "eye")}<span>${on ? "Hide" : "Show"} <span class="hide-s">their </span>cards</span>`;
const button = (id, on) => `<button type="button" class="sight${on ? " on" : ""}" id="${id}">${words(on)}</button>`;
// the button stays the same one while the table under it is drawn again, so that no tap gets lost
function paint(b, on) { if (b.classList.contains("on") !== on) { b.classList.toggle("on", on); b.innerHTML = words(on); } }
// the key O presses it, at every table that has one
document.addEventListener("keydown", e => {
  if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || String(e.key).toLowerCase() !== "o" || /textarea|select/i.test(e.target.tagName) || e.target.tagName === "INPUT" && e.target.type !== "range" || $("dialog[open]")) return;
  const b = $(".tb-felt > .sight"); if (b && !b.hidden) { e.preventDefault(); b.click(); }
});

/* ---------- the chance to win ---------- */
// the table is drawn again after every move, and the cards change seldom
let memo = { key: "", v: [] };
function odds(T) { const key = T.seats.map(s => s.fold ? "-" : s.cards.join("")).join() + T.board.join(""); if (memo.key !== key) memo = { key, v: Tb.odds(T) }; return memo.v; }
// 0% and 100% only when it is certain
const chance = x => (x <= 0 ? 0 : x >= 1 ? 100 : Math.min(99, Math.max(1, Math.round(x * 100)))) + "%";
// what stands on the seats
const labels = T => odds(T).map((x, i) => T.seats[i].fold ? "" : chance(x));
// after the hand, for one decision of yours: the price of a call against what their real cards were worth. a: what you did, need: how often a call had to win, 0 when it cost nothing
function then(a, E, need) {
  if (!need || a !== "call" && a !== "fold") return ""; const k = E > need + .02 ? 1 : E < need - .02 ? -1 : 0;
  return a === "call" ? `It needed ${pct(need)}: ${["too expensive", "an even price", "a good price"][k + 1]} against these cards` : `A call needed ${pct(need)}: against these cards it ${["would have lost chips", "was close", "would have paid"][k + 1]}`;
}

/* ---------- the bluffs ---------- */
// bl: { seat: [bets and raises after the flop, the bluffs among them] }. It counts from the first hand on, whether the cards are open or not
function note(bl, T) { const e = T.log[T.log.length - 1]; if (!e || !e.s || e.a !== "bet" && e.a !== "raise") return; const x = bl[e.i] = bl[e.i] || [0, 0]; x[0]++; if (B.bluffed(T, e)) x[1]++; }
// the same without the hand that is still going on: as long as its cards are closed, the count must not tell
function sofar(bl, T, i, closed) { const x = (bl && bl[i] || [0, 0]).slice(); if (closed) T.log.forEach(e => { if (e.i === i && e.s && (e.a === "bet" || e.a === "raise")) { x[0]--; if (B.bluffed(T, e)) x[1]--; } }); return x; }
const share = x => x[0] > 0 ? `${x[1]} of ${x[0]}` : "\u2013";
// what is usual for this kind of player, over thousands of hands
const usual = k => { const p = B.BLUFFS[k]; return p == null ? "" : p < .07 ? "almost none" : `about ${Math.round(p * 10)} in 10`; };

// a list of players. L: { b: name, s: a few words, v: what stands on the right, p: 0 to 1 for a bar, me: is it you }. slim: the words stand beside the name, not under it
const rows = (L, slim) => `<ul class="sg-rows${slim ? " slim" : ""}">${L.map(x => `<li class="${x.me ? "me" : ""}"><b>${esc(x.b)}</b><small>${esc(x.s)}</small><span>${esc(x.v)}</span>${x.p == null ? "" : `<i style="--p:${Math.round(x.p * 100)}"></i>`}</li>`).join("")}</ul>`;
window.Sight = { MODES, set, at, open, flip, button, paint, odds, chance, labels, then, note, sofar, share, usual, rows, get review() { return again == null ? mode !== "no" : again === "1"; }, set review(on) { again = on ? "1" : "0"; keep(KEY + "-review", again); } };
})();
