# Catmull-Clark as a matrix, so that the same step can be put on a face, on its movements and on its weights.
import numpy as np
from scipy import sparse
def compact(faces):
    """keep only the vertices that faces use: (vertex numbers, faces in new numbers)"""
    i = np.unique(faces); m = np.full(i.max() + 1, -1); m[i] = np.arange(len(i)); return i, m[faces]
def catmull(f, n):
    """f: quads (a triangle repeats its last corner). returns the matrix (new x old) and the new quads"""
    m = len(f); tri = f[:, 2] == f[:, 3]; cnt = np.where(tri, 3, 4)
    e0 = np.stack([f, np.roll(f, -1, 1)], 2); e0[tri, 2] = np.stack([f[tri, 2], f[tri, 0]], 1); e0[tri, 3] = e0[tri, 2]
    es = np.sort(e0.reshape(-1, 2), 1); u, inv = np.unique(es, axis=0, return_inverse=True); inv = inv.reshape(m, 4); ne = len(u)
    # faces
    r = np.repeat(np.arange(m), 4); c = f.ravel(); w = np.where(tri[:, None], [1 / 3, 1 / 3, 1 / 3, 0], [.25, .25, .25, .25]).ravel(); F = sparse.csr_matrix((w, (r, c)), (m, n))
    # edges
    use = np.ones((m, 4)); use[tri, 3] = 0; k = np.bincount(inv.ravel(), use.ravel(), ne); EF = sparse.csr_matrix((use.ravel(), (inv.ravel(), np.repeat(np.arange(m), 4))), (ne, m))
    M = sparse.csr_matrix((np.full(2 * ne, .5), (np.r_[np.arange(ne), np.arange(ne)], np.r_[u[:, 0], u[:, 1]])), (ne, n)); inner = (k == 2).astype(float)
    E = sparse.diags(1 - .5 * inner) @ M + sparse.diags(.25 * inner) @ (EF @ F)
    # old vertices
    vf = np.bincount(c, use.ravel(), n); VF = sparse.csr_matrix((use.ravel(), (c, r)), (n, m)); ve = np.bincount(u.ravel(), minlength=n).astype(float); VE = sparse.csr_matrix((np.ones(2 * ne), (np.r_[u[:, 0], u[:, 1]], np.r_[np.arange(ne), np.arange(ne)])), (n, ne))
    bd = np.zeros(n, bool); bd[u[k != 2].ravel()] = True; N_ = np.maximum(vf, 1)
    V = sparse.diags(1 / N_ ** 2) @ VF @ F + sparse.diags(2 / (N_ * np.maximum(ve, 1))) @ VE @ M + sparse.diags((N_ - 3) / N_)
    b = u[k != 2]; bn = np.bincount(b.ravel(), minlength=n); BB = sparse.csr_matrix((np.ones(2 * len(b)), (np.r_[b[:, 0], b[:, 1]], np.r_[b[:, 1], b[:, 0]])), (n, n)); ok = bd & (bn == 2)
    V = sparse.diags((~bd).astype(float)) @ V + sparse.diags(np.where(ok, .75, np.where(bd, 1.0, 0))) + sparse.diags(np.where(ok, .125, 0)) @ BB
    T = sparse.vstack([V, E, F]).tocsr(); q = []
    for j in range(4):
        jj = (j - 1) % 4; a = np.stack([f[:, j], n + inv[:, j], n + ne + np.arange(m), n + inv[:, jj]], 1)
        if j == 3: a = a[~tri]
        if j == 0: a[tri, 3] = n + inv[tri, 2]
        q.append(a)
    return T, np.concatenate(q)
def normals(v, f):
    a, b, c, d = v[f[:, 0]], v[f[:, 1]], v[f[:, 2]], v[f[:, 3]]; g = np.cross(c - a, d - b); n = np.zeros_like(v)
    for k in range(4): np.add.at(n, f[:, k], g)
    l = np.linalg.norm(n, axis=1); return n / np.maximum(l, 1e-12)[:, None]
def tris(f):
    t = np.r_[f[:, [0, 1, 2]], f[:, [0, 2, 3]]]; return t[(t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])]
if __name__ == "__main__":
    # a cube has to turn into something round, and weights have to add up to 1
    f = np.array([[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]]); v = np.array([[x, y, z] for x in (-1, 1) for y in (-1, 1) for z in (-1, 1)], float)
    T, q = catmull(f, 8); print(T.shape, q.shape, "sums", T.sum(1).min(), T.sum(1).max(), "corner", (T @ v)[0], "edge", np.abs(T @ v).max(0)); T2, q2 = catmull(q, T.shape[0]); print(q2.shape, np.linalg.norm(T2 @ (T @ v), axis=1).min().round(3), np.linalg.norm(T2 @ (T @ v), axis=1).max().round(3))
    n = normals(T @ v, q); print("outward", ((T @ v) * n).sum(1).min().round(3))
