import json, sys
from PIL import Image, ImageDraw
d = json.load(open('r72/autodbg.json')); tg = d['tg']; cx, cz = tg[0], -tg[1] - (-20); S = 7; W = 900
cz = -tg[1] + 15
im = Image.new('RGB', (W, W), (30, 34, 40)); dr = ImageDraw.Draw(im)
P = lambda x, z: ((x - cx) * S + W / 2, (z - cz) * S + W / 2)
for c in d['cols']:
    col = (200, 90, 90) if c['ai'] else (90, 160, 90) if c['tree'] else (110, 110, 130) if c['big'] else (170, 150, 90)
    if c['soft']: col = (60, 60, 70)
    dr.polygon([P(*q) for q in c['p']], outline=col)
if d['route']: dr.line([P(q[0], -q[1]) for q in d['route']], fill=(80, 160, 255), width=2)
if d.get('local'): dr.line([P(q[0], q[1]) for q in d['local']], fill=(255, 120, 255), width=2)
dr.line([P(*q) for q in d['track']], fill=(255, 230, 80), width=1)
x, y = P(tg[0], -tg[1]); dr.ellipse([x - 3.2 * S, y - 3.2 * S, x + 3.2 * S, y + 3.2 * S], outline=(80, 255, 120), width=2)
x, y = P(*d['track'][0]); dr.ellipse([x - 5, y - 5, x + 5, y + 5], fill=(255, 255, 255))
im.save(sys.argv[1] if len(sys.argv) > 1 else 'r72/autodbg.png')
print('route end', d['route'][-3:] if d['route'] else None, 'len', len(d['route'] or []))
