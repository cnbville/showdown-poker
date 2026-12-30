// Vera: puts her together from the packed parts and moves her bones. What she does and when is in act.js.
import * as T from './lib/three.module.js';
import { unpack, fewer, fewerStrands } from './pack.js';
import * as M from './skins.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), Q = () => new T.Quaternion(), X = V(1), Y = V(0, 1), Z = V(0, 0, 1);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
const SIDES = ['l', 'r'], FINGERS = ['thumb', 'index', 'middle', 'ring', 'pinky'];
export const PLACE = V(0, .6006, -.95), FELT = .76;

// the way of a hand, a head or a look: it hurries, slows down and settles
export class Spring { constructor(x = 0, f = 3, z = 1) { this.x = this.to = x; this.v = 0; this.f = f; this.z = z; } step(dt) { const w = this.f * 6.2832, n = Math.max(1, Math.ceil(dt / .008)), h = dt / n; for (let i = 0; i < n; i++) { this.v += (w * w * (this.to - this.x) - 2 * this.z * w * this.v) * h; this.x += this.v * h; } return this.x; } set(x) { this.x = this.to = x; this.v = 0; return this; } }

export async function makeVera(stage, env, tex, files) {
  const pk = unpack(...files), P = pk.parts, info = pk.info, group = new T.Group(); group.position.copy(PLACE);
  const u = { key: { value: 1 }, blush: { value: 0 }, sway: { value: V() }, open: { value: 0 }, pupil: { value: .34 }, lids: { l: { value: new T.Vector4(.3, -.3, 0, 0) }, r: { value: new T.Vector4(.3, -.3, 0, 0) } }, back: { l: { value: new T.Matrix3() }, r: { value: new T.Matrix3() } } };
  // bones: in the pose she was dressed in, no bone is turned
  const bones = {}, at = {}, list = info.bones.map(b => { const o = new T.Bone(); o.name = b.name; bones[b.name] = o; at[b.name] = V(...b.at); return o; });
  info.bones.forEach((b, i) => { if (b.parent < 0) { list[i].position.copy(at[b.name]); group.add(list[i]); } else { list[b.parent].add(list[i]); list[i].position.copy(at[b.name]).sub(at[info.bones[b.parent].name]); } });
  const skeleton = new T.Skeleton(list, info.bones.map(b => new T.Matrix4().makeTranslation(-b.at[0], -b.at[1], -b.at[2])));
  const mat = { head: M.skin(tex.map, tex.rough, env, u), hands: M.hands(env), hair: M.hair(env, u), jacket: M.cloth('velvet', env), lapel: M.cloth('satin', env), top: M.cloth('black', env), gold: M.gold(env), lashes: M.lash(), mouth: M.mouth(env, u) };
  const mesh = {};
  for (const n of ['head', 'lashes', 'mouth', 'hair', 'jacket', 'lapel', 'top', 'gold', 'hands']) { const m = mesh[n] = new T.SkinnedMesh(P[n], mat[n]); m.bind(skeleton, new T.Matrix4()); m.frustumCulled = false; m.castShadow = !['lashes', 'mouth', 'gold', 'top'].includes(n); m.receiveShadow = true; group.add(m); if (m.castShadow) stage.thinner(P[n], (n === 'hair' ? fewerStrands : fewer)(P[n].index.array)); }
  const eyes = {}, hoops = {};
  for (const s of SIDES) {
    const m = eyes[s] = new T.Mesh(P['eye' + s], M.eye(env, s, u)); m.position.copy(V(...info.parts.find(p => p.name === 'eye' + s).at)).sub(at.head); bones.head.add(m); m.receiveShadow = false;
    const h = hoops[s] = new T.Mesh(P['hoop' + s], mat.gold); h.position.copy(V(...info.parts.find(p => p.name === 'hoop' + s).at)).sub(at.head); h.castShadow = true; bones.head.add(h);
  }
  const names = P.head.morphNames, face = {}; for (const n of names) face[n] = 0;
  const put = m => { const I = m.morphTargetInfluences, N = m.geometry.morphNames; for (let i = 0; i < N.length; i++) I[i] = face[N[i]] || 0; };

  // what she looks like from the inside: the directions of her arms and fingers in the pose above
  const rest = {}; for (const s of SIDES) {
    const S = at['upperarm_' + s], E = at['lowerarm_' + s], W = at['hand_' + s], M1 = at['middle_01_' + s], f = M1.clone().sub(W).normalize(), side = at['index_01_' + s].clone().sub(at['pinky_01_' + s]), n = f.clone().cross(side).normalize().multiplyScalar(s === 'l' ? -1 : 1);
    const r = rest[s] = { S, E, W, up: E.clone().sub(S), lo: W.clone().sub(E), f, n, L1: E.distanceTo(S), L2: W.distanceTo(E), fing: {} }; r.hinge = r.up.clone().cross(r.lo).normalize();
    for (const g of FINGERS) { const a = at[g + '_01_' + s], b = at[g + '_02_' + s], c = at[g + '_03_' + s], t = V(...info.tips[g + '_03_' + s]), d = b.clone().sub(a).normalize(), ax = d.clone().cross(n.clone().negate()).normalize(); r.fing[g] = { ax, tip: t.clone().sub(c), side: n.clone() }; }
    if (r.fing.thumb) { const d = at['thumb_02_' + s].clone().sub(at['thumb_01_' + s]).normalize(), to = M1.clone().sub(at['thumb_01_' + s]).normalize().addScaledVector(n, -.6); r.fing.thumb.ax = d.clone().cross(to).normalize(); }
  }
  const frame = (a, b, m = new T.Matrix4()) => { const x = a.clone().normalize(), y = b.clone().addScaledVector(x, -b.dot(x)).normalize(), z = x.clone().cross(y); return m.makeBasis(x, y, z); };
  const turn = (a1, b1, a0, b0) => Q().setFromRotationMatrix(frame(a1, b1).multiply(frame(a0, b0).transpose()));
  const twist = (q, ax) => { const d = q.x * ax.x + q.y * ax.y + q.z * ax.z; return 2 * Math.atan2(d, q.w); };

  const w = {};      // the turn of every bone in her own space
  const pos = {};
  const local = (n, q) => { const b = bones[n], p = b.parent && w[b.parent.name]; w[n] = q; b.quaternion.copy(p ? p.clone().invert().multiply(q) : q); };
  const where = n => { const b = bones[n], p = b.parent; if (!p || !p.isBone) return b.position.clone(); return where(p.name).add(b.position.clone().applyQuaternion(w[p.name])); };

  // everything that can be moved. lengths in metres, angles in radians, hands in the space of the room
  const pose = { lean: 0, twist: 0, side: 0, breath: 0, shrug: { l: 0, r: 0 }, neck: { yaw: 0, pitch: 0, roll: 0 }, eyes: { l: [0, 0], r: [0, 0] },
    hand: { l: { p: V(.145, .80, -.42), f: V(-.45, -.25, 1), n: V(.1, 1, .3), curl: [.3, .3, .35, .4, .45], spread: 0, pole: V(.85, -.55, -.25) }, r: { p: V(-.145, .80, -.42), f: V(.45, -.25, 1), n: V(-.1, 1, .3), curl: [.3, .3, .35, .4, .45], spread: 0, pole: V(-.85, -.55, -.25) } } };
  const e = new T.Euler(), tipsNow = { l: {}, r: {} };
  function body() {
    const s = (k, extra = 0) => Q().setFromEuler(e.set(pose.lean * k + extra, pose.twist * k, pose.side * k, 'YXZ'));
    local('pelvis', s(.18)); local('spine_01', s(.40)); local('spine_02', s(.70)); local('spine_03', s(1, -pose.breath * .018));
    const n = pose.neck, up = s(.45); local('neck_01', up.clone().multiply(Q().setFromEuler(e.set(n.pitch * .38, n.yaw * .36, n.roll * .40, 'YXZ')))); local('head', Q().setFromEuler(e.set(pose.lean * .1 + n.pitch, n.yaw + pose.twist * .2, n.roll, 'YXZ')));
  }
  const tmp = V();
  function arm(s, h) {
    const r = rest[s], sg = s === 'l' ? 1 : -1, wrist = h.p.clone().sub(group.position), C = where('clavicle_' + s), up3 = w.spine_03;
    const reach = clamp((wrist.z - .38) / .25, 0, 1), rc = up3.clone().multiply(Q().setFromEuler(e.set(0, -sg * .16 * reach, sg * (pose.shrug[s] + pose.breath * .012 + .05 * reach), 'YXZ'))); local('clavicle_' + s, rc);
    const Sh = C.clone().add(r.S.clone().sub(at['clavicle_' + s]).applyQuaternion(rc)), D = wrist.clone().sub(Sh), d = Math.min(D.length(), (r.L1 + r.L2) * .997), u1 = D.normalize(), a = (r.L1 ** 2 - r.L2 ** 2 + d * d) / (2 * d), hh = Math.sqrt(Math.max(r.L1 ** 2 - a * a, 0)), pole = h.pole.clone().addScaledVector(u1, -h.pole.dot(u1)).normalize(), El = Sh.clone().addScaledVector(u1, a).addScaledVector(pole, hh), Wr = Sh.clone().addScaledVector(u1, d);
    const up = El.clone().sub(Sh), lo = Wr.clone().sub(El), hinge = up.clone().cross(lo).normalize(), qu = turn(up, hinge, r.up, r.hinge), ql = turn(lo, hinge, r.lo, r.hinge), swing = Q().setFromUnitVectors(r.up.clone().applyQuaternion(rc).normalize(), up.clone().normalize()).multiply(rc);
    local('uptwist_' + s, swing.slerp(qu, .25)); local('upperarm_' + s, qu); local('lowerarm_' + s, ql);
    const qh = turn(h.f, h.n, r.f, r.n), ax = lo.clone().normalize(), t = twist(qh.clone().multiply(ql.clone().invert()), ax); let tt = t; while (tt > Math.PI) tt -= 2 * Math.PI; while (tt < -Math.PI) tt += 2 * Math.PI;
    local('twist_' + s, Q().setFromAxisAngle(ax, tt * .8).multiply(ql)); local('hand_' + s, qh);
    FINGERS.forEach((g, i) => { const c = h.curl[i], f = r.fing[g], sp = g === 'thumb' ? 0 : (i - 2.4) * h.spread * .16; let q = qh.clone(); [.95, 1.25, .85].forEach((k, j) => { const amount = g === 'thumb' ? [.55, .55, .75][j] * c : k * c * (j ? 1 : .85); q = q.clone().multiply(Q().setFromAxisAngle(f.ax, amount)); if (!j && sp) q.multiply(Q().setFromAxisAngle(f.side, sp * (s === 'l' ? 1 : -1))); local(g + '_0' + (j + 1) + '_' + s, q); });
      tipsNow[s][g] = where(g + '_03_' + s).add(f.tip.clone().applyQuaternion(w[g + '_03_' + s])).add(group.position); });
    return Wr.add(group.position);
  }
  // a resting hand touches the felt: the wrist goes up or down until the lowest fingertip lies on it
  function lay(s, h, height = FELT + .009) { arm(s, h); let low = 9; for (const g of FINGERS) low = Math.min(low, tipsNow[s][g].y); h.p.y += height - low; return arm(s, h); }
  const lids = info.lids, half = { l: 0, r: 0 };
  function finish() {
    for (const s of SIDES) { const n = s === 'l' ? 'Left' : 'Right', b = clamp(face['eyeBlink' + n], 0, 1); face['blinkMid' + n] = 4 * b * (1 - b); const L = lids[s], top = L[1][L[1].length >> 1], low = L[3][L[3].length >> 1], up = mix(top + .08 * face['eyeWide' + n], low + .01, b), dn = low + .06 * face['eyeSquint' + n]; u.lids[s].value.set(up, dn, 0, 0);
      const [yaw, pitch] = pose.eyes[s], q = eyes[s].quaternion.setFromEuler(e.set(pitch, yaw, 0, 'YXZ')); u.back[s].value.setFromMatrix4(new T.Matrix4().makeRotationFromQuaternion(q)); }
    u.open.value = clamp(face.jawOpen * 1.6 + face.mouthUpperUpLeft * .3 + face.mouthLowerDownLeft * .3, 0, 1); put(mesh.head); put(mesh.lashes); put(mesh.mouth);
  }
  const headPos = (to = V()) => bones.head.getWorldPosition(to);
  const eyePos = s => eyes[s].getWorldPosition(V());
  return { group, pose, face, names, u, mesh, mat, bones, eyes, hoops, body, arm, lay, finish, tips: tipsNow, headPos, eyePos, rest };
}
