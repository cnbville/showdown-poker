"""Once: opens the finished app at a few pages and takes a picture of the screen for each of them."""
import importlib.util, json, os, shutil, subprocess, sys, time
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, here); spec = importlib.util.spec_from_file_location('mactest', here + '/test.py'); t = importlib.util.module_from_spec(spec); spec.loader.exec_module(t)
state = open(here + '/../tools/state-real.json').read()
t.tidy()
try:
    for name, page, more in [('you', 'you', ''), ('you-low', 'you', 'scrollTo(0, 620);'), ('tools', 'library-tools', ''), ('table', 'table-home', ''), ('practice', 'drill-table', 'setTimeout(() => document.querySelector("[data-tour]").click(), 900);'), ('ranks', 'lesson-start-ten-hands', 'setTimeout(() => document.querySelector(".ranks-btn").click(), 900);')]:
        saved = f'const st = {state}; for (const k in st) localStorage.setItem(k, typeof st[k] === "string" ? st[k] : JSON.stringify(st[k]));' if name.startswith('you') else ''
        script = f'window.addEventListener("load", () => setTimeout(() => {{ {saved} location.hash = {json.dumps(page)}; setTimeout(() => {{ {more} webkit.messageHandlers.update.postMessage("note there " + location.hash); }}, 900); }}, 300));'
        files = t.build.site(); files['js/mac-test.js'] = script.encode(); files['index.html'] = files['index.html'].replace(b'</body>', b'<script src="js/mac-test.js"></script></body>')
        app = t.copy(t.build.pack(files, '1.0.0', '2026-01-01'), 1, t.HOME + '/place')
        log = f'{t.HOME}/{name}.txt'; open(log, 'w').close(); subprocess.run(['open', '-n', '-F', '--stderr', log, app, '--args', '-feed', 'http://localhost:9/none.json'], check=True); end = time.time() + 40
        while 'note there' not in open(log).read() and 'there #' not in open(log).read() and time.time() < end: time.sleep(.3)
        time.sleep(3.5); t.picture(name); print('---', name, open(log).read(), flush=True); subprocess.run(['pkill', '-TERM', '-f', app + '/Contents/MacOS']); time.sleep(2)
finally: t.tidy(); shutil.rmtree(t.HOME, ignore_errors=True)
