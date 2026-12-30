/* The tournaments: twelve of them, from the pub to the grand final, and the players get better on the way up. All of them are open from the start, the way up with doors that have to be opened is the career (career.js),
   and its rooms send you to some of these as well. The list must never be sorted anew: progress and saved tables know a tournament by its place.
   The players of every level are drawn anew for each tournament (Bots.field), so no two are the same. Progress is in store.js (circuit).
   Also two things that change every day: Today's special, a tournament put together from the parts below, and Tonight's table, a table with a theme. */
(function () {
"use strict";
const { $, $$, esc, plural, icon, fan } = window.UI, St = window.Store, P = window.Poker, Tb = window.Table, pages = window.PAGES = window.PAGES || [], pg = () => window.Page;
/* seats: players with you. stack: chips each. per: hands until the blinds go up. prizes: shares of the prize money, first place first.
   field: how likely each kind of player is (bots.js), how easily they get upset after a big loss, how many have a second style and how often they switch to it,
   minds: so many of them think (mind.js), and boss: a player who watches you and changes style against you. fire: at least so many players who bet a lot, so that somebody always fights for the pot.
   eyes: how closely they look at what you show, 1 as in bots.js (image), less at the first levels. ante: the level from which the big blind adds an ante (0: from the first hand).
   bounty: 10 points for every player you knock out. mask: the styles stay secret, whatever the setting */
const STOPS = [
  { id: "pub", name: "Pub Sunday", line: "Locals who came for the fun. Most of them call far too much, and at least one loves to bet.", seats: 6, stack: 5000, per: 10, prizes: [65, 35], art: ["8h", "8c"],
    field: { w: { station: 4.6, rock: .6, lag: 2, tag: .3 }, fire: 1, temper: .6, gears: .1 }, eyes: .4 },
  { id: "league", name: "Bar league", line: "The same faces every week. Some wait for good cards, some never fold, and one or two bet at everything.", seats: 6, stack: 5000, per: 8, prizes: [65, 35], art: ["Jh", "Td"],
    field: { w: { station: 2.8, rock: 1.4, lag: 2.2, tag: 1 }, fire: 1, temper: .5, gears: .2 }, eyes: .5 },
  { id: "turbo", name: "Turbo night", line: "Fast blinds. Nobody has time to wait for aces.", seats: 6, stack: 3000, per: 5, prizes: [65, 35], art: ["9s", "9d"],
    field: { w: { station: 1.5, rock: 1, lag: 3, tag: 2 }, fire: 1, temper: .5, gears: .3 }, eyes: .7 },
  { id: "four", name: "Four at the table", line: "Only four players, so you are in many more hands.", seats: 4, stack: 5000, per: 8, prizes: [65, 35], art: ["Ac", "Td"],
    field: { w: { station: 1, rock: 1, lag: 2, tag: 2 }, fire: 1, temper: .4, gears: .4 }, eyes: .8 },
  { id: "deep", name: "Deep stack classic", line: "Deep stacks and slow blinds, so there is time to play. Two of the players are thinkers: they work out what you can hold.", seats: 6, stack: 10000, per: 12, prizes: [50, 30, 20], art: ["Kc", "Qc"],
    field: { w: { station: .5, rock: 1.5, lag: 2, tag: 3 }, minds: 2, temper: .35, gears: .5 } },
  { id: "high", name: "High roller", line: "Five strong players. Three of them read your moves, and most switch styles now and then.", seats: 6, stack: 5000, per: 8, prizes: [100], art: ["As", "Ks"],
    field: { w: { rock: .4, lag: 3, tag: 3 }, minds: 3, temper: .3, gears: .8 } },
  { id: "garden", name: "Rock garden", line: "Patient players who wait for big hands. Take their blinds, and believe them when they raise.", seats: 6, stack: 8000, per: 10, prizes: [65, 35], art: ["Qs", "Qd"],
    field: { w: { rock: 5, tag: 2, station: .3 }, temper: .2, gears: .3, shift: .04 } },
  { id: "bounty", name: "Bounty hunt", line: "A price on every head: each player you knock out is worth 10 extra points.", seats: 6, stack: 5000, per: 8, prizes: [65, 35], bounty: true, art: ["Jc", "Jd"],
    field: { w: { lag: 3, tag: 2.5, station: 1, rock: .5 }, minds: 2, temper: .5, gears: .5 } },
  { id: "masked", name: "Masked ball", line: "Nobody tells you who is who, and most of them change during the night. Watch and guess.", seats: 6, stack: 5000, per: 8, prizes: [65, 35], mask: true, art: ["Kh", "Jh"],
    field: { w: { station: 1, rock: 1, lag: 1.5, tag: 1.5 }, temper: .6, gears: 1, shift: .09 } },
  { id: "shootout", name: "Shootout", line: "Only 20 big blinds each and an ante from the first hand. All in or fold, and quickly.", seats: 6, stack: 1000, per: 6, prizes: [65, 35], ante: 0, art: ["Ah", "8h"],
    field: { w: { lag: 2.5, tag: 3, rock: .8 }, minds: 2, temper: .4, gears: .4 } },
  { id: "duel", name: "Heads-up duel", line: "Just you and Vera. She works out what you can hold, remembers how you play and changes her style against you.", seats: 2, stack: 5000, per: 8, prizes: [100], art: ["Ad", "Kc"],
    field: { w: { tag: 1 }, temper: 0, gears: 0, boss: true } },
  { id: "final", name: "Grand final", line: "Vera and four more thinkers. Deep stacks, the winner takes it all.", seats: 6, stack: 10000, per: 10, prizes: [100], art: ["As", "Ac"],
    field: { w: { tag: 3, lag: 3 }, minds: 4, temper: .3, gears: .8, boss: true } }
];
const PARTS = [["The classics", "From the pub to the high roller"], ["With a twist", "Up to the grand final"]];
/* The themes of Tonight's table and of Today's special. One is picked by the date, so everybody has the same one on the same day */
const THEMES = [
  { name: "Calling party", line: "Nobody at this table likes to fold. Bet your good hands, and never bluff.", field: { w: { station: 1 }, temper: .3, gears: .2 } },
  { name: "Rock night", line: "Five careful players. Take their blinds, and fold when they raise.", field: { w: { rock: 1 }, temper: .2, gears: .2 } },
  { name: "Maniacs", line: "Everybody raises everything. Wait for good hands and let them bet for you.", field: { w: { lag: 1 }, temper: .6, gears: .2 } },
  { name: "Sharks", line: "Five solid players, and two of them read your moves. Few mistakes to find, so pick your spots.", field: { w: { tag: 1 }, minds: 2, temper: .2, gears: .3 } },
  { name: "Shape-shifters", line: "Every player has a second style and switches to it often.", field: { w: { station: 1, rock: 1, lag: 1, tag: 1 }, temper: .4, gears: 1, shift: .15 } },
  { name: "Hotheads", line: "Lose a big pot and they lose their head. Watch who just lost.", field: { w: { station: 1, rock: 1, tag: 1 }, temper: 1, gears: .1 } },
  { name: "Odd couples", line: "Players who call everything next to players who raise everything.", field: { w: { station: 1, lag: 1 }, temper: .5, gears: .2 } },
  { name: "Mirror table", line: "All but one of them play the same way. Find out which way, and which one is different.", field: { w: { station: 1, rock: 1, lag: 1, tag: 1 }, temper: .4, gears: .2, same: 1 } },
  { name: "Mind readers", line: "Five players who work out what you can hold from every move you make. Tell them a story they believe.", field: { w: { tag: 1, lag: 1 }, minds: 5, temper: .2, gears: .2 } }
];
const day = d => { d = d || new Date(); return { key: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`, n: Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) }; };
// Tonight's table: the theme of the day
const tonight = d => THEMES[day(d).n % THEMES.length];
// Today's special: a tournament put together from the date, never the same two days in a row
function today(d) {
  const k = day(d), r = P.seeded(Tb.mix(k.n, 8017)), pick = a => a[Math.floor(r() * a.length)], seats = pick([3, 4, 5, 6, 6, 6]), theme = THEMES[(k.n * 3 + 1) % THEMES.length];
  const prizes = seats < 4 ? [100] : seats === 4 ? pick([[65, 35], [100]]) : pick([[65, 35], [50, 30, 20], [100]]), name = `${pick(["Midnight", "Harbour", "Desert", "Velvet", "Neon", "Riverboat", "Snowbound", "Golden", "Lighthouse", "Carnival"])} ${pick(["Open", "Classic", "Cup", "Invitational", "Showdown", "Trophy"])}`;
  const s = { id: "special", special: true, i: -1, day: k.key, name, theme: theme.name, line: `${theme.name}: ${theme.line}`, seats, stack: pick([2000, 3000, 5000, 5000, 8000]), per: pick([4, 6, 8, 8, 10]), prizes, art: [pick(["A", "K", "Q", "J", "T", "9"]) + pick(["s", "h"]), pick(["8", "7", "6", "5"]) + pick(["d", "c"])], field: theme.field };
  if (r() < .3) s.bounty = true; else if (r() < .25) s.mask = true; if (r() < .3) s.ante = 0; if (r() < .25) s.field = { ...s.field, boss: true };
  return s;
}
STOPS.forEach((s, i) => { s.i = i; });
// the first one that you have not won yet, and how many you have
const next = () => { const i = STOPS.findIndex(s => !St.s.circuit.won[s.id]); return i < 0 ? STOPS.length - 1 : i; }, won = () => STOPS.filter(s => St.s.circuit.won[s.id]).length, at = i => STOPS[Number.isFinite(i) ? Math.max(0, Math.min(STOPS.length - 1, i)) : next()];
// a tournament in words: "6 players, 5,000 chips, the blinds go up every 10 hands, 2 get paid"
const paid = s => s.prizes.length === 1 ? "the winner takes all" : `${s.prizes.length} get paid`;
const format = s => `${s.seats} players, ${s.stack.toLocaleString("en-US")} chips, the blinds go up every ${s.per} hands, ${paid(s)}${s.ante === 0 ? ", an ante from the first hand" : ""}${s.bounty ? ", 10 points for every player you knock out" : ""}${s.mask ? ", the styles stay secret" : ""}`;
// the tournament that is being played, if any, and which one it is
const running = () => { const x = window.Tables.X; return x && x.kind === "sng" && !x.done ? x : null; }, of = x => x.special ? today() : at(x.stop || 0);

function page() {
  const { view, plain, light } = pg(), c = St.s.circuit, top = next(), on = running(), now = on ? of(on) : null, sp = today(), mine = c.today.day === sp.day && c.today.best; light("#8a6a12", "#a71930");
  const button = (s, go) => { const here = now && (s.special ? on.special && on.day === s.day : !on.special && now.i === s.i); return `<button type="button" class="st-btn ${here || !on && (s.special || s.i === top) ? "primary" : "glass"}" data-stop="${go}">${here ? "Play on" : on ? "Start" : "Play"}</button>`; };
  const row = s => {
    const best = c.best[s.id], n = c.won[s.id] || 0, here = now && !on.special && now.i === s.i;
    const status = n ? `<span class="st-pill good">${plural(n, "win")}</span>` : best ? `<span class="st-pill">Best: ${window.Oval.nth(best)}</span>` : s.i === top ? '<span class="st-pill gold">Try this one next</span>' : "";
    return `<li class="${here ? "here" : ""}"><span class="cc-n" aria-hidden="true">${s.i + 1}</span><span class="cc-text"><b>${esc(s.name)}</b><small>${esc(s.line)}</small><small class="cc-format">${esc(format(s))}.</small>${status}</span>${button(s, s.i)}</li>`;
  };
  const season = k => `<section class="st-glass st-panel"><h2>${PARTS[k][0]} <small>${PARTS[k][1]}</small></h2><ol class="cc-stops" start="${k * 6 + 1}">${STOPS.slice(k * 6, k * 6 + 6).map(row).join("")}</ol></section>`;
  view.innerHTML = plain(`<header class="crumbs"><a class="st-btn glass small back" href="#play">${icon("left")}Play</a></header><header class="page-head"><h1>Tournaments</h1><p>${STOPS.length} tournaments, and all of them are open. The players get better on the way down this list. Who sits down is drawn anew every time, and some players change how they play during the game. Today's special is new every day.</p></header>
    ${on ? `<a class="daily play-top" href="#table-sng"><span class="cr-text"><b>Your tournament at ${esc(now.name)} is still running</b><small>Hand ${on.T.hand}, ${window.Table.left(on.T).length} players left. Starting another one ends it without a place.</small></span>${fan(now.art)}<span class="st-btn primary">Play on</span></a>` : ""}
    <section class="st-glass st-panel cc-special"><h2>Today's special <small>new every day</small></h2><ol class="cc-stops"><li><span class="cc-n" aria-hidden="true">${icon("flame")}</span><span class="cc-text"><b>${esc(sp.name)}</b><small>${esc(sp.line)}</small><small class="cc-format">${esc(format(sp))}${sp.field.boss ? ", and Vera is at the table" : ""}.</small>${mine ? `<span class="st-pill">Today: ${window.Oval.nth(c.today.best)}</span>` : ""}</span>${button(sp, "special")}</li></ol></section>
    ${season(0)}${season(1)}`);
  $$("[data-stop]", view).forEach(b => b.onclick = () => { const v = b.dataset.stop, sp = v === "special", i = +v, here = now && (sp ? on.special : !on.special && now.i === i); if (!here) window.Tables.start("sng", sp ? { special: true } : { stop: i }); location.hash = "table-sng"; });
}
pages.push({ re: /^circuit$/, tab: "play", run: page });
window.Circuit = { STOPS, THEMES, at, of, next, won, format, paid, today, tonight, day };
})();
