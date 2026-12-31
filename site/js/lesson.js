/* Turns course data into lesson pages: content blocks, decision spots and the end-of-lesson check. */
(function () {
"use strict";
const P = window.Poker, { $, $$, esc, md, num, cards, hand, felt, gradePill, icon, nameAnswers, toQuestion, toReasons } = window.UI;
// the best hand; b.game names another game ("omaha", "short"), otherwise it is Hold'em
const bestIn = (game, own, board) => game ? window.Others[game](own, board) : P.best([...own, ...board]);

// a hand's name opens the list of the ten hands. Other games rank their hands in other ways, so there it is only a name
const named = (b, html, five) => b.game ? html : window.Ranks.named(html, five);
function handBlock(b) {
  const x = bestIn(b.game, b.hero, b.board);
  return felt({ board: b.board, slots: b.board.length, hero: b.hero, hl: x.cards, made: `You have ${/^a /.test(P.said(x.name)) ? "a " : ""}${named(b, `<b>${esc(x.name.toLowerCase())}</b>`, x.cards)}` });
}
function showdownBlock(b) {
  const res = b.players.map(p => bestIn(b.game, p.cards, b.board)), top = res.reduce((a, x) => P.cmp(x.score, a) > 0 ? x.score : a, res[0].score), r = { res, winners: res.map((x, i) => P.cmp(x.score, top) ? -1 : i).filter(i => i >= 0) }, split = r.winners.length > 1, hl = r.res[r.winners[0]].cards;
  return `<div class="show"><div class="rowlab"><span class="st-label">Shared cards</span>${hand(b.board, { hl })}</div><div class="players">${b.players.map((p, i) => { const w = r.winners.includes(i); return `<div class="player ${w ? "win" : ""}"><span class="st-label">${esc(p.name)}</span>${hand(p.cards, { hl: r.res[i].cards })}<span class="made">${named(b, `<b>${esc(r.res[i].name)}</b>`, r.res[i].cards)}</span><span class="st-pill ${w ? "good" : ""}">${w ? (split ? "Splits the pot" : "Wins") : "Loses"}</span></div>`; }).join("")}</div></div>`;
}
const cap = c => c ? `<p class="note">${md(c)}</p>` : "";
const TONE = { tip: ["good", "Tip"], warn: ["gold", "Common mistake"], rule: ["", "Remember"], example: ["", "Example"] };

// each block returns markup; interactive ones are filled in by mountBlocks
function block(b, i) {
  switch (b.t) {
    case "lead": return `<p class="lead">${md(b.text)}</p>`;
    case "p": return `<p class="body">${md(b.text)}</p>`;
    case "h": return `<h2 class="sub">${md(b.text)}</h2>`;
    case "list": return `<ul class="body">${b.items.map(x => `<li>${md(x)}</li>`).join("")}</ul>`;
    case "steps": return `<ol class="numbered">${b.items.map((x, k) => `<li><span class="st-outline" aria-hidden="true">${k + 1}</span><div><h3>${md(x.title)}</h3><p>${md(x.text)}</p></div></li>`).join("")}</ol>`;
    case "callout": return `<div class="st-glass callout"><span class="st-pill ${TONE[b.tone][0]}">${TONE[b.tone][1]}</span><h3>${md(b.title)}</h3><p>${md(b.text)}</p></div>`;
    case "cards": { const x = b.name && b.cards.length > 5 && b.cards.length < 8 ? P.best(b.cards).cards : null; return `<figure class="cardrow">${b.label ? `<span class="st-label">${esc(b.label)}</span>` : ""}${hand(b.cards, { hl: x, cls: b.cards.length > 7 ? "many" : "" })}${b.name ? `<b>${esc(b.name)}</b>` : ""}${cap(b.caption)}</figure>`; }
    case "hand": return `<figure>${handBlock(b)}${cap(b.caption)}</figure>`;
    case "showdown": return `<figure class="st-glass st-panel">${showdownBlock(b)}${cap(b.caption)}</figure>`;
    case "formula": return `<div class="st-glass formula"><span class="st-label">${md(b.name)}</span><p class="expr">${md(b.expr)}</p><ol>${b.lines.map(x => `<li>${md(x)}</li>`).join("")}</ol></div>`;
    case "table": { // sentences side by side need more room than a phone has: there each row becomes a few lines with their headings (school.css), so it says by itself that it is a table
      const long = b.head.map((_, k) => Math.max(...b.rows.map(r => r[k].length))), wordy = long.length > 2 && long.reduce((a, n) => a + n) > 98, is = r => wordy ? ` role="${r}"` : "";
      return `<figure><div class="st-table${wordy ? " wordy" : ""}"><table${is("table")}><thead${is("rowgroup")}><tr${is("row")}>${b.head.map(x => `<th${is("columnheader")}>${md(x)}</th>`).join("")}</tr></thead><tbody${is("rowgroup")}>${b.rows.map(r => `<tr${is("row")}>${r.map((x, k) => `<td${is("cell")}${wordy ? ` data-h="${esc(b.head[k].replace(/\*\*/g, ""))}"` : ""}>${md(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${cap(b.caption)}</figure>`; }
    case "terms": return `<dl class="terms">${b.items.map(x => `<div><dt>${esc(x.term)}</dt><dd>${md(x.def)}</dd></div>`).join("")}</dl>`;
    case "quiz": case "spot": case "widget": return `<section class="mount" data-b="${i}"></section>`;
  }
  return "";
}
// On a wide window a passage lies beside what it talks about (its cards, its table, its question), like the two pages of a book. On a small one these boxes do nothing (wide.css).
// Several pictures fill both halves: "over", with the passage on top, when their number is even, "flow", with the passage as the first of them, when it is odd. Only 2 beside a long passage share one half
const WORDS = ["lead", "p", "h", "list", "steps", "callout"], LONG = 700;
function spreads(blocks) {
  const S = []; let last = "";
  blocks.forEach((b, i) => {
    const words = WORDS.includes(b.t), more = b.t === "cards" && last === "cards"; last = b.t;
    if (!S.length || words && S[S.length - 1].art.length) S.push({ text: [], art: [] });
    const s = S[S.length - 1], html = block(b, i);
    if (words) s.text.push(html); else if (more) s.art[s.art.length - 1].push(html); /* rows of cards stay together */ else s.art.push([html]);
  });
  return S.map(({ text, art }) => {
    const n = art.length, long = text.join("").replace(/<[^>]+>/g, "").length > LONG;
    const how = !n ? " only-text" : !text.length ? " only-art" : n === 1 || n === 2 && long ? "" : n % 2 ? " flow" : " over";
    return `<div class="spread${how}">${text.length ? `<div class="sp-text">${text.join("")}</div>` : ""}${n ? `<div class="sp-art">${art.map(u => u.length > 1 ? `<div class="sp-cards">${u.join("")}</div>` : u[0]).join("")}</div>` : ""}</div>`;
  }).join("");
}
// Words that the glossary knows open their meaning when tapped: bold ones always, others the first time a lesson uses them.
// Words with an everyday meaning ("your turn", "set a limit") only count when they are bold.
const EVERYDAY = new Set("aggressive balanced banker baseline bet blank board call check chips commit cowboys deal dealer deck dominated draw dry entry exploit favorite fold hand initiative isolate ladies level loose nut open out passive position push raise rank set stack steal street suit tell tight turn wet".split(" "));
let known = null, finder = null;
function glossary() {
  if (known) return known; known = new Map();
  (window.School.glossary || []).forEach(g => { const t = g.term.toLowerCase(); [t, t.replace(/\s*\(.*?\)/, ""), ...(t.match(/\((.+?)\)/) || []).slice(1), ...(g.also || [])].forEach(k => { if (k && !known.has(k)) known.set(k, g); }); });
  return known;
}
const lookUp = s => { const G = glossary(); s = s.toLowerCase().trim().replace(/[.,:;!?]+$/, ""); return [s, s.replace(/s$/, ""), s.replace(/es$/, ""), s.replace(/ies$/, "y")].map(k => G.get(k)).find(Boolean); };
function link(text, g, soft) {
  const x = document.createElement("button"); x.type = "button"; x.className = soft ? "gl soft" : "gl"; x.textContent = text;
  x.onclick = () => { window.UI.meaning(x, g); if (x.closest("#w-band")) window.Watch.hold(); }; return x; // a hand that is being told waits meanwhile
}
// A line may end right before and right after a button. So what touches such a word stays with it: the number in "100bb", the bracket in "(BB)", a full stop.
// At the edge of bold print the neighbor stands outside of it
function tie(x) {
  const near = way => { for (let n = x; ;) { const s = n[way]; if (s ? s.data !== "" : !n.parentElement.matches("b, strong")) return s && s.nodeType === 3 ? s : null; n = s || n.parentElement; } };
  const p = near("previousSibling"), t = near("nextSibling"), head = p && /\S+$/.exec(p.data), tail = t && /^(?:'s\b|[^\s\w])+/.exec(t.data); if (!head && !tail) return;
  const w = document.createElement("span"); w.className = "nw"; x.replaceWith(w); if (head) { p.data = p.data.slice(0, head.index); w.append(head[0]); } w.append(x); if (tail) { t.data = t.data.slice(tail[0].length); w.append(tail[0]); }
}
// links the first use of each known word in these passages; "seen" holds the words that need no link any more. In "100bb" the unit is a word of its own
function softLinks(parts, seen, left, skip) {
  if (!finder) finder = new RegExp("(^|[^\\w-]|\\d(?=bb))(" + [...glossary().keys()].filter(k => !EVERYDAY.has(k)).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")(e?s)?(?![\\w-])", "i");
  for (const part of parts) {
    const walk = document.createTreeWalker(part, NodeFilter.SHOW_TEXT), nodes = []; while (walk.nextNode()) if (!walk.currentNode.parentElement.closest("button, a, label, summary, select, textarea")) nodes.push(walk.currentNode);
    for (let node of nodes) for (let from = 0; left && node;) {
      const m = finder.exec(node.data.slice(from)); if (!m) break;
      const at = from + m.index + m[1].length, text = m[2] + (m[3] || ""), g = lookUp(text), short = g && /^[A-Z]{2,4}$/.test(g.term) && !/\d/.test(m[1]);
      from = at + text.length;
      if (!g || seen.has(g) || (short && !text.startsWith(g.term)) || skip(g)) continue;
      seen.add(g); left--; const rest = node.splitText(at); node = rest.splitText(text.length); const x = link(text, g, true); rest.replaceWith(x); tie(x); from = 0;
    }
  }
}
// seats, blinds and the ten hands need no link any more once their lesson is done
const learned = g => (g.tag === "basics" || g.tag === "hands") && (!g.lesson || window.Page.knows(g.lesson));
function linkWords(root, blocks, basics) {
  // no links for words that this very lesson explains
  const seen = new Set(blocks.filter(b => b.t === "terms").flatMap(b => b.items.map(x => lookUp(x.term))).filter(Boolean)); if (blocks.some(b => b.id === "ten-hands")) window.School.glossary.forEach(g => { if (g.tag === "hands") seen.add(g); });
  $$(".lead b, .body b, .numbered p b, .callout p b, .note b", root).forEach(b => {
    if (b.closest(".mount, .show")) return; const g = lookUp(b.textContent); if (!g || seen.has(g)) return; seen.add(g);
    const x = link(b.textContent, g); b.replaceWith(x); tie(x);
  });
  // "a buy-in range" in a first course is not the poker word
  softLinks($$(".lead, p.body, ul.body li, .numbered p, .callout p, figure > .note", root).filter(x => !x.closest(".mount, .show")), seen, basics ? 9 : 7, basics ? g => g.term === "Range" : learned);
}
// The same for everything that a page says to explain something: answers, the coach, stories, captions. Pages write those at any time, so this
// follows the page. Somebody who is still in the first course gets more words, and those of that course as well
const SAYS = ".feedback p, .verdict p, .story, .seatline, .drill > .q, .widget .note, .w-cap, .st-now-who p, .st-verdict span, .log b, .log-head strong, .explain", said = new WeakMap(), page = $("#view");
const isNew = () => !window.Page.C[0].lessons.every(l => window.Page.knows(l.id));
function explain() {
  const parts = $$(SAYS, page).filter(p => said.get(p) !== p.textContent); if (!parts.length || !window.Page) return; const fresh = isNew(), by = new Map();
  parts.forEach(p => { said.set(p, p.textContent); const g = p.closest(".w-cap, .seatline, .feedback, .verdict, .log, section") || p; by.set(g, [...(by.get(g) || []), p]); });
  // the heading of a round is the word itself. There even "turn" is the poker word
  parts.filter(p => p.matches(".log-head strong") && !$(".gl", p)).forEach(p => { const w = lookUp(p.textContent); if (!w || !fresh && learned(w)) return; const x = link(p.textContent, w, true); p.replaceChildren(x); tie(x); });
  by.forEach((list, g) => { const on = $$(".gl", g); softLinks(list, new Set(on.map(x => lookUp(x.textContent))), Math.max(0, (fresh ? 6 : 3) - on.length), fresh ? () => false : learned); });
}
new MutationObserver(explain).observe(page, { childList: true, subtree: true });
function mountBlocks(root, blocks, basics) {
  linkWords(root, blocks, basics);
  $$(".mount", root).forEach(el => { const b = blocks[+el.dataset.b]; if (b.t === "widget") window.Widgets.mount(el, b.id, b); else if (b.t === "quiz") quiz(el, b); else spot(el, b); });
}

/* ---------- one question ---------- */
// short answers stand side by side, sentences one under the other
const kind = L => L.every(x => x.replace(/\*\*/g, "").length < 19) ? ["", "", "two", "trio"][L.length] || "" : "list";
const quizArt = q => q.board ? felt({ board: q.board, slots: q.board.length, hero: q.cards }) : q.cards ? hand(q.cards) : "";
function quiz(el, q, opts) {
  opts = opts || {};
  el.classList.add("st-glass", "st-panel");
  el.innerHTML = `${opts.head || '<h2>Quick question</h2>'}${quizArt(q)}<p class="q">${md(q.q)}</p><div class="opts ${kind(q.options)}">${q.options.map((o, i) => `<button type="button" class="st-btn glass" data-i="${i}"><span>${md(o)}</span></button>`).join("")}</div><div class="after" aria-live="polite"></div>`; nameAnswers(el);
  $$("[data-i]", el).forEach(b => b.onclick = () => {
    const i = +b.dataset.i, ok = i === q.answer;
    $$("[data-i]", el).forEach(x => { x.disabled = true; x.classList.add(+x.dataset.i === q.answer ? "right" : x === b ? "wrong" : "rest"); });
    $(".after", el).innerHTML = `<div class="feedback"><p><b>${ok ? "Right." : "Not quite."}</b> ${md(q.why)}</p></div>${opts.next ? `<div class="st-actions"><button type="button" class="st-btn primary" data-next>${opts.nextLabel || "Next"}</button></div>` : ""}`;
    if (opts.done) opts.done(ok);
    if (opts.next) { const n = $("[data-next]", el); n.onclick = opts.next; n.focus({ preventScroll: true }); } toReasons(el);
  });
}

/* ---------- a decision with graded answers ---------- */
const SEATLINE = s => `You: ${P.POSNAME[s.pos]}${s.vs ? ` · Main opponent: ${P.POSNAME[s.vs]}` : ""} · Stacks of ${num(s.stack)}bb · ${s.format === "cash" ? "Cash game" : "Tournament"}`;
const STREET = { preflop: "Before the flop", flop: "Flop", turn: "Turn", river: "River" };
function spot(el, s, opts) {
  opts = opts || {};
  el.classList.add("st-glass", "st-panel");
  el.innerHTML = `${opts.head || `<h2>Your decision <small>${STREET[s.street]}</small></h2>`}
    <div class="spot-top"><h3>${md(s.title)}</h3><p class="seatline">${opts.head ? STREET[s.street] + " · " : ""}${SEATLINE(s)}</p></div>
    ${felt({ board: s.street === "preflop" ? null : s.board, slots: 5, hero: s.hero, pot: `Pot ${num(s.pot)}bb${s.toCall ? ` · ${num(s.toCall)}bb to call` : ""}` })}
    <p class="q story">${md(s.story)}</p>
    <div class="opts${s.options.length === 3 ? " trio" : ""}">${s.options.map((o, i) => `<button type="button" class="st-btn glass" data-i="${i}">${md(o.label)}</button>`).join("")}</div><div class="after" aria-live="polite"></div>`; nameAnswers(el);
  $$("[data-i]", el).forEach(b => b.onclick = () => {
    const i = +b.dataset.i, g = s.options[i].grade, order = s.options.map((o, k) => k).sort((x, y) => (y === i) - (x === i));
    $$("[data-i]", el).forEach(x => { x.disabled = true; const gg = s.options[+x.dataset.i].grade; x.classList.add(gg === "best" ? "right" : x === b ? (gg === "ok" ? "fine" : "wrong") : "rest"); });
    $(".after", el).innerHTML = `<div class="feedback verdicts">${order.map(k => `<div class="${k === i ? "yours" : ""}">${gradePill(s.options[k].grade)}<p><b>${md(s.options[k].label)}${k === i ? " (your choice)" : ""}.</b> ${md(s.options[k].why)}</p></div>`).join("")}</div>${opts.next ? `<div class="st-actions"><button type="button" class="st-btn primary" data-next>${opts.nextLabel || "Next"}</button></div>` : ""}`;
    window.Store.spot(s.id, g); if (g === "mistake") window.Store.missed("spot:" + s.id);
    if (opts.done) opts.done(g);
    if (opts.next) { const n = $("[data-next]", el); n.onclick = opts.next; n.focus({ preventScroll: true }); } toReasons(el);
  });
}

/* ---------- end-of-lesson check ---------- */
function check(el, lesson, onDone) {
  const Q = lesson.check; let i = 0, right = 0; const marks = [], missed = [];
  const dots = () => `<span class="marks" aria-hidden="true">${Q.map((_, k) => `<i class="${k < marks.length ? (marks[k] ? "y" : "n") : k === i ? "on" : ""}"></i>`).join("")}</span>`;
  const show = () => quiz(el, Q[i], { head: `<h2>Lesson check <small>Question ${i + 1} of ${Q.length}</small></h2>${dots()}`, nextLabel: i + 1 < Q.length ? "Next question" : "See my result", done: ok => { marks.push(ok); if (ok) right++; else { missed.push(`Question ${i + 1}: ${Q[i].q}`); window.Store.missed(lesson.id + ":" + i); } const m = $(".marks", el); if (m) m.outerHTML = dots(); }, next: () => { i++; if (i < Q.length) { show(); const f = $("[data-i]", el); if (f) f.focus({ preventScroll: true }); toQuestion(el.parentNode); } else onDone(Math.round(right / Q.length * 100), right, Q.length, missed); } });
  show();
}
window.Lesson = { block, spreads, mountBlocks, quiz, spot, check, isNew, STREET };
})();
