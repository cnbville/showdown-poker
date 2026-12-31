// Her hands, joint by joint. A hand is a wrist, a direction and five fingers that feel what they lie on; the arm follows from it.
// The space of a hand: x from the wrist to the knuckle of the middle finger, y towards the thumb, z out of the back of the hand. Both hands use the same numbers.
import * as T from './lib/three.module.js';
import { HALF, R, FELT } from './room.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), Q = () => new T.Quaternion();
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), RADIANS = Math.PI / 180, cos = Math.cos, sin = Math.sin;
export const FINGERS = ['thumb', 'index', 'middle', 'ring', 'pinky'], deg = l => l.map(x => x * RADIANS);

// how high the table is at a place: felt, wooden edge, leather rail
export function table(x, z) {
  const d = Math.hypot(Math.max(Math.abs(x) - HALF, 0), z) - R; if (d < -.062) return FELT; if (d < .003) return FELT + .0106;
  const k = (d - .054) / .058; return k < 1 ? FELT + .012 + .0395 * Math.sqrt(Math.max(0, 1 - k * k)) : -1;
}

export class Hand {
  // r: what vera.js knows about this arm in the pose she was made in
  constructor(s, at, tips) {
    this.s = s; this.sg = s === 'l' ? 1 : -1; const p = n => at[n + '_' + s].clone(), W = p('hand'), M = p('middle_01'), f = M.clone().sub(W).normalize(), side = p('index_01').sub(p('pinky_01')), t = side.addScaledVector(f, -side.dot(f)).normalize(), n = f.clone().cross(t).multiplyScalar(-this.sg);
    Object.assign(this, { W, f0: f, n0: n, t0: t }); this.fing = FINGERS.map((g, i) => {
      const a = p(g + '_01'), b = p(g + '_02'), c = p(g + '_03'), e = V(...tips[g + '_03_' + s]), d = [b.clone().sub(a), c.clone().sub(b), e.clone().sub(c)], L = d.map(x => x.length()), pad = [.0072, .0062, .0060, .0058, .0050][i], up = i ? n : t.clone().multiplyScalar(.99).addScaledVector(f, -.10).addScaledVector(n, .05); d.forEach(x => x.normalize());
      return { g, A: this.inside(a.clone().sub(W)), L, pad, reach: [L[0], L[1], L[2] - pad], d, n: d.map(x => up.clone().addScaledVector(x, -up.dot(x)).normalize()) };
    });
    this.x = V(1); this.y = V(0, 1); this.z = V(0, 0, 1); this.tip = FINGERS.map(() => V());
  }
  inside(v) { return V(v.dot(this.f0), v.dot(this.t0), v.dot(this.n0)); }
  // sets the directions of the hand in the room
  aim(f, n) { this.x.copy(f).normalize(); this.z.copy(n).addScaledVector(this.x, -n.dot(this.x)).normalize(); this.y.copy(this.x).cross(this.z).multiplyScalar(this.sg); return this; }
  // a point given in the space of the hand, in the room
  out(p, g, to = V()) { return to.copy(p).addScaledVector(this.x, g.x).addScaledVector(this.y, g.y).addScaledVector(this.z, g.z); }

  // ---- fingers. Four numbers each: to the side, and the bend of the three joints. The thumb has five: side, down, turn, and the bend of two joints
  // directions [along, out of the nail] of the three parts of a finger in the space of the hand
  way(i, j) {
    if (i) { const [l, a, b, c] = j, cl = cos(l), sl = sin(l), o = []; let q = 0; for (const x of [a, b, c]) { q += x; o.push([[cos(q) * cl, cos(q) * sl, -sin(q)], [sin(q) * cl, sin(q) * sl, cos(q)]]); } return o; }
    const [l, a, r, b, c] = j, cl = cos(l), sl = sin(l), ca = cos(a), sa = sin(a), D = [ca * cl, ca * sl, -sa], N = [-sl * cos(r) + sa * cl * sin(r), cl * cos(r) + sa * sl * sin(r), ca * sin(r)], o = [[D, N]]; let q = 0; for (const x of [b, c]) { q += x; o.push([D.map((v, k) => cos(q) * v - sin(q) * N[k]), D.map((v, k) => sin(q) * v + cos(q) * N[k])]); } return o;
  }
  // the middle of the fingertip in the space of the hand
  pad(i, j) { const F = this.fing[i], w = this.way(i, j), o = [F.A.x, F.A.y, F.A.z]; for (let k = 0; k < 3; k++) for (let m = 0; m < 3; m++) o[m] += w[k][0][m] * F.reach[k]; return o; }
  // bends the finger at its root until the tip lies at height y in the room. p: the wrist
  touch(i, j, p, y) {
    const F = this.fing[i], o = j.slice(); o[1] = 0; const c = this.pad(i, o), v = [c[0] - F.A.x, c[1] - F.A.y, c[2] - F.A.z], cl = cos(j[0]), sl = sin(j[0]), X = v[0] * cl + v[1] * sl, S = -v[0] * sl + v[1] * cl, Z = -v[2], hy = this.x.y * cl + this.y.y * sl, py = -this.x.y * sl + this.y.y * cl, ny = this.z.y;
    const base = p.y + this.x.y * F.A.x + this.y.y * F.A.y + this.z.y * F.A.z, K = y + F.pad - base - S * py, P = hy * X - ny * Z, U = hy * Z + ny * X, r = Math.hypot(P, U), a = Math.acos(clamp(K / r, -1, 1)) - Math.atan2(U, P); o[1] = clamp(a, i ? -.45 : -.5, i ? 1.35 : 1.2); return o;
  }
  // puts the tip of a finger on a point of the hand's own space. k: how much the last joint bends with the second one
  reach(i, g, o = {}) {
    const F = this.fing[i], u = [g[0] - F.A.x, g[1] - F.A.y, g[2] - F.A.z], far = Math.hypot(...u), k = o.k == null ? .55 : o.k;
    if (i) {
      const l = clamp(Math.atan2(u[1], Math.max(u[0], .02)), -.42, .42), len = b => { const c = b * k; return [F.reach[0] + F.reach[1] * cos(b) + F.reach[2] * cos(b + c), F.reach[1] * sin(b) + F.reach[2] * sin(b + c)]; }; let lo = 0, hi = 1.9; for (let q = 0; q < 22; q++) { const m = (lo + hi) / 2, [x, z] = len(m); if (Math.hypot(x, z) > far) lo = m; else hi = m; }
      const [x, z] = len(lo); return [l, clamp(Math.atan2(-u[2], Math.hypot(u[0], u[1]) * Math.sign(u[0] || 1)) - Math.atan2(z, x), -.5, 1.6), lo, lo * k];
    }
    const roll = o.roll == null ? .8 : o.roll; let lo = -.25, hi = 1.5; const v = b => { const c = this.pad(0, [0, 0, roll, b, b * k]); return Math.hypot(c[0] - F.A.x, c[1] - F.A.y, c[2] - F.A.z); }; for (let q = 0; q < 22; q++) { const m = (lo + hi) / 2; if (v(m) > far) lo = m; else hi = m; }
    let l = Math.atan2(u[1], u[0]), a = Math.atan2(-u[2], Math.hypot(u[0], u[1])); const l0 = l, a0 = a; for (let q = 0; q < 12; q++) { const c = this.pad(0, [l, a, roll, lo, lo * k]), w = [c[0] - F.A.x, c[1] - F.A.y, c[2] - F.A.z]; l += l0 - Math.atan2(w[1], w[0]); a += a0 - Math.atan2(-w[2], Math.hypot(w[0], w[1])); } return [l, a, roll, lo, lo * k];
  }

  // ---- holding. Each of these gives the bend of all fingers and the point of the hand that belongs to the thing it holds.
  // directions of the room in the space of the hand, when the fingers point up by th: forward, up
  room(th) { return [[cos(th), 0, -sin(th)], [sin(th), 0, cos(th)]]; }
  // from above around something round, r wide: thumb on the near side, fingers on the far side, their pads hc above its foot. deep: how far below the palm. wide: the fingers are still open
  cup(r, hc, o = {}) {
    const th = (o.pitch == null ? -14 : o.pitch) * RADIANS, [F, U] = this.room(th), C = o.c || [.100, .010, -.068], at = (i, a, up = 0, wide = o.wide || 0) => { const w = a * RADIANS, k = r + this.fing[i].pad + wide; return [0, 1, 2].map(m => C[m] + k * (cos(w) * F[m] + (m === 1 ? sin(w) : 0)) + up * U[m]); };
    return { pitch: th / RADIANS, grip: C.map((c, m) => c - hc * U[m]), J: [this.reach(0, at(0, 166), { roll: .95, k: .7 }), this.reach(1, at(1, 24)), this.reach(2, at(2, -14, -.001)), this.reach(3, at(3, -50, .001)), deg([-8, 40, 52, 26])], touch: 0 };
  }
  // from above over something w wide, like half a deck: thumb on the near edge, three fingers on the far one
  span(w, hc, o = {}) {
    const th = (o.pitch == null ? -8 : o.pitch) * RADIANS, [F, U] = this.room(th), C = o.c || [.112, .006, -.046], at = (i, s, dy, up = 0) => [0, 1, 2].map(m => C[m] + s * (w / 2 + this.fing[i].pad + (o.wide || 0)) * F[m] + (m === 1 ? dy : 0) + up * U[m]);
    return { pitch: th / RADIANS, grip: C.map((c, m) => c - hc * U[m]), J: [this.reach(0, at(0, -1, .016), { roll: .95, k: .6 }), this.reach(1, at(1, o.index == null ? 1 : o.index, .022, o.up || 0)), this.reach(2, at(2, 1, .002)), this.reach(3, at(3, 1, -.018)), deg([-8, 40, 40, 20])], touch: 0 };
  }
  // the edge of a card between thumb and fingers. under: the fingers lie below it and the thumb on top, otherwise the other way round
  pinch(o = {}) {
    const th = (o.pitch == null ? -6 : o.pitch) * RADIANS, [F, U] = this.room(th), C = o.c || [.150, .014, -.040], s = o.under ? -1 : 1, at = (i, dx, dy) => [0, 1, 2].map(m => C[m] + dx * F[m] + (m === 1 ? dy : 0) + s * (i ? 1 : -1) * (this.fing[i].pad + .0008) * U[m]);
    return { pitch: th / RADIANS, grip: C.slice(), J: [this.reach(0, at(0, -.006, .008), { roll: 1.0, k: .5 }), this.reach(1, at(1, .008, .012)), this.reach(2, at(2, .010, -.008)), deg([-3, 34, 44, 22]), deg([-8, 40, 48, 24])], touch: 0 };
  }
  // flat fingers on top of a card or a deck, far: how far the pads lie before the wrist
  onTop(o = {}) {
    const th = (o.pitch == null ? -3 : o.pitch) * RADIANS, [F, U] = this.room(th), far = o.far || .158, down = o.down || .034, at = (dx, dy, up = 0) => [0, 1, 2].map(m => (far + dx) * F[m] + (m === 1 ? dy : 0) - (down - up) * U[m]);
    return { pitch: th / RADIANS, grip: at(0, .012, -.006), J: [this.reach(0, at(-.075, .052, -.004), { roll: .95 }), this.reach(1, at(0, .022)), this.reach(2, at(.006, .001)), this.reach(3, at(-.006, -.024, .004)), deg([-9, 24, 34, 18])], touch: 0 };
  }

  // ---- arm. Where the elbow goes when the shoulder is at S and the wrist at W: it hangs, keeps clear of rail and body, and brings the forearm in line with the hand
  elbow(S, W, L1, L2, f, last = null) {
    const sg = this.sg, dx = W.x - S.x, dy = W.y - S.y, dz = W.z - S.z, D = Math.hypot(dx, dy, dz), d = clamp(D, .12, (L1 + L2) * .997), ux = dx / D, uy = dy / D, uz = dz / D, a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(L1 * L1 - a * a, 0));
    // e1: straight down, seen along the arm. e2: outwards
    let ax = uy * ux, ay = -1 + uy * uy, az = uy * uz; const al = Math.hypot(ax, ay, az) || 1; ax /= al; ay /= al; az /= al; let bx = uy * az - uz * ay, by = uz * ax - ux * az, bz = ux * ay - uy * ax; if (bx * sg < 0) { bx = -bx; by = -by; bz = -bz; }
    const cx = S.x + ux * a, cy = S.y + uy * a, cz = S.z + uz * a, wx = S.x + ux * d, wy = S.y + uy * d, wz = S.z + uz * d, cost = q => {
      const c = cos(q) * h, s = sin(q) * h, x = cx + ax * c + bx * s, y = cy + ay * c + by * s, z = cz + az * c + bz * s; let k = 1.5 * (y - (cy - h)) + .05 * (q - .75) ** 2;
      let deep = 0; for (let i = 1; i < 7; i++) { const t = i / 7, X = x + (wx - x) * t, Y = y + (wy - y) * t, Zz = z + (wz - z) * t, g = table(X, Zz) + .045 - .017 * t - Y; if (g > deep) deep = g; } k += deep * deep * 9000;
      const lx = (wx - x) / L2, ly = (wy - y) / L2, lz = (wz - z) / L2, away = Math.acos(clamp(lx * f.x + ly * f.y + lz * f.z, -1, 1)); k += .16 * away * away + 2.2 * Math.max(0, away - .75) ** 2; const inn = .205 - x * sg; if (inn > 0) k += inn * inn * 40; if (last != null) k += .02 * (q - last) ** 2; return k;
    };
    let best = 0, low = 1e9; for (let i = 0; i <= 15; i++) { const q = -.5 + i * .16, k = cost(q); if (k < low) { low = k; best = q; } } let w = .08; for (let i = 0; i < 6; i++, w /= 2) { const k1 = cost(best - w), k2 = cost(best + w); if (k1 < low && k1 <= k2) { low = k1; best -= w; } else if (k2 < low) { low = k2; best += w; } }
    return best;
  }
  bend(S, W, L1, L2, q, E = V(), P = V()) {
    const u = W.clone().sub(S), D = u.length(), d = clamp(D, .12, (L1 + L2) * .997); u.divideScalar(D); const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(L1 * L1 - a * a, 0)), e1 = V(0, -1).addScaledVector(u, u.y).normalize(), e2 = u.clone().cross(e1); if (e2.x * this.sg < 0) e2.negate();
    E.copy(S).addScaledVector(u, a).addScaledVector(e1, h * cos(q)).addScaledVector(e2, h * sin(q)); P.copy(S).addScaledVector(u, d); return [E, P];
  }
}
