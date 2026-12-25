"""Once: the soft lights on a real Mac, with the blur and without it."""
import json, os, subprocess, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build, test, painted

PAGES = ['you', 'lesson-start-how-you-win', 'table-home', 'library-tools', 'plan', 'sprint', 'deck', 'daily', 'climb', 'home']
def app(css):
    with open(os.path.join(painted.ROOT, 'tools', 'state-real.json'), encoding='utf-8') as f: student = f.read()
    tour = painted.TOUR.replace('SAVED', '"showdown-school"').replace('PAGES', '() => ' + json.dumps(PAGES)).replace('PARTS', '1').replace('PART', '1').replace('STUDENT', json.dumps(student)).replace('await wait(1000)', 'await wait(2500)').replace('await wait(700)', 'await wait(1200)')
    files = build.site(); files['school.css'] += css; files['js/mac-test.js'] = tour.encode(); files['index.html'] = files['index.html'].replace(b'</body>', b'<script src="js/mac-test.js"></script></body>')
    return build.pack(files, '1.0.0', '2026-01-01')

os.makedirs(test.PICTURES, exist_ok=True)
with open(os.path.join(painted.ROOT, 'mac', 'room-lights.css'), 'rb') as f: NEW = f.read()
print('macOS', subprocess.run(['sw_vers', '-productVersion'], capture_output=True, text=True).stdout.strip(), os.uname().machine)
for name, css in (('before', b''), ('after', b'\n' + NEW)):
    test.tidy(); packed = app(css); path = test.copy(packed, 1, test.HOME + '/' + name); where = last = None; n = 0; test.App.starts = 0
    with test.Server():
        test.offer('1.0.0', packed); a = test.App(path); a.__enter__(); end = time.time() + 400
        while 'page: done' not in a.said() and time.time() < end:
            time.sleep(.03); said = a.said(); stop = painted.standing(said)
            if not where and 'page: mark ' in said: where = X, Y, Z = painted.place(int(said.split('page: mark ')[1].split('\n')[0]))
            if not stop or stop == last: continue
            last = stop; im = painted.picture(); s = json.loads(stop)
            if painted.standing(a.said()) != stop: continue
            page = im.crop((X, Y, X + int(s['w'] * Z), Y + int(s['h'] * Z))); w = 1000; page.resize((w, int(w * s['h'] / s['w']))).save(f"{test.PICTURES}/{name}-{s['page']}-{s['k']}.jpg", quality=88, subsampling=0); n += 1
        print(name, n, 'pictures', where); subprocess.run(['pkill', '-TERM', '-f', path + '/Contents/MacOS/']); time.sleep(2)
test.tidy()
