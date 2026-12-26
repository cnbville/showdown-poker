/* The tournament levels: six tournaments from the pub to the high roller. A win opens the next one, and the players get better on the way up.
   The players of every level are drawn anew for each tournament (Bots.field), so no two are the same. Progress is in store.js (circuit). */
(function () {
"use strict";
const { $, $$, esc, plural, icon, fan } = window.UI, St = window.Store, pages = window.PAGES = window.PAGES || [], pg = () => window.Page;
/* seats: players with you. stack: chips each. per: hands until the blinds go up. prizes: shares of the prize money, first place first.
   field: how likely each kind of player is (bots.js), how easily they get upset after a big loss, and how many switch styles now and then */
const STOPS = [
  { id: "pub", name: "Pub Sunday", line: "Locals who came for the fun. Most of them call far too much.", seats: 6, stack: 5000, per: 10, prizes: [65, 35], art: ["8h", "8c"],
    field: { w: { station: 5, rock: 2, lag: 1.2, tag: .3 }, temper: .6, gears: .1 } },
  { id: "league", name: "Bar league", line: "The same faces every week. Some wait for good cards, some never fold.", seats: 6, stack: 5000, per: 8, prizes: [65, 35], art: ["Jh", "Td"],
    field: { w: { station: 3, rock: 3, lag: 1.5, tag: 1 }, temper: .5, gears: .2 } },
  { id: "turbo", name: "Turbo night", line: "Fast blinds. Nobody has time to wait for aces.", seats: 6, stack: 3000, per: 5, prizes: [65, 35], art: ["9s", "9d"],
    field: { w: { station: 1.5, rock: 1, lag: 3, tag: 2 }, temper: .5, gears: .3 } },
  { id: "four", name: "Four at the table", line: "Only four players, so you are in many more hands.", seats: 4, stack: 5000, per: 8, prizes: [65, 35], art: ["Ac", "Td"],
    field: { w: { station: 1, rock: 1, lag: 2, tag: 2 }, temper: .4, gears: .4 } },
  { id: "deep", name: "Deep stack classic", line: "Deep stacks and slow blinds, so there is time to play. The players know how.", seats: 6, stack: 10000, per: 12, prizes: [50, 30, 20], art: ["Kc", "Qc"],
    field: { w: { station: .5, rock: 1.5, lag: 2, tag: 3 }, temper: .35, gears: .5 } },
  { id: "high", name: "High roller", line: "Five strong players, and most of them switch styles now and then.", seats: 6, stack: 5000, per: 8, prizes: [100], art: ["As", "Ks"],
    field: { w: { rock: .4, lag: 3, tag: 3 }, temper: .3, gears: .8 } }
];
STOPS.forEach((s, i) => { s.i = i; });
const open = () => Math.min(STOPS.length - 1, St.s.circuit.top), at = i => STOPS[Number.isFinite(i) ? Math.max(0, Math.min(STOPS.length - 1, i)) : open()];
// a level in words: "6 players, 5,000 chips, the blinds go up every 10 hands, 2 get paid"
const paid = s => s.prizes.length === 1 ? "the winner takes all" : `${s.prizes.length} get paid`;
const format = s => `${s.seats} players, ${s.stack.toLocaleString("en-US")} chips, the blinds go up every ${s.per} hands, ${paid(s)}`;
// the tournament that is being played, if any
const running = () => { const x = window.Tables.X; return x && x.kind === "sng" && !x.done ? x : null; };

function page() {
  const { view, plain, light } = pg(), c = St.s.circuit, top = open(), on = running(), now = on ? at(on.stop) : null; light("#8a6a12", "#a71930");
  const row = s => {
    const shut = s.i > top, best = c.best[s.id], won = c.won[s.id] || 0, here = now && now.i === s.i;
    const status = shut ? `<span class="st-pill">Win level ${s.i} to open it</span>` : won ? `<span class="st-pill good">${plural(won, "win")}</span>` : best ? `<span class="st-pill">Best: ${window.Oval.nth(best)}</span>` : s.i === top ? '<span class="st-pill gold">Your level</span>' : "";
    return `<li class="${shut ? "shut" : ""}${here ? " here" : ""}"><span class="cc-n" aria-hidden="true">${s.i + 1}</span><span class="cc-text"><b>${esc(s.name)}</b><small>${esc(s.line)}</small><small class="cc-format">${esc(format(s))}.</small>${status}</span>${shut ? "" : `<button type="button" class="st-btn ${here || !on && s.i === top ? "primary" : "glass"}" data-stop="${s.i}">${here ? "Play on" : on ? "Start" : "Play"}</button>`}</li>`;
  };
  view.innerHTML = plain(`<header class="crumbs"><a class="st-btn glass small back" href="#play">${icon("left")}Play</a></header><header class="page-head"><h1>Tournaments</h1><p>Six levels, from the pub to the high roller. Win a tournament and the next level opens, with better players. Who sits down is drawn anew every time, and some players change how they play during the game.</p></header>
    ${on ? `<a class="daily play-top" href="#table-sng"><span class="cr-text"><b>Your tournament at ${esc(now.name)} is still running</b><small>Hand ${on.T.hand}, ${window.Table.left(on.T).length} players left. Starting another one ends it without a place.</small></span>${fan(now.art)}<span class="st-btn primary">Play on</span></a>` : ""}
    <section class="st-glass st-panel"><h2>The levels <small>${top + 1} of ${STOPS.length} open</small></h2><ol class="cc-stops">${STOPS.map(row).join("")}</ol></section>`);
  $$("[data-stop]", view).forEach(b => b.onclick = () => { const i = +b.dataset.stop; if (!(now && now.i === i)) window.Tables.start("sng", { stop: i }); location.hash = "table-sng"; });
}
pages.push({ re: /^circuit$/, tab: "play", run: page });
window.Circuit = { STOPS, at, open, format, paid };
})();
