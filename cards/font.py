"""python3 cards/font.py: makes site/cards/mercury.woff2, the numbers, letters and suits of the Mercury deck as a small font.

The outlines are read from Mercury.js. So the index of a card stays text: sharp at every size, in the color of its suit, and every test that reads the
cards still reads them. Needs fontTools and brotli (pip install fonttools brotli). Only run it again when the deck itself changes."""
import os, re
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.recordingPen import DecomposingRecordingPen, RecordingPen
from fontTools.pens.reverseContourPen import ReverseContourPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.svgLib.path import parse_path

HERE = os.path.dirname(os.path.abspath(__file__))
DECK = open(os.path.join(HERE, 'Mercury.js'), encoding='utf-8').read()
CAP = 686             # the height of a capital, as in Archivo: the same size of type gives the same height
UP = CAP / 100        # an outline of the deck is 100 high
# how the deck sets its index: 2.22 wide and 2.34 high, the 10 narrower, the Q lower because of its tail; a suit is 1.59 wide and 1.65 high
WIDE, TEN, TAIL, PIP = 2.22 / 2.34, 1.91 / 2.34, 2.15 / 2.34, (1.59 / 1.65, 165 / 240 * 1000 / 100)


def table(name):
    body = DECK[DECK.index('const ' + name + '={'):]; body = body[:body.index('};')]
    return body


def contours(d, move=(1, 0, 0, 1, 0, 0)):
    """The single outlines of a path, each as a recording."""
    pen = RecordingPen(); parse_path(d, TransformPen(pen, move)); out, one = [], []
    for step in pen.value:
        one.append(step)
        if step[0] in ('closePath', 'endPath'): out.append(one); one = []
    return out


def points(contour):
    """A contour as a polygon, curves in 16 steps."""
    out, at = [], None
    for op, args in contour:
        if op in ('moveTo', 'lineTo'): at = args[0]; out.append(at)
        elif op in ('curveTo', 'qCurveTo'):
            p = (at, *args); n = len(p) - 1
            for i in range(1, 17):
                t, q = i / 16, [tuple(a) for a in p]
                for _ in range(n): q = [((1 - t) * a[0] + t * b[0], (1 - t) * a[1] + t * b[1]) for a, b in zip(q, q[1:])]
                out.append(q[0])
            at = args[-1]
    return out


def area(p): return sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(p, p[1:] + p[:1])) / 2


def inside(x, y, p):
    hit = False
    for (ax, ay), (bx, by) in zip(p, p[1:] + p[:1]):
        if (ay > y) != (by > y) and x < (bx - ax) * (y - ay) / (by - ay) + ax: hit = not hit
    return hit


def glyph(list_of_contours, sx, sy, shift=0):
    """The deck counts from the top of a letter down, a font from its foot up. What lies in an outline is a hole."""
    pen = TTGlyphPen(None); P = [points(c) for c in list_of_contours]
    for c, p in zip(list_of_contours, P):
        depth = sum(inside(*p[0], q) for q in P if q is not p)
        right = area(p) > 0                            # with y going down: clockwise. Turned over for the font it stays what the eye sees
        draw = Cu2QuPen(pen, .6, reverse_direction=False)
        out = TransformPen(draw, (sx, 0, 0, -sy, -shift * sx, CAP))
        if right != (depth % 2 == 0): out = ReverseContourPen(out)
        for op, args in c: getattr(out, op)(*args)
    return pen.glyph()


def build():
    ranks = {m[1]: (float(m[2]), m[3]) for m in re.finditer(r"(\w):\[(\d+),'([^']+)'\]", table('glyphs'))}
    suits = {m[1]: m[2] for m in re.finditer(r"(\w):'([^']+)'", table('corners'))}
    assert sorted(ranks) == sorted('A2345678TJQK') and sorted(suits) == sorted('cdhs'), 'another deck?'
    G, W, C = {'.notdef': TTGlyphPen(None).glyph()}, {'.notdef': 500}, {}
    def add(name, char, shape, width): G[name], W[name], C[ord(char)] = shape, round(width), name
    for r, (wide, d) in ranks.items():
        if r == 'T': continue
        add('rank' + r, r, glyph(contours(d), UP * WIDE, UP * (TAIL if r == 'Q' else 1)), wide * UP * WIDE)
    wide, d = ranks['6']; add('rank9', '9', glyph(contours(d, (-1, 0, 0, -1, 74, 100)), UP * WIDE, UP), wide * UP * WIDE)      # the 9 is the 6 upside down
    wide, d = ranks['T']; one, zero, hole = contours(d); gap = 49                                                            # the 10: its 1, and its 0 from 49 on
    add('rank1', '1', glyph([one], UP * TEN, UP), gap * UP * TEN); add('rank0', '0', glyph([zero, hole], UP * TEN, UP, gap), (wide - gap) * UP * TEN)
    for s, char in zip('shdc', '♠♥♦♣'): add('suit' + s, char, glyph(contours(suits[s]), PIP[1] * PIP[0], PIP[1]), 100 * PIP[1] * PIP[0])
    order = list(G); f = FontBuilder(1000, isTTF=True); f.setupGlyphOrder(order)
    # a suit followed by the sign for "as text, not as a picture" is the same suit
    f.setupCharacterMap(C, [(ord(c), 0xFE0E, None) for c in '♠♥♦♣'])
    f.setupGlyf(G); f.setupHorizontalMetrics({n: (W[n], G[n].xMin if G[n].numberOfContours else 0) for n in order})
    f.setupHorizontalHeader(ascent=878, descent=-210, lineGap=0)
    f.setupNameTable({'familyName': 'Mercury Deck', 'styleName': 'Regular'})
    f.setupOS2(sTypoAscender=878, sTypoDescender=-210, sTypoLineGap=0, usWinAscent=878, usWinDescent=210, sCapHeight=CAP, sxHeight=CAP, version=4, fsSelection=0xC0)
    f.setupPost(keepGlyphNames=False); f.font['head'].created = f.font['head'].modified = 3881520000      # the same file every time
    f.font.flavor = 'woff2'; to = os.path.join(HERE, '..', 'site', 'cards', 'mercury.woff2'); f.font.recalcTimestamp = False; f.save(to)
    print(len(order) - 1, 'signs,', os.path.getsize(to), 'bytes')


if __name__ == '__main__': build()
