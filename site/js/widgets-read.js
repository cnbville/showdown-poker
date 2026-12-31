/* The tools of the Expert courses: what somebody can have after every move, every next card, what a bet of each size does, the answer to a raise, and a plan for the chips.
   They count live with told.js, so they know the same players and the same coach as the tables. Nothing here is written down in advance: a lesson only says who did what.
   Most of them ask first and count afterwards, because a guess that turns out wrong is remembered for longer. */
(function () {
"use strict";
const { $, $$, esc, md, pct, num, felt, say, along, slideTo, toReasons } = window.UI, P = window.Poker, B = window.Bots, Tb = window.Table, Td = window.Told, Mi = window.Mind, { def, slider, big, refocus } = window.Widgets;
let uid = 0;
const chance = x => (x <= 0 ? 0 : x >= 1 ? 100 : Math.min(99, Math.max(1, Math.round(x * 100)))) + "%", bb = x => `${Math.round(x * 10) / 10}bb`, plus = x => (x > .04 ? "+" : x < -.04 ? "\u2212" : "") + (Math.round(Math.abs(x) * 10) / 10).toFixed(1) + "bb";
const chips = (name, list, on, key) => `<div class="st-chips wrap" role="group" aria-label="${esc(name)}" data-k="${key}">${list.map(([v, t]) => `<button type="button" data-v="${esc(v)}" aria-pressed="${v === on}">${t}</button>`).join("")}</div>`;
const press = (box, v) => $$("button", box).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.v === v)));
const told = p => ({ hero: p.hero, seat: p.seat, board: p.board || [], moves: p.moves, who: p.who, stack: p.stack, stacks: p.stacks, players: p.players });
const seatsIn = p => [...new Set(Td.list(p).map(m => m.split(" ")[0]))], other = p => p.of || seatsIn(p).find(s => s !== p.seat);
const KIND = { mind: "Somebody who thinks", tag: "A steady player", lag: "Somebody wild", station: "Somebody who calls a lot", rock: "Somebody careful" }, short = { mind: "Thinks", tag: "Steady", lag: "Wild", station: "Calls a lot", rock: "Careful" };
const plainName = c => P.codeWords(c).replace(/\b(Ace|King|Queen|Jack|Ten)\b/g, x => x.toLowerCase()), SUIT = c => `${c[0] === "T" ? "10" : c[0]}<i class="${"hd".includes(c[1]) ? "red" : ""}">${P.SYM[c[1]]}</i>`, two = h => `<span class="rd-cards">${h.map(SUIT).join(" ")}</span>`;

/* ---------- the 169 hands, and what they make ---------- */
const GROUPS = ["Nothing yet", "A draw", "A weaker pair", "One good pair", "Two pair or better"], MAKES = ["nothing", "a draw", "a weaker pair", "one good pair", "two pair or better"];
const R13 = [...P.R13], NAMES = R13.flatMap((a, i) => R13.map((b, j) => i === j ? a + b : i < j ? a + b + "s" : b + a + "o")), AT = new Map(B.CODES.map((c, k) => [c, k]));
// a square for every hand: how big it is says how many of its combinations are still there, and the color what most of them make. One of the 169 can be reached with the keyboard, the arrows go on from there
const grid = label => `<div class="chart rd-chart" role="group" aria-label="${esc(label)}">${NAMES.map((c, k) => `<button type="button" data-h="${c}" tabindex="${k ? -1 : 0}">${c}</button>`).join("")}</div>`;
const part = p => p > .9 ? "nearly all of them fit" : p > .62 ? "most of them fit" : p > .38 ? "about half of them fit" : p > .12 ? "only a few of them fit" : p > .02 ? "hardly any of them fit" : "none of them fits";
function paint(box, r, sel) {
  $$("button", box).forEach(b => { const c = AT.get(b.dataset.h), x = r.names[c] < .02 ? 0 : r.names[c]; b.style.setProperty("--p", x ? Math.max(.2, Math.sqrt(x)).toFixed(3) : "0"); b.className = `${r.p ? `g${Math.max(0, r.kind[c])}` : "g5"}${x ? "" : " none"}`; b.setAttribute("aria-pressed", String(b.dataset.h === sel)); });
}
const about = (r, name) => { const c = AT.get(name), n = r.all[c], x = r.names[c]; return `<b>${name}: ${esc(plainName(name))}.</b> ${n === 1 ? "One combination is" : `${n} combinations are`} possible, and ${n === 1 ? x > .62 ? "it fits" : x > .12 ? "it fits half the time" : "it does not fit" : part(x)} the moves so far.${r.p && x > .02 ? ` ${n === 1 ? "It has" : "Most have"} ${MAKES[Math.max(0, r.kind[c])]}.` : ""}`; };
function walkGrid(box, tap) {
  box.onclick = e => { const b = e.target.closest("button"); if (b) tap(b.dataset.h); };
  box.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -13, ArrowDown: 13 }[e.key], list = $$("button", box), i = list.indexOf(document.activeElement); if (!d || i < 0) return; const n = i + d; if (n < 0 || n > 168 || Math.abs(d) === 1 && Math.floor(n / 13) !== Math.floor(i / 13)) return; e.preventDefault(); list[i].tabIndex = -1; list[n].tabIndex = 0; list[n].focus(); };
}
// the five groups with their shares. was: the shares one step earlier
const shares = (p, was, river) => `<ul class="rd-list">${GROUPS.map((g, k) => river && k === 1 ? "" : `<li class="g${k}"><b>${river && !k ? "Nothing" : g}</b><small>${was ? `${chance(was[k])} before` : ""}</small><span>${chance(p[k])}</span><i style="--p:${Math.round(p[k] * 100)}"></i></li>`).join("")}</ul>`;

/* ---------- what can they have? ---------- */
/* A told hand, one step for every street on which the seat `of` moved. notes: what the lesson says to each step. both: also show what they think that you can have. ask: let the student guess the last chance to win */
def("holding", "What can they have?", "Step through the hand", (el, p) => {
  const H = told(p), of = other(p), S = Td.steps(H, of), notes = p.notes || [], id = "rh-" + ++uid, memo = new Map(); let k = 0, view = "them", sel = "", guess = p.ask === false ? 0 : null;
  const look = (n, v) => { const key = n + v; if (!memo.has(key)) { const { T, me } = Td.table(H, S[n].n, true), j = T.seats.findIndex(s => s.pos === of); memo.set(key, { T, r: Td.read(T, me, v === "you" ? me : j) }); } return memo.get(key); };
  el.innerHTML = `<div class="rd-head"><div data-z="felt"></div><div class="rd-say" aria-live="polite"><h3></h3><p></p><p class="note"></p></div></div>
    <div class="st-actions"><button type="button" class="st-btn glass small" data-go="b">Back</button><button type="button" class="st-btn primary small" data-go="n"></button></div>
    ${p.both ? chips("Whose cards", [["them", `The ${of}`], ["you", "You, in their eyes"]], view, "view") : ""}
    <div class="rd-wrap">${grid(`Hands of the ${of}`)}<div class="rd-side"><div data-z="list"></div><div data-z="win"></div></div></div><p class="note rd-cell" aria-live="polite"></p>`;
  const box = $(".rd-chart", el), next = $('[data-go="n"]', el), back = $('[data-go="b"]', el), draw = quiet => {
    const s = S[k], { T, r } = look(k, view), was = k ? look(k - 1, view).r.p : null, river = s.street === 3, last = k === S.length - 1, old = k ? S[k - 1].street : -1;
    $('[data-z="felt"]', el).innerHTML = felt({ board: T.board.slice(), slots: 5, pot: `Pot ${bb(Tb.pot(T) / 2)}`, hero: p.hero, fresh: quiet ? null : new Set(s.street > old ? p.board.slice(old < 1 ? 0 : old + 2, s.street + 2) : []) });
    $("h3", el).textContent = ["Before the flop", "The flop", "The turn", "The river"][s.street]; $(".rd-say p", el).textContent = Td.tell(s.moves); $(".rd-say .note", el).innerHTML = notes[k] ? md(notes[k]) : ""; $(".rd-say .note", el).hidden = !notes[k];
    paint(box, r, sel); $('[data-z="list"]', el).innerHTML = r.p ? shares(r.p, was, river) : `<p class="rd-count"><b>${Math.round(Td.pairs(r) / 13.26)}%</b> of all starting hands. After the flop the colors say what each of them makes.</p>`;
    const win = $('[data-z="win"]', el), E = look(k, "them").r.E; if (!r.p) win.innerHTML = ""; else if (last && guess === null) {
      win.innerHTML = `<div class="rd-ask">${slider(id, "How often do you win here?", 0, 100, 1, 50, v => v + "%")}<button type="button" class="st-btn primary small" data-go="g">Check my guess</button></div>`; const i = $("input", win); along(i); i.oninput = () => { $("output", win).textContent = i.value + "%"; };
      $('[data-go="g"]', win).onclick = () => { guess = +i.value; draw(true); const t = $(".rd-win", win); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); toReasons(el); } };
    } else { const off = guess === null ? 0 : Math.abs(guess - E * 100), hit = last && p.ask !== false; win.innerHTML = `<div class="rd-win"><b>${chance(E)}</b><span>of the time your hand is the best one${river ? "" : " in the end"}${hit ? `. You said ${guess}%: ${off <= 4 ? "very close" : off <= 10 ? "close enough for the table" : guess > E * 100 ? "you trusted your hand too much" : "your hand is better than you thought"}` : ""}.</span></div>`; }
    back.disabled = !k; next.textContent = last ? "Start over" : ["To the flop", "To the turn", "To the river"][s.street] || "Next"; if (S[k + 1] && S[k + 1].street > s.street + 1) next.textContent = "Next step"; if (sel) $(".rd-cell", el).innerHTML = about(r, sel); else $(".rd-cell", el).textContent = "The bigger the square, the more combinations of that hand are left. Tap one.";
  };
  walkGrid(box, h => { sel = h; draw(true); }); next.onclick = () => { k = (k + 1) % S.length; draw(); }; back.onclick = () => { if (k) { k--; draw(); } };
  const v = $('[data-k="view"]', el); if (v) v.onclick = e => { const b = e.target.closest("button"); if (!b) return; view = b.dataset.v; press(v, view); $(".rd-chart", el).setAttribute("aria-label", view === "you" ? `What the ${of} thinks that you can have` : `Hands of the ${of}`); draw(true); };
  draw(true);
});

/* ---------- every next card ---------- */
/* One more card comes: how often you win after each of those that are left. First the student taps the one to be afraid of */
def("next-card", "Every next card", "First tap the card that hurts you most", (el, p) => {
  const H = told(p), of = other(p), { T, me } = Td.table(H), j = T.seats.findIndex(s => s.pos === of), r = Td.read(T, me, j), dead = new Set([...p.hero, ...p.board]), ids = p.board.map(c => Tb.ID[c]), mine = Mi.pairOf(p.hero), after = new Map(), end = p.board.length === 4; let sel = "", first = "";
  const count = c => { if (!after.has(c)) { const X = Mi.prep([...ids, Tb.ID[c]]), g = [0, 0, 0, 0, 0]; let sum = 0; for (const h of X.live) { sum += r.w[h]; g[X.g[h] & 7] += r.w[h]; } after.set(c, { E: Mi.share(X, [r.w])[mine], p: g.map(x => x / (sum || 1)) }); } return after.get(c); };
  const deck = P.SUITS.split("").flatMap(s => P.RANKS.split("").reverse().map(x => x + s)), left = deck.filter(c => !dead.has(c));
  el.innerHTML = `${felt({ board: p.board, slots: 5, pot: `Pot ${bb(Tb.pot(T) / 2)}`, hero: p.hero })}<p class="rd-tell">${esc(Td.tell(Td.steps(H, of).slice(-1)[0].moves))} You win ${chance(r.E)} of the time.</p><div class="deck rd-deck">${deck.map(c => `<button type="button" class="dk ${"hd".includes(c[1]) ? "red" : ""}${dead.has(c) ? " gone" : ""}" data-c="${c}" ${dead.has(c) ? "disabled" : ""} aria-label="${P.cardName(c)}">${c[0] === "T" ? "10" : c[0]}<i>${P.SYM[c[1]]}</i><em></em></button>`).join("")}</div><div class="feedback" aria-live="polite"><p>${plural(left.length)} cards are left in the deck. Which one do you want to see least? Tap it.</p></div>`;
  const words = c => { const x = count(c), d = Math.round(x.E * 100) - Math.round(r.E * 100), up = Math.round(x.p[4] * 100) - Math.round(r.p[4] * 100); return `<b>${SUIT(c)}: you win ${chance(x.E)}.</b> ${d ? `That is ${Math.abs(d)} points ${d > 0 ? "more" : "less"} than before.` : "That changes nothing."} They have two pair or better ${chance(x.p[4])} of the time${up ? ` instead of ${chance(r.p[4])}` : ""}${end ? "" : `, and a draw ${chance(x.p[1])}`}.`; };
  const show = () => { $$(".dk:not(.gone)", el).forEach(b => { const x = count(b.dataset.c), d = x.E - r.E; $("em", b).textContent = Math.round(x.E * 100); b.classList.toggle("up", d > .015); b.classList.toggle("down", d < -.015); b.style.setProperty("--d", Math.min(1, Math.abs(d) / .25).toFixed(2)); b.setAttribute("aria-label", `${P.cardName(b.dataset.c)}: you win ${chance(x.E)}`); b.setAttribute("aria-pressed", String(b.dataset.c === sel)); }); };
  const list = L => L.map(c => SUIT(c)).join(", ").replace(/, ([^,]*)$/, " and $1");
  $(".rd-deck", el).onclick = e => { const b = e.target.closest(".dk"); if (!b || b.disabled) return; sel = b.dataset.c; const start = !first; if (start) first = sel; show();
    if (start) { const by = left.slice().sort((x, y) => count(x).E - count(y).E), n = by.indexOf(sel) + 1, bad = by.slice(0, 3), good = by.slice(-3).reverse(); $(".feedback", el).innerHTML = `<p>${words(sel)}</p><p>${n === 1 ? "No card is worse." : n <= 6 ? `Good eye: only ${n - 1} ${n === 2 ? "card is" : "cards are"} worse.` : `${n - 1} cards are worse.`} The worst ones are ${list(bad)}, the best ones ${list(good)}. The numbers show your chance after each card. Tap any of them.</p>`; toReasons(el); } else $(".feedback", el).innerHTML = `<p>${words(sel)}</p>`; };
});
const plural = n => n; // the number alone: the noun stands in the sentence

/* ---------- every size of a bet ---------- */
/* A curve over the size of the bet. earn: what it is worth against a check, on the river only, because before it the cards to come are not counted. fold: how often they fold, and how often a bluff needs that.
   hands: other hands of yours with the same moves. kinds: other players in their seat */
const TICKS = [[1 / 3, "\u2153"], [.5, "\u00bd"], [1, "pot"], [2, "2\u00d7"], [4, "4\u00d7"], [8, "8\u00d7"], [16, "16\u00d7"]];
const sized = f => f < .29 ? "a quarter of the pot" : f < .37 ? "a third of the pot" : f < .45 ? "2 fifths of the pot" : f < .56 ? "half the pot" : f < .7 ? "2 thirds of the pot" : f < .85 ? "3 quarters of the pot" : f < 1.12 ? "the whole pot" : `${num(Math.round(f * 10) / 10)} times the pot`;
def("bet-sizes", "What does each bet do?", "Choose a size, then check", (el, p) => {
  const H = told(p), of = other(p), hands = [p.hero, ...(p.hands || []).filter(x => x.join() !== p.hero.join())], kinds = p.kinds || [(p.who && p.who[of]) || "mind"], river = p.board.length === 5, id = "rs-" + ++uid, memo = new Map(), open = new Set(); let h = 0, who = kinds[0], view = p.view || (river ? "earn" : "fold"), at = -1;
  const calc = (n, w) => { const key = n + w; if (!memo.has(key)) { const { T, me } = Td.yours({ ...H, hero: hands[n], who: { ...(p.who || {}), [of]: w } }), z = Td.sizes(T, me); memo.set(key, { ...z, pot: Tb.pot(T) / 2, T }); } return memo.get(key); };
  el.innerHTML = `<div data-z="felt"></div><p class="rd-tell"></p>${hands.length > 1 ? chips("Your cards", hands.map((x, n) => [String(n), two(x)]), "0", "hand") : ""}${kinds.length > 1 ? chips("The other player", kinds.map(x => [x, short[x]]), who, "who") : ""}${river && p.view !== "fold" ? chips("The curve", [["earn", "What it earns"], ["fold", "How often they fold"]], view, "view") : ""}
    ${slider(id, "Your bet", 0, 1, 1, 0, () => "")}<div class="st-actions"><button type="button" class="st-btn primary small" data-go="c">Check this size</button></div><div class="rd-plot"></div><div class="st-tiles three" hidden></div><p class="note rd-best" aria-live="polite"></p>`;
  const input = $("input", el), out = $("output", el), plot = $(".rd-plot", el), tiles = $(".st-tiles", el), go = $('[data-go="c"]', el);
  const draw = () => {
    const Z = calc(h, who), L = Z.list, seen = open.has(h + who) || view === "fold", best = L.reduce((a, x, n) => x.ev > L[a].ev ? n : a, 0); if (at < 0 || at >= L.length) at = Math.min(L.length - 1, Math.max(0, L.findIndex(x => x.f >= .5)));
    input.max = L.length - 1; slideTo(input, at); const x = L[at]; out.textContent = x.all ? `all-in, ${bb(x.to / 2)}` : bb(x.to / 2); input.setAttribute("aria-valuetext", `${bb(x.to / 2)}, ${sized(x.f)}`);
    $('[data-z="felt"]', el).innerHTML = felt({ board: p.board, slots: 5, pot: `Pot ${bb(Z.pot)}`, hero: hands[h] }); $(".rd-tell", el).textContent = `${Td.tell(Td.steps({ ...H, hero: hands[h] }, of).slice(-1)[0].moves)} Now it is your turn.`;
    go.parentNode.hidden = seen; plot.hidden = tiles.hidden = !seen; const note = $(".rd-best", el); if (!seen) { note.textContent = `${sized(x.f)[0].toUpperCase() + sized(x.f).slice(1)}. What would you bet with this hand? Slide to it first.`; return; }
    curve(plot, view, view === "earn" ? hands.map((_, n) => open.has(n + who) || n === h ? calc(n, who).list : null) : [L], view === "earn" ? h : 0, at, best, n => { at = n; draw(); });
    tiles.innerHTML = big(chance(x.fold), "They fold") + (view === "earn" ? big(chance(x.won), "You win when they call") + big(plus(x.ev), "Worth, against a check") : big(chance(x.f / (1 + x.f)), "A bluff needs") + big(chance(1 - x.fold), "They stay"));
    note.innerHTML = view === "earn" ? L[best].ev < .05 ? "Every bet loses something here. <b>Check.</b>" : at === best ? `<b>${sized(x.f)[0].toUpperCase() + sized(x.f).slice(1)}: no size is worth more.</b>` : `${sized(x.f)[0].toUpperCase() + sized(x.f).slice(1)}. The best size is <b>${bb(L[best].to / 2)}</b>, ${sized(L[best].f)}. This one is worth ${bb(L[best].ev - x.ev)} less.` : x.fold > x.f / (1 + x.f) + .005 ? `${sized(x.f)[0].toUpperCase() + sized(x.f).slice(1)}. They fold more often than a bluff needs, so this bet earns something with any two cards.` : `${sized(x.f)[0].toUpperCase() + sized(x.f).slice(1)}. They do not fold often enough for a bluff with nothing at all. You need a hand that can still win.`;
  };
  input.oninput = () => { at = +input.value; draw(); }; go.onclick = () => { open.add(h + who); draw(); input.focus({ preventScroll: true }); toReasons(el); };
  $$("[data-k]", el).forEach(box => { box.onclick = e => { const b = e.target.closest("button"); if (!b) return; press(box, b.dataset.v); if (box.dataset.k === "hand") h = +b.dataset.v; else if (box.dataset.k === "who") who = b.dataset.v; else view = b.dataset.v; draw(); }; });
  draw(); new ResizeObserver(() => { if (!plot.hidden) draw(); }).observe(el);
});
/* The drawing itself. L: one list of sizes for each hand, null for one that has not been asked for yet. on: which of them is in front. The others lie behind it in grey */
let wide = 0;
function curve(box, view, L, on, at, best, pick) {
  const W = Math.max(270, Math.round(box.clientWidth || box.parentNode.clientWidth || wide || 560)), h = W < 460 ? 210 : 260, l = 52, r = 14, t = 14, b = 30; wide = W; const main = L[on], lo = Math.log2(.25), hi = Math.log2(Math.max(2, ...main.map(x => x.f))), X = f => l + (Math.log2(Math.max(.25, f)) - lo) / (hi - lo) * (W - l - r);
  let top, low; if (view === "fold") { low = 0; top = 1; } else { const all = L.filter(Boolean).flat().map(x => x.ev), m = Math.max(2, ...all), n = Math.min(-1, ...all); top = m * 1.12; low = Math.max(n * 1.1, -1.1 * Math.max(m, 4)); }
  const Y = v => t + (top - v) / (top - low) * (h - t - b), path = (list, get) => list.map((x, n) => `${n ? "L" : "M"}${X(x.f).toFixed(1)} ${Y(get(x)).toFixed(1)}`).join(""), step = view === "fold" ? .25 : [1, 2, 5, 10, 20, 50].find(s => (top - low) / s <= 6) || 100, lines = []; for (let v = Math.ceil(low / step) * step; v <= top + 1e-9; v += step) lines.push(v);
  const ev = x => x.ev, fold = x => x.fold, need = x => x.f / (1 + x.f), x = main[at], clip = "rc-" + ++uid, v = view === "fold" ? fold(x) : ev(x), inside = Math.max(low, Math.min(top, v)), name = view === "fold" ? "how often they fold, by the size of the bet" : "what a bet is worth against a check, by its size";
  const ends = view === "fold" ? (() => { const e = main[main.length - 1], y1 = Y(fold(e)), y2 = Y(need(e)), near = Math.abs(y1 - y2) < 16; return `<text x="${W - r}" y="${(near ? Math.min(y1, y2) - 8 : y1 - 8).toFixed(1)}" text-anchor="end" class="hi">they fold</text><text x="${W - r}" y="${(near ? Math.max(y1, y2) + 17 : y2 + (y2 > y1 ? 17 : -8)).toFixed(1)}" text-anchor="end">a bluff needs</text>`; })() : "";
  box.innerHTML = `<svg width="${W}" height="${h}" viewBox="0 0 ${W} ${h}" role="img" aria-label="A curve: ${name}. ${main.filter((_, n) => n % 3 === 0).map(y => `${sized(y.f)}: ${view === "fold" ? chance(y.fold) : plus(y.ev)}`).join(", ")}."><clipPath id="${clip}"><rect x="${l}" y="${t - 6}" width="${W - l - r + 8}" height="${h - t - b + 12}"/></clipPath>
    ${lines.map(y => `<line x1="${l}" x2="${W - r}" y1="${Y(y).toFixed(1)}" y2="${Y(y).toFixed(1)}" class="${view === "earn" && Math.abs(y) < 1e-9 ? "zero" : ""}"/><text x="${l - 8}" y="${(Y(y) + 4).toFixed(1)}" text-anchor="end">${view === "fold" ? Math.round(y * 100) + "%" : Math.abs(y) < 1e-9 ? "check" : (y > 0 ? "+" : "\u2212") + Math.abs(y) + "bb"}</text>`).join("")}
    ${TICKS.filter(([f]) => Math.log2(f) <= hi + .01).map(([f, n]) => `<text x="${X(f).toFixed(1)}" y="${h - 8}" text-anchor="middle">${n}</text>`).join("")}
    <g clip-path="url(#${clip})">${L.map((y, n) => y && n !== on ? `<path d="${path(y, ev)}" class="ghost"/>` : "").join("")}${view === "fold" ? `<path d="${path(main, need)}" class="need"/>` : ""}<path d="${path(main, view === "fold" ? fold : ev)}" class="main"/></g>${ends}
    ${view === "earn" && main[best].ev > .05 && best !== at ? `<circle cx="${X(main[best].f).toFixed(1)}" cy="${Y(ev(main[best])).toFixed(1)}" r="4.500" class="best"/>` : ""}<line x1="${X(x.f).toFixed(1)}" x2="${X(x.f).toFixed(1)}" y1="${t}" y2="${h - b}" class="here"/><circle cx="${X(x.f).toFixed(1)}" cy="${Y(inside).toFixed(1)}" r="6.500" class="${view === "earn" && best === at ? "dot best" : "dot"}"/></svg>`;
  const svg = $("svg", box), move = e => { const q = svg.getBoundingClientRect(), px = (e.clientX - q.left) * W / q.width; let n = 0; main.forEach((y, m) => { if (Math.abs(X(y.f) - px) < Math.abs(X(main[n].f) - px)) n = m; }); if (n !== at) pick(n); }; svg.onpointerdown = move; svg.onpointermove = e => { if (e.pointerType === "mouse" || e.buttons) move(e); };
}

/* ---------- the answer to a raise ---------- */
/* What the coach does with each of the 169 hands when somebody has raised in front of you. way: one raise, a raise and a call, or your own raise that got raised again. In a lesson only the rows with a choice show */
const AFTER = { UTG: ["HJ", "CO", "BTN", "SB", "BB"], HJ: ["CO", "BTN", "SB", "BB"], CO: ["BTN", "SB", "BB"], BTN: ["SB", "BB"], SB: ["BB"] }, WAYS = [["one", "One raise"], ["call", "A raise and a call"], ["again", "They raise you again"]], charts = new Map();
function scene(way, seat, foe, who, stack) { // the moves in front of you. seat: yours, foe: the player who raised last
  const kinds = { [foe]: who }; if (way === "one") return { seat, moves: `${foe} r${foe === "SB" ? 3 : 2.5}`, who: kinds, stack };
  if (way === "call") { const list = ["UTG", "HJ", "CO", "BTN", "SB", "BB"], c = list[list.indexOf(foe) + 1]; return { seat, moves: `${foe} r2.5, ${c} c`, who: { ...kinds, [c]: "station" }, stack, caller: c }; }
  const last = ["SB", "BB"].includes(foe); return { seat, moves: `${seat} r2.5, ${foe} r${last ? 10 : 8}`, who: kinds, stack };
}
def("answers", "Your answer to a raise", "Tap a hand", (el, p) => {
  let way = p.way || "one", seat = p.seat || "BB", foe = p.from || "BTN", who = p.who || "mind", stack = String(p.stack || 100), sel = p.hand || "AJs"; const free = p.free ? new Set(p.free) : new Set(["way", "seat", "from", "who", "stack"]), R = () => way === "again" ? AFTER : null;
  const seats = () => way === "one" ? ["HJ", "CO", "BTN", "SB", "BB"] : way === "call" ? ["BTN", "SB", "BB"] : ["UTG", "HJ", "CO", "BTN"], foes = () => { const list = ["UTG", "HJ", "CO", "BTN", "SB", "BB"], i = list.indexOf(seat); return way === "again" ? list.slice(i + 1) : way === "call" ? list.slice(0, i - 1).slice(-3) : list.slice(0, i); };
  el.innerHTML = `<div class="rd-rows"></div><div class="rd-wrap"><div class="chart an-chart" role="group" aria-label="Your answer with each hand">${NAMES.map((c, k) => `<button type="button" data-h="${c}" tabindex="${c === sel ? 0 : -1}">${c}</button>`).join("")}</div><div class="rd-side"><div class="legend an-legend"></div><div class="feedback" aria-live="polite"></div></div></div>`;
  const box = $(".an-chart", el), row = (key, name, list, on, label) => free.has(key) && list.length > 1 ? `<div class="rd-row"><span class="st-label">${name}</span>${chips(name, list.map(x => Array.isArray(x) ? x : [x, label ? label(x) : x]), on, key)}</div>` : "";
  const draw = focus => {
    if (!seats().includes(seat)) seat = seats().slice(-1)[0]; if (!foes().includes(foe)) foe = foes().slice(-1)[0]; const key = [way, seat, foe, who, stack].join(), s = scene(way, seat, foe, who, +stack); if (!charts.has(key)) charts.set(key, Td.answers({ ...s, seat })); const A = charts.get(key);
    $(".rd-rows", el).innerHTML = row("way", "What happened", WAYS, way) + row("seat", "You", seats(), seat) + row("from", way === "again" ? "Who raises again" : "Who raised", foes(), foe) + row("who", "How they play", ["mind", "lag", "rock"], who, x => short[x]) + row("stack", "Chips", ["100", "40", "20"], stack, x => x + "bb"); if (focus) refocus(focus, el);
    let n = { raise: 0, call: 0, fold: 0 }, all = true; $$("button", box).forEach(b => { const c = AT.get(b.dataset.h), x = A[c], also = x.also.find(y => y !== "fold"), k = P.comboCount(b.dataset.h); n[x.a] += k; if (x.a === "raise" && !x.all) all = false; b.className = also && x.a !== "fold" ? "a-both" : `a-${x.a}`; b.setAttribute("aria-pressed", String(b.dataset.h === sel)); b.tabIndex = b.dataset.h === sel ? 0 : -1; });
    const share = k => Math.round(n[k] / 13.26) + "%"; $(".an-legend", el).innerHTML = `<span><i class="a-raise"></i>${all && n.raise ? "All-in" : "Raise"} ${share("raise")}</span><span><i class="a-call"></i>Call ${share("call")}</span><span><i class="a-fold"></i>Fold ${share("fold")}</span>${$(".a-both", box) ? '<span><i class="a-both"></i>Both are good</span>' : ""}`;
    const x = A[AT.get(sel)]; $(".feedback", el).innerHTML = `<span class="st-pill ${x.a === "fold" ? "" : "good"}">${x.a === "raise" ? x.all ? "All-in" : `Raise to ${bb(x.to)}` : x.a === "call" ? "Call" : "Fold"}</span><p><b>${sel}: ${esc(plainName(sel))}.</b> ${esc(x.why.replace(/^You hold [^.]*\. /, "").replace(/ (?:Raise|Raise again,) to about [\d.]+\.$/, ""))}</p>`;
  };
  $(".rd-rows", el).onclick = e => { const b = e.target.closest("button"); if (!b) return; const k = b.parentNode.dataset.k, v = b.dataset.v; if (k === "way") way = v; else if (k === "seat") seat = v; else if (k === "from") foe = v; else if (k === "who") who = v; else stack = v; draw(`[data-k="${k}"] [data-v="${v}"]`); };
  walkGrid(box, h => { sel = h; draw(); }); draw();
});

/* ---------- a plan for the chips ---------- */
// the same part of the pot on every street that is left: how the pot grows, what stays behind, and what the last call costs then
def("chip-plan", "Where do your chips go?", "Slide the bet", (el, p) => {
  const a = "cp-" + ++uid, b = "cq-" + uid, c = "cr-" + uid, n = p.streets || 3, names = ["Flop", "Turn", "River"].slice(3 - n), even = (s, q) => ((1 + 2 * s / q) ** (1 / n) - 1) / 2;
  el.innerHTML = slider(a, "Pot now", 2, 60, .5, p.pot || 5.5, bb) + slider(b, "Chips behind", 5, 200, .5, p.stack || 97.5, bb) + slider(c, "Every bet, as a part of the pot", 25, 150, 5, p.bet || 50, v => v + "%") + '<div class="st-table"><table><thead><tr><th>Street</th><th>Your bet</th><th>Pot after a call</th><th>Left behind</th></tr></thead><tbody></tbody></table></div><p class="note" aria-live="polite"></p>';
  const draw = () => {
    const part = +$("#" + c, el).value / 100; let pot = +$("#" + a, el).value, left = +$("#" + b, el).value; const q = even(left, pot); let last = null; $("tbody", el).innerHTML = names.map(t => { if (left < .05) return `<tr><td>${t}</td><td>\u2013</td><td>${bb(pot)}</td><td>0bb</td></tr>`; const bet = part * pot >= left * .8 ? left : part * pot; if (bet === left) last = { t, bet, pot, part: bet / pot }; pot += 2 * bet; left -= bet; return `<tr><td>${t}</td><td>${left < .05 ? "all-in, " : ""}${bb(bet)}</td><td>${bb(pot)}</td><td>${bb(left)}</td></tr>`; }).join("");
    $(".note", el).innerHTML = `${last ? `You are all-in on the ${last.t.toLowerCase()}. Whoever calls needs to win ${chance(last.bet / (last.pot + 2 * last.bet))} of the time.` : `${bb(left)} stay behind, ${left / pot < .35 ? "too little to fold for later" : "and with them you can still let the hand go"}.`} To get everything in with ${n === 1 ? "one bet" : `${n} equal bets`}, bet <b>${Math.round(q * 100)}%</b> of the pot${n === 1 ? "" : " each time"}.`;
  };
  window.Widgets.bindSliders(el, [{ id: a, fmt: bb }, { id: b, fmt: bb }, { id: c, fmt: v => v + "%" }], draw); draw();
});
window.Reading = { GROUPS, NAMES, grid, paint, about, shares, walkGrid, chance };
})();
