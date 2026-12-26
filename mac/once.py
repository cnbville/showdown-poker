#!/usr/bin/env python3
"""Once: the light buttons on a real Mac with the fine pixels of a Retina display: at rest, while they grow, under the real mouse, after real double clicks,
and with the Tab key. Cut out of pictures of the screen, in full size."""
import json, os, subprocess, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.argv = [sys.argv[0], '1/1']
import painted, test
from PIL import Image
START = '  for (const page of (PAGES)()'; END = '  tell("done");'
a, z = painted.TOUR.index(START), painted.TOUR.index(END)
painted.TOUR = painted.TOUR[:a] + r'''
  const LIGHT = ".st-btn.primary, .st-tabs a[aria-current], .st-chips [aria-pressed=true], .st-btn.glass", rect = e => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height), e.textContent.trim().slice(0, 30), e.tagName + " " + e.className]; };
  const inside = e => { const r = e.getBoundingClientRect(); return e.offsetParent && r.top > 0 && r.bottom < innerHeight && r.left > 0 && r.right < innerWidth && r.width > 8; };
  tell("fonts " + [400, 600, 700, 800].map(w => document.fonts.check(`${w} 16px Archivo`)).join() + " scale " + devicePixelRatio + " look " + (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark") + " " + navigator.userAgent);
  const stop = async (page, k, texts, ms) => { tell("stop " + JSON.stringify({ page, k, w: innerWidth, h: innerHeight, texts })); await wait(ms); tell("go []"); await wait(80); };
  for (const page of ["home", "lesson-start-ten-hands", "play", "drill-ranks", "table-home", "you"]) {
    location.hash = page; await wait(1300); const all = [...document.querySelectorAll(LIGHT)].filter(inside), glass = all.filter(e => e.matches(".glass")), L = [...all.filter(e => !e.matches(".glass")).slice(0, 4), ...glass.slice(-1)]; if (!L.length) continue;
    const say = (k, ms) => stop(page, k, L.filter(e => e.isConnected).map(rect), ms);
    await say("rest", 900); L.forEach(e => { e.style.transform = "scale(1.04)"; }); await wait(60); await say("growing", 900); await wait(400); await say("grown", 900); L.forEach(e => { e.style.transform = ""; }); await wait(300); await say("mouse", 1900);
  }
  // fast double clicks: does the second click mark a word?
  for (const [page, times] of [["home", 1], ["play", 1], ["course-poker-from-zero", 1], ["lesson-start-ten-hands", 4], ["lesson-start-five-moves", 4], ["plan", 1], ["you", 1], ["library", 1], ["table-home", 1]]) {
    location.hash = page; await wait(1300);
    for (let i = 0; i < times; i++) { getSelection().removeAllRanges(); const e = [...document.querySelectorAll("main .st-btn.primary, main .st-chips a:not([aria-current]), main .st-btn.glass")].filter(inside)[0]; if (!e) { tell("no button on " + page); break; } const was = rect(e); await stop(page, "double", [was], 2100); tell(`marked on ${page} by "${was[4]}" (${was[5]}): ${JSON.stringify(String(getSelection()).slice(0, 80))}, now at ${location.hash}, the keyboard on ${document.activeElement.tagName} ${document.activeElement.className}`); await wait(200); }
  }
  // the Tab key
  location.hash = "play"; await wait(1200); for (let i = 0; i < 5; i++) { await stop("play", "tab", [], 900); const e = document.activeElement; tell(`tab ${i}: ${e.tagName} ${e.className} "${e.textContent.trim().slice(0, 20)}"`); if (e !== document.body) await stop("play", "tabbed" + i, [rect(e)], 800); }
''' + painted.TOUR[z:]

def js(code): subprocess.run(['osascript', '-l', 'JavaScript', '-e', 'ObjC.import("CoreGraphics"); const m = (t, x, y, n) => { const e = $.CGEventCreateMouseEvent($(), t, {x, y}, 0); if (n) $.CGEventSetIntegerValueField(e, 1, n); $.CGEventPost(0, e); }, key = (k, d) => $.CGEventPost(0, $.CGEventCreateKeyboardEvent($(), k, d)); ' + code], check=False)
def mouse(x, y): js(f'$.CGWarpMouseCursorPosition({{x:{x},y:{y}}}); m(5, {x}, {y}); m(5, {x + 1}, {y});')
def double(x, y): js(f'$.CGWarpMouseCursorPosition({{x:{x},y:{y}}}); m(5, {x}, {y}); delay(.15); m(1, {x}, {y}, 1); m(2, {x}, {y}, 1); delay(.11); m(1, {x}, {y}, 2); m(2, {x}, {y}, 2);')
def tab(): js('key(48, true); key(48, false);')

def walk(tag):
    global cut
    test.tidy(); packed = painted.app(); path = test.copy(packed, 1, test.HOME + '/tour'); os.makedirs(test.PICTURES, exist_ok=True); cut = []; where = last = None; whole = 0
    with test.Server():
        test.offer('1.0.0', packed)
        with test.App(path) as a:
            quiet = time.time()
            while 'page: done' not in a.said() and time.time() - quiet < 40:
                time.sleep(.03); said = a.said(); stop = painted.standing(said)
                if not where and 'page: mark ' in said:
                    try: where = X, Y, Z = painted.place(int(said.split('page: mark ')[1].split('\n')[0])); print('the page begins at', X, Y, 'and one of its pixels is', Z, flush=True)
                    except Exception as e: painted.picture().resize((1200, 750)).save(f'{test.PICTURES}/{tag}-screen.jpg'); print('page not found on the main screen', e); break
                if not stop or stop == last or not where: continue
                last = stop; quiet = time.time(); s = json.loads(stop); at = lambda t: (X / Z + t[0] + t[2] // 2, Y / Z + t[1] + t[3] // 2)
                if s['k'] == 'mouse' and len(s['texts']) > 1: mouse(*at(s['texts'][1])); time.sleep(.5)
                if s['k'] == 'double': double(*at(s['texts'][0])); time.sleep(.45)
                if s['k'] == 'tab': tab(); continue
                im = painted.picture()
                for x, y, w, h, t, css in s['texts']:
                    dx, dy = (150, 40) if s['k'] == 'double' else (14, 10)
                    cut.append((f"{s['page']} {s['k']}", im.crop((max(0, int(X + (x - dx) * Z)), max(0, int(Y + (y - dy) * Z)), int(X + (x + min(w, 330) + dx) * Z), int(Y + (y + h + dy) * Z))))); print(len(cut), s['page'], s['k'], repr(t), css)
                if s['k'] == 'rest' and whole < 6: whole += 1; im.crop((X, Y, X + int(s['w'] * Z), Y + int(s['h'] * Z))).save(f"{test.PICTURES}/{tag}-page-{s['page']}.jpg", quality=86)
            print('\n'.join(l for l in a.said().split('\n') if any(w in l for w in ('fonts', 'ERROR', 'marked', 'tab ', 'no button'))))
    test.tidy()
def sheets(tag):
    W = 2400; x = y = high = 0; pos = []
    for _, im in cut:
        if x + im.width > W: x = 0; y += high + 6; high = 0
        pos.append((x, y)); x += im.width + 6; high = max(high, im.height)
    for n in range(0, y + high, 1800):
        sheet = Image.new('RGB', (W, min(1800, y + high - n)), (150, 150, 150))
        for (_, im), (px, py) in zip(cut, pos): sheet.paste(im, (px, py - n))
        sheet.save(f'{test.PICTURES}/{tag}-buttons-{n // 1800}.jpg', quality=92)
    print(len(cut), 'pieces')

print('----- the screen as it is', flush=True); walk('plain'); sheets('plain')
subprocess.run(['clang', '-fobjc-arc', '-framework', 'Cocoa', 'mac/retina.m', '-o', test.HOME + '/retina'], check=True)
fine = subprocess.Popen([test.HOME + '/retina'], stdout=open(test.HOME + '/retina.txt', 'w'), stderr=subprocess.STDOUT)
for _ in range(40):
    time.sleep(.5)
    if 'ready' in open(test.HOME + '/retina.txt').read() or fine.poll() is not None: break
print(open(test.HOME + '/retina.txt').read(), flush=True); time.sleep(1)

print('----- fine pixels', flush=True); walk('fine'); sheets('fine'); fine.terminate()
