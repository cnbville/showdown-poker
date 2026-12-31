/* Music at the tables, for whoever wants it: the beats of the back room, one after the other. They lie in the Mac app already (backroom/data), so nothing more has to be fetched.
   It is off until somebody switches it on (feel.js). It plays wherever a place can be heard (air.js), goes on at the next table where it stopped, steps back when somebody speaks, and goes behind a door when everybody is all in. */
(function () {
"use strict";
const { $$, esc } = window.UI, DIR = "backroom/data/", F = () => window.Feel, LOUD = .4, OPEN = 16000, SHUT = 420, KEEP = 5 * 60e3; // SHUT: what comes through a closed door, in hertz. KEEP: a beat needs 32 MB of memory while it waits, so it goes after a while
let list = null, order = [], last = "", now = null, kept = null, next = null, busy = false, wanted = false, still = false, talking = false, timer = 0;
const may = () => wanted && window.Air.here() && F().sound && F().music, decode = b => { const C = window.OfflineAudioContext || window.webkitOfflineAudioContext; return new Promise((ok, no) => { const p = new C(2, 1, 32000).decodeAudioData(b, ok, no); if (p && p.catch) p.catch(no); }); }, get = f => fetch(DIR + f).then(r => { if (!r.ok) throw new Error(f + " " + r.status); return r; }), load = b => get(b.file + ".mp3").then(r => r.arrayBuffer()).then(decode);
// every beat comes once before the first one comes back, in a new order each time
function choose() {
  if (!order.length) { const l = list.map((s, i) => i); while (l.length) order.push(l.splice(Math.floor(Math.random() * l.length), 1)[0]); if (order.length > 1 && list[order[0]].name === last) order.push(order.shift()); }
  return list[order.shift()];
}
const ready = () => next || (next = (async () => { if (!list) list = (await (await get("songs.json")).json()).songs; const b = choose(); return { b, buf: await load(b) }; })().catch(e => { next = null; throw e; }));
const loud = () => LOUD * F().vol("music") * (talking && !still ? .45 : 1), door = () => still ? SHUT : OPEN, name = () => now ? now.b.name : "", tell = () => $$("[data-beat-name]").forEach(e => { e.textContent = name(); });
function level(s = .3) { const C = now && F().room(); if (!C) return; const t = C.ctx.currentTime; for (const [p, v] of [[now.bus.gain, loud()], [now.door.frequency, door()]]) { p.cancelScheduledValues(t); p.setTargetAtTime(v, t, s); } }
// from: where in the beat it begins
function play(C, { b, buf }, from) {
  const x = C.ctx, t = x.currentTime + .05, s = x.createBufferSource(), g = x.createGain(), d = x.createBiquadFilter(), bus = x.createGain(), me = now = { b, buf, s, g, bus, door: d, at: t, from };
  s.buffer = buf; d.type = "lowpass"; d.Q.value = .4; d.frequency.value = door(); bus.gain.value = loud(); g.gain.value = 0; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + (from ? 1.2 : .02)); s.connect(g); g.connect(d); d.connect(bus); bus.connect(C.out); s.start(t, from); last = b.name; F().stay(true, "music"); tell();
  s.onended = () => { bus.disconnect(); if (now === me) { now = null; tell(); go(); } }; clearTimeout(timer); timer = setTimeout(() => { if (now === me) ready().catch(() => {}); }, Math.max(0, buf.duration - from - 15) * 1000); // the next one is made ready shortly before
}
async function go() {
  if (now || busy || !may() || !F().room()) return; busy = true; let x = null; // before the first click nothing may be heard
  try { if (kept) { x = kept; if (!x.buf) x.buf = await load(x.b); } else { x = await ready(); x.pos = last ? 0 : Math.max(0, (x.b.drop || 0) - 2.4); } } // the very first one begins shortly before its drums
  catch (e) { console.warn("radio", e); } busy = false;
  const C = x && !now && may() && F().room(); if (!C) return; if (x === kept) kept = null; else next = null; play(C, x, x.pos);
}
function pause(s = .4) {
  const n = now; now = null; clearTimeout(timer); F().stay(false, "music"); if (!n) return; const C = F().room(), t = C ? C.ctx.currentTime : n.at, pos = n.from + Math.max(0, t - n.at); tell();
  if (pos < n.buf.duration - 4) kept = { b: n.b, buf: n.buf, pos }; timer = setTimeout(() => { if (kept) kept.buf = null; next = null; }, KEEP);
  if (C) { n.g.gain.cancelScheduledValues(t); n.g.gain.setTargetAtTime(0, t, s / 3); } try { n.s.stop(t + s * 2); } catch (e) {}
}
function skip() { pause(.25); kept = null; return go(); }
// air.js says whether there is a place to be heard now, whether everybody is all in, and whether somebody speaks
function look(yes) { wanted = yes; if (may()) go(); else if (now) pause(); }
function duck(a, b, s) { still = a; talking = b; level(s); }
document.addEventListener("click", e => { if (e.target.closest && e.target.closest("[data-beat]")) skip(); });
// under the row with the loudness of the music: which beat this is, and a button for the next one
const line = () => `<p class="note beat-line"${F().music ? "" : " hidden"}><button type="button" class="st-btn glass small" data-beat>Next beat</button><span data-beat-name>${esc(name())}</span></p>`;
window.Radio = { look, duck, level, pause, skip, line, get now() { return now && { name: now.b.name, from: now.from, sec: now.buf.duration, door: door(), loud: loud() }; } };
})();
