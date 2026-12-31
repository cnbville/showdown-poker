"""Does the voice say what is written? A speech recognizer (Whisper by OpenAI, MIT) listens to every sentence on the tapes and writes down what it hears. Shows the sentences where the two differ most, and the words that it often hears in another way.

  node voices/lines.js > sol.json          (or: node voices/people.js > people.json)
  python3 -I voices/hear.py sol.json <folder of the model whisper-base.en> [tapes=voices/data] [show=25] [part=1/2]

Needs torch, transformers and ffmpeg. The recognizer makes mistakes of its own, mostly with names, so a difference is only a reason to look."""
import collections, difflib, json, os, re, subprocess, sys
import numpy as np
arg = dict(a.split('=', 1) for a in sys.argv[3:]); TAPES = arg.get('tapes', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'data')); k, n = map(int, arg.get('part', '1/1').split('/'))
ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(); TENS = 'x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
def number(x):
    if x < 20: return ONES[x]
    if x < 100: return TENS[x // 10] + (' ' + ONES[x % 10] if x % 10 else '')
    if x < 1000: return ONES[x // 100] + ' hundred' + (' ' + number(x % 100) if x % 100 else '')
    return number(x // 1000) + ' thousand' + (' ' + number(x % 1000) if x % 1000 else '')
def words(t):
    t = re.sub(r'(\d),(\d{3})', r'\1\2', t.lower().replace('’', "'")).replace('mr.', 'mister').replace('okay', 'ok').replace('-', ' '); t = re.sub(r'\d+(st|nd|rd|th)\b', lambda m: m[0][:-2], t); t = re.sub(r'\d+', lambda m: ' ' + number(int(m[0])) + ' ' if len(m[0]) < 7 else m[0], t); return re.findall(r"[a-z']+", t)
def main():
    import torch; from transformers import WhisperForConditionalGeneration, WhisperProcessor
    torch.set_num_threads(int(arg.get('threads', 2))); book = json.load(open(TAPES + '/' + os.path.basename(sys.argv[1]), encoding='utf-8')); L = json.load(open(sys.argv[1], encoding='utf-8')); L = [x for x in (L['lines'] if isinstance(L, dict) else L) if (x.get('key') or x['mark']) in book['lines']][k - 1::n]; tape = {}; clips = []
    for x in L:
        t, a, m = book['lines'][x.get('key') or x['mark']][:3]; name = book['tapes'][t]
        if name not in tape: tape[name] = open(f'{TAPES}/{name}.mp3', 'rb').read()
        piece = tape[name][a * book['frame']:(a + m) * book['frame']]; clips.append(np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'mp3', '-i', '-', '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], input=piece, capture_output=True, check=True).stdout, np.float32))
    p = WhisperProcessor.from_pretrained(sys.argv[2]); net = WhisperForConditionalGeneration.from_pretrained(sys.argv[2]).eval(); heard = [''] * len(L); order = sorted(range(len(L)), key=lambda i: len(clips[i]))
    with torch.inference_mode():
        for i in range(0, len(order), 8):
            part = order[i:i + 8]; pieces = [(j, c) for j in part for c in ([clips[j]] if len(clips[j]) < 29 * 16000 else np.array_split(clips[j], 2))]; f = p([c for _, c in pieces], sampling_rate=16000, return_tensors='pt').input_features
            for (j, _), t in zip(pieces, p.batch_decode(net.generate(f, max_new_tokens=220), skip_special_tokens=True)): heard[j] += ' ' + t.strip()
    rows, wrong, all_ = [], collections.Counter(), 0
    for x, h, c in zip(L, heard, clips):
        a, b = words(x['text']), words(h); s = difflib.SequenceMatcher(None, a, b, autojunk=False); bad = 0
        for what, i, j, u, v in s.get_opcodes():
            if what != 'equal': bad += max(j - i, v - u); wrong[' '.join(a[i:j]) + ' > ' + ' '.join(b[u:v])] += 1
        all_ += len(a); rows.append((bad / max(4, len(a)), bad, x['id'], len(a) / (len(c) / 16000) * 60, x['text'], h.strip()))
    rows.sort(reverse=True); print(f'{len(rows)} sentences, {sum(r[1] for r in rows) / all_ * 100:.1f} of 100 words heard in another way, {np.median([r[3] for r in rows]):.0f} words a minute, slowest {min(r[3] for r in rows):.0f}, fastest {max(r[3] for r in rows):.0f}')
    print('often:', '; '.join(f'{w} ({c})' for w, c in wrong.most_common(40)))
    for q, bad, i, _, t, h in rows[:int(arg.get('show', 25))]: print(f'{q * 100:3.0f}  {i}\n     {t}\n     {h}')
if __name__ == '__main__': main()
