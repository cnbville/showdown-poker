# Small pictures that repeat: leather grain, walnut, the fibres of the felt, and marks on the table. Made by numbers alone.
import numpy as np, sys
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import gaussian_filter, map_coordinates
OUT = "/tmp/s2/view/data/"
def periodic(h, w, kx, ky, seed):
    """soft noise that repeats: random waves of a chosen size"""
    r = np.random.default_rng(seed); f = np.fft.fft2(r.normal(size=(h, w))); fy, fx = np.fft.fftfreq(h)[:, None] * h, np.fft.fftfreq(w)[None] * w; f *= np.exp(-((fx / kx) ** 2 + (fy / ky) ** 2)); g = np.real(np.fft.ifft2(f)); return (g - g.mean()) / g.std()
def normal(h, k): dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * k; dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * k; n = np.stack([-dx, dy, np.ones_like(h)], 2); n /= np.linalg.norm(n, axis=2, keepdims=True); return ((n * .5 + .5) * 255 + .5).astype(np.uint8)
def worley(n, cells, seed):
    r = np.random.default_rng(seed); p = np.stack(np.meshgrid(np.arange(cells), np.arange(cells)), -1) + r.random((cells, cells, 2)) * .9 + .05; y, x = np.mgrid[0:n, 0:n] / n * cells; d1 = np.full((n, n), 9.); d2 = d1.copy(); ix, iy = x.astype(int), y.astype(int)
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            cx, cy = ix + dx, iy + dy; q = p[cy % cells, cx % cells]; off = np.stack([cx - cx % cells, cy - cy % cells], -1); d = np.hypot(q[..., 0] + off[..., 0] - x, q[..., 1] + off[..., 1] - y); d2 = np.where(d < d1, d1, np.minimum(d2, d)); d1 = np.minimum(d1, d)
    return d1, d2
n = 512; a, b = worley(n, 34, 1); e = np.clip((b - a) * 2.4, 0, 1); c, d = worley(n, 13, 2); leather = gaussian_filter(e ** .6, .9, mode="wrap") + .35 * gaussian_filter(np.clip((d - c) * 3, 0, 1), 2, mode="wrap") + .06 * periodic(n, n, 60, 60, 3); Image.fromarray(normal(leather, 2.3)).save(OUT + "leather.png")
# walnut: long lines that wander
h, w = 256, 2048; base = periodic(h, w, 5, 22, 5); y, x = np.mgrid[0:h, 0:w].astype(float); warp = 9 * periodic(h, w, 3, 5, 6); lines = periodic(h, w, 10, 95, 7); lines = map_coordinates(lines, [(y + warp) % h, x], order=1, mode="wrap"); pores = periodic(h, w, 60, 240, 8); g = np.clip(.5 + .20 * base + .17 * lines, 0, 1); dark, mid, light = (np.array([int(q[i:i + 2], 16) for i in (0, 2, 4)]) / 255 for q in ("24110a", "56301a", "8a5530"))
col = np.where(g[..., None] < .5, dark + (mid - dark) * (g[..., None] * 2), mid + (light - mid) * (g[..., None] * 2 - 1)); col *= 1 - .28 * np.clip(pores - 1.0, 0, 1.4)[..., None]; Image.fromarray((np.clip(col, 0, 1) * 255).astype(np.uint8)).save(OUT + "walnut.jpg", quality=88)
# felt: short fibres lying in all directions
n = 512; S = 2; im = np.zeros((n, n)); r = np.random.default_rng(9)
fib = Image.new("L", (n * 3, n * 3), 0); dr = ImageDraw.Draw(fib)
for _ in range(9000):
    px, py, an, L = r.random() * n, r.random() * n, r.random() * 6.283, r.uniform(8, 26); cu = r.uniform(-.5, .5); pts = [(px + np.cos(an + cu * t) * L * t, py + np.sin(an + cu * t) * L * t) for t in np.linspace(0, 1, 5)]; v = int(r.uniform(60, 255))
    for ox in (0, n, 2 * n):
        for oy in (0, n, 2 * n): dr.line([(q[0] + ox, q[1] + oy) for q in pts], fill=v, width=1)
f = np.asarray(fib).astype(float)[n:2 * n, n:2 * n] / 255; f = gaussian_filter(f, .7, mode="wrap"); nm = normal(f, 1.7); fl = np.dstack([nm[..., :2], np.clip(120 + 90 * (f - f.mean()) + 14 * periodic(n, n, 9, 9, 4), 0, 255).astype(np.uint8)]); Image.fromarray(fl).save(OUT + "felt.png")
print("surfaces ready")
