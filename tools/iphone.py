#!/usr/bin/env python3
"""Walks through every page of the school in Safari on an iPhone that this Mac imitates, and looks at the screen itself: each text that the page says is
there has to be painted. mac/painted.py does the same in the Mac app.

python3 tools/iphone.py [part/parts] [iPhone 16] [18]     needs Xcode with a simulator for iOS (18: that version, otherwise the newest), Pillow and NumPy

out/pictures/ gets sheets with small pictures of everything it saw, and a large one of every place where something is missing."""
import http.server, json, os, queue, re, subprocess, sys, threading, time
import numpy as np
from PIL import Image

PART, PARTS = [int(x) for x in (sys.argv[1] if len(sys.argv) > 1 else '1/1').split('/')]
MODEL, IOS = (sys.argv[2:] + ['iPhone 16', ''][len(sys.argv[2:]):])[:2]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SITE, PICTURES, PORT = ROOT + '/site', ROOT + '/out/pictures', 8099

# The page walks through the school by itself. At every stop it says where its texts are, and waits until the picture is taken
WALK = r"""
window.addEventListener("load", () => setTimeout(async () => {
  const send = (what, data) => fetch("/" + what, { method: "POST", body: JSON.stringify(data === undefined ? null : data) }).then(r => r.json());
  const tell = async (what, data) => { let r = await send(what, data); while (r && r.more) r = await send("more", r.more); return r; }, wait = ms => new Promise(f => setTimeout(f, ms)), drawn = () => new Promise(f => requestAnimationFrame(() => requestAnimationFrame(f)));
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
  // where the page is on the screen, and what lies over it: a picture of a pink page with a green band. A slow phone can take a while to show it
  const mark = document.body.appendChild(document.createElement("div")); mark.style.cssText = "position:fixed;inset:0;z-index:99999;background:linear-gradient(#f0f calc(100% / 3), #0f0 0 40%, #f0f 0)"; for (let i = 0; i < 40; i++) { await wait(2500); if (await tell("mark", { w: innerWidth, h: innerHeight, dpr: devicePixelRatio, agent: navigator.userAgent })) break; } mark.remove();
  for (const page of (PAGES)().filter((_, i) => i % PARTS === PART - 1)) {
    location.hash = page; await wait(900);
    for (let k = 0; k < 16; k++) {
      const y = Math.round(k * innerHeight * .8), end = document.documentElement.scrollHeight - innerHeight; if (k && y - innerHeight * .8 >= end) break;
      if (k) { window.scrollTo({ top: y, behavior: "instant" }); await wait(320); }
      await drawn(); const now = texts(), wide = document.documentElement.scrollWidth - innerWidth; await tell("stop", { page, k, w: innerWidth, h: innerHeight, wide, texts: now });
      const still = new Set(texts().map(String)); await tell("moved", now.flatMap((t, i) => still.has(String(t)) ? [] : [i]));
    }
  }
  tell("done");
}, 900));
"""

said, open_ = queue.Queue(), {}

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
        data = json.loads(self.rfile.read(int(self.headers['Content-Length'])))
        if self.path == '/more': done = open_[data]
        else: done = threading.Event(); done.answer = True; open_[str(id(done))] = done; said.put((self.path[1:], data, done))
        # a slow Mac can need more time than Safari waits for an answer: then the page asks for it again
        self.give(json.dumps(done.answer if done.wait(45) else {'more': str(id(done))}).encode(), 'application/json')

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
    for where in ('com.apple.mobilesafari', '-g'): subprocess.run(['xcrun', 'simctl', 'spawn', phone, 'defaults', 'write', where, 'com.apple.TipKit.HideAllTips', '-bool', 'true'], capture_output=True) # Safari explains itself in a box over the page
    print(f"{MODEL} with {runtime['name']}", flush=True); return phone

def visit(phone, address):
    """Opens the address in Safari. Right after its start an iPhone may not be ready for that, and sometimes it needs a second start."""
    for i in range(12):
        did = subprocess.run(['xcrun', 'simctl', 'openurl', phone, address], capture_output=True, text=True)
        if not did.returncode: return
        print('Safari does not open yet: ' + ' '.join(did.stderr.split())[-160:], flush=True); time.sleep(10)
        if i == 5: subprocess.run(['xcrun', 'simctl', 'shutdown', phone], capture_output=True); subprocess.run(['xcrun', 'simctl', 'bootstatus', phone, '-b'], stdout=subprocess.DEVNULL)
    sys.exit('the iPhone does not open Safari')

def picture(phone):
    path = '/tmp/iphone.png'; subprocess.run(['xcrun', 'simctl', 'io', phone, 'screenshot', '--type=png', path], check=True, capture_output=True)
    return Image.open(path).convert('RGB')

def place(im, w, h):
    """The line of the screen where the page begins, and which pixels belong to something else, from a picture of the pink page with its green band.
    None while the band is not there yet."""
    r, g, b = np.moveaxis(np.asarray(im).astype(int), 2, 0); green = (g > 180) & (r < 170) & (b < 140); ys = np.nonzero(green.mean(1) > .6)[0]
    return (round(int(ys[0]) - h / 3 * im.width / w), ~(green | (r > 180) & (g < 120) & (b > 180))) if len(ys) else None

def missing(im, s, at, cover, which):
    """The texts of a stop that are not in the picture: their place on the screen has one color only. What lies under a box of Safari does not count."""
    grey = np.asarray(im.convert('L')).astype(int); z = im.width / s['w']; out = [] # z: pixels of the screen for one of the page
    for i in which:
        x, y, w, h, _ = s['texts'][i]; spot = np.s_[int(at + y * z):int(at + (y + h) * z), int(x * z):int((x + w) * z)]; c = grey[spot]
        if c.size and cover[spot].mean() < .1 and np.percentile(c, 99.5) - np.percentile(c, .5) < 16: out.append(i)
    return out

def main():
    os.makedirs(PICTURES, exist_ok=True); server = http.server.ThreadingHTTPServer(('127.0.0.1', PORT), Site); threading.Thread(target=server.serve_forever, daemon=True).start()
    phone = start(); visit(phone, f'http://localhost:{PORT}/index.html'); seen = texts = late = 0; bad = []; small = []; at = cover = s = gone = page = None
    while True:
        try: what, data, done = said.get(timeout=240)
        except queue.Empty: bad.append('the walk stopped'); picture(phone).resize((393, 852)).save(f'{PICTURES}/stopped.jpg', quality=80); break
        if what == 'mark':
            im = picture(phone); im.resize((im.width // 3, im.height // 3)).save(f'{PICTURES}/mark-{PART}.jpg', quality=70); found = place(im, data['w'], data['h']); done.answer = bool(found)
            if found: at, cover = found
            print(f'the page begins at {at} of {im.height}, {data}', flush=True)
        elif what == 'stop' and at is None: bad.append('the page is not on the screen'); break
        elif what == 'stop':
            page = picture(phone); done.set(); s = data; seen += 1; texts += len(s['texts']); gone = missing(page, s, at, cover, range(len(s['texts']))); small.append(page.resize((240, int(240 * page.height / page.width))))
            if s['wide'] > 0: bad.append(f"{s['page']}-{s['k']}: the page is {s['wide']} pixels too wide")
        elif what == 'moved':
            gone = [i for i in gone if i not in data]; name = f"{s['page']}-{s['k']}"; slow = bool(gone); end = time.time() + 30
            while gone and time.time() < end: # the page waits here, and a slow phone may still be drawing it
                time.sleep(2); page = picture(phone); gone = missing(page, s, at, cover, gone)
            if gone: words = [s['texts'][i][4] for i in gone]; bad.append(f"{name}: {len(gone)} of {len(s['texts'])} texts are not on the screen: {words[:6]}"); print('BAD  ' + bad[-1], flush=True); page.resize((page.width // 2, page.height // 2)).save(f'{PICTURES}/missing-{name}.jpg', quality=70)
            elif slow: late += 1; small[-1] = page.resize(small[-1].size)
        elif what == 'error': bad.append(f'error on the page: {data}')
        done.set()
        if what == 'done': break
    for n in range(0, len(small), 24):
        part = small[n:n + 24]; w, h = part[0].size; sheet = Image.new('RGB', ((w + 6) * 8, (h + 6) * -(-len(part) // 8)), (90, 90, 90))
        for i, im in enumerate(part): sheet.paste(im, (i % 8 * (w + 6), i // 8 * (h + 6)))
        sheet.save(f'{PICTURES}/phone-{PART}-{n // 24:02}.jpg', quality=72)
    simctl('delete', phone); print(f'{texts} texts at {seen} stops looked at, {late} stops were drawn late'); print('\n'.join('BAD  ' + b for b in bad) or 'all good'); sys.exit(1 if bad else 0)

if __name__ == '__main__': main()
