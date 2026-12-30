# The shape of Vera: the free base human, pushed towards an animated film with the model's own controls and a few warps.
import sys; sys.path.insert(0, "/tmp/s2/make")
import numpy as np, human as H
B = H.base(); G = H.groups(B); N = len(B["v"]); BODY = np.arange(13380)
FACES = {str(n): B["f"][B["g"] == i] for i, n in enumerate(B["names"])}

def smoothstep(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
OLD = .10
SHAPE = {
    # face as a whole
    "head/head-oval": .5, "head/head-invertedtriangular": .25, "head/head-scale-horiz-incr": .10, "head/head-scale-vert-decr": .2, "head/head-back-scale-depth-incr": .1,
    "cheek/{s}-cheek-bones-incr": .35, "cheek/{s}-cheek-volume-incr": .12, "cheek/{s}-cheek-inner-incr": .3,
    "chin/chin-width-decr": .35, "chin/chin-prominent-incr": .55, "chin/chin-triangle": .15, "chin/chin-height-incr": .12, "chin/chin-jaw-drop-decr": .3, "chin/chin-bones-decr": .25,
    "forehead/forehead-scale-vert-decr": .15, "forehead/forehead-nubian-incr": .55, "forehead/forehead-trans-forward": .1,
    # nose: small, straight, a little turned up
    "nose/nose-scale-horiz-decr": .35, "nose/nose-scale-vert-decr": .3, "nose/nose-scale-depth-decr": .05, "nose/nose-point-up": .25, "nose/nose-width1-decr": .15, "nose/nose-width2-decr": .2, "nose/nose-width3-decr": .3, "nose/nose-base-up": .12, "nose/nose-hump-decr": .3, "nose/nose-volume-incr": .1, "nose/nose-curve-concave": .15,
    # mouth: full, wide enough for a smirk
    "mouth/mouth-scale-horiz-incr": .22, "mouth/mouth-upperlip-height-incr": .28, "mouth/mouth-lowerlip-height-incr": .35, "mouth/mouth-upperlip-volume-incr": .1, "mouth/mouth-lowerlip-volume-incr": .2, "mouth/mouth-cupidsbow-incr": .4, "mouth/mouth-angles-up": .3, "mouth/mouth-trans-up": .1, "mouth/mouth-trans-backward": .3, "mouth/mouth-laugh-lines-out": .1,
    # eyes: large, corners up, calm lids
    "eyes/{s}-eye-scale-incr": .85, "eyes/{s}-eye-height2-incr": .45, "eyes/{s}-eye-height1-incr": .25, "eyes/{s}-eye-height3-incr": .45, "eyes/{s}-eye-corner2-up": .45, "eyes/{s}-eye-trans-out": .15, "eyes/{s}-eye-trans-down": .1, "eyes/{s}-eye-bag-decr": .9, "eyes/{s}-eye-push1-out": .5, "eyes/{s}-eye-push2-out": .35, "eyes/{s}-eye-eyefold-convex": .4,
    "eyebrows/eyebrows-trans-up": .3, "eyebrows/eyebrows-angle-up": .25, "eyebrows/eyebrows-trans-backward": .55,
    # neck: slim and long
    "neck/neck-scale-horiz-decr": .5, "neck/neck-scale-vert-incr": .25, "neck/neck-scale-depth-decr": .4, "neck/neck-double-decr": .5,
}
BODYSHAPE = {"torso/torso-scale-horiz-decr": .25, "arms/measure-upperarm-length-incr": .9, "arms/measure-lowerarm-length-incr": .9, "hands/{s}-hand-scale-incr": .55, "hands/{s}-hand-fingers-length-incr": .7, "hands/{s}-hand-fingers-diameter-decr": .5, "arms/measure-upperarm-circ-decr": .4}
def macro():
    v = B["v"].copy(); yo = 1 - OLD
    for r, w in (("caucasian", .62), ("asian", .2), ("african", .18)): v += w * yo * H.target(f"macrodetails/{r}-female-young") + w * OLD * H.target(f"macrodetails/{r}-female-old")
    v += .55 * H.target("macrodetails/universal-female-young-averagemuscle-averageweight") + .45 * H.target("macrodetails/universal-female-young-averagemuscle-minweight")
    v += H.target("macrodetails/proportions/female-young-averagemuscle-averageweight-idealproportions")
    return v
def detail(v, table):
    for n, w in table.items():
        for s in (("l", "r") if "{s}" in n else ("",)): v = v + w * H.target(n.replace("{s}", s))
    return v
def eye_centers(v): return [v[G["helper-l-eye"]].mean(0), v[G["helper-r-eye"]].mean(0)]

def make_warp(v0):
    """the free form part: a function on points, so that it can be put on every shape of the face as well"""
    cs = eye_centers(v0); er = (v0[G["helper-l-eye"]][:, 1].max() - v0[G["helper-l-eye"]][:, 1].min()) / 2
    neck = v0[G["joint-neck"]].mean(0); headj = v0[G["joint-head"]].mean(0)
    def W(p):
        p = p.copy()
        # larger eyes: everything around an eye grows with it, the ball too
        for c in cs:
            d = p - c; d2 = d * [1, 1, .55]; r = np.linalg.norm(d2, axis=1); a = 1 - smoothstep(er * 1.15, er * 3.6, r); p = c + d * (1 + .24 * a)[:, None]; p[:, 2] -= .05 * a * er
        # a larger head on the same body
        h = smoothstep(neck[1] + .15, headj[1] + .75, p[:, 1]); c = np.array([0, headj[1] + .1, headj[2]]); s = 1 + .13 * h
        p = c + (p - c) * s[:, None]
        return p
    return W, cs, er

def smooth(v, faces, weight, n=10, lam=.5):
    """evens out small forms where weight says so"""
    from scipy import sparse
    e = np.r_[faces[:, [0, 1]], faces[:, [1, 2]], faces[:, [2, 3]], faces[:, [3, 0]]]; e = e[e[:, 0] != e[:, 1]]; e = np.unique(np.sort(e, 1), axis=0)
    A = sparse.coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), shape=(len(v), len(v))).tocsr(); deg = np.maximum(np.asarray(A.sum(1)).ravel(), 1)
    for _ in range(n): v = v + (lam * weight)[:, None] * (A @ v / deg[:, None] - v)
    return v
def build():
    v = detail(detail(macro(), SHAPE), BODYSHAPE)
    W, cs, er = make_warp(v)
    return v, W, cs, er
if __name__ == "__main__":
    v, W, cs, er = build(); w = W(v)
    out = {}
    for p in ("body", "helper-l-eye", "helper-r-eye"): out["v_" + p] = w; out["f_" + p] = FACES[p]
    out["c_helper-l-eye"] = out["c_helper-r-eye"] = np.array([.8, .8, .8])
    top = w[BODY][:, 1].max(); np.savez("/tmp/s2/cache/s1.npz", at=np.array([0, top - 1.45, .4]), r=1.75, views=np.array([0, 35, 90]), **out)
