import sys; sys.path.insert(0, "/tmp/s2/make")
import numpy as np, shape as S, human as H
from collections import defaultdict
from scipy.optimize import least_squares
def neighbours():
    f = S.FACES["body"]; e = np.r_[f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 3]], f[:, [3, 0]]]; e = e[e[:, 0] != e[:, 1]]; u = np.unique(np.sort(e, 1), axis=0); nb = defaultdict(set)
    for x, y in u: nb[int(x)].add(int(y)); nb[int(y)].add(int(x))
    return nb
def rings(w, side="l", n=34):
    """rings of vertices from the bottom of the eye socket outward; around 18 they reach the edge of the lids"""
    nb = neighbours(); c = w[S.G["helper-" + side + "-eye"]].mean(0); p = w[:13380]
    k = np.where((np.linalg.norm(p[:, :2] - c[:2], axis=1) < .1) & (p[:, 2] < c[2] - .1) & (p[:, 2] > c[2] - .6))[0]; s = int(k[np.argmin(np.linalg.norm(p[k][:, :2] - c[:2], axis=1))])
    R = [{s}]; done = {s}
    for i in range(n): R.append({t for q in R[-1] for t in nb[q]} - done); done |= R[-1]
    return R, c
def fit(w, side="l", pick=(17, 18, 19)):
    R, c = rings(w, side); P = w[sorted(set().union(*[R[i] for i in pick]))]
    def un(q): return q[:3], np.exp(q[3:6]), q[6]
    def res(q):
        m, r, a = un(q); d = P - c - m; ca, sa = np.cos(a), np.sin(a); d = np.c_[d[:, 0] * ca - d[:, 2] * sa, d[:, 1], d[:, 0] * sa + d[:, 2] * ca]
        return np.r_[(np.linalg.norm(d / r, axis=1) - 1), .05 * (q[3:6] - np.log([.29, .25, .23])), .05 * m / .05, .02 * a]
    o = least_squares(res, np.r_[0, 0, 0, np.log([.29, .25, .23]), 0]); m, r, a = un(o.x); return c + m, r, a, np.abs(o.fun[:len(P)]).max(), R
if __name__ == "__main__":
    v, W, cs, er = S.build(); w = W(v)
    for s in "lr":
        for pick in ((17, 18, 19), (18, 19), (19, 20), (20, 21)): m, r, a, e, R = fit(w, s, pick); print(s, pick, "middle", m.round(3), "radii", r.round(3), "turn", np.degrees(a).round(1), "misfit", e.round(3))
