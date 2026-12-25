/* The oval table seen from one seat: one drawing for the full table, the replay, the hands to watch and the table with friends. */
(function () {
"use strict";
const { $, $$, esc, card, capital } = window.UI, Tb = window.Table, P = window.Poker, B = window.Bots, { chips } = window.Coach;
// where each player sits when fewer than six are at the table. 0 is the bottom, then clockwise
const PLACE = { 2: [0, 3], 3: [0, 2, 4], 4: [0, 2, 3, 4], 5: [0, 1, 2, 4, 5], 6: [0, 1, 2, 3, 4, 5] };
const STREET = ["Before the flop", "Flop", "Turn", "River"];
const slotOf = (T, me, i) => PLACE[T.seats.length][(i - me + T.seats.length) % T.seats.length];
// a move in words: short on the seat, longer in the log
function word(e, bb, long) {
  const n = chips(e.to, bb), all = e.all ? long ? ", all-in" : " all-in" : "";
  return ({ sb: long ? `posts the small blind, ${n}` : "Small blind", bb: long ? `posts the big blind, ${n}` : "Big blind", ante: long ? `pays an ante of ${chips(e.n, bb)}` : "Ante", fold: long ? "folds" : "Folds", check: long ? "checks" : "Checks", call: long ? `calls ${chips(e.n, bb)}${all}` : e.all ? "Calls all-in" : `Calls ${chips(e.n, bb)}`, bet: long ? `bets ${n}${all}` : e.all ? "All-in" : `Bets ${n}`, raise: long ? `raises to ${n}${all}` : e.all ? "All-in" : `Raises to ${n}` })[e.a] || "";
}
// the last thing each seat did: moves of this street, folds of any street
function said(T) { const o = {}; T.log.forEach(e => { if (e.i < 0 || e.a === "ante") return; if (e.s === T.street || e.a === "fold") o[e.i] = e; }); return o; }

/* o.me: the seat at the bottom. o.show: seats whose cards are open. o.fresh: cards that deal in. o.hl: the five cards that won.
   o.hide: keep the playing styles secret. o.note: text per seat instead of the last move. o.you: false when nobody at the bottom is you */
function html(T, o) {
  o = o || {}; const me = o.me || 0, own = o.you !== false, show = o.show || (() => false), fresh = o.fresh || new Set(), hl = o.hl || null, last = said(T), bb = T.bb, over = T.over, live = T.seats.filter(s => s.pos).length, res = over && T.result;
  const cls = c => (hl ? hl.includes(c) ? "hl" : "dim" : "") + (fresh.has(c) ? " deal" : "");
  const seats = T.seats.map((s, i) => {
    const k = slotOf(T, me, i), mine = i === me, gone = !s.pos, open = !gone && s.cards.length === 2 && (mine || show(i)), out = !gone && s.fold, turn = T.turn === i && !over, net = res ? res.net[i] : 0, won = res && res.pots.some(p => !p.back && p.win.includes(i)), e = last[i];
    const line = o.note && o.note[i] ? o.note[i] : gone ? s.place ? `Out, ${nth(s.place)}` : "Sitting out" : won ? `Wins ${chips(res.pots.reduce((a, p) => a + (p.back || !p.win.includes(i) ? 0 : Math.floor(p.size / p.win.length)), 0), bb)}` : e ? word(e, bb) : turn ? "Thinking" : !mine && !o.hide && B.STYLES[s.style] ? B.STYLES[s.style].name : mine && own ? "Your seat" : "";
    const hand = gone ? "" : open ? `<div class="hand open">${s.cards.map(c => card(c, cls(c) + (mine ? " lg" : ""))).join("")}</div>` : !s.fold && s.pos ? `<div class="hand shut">${card("back", fresh.size && !T.street ? "deal" : "") + card("back", fresh.size && !T.street ? "deal" : "")}</div>` : "";
    return `<div class="sp s${k}${mine ? " me" : ""}${turn ? " turn" : ""}${out || gone ? " out" : ""}${won ? " won" : ""}${open ? " shown" : ""}">${hand}<${o.tap && !mine && !gone ? `button type="button" data-seat="${i}" aria-label="${esc(s.name)}, ${esc(line)}. What do we know about this player?"` : "div"} class="plate"><span class="pl-top"><b>${esc(mine && own ? "You" : s.name)}</b>${s.pos ? `<i>${s.pos}</i>` : ""}</span><span class="stk">${gone ? "" : s.stack ? chips(s.stack, bb) : over ? "0" : "All-in"}</span><small>${esc(line)}</small>${T.btn === i && live ? '<span class="dl" title="Dealer button" role="img" aria-label="Dealer button">D</span>' : ""}</${o.tap && !mine && !gone ? "button" : "div"}></div>${s.in && !over ? `<span class="bt b${k}"><span class="chip"></span>${s.in >= 1e4 ? Math.round(s.in / 100) / 10 + "K" : chips(s.in, bb)}</span>` : ""}`;
  }).join("");
  const board = T.board.slice(); while (board.length < 5) board.push(null);
  return `<div class="tbl n${T.seats.length}"><div class="cloth"></div><div class="mid"><span class="pot"><span class="chip"></span>Pot ${chips(over && res ? res.pots.reduce((a, p) => a + (p.back ? 0 : p.size), 0) : Tb.pot(T), bb)}</span><div class="hand">${board.map(c => c ? card(c, cls(c)) : card(null)).join("")}</div><span class="made">${o.under || ""}</span></div>${seats}</div>`;
}
// what the player at the bottom holds, for the line under the shared cards. A tap on it opens the list of all hands with this one marked
function holds(T, i, o) {
  const s = T.seats[i], c = s && s.pos ? s.cards : [], b = T.board; o = o || {}; if (c.length < 2 || s.fold) { window.Ranks.mark(""); return s && s.pos && s.fold ? "You folded" : ""; }
  return window.Ranks.held(b.length ? `${o.lead || "You have"} <b>${esc(window.Coach.describe(c, b))}</b>` : `<b>${esc(capital(P.codeWords(P.codeOf(c))))}</b>`, [...c, ...b], o.who);
}
const nth = n => n + (["th", "st", "nd", "rd"][n] || "th");

/* ---------- who won, in one sentence ---------- */
// name: how a seat is called in the sentence
function result(T, me) {
  const r = T.result, bb = T.bb, main = r.pots.filter(p => !p.back), who = i => i === me ? "You" : T.seats[i].name, list = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]; if (!main.length) return "";
  if (!r.show) { const w = main[0].win[0]; return `${who(w)} ${w === me ? "win" : "wins"} ${chips(main[0].size, bb)}. Everybody else folded.`; }
  return main.map((p, k) => { const n = p.win.length, name = r.res[p.win[0]] ? ` with ${r.res[p.win[0]].name.toLowerCase().replace(/^(pair|straight|flush|full|royal)/, "a $1")}` : "", pot = main.length > 1 ? k ? "the side pot of " : "the main pot of " : ""; return n > 1 ? `${list(p.win.map(who))} split ${pot}${chips(p.size, bb)}${name}.` : `${who(p.win[0])} ${p.win[0] === me ? "win" : "wins"} ${pot}${chips(p.size, bb)}${name}.`; }).join(" ");
}
// the five cards that won the main pot
const winners = T => { const p = T.result && T.result.show && T.result.pots.find(x => !x.back); return p && T.result.res[p.win[0]] ? T.result.res[p.win[0]].cards : null; };

/* ---------- the moves so far as a list ---------- */
const MARK = ["PRE", "FLOP", "TURN", "RIV"];
function log(T, me) {
  const you = { posts: "post", pays: "pay", folds: "fold", checks: "check", calls: "call", bets: "bet", raises: "raise" }, rows = T.log.map(e => {
    if (e.i < 0) return { s: e.s, t: `${STREET[e.s]}: ${e.cards.map(P.label).join(" ")}`, deal: true }; const w = word(e, T.bb, true); return { s: e.s, t: e.i === me ? "You " + w.replace(/^\w+/, x => you[x] || x) : `${T.seats[e.i].name} ${w}`, me: e.i === me };
  });
  return rows;
}
const logHTML = (T, me) => `<ol class="st-feed log">${log(T, me).map((r, k, a) => `<li class="${r.deal ? "deal-row" : ""} ${k === a.length - 1 ? "now" : ""}"><span class="st-mark">${MARK[r.s]}</span><b>${esc(r.t)}</b></li>`).join("")}</ol>`;

window.Oval = { html, holds, word, said, result, winners, log, logHTML, slotOf, nth, STREET };
})();
