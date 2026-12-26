/* The opponents' cards: a switch that opens them at the tables against the computer, with everybody's chance to win and a count of the bluffs.
   A decision that somebody makes with open cards does not count for the score, so the tables ask here whether they are open. */
(function () {
"use strict";
const { $, esc, icon, pct } = window.UI, Tb = window.Table, B = window.Bots, KEY = "showdown-open", read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, keep = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
// no: closed. after: they open as soon as you have folded or the hand is over. yes: always open
const MODES = [["no", "Hidden"], ["after", "After I fold"], ["yes", "Open"]];
let mode = MODES.some(m => m[0] === read(KEY)) ? read(KEY) : "no", before = "no", again = read(KEY + "-review");
function set(m) { if (m === "yes" && mode !== "yes") before = mode; mode = m; keep(KEY, m); }
// strict: a table whose result counts, The climb and the challenge. Nobody sees cards there before the own decision. free: you have folded, or the hand is over
const at = strict => strict && mode === "yes" ? "after" : mode, open = (strict, free) => at(strict) === "yes" || at(strict) === "after" && !!free;
// the button on the table opens them or closes them again
function flip(strict, free) { set(!open(strict, free) ? strict ? "after" : "yes" : mode === "yes" && !strict && !(free && before === "after") ? before : "no"); }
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
// your chance and the price in one sentence. need: how often a call has to win, 0 when checking is free, null when it is not your turn
function risk(E, need) {
  if (E >= 1) return "You cannot lose this hand any more."; const a = E <= 0 ? "You can only win if they fold" : `You win ${chance(E)} of the time from here`; if (need == null) return a + "."; if (!need) return `${a}, and checking is free.`;
  return `${a}, and a call needs ${pct(need)}. Against these cards that is ${E > need + .02 ? "a good price" : E < need - .02 ? "too expensive" : "an even price"}.`;
}

/* ---------- the bluffs ---------- */
// bl: { seat: [bets and raises after the flop, the bluffs among them] }. It counts from the first hand on, whether the cards are open or not
function note(bl, T) { const e = T.log[T.log.length - 1]; if (!e || !e.s || e.a !== "bet" && e.a !== "raise") return; const x = bl[e.i] = bl[e.i] || [0, 0]; x[0]++; if (B.bluffed(T, e)) x[1]++; }
// the same without the hand that is still going on: as long as its cards are closed, the count must not tell
function sofar(bl, T, i, closed) { const x = (bl && bl[i] || [0, 0]).slice(); if (closed) T.log.forEach(e => { if (e.i === i && e.s && (e.a === "bet" || e.a === "raise")) { x[0]--; if (B.bluffed(T, e)) x[1]--; } }); return x; }
const share = x => x[0] > 0 ? `${x[1]} of ${x[0]}` : "\u2013";
// what is usual for this kind of player, over thousands of hands
const usual = k => { const p = B.BLUFFS[k]; return p == null ? "" : p < .05 ? "almost none" : `about ${Math.round(p * 10)} in 10`; };

// a list of players. L: { b: name, s: a few words, v: what stands on the right, p: 0 to 1 for a bar, me: is it you }. slim: the words stand beside the name, not under it
const rows = (L, slim) => `<ul class="sg-rows${slim ? " slim" : ""}">${L.map(x => `<li class="${x.me ? "me" : ""}"><b>${esc(x.b)}</b><small>${esc(x.s)}</small><span>${esc(x.v)}</span>${x.p == null ? "" : `<i style="--p:${Math.round(x.p * 100)}"></i>`}</li>`).join("")}</ul>`;
window.Sight = { MODES, set, at, open, flip, button, paint, odds, chance, labels, risk, note, sofar, share, usual, rows, get review() { return again == null ? mode !== "no" : again === "1"; }, set review(on) { again = on ? "1" : "0"; keep(KEY + "-review", again); } };
})();
