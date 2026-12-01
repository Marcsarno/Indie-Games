"""Sample every road centre-line and both lanes from graph.json; report static colliders on the road surface. python3 roadcheck2.py <world>"""
import json, math, sys, os
W = sys.argv[1]; H = os.path.dirname(os.path.abspath(__file__)); G = json.load(open(f'{H}/../viewer/worlds/{W}/graph.json')); C = json.load(open(f'{H}/../viewer/worlds/{W}/colliders.json'))
def bb(c):
    if c['t'] == 'poly': xs = [p[0] for p in c['pts']]; ys = [p[1] for p in c['pts']]; return min(xs), min(ys), max(xs), max(ys)
    if c['t'] == 'circle': return c['x'] - c['r'], c['y'] - c['r'], c['x'] + c['r'], c['y'] + c['r']
    r = math.hypot(c['w'], c['d']) / 2; return c['x'] - r, c['y'] - r, c['x'] + r, c['y'] + r
grid = {}
for c in C:
    if 'car' in c or c.get('soft') or c.get('low') and 0: continue
    a = bb(c)
    if a[2] - a[0] > 400: continue
    for i in range(int(a[0] // 40), int(a[2] // 40) + 1):
        for j in range(int(a[1] // 40), int(a[3] // 40) + 1): grid.setdefault((i, j), []).append(c)
def inpoly(P, x, y):
    n = len(P); r = False
    for i in range(n):
        (x0, y0), (x1, y1) = P[i], P[(i + 1) % n]
        if (y0 > y) != (y1 > y) and x < x0 + (x1 - x0) * (y - y0) / (y1 - y0): r = not r
    return r
def hit(o, x, y, m=.3):
    if o['t'] == 'poly': return inpoly(o['pts'], x, y)
    if o['t'] == 'circle': return math.hypot(x - o['x'], y - o['y']) < o['r'] + m
    dx, dy = x - o['x'], y - o['y']; a = math.radians(o.get('rz', 0)); u = dx * math.cos(a) + dy * math.sin(a); v = -dx * math.sin(a) + dy * math.cos(a)
    return abs(u) < o['w'] / 2 + m and abs(v) < o['d'] / 2 + m
bad = {}
for e in G['edges']:
    P = e['pts']
    for k, (x, y) in enumerate(P):
        a, b = P[max(0, k - 1)], P[min(len(P) - 1, k + 1)]; tx, ty = b[0] - a[0], b[1] - a[1]; L = math.hypot(tx, ty) or 1
        for off in (0, e['lane'], -e['lane']):
            px, py = x - ty / L * off, y + tx / L * off
            for o in grid.get((int(px // 40), int(py // 40)), []):
                if hit(o, px, py): bad.setdefault(json.dumps(o)[:150], (round(px), round(py), e.get('road', '')))
print(len(bad), 'colliders on roads')
for k, v in list(bad.items())[:40]: print(v, k)
