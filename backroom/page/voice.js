// Vera speaks: the words on the screen, her mouth, her brows, and her voice when there is a sound for the line. Which line it is, talk.js decides.
import { rnd, clamp } from './move.js';
const two = (n, v) => ({ [n + 'Left']: v, [n + 'Right']: v });
// what a mouth does for a sound
const SHAPE = {
  A: { jawOpen: .30, ...two('mouthLowerDown', .24), ...two('mouthUpperUp', .08) }, E: { jawOpen: .17, ...two('mouthStretch', .26), ...two('mouthLowerDown', .22), ...two('mouthUpperUp', .10) },
  I: { jawOpen: .08, ...two('mouthStretch', .32), ...two('mouthLowerDown', .17), ...two('mouthUpperUp', .10) }, O: { jawOpen: .23, mouthFunnel: .46, mouthPucker: .14 }, U: { jawOpen: .07, mouthPucker: .50, mouthFunnel: .22 },
  M: { ...two('mouthPress', .36), mouthRollLower: .24, mouthRollUpper: .20 }, F: { jawOpen: .05, mouthRollLower: .46, ...two('mouthUpperUp', .18) }, S: { jawOpen: .04, ...two('mouthStretch', .18), ...two('mouthLowerDown', .22) },
  T: { jawOpen: .11, ...two('mouthLowerDown', .17), ...two('mouthUpperUp', .06) }, R: { jawOpen: .10, mouthFunnel: .25, mouthPucker: .18 }, _: {},
};
const PAIR = { th: 'T', sh: 'R', ch: 'R', oo: 'U', ee: 'I', ea: 'I', ou: 'O', ow: 'O', oh: 'O', ll: 'T', tt: 'T', ss: 'S', wh: 'U', ay: 'E', ai: 'E' }, ONE = { a: 'A', e: 'E', i: 'I', o: 'O', u: 'A', y: 'I', w: 'U', m: 'M', b: 'M', p: 'M', f: 'F', v: 'F', s: 'S', z: 'S', c: 'S', x: 'S', r: 'R', j: 'R', q: 'U' };
// without a sound: how long it would take to say this, and what the mouth does meanwhile, from its letters
export function guess(text) {
  const o = []; let t = .06; const s = text.toLowerCase(); for (let i = 0; i < s.length; i++) { const c = s[i], p = PAIR[s.slice(i, i + 2)]; if (/[.!?]/.test(c)) { o.push([t, '_']); t += i === s.length - 1 ? .1 : .34; continue; } if (c === ',') { o.push([t, '_']); t += .18; continue; } if (c === ' ') { t += .028; continue; } if (!/[a-z]/.test(c)) continue; const v = p || ONE[c] || 'T'; if (p) i++; if (c === 'e' && !p && !/[a-z]/.test(s[i + 1] || ' ')) continue; o.push([t, v]); t += /[AEIOU]/.test(v) ? .092 : .058; } return { d: t, v: o };
}
export class Voice {
  constructor({ clock, act, sound, show }) { Object.assign(this, { clock, act, sound, show }); this.cur = null; this.book = null; this.hold = false; this.choose = () => null; this.end = -9; this.level = 0; this.said = []; }
  // the list of the lines that have a sound: { frame: bytes, lines: { id: { a: first frame, n: how many, d: seconds, v: [[time, shape], ...] } } }. All of them together would be half an hour of numbers in memory, so
  // the file stays as it is, and the piece with one line is only turned into sound when she says it. All its pieces have the same length, so it can be cut without reading the rest
  async load(get) { try { const l = JSON.parse(new TextDecoder().decode(await get('data/voice.json', true))), b = await get('data/voice.mp3', true); if (this.sound.c) { this.tape = b; this.book = l; } } catch (e) { console.log('she stays silent', e.message); } }
  piece(f) { const k = this.book.frame; return new Promise((ok, no) => { const p = this.sound.c.decodeAudioData(this.tape.slice(f.a * k, (f.a + f.n) * k), ok, no); p && p.catch && p.catch(no); }); }
  get busy() { return !!this.cur; }
  since() { return this.clock.now - this.end; }
  // one line of a kind. p: how often she says anything at all. hold: she has asked something and waits for the answer
  say(kind, p = 1, o = {}) {
    if ((this.cur || this.hold) && !o.now || p < 1 && (Math.random() > p || this.since() < (o.gap == null ? 7 : o.gap))) return null; const l = this.choose(kind); return l ? this.speak(l[0], l[1], l[2], o) : null;
  }
  speak(id, text, mood, o = {}) {
    this.stop(); const f = this.book && this.book.lines[id], g = f || guess(text), c = this.cur = { id, text, mood, d: g.d, v: g.v, at: null, t0: this.clock.now, i: -1, loud: 1, wait: !!f }, go = buf => { if (this.cur === c && c.wait) { c.wait = false; c.t0 = this.clock.now; if (buf) c.at = this.sound.speak(buf); } }; if (f) this.piece(f).then(go, e => { console.log('voice', e.message); go(); }); this.said.push(id); this.show(text, g.d); this.sound.duck(true); this.act.feel(mood, 1, g.d + (o.hold == null ? 1.6 : o.hold)); if (!o.away) this.act.look('you'); this.act.nod(rnd(.03, .07)); this.act.b.roll.to = rnd(-.06, .06); return new Promise(ok => { c.ok = ok; });
  }
  stop() { const c = this.cur; if (!c) return; this.cur = null; this.end = this.clock.now; this.sound.hush(); this.sound.duck(false); this.act.speech = {}; this.act.browTalk = 0; c.ok && c.ok(); }
  update(dt) {
    const c = this.cur, A = this.act; this.level += ((c ? 1 : 0) - this.level) * (1 - Math.exp(-dt * 8)); A.talkK = this.level; if (!c) { return; }
    // the mouth waits for the sound, but not for ever
    if (c.wait) { if (this.clock.now - c.t0 < .8) return; c.wait = false; c.t0 = this.clock.now; } const t = c.at != null ? this.sound.c.currentTime - c.at : this.clock.now - c.t0; if (t > c.d + .08) { this.stop(); return; }
    while (c.i + 1 < c.v.length && c.v[c.i + 1][0] <= t + .035) { c.i++; const v = c.v[c.i][1]; if (v === '_') c.loud = rnd(.88, 1.12); else if (Math.random() < .07) A.nod(rnd(.02, .05)); if (c.i && c.v[c.i - 1][1] === '_') this.up = rnd(.10, .32); }
    const s = SHAPE[c.i < 0 ? '_' : c.v[c.i][1]] || {}, out = {}; for (const k in s) out[k] = s[k] * c.loud; A.speech = out; this.up = (this.up || 0) * Math.exp(-dt * 3.2); A.browTalk = clamp(this.up, 0, .4);
  }
}
