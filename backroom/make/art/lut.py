# The colour of the film: the same curve the picture of the idea had, as a small 3D table. Runs inside Blender's Python.
import bpy, numpy as np, sys
from PIL import Image
N = 33; LO, HI = -10.0, 6.5; S = bpy.context.scene
s = np.linspace(0, 1, N); lin = .18 * 2 ** (LO + (HI - LO) * s); lin[0] = 0
r, g, b = np.meshgrid(lin, lin, lin, indexing="ij"); px = np.stack([r, g, b, np.ones_like(r)], -1).transpose(2, 1, 0, 3).reshape(-1, 4)     # red runs fastest
W = N * N; im = bpy.data.images.new("grid", W, N, alpha=False, float_buffer=True); im.colorspace_settings.name = "Linear Rec.709"; im.pixels.foreach_set(px.astype(np.float32).ravel()); im.update()
v = S.view_settings; v.view_transform = "AgX"; v.look = "AgX - Medium High Contrast"; v.exposure = .35; v.gamma = 1; S.render.image_settings.file_format = "PNG"; S.render.image_settings.color_mode = "RGB"; S.render.image_settings.color_depth = "16"; S.render.dither_intensity = 0
im.save_render("/tmp/s2/cache/lut.png", scene=S)
import subprocess
q = bpy.data.images.load("/tmp/s2/cache/lut.png"); q.colorspace_settings.name = "Non-Color"; a = np.zeros(W * N * 4, np.float32); q.pixels.foreach_get(a); a = a.reshape(-1, 4)[:, :3].astype(float); print("range", a.min(0), a.max(0), "grey", a[(N // 2) * (N * N + N + 1)])
# the same small correction as in the picture
a = a * [.985, 1.0, 1.13]; l = a @ [.299, .587, .114]; a = l[:, None] + (a - l[:, None]) * 1.06; a = np.clip(a * 1.07, 0, 1)
np.concatenate([a, np.ones((len(a), 1))], 1).astype(np.float16).tofile("/tmp/s2/view/data/lut.bin"); np.save("/tmp/s2/cache/lut.npy", a.reshape(N, N, N, 3)); print("lut", a.shape)
