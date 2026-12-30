// The camera, the film and the screen: draws the live things into a picture with more light than a screen can show,
// lets bright spots glow, and brings everything onto the screen with the film colours of the first picture.
import * as T from './lib/three.module.js';

// soft shadows without random dots: sixteen even looks into the shadow picture instead of five scattered ones
{ const c = T.ShaderChunk.shadowmap_pars_fragment, a = c.indexOf('float phi = interleavedGradientNoise'), b = c.indexOf(') * 0.2;', a) + 8; if (a < 0 || b < 8) throw new Error('shadow part not found');
  T.ShaderChunk.shadowmap_pars_fragment = c.slice(0, a) + `shadow = 0.;
				for ( int y = 0; y < 4; y ++ ) for ( int x = 0; x < 4; x ++ ) { vec2 o = vec2( float( x ), float( y ) ) - 1.5; vec2 w = 2.2 - abs( o ); shadow += w.x * w.y * texture( shadowMap, vec3( shadowCoord.xy + o * radius, shadowCoord.z ) ); }
				shadow /= 23.04;` + c.slice(b); }
// one broken dot must never become a glowing ball
{ const c = T.ShaderChunk; c.opaque_fragment = 'outgoingLight = min( max( outgoingLight, vec3( 0. ) ), vec3( 60. ) ); if ( ! ( outgoingLight.r + outgoingLight.g + outgoingLight.b < 1e4 ) ) outgoingLight = vec3( 0. );\n' + c.opaque_fragment; }
const VERT = 'varying vec2 v; void main(){ v = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }';
const tri = new T.BufferGeometry(); tri.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
export const LUT = `
  uniform highp sampler3D lut;
  vec3 film(vec3 x){ vec3 s = clamp((log2(max(x, vec3(1e-6)) / .18) + 10.) / 16.5, 0., 1.); return texture(lut, s * (32. / 33.) + .5 / 33.).rgb; }`;
class Pass {
  constructor(frag, uniforms, opt = {}) { this.u = uniforms; this.m = new T.ShaderMaterial({ vertexShader: VERT, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false, ...opt }); this.q = new T.Mesh(tri, this.m); this.q.frustumCulled = false; this.s = new T.Scene(); this.s.add(this.q); this.c = new T.Camera(); }
  draw(r, to) { r.setRenderTarget(to || null); r.render(this.s, this.c); }
}

export class Stage {
  constructor(canvas, lut) {
    this.r = new T.WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!window.KEEP });
    const r = this.r; r.autoClear = false; r.toneMapping = T.NoToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.info.autoReset = false;
    // the shadows are drawn from fewer triangles than what the eye sees, and nobody can tell
    this.thin = []; const R = r.shadowMap, draw = R.render; R.render = (l, s, c) => { for (const t of this.thin) t.g.index = t.few; draw.call(R, l, s, c); if (!this.save) for (const t of this.thin) t.g.index = t.all; };
    this.scene = new T.Scene(); this.back = new T.Scene(); this.over = new T.Scene(); this.camera = new T.PerspectiveCamera(45, 1.6, .05, 12);
    const l = this.lut = new T.Data3DTexture(new Uint16Array(lut), 33, 33, 33); l.type = T.HalfFloatType; l.format = T.RGBAFormat; l.minFilter = l.magFilter = T.LinearFilter; l.unpackAlignment = 1; l.needsUpdate = true;
    const hf = { type: T.HalfFloatType, depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter };
    this.live = new T.WebGLRenderTarget(4, 4, { ...hf, depthBuffer: true, samples: 4 }); this.b = [0, 1, 2, 3].map(() => [new T.WebGLRenderTarget(4, 4, hf), new T.WebGLRenderTarget(4, 4, hf)]);
    this.time = { value: 0 }; this.exposure = { value: 1 }; this.dim = { value: 1 };
    const px = () => ({ value: new T.Vector2() });
    this.bright = new Pass(`varying vec2 v; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = vec3(0.); float w = 0.;
      for (int i = 0; i < 4; i++) { vec2 o = vec2(float(i & 1) - .5, float(i >> 1) - .5) * 2.; vec3 s = min(texture2D(t, v + o * px).rgb, vec3(24.)); float k = 1. / (1. + max(s.r, max(s.g, s.b))); c += s * k; w += k; } c /= w;
      float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(1.1, 3.2, l), 1.); }`, { t: { value: null }, px: px() });
    this.down = new Pass(`varying vec2 v; uniform sampler2D t; uniform vec2 px; void main(){ gl_FragColor = vec4((texture2D(t, v).rgb * 4. + texture2D(t, v + px).rgb + texture2D(t, v - px).rgb + texture2D(t, v + vec2(px.x, -px.y)).rgb + texture2D(t, v + vec2(-px.x, px.y)).rgb) / 8., 1.); }`, { t: { value: null }, px: px() });
    this.up = new Pass(`varying vec2 v; uniform sampler2D t, a; uniform vec2 px; void main(){ vec3 c = vec3(0.); c += texture2D(t, v + vec2(-2., 0.) * px).rgb + texture2D(t, v + vec2(2., 0.) * px).rgb + texture2D(t, v + vec2(0., 2.) * px).rgb + texture2D(t, v + vec2(0., -2.) * px).rgb;
      c += 2. * (texture2D(t, v + vec2(-1., 1.) * px).rgb + texture2D(t, v + px).rgb + texture2D(t, v - px).rgb + texture2D(t, v + vec2(1., -1.) * px).rgb); gl_FragColor = vec4(c / 12. + texture2D(a, v).rgb, 1.); }`, { t: { value: null }, a: { value: null }, px: px() });
    this.final = new Pass(`varying vec2 v; uniform sampler2D t, glow; uniform float exposure, time, vig; uniform vec2 size; ${LUT}
      float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      void main(){ vec4 c = texture2D(t, v); vec3 g = texture2D(glow, v).rgb * .16; float a = clamp(c.a, 0., 1.); vec3 o = film((c.rgb / max(a, 1e-3) + g) * exposure) * step(.002, a);
        vec2 q = (v - .5) * vec2(size.x / size.y, 1.); float d = 1. - vig * smoothstep(.35, 1.15, length(q)); o *= d;
        vec3 gl = film(g * exposure) * d; o = o * a + gl * (1. - a) * .9;
        o += (h(gl_FragCoord.xy + fract(time) * 517.) - .5) * .018 * a * (1. - .6 * o); gl_FragColor = vec4(o, a); }`,
      { t: { value: null }, glow: { value: null }, exposure: this.exposure, time: this.time, vig: { value: .42 }, size: { value: new T.Vector2(1, 1) }, lut: { value: l } }, { blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, transparent: true });
    this.scale = 1; this.want = Math.min(window.devicePixelRatio || 1, 2); this.slow = 0; this.fast = 0; this.ms = 16.7; this.resize();
  }
  resize(w = innerWidth, h = innerHeight) {
    this.w = w; this.h = h; const d = this.want * Math.min(this.scale, this.save ? .6 : 1); this.r.setPixelRatio(d); this.r.setSize(w, h, false); const W = Math.round(w * d), H = Math.round(h * d); this.W = W; this.H = H;
    this.live.setSize(W, H); this.b.forEach((p, i) => p.forEach(t => t.setSize(Math.max(2, W >> (i + 1)), Math.max(2, H >> (i + 1))))); this.final.u.size.value.set(W, H); this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  }
  draw(dt) {
    const r = this.r; r.info.reset(); this.time.value = (this.time.value + dt) % 1000;
    if (this.turns) {      // the shadow of the second lamp only every other time, unless she moves: a face that is quicker than its own shadow would flicker
      const s = this.turns.key.shadow, a = this.turns.watch ? this.turns.watch() : null; s.autoUpdate = false; this.odd = !this.odd;
      s.needsUpdate = this.odd || !s.map || !!a && a.some((p, i) => !this.seen || p.distanceToSquared(this.seen[i]) > 1e-6); if (s.needsUpdate) this.seen = a;
    }
    r.setRenderTarget(this.live); r.setClearColor(0, 0); r.clear(true, true, false); r.render(this.scene, this.camera);
    const B = this.b; let p = this.bright; p.u.t.value = this.live.texture; p.u.px.value.set(1 / this.W, 1 / this.H); p.draw(r, B[0][0]);
    p = this.down; for (let i = 1; i < B.length; i++) { p.u.t.value = B[i - 1][0].texture; p.u.px.value.set(1 / B[i - 1][0].width, 1 / B[i - 1][0].height); p.draw(r, B[i][0]); }
    p = this.up; let last = B[B.length - 1][0]; for (let i = B.length - 2; i >= 0; i--) { p.u.t.value = last.texture; p.u.a.value = B[i][0].texture; p.u.px.value.set(1 / last.width, 1 / last.height); p.draw(r, B[i][1]); last = B[i][1]; }
    r.setRenderTarget(null); r.clear(true, false, false); r.render(this.back, this.camera);
    p = this.final; p.u.t.value = this.live.texture; p.u.glow.value = last.texture; p.draw(r, null); r.render(this.over, this.camera);
  }
  // Builds the programs of all things side by side, before the first picture. Built one after the other, each when it is first needed, they took Safari more than ten seconds in which nothing moved
  async prepare(tell) {
    const r = this.r, end = performance.now() + 60000; r.setRenderTarget(this.live); r.compile(this.scene, this.camera); for (const p of [this.bright, this.down, this.up]) r.compile(p.s, p.c);
    r.setRenderTarget(null); r.compile(this.back, this.camera); r.compile(this.over, this.camera); r.compile(this.final.s, this.final.c);
    for (;;) { const l = r.info.programs, n = l.filter(p => p.isReady()).length; tell(n / l.length); if (n === l.length || performance.now() > end) return; await new Promise(f => setTimeout(f, 30)); }
  }
  thinner(g, list) { if (list) this.thin.push({ g, all: g.index, few: new T.BufferAttribute(new (g.attributes.position.count > 65535 ? Uint32Array : Uint16Array)(list), 1) }); }
  // for a long flight: fewer dots and triangles, and main.js shows only every second picture
  saving(on) { this.save = on; this.resize(this.w, this.h); }
  // keeps the picture smooth: fewer dots when a frame takes too long, more when there is room
  pace(ms) {
    if (ms > 200 || this.save) return; this.ms += (ms - this.ms) * .06; const go = s => { this.scale = s; this.slow = this.fast = 0; this.ms = 16.7; this.resize(this.w, this.h); };
    if (this.ms > 19.5) { this.slow++; this.fast = 0; } else { this.slow = Math.max(0, this.slow - 1); this.fast++; }
    if (this.slow > 60 && !this.held) {
      // fewer dots did not help the last time: then something else holds it back (a Mac that saves its battery shows only every second picture), and the picture stays sharp
      if (this.was && this.ms > this.was.ms * .92) { this.held = true; go(this.was.scale); } else if (this.scale > .5) { this.was = { ms: this.ms, scale: this.scale }; this.tried = (this.tried || 0) + 1; go(Math.max(.5, this.scale * .87)); }
    } else if (this.fast > 420) { this.held = false; this.was = null; if (this.scale < 1 && this.fast > 420 * (1 + (this.tried || 0) * 2)) go(Math.min(1, this.scale * 1.12)); }
  }
  // before the first picture is shown: how long does one take here? Then it starts with as many dots as this computer can draw in time
  measure(limit = 9.5) {
    const gl = this.r.getContext(), px = new Uint8Array(4), one = () => { this.draw(.016); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); }; one(); one(); let n = 0; const a = performance.now(); do { one(); n++; } while (n < 10 && performance.now() - a < 240); const ms = this.cost = (performance.now() - a) / n;
    if (ms > limit) { this.scale = Math.max(.5, Math.sqrt(limit / ms)); this.resize(this.w, this.h); } return ms;
  }
}
export function envMap(stage, buf, w) {
  const t = new T.DataTexture(new Uint16Array(buf), w, w / 2, T.RGBAFormat, T.HalfFloatType); t.mapping = T.EquirectangularReflectionMapping; t.minFilter = t.magFilter = T.LinearFilter; t.wrapS = T.RepeatWrapping; t.needsUpdate = true;
  const g = new T.PMREMGenerator(stage.r), out = g.fromEquirectangular(t).texture; g.dispose(); t.dispose(); return out;
}
export function patch(m, fn, key) { m.onBeforeCompile = s => fn(s); m.customProgramCacheKey = () => key; return m; }
export function swap(src, a, b) { if (!src.includes(a)) throw new Error('shader part not found: ' + a.slice(0, 60)); return src.replace(a, b); }
