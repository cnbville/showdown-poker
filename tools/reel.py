import subprocess, sys, os, re, glob
from PIL import Image, ImageDraw, ImageChops
# reel.py OUT.png film.mov… : every frame that differs from the one before, with its time
out, films = sys.argv[1], sys.argv[2:]; rows = []
for f in films:
    d = '/tmp/boxes/fr/' + os.path.basename(os.path.dirname(f)) + '-' + os.path.basename(f)[:-4]; os.makedirs(d, exist_ok=True)
    for x in glob.glob(d + '/*'): os.remove(x)
    info = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'frame=pts_time', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.split()
    subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vsync', '0', d + '/%04d.png'], check=True)
    last = None; keep = []
    for i, p in enumerate(sorted(glob.glob(d + '/*.png'))):
        im = Image.open(p).convert('RGB')
        if last is not None:
            df = ImageChops.difference(im, last).convert('L'); n = sum(df.histogram()[24:])
            if n < 25: continue
        keep.append((float(info[i].strip(',')) if i < len(info) else -1, im)); last = im
    rows.append((os.path.basename(f), len(info), keep))
W = 1500; y = 0; parts = []
for name, n, keep in rows:
    if not keep: continue
    w, h = keep[0][1].size; s = 1; per = max(1, W // (w + 6)); lines = (len(keep[:48]) + per - 1) // per
    im = Image.new('RGB', (W, 18 + lines * (h + 20)), (40, 40, 60)); dr = ImageDraw.Draw(im); dr.text((4, 3), f'{name}: {n} frames, {len(keep)} different', fill=(255, 220, 120))
    for i, (t, k) in enumerate(keep[:48]): x, yy = (i % per) * (w + 6), 18 + (i // per) * (h + 20); im.paste(k, (x, yy + 12)); dr.text((x + 2, yy), f'{t:.2f}', fill=(200, 255, 200))
    parts.append(im)
H = sum(p.size[1] for p in parts); big = Image.new('RGB', (W, H)); y = 0
for p in parts: big.paste(p, (0, y)); y += p.size[1]
big.save(out); print(out, big.size, [(r[0], r[1], len(r[2])) for r in rows])
