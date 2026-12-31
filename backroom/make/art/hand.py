# Her hands get the measures of a person: the base model has fingers that are a fifth too long. Then knuckles, sinews, nails of their own and the places of the creases.
# units: 10 cm. Everything happens in the pose she was made in, bones and points move together.
import numpy as np, subdiv as D, shape as S
from shape import smoothstep
unit = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-12)
FINGERS = ("thumb", "index", "middle", "ring", "pinky")
# how long each part becomes (against the model), and how thick
LONG = {"thumb": (1.10, .80, .78), "index": (1.00, .80, .74), "middle": (1.02, .76, .74), "ring": (1.00, 1.00, .75), "pinky": (1.06, .96, .86)}
THICK = {"thumb": (1.02, 1.06, 1.10), "index": (1.02, 1.05, 1.06), "middle": (1.02, 1.06, 1.08), "ring": (1.0, 1.05, 1.07), "pinky": (1.0, 1.04, 1.06)}
PALM = .945
def measures(rig, PP, tips):
    """new places of the joints and the stretch of every bone"""
    P = PP.copy(); A = {}; end = {}
    for s in ("_l", "_r"):
        w = rig.id["hand" + s]; A[w] = np.eye(3) * PALM
        for g in FINGERS:
            up = w
            for k in range(3):
                b = rig.id[f"{g}_0{k + 1}{s}"]; P[b] = P[up] + A[up] @ (PP[b] - PP[up]); e = PP[rig.id[f"{g}_0{k + 2}{s}"]] if k < 2 else tips[f"{g}_03{s}"]; d = unit(e - PP[b]); t = THICK[g][k]; A[b] = np.eye(3) * t + (LONG[g][k] - t) * np.outer(d, d); up = b
            end[f"{g}_03{s}"] = P[b] + A[b] @ (tips[f"{g}_03{s}"] - PP[b])
    return P, A, end
def remodel(v, W, rig, PP, tips):
    P, A, end = measures(rig, PP, tips); o = np.zeros_like(v); rest = np.ones(len(v))
    for b, m in A.items(): o += W[:, b:b + 1] * (P[b] + (v - PP[b]) @ m.T); rest -= W[:, b]
    return o + rest[:, None] * v, P, end
def frame(P, s):
    w, m = P["hand" + s], P["middle_01" + s]; f = unit(m - w); side = P["index_01" + s] - P["pinky_01" + s]; n = unit(np.cross(f, side)) * (-1 if s == "_l" else 1); t = unit(side - (side @ f) * f); return w, f, t, n
def details(v, f, W, rig, P, end):
    """knuckles, the sinews on the back of the hand and slightly wider joints"""
    N = D.normals(v, f); d = np.zeros(len(v)); at = lambda n: P[rig.id[n]]
    for s, sg in (("_l", 1), ("_r", -1)):
        J = {n[:-2]: P[i] for n, i in rig.id.items() if n.endswith(s)}; J = {k + s: q for k, q in J.items()}; w, fw, t, n = frame(J, s); own = (v[:, 0] * sg > 0); back = smoothstep(.15, .75, N @ n) * own; q = v - w; a = q @ fw
        for g in FINGERS[1:]:
            m = at(g + "_01" + s); r = v - m; r = r - np.outer(r @ n, n); d += back * .016 * np.exp(-(np.linalg.norm(r, axis=1) / .085) ** 2)      # the head of the bone
            u = unit((m - w) - ((m - w) @ n) * n); L = (m - w) @ u; x = (q @ u) / L; c = q - np.outer(q @ n, n); c = np.linalg.norm(c - np.outer(c @ u, u), axis=1); d += back * .0075 * np.exp(-(c / .026) ** 2) * smoothstep(.25, .55, x) * smoothstep(1.02, .86, x)      # its sinew
        K = [at(g + "_01" + s) for g in FINGERS[1:]]
        for a_, b_ in zip(K, K[1:]): r = v - (a_ + b_) / 2 - fw * .03; r = r - np.outer(r @ n, n); d -= back * .012 * np.exp(-(np.linalg.norm(r, axis=1) / .06) ** 2)
        for g in FINGERS:
            for k in (2, 3):
                m = at(f"{g}_0{k}{s}"); ax = unit((at(f"{g}_03{s}") if k == 2 else end[f"{g}_03{s}"]) - m); r = (v - m) @ ax; on = W[:, [rig.id[f"{g}_0{j}{s}"] for j in (k - 1, k)]].sum(1); d += own * on * (.0045 if k == 2 else .0022) * np.exp(-(r / .055) ** 2)
    return v + N * d[:, None]
def creases(v, f, W, rig, P, end):
    """for every point: how far it lies from the next finger joint along the finger, and how strongly the skin wrinkles there"""
    N = D.normals(v, f); far = np.full(len(v), .5); how = np.zeros(len(v)); at = lambda n: P[rig.id[n]]
    for s, sg in (("_l", 1), ("_r", -1)):
        J = {k: P[i] for k, i in rig.id.items()}; w, fw, t, n = frame(J, s)
        for g in FINGERS:
            for k in (2, 3):
                m = at(f"{g}_0{k}{s}"); e = at(f"{g}_03{s}") if k == 2 else end[f"{g}_03{s}"]; ax = unit(e - at(f"{g}_0{k - 1}{s}")); r = (v - m) @ ax; on = W[:, [rig.id[f"{g}_0{j}{s}"] for j in (k - 1, k)]].sum(1); near = np.abs(r) < .16; q = on * near * (1.0 if k == 2 else .75) * smoothstep(.13, .05, np.abs(r)); take = q > how; far[take] = .5 + r[take] / .4; how = np.maximum(how, q)
    return np.c_[np.clip(far, 0, 1), np.clip(how, 0, 1)]
def nails(v, f, W, rig, P, end, paint):
    """a plate with a clean edge for every finger, laid on the skin. paint: where the model has its nails (0 to 1)"""
    from mathutils.bvhtree import BVHTree
    from mathutils import Vector
    N = D.normals(v, f); out = []; A = 15; B = 21
    for s, sg in (("_l", 1), ("_r", -1)):
        for g in FINGERS:
            b = rig.id[f"{g}_03{s}"]; sel = (W[:, b] > .5) & (paint > .6); d0 = unit(end[f"{g}_03{s}"] - P[b]); nn = N[sel].mean(0); c = v[sel].mean(0); nn = unit(nn); d = unit(d0 - (d0 @ nn) * nn); w = np.cross(d, nn)
            mine = W[f].min(1)[:, b] > .3 if False else (W[f][:, :, b].min(1) > .35); tr = BVHTree.FromPolygons(v.tolist(), [list(dict.fromkeys(q)) for q in f[mine].tolist()]); fin = v[W[:, b] > .6]; tip = ((fin - c) @ d).max()
            band = fin[np.abs((fin - c) @ d) < .025] - c; wide = np.ptp(band @ w); hw = wide * .5 * (.80 if g != "thumb" else .74); mid = ((band @ w).max() + (band @ w).min()) / 2; L = {"thumb": .150, "index": .122, "middle": .126, "ring": .122, "pinky": .102}[g]; over = .016; y1 = tip + over; y0 = y1 - L
            def ground(x, y):
                p = c + w * (x + mid) + d * y + nn * .4; h = tr.ray_cast(Vector(p.tolist()), Vector((-nn).tolist()), 1.0); return None if h[0] is None else float((np.array(h[0]) - c) @ nn)
            ys = np.linspace(y0 - .05, tip - .035, 9); hs = [ground(0, y) for y in ys]; hs = np.array([h if h is not None else np.nan for h in hs]); ok = ~np.isnan(hs); q = np.polyfit(ys[ok], hs[ok], 2 if ok.sum() > 3 else 1); q = np.array([0, *q]) if len(q) == 2 else q; q[0] = np.clip(q[0], -4, 0)
            side = [ground(x * hw, (y0 + tip) / 2) for x in (-.72, .72)]; drop = np.mean([ground(0, (y0 + tip) / 2) - x for x in side if x is not None]); k = np.clip(drop / (.72 * hw) ** 2, 2.5, 9)
            G = np.zeros((B, A + 2, 3))
            for i in range(B):
                e = (1 - np.cos(np.pi * i / (B - 1))) / 2; y = y0 + L * e; r = hw * (np.sqrt(max(0, 1 - ((.40 - e) / .40) ** 2)) ** .95 if e < .40 else 1) * (1 if e < .62 else np.sqrt(max(0, 1 - ((e - .62) / .38) ** 2.6)) ** .85); r = max(r, .0006)
                for j in range(A):
                    x = r * np.sin((j / (A - 1) * 2 - 1) * np.pi / 2); G[i, j + 1] = c + w * (x + mid) + d * y + nn * (np.polyval(q, y) + .0042 - k * x * x)
                G[i, 0] = G[i, 1] - nn * .010; G[i, -1] = G[i, -2] - nn * .010
            r0 = G[:1].copy() - nn * .010; r1 = G[-1:].copy() - nn * .010; G = np.concatenate([r0, G, r1]); a_, b_ = G.shape[:2]; i = np.arange(a_ * b_).reshape(a_, b_); q4 = np.stack([i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]], -1).reshape(-1, 4); p = G.reshape(-1, 3)
            if (D.normals(p, q4)[(a_ // 2) * b_ + b_ // 2] @ nn) < 0: q4 = q4[:, ::-1]
            out.append((p, q4, b, g + s, wide, k, (c, w, d, nn, mid, hw, y0, tip, q)))
    return out
def seat(v, f, W, plates, hold=.0032):
    """the skin around and below a plate: the folded nail bed of the model is spread out flat and laid just below the new nail"""
    from scipy import sparse
    o = v.copy(); e = np.r_[f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 3]], f[:, [3, 0]]]; e = np.unique(np.sort(e[e[:, 0] != e[:, 1]], 1), axis=0); A = sparse.coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), shape=(len(v), len(v))).tocsr(); A = sparse.diags(1 / np.maximum(np.asarray(A.sum(1)).ravel(), 1)) @ A
    for p, q, b, name, wide, k, (c, w, d, nn, mid, hw, y0, tip, poly) in plates:
        r = o - c; x, y, h = r @ w - mid, r @ d, r @ nn; g = np.polyval(poly, np.minimum(y, tip)) - k * x * x; m = (W[:, b] > .2) * smoothstep(1.50, 1.15, np.abs(x) / hw) * smoothstep(y0 - .095, y0 - .045, y) * smoothstep(tip + .004, tip - .022, y) * smoothstep(-.050, -.022, h - g); i = np.where(m > 0)[0]; B = A[i]
        for _ in range(150): x[i] += m[i] * .6 * (B @ x - x[i]); y[i] += m[i] * .6 * (B @ y - y[i])
        g = np.polyval(poly, np.minimum(y, tip)) - k * x * x; h = h + m * (g - hold - h); o[i] = c + np.outer(x[i] + mid, w) + np.outer(y[i], d) + np.outer(h[i], nn)
    return o
def build(v, f, W, rig, PP, tips, paint):
    """everything together: points, faces, weights, [nail or not], creases, new joints, new fingertips"""
    v, P, end = remodel(v, W, rig, PP, tips); v = details(v, f, W, rig, P, end); pl = nails(v, f, W, rig, P, end, paint); v = seat(v, f, W, pl); uv = creases(v, f, W, rig, P, end); V_, F_, W_, U_, nail = [v], [f], [W], [uv], [np.zeros(len(v))]; n = len(v)
    for p, q, b, *_ in pl: V_.append(p); F_.append(q + n); w = np.zeros((len(p), W.shape[1])); w[:, b] = 1; W_.append(w); U_.append(np.tile([[.5, 0]], (len(p), 1))); nail.append(np.ones(len(p))); n += len(p)
    return np.concatenate(V_), np.concatenate(F_), np.concatenate(W_), np.concatenate(nail), np.concatenate(U_), P, end
