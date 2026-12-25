"""Once: the app in /Applications, marked as a download that somebody allowed to run, takes a new version and replaces itself."""
import glob, importlib.util, os, plistlib, re, subprocess, sys, time
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, here); spec = importlib.util.spec_from_file_location('mactest', here + '/test.py'); t = importlib.util.module_from_spec(spec); spec.loader.exec_module(t)
def out(*a): return subprocess.run(a, capture_output=True, text=True).stdout.strip()
print('macOS', out('sw_vers', '-productVersion'), os.uname().machine, '|', out('csrutil', 'status')); t.tidy()
for flags in sys.argv[1:]:
    print(f'=== quarantine {flags}', flush=True); t.tidy(); t.App.count += 1; t.App.starts = t.App.saves = 0
    app = t.copy(t.version('1.0.0'), 1, '/Applications'); mark = f'{flags};{int(time.time()):x};Safari;11111111-2222-3333-4444-555555555555'
    if flags != 'none': subprocess.run(['xattr', '-r', '-w', 'com.apple.quarantine', mark, app], check=True)
    print('spctl:', subprocess.run(['spctl', '-a', '-vv', app], capture_output=True, text=True).stderr.strip()); print(out('ls', '-ld@', app))
    try:
        with t.Server():
            t.offer('1.0.0', t.version('1.0.0'))
            a = t.App(app); a.__enter__(); time.sleep(12); print(a.said()[:300], a.pids()); t.picture(f'{flags} 1 start')
            if not re.search('started 1.0.0', a.said()): print('it does not start'); [os.kill(p, 9) for p in a.pids()]; subprocess.run(['killall', 'CoreServicesUIAgent']); continue
            t.offer('1.0.1', t.version('1.0.1'), 2, t.copy(t.version('1.0.1'), 2, t.HOME + '/new')); a.hears(r'app 2 .*', 60); time.sleep(4); t.picture(f'{flags} 2 replaced'); a.hears('started 1.0.1', 40)
            print('\n'.join(l for l in a.said().splitlines() if 'saved' not in l)); a.__exit__(None)
            with open(app + '/Contents/Info.plist', 'rb') as f: print('level in /Applications now:', plistlib.load(f)['SchoolLevel'])
            print(out('ls', '-ld@', app)); print('spctl:', subprocess.run(['spctl', '-a', '-vv', app], capture_output=True, text=True).stderr.strip())
            b = t.App(app); b.__enter__(); time.sleep(12); t.picture(f'{flags} 3 second start'); print('\n'.join(l for l in b.said().splitlines() if 'saved' not in l)[:900], b.pids()); b.__exit__(None)
    except SystemExit as e: print('stopped:', e); print('\n'.join(l for l in a.said().splitlines() if 'saved' not in l)[-1500:]); [os.kill(p, 9) for p in a.pids()]
try:
    log = subprocess.run(['log', 'show', '--last', '5m', '--style', 'compact', '--predicate', 'process == "tccd" AND (eventMessage CONTAINS "AppBundles" OR eventMessage CONTAINS "school.showdown")'], capture_output=True, text=True, timeout=100).stdout
    print('--- system log'); print('\n'.join(l[:500] for l in log.splitlines()[:60]))
except subprocess.TimeoutExpired: print('the log takes too long')
t.tidy()
