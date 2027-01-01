/* Shared drawing helpers: text, playing cards, icons, toast. */
(function () {
"use strict";
const P = window.Poker;
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => [...(el || document).querySelectorAll(s)];
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// card codes in a text become cards: 8h 6h 3c is shown as 8\u2665 6\u2665 3\u2663. "As" and "4s" on their own stay words (a pair of 4s), unless the text is nothing else, or they stand in brackets: [4s] is always a card
const CODES = /(^|[^\w+&#-])((?:10|[2-9TJQKA])[shdc](?: (?:10|[2-9TJQKA])[shdc])*)(?![\w+])/g;
const coded = (s, f) => String(s).replace(/\[((?:10|[2-9TJQKA])[shdc])\]/g, (m, c) => f(c.replace("10", "T"))).replace(CODES, (m, pre, run) => /^(?:As|\d+s)$/.test(run) && m !== s ? m : pre + run.split(" ").map(c => f(c.replace("10", "T"))).join(" "));
// course text supports card codes and **bold**, and nothing else. Cards that are written like 7-2 or 9-8-7 stay in one line. For .hy see more.css
const RUNS = /(^|[^\w-])((?:10|[2-9TJQKA])(?:-(?:10|[2-9TJQKA]))+)(?![\w-])/g;
// a sum like 12 − 4 = 8 goes to the next line only in front of its result
const sums = s => s.replace(/ ([−×÷/+]) (?=[\d.($])/g, "\u00a0$1\u00a0").replace(/ = (?=[\d.($])/g, " =\u00a0");
const md = s => sums(coded(esc(s), c => `<span class="cd ${tint(c)}">${P.label(c)}</span>`)).replace(RUNS, '$1<span class="nw hy">$2</span>').replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const pct = (x, d) => (x * 100).toFixed(d == null ? 0 : d) + "%";
const num = x => String(Math.round(x * 100) / 100);
const capital = s => s.charAt(0).toUpperCase() + s.slice(1);
const noun = (n, one, many) => Math.abs(n) === 1 ? one : many || one + "s", plural = (n, one, many) => `${n} ${noun(n, one, many)}`; // noun: where the number is written in another way, such as +1

/* ---------- playing cards ---------- */
/* The Mercury deck: number and suit at the head of a card, the same upside down at its foot, and the emblem between them, which cards.css draws. It has two colors, or four for whoever wants to tell
   the suits apart at a glance: then diamonds are blue and clubs are green. tint: the classes of a card or a suit, the colors stand in cards.css */
const DECK = "showdown-deck", tint = c => ({ h: "red", d: "red dia", c: "clu" })[c.slice(-1)] || "", colors = () => document.documentElement.dataset.deck;
// the parts of the cards come before the first card does, so that it is complete from its first moment on
window.addEventListener("load", () => setTimeout(() => { for (const f of ["emblems-s", "emblems-m", "back-s", "back-m"]) new Image().src = `cards/${f}.webp`; if (document.fonts) document.fonts.load('20px "Mercury Deck"').catch(() => {}); }, 300));
function setDeck(n) { document.documentElement.dataset.deck = n === "4" ? "4" : "2"; try { localStorage.setItem(DECK, colors()); } catch (e) {} }
try { document.documentElement.dataset.deck = localStorage.getItem(DECK) === "4" ? "4" : "2"; } catch (e) {}
function card(c, cls, tag) {
  cls = cls || "";
  if (c === "back") return `<span class="pc back ${cls}" role="img" aria-label="Face-down card"></span>`;
  if (!c) return `<span class="pc slot ${cls}" aria-hidden="true"></span>`;
  const s = c[1], lab = c[0] === "T" ? "10" : c[0], red = tint(c);
  const index = `<b>${lab}</b><i>${P.SYM[s]}</i>`, inner = `<span class="pc-i">${index}</span><span class="pc-c">${index}</span>`;
  if (tag) return `<button type="button" class="pc ${red} ${cls}" data-card="${c}" aria-label="${P.cardName(c)}">${inner}</button>`;
  return `<span class="pc ${red} ${cls}" role="img" aria-label="${P.cardName(c)}">${inner}</span>`;
}
// opts: size, hl (cards that play; the rest dim), fresh (Set of cards that deal in)
function cards(list, opts) {
  opts = opts || {};
  return list.map(c => {
    let cls = opts.size || "";
    if (opts.hl && c && c !== "back") cls += opts.hl.includes(c) ? " hl" : " dim";
    if (opts.fresh && (opts.fresh === true || opts.fresh.has(c))) cls += " deal";
    return card(c, cls);
  }).join("");
}
function slots(list, n, opts) { const a = list.slice(); while (a.length < n) a.push(null); return cards(a, opts); }
const hand = (list, opts) => `<div class="hand ${opts && opts.cls || ""}">${cards(list, opts)}</div>`;
// a held fan of cards, used as artwork
function fan(list, cls) {
  const m = (list.length - 1) / 2;
  return `<span class="fan ${cls || ""}" style="--n:${list.length}" aria-hidden="true">${list.map((c, i) => `<span class="fan-c" style="--k:${i - m}">${card(c)}</span>`).join("")}</span>`;
}
// the felt table: villain cards, board, pot and your cards
function felt(o) {
  const hl = o.hl || null;
  return `<div class="felt ${o.cls || ""}">
    ${o.villain ? `<span class="who">${esc(o.villainName || "Opponent")}</span><div class="hand">${cards(o.villain, { hl: o.villainHl || null, fresh: o.fresh })}</div>` : ""}
    ${o.board ? `<div class="hand">${slots(o.board, o.slots || Math.max(3, o.board.length), { hl, fresh: o.fresh })}</div>` : ""}
    ${o.pot != null ? `<span class="pot"><span class="chip"></span>${o.pot}</span>` : ""}
    ${o.hero ? `<div class="hand">${cards(o.hero, { hl, fresh: o.fresh, size: "lg" })}</div><span class="who">${esc(o.heroName || "Your cards")}</span>` : ""}
    ${o.made ? `<span class="made">${o.made}</span>` : ""}
  </div>`;
}

/* ---------- icons ---------- */
const PATH = {
  play: '<path fill="currentColor" d="M8 5v14l11-7z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
  left: '<path d="M15 5l-7 7 7 7"/>', right: '<path d="M9 5l7 7-7 7"/>', up: '<path d="M5 15l7-7 7 7"/>',
  home: '<path fill="currentColor" stroke="none" d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
  book: '<path fill="currentColor" stroke="none" d="M4 4.5A1.5 1.5 0 0 1 5.5 3H11v17H5.5A1.5 1.5 0 0 1 4 18.5zM13 3h5.5A1.5 1.5 0 0 1 20 4.5v14a1.5 1.5 0 0 1-1.5 1.5H13z"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".6" fill="currentColor"/>',
  chart: '<path fill="currentColor" stroke="none" d="M4 4h7v7H4zm9 0h7v7h-7zM4 13h7v7H4zm9 0h7v7h-7z"/>',
  person: '<path fill="currentColor" stroke="none" d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm-8.5 9c.6-4.3 4-7 8.5-7s7.900 2.700 8.500 7z"/>',
  flame: '<path fill="currentColor" stroke="none" d="M12.500 2c.6 3.600 5.500 5.700 5.500 11.300A6.200 6.200 0 0 1 12 20a6.200 6.200 0 0 1-6-6.500c0-2.800 1.600-4.300 2.600-6 .5 1.300 1 2 1.900 2.500C10.300 7 11 4.300 12.500 2z"/>',
  pause: '<path fill="currentColor" stroke="none" d="M7 5h4v14H7zm6 0h4v14h-4z"/>', first: '<path d="M18 5l-7 7 7 7M7 5v14"/>',
  chat: '<path fill="currentColor" stroke="none" d="M5 4h14a2.500 2.500 0 0 1 2.500 2.500v8A2.500 2.500 0 0 1 19 17h-7l-5 4v-4H5a2.500 2.500 0 0 1-2.500-2.500v-8A2.500 2.500 0 0 1 5 4z"/>',
  cards: '<path fill="currentColor" stroke="none" d="M4.200 6.300l7-2a1.500 1.500 0 0 1 1.800 1l3.300 11.500a1.500 1.500 0 0 1-1 1.800l-7 2a1.500 1.500 0 0 1-1.900-1L3.200 8.200a1.500 1.500 0 0 1 1-1.900zM15 4.500h3.500A1.500 1.500 0 0 1 20 6v11a1.500 1.500 0 0 1-1.500 1.500h-.6L15 8z"/>',
  people: '<path fill="currentColor" stroke="none" d="M8.500 11.500a3.700 3.700 0 1 0 0-7.400 3.700 3.700 0 0 0 0 7.400zm7.500 0a3.200 3.200 0 1 0-1.400-6.100 5.300 5.300 0 0 1-.5 5.500c.6.400 1.200.6 1.900.6zM1.500 20c.4-3.700 3.300-6.300 7-6.300s6.600 2.600 7 6.300zm15.700 0h5.300c-.4-3.300-2.900-5.700-6.300-5.800-.4 0-.8 0-1.100.1 1.200 1.400 2 3.400 2.100 5.700z"/>',
  sound: '<path fill="currentColor" stroke="none" d="M4 9.500h3.500L12 5.500v13l-4.500-4H4z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/>', mute: '<path fill="currentColor" stroke="none" d="M4 9.500h3.500L12 5.500v13l-4.500-4H4z"/><path d="M16 9.500l5 5m0-5l-5 5"/>',
  send: '<path fill="currentColor" stroke="none" d="M3.500 20.500l18-8.500-18-8.500 2 7 8 1.500-8 1.500z"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M6 12h12"/>', trash: '<path d="M5 7h14M10 7V4.500h4V7m-7.500 0l1 12.500h9l1-12.500"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  eye: '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>', shut: '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/><path d="M4.500 4l15 16"/>'
};
const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATH[n] || ""}</svg>`;

/* ---------- toast ---------- */
let toastTimer = 0;
function toast(msg) {
  const el = $("#toast"); el.innerHTML = `<span class="st-toast"></span>`; el.firstChild.textContent = msg;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.innerHTML = ""; }, 2600);
}
// a message that can wait for the one on the screen
const toastLater = msg => { if ($("#toast").firstChild) setTimeout(() => toastLater(msg), 500); else toast(msg); };
/* ---------- for screen readers ---------- */
// spoken after a part of the page was redrawn; card signs become words
const say = text => { const el = $("#say"); el.textContent = ""; setTimeout(() => { el.textContent = coded(text, c => P.cardName(c)).replace(/\*\*/g, "").replace(/(10|[2-9JQKA])([\u2660\u2665\u2666\u2663])\uFE0E?/g, (m, r, s) => P.cardName((r === "10" ? "T" : r) + "shdc"["\u2660\u2665\u2666\u2663".indexOf(s)])); }, 80); };
// the answers are a group named after the cards and the question, so both are read on the way in. A question with a picture can stand beside it
let partId = 0;
const nameAnswers = el => { const o = $(".opts", el); el.classList.add("qa"); el.classList.toggle("pic", !!$(":scope > :is(.art:not(:empty),.felt,.hand)", el)); o.setAttribute("role", "group"); o.setAttribute("aria-labelledby", $$(":scope > :is(.art,.spot-top,.felt,.hand,.q)", el).map(x => x.id = "part-" + ++partId).join(" ")); };
/* ---------- onto the screen ---------- */
// the part of the window that no bar covers, with a little air
const free = () => { const [t, b] = [".bar", ".phonebar"].map(x => { const e = $(x); return getComputedStyle(e).position === "static" ? 0 : e.offsetHeight; }); return [t + 8, innerHeight - b - 8]; };
// moves the page as little as possible until a part of it is all there: the first of these lists of elements that fits. If none does, the last one begins at the top
function onto(parts, soft) {
  const [hi, lo] = free(); let top, end; for (const p of parts) { const r = p.map(e => e.getBoundingClientRect()); top = Math.min(...r.map(x => x.top)); end = Math.max(...r.map(x => x.bottom)); if (end - top <= lo - hi) break; }
  const y = top < hi || end - top > lo - hi ? top - hi : Math.max(0, end - lo); if (Math.abs(y) >= 1) scrollBy({ top: y, behavior: soft && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto" });
}
// a new question with its answers. When they do not fit together with what is above them, the heading may leave the screen, but never the cards
const toQuestion = root => { const o = $(".opts", root); if (!o) return; const s = o.parentNode, all = $$(":scope > :is(.spot-top,.art:not(:empty),.felt,.hand,.q,.opts)", s); onto([[root], [s], all, all.filter(e => !e.matches(".spot-top"))]); };
// the reasons, and the button that goes on. The page glides, so that the eye keeps the answer it just gave
const toReasons = root => { const a = $(".after", root); if (a) onto([[a]], true); };
// the words of the coach after a move or a hint: in a wide window they stand beside the table, else next to the buttons. near: what has to be on the screen then, as in onto()
const toCoach = (root, near) => { const c = $(".side-coach", root); onto(c && c.getClientRects().length ? [[c, ...near[0]], [c]] : near, true); };
/* ---------- the meaning of a word, next to the word ---------- */
let tip = null;
function closeTip(focus) { if (!tip) return; const t = tip; tip = null; t.el.remove(); t.at.removeAttribute("aria-expanded"); document.removeEventListener("pointerdown", t.out, true); document.removeEventListener("keydown", t.key, true); if (focus) t.at.focus({ preventScroll: true }); }
// g.go: [text, what it does], a button instead of the link to a lesson
function meaning(at, g) {
  const again = tip && tip.at === at; closeTip(); if (again) return;
  const el = document.createElement("div"), r = at.getBoundingClientRect(), w = Math.min(320, innerWidth - 32); el.className = "meaning";
  // never under the camera of a phone that is held sideways
  const at_ = (x, y) => { el.style.left = `clamp(16px + env(safe-area-inset-left, 0px), ${x + scrollX}px, 100vw - ${w + 16}px - env(safe-area-inset-right, 0px))`; el.style.top = y + scrollY + "px"; }; el.style.width = w + "px"; at_(r.left - 12, r.bottom + 10); document.body.append(el);
  const b = document.createElement("b"), p = document.createElement("p"); b.textContent = g.term; p.innerHTML = md(g.def); el.append(b, p); if (g.cards) { const c = document.createElement("div"); c.className = "hand"; c.innerHTML = cards(g.cards); b.after(c); }
  // where the school teaches the word, unless that is the page we are on
  const l = !g.go && g.lesson && window.Page.byId[g.lesson], a = g.go ? document.createElement("button") : l && location.hash !== "#lesson-" + l.id && document.createElement("a"); if (g.go) { a.type = "button"; a.textContent = g.go[0]; a.onclick = () => { closeTip(true); g.go[1](); }; el.append(a); } else if (a) { a.href = "#lesson-" + l.id; a.textContent = "Lesson: " + l.title; el.append(a); }
  at.setAttribute("aria-expanded", "true"); if (!g.quiet) say(`${g.term}: ${g.def}`);
  // above the word when there is no room below it, and beside it when the window is too low for both
  const h = el.offsetHeight, low = innerHeight - $(".phonebar").offsetHeight, over = r.top - h - 10, side = r.right + 10 + w < innerWidth - 8 ? r.right + 10 : r.left - 10 - w;
  if (r.bottom + 10 + h > low) { if (over > 8) at_(r.left - 12, over); else if (side > 8) at_(side, Math.max(8, Math.min(r.top, low - h - 8))); }
  tip = { el, at, out: e => { if (!el.contains(e.target) && e.target !== at) closeTip(); }, key: e => {
    if (e.key === "Escape") return closeTip(true); if (!a || e.key !== "Tab") return; const on = document.activeElement; // the box stands at the end of the page, the keyboard goes there and back
    if (on === at && !e.shiftKey) { e.preventDefault(); a.focus({ preventScroll: true }); } else if (on === a) { e.preventDefault(); closeTip(true); }
  } };
  document.addEventListener("pointerdown", tip.out, true); document.addEventListener("keydown", tip.key, true);
}
// an explanation has its own box on the page. When that box is out of sight (a phone, a long chart), the text also opens next to the thing that was tapped
const beside = (box, at, term, def) => { const r = box.getBoundingClientRect(); if (r.top > innerHeight - 150 || r.bottom < 120) meaning(at, { term, def, quiet: true }); else closeTip(); };
const meter = (label, frac, right) => `<div class="st-meter"><span>${esc(label)}</span><span class="t"><i style="width:${Math.round(frac * 100)}%"></i></span><b>${right}</b></div>`;
const GRADE = { best: ["good", "Best play"], ok: ["gold", "Playable"], mistake: ["miss", "Mistake"] };
const gradePill = g => `<span class="st-pill ${GRADE[g][0]}">${GRADE[g][1]}</span>`;

// a friend's face: the picture from their account, and their initials until it is there or when there is none
const initials = n => n === "A friend" ? "" : n.replace(/ \(you\)$/, "").trim().split(/\s+/).slice(0, 2).map(w => [...w][0] || "").join("").toUpperCase();
function setFace(el, name, url) { if (!el || el.dataset.shown === name + url) return; el.dataset.shown = name + url; el.textContent = initials(name || ""); if (!url) return; const im = new Image(); im.alt = ""; im.onerror = () => im.remove(); im.src = url; el.append(im); }

/* ---------- the screen stays on while a clock or a table runs ---------- */
// not every place lets a page do that, and claude.ai does not: then stayOn.works is false and the page asks for it in words
const held = new Set(); let lock = null, asking = false;
async function stayOn(who, on) {
  if (who) held[on ? "add" : "delete"](who); const want = held.size > 0 && !document.hidden; if (!stayOn.works || asking || want === !!lock) return stayOn.works; asking = true;
  try { if (want) { const l = lock = await navigator.wakeLock.request("screen"); l.addEventListener("release", () => { if (lock === l) lock = null; }); } else { const l = lock; lock = null; await l.release(); } } catch (e) { lock = null; if (!document.hidden) stayOn.works = false; }
  asking = false; return held.size > 0 === want || document.hidden ? stayOn.works : stayOn();
}
stayOn.works = !!navigator.wakeLock && !(document.featurePolicy && !document.featurePolicy.allowsFeature("screen-wake-lock"));
document.addEventListener("visibilitychange", () => { if (!document.hidden) stayOn(); });

// a part of the page is not drawn again in the middle of a press: its button would be replaced, and the press would get lost
const waiting = new Map(); let pressing = false, limit = 0;
const flush = () => { clearTimeout(limit); limit = 0; const L = [...waiting.values()]; waiting.clear(); L.forEach(f => f()); };
const calm = (key, f) => { if (!pressing) return f(); waiting.set(key, f); if (!limit) limit = setTimeout(flush, 1500); };
const freed = () => { pressing = false; if (waiting.size) setTimeout(flush); };
window.addEventListener("pointerdown", () => { pressing = true; }, true); for (const t of ["pointerup", "pointercancel"]) window.addEventListener(t, freed, true);
window.addEventListener("blur", freed); window.addEventListener("pointermove", e => { if (pressing && !e.buttons) freed(); }, true);
// a button that asks for a second tap. The first tap belongs to the thing and not to the button, so it survives when the page is drawn again in between. A double click is one tap
let tap = { key: "", at: 0 };
function twice(b, key, ask, f) {
  const text = b.textContent, left = () => tap.key === key ? 4000 - (Date.now() - tap.at) : 0, paint = () => { const l = left(); b.textContent = l > 0 ? ask : text; if (l > 0) setTimeout(paint, l + 20); };
  b.onclick = () => { const l = left(); if (l > 3500) return; tap = l > 0 ? { key: "", at: 0 } : { key, at: Date.now() }; paint(); if (l > 0) f(); }; paint();
}
// a part of the page that is drawn again while the keyboard is in it: afterwards the same button has the keyboard, or the first match of other
function kept(el, draw, other) {
  const a = el.contains(document.activeElement) && document.activeElement, k = a && ["id", "href", "data-vote", "data-wk"].find(n => a.getAttribute(n)), v = k && a.getAttribute(k); draw(); if (!a) return;
  const b = k && $$(`[${k}]`, el).find(x => x.getAttribute(k) === v) || other && $(other, el); if (b) b.focus({ preventScroll: true });
}
// sliders are drawn in school.css, and the light part of the line needs to know how far the knob is (--at). A script that moves a slider does it with slideTo
const along = i => i.style.setProperty("--at", i.max - i.min ? (i.value - i.min) / (i.max - i.min) : 1), slideTo = (i, v) => { i.value = v; along(i); };
document.addEventListener("input", e => { if (e.target.type === "range") along(e.target); }, true);
window.UI = { along, slideTo, calm, onto, toQuestion, toReasons, toCoach, stayOn, twice, kept, $, $$, esc, md, pct, num, noun, plural, capital, tint, setDeck, get colors() { return colors(); }, card, cards, slots, hand, fan, felt, icon, toast, toastLater, say, nameAnswers, meter, gradePill, meaning, beside, closeTip, setFace };
})();
