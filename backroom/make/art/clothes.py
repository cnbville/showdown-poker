# Vera's clothes: a wine red velvet jacket with satin lapels, a black top, a thin chain with a spade, gold hoops.
import sys, pickle; sys.path.insert(0, "/tmp/s2/make")
import numpy as np, human as H, shape as S, subdiv as D, body as BD
from shape import smoothstep
from scipy.interpolate import PchipInterpolator as PI, CubicSpline
from scipy.spatial import cKDTree
import bpy
from mathutils.bvhtree import BVHTree
from mathutils import Vector
unit = BD.unit
def lap(v, f, w, n, lam=.5): return S.smooth(v, f, np.broadcast_to(w, (len(v),)).astype(float), n, lam)
class Surface:
    def __init__(s, v, f): s.v, s.f, s.n = v, f, D.normals(v, f); s.b = BVHTree.FromPolygons(v.tolist(), [list(dict.fromkeys(q)) for q in f.tolist()]); s.t = cKDTree(v)
    def front(s, x, y):
        h, n, i, d = s.b.ray_cast(Vector((x, y, 12)), Vector((0, 0, -1)))
        if h is None: h, n, i, d = s.b.find_nearest(Vector((x, y, 1.0)))
        n = np.array(n); return np.array(h), n if n[2] > 0 else -n
    def near(s, p): h, n, i, d = s.b.find_nearest(Vector(p.tolist())); return np.array(h), np.array(n)
    def above(s, p, gap):
        """moves points out until they are gap above the surface"""
        o = p.copy()
        for k in range(len(p)):
            h, n = s.near(p[k]); q = (p[k] - h) @ n
            if q < gap: o[k] = p[k] + n * (gap - q)
        return o
def grid(P):
    """a net of points (a, b, 3) to a mesh"""
    a, b = P.shape[:2]; i = np.arange(a * b).reshape(a, b); f = np.stack([i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]], -1).reshape(-1, 4); return P.reshape(-1, 3), f
def flip(f): return f[:, ::-1]
def jacket(vb, W):
    t = S.FACES["helper-tights"]; idx, f = D.compact(t[(vb[t][:, :, 1].min(1) > .9) & (np.abs(vb[t][:, :, 1]).max(1) < 9)]); v = vb[idx].copy(); w = W[idx]; arm = w[:, [i for i, n in enumerate(BD.KEEP) if n[:-2] in ("upperarm", "uptwist", "lowerarm", "twist", "hand")]].sum(1); fore = w[:, [i for i, n in enumerate(BD.KEEP) if n[:-2] in ("lowerarm", "twist", "hand")]].sum(1)
    v = lap(v, f, .35 + .4 * (arm > .02) * (arm < .98), 3); n = D.normals(v, f); v = v + n * (.12 + .02 * arm + .03 * fore)[:, None]
    # square shoulders
    sh = np.exp(-(((np.abs(v[:, 0]) - 1.62) / .55) ** 2 + ((v[:, 1] - 4.52) / .45) ** 2 + ((v[:, 2] - .25) / .75) ** 2)); v[:, 1] += .19 * sh; v[:, 0] += np.sign(v[:, 0]) * .13 * sh
    # cloth spans from bust to bust
    c = smoothstep(1.35, .9, np.abs(v[:, 0])) * smoothstep(4.5, 4.0, v[:, 1]) * (v[:, 2] > .2); q = lap(v, f, c, 45); v[:, 2] = np.maximum(v[:, 2], q[:, 2] + .02); v = lap(v, f, .30, 4)
    # the cloth lies above the skin everywhere, also on the ridge of the shoulders
    b = S.FACES["body"]; bi, bf = D.compact(b[(vb[b][:, :, 1].min(1) > .6) & (vb[b][:, :, 1].max(1) < 5.6)]); skin = Surface(vb[bi], bf); v = skin.above(v, .085); v = lap(v, f, .25, 2); v = skin.above(v, .07)
    # open at the neck: a small opening first, the right one once the net is finer, so that its edge stays below the collar
    hole = lambda p, x, z: ((p[:, 0] / x) ** 2 + ((p[:, 2] + .06) / z) ** 2 < 1) & (p[:, 1] > 4.5)
    p = v[f].mean(1); k = ~hole(p, .60, .60) & (p[:, 1] < 5.12); i2, f = D.compact(f[k]); v, w = v[i2], w[i2]
    T1, f1 = D.catmull(f, len(v)); v, w, f = T1 @ v, T1 @ w, f1; p = v[f].mean(1); i2, f = D.compact(f[~hole(p, .80, .78)]); v, w = v[i2], w[i2]
    global _FULLW
    _FULLW = w
    # the front stands open in a V, the lapels cover its edge
    p = v[f].mean(1); k = ~((p[:, 2] > .3) & (np.abs(p[:, 0]) < np.interp(p[:, 1], [2.35, 3.3, 4.2, 4.6, 5.0], [.05, .33, .60, .80, .86])) & (p[:, 1] > 2.35)); i3, f3 = D.compact(f[k]); return v[i3], f3, w[i3], (v, f)
def T_full(vb, W):
    global _FULLW
    return _FULLW
def folds(v, f, w, seed=2):
    """soft creases where sleeves bend"""
    n = D.normals(v, f); d = np.zeros(len(v)); r = np.random.default_rng(seed)
    P = pose_points
    for sd, sg in (("_l", 1), ("_r", -1)):
        S0, E0, W0 = P["upperarm" + sd], P["lowerarm" + sd], P["hand" + sd]; a = unit(E0 - S0); b = unit(W0 - E0); inner = unit(-a + b); arm = w[:, [i for i, m in enumerate(BD.KEEP) if m in ("upperarm" + sd, "uptwist" + sd, "lowerarm" + sd, "twist" + sd)]].sum(1)
        q = v - E0; along = np.where((q @ a) < 0, q @ a, q @ b); side = q @ inner; ax = unit(np.cross(a, b)); ang = np.arctan2(q @ ax, side)
        near = np.exp(-(along / 1.0) ** 2); wave = 0
        for k in range(5): f0 = r.uniform(5.5, 8.5); wave = wave + r.uniform(.5, 1) * (np.abs(np.sin(along * f0 / 2 + 1.2 * np.sin(ang + r.uniform(0, 6)) * r.uniform(.4, 1) + r.uniform(0, 6))) ** .7 - .6)
        d += arm * near * wave * .021 * (1.2 + np.cos(ang))
        q = v - S0; along = q @ a; near = np.exp(-((along - .5) / .55) ** 2); wave = 0
        for k in range(3): wave = wave + (np.abs(np.sin((q @ unit(a + .5 * np.array([0, 0, 1.0]) * r.uniform(-1, 1))) * r.uniform(3, 4.5) + r.uniform(0, 6))) - .6)
        d += arm * near * wave * .018
        q = v - W0; along = q @ b; near = np.exp(-((along + .55) / .45) ** 2); wave = np.abs(np.sin(along * 7 + .7 * np.sin(np.arctan2(q @ ax, q @ inner)))) - .6; d += arm * near * wave * .020
    return v + n * d[:, None]
def lapels(srf):
    """each lapel is a leaf: from the fold at the edge of the V to its outer edge, and on below the collar"""
    out = []
    fold = PI([2.30, 2.8, 3.3, 3.8, 4.2, 4.42, 4.65, 4.90], [.03, .13, .235, .355, .47, .54, .62, .67]); m, k = 44, 9; edge = PI([2.32, 2.75, 3.2, 3.65, 3.98, 4.10], [.06, .38, .66, .91, 1.10, 1.17])
    for sg in (1, -1):
        P = np.zeros((m, k + 2, 3))
        for a in range(m):
            t = a / 33; y0 = 2.30 + 2.12 * t if t <= 1 else 4.42 + .46 * (t - 1) / (10 / 33); x0 = float(fold(y0)); lift = 1.0
            if t <= .97: y1 = 2.32 + 1.78 * min(1, t / .97); x1 = float(edge(y1))
            elif t <= 1: q = (t - .97) / .03; y1 = 4.10 + .16 * q; x1 = 1.17 - .20 * q
            else: q = (t - 1) / (10 / 33); x0 += .10 * min(1, q * 3); y1 = y0 - .10; x1 = x0 + .38 - .10 * min(1, q * 2); lift = .30
            for b in range(k):
                s = b / (k - 1); x, y = x0 + (x1 - x0) * s, y0 + (y1 - y0) * s; h, n = srf.front(sg * x, y); P[a, b] = h + n * lift * (.075 * (1 - s) ** 2 + .040 + .030 * np.sin(np.pi * s))
            h, n = srf.front(sg * (x1 + .012), y1 - .004); P[a, k] = h + n * .012; P[a, k + 1] = h - n * .03
        first = P[:, :1].copy(); first[:, 0, 0] -= sg * .035; first[:, 0, 2] -= .05; second = first.copy(); second[:, 0, 0] += sg * .02; second[:, 0, 2] -= .12; P = np.concatenate([second, first, P], 1); v, f = grid(P); out.append((v, f if sg < 0 else flip(f)))
    return out
def collar(srf):
    fold = np.array([[.535, 4.41, .98], [.66, 4.72, .60], [.69, 5.02, .06], [.44, 5.20, -.40], [0, 5.26, -.58]]); leaf = np.array([[.955, 4.285, .92], [1.12, 4.52, .55], [1.13, 4.78, .02], [.72, 4.80, -.66], [0, 4.78, -.92]])
    full = lambda q: np.r_[q, (q[:-1] * [-1, 1, 1])[::-1]]; t = np.linspace(0, 1, 9); A = CubicSpline(t, full(fold)); B_ = CubicSpline(t, full(leaf)); n, k = 72, 7; P = np.zeros((n, k + 4, 3))
    for a in range(n):
        u = a / (n - 1); p, q = A(u), B_(u); up = np.array([0, 1, 0])
        for b in range(k): s = b / (k - 1); P[a, 2 + b] = p + (q - p) * s + up * (.10 * np.sin(np.pi * min(1, s * 1.0)) * (1 - s) ** .5)
        c = np.array([0, p[1], -.02]); inw = unit(c - p); P[a, 1] = p + inw * .035 - up * .03; P[a, 0] = p + inw * .05 - up * .42; P[a, k + 2] = q - up * .01; P[a, k + 3] = q - up * .02
    v, f = grid(P); v = v.reshape(n, k + 4, 3); core = srf.above(v[:, 2:2 + k].reshape(-1, 3), .075).reshape(n, k, 3); v[:, 2:2 + k] = core; low = srf.above(v[:, k + 2:k + 4].reshape(-1, 3), .02).reshape(n, 2, 3); v[:, k + 2:k + 4] = low
    q, f = grid(v); q = lap(q, f, .4, 2); return q, flip(f)
def top(srf):
    m, k = 40, 26; P = np.zeros((k + 2, m, 3))
    for b in range(m):
        x = -.86 + 1.72 * b / (m - 1); yn = 3.70 + .62 * (abs(x) / .7) ** 1.7
        for a in range(k): y = 2.2 + (yn - 2.2) * a / (k - 1); h, n = srf.front(x, y); P[a, b] = h + n * .055
        h, n = srf.front(x, yn + .02); P[k, b] = h + n * .035; P[k + 1, b] = h - n * .02
    v, f = grid(P); w = np.ones(len(v)); w[-2 * m:] = 0; v2 = lap(v, f, w, 10); v2[:, 2] = np.maximum(v2[:, 2], v[:, 2]); return v2, flip(f)
def tube(path, r, n=8, closed=False):
    path = np.asarray(path, float); m = len(path); T = unit(np.roll(path, -1, 0) - np.roll(path, 1, 0)) if closed else unit(np.gradient(path, axis=0)); u = unit(np.cross(T[0], [.3, .9, .2])); V = []
    for i in range(m): u = unit(u - (u @ T[i]) * T[i]); w = np.cross(T[i], u); a = np.linspace(0, 2 * np.pi, n, endpoint=False); V.append(path[i] + (np.outer(np.cos(a), u) + np.outer(np.sin(a), w)) * (r if np.isscalar(r) else r[i]))
    f = [[i * n + j, i * n + (j + 1) % n, ((i + 1) % m) * n + (j + 1) % n, ((i + 1) % m) * n + j] for i in range(m if closed else m - 1) for j in range(n)]; return np.concatenate(V), flip(np.array(f))
def chain(srf):
    """a thin chain on the skin with a small spade; both ends run in below the collar"""
    P = []
    for u in np.linspace(-1, 1, 71): q = abs(u); x = .80 * np.sign(u) * q ** .86; y = 4.13 + .98 * q ** 1.75; h, n = srf.front(x, y); P.append(h + n * .022)
    P = np.array(P); v, f = tube(P, .0085, 6); return v, f, P[35]
def spade(at, k=.085):
    a = np.linspace(0, 1, 40); out = []      # outline of a spade
    q = []
    for u in np.linspace(0, 1, 24): th = np.pi * u; q.append((np.sin(th) ** 1.0 * (1 - .30 * u) * .98 * (u ** .55), 1 - 1.55 * u))
    q = [(x, y) for x, y in q if y > -.52] + [(.10, -.36), (.16, -.62), (.34, -.80), (0, -.80)]; pts = q + [(-x, y) for x, y in q[::-1] if x > 0]; pts = np.array(pts) * k; c = pts.mean(0); n = len(pts); V = np.r_[np.c_[pts, np.full(n, .010)], np.c_[pts, np.full(n, -.010)], [[c[0], c[1], .028]], [[c[0], c[1], -.012]]]; f = [[i, (i + 1) % n, 2 * n, 2 * n] for i in range(n)] + [[(i + 1) % n, i, i + n, (i + 1) % n + n] for i in range(n)]; return V + at + np.array([0, -.135, .012]), flip(np.array(f))
def hoop(at, sg, R=.215, r=.019):
    a = np.linspace(0, 2 * np.pi, 44, endpoint=False); p = np.c_[np.sin(a) * .20, -R + R * np.cos(a), np.sin(a) * R * .97]; return tube(p + at, r, 10, True)
pose_points = {}
def build(h):
    global pose_points
    w = h["w"]; rig = BD.Rig(w); R = BD.seat_pose(rig); M, T, P = BD.solve(rig, R); pose_points = {n: P[i] for n, i in rig.id.items()}; vb = BD.lbs(w, rig.W, M, T); out = {"rig": (rig, M, T, P), "vb": vb}
    v, f, wt, (fv, ff) = jacket(vb, rig.W); fw = T_full(vb, rig.W); full = Surface(fv, ff); v2 = folds(v, f, wt); T2, f2 = D.catmull(f, len(v2)); out["jacket"] = (T2 @ v2, f2, T2 @ wt); tr = cKDTree(fv)
    # skin weights of the parts on top come from the cloth below
    W_ = fw
    def carry(p, src=None): d, i = tr.query(p, 6); q = 1 / (d + .02) ** 2; return (q[..., None] * W_[i]).sum(1) / q.sum(1)[:, None]
    L = lapels(full); C = collar(full); vs = [L[0][0], L[1][0], C[0]]; fs = [L[0][1], L[1][1] + len(L[0][0]), C[1] + len(L[0][0]) + len(L[1][0])]; lv, lf = np.concatenate(vs), np.concatenate(fs); T3, lf2 = D.catmull(lf, len(lv)); lv2 = T3 @ lv; out["lapel"] = (lv2, lf2, carry(lv2))
    t = S.FACES["helper-tights"]; ti, tf = D.compact(t[vb[t][:, :, 1].min(1) > .9]); q = vb[ti]; T4, tf2 = D.catmull(tf, len(q)); chest = Surface(T4 @ lap(q, tf, .3, 2), tf2); a, b = top(chest); out["top"] = (a, b, carry(a))
    skin = Surface(h["T"] @ vb[h["idx"]], h["f"]); a, b, mid = chain(skin); c, d = spade(mid); g = np.r_[a, c]; out["gold"] = (g, np.r_[b, d + len(a)], carry(g))
    for sg, s in ((1, "l"), (-1, "r")):
        lobe = h["pos"][(h["pos"][:, 0] * sg > .5) & (h["fld"][:, 2] > .5)]; k = lobe[np.argsort(lobe[:, 1])[:12]].mean(0); e = k + [sg * .035, .06, .0]; out["hoop" + s] = (*hoop(e * 0, sg), e)
    return out
if __name__ == "__main__":
    h = pickle.load(open("/tmp/s2/cache/head.pkl", "rb")); o = build(h); pickle.dump(o, open("/tmp/s2/cache/clothes.pkl", "wb")); hv = pickle.load(open("/tmp/s2/cache/hair.pkl", "rb")); vb = o["vb"]; hp = h["T"] @ vb[h["idx"]]; print({k: (len(x[0]), len(x[1])) for k, x in o.items() if k in ("jacket", "lapel", "top", "gold")})
    import face as F
    out = {"v_body": hp, "f_body": h["f"], "v_hair": hv[0], "f_hair": hv[1], "c_hair": np.where(hv[4][:, :1] > .5, [[.55, .56, .6]], [[.02, .017, .02]]), "views": np.array([0, 35, -50, 180]), "at": np.array([0, 5.0, .8]), "r": 3.3}
    b = S.FACES["body"]; k = rigw = o["rig"][0].W[b][:, :, [i for i, n in enumerate(BD.KEEP) if n[:-2] in ("twist", "hand") or n[:4] in ("thum", "inde", "midd", "ring", "pink")]].sum(2).min(1) > .6; out["v_hands"], out["f_hands"] = vb, b[k]
    for n, c in (("jacket", (.20, .012, .03)), ("lapel", (.10, .005, .015)), ("top", (.012, .011, .013)), ("gold", (.8, .5, .15))): out["v_" + n], out["f_" + n], out["c_" + n] = o[n][0], o[n][1], np.array(c)
    for s in "lr": out["v_hoop" + s], out["f_hoop" + s], out["c_hoop" + s] = o["hoop" + s][0] + o["hoop" + s][2], o["hoop" + s][1], np.array((.8, .5, .15))
    for s in "lr": ev, ef = F.eyeball(h["E"][s][1]); z = (ev - h["E"][s][1])[:, 2] / F.RB; a = np.degrees(np.arccos(np.clip(z, -1, 1))); out["v_eye" + s], out["f_eye" + s], out["c_eye" + s] = ev, ef, np.where(a[:, None] < 10.5, [[.01, .01, .01]], np.where(a[:, None] < 25, [[.16, .25, .12]], [[.8, .78, .76]]))
    np.savez("/tmp/s2/cache/dressed.npz", **out)
