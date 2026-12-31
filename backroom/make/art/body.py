# Bones, and the pose Vera sits in: both forearms on the rail of the table, hands on the felt.
import sys, pickle; sys.path.insert(0, "/tmp/s2/make")
import numpy as np, human as H, shape as S
from shape import smoothstep
unit = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-12)
KEEP = ["pelvis", "spine_01", "spine_02", "spine_03", "neck_01", "head"] + [n + s for s in ("_l", "_r") for n in ["clavicle", "upperarm", "uptwist", "lowerarm", "twist", "hand"] + [f + k for f in ("thumb", "index", "middle", "ring", "pinky") for k in ("_01", "_02", "_03")]]
class Rig:
    def __init__(s, w):
        b, W = H.rig(); pos = lambda d: w[S.G[d["cube_name"]]].mean(0); s.names = KEEP; s.id = {n: i for i, n in enumerate(KEEP)}; s.head = np.zeros((len(KEEP), 3)); s.tail = np.zeros((len(KEEP), 3)); s.parent = [-1] * len(KEEP)
        for n in KEEP:
            i = s.id[n]
            if n[:-2] == "twist": s.head[i] = pos(b["lowerarm" + n[-2:]]["head"]); s.tail[i] = pos(b["lowerarm" + n[-2:]]["tail"]); s.parent[i] = s.id["lowerarm" + n[-2:]]
            elif n[:-2] == "uptwist": s.head[i] = pos(b["upperarm" + n[-2:]]["head"]); s.tail[i] = pos(b["upperarm" + n[-2:]]["tail"]); s.parent[i] = s.id["clavicle" + n[-2:]]
            else: s.head[i] = pos(b[n]["head"]); s.tail[i] = pos(b[n]["tail"]); p = b[n]["parent"]; s.parent[i] = s.id[p] if p in s.id else -1
        s.W = np.zeros((S.N, len(KEEP)))
        for n, l in W.items():
            t = n if n in s.id else ("pelvis" if n[:5] in ("thigh", "calf_", "foot_", "ball_", "Root") else None)
            if t is None: continue
            for v, k in l: s.W[v, s.id[t]] += k
        # part of the turn of a hand is taken by the forearm, part of the turn of the upper arm by the shoulder
        for sd in ("_l", "_r"):
            a, t = s.id["lowerarm" + sd], s.id["twist" + sd]; q = np.clip(((w - s.head[a]) @ (s.tail[a] - s.head[a])) / ((s.tail[a] - s.head[a]) ** 2).sum(), 0, 1); s.W[:, t] = s.W[:, a] * smoothstep(.05, .95, q); s.W[:, a] -= s.W[:, t]
            a, t = s.id["upperarm" + sd], s.id["uptwist" + sd]; q = np.clip(((w - s.head[a]) @ (s.tail[a] - s.head[a])) / ((s.tail[a] - s.head[a]) ** 2).sum(), 0, 1); s.W[:, t] = s.W[:, a] * (1 - smoothstep(.05, .7, q)); s.W[:, a] -= s.W[:, t]
        # a few helper points have no bone: they follow their nearest neighbour
        from scipy.spatial import cKDTree
        z = np.where(s.W.sum(1) < 1e-6)[0]; ok = np.where(s.W.sum(1) >= 1e-6)[0]; s.W[z] = s.W[ok[cKDTree(w[ok]).query(w[z])[1]]]
        s.W /= np.maximum(s.W.sum(1, keepdims=True), 1e-9)
    def hand_frame(s, sd, P=None):
        P = s.head if P is None else P; i = s.id; f = unit(P[i["middle_01" + sd]] - P[i["hand" + sd]]); side = P[i["index_01" + sd]] - P[i["pinky_01" + sd]]; n = unit(np.cross(f, side)) * (-1 if sd == "_l" else 1); return f, n     # n points out of the back of the hand
def frame(a, b): a = unit(a); b = unit(b - (b @ a) * a); return np.stack([a, b, np.cross(a, b)], 1)
def axis_rot(ax, t): x, y, z = unit(ax); c, s = np.cos(t), np.sin(t); K = np.array([[0, -z, y], [z, 0, -x], [-y, x, 0]]); return np.eye(3) + s * K + (1 - c) * K @ K
def between(a, b):
    a, b = unit(a), unit(b); v = np.cross(a, b); c = a @ b; K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + K + K @ K / (1 + c)
def twist_about(R, ax):
    """the angle a rotation turns around an axis"""
    ax = unit(ax); q = np.array([1 + np.trace(R), R[2, 1] - R[1, 2], R[0, 2] - R[2, 0], R[1, 0] - R[0, 1]]); return 2 * np.arctan2(q[1:] @ ax, q[0])
def arm(rig, sd, wrist, fwd, up, pole, shrug=0.0):
    """turns of every bone of an arm so that the hand lies at wrist, looks along fwd and shows its back towards up"""
    i = rig.id; H0 = rig.head; S0, E0, W0 = H0[i["upperarm" + sd]], H0[i["lowerarm" + sd]], H0[i["hand" + sd]]; C0 = H0[i["clavicle" + sd]]; R = {}
    want = unit(wrist - S0); Rc = np.eye(3); sg = 1 if sd == "_l" else -1; Rc = axis_rot([0, 0, 1], sg * shrug) @ axis_rot([0, 1, 0], -sg * .10 * np.clip((wrist[2] - 2.6), 0, 2)); R["clavicle" + sd] = Rc; Sh = C0 + Rc @ (S0 - C0)
    L1, L2 = np.linalg.norm(E0 - S0), np.linalg.norm(W0 - E0); D = wrist - Sh; d = min(np.linalg.norm(D), (L1 + L2) * .995); u = unit(D); a = (L1 ** 2 - L2 ** 2 + d ** 2) / (2 * d); h = np.sqrt(max(L1 ** 2 - a ** 2, 0)); p = unit(pole - (pole @ u) * u); El = Sh + u * a + p * h; Wr = Sh + u * d
    n0 = np.cross(E0 - S0, W0 - E0); n1 = np.cross(El - Sh, Wr - El); R["upperarm" + sd] = frame(El - Sh, n1) @ frame(E0 - S0, n0).T; R["lowerarm" + sd] = frame(Wr - El, n1) @ frame(W0 - E0, n0).T
    swing = between(Rc @ (E0 - S0), El - Sh) @ Rc; R["uptwist" + sd] = swing     # the shoulder end only swings
    f0, u0 = rig.hand_frame(sd); R["hand" + sd] = frame(fwd, up) @ frame(f0, u0).T; t = twist_about(R["hand" + sd] @ R["lowerarm" + sd].T, Wr - El); R["twist" + sd] = axis_rot(Wr - El, t * .8) @ R["lowerarm" + sd]
    return R
def solve(rig, R, curl=None):
    """world turns to matrices for every bone (turn around its rest place, carried by its parent)"""
    n = len(rig.names); M = np.zeros((n, 3, 3)); T = np.zeros((n, 3)); P = np.zeros((n, 3))
    for k, nm in enumerate(rig.names):
        p = rig.parent[k]; M[k] = R[nm] if nm in R else (M[p] if p >= 0 else np.eye(3))
        if curl and nm in curl: M[k] = M[p] @ curl[nm]
        P[k] = rig.head[k] if p < 0 else P[p] + M[p] @ (rig.head[k] - rig.head[p]); T[k] = P[k] - M[k] @ rig.head[k]
    return M, T, P
def lbs(v, W, M, T): return np.einsum("vb,bij,vj->vi", W, M, v) + W @ T
def seat_pose(rig):
    """the pose everything is bound in. units: 10 cm, middle of her chair at x 0"""
    R = {}
    for sd, sg in (("_l", 1), ("_r", -1)): R.update(arm(rig, sd, np.array([sg * 1.42, 2.36, 3.85]), np.array([-sg * .50, -.42, 1.0]), np.array([sg * .10, 1, .42]), np.array([sg * .85, -.80, -.3])))
    return R
if __name__ == "__main__":
    h = pickle.load(open("/tmp/s2/cache/head.pkl", "rb")); w = h["w"]; rig = Rig(w); R = seat_pose(rig); M, T, P = solve(rig, R); v = lbs(w, rig.W, M, T); b = S.FACES["body"]; k = v[b][:, :, 1].min(1) > 1.0; t = S.FACES["helper-tights"]; print("hands", P[rig.id["hand_l"]].round(2), P[rig.id["middle_03_l"]].round(2), "elbow", P[rig.id["lowerarm_l"]].round(2))
    np.savez("/tmp/s2/cache/pose.npz", v_body=v, f_body=b[k], at=np.array([0, 4.6, 1]), r=3.6, views=np.array([0, 35, 90, 180]))
    k = v[t][:, :, 1].min(1) > 1.0; np.savez("/tmp/s2/cache/tights.npz", v_body=v, f_body=t[k], c_body=np.array([.35, .05, .08]), at=np.array([0, 4.6, 1]), r=3.6, views=np.array([0, 35, 90, 180])); print("tights faces", k.sum())
