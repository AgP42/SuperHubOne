"""Pencil sketch's analog clock face: a hatched rim and hand-drawn ticks, like the clock frame.
   python3 -I asset-src/clockface.py   (writes assets/looks/pencil/clockface.png; needs Pillow)
   The hands are drawn live by the plugin (src/analog.tsx); this is only the still part."""
import math, os, random
from PIL import Image, ImageChops, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'assets', 'looks', 'pencil', 'clockface.png')
N = 400                      # picture size; the dial fills it
C = N / 2
R = 188                      # outer edge of the rim
RIN = R - 35                 # inner edge of the rim
INK, MID = 51, 106           # pencil greys
rnd = random.Random(7)


def wobbly(r, amp, phase):
    """A hand-drawn circle: radius drifts a little, as a pencil line would."""
    pts = []
    for i in range(361):
        a = math.radians(i)
        rr = r + amp * (math.sin(3 * a + phase) * 0.6 + math.sin(7 * a + 2 * phase) * 0.4)
        pts.append((C + rr * math.sin(a), C - rr * math.cos(a)))
    return pts


img = Image.new('L', (N, N), 255)
d = ImageDraw.Draw(img)

# hatched rim: diagonal strokes kept to the ring between RIN and R
hatch = Image.new('L', (N, N), 255)
hd = ImageDraw.Draw(hatch)
for k in range(-N, 2 * N, 18):
    j = rnd.uniform(-2, 2)
    hd.line([(k + j, 0), (k + j - N, N)], fill=MID, width=4)
ring = Image.new('L', (N, N), 0)
rd = ImageDraw.Draw(ring)
rd.ellipse([C - R, C - R, C + R, C + R], fill=255)
rd.ellipse([C - RIN, C - RIN, C + RIN, C + RIN], fill=0)
img.paste(hatch, (0, 0), ring)

# outlines: two passes each, slightly apart, like a pencil gone round twice
d.line(wobbly(R, 1.6, 0.3), fill=INK, width=9, joint='curve')
d.line(wobbly(R + 3, 2.2, 1.9), fill=MID, width=3, joint='curve')
d.line(wobbly(RIN, 1.4, 2.6), fill=INK, width=7, joint='curve')

# ticks: twelve short strokes, the quarters longer and heavier
for i in range(12):
    a = math.radians(i * 30 + rnd.uniform(-1.2, 1.2))
    q = i % 3 == 0
    r0, r1 = (RIN - 52 if q else RIN - 38), RIN - 18
    w = 9 if q else 6
    d.line([(C + r0 * math.sin(a), C - r0 * math.cos(a)), (C + r1 * math.sin(a), C - r1 * math.cos(a))], fill=INK, width=w)

# transparent outside the dial, so the frame shows round it
alpha = Image.new('L', (N, N), 0)
ImageDraw.Draw(alpha).ellipse([C - R - 6, C - R - 6, C + R + 6, C + R + 6], fill=255)
# 16 greys, as on the tablet
out = Image.merge('LA', (img.point(lambda v: round(v / 17) * 17), alpha))
out.save(OUT, optimize=True)
print('wrote', OUT)
