#!/usr/bin/env python3
"""Puts the page of the back room together in out/backroom/: its own files (page/) and, from the school itself, the style sheet and the rules, the players and the coach (site/).
So the room always plays with the newest rules of the school, and nothing in site/ knows about the room.

python3 backroom/build.py [folder]"""
import base64, json, os, shutil, sys
HERE = os.path.dirname(os.path.abspath(__file__)); SITE = os.path.join(os.path.dirname(HERE), 'site'); OUT = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.join(os.path.dirname(HERE), 'out', 'backroom')
# one place in mind.js: with two at the table a player who thinks takes the habits of duel.js before the flop. The opening charts in mind.js are made for bigger tables, and with them every second hand is thrown away
OLD = '  if (q.raises && q.eff > 0) {\n    const foe = st.last'
NEW = '  if (B.two && q.n === 2) { /* two at the table: duel.js */ } else if (q.raises && q.eff > 0) {\n    const foe = st.last'

def as_text(folder, to):
    """Every .bin (points, light, colors: plain numbers) becomes a list of lines in base64, <name>.bin.json. claude.ai does not pass on a .bin to everybody, and a .json it does. pack.js reads it."""
    for name in sorted(n for n in os.listdir(folder) if n.endswith('.bin')):
        with open(os.path.join(folder, name), 'rb') as f: b = f.read()
        with open(os.path.join(to, name + '.json'), 'w') as f: f.write('[\n' + ',\n'.join(json.dumps(base64.b64encode(b[i:i + 12000]).decode()) for i in range(0, len(b), 12000)) + '\n]\n')

def main():
    shutil.rmtree(OUT, ignore_errors=True); page = os.path.join(HERE, 'page'); shutil.copytree(page, OUT, ignore=shutil.ignore_patterns('*.bin')); as_text(os.path.join(page, 'data'), os.path.join(OUT, 'data')); shutil.copy(os.path.join(SITE, 'showtime.css'), OUT)
    for name in ('poker', 'table', 'schemes', 'bots', 'pairs', 'mind', 'talk', 'coach'):
        with open(os.path.join(SITE, 'js', name + '.js'), encoding='utf-8') as f: text = f.read()
        if name == 'mind':
            if text.count(OLD) != 1: sys.exit('mind.js has changed: look for the start of first() and put the line for two players in again (build.py)')
            text = text.replace(OLD, NEW)
        with open(os.path.join(OUT, 'rules', name + '.js'), 'w', encoding='utf-8') as f: f.write(text)
    size = sum(os.path.getsize(os.path.join(d, n)) for d, _, l in os.walk(OUT) for n in l); print(f'{OUT}: {sum(len(l) for _, _, l in os.walk(OUT))} files, {size / 1e6:.1f} MB')

if __name__ == '__main__': main()
