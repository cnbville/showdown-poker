#!/usr/bin/env python3
"""The walk of mac/painted.py through every page, and through everything that opens on a click, in the WebKit of this computer: no Mac, no waiting for GitHub.

  xvfb-run -a python3 tools/walk.py FOLDER [part/parts] [only these pages, a regular expression] [1200x657]
  tools/older.sh 2.44 xvfb-run -a python3 tools/walk.py FOLDER ...      the same in the WebKit of spring 2024 (2.46: December 2024)

It finds a page that stands still, an error in a script and a text that is not on the screen. The pictures in FOLDER are for tools/beside.py. It draws like Linux:
sliders, glass and letters look different on a Mac. What it needs: see tools/safari.py, and Pillow and NumPy."""
import functools, http.server, io, json, os, sys, tempfile, threading, time
os.environ['WEBKIT_DISABLE_COMPOSITING_MODE'] = '1'; sys.dont_write_bytecode = True
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, ROOT + '/mac')
if len(sys.argv) < 2: sys.exit(__doc__)
OUT, PART, ONLY, SIZE = (sys.argv[1:] + ['1/1', '.', '1200x657'][len(sys.argv) - 2:])[:4]; sys.argv = ['painted.py', PART, ONLY]
import gi, painted
gi.require_version('Gtk', '3.0'); gi.require_version('WebKit2', '4.1')
from gi.repository import GLib, Gtk, WebKit2
from PIL import Image

def serve():
    folder = tempfile.mkdtemp(prefix='school-')
    for name, data in painted.school().items():
        path = os.path.join(folder, name); os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, 'wb') as f: f.write(data)
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=folder)); threading.Thread(target=server.serve_forever, daemon=True).start()
    return f'http://127.0.0.1:{server.server_port}/index.html'

def main():
    os.makedirs(OUT, exist_ok=True); w, h = map(int, SIZE.split('x')); now = {}; seen = []; bad = []; stops = texts = 0; began = heard = time.time()
    def end(): Gtk.main_quit(); return False
    def shot(v, r, name):
        nonlocal texts
        c = v.get_snapshot_finish(r); data = io.BytesIO(); c.write_to_png(data); data.seek(0); page = Image.open(data).convert('RGB'); s = now[name]
        seen.append((name, painted.small(page, s))); texts += len(s['texts']); s['page_'] = page; s['gone'] = painted.blank((page, page.width / s['w']), s['texts']); judge(name)
    def judge(name):
        s = now[name]
        if 'gone' not in s or 'moved' not in s: return
        gone = [s['texts'][i][4] for i in s['gone'] if i not in s['moved']]
        if gone: bad.append(f"{name}: {len(gone)} of {len(s['texts'])} texts are not on the screen: {gone[:6]}"); s['page_'].save(f'{OUT}/missing-{name}.jpg', quality=80)
        del now[name]
    def told(_, r):
        nonlocal stops, heard, last
        said = r.get_js_value().to_string().removeprefix('note '); heard = time.time(); what, _, rest = said.partition(' ')
        if what == 'stop':
            s = json.loads(rest); last = f"{s['page']}-{s['k']}"; now[last] = s; stops += 1; view.get_snapshot(WebKit2.SnapshotRegion.VISIBLE, WebKit2.SnapshotOptions.NONE, None, shot, last)
        elif what == 'go' and last in now: now[last]['moved'] = set(json.loads(rest)); judge(last)
        elif what == 'ERROR': bad.append(said)
        elif what == 'engine': print(said)
        elif said == 'done': GLib.timeout_add(500, end)
    def alive():
        if time.time() - heard > 25: bad.append(f'the page stands still, after {last}'); return end()
        return True
    last = 'the start'; hear = WebKit2.UserContentManager(); hear.connect('script-message-received::update', told); hear.register_script_message_handler('update')
    view = WebKit2.WebView(user_content_manager=hear); view.set_size_request(w, h); window = Gtk.Window(); window.set_default_size(w, h); window.add(view); window.show_all()
    letters = Gtk.Settings.get_default()
    for k, v in (('gtk-xft-hinting', 0), ('gtk-xft-hintstyle', 'hintnone'), ('gtk-xft-antialias', 1), ('gtk-xft-rgba', 'none')): letters.set_property(k, v)
    GLib.timeout_add_seconds(3, alive); view.load_uri(serve()); Gtk.main(); painted.sheets(seen, OUT)
    v = WebKit2.get_major_version(), WebKit2.get_minor_version(), WebKit2.get_micro_version()
    print(f"WebKit {'.'.join(map(str, v))}: {texts} texts at {len(seen)} of {stops} stops in {time.time() - began:.0f} s"); print('\n'.join('BAD  ' + b for b in bad) or 'all good'); sys.stdout.flush(); os._exit(1 if bad else 0)

if __name__ == '__main__': main()
