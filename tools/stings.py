#!/usr/bin/env python3
"""Makes site/js/stings.js: a short piece of music for a big moment, such as an evening that you win or a card of the torn deck. Like the sounds of cards and chips they are one small file
inside a script, so every page has them without fetching anything.

  python3 tools/stings.py [folder for .wav files]          needs ffmpeg and NumPy. Only when one of them changes: the finished file is in the repository

Everything here is played by this script, no recording is used: an electric piano, a music box, a bell, a low tone and a room around them. They are in the keys of A flat major and F minor.
"""
import base64, json, math, os, subprocess, sys, tempfile, wave
import numpy as np
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); SR = 44100; R = np.random.default_rng(7)
NOTE = {'C': 0, 'Db': 1, 'D': 2, 'Eb': 3, 'E': 4, 'F': 5, 'Gb': 6, 'G': 7, 'Ab': 8, 'A': 9, 'Bb': 10, 'B': 11}
def hz(n): return 440 * 2 ** ((NOTE[n[:-1]] + 12 * (int(n[-1]) + 1) - 69) / 12)
def low(x, f, order=2):   # what is above f gets softer. By way of the spectrum, so nothing is shifted in time
    n = len(x); s = np.fft.rfft(x, 2 * n); w = np.fft.rfftfreq(2 * n, 1 / SR); return np.fft.irfft(s / np.sqrt(1 + (w / f) ** (2 * order)), 2 * n)[:n]
def high(x, f, order=2):
    n = len(x); s = np.fft.rfft(x, 2 * n); w = np.fft.rfftfreq(2 * n, 1 / SR); w[0] = 1e-3; return np.fft.irfft(s / np.sqrt(1 + (f / w) ** (2 * order)), 2 * n)[:n]

class Mix:
    def __init__(self, sec): self.n = int(sec * SR); self.dry = np.zeros((self.n, 2)); self.wet = np.zeros((self.n, 2))
    def add(self, x, at, v=1., pan=0., room=.25):   # pan: from -1 at the left to 1 at the right. room: how much of it goes into the room
        i = int(at * SR); x = x[:max(0, self.n - i)]; a = (pan + 1) * math.pi / 4; st = np.stack([x * math.cos(a), x * math.sin(a)], 1) * v * 1.2 if x.ndim == 1 else x * v
        self.dry[i:i + len(x)] += st; self.wet[i:i + len(x)] += st * room
    def out(self, rt=1.5, loud=-19., warm=7200):
        # the room: noise that dies away, darker the longer it lasts, another one for each ear
        n = int(rt * 1.3 * SR); t = np.arange(n) / SR; ir = np.stack([sum(low(R.standard_normal(n), f) * np.exp(-6.9 * t / (rt * k)) * g for f, k, g in ((7000, .45, .6), (2600, .8, 1.), (900, 1., 1.5))) for _ in (0, 1)], 1); ir[:int(.012 * SR)] = 0; ir /= np.sqrt((ir ** 2).sum(0))
        m = self.n + n; w = np.stack([np.fft.irfft(np.fft.rfft(high(self.wet[:, c], 180), m) * np.fft.rfft(ir[:, c], m), m)[:self.n] for c in (0, 1)], 1)
        x = self.dry + w; x = np.stack([low(x[:, c], warm) for c in (0, 1)], 1); k = 10 ** (loud / 20) / np.sqrt(np.mean(x[:int(self.n * .6)] ** 2)); x = np.tanh(x * k * 1.15) / 1.15
        e = int(.35 * SR); x[-e:] *= np.cos(np.linspace(0, math.pi / 2, e))[:, None] ** 2; p = np.abs(x).max(); return x * min(1, .82 / p)

def piano(n, sec, vel=.7):   # an electric piano: a round tone, and the small bright tine at the beginning of it
    f = hz(n); t = np.arange(int(sec * SR)) / SR; tau = 2.4 * (220 / f) ** .45; out = 0
    for d in (-.0009, .0011): p = 2 * math.pi * f * (1 + d) * t; out = out + np.sin(p + (.35 + 1.25 * vel) * np.exp(-t / (.55 * tau)) * np.sin(p)) * .5
    out = out * np.exp(-t / tau); p = 2 * math.pi * f * t; out += .13 * vel * np.sin(p * 1.0 + .9 * np.exp(-t / .06) * np.sin(14 * p if f * 14 < 15000 else 7 * p)) * np.exp(-t / .22)
    a = int(.004 * SR); out[:a] *= np.linspace(0, 1, a); r = int(.12 * SR); out[-r:] *= np.linspace(1, 0, r); return np.tanh(out * 1.3) / 1.3
def box(n, sec=2.6, vel=.7):   # a music box: a steel tooth, with the high tones that such a tooth has
    f = hz(n); t = np.arange(int(sec * SR)) / SR; out = np.sin(2 * math.pi * f * t) * np.exp(-t / (1.05 * (700 / f) ** .5)) + .16 * np.sin(2 * math.pi * 2.003 * f * t) * np.exp(-t / .4)
    for k, g, d in ((6.27, .2, .09), (17.5, .05, .02)):
        if f * k < 16000: out += g * vel * np.sin(2 * math.pi * f * k * t) * np.exp(-t / d)
    click = high(R.standard_normal(int(.006 * SR)), 2500) * np.linspace(1, 0, int(.006 * SR)); out[:len(click)] += .05 * vel * click; a = int(.0015 * SR); out[:a] *= np.linspace(0, 1, a); return out
def bell(n, sec=1.8, vel=.6):
    f = hz(n); t = np.arange(int(sec * SR)) / SR; p = 2 * math.pi * f * t; out = np.sin(p + 1.1 * vel * np.exp(-t / .3) * np.sin(3.5 * p)) * np.exp(-t / .55) + .25 * np.sin(2 * p) * np.exp(-t / .2); a = int(.003 * SR); out[:a] *= np.linspace(0, 1, a); return out
def deep(n, sec, v=.8):   # a low tone under the chord, with a little of its octave so that a small speaker plays it, too
    f = hz(n); t = np.arange(int(sec * SR)) / SR; out = np.sin(2 * math.pi * f * t) + .22 * np.sin(4 * math.pi * f * t) + .08 * np.sin(6 * math.pi * f * t); a = int(.02 * SR); out *= np.exp(-t / (sec * .5)); out[:a] *= np.linspace(0, 1, a); r = int(.15 * SR); out[-r:] *= np.linspace(1, 0, r); return out * v
def pad(notes, sec, rise=1.1):   # strings far away: many slightly different tones that come slowly
    t = np.arange(int(sec * SR)) / SR; st = np.zeros((len(t), 2)); env = np.minimum(1, t / rise) ** 1.5 * np.minimum(1, (sec - t) / (sec * .45))
    for n in notes:
        f = hz(n)
        for c in (0, 1):
            for d in R.uniform(-.0035, .0035, 4): st[:, c] += sum(np.sin(2 * math.pi * f * (1 + d) * k * t + R.uniform(0, 6.28)) / k ** 1.7 for k in (1, 2, 3, 4)) * .25
    return np.stack([low(st[:, c], 1500) for c in (0, 1)], 1) * env[:, None] / len(notes)
def chord(m, at, notes, sec, v=.5, vel=.6, roll=.018, room=.3):
    for k, n in enumerate(notes): m.add(piano(n, sec, vel), at + k * roll, v / len(notes) ** .5, (k / max(1, len(notes) - 1) - .5) * .7, room)

def won():   # an evening that you win: 3 chords that come home, and a bell that runs up over the last one
    m = Mix(4.3); m.add(deep('Db2', .7), 0, .32, 0, 0); chord(m, 0, ['Ab3', 'C4', 'Eb4', 'F4'], .75, .62, .6); m.add(deep('Eb2', .7), .46, .32, 0, 0); chord(m, .46, ['Ab3', 'Bb3', 'Db4', 'F4', 'G4'], .75, .64, .65)
    m.add(deep('Ab1', 2.6), .98, .42, 0, 0); chord(m, .98, ['Eb3', 'G3', 'C4', 'Eb4', 'Bb4'], 3.1, .8, .75, .026)
    for k, (n, v) in enumerate((('Eb5', .11), ('G5', .12), ('Bb5', .13), ('C6', .1), ('Eb6', .15))): m.add(bell(n, 1.9, .5), 1.2 + k * .105, v, -.5 + k * .25, .55)
    return m.out(1.7, -19.5)
def over():   # it is over, and it was not yours: two soft chords, and good night
    m = Mix(3.3); m.add(deep('F1', 1.0), 0, .34, 0, 0); chord(m, 0, ['Ab3', 'C4', 'Eb4', 'G4'], 1.1, .55, .4, .03); m.add(deep('Db2', 2.2), .82, .34, 0, 0); chord(m, .82, ['F3', 'Ab3', 'C4', 'Eb4'], 2.4, .6, .38, .04); return m.out(1.5, -23)
def card():   # a card of the torn deck: an old music box in a dark room. It ends on a question
    m = Mix(6.2); m.add(pad(['F3', 'Ab3', 'C4', 'G4'], 3.4, 1.0), 0, .34, 0, .5); m.add(pad(['Db3', 'Ab3', 'C4', 'F4', 'G4'], 3.6, .9), 2.5, .4, 0, .5); m.add(deep('F1', 2.4), 0, .3, 0, 0); m.add(deep('Db2', 3.2), 2.62, .32, 0, 0)
    x = np.zeros(int(6 * SR))
    for at, n, v in ((.18, 'F5', .8), (.62, 'C6', .9), (1.06, 'Ab5', .75), (1.5, 'G5', .8), (1.94, 'Eb5', .7), (2.62, 'F5', .85), (3.06, 'C6', .8), (3.6, 'G5', .65)): y = box(n, 2.6, v); i = int((at + R.uniform(-.012, .012)) * SR); e = min(len(x), i + len(y)); x[i:e] += y[:e - i] * v
    # it is old: the drum turns a little unevenly
    t = np.arange(len(x)) / SR; x = np.interp(t + .00075 * np.sin(2 * math.pi * .9 * t) + .0002 * np.sin(2 * math.pi * 5.1 * t), t, x); m.add(x, 0, .3, -.12, .5); return m.out(2.1, -20.5, 9000)
def learned():   # a lesson is passed: one chord, opened from below
    m = Mix(2.7); m.add(deep('Ab1', 1.8), 0, .24, 0, 0)
    for k, n in enumerate(['Ab3', 'C4', 'Eb4', 'G4', 'Bb4']): m.add(piano(n, 2.3 - k * .1, .5), k * .085, .3, -.4 + k * .2, .35)
    m.add(bell('Eb6', 1.4, .4), .5, .07, .3, .6); return m.out(1.4, -21.5)
def goal():   # something small that worked: two tones of a bell
    m = Mix(1.35); m.add(bell('Bb5', 1.2, .4), 0, .3, -.15, .4); m.add(bell('Eb6', 1.2, .45), .11, .34, .2, .4); return m.out(1.0, -25)

def main():
    out = sys.argv[1] if len(sys.argv) > 1 else ''; at, parts = {}, []; here = .2; click = np.zeros((int(.2 * SR), 2)); click[:44] = .9; parts.append(click)   # a click at the front says where the times count from, as in sounds.js
    for f in (won, over, card, learned, goal):
        x = f(); at[f.__name__] = [round(here, 4), round(len(x) / SR, 4)]; parts += [x, np.zeros((int(.08 * SR), 2))]; here += len(x) / SR + int(.08 * SR) / SR
        if out: wav(os.path.join(out, f.__name__ + '.wav'), x)
        print(f.__name__, round(len(x) / SR, 2), 's, peak', round(20 * math.log10(np.abs(x).max()), 1), 'dB, on average', round(10 * math.log10(np.mean(x ** 2)), 1), 'dB')
    with tempfile.TemporaryDirectory() as d:
        wav(d + '/all.wav', np.concatenate(parts)); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', d + '/all.wav', '-c:a', 'libmp3lame', '-b:a', '64k', '-joint_stereo', '1', '-map_metadata', '-1', d + '/all.mp3'], check=True); data = open(d + '/all.mp3', 'rb').read()
    p = os.path.join(ROOT, 'site/js/stings.js')
    with open(p, 'w') as f: f.write('// Made by tools/stings.py, which plays every tone of it: a short piece of music for a big moment. For each where it begins, counted from the click at the front, and how long it is, in seconds.\nwindow.Stings = { at: ' + json.dumps(at, separators=(',', ':')) + ',\n  mp3: "' + base64.b64encode(data).decode() + '" };\n')
    print(round(here, 1), 'seconds,', len(data) // 1000, 'KB,', os.path.getsize(p) // 1000, 'KB as a script')
def wav(p, x):
    with wave.open(p, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes())
if __name__ == '__main__': main()
