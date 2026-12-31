# Vera's hair: a black bob with a silver streak, parted on her right, tucked behind her right ear. Every lock is a thin bent band.
import sys, pickle; sys.path.insert(0, "/tmp/s2/make")
import numpy as np, subdiv as D
from shape import smoothstep
from scipy.spatial import cKDTree
C = np.array([0, 7.18, .22])
def unit(v): return v / np.linalg.norm(v, axis=-1, keepdims=True)
class Skull:
    def __init__(s, pos, ear):
        d = pos - C; k = (pos[:, 1] > 5.6) & (ear < .15); s.r = np.linalg.norm(d[k], axis=1); s.t = cKDTree(unit(d[k]))
    def __call__(s, u):
        q, i = s.t.query(unit(u), 24); w = np.exp(-(q / .10) ** 2) + 1e-9; return (w * s.r[i]).sum(-1) / w.sum(-1)
def slerp(a, b, t): o = np.arccos(np.clip((a * b).sum(), -1, 1)); so = np.sin(o); return (np.sin((1 - t) * o)[:, None] * a + np.sin(t * o)[:, None] * b) / so
PART_X = -.36
def part(s):
    """a point of the parting: s from the hairline in front to the crown"""
    a = np.radians(np.interp(s, [0, 1], [43, 122])); return unit(np.array([PART_X * (1 - .55 * s), np.sin(a), np.cos(a)]))
def bez(a, m, b, t):
    q = (1 - t)[:, None] ** 2 * a + (2 * t * (1 - t))[:, None] * m + (t ** 2)[:, None] * b; return unit(q)
def at(az, el): az, el = np.radians(az), np.radians(el); return np.array([np.sin(az) * np.cos(el), np.sin(el), np.cos(az) * np.cos(el)])
def strand(skull, s, side, phi, lift, end, n=22, curl=.0, tuck=False, flare=0.0):
    """from the parting over the head to the azimuth phi (0 = front, + = her left), then down to the height end"""
    d0 = part(s); az = np.radians(phi); el = np.radians(-4 if not tuck else -2); d1 = np.array([np.sin(az) * np.cos(el), np.sin(el), np.cos(az) * np.cos(el)]); n1 = int(n * .56); t = np.linspace(0, 1, n1); front = (1 - smoothstep(0, .46, s)) ** 1.3 * (1.0 if side > 0 else .9); mid = unit(slerp(d0, d1, np.array([.5]))[0]) * 1.25; mid = mid * (1 - front) + front * (2.1 * at(19, 13) if side > 0 else 1.9 * at(-50, 24)); d = bez(d0, mid, d1, t)
    r = skull(d); vol = np.interp(t, [0, .06, .2, .5, .8, 1], [.05, .11, .19, .24, .23, .21]) * (1.0 if not tuck else np.interp(t, [0, .3, 1], [1, .70, .34])); p = C + d * (r + vol * lift)[:, None]
    q0 = p[-1]; n2 = n - n1; y = np.linspace(q0[1], end, n2 + 1)[1:]; h = (q0[1] - y) / (q0[1] - end); o = unit(np.array([q0[0], 0, q0[2] - C[2]]))
    # towards the ends the hair swings in, following the jaw
    inn = curl * h ** 2.4; out = flare * np.sin(np.pi * h) ; f = q0[None] + np.outer(out - inn, o); f[:, 1] = y
    fwd = np.outer(.10 * h ** 1.5 * np.clip(np.cos(az) + .35, 0, 1), [0, 0, 1]); p = np.r_[p, f + fwd]
    k = np.ones(5) / 5
    for _ in range(3): e = np.r_[p[:1] * 2 - p[2:0:-1], p, p[-1:] * 2 - p[-2:-4:-1]]; p2 = np.stack([np.convolve(e[:, j], k, "valid") for j in range(3)], 1); p2[0], p2[-1] = p[0], p[-1]; p = p2
    return p
def band(p, w, m=5, bulge=.35, twist=0.0, taper=.84, root=.55, center=C):
    """a lock around the line p: a band with an arched cross-section that gets thin at the end"""
    n = len(p); T = np.gradient(p, axis=0); T = unit(T); out = p - (center + np.outer(np.minimum(p[:, 1] - center[1], 0), [0, 1, 0])); out = unit(out - (out * T).sum(1, keepdims=True) * T); B = np.cross(T, out); t = np.linspace(0, 1, n)
    ww = w * (root + (1 - root) * smoothstep(0, .25, t)) * (1 - .93 * smoothstep(taper, 1.0, t) ** 1.25); a = twist * t
    V, U = [], []
    for j in range(m):
        x = -1 + 2 * j / (m - 1); ca, sa = np.cos(a)[:, None], np.sin(a)[:, None]; BB = B * ca + out * sa; OO = out * ca - B * sa; V.append(p + BB * (x * ww)[:, None] + OO * (bulge * ww * (1 - x * x))[:, None]); U.append(np.c_[np.full(n, (x + 1) / 2), t])
    V = np.stack(V, 1).reshape(-1, 3); U = np.stack(U, 1).reshape(-1, 2); f = [[i * m + j, i * m + j + 1, (i + 1) * m + j + 1, (i + 1) * m + j] for i in range(n - 1) for j in range(m - 1)]
    return V, np.array(f), U, np.repeat(T, m, 0)
def build(pos, ear, seed=5):
    r = np.random.default_rng(seed); sk = Skull(pos, ear); V, Fc, U, Tn, Col, Sway = [], [], [], [], [], []; n0 = 0
    def add(p, w, silver=0.0, layer=0.0, **k):
        nonlocal n0; v, f, u, t = band(p, w, **k); V.append(v); Fc.append(f + n0); U.append(u); Tn.append(t); h = np.clip((7.2 - v[:, 1]) / 1.3, 0, 1); Col.append(np.c_[np.full(len(v), silver), np.full(len(v), layer), np.full(len(v), r.random()), h]); n0 += len(v)
    def end(phi): return 5.78 + .10 * np.cos(np.radians(phi)) - .02
    # three layers on her left: a closed one below, full locks, loose ones on top
    L0, L1 = 47, 182
    for lay, count, w, lift in ((0, 34, .115, .72), (1, 42, .082, .92), (2, 26, .055, 1.04)):
        for i in range(count):
            q = (i + r.uniform(-.25, .25)) / (count - 1); q = np.clip(q, 0, 1); phi = L0 + (L1 - L0) * q ** 1.08; s = q ** 1.15; p = strand(sk, s, 1, phi, lift + r.normal(0, .035), end(phi) + r.normal(0, .035) - .03 * lay, curl=.17 + r.normal(0, .03), flare=.05 + r.normal(0, .015), n=40 if q < .10 else 30 if lay else 22)
            silver = 1.0 if (lay == 1 and i in (2, 3)) or (lay == 2 and i in (1, 2)) else 0.0; add(p, w * r.uniform(.85, 1.15), silver, lay, twist=r.normal(0, .16), bulge=r.uniform(.22, .42), root=.10 if silver else .55)
    # her right: tucked behind the ear
    R0, R1 = -99, -182
    for lay, count, w, lift in ((0, 26, .115, .72), (1, 30, .082, .92), (2, 16, .055, 1.04)):
        for i in range(count):
            q = np.clip((i + r.uniform(-.25, .25)) / (count - 1), 0, 1); phi = R0 + (R1 - R0) * q; s = q ** 1.1; p = strand(sk, s, -1, phi, lift + r.normal(0, .035), end(phi) + r.normal(0, .035) - .03 * lay, curl=.15 + r.normal(0, .03), tuck=q < .35, flare=.03, n=36 if q < .12 else 30 if lay else 22)
            add(p, w * r.uniform(.85, 1.15), 0, lay, twist=r.normal(0, .16), bulge=r.uniform(.22, .42))
    # a few loose hairs
    for i in range(26):
        sd = 1 if r.random() < .62 else -1; q = r.random(); phi = L0 + (L1 - L0) * q if sd > 0 else R0 + (R1 - R0) * q; p = strand(sk, q, sd, phi + r.normal(0, 3), 1.12 + abs(r.normal(0, .06)), end(phi) + r.normal(0, .09), curl=.10 + r.normal(0, .06), tuck=sd < 0 and q < .35, flare=.07 + r.normal(0, .03)); add(p, r.uniform(.008, .014), 1.0 if sd > 0 and q < .07 else 0, 3, m=3, bulge=.3, taper=.6)
    return np.concatenate(V), np.concatenate(Fc), np.concatenate(U), np.concatenate(Tn), np.concatenate(Col)
if __name__ == "__main__":
    h = pickle.load(open("/tmp/s2/cache/head.pkl", "rb")); v, f, u, t, c = build(h["pos"], h["fld"][:, 2]); print("hair points", len(v), "quads", len(f)); pickle.dump((v, f, u, t, c), open("/tmp/s2/cache/hair.pkl", "wb"))
    out = {"v_body": h["pos"], "f_body": h["f"], "v_hair": v, "f_hair": f, "c_hair": np.where(c[:, :1] > .5, [[.55, .56, .6]], [[.02, .017, .02]]), "at": np.array([0, 7.0, .2]), "r": 1.75, "views": np.array([0, 40, -40, 150])}
    for s in "lr":
        import face as F
        ev, ef = F.eyeball(h["E"][s][1]); z = (ev - h["E"][s][1])[:, 2] / F.RB; a = np.degrees(np.arccos(np.clip(z, -1, 1))); out["v_eye" + s], out["f_eye" + s], out["c_eye" + s] = ev, ef, np.where(a[:, None] < 10.5, [[.01, .01, .01]], np.where(a[:, None] < 25, [[.16, .25, .12]], [[.8, .78, .76]]))
    np.savez("/tmp/s2/cache/hair.npz", **out)
