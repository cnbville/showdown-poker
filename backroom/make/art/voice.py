"""Vera's voice: every line of lines.js as a sound, and what her mouth does meanwhile. Kokoro-82M (Apache licence) speaks; the version of the model that also tells how long each sound lasts.
  python -I voice.py model.onnx af_bella.bin:.6,af_sarah.bin:.4 .9
  python -I voice.py model.onnx voices speed [folder] [only these lines, a regular expression] [half tones lower]
The sounds of the words come from voices/make.py, which knows the rules that this voice has learned to speak with. The voice can be mixed from several. What has been spoken once is kept in CACHE, so after a change
only the new lines take time: 470 lines need about 10 minutes on 4 cores.
Writes data/voice.mp3 with all lines one after the other, in frames of the same length that can be cut anywhere, and data/voice.json: { frame: bytes, step: seconds, lines: { name: { a: first frame, n: how many,
d: seconds, v: [[time, shape], ...] } } }. The shapes are those of voice.js."""
import hashlib, importlib.util, json, os, re, subprocess, sys
import numpy as np
MODEL, VOICE = sys.argv[1:3]; SPEED = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0; ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../..')); OUT = sys.argv[4] if len(sys.argv) > 4 else ROOT + '/backroom/page/data'; ONLY = sys.argv[5] if len(sys.argv) > 5 else '.'; LOW = float(sys.argv[6]) if len(sys.argv) > 6 else 0
SR = 24000; RATE = 48; FRAME = 72 * RATE * 1000 // SR; SAMPLES = 576; CACHE = os.environ.get('CACHE', '/tmp/vera-voice'); LEAD = (SAMPLES + 1105) / SR      # one frame of silence in front, and what every .mp3 is late by
HERE = ROOT + '/backroom/page/lines.js'
spec = importlib.util.spec_from_file_location('make', ROOT + '/voices/make.py'); argv, sys.argv = sys.argv, ['make.py', '-', '-']; make = importlib.util.module_from_spec(spec); spec.loader.exec_module(make); sys.argv = argv
def phonemes(text):
    for a, b in make.WORDS: text = re.sub(a, b, text)
    return make.phonemes(text)
# how a line is said, where the letters alone would come out wrong
SAY = {}
def lines():
    s = open(HERE, encoding='utf-8').read(); return [(a, b or c) for a, b, c in re.findall(r"""\['(\w+)', (?:'((?:[^'\\]|\\.)*)'|"([^"]*)")""", s)]
MOUTH = {**dict.fromkeys('ɑaæʌəɐᵊᵻɜ', 'A'), 'A': 'E', 'I': 'A', 'W': 'O', 'O': 'O', 'Y': 'O', **dict.fromkeys('ɛe', 'E'), **dict.fromkeys('iɪj', 'I'), **dict.fromkeys('ɔo', 'O'), **dict.fromkeys('uʊw', 'U'), **dict.fromkeys('mbp', 'M'), **dict.fromkeys('fv', 'F'), **dict.fromkeys('sz', 'S'), **dict.fromkeys('ʃʒʧʤɹ', 'R'), **dict.fromkeys('tdnlkɡgŋhθðɾʔT', 'T'), **dict.fromkeys(' .,!?;:—…', '_')}
def tools():
    """The model and the voice, once in every process"""
    global NET, STYLE, VOCAB, NAMES
    import onnxruntime as ort
    VOCAB = json.load(open(os.path.join(os.path.dirname(os.path.abspath(MODEL)), 'tokenizer.json'), encoding='utf-8'))['model']['vocab']; mix = [(f, float(w or 1)) for f, _, w in (x.partition(':') for x in VOICE.split(','))]
    STYLE = sum(np.fromfile(f, np.float32).reshape(-1, 1, 256) * w for f, w in mix) / sum(w for _, w in mix); so = ort.SessionOptions(); so.intra_op_num_threads = 1; so.inter_op_num_threads = 1; NET = ort.InferenceSession(MODEL, so, providers=['CPUExecutionProvider']); NAMES = [i.name for i in NET.get_inputs()]
def one(job):
    """One line: its sound, and the shapes of her mouth from the beginning of that sound"""
    name, p = job; key = f"{CACHE}/{hashlib.sha256(json.dumps([p, [os.path.basename(x) for x in VOICE.split(',')], SPEED, LOW]).encode()).hexdigest()[:24]}.npz"
    if os.path.exists(key):
        with np.load(key) as z: return name, z['w'], json.loads(str(z['v']))
    if 'NET' not in globals(): tools()
    lost = {c for c in p if c not in VOCAB}
    if lost: print('  unknown sounds in', name, lost)
    p = ''.join(c for c in p if c in VOCAB); ids = [0, *(VOCAB[c] for c in p), 0]; r = NET.run(None, {NAMES[0]: np.array([ids], np.int64), 'style': STYLE[min(len(ids) - 2, len(STYLE) - 1)], 'speed': np.array([SPEED * 2 ** (LOW / 12)], np.float32)})
    wav = np.asarray(r[0], np.float32).reshape(-1)
    if LOW: wav = np.interp(np.arange(int(len(wav) * 2 ** (LOW / 12))) / 2 ** (LOW / 12), np.arange(len(wav)), wav).astype(np.float32)      # a little deeper: spoken faster, played slower
    dur = np.asarray(r[1], np.float64).reshape(-1); at = np.concatenate([[0], np.cumsum(dur)]) * len(wav) / dur.sum() / SR
    # cut the silence at both ends, soften the edges, bring every line to the same loudness
    env = np.convolve(np.abs(wav), np.ones(480) / 480, 'same'); loud = np.nonzero(env > .02 * env.max())[0]; a = max(0, loud[0] - int(.02 * SR)); b = min(len(wav), loud[-1] + int(.14 * SR)); w = wav[a:b].copy(); n = int(.008 * SR); w[:n] *= np.linspace(0, 1, n); n = int(.06 * SR); w[-n:] *= np.linspace(1, 0, n)
    voiced = np.abs(w) > .05 * np.abs(w).max(); w *= .11 / np.sqrt((w[voiced] ** 2).mean()); peak = np.abs(w).max(); w = np.tanh(w / .9) * .9 if peak > .9 else w
    v = []; last = None
    for i, c in enumerate(['_', *p, '_']):
        s = MOUTH.get(c)
        if s is None or s == last or (s == '_' and c == ' ' and dur[i] < 3): continue      # marks of stress and the gaps between words do not move the mouth
        t = at[i] - a / SR
        if v and t - v[-1][0] < .045: v[-1] = [v[-1][0], s] if s in 'MF' or v[-1][1] in 'T_' else v[-1]; last = v[-1][1]; continue
        v.append([round(max(0, t), 3), s]); last = s
    d = len(w) / SR; v = [x for x in v if x[0] < d]; v.append([round(max(v[-1][0] + .05, d - .12), 3), '_']); w = w.astype(np.float32); np.savez(key + '.new.npz', w=w, v=json.dumps(v)); os.replace(key + '.new.npz', key); return name, w, v
def main():
    from multiprocessing import Pool
    todo = [x for x in lines() if re.search(ONLY, x[0])]; jobs = [(name, phonemes(SAY.get(name, text))) for name, text in todo]; print(len(todo), 'lines')
    if MODEL == '-':
        for (name, text), (_, p) in zip(todo, jobs): print(name.ljust(9), text, '|', p)
        return
    os.makedirs(CACHE, exist_ok=True); os.makedirs(OUT, exist_ok=True); book = {}; quiet = np.zeros(SAMPLES * 8, np.float32); tape = []; at = 0; total = 0
    with Pool(int(os.environ.get('JOBS', 4))) as pool: done = pool.map(one, jobs, chunksize=3)
    for name, w, v in done:
        n = -(-(len(w) + 2400) // SAMPLES); book[name] = {'a': at + 7, 'n': n + 3, 'd': round(len(w) / SR + LEAD, 3), 'v': [[round(t + LEAD, 2), s] for t, s in v]}; tape += [quiet, w, np.zeros(n * SAMPLES - len(w), np.float32)]; at += 8 + n; total += len(w) / SR
    path = OUT + '/voice.mp3'; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', f'{RATE}k', '-reservoir', '0', '-write_xing', '0', '-id3v2_version', '0', '-map_metadata', '-1', path], input=np.concatenate([*tape, quiet]).astype(np.float32).tobytes(), check=True)
    size = os.path.getsize(path); assert size % FRAME == 0, (size, FRAME)
    with open(OUT + '/voice.json', 'w') as f: json.dump({'frame': FRAME, 'step': SAMPLES / SR, 'lines': book}, f, separators=(',', ':'))
    print(f'{total / 60:.1f} minutes, {size / 1e6:.1f} MB')
if __name__ == '__main__': main()
