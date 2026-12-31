# The Main Gate and what stands before it, and Cafe Backyard across the highway. From Google Maps' satellite view of 2026 (places and sizes),
# the institute's own photo of the emblem and four towers, and the cafe's photos. The emblem's raised stone itself is drawn by world.js.
import math
import numpy as np
E = dict(x=1546.6, y=121.1, r=1.908, h=.62, tilt=12)   # the disc: its middle on the map, its radius and the height of its middle in blocks, and how far it leans toward the highway

def swell(x, y):   # the grass bank that carries the emblem, in blocks: level with its rim, then easing down to the lawn
    dx, dz = (x - E['x']) / 6, (y - E['y']) / 6; r = math.hypot(dx, dz) or 1e-6; s = math.sin(math.radians(E['tilt']))
    top = E['h'] - .1 + s * 1.97 * dz / r; out = 2.0 + top / .3
    if r <= 2.0: return max(0, E['h'] - .16 + s * dz)
    t = min(1, (r - 2.0) / (out - 2.0)); return top * (1 - t) ** 2 * (1 + 2 * t)

def on_the_ground(g):
    """Paving, and grass where the emblem's round slab used to be. Runs in both passes."""
    mat, hgt, cover, kind = g['mat'], g['hgt'], g['cover'], g['kind']; R = g['R']
    def lay(k, *polys, only=None):
        m = (cover(polys=list(polys)) > .5) & (hgt == 0); m = m if only is None else m & np.isin(mat, only); mat[m] = k
    # Red and grey interlocking pavers: the walk between Nalanda and the Super Academic Block, round its corner, and before Nalanda (Yatharth's photo).
    pmix = 16 + kind('pmix'); paved = [g['ROAD'], g['PATH'], g['PLAZA'], 16 + kind('slab'), 16 + kind('pband'), 16 + kind('pcream'), 16 + kind('pcross')]
    lay(pmix, R(1604, 868, 1660, 1200), R(1500, 1086, 1660, 1128), only=paved)
    lay(16 + kind('brick'), R(1298, -2, 1307, 56)); lay(16 + kind('slab'), R(1268, 30, 1299, 56)); lay(16 + kind('slab'), R(1307, -6, 1318, 42)); lay(g['LAWN'], R(1266, -72, 1310, -14))

def smooth_tower(g, x, y):
    X0, Y0, C, facet, decks, kind = g['X0'], g['Y0'], g['C'], g['facet'], g['decks'], g['kind']; cx, cz = (x - X0) / C, (y - Y0) / C; b, t, h = 2.05, .98, 4.5
    for n in range(9): a = (b + (t - b) * (n + 1) / 9 - .06) * 4; decks.append([round(v * 8) / 8 for v in (cx * 4 - a, cz * 4 - a, cx * 4 + a, cz * 4 + a)] + [n * 2, n * 2 + 2, kind('gate')])   # solid inside
    for s, u in (((1, 0), (0, 1)), ((-1, 0), (0, 1)), ((0, 1), (1, 0)), ((0, -1), (1, 0))):
        p = lambda k, w, y_: (cx + s[0] * w + u[0] * k * w, y_, cz + s[1] * w + u[1] * k * w)
        facet('gate', [p(-1, b, 0), p(1, b, 0), p(1, t, h), p(-1, t, h)], (s[0], .2, s[1]))
    facet('gate', [(cx - t, h, cz - t), (cx + t, h, cz - t), (cx + t, h, cz + t), (cx - t, h, cz + t)], (0, 1, 0))
    # an open cube of steel tube on its corner, with a ball at every joint
    a_, b_, n_ = np.array([1, 0, -1]) / math.sqrt(2), np.array([1, -2, 1]) / math.sqrt(6), np.array([1, 1, 1]) / math.sqrt(3); side = 1.22
    at = lambda v: np.array([cx, h + .1, cz]) + side * np.array([v @ a_, v @ n_, v @ b_])
    for u in range(3):
        for q in range(4):
            v = np.zeros(3); v[(u + 1) % 3], v[(u + 2) % 3] = q & 1, q >> 1; p0 = at(v); v[u] = 1; p1 = at(v); d = (p1 - p0) / np.linalg.norm(p1 - p0); e = np.cross(d, [0, 1, 0]); e /= np.linalg.norm(e); f = np.cross(d, e); w = .06
            for s, o in ((e, f), (-e, f), (f, e), (-f, e)): facet('cubic', [p0 + s * w - o * w, p1 + s * w - o * w, p1 + s * w + o * w, p0 + s * w + o * w], s, True)
    for q in range(8):
        p = at(np.array([q & 1, q >> 1 & 1, q >> 2])); w = .13; decks.append([round((v) * 32) / 8 for v in (p[0] - w, p[2] - w, p[0] + w, p[2] + w)] + [round(max(h, p[1] - w) * 32) / 8, round((p[1] + w) * 32) / 8, kind('cubic')])

def pickets(g, pts, k='lines', h=.36, gap=1.25, skip=lambda x, y: False):
    fine, facet, X0, Y0, C = g['fine'], g['facet'], g['X0'], g['Y0'], g['C']; left = 0
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        L = math.hypot(x1 - x0, y1 - y0); u, v = (x1 - x0) / L, (y1 - y0) / L; n = max(1, int(L / 9))
        for q in range(n):
            a, b = ((x0 + u * L * t / n, y0 + v * L * t / n) for t in (q, q + 1))
            if skip((a[0] + b[0]) / 2, (a[1] + b[1]) / 2): continue
            for z in (.08, h - .1):
                for s in (-1, 1): facet(k, [((x - v * s * .12 - X0) / C, y_, (y + u * s * .12 - Y0) / C) for (x, y), y_ in ((a, z), (b, z), (b, z + .045), (a, z + .045))], (-v * s, 0, u * s))
            fine(a[0] - .3, a[1] - .3, a[0] + .3, a[1] + .3, 0, h + .06, k)
        while left < L:
            x, y = x0 + u * left, y0 + v * left
            if not skip(x, y): fine(x - .13, y - .13, x + .13, y + .13, .03, h, k)
            left += gap
        left -= L

def at70(px, py): return 1543 + (px - 640) * .1613, 122 + (py - 426) * .1613   # a place on the satellite picture taken over the emblem

def before_the_gate(g):
    fine, facet, turned, X0, Y0, C = g['fine'], g['facet'], g['turned'], g['X0'], g['Y0'], g['C']
    for x, y in ((1469, 199), (1469, 233), (1614, 199), (1614, 233)): smooth_tower(g, x, y)
    # The bank under the emblem
    cx, cz = (E['x'] - X0) / C, (E['y'] - Y0) / C; spin = 40; rs = (1.9, 2.02, 2.3, 2.65, 3.05, 3.5, 4.0, 4.6, 5.2)
    pt = lambda r, n: (lambda a: (cx + r * math.cos(a), max(0, swell(E['x'] + 6 * r * math.cos(a), E['y'] + 6 * r * math.sin(a))) - .012, cz + r * math.sin(a)))(n * 2 * math.pi / spin)
    for r0, r1 in zip(rs, rs[1:]):
        for n in range(spin):
            q = [pt(r0, n), pt(r1, n), pt(r1, n + 1), pt(r0, n + 1)]
            if max(p[1] for p in q) > .005: facet(-15, q, (0, 1, 0))
    # Two raised beds with a seated figure in each. Who they are the pictures don't say, so they are plain shapes.
    for (mx, my), deg, k in (((1498.4, 118.6), 14, 'dstone'), ((1597.7, 117), -10, 'cream')):
        c, s = math.cos(math.radians(deg)), math.sin(math.radians(deg)); P = lambda a, b: (mx + a * c + b * s, my - a * s + b * c); box = lambda a0, b0, a1, b1, lo, hi, kk: turned([P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)], lo, hi, kk, .1875)
        o = 1 if deg > 0 else -1
        box(-5, -8.5, 5, 8.5, 0, .12, 'gstone'); box(o * 4.4 - .6, -8.5, o * 4.4 + .6, 8.5, .12, .34, 'gstone'); box(-5, 7.6, 5, 8.5, .12, .24, 'slab'); box(-5, -8.5, 5, -7.7, .12, .34, 'gstone')
        box(-3, -4.5, 3, 1.5, .12, .5, 'granite'); box(-2.6, -3.2, 2.6, 1, .5, .72, k); box(-1.5, -3, 1.5, -1, .72, 1.22, k); box(-2.1, -2.6, 2.1, -1.3, .98, 1.16, k); box(-.65, -2.6, .65, -1.4, 1.22, 1.54, k); box(-1.2, 3, 1.2, 5.6, .12, .22, k)
    for x, y in ((1521.5, 125.5), (1572.2, 124.1), (1546.8, 148.3)):
        fine(x - .7, y - .7, x + .7, y + .7, 0, .13, 'lines')
        for r_, lo, hi in ((.9, .13, .34), (.65, .34, .5), (.35, .5, .6)): fine(x - r_, y - r_, x + r_, y + r_, lo, hi, 'clip')
    south = [at70(*p) for p in ((-60, 330), (62, 425), (130, 490), (200, 542), (275, 590), (350, 625), (430, 650), (520, 667), (610, 676), (700, 677), (790, 668), (870, 652), (960, 622), (1040, 588), (1120, 545), (1200, 495), (1280, 430), (1370, 340))]
    north = [at70(*p) for p in ((-150, 252), (62, 233), (640, 193), (1280, 145), (1480, 128))]
    drive = lambda x, y: any(g['mat'][int((y + b - Y0) // C), int((x + a - X0) // C)] in (g['ROAD'], g['PATH']) for a in (-3, 0, 3) for b in (-3, 0, 3)); pickets(g, south, skip=drive); pickets(g, north, skip=drive)
    # The two gatehouses are polished granite under stepped flat roofs, glazed all round; white grilles run from them, and the leaves stand open.
    for x0, x1 in ((1519, 1537), (1552, 1570)):
        fine(x0, 213, x1, 222, 0, .34, 'gstone'); fine(x0 + .3, 213.3, x1 - .3, 221.7, .34, .8, 'glassy'); fine(x0, 213, x1, 222, .8, .98, 'gstone'); fine(x0 - 1.4, 211.6, x1 + 1.4, 223.4, .98, 1.08, 'gstone'); fine(x0 + .5, 213.5, x1 - .5, 221.5, 1.08, 1.2, 'granite'); fine(x0 - .4, 212.6, x1 + .4, 222.4, 1.2, 1.27, 'gstone')
        for q in range(7):
            x = x0 + q * (x1 - x0 - .5) / 6
            for y in (213, 221.6): fine(x, y, x + .5, y + .4, .34, .8, 'wood' if q % 3 else 'gstone')
        for y in (213, 217.3, 221.6):
            for x in (x0, x1 - .4): fine(x, y, x + .4, y + .4, .34, .8, 'gstone')
    grille = lambda x0, y0, x1, y1: pickets(g, [(x0, y0), (x1, y1)], h=.62, gap=.8)
    for x0, x1 in ((1537, 1552), (1516.5, 1519), (1570, 1571.5), (1480.5, 1500), (1586.5, 1602.5)): grille(x0, 217.2, x1, 217.2)
    for x0, x1 in ((1500, 1498.8), (1516.5, 1517.7), (1571.5, 1570.3), (1586.5, 1587.7)): grille(x0, 217.2, x1, 209)   # the open leaves

# The wall round the campus, closed all the way: the only way through is the Main Gate. Its line follows the map, corrected from the satellite
# view where a road or a belt of trees shows which side it stands on. Where a road runs out to the wall there is a shut gate.
RING = [(1469, 217), (1469, 199), (1455, 188), (1458.5, 179), (1438, 167.5), (1431, 154), (1416, 138), (1402, 116), (1390, 98), (1313, 102), (958, 38), (915, 405), (635, 403), (636, 533), (428, 536), (372, 588), (352, 596), (-282, 596), (-286, 561), (-637, 548), (-611, 427), (-959, 393), (-536, 1087), (-258, 1241), (343, 1535),
        (800, 1842), (998, 1975), (1159, 2078), (1290, 2210), (1373, 2300), (1480, 2405), (1742, 2664)], \
       [(2163, 2664), (2163, 2555), (2159, 1927), (3060, 1937), (3092, 1937)], [(3092, 1434), (3064, 1431), (3058, 1195), (3051, 1022), (3035, 800), (3027, 440), (2992, 24), (2966, 21), (2790, 10), (2476, 36), (1787, 58), (1788, 72), (1703, 78), (1706.5, 87), (1688, 120), (1659, 150), (1650.5, 167.5), (1630, 179.5), (1631, 188), (1614, 199), (1614, 217)]
def ring(g):
    fine, facet, X0, Y0, C, NX, NY = g['fine'], g['facet'], g['X0'], g['Y0'], g['C'], g['NX'], g['NY']; mat, hgt = g['mat'], g['hgt']; line, shut, gates = [], set(), 0
    for run in RING + ([(1469, 217), (1500, 217.2)], [(1516.5, 217.2), (1571.5, 217.2)], [(1586.5, 217.2), (1614, 217)]):
        plain = len(run) > 2
        for (x0, y0), (x1, y1) in zip(run, run[1:]):
            line += [round((x0 - X0) / C, 3), round((y0 - Y0) / C, 3), round((x1 - X0) / C, 3), round((y1 - Y0) / C, 3)]
            L = math.hypot(x1 - x0, y1 - y0); u, v = (x1 - x0) / L, (y1 - y0) / L; at = lambda t, o, z: ((x0 + u * t - v * o - X0) / C, z, (y0 + v * t + u * o - Y0) / C)
            for q in range(int(L) + 1): x, y = x0 + u * q, y0 + v * q; i, j = int((x - X0) // C), int((y - Y0) // C); shut.add(min(NY - 1, max(0, j)) * NX + min(NX - 1, max(0, i)))
            if not plain or abs(x0 - x1) < 20 and y0 > 180 and y0 < 220: continue
            road = lambda t: (lambda i, j: mat[j, i] in (g['ROAD'], g['PATH']))(min(NX - 1, int((x0 + u * t - X0) // C)), min(NY - 1, int((y0 + v * t - Y0) // C)))
            cuts, was = [0], road(1)
            for q in range(2, int(L), 2):
                if road(q) != was: was = not was; cuts.append(q)
            cuts.append(L); is_ = road(1)
            for a, b in zip(cuts, cuts[1:]):
                if is_ and b - a < 60:   # a road that leaves through the wall: two leaves of steel bars, shut
                    gates += 1; pickets(g, [at_ for at_ in ((x0 + u * a, y0 + v * a), (x0 + u * b, y0 + v * b))], 'kdark', .78, .9)
                    for t in (a, b): x, y = x0 + u * t, y0 + v * t; fine(x - 1, y - 1, x + 1, y + 1, 0, .95, 'slab')
                else:
                    n = max(1, round((b - a) / 40))
                    for q in range(n):
                        t0, t1 = a + (b - a) * q / n, a + (b - a) * (q + 1) / n
                        for o in (-.32, .32): facet('slab', [at(t0, o, 0), at(t1, o, 0), at(t1, o, .72), at(t0, o, .72)], (-v * o, 0, u * o))
                        facet('concrete', [at(t0, -.5, .76), at(t1, -.5, .76), at(t1, .5, .76), at(t0, .5, .76)], (0, 1, 0))
                        for o in (-.5, .5): facet('concrete', [at(t0, o, .7), at(t1, o, .7), at(t1, o, .76), at(t0, o, .76)], (-v * o, 0, u * o))
                    for q in range(1, int((b - a) / 20)): x, y, _ = x0 + u * (a + q * 20), y0 + v * (a + q * 20), 0; fine(x - .6, y - .6, x + .6, y + .6, 0, .8, 'concrete')
                is_ = not is_
            fine(x0 - .8, y0 - .8, x0 + .8, y0 + .8, 0, .84, 'concrete')
    print('ring: shut gates', gates, 'cells', len(shut)); return line, shut

def flagpole(g):
    """The institute says 100 ft of pole and a flag of 30 by 20 ft (Royal Patiala). The cloth is drawn by world.js, moving with the wind."""
    fine = g['fine']; fine(1555.9, 612, 1558.7, 614.8, 0, .1, 'slab')
    for lo, hi, r in ((.1, 2.5, .42), (2.5, 5, .35), (5, 7.5, .28), (7.5, 9.7, .22)): fine(1557.3 - r, 613.4 - r, 1557.3 + r, 613.4 + r, lo, hi, 'lines')
    for lo, hi, r in ((9.7, 9.76, .6), (9.76, 9.93, .45), (9.93, 10, .7), (10, 10.12, .3)): fine(1557.3 - r, 613.4 - r, 1557.3 + r, 613.4 + r, lo, hi, 'bronze')
    return [(1557.3 - g['X0']) / g['C'], 9.66, (613.4 - g['Y0']) / g['C'], 2.98, 1.98]

def cafe(g):
    """Cafe Backyard: a beige house under a grey cross-gabled roof on a bank faced with river stones, brick steps down to the lawn behind it."""
    fine, facet, X0, Y0, C = g['fine'], g['facet'], g['X0'], g['Y0'], g['C']; B = lambda x, y, z: ((x - X0) / C, z, (y - Y0) / C)
    x0, y0, x1, y1 = 1276, -1, 1304, 26; mx, my = (x0 + x1) / 2, (y0 + y1) / 2; lo, up = .5, 1.55
    fine(x0 - 4, y0 - 5, x1 + 3, y1 + 1, 0, lo, 'cobble'); fine(x0 - 4.3, y0 - 5.3, x1 + 3.3, y0 - 4.6, lo, lo + .06, 'slab')
    fine(x0, y0, x1, y1, lo, up, 'cafeb')
    e, top = 1.4, 2.35   # eaves, and the ridge that runs both ways
    for s in (-1, 1):
        facet('sheetg', [B(x0 - e, my, top), B(x1 + e, my, top), B(x1 + e, my + s * (14.9), up - .06), B(x0 - e, my + s * 14.9, up - .06)], (0, 1, s * .3))
        facet('gstone', [B(x0 - e, my + s * 14.9, up - .12), B(x1 + e, my + s * 14.9, up - .12), B(x1 + e, my + s * 14.9, up - .06), B(x0 - e, my + s * 14.9, up - .06)], (0, 0, s))
        x = mx + s * (14 + e); facet('sheetg', [B(x, my - 14.9, up - .08), B(x, my, top - .02), B(x, my, top), B(x, my - 14.9, up - .06)], (s, 0, 0)); xw = mx + s * 14
        for t in (-1, 1): facet('cafeb', [B(xw, my, up - .1), B(xw, my + t * 13.5, up - .1), B(xw, my + t * 13.5, up - .04), B(xw, my, top - .04)], (s, 0, 0))
    # the tall porch gable across it, to the north and the south, on two posts
    for s in (-1, 1): facet('sheetg', [B(mx, my - 20, top + .16), B(mx, my + 17, top + .16), B(mx + s * 5.6, my + 17, up + .02), B(mx + s * 5.6, my - 20, up + .02)], (s * .3, 1, 0))
    for y in (my - 20, my + 17):
        for s in (-1, 1): facet('eeslats', [B(mx, y, top + .16), B(mx + s * 5.6, y, up + .02), B(mx + s * 5.6, y, up - .05), B(mx, y, top + .06)], (0, 0, y - my)); fine(mx + s * 4.6 - .3, y + .4, mx + s * 4.6 + .3, y + 1, lo, up, 'kdark')
    for q in range(24):   # a string of warm lamps under the eaves
        x = x0 - 1 + q * 30 / 23
        for y in (my - 14.6, my + 14.6): fine(x - .22, y - .12, x + .22, y + .12, up - .19, up - .13, 'bulb')
    for x in (mx - 3.3, mx + 3.3): fine(x - .25, y0 - .5, x + .25, y0 - .1, 1.2, 1.32, 'bulb')
    fine(mx - 2.6, y0 - .15, mx + 2.6, y0 + .1, lo, 1.32, 'lines'); fine(mx - 2.2, y0 - .25, mx + 2.2, y0 - .1, lo + .04, 1.26, 'glassy')
    for a, b in ((x0 + 1.5, mx - 4.4), (mx + 4.4, x1 - 1.5)):
        for y, o in ((y0, -.2), (y1, .2)): fine(a, min(y, y + o), b, max(y, y + o), .78, 1.3, 'lines'); fine(a + .3, min(y, y + o * 1.5), b - .3, max(y, y + o * 1.5), .82, 1.26, 'glassy')
    fine(mx - 1.6, y1, mx + 1.6, y1 + .25, lo, 1.25, 'glassy')
    for q in range(8): fine(mx - 2.6, y0 - 15 + q * 1.25, mx + 2.6, y0 - 5 if q == 7 else y0 - 13.75 + q * 1.25, 0, (q + 1) * .0625, 'brick')
    for q in range(4):
        for s in (-1, 1): fine(mx + s * 3.3 - .7, y0 - 15 + q * 2.5, mx + s * 3.3 + .7, y0 - 12.5 + q * 2.5, 0, .22 + q * .14, 'gstone')
    for q in range(4): fine(mx - 2.6, y1 + 1 + q * 1.2, mx + 2.6, y1 + 2.2 + q * 1.2, 0, lo - (q + 1) * .1, 'brick')
    for x in (1285, 1297.5):   # two round basins in the forecourt
        for r, h in ((1.9, .14), (1.3, .2)): fine(x - r, 31.5 - r * .6, x + r, 31.5 + r * .6, 0, h, 'granite'); fine(x - r * .6, 31.5 - r, x + r * .6, 31.5 + r, 0, h, 'granite')
        fine(x - .2, 31.3, x + .2, 31.7, .2, .55, 'granite')
    for q in ((1266.5, -14, 1267.2, 54), (1307, -4, 1307.7, 55), (1267, 54, 1296, 54.7)): fine(*q, 0, .36, 'cream'); fine(q[0] - .2, q[1] - .2, q[2] + .2, q[3] + .2, .36, .41, 'slab')
    fine(1308.5, -5, 1317.5, 40, 0, .85, 'cream'); fine(1307.8, -6, 1318.2, 41, .85, .93, 'tinroof')
    for x, y in ((1271.5, -20), (1283, -23), (1299, -21), (1274, -33), (1288, -36), (1302, -34), (1280, -46), (1297, -48)):   # white tables on the lawn, four chairs to each
        fine(x - 1, y - .7, x + 1, y + .7, .21, .245, 'lines'); fine(x - .2, y - .2, x + .2, y + .2, 0, .21, 'lines')
        for a, b in ((-1.7, 0), (1.7, 0), (0, -1.5), (0, 1.5)): fine(x + a - .45, y + b - .45, x + a + .45, y + b + .45, 0, .14, 'lines'); fine(x + a * 1.2 - .45, y + b * 1.2 - .45, x + a * 1.2 + .45, y + b * 1.2 + .45, .14, .3, 'lines') if a == 0 else fine(x + a * 1.25 - .1, y - .45, x + a * 1.25 + .1, y + .45, .14, .3, 'lines')
    g['sign'](mx, y1 + .45, 1.42, 's', 1.5, .2, ['CAFE BACKYARD'], '#23262c', '#ffffff', to=32)

# Trees the satellite shows on the emblem's lawn and round the cafe: x, y, size, kind
TREES = [at70(*p) + (s, k) for p, s, k in (((595, 150), 1, 0), ((385, 160), 1, 0), ((905, 118), 1, 0), ((160, 530), 0, 0), ((255, 570), 0, 0), ((392, 590), 1, 0), ((470, 628), 1, 0), ((655, 655), 0, 2), ((835, 628), 0, 0), ((940, 608), 0, 3), ((1015, 556), 0, 0), ((1205, 468), 0, 0), ((1062, 300), 0, 3), ((284, 318), 0, 3), ((120, 440), 0, 3))] + \
    [(1262, y, 0, 0) for y in range(-50, 40, 9)] + [(1322, y, 0, 0) for y in range(-60, 50, 10)] + [(x, 44 - (x % 3), 1, 0) for x in range(1168, 1262, 9)] + [(1348, -2, 1, 0), (1378, 46, 1, 0), (1390, 42, 0, 0), (1336, 20, 1, 0)]
