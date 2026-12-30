// Time in the room: things take their way, one after the other or at once. Everything waits on the same clock, so a test can run it as fast as it likes.
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t, smooth = t => { t = clamp(t); return t * t * (3 - 2 * t); };
export const ease = { out: t => 1 - (1 - t) ** 3, out2: t => 1 - (1 - t) ** 2, in: t => t * t * t, in2: t => t * t, both: t => t < .5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2, soft: t => t * t * (3 - 2 * t), line: t => t, back: t => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2 };
export class Clock {
  constructor() { this.now = 0; this.list = []; this.speed = 1; }
  tick(dt) { dt *= this.speed; this.now += dt; const l = this.list; for (let i = 0; i < l.length; i++) { const m = l[i]; if (m.dead) continue; const t = (this.now - m.at) / m.d; if (t < 0) continue; const k = t >= 1 ? 1 : t; m.fn && m.fn(m.e(k), k); if (t >= 1) { m.dead = true; m.ok(); } } if (l.some(m => m.dead)) this.list = l.filter(m => !m.dead); }
  // fn gets the eased way (0 to 1) and the plain time (0 to 1)
  go(d, fn, e = ease.soft, delay = 0) { return new Promise(ok => { this.list.push({ at: this.now + delay, d: Math.max(d, 1e-4), fn, e, ok, dead: false }); }); }
  wait(d) { return this.go(d, null, ease.line); }
  // waits until something is true
  until(test) { return new Promise(ok => { const m = { at: this.now, d: 1e9, e: ease.line, ok, dead: false, fn: () => { if (test()) { m.dead = true; ok(); } } }; this.list.push(m); }); }
}
// random numbers of the room, not of the cards: they never decide anything in the game
export const rnd = (a = 1, b) => b == null ? Math.random() * a : a + Math.random() * (b - a);
export const pick = l => l[Math.floor(Math.random() * l.length)];
