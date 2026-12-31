/* Voices. What Sol, the coach, always says in the same words has been read aloud once, and so has what the people at the tables say (voices/ in the repository). The Mac app keeps it on this Mac, like the
   back room, so it works without internet. In a browser nobody has these files: there everybody stays silent, and nothing of this shows. What has a name or a number in it is only written, because nobody can
   read it before it is known.
   A sentence is found by what is written in it (mark). So one that was changed later is silent until it has been read again, and nobody ever says anything else than what stands there. */
(function (root) {
"use strict";
// the fingerprint of a text. Quotation marks and spaces do not count
function mark(t) {
  t = String(t).replace(/["“”‘’']/g, "").replace(/\s+/g, " ").trim(); let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
  a = Math.imul(a ^ a >>> 16, 2246822507) ^ Math.imul(b ^ b >>> 13, 3266489909); b = Math.imul(b ^ b >>> 16, 2246822507) ^ Math.imul(a ^ a >>> 13, 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
}
if (typeof module !== "undefined" && module.exports) { module.exports = { mark }; return; }

// the switches are with the other sounds, in feel.js
const DIR = "voices/", { icon, $$ } = root.UI, F = () => root.Feel;
// the files are in the app and all of them have arrived. An app from before the big files does not have them, and a browser neither
const here = () => { const s = root.Update && root.Update.now; return !!(s && s.big && s.big.have >= s.big.need); };
/* The lists of what lies where: sol.json and people.json. { frame, step, tapes, lines: { mark: [tape, first frame, how many, how high] } }. people.json knows also who has which voice, and has every remark
   that can be made at any table once for each voice, under "voice:mark" */
const book = { sol: null, people: null }, asked = {}, tapes = new Map();
const get = name => asked[name] || (asked[name] = fetch(`${DIR}${name}.json`).then(r => r.ok ? r.json() : null).catch(() => null).then(b => { book[name] = b && b.lines ? b : null; if (!book[name]) asked[name] = null; return book[name]; }));
const load = () => Promise.all([get("sol"), get("people")]).then(L => L[0] || L[1]);
const find = m => { for (const n of ["sol", "people"]) { const l = book[n] && book[n].lines[m]; if (l) return { b: book[n], l, sol: n === "sol" }; } return null; };
// one tape is a few megabytes, and a sentence only a small piece of it. All its pieces have the same length, so it can be cut without reading the rest. The last few tapes are kept
async function sound({ b, l }) {
  const name = b.tapes[l[0]]; let t = tapes.get(name); if (t) tapes.delete(name); else t = fetch(`${DIR}${name}.mp3`).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }); tapes.set(name, t); if (tapes.size > 8) tapes.delete(tapes.keys().next().value);
  const all = await t.catch(e => { tapes.delete(name); throw e; }), piece = all.slice(l[1] * b.frame, (l[1] + l[2]) * b.frame), C = root.OfflineAudioContext || root.webkitOfflineAudioContext;
  return new Promise((ok, no) => { const p = new C(1, 1, 24000).decodeAudioData(piece, ok, no); if (p && p.catch) p.catch(no); });
}

/* Two can speak at the same time: Sol, or whoever has the word on a page, and somebody at the table. run: { mark, end } what is being said */
const lane = () => ({ turn: 0, run: null }), near = lane(), far = lane();
function show() { $$("[data-ear]").forEach(b => { const yes = !!near.run && b.dataset.ear === near.run.mark; b.classList.toggle("on", yes); b.setAttribute("aria-label", yes ? "Stop" : "Hear it"); }); }
function quiet(L) { L.turn++; const r = L.run; L.run = null; if (r) { r.end(); if (L === near) show(); } }
const stop = () => { quiet(near); quiet(far); };
// o: { wait: seconds before it begins, rate: how much higher and faster than recorded, x: where in the room, v: how loud }
async function play(L, m, f, o) {
  const me = L.turn, t = performance.now();
  try {
    const buf = await sound(f); if (me !== L.turn) return false; const r = { mark: m, end: () => {} }, end = F().speak(buf, { ...o, wait: Math.max(0, (o.wait || 0) - (performance.now() - t) / 1000), done: () => { if (L.run === r) { L.run = null; if (L === near) show(); } } });
    if (!end) return false; r.end = end; L.run = r; if (L === near) show(); return true;
  } catch (e) { console.warn("voice", e); return false; }
}
/* Says a text, if there is a voice for it. wait: seconds before it begins, so that the cards have their sounds first. Whoever says something new ends what was being said before. pressed: somebody wants to hear it now */
const say = (text, wait = 0) => tell(mark(text), wait);
async function tell(m, wait = 0, pressed = false) {
  quiet(near); const me = near.turn; if (!here() || !F() || !F().sound) return false; await load(); const f = find(m); if (!f || me !== near.turn || !pressed && !(f.sol ? F().voice : F().people)) return false;
  return play(near, m, f, { wait, rate: f.l[3] || 1, kind: f.sol ? "voice" : "people" });
}
/* Somebody at the table says something: their own voice, from where they sit. seat: a seat of table.js, with "who" for people who have a name in the story. x: from -1 at the left to 1 at the right */
const number = t => { let h = 7; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 0x9E3779B1) >>> 0; return (h ^ h >>> 13) >>> 0; };
function voiceOf(seat) {
  const b = book.people; if (!b) return null; const v = seat.who && b.who[seat.who] || b.names[seat.name]; if (v) return v;
  const p = seat.who && root.People.CAST[seat.who], n = number(seat.who || seat.name || ""), he = p ? p.he : root.People.HERS.includes(seat.name) ? "she" : "he", L = he === "she" ? b.she : he === "he" ? b.he : b.voices; return [L[n % L.length], 1];
}
async function seat(s, text, { wait = .2, x = 0 } = {}) {
  quiet(far); const me = far.turn; if (!s || !text || text[0] === "*" || !here() || !F() || !F().sound || !F().people) return false; await get("people"); const v = voiceOf(s); if (!v || me !== far.turn) return false;
  const m = mark(text), b = book.people, l = b.lines[`${v[0]}:${m}`] || b.lines[m]; return l ? play(far, m, { b, l }, { wait, rate: v[1], x, v: .8 }) : false;
}

// a small button beside a text, to hear it again or to stop it. Nothing where there is no voice for it
const app = () => !!(root.webkit && root.webkit.messageHandlers && root.webkit.messageHandlers.update), ready = () => here() && !!(book.sol || book.people);
function ear(text) { if (!text || !app()) return ""; const m = mark(text); if (ready()) return button(m); if (here()) load().then(fill); return `<span hidden data-soon="${m}"></span>`; }
// a page that was there before the lists: its buttons come as soon as it is known what can be heard
function fill() { if (!ready()) return; $$("[data-soon]").forEach(s => { const t = document.createElement("template"); t.innerHTML = button(s.dataset.soon); if (t.content.firstChild) s.replaceWith(t.content.firstChild); else s.remove(); }); first(); }
function button(m) { const on = !!near.run && near.run.mark === m; return find(m) ? `<button type="button" class="sol-ear${on ? " on" : ""}" data-ear="${m}" aria-label="${on ? "Stop" : "Hear it"}">${icon("sound")}<i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i></button>` : ""; }
/* What somebody says to you on a page of the story, when you come in or after a match: with the button, and the first time it is heard by itself. Only the first one on a page speaks up, and nobody says the same
   thing twice in one day */
const told = new Set(); let soon = 0;
const first = (ms = 450) => { clearTimeout(soon); soon = setTimeout(() => { const w = F().free(); if (w > 60) return first(w); /* the music of a big moment goes first */ const b = $$("#view .cx-quote [data-ear]")[0], m = b && b.dataset.ear; if (!m || told.has(m) || document.hidden || !F().sound || !F().people) return; told.add(m); tell(m); }, ms); };
function quote(text) { const b = ear(text); if (b) first(); return b; }
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-ear]"); if (!b) return; e.preventDefault(); e.stopPropagation(); if (near.run && near.run.mark === b.dataset.ear) stop(); else { if (F() && !F().sound) F().change("sound", true); tell(b.dataset.ear, 0, true); } }, true);
root.addEventListener("hashchange", stop); document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
if (here()) load().then(fill); else if (root.Update && root.Update.watch) root.Update.watch(() => { if (here() && !ready()) load().then(fill); });
root.Speak = { mark, say, stop, seat, ear, quote, here, load, voiceOf, get now() { return near.run && near.run.mark; }, get table() { return far.run && far.run.mark; }, get book() { return book.sol; }, get people() { return book.people; } };
})(typeof self !== "undefined" ? self : this);
