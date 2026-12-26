#!/usr/bin/env python3
"""The walk of painted.py with the web engine of another Safari: the app runs with Playwright's WebKit in place of the one of this Mac.

python3 mac/old.py <Playwright's version> [part/parts]     1.49.0-alpha-2024-11-01 brings an engine from just before
WebKit's repair of "Nested backdrop filters don't compute opaque backdrop root state correctly" (bug 282581, 6 November 2024). A Mac with macOS 15.2 has that fault too"""
import glob, os, subprocess, sys, time
VERSION = sys.argv.pop(1)
import painted, test

subprocess.run(['npx', '-y', f'playwright@{VERSION}', 'install', 'webkit'], check=True)
ENGINE = max(glob.glob(os.path.expanduser('~/Library/Caches/ms-playwright/webkit-*')), key=os.path.getmtime); print(ENGINE, os.listdir(ENGINE)[:40], flush=True)

class App(test.App):
    """The app, told to take its web engine from another folder."""
    def __enter__(self):
        ways = {k: ENGINE for k in ('DYLD_FRAMEWORK_PATH', 'DYLD_LIBRARY_PATH', '__XPC_DYLD_FRAMEWORK_PATH', '__XPC_DYLD_LIBRARY_PATH')}
        binary = glob.glob(self.path + '/Contents/MacOS/*')[0]; print(f'run {test.App.count}: {binary}', flush=True)
        self.process = subprocess.Popen([binary, '-feed', f'http://localhost:{test.Server.port}/latest/update.json'], env={**os.environ, **ways}, stderr=open(self.log, 'a')); time.sleep(4)
        for pid in self.pids() + [int(p) for p in subprocess.run(['pgrep', '-f', 'com.apple.WebKit.(WebContent|GPU)'], capture_output=True, text=True).stdout.split()]:
            L = [x.split()[-1] for x in subprocess.run(['lsof', '-p', str(pid)], capture_output=True, text=True).stdout.split('\n') if 'WebCore' in x or 'WebKit.framework' in x or 'WebKit2' in x]; print(pid, sorted(set(L))[:4], flush=True)
        return self
    def __exit__(self, *a): self.process.terminate(); time.sleep(1); self.process.kill()

test.App = App; painted.test.App = App
if __name__ == '__main__': painted.main()
