/* The tools of the course "Omaha, card by card": what 4 cards do for each other, the best hand there can be, the cards that help, how soon somebody holds a better one, which hands to raise from which seat,
   and one decision out of a told hand (told.js). They count live with the files of the Omaha table (omaha.js, omaha-coach.js), so a lesson and the table never disagree.
   Each one asks first and counts afterwards, and most of them deal the next hand by themselves. */
(function () {
"use strict";
const { $, $$, esc, md, pct, felt, say, card, cards, toReasons } = window.UI, P = window.Poker, Tb = window.Table, O = window.Omaha, Oc = window.OmahaCoach, Td = window.Told, Ot = window.Others, { def, slider, bindSliders, big, refocus } = window.Widgets, { ID, CARD } = Tb, R = Math.random;
let uid = 0;
const ids = L => L.map(c => ID[c]), SUIT = c => `${c[0] === "T" ? "10" : c[0]}<i class="${"hd".includes(c[1]) ? "red" : ""}">${P.SYM[c[1]]}</i>`, show = L => `<span class="rd-cards">${L.map(SUIT).join(" ")}</span>`, deck = P.SUITS.split("").flatMap(s => P.RANKS.split("").reverse().map(r => r + s)), sort = L => L.slice().sort((a, b) => P.rv(b) - P.rv(a) || (a[1] < b[1] ? 1 : -1));
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`, chance = x => (x <= 0 ? 0 : x >= 1 ? 100 : Math.min(99, Math.max(1, Math.round(x * 100)))) + "%", bb = x => `${Math.round(x * 10) / 10}bb`, plus = x => (x > .04 ? "+" : x < -.04 ? "\u2212" : "") + (Math.round(Math.abs(x) * 10) / 10).toFixed(1) + "bb";
// all 52 cards as buttons. gone: cards that lie elsewhere, cls(c): how a card is marked, off: nothing can be tapped any more, on: the chosen ones
const grid = (gone, on, cls, off) => `<div class="deck">${deck.map(c => `<button type="button" class="dk ${"hd".includes(c[1]) ? "red" : ""} ${gone.has(c) ? "gone" : cls(c)}" data-c="${c}" ${gone.has(c) || off ? "disabled" : ""} aria-pressed="${on.has(c)}" aria-label="${P.cardName(c)}">${c[0] === "T" ? "10" : c[0]}<i>${P.SYM[c[1]]}</i></button>`).join("")}</div>`;

/* ---------- 4 cards are 6 pairs ---------- */
/* How good are 4 cards? A guess first, then what every 2 of them do together, and the place among all hands. hero: the first hand, the next ones are dealt */
const PLACE = [[.1, "The best 10"], [.3, "11 to 30"], [.6, "31 to 60"], [1.01, "61 to 100"]];
function together(a, b) {
  const p = O.parts([ID[a], ID[b]]), x = P.rv(a), y = P.rv(b), hi = Math.max(x, y), lo = Math.min(x, y), v = Math.max(0, p.pair + p.suit + p.near); if (x === y) return { v: Math.max(0, p.pair), t: `A pair${hi > 11 ? ", and a high one" : hi < 8 ? ", but a low one" : ""}` };
  const suit = a[1] === b[1], near = hi - lo < 3 || hi === 14 && lo > 11, some = hi - lo < 5 || hi === 14 && lo < 6; return { v, t: suit ? `One suit${hi === 14 ? ", for the best flush" : hi < 9 ? ", but low" : ""}${near ? ", and close together" : ""}` : near ? "Close together" : some ? "A straight now and then" : "Nothing" };
}
def("omaha-four", "How good are these 4 cards?", "Guess first", (el, p) => {
  let h = sort(p.hero || P.newDeck(R).slice(0, 4)), mine = -1;
  const draw = () => {
    const x = O.start(ids(h)), right = PLACE.findIndex(([to]) => x < to), done = mine >= 0, pairs = P.combos(h, 2).map(two => ({ two, ...together(...two) })).sort((a, b) => b.v - a.v), n = Math.round(O.share(x) * 100);
    el.innerHTML = `<div class="rowlab"><span class="st-label">Your 4 cards</span><div class="hand">${cards(h)}</div></div><p class="note">Of 100 hands, where does this one stand?</p>
      <div class="om-ask" role="group" aria-label="Where does this hand stand?">${PLACE.map(([, t], k) => `<button type="button" class="st-btn glass small${done ? k === right ? " om-yes" : k === mine ? " om-no" : "" : ""}" data-k="${k}" ${done ? "disabled" : ""}>${t}</button>`).join("")}</div>
      <div class="after" aria-live="polite">${done ? `<p><b>${mine === right ? "Right." : `No, it belongs to ${right === 0 ? "the best 10" : `places ${PLACE[right][1]}`}.`}</b> ${n < 1 ? "Hardly any hand is better." : n > 98 ? "Nearly every hand is better." : `About ${n} of 100 hands are better.`} ${esc(Oc.looks(h))}</p><ul class="om-pairs">${pairs.map(q => `<li><span>${show(q.two)}</span><b>${q.t}</b><i style="--p:${Math.min(100, Math.round(q.v / 15 * 100))}"></i></li>`).join("")}</ul><div><div class="st-actions"><button type="button" class="st-btn primary small" data-go="n">Next 4 cards</button></div></div>` : ""}</div>`;
    $$("[data-k]", el).forEach(b => b.onclick = () => { mine = +b.dataset.k; draw(); say($(".after p", el).textContent); refocus('[data-go="n"]', el); toReasons(el); });
    const next = $('[data-go="n"]', el); if (next) next.onclick = () => { h = sort(P.newDeck(R).slice(0, 4)); mine = -1; draw(); refocus("[data-k]", el); };
  };
  draw();
});

/* ---------- the best hand there can be ---------- */
/* A board, and the 2 cards that make the best hand on it. board: the first one, the next ones are dealt with 3, 4 or 5 cards */
const made = (two, board) => P.said(Ot.omaha(two, board).name);
function deal(n) { for (;;) { const b = P.newDeck(R).slice(0, n), T = nuts(b); if (T.cat > 5 && R() < .7 || T.cat === 3 && R() < .4) continue; return b; } }
function nuts(board) { const B = ids(board), t = O.pairs(B); let top = 0; for (let a = 0; a < 52; a++) for (let b = a + 1; b < 52; b++) if (t[a * 52 + b] > top) top = t[a * 52 + b]; const list = []; for (let a = 0; a < 52; a++) for (let b = a + 1; b < 52; b++) if (t[a * 52 + b] === top) list.push([CARD[a], CARD[b]]); return { t, top, list, cat: top >> 20 }; }
def("omaha-nuts", "Find the best hand there can be", "Tap the 2 cards that make it", (el, p) => {
  let board = p.board || deal(5), sel = new Set(), done = "", run = 0;
  const draw = () => {
    const N = nuts(board), gone = new Set(board), win = new Set(done ? (N.list.find(x => x.every(c => sel.has(c))) || sort(N.list[N.list.length - 1])) : []);
    el.innerHTML = `${felt({ board, slots: 5 })}<p class="note">Which 2 cards in somebody's hand are the best with this ${board.length === 3 ? "flop" : "board"}?</p>${grid(gone, sel, c => done ? win.has(c) ? "yes" : sel.has(c) ? "no" : "" : sel.has(c) ? "on" : "", !!done)}<div class="st-actions">${done ? '<button type="button" class="st-btn primary small" data-go="n">Next board</button>' : `<button type="button" class="st-btn primary small" data-go="c" ${sel.size === 2 ? "" : "disabled"}>Check my 2 (${sel.size}/2)</button><button type="button" class="st-btn glass small" data-go="s">Show me</button>`}</div><div class="after" aria-live="polite">${done ? `<p>${done}</p>` : ""}</div>`;
    $$(".dk:not(.gone)", el).forEach(b => b.onclick = () => { const c = b.dataset.c; if (sel.has(c)) sel.delete(c); else { if (sel.size > 1) sel.delete([...sel][0]); sel.add(c); } draw(); refocus(`[data-c="${c}"]`, el); });
    $$("[data-go]", el).forEach(b => b.onclick = () => {
      if (b.dataset.go === "n") { board = deal(3 + Math.floor(R() * 3)); sel = new Set(); done = ""; draw(); return refocus(".dk:not(.gone)", el); }
      const mine = b.dataset.go === "c" ? [...sel] : null, v = mine ? N.t[ID[mine[0]] * 52 + ID[mine[1]]] : 0, best = sort(N.list[N.list.length - 1]), many = N.list.length > 1 ? ` ${plural(N.list.length, "pair")} of cards make it.` : " Only these 2 cards make it.";
      if (mine && v === N.top) { run++; done = `<b>Right${run > 1 ? `, ${run} in a row` : ""}.</b> That makes ${esc(made(mine, board))}, and nothing beats it.${many}`; }
      else { const over = mine ? Array.from({ length: 52 }, (_, a) => Array.from({ length: 52 }, (_, c) => c > a && N.t[a * 52 + c] > v ? 1 : 0).reduce((x, y) => x + y, 0)).reduce((x, y) => x + y, 0) : 0; run = 0; if (!mine) sel = new Set(); done = `${mine ? `Those 2 make ${esc(made(mine, board))}. ${plural(over, "pair")} of cards ${over === 1 ? "is" : "are"} better. ` : ""}<b>The best hand here is ${esc(made(best, board))}</b>, for example with ${show(best)}.${many}`; }
      draw(); say($(".after", el).textContent); refocus('[data-go="n"]', el); toReasons(el);
    });
  };
  draw();
});

/* ---------- the cards that help ---------- */
/* Tap every card that gives you a straight or better. Then: how many of them give you the best hand there can be. hero and board: the first hand, the next ones are big draws that were dealt */
// the cards that make a straight or better: 2 when no other player could then hold more than you, otherwise 1. The same count as Omaha.outs
function helps(hero, board) {
  const H = ids(hero), B = ids(board), now = Tb.rank4(H, B) >> 20, all = new Map(); for (let c = 0; c < 52; c++) { if (H.includes(c) || B.includes(c)) continue; const b = [...B, c], r = Tb.rank4(H, b); if (r >> 20 <= now || r >> 20 < 4) continue; const t = O.pairs(b); let top = 0; for (let x = 0; x < 52; x++) if (!H.includes(x)) for (let y = x + 1; y < 52; y++) if (!H.includes(y) && t[x * 52 + y] > top) top = t[x * 52 + y]; all.set(CARD[c], r >= top ? 2 : 1); } return all;
}
const drawing = () => { for (;;) { const d = P.newDeck(R), h = d.slice(0, 4), b = d.slice(4, 7); if (O.start(ids(h)) > .4 || Tb.rank4(ids(h), ids(b)) >> 20 > 2) continue; const o = O.outs(h, b); if (o.straight > 7 && o.any < 25 && (o.straight > 9 || R() < .4)) return [sort(h), b]; } };
def("omaha-outs", "Tap every card that helps you", "A straight or better", (el, p) => {
  let hero = p.hero, board = p.board, sel = new Set(), done = false; if (!hero) [hero, board] = drawing();
  const draw = () => {
    const all = helps(hero, board), gone = new Set([...hero, ...board]), left = 52 - gone.size, n = all.size, top = [...all.values()].filter(x => x > 1).length, ok = [...sel].filter(c => all.has(c)).length, bad = sel.size - ok, two = 1 - (left - n) * (left - n - 1) / (left * (left - 1));
    el.innerHTML = `${felt({ board, slots: 5, hero })}<p class="note">Which cards give you a straight or a better hand? 2 of yours, 3 from the table.</p>${grid(gone, sel, c => done ? all.has(c) ? `${sel.has(c) ? "yes" : "missed"}${all.get(c) > 1 ? " om-top" : ""}` : sel.has(c) ? "no" : "" : sel.has(c) ? "on" : "", done)}<div class="st-actions">${done ? '<button type="button" class="st-btn primary small" data-go="n">Next hand</button>' : `<button type="button" class="st-btn primary small" data-go="c">Check (${sel.size})</button><button type="button" class="st-btn glass small" data-go="r">Clear</button>`}</div>
      <div class="after" aria-live="polite">${done ? `<p><b>${ok === n && !bad ? "All of them." : `You found ${ok} of ${n}${bad ? `, and ${bad} that ${bad === 1 ? "does" : "do"} not help` : ""}.`}</b> ${n === top ? "Each of them gives you the best hand there can be." : top ? `${top} of them give${top === 1 ? "s" : ""} you the best hand there can be. They carry a star. After the other ${n - top} somebody can have a better one.` : "But after none of them you have the best hand there can be."}</p><div class="st-tiles three">${big(n, "Cards that help")}${big(chance(n / left), "On the next card")}${big(chance(board.length === 3 ? two : n / left), board.length === 3 ? "With 2 cards to come" : "On the river")}</div>` : ""}</div>`;
    $$(".dk:not(.gone)", el).forEach(b => b.onclick = () => { const c = b.dataset.c; sel.has(c) ? sel.delete(c) : sel.add(c); b.classList.toggle("on", sel.has(c)); b.setAttribute("aria-pressed", String(sel.has(c))); $('[data-go="c"]', el).textContent = `Check (${sel.size})`; });
    $$("[data-go]", el).forEach(b => b.onclick = () => { const g = b.dataset.go; if (g === "n") { [hero, board] = drawing(); sel = new Set(); done = false; } else if (g === "r") sel = new Set(); else done = true; draw(); if (g === "c") { say($(".after", el).textContent); toReasons(el); } refocus(g === "c" ? '[data-go="n"]' : ".dk:not(.gone)", el); });
  };
  draw();
});

/* ---------- how soon somebody has a better hand ---------- */
/* Your hand on a full board against 1 to 8 others with any cards: how often at least one of them is ahead. With 4 cards each, and with 2 each as in Hold'em, where you hold the 2 of yours that count. So both bars talk about the same hand */
function ahead(hero, board, most) {
  const B = ids(board), t = O.pairs(B), mine = Tb.best4(hero, board).mine, v4 = O.best(t, ...ids(hero)), v2 = P.best([...mine, ...board]).score, rng = P.seeded(5), dead4 = new Set([...hero, ...board]), dead2 = new Set([...mine, ...board]), rest4 = deck.filter(c => !dead4.has(c)).map(c => ID[c]), rest2 = deck.filter(c => !dead2.has(c)), better = new Map(), four = new Float64Array(most + 1), two = new Float64Array(most + 1), N = 6000;
  const up = (a, b) => { const k = ID[a] < ID[b] ? a + b : b + a; if (!better.has(k)) better.set(k, P.cmp(P.best([a, b, ...board]).score, v2) > 0); return better.get(k); }, take = (L, n) => { for (let i = 0; i < n; i++) { const j = i + Math.floor(rng() * (L.length - i)), x = L[i]; L[i] = L[j]; L[j] = x; } };
  for (let k = 0; k < N; k++) { take(rest4, most * 4); for (let i = 0; i < most; i++) if (O.best(t, rest4[i * 4], rest4[i * 4 + 1], rest4[i * 4 + 2], rest4[i * 4 + 3]) > v4) { for (let j = i + 1; j <= most; j++) four[j] += 1 / N; break; } take(rest2, most * 2); for (let i = 0; i < most; i++) if (up(rest2[i * 2], rest2[i * 2 + 1])) { for (let j = i + 1; j <= most; j++) two[j] += 1 / N; break; } } return { four, two };
}
def("omaha-crowd", "How soon does somebody have a better hand?", "Guess, then slide the number of players", (el, p) => {
  const id = "oc-" + ++uid, most = 8, A = ahead(p.hero, p.board, most), has = O.tell(p.hero, p.board); let seen = false;
  el.innerHTML = `${felt({ board: p.board, hero: p.hero })}<p class="rd-tell">You have ${esc(has)}. The others hold any 4 cards.</p>${slider(id, "Other players in the hand", 1, most, 1, p.others || 3)}<div class="st-actions"><button type="button" class="st-btn primary small" data-go="c">Show how often one of them is ahead</button></div><ul class="om-bars" hidden></ul><p class="note" aria-live="polite">What do you think: how often does at least one of them have a better hand?</p>`;
  const draw = () => { if (!seen) return; const n = +$("input", el).value; $(".om-bars", el).innerHTML = [["4 cards each, as in Omaha", A.four[n], 1], ["2 cards each, as in Hold'em", A.two[n], 0]].map(([t, v, on]) => `<li class="${on ? "on" : ""}"><b>${t}</b><span>${chance(v)}</span><i style="--p:${Math.round(v * 100)}"></i></li>`).join(""); $(".note", el).textContent = `Against ${plural(n, "player")} somebody is ahead of you ${chance(A.four[n])} of the time. In Hold'em the same hand would be behind ${chance(A.two[n])} of the time.`; };
  bindSliders(el, [{ id }], draw); $('[data-go="c"]', el).onclick = e => { seen = true; e.currentTarget.parentNode.hidden = true; $(".om-bars", el).hidden = false; draw(); say($(".note", el).textContent); $("input", el).focus({ preventScroll: true }); toReasons(el); };
});

/* ---------- which hands to raise ---------- */
/* Everybody in front of you folded. Raise or fold, for some hands from one seat after the other. hands: lists of 4 cards. What a raise earns comes from the coach */
const SEATS = [["UTG", "Under the gun"], ["HJ", "Hijack"], ["CO", "Cutoff"], ["BTN", "Button"], ["SB", "Small blind"]], kept = new Map();
const earns = (h, seat) => { const k = seat + h.join(); if (!kept.has(k)) { const { T, me } = Td.yours({ game: "omaha", hero: h, seat, board: [], moves: "", who: { UTG: "", HJ: "", CO: "", BTN: "", SB: "", BB: "" } }), o = Oc.advise(T, me, true); kept.set(k, o.price); } return kept.get(k); };
def("omaha-first", "Raise or fold?", "6 hands, 5 seats", (el, p) => {
  const hands = p.hands.map(sort); let seat = p.seat || "UTG", mine = new Map(), done = false;
  el.innerHTML = `<div class="st-chips wrap" role="group" aria-label="Your seat">${SEATS.map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${v === seat}">${t}</button>`).join("")}</div><p class="rd-tell"></p><ul class="om-first"></ul><div class="st-actions"><button type="button" class="st-btn primary small" data-go="c"></button></div><p class="note" aria-live="polite"></p>`;
  const draw = () => {
    const all = mine.size === hands.length, go = $('[data-go="c"]', el), good = hands.filter((h, k) => { const r = earns(h, seat).raise; return Math.abs(r) <= .35 || mine.get(k) === (r > 0 ? "raise" : "fold"); }).length, next = SEATS[(SEATS.findIndex(s => s[0] === seat) + 1) % SEATS.length];
    $(".rd-tell", el).textContent = `${seat === "UTG" ? "You act first." : "Everybody in front of you folded."} ${{ UTG: 5, HJ: 4, CO: 3, BTN: 2, SB: 1 }[seat]} ${seat === "SB" ? "player acts" : "players act"} after you.`;
    $(".om-first", el).innerHTML = hands.map((h, k) => { const r = earns(h, seat).raise, x = done ? Math.abs(r) <= .35 ? "Even" : r > 0 ? "Raise" : "Fold" : "", ok = x === "Even" || x.toLowerCase() === mine.get(k); return `<li class="${done ? ok ? "ok" : "off" : ""}"><span>${show(h)}</span><span class="om-two" role="group" aria-label="${esc(O.startWords(h))}">${["raise", "fold"].map(a => `<button type="button" class="st-btn small ${mine.get(k) === a ? "primary" : "glass"}" data-h="${k}" data-a="${a}" aria-pressed="${mine.get(k) === a}" ${done ? "disabled" : ""}>${a === "raise" ? "Raise" : "Fold"}</button>`).join("")}</span><small>${done ? `<b>${x === "Even" ? "About even" : x}</b> ${plus(r)}` : ""}</small></li>`; }).join("");
    go.textContent = done ? `Now from the ${next[1].toLowerCase()}`.replace("from the under", "from under") : "Check"; go.disabled = !done && !all; $(".note", el).textContent = done ? `${good} of ${hands.length} right. The number is what a raise earns on average in big blinds. A fold earns nothing and costs nothing.` : "Choose for every hand.";
  };
  el.onclick = e => { const b = e.target.closest("button"); if (!b || b.disabled) return; if (b.dataset.v) { seat = b.dataset.v; mine = new Map(); done = false; } else if (b.dataset.a) mine.set(+b.dataset.h, b.dataset.a); else if (done) { seat = SEATS[(SEATS.findIndex(s => s[0] === seat) + 1) % SEATS.length][0]; mine = new Map(); done = false; } else done = true; $$("[data-v]", el).forEach(x => x.setAttribute("aria-pressed", String(x.dataset.v === seat))); draw(); if (b.dataset.a) refocus(`[data-h="${b.dataset.h}"][data-a="${b.dataset.a}"]`, el); else if (b.dataset.go) { say($(".note", el).textContent); refocus(done ? '[data-go="c"]' : "[data-h]", el); } };
  draw();
});

/* ---------- one decision ---------- */
/* A told hand up to your turn. You choose, then every move shows how often the others fold, how often you win when somebody stays, and what it earns from here on. why: what the lesson says about it.
   kinds: the same hand against other people in the seat `of`, one after the other. best: the move the lesson counts on (with kinds: one for each). It is never shown: tools/omaha-facts.js looks whether the coach still agrees */
const lines = T => { const out = [], seen = new Set(); [0, 1, 2, 3].forEach(s => { const L = T.log.filter(e => { if (!e.pot || e.i < 0 || e.s !== s || e.a === "fold" && !seen.has(e.i)) return false; seen.add(e.i); return true; }).map(e => ({ pos: T.seats[e.i].pos, you: !!T.seats[e.i].you, a: e.a, to: e.to / T.bb, all: e.all })); if (L.length) out.push([s, Td.tell(L)]); }); return out; };
const WAY = { tag: "plays steady", lag: "is wild", station: "calls a lot", rock: "is careful" }, KIND = { tag: "Steady", lag: "Wild", station: "Calls a lot", rock: "Careful" }, STREET = ["Before the flop", "The flop", "The turn", "The river"], and = L => L.length > 1 ? `${L.slice(0, -1).join(", ")} and ${L[L.length - 1]}` : L[0] || "";
def("omaha-play", "What do you do?", "Every move gets a price", (el, p) => {
  const of = p.of || Object.keys(p.who || {})[0]; let who = p.kinds ? { ...p.who, [of]: p.kinds[0] } : p.who || {}, mine = null;
  const draw = () => {
    const { T, me } = Td.yours({ ...p, who, game: "omaha" }); T.seats.forEach(s => { if (!s.you) s.name = "the " + s.pos; }); const L = Tb.legal(T), pot = Tb.pot(T), foes = T.seats.filter((s, i) => i !== me && !s.fold).length, list = L.check ? [["check", 0], ...(L.raise ? [["raise", Tb.fit(T, pot / 2)], ["raise", L.max]] : [])] : [["fold", 0], ["call", 0], ...(L.raise ? [["raise", L.max]] : [])], name = ([a, to]) => a === "raise" ? L.call ? `Raise to ${bb(to / 2)}` : `Bet ${bb(to / 2)}` : a === "call" ? `Call ${bb(L.call / 2)}` : a === "check" ? "Check" : "Fold";
    const o = mine === null ? null : Oc.advise(T, me, true), M = o && T.street ? list.map(([a, to]) => o.A.moves.find(m => a === "raise" ? m.a === 2 && m.to === to : m.a === (a === "fold" ? 0 : 1))) : null, ev = k => (T.street ? M[k] ? M[k].ev / T.bb : 0 : list[k][0] === "check" ? o.price.call : o.price[list[k][0]] || 0), top = o ? Math.max(...list.map((_, k) => ev(k))) : 0, near = o ? T.street ? o.noise / T.bb : o.noise : 0, best = o ? list.map((_, k) => k).filter(k => top - ev(k) <= near) : [], a = o ? list[mine][0] : "", good = best.includes(mine), size = o && !good && list[mine][0] === "raise" && list[best[0]][0] === "raise", ups = list.some(m => m[0] === "raise"), people = Object.keys(who).filter(k => WAY[who[k]] && T.seats.some(s => s.pos === k && !s.fold)).map(k => `the ${k} ${WAY[who[k]]}`);
    if (T.street && !o) setTimeout(() => { if (el.isConnected) Oc.think(T, me); }, 600);
    el.innerHTML = `${p.kinds ? `<div class="st-chips wrap" role="group" aria-label="The ${of}">${p.kinds.map(k => `<button type="button" data-w="${k}" aria-pressed="${who[of] === k}">${KIND[k]}</button>`).join("")}</div>` : ""}<div class="rd-head"><div data-z="felt">${felt({ board: T.board, slots: 5, pot: `Pot ${bb(pot / 2)}`, hero: p.hero })}</div><div class="rd-say">${lines(T).map(([s, t]) => `<p><b>${STREET[s]}.</b> ${esc(t)}</p>`).join("")}<p class="note">You are the ${p.seat}${people.length ? `. ${and(people).replace(/^t/, "T")}` : ""}.${L.call ? ` It costs ${bb(L.call / 2)} to stay.` : ""}</p></div></div>
      <div class="st-actions om-moves">${list.map((m, k) => `<button type="button" class="st-btn ${o ? best.includes(k) ? "om-yes" : k === mine && !size ? "om-no" : "glass" : "glass"} small" data-k="${k}" ${o ? "disabled" : ""}>${name(m)}</button>`).join("")}</div>
      <div class="after" aria-live="polite">${o ? `<p><b>${good ? best.length > 1 ? "Right. It is close here." : "Right." : size ? `The right idea. ${name(list[best[0]])} earns more.` : `${name(list[best[0]])} is better.`}</b> ${esc(o[a === "check" ? "call" : a].why)}</p>${p.why ? `<p>${md(p.why)}</p>` : ""}<table class="om-worth"><thead><tr><th scope="col">Move</th>${T.street ? `${ups ? `<th scope="col">${foes > 1 ? "All fold" : "They fold"}</th>` : ""}<th scope="col">You win${ups ? ` if ${foes > 1 ? "one stays" : "they stay"}` : ""}</th>` : ""}<th scope="col">Earns</th></tr></thead><tbody>${list.map((m, k) => `<tr class="${best.includes(k) ? "best" : ""}"><th scope="row">${name(m)}</th>${T.street ? `${ups ? `<td>${m[0] === "raise" ? chance(M[k].folds) : ""}</td>` : ""}<td>${m[0] === "fold" ? "" : chance(M[k].won)}</td>` : ""}<td><b>${m[0] === "fold" ? "0bb" : plus(ev(k))}</b></td></tr>`).join("")}</tbody></table><p class="note">Counted from here on, on average. What you put in before is gone either way.</p><div><div class="st-actions">${p.kinds && p.kinds.indexOf(who[of]) < p.kinds.length - 1 ? '<button type="button" class="st-btn primary small" data-go="w">The next player</button>' : ""}<button type="button" class="st-btn glass small" data-go="a">Try again</button></div></div>` : ""}</div>`;
    $$("[data-k]", el).forEach(b => b.onclick = () => { mine = +b.dataset.k; draw(); say($(".after p", el).textContent); refocus(p.kinds ? "[data-go]" : '[data-go="a"]', el); toReasons(el); });
    const to = w => { who = { ...who, [of]: w }; mine = null; draw(); }; $$("[data-w]", el).forEach(b => b.onclick = () => { to(b.dataset.w); refocus(`[data-w="${b.dataset.w}"]`, el); }); $$("[data-go]", el).forEach(b => b.onclick = () => { if (b.dataset.go === "w") to(p.kinds[p.kinds.indexOf(who[of]) + 1]); else { mine = null; draw(); } refocus("[data-k]", el); });
  };
  draw();
});
window.OmahaTools = { nuts, helps, ahead, earns, together, deal, drawing };
})();
