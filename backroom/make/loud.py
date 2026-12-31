# how loud is everything? root mean square and peak of every sound and of the music, in dB
import json, sys, numpy as np, soundfile as sf
D = sys.argv[1] if len(sys.argv) > 1 else 'backroom/page/data/'; w, sr = sf.read(D + 'sounds.wav'); w = w if w.ndim == 1 else w.mean(1); b = json.load(open(D + 'sounds.json')); db = lambda x: round(20 * np.log10(max(x, 1e-6)), 1)
for n, l in b.items():
    r = [];
    for a, d in l:
        s = w[int(a * sr):int((a + d) * sr)]; k = int(.05 * sr); e = np.sqrt(np.convolve(s ** 2, np.ones(k) / k, 'valid').max()) if len(s) > k else np.sqrt((s ** 2).mean()); r.append((db(e), db(np.abs(s).max())))
    print(n.ljust(8), len(l), 'loudest 50 ms', min(x[0] for x in r), 'to', max(x[0] for x in r), ' peak', max(x[1] for x in r))
