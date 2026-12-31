// Puts the room together, then lets the evening begin. The page can be tried without a person: ?auto=1 plays by itself (tools of make/).
import * as T from './lib/three.module.js';
import { Stage, envMap } from './stage.js';
import { makeRoom, makeTable, makeLamp } from './room.js';
import { makeAir } from './air.js';
import { numbers } from './pack.js';
import { makeVera } from './vera.js';
import { Act } from './act.js';
import { Clock, rnd } from './move.js';
import { Cards } from './cards.js';
import { Chips } from './chips.js';
import { Play, SPOT } from './play.js';
import { Cam } from './cam.js';
import { Sound } from './sound.js';
import { Voice } from './voice.js';
import { Talk } from './talk.js';
import { Hud, $ } from './hud.js';
import { Brain } from './brain.js';
import { Game, fresh } from './game.js';
const q = new URLSearchParams(location.search), TEST = q.has('test'), SCHOOL = q.has('school') && parent !== window && parent.Backroom, body = document.body, calm = matchMedia('(prefers-reduced-motion: reduce)');
const keep = { get(k) { try { return JSON.parse(localStorage.getItem('backroom-' + k)); } catch { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem('backroom-' + k) : localStorage.setItem('backroom-' + k, JSON.stringify(v)); } catch { /* then it is forgotten */ } } };
if (SCHOOL) { const log = console.log; console.log = (...a) => { log(...a); SCHOOL.note(a.join(' ')); }; }   // in the app nobody sees the console, but the app keeps a log
const fail = e => console.log('FAIL', `${e.message} ${e.stack || ''}`);
function trouble(t, word = 'Load again', go = () => location.reload()) { const e = $('trouble'), b = e.lastElementChild; e.firstElementChild.textContent = t; b.hidden = !word; b.textContent = word; b.onclick = go; e.hidden = false; $('load').hidden = true; body.classList.add('stuck'); }

// ---- fetching, with a bar that shows what has really come
const SIZE = { 'data/vera.bin.json': 7683, 'data/skin.png': 2406, 'data/skin-r.png': 1491, 'data/sounds.wav': 1674, 'data/env-face.bin.json': 1398, 'data/env-table.bin.json': 1398, 'data/felt.png': 639, 'data/leather.png': 534, 'data/back.jpg': 278, 'data/lut.bin.json': 383, 'data/cards.webp': 183, 'data/walnut.jpg': 99, 'data/chairs.webp': 62, 'data/archivo.woff2': 103 }, all = Object.values(SIZE).reduce((a, b) => a + b), got = {}; let built = 0;
const mark = n => performance.mark && performance.mark('room ' + n);
const show = () => { const k = .6 * Math.min(1, Object.keys(got).reduce((a, n) => a + got[n], 0) / all) + .4 * built; $('load').querySelector('i').style.transform = `scaleX(${k})`; $('load').lastElementChild.textContent = k > .999 ? 'Dimming the lights' : `Loading the room, ${Math.round(k * 100)}%`; };
async function get(path, quiet) {
  const r = await fetch(path); if (!r.ok) throw new Error(path + ' ' + r.status); if (quiet || !r.body || !SIZE[path]) { const b = await r.arrayBuffer(); if (SIZE[path]) { got[path] = SIZE[path]; show(); } return b; }
  const rd = r.body.getReader(), parts = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; got[path] = Math.min(SIZE[path], n / 1000); show(); } const o = new Uint8Array(n); let at = 0; for (const p of parts) { o.set(p, at); at += p.length; } got[path] = SIZE[path]; show(); return o.buffer;
}
const count = async path => numbers(await get(path));
const pic = (path, color) => new Promise((ok, no) => new T.TextureLoader().load(path, t => { t.colorSpace = color ? T.SRGBColorSpace : T.NoColorSpace; t.anisotropy = 8; got[path] = SIZE[path] || 0; show(); ok(t); }, undefined, () => no(new Error(path))));

async function open() {
  const sound = new Sound(), canvas = $('room'); let stage; const font = document.fonts.load('800 40px Archivo').catch(() => {}).then(() => { got['data/archivo.woff2'] = 103; show(); });
  const lut = await count('data/lut.bin.json'); try { stage = new Stage(canvas, lut); } catch (e) { console.log('no 3D', e.message); if (SCHOOL) trouble('This Mac cannot draw the room in 3D. All the other tables work as before.', 'Back to the tables', () => SCHOOL.leave()); else trouble('This browser cannot draw the room, because WebGL 2 is switched off or missing. A newer Safari or Chrome can.', ''); return; }
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); trouble('The picture is gone, because the computer needed its memory for something else. Load it again: your chips are kept from the last finished hand.'); });
  const noises = sound.load(get).catch(e => console.log('no sound', e.message)), [bones, face, table, room, map, rough, back, leather, felt, walnut, chairs, sheet] = await Promise.all([Promise.all([get('data/vera.json'), count('data/vera.bin.json')]), count('data/env-face.bin.json'), count('data/env-table.bin.json'), fetch('data/room.json').then(r => r.json()), pic('data/skin.png', 1), pic('data/skin-r.png'), pic('data/back.jpg'), pic('data/leather.png'), pic('data/felt.png'), pic('data/walnut.jpg', 1), pic('data/chairs.webp'), pic('data/cards.webp', 1)]); await Promise.all([font, noises]); mark('files');
  const env = envMap(stage, face, 512), envT = envMap(stage, table, 512), S = stage.scene, vera = await makeVera(stage, env, { map, rough }, bones); S.add(vera.group);
  const walls = makeRoom(stage, { back, chairs }, room); makeTable(stage, envT, { leather, felt, walnut }); const lamp = stage.turns = makeLamp(stage, envT), air = makeAir(stage), spot = (color, k, x, y, z) => { const l = new T.PointLight(color, k); l.position.set(x, y, z); S.add(l); return l; }, sign = spot(0xff2438, 2.6, -1.45, 1.62, -2.1); spot(0xff9a45, 3, 1.55, 1.75, -2.0); spot(0x7f9fe0, 1.6, -2.6, 2.0, .4);
  lamp.watch = () => [vera.headPos(), vera.eyePos('l'), vera.eyePos('r')];
  const clock = new Clock(), cam = new Cam(stage), hud = new Hud(cam), at = (x, y, z) => new T.Vector3(x, y, z), act = new Act(vera, clock, { you: () => stage.camera.position, board: at(0, .76, .04), pot: at(-.21, .78, -.12), cards: at(0, .77, -.35), hers: at(.27, .78, -.36), yourchips: at(-.24, .78, .2), deck: at(-.25, .77, -.33), yourcards: at(0, .82, .27), away: at(-1.2, 1.75, .6), bar: at(1.25, 1.30, .5), lamp: at(.02, 1.62, -.12) }), cards = new Cards(stage, clock, sheet, envT), chips = new Chips(stage, clock, envT), noise = (n, v, p) => sound.play(n, v, p); act.sound = (n, v) => noise(n, v, SPOT.her);
  const play = new Play({ stage, clock, act, cards, chips, sound: noise, env: envT }), voice = new Voice({ clock, act, sound, show: (t, d) => hud.say(t, d) }), talk = new Talk({ voice, keep, hud }), game = new Game({ clock, act, play, cam, hud, sound, voice, talk, brain: new Brain(TEST && !q.has('brain')) }); voice.load(get); hud.click = () => noise('ui', .8);

  // ---- settings
  const set = { voice: 1, table: 1, music: .7, coach: true, still: calm.matches, save: false, mute: false, ...keep.get('set') }; let hush = !!(SCHOOL && parent.Feel && !parent.Feel.sound); // whoever has switched off the sound of the school hears nothing in here either, until the button in here says otherwise
  const quiet = () => set.mute || hush, apply = () => { sound.set('voice', set.voice); sound.set('table', set.table); sound.set('music', set.music); sound.quiet(quiet()); game.coach = set.coach; game.still = cam.calm = set.still; stage.saving(set.save); $('b-mute').setAttribute('aria-pressed', quiet()); }, change = (k, v) => { set[k] = v; keep.set('set', set); apply(); };
  for (const k of ['voice', 'table', 'music']) { const e = $('v-' + k), line = () => e.style.setProperty('--at', e.value); e.value = set[k]; line(); e.addEventListener('input', () => { line(); change(k, +e.value); }); e.addEventListener('change', () => { if (k === 'table') noise('chips', .8); }); } $('o-coach').checked = set.coach; $('o-coach').onchange = e => change('coach', e.target.checked); $('o-calm').checked = set.still; $('o-calm').onchange = e => change('still', e.target.checked); $('o-save').checked = set.save; $('o-save').onchange = e => change('save', e.target.checked);
  let song = 0; sound.onBeat = (n, beat) => { $('beat').textContent = n; const e = $('song'); e.lastElementChild.textContent = n; e.style.setProperty('--beat', (beat || .9) + 's'); clearTimeout(song); if (set.music > .02 && !quiet()) { e.classList.add('on'); song = setTimeout(() => e.classList.remove('on'), 7000); } }; $('b-skip').onclick = hud.onSkip = () => { if (sound.radio && sound.radio.skip()) noise('ui', .8); };
  $('b-mute').onclick = hud.onMute = () => { const off = quiet(); hush = false; change('mute', !off); }; $('b-full').onclick = () => { if (SCHOOL) return SCHOOL.full(); const d = document, on = d.fullscreenElement || d.webkitFullscreenElement, f = on ? d.exitFullscreen || d.webkitExitFullscreen : d.documentElement.requestFullscreen || d.documentElement.webkitRequestFullscreen; if (f) try { const p = f.call(on ? d : d.documentElement); p && p.catch && p.catch(() => {}); } catch { /* not allowed here */ } }; if (!SCHOOL && !(document.fullscreenEnabled || document.webkitFullscreenEnabled)) $('b-full').hidden = true; apply();

  // ---- the window
  const fit = () => { const w = innerWidth, h = innerHeight, small = w <= 820; play.near = small ? .062 : 0; stage.resize(w, h); cam.wide(w, h); stage.camera.clearViewOffset(); if (small) stage.camera.setViewOffset(w, h, 0, h * (body.classList.contains('at-title') ? .16 : .10), w, h); stage.camera.updateProjectionMatrix(); }; addEventListener('resize', fit); body.classList.add('at-title'); fit();
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') cam.look(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1); }); const rush = on => { clock.speed = on && !hud.pick ? 2.6 : 1; }; hud.hurry = rush; canvas.addEventListener('pointerdown', () => { if (!body.classList.contains('at-title')) rush(true); }); addEventListener('pointerup', () => rush(false)); document.addEventListener('visibilitychange', () => sound.sleep(document.hidden));

  // ---- one picture after the other
  let last = 0, t = 0, flick = 3, neon = 0, pics = 0, since = 0, rate = 0; const sway = at(0, 0, 0), base = [lamp.light.position.clone(), lamp.key.position.clone()], head = at(0, 0, 0);
  const step = dt => {
    clock.tick(dt); t += dt; voice.update(dt); act.groove = sound.radio && set.music > .02 && !quiet() ? sound.radio.pulse() : null; act.update(dt); play.update(); cam.update(dt);
    // the lamp hangs on a cord and is never quite still; the sign has a bad contact
    const a = .0035 + .012 * Math.exp(-t / 9); sway.set(a * Math.sin(t * 1.87), 0, a * .7 * Math.sin(t * 1.63 + 1)); lamp.group.position.x = sway.x; lamp.group.position.z = -.10 + sway.z; lamp.light.position.copy(base[0]).add(sway); lamp.key.position.copy(base[1]).add(sway);
    flick -= dt; if (flick < 0 && !cam.calm) { flick = Math.random() < .5 ? rnd(.05, .16) : rnd(6, 26); neon = Math.random() < .6 ? rnd(.35, 1) : 0; if (neon > .3) sound.buzz(); } if (flick > .3) neon *= Math.exp(-dt * 30); walls.u.neon.value = neon; sign.intensity = 2.6 * (1 - .85 * neon); air.update(dt, cam.name); hud.place(vera.headPos(head), dt);
  };
  // the clock starts with the first picture: right after loading its time can lie before that of performance.now(), and time must never run backwards
  const loop = now => { requestAnimationFrame(loop); if (!last) last = since = now; const ms = now - last; if (ms <= (set.save ? 25 : 0)) return; last = now; const dt = Math.min(.05, ms / 1000); step(dt); stage.draw(dt); stage.pace(ms); pics++; if (now - since > 1000) { rate = Math.round(pics * 1000 / (now - since)); pics = 0; since = now; if (hud.panelOpen) $('speed').textContent = `${rate} pictures a second, ${stage.W} × ${stage.H} dots each.`; } };

  // ---- sit down. A new version of this page loads it again: then the last finished hand comes back too, also where the browser keeps nothing
  const hot = window.claude && window.claude.hot, before = await Promise.race([new Promise(ok => (hot && hot.ready ? hot.ready(d => ok(d || {})) : ok(hot && hot.data || {}))), new Promise(ok => setTimeout(ok, 1500, {}))]);
  const save = keep.get('game') || before.game, old = save && save.v === 1 && save.T && save.T.seats && save.T.seats.length === 2 && save.T.over && !save.T.end && save.T.hand ? save : null; let kept = save; game.save = over => { kept = over || game.T.end ? null : JSON.parse(JSON.stringify({ v: 1, T: game.T, stats: game.stats })); keep.set('game', kept); }; if (hot && hot.snapshot) hot.snapshot(() => (kept ? { game: kept } : {}));
  if (old) { $('lead').textContent = `Your chair is still warm. You have ${old.T.seats[0].stack} chips, Vera has ${old.T.seats[1].stack}, after ${old.T.hand} hand${old.T.hand === 1 ? '' : 's'}.`; $('sit').textContent = 'Go on playing'; $('fresh').hidden = false; }
  const sit = async T0 => { $('go').inert = true; sound.start(); noise('ui', 1); body.classList.remove('at-title'); $('title').classList.add('gone'); fit(); setTimeout(() => { $('title').hidden = true; }, 900); act.look('you'); let T = T0 ? T0.T : fresh(), s = T0 && T0.stats; for (;;) { await game.evening(T, s); T = fresh(); s = null; } };
  $('sit').onclick = () => sit(old).catch(wrong); $('fresh').onclick = () => { keep.set('game', null); sit(null).catch(wrong); }; const wrong = e => { fail(e); trouble('Something went wrong at the table. Load it again: your chips are kept from the last finished hand.'); };
  play.stacks.me.fill(old ? old.T.seats[0].stack : 200); play.stacks.she.fill(old ? old.T.seats[1].stack : 200); act.look('deck'); step(.016); mark('things'); if (!TEST) { await stage.prepare(k => { built = k; show(); }); mark('programs'); stage.measure(); mark('first picture'); } $('load').hidden = true; $('go').hidden = false; body.classList.add('ready');
  Object.assign(window, { room: { get rate() { return rate; }, stage, clock, act, play, chips, cam, hud, sound, voice, game, vera, walls, lamp, air, step, sit, SPOT } }); if (TEST) { window.ready = 1; return; } requestAnimationFrame(loop); $('sit').focus({ preventScroll: true });
}
open().catch(e => { fail(e); trouble('The room did not load completely. Please try again.'); });
