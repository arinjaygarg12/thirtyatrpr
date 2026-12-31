# The playing fields as Google Maps' view of 2026 shows them: real grass worn bare where people run, thin painted lines, four tall floodlight
# masts at each big ground, practice nets, goals. Places and sizes read off that view; heights are ordinary ones for such things, not measured.
import math
# how dry the grass is there (0 green to 1 bare), last one on top
WEAR = [(.6, 'c1975,1955,94 c1975,2125,94 1881,1950 2069,1950 2069,2130 1881,2130'), (.44, '1912,1941 2030,1941 2030,2138 1912,2138'), (.7, '1948,1962 1986,1950 1992,2120 1952,2126'), (.66, 'c1971,2040,20'), (.74, 'c1971,1952,11'), (.74, 'c1971,2128,11'), (.72, '1898,1975 1908,1975 1908,2090 1898,2090'), (.7, '2040,1990 2049,1990 2049,2070 2040,2070'),
        (.62, 'c1978.7,2452.7,138'), (.5, 'c1978.7,2452.7,118'), (.66, 'c1978,2454,74'), (.76, 'c1981,2454,34'), (.4, '1608,2250 1749,2250 1749,2466 1608,2466'), (.6, '1650,2262 1706,2262 1706,2456 1650,2456'), (.74, 'c1678,2262,12'), (.74, 'c1678,2454,12'), (.6, 'c1678,2358,20'),
        (.74, '1760,2310 1852,2310 1852,2392 1760,2392'), (.7, '1772,2393 1828,2393 1828,2484 1772,2484'), (.74, '1767,2486 1843,2486 1843,2572 1767,2572')]
def shapes(s):
    q = s.split(); return dict(polys=[[tuple(map(float, p.split(','))) for p in q if p[0] != 'c']] if any(p[0] != 'c' for p in q) else [], circles=[tuple(map(float, p[1:].split(','))) for p in q if p[0] == 'c'])

def on_the_ground(g):
    ground = g['ground']; R = g['R']
    for s in ('c1975,1955,92 c1975,2125,92 1880,1950 2070,1950 2070,2130 1880,2130', 'c1978.7,2452.7,139', '1603,2248 1750,2248 1750,2467 1603,2467'): ground(g['LAWN'], **shapes(s))
    for x in (1973, 1977.2, 1981.4, 1985.6): ground(16 + g['kind']('pitch'), polys=[R(x, 2423, x + 3, 2487)])   # the strips, side by side

def lights(g, x, y, out):   # a lattice mast with a bank of lamps, about 20 m
    fine, facet, X0, Y0, C = g['fine'], g['facet'], g['X0'], g['Y0'], g['C']; H = 6.6
    fine(x - 1.6, y - 1.6, x + 1.6, y + 1.6, 0, .12, 'concrete'); a, b = .95, .4
    p = lambda sx, sy, t: ((x + sx * (a + (b - a) * t) - X0) / C, .12 + (H - .12) * t, (y + sy * (a + (b - a) * t) - Y0) / C); q = [(-1, -1), (1, -1), (1, 1), (-1, 1)]
    def bar(u, v, w=.022):
        d = [v[i] - u[i] for i in range(3)]; n = (d[2], 0, -d[0]) if abs(d[0]) + abs(d[2]) > .02 else (1, 0, 0); l = math.hypot(n[0], n[2]); n = (n[0] / l * w, 0, n[2] / l * w); m = (-n[2], 0, n[0])
        for s in (n, m): facet('steel', [tuple(u[i] - s[i] for i in range(3)), tuple(v[i] - s[i] for i in range(3)), tuple(v[i] + s[i] for i in range(3)), tuple(u[i] + s[i] for i in range(3))], (s[2], 0, -s[0])); facet('steel', [tuple(u[i] - s[i] for i in range(3)), tuple(v[i] - s[i] for i in range(3)), tuple(v[i] + s[i] for i in range(3)), tuple(u[i] + s[i] for i in range(3))], (-s[2], 0, s[0]))
    for sx, sy in q: bar(p(sx, sy, 0), p(sx, sy, 1), .03)
    for n in range(9):
        t0, t1 = n / 9, (n + 1) / 9
        for k in range(4): u, v = q[k], q[(k + 1) % 4]; bar(p(*u, t0) if n % 2 else p(*v, t0), p(*v, t1) if n % 2 else p(*u, t1), .016)
    for r in range(3):
        z = H + .05 + r * .24
        for s in range(5): fine(x - 2.7 + s * 1.2, y - .3, x - 1.9 + s * 1.2, y + .3, z, z + .17, 'cream' if False else 'glow')
        fine(x - 2.9, y - .1, x + 2.9, y + .1, z - .05, z, 'steel')

def on_the_grass(g):
    fine, rect, ring, barrier = g['fine'], g['rect'], g['ring'], g['barrier']; T = .03125
    line = lambda x0, y0, x1, y1: fine(min(x0, x1) - .19, min(y0, y1) - .19, max(x0, x1) + .19, max(y0, y1) + .19, 0, T, 'lines')
    def box(x0, y0, x1, y1): line(x0, y0, x1, y0); line(x0, y1, x1, y1); line(x0, y0, x0, y1); line(x1, y0, x1, y1)
    def goal(x, y, s, w=14.3, h=.8, d=3.2):
        for q in (x - w / 2, x + w / 2 - .3): fine(q, y, q + .3, y + .3, 0, h, 'lines'); fine(q, y + s * d, q + .2, y + s * d + .2, 0, h * .8, 'lines')
        fine(x - w / 2, y, x + w / 2, y + .3, h, h + .05, 'lines'); fine(x - w / 2, y + s * d, x + w / 2, y + s * d + .2, 0, .04, 'lines')
        for q in range(12): fine(x - w / 2 + q * w / 11.2, y + s * d, x - w / 2 + q * w / 11.2 + .1, y + s * d + .1, 0, h * .8, 'lines')
        for q in range(4): fine(x - w / 2, y + s * d, x + w / 2, y + s * d + .1, (q + 1) * h * .2, (q + 1) * h * .2 + .02, 'lines')
    # football: 60 by 100 m
    box(1914, 1943, 2028, 2136); line(1914, 2039.5, 2028, 2039.5); ring(1971, 2039.5, 17.9); fine(1970.5, 2039, 1971.5, 2040, 0, T, 'lines')
    for y, s in ((1943, 1), (2136, -1)): box(1931.6, y, 2010.4, y + s * 32.2); box(1953, y, 1989, y + s * 10.7); goal(1971, y, -s)
    barrier([(1909, 1937), (2033, 1937), (2033, 2142), (1909, 2142), (1909, 1937)], (.2,), (.24,), 'lines', .12, (12, .2, .26, 'lines'), ((1971, 1937, 8), (1971, 2142, 8), (1909, 2040, 8), (2033, 2040, 8)))
    for x, y in ((1906, 1932), (2036, 1931.5), (1906, 2146), (2036, 2146), (1859.8, 2352), (2107.7, 2353), (1862, 2578.7), (2103, 2546)): lights(g, x, y, 0)
    # cricket: the boundary rope, stumps at both ends of the middle strip, creases
    ring(1978.7, 2452.7, 134)
    for y, s in ((2435.5, 1), (2474.5, -1)):
        [fine(1978.1 + q * .3, y, 1978.2 + q * .3, y + .19, 0, .23, 'wood') for q in range(3)]; line(1975.8, y, 1981, y); line(1975.2, y + s * 2.4, 1981.6, y + s * 2.4)
    # the smaller ground west of it, fenced, with goals, and the practice nets
    box(1613, 2254, 1744, 2461); line(1613, 2357.5, 1744, 2357.5); line(1613, 2299, 1744, 2299); line(1613, 2416, 1744, 2416); goal(1678, 2256, -1, 7.2, .7, 2.4); goal(1678, 2459, 1, 7.2, .7, 2.4)
    for y, s in ((2254, 1), (2461, -1)):
        for q in range(25): a = math.pi * q / 24; x, z = 1678 + 28 * math.cos(a), y + s * 28 * math.sin(a); fine(x - .25, z - .25, x + .25, z + .25, 0, T, 'lines')
    barrier([(1607, 2249), (1750, 2249), (1750, 2467), (1607, 2467), (1607, 2249)], (.1, .32, .54), (.13, .35, .57), 'kdark', .06, (9, .15, .62, 'lines'), ((1750, 2357, 9), (1678, 2249, 7)))
    for n in range(5):
        x = 1783 + n * 9.6
        if n < 4: fine(x + .5, 2486, x + 9.1, 2538, 0, .04, 'slab'); fine(x + 3.2, 2488, x + 6.4, 2536, .04, .06, 'pitch')
        for y in range(2486, 2540, 13): fine(x - .15, y - .15, x + .15, y + .15, 0, 1.2, 'steel')
        for z in (.15, .45, .75, 1.05, 1.17): fine(x - .06, 2486, x + .06, 2538, z, z + .02, 'kdark')
        for y in range(2487, 2538, 3): fine(x - .05, y, x + .05, y + .1, 0, 1.18, 'kdark')
    for z in (.15, .45, .75, 1.05, 1.17): fine(1783, 2537.9, 1821.4, 2538.1, z, z + .02, 'kdark')
    g['hut'](1826, 2297, 1842, 2310, 1, 'sand', 'slate')
    # The pavilion: a grey-blue sheet roof shaped like a fan, low at the back and open to the ground, over a few steps to sit on
    facet, turned, X0, Y0, C = g['facet'], g['turned'], g['X0'], g['Y0'], g['C']; P = lambda q, z: ((q[0] - X0) / C, z, (q[1] - Y0) / C)
    back = [(1896.4, 2289.7), (1914.7, 2283.9), (1941.3, 2279.4)]; front = [(1903.4, 2326.5), (1931, 2319.5), (1955.5, 2311.5)]; lo, hi = 1.45, 2.05
    for n in range(2):
        a, b, c, d = back[n], back[n + 1], front[n + 1], front[n]
        for z, k, y in ((0, 'pavroof', 1), (-.07, 'steel', -1)): facet(k, [P(a, lo + z), P(b, lo + z), P(c, hi + z), P(d, hi + z)], (0, y, 0))
        for u, v, zz in ((a, b, lo), (c, d, hi)): facet('steel', [P(u, zz - .07), P(v, zz - .07), P(v, zz), P(u, zz)], (0, 0, (u[1] > 2300) * 2 - 1))
    for u, v, s in ((back[0], front[0], -1), (back[2], front[2], 1)): facet('steel', [P(u, lo - .07), P(v, hi - .07), P(v, hi), P(u, lo)], (s, 0, 0))
    L = math.hypot(52, 15); ux, uy = 52 / L, -15 / L; at = lambda t, o: (1903.4 + ux * t - uy * o, 2326.5 + uy * t + ux * o)
    for n in range(4): turned([at(3, -8 + n * 2), at(51, -8 + n * 2), at(51, -6 + n * 2), at(3, -6 + n * 2)], 0, .62 - n * .15, 'slab', .1875)
    for t in (4, 19, 34, 50): x, y = at(t, -1.4); fine(x - .35, y - .35, x + .35, y + .35, 0, 1.98, 'lines')
    for t in (4, 19, 34, 50): x, y = at(t, -33 + t * .06); fine(x - .3, y - .3, x + .3, y + .3, 0, 1.45, 'lines')
