/* The Play page: the tables, how you are doing at them, and your latest hands. */
(function () {
"use strict";
const { $, $$, esc, noun, plural, icon, fan, meter } = window.UI, St = window.Store, T = window.Tables, Co = window.Coach, G = T.GAMES;
const pages = window.PAGES = window.PAGES || [], pg = () => window.Page; window.Lobby = { quick: () => quick() };
// six seats around a small table, one lit: the picture of a table card
const mini = `<span class="mini-tbl" aria-hidden="true">${[0, 1, 2, 3, 4, 5].map(i => `<i class="m${i}"></i>`).join("")}</span>`;
// the four ways to play for a while without a story, also on the home page
const small = (href, c, c2, art, t, s, pill) => `<a class="tablecard" style="--accent:${c};--accent-2:${c2}" href="${href}">${mini}${fan(art)}<span class="tc-text"><b>${t}</b><small>${s}</small></span>${pill ? `<span class="st-pill">${pill}</span>` : ""}</a>`;
const quick = () => [small("#table-home", G.home.color, G.home.color2, G.home.art, "A quick table", "6 players, one winner, about 15 minutes"), small("#circuit", G.sng.color, G.sng.color2, G.sng.art, "A tournament", `${window.Circuit.STOPS.length} to choose from, and a new one every day`), small("#hard", "#1d3a6b", "#7c2d12", ["Qh", "Qc"], "Difficult hands", "One decision at a time, without luck"), small("#climb", "#7c2d12", "#8a6a12", ["Ad", "Ac"], "The climb", "12 months and your money: the decisions next to the table")].join("");
// Omaha: the table and the lessons about it (omaha.js)
const OMAHA = ["og-omaha", "og-omaha-hands", "og-pot-limit"];
function omaha() {
  const { byId, knows } = pg(), n = St.s.table.omaha, x = T.X, on = x && x.kind === "omaha" && !x.done && x.hands && (x.hands.length || x.T.hand > 1), L = OMAHA.map(id => byId[id]).filter(Boolean), new_ = !knows(OMAHA[0]), c = window.School.courses.find(c => c.id === "omaha");
  return `<a class="cx-banner om-banner" style="--accent:${G.omaha.color};--accent-2:${G.omaha.color2}" href="#table-omaha">${fan(G.omaha.art)}<span class="cx-banner-text"><small>${n ? plural(n, "win") : "4 cards for everybody"}</small><b>Omaha</b><span>Exactly 2 of your 4 cards count. The hands get bigger, more people stay in, and one pair is seldom enough.</span></span><span class="st-btn ${on ? "primary" : "glass"}">${on ? "Play on" : "Sit down"}</span></a>
    <p class="note om-lessons">${new_ ? "New to it? Start with a lesson" : "The lessons about it"}: ${L.map(l => `<a href="#lesson-${l.id}"><b>${esc(l.title)}</b></a>`).join(", ")}.${c ? ` ${new_ ? "And then" : "How to play it well"}: <a href="#course-omaha"><b>${esc(c.title)}</b></a>, ${c.lessons.length} lessons.` : ""}</p>`;
}
function lobby() {
  const { view, plain, light, tableChips, byId, knows } = pg(), S = St.s.table, x = T.X, on = x && x.hands && !x.done && G[x.kind] && (x.hands.length || x.T.hand > 1) && (x.kind !== "week" || x.week === T.weekOf().key) ? x : null, wk = T.weekOf(), mine = St.s.week[wk.key], rows = T.topicRows(S.topics), weak = rows.find(r => r.n >= 6 && r.share < .85), recent = x && x.hands ? x.hands.slice(0, 6) : [], ready = knows("start-one-hand") || S.hands;
  const have = on ? T.mine(on.T) : 0;
  light(on ? G[on.kind].color : "#0e6b45", on ? G[on.kind].color2 : "#a71930");
  const cardOf = (k, extra, go) => `<a class="tablecard" style="--accent:${G[k].color};--accent-2:${G[k].color2}" href="#${go || "table-" + k}">${mini}${fan(G[k].art)}<span class="tc-text"><b>${G[k].title}</b><small>${G[k].sub}</small></span>${extra ? `<span class="st-pill">${extra}</span>` : ""}</a>`;
  const again = on ? { h: on.T.game ? "Back to the Omaha table" : `Back to your ${G[on.kind].title.toLowerCase()}`, p: on.kind === "week" ? `Hand ${on.T.hand} of ${T.WEEK_HANDS}.` : `Hand ${on.T.hand}, ${window.Table.left(on.T).length} players left, you have ${Co.chips(have, on.T.bb)} ${noun(have, "chip")}.`, go: `#table-${on.kind}`, b: "Play on" } : { h: ready ? "Sit down and play" : "See one hand first", p: ready ? "Five opponents, real betting and one winner. A coach tells you after every move how it rates." : "The first course shows how a hand works. It takes about 20 minutes, and then the table makes sense.", go: ready ? "#table-home" : "#lesson-start-one-hand", b: ready ? "Join the home game" : "Open the lesson" };
  view.innerHTML = plain(`${tableChips("play")}<header class="page-head"><h1>Play</h1></header>
    ${on || !ready ? `<a class="daily play-top" href="${again.go}"><span class="cr-text"><b>${again.h}</b><small>${again.p}</small></span>${fan(on ? G[on.kind].art : ["As", "Kd"])}<span class="st-btn primary">${again.b}</span></a>` : ""}
    <section class="stack"><h2 class="sub">Your story</h2>${window.Street.banner()}${window.Journey.banner()}${window.Station.banner()}</section>
    ${window.Backroom.section()}
    <section class="stack"><h2 class="sub">A quick table</h2><p class="note explain">6 players with 200 chips each, and nothing of it touches your career. Whoever has no chips left leaves, and each time the blinds double. The last one with chips wins.</p><div class="tablegrid wins">${["home", "mixed", "tough", "wild", "night"].map(k => cardOf(k, S[k] ? plural(S[k], "win") : "")).join("")}</div></section>
    <section class="stack"><h2 class="sub">Another game</h2>${omaha()}</section>
    <section class="stack"><h2 class="sub">Practice the hard part</h2>${window.Trainer.card()}</section>
    <section class="stack"><h2 class="sub">Find out what they are up to</h2>${window.Wanda.banner()}${window.Esplanade.row()}${window.Kitchen.row()}${window.Case.card()}</section>
    <section class="stack"><h2 class="sub">Tournaments and events</h2><div class="tablegrid">${cardOf("sng", window.Circuit.won() ? `${window.Circuit.won()} of ${window.Circuit.STOPS.length} won` : `${window.Circuit.STOPS.length} to choose from`, x && x.kind === "sng" && !x.done ? "table-sng" : "circuit")}${cardOf("week", mine ? `${mine.score} points` : "New this week")}<a class="tablecard" style="--accent:${G.live.color};--accent-2:${G.live.color2}" href="#live">${mini}${fan(G.live.art)}<span class="tc-text"><b>${G.live.title}</b><small>${G.live.sub}</small></span>${window.Live.live().length ? '<span class="st-pill good">Live now</span>' : ""}</a></div></section>
    <section class="stack"><h2 class="sub">A year in an evening</h2>${window.Climb.banner()}</section>
    <div class="pair"><section class="stack"><h2 class="sub">Your decisions</h2>${rows.length ? `<div class="st-tiles three"><div><b>${S.hands}</b><small>Hands</small></div><div><b>${T.signed(Math.round(S.net))}</b><small>Big blinds won or lost</small></div><div><b>${S.n ? Math.round(S.p / S.n * 100) : 0}%</b><small>Match the coach</small></div></div><div class="st-meters">${rows.slice(0, 6).map(r => meter(r.name, r.share, Math.round(r.share * 100) + "%")).join("")}</div>${weak ? `<a class="courserow wide" href="#lesson-${weak.lesson}"><span class="cr-text"><small>Work on this next</small><b>${esc((byId[weak.lesson] || { title: weak.name }).title)}</b></span><span class="st-btn glass">Open</span></a>` : ""}` : `<p class="note">After a few hands you see here which decisions you already get right, and which lesson helps with the rest.</p>`}</section>
    <section class="stack"><h2 class="sub">Latest hands</h2>${recent.length ? `<div class="st-rows">${recent.map(h => T.handRow({ ...h, kind: x.kind }, `#hand-s${h.no}`)).join("")}</div>` : `<p class="note">Every hand you play can be replayed move by move. The last hundred of your session are kept here.</p>`}</section></div>
    ${window.Skill.board()}
    <section class="stack"><h2 class="sub">More to do</h2><div class="pair">${window.Check.card()}${window.Sprint.card()}<a class="courserow wide" href="#drill-table"><span class="cr-text"><b>One against one</b><small>A match of 20 hands against a single opponent. Fixed bet sizes, no hurry.</small></span><span class="st-btn glass">Practice</span></a>
    <a class="courserow wide" href="#clock"><span class="cr-text"><b>Hosting a game?</b><small>A tournament clock with blinds, breaks, chips for each player and prizes.</small></span><span class="st-btn glass">Open the clock</span></a>${window.MyCharts.card()}</div></section>`);
}
pages.push({ re: /^play$/, tab: "play", run: lobby });
pages.push({ re: /^table-(home|mixed|tough|wild|night|omaha|sng|week)$/, tab: "play", run(m) { const { view, room, light } = pg(), g = G[m[1]]; light(g.color, g.color2); view.innerHTML = room(`<div id="table"></div>`, "page-room table-room"); T.open($("#table"), m[1]); } });
pages.push({ re: /^table-/, tab: "play", run() { pg().go("play"); } });
})();
