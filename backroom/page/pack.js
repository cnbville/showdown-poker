// Reads what make/pack.py wrote.
import * as T from './lib/three.module.js';
// Numbers travel as text, a list of lines in base64: the host of the page passes on only the kinds of files that it knows (build.py writes them)
export function numbers(buf) {
  const l = JSON.parse(new TextDecoder().decode(buf)), o = new Uint8Array(l.reduce((n, s) => n + s.length * .75 - (s.endsWith('==') ? 2 : s.endsWith('=') ? 1 : 0), 0)); let at = 0;
  for (const s of l) { const b = atob(s), n = b.length; for (let i = 0; i < n; i++) o[at + i] = b.charCodeAt(i); at += n; } return o.buffer;
}
export function unpack(json, buf) {
  const info = JSON.parse(new TextDecoder().decode(json)), out = { info, parts: {} };
  for (const p of info.parts) out.parts[p.name] = build(p, buf);
  return out;
}
function build(p, buf) {
  const g = new T.BufferGeometry(), n = p.n, big = n >= 65536;
  g.setIndex(new T.BufferAttribute(big ? new Uint32Array(buf, p.index, p.m) : new Uint16Array(buf, p.index, p.m), 1));
  const [o, m, cx, cy, cz] = p.pos, q = new Int16Array(buf, o, n * 3), a = new Float32Array(n * 3), k = m / 32767;
  for (let i = 0; i < n; i++) { a[i * 3] = q[i * 3] * k + cx; a[i * 3 + 1] = q[i * 3 + 1] * k + cy; a[i * 3 + 2] = q[i * 3 + 2] * k + cz; }
  g.setAttribute('position', new T.BufferAttribute(a, 3));
  g.setAttribute('normal', new T.BufferAttribute(new Int8Array(buf, p.nor, n * 4), 4, true));
  if (p.uv !== undefined) g.setAttribute('uv', new T.BufferAttribute(new Uint16Array(buf, p.uv, n * 2), 2, true));
  if (p.col !== undefined) g.setAttribute('aux', new T.BufferAttribute(new Uint8Array(buf, p.col, n * 4), 4, true));
  if (p.tan !== undefined) g.setAttribute('along', new T.BufferAttribute(new Int8Array(buf, p.tan, n * 4), 4, true));
  if (p.skin !== undefined) { g.setAttribute('skinIndex', new T.BufferAttribute(new Uint8Array(buf, p.skin, n * 4), 4)); g.setAttribute('skinWeight', new T.BufferAttribute(new Uint8Array(buf, p.weight, n * 4), 4, true)); }
  if (p.morphs) {
    const P = [], N = []; g.morphNames = []; g.morphTargetsRelative = true;
    for (const [name, c, oi, op, mp, on, mn] of p.morphs) {
      g.morphNames.push(name); const dp = new Float32Array(n * 3), dn = new Float32Array(n * 3);
      if (c) { const ix = new Uint16Array(buf, oi, c), qp = new Int16Array(buf, op, c * 3), qn = new Int8Array(buf, on, c * 4), kp = mp / 32767, kn = mn / 127; for (let j = 0; j < c; j++) for (let d = 0; d < 3; d++) { dp[ix[j] * 3 + d] = qp[j * 3 + d] * kp; dn[ix[j] * 3 + d] = qn[j * 4 + d] * kn; } }
      P.push(new T.BufferAttribute(dp, 3)); N.push(new T.BufferAttribute(dn, 3));
    }
    g.morphAttributes.position = P; g.morphAttributes.normal = N;
  }
  g.userData = p; return g;
}
// The same points with a quarter of the triangles, for the shadows. make/art/subdiv.py cuts every face into small squares that begin at its corners and meet in its middle: the first and the third point of a triangle say which corner and which face
export function fewer(ix) {
  const half = ix.length / 2, faces = new Map(), out = []; if (half % 3) return null; for (let i = 0; i < half; i += 3) { const l = faces.get(ix[i + 2]); if (l) l.push(ix[i]); else faces.set(ix[i + 2], [ix[i]]); }
  for (const l of faces.values()) { if (l.length !== 3 && l.length !== 4) return null; out.push(l[0], l[1], l[2]); if (l.length === 4) out.push(l[0], l[2], l[3]); } return out;
}
// the same for strands: they are grids, and two times two squares become one
export function fewerStrands(ix) {
  const half = ix.length / 2, step = new Map(), at = new Map(), out = []; for (let i = 0; i < half; i += 3) step.set(ix[i], ix[i + 2] - ix[i + 1]);
  for (const a of [...step.keys()].sort((x, y) => x - y)) { const s = step.get(a), up = at.get(a - s), left = at.get(a - 1), row = up ? up[0] + 1 : 0, col = left ? left[1] + 1 : 0; at.set(a, [row, col]); if (row & 1 || col & 1) continue; const w = step.has(a + 1) ? 2 : 1, h = step.has(a + s) ? 2 : 1, b = a + w, d = a + h * s, c = d + w; out.push(a, b, c, a, c, d); } return out;
}
