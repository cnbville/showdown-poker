#!/usr/bin/env python3
"""Does an app that is already installed get what was built here, before anybody else gets it? Puts the newest release into Applications, the way a person does it,
and offers it the new version from a little server on this Mac that is laid out like GitHub. The app has to show it, replace itself if it has to, and fetch the big
files of the rooms. After that it has to start without a network.

  python3 mac/ahead.py [--cut] [4.0.0]     --cut: this whole Mac has no network for the last part, and somebody goes into the rooms then. 4.0.0: the same with this older release

Run python3 mac/build.py first. Only for GitHub's Macs, because it uses the real app and the place where it keeps the progress."""
import json, os, shutil, subprocess, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import arrive, build, test

def served(new):
    """What was built, at the addresses it will have on GitHub."""
    root = test.SERVED + '/releases'; there = f"{root}/download/v{new['version']}"
    for folder in (root + '/latest/download', there): os.makedirs(folder)
    shutil.copy(build.OUT + '/update.json', root + '/latest/download'); shutil.copy(build.OUT + '/school.pack', there); shutil.copy(f'{build.OUT}/{build.FILE}.zip', there)
    if 'files' in new: shutil.copytree(build.OUT + '/files', root + '/download/files')

def says(text):
    r = subprocess.run(['osascript', '-e', text], capture_output=True, text=True)
    if r.returncode: print('  not allowed or not there:', r.stderr.strip())

def visit(name):
    """Goes into every room the way a person does it: with the menu, and Return to sit down."""
    def during(log):
        def wait(words, seconds):
            end = time.time() + seconds
            while words not in log() and time.time() < end: time.sleep(.2)
            return words in log()
        wait('started ', 30); time.sleep(4)
        for title, page in [(e[0], e[1]) for group in build.SCHOOL['menu'] for e in group if e[1] in build.ROOMS]:
            says(f'tell application "System Events" to tell process "{build.NAME}" to click menu item "{title}" of menu 1 of menu bar item "Go" of menu bar 1')
            if wait('ready after', 60): time.sleep(3); test.picture(f'{name}, the door'); test.key(36); wait('pictures a second', 60); test.picture(f'{name}, at the table')
            else: test.picture(f'{name}, no room')
    return during

class Cut:
    """No network for this Mac, for two minutes at the most."""
    def __enter__(self):
        subprocess.Popen(['sh', '-c', 'sleep 120; sudo -n pfctl -d'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); subprocess.run(['sudo', '-n', 'pfctl', '-ef', '-'], input='block drop quick on ! lo0 all\n', text=True, capture_output=True)
        if not subprocess.run(['curl', '-sm', '5', '-o', '/dev/null', 'https://github.com']).returncode: self.__exit__(); sys.exit('The network is still there.')
        print('--- this Mac has no network now', flush=True)
    def __exit__(self, *_): subprocess.run(['sudo', '-n', 'pfctl', '-d'], capture_output=True); print('--- the network is back', flush=True)

if __name__ == '__main__':
    if not os.environ.get('CI'): sys.exit("This is for GitHub's Macs. It would use the school that is installed here.")
    cut, older = '--cut' in sys.argv, [a for a in sys.argv[1:] if not a.startswith('-')]; new = json.loads(build.read(build.OUT, 'update.json')); v, last = new['version'], new['app']['level']; old = older[0] if older else build.newest()['version']
    arrive.install(old); whole = arrive.level() < last; print(f'{old} is installed, {v} was built here{", and the app has to replace itself" if whole else ""}', flush=True); served(new); room = ['back room: ready after', 'pictures a second'] if cut and build.ROOMS and os.uname().machine == 'arm64' else []
    with test.Server():
        feed = f'http://localhost:{test.Server.port}/releases/latest/download/update.json'
        arrive.start('first start', f'shows {old}', f'newest {v}', f'kept {v}', f'started {v}', *([f'app {last} is in its place'] if whole else []), feed=feed)
        if arrive.level() < last: sys.exit('The app that is installed is still the old one')
        arrive.start('second start', f'started {v}', f'newest {v}', *([f'{v} has all its big files'] if 'files' in new else []), feed=feed, seconds=120)
    def alone(): arrive.start('without a network', f'started {v}', 'looking failed: GitHub did not answer', *room, feed=feed, seconds=30, during=visit('without a network') if room else None)
    if cut:
        with Cut(): alone()
    else: alone()
    print('all good')
