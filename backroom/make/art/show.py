# EXR to a picture with the film colours: python -I show.py in.exr out.png [gain]
import bpy, sys, numpy as np
from scipy.ndimage import map_coordinates
from PIL import Image
L = np.load("/tmp/s2/cache/lut.npy"); N = L.shape[0]
def film(x):
    s = np.clip((np.log2(np.maximum(x, 1e-6) / .18) + 10) / 16.5, 0, 1) * (N - 1); f = s.reshape(-1, 3); c = f[:, ::-1].T; return np.stack([map_coordinates(L[..., k], c, order=1) for k in range(3)], 1).reshape(x.shape)
def read(p):
    i = bpy.data.images.load(p); i.colorspace_settings.name = "Linear Rec.709"; w, h = i.size; a = np.zeros(w * h * 4, np.float32); i.pixels.foreach_get(a); return a.reshape(h, w, 4)[::-1]
if __name__ == "__main__":
    a = read(sys.argv[1]); g = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0; o = film(a[..., :3] * g); print(a.shape, "min", a.min(), "max", a.max(), "mean", a[..., :3].mean()); Image.fromarray((np.clip(o, 0, 1) * 255 + .5).astype(np.uint8)).save(sys.argv[2])
