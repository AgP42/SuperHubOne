"""Pencil sketch pictures for SuperHubOne's everyday icons (meals, shopping, money, travel, family,
pets, health, goals), in the style of the richest Pencil sketch pictures (atelier, brain-bulb, work):
outlines gone over three times, hatching on almost every surface, cross-hatched dark parts, white
highlights, and a sparkle or two.

    python3 -I asset-src/pencil-icons.py [name ...]   (from the plugin folder; needs rsvg-convert and magick)

Shapes are written on the same 24-unit grid as shapes.js and scaled to a 1024 canvas. The PNGs
(280 px, 16 greys, trimmed and centred like the rest of the library) go to assets/looks/pencil/icons;
then run asset-src/write-modules.py.
"""
import os, re, subprocess, sys, tempfile

DEFS = """<defs>
<pattern id="hD" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><line x1="0" y1="2.5" x2="9" y2="2.5" stroke="#262626" stroke-width="3.4"/><line x1="0" y1="7" x2="9" y2="7" stroke="#333" stroke-width="2.2"/></pattern>
<pattern id="hX" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(48)"><line x1="0" y1="5" x2="11" y2="5" stroke="#2b2b2b" stroke-width="2.4"/></pattern>
<pattern id="hM" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><line x1="0" y1="3" x2="11" y2="3" stroke="#3a3a3a" stroke-width="2.6"/><line x1="0" y1="8.5" x2="11" y2="8.5" stroke="#555" stroke-width="1.4"/></pattern>
<pattern id="hL" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><line x1="0" y1="7" x2="14" y2="7" stroke="#7a7a7a" stroke-width="1.6"/></pattern>
<filter id="pA" filterUnits="userSpaceOnUse" x="-50" y="-50" width="1124" height="1124"><feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="3" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="7" xChannelSelector="R" yChannelSelector="G" result="b"/><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.55" result="a"/><feComposite in="b" in2="a" operator="in"/></filter>
<filter id="pB" filterUnits="userSpaceOnUse" x="-50" y="-50" width="1124" height="1124"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="11" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="9" xChannelSelector="G" yChannelSelector="R" result="b"/><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="2" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2 1.7" result="a"/><feComposite in="b" in2="a" operator="in"/></filter>
<filter id="pC" filterUnits="userSpaceOnUse" x="-50" y="-50" width="1124" height="1124"><feTurbulence type="fractalNoise" baseFrequency="0.026" numOctaves="2" seed="23" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="11" xChannelSelector="R" yChannelSelector="B" result="b"/><feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="2" seed="17" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.7" result="a"/><feComposite in="b" in2="a" operator="in"/></filter>
<filter id="hF" filterUnits="userSpaceOnUse" x="-50" y="-50" width="1124" height="1124"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="5" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="5" xChannelSelector="R" yChannelSelector="G" result="b"/><feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="1" seed="9" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.4 1.5" result="a"/><feComposite in="b" in2="a" operator="in"/></filter>
</defs>"""
FILL = {'dark': ['url(#hD)', 'url(#hX)'], 'mid': ['url(#hM)'], 'light': ['url(#hL)']}
K = 1024 / 24  # grid unit → canvas pixels


def part(shape, fill='light', w=15, line=False):
    """One sketched part: white knock-out, hatched fill ('dark' is cross-hatched, 'white' none),
    and an outline gone over three times. line=True: the outline only."""
    out = []
    if not line:
        out.append(shape.replace('/>', ' fill="#fff"/>'))
        for f in FILL.get(fill, []):
            out.append(f'<g filter="url(#hF)">{shape.replace("/>", f" fill=\"{f}\"/>")}</g>')
    out.append(f'<g fill="none" stroke="#1e1e1e" stroke-linejoin="round" stroke-linecap="round">'
               f'<g filter="url(#pA)" stroke-width="{w}">{shape}</g>'
               f'<g filter="url(#pB)" stroke-width="{max(4, w * 0.55):.1f}" opacity="0.85" transform="translate(4,-3)">{shape}</g>'
               f'<g filter="url(#pC)" stroke-width="{max(3, w * 0.4):.1f}" opacity="0.7" transform="translate(-3,3)">{shape}</g></g>')
    return ''.join(out)


def s(v): return f'{float(v) * K:.0f}'
def rect(x, y, w, h, r=1): return f'<rect x="{s(x)}" y="{s(y)}" width="{s(w)}" height="{s(h)}" rx="{s(r)}"/>'
def circ(cx, cy, r): return f'<circle cx="{s(cx)}" cy="{s(cy)}" r="{s(r)}"/>'
def ell(cx, cy, rx, ry): return f'<ellipse cx="{s(cx)}" cy="{s(cy)}" rx="{s(rx)}" ry="{s(ry)}"/>'
def line(*p): return '<path d="M' + ' L'.join(f'{s(p[i])} {s(p[i + 1])}' for i in range(0, len(p), 2)) + '"/>'


def path(d, extra=''):
    """A path in grid units: numbers are scaled, except an arc's rotation and flags."""
    out, cmd, n = [], '', 0
    for t in re.findall(r'[A-Za-z]|-?\d*\.?\d+', d):
        if t.isalpha():
            cmd, n = t, 0
            out.append(t)
        else:
            out.append(t if cmd in 'Aa' and n % 7 in (2, 3, 4) else s(t))
            n += 1
    return f'<path d="{" ".join(out)}"{extra}/>'


def spark(x, y, r):
    """A four-point sparkle, outlined, like the ones round atelier and brain-bulb."""
    q = r * 0.16
    return part(path(f'M{x} {y - r} Q{x + q} {y - q} {x + r} {y} Q{x + q} {y + q} {x} {y + r} '
                     f'Q{x - q} {y + q} {x - r} {y} Q{x - q} {y - q} {x} {y - r} Z'), line=True, w=11)


def dot(x, y, r=0.45): return part(circ(x, y, r), line=True, w=9)


def svg(parts):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">{DEFS}<rect width="1024" height="1024" fill="#fff"/>{"".join(parts)}</svg>'


ICONS = {}
def icon(f):
    ICONS[f.__name__] = f
    return f


@icon
def hamburger():
    return [part(path('M3.2 11.4 A8.8 8.2 0 0 1 20.8 11.4 Z'), 'mid'),
            part(path('M6.4 9 Q7.6 6.6 10.6 5.8 Q8.6 7.4 7.8 9.6 Z'), 'white', 9),
            *[part(ell(x, y, 0.6, 0.32), 'dark', 8) for x, y in ((9.5, 7.4), (13, 6.2), (16, 7.8), (12.2, 9.2), (17.4, 9.8))],
            part(rect(3, 13.6, 18, 3.4, 1.6), 'dark'),
            part(path('M2.6 12.2 Q4.2 14 5.8 12.8 Q7.4 14 9 12.8 Q10.6 14 12.2 12.8 Q13.8 14 15.4 12.8 Q17 14 18.6 12.8 Q20.2 14 21.4 12.2 L21.4 11.4 L2.6 11.4 Z'), 'light', 14),
            part(path('M4.2 13.4 L19.8 13.4 L18.6 14.4 L16.2 14.4 L15 16.2 L13.8 14.4 L5 14.4 Z'), 'light', 12),
            part(rect(3.8, 17.6, 16.4, 3.4, 1.6), 'mid'),
            spark(21.6, 4.4, 1.5), dot(2.6, 5.2), dot(20.4, 1.8, 0.35)]


@icon
def pizza():
    return [part(path('M3.5 6.3 A17 17 0 0 1 20.5 6.3 L12 21 Z'), 'light'),
            part(path('M3.5 6.3 A17 17 0 0 1 20.5 6.3 L19 8.88 A14 14 0 0 0 5 8.88 Z'), 'dark'),
            part(circ(9.8, 11.2, 1.6), 'dark', 12), part(circ(14.3, 12.4, 1.4), 'dark', 12), part(circ(12, 16.4, 1.15), 'dark', 12),
            part(circ(13, 9.6, 0.6), 'white', 9), part(circ(10.6, 14.2, 0.55), 'white', 9),
            part(path('M16.6 10 Q17.6 12.6 16.4 14 Q16 12.6 16.6 10 Z'), 'mid', 9),
            spark(21.8, 13, 1.4), dot(3, 12.4), dot(20.6, 17.4, 0.35)]


@icon
def utensils():
    tines = [part(rect(x, 2.8, 1.05, 4.8, 0.5), 'dark', 10) for x in (4.1, 5.6, 7.1, 8.6)]
    return [*tines,
            part(path('M3.9 7 L10 7 L10 8.4 Q10 10.8 7.6 11 L6.3 11 Q3.9 10.8 3.9 8.4 Z'), 'mid'),
            part(rect(6.15, 10.6, 1.6, 10.8, 0.8), 'dark'),
            part(path('M16.2 2.6 Q20.8 4.6 20.3 13 L16.2 13 Z'), 'light'),
            part(path('M17.3 4.6 Q18.6 7.5 18.4 11.6'), line=True, w=10),
            part(rect(15.5, 12.6, 3.2, 8.8, 1.3), 'dark'),
            part(circ(17.1, 15.2, 0.5), 'white', 8), part(circ(17.1, 18.6, 0.5), 'white', 8),
            spark(12.6, 4.6, 1.3), dot(12.2, 8.6), dot(22, 9, 0.35)]


@icon
def cart():
    return [part(rect(10.8, 3.6, 4.6, 3.8, 0.6), 'mid', 14),
            part(path('M15.2 7 L16.4 2.8 L19.6 3.6 L18.6 7 Z'), 'dark', 12),
            part(path('M6.3 7 L21.2 7 L19.1 15.5 L7.9 15.5 Z'), 'light'),
            part(line(10.2, 7, 10.7, 15.5), line=True, w=10), part(line(13.8, 7, 13.7, 15.5), line=True, w=10),
            part(line(17.4, 7, 16.8, 15.5), line=True, w=10), part(line(7.1, 11.2, 20.2, 11.2), line=True, w=10),
            part(line(1.6, 3.8, 4.9, 3.8, 7.8, 15.5, 7.2, 17.4, 19.2, 17.4), line=True, w=20),
            part(circ(9.4, 19.8, 1.8), 'dark'), part(circ(17.4, 19.8, 1.8), 'dark'),
            part(circ(9.4, 19.8, 0.55), 'white', 8), part(circ(17.4, 19.8, 0.55), 'white', 8),
            spark(22, 2.8, 1.3), dot(2.2, 9.8)]


@icon
def apple():
    return [part(path('M12 8 C9 5.5 3.5 6.5 4 12.5 C4.5 18.5 8.5 21.5 12 20 C15.5 21.5 19.5 18.5 20 12.5 C20.5 6.5 15 5.5 12 8 Z'), 'mid'),
            part(path('M16.4 8.2 C19.6 9.4 20.6 13.4 19.2 16.6 C18 19.2 15.8 20.7 13.6 20.3 C16.8 18.4 18.3 14.2 16.4 8.2 Z'), 'dark', 10),
            part(path('M6.1 12 Q6.4 9.2 8.8 8.3 Q7.6 10.2 7.4 12.6 Z'), 'white', 9),
            part(path('M12 8 Q11.8 5.4 13 3.3'), line=True, w=18),
            part(path('M13 5.6 Q15 2.4 17.8 3.4 Q16 6.6 13 5.6 Z'), 'light', 12),
            part(path('M13.6 5.2 Q15.4 4.4 16.6 3.9'), line=True, w=8),
            spark(4.2, 4.6, 1.4), dot(20.8, 5.2), dot(2.6, 18.6, 0.35)]


@icon
def cake():
    candles = []
    for x, y in ((8.5, 6.4), (11.4, 5.6), (14.3, 6.4)):
        candles += [part(rect(x, y, 1.2, 9.8 - y, 0.4), 'dark', 10),
                    part(path(f'M{x + 0.6} {y - 2.6} Q{x + 1.7} {y - 1.2} {x + 0.6} {y - 0.3} Q{x - 0.5} {y - 1.2} {x + 0.6} {y - 2.6} Z'), 'white', 9)]
    return [part(ell(12, 21, 10.4, 1.3), 'light', 14),
            part(rect(4, 14.4, 16, 6.4, 1.2), 'mid'),
            part(path('M4 15.6 Q5.3 17.4 6.6 15.6 Q7.9 17.4 9.2 15.6 Q10.5 17.4 11.8 15.6 Q13.1 17.4 14.4 15.6 Q15.7 17.4 17 15.6 Q18.3 17.4 20 15.6 L20 14.4 L4 14.4 Z'), 'light', 12),
            part(rect(6.4, 9.8, 11.2, 4.6, 1.2), 'light'),
            part(path('M6.4 10.9 Q7.5 12.5 8.6 10.9 Q9.7 12.5 10.8 10.9 Q11.9 12.5 13 10.9 Q14.1 12.5 15.2 10.9 Q16.3 12.5 17.6 10.9'), line=True, w=10),
            *candles, spark(3.6, 6.4, 1.5), spark(20.6, 4.6, 1.1), dot(19.6, 8.2), dot(4.4, 10.2, 0.35)]


@icon
def wallet():
    stitch = path('M4.4 8.6 L19.6 8.6 L19.6 18.6 L4.4 18.6 Z', ' stroke-dasharray="26 22"')
    return [part(path('M5.6 7 L14.6 2.6 L17.4 7 Z'), 'light', 14), part(line(9.6, 5.4, 13.4, 3.6), line=True, w=8),
            part(rect(2.8, 6.6, 18.4, 13.6, 2.2), 'mid'),
            part(stitch, line=True, w=7),
            part(rect(13.2, 10.3, 8, 5.4, 1.6), 'light'),
            part(circ(16, 13, 0.95), 'dark', 10),
            part(circ(21.2, 3.6, 1.7), 'light', 12), part(line(21.2, 2.7, 21.2, 4.5), line=True, w=7),
            spark(2.6, 3.4, 1.2), dot(18.4, 1.4, 0.35)]


@icon
def plane():
    body = 'M12 2.5 L13.3 4 L13.3 9.5 L21 14 L21 16 L13.3 13.5 L13.3 18 L16 20 L16 21.5 L12 20.5 L8 21.5 L8 20 L10.7 18 L10.7 13.5 L3 16 L3 14 L10.7 9.5 L10.7 4 Z'
    return [part(path('M1.2 21.2 Q1 19.2 3 19.4 Q3.6 17.6 5.6 18.2 Q7.2 17.4 7.8 19.2 Q9.6 19.2 9.4 21.2 Z'), 'light', 12),
            part(path(body), 'light'),
            part(path('M13.3 9.5 L21 14 L21 16 L13.3 13.5 Z'), 'mid', 12),
            part(path('M13.3 18 L16 20 L16 21.5 L13.3 20.8 Z'), 'mid', 10),
            part(ell(7, 13.2, 0.9, 1.4), 'dark', 10), part(ell(17, 13.2, 0.9, 1.4), 'dark', 10),
            part(path('M11.4 4.4 Q12 3.4 12.6 4.4 L12.6 5.6 L11.4 5.6 Z'), 'dark', 8),
            part(line(12, 7, 12, 16.6), line=True, w=7),
            spark(20.6, 4.4, 1.4), dot(4.2, 6.2), dot(19, 19.4, 0.35)]


@icon
def music():
    return [part(path('M9 5 L20 3 L20 5.6 L9 7.6 Z'), 'dark', 12),
            part(path('M9 8.8 L20 6.8 L20 8.8 L9 10.8 Z'), 'dark', 12),
            part(line(9, 18, 9, 5), line=True, w=20), part(line(20, 16, 20, 3), line=True, w=20),
            part(ell(6.6, 18, 2.7, 2.1), 'dark'), part(ell(17.6, 16, 2.7, 2.1), 'dark'),
            part(ell(5.8, 17.4, 0.8, 0.45), 'white', 7), part(ell(16.8, 15.4, 0.8, 0.45), 'white', 7),
            part(path('M2.6 7.6 Q1.4 10 2.6 12.4'), line=True, w=10), part(path('M22 10.6 Q23 13 22 15.2'), line=True, w=10),
            spark(4.4, 3.6, 1.3), dot(13.6, 20.6)]


@icon
def camera():
    return [part(path('M8 7.6 L9.6 4 L14.4 4 L16 7.6 Z'), 'dark', 14),
            part(rect(16.4, 4.8, 2.8, 1.6, 0.4), 'mid', 10),
            part(rect(2.5, 7, 19, 13, 2.5), 'mid'),
            part(rect(2.5, 10.6, 19, 1.4, 0.2), 'dark', 8),
            part(circ(12, 13.8, 4.8), 'light'), part(circ(12, 13.8, 3.3), 'dark'), part(circ(12, 13.8, 1.8), 'light', 12),
            part(path('M10.6 12.6 Q11.2 11.6 12.4 11.5 Q11.6 12.2 11.3 13.1 Z'), 'white', 7),
            part(rect(4.3, 8.4, 2.6, 1.6, 0.4), 'white', 10),
            spark(21.4, 2.8, 1.3), dot(2.6, 3.8)]


@icon
def people():
    return [part(path('M12.2 20.6 A5.2 6.6 0 0 1 21.8 20.6 Z'), 'light'),
            part(circ(17, 10.2, 2.9), 'light'),
            part(path('M2.2 21 A6.8 7.6 0 0 1 15.8 21 Z'), 'mid'),
            part(line(7.4, 14.6, 9, 16.6, 10.6, 14.6), line=True, w=9),
            part(circ(9, 9.6, 3.4), 'light'),
            part(path('M13.2 6.2 Q11.5 5 11.7 4 Q12 3 13.2 3.8 Q14.4 3 14.7 4 Q14.9 5 13.2 6.2 Z'), 'dark', 8),
            spark(21.6, 3.4, 1.2), dot(3, 3.4)]


def paw(x, y, k, fill):
    """A paw print centred at (x, y), k = scale."""
    return [part(path(f'M{x} {y - 2 * k} C{x - 3.5 * k} {y - 2 * k} {x - 5.5 * k} {y + 2 * k} {x - 4.5 * k} {y + 4.2 * k} '
                      f'C{x - 3.4 * k} {y + 6.4 * k} {x - 1.5 * k} {y + 5.3 * k} {x} {y + 5.3 * k} C{x + 1.5 * k} {y + 5.3 * k} '
                      f'{x + 3.4 * k} {y + 6.4 * k} {x + 4.5 * k} {y + 4.2 * k} C{x + 5.5 * k} {y + 2 * k} {x + 3.5 * k} {y - 2 * k} {x} {y - 2 * k} Z'),
                 fill, 16 if k > 0.7 else 10)] + \
           [part(ell(x + dx * k, y + dy * k, 1.7 * k, 2.15 * k), fill, 14 if k > 0.7 else 9)
            for dx, dy in ((-5.6, -3.7), (-2.2, -7.4), (2.2, -7.4), (5.6, -3.7))]


@icon
def paw_icon():
    return [*paw(18.6, 6.6, 0.42, 'light'),
            *paw(9.6, 14.4, 1, 'dark'),
            part(ell(8.4, 15.6, 1.2, 0.6), 'white', 8), part(ell(7.2, 6.6, 0.5, 0.7), 'white', 7),
            spark(21.4, 15.4, 1.3), dot(20.2, 20.2)]


@icon
def water():
    return [part(ell(12, 21.6, 7.4, 1.1), line=True, w=10),
            part(path('M12 2.6 C14.6 6.4 18.4 10.2 18.4 14.4 A6.4 6.4 0 0 1 5.6 14.4 C5.6 10.2 9.4 6.4 12 2.6 Z'), 'light'),
            part(path('M16.9 11.5 C17.9 13.5 18.2 15.6 17.1 17.6 C16 19.6 14 20.6 12 20.8 C15.2 19.4 17.4 15.8 16.9 11.5 Z'), 'mid', 10),
            part(path('M8.2 13.6 Q8.2 10.9 10 8.8 Q9.5 11.2 9.6 13.8 Z'), 'white', 9),
            part(path('M19.6 3.2 C20.4 4.4 21.4 5.4 21.4 6.6 A1.8 1.8 0 0 1 17.8 6.6 C17.8 5.4 18.8 4.4 19.6 3.2 Z'), 'light', 10),
            spark(4.4, 4.6, 1.3), dot(3.4, 9.6)]


@icon
def bed():
    return [part(rect(2.2, 4.6, 3.2, 16, 1.2), 'dark'),
            part(rect(5.4, 11.2, 16.2, 4.6, 1), 'light'),
            part(path('M10.6 10.4 L21.6 10.4 L21.6 15.8 L10.6 15.8 Q9.6 13.1 10.6 10.4 Z'), 'mid'),
            part(path('M13.4 10.4 Q12.8 13.1 13.4 15.8'), line=True, w=8), part(path('M17 10.4 Q16.4 13.1 17 15.8'), line=True, w=8),
            part(rect(5.8, 8, 5.4, 3.4, 1.5), 'light'),
            part(rect(2.2, 15.8, 19.4, 1.8, 0.6), 'dark', 14),
            part(line(20.8, 17.6, 20.8, 20.4), line=True, w=20),
            part(path('M14.6 2.6 L17.2 2.6 L14.6 5.4 L17.2 5.4'), line=True, w=11),
            part(path('M18.6 5.4 L20.2 5.4 L18.6 7.2 L20.2 7.2'), line=True, w=9),
            dot(22, 2.4, 0.35)]


@icon
def pill():
    c = 'transform="rotate(-45 512 512)"'
    top = f'<path {c} d="M{s(9)} {s(12)} L{s(9)} {s(8.3)} A{s(3)} {s(3)} 0 0 1 {s(15)} {s(8.3)} L{s(15)} {s(12)} Z"/>'
    bot = f'<path {c} d="M{s(9)} {s(12)} L{s(9)} {s(15.7)} A{s(3)} {s(3)} 0 0 0 {s(15)} {s(15.7)} L{s(15)} {s(12)} Z"/>'
    shine = f'<path {c} d="M{s(10.4)} {s(7.4)} Q{s(10.2)} {s(8.6)} {s(10.3)} {s(10.6)} L{s(11.1)} {s(10.6)} Q{s(11)} {s(8.6)} {s(11.2)} {s(7.4)} Z"/>'
    return [part(top, 'light'), part(bot, 'dark'), part(shine, 'white', 7),
            part(circ(18.8, 18.6, 2.7), 'light'), part(line(17, 20.4, 20.6, 16.8), line=True, w=9),
            spark(4.4, 18.6, 1.4), dot(20.6, 4.2), dot(3.4, 4.4, 0.35)]


@icon
def target():
    return [part(circ(11.2, 12.8, 9), 'mid'), part(circ(11.2, 12.8, 6.6), 'light'),
            part(circ(11.2, 12.8, 4.2), 'dark'), part(circ(11.2, 12.8, 1.9), 'light', 12),
            part(line(11.2, 12.8, 19.6, 4.4), line=True, w=18),
            part(path('M19.6 4.4 L19.1 1.6 L20.7 3.3 L22.6 3.6 Z'), 'mid', 10),
            part(path('M13.4 9.6 L15.2 11.8'), line=True, w=8), part(path('M14.8 13.6 L16.4 13.2'), line=True, w=8),
            spark(3.6, 3.8, 1.4), dot(21.6, 9.4)]


@icon
def gift():
    return [part(path('M12 8 C10 4.2 6.2 3.2 6.2 5.4 C6.2 7.6 10 8 12 8 Z'), 'mid', 12),
            part(path('M12 8 C14 4.2 17.8 3.2 17.8 5.4 C17.8 7.6 14 8 12 8 Z'), 'mid', 12),
            part(path('M9.4 6.2 Q10.6 6.8 11.4 7.6'), line=True, w=7), part(path('M14.6 6.2 Q13.4 6.8 12.6 7.6'), line=True, w=7),
            part(rect(4.5, 12, 15, 9, 1), 'light'),
            part(rect(3, 8, 18, 4, 1), 'mid'),
            part(rect(10.8, 8, 2.4, 13, 0.3), 'dark', 14),
            part(rect(4.5, 15.2, 15, 2, 0.2), 'dark', 10),
            spark(2.6, 3.6, 1.4), spark(21.4, 4.4, 1.1), dot(20.4, 1.6, 0.35), dot(3.4, 17.4)]


# the paw function name clashes with the drawing helper; publish it under its icon name
ICONS['paw'] = ICONS.pop('paw_icon')

if __name__ == '__main__':
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    out = os.path.join(root, 'assets/looks/pencil/icons')
    names = sys.argv[1:] or list(ICONS)
    from concurrent.futures import ThreadPoolExecutor

    def draw(n, tmp):
        # the pencil filters make each picture slow to render, so all of them are drawn at once
        f = os.path.join(tmp, n + '.svg')
        open(f, 'w').write(svg(ICONS[n]()))
        big = os.path.join(tmp, n + '.png')
        subprocess.run(['rsvg-convert', '-w', '600', '-b', 'white', f, '-o', big], check=True)
        subprocess.run(['magick', big, '-colorspace', 'Gray', '-fuzz', '6%', '-trim', '+repage', '-resize', '264x264',
                        '-background', 'white', '-gravity', 'center', '-extent', '280x280', '-dither', 'None', '-colors', '16',
                        '-define', 'png:color-type=0', os.path.join(out, n + '.png')], check=True)
        return n

    with tempfile.TemporaryDirectory() as tmp, ThreadPoolExecutor(max_workers=os.cpu_count() or 4) as pool:
        for n in pool.map(lambda n: draw(n, tmp), names):
            print(n)
