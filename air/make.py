"""Makes the sounds of the places out of single recordings (picks.py says which). All recordings come from Freesound by way of the collection FSD50K, and all of them are in the public domain (CC0).

  python3 -I air/make.py <folder with the recordings, NUMBER.wav> [out=air/data] [only=<regular expression>] [rate=72]

Two kinds of files come out of it, and a list of what lies where: air.json = { loops: { name: [where it may begin, how long one round is] }, shots: { name: [[begins, how long], ...] } }.
- What goes on all the time is made to go round: its end flows into its beginning, and a piece of the beginning stands once more behind the end, so nobody hears a seam wherever a browser starts. The recordings have one channel.
  Left and right get different parts of them, so it is around you and not in front of you.
- What happens now and then is cut out of its recording, without the silence around it, a few different ones in a row. In a big hall or behind a wall it gets the echo of that room.
Everything is equally loud. How loud it is at a place is said in site/js/air.js. Needs numpy, scipy, soundfile and ffmpeg."""
import json, os, re, subprocess, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, fftconvolve, resample_poly, sosfiltfilt
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); from picks import LOOPS, SHOTS
arg = dict(a.split('=', 1) for a in sys.argv[2:]); RAW = sys.argv[1]; OUT = arg.get('out', HERE + '/data'); SR = 32000; EDGE = .3; ONLY = re.compile(arg.get('only', '.'))

def load(k, a=0, b=None, speed=1, low=45):
    """One recording, or a part of it, without rumble. speed: how fast it is played"""
    x, sr = sf.read(f'{RAW}/{k}.wav', dtype='float64', always_2d=True); x = x.mean(1)[int(a * sr):int(b * sr) if b else None]; sr = round(sr * speed / 50) * 50; x = resample_poly(x, SR, sr) if sr != SR else x; return sosfiltfilt(butter(2, low, 'high', fs=SR, output='sos'), x - x.mean())
def loudness(x):
    """How loud it is for an ear, in dB: the K weighting of the radio people, only what is not silence"""
    x = np.atleast_2d(x); f = sosfiltfilt(butter(1, 60, 'high', fs=SR, output='sos'), x); f = f + .58 * sosfiltfilt(butter(1, 1700, 'high', fs=SR, output='sos'), f); n = int(.4 * SR); p = [(f[:, i:i + n] ** 2).mean() for i in range(0, max(1, f.shape[1] - n + 1), n // 2)]; p = np.array(p) + 1e-12; p = p[p > p.max() * .01]; return 10 * np.log10(p.mean())
def soft(x, top=.85): return np.where(np.abs(x) > top, np.sign(x) * (top + (1 - top) * np.tanh((np.abs(x) - top) / (1 - top)) * .95), x)
def even(x, sec, most):
    """Takes away slow changes of loudness, but not more than so many dB"""
    n = int(sec * SR); p = np.maximum(fftconvolve(np.pad(x ** 2, n, 'reflect'), np.hanning(2 * n + 1) / np.hanning(2 * n + 1).sum(), 'same')[n:-n], 0); g = np.sqrt(np.median(p) / (p + 1e-12)); lim = 10 ** (most / 20); return x * np.clip(g, 1 / lim, lim)
def fades(n): t = np.linspace(0, np.pi / 2, n); return np.sin(t), np.cos(t)
def chain(L, sec):
    """Several pieces one after the other, each flowing into the next"""
    n = int(sec * SR); out = L[0]
    for x in L[1:]: a, b = fades(n); out = np.concatenate([out[:-n], out[-n:] * b + x[:n] * a, x[n:]])
    return out
def ring(x, sec):
    """The end flows into the beginning. What comes out can be played round and round"""
    n = int(sec * SR); a, b = fades(n); y = x[:-n].copy(); y[:n] = x[:n] * a + x[-n:] * b; return y
def beat(x, lo, hi):
    """Where a rhythm comes back to itself: the length of a round, in seconds, whose end sounds most like its beginning"""
    h = 160; e = np.sqrt([(x[i:i + h] ** 2).mean() for i in range(0, len(x) - h, h)]); e = np.maximum(np.diff(e, prepend=e[0]), 0); e = np.convolve(e, [.25, .5, 1, .5, .25], 'same'); best = (-9, lo); w = int(2.2 * SR / h)
    for d in range(int(lo * SR / h), min(int(hi * SR / h), len(e) - w)):
        a, b = e[:len(e) - d], e[d:]; a, b = a - a.mean(), b - b.mean(); c = float((a * b).sum() / np.sqrt((a ** 2).sum() * (b ** 2).sum() + 1e-12)); c += d * h / SR * .004
        if c > best[0]: best = (c, d * h / SR)
    return best[1], best[0]
def room(x, sec, wet, dull=4200, seed=1):
    """The echo of a room: how long, how much of it"""
    r = np.random.default_rng(seed); n = int(sec * 1.3 * SR); e = r.standard_normal(n) * 10 ** (-3 * np.arange(n) / SR / sec); e = sosfiltfilt(butter(1, [180, dull], 'band', fs=SR, output='sos'), e); e[:int(.012 * SR)] = 0; e /= np.sqrt((e ** 2).sum()); y = fftconvolve(np.concatenate([x, np.zeros(n)]), e)[:len(x) + n]; return np.concatenate([x, np.zeros(n)]) * (1 - wet) + y * wet
def write(name, x, rate):
    x = np.atleast_2d(x); path = f'{OUT}/{name}.mp3'; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', str(len(x)), '-i', '-', '-c:a', 'libmp3lame', '-b:a', f'{rate}k', '-write_xing', '0', '-id3v2_version', '0', '-map_metadata', '-1', path], input=x.T.astype(np.float32).tobytes(), check=True); return os.path.getsize(path)

def loop(name, o):
    """o: { of: [[number, from, to], ...], x: seconds of flow, even: how many dB of slow changes to take away, beat: [shortest, longest] for a rhythm, low: rumble below so many hertz is taken away, cut: nothing above so many hertz, room: [seconds, how much] echo, wide: how different left and right are, mono: the same for both ears }"""
    P = [load(*q, low=o.get('low', 45)) for q in o['of']]; P = [p / np.sqrt((p ** 2).mean()) for p in P]; x = o.get('x', 1.5); note = ''
    if o.get('beat'):
        y = P[0]; d, c = beat(y, *o['beat']); n = int(d * SR); m = int(.05 * SR); a, b = fades(m); z = y[:n].copy(); z[:m] = z[:m] * a + y[n:n + m] * b if n + m <= len(y) else z[:m]; note = f', a round of {d:.2f} s fits itself with {c:.2f}'; r = np.roll(z, int(.011 * SR)); S = np.stack([z * .9 + r * .25, r * .25 + z * .8]) if not o.get('mono') else np.stack([z, z])
    else:
        if o.get('even'): P = [even(p, 1.2, o['even']) for p in P]
        y = ring(chain(P, x) if len(P) > 1 else P[0], x); w = o.get('wide', .75); r = np.roll(y, len(y) // 2 + 1237); S = np.stack([y * w + r * (1 - w), y * (1 - w) + r * w])      # the other side of the circle for the other ear
    if o.get('room'): S = np.stack([room(np.concatenate([s] * 3), *o['room'], seed=i + 1)[len(s):2 * len(s)] for i, s in enumerate(S)])
    if o.get('cut'): S = np.stack([sosfiltfilt(butter(2, o['cut'], 'low', fs=SR, output='sos'), np.concatenate([s, s, s]))[len(s):2 * len(s)] for s in S])
    S *= 10 ** ((-27 - loudness(S)) / 20); S = soft(S); n = int(EDGE * SR); size = write(name, np.concatenate([S[:, -n:], S, S[:, :n]], 1), RATE); print(f'{name:12} {S.shape[1] / SR:5.1f} s {size / 1000:5.0f} KB, peak {np.abs(S).max():.2f}{note}', flush=True); return [round(EDGE / 2, 3), round(S.shape[1] / SR, 5)]

def shot(name, o):
    """o: { of: [[number, from, to], ...], fade: seconds at the end, rise: seconds at the beginning, room: [seconds, how much], low, cut, gate: how many dB under the loudest it counts as silence }"""
    tape = [np.zeros(int(.12 * SR))]; at = .12; L = []
    for i, q in enumerate(o['of']):
        x = load(*q, low=o.get('low', 70)); n = int(.03 * SR); e = np.sqrt(np.convolve(x ** 2, np.ones(n) / n, 'same')); on = np.nonzero(e > e.max() * 10 ** (-o.get('gate', 32) / 20))[0]; x = x[max(0, on[0] - int(.03 * SR)):on[-1] + int(.12 * SR)]
        u, v = min(int(o.get('rise', .012) * SR), len(x) // 3), min(int(o.get('fade', .15) * SR), len(x) // 2); x[:u] *= np.linspace(0, 1, u) ** 1.5; x[-v:] *= np.linspace(1, 0, v) ** 1.5
        if o.get('room'): x = room(x, *o['room'], seed=i + 1); x[-int(.1 * SR):] *= np.linspace(1, 0, int(.1 * SR))
        if o.get('cut'): x = sosfiltfilt(butter(2, o['cut'], 'low', fs=SR, output='sos'), x)
        x *= 10 ** ((-24 - loudness(np.pad(x, (0, max(0, int(.4 * SR) - len(x)))))) / 20); x = soft(x * min(1, 1.6 / (np.abs(x).max() + 1e-9))); L.append([round(at - .02, 3), round(len(x) / SR + .1, 3)]); tape += [x, np.zeros(int(.2 * SR))]; at += len(x) / SR + .2
    size = write(name, np.concatenate(tape), min(56, RATE)); print(f'{name:12} {len(L)} pieces, {at:5.1f} s {size / 1000:5.0f} KB', flush=True); return L

RATE = int(arg.get('rate', 72))
if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True); path = OUT + '/air.json'; book = json.load(open(path)) if os.path.exists(path) else {'loops': {}, 'shots': {}}
    for n, o in LOOPS.items():
        if ONLY.search(n): book['loops'][n] = loop(n, o)
    for n, o in SHOTS.items():
        if ONLY.search(n): book['shots'][n] = shot(n, o)
    book = {'loops': {k: v for k, v in sorted(book['loops'].items()) if k in LOOPS}, 'shots': {k: v for k, v in sorted(book['shots'].items()) if k in SHOTS}}; json.dump(book, open(path, 'w'), separators=(',', ':')); print(f"{len(book['loops'])} that go on, {len(book['shots'])} that happen, {sum(os.path.getsize(OUT + '/' + f) for f in os.listdir(OUT)) / 1e6:.1f} MB")
