"""Reads aloud what Sol and the people at the tables say. Kokoro-82M (Apache License 2.0) speaks, in the version of the model that also tells how long each sound lasts. The model is not in this repository.

  node voices/lines.js > sol.json          (or: node voices/people.js > people.json. The list of the tapes gets the same name)
  python3 -I voices/make.py sol.json <folder with model.onnx, tokenizer.json and the voices> [out=voices/data] [voice=am_michael:.65,af_heart:.35] [speed=.78] [low=0] [rate=40] [only=<regular expression>] [jobs=4] [cache=<folder>] [keep=voices/data] [again=<regular expression>]

With keep every sentence that can be heard already stays where it is, and the new ones go on one tape more. again names those that have to be read once more, by their ids. Without it all tapes are put together again.
A line can bring its own voice and speed. Every sentence is spoken by itself and put together with a breath between them, because a long text in one go gets faster and flatter. Writes one .mp3 for every tape (lines.js), in frames of the same
length that can be cut anywhere, and the list: { frame: bytes, step: seconds, tapes: [names], lines: { mark or key: [tape, first frame, how many frames, how high it is played if the line says so] } }. A sentence that is in the cache already is not spoken again.
Needs onnxruntime, numpy, misaki 0.7.4 with spacy, num2words, regex and en_core_web_sm, phonemizer, espeakng_loader, and ffmpeg."""
import hashlib, json, os, re, shutil, subprocess, sys
import numpy as np
arg = dict(a.split('=', 1) for a in sys.argv[3:]); SR = 24000; RATE = int(arg.get('rate', 40)); FRAME = 72 * RATE * 1000 // SR; SAMPLES = 576      # one frame of an .mp3 with 24,000 samples a second
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = arg.get('out', HERE + '/data'); VOICE = arg.get('voice', 'am_michael:.65,af_heart:.35'); SPEED = float(arg.get('speed', .78)); LOW = float(arg.get('low', 0)); CACHE = arg.get('cache', '/tmp/voices')

# ---------- from letters to sounds ----------
# what the rules would get wrong. A word can bring its own sounds along: [Ilse](/ˈɪlzə/)
WORDS = [(r'\bMr\.', 'Mister'), (r'\bMrs\.', '[Mrs](/mˈɪsɪz/)'), (r'(\d),(\d{3})\b', r'\1\2'), (r'[“”"]', ''), (r'’', "'"), (r'\s+', ' '),
         (r'\bIlse\b', '[Ilse](/ˈɪlzə/)'), (r'\bEmil\b', '[Emil](/ˈɛmil/)'), (r'\bTeo\b', '[Teo](/tˈAO/)'), (r'\bShh\b', '[Shh](/ʃːː/)'), (r'\b[Pp]s+t\b', '[Psst](/psːt/)'), (r'\b[Pp]ff\b', '[Pff](/pfː/)'), (r'\btss\b', '[tss](/tsː/)'), (r'\bMhm\b', '[Mhm](/əmhˈəm/)'), (r'\b[Hh]m\b', '[Hm](/hˈəm/)'), (r'\bAaah\b', '[Aaah](/ˈɑːː/)'), (r'\bMiramar\b', '[Miramar](/mˌɪɹəmˈɑɹ/)'), (r'(?i)\b(took|take|takes|taking) a bow\b', r'\1 a [bow](/bˈW/)')]
rules = {}
def phonemes(text, voice=''):
    """The sounds of one sentence, in the letters that this voice has learned, by the rules it has learned them with (misaki, Apache License 2.0). A voice from Britain speaks like people there"""
    b = voice.startswith('b')
    if b not in rules:
        import warnings; warnings.filterwarnings('ignore'); import espeakng_loader; from phonemizer.backend.espeak.wrapper import EspeakWrapper
        EspeakWrapper.set_library(espeakng_loader.get_library_path()); EspeakWrapper.set_data_path(espeakng_loader.get_data_path()); from misaki import en, espeak
        rules[b] = en.G2P(trf=False, british=b, fallback=espeak.EspeakFallback(british=b))
    return rules[b](text)[0].replace('ɾ', 'T').replace('ʔ', 't').replace('❓', '').strip()

def parts(text):
    """The sentences of a text, short ones joined with their neighbour. Gives back [(sentence, the breath after it in seconds)]"""
    text = re.sub(r"\b[A-Z]{2,}\b", lambda m: m[0].lower(), text)      # what somebody shouts stands in capitals, and the rules would spell half of it letter by letter
    for a, b in WORDS: text = re.sub(a, b, text)
    L = [s.strip() for s in re.findall(r'[^.!?]+[.!?]+|[^.!?]+$', text) if s.strip()]; out = []
    for s in L:
        if out and len(out[-1]) + len(s) < 110 and (len(out[-1]) < 34 or len(s) < 26): out[-1] += ' ' + s
        else: out.append(s)
    return [(s, .5 if s[-1] == '?' else .4) for s in out]

# ---------- from sounds to a voice ----------
net = None; styles = {}
def say(sentence, folder, voice, speed):
    """One sentence as numbers, without silence at its ends"""
    global net
    if net is None:
        import onnxruntime as ort
        o = ort.SessionOptions(); o.intra_op_num_threads = 1; o.inter_op_num_threads = 1; book = json.load(open(folder + '/tokenizer.json', encoding='utf-8'))['model']['vocab']; s = ort.InferenceSession(folder + '/model.onnx', o, providers=['CPUExecutionProvider']); net = (s, s.get_inputs()[0].name, book)
    if voice not in styles:
        mix = [(n, float(w or 1)) for n, _, w in (x.partition(':') for x in voice.split(','))]; styles[voice] = sum(np.fromfile(f'{folder}/{n}.bin', np.float32).reshape(-1, 1, 256) * w for n, w in mix) / sum(w for _, w in mix)
    s, first, book = net; style = styles[voice]; p = phonemes(sentence, voice); lost = {c for c in p if c not in book}
    if lost: print('  unknown sounds', lost, 'in', sentence)
    ids = [0, *(book[c] for c in p if c in book), 0]; wav = np.asarray(s.run(None, {first: np.array([ids], np.int64), 'style': style[min(len(ids) - 2, len(style) - 1)].astype(np.float32), 'speed': np.array([speed * 2 ** (LOW / 12)], np.float32)})[0], np.float32).reshape(-1)
    if LOW: wav = np.interp(np.arange(int(len(wav) * 2 ** (LOW / 12))) / 2 ** (LOW / 12), np.arange(len(wav)), wav).astype(np.float32)      # a little deeper: spoken faster, played slower
    env = np.convolve(np.abs(wav), np.ones(480) / 480, 'same'); loud = np.nonzero(env > .02 * env.max())[0]; a = max(0, loud[0] - int(.02 * SR)); b = min(len(wav), loud[-1] + int(.12 * SR)); w = wav[a:b].copy()
    n = int(.008 * SR); w[:n] *= np.linspace(0, 1, n); n = int(.06 * SR); w[-n:] *= np.linspace(1, 0, n); return w

def name(text, voice=VOICE, speed=SPEED):
    """Where a text lies in the cache: under its sounds, the voice and the speed. So a change of WORDS or SOUNDS is only heard where it changes something"""
    return f'{CACHE}/{hashlib.sha256(json.dumps([[(phonemes(s, voice), rest) for s, rest in parts(text)], voice, speed, LOW]).encode()).hexdigest()[:24]}.npy'

def one(job):
    """A whole text"""
    text, folder, voice, speed = job; f = name(text, voice, speed)
    if os.path.exists(f): return f
    out = []
    for s, rest in parts(text): out += [say(s, folder, voice, speed), np.zeros(int(rest * SR), np.float32)]
    w = np.concatenate(out[:-1]); voiced = np.abs(w) > .05 * np.abs(w).max(); w = w * (.11 / np.sqrt((w[voiced] ** 2).mean())); w = np.where(np.abs(w) > .7, np.sign(w) * (.7 + .22 * np.tanh((np.abs(w) - .7) / .22)), w).astype(np.float32)
    np.save(f + '.new.npy', w); os.replace(f + '.new.npy', f); return f

def main():
    from multiprocessing import Pool
    L = json.load(open(sys.argv[1], encoding='utf-8')); more, L = (L['more'], L['lines']) if isinstance(L, dict) else ({}, L); lines = [x for x in L if re.search(arg.get('only', '.'), x['id'])]; folder = os.path.abspath(sys.argv[2]); os.makedirs(CACHE, exist_ok=True); os.makedirs(OUT, exist_ok=True)
    book = {**more, 'frame': FRAME, 'step': SAMPLES / SR, 'tapes': [], 'lines': {}}; total = 0
    if 'keep' in arg:
        # what can be heard already stays where it is, and all that is new goes on one tape more. So a Mac that has the others only fetches that one
        old = json.load(open(f"{arg['keep']}/{os.path.basename(sys.argv[1])}", encoding='utf-8')); assert old['frame'] == FRAME; new = []; now, was = more.get('who', {}), old.get('who', {}); book['tapes'] = old['tapes'][:]
        for x in lines:
            key = x.get('key') or x['mark']; l = old['lines'].get(key); i = x['id'].split(' ')[0]
            if l and not ('again' in arg and re.search(arg['again'], x['id'])) and (i not in now or now[i][0] == was.get(i, now[i])[0]): book['lines'][key] = l[:3] + ([x['rate']] if 'rate' in x else [])
            else: new.append({**x, 'tape': f"more{1 + sum(t.startswith('more') for t in old['tapes'])}"})
        print(len(lines) - len(new), 'stay where they are,', len(new), 'are new'); lines = new
        for t in old['tapes']:
            if os.path.abspath(OUT) != os.path.abspath(arg['keep']): shutil.copy(f"{arg['keep']}/{t}.mp3", OUT)
    with Pool(int(arg.get('jobs', 4))) as pool: files = pool.map(one, [(x['text'], folder, x.get('voice', VOICE), x.get('speed', SPEED)) for x in lines], chunksize=4)
    tapes = sorted({x['tape'] for x in lines}); first = len(book['tapes']); book['tapes'] += tapes
    for k, t in enumerate(tapes, first):
        tape = []; at = 0; quiet = np.zeros(SAMPLES * 8, np.float32)      # a gap between two texts, and room for what an .mp3 puts in front
        for x, f in zip(lines, files):
            if x['tape'] != t: continue
            w = np.load(f); n = -(-(len(w) + 2400) // SAMPLES); w = np.concatenate([w, np.zeros(n * SAMPLES - len(w), np.float32)]); book['lines'][x.get('key') or x['mark']] = [k, at + 7, n + 3] + ([x['rate']] if 'rate' in x else []); tape += [quiet, w]; at += 8 + n; total += len(w) / SR
        raw = np.concatenate([*tape, quiet]); path = f'{OUT}/{t}.mp3'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', f'{RATE}k', '-reservoir', '0', '-write_xing', '0', '-id3v2_version', '0', '-map_metadata', '-1', path], input=raw.astype(np.float32).tobytes(), check=True)
        size = os.path.getsize(path); assert size % FRAME == 0, (t, size, FRAME); print(f'{t:8} {len(raw) / SR / 60:5.1f} minutes {size / 1e6:5.2f} MB')
    with open(OUT + '/' + os.path.basename(sys.argv[1]), 'w', encoding='utf-8') as f: json.dump(book, f, separators=(',', ':'), ensure_ascii=False)
    print(len(lines), 'texts,', round(total / 60, 1), 'minutes')
if __name__ == '__main__': main()
