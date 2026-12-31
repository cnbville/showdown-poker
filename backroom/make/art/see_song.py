# A take as a picture, because nobody here can hear it: 8 bars, the low part with its slides at the bottom, the ticks of the drums on top. The lines are the beats.
# python -I see_song.py <bpm> <second> <out.png> take.wav …
import sys, numpy as np, soundfile as sf
from PIL import Image, ImageDraw
from scipy.signal import stft
bpm, at, out = float(sys.argv[1]), float(sys.argv[2]), sys.argv[3]; rows = []
for f in sys.argv[4:]:
    x, sr = sf.read(f); x = x.mean(1); n = int(8 * 4 * 60 / bpm * sr); x = x[int(at * sr):int(at * sr) + n]; W = 1900
    def pic(lo, hi, H, win):
        F, t, Z = stft(x, sr, nperseg=win, noverlap=win - max(64, len(x) // W), nfft=max(win, 16384)); S = 20 * np.log10(np.abs(Z) + 1e-7); fr = np.geomspace(lo, hi, H); ix = np.clip(np.searchsorted(F, fr), 0, len(F) - 1); P = S[ix][::-1]; P = P[:, np.linspace(0, P.shape[1] - 1, W).astype(int)]; P = (P - np.percentile(P, 99.7) + 58) / 58
        return np.clip(P, 0, 1)
    P = np.vstack([pic(4500, 16000, 70, 512) ** 1.2, np.ones((3, W)) * .4, pic(130, 4500, 300, 4096) ** 1.3, np.ones((3, W)) * .4, pic(28, 130, 130, 16384) ** 1.3]); C = np.stack([np.clip(P * 1.6, 0, 1), np.clip(P * 1.5 - .45, 0, 1), np.clip(.35 * P + (P > .8) * (P - .8) * 3, 0, 1)], -1)
    im = Image.fromarray((C * 255).astype(np.uint8)); d = ImageDraw.Draw(im)
    for b in range(33): px = b * W / 32; d.line([(px, 0), (px, 6 if b % 4 else 16)], fill=(120, 220, 255)); 
    d.text((6, 20), f.split('/')[-1], fill=(255, 255, 255)); rows.append(np.asarray(im))
Image.fromarray(np.vstack(rows)).save(out)
