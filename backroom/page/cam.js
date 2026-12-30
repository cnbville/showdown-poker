// The camera is your head at the table: it leans in, looks up at her, follows what matters, and is never quite still.
import * as T from './lib/three.module.js';
import { Spring } from './vera.js';
import { clamp, lerp } from './move.js';
// where it stands, where it looks, how wide it sees (at 16 to 9), how fast it gets there
export const SHOTS = {
  title: { p: [.46, 1.47, 1.98], a: [-.40, 1.10, -.45], f: 36, s: .28 },
  far: { p: [0, 1.38, 1.72], a: [0, 1.05, -.40], f: 41, s: .34 },
  seat: { p: [0, 1.42, 1.36], a: [0, .912, -.25], f: 37.5, s: .55 },
  cards: { p: [0, 1.42, 1.32], a: [0, .902, -.235], f: 37.5, s: .62 },
  board: { p: [0, 1.44, 1.20], a: [0, .875, -.20], f: 37.5, s: .50 },
  vera: { p: [.07, 1.37, .62], a: [.0, 1.145, -.70], f: 33, s: .36 },
  close: { p: [.05, 1.34, .38], a: [.0, 1.195, -.72], f: 29.5, s: .26 },
  show: { p: [0, 1.53, 1.28], a: [0, .908, -.235], f: 38.5, s: .42 },
};
export class Cam {
  constructor(stage) { this.c = stage.camera; this.stage = stage; const S = x => new Spring(x, .5, 1); this.p = SHOTS.title.p.map(S); this.a = SHOTS.title.a.map(S); this.f = S(SHOTS.title.f); this.mx = S(0); this.my = S(0); this.mx.f = this.my.f = .7; this.t = 0; this.shake = 0; this.name = 'title'; this.calm = false; this.side = 0; }
  to(name, speed = 1) { if (this.name === name) return; this.name = name; const s = SHOTS[name]; for (const [l, to] of [[this.p, s.p], [this.a, s.a]]) l.forEach((x, i) => { x.to = to[i]; x.f = s.s * speed; }); this.f.to = s.f; this.f.f = s.s * speed; }
  cut(name) { this.to(name); [...this.p, ...this.a, this.f].forEach(x => x.set(x.to)); }
  look(x, y) { this.mx.to = x; this.my.to = y; }      // the mouse, from -1 to 1
  // a narrow window sees less at the sides, so it steps back a little and looks wider
  wide(w, h) { const r = w / h; this.k = r >= 1.55 ? 1 : lerp(1.62, 1, clamp((r - .5) / 1.05)); this.back = r >= 1.55 ? 0 : lerp(.42, 0, clamp((r - .5) / 1.05)); }
  update(dt) {
    this.t += dt; const t = this.t, w = this.calm ? 0 : 1, n = (f, o) => Math.sin(t * f + o) * .6 + Math.sin(t * f * 1.83 + o * 2.3) * .4, all = [...this.p, ...this.a, this.f, this.mx, this.my]; all.forEach(x => x.step(dt)); const mx = this.mx.x * w, my = this.my.x * w;
    const P = this.p.map(x => x.x), A = this.a.map(x => x.x); this.c.position.set(P[0] + mx * .045 + .0035 * n(.41, 1) * w, P[1] - my * .020 + .0040 * n(1.35, 2) * w, P[2] + (this.back || 0) + .004 * n(.33, 5) * w); this.c.up.set(0, 1, 0); this.c.lookAt(A[0] + mx * .012 + .0030 * n(.47, 3) * w, A[1] + .0024 * n(.61, 4) * w, A[2]);
    const f = 2 * Math.atan(Math.tan(this.f.x * Math.PI / 360) * (this.k || 1)) * 180 / Math.PI; if (Math.abs(f - this.c.fov) > 1e-4) { this.c.fov = f; this.c.updateProjectionMatrix(); } this.c.updateMatrixWorld();
  }
  // where a place in the room is in the window, in points
  at(v, out = {}) { const q = V.copy(v).project(this.c); out.x = (q.x * .5 + .5) * this.stage.w; out.y = (.5 - q.y * .5) * this.stage.h; return out; }
}
const V = new T.Vector3();
