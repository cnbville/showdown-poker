"""Lays the pictures of two engines side by side, the places that differ most in front: the older one on the left, the newest one on the right.
A browser leaves out what it does not know, without a word, and only a look at both shows it.

python3 tools/beside.py OUT OLDER OLDER ... -- NEWEST NEWEST ...     folders from tools/pictures.py. Needs Pillow and NumPy"""
import os, sys
import numpy as np
from PIL import Image
out, rest = sys.argv[1], sys.argv[2:]; cut = rest.index('--'); os.makedirs(out, exist_ok=True)

def stops(folders):
    """Every stop of a walk with its small picture."""
    found = {}
    for folder in folders:
        with open(os.path.join(folder, 'sheets.txt')) as f: lines = f.read().split('\n')
        for file, *names in (line.split() for line in lines if line):
            sheet = Image.open(os.path.join(folder, file)).convert('RGB'); high = sheet.height // -(-len(names) // 4)
            for i, name in enumerate(names): found[name] = sheet.crop((i % 4 * 404, i // 4 * high, i % 4 * 404 + 400, (i // 4 + 1) * high - 4))
    return found

def far(a, b):
    """How much the most different places differ. One picture may stand a few rows higher than the other."""
    h = min(a.height, b.height) // 8 * 8 - 16; one, two = (np.asarray(x.convert('L')).astype(np.float32) for x in (a, b)); least = 1e9
    for up in range(0, 17):
        m = np.abs(one[8:8 + h, :400] - two[up:up + h, :400]); m = np.minimum(m, 90).reshape(h // 8, 8, 50, 8).mean((1, 3)); least = min(least, float(np.sort(m.ravel())[-10:].mean()))
    return least

A, B = stops(rest[:cut]), stops(rest[cut + 1:]); both = sorted(((far(A[n], B[n]), n) for n in A if n in B), reverse=True)
print(len(both), 'stops in both,', len(set(A) ^ set(B)), 'in one only:', *sorted(set(A) ^ set(B))[:12])
for k in range(0, len(both), 8):
    part = both[k:k + 8]; h = max(A[n].height for _, n in part) + 6; sheet = Image.new('RGB', (1624, h * -(-len(part) // 2)), (150, 150, 150))
    for i, (_, n) in enumerate(part): sheet.paste(A[n], (i % 2 * 816, i // 2 * h)); sheet.paste(B[n], (i % 2 * 816 + 404, i // 2 * h))
    sheet.save(os.path.join(out, f'beside-{k // 8:02}.jpg'), quality=85); print(f'beside-{k // 8:02}.jpg', *(f'{n} {v:.0f}' for v, n in part))
