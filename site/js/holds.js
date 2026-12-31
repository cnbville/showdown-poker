/* What the others could hold, move by move: a panel beside a hand that is played back (tables.js, replay). One square for each of the 169 starting hands, and with everything a player does some of them shrink.
   It counts with told.js like the tools of the Expert lessons. So it knows what somebody who watched well could know, and never the cards. Only when their cards are open the real hand gets a ring,
   and a line says whether anybody could have seen it coming. */
(function () {
"use strict";
const { $, $$, esc } = window.UI, P = window.Poker, Tb = window.Table, Co = window.Coach;
const WORD = { f: "fold", k: "check", c: "call", b: "bet", r: "raise" }, per = x => (x < .01 ? "less than 1" : x > .985 && x < 1 ? "99" : String(Math.round(x * 100))) + "%";
// r: the record of a hand. The players worth a look: everybody who did more than fold at their first turn. First whoever made the last bet or raise, then the ones who stayed the longest
function players(r) {
  const far = new Map(), bold = r.a.filter(e => e[0] !== r.y && (e[1] === "b" || e[1] === "r")).pop(); r.a.forEach(([i, a], k) => { if (i !== r.y && (a !== "f" || far.has(i))) far.set(i, a === "f" ? k : 1000 + k); });
  if (bold) far.set(bold[0], 1e6); return [...far].sort((a, b) => b[1] - a[1]).map(x => x[0]);
}
/* el: where the panel goes. r: a record (Table.record). o: { who: the name of the friend who played it, go(k): moves the hand, and without it there are no buttons for that }.
   Gives back at(k, cards): draws the panel after the first k moves. cards: what everybody really had, or null. For one spot out of a hand: Holds.mount(el, r, {})(k) */
function mount(el, r, o) {
  const Td = window.Told, Rd = window.Reading, L = players(r), n = r.a.length, memo = new Map(); if (!L.length || !Td || !Rd) { el.hidden = true; return () => {}; }
  const you = o.who ? esc(o.who) : "you", You = o.who ? you : "You", name = i => r.n[i], minds = (r.th || []).some((x, i) => x && L.includes(i));
  const VIEWS = [...L.map(i => [i, name(i)]), ...(minds ? [[r.y, o.who ? `${o.who}, to them` : "You, to them"]] : [])]; let j = L[0], k = 0, had = null, sel = "";
  // the hands of seat i after the first x moves. gone: they had folded by then, so it is what they could hold before that
  const look = (x, i) => {
    const key = x + "." + i; if (memo.has(key)) return memo.get(key);
    const out = r.a.findIndex(e => e[0] === i && e[1] === "f"), gone = out >= 0 && out < x, T = Tb.replay(r, gone ? out : x), v = { T, gone, R: Td.read(T, r.y, i) }; memo.set(key, v); return v;
  };
  el.innerHTML = `<section class="st-glass st-panel hl-panel"><h2>What could they hold? <small></small></h2>${VIEWS.length > 1 ? `<div class="st-chips wrap" role="group" aria-label="Whose hands">${VIEWS.map(([i, t]) => `<button type="button" data-j="${i}" aria-pressed="${i === j}">${esc(t)}</button>`).join("")}</div>` : ""}
    <p class="hl-say" aria-live="polite"></p><div class="rd-wrap">${Rd.grid("Hands that fit the moves so far")}<div class="rd-side"><div class="hl-list"></div><p class="hl-had" hidden></p></div></div><p class="note rd-cell"></p>
    ${o.go ? '<div class="st-actions"><button type="button" class="st-btn glass small" data-go="-1">Move back</button><button type="button" class="st-btn glass small" data-go="1">Next move</button></div>' : ""}</section>`;
  const box = $(".rd-chart", el), own = () => j === r.y;
  // how much of what they could have before move x is still there after it. The new card of the next street would hide some, so it counts on the old board
  const share = (x, was) => { const T = Tb.replay(r, x + 1), cards = Tb.replay(r, x).board.length; if (T.board.length > cards) T.board.length = cards; return was.sum ? Math.min(1, Td.read(T, r.y, j).sum / was.sum) : 1; };
  // the move that led here, and how much of what they could have had does the same
  function said() {
    const N = esc(name(j)), until = "This is what they could hold until then."; if (!k) return own() ? "Before the first move nobody knows anything about these cards." : `Before the first move ${N} can have any 2 cards.`;
    if (k > n) return look(k, j).gone ? `${N} had folded. ${until}` : "This is what fits everything that happened.";
    const x = k - 1, [i, a, to] = r.a[x], before = Tb.replay(r, x), T = Tb.replay(r, k), call = Tb.legal(before), word = T.board.length > before.board.length ? ` ${{ 3: "The flop", 4: "The turn", 5: "The river" }[T.board.length]} is out.` : "";
    const did = `${i === r.y ? You : esc(name(i))} ${Co.did({ a: WORD[a] === "raise" && !before.bet ? "bet" : WORD[a], to, n: call ? call.call : 0 }, r.bl[1])}.`;
    if (look(k, j).gone) return `${did} ${i === j ? own() ? "" : until : `${N} had folded. ${until}`}`; if (i !== j || a === "f") return did + word;
    const p = share(x, look(x, j).R), first = !r.a.slice(0, x).some(e => e[0] === j); return `${did} ${p > .97 ? "Nearly every hand they could have does that." : `About ${per(p)} of the hands ${own() ? "that seemed possible" : first ? "they could have" : "that were left"} do that.`}${word}`;
  }
  function draw() {
    const { T, R, gone } = look(k, j), was = k ? look(k - 1, j).R.p : null, river = T.board.length === 5, code = had && !own() && had[j] && had[j].length === 2 ? P.codeOf(had[j]) : "";
    $("h2 small", el).textContent = k > n && !gone ? "in the end" : { 0: "before the flop", 3: "on the flop", 4: "on the turn", 5: "on the river" }[T.board.length] || ""; $$("[data-j]", el).forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.j === j)));
    $(".hl-say", el).innerHTML = said(); $$(".had", box).forEach(b => b.classList.remove("had")); Rd.paint(box, R, sel); box.setAttribute("aria-label", own() ? `What they think that ${o.who || "you"} can hold` : `Hands of ${name(j)} that fit the moves so far`);
    const same = was && R.p && was.every((x, q) => Math.round(x * 100) === Math.round(R.p[q] * 100));
    $(".hl-list", el).innerHTML = R.p ? Rd.shares(R.p, same ? null : was, river) + (own() ? "" : `<div class="rd-win"><b>${Rd.chance(R.E)}</b><span>of the time ${o.who ? `${you} wins` : "you win"} against these hands${river ? "" : ", when all the cards are out"}.</span></div>`) : `<p class="rd-count"><b>${Math.round(100 * Td.pairs(R) / R.all.reduce((a, b) => a + b, 0))}%</b> of all starting hands fit. After the flop you see here what they make.</p>`;
    const h = $(".hl-had", el); h.hidden = !code; if (code) {
      const x = R.names[window.Bots.CODES.indexOf(code)], b = $(`[data-h="${code}"]`, box); if (b) b.classList.add("had");
      h.innerHTML = `<b>${esc(name(j))} had ${window.UI.md(had[j].join(" "))}.</b> ${x > .62 ? "That fits what they did." : x > .2 ? "That fits, but only some of the time." : x > .02 ? "Somebody like that rarely plays it this way. You could hardly expect it." : "Nobody could have seen that coming."}`;
    }
    $(".rd-cell", el).innerHTML = sel ? Rd.about(R, sel) : "The bigger the square, the more of that hand is left. Tap one."; $$("[data-go]", el).forEach(b => { b.disabled = +b.dataset.go < 0 ? !k : k > n; });
  }
  Rd.walkGrid(box, h => { sel = sel === h ? "" : h; draw(); }); $$("[data-j]", el).forEach(b => { b.onclick = () => { j = +b.dataset.j; draw(); }; }); $$("[data-go]", el).forEach(b => { b.onclick = () => o.go(k + +b.dataset.go); });
  return (x, cards) => { k = x; had = cards; draw(); };
}
window.Holds = { mount, players };
})();
