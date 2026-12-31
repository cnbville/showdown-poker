/* The big tournament: 18, 60 or 120 people at many tables, and one of them wins (field.js). Here is the page where you choose one (#big), your table in it (tables.js asks it, like the career and the journey), and its end.
   Each part of a tournament brings a task (rungs.js). What you have won, which tasks you have had and what you have seen of whom is kept in store.js (big), so people are not strangers when you meet them again.
   X: the table. F: the field. part, task: where it stands and what is asked, asked: all the tasks so far [task, done], N: what the last round has changed, until the next hand is dealt, just: what has happened lately, news: what is told before it goes on, by: decisions by part, deep: by the size of your stack [decisions, like the coach] */
(function () {
"use strict";
const { $, $$, esc, icon, plural, noun, say, meter } = window.UI, T = window.Tables, Fi = window.Field, Ru = window.Rungs, St = window.Store, O = window.Oval, Co = window.Coach, Si = window.Sight, pg = () => window.Page, me = 0;
const num = n => Math.round(n).toLocaleString("en-US"), nth = O.nth, list = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1], pts = n => `${num(n)} ${noun(n, "point")}`, COUNT = ["", "One", "Two", "Three", "Four", "Five", "Six"];
const running = () => { const X = T.own("big"); return X && X.F && !X.rep ? X : null; }, home = () => St.s.big, FIELDS = ["n", "v", "r", "b", "c", "sd"];
const known = () => Object.fromEntries(Object.entries(home().met).map(([k, a]) => [k, Object.fromEntries(FIELDS.map((f, j) => [f, a[j]]))])), remember = F => St.bigMet(Object.fromEntries(F.P.filter((p, i) => i && p.met && p.met.n).map(p => [p.id, FIELDS.map(f => p.met[f] || 0)])));
const worth = v => v && v < 9.95 ? v.toFixed(1) : num(v), name = (F, i) => i ? Fi.who(F, i).name : "You", prize = (F, place) => Fi.points(F, place), here = F => F.tables[Fi.mine(F)];

/* ---------- what is asked in each part ---------- */
function give(X) { const F = X.F; X.task = Ru.begin(Ru.draw(X.part, home().had, Math.random, F.left), F.P[0].c); X.asked.push([X.task.id, 0]); X.count++; St.bigTask(X.task.id); }
function enter(X) { const F = X.F, p = Ru.part(F); if (p === X.part) return false; X.part = p; X.parts.push([p, F.h]); X.count = 0; give(X); return true; }
function done(X) { const a = X.task; if (!a || a.ok < 1 || a.paid) return false; a.paid = 1; X.asked[X.asked.length - 1][1] = 1; St.bigTask(a.id, true); return true; }

/* ---------- the tables of the others, in small ---------- */
// every dot is a person, and the bigger it is, the more chips they have
const SPOT = [[24, 27], [7.5, 21.5], [7.5, 8.5], [24, 3], [40.5, 8.5], [40.5, 21.5]];
function map(F) {
  const avg = Fi.average(F), one = (t, k) => `<svg viewBox="0 0 48 30" class="${t.s.includes(0) ? "me" : ""}"><title>Table ${t.no}: ${plural(Fi.sits(t), "person", "people")}</title><rect x="8" y="6" width="32" height="18" rx="9"/><text x="24" y="18.200" text-anchor="middle">${t.no}</text>${t.s.map((i, j) => i < 0 ? "" : `<circle cx="${SPOT[j][0]}" cy="${SPOT[j][1]}" r="${Math.max(1.3, Math.min(4.6, 2.5 * Math.sqrt(F.P[i].c / avg))).toFixed(1)}"${i ? "" : ' class="me"'}/>`).join("")}</svg>`;
  return `<div class="big-map${F.tables.length < 4 ? " few" : ""}" role="img" aria-label="${plural(F.tables.length, "table")}. You sit at table ${here(F) ? here(F).no : 0}.">${F.tables.map(one).join("")}</div>`;
}
// how far it is to the prizes, or what the place is worth that you have for sure
function far(F) { const gap = F.left - Fi.places(F), p = Fi.places(F); return gap > 0 ? `The first ${p} get points. ${gap > 1 ? `${gap} more people have to go` : "One more person has to go"} until then.` : F.left > 1 ? `You have ${pts(prize(F, F.left))} for sure. ${F.left > 2 ? `When one more person goes, it is ${pts(prize(F, F.left - 1))}, and the winner gets ${num(prize(F, 1))}.` : `The winner gets ${num(prize(F, 1))}.`}` : ""; }
const ask = (a, head) => { const x = Ru.BY[a.id]; return `<div class="big-ask${a.ok > 0 ? " got" : a.ok < 0 ? " gone" : ""}"><span class="big-tick" aria-hidden="true">${a.ok > 0 ? icon("check") : ""}</span><div>${head ? `<small class="big-head">${head}</small>` : ""}<b>${esc(x.t)}</b><p>${esc(x.w)}</p></div><span class="st-pill${a.ok > 0 ? " good" : a.ok < 0 ? " miss" : ""}">${Ru.far(a)}</span></div>`; };
const slip = X => { const p = Ru.PART[X.part]; return `<div class="big-news">${X.count > 1 ? "" : `<div class="big-part"><b>${esc(p.name)}</b><p>${esc(p.text)}</p></div>`}${ask(X.task, X.count > 1 ? "The next task, for 10 more points" : "Your task for this part, for 10 points")}</div>`; };

/* ---------- the table ---------- */
let busy = 0, now = null;
// the other tables play while you think, one after the other, so that nothing has to wait when your hand is over
function work(X) { now = X; if (busy || X.N || X.T.over) return; busy = setTimeout(() => { busy = 0; if (now && $("#tb-table") && !now.N && !now.T.over && !Fi.ahead(now.F, 1)) work(now); }, 60); }
const table = {
  back: ["big", "The tournament"],
  begin(o) {
    const old = running(); if (old) remember(old.F); const z = Fi.size(o.size), F = Fi.open(z.id, o.seed || 1 + Math.floor(Math.random() * 2147483000), known());
    const X = { F, T: Fi.table(F, Fi.mine(F)), name: z.name, hand: 0, parts: [], asked: [], just: [], news: [], by: {}, deep: {}, hits: 0 }; enter(X); return X;
  },
  same: X => !!X.F && !!X.F.tables, lost() { pg().go("big"); },
  before(X) {
    const N = X.N; X.hand++; X.news = []; X.line = ""; if (!N) return; X.N = null; X.T = Fi.next(X.F, X.T, N); delete X.next;
    if (N.moved) { X.bl = {}; X.guessed = {}; } else [...N.came, ...N.sent].forEach(j => { if (X.bl) delete X.bl[j]; delete X.guessed[j]; });
  },
  dealt() {}, dice: () => undefined, watch() {},
  ended(X) {
    const t = X.T, F = X.F, sat = here(F).s.slice(), no = here(F).no, was = t.seats[me].from, bb = t.bb, N = Fi.round(F, t), h = Ru.after(F, t, N, X.g), place = F.P[0].place, news = [], line = [];
    // the places are places in the whole tournament, and somebody who is alone at a table has not won it yet
    t.seats.forEach((s, j) => { if (sat[j] >= 0) s.place = F.P[sat[j]].place || 0; }); if (F.left > 1) t.end = false; X.N = N; X.done = place > 0; X.sat = sat;
    const G = X.g.filter(m => !m.h && !m.o), add = (o, k) => { const x = o[k] || (o[k] = [0, 0]); G.forEach(m => { x[0]++; x[1] += m.g === "best" ? 1 : m.g === "ok" ? .5 : 0; }); }; if (G.length) { add(X.by, X.part); add(X.deep, was >= 40 * bb ? "deep" : was >= 15 * bb ? "mid" : "short"); }
    // who has gone, here and at the other tables
    const mine = N.gone.filter(g => g[0] && g[2] === no), away = N.gone.filter(g => g[0] && g[2] !== no), hit = t.result.net[me] > 0; if (hit) X.hits += mine.length;
    if (mine.length) line.push(`${list(mine.map(g => `${name(F, g[0])}`))} ${mine.length > 1 ? "are" : "is"} out, ${list(mine.map(g => nth(g[1])))} of ${F.P.length}.`); if (place > 1) line.push(`You have no chips left. You are ${nth(place)} of ${F.P.length}.`);
    if (away.length) X.just.unshift(`${list(away.map(g => name(F, g[0])))} ${away.length > 1 ? "have" : "has"} gone out at ${new Set(away.map(g => g[2])).size > 1 ? "other tables" : `table ${away[0][2]}`}.`);
    if (!place) {
      if (N.moved) { const n = here(F).s.filter(i => i > 0), sat = n.filter(i => F.P[i].w), old = n.filter(i => !F.P[i].w && F.P[i].met && F.P[i].met.n > 5), who = a => list(a.slice(0, 3).map(i => name(F, i))); news.push(["move", `You move to table ${here(F).no}`, `${N.broke.includes(no) ? `Table ${no} breaks up, because there are enough free chairs at the others.` : "Another table has a chair too many free."} ${sat.length ? sat.length < n.length ? `Of the people there only ${who(sat)} ${sat.length > 1 ? "have" : "has"} sat with you today. What you have shown so far counts for nothing with the others.` : "All of them have sat with you today." : "Nobody there has seen you play today, so what you have shown so far counts for nothing."}${old.length ? ` You know ${who(old)} from an earlier tournament.` : ""}`]); }
      else { if (N.broke.length) X.just.unshift(`${N.broke.length > 1 ? `Tables ${list(N.broke)} have` : `Table ${N.broke[0]} has`} broken up. ${COUNT[F.tables.length] || F.tables.length} ${noun(F.tables.length, "table is", "tables are")} left.`); if (N.came.length) line.push(`${list(N.came.map(j => `${name(F, here(F).s[j])} with ${num(F.P[here(F).s[j]].c)} chips`))} ${N.came.length > 1 ? "sit" : "sits"} down at your table.`); if (N.sent.length) line.push(`${list(N.sent.map(j => name(F, sat[j])))} ${N.sent.length > 1 ? "have" : "has"} to go to another table, where a chair is free.`); }
      if (N.money) news.push(["money", "The prizes begin", `${plural(F.left, "person is", "people are")} left, and everybody gets points now, at least ${num(prize(F, F.left))}.`]);
    }
    X.just = X.just.slice(0, 3); X.line = line.join(" ");
    // the task: this hand counts for it, and when its part is over it is decided
    if (X.task) { Ru.count(X.task, h); const next = place ? "" : Ru.part(F), on = next === X.part; if (!on) Ru.close(X.task, h); const got = done(X); if (got) news.push(["done", "Your task is done", `${Ru.BY[X.task.id].t} That gives you 10 points.`]); if (!on && !place) { enter(X); news.push(["part"]); } else if (got && on && X.count < 2) { give(X); news.push(["part"]); } }
    X.news = news;
  },
  head(X, H) { const t = X.T, F = X.F, bb = t.bb; work(X); return `${H("Blinds ")}${Co.chips(t.sb, bb)}/${Co.chips(bb, bb)}${t.ante ? H(`, ante ${Co.chips(t.ante, bb)}`) : ""} · ${F.left} of ${F.P.length} left${H(` · up in ${plural(t.per - (t.hand - 1) % t.per, "hand")}`)}`; },
  top: X => X.hand === 1 && !X.g.length ? `<p class="big-top"><b>Your first task:</b> ${esc(Ru.BY[X.task.id].t)}</p>` : "",
  news: X => X.news.length ? `<div class="big-told">${X.news.map(([k, b, t]) => k === "part" ? slip(X) : `<div class="big-line ${k}"><b>${esc(b)}</b><p>${esc(t)}</p></div>`).join("")}</div>` : "",
  // what is new comes into sight by itself, once
  bind(X, el) { const z = $(".big-told", el); if (z && X.shown !== X.hand) { X.shown = X.hand; z.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); } }, hints: () => true, hint: () => true, last: X => !X.done ? "Next hand" : X.F.P[0].place > 1 ? "See who wins" : "See the result", ready: () => true, text: X => X.line || "",
  side(X) {
    const F = X.F, place = F.P[0].place, v = place ? prize(F, place) : Fi.value(F), p = Ru.PART[X.part], L = Ru.parts(F.id);
    return `<section class="st-glass st-panel big-now"><h2>The tournament <small>${plural(F.tables.length, "table")}</small></h2><div class="st-tiles three"><div><b>${nth(place || Fi.rank(F))}</b><small>${place ? `of ${F.P.length}` : `by chips, of ${F.left}`}</small></div><div><b>${num(Fi.average(F))}</b><small>chips on average</small></div><div><b>${worth(v)}</b><small>${place ? "points for you" : "points your chips are worth"}</small></div></div>${place ? "" : map(F)}<p class="note">${place ? place > Fi.places(F) ? `The first ${Fi.places(F)} get points.` : "" : far(F)}</p>${X.just.length ? `<ul class="big-just">${X.just.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</section>
    <section class="st-glass st-panel big-todo"><h2>${esc(p.name)} <small>part ${L.indexOf(p) + 1} of ${L.length}</small></h2><p class="note">${esc(p.text)}</p>${ask(X.task, "Your task, for 10 points")}</section>`;
  },
  note: X => `Whoever has no chips left is out. The first ${Fi.places(X.F)} get points. What you have seen of somebody is kept for the next tournament.`, about: () => "",
  guessed(X, ok, i) { const k = here(X.F).s[i]; if (k > 0) X.F.P[k].k = 1; },
  rule(X) { const F = X.F, z = Fi.size(F.id); return `A tournament with ${z.n} people at tables of 6, and everybody starts with ${num(z.stack)} chips. The blinds go up every ${z.per} hands. Nobody gets new chips. When people go out, tables break up and people move. The first ${z.prizes.length} get points: ${z.prizes.map((_, k) => num(prize(F, k + 1))).join(", ")}. Right now ${F.left} people are left, and the student is ${F.P[0].place ? `out, place ${F.P[0].place}` : `in place ${Fi.rank(F)} by chips`}.`; },
  quit: () => "Pause", go(X, b) { b.onclick = () => { location.hash = "big"; }; },
  over(root, X) { end(root, X); }
};

/* ---------- the end ---------- */
// it is over for you: the prize, and what you have seen of people. The others may still have to play
function settle(X) { if (X.got) return; const F = X.F, place = F.P[0].place; X.got = { place, pts: prize(F, place) }; remember(F); St.bigPlace(F.id, place, place <= Fi.places(F), X.got.pts); T.save(); }
let run = 0;
function end(root, X) {
  T.stop(); clearTimeout(run); settle(X); const F = X.F; if (X.rep) return report(root, X);
  if (F.left > 1) {
    root.innerHTML = `<header class="crumbs table-head"><a class="st-btn glass small back" href="#big">${icon("left")}The tournament</a><h1>${esc(X.name)}</h1></header><section class="big-wait"><span class="st-label">The others play on</span><b class="big-count">${F.left}</b><p>people are still in it.</p></section>`; window.scrollTo(0, 0); say("The others play on.");
    const go = () => { if (!root.isConnected || !$(".big-count", root)) return; Fi.finish(F, 40); $(".big-count", root).textContent = F.left; if (F.left > 1) run = setTimeout(go, 30); else end(root, X); }; run = setTimeout(go, 350); return;
  }
  const c = T.score(X), at = Date.now(), won = F.P.map((p, i) => [i, p.place]).filter(x => x[1] <= Fi.places(F)).sort((a, b) => a[1] - b[1]);
  X.rep = { place: X.got.place, pts: X.got.pts, at, was: rank(home().list).mine, top: won.map(([i, p]) => [i ? F.P[i].id : -1, prize(F, p)]) }; St.bigList({ at, z: F.id, p: X.got.place, h: X.hand, c, l: X.rep.top }); T.save(); report(root, X);
}
// the list over the last 10 tournaments: everybody who got a prize in them, with all their points. mine: your place in it, or 0
function rank(L) { const P = {}; L.forEach(t => t.l.forEach(([i, p]) => { P[i] = P[i] || { i, p: 0, n: 0 }; P[i].p += p; P[i].n++; })); const all = Object.values(P).sort((a, b) => b.p - a.p || a.i - b.i), k = all.findIndex(x => x.i < 0); all.forEach((x, j) => { x.k = j && all[j - 1].p === x.p ? all[j - 1].k : j + 1; }); return { all, mine: k < 0 ? 0 : all[k].k }; }
const person = i => i < 0 ? "You" : Fi.CROWD()[i].name;
function ranking(L, most) { const { all } = rank(L); if (!all.length) return ""; const top = all.slice(0, most), k = all.findIndex(x => x.i < 0), row = x => `<li class="${x.i < 0 ? "me" : ""}"><i>${x.k}</i><b>${esc(person(x.i))}</b><small>${plural(x.n, "prize")}</small><span>${num(x.p)}</span></li>`; return `<ol class="big-rank">${top.map(row).join("")}${k >= most ? row(all[k]) : ""}</ol>`; }
/* What your chips were worth, hand by hand. It begins at 10 points, because that is what everybody has for sure at the start if nobody plays better than the others */
let W = 720; const H = 230;
function curve(X) {
  const L = [10, ...X.F.log.map(x => x[2])], n = L.length - 1, top = Math.max(20, ...L) * 1.08, x = k => 8 + k / Math.max(1, n) * (W - 70), y = v => H - 26 - v / top * (H - 50), last = L[n];
  const marks = X.parts.slice(1).map(([p, h], k, a) => { const w = x(k + 1 < a.length ? a[k + 1][1] : n) - x(h); return `<line class="cut" x1="${x(h).toFixed(1)}" x2="${x(h).toFixed(1)}" y1="14" y2="${H - 26}"/>${w > 84 ? `<text x="${(x(h) + 6).toFixed(1)}" y="22">${esc(Ru.PART[p].name)}</text>` : ""}`; }).join("");
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="What your chips were worth in points, hand by hand: 10 at the start, at most ${num(Math.max(...L))}, ${num(last)} at the end."><line class="base" x1="8" x2="${W - 62}" y1="${y(10).toFixed(1)}" y2="${y(10).toFixed(1)}"/>${marks}<path d="${L.map((v, k) => `${k ? "L" : "M"}${x(k).toFixed(1)} ${y(v).toFixed(1)}`).join("")}"/><line class="at" x1="0" x2="0" y1="14" y2="${H - 26}" visibility="hidden"/><circle cx="${x(n).toFixed(1)}" cy="${y(last).toFixed(1)}" r="5"/><text class="end" x="${(x(n) + 11).toFixed(1)}" y="${(y(last) + 6).toFixed(1)}">${worth(last)}</text><text x="8" y="${H - 7}">First hand</text><text x="${W - 62}" y="${H - 7}" text-anchor="end">Hand ${n}</text></svg><p class="note" aria-live="off">The dotted line is 10 points: that is what every chair is worth at the start.</p>`;
}
let shown = null, size = 0; window.addEventListener("resize", () => { if (innerWidth === size || !shown || !shown[0].isConnected) return; size = innerWidth; watch(...shown); });
function watch(root, X) {
  const box = $(".big-curve", root); if (!box) return; shown = [root, X]; size = innerWidth; W = Math.max(280, Math.round(box.clientWidth)); box.innerHTML = curve(X);
  const s = $("svg", box), t = $(".note", box), at = $(".at", s), L = X.F.log, n = L.length; if (!n) return; const was = t.textContent;
  s.onpointermove = e => { const r = s.getBoundingClientRect(), k = Math.max(1, Math.min(n, Math.round(((e.clientX - r.left) / r.width * W - 8) / (W - 70) * n))), l = L[k - 1], x = (8 + k / n * (W - 70)).toFixed(1); at.setAttribute("x1", x); at.setAttribute("x2", x); at.setAttribute("visibility", "visible"); t.textContent = `After hand ${k}: ${num(l[0])} chips, ${num(l[1])} on average, worth ${worth(l[2])} points.`; }; s.onpointerleave = () => { at.setAttribute("visibility", "hidden"); t.textContent = was; };
}
const DEEP = [["deep", "40 big blinds or more"], ["mid", "15 to 40 big blinds"], ["short", "Fewer than 15"]];
function report(root, X) {
  const F = X.F, R = X.rep, pc = T.score(X), bad = T.worst(X.hands), won = R.place === 1, paid = R.place <= Fi.places(F), L = home().list, now = rank(L).mine, z = Fi.size(F.id), share = x => meterOf(x[1] / x[0]), meterOf = v => `${Math.round(v * 100)}%`, got = X.asked.filter(a => a[1]).length;
  const bars = (o, all) => all.filter(([k]) => o[k] && o[k][0]).map(([k, b]) => meter(b, o[k][1] / o[k][0], share(o[k]))).join(""), parts = bars(X.by, Ru.PARTS.map(p => [p.id, p.name])), deep = bars(X.deep, DEEP), title = won ? "You win the tournament" : paid ? `${nth(R.place)} of ${F.P.length}, and a prize` : `${nth(R.place)} of ${F.P.length}`;
  window.Ask.item = { kind: "session", name: "Your tournament", get text() { return `The student is looking at the end of a tournament. ${table.rule(X)} The student went out in place ${R.place} and got ${pts(R.pts)}. ${X.moves ? `${pc}% of ${plural(X.moves, "decision")} match the best move.` : ""} By part of the tournament: ${Ru.PARTS.filter(p => X.by[p.id]).map(p => `${p.name} ${share(X.by[p.id])}`).join(", ")}. By stack: ${DEEP.filter(([k]) => X.deep[k]).map(([k, b]) => `${b} ${share(X.deep[k])}`).join(", ")}.${bad.length ? `\nThe hands with the most expensive doubtful moves:\n\n${bad.slice(0, 3).map(({ h }) => T.told(h.r, h.g)).join("\n\n")}` : ""}`; }, ask: ["What costs me the most?", "How do I play close to the prizes?", "What should I practice first?"] };
  root.innerHTML = `<header class="crumbs table-head"><a class="st-btn glass small back" href="#big">${icon("left")}The tournament</a><h1>${esc(X.name)}</h1></header>
    <section class="st-moment inline ${won ? "won" : "report-top"}"><div class="st-reveal"><span class="st-kicker">${won ? `1st of ${F.P.length}` : `After ${plural(X.hand, "hand")}`}</span>${won ? "<h2>You win the tournament</h2>" : `<span class="st-outline net">${nth(R.place)}</span>`}<span class="st-reveal-sub">${won ? `${pts(R.pts)}, and all the ${num(Fi.total(F))} chips are yours` : `of ${F.P.length} people${paid ? `, and ${pts(R.pts)} for it` : `. The first ${Fi.places(F)} got points`}`}</span><div class="st-verdict"><b>${X.moves ? pc + "%" : "\u2013"}</b><span>${X.moves ? `is your score for ${plural(X.moves, "decision")} without a hint. ${X.hits ? `You have sent ${plural(X.hits, "person", "people")} home. ` : ""}${R.top[0][0] >= 0 ? `The winner is ${esc(person(R.top[0][0]))}.` : ""}` : "is your score, because no decision was made without help."}</span></div><div class="st-actions"><button type="button" class="st-btn primary" data-big="${z.id}">Once more</button><a class="st-btn glass" href="#big">All tournaments</a>${window.Ask.state === "off" ? "" : `<button type="button" class="st-btn glass" data-ask="Go through this tournament with me. What did I do well, what costs me the most, and what should I practice first?">${icon("chat")}Talk it through</button>`}</div></div></section>
    <div class="big-end"><section class="st-glass st-panel big-worth"><h2>What your chips were worth <small>in points, hand by hand</small></h2><div class="big-curve"></div></section>
    <div class="big-col"><section class="st-glass st-panel"><h2>What was asked <small>${got} of ${X.asked.length} done, ${pts(10 * got)}</small></h2><ul class="big-asked">${X.asked.map(([id, ok], k) => `<li class="${ok ? "got" : ""}"><span class="big-tick" aria-hidden="true">${ok ? icon("check") : ""}</span><div><small>${esc(Ru.PART[Ru.BY[id].part].name)}</small><b>${esc(Ru.BY[id].t)}</b></div></li>`).join("")}</ul></section>
    ${parts ? `<section class="st-glass st-panel"><h2>Your decisions <small>how many are the coach's</small></h2><div class="st-meters">${parts}</div>${deep ? `<h3 class="big-sub">With how many chips</h3><div class="st-meters">${deep}</div>` : ""}</section>` : ""}</div><div class="big-col">
    <section class="st-glass st-panel"><h2>${bad.length ? T.second() : "Hands worth a second look"}</h2>${bad.length ? `<div class="st-rows">${bad.map(({ h, m }) => T.handRow(h, `#hand-b${h.no}`, m)).join("")}</div>` : `<p class="note">None. In ${plural(X.hands.length, "hand")} there is nothing that the coach would have done another way.</p>`}</section></div><div class="big-col last">
    <section class="st-glass st-panel"><h2>The prizes <small>points</small></h2><ol class="big-rank two">${R.top.map(([i, p], k) => `<li class="${i < 0 ? "me" : ""}"><i>${k + 1}</i><b>${esc(person(i))}</b><span>${num(p)}</span></li>`).join("")}</ol></section>
    <section class="st-glass st-panel"><h2>The list <small>${L.length > 1 ? `your last ${L.length} tournaments` : "after your first tournament"}</small></h2><p class="note">${now ? `You are ${nth(now)} in it${R.was && R.was !== now ? `, and before this tournament you were ${nth(R.was)}` : ""}.` : "You are not in it yet. Every prize gets you in."}</p>${ranking(L, 8)}</section></div></div>`;
  $("[data-big]", root).onclick = e => { T.open(root, "big", { size: e.currentTarget.dataset.big }); window.scrollTo(0, 0); }; watch(root, X); window.scrollTo(0, 0); const h = $("h1", root); h.tabIndex = -1; h.focus({ preventScroll: true });
}

/* ---------- the page ---------- */
const HANDS = { small: "50", middle: "65", large: "75" };
function page() {
  const { view, plain, light } = pg(), S = home(), X = running(), F = X && X.F; light("#1f4a7a", "#8a6a12");
  const card = z => {
    const n = S.n[z.id] || [0, 0, 0, 0], mine = X && F.id === z.id, tables = Math.ceil(z.n / 6), most = z.prizes[0], what = p => Math.round(z.n * p / 10);
    return `<section class="st-glass st-panel big-size${mine ? " here" : ""}"><header><h2>${z.name}</h2>${n[2] ? `<span class="st-pill good">${plural(n[2], "win")}</span>` : n[3] ? `<span class="st-pill">Best: ${nth(n[3])}</span>` : ""}</header><div class="big-halls" aria-hidden="true">${"<i></i>".repeat(tables)}</div><div class="st-tiles three"><div><b>${z.n}</b><small>people</small></div><div><b>${num(z.stack)}</b><small>chips each</small></div><div><b>${z.per}</b><small>hands, then the blinds go up</small></div></div>
      <div class="big-prizes" role="img" aria-label="${plural(z.prizes.length, "prize")}: ${z.prizes.map(what).join(", ")} points.">${z.prizes.map((p, k) => `<span style="--h:${Math.max(6, Math.round(p / most * 100))}"><b>${!k || k === z.prizes.length - 1 || z.prizes.length < 4 ? what(p) : ""}</b><i></i></span>`).join("")}</div><p class="note">${LINE[z.id]} The first ${z.prizes.length} get points, ${num(what(most))} for the winner.</p><div class="st-actions"><button type="button" class="st-btn ${mine || !X ? "primary" : "glass"}" data-big="${z.id}">${mine ? "Play on" : X ? "Start this one" : "Sit down"}</button>${n[0] ? `<small>Played ${plural(n[0], "time")}, ${n[1] ? plural(n[1], "prize") : "no prize yet"}</small>` : ""}</div></section>`;
  };
  const had = p => p.list.filter(x => (S.had[x.id] || [])[1]).length, all = Ru.ALL.length, sum = Ru.PARTS.reduce((a, p) => a + had(p), 0), people = Object.entries(S.met).filter(x => x[1][0] > 3).sort((a, b) => b[1][0] - a[1][0]), L = S.list, mine = rank(L).mine;
  view.innerHTML = plain(`<header class="crumbs"><a class="st-btn glass small back" href="#play">${icon("left")}Play</a></header><header class="page-head"><h1>The big tournament</h1><p>Many tables, and one winner. Everybody starts with the same chips, and nobody gets new ones. When people go out, tables break up, and whoever sat there gets a chair somewhere else.</p><p>Nobody here is only a number: with every hand of yours, one hand is played at each of the other tables.</p></header>
    ${X ? `<a class="daily play-top" href="#big-table"><span class="cr-text"><b>Your tournament is still running</b><small>${X.done ? `You are out, ${nth(F.P[0].place)} of ${F.P.length}. See who wins it.` : `Hand ${X.hand}. ${F.left} of ${F.P.length} people are left, and you are ${nth(Fi.rank(F))} by chips. Starting another one ends it.`}</small></span>${window.UI.fan(["Ad", "Kc"])}<span class="st-btn primary">Play on</span></a>` : ""}
    ${Fi.SIZES.map(card).join("")}
    <section class="st-glass st-panel big-six"><h2>Its 6 parts <small>${sum} of ${all} tasks done</small></h2><p class="note">Every part of a tournament needs another way to play. When one begins you get a task for it, and no task comes twice before you have had all of that part. With three tables the prizes begin at the last table, so there is no fourth part.</p><ol>${Ru.PARTS.map((p, k) => `<li><i>${k + 1}</i><div><b>${esc(p.name)}</b><p>${esc(p.text.split(". ").slice(0, 2).join(". ").replace(/\.?$/, "."))}</p></div><span>${had(p)}<small>of ${p.list.length}</small></span></li>`).join("")}</ol></section>
    <section class="st-glass st-panel big-table"><h2>The list <small>${L.length > 1 ? `your last ${L.length} tournaments` : L.length ? "after your first tournament" : "nobody is in it yet"}</small></h2>${L.length ? `<p class="note">All the points from ${L.length > 9 ? "your last 10 tournaments" : "the tournaments so far, at most the last 10"}. ${mine ? `You are ${nth(mine)}.` : "You are not in it yet. Every prize gets you in."}</p>${ranking(L, 10)}` : '<p class="note">After your first tournament everybody who got points stands here, and you do, too, if you were one of them. It counts the last 10 tournaments.</p>'}</section>
    <section class="st-glass st-panel big-people"><h2>People you know <small>${people.length} of ${Fi.CROWD().length}</small></h2>${people.length ? `<p class="note">What you have seen of somebody is still there when you meet them again.</p>${Si.rows(people.slice(0, 10).map(([i, a]) => ({ b: person(+i), s: `${plural(a[0], "hand")} together, raises ${Math.round(a[2] / a[0] * 100)}%`, v: `${Math.round(a[1] / a[0] * 100)}%` })))}<p class="note">The big number: how many of those hands they have played.</p>` : `<p class="note">The same ${Fi.CROWD().length} people play all of these tournaments. After a few hands at one table you begin to know somebody, and that stays.</p>`}</section>
    ${L.length ? `<section class="st-glass st-panel big-past"><h2>Your last tournaments <small>points</small></h2><ul class="big-rank tall">${L.slice().reverse().map(t => `<li><i>${nth(t.p)}</i><div><b>${Fi.size(t.z).name}</b><small>${plural(t.h, "hand")}, ${t.c}% like the coach</small></div><span>${num((t.l.find(x => x[0] < 0) || [0, 0])[1])}</span></li>`).join("")}</ul></section>` : ""}`, "big-page");
  $$("[data-big]", view).forEach(b => b.onclick = () => { if (!(X && F.id === b.dataset.big)) T.start("big", { size: b.dataset.big }); location.hash = "big-table"; });
}
const LINE = { small: "Short enough for one evening. Most people here play their own cards and call a lot.", middle: "A real evening. All kinds of people, and some of them work out what you can hold.", large: "The long way. Many of them know what they are doing, and the first prize is far away." };
// the card on the Play page
const G = () => { const S = home().n, w = Object.values(S).reduce((a, x) => a + x[2], 0), n = Object.values(S).reduce((a, x) => a + x[0], 0), X = running(); return X && !X.done ? `${X.F.left} of ${X.F.P.length} left` : w ? plural(w, "win") : n ? `Played ${plural(n, "time")}` : "New"; };

(window.PAGES = window.PAGES || []).push({ re: /^big$/, tab: "play", run: page }, { re: /^big-table$/, tab: "play", run() { const X = T.own("big"); if (!X || !X.F) return pg().go("big"); const { view, room, light } = pg(); light("#1f4a7a", "#8a6a12"); view.innerHTML = room('<div id="table"></div>', "page-room table-room"); T.open($("#table"), "big"); } });
window.Big = { table, state: G, rank };
})();
