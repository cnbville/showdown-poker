#!/usr/bin/env python3
"""Once: does this Mac paint a page at all? A plain page and the school in a bare window of the web engine, with one part of the look after the other taken away,
the same in Safari, and what the system wrote down about it."""
import os, shutil, subprocess, sys, tempfile, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); HOME = tempfile.mkdtemp(prefix='why-'); OUT = ROOT + '/out/pictures'; os.makedirs(OUT, exist_ok=True)
shutil.copytree(ROOT + '/site', HOME + '/site')
open(HOME + '/site/simple.html', 'w').write('<!DOCTYPE html><meta charset="utf-8"><body style="margin:0;background:#fff;color:#000;font:40px Helvetica"><p>Plain words on white</p><button style="font:30px Helvetica">A button</button><div style="background:#c00;width:300px;height:80px;color:#fff">In a box</div><div style="border-radius:30px;background:linear-gradient(#0a0,#00a);width:300px;height:80px">Round</div>')
subprocess.run(['clang', '-fobjc-arc', '-Wno-everything', '-framework', 'Cocoa', '-framework', 'WebKit', '-framework', 'Metal', ROOT + '/mac/why.m', '-o', HOME + '/why'], check=True)
STYLE = lambda css: "const s = document.createElement('style'); s.textContent = `" + css + "`; document.head.append(s);"
SIMPLE = [';', "document.body.style.background = '#ff0';", "const d = document.createElement('div'); d.style.cssText = 'position:fixed;inset:0;background:#f0f'; document.body.append(d);"]
SCHOOL = [';', STYLE('*,*::before,*::after{animation:none!important;transition:none!important}'), STYLE('*,*::before,*::after{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}'),
          STYLE('*,*::before,*::after{filter:none!important;box-shadow:none!important;mask:none!important;-webkit-mask:none!important}'), STYLE('*,*::before,*::after{isolation:auto!important;overflow:visible!important;mix-blend-mode:normal!important}'),
          STYLE('*,*::before,*::after{position:static!important;transform:none!important;z-index:auto!important}'), STYLE('html,body{background:#fff!important}'), "document.querySelectorAll('link[rel=stylesheet]').forEach(l => l.remove());", "document.body.innerHTML = '<h1>Hello</h1>';"]
def picture(name):
    path = HOME + '/screen.png'; subprocess.run(['screencapture', '-x', path], check=True); im = Image.open(path).convert('RGB'); im.resize((900, int(900 * im.height / im.width))).save(f'{OUT}/{name}.jpg', quality=72)
def run(name, page, steps, *more):
    open(HOME + '/steps.txt', 'w').write('\n'.join(steps)); log = open(HOME + f'/{name}.txt', 'w'); p = subprocess.Popen([HOME + '/why', page, HOME + '/steps.txt', *more], stdout=log, stderr=subprocess.STDOUT); seen = 0; end = time.time() + 60
    while time.time() < end:
        time.sleep(.05); n = open(HOME + f'/{name}.txt').read().count('\nstep ')
        if n > seen: seen = n; time.sleep(.15); picture(f'{name}-{seen}')
        if p.poll() is not None: break
    p.kill(); print(f'----- {name}\n' + open(HOME + f'/{name}.txt').read(), flush=True)
picture('desk')
run('simple', HOME + '/site/simple.html', SIMPLE); run('simple-glass', HOME + '/site/simple.html', SIMPLE[:1], 'glass'); run('school', HOME + '/site/index.html', SCHOOL)
run('simple-own', HOME + '/site/simple.html', SIMPLE[:1], 'UseGPUProcessForDOMRenderingEnabled'); run('school-own', HOME + '/site/index.html', SCHOOL[:1], 'UseGPUProcessForDOMRenderingEnabled')
subprocess.run(['open', '-a', 'Safari', HOME + '/site/simple.html']); time.sleep(9); picture('safari-simple')
subprocess.run(['open', '-a', 'Safari', HOME + '/site/index.html']); time.sleep(7); picture('safari-school')
subprocess.run('log show --last 4m --style compact --predicate \'(process CONTAINS[c] "WebKit" OR process == "why" OR process == "Safari") AND (messageType == error OR messageType == fault)\' | cut -c1-330 | tail -90; system_profiler SPDisplaysDataType', shell=True)
