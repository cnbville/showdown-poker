# Puts all of Vera into two files for the page.
import sys, pickle, time; sys.path.insert(0, "/tmp/s2/make")
import numpy as np, shape as S, subdiv as D, face as F, body as BD, human as H, lashes, skin as K, hand as HD
from pack import Pack, top4
import bpy
from mathutils.bvhtree import BVHTree
from mathutils import Vector
t0 = time.time(); h = pickle.load(open("/tmp/s2/cache/head.pkl", "rb")); o = pickle.load(open("/tmp/s2/cache/clothes.pkl", "rb")); hair = pickle.load(open("/tmp/s2/cache/hair.pkl", "rb")); rig, M, T, PP = o["rig"]; vb = o["vb"]; U = .1
P = Pack(); W = rig.W; idx, TT = h["idx"], h["T"]; one = lambda n, b: (np.tile([[rig.id[b], 0, 0, 0]], (n, 1)), np.tile([[1., 0, 0, 0]], (n, 1)))
head = TT @ vb[idx]; names = [n for n in h["M"] if n[0] != "_"]
# hands
b = S.FACES["body"]; ids = [i for i, n in enumerate(BD.KEEP) if n[:-2] in ("twist", "hand") or n[:4] in ("thum", "inde", "midd", "ring", "pink")]; k = W[b][:, :, ids].sum(2).min(1) > .75; hi, hf = D.compact(b[k]); T1, hf1 = D.catmull(hf, len(hi)); tip = {n: M[rig.id[n]] @ rig.tail[rig.id[n]] + T[rig.id[n]] for n in rig.names if n[-4:-2] == "03"}
hands, hf1, handW, nails, crease, PP, tip = HD.build(T1 @ vb[hi], hf1, np.asarray(T1 @ W[hi]), rig, PP, tip, T1 @ (K.mask("fingernails") > .4).astype(float)[hi])
tips = np.zeros(len(hands))
for n in BD.KEEP:
    if n[-4:-2] in ("01", "02", "03") and n[:5] != "thumb": tips = np.maximum(tips, np.exp(-((np.linalg.norm(hands - PP[rig.id[n]], axis=1)) / .16) ** 2))
# teeth and tongue
def part(n): f = S.FACES[n]; i, f = D.compact(f); T_, f = D.catmull(f, len(i)); return i, T_, f
teeth = [part(n) for n in ("helper-upper-teeth", "helper-lower-teeth", "helper-tongue")]
lv, lf, lm = lashes.build(h); print("lashes", len(lv), round(time.time() - t0, 1))
# light that does not get into corners: rays from every point
allv, allf = [], []; n0 = 0
for v, f in ((head, h["f"]), (hair[0], hair[1]), (o["jacket"][0], o["jacket"][1]), (o["lapel"][0], o["lapel"][1]), (o["top"][0], o["top"][1]), (hands, hf1)): allv.append(v); allf.append(f + n0); n0 += len(v)
tree = BVHTree.FromPolygons(np.concatenate(allv).tolist(), np.concatenate(allf).tolist()); r = np.random.default_rng(1); g = r.normal(size=(18, 3)); g /= np.linalg.norm(g, axis=1, keepdims=True)
def ao(v, f, n=18, reach=1.6, eps=.03, soft=1):
    N = D.normals(v, f); a = np.ones(len(v)); ray = tree.ray_cast
    for i in range(len(v)):
        d = N[i] + g[(np.arange(n) + i * 7) % 18]; d /= np.linalg.norm(d, axis=1, keepdims=True) + 1e-9; p = Vector((v[i] + N[i] * eps).tolist()); c = 0
        for x in d.tolist():
            q = ray(p, Vector(x), reach)
            if q[0] is not None: c += 1 - (q[3] / reach) ** 1.5
        a[i] = 1 - c / n
    for _ in range(soft): a = S.smooth(a[:, None], f, np.ones(len(v)), 2)[:, 0]
    return np.clip(a, 0, 1)
def add(name, v, f, w, uv=None, col=None, morphs=None, **k):
    if not isinstance(w, tuple) and (w.sum(1) < 1e-6).any(): print('no bone', name, (w.sum(1) < 1e-6).sum(), v[w.sum(1) < 1e-6][:3])
    b4, w4 = top4(w) if not isinstance(w, tuple) else w; P.add(name, v * U, f, uv=uv, col=col, bones=b4, weights=w4, morphs=morphs, **k)
# skin that always lies below the jacket gets the colour of the jacket, so that no light patch shows at the collar when she reaches out
from scipy.spatial import cKDTree
cloth = BVHTree.FromPolygons(np.concatenate([o["jacket"][0], o["lapel"][0]]).tolist(), np.concatenate([o["jacket"][1], o["lapel"][1] + len(o["jacket"][0])]).tolist()); N = D.normals(head, h["f"])
over = np.array([head[i, 1] < 5.3 and abs(head[i, 0]) > 1.2 or head[i, 1] < 5.3 and cloth.ray_cast(Vector((head[i] + N[i] * .002).tolist()), Vector(N[i].tolist()), .7)[0] is not None for i in range(len(head))]); below = np.zeros(len(head)); below[over] = S.smoothstep(.15, .28, cKDTree(head[~over]).query(head[over])[0]); print("below the jacket", over.sum(), "of", len(head))
add("head", head, h["f"], TT @ W[idx], uv=h["uv"], col=np.c_[ao(head, h["f"]), np.clip(h["fld"][:, 0], 0, 1), below], morphs={n: TT @ h["M"][n][idx] * U for n in names}); print("head", round(time.time() - t0, 1))
add("lashes", lv, lf, one(len(lv), "head"), morphs={n: lm[n] * U for n in names})
tv, tf, tm, tc, n0 = [], [], {n: [] for n in names}, [], 0
for j, (i, T_, f) in enumerate(teeth):
    v = T_ @ vb[i] + np.array([[0, -.085, .035], [0, .02, .02], [0, -.02, 0]][j]); tv.append(v); tf.append(f + n0); n0 += len(v); tc.append(np.tile([[1.0, 0, 0] if j < 2 else [0, 1.0, 0]], (len(v), 1)))
    for n in names: tm[n].append(T_ @ h["M"][n][i] * U)
tv = np.concatenate(tv); add("mouth", tv, np.concatenate(tf), one(len(tv), "head"), col=np.concatenate(tc), morphs={n: np.concatenate(tm[n]) for n in names})
hv, hf_, hu, ht, hc = hair; a = ao(hv, hf_, 14, 1.2, .02); P.add("hair", hv * U, hf_, uv=hu, col=np.c_[a, hc[:, 0], hc[:, 2], hc[:, 3]], bones=one(len(hv), "head")[0], weights=one(len(hv), "head")[1]); tn = np.round(np.c_[ht, hc[:, 1] / 3] * 127).astype(np.int8); P.parts[-1]["tan"] = P.put(tn); print("hair", round(time.time() - t0, 1))
for n in ("jacket", "lapel", "top"): v, f, w = o[n]; add(n, v, f, w, col=np.c_[ao(v, f), np.zeros(len(v)), np.zeros(len(v))])
v, f, w = o["gold"]; add("gold", v, f, w)
add("hands", hands, hf1, handW, uv=crease, col=np.c_[ao(hands, hf1, reach=.8), nails, tips]); print("cloth and hands", round(time.time() - t0, 1))
for s in "lr":
    hv_, hf_, e = o["hoop" + s]; P.add("hoop" + s, hv_ * U, hf_, extra={"at": (e * U).tolist()}); ev, ef = F.eyeball(h["E"][s][1] * 0); P.add("eye" + s, ev * U, ef, extra={"at": (h["E"][s][1] * U).tolist()})
P.extra = {"bones": [{"name": n, "parent": rig.parent[i], "at": (PP[i] * U).round(5).tolist()} for i, n in enumerate(rig.names)], "tips": {n: (tip[n] * U).round(5).tolist() for n in rig.names if n[-4:-2] == "03"}, "lids": {s: [x.round(4).tolist() for x in h["M"]["_lid" + N]] for s, N in (("l", "Left"), ("r", "Right"))}}
P.save("/tmp/s2/view/data/vera"); print(round(time.time() - t0, 1), "s")
