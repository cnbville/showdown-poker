// Everything you hear. A sound knows where on the table it happens, the music comes from the next room, and her voice is close.
import { clamp, rnd } from './move.js';
const LOOP = 87.27272108843538, EDGE = .25;      // the music repeats after 32 bars; the file has a little more at both ends
// what happens at the table: [which sounds, how loud, how high]
const KIND = { deal: ['deal', .80, 1], land: ['land', .75, 1], lay: ['land', 1, .94], lift: ['flip', .40, 1.1], bend: ['flip', .26, 1.2], flip: ['flip', .70, 1], spread: ['fan', .70, 1], toss: ['deal', .75, .92], riffle: ['riffle', .85, 1], square: ['land', .9, .85],
  chip: ['chip', .80, 1], chips: ['chips', 1, 1], hit: ['hit', .7, 1], grab: ['handle', .50, 1], push: ['handle', .75, .95], rake: ['handle', .90, .9], shove: ['handle', 1.1, .86], glide: ['land', .5, .8], knock: ['knock', 1, 1], tick: ['tick', .8, 1], heart: ['heart', 1, 1], ui: ['ui', .8, 1] };
export class Sound {
  constructor() { this.vol = { voice: 1, table: 1, music: .7 }; this.mute = false; this.last = {}; this.ready = false; this.playing = false; }
  // works on nothing but numbers until somebody clicks: a page may not make a sound before that
  async load(get) {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C({ latencyHint: 'interactive' }); const gain = (v, to) => { const g = c.createGain(); g.gain.value = v; g.connect(to); return g; };
    const lim = c.createDynamicsCompressor(); lim.threshold.value = -9; lim.ratio.value = 8; lim.attack.value = .003; lim.release.value = .16; lim.connect(c.destination); this.master = gain(this.mute ? 0 : 1, lim);
    // a small room: three quarters of a second, dark at the end
    const n = Math.round(c.sampleRate * .8), ir = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); let y = 0; for (let i = 0; i < n; i++) { const t = i / c.sampleRate, a = .75 - .68 * Math.min(1, t / .45); y += ((Math.random() * 2 - 1) - y) * a; d[i] = y * Math.exp(-t / .13) * (t < .006 ? t / .006 : 1); } }
    const room = c.createConvolver(); room.buffer = ir; room.connect(this.master); this.bus = { table: gain(this.vol.table, this.master), voice: gain(this.vol.voice, this.master), music: gain(0, this.master) }; this.send = { table: gain(.26, room), voice: gain(.20, room) };
    this.dark = c.createBiquadFilter(); this.dark.type = 'lowpass'; this.dark.frequency.value = 5200; this.dark.Q.value = .4; this.dark.connect(this.bus.music);
    const [w, info, m] = await Promise.all([get('data/sounds.wav'), get('data/sounds.json'), get('data/jazz.mp3')]); this.info = JSON.parse(new TextDecoder().decode(info)); const dec = b => new Promise((ok, no) => { const p = c.decodeAudioData(b, ok, no); p && p.then && p.then(ok, no); });
    [this.buf, this.jazz] = await Promise.all([dec(w), dec(m)]); this.ready = true;
  }
  async start() { if (!this.c) return; try { await this.c.resume(); } catch { return; } if (this.ready) this.music(); }
  play(name, v = 1, at = null) {
    if (!this.ready || this.c.state !== 'running') return; const [set, loud, high] = KIND[name] || KIND.land, l = this.info[set]; let i = Math.floor(Math.random() * l.length); if (l.length > 1 && i === this.last[set]) i = (i + 1) % l.length; this.last[set] = i;
    const c = this.c, s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter(), far = at ? clamp((.35 - at.z) / .8) : .3; s.buffer = this.buf; s.playbackRate.value = high * (set === 'riffle' || set === 'heart' ? 1 : rnd(.95, 1.06)); g.gain.value = v * loud * rnd(.86, 1) * (1 - .30 * far); f.type = 'lowpass'; f.frequency.value = 15000 - 7500 * far; s.connect(f); f.connect(g);
    let out = g; if (at && c.createStereoPanner) { out = c.createStereoPanner(); out.pan.value = clamp(at.x * 1.15, -.75, .75); g.connect(out); } out.connect(this.bus.table); out.connect(this.send.table); const [a, d] = l[i]; s.start(0, a, d); s.onended = () => { s.disconnect(); f.disconnect(); g.disconnect(); if (out !== g) out.disconnect(); };
  }
  music() {
    if (this.playing || !this.jazz) return; this.playing = true; const c = this.c, s = c.createBufferSource(); s.buffer = this.jazz; s.loop = true; s.loopStart = EDGE; s.loopEnd = EDGE + LOOP; s.connect(this.dark); s.start(0, EDGE); this.bus.music.gain.setTargetAtTime(this.level(), c.currentTime, 1.6);
    // the sign on the wall hums, very quietly
    const h = c.createGain(), f = c.createBiquadFilter(), p = c.createStereoPanner ? c.createStereoPanner() : null; h.gain.value = 0; h.gain.setTargetAtTime(.0045, c.currentTime, 2); f.type = 'bandpass'; f.frequency.value = 240; f.Q.value = .6; for (const [q, a] of [[120, 1], [240, .6], [361, .3]]) { const o = c.createOscillator(), g = c.createGain(); o.type = 'sawtooth'; o.frequency.value = q; g.gain.value = a; o.connect(g); g.connect(f); o.start(); } f.connect(h); if (p) { p.pan.value = -.6; h.connect(p); p.connect(this.bus.table); } else h.connect(this.bus.table); this.humG = h;
  }
  level() { return this.vol.music * .42 * (this.ducked ? .55 : 1); }
  set(k, v) { this.vol[k] = v; if (!this.c) return; const t = this.c.currentTime; if (k === 'music') { if (this.playing) this.bus.music.gain.setTargetAtTime(this.level(), t, .12); } else this.bus[k].gain.setTargetAtTime(v, t, .05); }
  quiet(on) { this.mute = on; if (this.c) this.master.gain.setTargetAtTime(on ? 0 : 1, this.c.currentTime, .04); }
  duck(on) { this.ducked = on; if (this.playing) this.bus.music.gain.setTargetAtTime(this.level(), this.c.currentTime, on ? .10 : .5); }
  // when everything is at stake, the music goes behind a door
  tense(on) { if (this.dark) this.dark.frequency.setTargetAtTime(on ? 380 : 5200, this.c.currentTime, on ? .7 : 1.2); }
  buzz() { if (this.humG) { const t = this.c.currentTime, g = this.humG.gain; g.cancelScheduledValues(t); g.setValueAtTime(.020, t); g.setTargetAtTime(.0045, t + .06, .05); } }
  // her voice: gives back when it began, so that her mouth can follow it
  speak(buf) { if (!this.c || this.c.state !== 'running') return null; this.hush(); const s = this.c.createBufferSource(), p = this.c.createStereoPanner ? this.c.createStereoPanner() : null; s.buffer = buf; if (p) { p.pan.value = .02; s.connect(p); p.connect(this.bus.voice); p.connect(this.send.voice); } else { s.connect(this.bus.voice); s.connect(this.send.voice); } s.start(); this.voice = s; return this.c.currentTime; }
  hush() { if (this.voice) { try { this.voice.stop(); } catch { /* already over */ } this.voice = null; } }
  sleep(on) { if (!this.c || !this.playing) return; on ? this.c.suspend() : this.c.resume(); }
}
