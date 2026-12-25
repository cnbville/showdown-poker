#!/usr/bin/env python3
"""Walks through every page of the school in Safari on an iPhone that this Mac imitates, and looks at the screen itself: each text that the page says is
there has to be painted. mac/painted.py does the same in the Mac app.

python3 tools/iphone.py [part/parts] [iPhone 16] [18]     needs Xcode with a simulator for iOS (18: that version, otherwise the newest), Pillow and NumPy

out/pictures/ gets sheets with small pictures of everything it saw, and a large one of every place where something is missing."""
import http.server, json, os, queue, re, subprocess, sys, threading
import numpy as np
from PIL import Image

PART, PARTS = [int(x) for x in (sys.argv[1] if len(sys.argv) > 1 else '1/1').split('/')]
MODEL, IOS = (sys.argv[2:] + ['iPhone 16', ''][len(sys.argv[2:]):])[:2]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SITE, PICTURES, PORT = ROOT + '/site', ROOT + '/out/pictures', 8099

# The page walks through the school by itself. At every stop it says where its texts are, and waits until the picture is taken
WALK = r"""
window.addEventListener("load", () => setTimeout(async () => {
  const tell = (what, data) => fetch("/" + what, { method: "POST", body: JSON.stringify(data === undefined ? null : data) }), wait = ms => new Promise(f => setTimeout(f, ms));
  if (!localStorage.getItem("tour")) { localStorage.setItem("tour", "1"); localStorage.setItem(SAVED, STUDENT); return location.reload(); }
  window.addEventListener("error", e => tell("error", e.message));
  // something that is cut off on purpose, like a word only for screen readers
  const cut = (e, x, y) => {
    for (; e && e !== document.body; e = e.parentElement) {
      const s = getComputedStyle(e), q = e.getBoundingClientRect(); if (s.overflow === "visible" && s.clip === "auto" && s.clipPath === "none") continue;
      if (x < q.left || x > q.right || y < q.top || y > q.bottom) return true;
    }
    return false;
  };
  const texts = () => {
    const out = [], walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), range = document.createRange();
    for (let n; (n = walk.nextNode()) && out.length < 160;) {
      const t = n.data.trim(), e = n.parentElement; if (t.length < 2 || !e || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
      range.selectNodeContents(n); const b = range.getClientRects()[0]; if (!b || b.width < 10 || b.height < 9 || b.left < 0 || b.right > innerWidth || b.top < 0 || b.bottom > innerHeight) continue;
      const x = b.left + Math.min(b.width, 30) / 2, y = b.top + b.height / 2, at = document.elementFromPoint(x, y); if (!at || cut(e, x, y)) continue;
      if (e.contains(at) || at.contains(e) && getComputedStyle(at).position !== "fixed") out.push([Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height), t.slice(0, 24)]);
    }
    return out;
  };
  // where the page is on the screen: one picture of a page in one color
  const mark = document.body.appendChild(document.createElement("div")); mark.style.cssText = "position:fixed;inset:0;z-index:99999;background:#f0f"; await wait(2500); await tell("mark", { w: innerWidth, h: innerHeight, dpr: devicePixelRatio, agent: navigator.userAgent }); mark.remove();
  for (const page of (PAGES)().filter((_, i) => i % PARTS === PART - 1)) {
    location.hash = page; await wait(900);
    for (let k = 0; k < 16; k++) {
      const y = Math.round(k * innerHeight * .8), end = document.documentElement.scrollHeight - innerHeight; if (k && y - innerHeight * .8 >= end) break;
      if (k) { window.scrollTo({ top: y, behavior: "instant" }); await wait(320); }
      const now = texts(), wide = document.documentElement.scrollWidth - innerWidth; await tell("stop", { page, k, w: innerWidth, h: innerHeight, wide, texts: now });
      const still = new Set(texts().map(String)); await tell("moved", now.flatMap((t, i) => still.has(String(t)) ? [] : [i]));
    }
  }
  tell("done");
}, 900));
"""

said = queue.Queue()

class Site(http.server.SimpleHTTPRequestHandler):
    """The site with the walk in its page. What the page says goes into a queue, and the page gets its answer when somebody has dealt with it."""
    def __init__(self, *args): super().__init__(*args, directory=SITE)
    def log_message(self, *args): pass
    def end_headers(self): self.send_header('Cache-Control', 'no-store'); super().end_headers()
    def give(self, body, kind):
        self.send_response(200); self.send_header('Content-Type', kind); self.send_header('Content-Length', str(len(body))); self.end_headers(); self.wfile.write(body)
    def do_GET(self):
        name = self.path.split('?')[0]
        if name in ('/', '/index.html'):
            with open(SITE + '/index.html', 'rb') as f: return self.give(f.read().replace(b'</body>', b'<script src="walk.js"></script></body>'), 'text/html; charset=utf-8')
        if name == '/walk.js': return self.give(walk().encode(), 'text/javascript; charset=utf-8')
        super().do_GET()
    def do_POST(self):
        data = json.loads(self.rfile.read(int(self.headers['Content-Length']))); done = threading.Event(); said.put((self.path[1:], data, done)); done.wait(90)
        self.send_response(204); self.send_header('Content-Length', '0'); self.end_headers()

def walk():
    text = {}
    for name in ('state-real.json', 'pages.js'):
        with open(os.path.join(ROOT, 'tools', name), encoding='utf-8') as f: text[name] = f.read()
    saved, pages = re.search(r'exports\.saved = (".*?")', text['pages.js'])[1], re.search(r'^module\.exports = (.*?);\n', text['pages.js'], re.S | re.M)[1]
    return WALK.replace('SAVED', saved).replace('PAGES', pages).replace('PARTS', str(PARTS)).replace('PART', str(PART)).replace('STUDENT', json.dumps(text['state-real.json']))

def simctl(*args): return subprocess.run(['xcrun', 'simctl', *args], check=True, capture_output=True, text=True).stdout

def start():
    """A new iPhone, with the newest iOS that is there and fits."""
    there = [r for r in json.loads(simctl('list', 'runtimes', '-j'))['runtimes'] if r['isAvailable'] and r['identifier'].split('.')[-1].startswith('iOS')]; print('iOS here: ' + ', '.join(r['version'] for r in there), flush=True)
    runtime = sorted((r for r in there if (r['version'] + '.').startswith(IOS + '.' if IOS else '')), key=lambda r: [int(x) for x in r['version'].split('.')])[-1]
    kind = next(d for d in json.loads(simctl('list', 'devicetypes', '-j'))['devicetypes'] if d['name'] == MODEL)
    phone = simctl('create', 'walk', kind['identifier'], runtime['identifier']).strip(); subprocess.run(['xcrun', 'simctl', 'bootstatus', phone, '-b'], check=True, stdout=subprocess.DEVNULL)
    print(f"{MODEL} with {runtime['name']}", flush=True); return phone

def picture(phone):
    path = '/tmp/iphone.png'; subprocess.run(['xcrun', 'simctl', 'io', phone, 'screenshot', '--type=png', path], check=True, capture_output=True)
    return Image.open(path).convert('RGB')

def place(im, height):
    """Top and scale of the page on the screen, from a picture of the page in one color."""
    c = np.asarray(im).astype(int); on = (c[..., 0] > 180) & (c[..., 1] < 90) & (c[..., 2] > 180); ys = np.nonzero(on.mean(1) > .6)[0]
    return int(ys[0]), (int(ys[-1]) + 1 - int(ys[0])) / height

def main():
    os.makedirs(PICTURES, exist_ok=True); server = http.server.ThreadingHTTPServer(('127.0.0.1', PORT), Site); threading.Thread(target=server.serve_forever, daemon=True).start()
    phone = start(); simctl('openurl', phone, f'http://localhost:{PORT}/index.html'); seen = texts = 0; bad = []; small = []; Y = Z = 0; s = gone = page = None
    while True:
        try: what, data, done = said.get(timeout=240)
        except queue.Empty: bad.append('the walk stopped'); picture(phone).resize((393, 852)).save(f'{PICTURES}/stopped.jpg', quality=80); break
        if what == 'mark':
            im = picture(phone); im.resize((im.width // 3, im.height // 3)).save(f'{PICTURES}/mark-{PART}.jpg', quality=70); Y, Z = place(im, data['h']); print(f"the page begins at {Y}, one of its pixels is {Z:.2f} on the screen, {data}", flush=True)
        elif what == 'stop':
            im = picture(phone); done.set(); s = data; Z = im.width / s['w']; grey = np.asarray(im.convert('L')).astype(int); gone = []; seen += 1; texts += len(s['texts'])
            for i, (x, y, w, h, _) in enumerate(s['texts']):
                c = grey[int(Y + y * Z):int(Y + (y + h) * Z), int(x * Z):int((x + w) * Z)]
                if c.size and np.percentile(c, 99.5) - np.percentile(c, .5) < 16: gone.append(i)
            page = im; small.append(im.resize((240, int(240 * im.height / im.width))))
            if s['wide'] > 0: bad.append(f"{s['page']}-{s['k']}: the page is {s['wide']} pixels too wide")
        elif what == 'moved':
            gone = [s['texts'][i][4] for i in gone if i not in data]; name = f"{s['page']}-{s['k']}"
            if gone: bad.append(f"{name}: {len(gone)} of {len(s['texts'])} texts are not on the screen: {gone[:6]}"); print('BAD  ' + bad[-1], flush=True); page.resize((page.width // 2, page.height // 2)).save(f'{PICTURES}/missing-{name}.jpg', quality=70)
        elif what == 'error': bad.append(f'error on the page: {data}')
        done.set()
        if what == 'done': break
    for n in range(0, len(small), 24):
        part = small[n:n + 24]; w, h = part[0].size; sheet = Image.new('RGB', ((w + 6) * 8, (h + 6) * -(-len(part) // 8)), (90, 90, 90))
        for i, im in enumerate(part): sheet.paste(im, (i % 8 * (w + 6), i // 8 * (h + 6)))
        sheet.save(f'{PICTURES}/phone-{PART}-{n // 24:02}.jpg', quality=72)
    simctl('delete', phone); print(f'{texts} texts at {seen} stops looked at'); print('\n'.join('BAD  ' + b for b in bad) or 'all good'); sys.exit(1 if bad else 0)

if __name__ == '__main__': main()
