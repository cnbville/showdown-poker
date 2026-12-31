// The chips: clay with colored spots and a number in the middle. Stacks, a pot that piles up, and the way from one to the other.
import * as T from './lib/three.module.js';
import { patch, swap } from './stage.js';
import { ease, lerp, clamp, rnd, smooth } from './move.js';
export const RAD = .0195 * 1.3, TALL = .0033 * 1.3, FELT = .76, WORTH = [100, 25, 10, 5, 1];
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), Y = V(0, 1), col = h => new T.Color(h);
const LOOK = { 1: ['#ddd5c4', '#274a86'], 5: ['#9c1526', '#eadfc9'], 10: ['#1c4290', '#eadfc9'], 25: ['#17693a', '#eadfc9'], 100: ['#16161a', '#d9b566'] };
function numbers() {      // the middle of each chip: its worth in the letters of the game
  const c = document.createElement('canvas'); c.width = 1280; c.height = 256; const g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#fff'; g.fillRect(0, 0, 1280, 256); g.fillStyle = '#000'; g.textAlign = 'center'; g.textBaseline = 'middle';
  WORTH.forEach((w, i) => { g.font = `800 ${w > 99 ? 72 : w > 9 ? 98 : 122}px Archivo, system-ui, sans-serif`; g.fillText(String(w), 128 + 256 * i, 134); }); const t = new T.CanvasTexture(c); t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 8; return t;
}
export class Chips {
  constructor(stage, clock, env, n = 420) {
    this.clock = clock; this.n = n; const b = .00055, h = TALL, g = new T.LatheGeometry([[0, h - .0001], [RAD * .60, h - .0001], [RAD * .615, h + .00006], [RAD - b, h], [RAD - b * .3, h - b * .35], [RAD, h - b], [RAD, b], [RAD - b * .3, b * .35], [RAD - b, 0], [0, 0]].reverse().map(p => new T.Vector2(...p)), 40);
    this.look = new T.InstancedBufferAttribute(new Float32Array(n * 2), 2); g.setAttribute('iLook', this.look); const A = WORTH.map(w => col(LOOK[w][0])), B = WORTH.map(w => col(LOOK[w][1]));
    const m = patch(new T.MeshPhysicalMaterial({ roughness: .52, specularIntensity: .6, envMap: env, envMapIntensity: .95 }), s => { Object.assign(s.uniforms, { ca: { value: A }, cb: { value: B }, num: { value: numbers() } });
      s.vertexShader = swap(swap(s.vertexShader, '#include <common>', '#include <common>\nattribute vec2 iLook; varying vec2 vLook; varying vec3 vP;'), '#include <begin_vertex>', '#include <begin_vertex>\nvLook = iLook; vP = position;');
      s.fragmentShader = swap(s.fragmentShader, '#include <common>', '#include <common>\nvarying vec2 vLook; varying vec3 vP; uniform vec3 ca[5]; uniform vec3 cb[5]; uniform sampler2D num;');
      s.fragmentShader = swap(s.fragmentShader, '#include <map_fragment>', `int k = int(vLook.x + .5); vec3 a = ca[k], b = cb[k], c = a; float r = length(vP.xz) / ${RAD.toFixed(6)}, w = fwidth(r) * .7 + .002, an = atan(vP.z, vP.x) / 6.28318 * 8., f = abs(fract(an) - .5) * 2., aw = min(.45, fwidth(vP.x) * 2.2 / max(length(vP.xz), .004) / 6.28 * 8. + .02);
        float spot = smoothstep(.62 - aw, .62 + aw, f) * smoothstep(.70 - w, .70 + w, r); c = mix(a, b, spot);
        float edge = smoothstep(.985, .995, r); c = mix(c, mix(a, b, smoothstep(.62 - aw, .62 + aw, f)) * (.80 + .2 * smoothstep(.0, .3, abs(vP.y / ${TALL.toFixed(6)} - .5))), edge);
        float top = step(.001, vP.y); vec2 uv = vP.xz / ${(RAD * 1.02).toFixed(6)}; uv = vec2(uv.x * .5 + .5, .5 + uv.y * .5); vec3 mid = mix(vec3(.74, .70, .62), vec3(.70, .66, .58), smoothstep(.0, .5, r)); float nn = texture2D(num, vec2((float(k) + clamp(uv.x, .02, .98)) / 5., 1. - clamp(uv.y, .02, .98))).r; mid = mix(a * .55, mid, nn);
        float in1 = 1. - smoothstep(.52 - w, .52 + w, r), ring = smoothstep(.60 - w, .60 + w, r) * (1. - smoothstep(.625 - w, .625 + w, r)); c = mix(c, b * .9, ring * .8); c = mix(c, mid, in1 * top); diffuseColor.rgb = c * vLook.y * .82;`);
      s.fragmentShader = swap(s.fragmentShader, '#include <roughnessmap_fragment>', 'float roughnessFactor = mix(roughness, .34, in1);'); }, 'chips');
    const few = [], N = 10; for (let i = 0; i < 40; i += 2) for (const [a, b] of [[0, 3], [3, 4], [4, 9]]) { const p = i * N + a, q = (i + 2) * N + a, r = q - a + b, s = p - a + b; if (a) few.push(p, q, s); if (b !== 9) few.push(r, s, q); } stage.thinner(g, few);
    const q = this.mesh = new T.InstancedMesh(g, m, n); q.castShadow = q.receiveShadow = true; q.frustumCulled = false; q.instanceMatrix.setUsage(T.DynamicDrawUsage); stage.scene.add(q);
    this.list = Array.from({ length: n }, (_, i) => ({ i, p: V(0, -5, 0), q: new T.Quaternion(), w: 1, used: false, shade: 1 })); this.m = new T.Matrix4(); this.one = V(1, 1, 1); this.at = V(); this.update();
  }
  take(w) { const c = this.list.find(c => !c.used); if (!c) throw new Error('no chips left'); c.used = true; c.w = w; c.shade = 1; c.dy = 0; c.q.setFromAxisAngle(Y, rnd(6.28)); return c; }
  drop(c) { c.used = false; c.p.set(0, -5, 0); }
  // only the chips on the table are drawn: each one counts three times, once for the eye and once for each shadow
  update() { let k = 0; for (const c of this.list) if (c.used) { this.mesh.setMatrixAt(k, this.m.compose(c.dy ? this.at.copy(c.p).setY(c.p.y + c.dy) : c.p, c.q, this.one)); this.look.setXY(k++, WORTH.indexOf(c.w), c.shade); } this.mesh.count = k; this.mesh.instanceMatrix.needsUpdate = this.look.needsUpdate = true; }
}
// an amount in chips, the fewest first; keep: small change that somebody at a table would have in front of them
export function change(n, small = false) {
  const o = []; if (small) { for (const [w, k] of [[1, 10], [5, 8], [10, 5], [25, 4]]) for (let i = 0; i < k && n >= w; i++) { o.push(w); n -= w; } } for (const w of WORTH) while (n >= w) { o.push(w); n -= w; } return o.sort((a, b) => b - a);
}
// the chips in front of one person: a column for each color, the tall ones split
export class Stack {
  constructor(chips, at, dir = 1) { this.c = chips; this.at = at; this.dir = dir; this.list = []; }
  get sum() { return this.list.reduce((a, c) => a + c.w, 0); }
  // where chip k of n of this worth stands
  places(list = this.list) {
    const cols = [], step = RAD * 2.3; for (const w of WORTH) { const l = list.filter(c => c.w === w); for (let i = 0; i < l.length; i += 14) cols.push(l.slice(i, i + 14)); } const out = new Map(), n = cols.length, per = Math.min(3, Math.max(2, Math.ceil(n / 2)));
    cols.forEach((l, k) => { const row = Math.floor(k / per), x = (k % per + (row % 2) * .5) * step * this.dir, z = row * step * .9; l.forEach((c, i) => { const j = (Math.sin(c.i * 12.9 + i) * 43758.5) % 1; out.set(c, V(this.at.x + x + j * .0011, FELT + .0006 + i * (TALL + .00005), this.at.z + z * Math.sign(this.at.z || 1) * -1 + ((j * 7.3) % 1) * .0011)); }); }); return out;
  }
  fill(n) { this.list.forEach(c => this.c.drop(c)); this.list = change(n, true).map(w => this.c.take(w)); this.tidy(true); }
  tidy(now, d = .35) { const to = this.places(); for (const [c, p] of to) { if (now) c.p.copy(p); else if (c.p.distanceTo(p) > .0008) { const a = c.p.clone(); this.c.clock.go(d + rnd(.1), t => { c.p.lerpVectors(a, p, t); c.p.y += Math.sin(Math.PI * t) * Math.min(.012, a.distanceTo(p) * .3); }, ease.both, rnd(.08)); } } }
  // takes chips worth exactly n off the stack; when they do not fit, one big chip is changed for small ones
  pay(n) {
    const out = [], own = this.list; let guard = 0; n = Math.min(n, this.sum);
    while (n > 0 && guard++ < 400) {
      const c = own.filter(c => c.w <= n).sort((a, b) => b.w - a.w || b.p.y - a.p.y)[0];
      if (c && own.filter(x => x.w <= n).reduce((a, x) => a + x.w, 0) >= n) { own.splice(own.indexOf(c), 1); out.push(c); n -= c.w; continue; }
      const big = own.filter(c => c.w > n).sort((a, b) => a.w - b.w || b.p.y - a.p.y)[0]; if (!big) break; own.splice(own.indexOf(big), 1); const p = big.p.clone(), w = big.w; this.c.drop(big);
      const next = WORTH[WORTH.indexOf(w) + 1]; let rest = w; const parts = []; while (rest > 0) { const x = rest >= next && rest - next >= 0 && !(next === 10 && rest === 25 && parts.length === 2) ? next : change(rest)[0]; parts.push(x); rest -= x; } parts.forEach((x, i) => { const k = this.c.take(x); k.p.copy(p); k.p.y += i * .0002; own.push(k); });
    }
    return out;
  }
  add(list) { this.list.push(...list); this.trade(); }
  // many small chips become a few big ones, quietly
  trade() { for (const [w, up, keep] of [[1, 5, 14], [5, 25, 14], [10, 100, 10], [25, 100, 12]]) { let l = this.list.filter(c => c.w === w); const k = up / w; while (l.length >= keep + k) { const g = l.splice(0, k), at = g[0].p.clone(), n = this.c.take(up); n.p.copy(at); g.forEach(c => { this.list.splice(this.list.indexOf(c), 1); this.c.drop(c); }); this.list.push(n); } } }
}
// a heap: each chip falls on what lies below it and leans where it finds no rest
export class Heap {
  constructor(at, wide = .075) { this.at = at; this.wide = wide; this.list = []; this.spots = []; }
  get sum() { return this.list.reduce((a, c) => a + c.w, 0); }
  spot(spread = this.wide) {
    let best = null; for (let t = 0; t < 14; t++) {
      const a = rnd(6.283), r = spread * Math.sqrt(rnd(1)) * (.35 + .65 * Math.min(1, this.spots.length / 14)), x = this.at.x + Math.cos(a) * r * 1.35, z = this.at.z + Math.sin(a) * r * .8; let h = FELT + .0006, on = null, low = h;
      for (const s of this.spots) { const d = Math.hypot(s.x - x, s.z - z); if (d < RAD * 1.94) { const y = s.y + TALL; if (y > h) { low = h; h = y; on = s; } else low = Math.max(low, y > low && d < RAD ? y : low); } }
      const d = on ? Math.hypot(on.x - x, on.z - z) : 0, lean = on && d > RAD * .55 ? Math.min(.42, (h - low) / (RAD * 1.75)) : 0, cost = (h - FELT) * 30 + lean * .6 + rnd(.35); if (!best || cost < best.cost) best = { x, z, y: on && lean ? (h + low) / 2 : h, lean, dx: on ? (x - on.x) / (d || 1) : 0, dz: on ? (z - on.z) / (d || 1) : 0, cost };
    }
    this.spots.push(best); const q = new T.Quaternion().setFromAxisAngle(V(best.dz, 0, -best.dx).normalize(), best.lean ? best.lean : 0); return { p: V(best.x, best.y, best.z), q: q.multiply(new T.Quaternion().setFromAxisAngle(Y, rnd(6.283))) };
  }
  clear() { const l = this.list; this.list = []; this.spots = []; return l; }
}
