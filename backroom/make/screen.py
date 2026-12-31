"""The room in the Safari of the Mac this runs on: is it drawn right, and does the picture reach the screen?
python3 backroom/make/screen.py [folder for the pictures]     after python3 backroom/build.py, on a Mac without anybody in front of it

Safari shows the room and before it a sheet with nine red squares. The page says how bright the picture is that it has drawn itself, and a photo of the screen says what has arrived.
GitHub's Macs with macOS 26 show no drawing at all, in no window: the sheet stays empty too, although every square on it is red when the page asks. There only the page can tell."""
import http.server, json, os, subprocess, sys, tempfile, threading, time, urllib.parse
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', 'out', 'backroom')); OUT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else 'out/pictures'); os.makedirs(OUT, exist_ok=True)
said = []
# goes in front of everything else in the page: keeps hold of the drawing surface, looks at 60 dots of it right after a picture was drawn, and tells the server below
EYE = r"""<script>(() => { const tell = (k, o) => fetch('/said?' + encodeURIComponent(JSON.stringify({ k, ...o }))).catch(() => {}); let gl = null; const get = HTMLCanvasElement.prototype.getContext;
HTMLCanvasElement.prototype.getContext = function (t, o) { const c = get.call(this, t, o); if (this.id === 'room' && c && /webgl/.test(t)) gl = c; return c; };
addEventListener('error', e => tell('error', { t: String(e.message).slice(0, 300) })); addEventListener('unhandledrejection', e => tell('error', { t: String(e.reason && e.reason.message || e.reason).slice(0, 300) }));
let n = 0; const raf = window.requestAnimationFrame.bind(window), look = () => { if (!gl) return tell('eye', { gl: false }); const W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, px = new Uint8Array(4); let sum = 0, top = 0, al = 0; gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  for (let y = 0; y < 6; y++) for (let x = 0; x < 10; x++) { gl.readPixels(Math.floor((x + .5) / 10 * W), Math.floor((y + .5) / 6 * H), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); const l = (px[0] + px[1] + px[2]) / 3; sum += l; al += px[3]; if (l > top) top = l; }
  const e = gl.getExtension('WEBGL_debug_renderer_info'), a = gl.getContextAttributes(); tell('eye', { gl: true, W, H, mean: +(sum / 60).toFixed(1), top: Math.round(top), alpha: Math.round(al / 60), err: gl.getError(), lost: gl.isContextLost(), card: e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : '', a, ua: navigator.userAgent.slice(-60) }); };
window.requestAnimationFrame = f => raf(t => { f(t); if (gl && window.LOOK) { window.LOOK = 0; try { look(); } catch (e) { tell('eye', { t: String(e) }); } } }); setInterval(() => { window.LOOK = 1; }, 4000); })();</script>"""
SHEET = r"""<!DOCTYPE html><meta charset="utf-8"><title>Sheet</title><style>body{margin:0;background:#333;color:#fff;font:16px sans-serif}div{display:inline-block;margin:10px}canvas{display:block;width:300px;height:150px}</style><body><script>
const tell = (k, o) => fetch('/said?' + encodeURIComponent(JSON.stringify({ k, ...o }))), box = t => { const d = document.createElement('div'), c = document.createElement('canvas'); c.width = 300; c.height = 150; d.append(t, c); document.body.append(d); return c; };
const R = [1, .2, .1], fill = (t, kind, o, how) => { const c = box(t), g = c.getContext(kind, o); if (!g) { tell('sheet', { t, no: true }); return; } const draw = () => { how ? how(g) : (g.clearColor(...R, 1), g.clear(g.COLOR_BUFFER_BIT)); }; let n = 0; const f = () => { draw(); if (n++ === 20) { const p = new Uint8Array(4); g.bindFramebuffer(g.FRAMEBUFFER, null); g.readPixels(150, 75, 1, 1, g.RGBA, g.UNSIGNED_BYTE, p); tell('sheet', { t, px: [...p], err: g.getError() }); } requestAnimationFrame(f); }; f(); };
{ const c = box('2D'), x = c.getContext('2d'); x.fillStyle = 'rgb(255,51,26)'; x.fillRect(0, 0, 300, 150); }
fill('webgl', 'webgl', {}); fill('webgl2', 'webgl2', {}); fill('webgl2 alpha false', 'webgl2', { alpha: false }); fill('webgl2 plain', 'webgl2', { alpha: false, antialias: false, depth: false, stencil: false }); fill('webgl2 high', 'webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
fill('webgl2 kept', 'webgl2', { alpha: false, preserveDrawingBuffer: true });
const prog = (g, fs) => { const p = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, '#version 300 es\nin vec2 p; out vec2 v; void main(){ v = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }'], [g.FRAGMENT_SHADER, '#version 300 es\nprecision highp float; precision highp sampler3D; in vec2 v; out vec4 o;' + fs]]) { const s0 = g.createShader(t); g.shaderSource(s0, s); g.compileShader(s0); if (!g.getShaderParameter(s0, g.COMPILE_STATUS)) tell('sheet', { t: 'shader', e: g.getShaderInfoLog(s0) }); g.attachShader(p, s0); } g.linkProgram(p); return p; };
const tri = g => { if (!g.tri) { g.tri = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, g.tri); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); } g.bindBuffer(g.ARRAY_BUFFER, g.tri); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); g.drawArrays(g.TRIANGLES, 0, 3); };
fill('through half float', 'webgl2', { alpha: false, antialias: false, depth: false }, g => { if (!g.a) { g.getExtension('EXT_color_buffer_float'); g.getExtension('EXT_color_buffer_half_float'); g.a = prog(g, 'void main(){ o = vec4(1., .2, .1, 1.); }'); g.b = prog(g, 'uniform sampler2D t; void main(){ o = texture(t, v); }'); g.t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, g.t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA16F, 300, 150, 0, g.RGBA, g.HALF_FLOAT, null); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.f = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, g.f); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, g.t, 0); }
  g.bindFramebuffer(g.FRAMEBUFFER, g.f); g.viewport(0, 0, 300, 150); g.useProgram(g.a); tri(g); g.bindFramebuffer(g.FRAMEBUFFER, null); g.bindTexture(g.TEXTURE_2D, g.t); g.useProgram(g.b); tri(g); });
fill('through a 3D table', 'webgl2', { alpha: false, antialias: false, depth: false }, g => { if (!g.a) { g.a = prog(g, 'uniform sampler3D t; void main(){ o = vec4(texture(t, vec3(.5)).rgb, 1.); }'); g.t = g.createTexture(); g.bindTexture(g.TEXTURE_3D, g.t); const h = new Uint16Array(4 * 4 * 4 * 4); for (let i = 0; i < 64; i++) h.set([0x3c00, 0x3266, 0x2e66, 0x3c00], i * 4); g.texImage3D(g.TEXTURE_3D, 0, g.RGBA16F, 4, 4, 4, 0, g.RGBA, g.HALF_FLOAT, h); for (const k of [g.TEXTURE_MIN_FILTER, g.TEXTURE_MAG_FILTER]) g.texParameteri(g.TEXTURE_3D, k, g.LINEAR); } g.viewport(0, 0, 300, 150); g.useProgram(g.a); g.bindTexture(g.TEXTURE_3D, g.t); tri(g); });
</script>"""

class Page(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def log_message(self, *a): pass
    def text(self, t):
        b = t.encode(); self.send_response(200); self.send_header('content-type', 'text/html; charset=utf-8'); self.send_header('content-length', str(len(b))); self.end_headers(); self.wfile.write(b)
    def do_GET(self):
        if self.path.startswith('/said?'): x = json.loads(urllib.parse.unquote(self.path[6:])); said.append(x); print('  page:', json.dumps(x)[:700], flush=True); return self.text('')
        if self.path == '/sheet': return self.text(SHEET)
        if self.path == '/eye':
            with open(ROOT + '/index.html', encoding='utf-8') as f: return self.text(f.read().replace('<head>', '<head>' + EYE, 1))
        return super().do_GET()

def photo(name, red=False):
    """A photo of the screen, and how bright it is in the middle of its right half, where the room is and no text. red: how much of the whole screen is as red as the squares on the sheet, in percent"""
    p = f'{OUT}/{name}.png'; subprocess.run(['screencapture', '-x', p], check=True); b = tempfile.mkdtemp() + '/x.bmp'; subprocess.run(['sips', '-s', 'format', 'bmp', '-Z', '400', p, '--out', b], stdout=subprocess.DEVNULL, check=True)
    d = open(b, 'rb').read(); at, w, h, bits = int.from_bytes(d[10:14], 'little'), int.from_bytes(d[18:22], 'little'), int.from_bytes(d[22:26], 'little', signed=True), int.from_bytes(d[28:30], 'little'); n = bits // 8; row = (w * n + 3) // 4 * 4; L = []
    top, end, left, right = (0, 1, 0, 1) if red else (.3, .7, .5, .95)
    for y in range(int(abs(h) * top), int(abs(h) * end)):
        for x in range(int(w * left), int(w * right)): i = at + (abs(h) - 1 - y if h > 0 else y) * row + x * n; b_, g, r = d[i:i + 3]; L.append(r > 180 and g < 110 and b_ < 100 if red else (r + g + b_) / 3)
    m = sum(L) / len(L) * (100 if red else 1); print(f'  screen: {name}: {m:.1f}{" percent red" if red else " on average"}', flush=True); return m

print('macOS', subprocess.run(['sw_vers', '-productVersion'], capture_output=True, text=True).stdout.strip(), os.uname().machine)
s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), Page); threading.Thread(target=s.serve_forever, daemon=True).start(); at = f'http://127.0.0.1:{s.server_address[1]}'
subprocess.run(['open', '-a', 'Safari', at + '/sheet'], check=True); time.sleep(12); shows = photo('safari-sheet', True) > 3
subprocess.run(['open', '-a', 'Safari', at + '/eye'], check=True); end = time.time() + 60
while time.time() < end and sum(x['k'] == 'eye' and x.get('mean', 0) > 3 for x in said) < 3: time.sleep(1)
light = photo('safari-room'); eyes = [x for x in said if x['k'] == 'eye' and x.get('gl')]
if not eyes: print('the room has drawn nothing'); sys.exit(1)
drawn = eyes[-1]['mean']; print('the page has drawn', drawn, 'and the screen shows', round(light, 1), '' if shows else '(this Mac shows no drawings at all, not even the squares on the sheet)'); sys.exit(0 if drawn > 15 and (light > 15 or not shows) else 1)
