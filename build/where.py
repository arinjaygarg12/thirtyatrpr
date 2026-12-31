# Outlines of the buildings classes are held in, as real coordinates, for the Android app's attendance (build/where.json, put into the page by splice.py).
# Read off the block campus: the tall blocks of each building, then the hull around them. Run after blockworld.py moves a building.
import json, math, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D = json.load(open(ROOT + '/public/home/campus.json')); NX, NY = D['nx'], D['ny']; N = 256 * 2 ** 18
H = [];
for i in range(0, len(D['hgt']), 2): H += [D['hgt'][i]] * D['hgt'][i + 1]
xy = lambda a, o: ((o + 180) / 360 * N, (1 - math.asinh(math.tan(math.radians(a))) / math.pi) / 2 * N); OX, OY = map(math.floor, xy(30.9735, 76.4590))
def ll(cx, cy): X, Y = OX + cx * 6, OY + 140 + cy * 6; return [round(math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * Y / N)))), 5), round(X / N * 360 - 180, 5)]   # the other way round from cellOf in home.js
def hull(p):
    p = sorted(set(p)); out = []
    for q in (p, p[::-1]):
        h = []
        for a in q:
            while len(h) > 1 and (h[-1][0] - h[-2][0]) * (a[1] - h[-2][1]) - (h[-1][1] - h[-2][1]) * (a[0] - h[-2][0]) <= 0: h.pop()
            h.append(a)
        out += h[:-1]
    return out
# Which part of the campus map each one stands in: blocks from the left, from the top.
BOX = {'lhc': (392, 175, 418, 197), 'aud': (433, 175, 452, 211), 'cse': (509, 137, 531, 156), 'ee': (475, 145, 502, 166), 'me': (380, 147, 407, 167), 'chem': (347, 139, 375, 160), 'sab': (458, 176, 508, 221), 'senate': (414, 149, 435, 158)}
BOX['tink'] = BOX['sab']; W = {}
for k, (x0, y0, x1, y1) in BOX.items():
    p = D['places'][k]; seen = {(x, y) for x in range(x0, x1) for y in range(y0, y1) if H[y * NX + x] >= 2}
    h = hull([(a + i, b + j) for a, b in seen for i in (0, 1) for j in (0, 1)]); m = [(max(q[i] for q in h) - min(q[i] for q in h)) * 3.07 for i in (0, 1)]
    print(k, len(seen), 'blocks', [round(v) for v in m], 'm', len(h), 'corners'); W[k] = {'name': p[0], 'at': [v for q in h for v in ll(*q)]}
json.dump(W, open(ROOT + '/build/where.json', 'w'), separators=(',', ':'))
