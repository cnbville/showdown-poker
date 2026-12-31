// Vera's life: she breathes, blinks, looks, thinks, deals, bets, knocks, wins and loses.
// Nothing in here ever asks which cards are hidden: what she does comes from what everybody at the table can see.
import * as T from './lib/three.module.js';
import { Spring, FELT } from './vera.js';
import { deg } from './hand.js';
import { clamp, lerp, smooth, ease, rnd, pick } from './move.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), SIDES = ['l', 'r'], tmp = V();
// ---- how a hand can lie or hold. Angles in degrees, in the space of the hand (hand.js), the same for left and right.
// at: where the wrist goes, for her left hand, the right one is the mirror image. pitch: fingers up or down, roll: the thumb side goes up, yaw: turned towards the thumb against the forearm
// f: thumb [to the side, down, turn, bend, bend], fingers [to the side, bend, bend, bend]. touch: how much each finger lies on what is below it
const REST = [[44, 24, 46, 16, 12], [4, 12, 22, 9], [0, 12, 26, 12], [-4, 13, 28, 14], [-10, 14, 26, 14]];
export const POSES = {
  rest: { at: [.166, .790, -.462], pitch: 5, roll: 7, yaw: 2, f: REST, touch: 1 },
  flat: { at: [.170, .789, -.458], pitch: 3, roll: 3, yaw: -3, f: [[52, 22, 44, 10, 6], [9, 8, 12, 5], [1, 8, 13, 6], [-7, 9, 14, 7], [-16, 10, 13, 7]], touch: 1 },
  loose: { at: [.172, .791, -.466], pitch: 7, roll: 16, yaw: 0, f: [[34, 30, 40, 26, 22], [3, 26, 42, 20], [0, 32, 52, 26], [-3, 38, 58, 30], [-6, 42, 58, 30]], touch: [1, 1, 1, 1, 1] },
  fold: { at: [.118, .789, -.476], pitch: 4, roll: 6, yaw: 16, f: [[40, 26, 46, 18, 14], [3, 14, 26, 12], [0, 15, 30, 14], [-3, 16, 32, 16], [-7, 16, 30, 16]], touch: 1 },
  chin: { at: [.062, 1.062, -.742], pitch: 62, roll: 40, yaw: 0, dir: 150, f: [[30, 30, 30, 24, 20], [2, 34, 46, 24], [0, 48, 62, 32], [-2, 56, 68, 34], [-4, 60, 68, 34]], touch: 0 },
  rail: { at: [.232, .858, -.640], pitch: -20, roll: 6, yaw: 4, f: [[36, 22, 40, 16, 12], [4, 20, 26, 12], [0, 24, 30, 14], [-3, 26, 32, 16], [-7, 28, 32, 16]], touch: 0 },
  nails: { at: [.098, .915, -.560], pitch: 58, roll: 12, yaw: 10, f: [[40, 6, 30, 10, 8], [8, 6, 12, 6], [1, 9, 15, 8], [-5, 13, 19, 10], [-12, 18, 24, 13]], touch: 0 },
  open: { at: [.215, .872, -.462], pitch: 22, roll: 96, yaw: -8, f: [[52, 12, 30, 8, 6], [10, 6, 14, 7], [2, 14, 20, 10], [-5, 20, 24, 12], [-12, 24, 24, 12]], touch: 0 },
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
// how she sits while she waits: [towards you, to the side, turned, head to the side]
const SEATS = [[.10, 0, 0, 0], [.17, .030, -.03, -.06], [.17, -.030, .03, .06], [.06, .042, .05, .05], [.06, -.042, -.05, -.05], [.12, .01, .02, .085], [.12, -.01, -.02, -.085], [.20, 0, 0, .03]];
// what her hands do while she waits: from which second on, how often
const WAITS = [['lie', 1, 3], ['drum', 2.5, 2.5], ['chips', 2, 4.5], ['rail', 4.5, 2.5], ['ear', 5, 1.8], ['chin', 7, 2.5], ['nails', 10, 2]];
const ZERO = V(), turned = h => new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(h.f, h.n, h.f.clone().cross(h.n)));
export class Act {
  constructor(vera, clock, spots) {
    this.v = vera; this.clock = clock; this.spots = spots; const S = (x, f, z) => new Spring(x, f, z);
    this.b = { lean: S(.10, .85, 1), twist: S(0, .9, 1), side: S(0, .8, 1), sl: S(0, 2.2, .9), sr: S(0, 2.2, .9), roll: S(0, 1.1, .9), nodP: S(0, 2.6, .8), nodY: S(0, 2.0, .8) }; this.head = { yaw: S(0, 1.45, .92), pitch: S(0, 1.45, .92) };
    this.eye = { x: 0, y: 0, tx: 0, ty: 0 }; this.jit = { x: 0, y: 0, at: 0 }; this.gaze = V(0, 1.3, 1); this.gazeName = 'you'; this.look('you'); this.mood = 'calm'; this.moodK = 1; this.f = {}; this.speech = {}; this.blinkT = 9; this.nextBlink = 1.5; this.lid = .13; this.t = rnd(100); this.busy = { l: null, r: null }; this.stick = { l: null, r: null }; this.swayV = V(); this.last = null; this.hoop = { l: [S(0, 1.6, .16), S(0, 1.6, .16)], r: [S(0, 1.6, .16), S(0, 1.6, .16)] }; this.lively = 1; this.talkK = 0; this.waited = 0; this.next = { eyes: 2, seat: 3, face: 5, hand: 2.5, groove: 9 }; this.lately = []; this.toys = {}; this.doing = this.leave = null; this.fixed = this.back = false; this.auto = true; this.groove = null; this.gk = 0; this.gto = .8; this.go = { lean: S(0, 1.05, 1), twist: S(0, 1.05, 1), side: S(0, 1.05, 1) }; this.held = [];
    this.h = {}; this.want = {}; for (const s of SIDES) { const g = this.want[s] = this.plan(s, 'rest'); this.h[s] = { ...g, v: V(), ex: [0, 0, 0, 0, 0], floor: FELT + .0004 }; } this.sit(true);
  }
  // ---- eyes and face
  look(at, quick = false) { this.gazeName = at; this.quick = quick; if (this.next) this.next.eyes = rnd(1.4, 3); const p = typeof at === 'string' ? this.spots[at] : at; const to = typeof p === 'function' ? p() : p; if (to.distanceTo(this.gaze) > .35 && Math.random() < .55 && this.blinkT > .3) this.blink(); this.gaze.copy(to); }
  blink() { this.blinkT = 0; }
  feel(mood, k = 1, hold = 0) { this.mood = mood; this.moodK = k; const id = this.moodId = (this.moodId || 0) + 1; if (hold) this.clock.wait(hold).then(() => { if (this.moodId === id) this.feel('calm'); }); }
  nod(k = .10) { this.b.nodP.v += k * 14; } shake(k = .10) { this.b.nodY.v += k * 13; this.clock.wait(.22).then(() => { this.b.nodY.v -= k * 24; }); this.clock.wait(.46).then(() => { this.b.nodY.v += k * 14; }); }
  // ---- hands
  // from a pose to a place: where the wrist, the forearm and the body have to be, so that the hand lies as it should
  plan(s, goal, by = null) {
    const g = typeof goal === 'string' ? POSES[goal] : goal, H = this.v.hands[s], sg = H.sg, r = this.v.rest[s], at = Array.isArray(g.at) ? V(g.at[0] * sg, g.at[1], g.at[2]) : g.at.clone(), grip = g.grip ? V(...g.grip) : V(), rad = Math.PI / 180, th = (g.pitch || 0) * rad, ro = (g.roll || 0) * rad, f = V(), n = V(), p = at.clone(); if (by) at.add(by);
    let head = g.dir != null ? g.dir * rad * -sg : -sg * .45, S = null; for (let i = 0; i < 5; i++) {
      f.set(Math.sin(head) * Math.cos(th), Math.sin(th), Math.cos(head) * Math.cos(th)); const u = V(-Math.sin(head) * Math.sin(th), Math.cos(th), -Math.cos(head) * Math.sin(th)), t = f.clone().cross(u).multiplyScalar(sg); n.copy(u).multiplyScalar(Math.cos(ro)).addScaledVector(t, -Math.sin(ro)); H.aim(f, n); p.copy(at).addScaledVector(H.x, -grip.x).addScaledVector(H.y, -grip.y).addScaledVector(H.z, -grip.z);
      if (i < 3) S = this.v.shoulders(this.seat({ [s]: p }))[s]; const [E, W] = H.bend(S, p, r.L1, r.L2, H.elbow(S, p, r.L1, r.L2, f)), arm = Math.atan2(W.x - E.x, W.z - E.z); let to = g.dir != null ? g.dir * rad * -sg : arm - sg * (g.yaw || 0) * rad; if (g.dir != null && !g.stiff) { let d = to - arm; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; to = arm + clamp(d, -.55, .55); } let d = to - head; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; head += d * .75;
    }
    const w = g.touch == null ? 1 : g.touch, on = g.on == null ? FELT : g.on, J = g.J ? g.J.map(j => j.slice()) : g.f.map(deg); if (g.tips) { H.aim(f, n); for (const i in g.tips) { const q = g.tips[i].clone().sub(p); J[i] = H.reach(+i, [q.dot(H.x), q.dot(H.y), q.dot(H.z)], { roll: 1.0 }); } }
    return { p, f, n, grip, J, w: Array.isArray(w) ? w.slice() : [w, w, w, w, w], on: Array.isArray(on) ? on.slice() : [on, on, on, on, on] };
  }
  // how she has to lean, turn and bend so that both hands get where they want to go. o: goals that differ from the present ones
  seat(o = {}) {
    const b = this.b, k = { lean: b.lean.to, hip: 0, twist: 0, side: 0 }; let L = 0, tw = 0, sd = 0; for (let i = 0; i < 9; i++) {
      const S = this.v.shoulders(k); for (const s of SIDES) { const w = o[s] || this.want[s] && this.want[s].p; if (!w) continue; const d = w.clone().sub(S[s]), D = d.length(), ex = D - .505; if (ex <= 0) continue; d.divideScalar(D); const sg = s === 'l' ? 1 : -1; L += ex * d.z * 1.5; tw -= sg * ex * d.z * 1.5; sd -= ex * d.x * 1.3; }
      L = clamp(L, 0, .95); tw = clamp(tw, -.42, .42); sd = clamp(sd, -.22, .22); k.hip = L * .62; k.lean = b.lean.to + L * .5; k.twist = tw; k.side = sd;
    } this.need = [L, tw, sd]; return k;
  }
  sit(now) { this.seat(); const [L, tw, sd] = this.need, g = this.go; g.lean.to = L; g.twist.to = tw; g.side.to = sd; if (now) for (const k in g) g[k].set(g[k].to); }
  // the way of a hand: it starts quickly, takes its time to arrive, lifts a little, and the fingers come after the wrist. When it is on its way already, it goes on from there
  to(s, goal, d, o = {}) {
    const g = this.want[s] = this.plan(s, goal, o.by), h = this.h[s], id = this.busy[s] = {}, p0 = h.p.clone(), v0 = h.v.clone().clampLength(0, 1.6), q0 = turned(h), q1 = turned(g), J0 = h.J.map(j => j.slice()), w0 = h.w.slice(), on0 = h.on.slice(), dist = p0.distanceTo(g.p), lift = o.lift == null ? clamp(dist * .17, .003, .05) : o.lift, slide = o.slide, late = o.late || [.02, .02, .05, .09, .13], q = new T.Quaternion(), v1 = o.v1, H = this.v.hands[s], g0 = (h.grip || g.grip).clone(), tr = V(), off = o.anchor ? g.p.clone().sub(o.anchor()) : null; h.grip = g0.clone(); this.stick[s] = null; this.sit(); if (!d) d = .26 + .95 * dist ** .75;
    return this.clock.go(d, (_, t) => {
      if (this.busy[s] !== id) return; const e = t + .30 * t * (1 - t) ** 2, e2 = e * e, e3 = e2 * e, k = e3 * (10 - 15 * e + 6 * e2), kv = (e - 6 * e3 + 8 * e3 * e - 3 * e3 * e2) * d / 1.3;
      if (off) g.p.copy(o.anchor()).add(off); h.p.lerpVectors(p0, g.p, k).addScaledVector(v0, kv); if (v1) h.p.addScaledVector(v1, (-4 * e3 + 7 * e3 * e - 3 * e3 * e2) * d); h.p.y += lift * 16 * e2 * (1 - e) ** 2; q.slerpQuaternions(q0, q1, smooth(Math.min(1, e * 1.06))); h.f.set(1, 0, 0).applyQuaternion(q); h.n.set(0, 1, 0).applyQuaternion(q);
      h.grip.lerpVectors(g0, g.grip, smooth(o.track ? t : t * 2.5)); if (o.track) { H.aim(h.f, h.n); o.track(k, tr); tr.addScaledVector(H.x, -h.grip.x).addScaledVector(H.y, -h.grip.y).addScaledVector(H.z, -h.grip.z); h.p.lerp(tr, smooth(t * 5)); }
      for (let i = 0; i < 5; i++) { const c = smooth((t - late[i]) / (1 - late[i])), a = J0[i], b = g.J[i], j = h.J[i]; for (let m = 0; m < j.length; m++) j[m] = lerp(a[m], b[m], c); if (o.open) j[1] -= o.open * Math.sin(Math.PI * Math.min(1, t * 1.12)) ** 2 * (i ? 1 : .7); h.w[i] = slide ? lerp(w0[i], g.w[i], c) : Math.max(w0[i] * (1 - smooth(t / .24)), g.w[i] * smooth((t - .68 - late[i] * .6) / (.32 - late[i] * .6))); h.on[i] = lerp(on0[i], g.on[i], smooth(t * 1.2)); }
      if (t >= 1 && this.busy[s] === id) { this.busy[s] = null; if (off) this.stick[s] = { to: o.anchor, off }; }
    }, ease.line);
  }
  // hands at her face go where the face goes (anchor), on the way there and as long as they stay: the chin on the knuckles, the fingers at the hoop in her ear
  chin(s, d = .8) { const at = () => this.v.bones.head.localToWorld(V(0, -.072, .090)); return this.to(s, { ...POSES.chin, at: at().add(V((s === 'l' ? 1 : -1) * .0626, -.0825, .028)) }, d, { anchor: at }); }
  ear(s, d = .85, dy = 0, o = {}) { const at = () => this.v.hoops[s].getWorldPosition(V()); return this.to(s, { ...this.v.hands[s].pinch({ pitch: 56 }), at: at().add(V(0, -.030 + dy, .004)), dir: 158, roll: 24, touch: 0 }, d, { ...o, anchor: at }); }
  rest(s, d, name = 'rest') { return this.to(s, name, d); }
  both(name, d) { return Promise.all([this.to('l', name, d), this.to('r', name, d)]); }
  // the point of a hand that holds something, in the room, and things that go along with it: fn is called after the hands have moved
  grip(s, to = V()) { const h = this.h[s]; return this.v.hands[s].aim(h.f, h.n).out(this.v.joints[s].W, h.grip || ZERO, to); }
  hold(fn) { const o = { fn }; this.held.push(o); return () => { const i = this.held.indexOf(o); if (i >= 0) this.held.splice(i, 1); }; }

  // ---- what she does when nothing happens. Eyes, seat, face and hands each have a clock of their own, and the longer it takes, the more she lets you see that she is waiting.
  // None of it says anything about her cards: chance picks, and the time that has passed
  get auto() { return this.free; }
  set auto(on) { this.free = on; if (!on) { this.waited = 0; if (this.leave) this.leave(); } }
  idle(dt) {
    if (!this.auto) return; const w = this.waited += dt, N = this.next, b = this.b;
    if ((N.eyes -= dt) < 0) { if (this.fixed || this.talkK > .05) N.eyes = .6; else { const here = this.gazeName === 'you', far = w > 6 && Math.random() < .35; this.look(here ? far ? pick(['away', 'bar', 'lamp']) : pick(['board', 'pot', 'yourchips', 'yourchips', 'yourcards', 'yourcards', 'hers', 'cards']) : 'you'); N.eyes = here ? rnd(.45, far ? 1.6 : 1.1) : rnd(1.5, 4.2); } }
    if ((N.seat -= dt) < 0) { N.seat = rnd(4.5, 10); if (!this.fixed) { const [l, a, t, r] = pick(SEATS); b.lean.to = this.back ? l * .4 - .05 : l; b.side.to = a; b.twist.to = t; b.roll.to = r; } }
    if ((N.face -= dt) < 0) { N.face = rnd(4, 10); if (this.mood === 'calm') { const f = pick(w > 9 ? ['brow', 'smirk', 'doubt', 'flat', 'sigh'] : ['smirk', 'flat', 'smile', 'brow']); if (f === 'sigh') this.sigh(); else this.feel(f, rnd(.45, .8), rnd(1, 2.2)); } }
    if ((N.hand -= dt) < 0) { N.hand = rnd(1.6, 4.5); if (this.doing || this.busy.l || this.busy.r) return; const l = WAITS.filter(([n, from]) => w > from && !this.lately.includes(n) && (n !== 'chips' || this.toys.chips)); if (!l.length) return; let q = rnd(l.reduce((a, x) => a + x[2], 0)); const n = l.find(x => (q -= x[2]) < 0)[0]; this.lately = [n, this.lately[0]]; this.pass(n); }
  }
  sigh() { const b = this.b; b.sl.to = b.sr.to = .085; this.feel('flat', 1, 1.5); this.clock.wait(.55).then(() => { b.sl.to = b.sr.to = -.02; if (this.talkK < .05) this.blink(); return this.clock.wait(.7); }).then(() => { b.sl.to = b.sr.to = 0; }); }
  // one thing at a time. on() says whether she may go on with it: as soon as the game needs her, she lets go and her hands come back to the table
  async pass(name) {
    const id = this.doing = {}, on = () => this.doing === id, stay = d => { const t = this.clock.now + d; return this.clock.until(() => !on() || this.clock.now > t); }, home = s => this.rest(s, rnd(.55, .75), pick(['rest', 'rest', 'loose', 'flat'])); let used = [];
    const end = () => { this.leave = null; this.doing = null; this.fixed = this.back = false; }; this.leave = () => { end(); for (const s of used) this.rest(s, .5); };
    const does = {
      lie: async () => { await home(pick(SIDES)); },
      drum: async () => { await this.drum(pick(SIDES), pick([1, 2, 2, 3])); },
      chips: async () => { used = ['l']; this.look('hers'); this.next.eyes = rnd(.5, .9); await this.toys.chips(on); if (on()) await home('l'); },
      rail: async () => { used = SIDES; this.back = true; this.b.lean.to = -.03; this.to('l', 'rail', .85); await this.clock.wait(.07); if (!on()) return; await this.to('r', 'rail', .85); await stay(rnd(1.5, 4)); if (on() && Math.random() < .6) await this.drum(pick(SIDES), 2); await stay(rnd(1.5, 4)); if (!on()) return; this.b.lean.to = .11; home('l'); await this.clock.wait(.09); if (on()) await home('r'); },
      chin: async () => { const s = pick(['r', 'r', 'l']); used = [s]; this.fixed = true; this.look('you'); this.b.lean.to = .15; this.b.side.to = this.b.twist.to = 0; this.b.roll.to = s === 'r' ? .035 : -.035; await this.chin(s); await stay(rnd(3.5, 8)); if (on()) await home(s); },
      nails: async () => { const s = pick(SIDES), sg = s === 'l' ? 1 : -1; used = [s]; this.fixed = true; this.look(V(sg * .06, .985, -.55)); this.b.roll.to = -sg * .06; await this.to(s, 'nails', .8); await stay(rnd(1.1, 1.9)); if (!on()) return; this.to(s, { ...POSES.nails, roll: -14, pitch: 50 }, .6, { lift: 0 }); await stay(rnd(1.0, 1.7)); if (!on()) return; this.look('you'); this.feel('brow', .9, 1.6); this.b.roll.to = 0; await stay(.35); if (on()) await home(s); },
      ear: async () => { used = ['r']; this.fixed = true; this.look('you'); this.b.roll.to = .05; await this.ear('r'); for (let i = 0; i < 2 && on(); i++) { this.hoop.r[1].v += pick([-3, 3]); await stay(rnd(.5, .9)); if (on()) await this.ear('r', .28, i ? .004 : -.006, { lift: 0, slide: true }); } await stay(rnd(.3, 1)); if (on()) await home('r'); },
    };
    await does[name](); if (on()) end();
  }
  async drum(s, times = 1) { const id = this.busy[s] = {}, h = this.h[s]; for (let n = 0; n < times; n++) for (const i of [4, 3, 2, 1]) { this.clock.go(.17, k => { h.ex[i] = this.busy[s] === id || h.ex[i] ? -.26 * Math.sin(Math.PI * k) : 0; }, ease.line).then(() => { h.ex[i] = 0; this.sound && this.sound('tick', .25); }); await this.clock.wait(.085); } await this.clock.wait(.2); if (this.busy[s] === id) this.busy[s] = null; }

  update(dt) {
    const v = this.v, P = v.pose, b = this.b; this.t += dt; const t = this.t, n = (f, o) => Math.sin(t * f + o) * .6 + Math.sin(t * f * 1.93 + o * 2.1) * .4; this.idle(dt);
    // the music gets into her neck while she waits: down on every beat, further on the claps, and from side to side. For a while, then not
    const G = this.groove, off = !G || !G.on || !this.auto || this.fixed || this.talkK > .05; this.gk += ((off ? 0 : this.gto) - this.gk) * (1 - Math.exp(-dt * (off ? 3 : .8))); if ((this.next.groove -= dt) < 0) { this.next.groove = rnd(7, 16); this.gto = pick([0, .5, .8, 1, 1]); }
    let beat = 0, side = 0; if (G && this.gk > .004) { const a = G.x * 2 * Math.PI, c = Math.cos(Math.PI * G.x); beat = this.gk * (.5 + .5 * Math.cos(a + .55 * Math.sin(a)) - .35) * (.034 + .013 * c); side = this.gk * c; }
    const breath = .5 - .5 * Math.cos(t * 1.55 + .3 * Math.sin(t * .31)), L = this.lively;
    for (const k in this.go) this.go[k].step(dt); const go = this.go; for (const k in b) if (k !== 'nodP' && k !== 'nodY') b[k].step(dt); b.nodP.step(dt); b.nodY.step(dt);
    P.breath = breath; P.lean = b.lean.x + go.lean.x * .5 + .010 * n(.42, 1) * L + beat * .22; P.hip = go.lean.x * .62; P.twist = b.twist.x + go.twist.x + .012 * n(.33, 4) * L; P.side = b.side.x + go.side.x + .008 * n(.27, 2) * L + side * .006; P.shrug.l = b.sl.x; P.shrug.r = b.sr.x;
    // where the eyes go, the head follows more slowly and not all the way
    const p = typeof this.gazeName === 'string' ? this.spots[this.gazeName] : null; if (typeof p === 'function') this.gaze.copy(p());
    v.body(); v.group.updateMatrixWorld(true); const H = v.headPos(), d = this.gaze.clone().sub(H.add(V(0, .06, .05))), yaw = Math.atan2(d.x, d.z), pitch = -Math.atan2(d.y, Math.hypot(d.x, d.z)), far = Math.hypot(yaw, pitch);
    this.head.yaw.to = yaw * (far > .30 ? .72 : .52); this.head.pitch.to = clamp(pitch * (pitch > 0 ? .62 : .55), -.4, .62); this.head.yaw.step(dt); this.head.pitch.step(dt);
    const N = P.neck; N.yaw = this.head.yaw.x + b.nodY.x + .012 * n(.51, 7) * L - P.twist * .5; N.pitch = this.head.pitch.x + b.nodP.x + .010 * n(.44, 3) * L + beat + this.talkK * .018 * n(5.1, 1); N.roll = b.roll.x + .012 * n(.37, 5) * L + side * .016 + this.talkK * .012 * n(3.7, 2);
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
    for (const s of SIDES) { const h = this.h[s], k = this.stick[s]; if (k && !this.busy[s]) h.p.copy(k.to()).add(k.off); const l = h.last || (h.last = h.p.clone()), q = { ...h, J: h.J.map((a, i) => { const c = a.slice(); c[2] += .022 * n(.7 + i * .13, i * 2 + (s === 'l' ? 0 : 5)) * L; return c; }) }; if (dt > 0) { h.v.lerp(tmp.copy(h.p).sub(l).divideScalar(dt), .5); l.copy(h.p); } v.arm(s, q, dt); } for (const o of this.held.slice()) o.fn(); v.group.updateMatrixWorld(true); v.finish();
    // hair and hoops come after the head
    const now = v.headPos().add(V(0, .05, 0)), hq = v.bones.head.getWorldQuaternion(new T.Quaternion()); if (this.last && dt > 0) { const vel = now.clone().sub(this.last.p).divideScalar(dt), spin = hq.clone().multiply(this.last.q.clone().invert()), an = V(spin.x, spin.y, spin.z).multiplyScalar(2 / dt); if (spin.w < 0) an.negate(); const push = V(-(an.y * 1) * .35 - vel.x * 1.0, 0, an.x * .30 - vel.z * 1.0).applyQuaternion(hq.clone().invert()); push.multiplyScalar(.022).clampLength(0, .020); this.swayS = this.swayS || [new Spring(0, 1.9, .28), new Spring(0, 1.9, .28)]; this.swayS[0].to = push.x; this.swayS[1].to = push.z; v.u.sway.value.set(this.swayS[0].step(dt), 0, this.swayS[1].step(dt)); const down = V(0, -1, 0).applyQuaternion(hq.clone().invert()); for (const s of SIDES) { const o = this.hoop[s]; o[0].to = Math.atan2(-down.z, -down.y) - push.z * 18; o[1].to = Math.atan2(down.x, -down.y) + push.x * 18; v.hoops[s].rotation.set(clamp(o[0].step(dt), -.6, .6), 0, clamp(o[1].step(dt), -.35, .35)); } } this.last = { p: now, q: hq };
  }
}
