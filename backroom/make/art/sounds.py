# sounds.py out.wav out.json: one file with all short sounds of the table. Cards and chips: "casino-audio" by Kenney (CC0). Knuckles, fingers, heartbeat and the click of a button are made here.
import sys, glob, os, json, numpy as np, soundfile as sf
from scipy.signal import resample_poly, butter, sosfiltfilt, sosfilt
SR = 44100; src = '/tmp/s2/npm/gse/package/public/sounds/casino-audio/'; rng = np.random.default_rng(7)
def load(n):
    x, sr = sf.read(src + n + '.mp3', always_2d=True); x = x.mean(1); x = resample_poly(x, SR, sr) if sr != SR else x
    x = sosfiltfilt(butter(2, 70, 'high', fs=SR, output='sos'), x); e = np.abs(x); on = np.argmax(e > e.max() * .035); x = x[max(0, on - 90):]; e = np.convolve(np.abs(x), np.ones(600) / 600, 'same'); last = len(e) - np.argmax(e[::-1] > e.max() * .012); x = x[:last + 800]
    f = 500; x[-f:] *= np.linspace(1, 0, f); x[:40] *= np.linspace(0, 1, 40); return x
def level(x, rms):       # by the loudest twentieth of a second, so that short and long ones sound alike
    w = 2205; e = np.sqrt(np.convolve(x ** 2, np.ones(w) / w, 'same').max()); x = x * (rms / e); p = np.abs(x).max(); return x if p < .9 else np.tanh(x / p * 1.2) / np.tanh(1.2) * .9
def modes(f, d, a, t=.3): n = int(round(t * SR)); k = np.arange(n) / SR; return sum(A * np.sin(2 * np.pi * F * k + rng.uniform(0, .4)) * np.exp(-k / D) for F, D, A in zip(f, d, a))
def puff(t, lo, hi, decay): n = int(round(t * SR)); k = np.arange(n) / SR; x = rng.normal(0, 1, n); x = sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x); return x * np.exp(-k / decay)
out = {}
for name, files, rms in [('deal', 'card-slide-1 card-slide-2 card-slide-3 card-slide-5 card-slide-6 card-slide-8', .11), ('land', 'card-place-1 card-place-2 card-place-3 card-place-4', .09), ('flip', 'card-shove-1 card-shove-2 card-shove-3 card-shove-4', .12), ('fan', 'card-fan-1 card-fan-2', .10), ('riffle', 'card-shuffle', .11),
    ('chip', 'chip-lay-1 chip-lay-2 chip-lay-3', .13), ('chips', 'chips-stack-1 chips-stack-2 chips-stack-3 chips-stack-4 chips-stack-5 chips-stack-6', .15), ('hit', 'chips-collide-1 chips-collide-2 chips-collide-3 chips-collide-4', .14), ('handle', 'chips-handle-1 chips-handle-2 chips-handle-3 chips-handle-4 chips-handle-5 chips-handle-6', .13)]:
    out[name] = [level(load(f), rms) for f in files.split()]
out['knock'] = []
for i in range(4):
    s = rng.uniform(.94, 1.06); x = modes(np.array([96, 168, 262, 431, 690]) * s, [.060, .042, .030, .018, .010], [1, .75, .5, .34, .2], .28); x[:900] += puff(900 / SR, 400, 3200, .004) * .5; out['knock'].append(level(x, .15))
out['tick'] = []
for i in range(4):
    s = rng.uniform(.9, 1.1); x = modes(np.array([210, 520, 1150]) * s, [.018, .010, .005], [1, .5, .22], .09); x[:500] += puff(500 / SR, 900, 5000, .003) * .25; out['tick'].append(level(x, .06))
k = np.arange(int(1.0 * SR)) / SR; th = lambda at, a, f: np.where(k > at, np.sin(2 * np.pi * (f * np.maximum(k - at, 0) + 14 * .03 * (1 - np.exp(-np.maximum(k - at, 0) / .03)))) * np.exp(-np.maximum(k - at, 0) / .075) * np.minimum(1, np.maximum(k - at, 0) / .006), 0) * a
out['heart'] = [level(th(0, 1, 46) + th(.27, .72, 52), .16)]
x = modes([620, 1240, 1830], [.016, .008, .004], [1, .35, .12], .09); x[:260] += puff(260 / SR, 1500, 7000, .0015) * .2; out['ui'] = [level(x, .045)]
buf, info, at = [], {}, 0
for n, l in out.items():
    info[n] = []
    for x in l: info[n].append([round(at / SR, 6), round(len(x) / SR, 6)]); pad = np.zeros(1323); buf += [x, pad]; at += len(x) + 1323
y = np.concatenate(buf); sf.write(sys.argv[1], y, SR, subtype='PCM_16'); json.dump(info, open(sys.argv[2], 'w'), separators=(',', ':')); print(round(len(y) / SR, 2), 's', os.path.getsize(sys.argv[1]) // 1024, 'KB', {n: [round(d, 2) for _, d in l] for n, l in info.items()}, 'peak', round(float(np.abs(y).max()), 2))
