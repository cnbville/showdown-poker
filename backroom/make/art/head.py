# The head of Vera: the round mesh, its places on the picture of the skin, and that picture itself.
import sys, os; sys.path.insert(0, "/tmp/s2/make")
import numpy as np, face as F, shape as S, human as H, skin as K, eyes_fit as EF, subdiv as D
from shape import smoothstep
from PIL import Image, ImageFilter
Z0 = .35; Y0, Y1, YA, YB = 3.0, 8.35, 5.75, 7.65      # the face between YA and YB gets most of the picture
def to_uv(p):
    a = np.arctan2(p[:, 0], p[:, 2] - Z0) / np.pi; t = np.abs(a); g = np.where(t < 1 / 3, .70 * 3 * t, .70 + .30 * (t - 1 / 3) * 1.5); u = .5 + .5 * np.sign(a) * g
    y = p[:, 1]; v = np.interp(y, [Y0, YA, YB, Y1], [0, .16, .86, 1]); return np.c_[u, v]
def fields(nb, E):
    """soft fields on the base mesh that later become sharp lines on the picture"""
    lips = (K.mask("lips") > .4).astype(float); nose = K.mask("face"); ears = (K.mask("ears") > .4).astype(float); rl, rr = E["l"][0].astype(float), E["r"][0].astype(float); ring = np.minimum(rl, rr); ring[ring > 40] = 40
    return np.c_[lips, ring, ears]
def raster(uv, tri, attrs, size, depth):
    """fills a picture with the attributes of the mesh, the front layer wins"""
    out = np.zeros((size, size, attrs.shape[1]), np.float32); zb = np.full((size, size), -1e9, np.float32); P = uv * [size, size]; P[:, 1] = size - P[:, 1]
    A, B, C = P[tri[:, 0]], P[tri[:, 1]], P[tri[:, 2]]; det = (B[:, 0] - A[:, 0]) * (C[:, 1] - A[:, 1]) - (C[:, 0] - A[:, 0]) * (B[:, 1] - A[:, 1]); lo = np.floor(np.minimum(np.minimum(A, B), C) - .5).astype(int); hi = np.ceil(np.maximum(np.maximum(A, B), C) + .5).astype(int)
    for k in range(len(tri)):
        if abs(det[k]) < 1e-9 or hi[k, 0] - lo[k, 0] > size * .3: continue
        x0, y0 = max(lo[k, 0], 0), max(lo[k, 1], 0); x1, y1 = min(hi[k, 0], size), min(hi[k, 1], size)
        if x1 <= x0 or y1 <= y0: continue
        X, Y = np.meshgrid(np.arange(x0, x1) + .5, np.arange(y0, y1) + .5); w1 = ((X - A[k, 0]) * (C[k, 1] - A[k, 1]) - (C[k, 0] - A[k, 0]) * (Y - A[k, 1])) / det[k]; w2 = ((B[k, 0] - A[k, 0]) * (Y - A[k, 1]) - (X - A[k, 0]) * (B[k, 1] - A[k, 1])) / det[k]; w0 = 1 - w1 - w2
        e = -.02; ok = (w0 >= e) & (w1 >= e) & (w2 >= e); i, j, l = tri[k]; z = w0 * depth[i] + w1 * depth[j] + w2 * depth[l]; zz = zb[y0:y1, x0:x1]; ok &= z > zz
        if ok.any(): zz[ok] = z[ok]; out[y0:y1, x0:x1][ok] = (w0[..., None] * attrs[i] + w1[..., None] * attrs[j] + w2[..., None] * attrs[l])[ok]
    return out, zb > -1e8
def grow(img, have, n=12):
    """colour runs a little over the edge, so that no gap shows"""
    img = img.copy(); have = have.copy()
    for _ in range(n):
        s = np.zeros_like(img); c = np.zeros(have.shape)
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)): h = np.roll(have, (dy, dx), (0, 1)); s += np.roll(img, (dy, dx), (0, 1)) * h[..., None]; c += h
        k = ~have & (c > 0); img[k] = s[k] / c[k][:, None]; have |= k
    return img
def srgb(h): h = h.lstrip("#"); return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)]) / 255
def noise(size, cell, seed, octaves=4):
    r = np.random.default_rng(seed); o = np.zeros((size, size)); a = 1; t = 0
    for i in range(octaves): n = max(2, int(size / cell * 2 ** i)); q = Image.fromarray(r.random((n, n)).astype(np.float32), "F").resize((size, size), Image.BICUBIC); o += a * np.asarray(q); t += a; a *= .5
    return o / t
def hairs(size, uvf, paths, seed=3):
    pass
def brow(side=1):
    """the line of an eyebrow seen from the front, x and y and half its width"""
    t = np.linspace(0, 1, 40); x = np.interp(t, [0, .35, .68, 1], [.165, .40, .655, .93]); y = np.interp(t, [0, .3, .66, 1], [7.265, 7.36, 7.425, 7.27])
    from scipy.interpolate import PchipInterpolator as PI
    x = PI([0, .35, .68, 1], [.175, .40, .645, .885])(t); y = PI([0, .32, .66, 1], [7.205, 7.285, 7.345, 7.215])(t); w = PI([0, .1, .45, .75, 1], [.026, .041, .037, .024, .003])(t); return t, side * x, y, w
def paint(P, have, fld, size, uvf):
    x, y, z = P[..., 0], P[..., 1], P[..., 2]; lips, ring = fld[..., 0], fld[..., 1]; ax = np.abs(x); col = np.ones((size, size, 3)) * srgb("#dcab93")
    def mix(c, m): nonlocal col; m = np.clip(m, 0, 1)[..., None]; col = col * (1 - m) + (srgb(c) if isinstance(c, str) else c) * m
    def blob(cx, cy, rx, ry, p=1.0): return np.exp(-(((ax - cx) / rx) ** 2 + ((y - cy) / ry) ** 2) * p)
    front = smoothstep(.2, .9, z)
    mix("#e7bfa8", .55 * blob(0, 7.5, .7, .4) * front); mix("#c48c76", .35 * (1 - smoothstep(4.9, 5.9, y)))          # forehead lighter, neck deeper
    mix("#d07c6c", .50 * blob(.70, 6.50, .33, .24) * front); mix("#d07f70", .34 * blob(0, 6.62, .17, .12) * front); mix("#cc8070", .22 * blob(0, 5.98, .22, .12) * front)   # cheeks, tip of the nose, chin
    mix("#cb8a78", .5 * smoothstep(.95, 1.15, ax) * (y > 6.2))                                                       # ears
    mix("#bb8878", .32 * blob(.33, 6.80, .24, .07) * front)                                                         # below the eyes
    mix(np.ones(3) * .5 * srgb("#cb937e") + srgb("#dcab93") * .5, .3 * (noise(size, 90, 1)[...] - .35))
    # make-up: a warm shade on the lid, darker to the outside and in the fold
    lid = (1 - smoothstep(21.5, 31, ring)) * smoothstep(6.93, 7.02, y) * front; mix("#9a5f55", .50 * lid * smoothstep(.10, .30, ax)); mix("#4d2a2c", .60 * lid * smoothstep(.38, .72, ax)); mix("#7c4a44", .40 * blob(.46, 7.13, .24, .035) * front)
    # liner along the upper lashes with a small wing, a fine line below
    up = smoothstep(6.90, 6.97, y - .12 * (ax - .345)); q_ = np.interp(ax, [.10, .22, .45, .62], [20.6, 21.3, 22.5, 23.4]); line = (1 - smoothstep(q_ - .5, q_ + .5, ring)) * up; mix("#140c0e", line * .97)
    wx = (ax - .60) / .20; wy = 6.955 + .13 * np.clip(wx, 0, 1) ** 1.15; half = .024 * (1 - np.clip(wx, 0, 1)) + .002; wing = smoothstep(half + .006, half - .002, np.abs(y - wy)) * (wx > -.25) * (wx < 1) * (z > .4); mix("#140c0e", wing * .95)
    low = (1 - smoothstep(20.3, 21.6, ring)) * (1 - up); mix("#6b3d35", low * .75); water = (1 - smoothstep(18.8, 19.8, ring)) * (1 - up); mix("#c98c80", water)
    # lips
    m = smoothstep(.42, .58, lips); edge = smoothstep(.30, .5, lips) * (1 - smoothstep(.5, .72, lips)); L = srgb("#9c1f30")[None, None] * (1 + .10 * (noise(size, 14, 5) - .5)[..., None]); mix(L, m); mix("#6f1422", .5 * edge * (lips > .3)); mix("#c23f4c", .45 * m * blob(0, 6.235, .16, .045)); mix("#7c1826", .35 * m * smoothstep(.22, .40, ax))
    # a beauty spot
    q = np.hypot((x - .335), (y - 6.52)); mix("#3a1c17", (1 - smoothstep(.012, .021, q)) * (z > .6) * .92)
    # eyebrows: many fine hairs, drawn at twice the size
    r = np.random.default_rng(11); from PIL import ImageDraw
    layer = Image.new("L", (size * 2, size * 2), 0); d = ImageDraw.Draw(layer)
    for sd in (1, -1):
        t, bx, by, bw = brow(sd); soft = np.zeros((size, size))
        for n in range(1500):
            k = r.random() ** .92; i = k * 39; bxk, byk, bwk = (np.interp(i, np.arange(40), q) for q in (bx, by, bw)); j = min(int(i) + 1, 39); dx, dy = bx[j] - bx[j - 1], by[j] - by[j - 1]; ln = np.hypot(dx, dy); dx, dy = dx / ln, dy / ln; o = r.uniform(-1, 1) * bwk; up_ = np.interp(k, [0, .25, .6, 1], [1.5, .9, .35, .12]) * (1 if o < 0 else .35)
            p0 = np.array([bxk - dy * o * sd, byk + dx * o * sd]); g = np.array([dx, dy + up_ * .75]); g /= np.linalg.norm(g); L_ = r.uniform(.05, .095) * np.interp(k, [0, .1, .8, 1], [.8, 1, .85, .5]); p1 = p0 + g * L_ * .55; p2 = p0 + g * L_ + np.array([sd * .012, -.012])
            pts = np.array([p0, p1, p2]); q3 = uvf(pts); d.line([(a * size * 2, (1 - b) * size * 2) for a, b in q3], fill=int(r.uniform(120, 235)), width=int(r.integers(2, 5)))
    B = np.asarray(layer.resize((size, size), Image.LANCZOS)).astype(float) / 255; soft = np.zeros((size, size))
    for sd in (1, -1):
        t, bx, by, bw = brow(sd); fine = np.linspace(0, 39, 900); bx, by, bw = (np.interp(fine, np.arange(40), q) for q in (bx, by, bw)); sel = (np.abs(y - 7.28) < .3) & (z > .3) & (x * sd > 0); ps = np.stack([x[sel], y[sel]], 1); dist = np.sqrt(((ps[:, None] - np.c_[bx, by][None]) ** 2).sum(2)); n_ = dist.argmin(1); val = 1 - smoothstep(.5, 1.25, dist.min(1) / np.maximum(bw[n_], .004)); soft[sel] = val
    mix("#24130f", .92 * smoothstep(.10, .75, soft)); mix("#120907", np.clip(B * .6, 0, 1) * (z > .3) * smoothstep(.45, .9, soft))
    # where the hair begins: its shade on the skin and the first fine hairs
    hd = fld[..., 3]; root = (y > 7.02) * (z < 1.75); mix("#24120f", root * .80 * (1 - smoothstep(.015, .080, hd))); mix("#94604f", root * .34 * (1 - smoothstep(.05, .20, hd)))
    # fine grain of the skin
    col *= 1 + .035 * (noise(size, 5, 9, 2) - .5)[..., None] * (1 - m)[..., None]
    rough = .52 + .10 * smoothstep(.9, 1.2, ax) - .10 * blob(0, 6.8, .14, .35) * front - .06 * blob(.62, 6.66, .22, .10) * front + .05 * (noise(size, 6, 21, 3) - .5); rough = rough * (1 - m) + .30 * m; rough = rough * (1 - line) + .5 * line; rough = rough * (1 - B) + .6 * B
    return np.clip(col, 0, 1), np.clip(rough, .15, 1), m
def surface():
    """the head as a round mesh: everything that later parts need"""
    v, W, w, E = F.neutral(); M = F.movements(v, W, w, E); nb = EF.neighbours(); f = S.FACES["body"]; p = w[f].mean(1); k = (p[:, 1] > 3.35) & (np.abs(p[:, 0]) < 1.75) & (w[f][:, :, 1].min(1) > 3.2)
    idx, q = D.compact(f[k]); T, q1 = D.catmull(q, len(idx)); return dict(v=v, W=W, w=w, E=E, M=M, idx=idx, T=T, f=q1, base=q, pos=T @ w[idx], fld=T @ fields(nb, E)[idx])
if __name__ == "__main__":
    import time, pickle; t0 = time.time(); size = int(sys.argv[2]) if len(sys.argv) > 2 else 1024
    if sys.argv[1] == "mesh":
        s = surface(); s["uv"] = to_uv(s["pos"]); print("points", len(s["pos"]), "faces", len(s["f"])); pickle.dump({k: s[k] for k in ("w", "E", "M", "idx", "T", "f", "base", "pos", "uv", "fld")}, open("/tmp/s2/cache/head.pkl", "wb"))
    else:       # paint, once the hair is there
        s = pickle.load(open("/tmp/s2/cache/head.pkl", "rb")); hair = pickle.load(open("/tmp/s2/cache/hair.pkl", "rb")); pos, uv = s["pos"], s["uv"]; tri = D.tris(s["f"]); dep = np.hypot(pos[:, 0], pos[:, 2] - Z0)
        from scipy.spatial import cKDTree
        hv, hf = hair[0], hair[1]; hf = hf[hv[hf][:, :, 1].mean(1) > 6.85]; q4 = hv[hf]; g = np.linspace(0, 1, 9); low = np.concatenate([(1 - a) * (1 - b) * q4[:, 0] + (1 - a) * b * q4[:, 1] + a * b * q4[:, 2] + a * (1 - b) * q4[:, 3] for a in g for b in (0, .5, 1)]); near = cKDTree(low).query(pos)[0]      # how far the hair is: from everywhere on the locks, not only from their corners
        A, have = raster(uv, tri, np.c_[pos, s["fld"], near], size, dep); tr = cKDTree(pos[pos[:, 2] > .2][:, :2]); pf = pos[pos[:, 2] > .2]
        def uvf(pts): _, i = tr.query(pts, 4); zz = np.array([pf[j][:, 2].max() for j in i]); return to_uv(np.c_[pts, zz])
        A = grow(A, have, 8); col, rough, lips = paint(A[..., :3], have, A[..., 3:], size, uvf); os.makedirs("/tmp/s2/view/data", exist_ok=True)
        Image.fromarray((col * 255 + .5).astype(np.uint8)).save("/tmp/s2/view/data/skin.png"); Image.fromarray(np.stack([(lips * 255), rough * 255, np.zeros_like(rough)], 2).astype(np.uint8)).save("/tmp/s2/view/data/skin-r.png"); print("painted", round(time.time() - t0, 1))
