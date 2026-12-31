#!/usr/bin/env python3
"""Makes site/js/sounds.js: the short sounds of cards and chips for all tables, in one small file inside a script. A script, because an older Mac app may not fetch
anything else (mac/README.md).

  python3 tools/sounds.py          needs ffmpeg and NumPy. Only when a sound changes: the finished file is in the repository

They come from the back room, backroom/page/data/sounds.wav, where backroom/make/art/sounds.py has put them together: cards and chips by Kenney (CC0), the rest made by a
script. A decoder may add a few thousandths of a second at the front, and every one another number of them. So the file begins with a click, and the page counts from there."""
import base64, json, os, subprocess, tempfile, wave
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); DATA = os.path.join(ROOT, 'backroom/page/data')
TAKE = ['deal', 'land', 'flip', 'chip', 'chips', 'hit', 'handle', 'knock', 'heart']; GAP = .07; CLICK = .05   # seconds between two sounds; where the click is

with wave.open(DATA + '/sounds.wav') as w: rate = w.getframerate(); sound = np.frombuffer(w.readframes(w.getnframes()), dtype='<i2').astype(float) / 32768
with open(DATA + '/sounds.json') as f: info = json.load(f)
tape = [np.zeros(int(.25 * rate))]; tape[0][int(CLICK * rate):int(CLICK * rate) + 24] = .9; at = len(tape[0]); out = {}
for name in TAKE:
    out[name] = []
    for start, long in info[name]:
        x = sound[int(round(start * rate)):int(round((start + long) * rate))].copy(); loud = np.abs(x)
        # it has to be heard when the card lands, so what is quiet at its beginning goes
        x = x[max(0, int(np.argmax(loud > .35 * loud.max())) - int(.012 * rate)):]; k = int(.004 * rate); x[:k] *= np.linspace(0, 1, k); long = len(x) / rate; out[name].append([round(at / rate - CLICK, 4), round(long, 4)]); gap = np.zeros(int(GAP * rate)); tape += [x, gap]; at += len(x) + len(gap)
with tempfile.TemporaryDirectory() as t:
    with wave.open(t + '/a.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate); w.writeframes((np.concatenate(tape) * 32767).astype('<i2').tobytes())
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', t + '/a.wav', '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '80k', '-map_metadata', '-1', t + '/a.mp3'], check=True)
    with open(t + '/a.mp3', 'rb') as f: data = f.read()
with open(os.path.join(ROOT, 'site/js/sounds.js'), 'w') as f:
    f.write('// Made by tools/sounds.py: the sounds of cards and chips. Cards and chips by Kenney (CC0), knuckles and heartbeat made by a script. For each kind where its sounds begin, counted\n// from the click at the front, and how long they are, in seconds.\n')
    f.write(f'window.Sounds = {{ at: {json.dumps(out, separators=(",", ":"))}, mp3: "{base64.b64encode(data).decode()}" }};\n')
print(round(at / rate, 1), 'seconds', len(data) // 1000, 'KB,', os.path.getsize(os.path.join(ROOT, 'site/js/sounds.js')) // 1000, 'KB as a script')
