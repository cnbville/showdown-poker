# The face of Vera ready to move: eyelids that lie on real eyeballs, and every movement of the face as a shape.
import sys; sys.path.insert(0, "/tmp/s2/make")
import numpy as np, shape as S, human as H, eyes_fit as EF, skin as K
from shape import smoothstep
RB = .31                       # radius of an eyeball
LID = {12: .97, 13: .97, 14: .97, 15: .97, 16: .975, 17: .985, 18: 1.0, 19: 1.022, 20: 1.055, 21: 1.075}

def sm(v, faces, weight, n, lam=.5): return S.smooth(v, faces, weight, n, lam)
def ring_of(w, side):
    R, c = EF.rings(w, side, 40); r = np.full(len(w), 99)
    for i, s in enumerate(R): r[list(s)] = i
    return r, c
def seat(w, side, ring, c):
    """middle of the eyeball so that its front lies just behind the edges of the lids"""
    m = c + np.array([.012 if side == "l" else -.012, -.008, -.108]); return m
def snap(w, ring, m):
    """lays the lids on the ball"""
    w = w.copy(); d = w - m; r = np.linalg.norm(d, axis=1); u = d / np.maximum(r, 1e-9)[:, None]; i = np.where((ring >= 6) & (ring <= 34) & (r < .75))[0]
    want = np.array([LID.get(k, .97 if k < 12 else 1.075) for k in ring[i]]) * RB
    edge = [k for k in i if ring[k] == 21]; de = np.array([1.075 * RB - r[k] for k in edge]); pe = u[edge]
    for a, k in enumerate(i):
        if ring[k] <= 21: w[k] = m + u[k] * want[a]
        else:   # further out the change fades away
            q = np.exp(-((pe - u[k]) ** 2).sum(1) / .03); f = 1 - smoothstep(21, 33, ring[k]); w[k] = w[k] + u[k] * (q @ de / q.sum()) * f
            rr = np.linalg.norm(w[k] - m); w[k] = m + (w[k] - m) / rr * max(rr, 1.075 * RB)
    return w
def keep_out(w, ring, m, base_ring_min=LID):
    d = w - m; r = np.linalg.norm(d, axis=1); i = np.where((ring >= 16) & (ring <= 40) & (r < .75))[0]; want = np.array([LID.get(k, 1.075) for k in ring[i]]) * RB
    k = r[i] < want; w = w.copy(); w[i[k]] = m + d[i[k]] / r[i[k]][:, None] * want[k][:, None]; return w

def neutral():
    v, W, cs, er = S.build(); w = W(v); f = S.FACES["body"]
    # calm the forehead, cheeks, jaw and skull: large even forms, as in an animated film
    y, z, x = w[:, 1], w[:, 2], w[:, 0]; rl, cl = ring_of(w, "l"); rr, cr = ring_of(w, "r"); keep = np.minimum(rl, rr)
    lips = w[S.G["joint-mouth"]].mean(0); nose = np.array([0, lips[1] + .52, lips[2] + .1])
    nb = EF.neighbours(); lp = K.spread(np.where(K.mask("lips") > .4)[0], nb, 14)
    a = smoothstep(26, 36, keep) * smoothstep(2, 9, lp) * smoothstep(.35, .6, np.linalg.norm((w - nose) * [1, .8, .6], axis=1))
    ear = np.abs(x) > .98; a[ear] = 0; a[13380:] = 0; a[y < 4.6] = 0
    w = sm(w, f, a, 14)
    E = {}
    for s in "lr":
        ring, c = ring_of(w, s); m = seat(w, s, ring, c); w = snap(w, ring, m); E[s] = (ring, m)
    # even out what the lids did to their surroundings
    k = np.minimum(E["l"][0], E["r"][0]); w = sm(w, f, np.where((k > 23) & (k < 99), .6 * smoothstep(23, 27, k) * (1 - smoothstep(34, 40, k)), 0), 4)
    return v, W, w, E

GAIN = {"eyeWideLeft": 1.0, "eyeWideRight": 1.0}
def movements(v, W, w, E):
    """every unit of the face as offsets from the neutral face"""
    w0 = W(v); out = {}
    for n in H.UNITS:
        d = W(v + H.unit(n) * GAIN.get(n, 1)) - w0
        if n.startswith("eyeBlink") or n.startswith("eyeLook"): continue
        p = w + d
        for s in "lr": ring, m = E[s]; p = keep_out(p, ring, m)
        out[n] = p - w
    # the lids turn around the eyeball: a vertex moves as far as its shape file says, but on the ball
    for s, N in (("l", "Left"), ("r", "Right")):
        ring, m = E[s]; d0 = H.unit("eyeBlink" + N); mag = -d0[:, 1]; up = np.where((mag > .004) & (ring < 60))[0]; edge = up[np.isin(ring[up], (19, 20, 21))]; low = np.where(np.isin(ring, (19, 20, 21)) & (mag <= .004))[0]
        ang = lambda p: np.arctan2(p[:, 1] - m[1], p[:, 2] - m[2]); az = lambda p: np.arctan2(p[:, 0] - m[0], np.hypot(p[:, 1] - m[1], p[:, 2] - m[2]))
        A, L = az(w[edge]), ang(w[edge]); Al, Ll = az(w[low]), ang(w[low]); o = np.argsort(Al); lower = lambda q: np.interp(q, Al[o], np.convolve(np.pad(Ll[o], 4, mode="edge"), np.ones(9) / 9, "valid"))
        t = mag[up] / np.percentile(mag[edge], 85); t = np.clip(t, 0, 1.0)
        q = w[up]; a0 = ang(q); upper = lambda x, oo=np.argsort(A): np.interp(x, A[oo], np.convolve(np.pad(L[oo], 4, mode="edge"), np.ones(9) / 9, "valid"))
        need = upper(az(q)) - lower(az(q)) + .03; need = np.maximum(need, 0)
        inside = np.isin(ring[up], range(12, 22)); t = np.where(inside, 1.0, t ** .8)
        for name, k in (("eyeBlink" + N, 1.0), ("blinkMid" + N, .5)):
            p = w.copy(); a = -need * t * k; y, z = q[:, 1] - m[1], q[:, 2] - m[2]; ca, sa = np.cos(a), np.sin(a); p[up, 1] = m[1] + y * ca + z * sa; p[up, 2] = m[2] - y * sa + z * ca
            p = keep_out(p, ring, m); out[name] = p - w
        out["blinkMid" + N] = out["blinkMid" + N] - .5 * out["eyeBlink" + N]      # only what a straight way misses
        out["_need" + N] = np.degrees(need.max()); oo = np.argsort(A); out["_lid" + N] = (A[oo], np.convolve(np.pad(L[oo], 4, mode="edge"), np.ones(9) / 9, "valid"), Al[o], np.convolve(np.pad(Ll[o], 4, mode="edge"), np.ones(9) / 9, "valid"))
    return out
def eyeball(m, n=36, k=22):
    v = [[0, 0, RB]]; f = []
    for i in range(1, k):
        t = np.pi * .62 * (i / (k - 1)) ** 1.15
        for j in range(n): a = 2 * np.pi * j / n; v.append([RB * np.sin(t) * np.cos(a), RB * np.sin(t) * np.sin(a), RB * np.cos(t)])
    for j in range(n): f.append([0, 1 + j, 1 + (j + 1) % n, 1 + (j + 1) % n])
    for i in range(k - 2):
        for j in range(n): f.append([1 + i * n + j, 1 + (i + 1) * n + j, 1 + (i + 1) * n + (j + 1) % n, 1 + i * n + (j + 1) % n])
    return np.array(v) + m, np.array(f)
if __name__ == "__main__":
    v, W, w, E = neutral(); M = movements(v, W, w, E); print("lids turn", M["_needLeft"], M["_needRight"]); f = S.FACES["body"]
    shots = {"rest": {}, "blink": {"eyeBlinkLeft": 1, "eyeBlinkRight": 1}, "half": {"eyeBlinkLeft": .5, "eyeBlinkRight": .5, "blinkMidLeft": 1, "blinkMidRight": 1}, "smirk": {"mouthSmileLeft": .7, "mouthSmileRight": .25, "eyeSquintLeft": .4, "eyeSquintRight": .3, "browOuterUpLeft": .8}, "talk": {"jawOpen": .45, "mouthFunnel": .2}, "smile": {"mouthSmileLeft": .9, "mouthSmileRight": .9, "cheekSquintLeft": .6, "cheekSquintRight": .6, "jawOpen": .15, "mouthUpperUpLeft": .4, "mouthUpperUpRight": .4}}
    for name in (sys.argv[1:] or ["rest"]):
        p = w.copy()
        for n, k in shots[name].items(): p += k * M[n]
        out = {"v_body": p, "f_body": f, "at": np.array([0, w[:13380, 1].max() - 1.45, .4]), "r": 1.2, "views": np.array([0, 35])}
        for s in "lr":
            ev, ef = eyeball(E[s][1]); z = (ev - E[s][1])[:, 2] / RB; a = np.degrees(np.arccos(np.clip(z, -1, 1))); col = np.where(a[:, None] < 10.5, [[.01, .01, .01]], np.where(a[:, None] < 25, [[.16, .25, .12]], [[.8, .78, .76]])); out["v_eye" + s], out["f_eye" + s], out["c_eye" + s] = ev, ef, col
        np.savez(f"/tmp/s2/cache/f-{name}.npz", **out)
