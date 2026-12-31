/* The pages of the career: your street with its six rooms, the evening at the table, the report after it, and the people. The rules are in career.js, who the people are in people.js and what they ask of you
   in missions.js. The table is the one of tables.js: whatever belongs to the career there it asks for here (table, at the end). The night train has its own page (station.js). */
(function () {
"use strict";
const { $, $$, esc, md, plural, noun, icon, capital, toast, say, twice, gradePill } = window.UI, St = window.Store, P = window.Poker, B = window.Bots, O = window.Oval, Co = window.Coach, C = window.Career, Pe = window.People, Ms = window.Missions, Pk = window.Perks, Tr = window.Train, T = window.Tables;
const { ROOMS, CAST } = Pe, { usd, sign, YOU, NEW } = C, pages = window.PAGES = window.PAGES || [], pg = () => window.Page, view = () => pg().view, me = 0, chips = n => `${T.signed(n)}`;

/* ---------- the career that is saved ---------- */
// it may come from another device or from an older version, and it is replaced whenever that happens. So nobody holds on to it, and each one is looked at once
const good = new WeakSet();
function run() { const c = St.s.career, r = c.run, wear = x => window.Places ? window.Places.wear(x) : x; if (!r || good.has(r)) return wear(r); const x = C.fix(r); c.run = x; if (x) good.add(x); return wear(x); }
const keep = R => { good.add(R); St.career(R); };
// the table that is still running, or the report that is still open
const running = R => { const X = T.own("career"); return X && X.v === 2 && !X.rep && R && R.at && X.tag === C.tagOf(R) ? X : null; };

/* ---------- small parts ---------- */
const him = id => ({ he: "him", she: "her" }[(CAST[id] || {}).he] || "them"), his = id => ({ he: "his", she: "her" }[(CAST[id] || {}).he] || "their"), he = id => (CAST[id] || {}).he || "they", are = id => CAST[id] ? "is" : "are";
const name = (R, id, sn) => C.nameOf(R, id, sn), faceOf = (R, id) => id === NEW ? C.newcomer(R, R.sn).name : id;
// a face in a circle. For you there is only an outline: nobody knows what you look like
const face = (id, cls) => `<span class="cx-face ${cls || ""}${id === YOU ? " me" : ""}">${id === YOU ? icon("person") : Pe.face(id)}</span>`, faceIn = (R, id, cls) => face(id === YOU ? YOU : faceOf(R, id), cls);
const quote = (t, id) => t ? `<p class="cx-quote">“${esc(t)}”${window.Speak.quote(t)}${id ? `<cite>${esc(CAST[id].name)}</cite>` : ""}</p>` : "";
const lessonLink = (id, text) => { const l = id && pg().byId[id]; return l ? `<a href="#lesson-${id}"><b>${esc(text || l.title)}</b></a>` : ""; };
const back = (h, t) => pg().back(h, t), many = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
const nth = n => O.nth(n), clock = "23:40";
// how somebody plays, in the words the student already knows
const styleOf = id => { const p = CAST[id]; return p.mind ? `Thinker: ${O.style(p.style).toLowerCase()}` : O.style(p.style); };

/* ---------- the street ---------- */
// what your answer to a question brought, until you go on
let told = null;
function street() {
  const R = run(); if (!R) return intro(); const p = pg(), i = R.sn && R.ph !== "break" ? R.sn.r : Math.min(R.open, 5), r = ROOMS[i], X = running(R); p.light(r.color, r.color2);
  if (R.now && !C.scene(R.now)) R.now = "";
  const first = X ? onTable(R, X) : told ? answered() : R.now ? question(R) : C.broke(R) ? broke(R) : R.ph === "season" ? tonight(R) : R.ph === "final" ? over(R) : between(R), quiet = !X && !told && !R.now;
  view().innerHTML = p.room(`<header class="cx-top"><nav class="cx-nav">${back("play", "Play")}<a class="st-btn glass small" href="#people">${icon("people")}People</a></nav>
      <div class="cx-title"><span class="st-label">${phase(R)}</span><h1>${esc(r.name)}</h1><p>${esc(R.ph === "break" && !R.sc ? "Your chair is free." : r.line)}</p></div>
      <div class="cx-money"><small>Your money</small><b>${usd(C.total(R))}</b><span>${money(R)}</span></div></header>
    <div class="cx-grid cx-street"><div class="stack">${first}${quiet ? extras(R) : ""}${asks(R, i)}</div><aside class="stack"><div class="wing">${R.ph !== "break" ? table6(R) : ""}${door(R)}</div><div class="wing">${window.Journey.ways(R)}${window.Story.panel(R)}${R.ph === "season" && R.perk ? bag(R) : ""}</div></aside></div>
    ${doors(R, i)}<div class="cx-two">${mirror(R)}${past(R)}</div>`, "page-room cx-room");
  bind(R);
}
const phase = R => R.ph === "season" ? `Season ${R.sn.n}, night ${R.sn.k + 1} of ${R.sn.len}` : R.ph === "final" ? `Season ${R.sn.n} is over` : R.sc ? "Between 2 seasons" : "Before your first season";
// how long the money lasts, which says more than the amount
function money(R) { const i = R.sn && R.ph !== "break" ? R.sn.r : R.open, n = C.seats(R, Math.min(i, 4)); return R.debt ? `You owe Joy ${usd(R.debt)}` : n ? `enough for ${plural(n, "seat")} ${ROOMS[Math.min(i, 4)].at}` : `not enough for a seat ${ROOMS[Math.min(i, 4)].at}`; }
const card = (html, cls) => `<section class="st-glass st-panel ${cls || ""}">${html}</section>`;

// before the career has begun
function intro() {
  const p = pg(), ready = p.knows("start-one-hand") || St.s.table.hands > 0; p.light(ROOMS[0].color, ROOMS[0].color2);
  const part = (h, t) => `<div><b>${h}</b><p>${t}</p></div>`;
  view().innerHTML = p.room(`<header class="cx-top"><nav class="cx-nav">${back("play", "Play")}</nav></header>
    <section class="cx-intro"><div class="cx-crowd" aria-hidden="true">${["edda", "sam", "joy", "nico", "gus"].map((id, k) => face(id, k === 2 ? "xl" : "lg")).join("")}</div>
      <span class="st-label">Your career</span><h1>It starts in a kitchen</h1><p class="cx-lead">You have $100 and a free chair at Joy's table. 5 doors lead up from there, to a last table with a light above it.</p>
      <div class="cx-parts">${part("10 nights make a season", "Every night one person at the table is your opponent. Come first and the next door opens. Come last and you go down a room.")}${part("21 people remember you", "They ask things of you, they tell you what they know about the others, and they speak up for you. Or they don't.")}${part("Then the night train leaves", "A trip that starts from nothing, with other rules at each of 6 stops. What you bring home is yours.")}</div>
      <div class="st-actions">${ready ? '<button type="button" class="st-btn primary" data-cx="new">Take the chair</button>' : '<a class="st-btn primary" href="#lesson-start-one-hand">First, see how a hand works</a><button type="button" class="st-btn glass" data-cx="new">I know that already</button>'}</div></section>`, "page-room cx-room");
  $('[data-cx="new"]', view()).onclick = () => { const R = C.fresh(); C.season(R, 0); keep(R); street(); window.scrollTo(0, 0); say("Your career begins. Season 1, night 1 of 5."); };
}
// you got up in the middle of an evening, or closed the page
function onTable(R, X) {
  const you = X.T.seats[me], line = X.mode === "night" ? `You ${chips(you.stack + (X.T.over ? 0 : you.all) - you.bought)}, ${esc(name(R, X.foe))} ${chips(foeNet(X))}.` : "", what = { night: `Hand ${X.hand} of ${C.HANDS}`, guest: `Hand ${X.hand} of ${C.HANDS}`, duel: `Your match: ${X.name}`, last: "The last table", cup: X.name }[X.mode];
  return card(`<div class="cx-vs">${X.mode === "night" ? faceIn(R, X.foe, "xl") : X.boss ? face(X.boss, "xl") : ""}<div class="cx-who"><span class="st-label">Still at the table</span><h2>${esc(what)}</h2><p>${line} Everything is as you left it.</p></div></div><div class="st-actions"><a class="st-btn primary" href="#night">${icon("play")}Play on</a></div>`, "cx-main");
}
const foeNet = X => { const s = X.T.seats[X.ids.indexOf(X.foe)]; return s ? s.stack + (X.T.over ? 0 : s.all) - s.bought : 0; };

/* ---------- a question between two nights ---------- */
function question(R) {
  const s = C.scene(R.now), q = s.ask(R); return card(`<div class="cx-vs">${face(s.who, "xl")}<div class="cx-who"><span class="st-label">Before you go on</span><h2>${esc(q.title)}</h2><p>${md(q.text)}</p></div></div><div class="cx-answers">${q.options.map((o, k) => `<button type="button" class="st-btn glass" data-answer="${k}">${esc(o.label)}</button>`).join("")}</div>`, "cx-main");
}
function answered() {
  const a = told; return card(`<div class="cx-vs">${face(a.who, "xl")}<div class="cx-who"><span class="st-label">${esc(a.title)}</span><h2>${esc(a.label.replace(/^\u201c|\u201d$/g, ""))}</h2><p>${md(a.out)}</p></div></div><div class="verdict">${a.grade ? gradePill(a.grade) : ""}<p>${md(a.why)}${a.lesson ? ` The lesson about it: ${lessonLink(a.lesson)}` : ""}</p></div><div class="st-actions"><button type="button" class="st-btn primary" data-cx="on">Go on</button></div>`, "cx-main");
}
// no money for a seat
function broke(R) {
  const i = R.sn.r, r = ROOMS[i], id = i ? "sam" : "joy", first = i && !R.sn.sos, T = i ? first ? ["Your friends have collected", `You have ${usd(R.m)} left, and a seat ${r.at} costs ${usd(r.buy)}. Sam puts the money on the table. “One seat, from all of us. If you win something, we split it.”`, "Take the seat"] : ["You cannot pay for a seat", `You have ${usd(R.m)} left, and a seat ${r.at} costs ${usd(r.buy)}. Nobody can lend you more this time. The season is over for you, and it counts as last place.`, "End the season"] : ["Joy lends you a seat", `You have ${usd(R.m)} left. Joy pushes ${usd(C.LOAN)} across the table. “You pay it back when you win, dear. Half of it each time.”`, "Take it"];
  return card(`<div class="cx-vs">${face(id, "xl")}<div class="cx-who"><span class="st-label">Out of money</span><h2>${T[0]}</h2><p>${esc(T[1])}</p></div></div><div class="st-actions"><button type="button" class="st-btn primary" data-cx="help">${T[2]}</button></div>`, "cx-main");
}

/* ---------- tonight ---------- */
let chair = { key: "", v: 0 };
const chairAt = R => { const k = C.tagOf(R); if (chair.key !== k) chair = { key: k, v: 0 }; return chair.v; };
// the table with five people and five gaps. The one after you is the next in the direction of the clock
function oval(R, N) {
  const n = N.foes.length, set = window.Nights.chair(N.foes, N.rule), at = set >= 0 ? set : chairAt(R), pos = k => { const a = Math.PI / 2 + k * Math.PI / n; return `left:${(50 + 43 * Math.cos(a)).toFixed(1)}%;top:${(50 + 40 * Math.sin(a)).toFixed(1)}%`; }, mask = N.rule && N.rule.masks, who = (f, k) => `<span class="cx-seat${f.id === N.foe && !mask ? " foe" : ""}" style="${pos(2 * k + 1)}">${f.id === N.sub || mask ? face(f.name) : faceIn(R, f.id)}<small>${esc(f.name)}</small></span>`;
  return `<div class="cx-oval"${set >= 0 ? "" : ' role="group" aria-label="Choose your chair"'}><i class="cx-felt"></i>${N.foes.map(who).join("")}${N.foes.map((_, g) => set >= 0 ? g === at ? `<span class="cx-gap on" style="${pos(2 * g)}">You</span>` : "" : `<button type="button" class="cx-gap" style="${pos(2 * g)}" data-gap="${g}" aria-pressed="${g === at}" aria-label="Between ${esc(N.foes[(g + n - 1) % n].name)} and ${esc(N.foes[g].name)}">${g === at ? "You" : ""}</button>`).join("")}</div>`;
}
function seating(R, N) {
  const n = N.foes.length, at = chairAt(R), prev = N.foes[(at + n - 1) % n].name, next = N.foes[at].name;
  return `<div class="cx-sit">${oval(R, N)}
    <div class="cx-sit-text"><b>Choose your chair</b><p>${esc(prev)} acts right before you, ${esc(next)} right after you.</p><p class="note">${pg().knows("start-seats") ? "Whoever raises a lot should act before you. Then you have seen it when it is your turn." : "Whoever acts after you has seen what you do. The better chair is the one behind the loudest player."}</p></div></div>`;
}
function tonight(R) {
  const N = C.tonight(R); if (N.book) return window.Story.night(R, N); const sn = R.sn, r = ROOMS[N.room], f = N.foe, p = C.of(R, f), sp = C.SPECIAL[N.special], pay = C.price(R), known = CAST[f] && p.k, again = sn.res[sn.k - 5], sub = N.sub ? CAST[N.sub].name : "";
  const met = !again ? "" : again[0] > 0 ? `You won the first match, ${chips(again[1])} against ${chips(again[2])}. Now it is your second.` : again[0] < 0 ? `You lost the first match, ${chips(again[1])} against ${chips(again[2])}. Tonight you can put that right.` : "Your first match had no winner.";
  const about = CAST[f] ? known ? CAST[f].habit : p.h ? `You have played ${plural(p.h, "hand")} with ${him(f)}, but you do not know ${his(f)} habit yet.` : CAST[f].who : r.mask ? "A stranger. Nobody can tell you how this one plays." : `New here this season: ${B.short({ style: C.newcomer(R, sn).style }, C.newcomer(R, sn).style).toLowerCase()}.`;
  return card(`<div class="cx-vs">${faceIn(R, f, "xl")}<div class="cx-who"><span class="cx-pills"><span class="st-label">Tonight you play against</span>${N.double > 1 ? '<span class="st-pill gold">Counts double</span>' : ""}${sp ? `<span class="st-pill">${esc(sp.name)}</span>` : ""}</span><h2>${esc(name(R, f))}</h2>${CAST[f] ? quote(Pe.hello(f, p, R.d)) : ""}<p>${esc(met || about)}</p></div></div>
    ${sp ? `<p class="cx-special"><b>${esc(sp.name)}.</b> ${esc(N.special === "whale" ? `${sub} ${sp.line}` : sp.line)}</p>` : ""}${seating(R, N)}
    <div class="st-actions cx-go"><button type="button" class="st-btn primary" data-cx="sit">${R.back ? "Sit down, your seat is paid" : `Sit down for ${usd(pay)}`}</button><p class="note">${C.HANDS} hands. Whoever of you two has won more chips by then gets ${plural(2 * N.double, "point")}. Playing well is worth 1 more, whatever the cards do.</p></div>`, "cx-main");
}
// a chair in another room, and the tournament of the season
function extras(R) {
  if (R.ph !== "season" || C.broke(R)) return ""; const L = [], c = C.cup(R), s = c && window.Circuit.STOPS.find(x => x.id === c), i = R.shot, fee = C.fee(R.sn.r);
  if (i && i !== R.sn.r) L.push(`<div class="cx-offer"><span class="cr-text"><small>For one night, outside of the season</small><b>A free chair in ${esc(ROOMS[i].to)}</b><small>${ROOMS[i].tag}, ${C.HANDS} hands, and nobody knows you.</small></span><button type="button" class="st-btn glass" data-cx="guest"${R.m < ROOMS[i].buy ? " disabled" : ""}>Go there for ${usd(ROOMS[i].buy)}</button></div>`);
  if (s) L.push(`<div class="cx-offer"><span class="cr-text"><small>Once a season, before you play tonight</small><b>${esc(s.name)}</b><small>${esc(window.Circuit.format(s))}. ${esc(s.line)}</small></span><button type="button" class="st-btn glass" data-cx="cup"${R.m < fee + ROOMS[R.sn.r].buy ? ` disabled title="Keep enough for your seat"` : ""}>Enter for ${usd(fee)}</button></div>`);
  return L.join("");
}

/* ---------- the standings and the door ---------- */
// o: { was: the standings before tonight, by id }
function table6(R, o) {
  const sn = R.sn, L = C.standings(sn), top = R.open === sn.r || R.ph === "final" && R.fin && (R.fin.up || R.fin.won), low = sn.r > 0 && (R.open === sn.r || R.ph === "final" && R.fin && R.fin.down), was = o && o.was;
  return card(`<h2>Standings <small>${R.ph === "final" ? "final" : sn.k ? `after ${plural(sn.k, "night")}` : `${sn.len} nights to go`}</small></h2><ol class="cx-table">${L.map(x => { const d = was ? was[x.id] - x.place : 0; return `<li class="${x.id === YOU ? "me" : ""}${top && x.place === 1 ? " up" : ""}${top && x.place === 2 ? " near" : ""}${low && x.place === 6 ? " down" : ""}"><span class="n">${x.place}</span>${faceIn(R, x.id, "sm")}<span class="cx-name"><b>${esc(name(R, x.id))}</b><small>${x.w} won, ${x.l} lost</small></span>${d ? `<span class="cx-move ${d > 0 ? "plus" : "minus"}" aria-label="${d > 0 ? "up" : "down"} ${Math.abs(d)}">${d > 0 ? "\u25b2" : "\u25bc"}${Math.abs(d)}</span>` : ""}<b class="cx-pts">${x.p}</b></li>`; }).join("")}</ol>
    ${R.ph === "season" ? `<p class="note explain">${top ? `1st opens the next door. 2nd plays ${CAST[ROOMS[sn.r].boss].name} for it.` : "The next door is open already, so you play for the prize."}${low ? " Last goes down a room." : ""}${sn.fee ? ` In the jar: ${usd(6 * sn.fee)}, two thirds for 1st place and one third for 2nd.` : ""}</p>` : ""}`);
}
// who has to speak up for you, and who opens the next door
function door(R) {
  if (R.ph === "final" || R.open > 4) return ""; const i = R.open, r = ROOMS[i], n = ROOMS[i + 1], L = C.vouched(R, i), b = CAST[r.boss], sn = R.ph === "season" && R.sn.r === i ? R.sn : null; const again = C.beaten(R, i);
  const pl = sn && sn.k ? C.standings(sn) : null, mine = pl && pl.find(x => x.id === YOU), lead = pl && pl[0];
  const row = (ok, t, s) => `<li class="${ok ? "ok" : ""}"><span class="cx-tick">${ok ? icon("check") : ""}</span><span><b>${t}</b><small>${s}</small></span></li>`;
  return card(`<h2>The door to ${esc(n.to)}</h2><ul class="cx-ways">${row(mine && mine.place === 1, "Win the season", !mine ? "Whoever is 1st after the last night goes through." : mine.place === 1 ? "You are in 1st place." : `You are ${nth(mine.place)}, ${plural(lead.p - mine.p, "point")} behind.`)}${again ? "" : row(L.length >= C.VOUCH || mine && mine.place === 2, `Or beat ${b.name}`, `${capital(he(b.id))} plays you for it if you come 2nd, or if ${C.VOUCH} people speak up for you.`)}</ul>
    ${again ? "" : `<div class="cx-vouch">${r.regs.map(id => `<span class="${L.includes(id) ? "on" : ""}">${face(id, "sm")}</span>`).join("")}<small>${L.length ? `${many(L.map(id => CAST[id].name))} ${L.length > 1 ? "speak" : "speaks"} up for you` : "Nobody speaks up for you yet. Do what they ask."}</small></div>`}`);
}
const bag = R => card(`<h2>What you have brought</h2><div class="cx-bag">${window.Station.thing(R.perk)}<span><b>${esc(Pk.byId[R.perk].name)}</b><small>${esc(Pk.byId[R.perk].line)}</small></span></div>`);

/* ---------- what they want from you ---------- */
function asks(R, i) {
  const r = ROOMS[i]; if (!r.regs.length) return ""; const one = id => {
    const p = C.of(R, id), m = Ms.of(id, p.s), c = CAST[id]; if (!m) return `<li class="cx-ask done"><a href="#person-${id}">${face(id, "lg")}</a><div><b>${esc(c.name)} speaks up for you</b>${quote(c.ok)}${window.Journey.favors(R).filter(x => x.favor === id).map(x => `<p class="note"><a href="#place-${x.id}"><b>${esc(x.name)}</b></a>: a favor that ${he(id)} ${he(id) === "they" ? "ask" : "asks"} of you.</p>`).join("")}</div></li>`;
    return `<li class="cx-ask"><a href="#person-${id}" aria-label="${esc(c.name)}">${face(id, "lg")}</a><div><span class="cx-ask-top"><small>${esc(c.name)}</small><span class="st-pill">${usd(r.buy * Ms.PAY[p.s])}</span></span><b>${esc(m.title)}</b><p>${esc(m.goal)}</p>${m.need > 1 ? progress(p.q, m.need) : ""}<small class="cx-how">${pg().byId[m.lesson] ? `How to do it: ${lessonLink(m.lesson)}` : ""}</small></div></li>`;
  };
  return `<section class="cx-asks"><div class="st-shelf-head"><h2>What they want from you</h2><span>Do 2 things for somebody, and they speak up for you</span></div><ul>${r.regs.map(one).join("")}</ul></section>`;
}
const progress = (q, n) => `<span class="cx-prog"><span class="pbar"><i style="width:${Math.round(Math.min(1, q / n) * 100)}%"></i></span><small>${Math.min(q, n)} of ${n}</small></span>`;

/* ---------- the season is over ---------- */
function over(R) {
  const f = R.fin, sn = R.sn, i = sn.r, r = ROOMS[i], n = ROOMS[i + 1], b = CAST[r.boss], half = R.half ? 2 : 1, st = C.stake(R, i), D = C.DUELS[r.boss];
  const res = f.quit ? "You had to stop" : f.place === 1 ? "You win the season" : `You come ${nth(f.place)}`, line = [f.won || f.up ? `The door to ${n.to} is open.` : f.down ? `You go down to ${ROOMS[i - 1].to}. The door stays closed until you have earned it again.` : R.open > i ? "" : `The door to ${n.to} stays closed for now.`, f.prize ? `From the jar you get ${usd(f.prize)}.` : ""].filter(Boolean).join(" ");
  const head = card(`<div class="cx-place"><span class="st-outline" aria-hidden="true">${f.place}</span><div class="cx-who"><span class="st-label">Season ${sn.n}, ${esc(r.name.toLowerCase())}</span><h2>${res}</h2><p>${esc(line)}</p></div></div>${f.host || f.last ? "" : '<div class="st-actions"><button type="button" class="st-btn primary" data-cx="rest">Go on</button></div>'}`, "cx-main");
  if (f.last) return head + lastCard(R); if (!f.host) return head;
  return head + card(`<div class="cx-vs">${face(r.boss, "xl")}<div class="cx-who"><span class="st-label">${esc(b.name)} wants to play you${R.open > i ? "" : " for the door"}</span><h2>${esc(D.name)}</h2>${quote(D.ask)}</div></div><p class="cx-special">${esc(D.rule)}${holds(R, r)}</p>
    <div class="st-actions cx-go"><button type="button" class="st-btn primary" data-cx="duel"${R.m < st ? " disabled" : ""}>${R.m < st ? `You need ${usd(st)}` : `Play ${esc(b.name)} for ${usd(st)}`}</button><button type="button" class="st-btn glass" data-cx="rest">Not now</button><p class="note">If you win, you get ${usd(r.buy * 2 / half)}${R.open > i ? "" : `, and the door to ${esc(n.to)} opens`}. You have one try.</p></div>`, "cx-duel");
}
const lastCard = R => { const buy = ROOMS[5].buy; return card(`<div class="cx-crowd small" aria-hidden="true">${Pe.BOSSES.map(id => face(id, "lg")).join("")}</div><div class="cx-who"><span class="st-label">The last Saturday of the year</span><h2>There is a chair for you at the last table</h2><p>${esc(ROOMS[5].line)} ${esc(ROOMS[5].how)}</p></div><div class="st-actions cx-go"><button type="button" class="st-btn primary" data-cx="last"${R.m < buy ? " disabled" : ""}>${R.m < buy ? `You need ${usd(buy)}` : `Take the chair for ${usd(buy)}`}</button><button type="button" class="st-btn glass" data-cx="rest">Not this year</button><p class="note">The winner gets ${usd(buy * 6)}. The chair is there again after every season in which you come first ${ROOMS[4].at}.</p></div>`, "cx-duel"); };

/* ---------- between two seasons ---------- */
// once you have found one card, you know that every host has one
const holds = (R, r) => { const c = (window.Nights.BOOK[r.id] || {}).card; return c && !R.cards[c.id] && window.Story.mine(R).length ? ` ${esc(CAST[r.boss].name)} also has a card of the torn deck.` : ""; };
let pick = -1;
function between(R) {
  const top = Math.min(R.open, 4), L = ROOMS.slice(0, top + 1), jar = C.jar(R), best = [...L].reverse().find(r => R.m >= r.buy * 3) || L[0], sel = pick >= 0 && pick <= top ? pick : best.i, r = ROOMS[sel], fee = Math.min(R.m, jar * r.buy / 2), open = ROOMS.slice(0, 5).filter(x => C.match(R, x.i));
  const train = R.tr ? card(`<div class="cx-train"><div class="cx-who"><span class="st-label">You are on the night train</span><h2>${R.tr.now === "home" ? "The trip is over" : `Stop ${R.tr.k + 1} of ${Tr.LONG}`}</h2><p>${R.tr.now === "home" ? "Unpack your suitcase. What is in it is yours." : `In your suitcase: ${usd(Tr.worth(R.tr))}${R.tr.perks.length ? ` and ${plural(R.tr.perks.length, "thing")} that help you` : ""}.`}</p></div><div class="st-actions"><a class="st-btn primary" href="#night-train">${R.tr.now === "home" ? "Go home" : "Travel on"}</a></div></div>`, "cx-main cx-night")
    : Tr.waits(R) ? card(`<div class="cx-train"><div class="cx-who"><span class="st-label">Before the next season begins</span><h2>The night train leaves at ${clock}</h2><p>6 stops, and other rules at every one of them. You start with nothing, so nothing of yours is at stake. What you bring home belongs to you: money, and one thing that helps you all through the next season.</p></div><div class="st-actions"><button type="button" class="st-btn primary" data-cx="train">Get on the train</button><p class="note">Up to an hour. You can get off at any time, or let it go and start the season.</p></div></div>`, "cx-main cx-night") : "";
  const ticket = open.map(g => { const own = R.due[g.i] === 1, door = R.open === g.i, n = ROOMS[g.i + 1]; return card(`<div class="cx-vs">${face(g.boss, "xl")}<div class="cx-who"><span class="st-label">${own ? "You have earned this match" : "Your golden ticket"}</span><h2>${esc(CAST[g.boss].name)} plays you whenever you like</h2><p>${esc(C.DUELS[g.boss].rule)} ${door ? `If you win, the door to ${esc(n.to)} opens without a season.` : ""}${holds(R, g)}</p></div></div><div class="st-actions"><button type="button" class="st-btn glass" data-duel="${g.i}"${R.m < C.stake(R, g.i) ? " disabled" : ""}>Play ${esc(CAST[g.boss].name)} for ${usd(C.stake(R, g.i))}</button>${own ? '<p class="note">One try before the next season begins.</p>' : ""}</div>`); }).join("");
  const choose = L.length > 1 ? `<div class="cx-rooms" role="group" aria-label="Where do you want to play?">${L.map(x => { const n = Math.floor(R.m / x.buy); return `<button type="button" data-room="${x.i}" aria-pressed="${x.i === sel}" style="--accent:${x.color}"><b>${esc(capital(x.to.replace(/^the /, "")))}</b><small>${usd(x.buy)} a seat, ${n ? `you can pay ${n.toLocaleString("en-US")}` : "too expensive"}</small>${window.Nights.left(R, x.id) ? `<small>${plural(window.Nights.left(R, x.id), "story", "stories")} you don't know yet</small>` : ""}</button>`; }).join("")}</div>` : "";
  const next = card(`<div class="cx-who"><span class="st-label">Season ${R.sc + 1}</span><h2>${R.sc ? "Where do you want to play?" : "Joy's kitchen is waiting"}</h2><p>${esc(r.how)}</p></div>${choose}
    <div class="st-actions cx-go"><button type="button" class="st-btn ${train ? "glass" : "primary"}" data-cx="season"${sel && R.m < r.buy ? " disabled" : ""}>Start season ${R.sc + 1} ${esc(r.at)}</button><p class="note">${R.sc ? `10 nights${window.Nights.fresh(R, r.id) ? ", and they bring something new" : ""}${fee ? `. ${usd(fee)} go into the jar for the prizes` : ""}` : "5 nights, to get to know everybody"}. ${sel && R.m < r.buy * 3 ? "With money for fewer than 3 seats a bad week can end the season early." : ""}</p></div>${R.perk ? `<div class="cx-bag">${window.Station.thing(R.perk)}<span><b>${esc(Pk.byId[R.perk].name)}</b><small>${esc(Pk.byId[R.perk].line)}</small></span></div>` : ""}`, train ? "" : "cx-main");
  return train + ticket + next;
}

/* ---------- the six doors ---------- */
function doors(R, at) {
  return `<section class="st-shelf cx-street"><div class="st-shelf-head"><h2>The street</h2><span>${R.open ? `${plural(Math.min(R.open, 5), "door")} of 5 open` : "5 doors, all of them closed"}</span></div><div class="st-rail" tabindex="0" aria-label="The street">${ROOMS.map((r, i) => { const open = i <= R.open, here = i === at, s = R.st[i]; return `<a class="cx-door${open ? "" : " shut"}${here ? " here" : ""}" style="--accent:${r.color};--accent-2:${r.color2}" href="#room-${r.id}">${i < 5 ? face(r.boss, "lg") : `<span class="cx-lamp" aria-hidden="true"></span>`}<span class="st-pill">${here ? "You are here" : open ? "Open" : "Closed"}</span><span class="cx-door-text"><b>${esc(r.name)}</b><small>${i < 5 ? `${r.tag}, a seat ${usd(r.buy)}` : r.tag}</small>${s[0] ? `<small class="${s[3] < 0 ? "minus" : "plus"}">${sign(s[3])} so far</small>` : ""}</span></a>`; }).join("")}</div></section>`;
}
// how you play, next to somebody who follows the coach
function mirror(R) {
  const L = C.file(R), any = L.some(x => x.ready), hint = L.find(x => x.off);
  return card(`<h2>How you play <small>${R.me[0] ? `from ${plural(R.me[0], "hand")}` : ""}</small></h2>${any ? `<div class="cx-file">${L.map(x => { const v = Math.round(x.you * 100), c = Math.round(x.coach * 100); return `<div class="cx-gauge${x.ready ? "" : " thin"}"><span>${esc(x.name)}</span><span class="cx-scale" aria-hidden="true"><i style="width:${v}%"></i><em style="left:${c}%"></em></span><b>${x.ready ? v + "%" : "\u2013"}</b></div>`; }).join("")}</div><p class="note explain">The line on each bar is where somebody ends up who follows the coach.</p>${hint ? `<p><b>${esc(hint.line)}</b> ${esc(hint.tip)} ${hint.lesson ? `Lesson: ${lessonLink(hint.lesson)}` : ""}</p>` : "<p>Nothing here that anybody could use against you.</p>"}` : '<p class="note">After about 60 hands you see here what the others could notice about you.</p>'}`);
}
function past(R) {
  const L = R.past.slice(0, 6); return card(`<h2>Your seasons <small>${R.champ ? "the last table is won" : ""}</small></h2>${L.length ? `<ul class="cx-past">${L.map(([n, r, p, pts, w, l]) => `<li><span class="n">${nth(p)}</span><span><b>Season ${n}</b><small>${esc(ROOMS[r].name)}</small></span><small>${w} won, ${l} lost, ${plural(pts, "point")}</small></li>`).join("")}</ul>` : '<p class="note">Your first season is a short one: 5 nights. After that every season has 10.</p>'}<div class="st-actions"><button type="button" class="st-btn glass small" data-cx="again">Start all over</button></div>`);
}

/* ---------- what the buttons do ---------- */
function sit(o) { const R = run(); if (R && R.go) { R.go = ""; keep(R); } location.hash === "#night" ? T.open($("#table"), "career", o) : (next = o, location.hash = "night"); }
let next = null;
function bind(R) {
  const v = view(), on = (k, f) => $$(`[data-cx="${k}"]`, v).forEach(b => b.onclick = () => f(run())), again = () => { const y = scrollY; street(); window.scrollTo(0, y); };
  $$("[data-answer]", v).forEach(b => b.onclick = () => { const R = run(); told = C.choose(R, +b.dataset.answer); keep(R); again(); const h = $(".cx-main h2", v); if (told) say(`${told.out} ${told.why}`); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } });
  on("on", () => { told = null; again(); }); on("help", R => { const k = C.help(R); keep(R); toast({ loan: `${usd(C.LOAN)} from Joy`, sam: "Your seat is paid", quit: "The season is over" }[k]); again(); });
  $$("[data-tale]", v).forEach(b => b.onclick = () => { const R = run(), o = C.decide(R, +b.dataset.tale); keep(R); again(); if (o) { if (o.m) toast(`${sign(o.m * ROOMS[R.sn.r].buy)}`); say(window.Nights.tell(o.r, R)); } const h = $('[data-cx="sit"]', v); if (h) h.focus({ preventScroll: true }); });
  $$("[data-gap]", v).forEach(b => b.onclick = () => { const R = run(); chair = { key: C.tagOf(R), v: +b.dataset.gap }; const N = C.tonight(R), s = $(".cx-sit", v); s.outerHTML = seating(R, N); bind(R); const x = $(`[data-gap="${b.dataset.gap}"]`, v); if (x) x.focus({ preventScroll: true }); });
  on("sit", R => sit({ k: "night", chair: chairAt(R) })); on("guest", R => sit({ k: "guest", room: R.shot, chair: 0 })); on("cup", R => { const c = C.cup(R), s = window.Circuit.STOPS.find(x => x.id === c); if (s) sit({ k: "cup", room: R.sn.r, stop: s }); });
  on("duel", R => sit({ k: "duel", room: R.sn.r })); $$("[data-duel]", v).forEach(b => b.onclick = () => sit({ k: "duel", room: +b.dataset.duel })); on("last", () => sit({ k: "last", room: 5 }));
  on("rest", R => { C.rest(R); pick = -1; keep(R); street(); window.scrollTo(0, 0); }); on("train", R => { Tr.leaveFor(R); keep(R); location.hash = "night-train"; });
  $$("[data-room]", v).forEach(b => b.onclick = () => { pick = +b.dataset.room; again(); const x = $(`[data-room="${pick}"]`, v); if (x) x.focus({ preventScroll: true }); });
  on("season", R => { const top = Math.min(R.open, 4), best = [...ROOMS.slice(0, top + 1)].reverse().find(r => R.m >= r.buy * 3) || ROOMS[0]; C.season(R, pick >= 0 && pick <= top ? pick : best.i); pick = -1; keep(R); street(); window.scrollTo(0, 0); say(phase(R)); });
  $$('[data-cx="again"]', v).forEach(b => twice(b, "career-again", "Tap again: this career is gone", () => { T.forget(); told = null; pick = -1; St.career(null); street(); window.scrollTo(0, 0); }));
}

/* ---------- a room, and the people ---------- */
function room(id) {
  const i = ROOMS.findIndex(r => r.id === id), r = ROOMS[i], p = pg(), R = run() || C.fresh(1), s = R.st[i] || [0, 0, 0, 0], b = CAST[r.boss], n = ROOMS[i - 1]; p.light(r.color, r.color2); const cups = r.cups.map(k => window.Circuit.STOPS.find(x => x.id === k)).filter(Boolean), open = i <= R.open;
  view().innerHTML = p.room(`<header class="cx-top"><nav class="cx-nav">${back("career", "Your street")}</nav><div class="cx-title"><span class="st-label">${open ? i < 5 ? `${r.tag}, a seat costs ${usd(r.buy)}` : r.tag : "Closed"}</span><h1>${esc(r.name)}</h1><p>${esc(r.line)}</p></div></header>
    <div class="cx-grid"><div class="stack">${card(`<h2>What counts here</h2><h3 class="cx-skill">${esc(r.skill)}</h3><p>${esc(r.how)}</p>${r.mask ? "<p>The playing styles of strangers stay secret. You can guess them after 8 hands.</p>" : ""}${r.hints == null ? "" : `<p class="note">${r.hints ? `You can ask the coach ${plural(r.hints, "time")} a night here.` : "No hints from the coach at this table."}</p>`}`)}
      ${i < 5 ? `<section class="cx-asks"><div class="st-shelf-head"><h2>Who plays here</h2></div><ul class="cx-people">${[r.boss, ...r.regs].map(x => person3(R, x)).join("")}</ul></section>` : card(`<h2>Who sits there</h2><div class="cx-crowd small">${Pe.BOSSES.map(x => `<a href="#person-${x}" aria-label="${esc(CAST[x].name)}">${face(x, "lg")}</a>`).join("")}</div><p>${open ? "Your chair is there after every season in which you come first in the big game." : "You get a chair when you win a season in the big game, or beat Vera."}</p>`)}</div>
    <aside class="stack">${s[0] ? card(`<h2>You ${esc(r.at)}</h2><div class="st-tiles"><div><b>${s[0]}</b><small>${noun(s[0], "hand")}</small></div><div><b class="${s[3] < 0 ? "minus" : "plus"}">${sign(s[3])}</b><small>won or lost</small></div><div><b>${s[1] ? Math.round(s[2] / s[1] * 100) + "%" : "\u2013"}</b><small>like the coach</small></div></div>`) : ""}
      ${!open ? card(`<h2>How to get in</h2><p>${i === 5 ? "Win a season in the big game, or beat Vera." : `Win a season ${esc(n.at)}. Or come second, or let ${C.VOUCH} people there speak up for you, and beat ${esc(CAST[n.boss].name)}.`}</p>`) : ""}
      ${b ? card(`<h2>The match against ${esc(b.name)} <small>${C.beaten(R, i) ? "won" : R.boss[i][0] ? plural(R.boss[i][0], "try", "tries") : ""}</small></h2><h3 class="cx-skill">${esc(C.DUELS[r.boss].name)}</h3><p>${esc(C.DUELS[r.boss].rule)}</p>`) : ""}
      ${cups.length ? card(`<h2>Tournaments here <small>one in every season</small></h2><ul class="cx-past">${cups.map(x => { const k = R.cup[x.id]; return `<li><span class="n">${k && k[0] ? nth(k[0]) : "\u2013"}</span><span><b>${esc(x.name)}</b><small>${plural(x.seats, "player")}${k && k[1] ? `, ${plural(k[1], "win")}` : ""}</small></span></li>`; }).join("")}</ul>`) : ""}</aside></div>`, "page-room cx-room");
}
const met = (R, id) => C.of(R, id).h > 0 || !CAST[id].guest && CAST[id].room <= (R.open || 0) && R.sc > 0;
const person3 = (R, id) => { const c = CAST[id], p = C.of(R, id), m = met(R, id), alone = c.boss || c.guest, left = m && !alone ? 2 - p.s : 0; return `<li><a class="cx-person${m ? "" : " dark"}" href="#person-${id}">${face(id, "lg")}<span><b>${m ? esc(c.name) : "Somebody"}</b><small>${m ? esc(styleOf(id)) : "You have not met"}</small>${m && p.h ? `<small>${p.k ? "You know the habit" : `${plural(p.h, "hand")} together`}${!alone ? p.s >= 2 ? ", speaks up for you" : `, ${plural(left, "wish", "wishes")} left` : ""}</small>` : ""}</span></a></li>`; };
function people() {
  const p = pg(), R = run() || C.fresh(1), n = Pe.HOME.filter(id => met(R, id)).length, by = Pe.IDS.filter(id => CAST[id].guest && !CAST[id].place && met(R, id)), far = window.Places.LIST.filter(x => !x.of && R.pl[x.id] && Object.keys(x.people).length); p.light("#5b21b6", "#0e6b45");
  view().innerHTML = p.room(`<header class="cx-top"><nav class="cx-nav">${back("career", "Your street")}</nav><div class="cx-title"><span class="st-label">${n} of ${Pe.HOME.length} met</span><h1>People</h1><p>Everybody plays in their own way, every night the same. Find out how, and you know what to do.</p></div></header>${ROOMS.slice(0, 5).map(r => `<section class="cx-asks"><div class="st-shelf-head"><h2>${esc(r.name)}</h2></div><ul class="cx-people wide">${[r.boss, ...r.regs].map(id => person3(R, id)).join("")}</ul></section>`).join("")}${by.length ? `<section class="cx-asks"><div class="st-shelf-head"><h2>People who come and go</h2></div><ul class="cx-people wide">${by.map(id => person3(R, id)).join("")}</ul></section>` : ""}${far.map(x => `<section class="cx-asks"><div class="st-shelf-head"><h2>${esc(x.name)}</h2></div><ul class="cx-people wide">${x.who.filter(id => !(x.favor || x.four) || x.people[id]).map(id => person3(R, id)).join("")}</ul></section>`).join("")}`, "page-room cx-room");
}
function person(id) {
  if (CAST[id].place) return window.Journey.who(id);
  const c = CAST[id], p = pg(), R = run() || C.fresh(1), q = C.of(R, id), m = met(R, id), r = ROOMS[c.room]; p.light(r.color, r.color2); const L = Ms.LIST.filter(x => x.who === id), i = Pe.BOSSES.indexOf(id);
  const hint = i < 0 ? `${q.r ? `You have been right ${plural(q.r, "time")} about ${his(id)} cards. After 3 times you know the habit.` : `You learn it when you do what ${he(id)} asks, when somebody else tells you, or when you are right 3 times about ${his(id)} cards.`}` : "You learn it when you are right 3 times about the cards.";
  view().innerHTML = p.room(`<header class="cx-top"><nav class="cx-nav">${back("people", "People")}</nav></header>
    <section class="cx-portrait">${face(id, "xxl" + (m ? "" : " dark"))}<div class="cx-who"><span class="st-label">${esc(r.name)}${c.boss ? ", the host" : ""}</span><h1>${m ? esc(c.name) : "Somebody you have not met"}</h1>${m ? `<p class="cx-lead">${esc(c.who)}</p>${quote(Pe.hello(id, q, R.d))}` : `<p class="cx-lead">You will meet ${him(id)} ${esc(r.at)}.</p>`}</div></section>
    ${m ? `<div class="cx-grid"><div class="stack">${card(`<h2>What you know</h2><h3 class="cx-skill">${esc(styleOf(id))}</h3>${q.k ? `<p>${esc(c.habit)}</p><div class="cx-tip"><b>How to play against ${him(id)}</b><p>${esc(c.beat)}</p></div>` : `<p class="note">${capital(he(id))} has a habit that you do not know yet. ${esc(hint)}</p>`}`)}
      ${window.Case.person(id, c.name, R.nb[id])}
      ${L.length ? card(`<h2>What ${he(id)} asks of you</h2><ul class="cx-wishes">${L.map((x, k) => `<li class="${k < q.s ? "ok" : k > q.s ? "later" : ""}"><span class="cx-tick">${k < q.s ? icon("check") : ""}</span><span><b>${k > q.s ? "Later" : esc(x.title)}</b>${k > q.s ? "" : `<small>${esc(k < q.s ? x.done : x.goal)}</small>${k === q.s && x.need > 1 ? progress(q.q, x.need) : ""}`}</span></li>`).join("")}</ul>`) + window.Journey.favor(R, id) : C.DUELS[id] ? card(`<h2>The match</h2><h3 class="cx-skill">${esc(C.DUELS[id].name)}</h3><p>${esc(C.DUELS[id].rule)}</p>`) : ""}</div>
    <aside class="stack">${card(`<h2>You and ${esc(c.name)}</h2><div class="st-tiles"><div><b>${q.h}</b><small>${noun(q.h, "hand")} together</small></div><div><b class="${q.w < 0 ? "minus" : "plus"}">${sign(q.w)}</b><small>between you</small></div><div><b>${q.a}\u2013${q.z}</b><small>nights won and lost</small></div><div><b>${q.n ? `${q.r} of ${q.n}` : "\u2013"}</b><small>times right about ${his(id)} cards</small></div></div>${q.b ? `<p class="note">${capital(he(id))} has seen you bluff ${plural(q.b, "time")}, and remembers it.</p>` : ""}`)}</aside></div>` : ""}`, "page-room cx-room");
}

/* ---------- saying what somebody holds, new cards, and the side bets (also for station.js) ---------- */
// you may say it when only one is left against you, on the flop, the turn and the river. The last thing you said counts
const rival = X => { const S = X.T.seats, L = S.map((s, i) => i).filter(i => i !== me && S[i].pos && !S[i].fold); return X.T.street && !S[me].fold && L.length === 1 ? L[0] : -1; };
function top(X) {
  const i = rival(X), n = i > 0 ? X.T.seats[i].name : "", r = X.read, on = r && r.i === i, swap = Pk.canSwap(X);
  return (swap ? `<div class="cx-perk"><span>${window.Station.thing("deck")}</span><p>You can hand back your 2 cards once and get 2 new ones.</p><button type="button" class="st-btn glass small" data-swap="">New cards</button></div>` : "") + (i > 0 ? `<div class="cx-read"><span>What does ${esc(n)} have?</span><div class="st-chips wrap" role="group" aria-label="What does ${esc(n)} have?">${Ms.HOLDS.map(([t], v) => v === 1 && X.T.street > 2 ? "" : `<button type="button" data-read="${v}" aria-pressed="${!!on && r.v === v}">${t}</button>`).join("")}</div>${on && r.s < X.T.street ? '<small>You said that before this card. You can still change it.</small>' : ""}</div>` : "");
}
function bindTop(X, el, redraw) {
  $$("[data-read]", el).forEach(b => b.onclick = () => { const i = rival(X), v = +b.dataset.read, same = X.read && X.read.i === i && X.read.v === v && X.read.s === X.T.street; X.read = same ? null : { i, s: X.T.street, v }; if (!same) X.reading = true; redraw(); const x = $(`[data-read="${v}"]`, el); if (x) x.focus({ preventScroll: true }); });
  const s = $("[data-swap]", el); if (s) s.onclick = () => { if (Pk.swap(X, Math.random)) { toast("2 new cards"); redraw(); } };
}
// what came of it when the hand is over
const HAD = ["nothing", "a draw", "a pair", "two pair or better"];
function readNews(X, E) { const x = E.read; if (!x) return ""; const n = X.T.seats[x.i].name; return `<li class="${x.ok ? "ok" : ""}">${x.who ? face(x.who, "sm") : ""}<span><b>${x.ok ? `You read ${esc(n)} right.` : `You said ${HAD[x.v]}.`}</b> ${esc(n)} had ${HAD[x.was]} at that moment.</span></li>`; }
const plusNews = E => E.plus.map(x => `<li class="ok">${window.Station.thing(x.id)}<span><b>${esc(Pk.byId[x.id].name)}:</b> ${plural(x.n, "chip")} on top.</span></li>`).join("");

/* ---------- the evening at the table ---------- */
const NEXT = { night: "See how it went", guest: "Go home", duel: "See the result", last: "See the result", cup: "See the result" };
const goingHome = X => X.mode === "night" ? "If you go now, tonight's match is lost." : X.mode === "guest" ? "" : "If you go now, you have lost.";
const veiled = X => !!X.masks && !X.rep;
const table = {
  back: ["career", "Your street"],
  begin(o) { const R = run(); if (!R || !o.k) return null; if (R.at) C.lost(R); const X = C.sit(R, o); X.tag = C.tagOf(R); told = null; keep(R); return X; },
  same(X) { const R = run(); return !!R && !!R.at && X.tag === C.tagOf(R); },
  // the table is gone, for example because the evening was played on another device
  lost() { const R = run(); if (R && R.at) { const c = C.lost(R); keep(R); if (c) toast(`That table is gone. Your ${usd(c)} are back in your pocket.`); } pg().go("career"); },
  before(X) { C.before(X, run()); }, dealt(X) { C.dealt(X); }, dice: (X, t) => C.dice(X, t), watch(X, i, a, to) { C.watch(X, i, a, to); },
  ended(X) { const R = run(); C.ended(X, R); if (!X.done) C.offer(X, R); keep(R); },
  head(X, S) {
    const t = X.T, y = t.seats[me], v = y.stack + (t.over ? 0 : y.all), n = v - y.bought, b = (k, x) => `<b class="${x < 0 ? "minus" : "plus"}">${S(k + " ")}${chips(x)}</b>`;
    if (X.mode === "night" && veiled(X)) return `Hand ${X.hand}${S(` of ${C.HANDS}`)} · ${b("You", n)}`; if (X.mode === "night") return `Hand ${X.hand}${S(` of ${C.HANDS}`)} · ${b("You", n)} · ${esc(foeName(X))} <b class="${foeNet(X) < 0 ? "minus" : "plus"}">${chips(foeNet(X))}</b>`;
    if (X.mode === "guest") return `Hand ${X.hand}${S(` of ${C.HANDS}`)} · ${b("You", n)}`; if (X.boss === "walt") return `Hand ${X.hand}${S(` of ${X.len}`)} · ${b("You", n)}`;
    if (X.boss === "vera") return `Game ${X.tab[0] + X.tab[1] + (X.over ? 0 : 1)} · you ${X.tab[0]}, Vera ${X.tab[1]}`; if (X.tab && X.len) return `Hand ${X.hand}${S(` of ${X.len}`)} · ${b("You", X.tab[0])} · ${CAST[X.boss].name} <b class="${X.tab[1] < 0 ? "minus" : "plus"}">${chips(X.tab[1])}</b>`;
    return `${S("Blinds ")}${Co.chips(t.sb, t.bb)}/${Co.chips(t.bb, t.bb)} · ${window.Table.left(t).length} left${t.per ? ` · ${S("level ")}up in ${plural(t.per - (t.hand - 1) % t.per, "hand")}` : ""}`;
  },
  top: X => X.mode === "night" ? window.Story.clock(X) + top(X) : "", bind(X, el, redraw) { bindTop(X, el, redraw); window.Story.bind(X, el, redraw); $$("[data-bet]", el).forEach(b => b.onclick = () => { const R = run(), a = C.answer(X, R, b.dataset.bet === "1"); keep(R); X.picked = a; redraw(); const n = $('[data-go="next"]', el); if (n) n.focus({ preventScroll: true }); }); },
  hints: X => X.hints == null || X.hints > 0 || X.asked === askKey(X),
  hint(X) { if (X.hints == null || X.asked === askKey(X)) return true; if (X.hints <= 0) return false; X.hints--; X.asked = askKey(X); return true; },
  last: X => X.done ? NEXT[X.mode] : X.boss === "vera" && X.over ? "Next game" : "Next hand",
  ready(X) { X.offer = null; X.picked = null; return true; },
  text(X) { return [leftText(X), X.boss ? duelText(X) : ""].filter(Boolean).join(" "); },
  news: X => news(X), side: X => side(X), about: (X, id) => { const c = CAST[id], R = run(), p = R && C.of(R, id); return c ? `${c.who}${p && p.k ? ` ${c.habit}` : ""}` : ""; },
  note(X) { return X.mode === "night" ? `Whoever has no chips left is out for tonight. In hand ${C.HANDS} the evening ends.${X.mask ? " Strangers do not tell you how they play. After 8 hands you can guess it." : ""}` : X.mode === "guest" ? `After ${C.HANDS} hands you go home with your chips.` : esc(X.boss ? C.DUELS[X.boss].rule : "Whoever has no chips left is out."); },
  guessed(X, ok, i) { const R = run(), E = C.guessed(X, R, ok, i); if (!E) return; keep(R); E.done.forEach(([id]) => toast(`${CAST[Ms.byId[id].who].name}: “${Ms.byId[id].done}”`)); },
  rule(X) { const R = run(), r = ROOMS[X.room], f = foeName(X); return X.mode === "night" ? `A night of the student's career, ${r.at} (blinds ${r.tag}, 200 chips are ${usd(r.buy)}), season ${R.sn.n}, night ${Math.min(R.sn.k + 1, R.sn.len)} of ${R.sn.len}. ${C.HANDS} hands, nobody gets new chips. The student's opponent of the night is ${f}: whoever of the two has won more chips at the end gets 2 points in the standings, and clean play (${C.CLEAN[X.room]}% like the coach) is worth 1 more. What the room asks for: ${r.skill}.${X.aim ? ` Tonight has a task of its own, apart from the standings: "${X.aim.t}" So far: ${window.Nights.far(X)}.` : ""}${X.rule && window.Nights.facts(X.rule).length ? ` The rules of this night: ${window.Nights.facts(X.rule).join(". ")}.` : ""}${wishes(X, R).map(([m, p]) => ` ${CAST[m.who].name} asks: "${m.goal}" (${p.q} of ${m.need}).`).join("")}` : X.boss ? `The match against ${CAST[X.boss].name}, the host ${r.at}: ${C.DUELS[X.boss].rule}` : X.mode === "last" ? "The last table of the career: a knockout game against the 5 hosts. The winner takes everything." : X.mode === "cup" ? `The tournament ${X.name} ${r.at}, for ${X.T.seats.length} players.` : `One night as a guest ${r.at}, blinds ${r.tag}, ${C.HANDS} hands.`; },
  quit: X => X.mode === "guest" || X.mode === "night" ? 'Go home' : "Give up",
  go(X, b) { const f = () => { if (!X.T.over) T.finish(); if (!X.done && X.mode !== "night" && X.mode !== "guest") X.win = false; finish(X); }, ask = "Tap again to go"; if (X.done && X.T.over) { b.onclick = f; return; } twice(b, "home-" + X.tag, ask, f); b.addEventListener("click", () => { const t = goingHome(X); if (t && b.textContent === ask) toast(t); }); },
  over(root, X) { finish(X, root); }
};
const askKey = X => `${X.hand}:${X.T.log.length}`, foeName = X => { const s = X.T.seats[X.ids.indexOf(X.foe)]; return X.masks && CAST[X.foe] ? CAST[X.foe].name : s ? s.name : ""; };
// the evening ends: the others play on without you, then the report
function finish(X, root) { const R = run(); T.stop(); if (!X.rep) { C.leave(X, R); if (X.rep.first) St.career(R, R.d - 1); keep(R); T.save(); } report(root || $("#table"), X); }
const wishes = (X, R) => X.mode !== "night" && X.boss !== "magnus" ? [] : [...new Set(X.T.seats.map(s => s.who))].filter(id => id && ROOMS[X.room].regs.includes(id)).map(id => [Ms.of(id, C.of(R, id).s), C.of(R, id)]).filter(a => a[0]);
function leftText(X) { const L = (X.ev || { left: [] }).left, t = X.T, y = t.seats[me], n = t.seats.filter(s => s.stack).length; if (!t.over) return ""; if (!y.stack) return X.mode === "night" ? "You have no chips left. The others play on, and it counts what you both have at the end." : "You have no chips left."; return L.length ? `${many(L.map(i => t.seats[i].name))} ${L.length > 1 ? "have" : "has"} no chips left.${n < 2 ? " All of them are yours." : ""}` : !X.boss && X.mode !== "night" && t.result.out.length ? O.broke(t, t.result.out.filter(i => i !== me)) : ""; }
function duelText(X) { const n = CAST[X.boss].name; return X.boss === "vera" && X.over && !X.done ? `${X.over > 0 ? "This game is yours" : "This game goes to Vera"}: ${X.tab[0]} to ${X.tab[1]}.` : X.boss === "cleo" && X.rows.length ? (([a, b]) => `With the same cards ${n} made ${chips(b)}${a === b ? ", exactly like you" : ""}.`)(X.rows[X.rows.length - 1]) : X.tab && X.len && X.rows.length >= X.len && !X.done ? "It is a tie, so you play one more hand." : ""; }
// under the result of a hand: what it changed
function news(X) {
  const E = X.ev, R = run(), out = []; if (!E || !X.T.over) return ""; out.push(...window.Story.news(X, E), readNews(X, E), plusNews(E));
  if (E.bet) out.push(`<li class="${E.bet.ok ? "ok" : ""}">${face(E.bet.who, "sm")}<span><b>Your side bet: ${E.bet.ok ? `you win ${usd(E.bet.b)}` : `you lose ${usd(E.bet.a)}`}.</b> The 3 cards were <span class="hand tight mini">${window.UI.cards(E.bet.cards, { size: "sm" })}</span></span></li>`);
  E.done.forEach(([id, pay]) => { const m = Ms.byId[id]; out.push(`<li class="ok big">${face(m.who, "lg")}<span><b>${esc(m.title)}: done. ${usd(pay)} for you</b>“${esc(m.done)}”${C.of(R, m.who).s >= 2 ? ` <em>${esc(CAST[m.who].name)} speaks up for you now${window.Journey.favors(R).some(x => x.favor === m.who) ? ", and has something bigger to ask of you. You find it on your street" : ""}.</em>` : ""}</span></li>`); });
  E.know.forEach(id => out.push(`<li class="ok">${face(id, "sm")}<span><b>You know something about ${esc(CAST[id].name)} now.</b> ${esc(CAST[id].habit)}</span></li>`));
  E.step.filter(([id, q]) => q > 0).forEach(([id, q]) => { const m = Ms.byId[id]; out.push(`<li>${face(m.who, "sm")}<span><b>${esc(m.title)}</b> ${q} of ${m.need}</span></li>`); });
  const o = X.offer, a = X.picked; if (o) out.push(`<li class="cx-bet">${face(o.who, "lg")}<span><b>${esc(CAST[o.who].name)} offers you a bet</b>${esc(Ms.FLOPS[o.id][0])}: you put in ${usd(o.a)}, and if it comes you win ${usd(o.b)}.<span class="st-actions"><button type="button" class="st-btn glass small" data-bet="1">Take the bet</button><button type="button" class="st-btn glass small" data-bet="0">No, thank you</button></span></span></li>`);
  if (a) { const pc = x => Math.round(x * 100); out.push(`<li class="${a.ok ? "ok" : ""}">${face(a.who, "sm")}<span><b>${a.ok ? "Good choice." : a.yes ? "That price is not good." : "You could have taken it."}</b> It comes ${pc(a.p)} times out of 100. For ${usd(a.a)} against ${usd(a.b)} it would have to come ${pc(Ms.need(a))} times.${a.yes ? " The next hand decides." : ""}</span></li>`); }
  const L = out.filter(Boolean); return L.length ? `<ul class="cx-news">${L.join("")}</ul>` : "";
}
// next to the table
function side(X) {
  const R = run(), r = ROOMS[X.room]; if (!R) return ""; const t = X.T, y = t.seats[me], n = y.stack + (t.over ? 0 : y.all) - y.bought;
  if (X.mode !== "night") return `<section class="st-glass st-panel cx-tonight"><h2>${esc(X.boss ? `You against ${CAST[X.boss].name}` : X.name)} <small>${esc(r.name)}</small></h2>${X.boss ? `<div class="cx-score"><span>${face(YOU)}<b>${X.tab ? X.boss === "vera" ? X.tab[0] : chips(X.tab[0]) : y.stack}</b></span><i>to</i><span><b>${X.tab ? X.boss === "vera" ? X.tab[1] : chips(X.tab[1]) : t.seats[1].stack}</b>${face(X.boss)}</span></div>` : ""}<p class="note explain">${esc(X.boss ? C.DUELS[X.boss].rule : X.mode === "last" ? "Whoever has no chips left is out. The last one with chips wins." : X.mode === "cup" ? `The prizes: ${X.T.prizes.map(p => usd(X.pool * p / 100)).join(", ")}.` : "Nothing of this counts for your season. The money does.")}</p></section>`;
  const W = wishes(X, R), good = X.chair === "best" ? `A good chair.${X.loud > 0 ? ` ${t.seats[5].name} raises the most here and acts right before you, so you see it first.` : ""}` : X.chair === "mistake" ? `${X.loud < 0 ? `${t.seats[1].name} raises the most here and acts right after you, so you never know what is coming.` : "The loud players act after you tonight."} Another chair would have been better.` : "", clean = X.moves ? `${T.score(X)}% like the coach, ${C.CLEAN[X.room]}% is clean` : `From ${C.CLEAN[X.room]}% like the coach on you get the point for clean play`;
  return `<section class="st-glass st-panel cx-tonight"><h2>Tonight <small>${X.hand < C.HANDS ? `${C.HANDS - X.hand + (t.over ? 0 : 1)} hands to go` : "last hand"}</small></h2><div class="cx-score"><span>${face(YOU)}<b class="${n < 0 ? "minus" : "plus"}">${chips(n)}</b></span><i>against</i><span>${veiled(X) ? "<b>?</b>" : `<b class="${foeNet(X) < 0 ? "minus" : "plus"}">${chips(foeNet(X))}</b>`}${faceIn(R, X.foe)}</span></div>${window.Story.side(X)}<p class="note explain">${X.mute ? "The coach is not here tonight." : esc(clean)}${X.special ? `. ${esc(C.SPECIAL[X.special].name)}: ${esc(X.special === "whale" ? `${CAST[X.sub].name} ${C.SPECIAL.whale.line}` : C.SPECIAL[X.special].line)}` : "."}</p>${good && X.hand < 4 ? `<p class="note">${esc(good)}</p>` : ""}
    ${W.length ? `<ul class="cx-todo">${W.map(([m, p]) => `<li>${face(m.who, "sm")}<span><b>${esc(m.title)}${m.need > 1 ? ` <small>${p.q} of ${m.need}</small>` : ""}</b><small>${esc(m.goal)}</small></span></li>`).join("")}</ul>` : ""}</section>`;
}

/* ---------- the report of an evening ---------- */
// the chips of the evening, hand by hand: you, and the one you play against
const wide = () => Math.round(Math.max(300, Math.min(820, (document.documentElement.clientWidth || 800) - 96)));
function curve(X, who) {
  const L = X.line; if (!L || L.length < 3) return ""; const W = wide(), H = 170, n = L.length, all = L.flat().concat(0), hi = Math.max(...all), lo = Math.min(...all), sp = Math.max(20, hi - lo), x = k => 6 + k / n * (W - 96), y = v => 12 + (hi - v) / sp * (H - 24), path = j => "M" + [[0, 0], ...L].map((p, k) => `${x(k).toFixed(1)} ${y(k ? p[j] : 0).toFixed(1)}`).join("L"); let a = y(L[n - 1][0]), b = y(L[n - 1][1]); if (Math.abs(a - b) < 18) { const m = (a + b) / 2, up = a <= b; a = m + (up ? -9 : 9); b = m + (up ? 9 : -9); }
  return card(`<h2>The night, hand by hand <small>chips won or lost</small></h2><div class="cx-curve"><svg viewBox="0 0 ${W} ${H}" style="max-width:${W}px" role="img" aria-label="After ${n} hands you are at ${chips(L[n - 1][0])} and ${esc(who)} at ${chips(L[n - 1][1])}. Your best moment was ${chips(Math.max(...L.map(p => p[0])))}, your worst ${chips(Math.min(...L.map(p => p[0])))}."><line class="zero" x1="6" x2="${W - 90}" y1="${y(0)}" y2="${y(0)}"/><path class="foe" d="${path(1)}"/><path class="you" d="${path(0)}"/><line class="at" y1="4" y2="${H - 4}" x1="0" x2="0" visibility="hidden"/><circle class="foe" cx="${x(n)}" cy="${y(L[n - 1][1])}" r="4.500"/><circle class="you" cx="${x(n)}" cy="${y(L[n - 1][0])}" r="4.500"/><text class="you" x="${x(n) + 12}" y="${a + 4.500}">You ${chips(L[n - 1][0])}</text><text class="foe" x="${x(n) + 12}" y="${b + 4.500}">${esc(who)} ${chips(L[n - 1][1])}</text></svg><p class="cx-curve-at" aria-hidden="true"></p></div>`);
}
function bindCurve(root, X, who) {
  const s = $(".cx-curve svg", root); if (!s) return; const L = X.line, n = L.length, out = $(".cx-curve-at", root), at = $(".at", s), f = e => { const b = s.getBoundingClientRect(), W = s.viewBox.baseVal.width, k = Math.max(1, Math.min(n, Math.round(((e.clientX - b.left) / b.width * W - 6) / (W - 96) * n))), x = 6 + k / n * (W - 96); at.setAttribute("visibility", "visible"); at.setAttribute("x1", x); at.setAttribute("x2", x); out.textContent = `After hand ${k}: you ${chips(L[k - 1][0])}, ${who} ${chips(L[k - 1][1])}`; };
  s.addEventListener("pointermove", f); s.addEventListener("pointerdown", f); s.addEventListener("pointerleave", () => { at.setAttribute("visibility", "hidden"); out.textContent = ""; });
}
const talk = (X, what) => window.Ask.state === "off" || !X.hands.length ? "" : `<button type="button" class="st-btn glass" data-ask="Go through this ${what} with me. What did I do well, what costs me the most, and what should I practice first?">${icon("chat")}Talk it through</button>`;
// hands to look at again, and the subjects of your decisions
function lookBack(X, letter) {
  const bad = T.worst(X.hands).slice(0, 4), rows = T.topicRows(T.tally(X.hands)), weak = rows.find(r => r.n >= 2 && r.share < .85), t = pg().byId;
  return `<div class="cx-two">${card(`<h2>${bad.length ? T.second() : "Hands worth a second look"}</h2>${bad.length ? `<div class="st-rows">${bad.map(({ h, m }) => T.handRow({ ...h, kind: X.kind }, `#hand-${letter}${h.no}`, m)).join("")}</div>` : `<p class="note">${X.moves ? "None. Every decision was the coach's best move." : "You had nothing to decide without help."}</p>`}`)}
    ${card(`<h2>Your decisions by topic <small>matched the coach</small></h2>${rows.length ? `<div class="st-meters">${rows.slice(0, 6).map(r => window.UI.meter(r.name, r.share, Math.round(r.share * 100) + "%")).join("")}</div>` : '<p class="note">No decision was made without help.</p>'}${weak ? `<p class="note">Work on this next: ${lessonLink(weak.lesson, (t[weak.lesson] || {}).title || weak.name)}</p>` : ""}`)}</div>${window.Case.report(X)}${X.T.kind === "cash" ? window.Skill.session(X.sum) : ""}`;
}
function askReport(X, what, rule) {
  const bad = T.worst(X.hands), rows = T.topicRows(T.tally(X.hands)); window.Ask.item = { kind: "session", name: "Your evening", get text() { return `The student is looking at the report of ${what}. ${rule || table.rule(X)} ${plural(X.hands.length, "hand")}, ${X.moves ? `${T.score(X)}% of the decisions match the coach's best move.` : "no decision was made without help."}${rows.length ? `\nBy subject, weakest first: ${rows.slice(0, 6).map(r => `${r.name} ${Math.round(r.share * 100)}% of ${r.n}`).join(", ")}.` : ""}${bad.length ? `\nThe hands with the most expensive doubtful moves:\n\n${bad.slice(0, 3).map(({ h }) => T.told(h.r, h.g)).join("\n\n")}` : "\nNo doubtful move among them."}`; }, ask: ["What costs me the most?", "What did I do well?", "What should I practice first?"] };
}
function report(root, X) {
  if (!root) return; const S = X.rep, R = run() || C.fresh(1), r = ROOMS[S.room], night = S.mode === "night", foe = night ? S.foe : X.boss || "", fn = night ? foeName(X) : foe ? CAST[foe].name : ""; pg().light(r.color, r.color2);
  const live = night && R.sn && R.d === S.d + 1, foeFace = () => foe === NEW ? face(fn, "xl") : face(foe, "xl"), mine = night ? S.res[YOU] : null, his2 = night ? S.res[S.foe] : null, win = night ? S.w > 0 : !!S.win, D = foe && !night ? C.DUELS[foe] : null;
  const h = night ? S.w > 0 ? "The night is yours" : S.w < 0 ? S.early ? "You went home early" : `${fn} wins the night` : "Nobody wins tonight" : S.mode === "duel" ? win ? `You beat ${fn}` : `${fn} wins` : S.mode === "last" ? win ? "You win the last table" : `${nth(S.place || 6)} at the last table` : S.mode === "cup" ? S.place ? win ? `You win: ${X.name}` : `${nth(S.place)} place` : "You gave up" : S.net >= 0 ? "A good evening out" : "It was worth a look";
  const sub = night ? `You ${chips(mine.c)}, ${fn} ${chips(his2.c)}` : S.mode === "duel" ? win ? `${sign(S.net)}${S.door ? `, and the door to ${ROOMS[S.door].to} is open` : ""}` : `${sign(S.net)}` : S.mode === "last" ? win ? `It took you ${plural(R.d - 1, "evening")} from the kitchen to here. ${usd(ROOMS[5].buy * 6)} are yours.` : "Next year there is another last Saturday." : S.mode === "cup" ? S.prize ? `You take ${usd(S.prize)} home` : "No prize this time" : `${sign(S.net)} for you`;
  const pts = night ? `<div class="cx-points"><div><b>${S.w > 0 ? 2 * S.double : S.w ? 0 : S.double}</b><small>${S.w > 0 ? "for the win" : S.w ? "for the match" : "for the draw"}${S.double > 1 ? ", counts double" : ""}</small></div><div><b>${mine.clean ? 1 : 0}</b><small>for clean play</small></div><div><b>${X.moves ? S.score + "%" : "\u2013"}</b><small>like the coach${r.i < 5 ? `, ${C.CLEAN[r.i]}% is clean` : ""}</small></div></div>` : `<div class="cx-points">${X.moves ? `<div><b>${S.score}%</b><small>like the coach</small></div>` : ""}<div><b>${S.hands}</b><small>${noun(S.hands, "hand")}</small></div></div>`;
  // why a night without a clear winner went the way it did
  const why = night && mine.c === his2.c && S.w && !S.early ? mine.gone !== his2.gone ? `You both lost everything. ${S.w > 0 ? "You" : fn} stayed longer, and that decides it.` : `You both ended with the same chips. ${S.w > 0 ? "You" : fn} played better, and that decides it.` : "";
  const lines = [["At the table", S.net], ["The task of the night", S.tale ? S.tale.pay : 0], ["What they asked of you", S.won], ["Side bets", S.side]].filter(([, c], k) => !k || c), sum = lines.reduce((a, x) => a + x[1], 0), was = live ? before(R, S) : null;
  const words = [S.back ? `Your seat was paid by ${S.back === "theo" ? "Theo" : "your friends"}, so half of what you won goes back.` : "", ...S.news].filter(Boolean);
  const got = [...S.did.map(id => { const m = Ms.byId[id]; return `<li class="ok big">${face(m.who, "lg")}<span><b>${esc(m.title)}</b>“${esc(m.done)}”</span></li>`; }), ...S.know.map(id => `<li class="ok">${face(id, "sm")}<span><b>You know something about ${esc(CAST[id].name)} now.</b> ${esc(CAST[id].habit)}</span></li>`), S.reads[1] ? `<li>${icon("eye")}<span><b>You said ${plural(S.reads[1], "time")} what somebody holds,</b> and were right ${plural(S.reads[0], "time")}.</span></li>` : ""].filter(Boolean);
  askReport(X, night ? "a night of the career" : S.mode === "duel" ? "a match of the career" : "an evening of the career");
  root.innerHTML = `<header class="crumbs table-head">${back("career", "Your street")}<h1>${esc(X.name)}</h1></header><div class="cx-report">
    <section class="cx-result ${win ? "won" : ""}"><div class="cx-duo">${foe ? `${face(YOU, "xl")}${foeFace()}` : S.mode === "last" ? Pe.BOSSES.map(id => face(id, "lg")).join("") : ""}</div><span class="st-label">${night ? `Season ${S.sn}, night ${S.k + 1}` : S.mode === "duel" ? esc(D.name) : esc(r.name)}</span><h2>${esc(h)}</h2><p class="cx-lead">${esc(sub)}</p>${pts}${why ? `<p class="note">${esc(why)}</p>` : ""}${D ? quote(win ? D.win : D.lose, foe) : ""}
      <div class="st-actions"><button type="button" class="st-btn primary" data-cx="home">${R.now ? "Go on" : R.ph === "final" && night ? "See how the season ends" : R.ph === "season" ? "To the next night" : "Go on"}</button>${talk(X, "evening")}</div></section>${S.card ? window.Story.found(R, S.card) : ""}${S.tale ? window.Story.after(R, X, S) : ""}
    ${got.length ? card(`<h2>What it brought you</h2><ul class="cx-news">${got.join("")}</ul>`) : ""}
    <div class="cx-two">${live ? table6(R, { was }) : ""}${card(`<h2>Your money <small>${usd(S.money)} now</small></h2><ul class="cx-lines">${lines.map(([t, c]) => `<li><span>${t}</span><b class="${c < 0 ? "minus" : c > 0 ? "plus" : ""}">${sign(c)}</b></li>`).join("")}${lines.length > 1 ? `<li class="sum"><span>Tonight</span><b class="${sum < 0 ? "minus" : "plus"}">${sign(sum)}</b></li>` : ""}</ul>${words.map(t => `<p class="note">${esc(t)}</p>`).join("")}`)}</div>
    ${night ? curve(X, fn) : ""}${lookBack(X, "r")}</div>`;
  bindCurve(root, X, fn); $('[data-cx="home"]', root).onclick = () => pg().go("career"); window.scrollTo(0, 0); const t = $("h1", root); t.tabIndex = -1; t.focus({ preventScroll: true }); say(`${h}. ${sub}.`);
}
// the places before tonight, to show who has moved
function before(R, S) {
  const sn = R.sn; if (!sn || !S.list) return null; const D = S.double, t = JSON.parse(JSON.stringify(sn.t)); S.list.forEach(([a, b, w]) => { t[a][0] -= (w > 0 ? 2 : w ? 0 : 1) * D; t[b][0] -= (w < 0 ? 2 : w ? 0 : 1) * D; if (w > 0) { t[a][1]--; t[b][2]--; } if (w < 0) { t[b][1]--; t[a][2]--; } }); for (const id in S.res) { if (S.res[id].clean) t[id][0]--; t[id][4] -= S.res[id].c; }
  return Object.fromEntries(C.standings({ t }).map(x => [x.id, x.place]));
}

/* ---------- on other pages ---------- */
// the first sentences of a story, as much as fits next to a headline
const opening = t => { const L = t.replace(/\n/g, " ").match(/[^.!?]+[.!?]+[\u201d]?\s*/g) || [t]; let s = ""; for (const x of L) { if (s && s.length + x.length > 170) break; s += x; } return s.trim(); };
// where you are in the career, in one line: for the home page and the Play page
function now() {
  const R = run(); if (!R) return { fresh: true, label: "Your career", title: "It starts in a kitchen", line: "$100, a free chair, and 5 doors that lead up.", go: "Start your career", href: "#career", room: ROOMS[0], who: "joy" };
  const away = window.Journey.now(R); if (away) return away;
  const X = running(R), i = R.sn && R.ph !== "break" ? R.sn.r : Math.min(R.open, 5), r = ROOMS[i], base = { room: r, href: "#career", R, money: usd(C.total(R)), label: phase(R) }; if (X) return { ...base, title: X.mode === "night" ? `You against ${foeName(X)}` : X.name, line: X.mode === "night" ? `Hand ${X.hand} of ${C.HANDS}, you ${chips(X.T.seats[me].stack + (X.T.over ? 0 : X.T.seats[me].all) - X.T.seats[me].bought)}.` : "Everything is as you left it.", go: "Play on", href: "#night", who: X.mode === "night" ? faceOf(R, X.foe) : X.boss || "" };
  if (R.now) { const s = C.scene(R.now); if (s) return { ...base, title: s.ask(R).title, line: `${CAST[s.who].name} has a question for you.`, go: "Go on", who: s.who }; }
  if (R.ph === "season") { if (C.broke(R)) return { ...base, title: "Out of money", line: "Somebody wants to help you.", go: "Go on", who: R.sn.r ? "sam" : "joy" }; const f = C.foe(R.sn), pl = C.place(R.sn), b = C.tonight(R).book; if (b) return { ...base, title: b.t, line: `${r.name}, against ${name(R, f)}. ${R.sn.k ? `You are ${nth(pl)} in the standings.` : "The first night of the season."}`, tale: opening(window.Nights.tell(b.a, R)), go: "To the table", who: faceOf(R, f) }; return { ...base, title: `Tonight: ${name(R, f)}`, line: `${r.name}. ${R.sn.k ? `You are ${nth(pl)} in the standings.` : "The first night of the season."}`, go: "To the table", who: faceOf(R, f) }; }
  if (R.ph === "final") return { ...base, title: R.fin.place === 1 ? "You win the season" : `You come ${nth(R.fin.place)}`, line: R.fin.host ? `${CAST[r.boss].name} wants to play you.` : R.fin.last ? "There is a chair for you at the last table." : "Time for the next one.", go: "Go on", who: r.boss || "joy" };
  return { ...base, title: R.tr ? "You are on the night train" : Tr.waits(R) ? `The night train leaves at ${clock}` : `Season ${R.sc + 1}`, line: R.tr ? `Stop ${Math.min(Tr.LONG, R.tr.k + 1)} of ${Tr.LONG}.` : `${r.name} is open for you.`, go: R.tr ? "Travel on" : "Go on", href: R.tr ? "#night-train" : "#career", who: r.boss || "vera" };
}
const banner = () => { const n = now(); return `<a class="cx-banner" style="--accent:${n.room.color};--accent-2:${n.room.color2}" href="${n.href}">${n.who ? face(n.who, "xl") : ""}<span class="cx-banner-text"><small>${esc(n.fresh ? "Career" : `Career · ${n.label}`)}</small><b>${esc(n.title)}</b><span>${esc(n.line)}</span></span>${n.money ? `<span class="cx-banner-money"><small>Your money</small><b>${n.money}</b></span>` : ""}<span class="st-btn primary">${esc(n.go)}</span></a>`; };

pages.push({ re: /^career$/, tab: "play", run: street });
pages.push({ re: /^night$/, tab: "play", run() { const R = run(), o = next; next = null; const r = ROOMS[o && o.room != null ? o.room : R && R.sn ? R.sn.r : 0]; pg().light(r.color, r.color2); view().innerHTML = pg().room('<div id="table"></div>', "page-room table-room cx-room"); T.open($("#table"), "career", o || undefined); } });
pages.push({ re: new RegExp(`^room-(${ROOMS.map(r => r.id).join("|")})$`), tab: "play", run(m) { room(m[1]); } });
pages.push({ re: /^people$/, tab: "play", run: people });
pages.push({ re: new RegExp(`^person-(${Pe.IDS.join("|")})$`), tab: "play", run(m) { person(m[1]); } });
/* The head of the home page: where your story goes on. more: a second button */
function hero(more) {
  const n = now(), i = n.room; return `<section class="st-hero home-hero cx-hero" style="--accent:${i.color};--accent-2:${i.color2}"><div class="st-hero-art"></div>${n.who ? `<span class="cx-hero-face" aria-hidden="true">${face(n.who)}</span>` : ""}
    <div class="st-hero-copy st-wrap"><div class="inner stack tight"><div class="st-hero-meta"><span class="st-pill">${n.fresh ? "Your story" : esc(n.label)}</span><span>${esc(n.fresh ? "A career in 6 rooms" : i.name)}</span></div><h1>${esc(n.title)}</h1><p class="st-hero-line">${esc(n.tale || n.line)}</p><div class="st-actions"><a class="st-btn primary" href="${n.href}">${icon("play")}${esc(n.go)}</a>${more || ""}</div></div></div></section>`;
}
window.Street = { hero, table, run, keep, running, now, banner, face, faceIn, seating, oval, quote, top, bindTop, readNews, plusNews, lookBack, askReport, card, talk, progress, curve, bindCurve };
})();
