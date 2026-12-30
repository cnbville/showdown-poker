// Vera: puts her together from the packed parts and moves her bones. What she does and when is in act.js.
import * as T from './lib/three.module.js';
import { unpack, fewer, fewerStrands } from './pack.js';
import * as M from './skins.js';
import { Hand } from './hand.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), Q = () => new T.Quaternion(), X = V(1), Y = V(0, 1), Z = V(0, 0, 1);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
const SIDES = ['l', 'r'];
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

  // what she looks like from the inside: the directions of her arms in the pose above
  const rest = {}, hands = {}; for (const s of SIDES) { const S = at['upperarm_' + s], E = at['lowerarm_' + s], W = at['hand_' + s], r = rest[s] = { S, up: E.clone().sub(S), lo: W.clone().sub(E), L1: E.distanceTo(S), L2: W.distanceTo(E) }; r.hinge = r.up.clone().cross(r.lo).normalize(); hands[s] = new Hand(s, at, info.tips); }
  const frame = (a, b, m = new T.Matrix4()) => { const x = a.clone().normalize(), y = b.clone().addScaledVector(x, -b.dot(x)).normalize(), z = x.clone().cross(y); return m.makeBasis(x, y, z); };
  const turn = (a1, b1, a0, b0) => Q().setFromRotationMatrix(frame(a1, b1).multiply(frame(a0, b0).transpose()));
  const twist = (q, ax) => { const d = q.x * ax.x + q.y * ax.y + q.z * ax.z; return 2 * Math.atan2(d, q.w); };

  const w = {}, tmp = V();      // w: the turn of every bone in her own space
  const local = (n, q) => { const b = bones[n], p = b.parent && w[b.parent.name]; w[n] = q; b.quaternion.copy(p ? p.clone().invert().multiply(q) : q); };
  const where = n => { const b = bones[n], p = b.parent; if (!p || !p.isBone) return b.position.clone(); return where(p.name).add(b.position.clone().applyQuaternion(w[p.name])); };

  // everything that can be moved. Lengths in metres, angles in radians, hands in the space of the room. hip: how far she leans over the table from the hips
  const pose = { lean: 0, hip: 0, twist: 0, side: 0, breath: 0, shrug: { l: 0, r: 0 }, neck: { yaw: 0, pitch: 0, roll: 0 }, eyes: { l: [0, 0], r: [0, 0] } }, e = new T.Euler(), swivel = { l: null, r: null }, joints = { l: {}, r: {} };
  const SPINE = [['pelvis', .18], ['spine_01', .40], ['spine_02', .70], ['spine_03', 1]], spine = (o, k, extra = 0) => Q().setFromEuler(e.set(o.hip + o.lean * k + extra, o.twist * k, o.side * k, 'YXZ'));
  function body() {
    SPINE.forEach(([n, k], i) => local(n, spine(pose, k, i === 3 ? -pose.breath * .018 : 0)));
    const n = pose.neck, up = Q().setFromEuler(e.set(pose.hip * .55 + pose.lean * .45, pose.twist * .45, pose.side * .45, 'YXZ')); local('neck_01', up.multiply(Q().setFromEuler(e.set(n.pitch * .38, n.yaw * .36, n.roll * .40, 'YXZ')))); local('head', Q().setFromEuler(e.set(pose.lean * .1 + pose.hip * .12 + n.pitch, n.yaw + pose.twist * .2, n.roll, 'YXZ')));
  }
  // where her shoulders would be, if she sat like this
  function shoulders(o) { const p = at.pelvis.clone(); let q; SPINE.forEach(([n, k], i) => { q = spine(o, k); if (i < 3) p.add(at[SPINE[i + 1][0]].clone().sub(at[n]).applyQuaternion(q)); }); const r = {}; for (const s of SIDES) r[s] = at['upperarm_' + s].clone().sub(at.spine_03).applyQuaternion(q).add(p).add(group.position); return r; }
  // one arm: the shoulder goes along when the hand is far away, the elbow hangs where it is comfortable (hand.js), the hand does what h says
  function arm(s, h, dt = 0) {
    const r = rest[s], H = hands[s].aim(h.f, h.n), sg = H.sg, C = where('clavicle_' + s), up3 = w.spine_03, S0 = C.clone().add(r.S.clone().sub(at['clavicle_' + s]).applyQuaternion(up3)).add(group.position), to = h.p.clone().sub(S0), far = clamp((to.length() - .40) / .17, 0, 1), k = far * far * (3 - 2 * far);
    const rc = up3.clone().multiply(Q().setFromEuler(e.set(0, -sg * .24 * k * clamp(to.z / .5, -.3, 1), sg * (pose.shrug[s] + pose.breath * .012 + .06 * k + clamp((h.p.y - .95) * .5, 0, .12)), 'YXZ'))); local('clavicle_' + s, rc);
    const Sh = C.clone().add(r.S.clone().sub(at['clavicle_' + s]).applyQuaternion(rc)).add(group.position), q = H.elbow(Sh, h.p, r.L1, r.L2, H.x, swivel[s] && swivel[s].x); if (!swivel[s]) swivel[s] = new Spring(q, 3.2, 1); swivel[s].to = q; if (dt) swivel[s].step(dt); else swivel[s].set(q); const [El, Wr] = H.bend(Sh, h.p, r.L1, r.L2, swivel[s].x);
    const up = El.clone().sub(Sh), lo = Wr.clone().sub(El), hinge = up.clone().cross(lo).normalize(), qu = turn(up, hinge, r.up, r.hinge), ql = turn(lo, hinge, r.lo, r.hinge), swing = Q().setFromUnitVectors(r.up.clone().applyQuaternion(rc).normalize(), up.clone().normalize()).multiply(rc);
    local('uptwist_' + s, swing.slerp(qu, .25)); local('upperarm_' + s, qu); local('lowerarm_' + s, ql);
    const qh = turn(H.x, H.z, H.f0, H.n0), ax = lo.clone().normalize(); let t = twist(qh.clone().multiply(ql.clone().invert()), ax); while (t > Math.PI) t -= 2 * Math.PI; while (t < -Math.PI) t += 2 * Math.PI; local('twist_' + s, Q().setFromAxisAngle(ax, t * .8).multiply(ql)); local('hand_' + s, qh);
    // the fingers: what touches the table bends until it lies on it, and nothing goes through it
    h.J.forEach((j0, i) => {
      let j = j0; const F = H.fing[i], floor = h.on[i]; if (h.w[i] > .001) { j = j0.slice(); j[1] = mix(j0[1], H.touch(i, j0, Wr, floor)[1], h.w[i]); } const most = H.touch(i, j, Wr, h.floor)[1]; if (j[1] > most) { j = j.slice(); j[1] = most; } if (h.ex[i]) { j = j.slice(); j[1] += h.ex[i]; }
      H.way(i, j).forEach(([d, n], m) => local(`${F.g}_0${m + 1}_${s}`, turn(V().addScaledVector(H.x, d[0]).addScaledVector(H.y, d[1]).addScaledVector(H.z, d[2]), V().addScaledVector(H.x, n[0]).addScaledVector(H.y, n[1]).addScaledVector(H.z, n[2]), F.d[m], F.n[m]))); const c = H.pad(i, j); H.out(Wr, tmp.set(c[0], c[1], c[2]), H.tip[i]);
    });
    joints[s] = { S: Sh, E: El, W: Wr }; return Wr;
  }
  const lids = info.lids, half = { l: 0, r: 0 };
  function finish() {
    for (const s of SIDES) { const n = s === 'l' ? 'Left' : 'Right', b = clamp(face['eyeBlink' + n], 0, 1); face['blinkMid' + n] = 4 * b * (1 - b); const L = lids[s], top = L[1][L[1].length >> 1], low = L[3][L[3].length >> 1], up = mix(top + .08 * face['eyeWide' + n], low + .01, b), dn = low + .06 * face['eyeSquint' + n]; u.lids[s].value.set(up, dn, 0, 0);
      const [yaw, pitch] = pose.eyes[s], q = eyes[s].quaternion.setFromEuler(e.set(pitch, yaw, 0, 'YXZ')); u.back[s].value.setFromMatrix4(new T.Matrix4().makeRotationFromQuaternion(q)); }
    u.open.value = clamp(face.jawOpen * 1.6 + face.mouthUpperUpLeft * .3 + face.mouthLowerDownLeft * .3, 0, 1); put(mesh.head); put(mesh.lashes); put(mesh.mouth);
  }
  const headPos = (to = V()) => bones.head.getWorldPosition(to);
  const eyePos = s => eyes[s].getWorldPosition(V());
  return { group, pose, face, names, u, mesh, mat, bones, eyes, hoops, body, shoulders, arm, finish, hands, joints, headPos, eyePos, rest };
}
