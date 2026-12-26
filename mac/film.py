#!/usr/bin/env python3
"""Films single buttons in the app on a real Mac, with the real pointer. python3 mac/film.py motion|calm
GitHub's Macs are set to "Reduce motion": nothing else that runs there ever sees the normal movement. "motion" switches that off in the packed copy.
Needs build.py, painted.py and test.py beside it, and pillow and numpy. The films are in out/pictures/*.mov. Print them as base64 between "PICTURE name" and "END" and
tools/pictures.py takes them out of the log. It is meant for a branch try/..., it is no test."""
import json, os, re, subprocess, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
MOTION = sys.argv.pop(1) == 'motion'
import build, painted, test

C = r"""
#include <ApplicationServices/ApplicationServices.h>
#include <stdio.h>
int main(void) { char what[16]; double x, y; setbuf(stdout, NULL); CGEventSourceRef s = CGEventSourceCreate(kCGEventSourceStateHIDSystemState);
  while (scanf("%15s %lf %lf", what, &x, &y) == 3) { CGPoint p = CGPointMake(x, y); CGEventType t = what[0] == 'd' ? kCGEventLeftMouseDown : what[0] == 'u' ? kCGEventLeftMouseUp : kCGEventMouseMoved; CGEventRef e = CGEventCreateMouseEvent(s, t, p, kCGMouseButtonLeft); if (what[0] != 'm') CGEventSetIntegerValueField(e, kCGMouseEventClickState, 1); CGEventPost(kCGHIDEventTap, e); CFRelease(e); puts("ok"); } return 0; }
"""
# page, what to point at, 1: also press it. The film shows it at rest, with the pointer on it (1.6 s), pressed (2.5 s) and without the pointer again (3.6 s)
SPOTS = [['home', '.st-hero .st-btn.primary', 0], ['drill-table', '.action-bar .st-btn.primary', 0], ['table-home', '.st-btn.primary', 0], ['play', 'main .st-btn.primary', 0], ['lesson-start-ten-hands', '.opts .st-btn', 0], ['play', '.st-chips a:not([aria-current])', 0], ['train', 'a.drillcard', 0]]
TOUR = r"""
window.addEventListener("load", () => setTimeout(async () => {
  const tell = s => webkit.messageHandlers.update.postMessage("note " + s), wait = ms => new Promise(f => setTimeout(f, ms));
  if (!localStorage.getItem("tour")) { localStorage.setItem("tour", "1"); localStorage.setItem(SAVED, STUDENT); return location.reload(); }
  window.addEventListener("error", e => tell("ERROR " + e.message)); const until = async (f, ms) => { const end = performance.now() + ms; while (performance.now() < end) { if (f()) return true; await wait(15); } return false; };
  const mark = document.body.appendChild(document.createElement("div")); mark.style.cssText = "position:fixed;inset:0;z-index:99999;background:#f0f"; await wait(1200); tell("mark " + innerHeight); await wait(2500); mark.remove(); let n = 0;
  for (const [page, sel, press] of SPOTS) { location.hash = page; await wait(1100); const e = document.querySelector(sel); if (!e) { tell("missing " + page + " " + sel); continue; } e.scrollIntoView({ block: "center", behavior: "instant" }); await wait(500); const q = e.getBoundingClientRect(); let ended = false; const fin = () => { ended = true; }; window.addEventListener("keyup", fin);
    tell("film " + JSON.stringify({ id: ++n, page, sel, press, t: e.textContent.trim().slice(0, 24), box: [q.left, q.top, q.width, q.height].map(Math.round) })); await wait(6200); tell("then " + (e.isConnected ? getComputedStyle(e).color + " on " + getComputedStyle(e).backgroundColor + " hover " + e.matches(":hover") : "replaced")); window.removeEventListener("keyup", fin); }
  tell("done");
}, 700));
"""

def app():
    text = {}
    for name in ('state-real.json', 'pages.js'):
        with open(os.path.join(painted.ROOT, 'tools', name), encoding='utf-8') as f: text[name] = f.read()
    saved = re.search(r'exports\.saved = (".*?")', text['pages.js'])[1]; tour = TOUR.replace('SPOTS', json.dumps(SPOTS)).replace('SAVED', saved).replace('STUDENT', json.dumps(text['state-real.json']))
    files = build.site(); files['js/mac-test.js'] = tour.encode(); files['index.html'] = files['index.html'].replace(b'</body>', b'<script src="js/mac-test.js"></script></body>')
    if MOTION:   # GitHub's Macs are set to "Reduce motion". This is how the school looks on a Mac that is not
        for name in files:
            if name.endswith(('.css', '.js')): files[name] = files[name].replace(b'prefers-reduced-motion: reduce', b'prefers-reduced-motion: reduce) and (max-width: 1px').replace(b'prefers-reduced-motion:reduce', b'prefers-reduced-motion:reduce) and (max-width:1px')
    return build.pack(files, '1.0.0', '2026-01-01')

def main():
    test.tidy(); packed = app(); path = test.copy(packed, 1, test.HOME + '/tour'); os.makedirs(test.PICTURES, exist_ok=True)
    with open(test.HOME + '/pointer.c', 'w') as f: f.write(C)
    subprocess.run(['clang', '-O1', '-framework', 'ApplicationServices', '-o', test.HOME + '/pointer', test.HOME + '/pointer.c'], check=True); P = subprocess.Popen([test.HOME + '/pointer'], stdin=subprocess.PIPE, stdout=subprocess.PIPE, text=True)
    def point(what, x, y): P.stdin.write(f'{what} {x} {y}\n'); P.stdin.flush(); P.stdout.readline()
    where = None
    with test.Server():
        test.offer('1.0.0', packed)
        with test.App(path) as a:
            at = 0; quiet = time.time()
            while time.time() - quiet < 60:
                said = a.said(); i = said.find('page: ', at); j = said.find('\n', i) if i >= 0 else -1
                if i < 0 or j < 0: time.sleep(.01); continue
                line = said[i + 6:j]; at = j; quiet = time.time()
                if line.startswith('mark ') and not where: where = X, Y, Z = painted.place(int(line[5:])); point('m', X + 5, Y + 300); continue
                if line.startswith(('missing', 'ERROR', 'then')): print('   ', line, flush=True); continue
                if line == 'done': break
                if not line.startswith('film '): continue
                s = json.loads(line[5:]); x, y, w, h = s['box']; m = 26; name = f"{'move' if MOTION else 'calm'}-{s['id']:02}-{s['page']}"; f = f'{test.PICTURES}/{name}.mov'; print(name, s['t'], s['sel'], [X + x, Y + y, w, h], flush=True)
                r = subprocess.Popen(['screencapture', '-x', '-v', '-V', '4', '-R', f'{int(X + x - m)},{int(Y + y - m)},{int(w + 2 * m)},{int(h + 2 * m)}', f], stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT); time.sleep(1.6)
                cx, cy = (X + x + w - 20, Y + y + h - 6) if w > 60 else (X + x + w / 2, Y + y + h - 8); point('m', X + x - 14, cy); time.sleep(.05); point('m', cx, cy); time.sleep(.9)
                if s['press']: point('d', cx, cy); time.sleep(.08); point('u', cx, cy)
                time.sleep(1.1); point('m', X + 5, Y + 300)
                try: r.wait(timeout=6)
                except subprocess.TimeoutExpired: r.kill(); print('    the film did not end')
                print('   ', os.path.getsize(f) if os.path.exists(f) else 'no film', flush=True)
    test.tidy(); P.terminate()

if __name__ == '__main__': main()
