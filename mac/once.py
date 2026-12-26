#!/usr/bin/env python3
"""Once: what do the light buttons look like on a real Mac? Every kind of them at rest, a little larger as under the mouse, under the real mouse, with the
keyboard on it and pressed. Cut out of pictures of the screen, in full size, next to a dark button of the same page."""
import json, os, subprocess, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.argv = [sys.argv[0], '1/1']
import painted, test
from PIL import Image
START = '  for (const page of (PAGES)()'; END = '  tell("done");'
a, z = painted.TOUR.index(START), painted.TOUR.index(END)
painted.TOUR = painted.TOUR[:a] + r'''
  const LIGHT = ".st-btn.primary, .st-tabs a[aria-current], .st-chips [aria-pressed=true], .st-btn.glass", fonts = () => [400, 600, 700, 800].map(w => document.fonts.check(`${w} 16px Archivo`)).join();
  tell("fonts " + fonts() + " scale " + devicePixelRatio + " look " + (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark") + " " + navigator.userAgent);
  for (const page of ["home", "courses", "course-poker-from-zero", "lesson-start-ten-hands", "lesson-start-five-moves", "play", "table-home", "class", "you", "plan", "check", "watch", "climb", "drill-ranks", "exam-poker-from-zero", "library"]) {
    location.hash = page; await wait(1300); const all = [...document.querySelectorAll(LIGHT)].filter(e => { const r = e.getBoundingClientRect(); return e.offsetParent && r.top > 0 && r.bottom < innerHeight && r.left > 0 && r.right < innerWidth; }), glass = all.filter(e => e.matches(".glass")), L = [...all.filter(e => !e.matches(".glass")).slice(0, 5), ...glass.slice(-1)]; if (!L.length) continue;
    const say = async state => { const R = L.filter(e => e.isConnected).map(e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height), e.textContent.trim().slice(0, 30), `${s.color} on ${s.backgroundColor}, ${s.fontFamily.slice(0, 9)} ${s.fontWeight} ${s.fontStretch} ${s.fontSize}`]; }); tell("stop " + JSON.stringify({ page, k: state, w: innerWidth, h: innerHeight, texts: R })); await wait(state.startsWith("mouse") ? 1500 : 800); tell("go []"); await wait(60); };
    await say("rest"); L.forEach(e => { e.style.transform = "scale(1.04)"; }); await wait(60); await say("growing"); await wait(400); await say("grown"); L.forEach(e => { e.style.transform = ""; }); await wait(300);
    if (page === "home" || page === "play" || page === "plan") { await say("mouse"); L[1] && L[1].focus({ focusVisible: true }); await wait(200); await say("focus"); document.activeElement.blur(); }
  }
''' + painted.TOUR[z:]

def mouse(x, y):
    subprocess.run(['osascript', '-l', 'JavaScript', '-e', f'ObjC.import("CoreGraphics"); $.CGWarpMouseCursorPosition({{x:{x},y:{y}}}); $.CGEventPost(0, $.CGEventCreateMouseEvent($(), 5, {{x:{x},y:{y}}}, 0)); $.CGEventPost(0, $.CGEventCreateMouseEvent($(), 5, {{x:{x + 1},y:{y}}}, 0));'], check=False)

test.tidy(); packed = painted.app(); path = test.copy(packed, 1, test.HOME + '/tour'); os.makedirs(test.PICTURES, exist_ok=True); cut = []; where = last = None; whole = 0
with test.Server():
    test.offer('1.0.0', packed)
    with test.App(path) as a:
        quiet = time.time()
        while 'page: done' not in a.said() and time.time() - quiet < 40:
            time.sleep(.03); said = a.said(); stop = painted.standing(said)
            if not where and 'page: mark ' in said: where = X, Y, Z = painted.place(int(said.split('page: mark ')[1].split('\n')[0])); print('the page begins at', X, Y, 'and one of its pixels is', Z, flush=True)
            if not stop or stop == last or not where: continue
            last = stop; quiet = time.time(); s = json.loads(stop)
            if s['k'] == 'mouse' and len(s['texts']) > 1: x, y, w, h = s['texts'][1][:4]; mouse(X + x + w // 2, Y + y + h // 2); time.sleep(.5)
            im = painted.picture()
            for x, y, w, h, t, css in s['texts']:
                cut.append((f"{s['page']} {s['k']}", im.crop((int(X + (x - 14) * Z), int(Y + (y - 10) * Z), int(X + (x + min(w, 330) + 14) * Z), int(Y + (y + h + 10) * Z))))); print(s['page'], s['k'], repr(t), css)
            if s['k'] == 'rest' and whole < 7: whole += 1; im.crop((X, Y, X + int(s['w'] * Z), Y + int(s['h'] * Z))).save(f"{test.PICTURES}/page-{s['page']}.jpg", quality=88)
        print('\n'.join(l for l in a.said().split('\n') if 'fonts' in l or 'ERROR' in l))
test.tidy()
W = 1500; x = y = high = 0; pos = []
for _, im in cut:
    if x + im.width > W: x = 0; y += high + 6; high = 0
    pos.append((x, y)); x += im.width + 6; high = max(high, im.height)
for n in range(0, y + high, 1400):
    sheet = Image.new('RGB', (W, min(1400, y + high - n)), (150, 150, 150))
    for (_, im), (px, py) in zip(cut, pos): sheet.paste(im, (px, py - n))
    sheet.save(f'{test.PICTURES}/buttons-{n // 1400}.jpg', quality=93)
print(len(cut), 'pieces')
