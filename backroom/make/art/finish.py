# From the takes of songs.py to the files of the page: cuts the silence off, evens out what is too dark or too thin, makes all songs equally loud and writes data/song-<id>.mp3 and data/songs.json.
#   python -I finish.py <folder with the takes> <folder of the page> id-seed id-seed ...
import json, os, subprocess, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfiltfilt, sosfilt, resample_poly
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from songs import SONGS; from pulse import pulse
BANDS = [(20, 60), (60, 120), (120, 250), (250, 500), (500, 1000), (1000, 2000), (2000, 4000), (4000, 8000), (8000, 15000)]
WANT = [-6.5, -5.0, -9.0, -11.5, -14.5, -17.5, -20.5, -24.5, -30.0]      # how the loudness spreads over the bands in a dark R&B mix, against the whole
def spread(x, sr):
    n = 1 << 15; h = np.hanning(n)[:, None]; P = sum((np.abs(np.fft.rfft(x[i:i + n] * h, axis=0)) ** 2).sum(1) for i in range(0, len(x) - n, n // 2)); f = np.fft.rfftfreq(n, 1 / sr); t = P[(f > 20) & (f < 15000)].sum(); return np.array([10 * np.log10(P[(f >= a) & (f < b)].sum() / t + 1e-12) for a, b in BANDS])
def lufs(x, sr):      # loudness as broadcasters measure it (BS.1770), pieces that are nearly silent do not count
    import scipy.signal as S
    def shelf(f0, G, Q): A = 10 ** (G / 40); w = 2 * np.pi * f0 / sr; c, s = np.cos(w), np.sin(w); al = s / 2 / Q; b = [A * ((A + 1) + (A - 1) * c + 2 * np.sqrt(A) * al), -2 * A * ((A - 1) + (A + 1) * c), A * ((A + 1) + (A - 1) * c - 2 * np.sqrt(A) * al)]; a = [(A + 1) - (A - 1) * c + 2 * np.sqrt(A) * al, 2 * ((A - 1) - (A + 1) * c), (A + 1) - (A - 1) * c - 2 * np.sqrt(A) * al]; return np.array(b) / a[0], np.array(a) / a[0]
    b, a = shelf(1681.97, 3.99984, .7071752); y = S.lfilter(b, a, x, axis=0); y = sosfilt(butter(2, 38.135, "highpass", fs=sr, output="sos"), y, axis=0); n = int(.4 * sr); h = n // 4; e = np.array([(y[i:i + n] ** 2).mean(0).sum() for i in range(0, len(y) - n, h)]); L = -.691 + 10 * np.log10(e + 1e-12); k = L > -70; g = -.691 + 10 * np.log10(e[k].mean()) - 10; k &= L > g; return -.691 + 10 * np.log10(e[k].mean()), L
def even(x, sr, most=2.5):
    """a gentle equaliser towards WANT: a third of what is missing, never more than 2.5 decibels, because the songs come out mixed already"""
    d = np.clip((np.array(WANT) - spread(x, sr)) * .35, -most, most); c = [np.sqrt(a * b) for a, b in BANDS]; n = 1 << 14; f = np.fft.rfftfreq(n, 1 / sr); g = np.interp(np.log2(np.maximum(f, 20)), np.log2(c), d); g = np.convolve(np.pad(g, 40, "edge"), np.ones(81) / 81, "valid"); ir = np.fft.irfft(10 ** (g / 20), n); ir = np.roll(ir, n // 2) * np.hanning(n)
    from scipy.signal import fftconvolve
    return np.stack([fftconvolve(x[:, i], ir)[n // 2:n // 2 + len(x)] for i in (0, 1)], 1), d
def limit(x, sr, top=.84):
    """peaks are taken back smoothly, a few milliseconds ahead"""
    from scipy.ndimage import minimum_filter1d, uniform_filter1d
    p = np.abs(x).max(1); g = np.minimum(1, top / np.maximum(p, 1e-9)); n = int(.006 * sr); g = uniform_filter1d(minimum_filter1d(g, 2 * n + 1), 2 * n + 1); return x * g[:, None]
def main():
    src, page, *takes = sys.argv[1:]; info = []; by = {s["id"]: s for s in SONGS}
    for t in takes:
        i, seed = t.rsplit("-", 1); s = by[i]; x, sr = sf.read(f"{src}/{t}.wav"); m = np.abs(x).max(1); e = np.sqrt(np.convolve((x ** 2).mean(1), np.ones(4800) / 4800, "same")); on = np.nonzero(e > 10 ** (-46 / 20))[0]; a, b = max(0, on[0] - int(.05 * sr)), min(len(x), on[-1] + int(.6 * sr)); x = x[a:b]; x = sosfilt(butter(2, 26, "highpass", fs=sr, output="sos"), x, axis=0)
        x, d = even(x, sr); L, _ = lufs(x, sr); x = limit(x * 10 ** ((-15.5 - L) / 20), sr); L2, _ = lufs(x, sr); n = int(.03 * sr); x[:n] *= np.linspace(0, 1, n)[:, None]; q = int(min(4.0, len(x) / sr / 6) * sr); x[-q:] *= (np.cos(np.linspace(0, np.pi, q)) * .5 + .5)[:, None]
        w = f"/tmp/song-{os.getpid()}.wav"; y = resample_poly(x, 147, 160, axis=0) if sr == 48000 else x; sf.write(w, y, 44100); f = f"{page}/song-{i}.mp3"; subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", w, "-codec:a", "libmp3lame", "-b:a", "112k", "-joint_stereo", "1", "-map_metadata", "-1", f], check=True); os.unlink(w)
        r = np.array([10 * np.log10((x[k:k + sr] ** 2).mean() + 1e-12) for k in range(0, len(x) - sr, sr // 2)]); full = np.percentile(r, 60) - 4.5; drop = next((k * .5 for k in range(len(r) - 6) if (r[k:k + 6] > full).mean() > .8), 0)      # from here on the drums are there
        P, clap, clear, off = pulse(resample_poly(x, 1, 2, axis=0), sr // 2, s["bpm"])      # the grid of the claps: she nods along
        info.append(dict(name=s["name"], file=f"song-{i}", sec=round(len(x) / sr, 2), drop=drop, beat=round(P / 2, 5), clap=round(float(clap), 3))); print(s["name"].ljust(16), f"{len(x) / sr:6.1f} s  drums {drop:4.1f} s  {240 / P:.2f} bpm {clear:.0f}x {off}  loud {L:.1f} -> {L2:.1f}  peak {np.abs(x).max():.2f}  equaliser", " ".join(f"{v:+.1f}" for v in d), f" {os.path.getsize(f) / 1e6:.2f} MB")
    # songs that are there already stay, in the order of songs.py
    f = page + "/songs.json"; old = json.load(open(f))["songs"] if os.path.exists(f) else []; new = {o["file"]: o for o in old + info}; json.dump(dict(songs=[new["song-" + s["id"]] for s in SONGS if "song-" + s["id"] in new]), open(f, "w"), indent=1)
if __name__ == "__main__": main()
