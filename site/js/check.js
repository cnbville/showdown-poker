/* Check a hand: put in a hand from your own game, move by move, and the coach grades every decision you made.
   The hand is kept as a list of entries (a move, shared cards, the cards that were shown), so every step can be taken back. */
(function () {
"use strict";
const { $, $$, esc, icon, card, say, toast, plural } = window.UI, P = window.Poker, Tb = window.Table, T = window.Tables, B = window.Bots, Co = window.Coach, O = window.Oval;
const pages = window.PAGES = window.PAGES || [], pg = () => window.Page, KEY = "showdown-check", CODE = { fold: "f", check: "k", call: "c", bet: "b", raise: "r" }, WORD = { f: "fold", k: "check", c: "call", b: "raise", r: "raise" };
T.GAMES.own = { title: "Your own game", sub: "Put in a hand from a real evening, and the coach grades every move", color: "#0e6b45", color2: "#1f3a5f", art: ["Ad", "Qs"] };
const SEAT = { UTG: "Under the gun: the first to act before the flop.", HJ: "The hijack: two seats before the button.", CO: "The cutoff: the seat before the button.", BTN: "The dealer button: last to act on every street after the flop.", SB: "The small blind: the seat after the button.", BB: "The big blind: the last to act before the flop." };
const NEXT = ["", "Which three cards came on the flop?", "Which card came on the turn?", "Which card came on the river?"];

/* ---------- what is known so far ---------- */
// p: the others, clockwise from you, so that they keep their names when the button moves. e: the entries of the hand
const blank = o => ({ v: 1, n: 6, me: "BTN", sb: 1, bb: 2, own: 200, all: 200, p: [], ...(o ? { n: o.n, me: o.me, sb: o.sb, bb: o.bb, own: o.own, all: o.all, p: o.p } : {}), at: "table", cards: [], e: [], on: false });
let S = null, root = null, pick = [], shown = {}, won = [], at = null, hint = false, fresh = new Set();
const whole = (x, lo, hi) => Number.isInteger(x) && x >= lo && x <= hi;
function load() {
  let x = null; try { x = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  S = x && x.v === 1 && whole(x.n, 2, 6) && Tb.POS[x.n].includes(x.me) && whole(x.bb, 1, 1e6) && whole(x.sb, 0, x.bb) && whole(x.own, 1, 1e7) && whole(x.all, 1, 1e7) && [x.p, x.cards, x.e].every(Array.isArray) ? x : blank();
  try { step(now()); } catch (e) { S = blank(); }
}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const seats = () => Tb.POS[S.n].map((_, i) => i), my = () => Tb.POS[S.n].indexOf(S.me), far = i => (i - my() + S.n) % S.n, who = i => S.p[far(i)] || {}, nameOf = i => i === my() ? "You" : who(i).name || `Player ${far(i)}`;
const ending = () => S.e.find(x => x.s), used = () => [...S.cards, ...S.e.flatMap(x => x.d || []), ...Object.values((ending() || {}).s || {}).flat()];
function rec() {
  const y = my(), open = (ending() || {}).s || {};
  return { v: 1, k: "cash", bl: [S.sb, S.bb, 0], u: 1, b: 0, y, n: seats().map(nameOf), t: seats().map(i => i === y ? "" : who(i).style || ""), s: seats().map(i => i === y ? S.own : who(i).chips || S.all), c: seats().map(i => (i === y ? S.cards : open[i] || []).join("")), m: S.e.flatMap(x => x.d || []).join(""), a: S.e.filter(x => x.m).map(x => x.m), w: seats().map(() => 0) };
}
const now = () => { const r = rec(); return Tb.replay(r, r.a.length); }, live = t => seats().filter(i => !t.seats[i].fold), mine = () => S.e.filter(x => x.m && x.m[0] === my()).length;
// what has to be asked next
function step(t) {
  if (S.at !== "play") return S.at; if (t.seats[my()].fold && !S.on) return "out"; if (t.turn >= 0) return "move"; if (t.todo === "street") return "street";
  const L = live(t), end = ending(); return L.length < 2 ? "done" : !end ? "show" : end.w || L.every(i => i === my() || (end.s[i] || []).length === 2) ? "done" : "won";
}
// the record with what everybody won or lost, as far as that is known
function final() {
  const r = rec(), t = Tb.replay(r, r.a.length), L = live(t), end = ending();
  if (t.todo === "end" && (L.length < 2 || L.every(i => r.c[i].length === 4))) { Tb.settle(t); r.w = t.result.net.slice(); }
  else if (t.todo === "end" && end && end.w) { r.w = seats().map(i => -t.seats[i].all); for (const p of Tb.pots(t)) { let w = p.who.filter(i => end.w.includes(i)); if (!w.length) w = p.who; const x = Math.floor(p.size / w.length); w.forEach((i, k) => { r.w[i] += k ? x : p.size - x * (w.length - 1); }); } }
  else r.w = seats().map(i => t.seats[i].fold ? -t.seats[i].all : 0);
  return r;
}

/* ---------- changes ---------- */
function act(a, to) { const t = now(), e = Tb.act(t, a, to); S.e.push({ m: [e.i, CODE[e.a], e.to] }); }
const done = text => { hint = false; pick = []; shown = {}; won = []; at = null; save(); draw(true, text); };
function move(a, to) { const t = now(), i = t.turn; act(a, to); done(`${nameOf(i)}: ${O.word(now().log.filter(e => e.i === i).pop(), S.bb, true)}.`); }
// everybody who is still to act gives up, until it is your turn or the hand is over
function foldAll() { for (let k = 0; k < 6; k++) { const t = now(); if (t.turn < 0 || t.turn === my()) break; act(Tb.legal(t).check ? "check" : "fold"); } done("Everybody folds."); }
// after a change of chips or blinds: the moves that still fit stay
function mend() {
  const old = S.e; S.e = [];
  try { for (const x of old) { const t = now(); if (x.m) { if (t.turn !== x.m[0]) break; act(WORD[x.m[1]], x.m[2]); } else if (x.d) { if (t.todo !== "street" || x.d.length !== (t.street ? 1 : 3)) break; S.e.push(x); } else { if (t.todo !== "end") break; S.e.push(x); } } } catch (e) {}
  if (S.e.length < old.length) toast("Some moves no longer fit. Put them in again.");
}
function back() { fresh = new Set(); if (S.at === "play" && S.e.length) { S.e.pop(); if (!now().seats[my()].fold) S.on = false; } else if (S.at === "play") { S.at = "cards"; S.cards = []; } else S.at = "table"; done("One step back."); }

/* ---------- a hand told to Claude in words ---------- */
// The rules are the same as by hand. A seat that nobody mentions folds before the flop; after the flop it checks, or folds to a bet.
// i: players, seat, hand, small_blind, big_blind, stack, others_stack, board, moves [{ street, seat, move, to }], others_fold, shown [{ seat, cards }], won_by [seat]; cards are lists here
const STREET = ["preflop", "flop", "turn", "river"], WHEN = ["before the flop", "on the flop", "on the turn", "on the river"], OPEN = { move: "what happened after the last move", street: "the next shared cards", show: "the cards at the showdown", won: "who won the pot" };
function enter(i) {
  const n = whole(Math.round(i.players), 2, 6) ? Math.round(i.players) : 6, pos = Tb.POS[n], seat = x => { const k = pos.indexOf(String(x || "").toUpperCase()); if (k < 0) throw new Error(!x ? "a seat is missing" : `"${x}" is not a seat at a table of ${n}: ${pos.join(", ")}`); return k; };
  const me = seat(i.seat), moves = (Array.isArray(i.moves) ? i.moves : []).slice(0, 60), cents = [i.small_blind, i.big_blind, i.stack, i.others_stack, ...moves.map(m => m.to)].some(x => x > 0 && x % 1) ? 100 : 1, num = (x, or) => x > 0 ? Math.max(1, Math.round(x * cents)) : or;
  const bb = num(i.big_blind, 2 * cents), board = i.board || [], was = S; if (!moves.some(m => seat(m.seat) === me)) throw new Error("the moves of the student are missing");
  S = { ...blank(), n, me: pos[me], sb: Math.min(bb, num(i.small_blind, Math.round(bb / 2))), bb, own: num(i.stack, bb * 100), all: num(i.others_stack, bb * 100), cards: i.hand, at: "play" };
  try {
    const deal = () => { for (let t = now(); t.todo === "street"; t = now()) { const d = t.street ? board.slice(t.street + 2, t.street + 3) : board.slice(0, 3); if (d.length !== (t.street ? 1 : 3)) return false; S.e.push({ d }); } return true; };
    // moves that were left out: the others check, or fold to a bet. Whoever acts again later cannot have folded, so that gap is named
    const dull = (t, later) => { const i = t.turn, L = Tb.legal(t); if (i === me || !L.check && later.some(x => seat(x.seat) === i)) throw new Error(`the move of ${i === me ? "the student" : pos[i]} ${WHEN[t.street]} is missing`); act(L.check ? "check" : "fold"); };
    moves.forEach((m, j) => {
      const k = seat(m.seat), a = String(m.move || "").toLowerCase(), want = STREET.indexOf(String(m.street || "").toLowerCase()); let t;
      for (let g = 0; ; g++) { if (!deal()) throw new Error(`the shared cards before the move of ${pos[k]} are missing`); t = now(); if (t.turn === k && t.street >= want) break; if (t.turn < 0 || g > 30) throw new Error(`${pos[k]} cannot act there: ${t.seats[k].fold ? "this seat has folded" : "the betting is over by then"}`); dull(t, moves.slice(j)); }
      if (want >= 0 && t.street > want) throw new Error(`${pos[k]} cannot act again ${WHEN[want]}: the betting there is over`);
      const L = Tb.legal(t); if (a === "fold") act("fold"); else if (a === "check" && !L.check) throw new Error(`${pos[k]} cannot check ${WHEN[t.street]}: there is a bet to answer`); else if (a === "check" || a === "call") act(L.check ? "check" : "call");
      else if (/^all/.test(a)) { if (L.raise) act("raise", L.max); else act("call"); } else if (/^(bet|raise)/.test(a)) { if (!(m.to > 0)) throw new Error(`the ${a} of ${pos[k]} needs an amount in "to"`); if (L.raise) act("raise", Tb.fit(t, num(m.to))); else act("call"); } else throw new Error("a move is fold, check, call, bet, raise or all-in");
    });
    deal(); if (i.others_fold) for (let t = now(); t.turn >= 0 && t.turn !== me; t = now()) { dull(t, []); deal(); }
    const t = now(), L = live(t); if (t.todo === "end" && L.length > 1 && ((i.shown || []).length || (i.won_by || []).length)) { const s = {}; (i.shown || []).forEach(x => { const k = seat(x.seat); if (k !== me && L.includes(k)) s[k] = x.cards; }); const w = (i.won_by || []).map(seat).filter(k => L.includes(k)); S.e.push({ s, w: w.length ? w : null }); }
    const f = S.e.findIndex(x => x.m && x.m[0] === me && x.m[1] === "f"); S.on = f >= 0 && f < S.e.length - 1; const r = Tb.checkRecord(final()); if (!r) throw new Error("these moves do not fit together"); const text = T.told(r, T.grades(r)), open = OPEN[step(now())];
    fresh = new Set(); pick = []; shown = {}; won = []; at = null; hint = false; save(); if (root && root.isConnected && $("#hc-dock", root)) draw(false); else location.hash = "check"; return { now_on_the_page: "Check a hand", hand: text, ...(open ? { still_open: open } : {}) };
  } catch (e) { S = was; throw e; }
}
const tell = () => window.Ask.open({ kind: "check", name: "A hand from your game", hello: "Tell me the hand the way you would tell a friend: your seat and your two cards, the blinds, who bet how much, and the shared cards. Then it appears on the page, with a grade for every move you made.", ask: ["Show me an example of how to tell a hand"],
  text: "The student is on the page \"Check a hand\" and wants to tell a hand from a real game in their own words. As soon as you know their seat, their two cards and what happened, call check_hand. If one of these is missing, ask for it in one short question. If they want an example, write one short made-up hand in the words a player would use, and do not call the tool for it." });

/* ---------- the questions ---------- */
const panel = (title, body, cls, right) => `<section class="st-glass st-panel hc-q ${cls || ""}"><div class="hc-top"><h2 id="hc-h">${title}</h2>${right || ""}</div>${body}</section>`;
const chipRow = (name, key, list, cur) => `<div class="choice"><span>${name}</span><div class="st-chips wrap" role="group" aria-label="${name}">${list.map(([v, t, a]) => `<button type="button" data-${key}="${v}" ${a ? `aria-label="${a}"` : ""} aria-pressed="${v === cur}">${t}</button>`).join("")}</div></div>`;
const number = (id, name, v, min) => `<label for="${id}">${name}<input id="${id}" type="number" inputmode="numeric" min="${min}" max="9999999" step="1" value="${v}"></label>`;
const deckOf = (gone, on) => `<div class="deck" role="group" aria-labelledby="hc-h">${P.SUITS.split("").map(s => P.RANKS.split("").reverse().map(r => { const c = r + s, off = gone.has(c); return `<button type="button" class="dk ${s === "h" || s === "d" ? "red" : ""} ${off ? "gone" : ""} ${on.includes(c) ? "on" : ""}" data-c="${c}" ${off ? "disabled" : ""} aria-pressed="${on.includes(c)}" aria-label="${P.cardName(c)}">${r === "T" ? "10" : r}<i>${P.SYM[s]}</i></button>`; }).join("")).join("")}</div>`;
const empty = (list, n) => Array.from({ length: n }, (_, i) => card(list[i] || null)).join("");

function askTable(el) {
  el.innerHTML = panel("Who was at the table?", `${chipRow("Players dealt in", "n", [2, 3, 4, 5, 6].map(x => [x, x, `${x} players`]), S.n)}${chipRow("Your seat", "me", [...Tb.POS[S.n].slice(3), ...Tb.POS[S.n].slice(0, 3)].map(x => [x, x]), S.me)}<p class="note" id="hc-seat">${SEAT[S.me]}</p>
    <div class="fields">${number("hc-sb", "Small blind", S.sb, 0)}${number("hc-bb", "Big blind", S.bb, 1)}${number("hc-own", "Your chips", S.own, 1)}${number("hc-all", "Chips of the others", S.all, 1)}</div>
    <p class="note">More than six players? Leave out the ones who folded before you. Playing for cents? Write every amount in cents.</p><div class="st-actions"><button type="button" class="st-btn primary" id="hc-go">Next: your two cards</button>${window.Ask.state === "off" ? "" : `<button type="button" class="st-btn glass" id="hc-tell">${icon("chat")}Tell it to Claude instead</button>`}</div>`); const words = $("#hc-tell", el); if (words) words.onclick = tell;
  const again = sel => { save(); draw(false); const x = $(sel, el); if (x) x.focus({ preventScroll: true }); };
  $$("[data-n]", el).forEach(b => b.onclick = () => { S.n = +b.dataset.n; if (!Tb.POS[S.n].includes(S.me)) S.me = "BTN"; S.e = []; S.cards = []; again(`[data-n="${S.n}"]`); });
  $$("[data-me]", el).forEach(b => b.onclick = () => { S.me = b.dataset.me; S.e = []; S.cards = []; again(`[data-me="${S.me}"]`); });
  // the amounts are taken over when you leave a field, and all of them again at "Next"
  const take = () => { const v = id => Math.round(+$("#hc-" + id, el).value), bb = v("bb"), sb = v("sb"); S.bb = whole(bb, 1, 1e6) ? bb : 2; S.sb = whole(sb, 0, S.bb) ? sb : Math.floor(S.bb / 2); for (const k of ["own", "all"]) if (whole(v(k), 1, 1e7)) S[k] = v(k); ["sb", "bb", "own", "all"].forEach(k => { $("#hc-" + k, el).value = S[k]; }); save(); };
  $$("input", el).forEach(i => { i.onchange = () => { take(); picture(); }; i.onkeydown = e => { if (e.key === "Enter") $("#hc-go", el).click(); }; });
  $("#hc-go", el).onclick = () => { take(); S.at = "cards"; done("Which two cards did you have?"); };
}
// a number of cards from the deck; the last one goes on by itself
function askCards(el, title, n, on) {
  const paint = c => { el.innerHTML = panel(title, deckOf(new Set(used()), pick), "hc-deck", `<span class="hand hc-slots" aria-hidden="true">${empty(pick, n)}</span>`); $$("[data-c]", el).forEach(b => b.onclick = () => { const x = b.dataset.c, k = pick.indexOf(x); if (k >= 0) pick.splice(k, 1); else pick.push(x); if (pick.length === n) { const list = pick; return on(list); } say(`${P.cardName(x)}. ${k >= 0 ? "Taken back." : `${n - pick.length} more.`}`); paint(x); }); if (c) { const b = $(`[data-c="${c}"]`, el); if (b) b.focus({ preventScroll: true }); } };
  paint();
}
function askMove(el, t) {
  const me = t.turn === my(), L = Tb.legal(t), o = me && hint ? Co.advise(t, my(), true) : null, others = !me && !t.street;
  const d = T.buttons(el, t, { act: move, best: o && o.best.a, size: o && o.best.to, top: `<p class="waiting hc-ask"><b>${me ? "Your move." : `${esc(nameOf(t.turn))}, ${t.seats[t.turn].pos}.`}</b> ${me ? "What did you do?" : "What happened?"}</p>${o ? `<div class="verdict hinted"><span class="st-pill gold">Coach: ${o.best.a === "raise" && !t.bet ? "bet" : o.best.a}${o.best.to ? ` ${t.bet ? "to " : ""}${Co.chips(o.best.to, t.bb)}` : ""}</span><p>${esc(o.best.why)}</p></div>` : ""}`,
    more: `${L.raise ? `<label class="hc-n"><span>${L.bet ? "Bet" : "Raise to"}</span><input id="hc-n" type="number" inputmode="numeric" min="${L.min}" max="${L.max}" step="1" aria-label="${L.bet ? "Bet" : "Raise to"}, exact amount"></label>` : ""}${others ? `<button type="button" class="st-btn glass small" id="hc-fold">${mine() ? "The others fold" : "All fold to you"}</button>` : ""}${me ? `<button type="button" class="st-btn glass small" id="hc-hint" aria-pressed="${hint}">The coach's move</button>` : ""}` });
  const n = $("#hc-n", el), f = $("#hc-fold", el), h = $("#hc-hint", el);
  if (n) { const set = d.set; n.value = d.size; d.set = (x, held) => { set(x, held); if (document.activeElement !== n) n.value = d.size; }; n.oninput = () => { if (+n.value > 0) d.set(+n.value); }; n.onblur = () => { n.value = d.size; }; n.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); d.go("raise"); } }; }
  if (f) f.onclick = foldAll; if (h) h.onclick = () => { hint = !hint; draw(false); const x = $("#hc-hint", root); if (x) x.focus({ preventScroll: true }); if (hint) { say($(".hinted", root).textContent); inView(); } };
}
function askShow(el, t) {
  const L = live(t).filter(i => i !== my()), all = () => L.every(i => (shown[i] || []).filter(Boolean).length === 2), firstFree = () => { for (const i of L) for (const k of [0, 1]) if (!(shown[i] || [])[k]) return [i, k]; return null; }; if (!at) at = firstFree();
  const paint = focus => {
    const gone = new Set([...used(), ...Object.values(shown).flat().filter(Boolean)]); el.innerHTML = panel("Showdown. Which cards did you see?", `<div class="hc-shows">${L.map(i => `<div class="hc-show"><b>${esc(nameOf(i))}</b><div class="hand">${[0, 1].map(k => { const c = (shown[i] || [])[k], on = at && at[0] === i && at[1] === k ? "hl" : "", nm = `${nameOf(i)}, card ${k + 1}`; return c ? card(c, on, true).replace("data-card=", `data-s="${i}-${k}" data-card=`) : `<button type="button" class="pc slot ${on}" data-s="${i}-${k}" aria-label="${esc(nm)}">+</button>`; }).join("")}</div></div>`).join("")}</div>${at ? deckOf(gone, []) : ""}<div class="st-actions"><button type="button" class="st-btn ${all() ? "primary" : "glass"}" id="hc-go">${all() ? "Go on" : Object.keys(shown).length ? "The rest I did not see" : "I did not see any"}</button></div>`, "hc-deck");
    $$("[data-s]", el).forEach(b => b.onclick = () => { const [i, k] = b.dataset.s.split("-").map(Number); at = [i, k]; if (shown[i]) shown[i][k] = null; paint(".dk:not(:disabled)"); });
    $$("[data-c]", el).forEach(b => b.onclick = () => { const c = b.dataset.c, [i, k] = at; (shown[i] = shown[i] || [null, null])[k] = c; at = firstFree(); say(`${P.cardName(c)} for ${nameOf(i)}.`); paint(at ? ".dk:not(:disabled)" : "#hc-go"); });
    $("#hc-go", el).onclick = () => { const s = {}; L.forEach(i => { const x = (shown[i] || []).filter(Boolean); if (x.length === 2) s[i] = x; }); S.e.push({ s, w: null }); done(); }; if (focus) { const x = $(focus, el); if (x) x.focus({ preventScroll: true }); }
  }; paint();
}
function askWon(el, t) {
  el.innerHTML = panel("Who won the pot?", `<div class="st-chips wrap" role="group" aria-labelledby="hc-h">${live(t).map(i => `<button type="button" data-w="${i}" aria-pressed="${won.includes(i)}">${esc(nameOf(i))}</button>`).join("")}</div><p class="note">Was it shared? Then tap everybody who got a part.</p><div class="st-actions"><button type="button" class="st-btn primary" id="hc-go" ${won.length ? "" : "disabled"}>Go on</button></div>`);
  $$("[data-w]", el).forEach(b => b.onclick = () => { const i = +b.dataset.w; won = won.includes(i) ? won.filter(x => x !== i) : [...won, i]; b.setAttribute("aria-pressed", String(won.includes(i))); $("#hc-go", el).disabled = !won.length; });
  $("#hc-go", el).onclick = () => { ending().w = won.slice(); done(); };
}
function askEnd(el, t, s) {
  const r = final(), net = r.w[my()], n = mine(), text = s === "out" ? "You folded." : t.result ? O.result(t, my()) : net > 0 ? "You won at the showdown." : net < 0 ? "You lost at the showdown." : "The pot was shared.";
  el.innerHTML = `<div class="dock-end"><span class="st-outline net" aria-hidden="true">${T.signed(net)}</span><div class="de-text"><b>${esc(text)}</b><small>${n ? `You made ${plural(n, "decision")} in this hand.` : "There was no decision for you in this hand."}</small></div><div class="st-actions">${n ? '<a class="st-btn primary" id="hc-see" href="#hand-own">See what the coach says</a>' : '<button type="button" class="st-btn primary" data-new>Put in another hand</button>'}${s === "out" && (t.turn >= 0 || t.todo === "street") ? '<button type="button" class="st-btn glass" id="hc-on">Put in the rest</button>' : ""}</div></div>`;
  const b = $("#hc-on", el); if (b) b.onclick = () => { S.on = true; done("What happened next?"); }; bindNew(el);
}

/* ---------- the page ---------- */
const bindNew = el => $$("[data-new]", el).forEach(b => b.onclick = () => { S = blank(S); fresh = new Set(); done("A new hand."); });
function picture() {
  const el = $("#hc-table", root), t = now(), s = step(t), open = (ending() || {}).s || {}; if (!el) return t;
  if (s === "done") { const r = final(), sum = live(t); if (sum.length < 2 || sum.every(i => r.c[i].length === 4)) Tb.settle(t); else { t.over = true; t.turn = -1; t.seats.forEach((x, i) => { x.stack = r.s[i] + r.w[i]; }); } }
  const c = t.seats[my()].cards, under = c.length < 2 ? "" : t.seats[my()].fold ? "You folded" : t.board.length ? `You have <b>${esc(Co.describe(c, t.board))}</b>` : `<b>${esc(window.UI.capital(P.codeWords(P.codeOf(c))))}</b>`;
  el.innerHTML = O.html(t, { me: my(), under, fresh, note: t.turn >= 0 && !t.over ? { [t.turn]: S.at === "play" ? "To act" : " " } : null, show: i => !!open[i], hl: t.result && t.result.show ? O.winners(t) : null }); return t;
}
function draw(moved, text) {
  if (!root || !root.isConnected) return; const t = picture(), s = step(now()), el = $("#hc-dock", root), grid = $(".play-grid", root), held = moved && (el.contains(document.activeElement) || document.activeElement === document.body);
  grid.classList.toggle("hc-first", s === "table"); if (s === "table") askTable(el); else if (s === "cards") askCards(el, "Which two cards did you have?", 2, list => { S.cards = list; S.at = "play"; fresh = new Set(list); done("Now the moves, one after the other."); });
  else if (s === "move") askMove(el, t); else if (s === "street") askCards(el, NEXT[t.street + 1], t.street ? 1 : 3, list => { S.e.push({ d: list }); fresh = new Set(list); done(`${O.STREET[t.street + 1]}: ${list.map(P.cardName).join(", ")}.`); });
  else if (s === "show") askShow(el, t); else if (s === "won") askWon(el, t); else askEnd(el, t, s);
  const lg = $("#hc-log", root), rows = S.at === "play"; lg.innerHTML = rows ? O.logHTML(t, my()) : '<p class="note">First the table and your cards, then one move after the other. Every step can be taken back.</p>'; const l = $(".log", lg); if (l) l.scrollTop = l.scrollHeight;
  $("#hc-back", root).disabled = S.at === "table"; const see = $("#hc-now", root); see.hidden = !(mine() && ["move", "street", "show", "won"].includes(s));
  if (moved) { const q = $("h2, .hc-ask, .de-text b", el); if (text || q) say(`${text || ""} ${q ? q.textContent : ""}`); if (held) { const f = $('[data-act="call"], .dk:not(:disabled), #hc-see, #hc-go, [data-n][aria-pressed="true"], button', el); if (f) f.focus({ preventScroll: true }); } inView(); }
}
// the question in full on the screen: from its top when it is taller than the window
function inView() { const el = $("#hc-dock", root), r = el.getBoundingClientRect(), bar = $(".phonebar"), low = innerHeight - (bar ? bar.offsetHeight : 0) - 10; if (r.top < 64 || r.bottom > low) window.scrollBy(0, r.height > low - 64 ? r.top - 64 : r.bottom > low ? r.bottom - low : r.top - 64); }
// the names, chips and styles of the others: only for those who want it more exact
function others() {
  const el = $("#hc-who", root), L = seats().filter(i => i !== my()).sort((a, b) => far(a) - far(b));
  el.innerHTML = L.map(i => { const k = far(i), p = who(i), id = "hc-p" + k; return `<div class="hc-p" role="group" aria-label="${esc(nameOf(i))}"><span class="st-pill">${Tb.POS[S.n][i]}</span><input type="text" maxlength="14" data-p="${k}" data-f="name" value="${esc(p.name || "")}" placeholder="Player ${k}" aria-label="Name" autocomplete="off"><input type="number" inputmode="numeric" min="1" max="9999999" data-p="${k}" data-f="chips" value="${p.chips || ""}" placeholder="${S.all}" aria-label="Chips"><select data-p="${k}" data-f="style" aria-label="Playing style" id="${id}"><option value="">Style unknown</option>${B.KINDS.map(x => `<option value="${x}" ${p.style === x ? "selected" : ""}>${B.STYLES[x].name}</option>`).join("")}</select></div>`; }).join("");
  $$("[data-p]", el).forEach(x => x.onchange = () => { const k = +x.dataset.p, f = x.dataset.f, p = { ...(S.p[k] || {}) }, v = f === "chips" ? Math.round(+x.value) : x.value.trim(); if (!v || f === "chips" && !whole(v, 1, 1e7)) { delete p[f]; if (f === "chips") x.value = ""; } else p[f] = v; while (S.p.length <= k) S.p.push(null); S.p[k] = p; if (f === "chips") mend(); hint = false; save(); const here = $("#hc-dock", root); window.UI.calm("check", () => { if (!here.isConnected) return; const a = document.activeElement, id = $("#hc-dock", root).contains(a) ? a.id : ""; draw(false); const x = id && $("#" + id, root); if (x) x.focus({ preventScroll: true }); }); });
}
function page() {
  const { view, room, light } = pg(), g = T.GAMES.own; light(g.color, g.color2); document.body.classList.add("at-table"); load(); pick = []; shown = {}; won = []; at = null; hint = false; fresh = new Set(); view.innerHTML = room('<div id="table"></div>', "page-room table-room"); root = $("#table");
  root.innerHTML = `<header class="crumbs table-head"><a class="st-btn glass small back" href="#play">${icon("left")}<span class="hide-s">Tables</span></a><h1>Check a hand</h1><button type="button" class="st-btn glass small hc-new" data-new>New hand</button></header><div class="play-grid full"><div class="stack"><div id="hc-table"></div><div id="hc-dock"></div></div><aside class="stack">
    <section class="st-glass st-panel"><h2>The hand so far</h2><div id="hc-log"></div><div class="st-actions"><button type="button" class="st-btn glass small" id="hc-back">${icon("left")}One step back</button><a class="st-btn glass small" id="hc-now" href="#hand-own" hidden>Coach, so far</a></div></section>
    <details class="st-glass st-panel hc-more"><summary><h2>The other players</h2></summary><p class="note">A name, other chips, or how somebody plays: the coach's advice gets better with it.</p><div id="hc-who"></div></details>
    <p class="note keys">Keys: F fold, C check or call, R raise, arrows change the size, Z one step back.</p></aside></div>`;
  bindNew(root); $("#hc-back", root).onclick = back; const more = $(".hc-more", root); more.ontoggle = () => { if (more.open) others(); }; draw(false);
}
document.addEventListener("keydown", e => { if (!root || !root.isConnected || !$("#hc-dock", root) || e.repeat || e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test(e.target.tagName) || $("dialog[open]")) return; if (e.key.toLowerCase() === "z" && S.at !== "table") { e.preventDefault(); back(); } });

pages.push({ re: /^check$/, tab: "play", run: page }, { re: /^hand-own$/, tab: "play", run() { load(); const r = S.at === "play" && mine() ? Tb.checkRecord(final()) : null; if (!r) return pg().go("check"); window.Klass.handPage({ r, kind: "own", title: "A hand from your game" }, ["check", "Change it"]); } });
window.Check = { card: () => `<a class="courserow wide" href="#check"><span class="cr-text"><b>Check a hand</b><small>Put in a hand from your real game night, and the coach grades every move you made.</small></span><span class="st-btn glass">Check one</span></a>`, final: () => final(), enter, get S() { return S; } };
})();
