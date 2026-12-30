// Vera's life: she breathes, blinks, looks, thinks, deals, bets, knocks, wins and loses.
// Nothing in here ever asks which cards are hidden: what she does comes from what everybody at the table can see.
import * as T from './lib/three.module.js';
import { Spring, FELT } from './vera.js';
import { clamp, lerp, smooth, ease, rnd, pick } from './move.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), SIDES = ['l', 'r'];
const mirror = h => ({ ...h, p: V(-h.p.x, h.p.y, h.p.z), f: V(-h.f.x, h.f.y, h.f.z), n: V(-h.n.x, h.n.y, h.n.z), pole: V(-h.pole.x, h.pole.y, h.pole.z) });
const hand = (p, f, n, curl, o = {}) => ({ p: V(...p), f: V(...f).normalize(), n: V(...n).normalize(), curl: curl.slice(), spread: o.spread || 0, pole: V(...(o.pole || [.85, -.55, -.25])), lay: o.lay == null ? 1 : o.lay, h: o.h || .009 });
// her left hand (on the right in the picture); the right one is the mirror image
export const POSES = {
  rest: hand([.150, .80, -.425], [-.50, -.24, 1], [.10, 1, .30], [.30, .34, .40, .46, .52]),
  flat: hand([.155, .79, -.43], [-.40, -.14, 1], [.05, 1, .18], [.10, .12, .13, .15, .18], { spread: .5 }),
  loose: hand([.165, .80, -.44], [-.75, -.20, .8], [.25, 1, .25], [.45, .55, .68, .80, .92]),
  fold: hand([.075, .80, -.455], [-.92, -.12, .42], [.16, 1, .18], [.35, .40, .44, .50, .56]),
  fist: hand([.135, .83, -.40], [-.35, -.50, 1], [.05, .9, .55], [.75, 1.25, 1.35, 1.40, 1.45], { lay: 0 }),
  chin: hand([.075, 1.045, -.735], [-.32, .86, -.10], [.62, .10, .75], [.35, .55, .95, 1.15, 1.25], { lay: 0, pole: [.55, -1, .25] }),
  open: hand([.215, .90, -.44], [.20, .10, 1], [-.35, -.80, .30], [.15, .18, .25, .32, .38], { lay: 0, spread: .6 }),
};
const FACE = {
  calm: { mouthSmileLeft: .10, mouthSmileRight: .05 },
  flat: { mouthPressLeft: .14, mouthPressRight: .14, browDownLeft: .08, browDownRight: .08 },
  smirk: { mouthSmileLeft: .52, mouthSmileRight: .12, mouthDimpleLeft: .35, eyeSquintLeft: .28, eyeSquintRight: .14, browOuterUpLeft: .34, cheekSquintLeft: .2 },
  smile: { mouthSmileLeft: .50, mouthSmileRight: .46, eyeSquintLeft: .30, eyeSquintRight: .30, cheekSquintLeft: .30, cheekSquintRight: .30, browInnerUp: .10 },
  laugh: { mouthSmileLeft: .78, mouthSmileRight: .74, jawOpen: .20, eyeSquintLeft: .60, eyeSquintRight: .60, cheekSquintLeft: .55, cheekSquintRight: .55, browInnerUp: .22, mouthUpperUpLeft: .22, mouthUpperUpRight: .22 },
  think: { browDownLeft: .34, browDownRight: .22, eyeSquintLeft: .24, eyeSquintRight: .24, mouthPucker: .20, mouthLeft: .20 },
  doubt: { browOuterUpRight: .55, browInnerUp: .12, browDownLeft: .32, eyeSquintLeft: .30, mouthLeft: .18, mouthPressLeft: .22, mouthPressRight: .22 },
  surprise: { browInnerUp: .48, browOuterUpLeft: .50, browOuterUpRight: .50, eyeWideLeft: .42, eyeWideRight: .42, jawOpen: .07 },
  sour: { browDownLeft: .42, browDownRight: .42, mouthPressLeft: .42, mouthPressRight: .42, noseSneerLeft: .18, noseSneerRight: .14, mouthFrownLeft: .24, mouthFrownRight: .24 },
  sad: { browInnerUp: .46, mouthFrownLeft: .34, mouthFrownRight: .34, eyeSquintLeft: .10, eyeSquintRight: .10 },
  brow: { browOuterUpLeft: .62, browInnerUp: .10, mouthSmileLeft: .22, mouthDimpleLeft: .15 },
};
export class Act {
  constructor(vera, clock, spots) {
    this.v = vera; this.clock = clock; this.spots = spots; const S = (x, f, z) => new Spring(x, f, z);
    this.b = { lean: S(.10, .85, 1), twist: S(0, .9, 1), side: S(0, .8, 1), sl: S(0, 2.2, .9), sr: S(0, 2.2, .9), roll: S(0, 1.1, .9), nodP: S(0, 2.6, .8), nodY: S(0, 2.0, .8) }; this.head = { yaw: S(0, 1.45, .92), pitch: S(0, 1.45, .92) };
    this.eye = { x: 0, y: 0, tx: 0, ty: 0 }; this.jit = { x: 0, y: 0, at: 0 }; this.gaze = V(0, 1.3, 1); this.gazeName = 'you'; this.look('you'); this.mood = 'calm'; this.moodK = 1; this.f = {}; this.speech = {}; this.blinkT = 9; this.nextBlink = 1.5; this.lid = .13; this.t = rnd(100); this.busy = { l: null, r: null }; this.swayV = V(); this.last = null; this.hoop = { l: [S(0, 1.6, .16), S(0, 1.6, .16)], r: [S(0, 1.6, .16), S(0, 1.6, .16)] }; this.lively = 1; this.talkK = 0; this.auto = true; this.nextIdle = 4; this.reachAdd = S(0, 1.0, 1);
    this.h = { l: this.copy(POSES.rest), r: mirror(this.copy(POSES.rest)) }; this.eyes = clock;
  }
  copy(h) { return { ...h, p: h.p.clone(), f: h.f.clone(), n: h.n.clone(), pole: h.pole.clone(), curl: h.curl.slice() }; }
  pose(name, s) { const h = typeof name === 'string' ? POSES[name] : name; return s === 'l' || (typeof name !== 'string' && !name.mirror) ? this.copy(h) : mirror(this.copy(h)); }
  // ---- eyes and face
  look(at, quick = false) { this.gazeName = at; this.quick = quick; const p = typeof at === 'string' ? this.spots[at] : at; const to = typeof p === 'function' ? p() : p; if (to.distanceTo(this.gaze) > .35 && Math.random() < .55 && this.blinkT > .3) this.blink(); this.gaze.copy(to); }
  blink() { this.blinkT = 0; }
  feel(mood, k = 1, hold = 0) { this.mood = mood; this.moodK = k; const id = this.moodId = (this.moodId || 0) + 1; if (hold) this.clock.wait(hold).then(() => { if (this.moodId === id) this.feel('calm'); }); }
  nod(k = .10) { this.b.nodP.v += k * 14; } shake(k = .10) { this.b.nodY.v += k * 13; this.clock.wait(.22).then(() => { this.b.nodY.v -= k * 24; }); this.clock.wait(.46).then(() => { this.b.nodY.v += k * 14; }); }
  // ---- hands: goes to a pose on a soft arc, the fingers a little later than the wrist
  to(s, goal, d = .5, o = {}) {
    const g = this.pose(goal, s), h = this.h[s], a = this.copy(h), id = this.busy[s] = {}, dist = a.p.distanceTo(g.p), lift = o.lift == null ? Math.min(.05, dist * .22) : o.lift; if (o.by) g.p.add(o.by);
    return this.clock.go(d, (k, t) => { if (this.busy[s] !== id) return; h.p.lerpVectors(a.p, g.p, k); h.p.y += lift * Math.sin(Math.PI * k); h.f.lerpVectors(a.f, g.f, k).normalize(); h.n.lerpVectors(a.n, g.n, k).normalize(); h.pole.lerpVectors(a.pole, g.pole, k); const c = ease.soft(clamp((t - .12) / .88)), open = Math.sin(Math.PI * t) * (o.open || 0); for (let i = 0; i < 5; i++) h.curl[i] = lerp(a.curl[i], g.curl[i], c) - open * .3; h.spread = lerp(a.spread, g.spread, k); h.lay = g.lay && t > .82 || (a.lay && g.lay && lift < .012) ? 1 : 0; h.h = lerp(a.h, g.h, k); if (t >= 1) { h.lay = g.lay; if (this.busy[s] === id) this.busy[s] = null; } }, o.ease || ease.both);
  }
  rest(s, d = .55, name = 'rest') { return this.to(s, name, d); }
  both(name, d = .55) { return Promise.all([this.to('l', name, d), this.to('r', name, d)]); }
  // how far she has to bend over the table for what her hands do
  reach() { let k = 0; for (const s of SIDES) { const p = this.h[s].p; k = Math.max(k, clamp((p.z + .40) / .34, 0, 1.25)); } return k; }

  // ---- what she does when nothing happens
  idle(dt) {
    this.nextIdle -= dt; if (this.nextIdle > 0 || !this.auto) return; this.nextIdle = rnd(3.5, 8.5); const free = !this.busy.l && !this.busy.r, q = Math.random();
    if (q < .28) { const w = pick(['board', 'pot', 'yourchips', 'deck']); this.look(w); this.clock.wait(rnd(.7, 1.5)).then(() => this.auto && this.look('you')); }
    else if (q < .42) { this.b.side.to = rnd(-.05, .05); this.b.roll.to = rnd(-.07, .07); }
    else if (q < .58 && free) this.drum(pick(SIDES)); else if (q < .72 && free) { const s = pick(SIDES); this.rest(s, .7, pick(['rest', 'flat', 'loose', 'rest'])); }
    else if (q < .82) { this.b.sl.to = this.b.sr.to = .05; this.clock.wait(.5).then(() => { this.b.sl.to = this.b.sr.to = 0; }); } else this.b.lean.to = rnd(.07, .16);
  }
  async drum(s, times = 1) { const id = this.busy[s] = {}, h = this.h[s], base = h.curl.slice(); for (let n = 0; n < times; n++) for (const i of [4, 3, 2, 1]) { this.clock.go(.16, k => { if (this.busy[s] === id) h.curl[i] = base[i] - .22 * Math.sin(Math.PI * k); }, ease.line).then(() => this.sound && this.sound('tick', .25)); await this.clock.wait(.085); } await this.clock.wait(.2); if (this.busy[s] === id) this.busy[s] = null; }

  update(dt) {
    const v = this.v, P = v.pose, b = this.b; this.t += dt; const t = this.t, n = (f, o) => Math.sin(t * f + o) * .6 + Math.sin(t * f * 1.93 + o * 2.1) * .4; this.idle(dt);
    const breath = .5 - .5 * Math.cos(t * 1.55 + .3 * Math.sin(t * .31)), L = this.lively;
    const rc = this.reachAdd.x; this.reachAdd.to = this.reach() * .42; this.reachAdd.step(dt); for (const k in b) if (k !== 'nodP' && k !== 'nodY') b[k].step(dt); b.nodP.step(dt); b.nodY.step(dt);
    P.breath = breath; P.lean = b.lean.x + rc + .010 * n(.42, 1) * L; P.twist = b.twist.x + .016 * n(.33, 4) * L; P.side = b.side.x + .010 * n(.27, 2) * L; P.shrug.l = b.sl.x; P.shrug.r = b.sr.x;
    // where the eyes go, the head follows more slowly and not all the way
    const p = typeof this.gazeName === 'string' ? this.spots[this.gazeName] : null; if (typeof p === 'function') this.gaze.copy(p());
    v.body(); v.group.updateMatrixWorld(true); const H = v.headPos(), d = this.gaze.clone().sub(H.add(V(0, .06, .05))), yaw = Math.atan2(d.x, d.z), pitch = -Math.atan2(d.y, Math.hypot(d.x, d.z)), far = Math.hypot(yaw, pitch);
    this.head.yaw.to = yaw * (far > .30 ? .72 : .52); this.head.pitch.to = clamp(pitch * (pitch > 0 ? .62 : .55), -.4, .62); this.head.yaw.step(dt); this.head.pitch.step(dt);
    const N = P.neck; N.yaw = this.head.yaw.x + b.nodY.x + .012 * n(.51, 7) * L - P.twist * .5; N.pitch = this.head.pitch.x + b.nodP.x + .010 * n(.44, 3) * L + this.talkK * .018 * n(5.1, 1); N.roll = b.roll.x + .012 * n(.37, 5) * L + this.talkK * .012 * n(3.7, 2);
    // small jumps, as every eye makes them
    this.jit.at -= dt; if (this.jit.at < 0) { this.jit.at = rnd(.35, 1.7); this.jit.x = rnd(-.014, .014); this.jit.y = rnd(-.010, .010); }
    v.body(); v.group.updateMatrixWorld(true); const inv = v.bones.head.getWorldQuaternion(new T.Quaternion()).invert(), rate = 1 - Math.exp(-dt * 46); let downNow = 0;
    for (const s of SIDES) { const q = this.gaze.clone().sub(v.eyePos(s)).applyQuaternion(inv), y = clamp(Math.atan2(q.x, q.z) + this.jit.x, -.46, .46), x = clamp(-Math.atan2(q.y, Math.hypot(q.x, q.z)) + this.jit.y, -.30, .42); const e = P.eyes[s]; e[0] += (y - e[0]) * rate; e[1] += (x - e[1]) * rate; downNow += e[1] / 2; }
    // lids: they rest a little lower than wide open, follow the look down, and blink
    this.nextBlink -= dt; if (this.nextBlink < 0) { this.blink(); this.nextBlink = Math.random() < .12 ? .32 : rnd(1.9, 5.6); } this.blinkT += dt; const bt = this.blinkT, bl = bt < .075 ? smooth(bt / .075) : bt < .115 ? 1 : bt < .27 ? 1 - smooth((bt - .115) / .155) : 0;
    const F = v.face, want = FACE[this.mood] || FACE.calm, talk = this.talkK; const kf = 1 - Math.exp(-dt * 9), kt = 1 - Math.exp(-dt * 26);
    for (const m of v.names) { if (m.startsWith('blinkMid')) continue; const base = (want[m] || 0) * this.moodK, sp = this.speech[m] || 0, mouth = /^(mouth|jaw)/.test(m); this.f[m] = (this.f[m] || 0) + (base * (mouth ? 1 - .45 * talk : 1) - (this.f[m] || 0)) * kf; this.f['s' + m] = (this.f['s' + m] || 0) + (sp - (this.f['s' + m] || 0)) * kt; F[m] = this.f[m] + this.f['s' + m]; }
    const wide = F.eyeWideLeft || 0, rest = clamp(this.lid - wide * .3 + clamp(downNow, -.1, .5) * .95, 0, .72), blk = lerp(rest, 1, bl); F.eyeBlinkLeft = F.eyeBlinkRight = blk; F.browInnerUp = (F.browInnerUp || 0) + (this.browTalk || 0);
    // hands last, they hold on to the table while the body moves
    for (const s of SIDES) { const h = this.h[s]; const q = { ...h, p: h.p.clone(), curl: h.curl.map((c, i) => c + .018 * n(.7 + i * .13, i * 2 + (s === 'l' ? 0 : 5))) }; h.lay ? v.lay(s, q, FELT + h.h) : v.arm(s, q); this.h[s].at = q.p; } v.group.updateMatrixWorld(true); v.finish();
    // hair and hoops come after the head
    const now = v.headPos().add(V(0, .05, 0)), hq = v.bones.head.getWorldQuaternion(new T.Quaternion()); if (this.last && dt > 0) { const vel = now.clone().sub(this.last.p).divideScalar(dt), spin = hq.clone().multiply(this.last.q.clone().invert()), an = V(spin.x, spin.y, spin.z).multiplyScalar(2 / dt); if (spin.w < 0) an.negate(); const push = V(-(an.y * 1) * .35 - vel.x * 1.0, 0, an.x * .30 - vel.z * 1.0).applyQuaternion(hq.clone().invert()); push.multiplyScalar(.022).clampLength(0, .020); this.swayS = this.swayS || [new Spring(0, 1.9, .28), new Spring(0, 1.9, .28)]; this.swayS[0].to = push.x; this.swayS[1].to = push.z; v.u.sway.value.set(this.swayS[0].step(dt), 0, this.swayS[1].step(dt)); const down = V(0, -1, 0).applyQuaternion(hq.clone().invert()); for (const s of SIDES) { const o = this.hoop[s]; o[0].to = Math.atan2(-down.z, -down.y) - push.z * 18; o[1].to = Math.atan2(down.x, -down.y) + push.x * 18; v.hoops[s].rotation.set(clamp(o[0].step(dt), -.6, .6), 0, clamp(o[1].step(dt), -.35, .35)); } } this.last = { p: now, q: hq };
  }
}
