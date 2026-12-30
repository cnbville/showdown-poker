# The trio in the next room: 32 bars of slow swing in C minor, written here note by note, played by a free sound font (FluidR3, MIT).
import numpy as np, struct, subprocess, sys, os
from scipy.signal import butter, sosfilt, fftconvolve, resample_poly
import soundfile as sf
R = np.random.default_rng(int(sys.argv[1]) if len(sys.argv) > 1 else 5); BPM = 88; BARS = 32; TPB = 480; OUT = "/tmp/s2/sound"
CH = {"Cm9": (0, [3, 7, 10, 14], "dor"), "Cm6": (0, [3, 7, 9, 14], "mel"), "Fm9": (5, [3, 7, 10, 14], "dor"), "Dm7b5": (2, [3, 6, 10, 12], "loc"), "G7b9": (7, [4, 10, 13, 17], "phr"), "G7#5": (7, [4, 10, 15, 20], "alt"), "Ab13": (8, [4, 10, 14, 21], "lyd"), "Bb13": (10, [4, 10, 14, 21], "mix"), "Eb9": (3, [4, 7, 11, 14], "maj"), "Ab7": (8, [4, 7, 11, 14], "maj")}
SC = {"dor": [0, 2, 3, 5, 7, 9, 10], "mel": [0, 2, 3, 5, 7, 9, 11], "loc": [0, 1, 3, 5, 6, 8, 10], "phr": [0, 1, 4, 5, 7, 8, 10], "alt": [0, 1, 3, 4, 6, 8, 10], "lyd": [0, 2, 4, 6, 7, 9, 10], "mix": [0, 2, 4, 5, 7, 9, 10], "maj": [0, 2, 4, 5, 7, 9, 11]}
A = [["Cm9"], ["Fm9"], ["Dm7b5"], ["G7b9"], ["Cm9"], ["Ab13"], ["Dm7b5", "G7#5"], ["Cm6"]]; A2 = A[:6] + [["Dm7b5", "G7b9"], ["Cm9"]]; B = [["Fm9"], ["Bb13"], ["Eb9"], ["Ab7"], ["Dm7b5"], ["G7b9"], ["Cm9"], ["G7#5"]]
form = A + A2 + B + A; ev = {0: [], 1: [], 2: [], 9: []}
def swing(b): i = np.floor(b); f = b - i; return i + (f * 1.30 if f < .5 else .65 + (f - .5) * .70)
def note(ch, beat, dur, n, vel, hum=.012): t = swing(beat) + R.normal(0, hum); ev[ch].append((max(t, 0), int(n), int(np.clip(vel, 1, 127)), max(dur, .08)))
at = lambda beat: (lambda bar: form[bar % BARS][min(len(form[bar % BARS]) - 1, int((beat % 4) // (4 / len(form[bar % BARS]))))])(int(beat // 4))
# bass: walks in quarter notes and leads into the next root
low = 36; p = 36
for b in range(BARS * 4):
    c = CH[at(b)]; nxt = CH[at((b + 1) % (BARS * 4))]; root = 36 + c[0] if c[0] < 5 else 24 + c[0]; first = b == 0 or at(b - 1) != at(b) or b % 4 == 0
    if first: n = min((root, root + 12), key=lambda x: abs(x - p) + (0 if 28 <= x <= 47 else 20))
    elif at((b + 1) % (BARS * 4)) != at(b) or (b % 4 == 3): t = nxt[0]; g = [x for x in range(28, 48) if (x - t) % 12 == 0]; q = min(g, key=lambda x: abs(x - p)); n = q + R.choice([-1, 1, -1, 7 if q < 36 else -5], p=[.4, .3, .2, .1])
    else: tones = [x for x in range(28, 48) if (x - c[0]) % 12 in ([0] + [k % 12 for k in c[1][:2]] + [7])]; n = min(tones, key=lambda x: abs(x - (p + R.choice([-4, 3, 5]))) + (9 if x == p else 0))
    note(0, b, .92, n, R.normal(84 if b % 2 else 78, 4), .008); p = n
    if R.random() < .10 and b % 4 in (1, 3): note(0, b + .5, .3, n, 52)
# piano: chords without a root, short and off the beat
v0 = None
for bar in range(BARS):
    for (b, d) in [[(0, 1.4), (1.5, .4)], [(1.5, .5), (3, .6)], [(.5, 2.2)], [(0, .5), (2.5, 1.2)], [(1, 1.8)], [(3.5, .6)]][R.choice(6, p=[.24, .2, .16, .16, .14, .1])]:
        c = CH[at(bar * 4 + min(b, 3.9))]; notes = [48 + c[0] + k for k in c[1]]; notes = [n - 12 if n > 70 else n for n in notes]; notes = sorted(n + 12 if n < 51 else n for n in notes); ve = R.normal(62, 7)
        for i, n in enumerate(notes): note(1, bar * 4 + b + i * .008, d, n, ve + (5 if i == len(notes) - 1 else 0))
# vibraphone: short thoughts, then silence
last = 72
for ph in range(BARS // 4):
    motif = [[(0, .5), (.5, .5), (1, 1), (2.5, .5), (3, 2)], [(.5, .5), (1, .5), (1.5, 1.5), (3.5, .5), (4, 1.5)], [(1, 1), (2, .5), (2.5, 1.5), (4.5, .5), (5, 1), (6, 1.6)], [(0, 1.5), (1.5, .5), (2, 2), (4.5, 2)]][R.integers(4)]; start = ph * 16 + R.choice([0, 1, 4])
    for k, (b, d) in enumerate(motif):
        c = CH[at((start + b) % (BARS * 4))]; sc = [60 + (c[0] + s) % 12 + o for s in SC[c[2]] for o in (0, 12, 24)]; strong = [60 + (c[0] + s) % 12 + o for s in c[1] for o in (0, 12, 24)]; pool = [n for n in (strong if d >= 1 else sc) if 62 <= n <= 86]; goal = last + R.choice([-4, -2, -1, 1, 2, 3, 5]); n = min(pool, key=lambda x: abs(x - goal) + (4 if x == last else 0)); note(2, start + b, d + .8, n, R.normal(74, 8)); last = n
# brushes
for b in range(BARS * 4):
    note(9, b, .5, 51, R.normal(40 if b % 2 else 34, 3)); 
    if b % 2: note(9, b + .5, .3, 51, R.normal(27, 3)); note(9, b, .2, 44, R.normal(46, 4))
    note(9, b, .9, 40, R.normal(44 if b % 2 else 34, 4))
    if R.random() < .12: note(9, b + .5, .2, 38, R.normal(34, 5))
def vlq(n): o = [n & 127]; n >>= 7
def var(n):
    o = [n & 127]; n >>= 7
    while n: o.insert(0, n & 127 | 128); n >>= 7
    return bytes(o)
trk = b""; msgs = []; REP = 2      # twice, so that the second time already carries the ring of the first
for ch, pr in ((0, 32), (1, 0), (2, 11), (9, 40)): msgs.append((0, 0, bytes([0xC0 | ch, pr])))
for ch, vol, pan in ((0, 66, 58), (1, 122, 38), (2, 118, 92), (9, 120, 70)): msgs += [(0, 1, bytes([0xB0 | ch, 7, vol])), (0, 1, bytes([0xB0 | ch, 10, pan]))]
for r in range(REP):
    for ch, l in ev.items():
        for t, n, v, d in l: t0 = int((t + r * BARS * 4) * TPB); msgs += [(t0, 3, bytes([0x90 | ch, n, v])), (t0 + int(d * TPB), 2, bytes([0x80 | ch, n, 0]))]
msgs.sort(key=lambda m: (m[0], m[1])); t = 0; trk = b"\x00\xff\x51\x03" + struct.pack(">I", int(60e6 / BPM))[1:]
for m in msgs: trk += var(m[0] - t) + m[2]; t = m[0]
trk += var(TPB * 8) + b"\xff\x2f\x00"; open(OUT + "/jazz.mid", "wb").write(b"MThd" + struct.pack(">IHHH", 6, 0, 1, TPB) + b"MTrk" + struct.pack(">I", len(trk)) + trk)
subprocess.run(["fluidsynth", "-ni", "-g", ".6", "-r", "44100", "-R", "0", "-C", "0", "-F", OUT + "/jazz.wav", "/usr/share/sounds/sf2/FluidR3_GM.sf2", OUT + "/jazz.mid"], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
x, sr = sf.read(OUT + "/jazz.wav"); L = int(round(BARS * 4 * 60 / BPM * sr)); 
# through a door: the highs stay behind, the room answers
def imp(sec, seed): r = np.random.default_rng(seed); n = int(sec * sr); e = np.exp(-np.arange(n) / sr * 6.9 / sec); return r.normal(size=n) * e
wet = np.stack([fftconvolve(x[:, i], sosfilt(butter(2, 1800, fs=sr, output="sos"), imp(1.1, i + 1)))[:len(x)] for i in (0, 1)], 1); wet *= np.sqrt((x ** 2).mean() / (wet ** 2).mean()); y = x * .72 + wet * .42
y = sosfilt(butter(1, 2600, fs=sr, output="sos"), y, axis=0) + .12 * y; y = sosfilt(butter(2, 95, "high", fs=sr, output="sos"), y, axis=0); M = int(.25 * sr); loop = y[L - M:2 * L + M]; loop = loop / np.abs(loop).max() * .85
z = resample_poly(loop, 1, 2, axis=0); sf.write(OUT + "/jazz-loop.wav", z, sr // 2); print("loop", L / sr, "s, margin .25, rms", 20 * np.log10(np.sqrt((z ** 2).mean())), "length", len(z) / (sr // 2))
