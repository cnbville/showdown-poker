// The back room: drawn beforehand and projected onto walls that really stand there, so it moves right when your head moves.
// The table, the lamp and the smoke in its light are live.
import * as T from './lib/three.module.js';
import { LUT, patch, swap } from './stage.js';
export const HALF = .52, R = .56, FELT = .76, LAMP = new T.Vector3(0, 1.60, -.10);
const c = (h) => new T.Color(h);

function projected(map, PV, flick, alpha) {
  return new T.ShaderMaterial({ uniforms: { t: { value: map }, PV: { value: new T.Matrix4().fromArray(PV) }, ...flick }, transparent: alpha, depthTest: false, depthWrite: false, side: T.DoubleSide,
    vertexShader: 'uniform mat4 PV; varying vec4 p; varying vec2 u; void main(){ vec4 w = modelMatrix * vec4(position, 1.); p = PV * w; u = uv; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform sampler2D t; uniform float neon, dim, time; uniform vec2 sign, size; varying vec4 p; varying vec2 u;
      float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      void main(){ vec2 q = clamp(p.xy / p.w * .5 + .5, .002, .998); vec4 c = texture2D(t, q); ${alpha ? 'if (c.a < .004) discard;' : ''}
        float k = exp(-dot((q - sign) * vec2(3.2, 4.2), (q - sign) * vec2(3.2, 4.2))) * neon; c.rgb = mix(c.rgb, c.rgb * vec3(.30, .55, .62), k);
        vec2 s = gl_FragCoord.xy / size - .5; s.x *= size.x / size.y; c.rgb *= dim * (1. - .42 * smoothstep(.35, 1.15, length(s))); c.rgb += (h(gl_FragCoord.xy + fract(time) * 517.) - .5) * .018; gl_FragColor = ${alpha ? 'vec4(c.rgb, c.a)' : 'vec4(c.rgb, 1.)'}; }` });
}
export function makeRoom(stage, tex, PV) {
  const g = stage.back, u = { neon: { value: 0 }, dim: stage.dim, time: stage.time, sign: { value: new T.Vector2(.3, .7) }, size: stage.final.u.size };
  const wall = projected(tex.back, PV, u, false), at = new T.Vector4(-1.5, 1.66, -2.5, 1).applyMatrix4(new T.Matrix4().fromArray(PV)); u.sign.value.set(at.x / at.w * .5 + .5, at.y / at.w * .5 + .5);
  const box = new T.Mesh(new T.BoxGeometry(6.5, 2.85, 6), wall); box.position.set(0, 1.425, .5); g.add(box); box.frustumCulled = false;
  if (tex.chairs) for (const [x, z, w, lo, hi] of [[0, -1.12, 1.0, .385, .618], [-.84, -.98, 1.0, .10, .385], [.84, -.98, 1.0, .618, .90], [-1.5, -.1, 1.4, -.1, .10], [1.5, -.1, 1.4, .90, 1.1]]) {
    const m = projected(tex.chairs, PV, u, true); m.fragmentShader = swap(m.fragmentShader, 'if (c.a < .004) discard;', `if (c.a < .004 || q.x < ${lo.toFixed(3)} || q.x > ${hi.toFixed(3)}) discard;`); const q = new T.Mesh(new T.PlaneGeometry(w * 1.6, 1.5), m); q.position.set(x, .6, z); q.renderOrder = 1; q.frustumCulled = false; g.add(q);
  }
  return { u };
}
// ---- shapes
const oval = (r, n = 72) => { const p = []; for (let k = 0; k <= n; k++) { const a = -Math.PI / 2 + Math.PI * k / n; p.push([HALF + r * Math.cos(a), r * Math.sin(a)]); } for (let k = 0; k <= n; k++) { const a = Math.PI / 2 + Math.PI * k / n; p.push([-HALF + r * Math.cos(a), r * Math.sin(a)]); } return p; };
function sweep(prof, n = 72, closed = false) {      // a profile that runs around the table; u goes along the edge in metres
  const P = [], U = [], I = [], m = prof.length, ring = oval(R, n), N = ring.length + 1; let len = 0; const along = [0]; for (let k = 1; k < N; k++) { const a = ring[(k - 1) % ring.length], b = ring[k % ring.length]; len += Math.hypot(a[0] - b[0], a[1] - b[1]); along.push(len); }
  let v = 0; for (let i = 0; i < m; i++) { if (i) v += Math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1]); const o = oval(prof[i][0], n); for (let k = 0; k < N; k++) { const q = o[k % o.length]; P.push(q[0], prof[i][1], q[1]); U.push(along[k] / len * 6, v); } }
  for (let i = 0; i < m - 1; i++) for (let k = 0; k < N - 1; k++) { const a = i * N + k, b = a + N; I.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
  const nn = g.attributes.normal; for (let i = 0; i < m; i++) { const a = i * N, b = a + N - 1; for (const d of ['X', 'Y', 'Z']) nn['set' + d](b, nn['get' + d](a)); } return g;
}
// the name of the house, woven into the felt a little darker
function house() { const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 256); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '800 104px Archivo, system-ui, sans-serif'; try { x.fontStretch = 'expanded'; x.letterSpacing = '10px'; } catch { /* a plain one then */ } x.fillText('THE BACK ROOM', 512, 134, 980); const t = new T.CanvasTexture(c); t.anisotropy = 8; return t; }
export function makeTable(stage, env, tex) {
  tex.mark = tex.mark || house();
  const g = new T.Group(); for (const k of ['leather', 'felt', 'walnut']) { tex[k].wrapS = tex[k].wrapT = T.RepeatWrapping; tex[k].anisotropy = 8; }
  const shape = new T.Shape(oval(R - .05, 96).map(p => new T.Vector2(p[0], p[1]))), fg = new T.ShapeGeometry(shape); fg.rotateX(Math.PI / 2); { const i = fg.index.array; for (let k = 0; k < i.length; k += 3) { const t = i[k]; i[k] = i[k + 1]; i[k + 1] = t; } } fg.computeVertexNormals();
  const felt = new T.Mesh(fg, patch(new T.MeshStandardMaterial({ color: '#ffffff', roughness: .97, envMap: env, envMapIntensity: .85 }), s => {
    Object.assign(s.uniforms, { fib: { value: tex.felt }, mark: { value: tex.mark } });
    s.vertexShader = swap(swap(s.vertexShader, '#include <common>', '#include <common>\nvarying vec2 q;'), '#include <begin_vertex>', '#include <begin_vertex>\nq = position.xz;');
    s.fragmentShader = swap(s.fragmentShader, '#include <common>', `#include <common>\nvarying vec2 q; uniform sampler2D fib, mark; vec3 fb;
      float ov(vec2 p){ return length(vec2(max(abs(p.x) - ${HALF.toFixed(3)}, 0.), p.y)) - ${R.toFixed(3)}; } float shade;
      float vn(vec2 x){ vec2 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); vec4 h = fract(sin(vec4(dot(i, vec2(127.1, 311.7)), dot(i + vec2(1, 0), vec2(127.1, 311.7)), dot(i + vec2(0, 1), vec2(127.1, 311.7)), dot(i + vec2(1, 1), vec2(127.1, 311.7)))) * 43758.5453); return mix(mix(h.x, h.y, f.x), mix(h.z, h.w, f.x), f.y); }`);
    s.fragmentShader = swap(s.fragmentShader, '#include <map_fragment>', `fb = texture2D(fib, q * 5.2).rgb; vec3 fb2 = texture2D(fib, q * 1.7 + .3).rgb; float d = ov(q), cl = .55 * vn(q * 5.) + .3 * vn(q * 13. + 4.) + .15 * vn(q * 31.);
      vec3 f = mix(vec3(.0060, .058, .0245), vec3(.0098, .092, .0385), cl) * (.55 + .95 * fb.b); f *= .86 + .28 * fb2.b;
      float px = fwidth(d) + 1e-5, line = smoothstep(px * .7 + .0026, .0024 - px * .4, abs(d + .243)); f = mix(f, vec3(.50, .33, .115) * (.70 + .5 * fb.b), line * .92);
      vec2 mq = q / vec2(.50, .125) + .5; mq.y = 1. - mq.y; mq.y = 1. - mq.y; if (mq.x > 0. && mq.x < 1. && mq.y > 0. && mq.y < 1.) { float mk = texture2D(mark, vec2(mq.x, 1. - mq.y)).r; f = mix(f, f * .52, mk * .85); }
      shade = smoothstep(-.050, -.105, d); f *= .45 + .55 * shade; diffuseColor.rgb = f;`);
    s.fragmentShader = swap(s.fragmentShader, '#include <normal_fragment_maps>', '{ vec2 n = (fb.rg * 2. - 1.) * .75; normal = normalize((viewMatrix * vec4(n.x, 1., -n.y, 0.)).xyz); }');
    s.fragmentShader = swap(s.fragmentShader, '#include <aomap_fragment>', 'reflectedLight.indirectDiffuse *= .35 + .65 * shade; reflectedLight.indirectSpecular *= .3 * shade; { float fz = pow(1. - saturate(dot(normal, geometryViewDir)), 2.5); reflectedLight.directDiffuse *= 1. + .55 * fz; }');
  }, 'felt')); felt.position.y = FELT; felt.receiveShadow = true; g.add(felt);
  const wood = patch(new T.MeshPhysicalMaterial({ map: tex.walnut, roughness: .34, clearcoat: .55, clearcoatRoughness: .16, envMap: env, envMapIntensity: 1.1 }), s => { s.fragmentShader = swap(s.fragmentShader, '#include <map_fragment>', 'vec4 wd = texture2D(map, vec2(vMapUv.x * .5, vMapUv.y * 3.4)); diffuseColor.rgb *= wd.rgb * .92;'); }, 'wood');
  const Z = FELT, trim = new T.Mesh(sweep([[R - .062, Z - .012], [R - .062, Z + .005], [R - .060, Z + .008], [R - .055, Z + .0102], [R - .030, Z + .0106], [R - .004, Z + .010], [R + .001, Z + .007], [R + .002, Z - .02]], 96), wood); trim.receiveShadow = trim.castShadow = true; g.add(trim);
  const arc = []; for (let x = -30; x <= 212; x += 11) { const a = (180 - x) * Math.PI / 180; arc.push([R + .054 + .058 * Math.cos(a), Z + .012 + .038 * Math.sin(a) * (Math.sin(a) > 0 ? 1.04 : 1)]); }
  const rail = new T.Mesh(sweep(arc, 96), patch(new T.MeshPhysicalMaterial({ color: '#3a0d10', roughness: .43, clearcoat: .22, clearcoatRoughness: .38, normalMap: tex.leather, normalScale: new T.Vector2(.55, .55), envMap: env, envMapIntensity: 1.15 }), s => { s.vertexShader = swap(s.vertexShader, '#include <uv_vertex>', '#include <uv_vertex>\n#ifdef USE_NORMALMAP\nvNormalMapUv = uv * 7.;\n#endif'); }, 'rail')); rail.castShadow = rail.receiveShadow = true; g.add(rail);
  const apron = new T.Mesh(sweep([[R + .10, Z + .01], [R + .085, Z - .03], [R + .06, Z - .13], [R + .02, Z - .14]], 64), new T.MeshStandardMaterial({ color: '#1a0f09', roughness: .5, envMap: env })); g.add(apron);
  const brass = new T.MeshPhysicalMaterial({ color: '#b98c46', metalness: 1, roughness: .27, envMap: env, envMapIntensity: 1.3 }), cup = new T.LatheGeometry([[.002, -.031], [.0195, -.03], [.0205, .0095], [.0205, .0125], [.0225, .0142], [.0250, .0136], [.0275, .0108]].reverse().map(p => new T.Vector2(...p)), 40);
  for (const [x, y] of [[-.36, R - .029], [.36, R - .029], [-.36, -R + .029], [.36, -R + .029]]) { const m = new T.Mesh(cup, brass); m.position.set(x, Z + .003, y); m.receiveShadow = true; g.add(m); }
  stage.scene.add(g); return { group: g, felt, brass };
}
export function makeLamp(stage, env) {
  const g = new T.Group(); g.position.copy(LAMP); const prof = [[.035, .20], [.05, .19], [.075, .15], [.15, .09], [.225, .048], [.285, .012], [.295, 0]], L = (p, n = 96) => new T.LatheGeometry(p.map(q => new T.Vector2(...q)), n), smooth = p => new T.SplineCurve(p.map(q => new T.Vector2(...q))).getPoints(40).map(q => [q.x, q.y]);
  const shade = new T.Mesh(L(smooth(prof)), new T.MeshPhysicalMaterial({ color: '#0d1c15', roughness: .30, clearcoat: .8, clearcoatRoughness: .12, envMap: env, envMapIntensity: 1.2, side: T.DoubleSide })); g.add(shade);
  const u = { on: { value: 1 } }, lin = new T.Mesh(L(smooth(prof.map(([a, b]) => [a - .005, b - .004]))), new T.ShaderMaterial({ uniforms: u, side: T.DoubleSide, vertexShader: 'varying float r; varying vec3 n, w; void main(){ r = length(position.xz); n = normal; w = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying float r; varying vec3 n, w; uniform float on; void main(){ float k = 1. / (.10 + r * r * 22.); gl_FragColor = vec4(vec3(1.0, .74, .47) * k * 1.95 * on + vec3(.002), 1.); }' })); g.add(lin);
  const bulb = new T.Mesh(new T.SphereGeometry(.034, 32, 16), new T.MeshBasicMaterial({ color: c('#ffcf96').multiplyScalar(38) })); bulb.position.y = .075; g.add(bulb);
  const brass = new T.MeshPhysicalMaterial({ color: '#b98c46', metalness: 1, roughness: .25, envMap: env, envMapIntensity: 1.5 }), rim = new T.Mesh(new T.TorusGeometry(.2955, .0034, 12, 128), brass); rim.rotation.x = Math.PI / 2; g.add(rim); const cap = new T.Mesh(L([[.036, .19], [.036, .235], [.012, .26], [.006, .262]], 32), brass); g.add(cap); const cord = new T.Mesh(new T.CylinderGeometry(.005, .005, 1.2, 10), new T.MeshStandardMaterial({ color: '#0a0a0a', roughness: .7, envMap: env })); cord.position.y = .85; g.add(cord);
  // one lamp, two cones: the wide one for the table, a narrow one for the person across, each with a shadow picture of its own
  const cone = (at, to, power, angle, pen, size, near, far, color = 0xffd3a6) => { const l = new T.SpotLight(color, power, 0, angle * Math.PI / 180, pen, 2); l.position.copy(at); l.target.position.copy(to); l.castShadow = true; l.shadow.mapSize.set(size, size); l.shadow.bias = -.0006; l.shadow.normalBias = .003; l.shadow.camera.near = near; l.shadow.camera.far = far; l.shadow.radius = 1.3; stage.scene.add(l, l.target); return l; };
  const light = cone(LAMP.clone().add(new T.Vector3(0, .045, 0)), new T.Vector3(LAMP.x, 0, LAMP.z), 4.6, 60, .45, 2048, .10, 2.4), key = cone(LAMP.clone().add(new T.Vector3(.30, .03, .10)), new T.Vector3(-.01, 1.20, -.86), 2.5, 31, .85, 1024, .30, 2.0, 0xffe8d6); key.shadow.radius = 1.8; stage.scene.add(g);
  return { group: g, light, key, set(k) { u.on.value = k; bulb.material.color.set('#ffcf96').multiplyScalar(38 * k); light.intensity = 4.6 * k; key.intensity = 2.5 * k; } };
}
