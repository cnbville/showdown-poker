#!/usr/bin/env python3
"""Tries the app on this Mac, with a little server in the place of GitHub: it starts, takes new versions, goes back when one is broken, works without a
network, replaces itself, runs from a disk image, and fetches the big files of a room one by one. Run python3 mac/build.py first. Pictures of the screen go to
out/pictures/. With "rooms" behind it, it only tries the big files and the room, with "table" only what moves and what can be heard at a table, and whether the
hands of the player are still there after the next start.

The test works on a copy with an id of its own, so the school that is installed on this Mac and its progress are left alone."""
import functools, http.server, json, os, plistlib, re, shutil, signal, socketserver, subprocess, sys, tempfile, threading, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build

ID = build.SCHOOL['id'] + '.test'; HOME = tempfile.mkdtemp(prefix='school-'); SERVED = HOME + '/served'; PICTURES = os.path.join(build.OUT, 'pictures'); MADE = os.path.join(build.OUT, build.NAME + '.app')

# this script goes into every page of the test. It counts its starts in the same place where progress is kept, looks for new versions all the time, and says what it sees
WATCH = """
window.addEventListener("load", () => setTimeout(() => {
  const tell = s => webkit.messageHandlers.update.postMessage(s), start = +(localStorage.getItem("test-starts") || 0) + 1; localStorage.setItem("test-starts", start); let told = "";
  tell(`note VERSION start ${start} at ${location.hash || "#"} with ${document.querySelectorAll("#view *").length} parts, font ${document.fonts.check("16px Archivo")}, clipboard ${!!navigator.clipboard}, ${localStorage.getItem("test-saves") || 0} saves`);
  let n = +localStorage.getItem("test-saves") || 0; setInterval(() => { localStorage.setItem("test-saves", ++n); tell("note saved " + n); }, 200);
  if (TOUCHED) document.body.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
  // a page that keeps moving on just when the new version comes in: the web engine forgets the reload over it
  if (RESTLESS) { const show = Update.show; Update.show = s => { show(s); if (!s.ready) return; const end = Date.now() + 1500, go = () => { location.hash = location.hash === "#play" ? "home" : "play"; if (Date.now() < end) setTimeout(go); }; go(); }; }
  setInterval(() => {
    tell("look"); const b = document.getElementById("update-now"), card = document.getElementById("app-card"), seen = `${b ? "button" : "no button"}, ${card ? card.textContent.trim().replace(/\\s+/g, " ") : "no card"}`; if (seen !== told) tell("note VERSION sees " + (told = seen));
    if (b && !window.leaving) { window.leaving = true; setTimeout(() => { location.hash = "library"; }, 4000); }
  }, 1000);
  if (PAGE) location.hash = PAGE;
  // the room: its card says how far its files are. As soon as it can, this script goes in. The test then presses a key to sit down, and where that is not allowed, the script does it
  if (ROOM) { let was = "", since = 0; location.hash = "play"; setInterval(() => {
    const c = document.querySelector(".br-card"), f = document.querySelector("#backroom-win iframe"), t = c ? c.textContent.replace(/\\s+/g, " ").trim() : "none", sit = f && f.contentDocument && f.contentDocument.getElementById("sit");
    if (t !== was) tell("note VERSION card: " + (was = t)); if (c && c.href && !f) c.click(); if (!sit || !sit.offsetParent || !f.contentDocument.body.classList.contains("at-title")) return;
    if (!since) { since = Date.now(); tell("note VERSION at the table"); } else if (since > 1 && Date.now() - since > 6000) { since = 1; tell("note VERSION no key came"); sit.click(); }
  }, 250); }
  // the voice of Sol, the coach, lies beside the room (js/speak.js). As soon as its files are here, Sol says one sentence. Going into the room ends what is being said, so there are a few tries
  if (ROOM) { const wait = setInterval(async () => { if (!Speak.here()) return; clearInterval(wait); let yes = false; for (let i = 0; i < 8 && !yes; i++) { yes = await Speak.say(Sol.K.stories[0].t); await new Promise(r => setTimeout(r, 800)); } tell(`note VERSION Sol ${yes ? "speaks" : "is silent"}, sound ${Feel.about().state}`); }, 400); }
  // a hand at a table (js/feel.js): the first cards fly ten times slower, so that a picture can catch them. Then the hand goes on by itself, and the log says what was heard and what moved
  // And the file about the player (js/dossier.js): its hands lie in a database, and they have to be there again at the next start
  if (TABLE) { Dossier.Box.count().then(async n => { const at = await Dossier.where(); await Dossier.Box.add({ at: Date.now(), day: "2026-01-01", r: null, f: [], g: null, by: [] }); tell(`note VERSION the file: ${n} hands at the start, ${await Dossier.Box.count()} now, in a ${at}`); }).catch(e => tell("note VERSION the file does not open: " + e));
    const go = Element.prototype.animate; let moves = 0, slow = .1; Element.prototype.animate = function (...a) { const x = go.apply(this, a); if (this.closest(".tbl")) { moves++; x.playbackRate = slow; } return x; };
    location.hash = "table-home"; setTimeout(async () => { Tables.stop(); tell("note VERSION at a table"); await Feel.load(); setTimeout(() => {
      slow = 1; location.hash = "play"; Feel.change("music", true); setTimeout(() => { location.hash = "table-home"; const act = setInterval(() => { const b = document.querySelector('#tb-dock [data-act="call"], #tb-dock [data-go="next"]'); if (b) b.click(); }, 700);
        setTimeout(() => { clearInterval(act); const P = Air.now; tell(`note VERSION the place: ${Air.here() ? P ? `${P.key}, ${P.layers} go on, heard ${[...new Set(Air.heard)].join(" ")}` : "silent" : "its files are not here"}`); const R = Radio.now; tell(`note VERSION the music: ${R ? `${R.name}, a beat of ${Math.round(R.sec)} seconds` : "silent"}`); Tables.stop(); setTimeout(() => { const f = Feel.about(); tell(`note VERSION a hand: sound ${f.state}, its file begins after ${f.zero.toFixed(3)} seconds, ${f.heard.length} sounds, ${moves} movements, ${document.querySelectorAll(".feel .g").length} left over`); }, 1500); }, 14000); }, 300); }, 8000); }, 60); }
}, 300));
"""

def version(v, touched=False, page='', broken=False, restless=False, room=False, table=False, more=None):
    files = {**build.site(), **(more or {})}; files['js/mac-test.js'] = WATCH.replace('VERSION', v).replace('TOUCHED', json.dumps(touched)).replace('RESTLESS', json.dumps(restless)).replace('PAGE', json.dumps(page)).replace('ROOM', json.dumps(room)).replace('TABLE', json.dumps(table)).encode()
    files['index.html'] = files['index.html'].replace(b'</body>', b'<script src="js/mac-test.js"></script></body>')
    if broken: files['js/app.js'] = b'throw new Error("this version is broken")'
    return build.pack(files, v, '2026-01-01')

def copy(packed, level, folder, whole=False):
    """A copy of the finished app with another id, version and level. whole: with the big files inside, like the app in the disk image."""
    path = os.path.join(folder, build.NAME + '.app'); shutil.rmtree(path, ignore_errors=True); os.makedirs(folder, exist_ok=True); subprocess.run(['ditto', MADE, path], check=True)
    if not whole: shutil.rmtree(path + '/Contents/Resources/files', ignore_errors=True)
    with open(path + '/Contents/Resources/school.pack', 'wb') as f: f.write(packed)
    with open(path + '/Contents/Info.plist', 'rb') as f: info = plistlib.load(f)
    info.update(CFBundleIdentifier=ID, SchoolLevel=level)
    with open(path + '/Contents/Info.plist', 'wb') as f: plistlib.dump(info, f)
    build.sign(path); return path

def offer(v, packed, level=1, app=None, damaged=False, big=None):
    """What the server says is the newest release, built the same way as the real one. big: the files that come one by one, by their fingerprint."""
    os.makedirs(f'{SERVED}/{v}', exist_ok=True); os.makedirs(SERVED + '/latest', exist_ok=True)
    with open(f'{SERVED}/{v}/school.pack', 'wb') as f: f.write(packed)
    news = {'version': v, 'date': '2026-01-01', 'pack': build.part(f'{SERVED}/{v}/school.pack', f'../{v}/school.pack')}
    if damaged: news['pack']['sha256'] = '0' * 64
    if big is not None:
        news['files'] = '../files/'; os.makedirs(SERVED + '/files', exist_ok=True)
        for name, data in big.items():
            with open(f'{SERVED}/files/{name}', 'wb') as f: f.write(data)
    if app: build.zipped(app, f'{SERVED}/{v}/app.zip'); news['app'] = {'level': level, **build.part(f'{SERVED}/{v}/app.zip', f'../{v}/app.zip')}
    with open(SERVED + '/latest/new', 'w') as f: json.dump(news, f)
    os.replace(SERVED + '/latest/new', SERVED + '/latest/update.json')

class Quiet(http.server.SimpleHTTPRequestHandler):
    asked = []   # the big files that somebody asked for
    def log_message(self, *_): pass
    def log_request(self, *_): Quiet.asked += [self.path.rsplit('/', 1)[1]] if self.path.startswith('/files/') else []
class Local(http.server.ThreadingHTTPServer):
    def server_bind(self): socketserver.TCPServer.server_bind(self); self.server_name, self.server_port = self.server_address   # without looking for a name, which makes macOS ask for permission
class Server:
    port = 9   # until it runs: nobody answers there, like without a network
    def __enter__(self): self.s = Local(('127.0.0.1', 0), functools.partial(Quiet, directory=SERVED)); threading.Thread(target=self.s.serve_forever, daemon=True).start(); Server.port = self.s.server_port; return self
    def __exit__(self, *_): self.s.shutdown(); self.s.server_close()

# another web engine than the one of this Mac: the folder of a WebKit build, like the one that Playwright keeps for each version of Safari
ENGINE = os.environ.get('ENGINE'); OTHER = [x for k in ('DYLD_FRAMEWORK_PATH', 'DYLD_LIBRARY_PATH', '__XPC_DYLD_FRAMEWORK_PATH', '__XPC_DYLD_LIBRARY_PATH') for x in ('--env', f'{k}={ENGINE}')] if ENGINE else []

class App:
    """One run of the app, started the way a double click starts it."""
    count = 0; starts = 0; saves = 0
    def __init__(self, path): self.path = path; App.count += 1; self.log = f'{HOME}/run{App.count}.txt'; open(self.log, 'w').close()
    def __enter__(self): print(f'run {App.count}: {self.path}'); subprocess.run(['open', '-n', '-F', *OTHER, '--stderr', self.log, self.path, '--args', '-feed', f'http://localhost:{Server.port}/latest/update.json'], check=True); return self
    def __exit__(self, kind, *_):
        if kind: picture('failed'); print(self.said())
        asked = self.said()   # what the page has done until now has to be there the next time. It goes on for a blink, and what it does then may be lost
        for pid in self.pids(): os.kill(pid, signal.SIGTERM)
        end = time.time() + 10
        while self.pids() and time.time() < end: time.sleep(.1)
        if self.pids(): [os.kill(p, signal.SIGKILL) for p in self.pids()]; raise SystemExit('The app did not stop when it was asked to.')
        if kind: return
        # nothing that the page has saved may get lost: not with a new version, and not when the app is quit and opened again right away
        lines = self.said(); starts = [int(n) for n in re.findall(r' start (\d+) at ', lines)]; found = re.findall(r'(\d+) saves', lines); saved = re.findall(r'page: saved (\d+)', lines)
        # a start that was stopped before the page could report it leaves a gap; a number that comes again is lost progress
        if starts and (starts[0] <= App.starts or starts != list(range(starts[0], starts[0] + len(starts)))): raise SystemExit(f'Progress was lost: after {App.starts} starts came {starts}.\n{lines}')
        if found and int(found[0]) < App.saves - 2:   # two saves may fall into that blink
            raise SystemExit(f'Progress was lost: {App.saves} saves before, {found[0]} now.\n{lines}')
        App.starts = max([App.starts] + [int(n) for n in re.findall(r' start (\d+) at ', asked)]); App.saves = int(saved[-1]) if saved else App.saves; print(f'  ok   nothing lost in {App.starts} starts and {App.saves} saves')
    def pids(self): return [int(p) for p in subprocess.run(['pgrep', '-f', self.path + '/Contents/MacOS/'], capture_output=True, text=True).stdout.split()]
    def said(self):
        with open(self.log, encoding='utf-8', errors='replace') as f: return f.read()
    def hears(self, words, seconds=30):
        """Waits until the log of this run has these words (a regular expression)."""
        end = time.time() + seconds
        while time.time() < end:
            m = re.search(words, self.said())
            if m: print('  ok   ' + m[0].splitlines()[-1]); return m
            if time.time() > end - seconds + 5 and not self.pids(): raise SystemExit(f'The app is not running, while waiting for: {words}')
            time.sleep(.2)
        raise SystemExit(f'Waited {seconds} seconds for: {words}')
    def never(self, words):
        if re.search(words, self.said()): raise SystemExit(f'This should not have happened: {words}')
        print(f'  ok   not: {words}')

def picture(name):
    os.makedirs(PICTURES, exist_ok=True); subprocess.run(['screencapture', '-x', f'{PICTURES}/{name}.png'], stderr=subprocess.DEVNULL)

def key(code):
    """Presses a key, like a person. A page may not make a sound before that."""
    r = subprocess.run(['osascript', '-e', f'tell application "System Events" to key code {code}'], capture_output=True, text=True)
    if r.returncode: print('  the key could not be pressed:', r.stderr.strip())

def visit(app, name):
    """In the room: sits down and waits until it runs. GitHub's Macs with an Intel processor have no graphics chip, so it may be slow there, or say that it cannot be drawn."""
    chip = os.uname().machine == 'arm64'; patience = 60 if chip else 240; came = app.hears('back room: (ready after|no 3D).*', patience)
    if came[1] == 'no 3D' and not chip: time.sleep(1); picture(name); return
    app.hears('at the table', 30); time.sleep(1); key(36); said = app.hears(r'back room: (\d+) pictures a second.*', patience); picture(name)
    if 'sound running, music' not in said[0] or chip and int(said[1]) < 5: raise SystemExit('The room does not run as it should.')
    # the picture of the screen cannot tell: GitHub's Macs with macOS 26 show no drawing at all there, not even a red square in Safari (backroom/make/screen.py)
    if not 12 < int(re.search(r'light (-?\d+) of', said[0])[1]) < 200: raise SystemExit('The room is drawn too dark or too bright.')

def table():
    """What moves and what can be heard at a table. The Macs at GitHub are set to "Reduce motion", so this copy does not ask for it."""
    calm = {n: re.sub(rb'\(prefers-reduced-motion: ?reduce\)', b'(max-width: 1px)', d) for n, d in build.site().items() if n.endswith(('.css', '.js'))}
    app = copy(version('1.1.0', table=True, more=calm), 3, HOME + '/table', whole=True)
    with App(app) as a:
        a.hears('1.1.0 at a table'); time.sleep(1.5); picture('7 the cards fly'); time.sleep(1.5); picture('8 the cards are turned over'); said = a.hears(r'a hand: sound (\w+), its file begins after ([\d.]+) seconds, (\d+) sounds, (\d+) movements, (\d+) left over', 60)
        if said[1] != 'running' or not .01 < float(said[2]) < .2 or int(said[3]) < 10 or int(said[4]) < 30 or int(said[5]): raise SystemExit('The table does not move or sound as it should.')
        # the air of the place (js/air.js) and the music for whoever switches it on (js/radio.js): both lie inside this copy
        if build.ROOMS: a.hears(r'the place: kitchen, [1-9]\d* go on, heard \w+.*', 5); a.hears(r'the music: .+, a beat of 1\d\d seconds', 5); a.never(r'page: (warn |error )?(air|radio) ')
        a.never('page: .*feel'); file = a.hears(r'the file: (\d+) hands at the start, (\d+) now, in a (\w+)', 5); kept = int(file[2])
        if file[3] != 'database' or kept < 1: raise SystemExit('The hands of the player do not lie in a database.')
    with App(app) as a:
        file = a.hears(r'the file: (\d+) hands at the start, (\d+) now, in a (\w+)', 30)
        if int(file[1]) < kept: raise SystemExit('The hands of the player are gone after the next start.')

def tidy():
    subprocess.run(['defaults', 'delete', ID], stderr=subprocess.DEVNULL)
    for place in ('Application Support', 'WebKit', 'Caches', 'HTTPStorages'): shutil.rmtree(os.path.expanduser(f'~/Library/{place}/{ID}'), ignore_errors=True)
    shutil.rmtree(os.path.expanduser(f'~/Library/Saved Application State/{ID}.savedState'), ignore_errors=True)


def main():
    print('macOS', subprocess.run(['sw_vers', '-productVersion'], capture_output=True, text=True).stdout.strip(), os.uname().machine); tidy()
    app = copy(version('1.0.0', restless=True), 1, HOME + '/place')
    with Server():
        offer('1.0.0', version('1.0.0'))
        with App(app) as a:
            a.hears('started 1.0.0'); a.hears(r'1\.0\.0 start 1 at # with \d\d+ parts, font true, clipboard true'); a.hears('newest 1.0.0'); time.sleep(2); picture('1 first start'); a.never('kept')
            # a new version arrives while the app is open, and nobody has touched anything. It gets through although the page moves on in the same moment
            offer('1.0.1', version('1.0.1', touched=True)); a.hears('kept 1.0.1'); a.hears('started 1.0.1'); a.hears(r'1\.0\.1 start 2'); a.never('did not start')
            # somebody is using it now: the page only gets a button, and the switch comes with the next page
            offer('1.0.2', version('1.0.2')); a.hears('kept 1.0.2'); a.hears('1.0.1 sees button'); time.sleep(1.5); a.never('shows 1.0.2'); picture('2 a new version is ready'); a.hears('started 1.0.2'); a.hears(r'1\.0\.2 start 3 at #library')
            offer('1.0.3', version('1.0.3'), damaged=True); a.hears('looking failed: The download was damaged'); a.never('kept 1.0.3')
    with App(app) as a:   # no server, so no network
        a.hears('started 1.0.2'); a.hears(r'1\.0\.2 start 4'); a.hears('looking failed: GitHub did not answer')
    with Server():
        offer('1.0.4', version('1.0.4', broken=True))   # it came out while the app was closed, and it does not start
        with App(app) as a: a.hears('kept 1.0.4'); a.hears('page: .*this version is broken'); a.never('started 1.0.4'); a.hears('1.0.4 did not start', 40); a.hears(r'started 1\.0\.2[\s\S]*started 1\.0\.2|did not start[\s\S]*started 1\.0\.2'); time.sleep(3); assert a.said().count('kept 1.0.4') == 1
        with App(app) as a:
            a.hears('started 1.0.2'); time.sleep(3); a.never('1.0.4 did not start'); offer('1.0.5', version('1.0.5', page='you')); a.hears('started 1.0.5'); a.hears(r'1\.0\.5 sees no button, The Mac app.*Up to date'); picture('3 the card')
        # a newer app that is damaged: the old one stays, says so, and does not try the same one again
        broken = copy(version('1.0.5', page='you'), 2, HOME + '/broken')
        with open(broken + '/Contents/Resources/school.pack', 'ab') as f: f.write(b'x')
        offer('1.0.5', version('1.0.5', page='you'), 2, broken)
        with App(app) as a: a.hears('app 2 is damaged'); a.hears('1.0.5 sees .*Download the app')
        with App(app) as a: a.hears('app 2 did not work before'); a.hears('1.0.5 sees .*Download the app'); a.never('app 2 is damaged')
        with open(app + '/Contents/Info.plist', 'rb') as f: assert plistlib.load(f)['SchoolLevel'] == 1
        # a good one takes the place of the old app and runs from the next start on
        offer('1.0.6', version('1.0.6', page='you'), 3, copy(version('1.0.6', page='you'), 3, HOME + '/new'))
        with App(app) as a: a.hears('kept 1.0.6'); a.hears('app 3 is in its place'); a.hears('started 1.0.6')
        with open(app + '/Contents/Info.plist', 'rb') as f: assert plistlib.load(f)['SchoolLevel'] == 3
        subprocess.run(['codesign', '--verify', '--deep', '--strict', app], check=True)
        with App(app) as a: a.hears('started 1.0.6'); a.hears('newest 1.0.6'); time.sleep(2); a.never('app 3')
        # an app that is started from its disk image can not replace itself, but the school in it is kept up to date all the same
        copy(version('1.0.0'), 1, HOME + '/image'); image = HOME + '/test.dmg'; build.image(f'{HOME}/image/{build.NAME}.app', image); mounted = HOME + '/mounted'; os.makedirs(mounted)
        subprocess.run(['hdiutil', 'attach', '-readonly', '-nobrowse', '-quiet', '-mountpoint', mounted, image], check=True)
        try:
            with App(f'{mounted}/{build.NAME}.app') as a: a.hears('started 1.0.6'); a.hears('app 3 has to be downloaded by hand'); a.hears('1.0.6 sees .*Download the app'); picture('4 from the disk image')
        finally: subprocess.run(['hdiutil', 'detach', '-force', '-quiet', mounted])
    if build.ROOMS: rooms()
    if 'js/feel.js' in build.site(): table()
    print('all good')

def rooms():
    """The big files: fetched one by one and kept, a room that works without a network, and a new version that brings only what is new in it."""
    big = {build.fingerprint(data): data for data in build.big(build.site()).values()}; kept = os.path.expanduser(f'~/Library/Application Support/{ID}/files')
    def here(): return sorted(os.listdir(kept)) if os.path.isdir(kept) else []
    app = copy(version('1.0.7', room=True), 3, HOME + '/room')
    with Server():
        offer('1.0.7', version('1.0.7', room=True), big=big)
        with App(app) as a: a.hears('1.0.7 has all its big files', 60); a.hears('1.0.7 card: .*Vera is waiting'); assert here() == sorted(big) == sorted(Quiet.asked), 'every big file once'; visit(a, '5 the back room'); a.hears('Sol speaks, sound running')
    with App(app) as a: a.hears('looking failed: GitHub did not answer'); a.never('1.0.7 has all its big files'); visit(a, '6 the back room without a network'); a.hears('Sol speaks, sound running')
    # a version with one more big file. This Mac has everything, so the new version waits until the new file is here too
    new = os.urandom(300000); name = build.fingerprint(new); more = {'backroom/data/new.png': new}; Quiet.asked.clear(); old, young = kept + '/' + 'a' * 64, kept + '/' + 'b' * 64
    for path in (old, young): open(path, 'w').close()
    os.utime(old, (0, 0))
    with Server():
        offer('1.0.8', version('1.0.8', more=more), big=big); open(f'{SERVED}/files/{name}', 'wb').write(b'x' * len(new))
        with App(app) as a:
            a.hears('looking failed: The download was damaged'); a.never('kept 1.0.8'); assert name not in here()
            offer('1.0.8', version('1.0.8', more=more), big={name: new}); a.hears('kept 1.0.8'); a.hears('started 1.0.8'); assert name in here() and set(Quiet.asked) == {name}, 'only the new file'
            time.sleep(1); assert os.path.basename(old) not in here() and os.path.basename(young) in here(), 'what nobody needs goes after a while'
    # the app from the disk image has everything inside. When it replaces itself, all of it stays on this Mac
    shutil.rmtree(kept); app = copy(version('1.0.9', room=True), 3, HOME + '/whole', whole=True)
    with App(app) as a: a.hears('1.0.9 card: .*Vera is waiting'); a.hears('back room: (ready after|no 3D)', 60); assert not here(), 'nothing was fetched'
    with Server():
        offer('1.0.9', version('1.0.9'), 4, copy(version('1.0.9'), 4, HOME + '/slim'), big={})
        with App(app) as a: a.hears('app 4 is in its place', 60); assert here() == sorted(big), 'the big files were kept'
    assert not os.path.exists(app + '/Contents/Resources/files')
    with App(app) as a: a.hears('started 1.0.9'); a.never('has all its big files')

if __name__ == '__main__':
    part = {'rooms': rooms, 'table': table}.get(' '.join(sys.argv[1:]))
    try: main() if not part else (tidy(), part(), print('all good'))
    finally: tidy(); shutil.rmtree(HOME, ignore_errors=True)
