#!/usr/bin/env python3
"""App icons for THIRTY@RPR: the yellow @ of the logo (its font is Jersey 15, one letter # is one pixel) on white.

Writes public/icons/v5/. A changed icon needs a NEW path here, in the manifests and in public/sw.js (with a new cache name),
or installed copies keep the old one.
- icon-192, icon-512 (purpose "any"): on Apple's icon grid, an 824/1024 rounded square in transparent margins. Never make these
  full-bleed: macOS 26+ shrinks anything else onto a white plate. Macs get the manifests that list only these.
- icon-maskable-192, icon-maskable-512: full-bleed, the @ inside Android's safe circle.
- apple-touch-180: full-bleed, no transparency (iOS rounds it itself).
- icon-shape-512 and the Android app's icon_shape.png: the @ alone, see-through, for phones that recolour icons.
- the Android app's icon_front.png: smaller still, as phones crop the outer third.
- tab-64, tab-192: for the browser tab: only the outlined @, nothing behind it, as large as fits.
Run from the portal root: python3 build/make_icons.py
"""
import os
from PIL import Image, ImageDraw

OUT, SS = 'public/icons/v5/', 4   # SS: drawn four times larger, then shrunk, for smooth edges
AT = """
...##########...
..############..
.###........###.
###..........###
##....###.##..##
##...#######..##
##..###..###..##
##..##....##..##
##..##....##..##
##..###...##.###
##...##########.
##....####.###..
###.............
.###............
..###########...
...##########...
""".split()
YELLOW, INK = '#ffd21f', '#1c1b3a'


def tile(n, fill=.6, back='white'):
    """An n x n white square with the @ in the middle, outlined and standing on a one-pixel shadow like the logo; it takes up `fill` of the width."""
    w, h = len(AT[0]), len(AT)
    on = {(x, y) for y, row in enumerate(AT) for x, c in enumerate(row) if c == '#'}
    ink = {(x + i, y + j) for x, y in on for i in (-1, 0, 1) for j in (-1, 0, 1, 2)}
    u = n * fill / (w + 2)   # one pixel of the letter
    ox, oy = (n - u * w) / 2, (n - u * (h + 1)) / 2
    t = Image.new('RGBA', (n, n), back)
    d = ImageDraw.Draw(t)
    for cells, colour in ((ink, INK), (on, YELLOW)):
        for x, y in cells:
            d.rectangle((round(ox + x * u), round(oy + y * u), round(ox + (x + 1) * u) - 1, round(oy + (y + 1) * u) - 1), fill=colour)
    return t


def on_apple_grid(size):
    n = size * SS
    side = round(n * 824 / 1024)
    half, mask = side / 2, Image.new('L', (side, side), 0)
    d = ImageDraw.Draw(mask)
    for y in range(side):   # a superellipse: the continuous corners of Apple's shape, not a circular arc
        w = half * (1 - abs((y + .5 - half) / half) ** 5) ** .2
        d.line((half - w, y, half + w - 1, y), fill=255)
    art = tile(side)
    art.putalpha(mask)
    canvas = Image.new('RGBA', (n, n), (0, 0, 0, 0))
    canvas.paste(art, ((n - side) // 2,) * 2)
    return canvas.resize((size, size), Image.LANCZOS)


os.makedirs(OUT, exist_ok=True)
for size in (192, 512):
    on_apple_grid(size).save(f'{OUT}icon-{size}.png', optimize=True)
    tile(size * SS, .54).convert('RGB').resize((size, size), Image.LANCZOS).save(f'{OUT}icon-maskable-{size}.png', optimize=True)
tile(180 * SS).convert('RGB').resize((180, 180), Image.LANCZOS).save(OUT + 'apple-touch-180.png', optimize=True)
for size in (64, 192):
    tile(size * SS, 18 / 19, '#ffd21f00').resize((size, size), Image.LANCZOS).save(f'{OUT}tab-{size}.png', optimize=True)
# For phones that recolour icons (themed icons, Nothing): only the @'s own shape on nothing. They colour it and the background themselves.
def shape(n, u):
    t = Image.new('RGBA', (n, n), (255, 255, 255, 0)); d = ImageDraw.Draw(t); ox, oy = (n - u * len(AT[0])) // 2, (n - u * len(AT)) // 2
    for y, row in enumerate(AT):
        for x, c in enumerate(row):
            if c == '#': d.rectangle((ox + x * u, oy + y * u, ox + (x + 1) * u - 1, oy + (y + 1) * u - 1), fill='white')
    return t


RES = 'android/app/src/%s/res/drawable-nodpi/%s.png'
shape(512, 12).save(RES % ('main', 'icon_shape'), optimize=True)
shape(512, 18).save(OUT + 'icon-shape-512.png', optimize=True)   # the same, for the installed website (it is cropped less)
# The Android app's icon: phones show only the middle two thirds of it, so the @ fills about 60% of the circle people see (one pixel of the letter = 11)
tile(512, 18 * 11 / 512).convert('RGB').save('android/app/src/main/res/drawable-nodpi/icon_front.png', optimize=True)
