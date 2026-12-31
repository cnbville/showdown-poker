/* Difficult hands: the page with the eleven situations of Hold'em and the seven of Omaha and what they cost you so far, and the search for the next hand, which goes on in small steps while you play.
   The situations are in hard.js, the table is the one of tables.js. */
(function () {
"use strict";
const { $, esc, noun, plural, fan } = window.UI, St = window.Store, H = window.Hard, T = window.Tables;
const pages = window.PAGES = window.PAGES || [], pg = () => window.Page;

const MIX = { mix: H.LIST, omix: H.OMAHA };
/* ---------- the next hand ---------- */
// sit: a situation, "mix", or "omix" for the mix with 4 cards. One hand is looked for at a time. As long as nobody waits for it, only now and then a few milliseconds, so that the table stays smooth
let job = null, timer = 0;
function step() {
  const j = job; if (!j || j.T) return; const end = performance.now() + (j.done ? 16 : 6); let x; do x = j.run.next(); while (!x.done && performance.now() < end);
  if (!x.done) { timer = setTimeout(step, j.done ? 0 : 20); return; } j.T = x.value; if (j.done) give();
}
function give() { const j = job; job = null; j.done({ id: j.id, T: j.T }); }
function ahead(sit, was) { if (job && job.sit === sit) return; clearTimeout(timer); const id = MIX[sit] ? H.pick(St.s.hard, was, null, MIX[sit]) : sit; job = { sit, id, run: H.find(id), T: null, done: null }; timer = setTimeout(step, 700); }
// was: the situation that was just played, done: gets the hand, late: called when it is not there yet. After it the search goes on with the next one
function take(sit, was, done, late) {
  ahead(sit, was); job.done = x => { done(x); ahead(sit, x.id); }; if (job.T) return give(); if (late) late(); clearTimeout(timer); timer = setTimeout(step, 30);
}
function stop() { clearTimeout(timer); job = null; }

/* ---------- the page ---------- */
const last = d => d.r.reduce((a, b) => a + b, 0) / Math.max(1, d.r.length), few = 10, big = x => T.bigs(x), short = x => x < .05 ? "0" : String(Math.round(x * 10) / 10);
// beside each situation: what you give away per decision, and what somebody gives away who knows only the basics. s.basics is measured (tools/test-hard.js)
function row(s, k, worst) {
  const d = St.s.hard[s.id], n = d ? d.n : 0, now = n ? last(d) : 0, part = now / s.basics, pill = s.id === worst ? '<span class="st-pill gold">Costs you the most</span>' : n < few || part >= .5 ? "" : `<span class="st-pill good">${part < .2 ? "Strong" : "Solid"}</span>`;
  const more = n > 25 ? `${plural(n, "decision")}. Over all of them ${short(d.c / n)} each, lately ${short(now)}.` : n ? `${plural(n, "decision")} so far.` : "", num = (v, t) => `<span><b>${v}</b><i>${t}</i></span>`;
  return `<li><span class="cc-n" aria-hidden="true">${k + 1}</span><span class="cc-text"><b>${esc(s.name)}</b><small>${esc(s.line)}</small>${more ? `<small class="cc-format">${esc(more)}</small>` : ""}${pill}</span>
    <span class="hd-nums" aria-hidden="true">${num(n ? short(now) : "\u2013", "you")}${num(short(s.basics), "basics only")}</span><span class="sr">${n ? `You give away about ${big(now)} per decision. ` : ""}Somebody with only the basics gives away about ${big(s.basics)}.</span><a class="st-btn glass" href="#hard-${s.id}" aria-label="Practice: ${esc(s.name)}">Practice</a></li>`;
}
// one of the two games: how many decisions so far, what they cost, the situation that costs the most, the way into the mix and the list
function part(L, mix, title, line, art) {
  const D = St.s.hard, n = L.reduce((a, s) => a + (D[s.id] ? D[s.id].n : 0), 0), c = L.reduce((a, s) => a + (D[s.id] ? D[s.id].c : 0), 0), cost = L.filter(s => D[s.id] && D[s.id].n >= 5).sort((a, b) => last(D[b.id]) - last(D[a.id]))[0], worst = cost && last(D[cost.id]) >= .5 ? cost.id : "";
  return { mix: `<a class="daily play-top" href="#hard-${mix}"><span class="cr-text"><b>${title}</b><small>${n ? `${plural(n, "decision")} so far, about ${big(c / n)} given away each. ` : line}What costs you the most comes up more often.</small></span>${fan(art)}<span class="st-btn primary">${n ? "Go on" : "Start"}</span></a>`, list: `<ol class="cc-stops hd-list">${L.map((s, k) => row(s, k, worst)).join("")}</ol>` };
}
function page() {
  const { view, plain, light, tableChips, before } = pg(), x = T.hard, two = part(H.LIST, "mix", "A mix of all eleven", "", ["Qs", "Qd"]), four = part(H.OMAHA, "omix", "The same with 4 cards", "A mix of seven situations at the Omaha table. ", ["Js", "Td"]); light("#1e4d7a", "#7a1f5c");
  const dear = x && Array.isArray(x.hands) ? x.hands.filter(h => h.r && Array.isArray(h.g)).flatMap(h => h.g.filter(m => m.c >= .5).map(m => ({ h, m }))).sort((a, b) => b.m.c - a.m.c).filter((y, i, a) => a.findIndex(z => z.h === y.h) === i).slice(0, 5) : [];
  view.innerHTML = plain(`${tableChips("hard")}<header class="page-head"><h1>Difficult hands</h1><p>Eleven situations that cost even good players the most chips. You sit down in the middle of a hand, some of the others work out what you can hold, and every decision gets a price.</p></header>${before("post-planning-streets")}
    ${two.mix}
    <section class="st-glass st-panel"><h2>The situations <small>big blinds given away per decision</small></h2>${two.list}</section>
    ${four.mix}
    <section class="st-glass st-panel"><h2>At the Omaha table <small>big blinds given away per decision</small></h2>${before("og-omaha")}${four.list}</section>
    <div class="pair"><section class="st-glass st-panel"><h2>What a price means</h2><p>The coach counts what every move is worth against all the hands the others can hold. The price of your move is how much less it is worth than the best one.</p><p>One big blind per decision sounds like little. After 100 decisions it is 100 big blinds, and with that many people usually sit down.</p><p class="note explain">Basics only: good starting hands, a bet with a good hand, a fold with the rest, and never a bluff. A program played that way through ${H.PLAYED} of these hands, and through ${H.PLAYED4} at the Omaha table. The pots are bigger there, and so are the prices.</p></section>
    <section class="st-glass st-panel"><h2>Hands worth a second look</h2>${dear.length ? `<div class="st-rows">${dear.map(({ h, m }) => T.handRow({ ...h, kind: "hard" }, `#hand-h${h.no}`, m)).join("")}</div>` : '<p class="note">Your most expensive decisions show up here, and you can go through each hand again.</p>'}</section></div>`);
  if (!x || x.sit !== "mix") ahead("mix", "");
}
pages.push({ re: /^hard$/, tab: "play", run: page });
pages.push({ re: /^hard-([a-z]+)$/, tab: "play", run(m) {
  const { view, room, light, go } = pg(), s = H.spot(m[1]); if (!s && !MIX[m[1]]) return go("hard"); light(s ? s.color : "#1e4d7a", "#7a1f5c"); view.innerHTML = room('<div id="table"></div>', "page-room table-room"); T.open($("#table"), "hard", { sit: m[1] });
} });
// the way in from the Play page
const card = () => { const D = St.s.hard, n = [...H.LIST, ...H.OMAHA].reduce((a, s) => a + (D[s.id] ? D[s.id].n : 0), 0); return `<a class="courserow wide hd-card" href="#hard"><span class="cr-text"><b>Difficult hands</b><small>Eleven situations that cost the most chips, against players who work out what you can hold, and seven at the Omaha table. Every decision gets a price.${n ? ` ${plural(n, "decision")} so far.` : ""}</small></span>${fan(["Qs", "Qd"])}<span class="st-btn glass">${n ? "Go on" : "Practice"}</span></a>`; };
window.Trainer = { take, ahead, stop, card };
})();
