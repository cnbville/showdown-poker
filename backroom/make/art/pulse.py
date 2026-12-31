# Where the beat is: the claps (every second beat of the slow count) as a grid over the whole song. Vera nods along to it.
#   python -I pulse.py song.mp3 <bpm>          prints the time between two claps, the first one, and how far the song strays from the grid
import subprocess, sys, numpy as np
from scipy.signal import butter, sosfiltfilt
R = 200      # steps a second
def hits(x, sr):      # how suddenly it gets loud where a clap or a snare lives
    y = sosfiltfilt(butter(4, [1400, 7000], "bandpass", fs=sr, output="sos"), x); n = sr // R; e = np.sqrt((y[:len(y) // n * n].reshape(-1, n) ** 2).mean(1)); d = np.maximum(0, np.diff(np.log(e + 1e-4 * e.max()), prepend=0)); d *= e / e.max(); return np.convolve(d, [.25, .5, .25], "same")
def grid(h, P, p0=None):      # the best start for claps every P seconds
    n = int(P * R); ph = np.arange(n) / R; k = np.arange(int(len(h) / R / P) - 1)[:, None]; i = np.clip(np.round((ph + k * P) * R).astype(int), 0, len(h) - 1); s = h[i].mean(0); j = int(np.argmax(s)); return s[j], ph[j], s
def pulse(x, sr, bpm):
    x = x.mean(1) if x.ndim > 1 else x; h = hits(x, sr); P0 = 240 / (bpm if bpm > 100 else 2 * bpm); best = max((grid(h, P0 * (1 + q))[0], P0 * (1 + q)) for q in np.linspace(-.02, .02, 401)); P = best[1]; s, first, all_ = grid(h, P); off = []; w = int(20 * R)
    for a in range(0, len(h) - w, w):
        g = h[a:a + w]; k = np.arange(int((a / R - first) // P + 1), int(((a + w) / R - first) // P)); m = [np.arange(-16, 17) + int(round((first + q * P) * R)) for q in k]; v = np.array([h[np.clip(t, 0, len(h) - 1)] for t in m]).sum(0) if len(m) else np.zeros(33); off.append((int(np.argmax(v)) - 16) * 1000 // R if v.max() > .2 * s * max(1, len(k)) else None)
    return P, first, s / (np.median(all_) + 1e-9), off
if __name__ == "__main__":
    f, bpm = sys.argv[1], float(sys.argv[2]); r = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", f, "-f", "f32le", "-ac", "1", "-ar", "24000", "-"], capture_output=True).stdout; P, a, s, off = pulse(np.frombuffer(r, np.float32).astype(float), 24000, bpm); print(f.split("/")[-1].ljust(22), f"claps every {P:.4f} s = {240 / P:.2f} bpm, first {a:.3f}, stands out {s:.0f}x, strays by ms:", off)
