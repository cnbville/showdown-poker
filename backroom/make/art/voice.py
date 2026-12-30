"""Vera's voice: every line of lines.js as a sound, and what her mouth does meanwhile. Kokoro-82M (Apache licence) speaks; the version of the model that also tells how long each sound lasts.
  python -I voice.py model.onnx voice.bin [speed] [folder] [only these lines, a regular expression] [half tones lower]
Writes data/voice.mp3 with all lines one after the other, and data/voice.json: { name: { a: where it begins, d: seconds, v: [[time, shape], ...] } }. The shapes are those of voice.js."""
import json, os, re, subprocess, sys
import numpy as np
MODEL, VOICE = sys.argv[1:3]; SPEED = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0; OUT = sys.argv[4] if len(sys.argv) > 4 else '/tmp/s2/view/data'; ONLY = sys.argv[5] if len(sys.argv) > 5 else '.'; LOW = float(sys.argv[6]) if len(sys.argv) > 6 else 0
SR = 24000; HERE = '/tmp/s2/view/lines.js'
# how a line is said, where the letters alone would come out wrong
SAY = {}
def lines():
    s = open(HERE, encoding='utf-8').read(); return [(a, b or c) for a, b, c in re.findall(r"""\['(\w+)', (?:'((?:[^'\\]|\\.)*)'|"([^"]*)")""", s)]
def phonemes(text):
    import espeakng_loader; from phonemizer.backend.espeak.wrapper import EspeakWrapper; from phonemizer import phonemize
    EspeakWrapper.set_library(espeakng_loader.get_library_path()); EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
    # the pauses stay: the text is cut at its marks and put together again
    out = ''
    for part in re.findall(r"[^.,!?;:]+|[.,!?;:]+", text):
        if re.match(r'[.,!?;:]', part): out = out.rstrip() + part[0] + ' '; continue
        if part.strip(): out += phonemize(part.strip(), 'en-us', 'espeak', strip=True, preserve_punctuation=False, with_stress=True, language_switch='remove-flags')
    p = out.strip().replace('ʲ', 'j').replace('r', 'ɹ').replace('x', 'k').replace('ɬ', 'l').replace('ɚ', 'əɹ').replace('ɐ', 'ə')
    # the letters that this voice learned for double sounds
    for a, b in (('eɪ', 'A'), ('aɪ', 'I'), ('aʊ', 'W'), ('oʊ', 'O'), ('əʊ', 'O'), ('ɔɪ', 'Y'), ('tʃ', 'ʧ'), ('dʒ', 'ʤ'), ('ɜːɹ', 'ɜɹ'), ('ɜː', 'ɜɹ'), ('ː', '')): p = p.replace(a, b)
    p = re.sub('əl(?![ˈˌɑaæʌəɛeiɪɔoʊuAIOWY])', 'ᵊl', p).replace('ɹɹ', 'ɹ').replace('bˈO.', 'bˈW.')      # table has a short l, polite does not. To take a bow rhymes with now
    p = p.replace('ˌAʧˈɛm', 'hˈəm')      # Hm. is a sound, not two letters
    # small words that were joined to the next one
    for a, b in (('ɔnðə', 'ɔn ðə'), ('ʌvðə', 'ʌv ðə'), ('ɪnðə', 'ɪn ðə'), ('fəɹə', 'fəɹ ə'), ('ðˈætwˌʌn', 'ðˈæt wˌʌn'), ('ðˈɪswˌʌn', 'ðˈɪs wˌʌn'), ('wʌzə', 'wʌz ə'), ('təbi', 'tə bi')): p = p.replace(a, b)
    return p
MOUTH = {**dict.fromkeys('ɑaæʌəɐᵊᵻɜ', 'A'), 'A': 'E', 'I': 'A', 'W': 'O', 'O': 'O', 'Y': 'O', **dict.fromkeys('ɛe', 'E'), **dict.fromkeys('iɪj', 'I'), **dict.fromkeys('ɔo', 'O'), **dict.fromkeys('uʊw', 'U'), **dict.fromkeys('mbp', 'M'), **dict.fromkeys('fv', 'F'), **dict.fromkeys('sz', 'S'), **dict.fromkeys('ʃʒʧʤɹ', 'R'), **dict.fromkeys('tdnlkɡgŋhθðɾʔ', 'T'), **dict.fromkeys(' .,!?;:—…', '_')}
def main():
    todo = [x for x in lines() if re.search(ONLY, x[0])]; print(len(todo), 'lines')
    if MODEL == '-':
        for name, text in todo: print(name.ljust(9), text, '|', phonemes(SAY.get(name, text)))
        return
    import onnxruntime as ort, soundfile as sf
    vocab = json.load(open(os.path.join(os.path.dirname(os.path.abspath(VOICE)), 'config.json'), encoding='utf-8')).get('vocab') or json.load(open(os.path.join(os.path.dirname(os.path.abspath(VOICE)), 'tokenizer.json'), encoding='utf-8'))['model']['vocab']
    style = np.fromfile(VOICE, np.float32).reshape(-1, 1, 256); so = ort.SessionOptions(); so.intra_op_num_threads = 4; net = ort.InferenceSession(MODEL, so, providers=['CPUExecutionProvider']); names = [i.name for i in net.get_inputs()]; outs = [o.name for o in net.get_outputs()]; print(names, outs)
    os.makedirs(OUT, exist_ok=True); path = OUT + '/voice.json'; book = {}; tape = [np.zeros(int(.2 * SR), np.float32)]; now = len(tape[0])
    for name, text in todo:
        p = phonemes(SAY.get(name, text)); lost = {c for c in p if c not in vocab}
        if lost: print('  unknown sounds in', name, lost)
        p = ''.join(c for c in p if c in vocab); ids = [0, *(vocab[c] for c in p), 0]; r = net.run(None, {names[0]: np.array([ids], np.int64), 'style': style[min(len(ids) - 2, len(style) - 1)], 'speed': np.array([SPEED * 2 ** (LOW / 12)], np.float32)})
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
        d = len(w) / SR; v = [x for x in v if x[0] < d]; v.append([round(max(v[-1][0] + .05, d - .12), 3), '_']); book[name] = {'a': round(now / SR, 4), 'd': round(d, 3), 'v': v}; gap = np.zeros(int(.25 * SR), np.float32); tape += [w, gap]; now += len(w) + len(gap)
        print(name.ljust(9), f'{d:.2f} s, peak {np.abs(w).max():.2f}', ''.join(x[1] for x in v))
    sf.write('/tmp/s2/cache/voice.wav', np.concatenate(tape), SR); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/s2/cache/voice.wav', '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '64k', OUT + '/voice.mp3'], check=True)
    json.dump(book, open(path, 'w'), separators=(',', ':')); print(round(sum(x['d'] for x in book.values()), 1), 'seconds in all')
if __name__ == '__main__': main()
