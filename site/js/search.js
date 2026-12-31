/* Search: lessons, words, drills, told hands and pages of the school, found while you type. */
(function () {
"use strict";
const { $, $$, esc, icon, say } = window.UI, pages = window.PAGES = window.PAGES || [], pg = () => window.Page;
// pages that are neither a lesson nor a drill: [address, name, what is there, other words for it]
const PLACES = [
  ["settings", "Settings", "Sound and how loud each part of it is, the deck, the speed, the coach, and the keys", "options preferences volume loudness louder softer mute quiet voices music beats sounds place four colors deck suits blue green speed fast slow animation movement motion keys keyboard shortcuts hidden cards playing styles coach off"],
  ["sol", "Your coach", "What your coach has told you between the hands, what the two of you have agreed on, and how much you want to hear", "sol mentor person teacher memories stories questions talk agreement today dealer old chip one game against the coach silent quiet"],
  ["file", "Your file", "What your decisions give away, sorted into habits, and your own hands to play again", "player file habits leaks mistakes statistics stats history months progress improve weakness work on next review losing"],
  ["hard", "Difficult hands", "Eleven situations that cost the most chips, and seven with 4 cards. Every decision gets a price", "trainer practice hard spots omaha 4 cards big draw second best wrap second barrel blind against blind raised on the river expected value ev thinker river bluff check-raise 3-bet multiway what a mistake costs"],
  ["schemes", "The book of schemes", `${window.Schemes.IDS.length} plans that people at the table follow, how to notice them and how to beat them`, "tricks trap squeeze steal bluff float check-raise overbet tells collusion strategy moves opponents exploit slow play tilt"],
  ["envelopes", "The envelope", "24 evenings with a secret plan: win with it before the others find out what it is", "wanda kitchen thursday tin tea plan own scheme bluff steal check-raise squeeze guess seals story riddle guests"],
  ["floor", "Floor!", "One night as the person who settles every argument at a tournament: 36 calls about chips, cards and rules", "tournament director floor person rules ruling referee dealer mistakes string bet misdeal side pot odd chip dead button clock new year story mystery cheat jacket decide"],
  ["sketchbook", "The Sketchbook", "36 evenings in a café under the railway: find out when people do something with their hands, and use it", "tells read people physical tell hands gestures body language live reads bluff nervous shaking chips flowers draw charcoal sebald story riddle mirror"],
  ["handshake", "The Handshake", "24 last tables where people bargain about the prize money: know what your chips are worth, and see through their tricks", "icm deal chop final table prize money bargain negotiate negotiation share split tournament anchor bluff worth equity bubble swap percent winter loni pencil story"],
  ["week", "The last week", "One long case: how a casino was lost at its own poker table, in 7 nights and 28 tapes", "detective case mystery investigate wanda esplanade casino cheating cameras loudspeaker story riddle lake raoul gustav"],
  ["tapes", "Wanda's tapes", "60 recorded evenings, each with a letter: find out who is up to what, and then sit down there yourself", "detective case investigate mystery watch recorded hands letter video read opponents scheme puzzle"],
  ["career", "Career", "Your story: 6 rooms, 21 people who remember you, and a door that opens when you come first", "story season standings league missions levels money kitchen bar club casino big game last table boss host match"], ["night-train", "The night train", "6 stops with other rules at every one, and things that help you on the way", "trip run stops goals suitcase conductor roguelike"], ["torn-deck", "The torn deck", "52 cards that somebody gave away 23 years ago, and the ones you have found", "story cards collection nights read again numbers"], ["people", "People", "Who sits at the tables of your career, and what you know about them", "characters faces habits missions opponents"], ["climb", "The climb", "A year as a poker player, from the kitchen table to the big game", "simulation months bankroll moving up"], ["faceup", "Face up", "A plan for all the hands that you could have on the last card, and how much somebody who reads it can take from you", "solver gto balance balanced range equilibrium unexploitable exploit optimal theory how often to bluff bluffs bluff catcher frequency mixed strategy river last card value bet share indifferent"], ["replies", "After a raise", "What to do after a raise, after an all-in and with few chips: a chart for every seat, 6 kinds of people and 100 down to 4 big blinds", "chart range call re-raise 3-bet three-bet defend big blind push fold shove short stack all-in calling"], ["my-charts", "Your charts", "The 200 close hands of the opening charts, and which ones you know", "ranges preflop progress weak starting hands"], ["sprint", "60-second sprint", "Raise or fold, as many hands as you can in one minute", "speed clock fast"],
  ["deck", "52 goals", "One for every card of a deck: lessons, tables, charts and odds", "achievements badges your deck awards"], ["play", "All tables", "Five tables to win, tournaments, the weekly challenge and a table with friends", "start cash game mystery tonight theme"], ["circuit", "Tournaments", "12 of them from the pub to the grand final, and a new special every day. All of them are open", "tournament levels ladder harder sit and go special daily season rival vera"], ["big", "The big tournament", "18, 60 or 120 people at many tables, and one of them wins. Tables break up, people move, and every part of it has a task for you", "many tables field prizes final last table bubble multi mtt ranking list"], ["clock", "Tournament clock", "Blinds, breaks, chips and prizes for your own tournament", "timer host levels payout home game"],
  ["plan", "This week", "A few tasks that fit the days you have", "weekly plan goals schedule"], ["notebook", "Notebook", "Hands and notes that you kept", "saved"], ["nights", "Game nights", "What you won and lost on real evenings", "log diary results money"], ["class", "Class", "Hands from your friends, the weekly challenge and the live table", "vote share"], ["watch", "Told hands", "Whole hands, told by a voice", "stories listen"],
  ["library-hands", "Hand rankings", "From high card to royal flush, with the chance of each one", "order best ranks list what beats what"], ["library-charts", "Opening charts", "Which hands to raise from which seat", "ranges preflop table"], ["library-odds", "Odds", "Draws, the price of a call and common all-ins on one page", "probability chance percent"], ["library-glossary", "Glossary", "Every poker word in the school", "terms meaning"],
  ["library-tools", "Who is ahead?", "Two hands and a board: how often does each one win?", "equity calculator"], ["library-tools", "Pot odds calculator", "The price of a call, and how often you need to win", "tool percent"], ["library-tools", "Expected value", "What a decision is worth on average", "ev calculator tool"], ["library-tools", "Bluff calculator", "How often a bluff has to work, for any bet size", "maths tool"], ["library-tools", "Stack-to-pot ratio", "How committed you are", "spr calculator tool"], ["library-tools", "What each stack is worth", "Chips against prize money in a tournament", "icm calculator tool"], ["library-tools", "How much to set aside", "Buy-ins for cash games and tournaments", "bankroll calculator tool"],
  ["choice", "Dealer's choice", "Rule cards for eleven games, and a button that picks one", "omaha pineapple short deck bomb pot draw stud razz badugi triple draw mixed games rules home night"],
  ["daily", "Today's five", "Five questions a day on what you have learned", "daily quiz"], ["placement", "Find my starting point", "For anyone who has played before", "test level"], ["you", "You", "Certificates, skills, your name and your progress code", "profile settings backup"]
];
const TRY = ["Pot odds", "Side pot", "Bluff", "Big blind", "Tells", "Flush draw", "Aces", "Bankroll"], KINDS = ["Words", "Lessons", "Practice", "Told hands"];

/* ---------- what can be found ---------- */
// what a lesson says, in the order of the page. The parts that only steer the drawing are left out
const QUIET = new Set(["t", "id", "lesson", "tone", "act", "grade", "about", "hero", "board", "villain", "pos", "seat", "hand", "cards", "target", "street", "format", "difficulty", "answer", "fixed"]);
const texts = x => typeof x === "string" ? [x.replace(/\*\*/g, "")] : Array.isArray(x) ? x.flatMap(texts) : x && typeof x === "object" ? Object.keys(x).filter(k => !QUIET.has(k)).flatMap(k => texts(x[k])) : [];
const low = s => s.toLowerCase().replace(/\u2019/g, "'"), entry = (kind, title, sub, go, more, parts) => ({ kind, title, sub, go, t: low(title), h: low(`${sub} ${more || ""}`), parts: parts || [], b: low((parts || []).join("\n")) });
let index = null, last = "", timer = 0; const full = new Set(); // full: the groups that show all they have
function build() {
  const S = window.School, G = window.Tables.GAMES;
  return [...S.glossary.map(g => entry("Words", g.term, g.def.replace(/\*\*/g, ""), "")), ...pg().LESSONS.map(l => entry("Lessons", l.title, `Course ${l.course.n}, lesson ${l.n}`, "lesson-" + l.id, [l.summary, ...l.goals].join(" "), [l.summary, ...texts(l.blocks)])),
    ...Object.keys(G).filter(k => k !== "climb" && k !== "hard").map(k => entry("Practice", k === "own" ? "Check a hand" : G[k].title, G[k].sub, k === "live" ? k : k === "own" ? "check" : "table-" + k, k === "own" ? "review grade my own real game enter type in home night coach" : "table play hands")), ...window.Drills.LIST.map(d => entry("Practice", d.title, d.sub, "drill-" + d.id, "drill")), ...PLACES.map(([go, name, sub, more]) => entry("Practice", name, sub, go, more)), ...S.watch.map(w => entry("Told hands", w.title, w.line, "watch-" + w.id, "story"))];
}
// "betting" finds "bet" as well. Numbers and very short words count only as whole words
const stem = x => x.length < 5 ? x : x.replace(/([^aeiou])\1ing$/, "$1").replace(/(ing|ies|es|s|ed)$/, ""), short = x => x.length < 3 || /^\d/.test(x), safe = x => x.replace(/[^a-z0-9]/g, "\\$&");
// where a word begins in a text, or -1. "ace" is not in "place"
const seek = x => { const re = new RegExp(`(^|[^a-z0-9])${safe(x)}${short(x) ? "(?![a-z0-9])" : ""}`); return s => { const m = re.exec(s); return m ? m.index + m[1].length : -1; }; };
function find(q) {
  if (!index) index = build(); const whole = low(q).trim(), w = [...new Set(whole.split(/[\s,?!]+/).filter(Boolean).map(stem))].slice(0, 6), has = w.map(seek);
  const score = e => { let n = e.t === whole ? 30 : e.t.startsWith(whole) ? 12 : e.t.includes(whole) ? 6 : 0; for (const f of has) { const p = f(e.t) >= 0 ? 8 : f(e.h) >= 0 ? 3 : f(e.b) >= 0 ? 1 : 0; if (!p) return 0; n += p; } return n; };
  return { w, has, list: w.length ? index.map(e => [score(e), e]).filter(x => x[0]).sort((a, b) => b[0] - a[0]) : [] };
}

/* ---------- the page ---------- */
// a text with the words that were looked for marked
function glow(s, w) {
  const L = w.filter(x => x !== "a").map(x => safe(x) + (short(x) ? "(?![a-z0-9])" : "")); if (!L.length) return esc(s); let out = "", at = 0;
  for (const m of s.matchAll(new RegExp(`(^|[^a-z0-9])(${L.join("|")})`, "gi"))) { const i = m.index + m[1].length; out += `${esc(s.slice(at, i))}<mark>${esc(m[2])}</mark>`; at = i + m[2].length; } return out + esc(s.slice(at));
}
// the passage of a lesson that has the most of these words, cut to a line or two
function passage(e, w, has) {
  let best = e.parts[0] || "", top = 0; for (const p of e.parts) { const l = low(p), n = has.filter(f => f(l) >= 0).length; if (n > top) { top = n; best = p; } } if (best.length < 160) return best;
  const l = low(best), hits = has.map(f => f(l)).filter(i => i >= 0), at = Math.max(0, (hits.length ? Math.min(...hits) : 0) - 50), from = at && at < best.length - 60 ? best.indexOf(" ", at) + 1 : 0, cut = best.slice(from, from + 150); return `${from ? "\u2026" : ""}${from + 150 < best.length ? cut.replace(/\s\S*$/, "\u2026") : cut}`;
}
const row = (e, w, has) => { const inner = `<b>${glow(e.title, w)}</b><small>${e.kind === "Lessons" ? `<i>${esc(e.sub)}.</i> ${glow(passage(e, w, has), w)}` : glow(e.sub, w)}</small>`; return e.go ? `<a class="find" href="#${e.go}">${inner}${icon("right")}</a>` : `<div class="find">${inner}</div>`; };
function draw() {
  const box = $("#find-list"), q = last.trim(); if (!box) return; clearTimeout(timer);
  if (!q) { box.innerHTML = `<div class="st-chips wrap" role="group" aria-label="Examples">${TRY.map(t => `<button type="button" data-try="${t}">${t}</button>`).join("")}</div>`; $$("[data-try]", box).forEach(b => b.onclick = () => { const i = $("#find"); i.value = last = b.dataset.try; i.focus(); draw(); }); return; }
  const { w, has, list } = find(q), groups = KINDS.map(k => [k, list.filter(x => x[1].kind === k)]).filter(g => g[1].length).sort((a, b) => b[1][0][0] - a[1][0][0]);
  box.innerHTML = groups.map(([k, L]) => { const n = full.has(k) ? L.length : k === "Words" ? 3 : 6; return `<section class="stack tight"><h2 class="sub">${k}</h2><div>${L.slice(0, n).map(x => row(x[1], w, has)).join("")}</div>${L.length > n ? `<div class="st-actions"><button type="button" class="st-btn glass small" data-full="${k}">Show all ${L.length}</button></div>` : ""}</section>`; }).join("") || '<p class="note">Nothing in the school matches that. Try a single word, such as "bluff" or "kicker".</p>';
  $$("[data-full]", box).forEach(b => b.onclick = () => { full.add(b.dataset.full); draw(); }); timer = setTimeout(() => say(`${list.length} results`), 700);
}
function page() {
  const { view, plain, light } = pg(); light("#3f4b63", "#0e6b45");
  view.innerHTML = plain(`<header class="page-head"><h1>Search</h1></header><label class="search" for="find"><span class="st-label">Find anything in the school</span><input type="search" id="find" placeholder="Pot odds, side pot, aces" autocomplete="off" enterkeyhint="search"></label><div id="find-list" class="stack loose"></div>`);
  const i = $("#find"); i.value = last; i.oninput = () => { last = i.value; full.clear(); draw(); }; i.onkeydown = e => { const a = $("a.find"); if (e.key === "Enter" && a) a.click(); }; draw(); setTimeout(() => { if (i.isConnected) { i.focus({ preventScroll: true }); i.select(); } }, 30);
}
// "/" or Cmd K opens the search from everywhere, and the arrow keys go through the results
document.addEventListener("keydown", e => {
  if (!e.key || $("dialog[open]")) return; const t = e.target, typing = /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName), i = $("#find");
  if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey || e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); if (i) i.focus(); else location.hash = "search"; return; }
  if (!i || e.key !== "ArrowDown" && e.key !== "ArrowUp") return; const L = [i, ...$$("a.find")], k = L.indexOf(t), x = k < 0 ? null : L[k + (e.key === "ArrowDown" ? 1 : -1)]; if (x) { e.preventDefault(); x.focus(); }
});
pages.push({ re: /^search$/, tab: "search", run: page });
window.Search = { find, PLACES };
})();
