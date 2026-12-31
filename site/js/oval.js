/* The oval table seen from one seat: one drawing for the full table, the replay, the hands to watch and the table with friends. */
(function () {
"use strict";
const { $, $$, esc, card, capital } = window.UI, Tb = window.Table, P = window.Poker, B = window.Bots, { chips } = window.Coach, knows = id => window.Page.knows(id);
// where each player sits when fewer than six are at the table. 0 is the bottom, then clockwise
const PLACE = { 2: [0, 3], 3: [0, 2, 4], 4: [0, 2, 3, 4], 5: [0, 1, 2, 4, 5], 6: [0, 1, 2, 3, 4, 5] };
const STREET = ["Before the flop", "Flop", "Turn", "River"];
const slotOf = (T, me, i) => PLACE[T.seats.length][(i - me + T.seats.length) % T.seats.length];
// what the letters on a seat stand for. n: how many players are in the hand
const SEAT = { UTG: "**UTG** is under the gun, the seat after the big blind. It acts first before the flop.", HJ: "**HJ** is the hijack, two seats before the button.", CO: "**CO** is the cutoff, the seat before the button.", BTN: "**BTN** is the button, the seat of the dealer. It acts last after the flop, which is the best place to be.",
  SB: "**SB** is the small blind, the seat after the button. It pays the smaller forced bet and acts first after the flop.", BB: "**BB** is the big blind. It pays the larger forced bet and acts last before the flop." };
const seat = (pos, n) => pos === "BTN" && n === 2 ? "**BTN** is the button, the seat of the dealer. With two players it also pays the small blind. It acts first before the flop and last after it." : SEAT[pos] || "";
const players = T => T.seats.filter(s => s.pos).length;
// how somebody plays, in the words of the lesson about it or in plain ones. With a name in front it becomes a sentence
const style = k => { const y = B.STYLES[k]; return y ? knows("read-player-types") ? y.name : y.plain : ""; };
// somebody who thinks (mind.js) is called that on the seat, whatever the style
const kind = s => s.mind ? "Thinker" : style(s.style);
const styled = (name, k) => knows("read-player-types") ? `${name} is ${style(k).toLowerCase()}` : `${name} ${style(k).toLowerCase()}`;
// a hand in words that the student knows
const theirs = (hole, board) => inWords(hole, board).replace(/\byour\b/g, "their"), inWords = (hole, board) => board.length ? window.Coach.describe(hole, board, !knows("post-what-you-have")) : hole.length > 2 ? window.Omaha.startWords(hole) : P.codeWords(P.codeOf(hole));
// a move in words: short on the seat, longer in the log
function word(e, bb, long) {
  const n = chips(e.to, bb), all = e.all ? long ? ", all-in" : " all-in" : "";
  return ({ sb: long ? `posts the small blind, ${n}` : "Small blind", bb: long ? `posts the big blind, ${n}` : "Big blind", ante: long ? `pays an ante of ${chips(e.n, bb)}` : "Ante", bomb: long ? `puts in ${n} before the deal${all}` : `Puts in ${n}`, fold: long ? "folds" : "Folds", check: long ? "checks" : "Checks", call: long ? `calls ${chips(e.n, bb)}${all}` : e.all ? "Calls all-in" : `Calls ${chips(e.n, bb)}`, bet: long ? `bets ${n}${all}` : e.all ? "All-in" : `Bets ${n}`, raise: long ? `raises to ${n}${all}` : e.all ? "All-in" : `Raises to ${n}` })[e.a] || "";
}
// the last thing each seat did: moves of this street, folds of any street
function said(T) { const o = {}; T.log.forEach(e => { if (e.i < 0 || e.a === "ante") return; if (e.s === T.street || e.a === "fold") o[e.i] = e; }); return o; }

/* Every seat says what its letters mean when it is tapped. o.tap: the page says more about the player (data-seat).
   o.me: the seat at the bottom. o.show: seats whose cards are open. o.fresh: cards that deal in. o.hl: the five cards that won.
   o.hide: keep the playing styles secret. o.note: text per seat instead of the last move. o.you: false when nobody at the bottom is you.
   o.talk: what somebody says right now, per seat, in a small bubble over the closed cards. With a star in front it is a small movement and no words (schemes.js). o.mark: seats of people who stand out.
   o.blind: the player at the bottom does not know the own cards, so they lie there closed (nights.js, dark).
   o.faces: everybody has a portrait on the plate. It shows where there is room for it (looks.css), and in the dark nobody sees anybody.
   With the cards of the others open (sight.js): o.show gives "peek", the cards stand behind the plate; o.odds: the chance to win per seat as text; o.air: call a bluff by its name */
// portraits: where a chair stands on the table, and from there who somebody is looking at. The head fills the circle, because at the table it is small
const PICS = new Map(), CHAIR = [[0, 1], [-1.460, .420], [-1.400, -.500], [0, -1], [1.400, -.500], [1.460, .420]], TO = 8;
const portrait = (s, mood, from, to) => { const [x, y] = to.map((v, n) => v - from[n]), a = Math.round(Math.atan2(y, x) / Math.PI * TO / 2), k = [s.who || s.name, mood, a].join("|"); if (!PICS.has(k)) { const w = a * 2 * Math.PI / TO; if (PICS.size > 400) PICS.clear(); PICS.set(k, `<span class="pl-face${mood ? " " + mood : ""}" aria-hidden="true">${window.People.face(s.who || s.name, 0, mood, [Math.cos(w), Math.sin(w)]).replace('class="face" viewBox="0 0 96 96"', 'class="face" viewBox="13 6 70 70"')}</span>`); } return PICS.get(k); };
function html(T, o) {
  o = o || {}; const me = o.me || 0, own = o.you !== false, show = o.show || (() => false), fresh = o.fresh || new Set(), hl = o.hl || null, last = said(T), bb = T.bb, over = T.over, live = T.seats.filter(s => s.pos).length, res = over && T.result, first = res && res.pots.length ? (res.pots.find(p => !p.back) || { win: [-1] }).win[0] : -1;
  // with 4 cards of your own it is not plain which 2 of them count, so those and the 3 shared cards that go with them stand out
  const own4 = T.game && T.board.length > 2 && T.seats[me], use = own4 && own4.pos && own4.cards.length === 4 && !own4.fold && !hl ? Tb.best4(own4.cards, T.board).cards : [];
  const cls = c => (hl ? hl.includes(c) ? "hl" : "dim" : "") + (fresh.has(c) ? " deal" : "") + (use.includes(c) ? " use" : "");
  const seats = T.seats.map((s, i) => {
    const k = slotOf(T, me, i), mine = i === me, gone = !s.pos, look = !gone && s.cards.length > 1 && (mine || show(i)), open = !!look, out = !gone && s.fold, turn = T.turn === i && !over, net = res ? res.net[i] : 0, won = res && res.pots.some(p => !p.back && p.win.includes(i)), e = last[i];
    const line = o.note && o.note[i] ? o.note[i] : s.place > 1 && (gone || over) ? `Out, ${nth(s.place)}` : s.place < 0 ? s.away ? "At another table" : "Nobody sits here" : (gone || res) && !s.stack ? s.kept != null ? "Not here now" : "No chips left" : gone ? "Sitting out" : won ? `Wins ${chips(res.pots.reduce((a, p) => a + (p.back || !p.win.includes(i) ? 0 : Math.floor(p.size / p.win.length)), 0), bb)}` : e ? word(e, bb) : turn ? "Thinking" : !mine && !o.hide && B.STYLES[s.style] ? kind(s) : mine && own ? "Your seat" : "", air = o.air && !mine && e && line === word(e, bb) && B.bluffed(T, e), text = air ? `Bluff${e.all ? ", all-in" : e.a === "raise" ? ` to ${chips(e.to, bb)}` : ` ${chips(e.to, bb)}`}` : line, p = o.odds && !gone && o.odds[i] || "";
    // what a face shows: only what everybody has seen. Whoever acts looks at the cards in the middle, all others look at whoever acts, and in the end at the winner
    const mood = !o.faces || mine || gone || o.blind ? null : won ? "win" : over ? !out && net <= -10 * bb ? "lose" : "" : o.talk && o.talk[i] && o.talk[i][0] !== "*" ? "talk" : out ? "" : !s.stack ? "tense" : turn ? "think" : !o.hide && s.mood && s.mood.k === "upset" ? "upset" : "", at = over ? first : T.turn;
    const hand = gone ? "" : open ? `<div class="hand open">${s.cards.map(c => mine && o.blind ? card("back", `lg${fresh.size && !T.street ? " deal" : ""}`) : card(c, cls(c) + (mine ? " lg" : ""))).join("")}</div>` : !s.fold && s.pos ? `<div class="hand shut">${card("back", fresh.size && !T.street ? "deal" : "").repeat(T.game ? 4 : 2)}</div>` : "";
    return `<div class="sp s${k}${mine ? " me" : ""}${turn ? " turn" : ""}${out || gone ? " out" : ""}${won ? " won" : ""}${open ? look === "peek" ? " peek" : " shown" : ""}">${hand}<${s.pos ? `button type="button" ${o.tap ? `data-seat="${i}"` : `data-pos="${s.pos}" data-of="${live}"`} aria-label="${esc(mine && own ? "You" : s.name)}, ${s.pos}, ${s.stack ? chips(s.stack, bb) : "all-in"}${p ? `, wins ${p}` : ""}${text ? ", " + esc(text) : ""}${o.mark && o.mark[i] ? ", something stands out" : ""}. ${o.tap && !mine ? "About this player" : "About this seat"}"` : "div"} class="plate">${mood === null ? "" : portrait(s, mood, CHAIR[k], at >= 0 && at !== i ? CHAIR[slotOf(T, me, at)] : [0, 0])}<span class="pl-top"><b${!mine && s.name.length > 8 ? ' class="ln"' : ""}>${esc(mine && own ? "You" : s.name)}</b>${s.pos ? `<i>${s.pos}</i>` : ""}</span><span class="stk">${gone ? "" : s.stack ? chips(s.stack, bb) : over ? "0" : "All-in"}${p ? ` <em>${p}</em>` : ""}</span><small>${air ? `<i>Bluff</i>${esc(text.slice(5))}` : esc(line)}</small>${o.mark && o.mark[i] ? '<span class="odd" title="Something stands out" aria-hidden="true">!</span>' : ""}${o.talk && o.talk[i] ? o.talk[i][0] === "*" ? `<span class="says does">${esc(o.talk[i].slice(1))}</span>` : `<q class="says">${esc(o.talk[i])}</q>` : ""}${T.btn === i && live ? '<span class="dl" title="Dealer button" role="img" aria-label="Dealer button">D</span>' : ""}</${s.pos ? "button" : "div"}></div>${s.in && !over ? `<span class="bt b${k}"><span class="chip"></span>${s.in >= 1e4 ? Math.round(s.in / 100) / 10 + "K" : chips(s.in, bb)}</span>` : ""}`;
  }).join("");
  const board = T.board.slice(); while (board.length < 5) board.push(null);
  const out = `<div class="tbl n${T.seats.length}${T.game ? " four" : ""}"><div class="cloth"></div><div class="mid"><span class="pot"><span class="chip"></span>Pot ${chips(over && res ? res.pots.reduce((a, p) => a + (p.back ? 0 : p.size), 0) : Tb.pot(T), bb)}</span><div class="hand">${board.map(c => c ? card(c, cls(c)) : card(null)).join("")}</div><span class="made">${o.under || ""}</span></div>${seats}</div>`;
  return window.Feel ? window.Feel.mark(out, T, me, i => slotOf(T, me, i)) : out; // what is new in it moves and can be heard (feel.js)
}
// what the player at the bottom holds, for the line under the shared cards. A tap on it opens the list of all hands with this one marked
function holds(T, i, o) {
  const s = T.seats[i], c = s && s.pos ? s.cards : [], b = T.board; o = o || {}; if (c.length < 2 || s.fold) { window.Ranks.mark(""); return s && s.pos && s.fold ? o.lead ? "Folded" : "You folded" : ""; }
  // with a lead of its own the line is about somebody else's cards
  return window.Ranks.held(b.length ? `${o.lead || "You have"} <b>${esc(o.lead ? theirs(c, b) : inWords(c, b))}</b>` : `<b>${esc(capital(inWords(c, b)))}</b>`, T.game && b.length > 2 ? Tb.best4(c, b).cards : T.game ? (x => x ? c.filter(y => y[0] === x[0]).slice(0, 2) : c.slice(0, 2))(c.find((y, k) => c.some((z, m) => m > k && z[0] === y[0]))) : [...c, ...b], o.who);
}
// it comes before the table under it hears of the tap: there a tap starts and stops a hand that is being told
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest(".plate[data-pos]"); if (!b) return; e.stopPropagation(); const pos = b.dataset.pos;
  window.UI.meaning(b, { term: P.POSNAME[pos], def: seat(pos, +b.dataset.of), lesson: "start-seats" }); if (b.closest("#w-table")) window.Watch.hold();
}, true);
const nth = n => n + (n % 100 > 10 && n % 100 < 14 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th"), list = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];

/* ---------- who won, in one sentence ---------- */
// name: how a seat is called in the sentence
function result(T, me) {
  const r = T.result, bb = T.bb, who = i => i === me ? "You" : T.seats[i].name; let main = r.pots.filter(p => !p.back); if (r.dark) return "The light goes out. Everybody takes back what they have put in."; if (!main.length) return "";
  if (main.every(p => p.win.length === 1 && p.win[0] === main[0].win[0])) main = [{ ...main[0], size: main.reduce((a, p) => a + p.size, 0) }]; // one player wins them all
  if (!r.show) { const w = main[0].win[0]; return `${who(w)} ${w === me ? "win" : "wins"} ${chips(main[0].size, bb)}. Everybody else folded.`; }
  return main.map((p, k) => { const n = p.win.length, name = r.res[p.win[0]] ? ` with ${P.said(r.res[p.win[0]].name)}` : "", pot = main.length > 1 ? k ? "the side pot of " : "the main pot of " : ""; return n > 1 ? `${list(p.win.slice().sort((a, b) => (b === me) - (a === me)).map(who))} split ${pot}${chips(p.size, bb)}${name}.` : `${who(p.win[0])} ${p.win[0] === me ? "win" : "wins"} ${pot}${chips(p.size, bb)}${name}.`; }).join(" ");
}
// who is out after this hand. L: their seats
const broke = (T, L) => `${list(L.map(i => T.seats[i].name))} ${L.length > 1 ? "have" : "has"} no chips left and ${L.length > 1 ? "leave" : "leaves"}.`;
// the five cards that won the main pot
const winners = T => { const p = T.result && T.result.show && T.result.pots.find(x => !x.back); return p && T.result.res[p.win[0]] ? T.result.res[p.win[0]].cards : null; };

/* ---------- the moves so far as a list ---------- */
// own: false when the seat at the bottom is not you. Its moves still stand out, with the name in front. air: call the bluffs of the others by their name
function log(T, me, own = true, air) {
  const you = { posts: "post", pays: "pay", folds: "fold", checks: "check", calls: "call", bets: "bet", raises: "raise" }, rows = T.log.map(e => {
    if (e.i < 0) return { s: e.s, t: `${STREET[e.s]}: ${e.cards.map(P.label).join(" ")}`, cards: e.cards }; const w = word(e, T.bb, true); return { s: e.s, t: e.i === me && own ? "You " + w.replace(/^\w+/, x => you[x] || x) : `${T.seats[e.i].name} ${w}${air && e.i !== me ? ["", ", a bluff", ", a bluff with a draw"][B.bluffed(T, e)] : ""}`, me: e.i === me };
  });
  // what somebody said or did with it (schemes.js), right after the move. The sign of a pair comes with the deal, so it stands before the first move
  const L = window.Schemes ? window.Schemes.signs(T) : [], line = (x, s) => ({ s, sign: true, t: x.t[0] === "*" ? `${T.seats[x.i].name} ${x.t.slice(1)}` : `${T.seats[x.i].name}: \u201c${x.t}\u201d` });
  return !L.length ? rows : [...rows.flatMap((r, k) => [...L.filter(x => x.id === "pair" && x.k === k).map(x => line(x, r.s)), r, ...L.filter(x => x.id !== "pair" && x.k === k).map(x => line(x, r.s))]), ...L.filter(x => x.id === "pair" && x.k >= rows.length).map(x => line(x, 0))];
}
// every round has a heading, with the cards that came. rows: { s: the round, t: the move, me: is it yours, cards: on the line of the deal }
const feed = rows => { let s = -1; return `<ol class="st-feed log">${rows.map((r, k) => { const head = r.s !== s || r.cards, now = k === rows.length - 1 ? " now" : ""; s = r.s;
  return `${head ? `<li class="log-head${r.cards ? now : ""}"><strong>${STREET[r.s] || "Showdown"}</strong>${r.cards ? `<span>${r.cards.map(c => `<span class="cd ${window.UI.tint(c)}">${P.label(c)}</span>`).join(" ")}</span>` : ""}</li>` : ""}${r.cards ? "" : `<li class="${r.me ? "me" : r.sign ? "sign" : ""}${now}"><b>${esc(r.t)}</b></li>`}`; }).join("")}</ol>`; };
const logHTML = (T, me, own, air) => feed(log(T, me, own, air));

window.Oval = { html, holds, inWords, theirs, seat, players, style, styled, word, said, result, broke, winners, log, feed, logHTML, slotOf, nth, STREET };
})();
