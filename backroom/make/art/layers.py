# The drawn room as pictures for the page, in the film colours. python -I layers.py back|chairs in.exr out(.jpg|.webp)
import sys, json; sys.path.insert(0, "/tmp/s2/make")
import numpy as np, show
from PIL import Image
kind, src, out = sys.argv[1:4]; a = show.read(src); r = np.random.default_rng(1); noise = lambda s: (r.random(s) + r.random(s) - 1) * .9
if kind == "back":
    o = show.film(a[..., :3]) * 255; o = np.clip(o + noise(o.shape), 0, 255); Image.fromarray((o + .5).astype(np.uint8)).save(out, quality=93, subsampling=0)
else:
    al = np.clip(a[..., 3], 0, 1); c = a[..., :3] / np.maximum(al, 1e-3)[..., None]; o = show.film(c) * 255
    from scipy.ndimage import gaussian_filter
    k = al > .02; w = k.astype(float); f = np.stack([gaussian_filter(o[..., i] * w, 6) for i in range(3)], 2) / np.maximum(gaussian_filter(w, 6), 1e-3)[..., None]; o = np.where(k[..., None], o, f); o = np.clip(o + noise(o.shape), 0, 255); Image.fromarray(np.dstack([o + .5, al * 255 + .5]).astype(np.uint8), "RGBA").save(out, quality=92, method=5, exact=True)
m = np.array(json.load(open(src + ".json"))); M = np.array([[1, 0, 0, 0], [0, 0, -1, 0], [0, 1, 0, 0], [0, 0, 0, 1.]]); print(out, a.shape); json.dump((m @ M).T.ravel().round(6).tolist(), open("/tmp/s2/view/data/room.json", "w"))
