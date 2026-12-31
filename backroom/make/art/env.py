# The room seen from one point, as numbers the page can light things with. python -I env.py in.exr out.bin width
import sys; sys.path.insert(0, "/tmp/s2/make")
import numpy as np, show
from scipy.ndimage import zoom
a = show.read(sys.argv[1])[::-1][..., :3].astype(np.float64); w = int(sys.argv[3]); k = a.shape[1] // w
if k > 1: a = a.reshape(a.shape[0] // k, k, w, k, 3).mean((1, 3))
a = np.roll(a, -w // 4, 1); a = np.minimum(a, 60); o = np.concatenate([a, np.ones((*a.shape[:2], 1))], 2).astype(np.float16); o.tofile(sys.argv[2]); print("env", o.shape, "brightest", a.max(), "mean", a.mean())
