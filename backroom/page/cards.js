// The cards: real sheets with round corners that fly, slide, bend and turn over. All of them are drawn in one go.
// Their faces and their back are the Mercury deck, black with a silver rim. cards/make.js draws the sheet with all of them, data/cards.webp.
import * as T from './lib/three.module.js';
import { patch, swap } from './stage.js';
import { ease, lerp, clamp, rnd } from './move.js';
export const W = .0635 * 1.35, H = .0889 * 1.35, THICK = .00042, FELT = .76;
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), X = V(1), Y = V(0, 1), Z = V(0, 0, 1);
const RANK = '23456789TJQKA', SUIT = 'shdc';
export const cell = c => c ? SUIT.indexOf(c[1]) * 14 + RANK.indexOf(c[0]) : 13;

function sheet() {      // rows of points, narrower at the round corners
  const r = W * .049, h = H / 2, w = W / 2, ys = [], nx = 12; for (let i = 0; i <= 5; i++) ys.push(-h + r - r * Math.cos(i / 5 * Math.PI / 2)); for (let i = 1; i < 16; i++) ys.push(lerp(-h + r, h - r, i / 16)); for (let i = 0; i <= 5; i++) ys.push(h - r + r * Math.sin(i / 5 * Math.PI / 2));
  const P = [], U = [], N = [], I = []; ys.forEach(y => { const d = Math.max(0, Math.abs(y) - (h - r)), half = w - r + Math.sqrt(Math.max(0, r * r - d * d)); for (let k = 0; k <= nx; k++) { const x = lerp(-half, half, k / nx); P.push(x, y, 0); N.push(0, 0, 1); U.push(x / W + .5, y / H + .5); } });
  for (let j = 0; j < ys.length - 1; j++) for (let k = 0; k < nx; k++) { const a = j * (nx + 1) + k, b = a + nx + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setIndex(I); return g;
}
// bend: x curls the long way, y the short way, z lifts one end (positive: the top towards the face, negative: the bottom towards the back)
const HEAD = `#include <common>
attribute vec4 iBend; attribute vec2 iFace; varying vec2 vC; varying vec2 vFace; varying float vLift;
vec3 bent(vec3 p, out vec3 n){ float e = max(0., p.y * sign(iBend.z) + ${(H * .02).toFixed(5)}), pe = abs(iBend.z), kx = iBend.y, ky = iBend.x; float z = .5 * ky * p.y * p.y + .5 * kx * p.x * p.x + sign(iBend.z) * pe * e * e * 9.;
  float sy = ky * p.y + pe * e * 18., sx = kx * p.x; n = normalize(vec3(-sx, -sy, 1.)); return vec3(p.x * (1. - sx * sx / 6.), p.y - sign(p.y) * min(abs(p.y) * .5, (sy * sy) * abs(p.y) / 6. ), p.z + z); }`;
export class Cards {
  constructor(stage, clock, map, env, n = 26) {
    this.clock = clock; map.anisotropy = 8; map.generateMipmaps = true; map.minFilter = T.LinearMipmapLinearFilter; const g = sheet(); this.n = n;
    this.bend = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4); this.face = new T.InstancedBufferAttribute(new Float32Array(n * 2), 2); g.setAttribute('iBend', this.bend); g.setAttribute('iFace', this.face); for (const a of [this.bend, this.face]) a.setUsage(T.DynamicDrawUsage);
    const m = patch(new T.MeshPhysicalMaterial({ roughness: .38, specularIntensity: .5, side: T.DoubleSide, envMap: env, envMapIntensity: 1.0 }), s => { s.uniforms.sheetMap = { value: map };
      s.vertexShader = swap(swap(swap(s.vertexShader, '#include <common>', HEAD), '#include <beginnormal_vertex>', 'vec3 bn; vec3 bp = bent(position, bn); vec3 objectNormal = bn; vC = uv; vFace = iFace; vLift = iBend.w;'), '#include <begin_vertex>', 'vec3 transformed = bp;');
      s.fragmentShader = swap(s.fragmentShader, '#include <common>', '#include <common>\nuniform sampler2D sheetMap; varying vec2 vC, vFace; varying float vLift; vec3 glowC;');
      s.fragmentShader = swap(s.fragmentShader, '#include <map_fragment>', `float fc = gl_FrontFacing ? vFace.x : 13.; vec2 uvc = vC; if (!gl_FrontFacing) uvc.x = 1. - uvc.x; vec2 cl = vec2(mod(fc + .25, 14.), floor((fc + .25) / 14.)); cl.x = floor(cl.x); uvc = clamp(uvc, .004, .996);
        vec2 at = vec2((cl.x + uvc.x) / 14., 1. - (cl.y + 1. - uvc.y) / 4.); vec2 dx = dFdx(vC) / vec2(14., 4.), dy = dFdy(vC) / vec2(14., 4.); vec3 cc = textureGrad(sheetMap, at, dx * .8, dy * .8).rgb; cc = pow(cc, vec3(1.12)); float lm = dot(cc, vec3(.3, .6, .1)); cc = max(vec3(0.), mix(vec3(lm), cc, 1.22)); diffuseColor.rgb = cc * vec3(.50, .486, .464) * (1. + vLift);
        float dark = clamp(-vFace.y, 0., 1.), lit = clamp(vFace.y, 0., 1.); diffuseColor.rgb *= 1. - .62 * dark; vec2 eg = min(vC, 1. - vC) * vec2(1., 1.4); float ed = smoothstep(.055, .0, min(eg.x, eg.y)); glowC = vec3(1., .50, .08) * (ed * 1.5 + .012) * lit;`);
      s.fragmentShader = swap(s.fragmentShader, '#include <emissivemap_fragment>', 'totalEmissiveRadiance += glowC + diffuseColor.rgb * .022;'); }, 'cards');
    const d = patch(new T.MeshDepthMaterial({ side: T.DoubleSide }), s => { s.vertexShader = swap(swap(s.vertexShader, '#include <common>', HEAD), '#include <begin_vertex>', 'vec3 bn; vec3 transformed = bent(position, bn);'); }, 'cards-depth');
    const q = this.mesh = new T.InstancedMesh(g, m, n); q.customDepthMaterial = d; q.castShadow = q.receiveShadow = true; q.frustumCulled = false; q.instanceMatrix.setUsage(T.DynamicDrawUsage); stage.scene.add(q);
    this.list = Array.from({ length: n }, (_, i) => ({ i, p: V(0, -5, 0), q: new T.Quaternion(), bend: V(), code: null, mark: 0, s: 1, used: false })); this.m = new T.Matrix4(); this.update();
  }
  take(code) { const c = this.list.find(c => !c.used) || this.list[0]; Object.assign(c, { used: true, code: code || null, mark: 0, s: 1, lift: 0 }); c.bend.set(0, 0, 0); return c; }
  drop(c) { c.used = false; c.p.y = -5; }
  clear() { this.list.forEach(c => this.drop(c)); }
  update() { for (const c of this.list) { this.mesh.setMatrixAt(c.i, this.m.compose(c.p, c.q, V(c.s, c.s, c.s))); this.bend.setXYZW(c.i, c.bend.x, c.bend.y, c.bend.z, c.lift || 0); this.face.setXY(c.i, cell(c.code), c.mark); } this.mesh.instanceMatrix.needsUpdate = this.bend.needsUpdate = this.face.needsUpdate = true; }
}
// how a card lies: turned by yaw around the upright, face up or down, or leaning back by tilt towards the person at the near edge
const e = new T.Euler();
export const lie = (yaw = 0, up = true, tilt = 0, q = new T.Quaternion()) => q.setFromAxisAngle(Y, yaw).multiply(new T.Quaternion().setFromAxisAngle(X, up ? -Math.PI / 2 + tilt : Math.PI / 2 + tilt));
