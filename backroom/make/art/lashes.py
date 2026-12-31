# Eyelashes: dark curved spikes on the edge of each upper lid, longer to the outside, that turn with the lid when she blinks.
import sys; sys.path.insert(0, "/tmp/s2/make")
import numpy as np, face as F
from scipy.spatial import cKDTree
unit = lambda v: v / np.linalg.norm(v, axis=-1, keepdims=True)
def rotx(p, m, a): y, z = p[..., 1] - m[1], p[..., 2] - m[2]; c, s = np.cos(a), np.sin(a); q = p.copy(); q[..., 1] = m[1] + y * c + z * s; q[..., 2] = m[2] - y * s + z * c; return q
def build(h, seed=4):
    w, E, M = h["w"], h["E"], h["M"]; V, Fc, G = [], [], []; n0 = 0; roots, rot = [], []; r = np.random.default_rng(seed)
    for s, N, sg in (("l", "Left", 1), ("r", "Right", -1)):
        ring, m = E[s]; A, L, Al, Ll = M["_lid" + N]; lo, hi = A.min(), A.max(); R = F.RB * 1.082
        def on(az, el): return m + R * np.array([np.sin(az), np.cos(az) * np.sin(el), np.cos(az) * np.cos(el)])
        def spike(az, el, length, width, up, out, low=False):
            nonlocal n0
            p0 = on(az, el); nrm = unit(p0 - m); side = np.array([sg, 0, 0]); d = unit(nrm + np.array([0, 1, 0]) * up + side * out); t = np.linspace(0, 1, 6)[:, None]; curve = p0 + (nrm * .9 + side * out * .5) * length * t * .55 + d * length * (t ** 1.6) * .75; tan = unit(np.cross(d, np.array([0, 1, 0]))); wd = width * (1 - t ** 1.4) + .0006
            v = np.concatenate([curve - tan * wd, curve + np.array([0, .4, .4]) * wd, curve + tan * wd], 1).reshape(-1, 3); f = [[i * 3 + j, i * 3 + j + 1, (i + 1) * 3 + j + 1, (i + 1) * 3 + j] for i in range(5) for j in range(2)]
            V.append(v); Fc.append(np.array(f) + n0); n0 += len(v); roots.extend([p0] * len(v)); a = 0 if low else np.interp(az, A, L) - np.interp(az, Al, Ll) + .03; rot.extend([(s, max(a, 0))] * len(v))
        for i in range(26):
            q = (i + .5) / 26; k = q if sg > 0 else 1 - q; az = lo + (hi - lo) * (.10 + .92 * k) if sg > 0 else lo + (hi - lo) * (-.02 + .92 * k); az = np.clip(az, lo, hi); el = np.interp(az, A, L) + .012; spike(az, el, (.062 + .072 * q ** 1.4) * r.uniform(.85, 1.15), .0085, .34 + .30 * q, .12 + .80 * q ** 1.6 + r.normal(0, .04))
        for i in range(13):
            q = (i + .5) / 13; k = q if sg > 0 else 1 - q; az = lo + (hi - lo) * (.30 + .60 * k) if sg > 0 else lo + (hi - lo) * (.10 + .60 * k); el = np.interp(az, Al, Ll) - .01; spike(az, el, (.030 + .022 * q) * r.uniform(.85, 1.15), .0045, -.75, .1 + .5 * q, True)
    v, f, roots = np.concatenate(V), np.concatenate(Fc), np.array(roots); tr = cKDTree(w[:13380]); d, i = tr.query(roots, 4); q = 1 / (d + .004) ** 2; q /= q.sum(1, keepdims=True); mor = {}
    for n, dlt in M.items():
        if n[0] == "_": continue
        o = (q[..., None] * dlt[i]).sum(1)
        if n.startswith("eyeBlink") or n.startswith("blinkMid"):
            s = "l" if n.endswith("Left") else "r"; o = np.zeros_like(v); m = E[s][1]
            for a in sorted({x for x in rot if x[0] == s}):
                k = np.array([x == a for x in rot]); full = rotx(v[k], m, -a[1]) - v[k]; o[k] = full if n[0] == "e" else rotx(v[k], m, -a[1] * .5) - v[k] - .5 * full
        if np.abs(o).max() > 1e-4: mor[n] = o
        else: mor[n] = o * 0
    return v, f, mor
