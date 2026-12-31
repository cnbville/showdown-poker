# Which vertex belongs to what: lips, face, lids, nails - read from the base model's own masks (CC0).
import sys; sys.path.insert(0, "/tmp/s2/make")
import numpy as np, shape as S, human as H
from PIL import Image
def uv_of():
    """one place on the unfolded skin for every vertex"""
    f, ft = S.B["f"], S.B["ft"]; u = np.zeros((S.N, 2)); u[f.ravel()] = S.B["vt"][ft.ravel()]; return u
def mask(name):
    i = np.asarray(Image.open(H.D + "textures/mpfb_" + name + ".jpg").convert("L")).astype(float) / 255; u = uv_of(); x = np.clip(u[:, 0] * 2048, 0, 2047).astype(int); y = np.clip((1 - u[:, 1]) * 2048, 0, 2047).astype(int); m = i[y, x]; m[13380:] = 0; return m
def spread(seed, nb, n):
    """how many steps along the mesh to the nearest vertex of seed"""
    d = np.full(S.N, 99); ring = set(int(x) for x in seed); d[list(ring)] = 0; done = set(ring)
    for i in range(1, n + 1):
        ring = {t for q in ring for t in nb[q]} - done; done |= ring
        if not ring: break
        d[list(ring)] = i
    return d
