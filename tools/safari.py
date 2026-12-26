#!/usr/bin/env python3
"""The school in the engine of Safari and of the Mac app, on Linux, so a flaw that Chromium does not have shows up without a Mac.

  xvfb-run -a python3 tools/safari.py 393x660                               every page: does every text fit? (the look of tools/t/boxes.js)
  xvfb-run -a python3 tools/safari.py 393x660 lesson-og-lowball low.png     a picture of one page (then also: a word on it that has to be in the middle)

Needs, on Ubuntu: apt-get install xvfb libwebkit2gtk-4.1-0 gir1.2-webkit2-4.1 python3-gi python3-gi-cairo, and the Python that belongs to the system.
It takes the files as the Mac app has them, with the font inside. Blurred glass, the sharpness of letters and films still need a real Mac (mac/painted.py)."""
import functools, http.server, json, os, re, sys, tempfile, threading
os.environ['WEBKIT_DISABLE_COMPOSITING_MODE'] = '1'; sys.dont_write_bytecode = True
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, ROOT + '/mac')
import build, gi
gi.require_version('Gtk', '3.0'); gi.require_version('WebKit2', '4.1')
from gi.repository import GLib, Gtk, WebKit2

def serve():
    """The files in a folder of their own, behind an address of their own."""
    folder = tempfile.mkdtemp(prefix='school-')
    for name, data in build.site().items():
        path = os.path.join(folder, name); os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, 'wb') as f: f.write(data)
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=folder)); threading.Thread(target=server.serve_forever, daemon=True).start()
    return f'http://127.0.0.1:{server.server_port}/index.html'

def script(page, word):
    read = lambda name: open(os.path.join(ROOT, 'tools', name), encoding='utf-8').read(); wait = lambda ms: f'await new Promise(r => setTimeout(r, {ms}));'
    if page: return f'''location.hash = {json.dumps(page)}; {wait(900)} await document.fonts.ready; const w = {json.dumps(word)};
        const e = w && [...document.querySelectorAll("main *")].filter(x => x.textContent.includes(w)).pop(); if (e) e.scrollIntoView({{ block: "center" }}); return w && !e ? "This word is not on the page" : "";'''
    look = re.search(r'^const look = (.+?^\});$', read('t/boxes.js'), re.S | re.M).group(1); pages = re.search(r'^module\.exports = (.+?\]);$', read('pages.js'), re.S | re.M).group(1)
    return f'''await document.fonts.ready; const look = {look}, L = ({pages})(), out = []; for (const h of L) {{ location.hash = h; {wait(170)} look().forEach(x => out.push(h + ": " + x)); }}
        return L.length + " pages at " + innerWidth + "x" + innerHeight + ": " + (out.length ? out.length + " places where text does not fit\\n" + out.join("\\n") : "every text fits its box");'''

def main():
    if len(sys.argv) < 2 or len(sys.argv) == 3: sys.exit(__doc__)
    size, page, picture, word = (sys.argv[1:] + [None] * 3)[:4]; w, h = map(int, size.split('x')); result = []
    letters = Gtk.Settings.get_default()
    for k, v in (('gtk-xft-hinting', 0), ('gtk-xft-hintstyle', 'hintnone'), ('gtk-xft-antialias', 1), ('gtk-xft-rgba', 'none')): letters.set_property(k, v)
    view = WebKit2.WebView.new_with_context(WebKit2.WebContext.new_ephemeral()); view.set_size_request(w, h); window = Gtk.Window(); window.set_default_size(w, h); window.add(view); window.show_all()
    def shot(): view.get_snapshot(WebKit2.SnapshotRegion.VISIBLE, WebKit2.SnapshotOptions.NONE, None, lambda v, r: (v.get_snapshot_finish(r).write_to_png(picture), Gtk.main_quit())); return False
    def done(v, r):
        try: result.append(v.call_async_javascript_function_finish(r).to_string())
        except GLib.Error as e: result.append('This went wrong on the page: ' + e.message)
        if picture: GLib.timeout_add(500, shot)
        else: Gtk.main_quit()
    def go(): view.call_async_javascript_function(script(page, word), -1, None, None, None, None, done); return False
    view.connect('load-changed', lambda v, e: e == WebKit2.LoadEvent.FINISHED and GLib.timeout_add(600, go)); view.load_uri(serve()); GLib.timeout_add_seconds(160, lambda: (result.append('This took too long'), Gtk.main_quit())); Gtk.main()
    print('\n'.join(x for x in result if x)); sys.exit(0 if all(not x or x.endswith('every text fits its box') for x in result) else 1)

if __name__ == '__main__': main()
