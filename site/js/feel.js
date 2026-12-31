/* What you see and hear when somebody moves: the dealer throws the cards, chips slide in front of a seat, into the pot and to the winner, and every move has its sound.
   Oval.html (oval.js) draws the whole table again after every step. This file compares what was there with what is there now and lets the new things arrive. It never holds
   anything up: the buttons are there at once, the next step does not wait, and what is still on its way then goes on in the new drawing. With "Reduce motion" on a Mac nothing flies. */
(function () {
"use strict";
const { $, $$, icon } = window.UI, KEY = "showdown-feel", still = matchMedia("(prefers-reduced-motion: reduce)");
// what is on, and how loud: "sound" is everything together, the others have a loudness of their own on top
const set = { sound: true, moves: true, voice: true, people: true, air: true, music: false }, vol = { sound: 1, voice: 1, people: 1, air: 1, music: 1 };
try { const x = JSON.parse(localStorage.getItem(KEY)); if (x) { for (const k in set) if (typeof x[k] === "boolean") set[k] = x[k]; for (const k in vol) if (x.loud && x.loud[k] >= .2 && x.loud[k] <= 2) vol[k] = x.loud[k]; } } catch (e) {}
// chance of its own: which cards come must not depend on how many sounds were played before them
let seed = Date.now() % 1e6 + 1; const dice = () => (seed = seed * 16807 % 2147483647) / 2147483647, some = (lo, hi) => lo + (hi - lo) * dice();
const flies = () => set.moves && !still.matches && !document.hidden;

/* ---------- sounds ---------- */
// name: [the kind in sounds.js, how loud, how high]
const KIND = { deal: ["land", .5, 1.12], card: ["land", .9, 1], turn: ["flip", .5, 1.1], away: ["deal", .6, .95], chip: ["chip", .8, 1], chips: ["chips", .9, 1], hit: ["hit", .6, 1], push: ["handle", .8, .92], gather: ["handle", .5, 1.05], rake: ["handle", .85, .95], knock: ["knock", .9, 1], heart: ["heart", .9, 1] };
let ctx = null, tape = null, zero = 0, out = null, coming = null, rest = 0, soft = 1, until = 0; const open = new Set(), before = {}, heard = [];
// a file with many sounds inside a script. A click at its beginning says where the times in it count from, because every browser puts a little silence of its own in front
const bring = (file, name) => new Promise(ok => { if (window[name]) return ok(); const s = document.createElement("script"); s.src = `js/${file}.js`; s.onload = s.onerror = ok; document.head.append(s); }).then(() => {
  const b = atob(window[name].mp3), a = new Uint8Array(b.length), C = window.OfflineAudioContext || window.webkitOfflineAudioContext; for (let i = 0; i < a.length; i++) a[i] = b.charCodeAt(i);
  return new Promise((ok, no) => { const p = new C(2, 1, 44100).decodeAudioData(a.buffer, ok, no); if (p && p.catch) p.catch(no); });
}).then(x => { const d = x.getChannelData(0); let i = 0; while (i < d.length && Math.abs(d[i]) < .3) i++; return [x, i < d.length ? i / x.sampleRate : 0]; });
// the sounds of the table are fetched when the first one is drawn
function load() { if (!set.sound) return Promise.resolve(); return coming || (coming = bring("sounds", "Sounds").then(([x, z]) => { zero = z; tape = x; }).catch(() => {})); }
// a page may not make a sound before somebody has touched it. The app may
const may = () => !!ctx || !!(navigator.userActivation && navigator.userActivation.hasBeenActive) || !!(window.webkit && window.Update);
function wake() {
  const C = window.AudioContext || window.webkitAudioContext; if (!set.sound || !C) return;
  if (!ctx) { ctx = new C({ latencyHint: "interactive" }); const m = ctx.createDynamicsCompressor(); m.threshold.value = -12; m.ratio.value = 6; m.connect(ctx.destination); out = ctx.createGain(); out.gain.value = .8 * vol.sound; out.connect(m); }
  if (ctx.state !== "running") { const p = ctx.resume(); if (p && p.catch) p.catch(() => {}); }
  // after a while without a sound the way to the speakers is closed again, because it costs power. Not while somebody speaks (until), and not while a place or music can be heard (open)
  clearTimeout(rest); if (!open.size) rest = setTimeout(() => { if (ctx.state === "running") ctx.suspend(); }, 20000 + Math.max(0, until - ctx.currentTime) * 1000);
}
// for the air of a place (air.js) and the music (radio.js): the way to the speakers, if there may be a sound now, and that it has to stay open
function room() { if (!set.sound || document.hidden || !may()) return null; wake(); return ctx && { ctx, out }; }
function stay(on, who) { if (open.has(who) === on) return; if (on) open.add(who); else open.delete(who); if (ctx && ctx.state === "running") wake(); }
// what comes back from the walls of the place (hall.js). Your own heart and the short pieces of music are in no room
const walls = end => { const w = end && window.Hall && window.Hall.into(ctx, out); if (w) end.connect(w); };
// wait: begins in so many seconds. v: louder or softer. x: where on the table, from -1 at the left to 1 at the right
function play(name, { wait = 0, v = 1, x = 0 } = {}) {
  if (!set.sound || !soft || document.hidden) return; heard.push(name); if (heard.length > 200) heard.shift(); if (!tape || !may()) return; wake(); if (!ctx) return;
  const [kind, loud, high] = KIND[name], l = window.Sounds.at[kind]; let i = Math.floor(dice() * l.length); if (l.length > 1 && i === before[kind]) i = (i + 1) % l.length; before[kind] = i;
  const s = ctx.createBufferSource(), g = ctx.createGain(); let end = g; s.buffer = tape; s.playbackRate.value = high * (kind === "heart" ? 1 : some(.95, 1.06)); g.gain.value = soft * v * loud * some(.88, 1); s.connect(g);
  if (ctx.createStereoPanner) { end = ctx.createStereoPanner(); end.pan.value = Math.max(-.6, Math.min(.6, x * .7)); g.connect(end); } end.connect(out); walls(kind === "heart" ? null : end); s.onended = () => { s.disconnect(); g.disconnect(); end.disconnect(); }; s.start(ctx.currentTime + wait, zero + l[i][0], l[i][1]);
}
/* Somebody speaks: one long sound that can be ended at any time. It goes through the same door as the others, so the switch for the sound is its switch, too. wait: begins in so many seconds, done: it has come to its end.
   rate: how much higher and faster than recorded, x: where it comes from, v: how loud. Gives back what ends it, or null where nothing may be heard */
function speak(buf, { wait = 0, done, rate = 1, x = 0, v = 1, kind = "people" } = {}) {
  if (!set.sound || document.hidden || !may()) return null; wake(); if (!ctx) return null; const s = ctx.createBufferSource(), g = ctx.createGain(), at = ctx.currentTime + wait; let over = false; until = Math.max(until, at + buf.duration / rate); wake(); if (window.Air) window.Air.under(wait + buf.duration / rate); const loud = 1.1 * v * (vol[kind] || 1); let way = g;
  s.buffer = buf; s.playbackRate.value = rate; g.gain.value = loud; s.connect(g); if (x && ctx.createStereoPanner) { way = ctx.createStereoPanner(); way.pan.value = Math.max(-.7, Math.min(.7, x * .8)); g.connect(way); } way.connect(out); walls(kind === "piece" ? null : way); s.onended = () => { s.disconnect(); g.disconnect(); way.disconnect(); if (!over && done) done(); over = true; }; s.start(at);
  return () => { if (over) return; over = true; const t = ctx.currentTime; try { if (t < at) s.stop(); else { g.gain.setValueAtTime(loud, t); g.gain.linearRampToValueAtTime(0, t + .12); s.stop(t + .13); } } catch (e) {} };
}
// in the Mac app your own moves can also be felt: a small tap in the trackpad, while a finger lies on it. Apps before level 3 do not know the word
const tap = wait => { const U = window.Update; if (set.moves && U && U.now && U.now.big && !document.hidden) setTimeout(() => U.tell("tap"), wait * 1000); };
for (const t of ["pointerup", "click", "keydown"]) document.addEventListener(t, () => { if (set.sound && (!ctx || ctx.state !== "running") && $(".tbl, .tb-felt")) wake(); }, { capture: true, passive: true });

/* ---------- the big moments ---------- */
/* A short piece of music (stings.js) when an evening is over, when a card of the torn deck turns up and when a lesson is passed. Meanwhile the place and the music hold back, and whoever wants to say something waits.
   [how loud, after how many seconds somebody may speak]. One that stands further down here goes first */
const PIECE = { goal: [.55, .4], over: [.8, 1.8], learned: [.75, 1.4], won: [.85, 2.8], card: [.95, 4.2] }, ORDER = Object.keys(PIECE), rang = []; let pieces = null, now = null, talk = 0;
async function sting(name, wait = 0) {
  if (!set.sound || document.hidden || !PIECE[name] || now && ORDER.indexOf(name) <= ORDER.indexOf(now.name)) return false; if (now) now.end(); const me = now = { name, end: () => {} }, t = performance.now(), off = () => { if (now === me) now = null; }; rang.push(name); talk = t + (wait + PIECE[name][1]) * 1000;
  const x = await (pieces || (pieces = bring("stings", "Stings").catch(() => { pieces = null; }))); if (!x || now !== me) { off(); return false; } if (!may() || document.hidden) { off(); return false; } wake(); if (!ctx) { off(); return false; }
  const [at, len] = window.Stings.at[name], [buf, z] = x, r = buf.sampleRate, i = Math.round((z + at) * r), n = Math.round(len * r), cut = ctx.createBuffer(buf.numberOfChannels, n, r); for (let c = 0; c < buf.numberOfChannels; c++) cut.copyToChannel(buf.getChannelData(c).subarray(i, i + n), c);
  const in_ = Math.max(0, wait - (performance.now() - t) / 1000), hush = on => { if (window.Air && name !== "goal") window.Air.hush(on); }, stop = speak(cut, { wait: in_, v: PIECE[name][0], kind: "piece", done: off }); if (!stop) { off(); return false; } let up = setTimeout(() => hush(false), (in_ + len * .7) * 1000); hush(true); me.end = () => { clearTimeout(up); stop(); hush(false); }; return true;
}
const free = () => Math.max(0, talk - performance.now());
// a result that stands on the same page where a table was a moment ago has just happened. Whoever comes back to it later hears nothing
const BIG = [[".tl-found", "card"], [".cx-result.won,.st-moment.won", "won"], [".cx-result", "over"]]; let table = "";
function moment() { const v = $("#view"), t = $(".tbl", v) ? location.hash : ""; if (table && !t && table === location.hash) { const x = BIG.find(([q]) => $(q, v)); if (x) sting(x[1], .15); } table = t; }
if ($("#view")) new MutationObserver(moment).observe($("#view"), { childList: true, subtree: true });

/* ---------- what is new on the table ---------- */
let due = false; const marks = new Map(), done = new WeakSet(), last = new WeakMap(), BLIND = /^(sb|bb|ante|bomb)$/;
// oval.js sends every drawing through here. It gets a mark, the same for the same drawing, and as soon as it is on the page it is looked at, before anybody can see it
function mark(html, T, me, slot) {
  let h = 7; for (let i = 0; i < html.length; i++) h = h * 31 + html.charCodeAt(i) | 0; const id = (h >>> 0).toString(36);
  try { marks.set(id, { log: T.log.slice(), keys: T.log.map(e => e.i + e.a + (e.to || "") + (e.cards || "")), who: T.seats.map(s => s.name).join("|"), btn: T.btn, over: !!T.over, face: !!T.face, res: T.over ? T.result : null, bb: T.bb || 1, board: T.board.length, me, slot: T.seats.map((s, i) => slot(i)), seats: T.seats.map(s => ({ in: s.in || 0 })) }); } catch (e) { return html; }
  if (!due) { due = true; Promise.resolve().then(look); } return html.replace('<div class="tbl', `<div data-f="${id}" class="tbl`);
}
function look() { due = false; for (const el of $$(".tbl[data-f]")) { const s = marks.get(el.dataset.f); if (s && !done.has(el)) try { done.add(el); drawn(el, s); } catch (e) { console.log("feel: " + e.message); } } marks.clear(); }

// where everything is, seen from the corner of the table
const spot = (el, n) => { if (!n) return null; const b = el.getBoundingClientRect(), r = n.getBoundingClientRect(); return { x: r.left + r.width / 2 - b.left, y: r.top + r.height / 2 - b.top, w: n.offsetWidth || r.width, h: n.offsetHeight || r.height }; };
function places(el, s) {
  const seat = $$(".sp", el), at = n => spot(el, n), hands = seat.map(p => $(".hand", p)); return { w: el.clientWidth, plate: seat.map(p => at($(".plate", p))), bet: s.slot.map(k => at($(".bt.b" + k + " .chip", el))), pot: at($(".pot .chip", el)), deck: at($(".dl", el)) || at($(".pot", el)), board: $$(".mid .hand .pc", el).map(at),
    cards: hands.map(h => h ? $$(".pc", h).map(at) : []), shut: hands.map(h => !!h && h.classList.contains("shut")), open: seat.map(p => p.classList.contains("shown")) };
}

/* ---------- movements ---------- */
// each is { t, d, go }: when it begins, how long it takes, and what it does in a drawing of the table. Drawn again in the middle, it goes on where it was
const FLY = 220, TURN = 130, EASE = "cubic-bezier(.22,.8,.36,1)", to = p => `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`, by = (a, b) => `${(a.x - b.x).toFixed(1)}px ${(a.y - b.y).toFixed(1)}px`;
const run = (n, frames, t, d, now, easing = EASE, fill = "backwards") => { const a = n.animate(frames, { duration: d, delay: Math.max(0, t - now), easing, fill }); if (now > t) a.currentTime = now - t; return a; };
const back = w => `<span class="pc back" style="--w:${w.toFixed(1)}px"></span>`, many = b => b <= 2.5 ? 1 : b <= 6 ? 2 : b <= 15 ? 3 : b <= 40 ? 4 : 5, pile = n => `<span class="chip n${n}"></span>`; // how many chips stand for so many big blinds
function ghost(el, html) { let l = $(".feel", el); if (!l) { l = document.createElement("div"); l.className = "feel"; l.setAttribute("aria-hidden", "true"); el.append(l); } const g = document.createElement("span"); g.className = "g"; g.innerHTML = html; l.append(g); return g; }
// something on its way from one place to another that is in neither drawing. gone: from when on it fades
const pass = (html, a, b, t, d, o = {}) => ({ t, d, go(el, P, now) { const z = b(P); if (!z) return; const g = ghost(el, html); run(g, [{ translate: to(a), opacity: o.from == null ? 1 : o.from }, { opacity: 1, offset: .2 }, { opacity: 1, offset: o.gone || .85 }, { translate: to(z), opacity: 0 }], t, d, now, o.ease || EASE, "both").onfinish = () => g.remove(); } });
// a card that comes from the dealer. open: it is turned over when it lands, or a question to the drawing it lands in. slot: the outline of its place stays until then
const throwIn = (find, from, t, open, k, slot) => ({ t, d: (FLY + (open ? TURN : 0)) * k, go(el, P, now) {
  const n = find(el); if (!n) return; const z = spot(el, n), end = t + FLY * k, half = TURN * k / 2;
  if (!(open.call ? open(P) : open)) return void run(n, [{ translate: by(from, z), rotate: "-80deg", opacity: 0 }, { opacity: 1, offset: .3 }, { translate: "0px 0px", rotate: "0deg", opacity: 1 }], t, FLY * k, now);
  if (slot) { const o = ghost(el, `<span class="pc slot" style="--w:${z.w}px"></span>`); o.style.translate = to(z); run(o, [{ opacity: 1 }, { opacity: 1 }], t, FLY * k, now, "linear", "both").onfinish = () => o.remove(); }
  const g = ghost(el, back(z.w)), far = String(Math.min(1, 36 / z.w)); run(g, [{ translate: to(from), rotate: "-80deg", scale: far, opacity: 0 }, { opacity: 1, offset: .3 }, { translate: to(z), rotate: "0deg", scale: "1", opacity: 1 }], t, FLY * k, now, EASE, "both");
  run(g.firstChild, [{ scale: "1 1" }, { scale: "0 1" }], end, half, now, "ease-in", "both").onfinish = () => g.remove(); run(n, [{ scale: "0 1" }, { scale: "1 1" }], end + half, half, now, "ease-out");
} });
// a card that is turned over where it lies
const turnUp = (find, t) => ({ t, d: 200, go(el, P, now) { const n = find(el); if (!n) return; const z = spot(el, n), g = ghost(el, back(z.w)); g.style.translate = to(z); run(g.firstChild, [{ scale: "1 1" }, { scale: "0 1" }], t, 100, now, "ease-in", "both").onfinish = () => g.remove(); run(n, [{ scale: "0 1" }, { scale: "1 1" }], t + 100, 100, now, "ease-out"); } });
// the cards that somebody gives up
const giveUp = (cards, pot, t, k) => cards.slice(0, 4).map((a, c) => pass(back(Math.min(34, a.w)), a, () => ({ x: pot.x + (a.x - pot.x) * .38, y: pot.y + 30 + (a.y - pot.y - 30) * .38 }), t + c * 40, 420 * k, { gone: .4, ease: "cubic-bezier(.3,.6,.4,1)" }));
// two knocks on the table: the plate goes down with each of them
const nod = (find, t) => ({ t, d: 260, go(el, P, now) { const n = find(el); if (n) run(n, [{ translate: "0px 0px" }, { translate: "0px 3px" }, { translate: "0px 0px" }, { translate: "0px 3px" }, { translate: "0px 0px" }], t, 260, now, "ease-in-out"); } });
// words that would give the cards away before they are open
const later = (what, t) => ({ t, d: 160, go(el, P, now) { const n = $(what, el); if (n) run(n, [{ opacity: 0 }, { opacity: 1 }], t, 160, now, "linear"); } });
const ring = (at, t) => ({ t, d: 900, go(el, P, now) { const z = at(P); if (!z) return; const g = ghost(el, `<span class="ring" style="width:${z.w}px;height:${z.h}px"></span>`); g.style.translate = to(z); run(g, [{ scale: "1", opacity: 0 }, { scale: "1.03", opacity: 1, offset: .15 }, { scale: "1.22", opacity: 0 }], t, 900, now, "ease-out", "both").onfinish = () => g.remove(); } });
// the pot goes to a winner
function rake(fx, from, at, t, size, x, mine) { const n = Math.min(6, many(size) + 1); for (let m = 0; m < n; m++) fx.push(pass(pile(Math.min(3, n)), { x: from.x + some(-7, 7), y: from.y + some(-4, 4) }, P => { const z = at(P); return z && { x: z.x + some(-14, 14), y: z.y }; }, t + m * 55, 400, { ease: "cubic-bezier(.5,.05,.3,1)" })); const w = flies() ? (t - performance.now()) / 1000 : 0; play("rake", { wait: Math.max(0, w), x, v: mine ? 1 : .75 }); play("chips", { wait: Math.max(0, w) + (flies() ? .33 : .15), v: mine ? .95 : .65, x }); }
// where a seat is on the last table that was drawn: from -1 at the left to 1 at the right
let spots = null; const where = i => spots && spots.plate[i] ? spots.plate[i].x / spots.w * 2 - 1 : 0;
// the light at the edge of the table goes down while somebody is all-in, and up again after the hand
function dusk(cloth, on, was) { if (!cloth || !on && !was) return; const d = document.createElement("div"); d.className = "dusk"; cloth.append(d); if (on !== was) d.animate([{ opacity: was ? 1 : 0 }, { opacity: on ? 1 : 0 }], { duration: 420, fill: "both" }).onfinish = () => { if (!on) d.remove(); }; }

function drawn(el, s) {
  if (window.Air) window.Air.hush(s.face && !s.over); // everybody is all in
  const home = el.parentElement, t = performance.now(), fly = flies(), stage = home.closest(".w-stage"), V = window.Voice; el.classList.toggle("fly", fly); el.classList.toggle("calm", !set.moves);
  soft = !stage ? 1 : V && V.sounds && home.closest(".begun") ? .5 : 0; button(home); load(); // where a hand is told (watch.js) the table is quieter than the voice, and silent without it
  const P = places(el, s), w = last.get(home), o = w && w.s, st = { s, P, fx: [], at: t, dark: false }; last.set(home, st); spots = P; s.seats.forEach((x, i) => { const c = x.in && $(".bt.b" + s.slot[i] + " .chip", el); if (c) c.classList.add("n" + many(x.in / s.bb)); }); if (!P.pot || !P.deck) return;
  const same = !!o && o.who === s.who && o.btn === s.btn && s.keys.length >= o.keys.length && !(o.over && !s.over) && o.keys.every((x, i) => x === s.keys[i]), news = same ? s.log.slice(o.keys.length) : [], begins = !same && s.log.length > 0 && !s.over && s.log.every(e => BLIND.test(e.a));
  const k = same && t - w.at < 330 ? .6 : 1, side = p => p ? p.x / P.w * 2 - 1 : 0, sec = ms => (fly ? ms : 0) / 1000, card = (i, c) => x => { const p = $$(".sp", x)[i]; return p && $$(".hand .pc", p)[c]; }, fx = st.fx; if (same) { fx.push(...w.fx.filter(f => f.t + f.d > t)); st.lands = w.lands; if (!news.length) st.at = w.at; }
  // chips from a player to the place in front of the seat, where had lay before
  const bet = (i, had, now) => {
    if (!P.bet[i] || !P.plate[i]) return; const a = P.plate[i], n = many((now - had) / s.bb), v = Math.min(1.15, .65 + n * .12), x = side(P.bet[i]); play(n > 1 ? "chips" : "chip", { wait: sec(90), v, x }); if (n > 3) play("hit", { wait: sec(150), v, x });
    if (had) return fx.push(pass(pile(n), a, Q => Q.bet[i], t, 240 * k, { from: 0 }));
    fx.push({ t, d: 240 * k, go(y, Q, u) { const b = $(".bt.b" + s.slot[i], y); if (b && Q.bet[i]) run(b, [{ translate: by(a, Q.bet[i]), opacity: 0 }, { opacity: 1, offset: .35 }, { translate: "0px 0px", opacity: 1 }], t, 240 * k, u); } });
  };
  if (begins) {
    const n = s.seats.length, L = []; for (let j = 1; j <= n; j++) { const i = (s.btn + j) % n; if (P.cards[i].length) L.push(i); } let j = 0;
    for (const c of [0, 1]) for (const i of L) { const at = j++ * 30; if (i === s.me) st.lands = t + at + FLY; fx.push(throwIn(card(i, c), P.deck, t + at, i === s.me ? Q => !Q.shut[i] : !P.shut[i], 1)); if (j % 2) play("deal", { wait: sec(at + 120), x: side(P.plate[i]) }); }
    if (P.cards[s.me].length && !P.shut[s.me]) { play("turn", { wait: sec(j * 30 + FLY), v: .8 }); fx.push(later(".made", t + (j - 1) * 30 + FLY + TURN / 2)); } s.seats.forEach((x, i) => { if (x.in) bet(i, 0, x.in); });
  }
  const had = same ? o.seats.map(x => x.in) : [], quick = news.length > 6; let at = 0, board = same ? o.board : 0;
  // what lies in front of the seats goes into the pot
  const gather = () => { let j = 0; had.forEach((n, i) => { const a = n && (w.P.bet[i] || P.bet[i] || P.plate[i]); if (a) fx.push(pass(pile(many(n / s.bb)), a, Q => Q.pot, t + at + j++ * 25, 260 * k)); had[i] = 0; }); if (j) play("gather", { wait: sec(at), v: .7 }); return j; };
  for (const e of news) {
    if (e.i < 0) {
      if (gather()) at += 60; e.cards.forEach((c, m) => { const b = board++, d = at + m * 60; if (quick && m) return; if (!quick) fx.push(throwIn(x => $$(".mid .hand .pc", x)[b], P.deck, t + d, true, k, true)); play("card", { wait: sec(d + FLY * k), x: side(P.board[b]) }); });
      if (quick) board += e.cards.length - 1; else { fx.push(later(".made", t + at + ((e.cards.length - 1) * 60 + FLY + TURN / 2) * k)); if (s.face) play("heart", { wait: sec(at) }); } continue;
    }
    if (quick) continue; const i = e.i, x = side(P.plate[i]), y = Q => { const p = $$(".sp", Q)[i]; return p && $(".plate", p); };
    if (e.a === "fold") { play("away", { x }); fx.push(...giveUp(w.P.cards[i] || [], P.pot, t, k)); }
    else if (e.a === "check") { play("knock", { v: .75, x }); play("knock", { wait: .13, v: .55, x }); fx.push(nod(y, t)); if (i === s.me) tap(0); }
    else { bet(i, had[i], e.to); had[i] = e.to; if (i === s.me) tap(sec(90)); if (e.all) { play("push", { x }); play("heart", { wait: .45 }); fx.push(ring(Q => Q.plate[i], t)); } }
  }
  st.dark = fly && !s.over && s.log.some(e => e.all && !BLIND.test(e.a)); if (fly) dusk($(".cloth", el), st.dark, !!(same && w.dark));
  // your own cards can come a moment after the table, as with friends: then they are turned over where they land, or where they lie by now
  if (same && w.P.shut[s.me] && P.cards[s.me].length && !P.shut[s.me]) { const left = fly ? Math.max(0, (w.lands || 0) - t) : 0; if (!left) for (const c of [0, 1]) fx.push(turnUp(card(s.me, c), t + c * 40)); play("turn", { wait: left / 1000, v: .8 }); fx.push(later(".made", t + left + TURN / 2)); }
  // cards that lie open now and were closed before
  let shown = 0; if (same) P.open.forEach((x, i) => { if (!x || i === s.me || !w.P.shut[i]) return; for (const c of [0, 1]) fx.push(turnUp(card(i, c), t + shown * 110 + c * 40)); play("turn", { wait: sec(shown * 110), x: side(P.plate[i]) }); shown++; });
  if (s.over && same && !o.over && s.res && s.res.pots) {
    if (shown) at = Math.max(at, 180); if (gather()) at += 180;
    for (const p of s.res.pots) for (const i of p.win) if (p.back) fx.push(pass(pile(many(p.size / s.bb)), w.P.bet[i] || P.pot, Q => Q.plate[i], t, 260)); else rake(fx, P.pot, Q => Q.plate[i], t + at, p.size / p.win.length / s.bb, side(P.plate[i]), i === s.me);
  }
  if (fly) for (const f of fx) f.go(el, P, t);
}

/* ---------- the table for two (play.js) ---------- */
let two = null;
function duel(box, G) {
  const el = $(".felt", box), t = performance.now(), fly = flies(), w = two && two.G === G ? two : null, at = n => spot(el, n), who = $$(".who", el), hands = $$(".hand", el); el.classList.toggle("fly", fly); el.classList.toggle("calm", !set.moves); soft = 1; button(box.firstElementChild); load();
  const P = { pot: at($(".pot .chip", el)), seat: [at(who[0]), at(who[1])], cards: [hands[0], hands[2]].map(h => $$(".pc", h).map(at)), shut: !!$(".pc.back", hands[0]) }, st = { G, n: G.log.length, over: G.over, P, fx: w ? w.fx.filter(f => f.t + f.d > t) : [] }; two = st; if (!P.pot || !P.seat[1]) return;
  const fx = st.fx, sec = ms => (fly ? ms : 0) / 1000, card = (h, c) => x => $$(".pc", $$(".hand", x)[h])[c], news = w ? G.log.slice(w.n) : []; let wait = 0;
  if (!w && G.log.length < 3 && !G.over) { [2, 0, 2, 0].forEach((h, j) => { fx.push(throwIn(card(h, j >> 1), P.pot, t + j * 60, h === 2, 1)); play("deal", { wait: sec(j * 60 + 120) }); }); play("turn", { wait: sec(4 * 60 + FLY), v: .8 }); play("chip", { wait: sec(60), v: .7 }); fx.push(later(".made", t + 180 + FLY + TURN / 2)); }
  let b = w ? w.board : 0; for (const e of news) {
    const i = e.who === "you" ? 1 : 0, s = e.text; if (e.cards) { e.cards.forEach((c, m) => { const n = b++; fx.push(throwIn(card(1, n), P.pot, t + wait + m * 60, true, 1, true)); play("card", { wait: sec(wait + m * 60 + FLY) }); }); wait += (e.cards.length - 1) * 60 + 140; fx.push(later(".made", t + wait + FLY + TURN / 2 - 140)); continue; } if (!e.who) continue;
    if (/ folds?\b/.test(s)) { play("away", { wait: sec(wait) }); fx.push(...giveUp(w.P.cards[i], P.pot, t + wait, 1)); }
    else if (/ checks?\b/.test(s)) { play("knock", { wait: sec(wait), v: .75 }); play("knock", { wait: sec(wait) + .13, v: .55 }); fx.push(nod(x => $$(".who", x)[i], t + wait)); if (i) tap(sec(wait)); }
    else { const n = many((+(s.match(/\d+/) || [2])[0]) / 2); play(n > 1 ? "chips" : "chip", { wait: sec(wait + 90), v: Math.min(1.15, .65 + n * .12) }); fx.push(pass(pile(n), P.seat[i], Q => Q.pot, t + wait, 260, { from: 0 })); if (i) tap(sec(wait + 90)); if (/all in/.test(s)) { play("push", { wait: sec(wait) }); play("heart", { wait: sec(wait) + .45 }); fx.push(ring(Q => Q.seat[i], t + wait)); } }
    wait += 100;
  }
  st.board = b; if (w && w.P.shut && !P.shut) { for (const c of [0, 1]) fx.push(turnUp(card(0, c), t + wait + c * 40)); play("turn", { wait: sec(wait) }); wait += 180; }
  if (w && G.over && !w.over) { const k = G.result.kind, win = k === "win" || k === "oppfold" ? [1] : k === "split" ? [0, 1] : [0]; for (const i of win) rake(fx, P.pot, Q => Q.seat[i], t + wait, G.pot / win.length / 2, 0, i === 1); }
  if (fly) for (const f of fx) f.go(el, P, t);
}

/* ---------- the switches ---------- */
const face = b => { b.innerHTML = icon(set.sound ? "sound" : "mute"); b.setAttribute("aria-pressed", String(set.sound)); b.title = set.sound ? "Sound is on" : "Sound is off"; };
// in the corner of the table that is free. Keeps its place while the table beside it is drawn again
function button(home) { const f = home && home.parentElement; if (!f || !f.classList.contains("tb-felt") || $(".hear", f)) return; const b = document.createElement("button"); b.type = "button"; b.className = "hear"; b.setAttribute("aria-label", "Sound"); face(b); b.onclick = () => change("sound", !set.sound); f.append(b); }
// the rows for the table settings
const STEPS = [[false, "Off"], [.5, "Soft"], [true, "Normal"], [1.6, "Loud"]], lit = (k, v) => String(v === false ? !set[k] : set[k] && (!(k in vol) || vol[k] === +v));
// in the Mac app the people at the tables have a voice (speak.js), and Sol, the coach, as soon as you two have met
const talks = () => !!window.Speak && window.Speak.here() && !!window.Mentor && window.Mentor.tab() === "Sol";
const rows = () => `${row("sound", "Sound")}${still.matches ? '<p class="note explain">Your device asks for less motion, so cards and chips do not fly here.</p>' : row("moves", "Movement")}${window.Speak && window.Speak.here() ? row("people", "Their voices") : ""}${talks() ? row("voice", "Sol's voice") : ""}${window.Air && window.Air.here() ? row("air", "The place") + row("music", "Music") + window.Radio.line() : ""}`, row = (k, n, words) => `<div class="choice"><span>${n}${words ? `<small>${words}</small>` : ""}</span><div class="st-chips wrap" role="group" aria-label="${n}">${(k in vol ? STEPS : [[true, "On"], [false, "Off"]]).map(([v, t]) => `<button type="button" data-feel="${k}:${v}" aria-pressed="${lit(k, v)}">${t}</button>`).join("")}</div></div>`;
// on: true or false, or how loud
const said = t => t === "false" ? false : t === "true" ? true : +t;
function change(what, on) {
  if (typeof on === "number") { vol[what] = on; on = true; } set[what] = on; try { localStorage.setItem(KEY, JSON.stringify({ ...set, loud: vol })); } catch (e) {} $$(".hear").forEach(face); $$(`[data-feel^="${what}:"]`).forEach(b => b.setAttribute("aria-pressed", lit(what, said(b.dataset.feel.slice(what.length + 1)))));
  if (what === "sound" && out) out.gain.setTargetAtTime(.8 * vol.sound, ctx.currentTime, .04);
  if ((what === "sound" || what === "air") && window.Air) if (on) { window.Air.look(); window.Air.level(.3); } else window.Air.stop(.2);
  if ((what === "sound" || what === "music") && window.Radio) { if (on) { window.Air.look(); window.Radio.level(); } else window.Radio.pause(.2); if (what === "music") $$(".beat-line").forEach(e => { e.hidden = !on; }); }
  if ((what === "sound" || what === "voice" || what === "people") && !on && window.Speak) window.Speak.stop(); if (what !== "sound" && what !== "moves") return;
  if (what === "moves" && window.Looks) window.Looks.again(); if (what === "moves") $$(".tbl,.duel .felt").forEach(el => { el.classList.toggle("fly", flies()); el.classList.toggle("calm", !on); }); else if (on) { wake(); load().then(() => play("chips")); } else if (ctx && ctx.state === "running") ctx.suspend();
}
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-feel]"); if (!b) return; const [k, t] = b.dataset.feel.split(":"), v = said(t); change(k, k in vol && v ? +v : v);
  // whoever chooses how loud a voice is hears it at once
  const S = v && set.sound && window.Speak, T = window.Tables && window.Tables.X && window.Tables.X.T; if (S && k === "voice") S.say("I am here. Pretend that I am not."); if (S && k === "people") S.seat(T ? T.seats[1] : { who: "joy", name: "Joy" }, "Let's play."); });
document.addEventListener("keydown", e => { if (!e.key || e.key.toLowerCase() !== "m" || e.repeat || e.metaKey || e.ctrlKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && e.target.type !== "range" || $("dialog[open]") || !$(".hear")) return; e.preventDefault(); change("sound", !set.sound); });
window.Feel = { sting, free, get piece() { return now && now.name; }, speak, mark, duel, rows, change, load, heard, about: () => ({ ready: !!tape, zero, state: ctx ? ctx.state : "silent", heard, rang }), get ready() { return !!tape; }, get sound() { return set.sound; }, get voice() { return set.voice; }, get people() { return set.people; }, get air() { return set.air; }, get music() { return set.music; }, vol: k => vol[k], room, stay, where, talks, row, still: () => still.matches, get moves() { return set.moves; } };
})();
