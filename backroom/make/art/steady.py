# Makes the beat of a take even. Now and then the model plays half a beat too much somewhere: a short piece is cut out where the sound before and after fits together best. A take that slowly drags is played a little faster there.
#   python -I steady.py take.wav <bpm> result.wav        finds the stumbles by itself, says what it did
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
from pulse import hits, R
def claps(x, sr, bpm):
    h = hits(x.mean(1), sr); P = 240 / (bpm if bpm > 100 else 2 * bpm); top = np.percentile(h, 99.5); t = []; i = 1
    while i < len(h) - 1:
        if h[i] > .35 * top and h[i] == h[max(0, i - 30):i + 31].max(): t.append((i / R, h[i] / top)); i += 30
        else: i += 1
    T = np.array([a for a, _ in t]); S = np.array([b for _, b in t]); best = np.minimum(S, 1.5).copy(); prev = [-1] * len(T)      # the way through the hits that keeps the step of a clap best
    for j in range(len(T)):
        for k in range(j - 1, -1, -1):
            d = T[j] - T[k]
            if d > 2.6 * P: break
            m = max(1, round(d / P)); e = abs(d - m * P); v = best[k] + min(S[j], 1.5) - 30 * max(0, e - .012) - (m - 1) * .8 - (0 if e < .25 else 2)
            if v > best[j]: best[j] = v; prev[j] = k
    j = int(best.argmax()); way = []
    while j >= 0: way.append(j); j = prev[j]
    w = T[way[::-1]]; d = np.diff(w); m = np.maximum(1, np.round(d / P)); q = float(np.median(d / m)); e = d - m * q; return [(float(w[k]), float(w[k + 1]), float(e[k])) for k in range(len(d)) if abs(e[k]) > .04], q, len(w), w, np.concatenate([[0], np.cumsum(m)])
def even(x, sr, w, k):      # a beat that slowly drags or hurries is brought to one step: plays the slow parts a little faster, by half a percent at most
    q, p = np.polyfit(k, w, 1); off = w - (p + q * k); soft = np.array([np.median(off[(k >= i - 3) & (k <= i + 3)]) for i in k]); soft = np.convolve(np.pad(soft, 2, "edge"), np.ones(5) / 5, "valid"); grid = p + q * k
    t = np.arange(len(x)) / sr; from_ = t + np.interp(t, grid, soft); up = resample_poly(x, 4, 1, axis=0); i = np.clip(from_ * sr * 4, 0, len(up) - 2); j = i.astype(int); f = (i - j)[:, None]; return (up[j] * (1 - f) + up[j + 1] * f), float(np.abs(off).max()), float(np.abs(np.diff(soft) / (np.diff(k) * q)).max())
def cut(x, sr, a, b, e):      # e seconds too much somewhere between the claps at a and b
    n = int(.045 * sr); best = (-2,); m = x.mean(1); f = 6
    for d in range(int((e - .006) * sr), int((e + .006) * sr), f):
        for s in range(int((a + .10) * sr), int((b - .06 - e) * sr), int(.004 * sr)):
            u, v = m[s:s + n:f], m[s + d:s + d + n:f]; c = float((u * v).sum() / (np.sqrt((u * u).sum() * (v * v).sum()) + 1e-9)); lo = 10 * np.log10(((u * u).mean() + 1e-9) / ((v * v).mean() + 1e-9)); c -= abs(lo) * .02
            if c > best[0]: best = (c, s, d)
    c, s, d = best; w = np.sin(np.linspace(0, np.pi / 2, n))[:, None] ** 2; return np.concatenate([x[:s], x[s:s + n] * (1 - w) + x[s + d:s + d + n] * w, x[s + d + n:]]), c, s / sr, d / sr
if __name__ == "__main__":
    x, sr = sf.read(sys.argv[1]); bpm = float(sys.argv[2]); bad, q, n, w, k = claps(x, sr, bpm); print(sys.argv[1].split("/")[-1], n, "claps every", round(q, 4), "stumbles", [(round(a, 1), round(e * 1000)) for a, b, e in bad])
    for a, b, e in bad[::-1]:
        if e > 0: x, c, s, d = cut(x, sr, a, b, e); print(f"   took out {d * 1000:.0f} ms at {s:.2f} s, the two sides fit {c:.2f}")
    if bad: bad, q, n, w, k = claps(x, sr, bpm); print("   now", n, "claps every", round(q, 4), "stumbles", [(round(a, 1), round(e * 1000)) for a, b, e in bad])
    q, p = np.polyfit(k, w, 1); off = float(np.abs(w - p - q * k).max())
    if off > .03 and not bad: x, was, most = even(x, sr, w, k); bad, q, n, w, k = claps(x, sr, bpm); q, p = np.polyfit(k, w, 1); print(f"   strayed {was * 1000:.0f} ms from an even beat, now {np.abs(w - p - q * k).max() * 1000:.0f} ms, played at most {most * 100:.2f} percent faster or slower")
    sf.write(sys.argv[3], x, sr)
