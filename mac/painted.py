#!/usr/bin/env python3
"""Walks through every page of the school in the finished app on this Mac, opens what opens on a click, and looks at the screen itself: each text that the
page says is there has to be painted. The web engine of a Mac can leave out parts of a page without an error, and a test that only asks the page does not see that.

python3 mac/build.py && python3 mac/painted.py [part/parts] [only these pages, a regular expression]     needs Pillow and NumPy

One part of three takes about 20 minutes. out/pictures/ gets sheets with small pictures of everything it saw, and a large one of every place where
something is missing. The pages and the things to open come from tools/pages.js, the student from tools/state-real.json, and the hands that the student
has played come from tools/file-state.js."""
import json, os, re, subprocess, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build, test
import numpy as np
from PIL import Image

PART, PARTS = [int(x) for x in (sys.argv[1] if len(sys.argv) > 1 else '1/1').split('/')]; ONLY = sys.argv[2] if len(sys.argv) > 2 else '.'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Chance: every page gets the same cards and questions with each engine of one run at GitHub, so their pictures can be laid side by side. The next run gets others
CHANCE = r"""
{ let s = 0; window.startOver = page => { s = [...page].reduce((n, c) => Math.imul(n, 31) + c.charCodeAt(0) | 0, RUN); }; startOver("");
  Math.random = () => { s = s + 0x6d2b79f5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
"""

# The page walks through the school by itself. At every stop it says where its texts are and stands still for a picture. When it moves on it says "go", with the
# texts that were not still there in the same place: at a table a hand goes on in the meantime. A text that was drawn once more does not count either, even in the
# same place: it can have been on its way in when the picture was taken
TOUR = r"""
window.addEventListener("load", () => setTimeout(async () => {
  const tell = s => webkit.messageHandlers.update.postMessage("note " + s), wait = ms => new Promise(f => setTimeout(f, ms));
  if (!localStorage.getItem("tour")) { localStorage.setItem("tour", "1"); localStorage.setItem(SAVED, STUDENT); return location.reload(); }
  window.addEventListener("error", e => tell("ERROR " + e.message));
  // something that is cut off on purpose, like a word only for screen readers
  const cut = (e, x, y) => {
    for (; e && e !== document.body; e = e.parentElement) {
      const s = getComputedStyle(e), q = e.getBoundingClientRect(); if (s.overflow === "visible" && s.clip === "auto" && s.clipPath === "none") continue;
      if (x < q.left || x > q.right || y < q.top || y > q.bottom) return true;
    }
    return false;
  };
  // the Safari of 2023 does not know checkVisibility
  const shown = e => { if (e.checkVisibility) return e.checkVisibility({ opacityProperty: true, visibilityProperty: true }); if (getComputedStyle(e).visibility !== "visible") return false; for (; e; e = e.parentElement) if (getComputedStyle(e).opacity === "0") return false; return true; };
  const texts = () => {
    const out = [], walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), range = document.createRange(); out.from = [];
    for (let n; (n = walk.nextNode()) && out.length < 160;) {
      const t = n.data.trim(), e = n.parentElement; if (t.length < 2 || !e || !shown(e)) continue;
      range.selectNodeContents(n); const b = range.getClientRects()[0]; if (!b || b.width < 10 || b.height < 9 || b.left < 0 || b.right > innerWidth || b.top < 0 || b.bottom > innerHeight) continue;
      const x = b.left + Math.min(b.width, 30) / 2, y = b.top + b.height / 2, at = document.elementFromPoint(x, y); if (!at || cut(e, x, y)) continue;
      if (e.contains(at) || at.contains(e) && getComputedStyle(at).position !== "fixed") { out.push([Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height), t.slice(0, 24)]); out.from.push(n); }
    }
    return out;
  };
  // where the page is on the screen: one picture of a page in one color
  const mark = document.body.appendChild(document.createElement("div")); mark.style.cssText = "position:fixed;inset:0;z-index:99999;background:#f0f"; await wait(1200); tell("mark " + innerHeight); tell("engine " + ["text-wrap:pretty", "field-sizing:content", "text-box-trim:trim-both", "view-transition-name:x"].map(x => x.split(":")[0] + (CSS.supports(x) ? " yes" : " no")).join(", ")); await wait(2500); mark.remove();
  const stand = async (page, k) => {
    const now = texts(); tell("stop " + JSON.stringify({ page, k, w: innerWidth, h: innerHeight, texts: now })); await wait(700);
    const still = new Set(texts().map(String)); tell("go " + JSON.stringify(now.flatMap((t, i) => still.has(String(t)) && now.from[i].isConnected ? [] : [i]))); await wait(50);
  };
  // the file about the player: once empty, and from here on with the hands of some weeks
  if (PART === 1 && new RegExp(ONLY).test("file-empty")) { location.hash = "file"; await wait(1000); await stand("file-empty", 0); location.hash = ""; await wait(400); }
  HANDS.forEach(h => Dossier.hand({ kind: h.kind, T: { seats: [{ pos: 1 }] }, hands: [h] }, true)); tell("file " + await Dossier.Box.count());
  for (const page of (PAGES)().filter(x => new RegExp(ONLY).test(x)).filter((_, i) => i % PARTS === PART - 1)) {
    startOver(page); location.hash = page; await wait(1000);
    // a difficult hand is looked for first, and the table would come in the middle of a picture
    for (let i = 0; i < 60 && document.querySelector(".hd-wait"); i++) await wait(250);
    for (let k = 0; k < 6; k++) {
      const y = Math.round(k * innerHeight * .8), end = document.documentElement.scrollHeight - innerHeight; if (k && y - innerHeight * .8 >= end) break;
      if (k) { window.scrollTo({ top: y, behavior: "instant" }); await wait(380); }
      await stand(page, k);
    }
  }
  for (const [name, page, ...steps] of (OPENS).filter(x => new RegExp(ONLY).test("open-" + x[0])).filter((_, i) => i % PARTS === PART - 1)) {
    location.hash = "home"; await wait(400); startOver(name); location.hash = page; await wait(1000); let there = true; // two of them can be on the same page
    for (const step of steps) {
      if (step > 0) { await wait(step); continue; }
      const maybe = step[0] === "?", [what, words] = step.slice(maybe ? 1 : 0).split(" := "), find = () => [...document.querySelectorAll(what)].find(e => e.getClientRects().length && !e.disabled); let e;
      for (let i = 0; i < 40 && !(e = find()); i++) await wait(200);
      if (!e) { there = false; if (!maybe) tell(`ERROR open-${name}: there is no ${what}`); break; }
      e.scrollIntoView({ block: "center", behavior: "instant" }); if (words) { e.value = words; e.dispatchEvent(new Event("input", { bubbles: true })); } else e.click(); await wait(1100);
    }
    if (there) await stand("open-" + name, 0);
    document.querySelectorAll('[aria-label^="Close"], .sight.on').forEach(b => b.getClientRects().length && b.click()); document.querySelectorAll("dialog[open]").forEach(d => d.close());
  }
  tell("done");
}, 700));
"""

def tour():
    """The walk as a script for the page."""
    text = {}
    for name in ('state-real.json', 'pages.js'):
        with open(os.path.join(ROOT, 'tools', name), encoding='utf-8') as f: text[name] = f.read()
    saved, pages = re.search(r'exports\.saved = (".*?")', text['pages.js'])[1], re.search(r'^module\.exports = (.*?);\n', text['pages.js'], re.S | re.M)[1]
    opens = re.search(r'^module\.exports\.opens = (.*?\n\]);\n', text['pages.js'], re.S | re.M)
    hands = subprocess.run(['node', os.path.join(ROOT, 'tools', 'file-state.js'), '420', '45', '5'], check=True, capture_output=True, text=True).stdout.strip()
    return TOUR.replace('OPENS', opens[1] if opens else '[]').replace('SAVED', saved).replace('PAGES', pages).replace('PARTS', str(PARTS)).replace('PART', str(PART)).replace('ONLY', json.dumps(ONLY)).replace('STUDENT', json.dumps(text['state-real.json'])).replace('HANDS', hands)

def school():
    """The files of the school with the walk in its page. tools/walk.py takes them too."""
    files = build.site(); files['js/mac-test.js'] = tour().encode(); files['js/mac-chance.js'] = CHANCE.replace('RUN', str(int(os.environ.get('GITHUB_RUN_ID', '1')) % 1000003)).encode()
    files['index.html'] = files['index.html'].replace(b'<head>', b'<head><script src="js/mac-chance.js"></script>', 1).replace(b'</body>', b'<script src="js/mac-test.js"></script></body>')
    # the Macs at GitHub are set to "Reduce motion", and the engine from October 2024 takes them for a phone without a mouse. This walk sees the school the way most
    # people do on a Mac, with its normal movement and with a mouse
    for name in files:
        if name.endswith(('.css', '.js')): files[name] = re.sub(rb'\((hover: ?hover|pointer: ?fine)\)', b'(min-width: 1px)', re.sub(rb'\((prefers-reduced-motion: ?reduce|hover: ?none|pointer: ?coarse)\)', b'(max-width: 1px)', files[name]))
    return files

def blank(page, texts):
    """The numbers of the texts that the page says are there and that are not on its picture."""
    grey = np.asarray(page[0].convert('L')).astype(int); Z = page[1]; gone = []
    for i, (x, y, w, h, _) in enumerate(texts):
        c = grey[int(y * Z):int((y + h) * Z), int(x * Z):int((x + w) * Z)]
        if c.size and np.percentile(c, 99.5) - np.percentile(c, .5) < 16: gone.append(i)
    return gone

def small(page, stop):
    return page.resize((400, int(400 * stop['h'] / stop['w'])))

def sheets(seen, folder):
    """Saves the small pictures of all stops, 24 on a sheet, and says which one shows what."""
    for n in range(0, len(seen), 24):
        part = seen[n:n + 24]; w, h = part[0][1].size; print(f'SHEET walk-{PART}-{n // 24:02}.jpg', *(name for name, _ in part)); sheet = Image.new('RGB', (w * 4 + 12, (h + 4) * -(-len(part) // 4)), (90, 90, 90))
        for i, (_, im) in enumerate(part): sheet.paste(im, (i % 4 * (w + 4), i // 4 * (h + 4)))
        sheet.save(f'{folder}/walk-{PART}-{n // 24:02}.jpg', quality=70)

def picture():
    path = test.HOME + '/screen.png'; subprocess.run(['screencapture', '-x', path], check=True)
    return Image.open(path).convert('RGB')

def place(height):
    """Left, top and scale of the page on the screen, from a picture of the page in one color."""
    c = np.asarray(picture()).astype(int); on = (c[..., 0] > 180) & (c[..., 1] < 90) & (c[..., 2] > 180)
    xs, ys = np.nonzero(on.sum(0) > 200)[0], np.nonzero(on.sum(1) > 200)[0]
    return int(xs[0]), int(ys[0]), (int(ys[-1]) + 1 - int(ys[0])) / height

def standing(said):
    """What the page said about the stop where it stands right now, or None while it is on its way."""
    at = said.rfind('page: stop '); end = said.find('\n', at)
    return said[at + 11:end] if at >= 0 and end >= 0 and 'page: go' not in said[at:] else None

def moved(app, stop):
    """The numbers of the texts that did not stay where they were at this stop. The page says it when it goes on."""
    till = time.time() + 5
    while time.time() < till:
        said = app.said(); at = said.find('page: go ', said.rfind('page: stop ' + stop)); end = said.find('\n', at)
        if at >= 0 and end >= 0: return set(json.loads(said[at + 9:end]))
        time.sleep(.03)
    return set()

def main():
    test.tidy(); packed = build.pack(school(), '1.0.0', '2026-01-01'); path = test.copy(packed, 1, test.HOME + '/tour'); os.makedirs(test.PICTURES, exist_ok=True)
    texts = 0; bad = []; seen = []; where = last = None
    with test.Server():
        test.offer('1.0.0', packed)
        with test.App(path) as a:
            quiet = time.time()
            while 'page: done' not in a.said():
                time.sleep(.03); said = a.said(); stop = standing(said)
                if not where and 'page: mark ' in said: where = X, Y, Z = place(int(said.split('page: mark ')[1].split('\n')[0])); print(f'the page begins at {X}, {Y}, and one of its pixels is {Z:.2f} on the screen', flush=True)
                if time.time() - quiet > 60: bad.append('the walk stopped'); break
                if not stop or stop == last: continue
                last = stop; quiet = time.time(); im = picture()
                if standing(a.said()) != stop: continue  # the page went on in the meantime, so the picture shows something else
                s = json.loads(stop); name = f"{s['page']}-{s['k']}"; texts += len(s['texts'])
                page = im.crop((X, Y, X + int(s['w'] * Z), Y + int(s['h'] * Z))); seen.append((name, small(page, s))); gone = blank((page, Z), s['texts'])
                if gone: gone = [s['texts'][i][4] for i in sorted(set(gone) - moved(a, stop))]
                if gone: bad.append(f"{name}: {len(gone)} of {len(s['texts'])} texts are not on the screen: {gone[:6]}"); print('BAD  ' + bad[-1], flush=True); page.save(f'{test.PICTURES}/missing-{name}.jpg', quality=70)
            said = a.said(); print(re.search(r'page: (engine .*)', said)[1]); stops = said.count('page: stop '); bad += [line for line in said.split('\n') if 'page: ERROR' in line]
    test.tidy(); sheets(seen, test.PICTURES)
    if len(seen) < stops * .8: bad.append('this Mac was too slow, too many stops have no picture')
    print(f'{texts} texts at {len(seen)} of {stops} stops looked at'); print('\n'.join('BAD  ' + b for b in bad) or 'all good'); sys.exit(1 if bad else 0)

if __name__ == '__main__': main()
