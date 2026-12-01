"""Road kit: roads are Catmull-Rom centre-lines with a half-width, optional grass median, sidewalks, curbs, lane paint, rounded junction corners (flares), roundabouts / cul-de-sac rings,
lakes as blobs.  Blender coords (x east, y north), metres.  Higher `rank` roads are parents: lower-rank roads that cross them are cut at the parent's curb and flare into it.
Everything is flat upward-facing quads (Builder.build(recalc=False)); curbs get side walls.   Also returns lane paths, sidewalk paths, minimap lines and lake colliders."""
import sys, os, math, bisect; sys.path.insert(0, os.path.dirname(__file__)); from kit import *

CURB, SWK = .3, 2.4
Z_ASPH, Z_MARK, Z_WALK, Z_CURB, Z_MED = .03, .036, .15, .17, .17

def catmull(ctrl, closed=False, step=.5):
    P = [tuple(p) for p in ctrl]
    if closed: Q = [P[-1]] + P + [P[0], P[1]]
    else: Q = [(2 * P[0][0] - P[1][0], 2 * P[0][1] - P[1][1])] + P + [(2 * P[-1][0] - P[-2][0], 2 * P[-1][1] - P[-2][1])]
    out = []
    for i in range(1, len(Q) - 2):
        p0, p1, p2, p3 = Q[i - 1], Q[i], Q[i + 1], Q[i + 2]
        t0 = 0; t1 = t0 + math.dist(p0, p1) ** .5; t2 = t1 + math.dist(p1, p2) ** .5; t3 = t2 + math.dist(p2, p3) ** .5
        n = max(2, int(math.dist(p1, p2) / step))
        for k in range(n):
            t = t1 + (t2 - t1) * k / n
            def lerp(a, b, ta, tb): return tuple(((tb - t) * a[j] + (t - ta) * b[j]) / (tb - ta) for j in (0, 1))
            A1 = lerp(p0, p1, t0, t1); A2 = lerp(p1, p2, t1, t2); A3 = lerp(p2, p3, t2, t3); B1 = lerp(A1, A2, t0, t2); B2 = lerp(A2, A3, t1, t3); out.append(lerp(B1, B2, t1, t2))
    if not closed: out.append(P[-1])
    return out

def _flare(d, R):                      # extra half-width at distance d from a junction edge: a circular fillet of radius R
    if d >= R: return 0.0
    if d <= 0: return R
    return R - math.sqrt(max(0.0, R * R - (R - d) ** 2))

class Road:
    def __init__(self, name, ctrl, hw=3.5, mh=0.0, sw=(1, 1), rank=1, closed=False, flare=4.5, xwalk=False, island=None, sw_ring="out", mark=True, surf="asphalt", curbs=True):
        self.name, self.hw, self.mh, self.sw, self.rank, self.closed, self.flare, self.xwalk, self.island, self.mark = name, hw, mh, sw, rank, closed, flare, xwalk, island, mark; self.surf, self.curbs = surf, curbs
        self.d = catmull(ctrl, closed, .5)
        n = len(self.d); self.s = [0.0]
        for i in range(1, n + (1 if closed else 0)): self.s.append(self.s[-1] + math.dist(self.d[i % n], self.d[i - 1]))
        self.L = self.s[-1]; self.gaps = {"L": [], "R": [], "M": [], "K": []}; self.pieces = []; self.junctions = []
    def at(self, s):
        if self.closed: s %= self.L
        else: s = max(0.0, min(self.L, s))
        i = min(bisect.bisect_right(self.s, s) - 1, len(self.s) - 2); n = len(self.d)
        a, b = self.d[i % n], self.d[(i + 1) % n]; t = (s - self.s[i]) / max(1e-9, self.s[i + 1] - self.s[i]); dx, dy = b[0] - a[0], b[1] - a[1]; l = math.hypot(dx, dy) or 1
        return (a[0] + dx * t, a[1] + dy * t, dx / l, dy / l)
    def off(self, s, o):               # point at lateral offset o (positive = left of travel)
        x, y, tx, ty = self.at(s); return (x - ty * o, y + tx * o)
    def nearest(self, x, y):
        n = len(self.d); step = 8
        if n > 80:                                                      # coarse pass over every 8th vertex, then refine the segments around the best one
            bi, bd = 0, 1e18
            for i in range(0, n, step):
                dd = (self.d[i][0] - x) ** 2 + (self.d[i][1] - y) ** 2
                if dd < bd: bd, bi = dd, i
            idx = [(bi + k) % n for k in range(-2 * step, 2 * step + 1)] if self.closed else [k for k in range(bi - 2 * step, bi + 2 * step + 1) if 0 <= k < n - 1]
        else: idx = list(range(n - (0 if self.closed else 1)))
        best = (1e18, 0.0)
        for i in idx:
            a, b = self.d[i], self.d[(i + 1) % n]; dx, dy = b[0] - a[0], b[1] - a[1]; l2 = dx * dx + dy * dy or 1
            t = max(0, min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / l2)); px, py = a[0] + dx * t, a[1] + dy * t; d = math.hypot(x - px, y - py)
            if d < best[0]: best = (d, self.s[i] + math.sqrt(l2) * t)
        return best                    # (distance, s)

def build_network(roads):
    """Find where lower-rank roads cross higher-rank ones, cut them at the parent's curb, register gaps on the parent and compute each road's drawable pieces."""
    for r in roads: r.cuts = []; xs_ = [p[0] for p in r.d]; ys_ = [p[1] for p in r.d]; r.bb = (min(xs_), min(ys_), max(xs_), max(ys_))
    for A in roads:
        for B in roads:
            if B is A or B.rank >= A.rank or B.closed: continue
            if A.bb[0] - 20 > B.bb[2] or B.bb[0] > A.bb[2] + 20 or A.bb[1] - 20 > B.bb[3] or B.bb[1] > A.bb[3] + 20: continue          # bounding boxes far apart: cannot cross
            prev = None
            def sd(p):                                                      # signed distance to A's centre-line (positive = left of A's travel) and A's s there
                d_, s_ = A.nearest(*p); t_ = A.at(s_); sg = (p[0] - t_[0]) * -t_[3] + (p[1] - t_[1]) * t_[2]; return (d_ if sg >= 0 else -d_), s_
            n_ = len(B.d); idxs = list(range(0, n_ - 8, 8))
            if TAIL and idxs and idxs[-1] + 8 < n_ - 1: idxs.append(idxs[-1] + 8)        # round 58: the last few metres too (a road ending 2 m past another's centre-line is then always found)
            for i in idxs:
                i8 = min(i + 8, n_ - 1); p, q = B.d[i], B.d[i8]; da, sa = sd(p); db, sb = sd(q)
                if (da * db < 0 or (TAIL and da * db == 0 and da != db)) and abs(da) < 60 and abs(db) < 60 and (A.closed or abs(sa - sb) < 15):      # round 58: a sample exactly ON the centre-line (grid coordinates) used to be missed
                    lo, hi = B.s[i], B.s[i8]
                    for _ in range(18):
                        mid = (lo + hi) / 2; mx, my, _, _ = B.at(mid); dm, _ = sd((mx, my))
                        if dm * da > 0: lo = mid
                        else: hi = mid
                    sB = (lo + hi) / 2
                    mx0, my0, _, _ = B.at(sB); dA0, sA0 = A.nearest(mx0, my0)
                    if dA0 > .5: continue                                              # sign flipped only because we passed the end-line extension of A, not A itself
                    if prev is not None and abs(sB - prev) < 4: continue
                    prev = sB; mx, my, _, _ = B.at(sB); _, sA = A.nearest(mx, my)
                    def scan(direction):
                        s_ = sB
                        while 0 < s_ < B.L:
                            x_, y_, _, _ = B.at(s_)
                            if A.nearest(x_, y_)[0] >= A.hw + .01: break
                            s_ += direction * .25
                        return max(0.0, min(B.L, s_))
                    lo_s, hi_s = scan(-1), scan(1); R = min(B.flare, A.flare) if A.flare else B.flare
                    B.cuts.append((lo_s, hi_s, A, R, sA, (mx, my), sB))
    for B in roads:
        if B.closed: B.pieces = [(0.0, B.L, 0, 0, 0, 0)]; continue
        cuts = sorted(B.cuts, key=lambda c: c[0]); pieces = []; cur = 0.0; fl0 = 0; e0 = 0.0
        for (lo, hi, A, R, sA, P, sB) in cuts:
            if lo - cur >= 5: pieces.append((cur, lo, fl0, R, e0, sB - lo))
            cur = hi; fl0 = R; e0 = hi - sB
        if B.L - cur >= 5: pieces.append((cur, B.L, fl0, 0, e0, 0.0))
        for A_ in roads:                                                                                  # a pass-through road leaves a piece inside a roundabout island: drop it
            if A_.closed and A_.island is not None and A_ is not B:
                icx, icy, ir = A_.island
                pieces = [p for p in pieces if math.hypot(B.at((p[0] + p[1]) / 2)[0] - icx, B.at((p[0] + p[1]) / 2)[1] - icy) > ir + .5]
        B.pieces = pieces
        for (lo, hi, A, R, sA, P, sB) in cuts:          # gaps on the parent where the (remaining) child pieces attach
            ta = A.at(sA); w = B.hw + R
            for side_s, ok in ((lo - 3.0, any(abs(p[1] - lo) < 1e-6 for p in pieces)), (hi + 3.0, any(abs(p[0] - hi) < 1e-6 for p in pieces))):
                if not ok: continue
                x_, y_, _, _ = B.at(max(0, min(B.L, side_s))); left = (x_ - ta[0]) * -ta[3] + (y_ - ta[1]) * ta[2] > 0
                A.gaps["L" if left else "R"].append((sA - w, sA + w))
            if B.name not in getattr(A, "keep_median", ()): A.gaps["M"].append((sA - w, sA + w)); A.gaps["K"].append((sA - w - 1.5, sA + w + 1.5))      # right-in/right-out: the median runs on
            A.junctions.append({"child": B, "p": P, "sA": sA, "R": R, "w": w, "lo": lo, "hi": hi})
    return roads

TAIL = False

def clip_pieces(road, a, b):
    """Round 58: take the stretch a..b out of a road's drawable pieces (a junction patch draws that part); the cut ends are plain (no flare)."""
    out = []
    for (s0, s1, f0, f1, e0, e1) in road.pieces:
        if s1 <= a or s0 >= b: out.append((s0, s1, f0, f1, e0, e1)); continue
        if s0 < a - .5: out.append((s0, a, f0, 0, e0, 0.0))
        if s1 > b + .5: out.append((b, s1, 0, f1, 0.0, e1))
    road.pieces = out; road.junctions = [j for j in road.junctions if not (a - 4 < j["sA"] < b + 4)]

def _isect(p, u, q, v):
    """Lines p + a u and q + b v -> (a, b), or None when parallel."""
    d = u[0] * v[1] - u[1] * v[0]
    if abs(d) < 1e-6: return None
    w = (q[0] - p[0], q[1] - p[1]); return ((w[0] * v[1] - w[1] * v[0]) / d, (w[0] * u[1] - w[1] * u[0]) / d)

def junction_patch(R, m, roads, P, rmax=4.5, racute=1.6, rout=3.0, xwalk=True, tmax=34.0):
    """Round 58: one junction built as a whole, for the places the parent / child cutting cannot do: any number of arms at any angles (six-way crossings, 45 degree joins,
    L corners where two roads end on each other). Every open road within 2.5 m of P gives one arm per side it continues on. The arms are cut back to their 'mouths'
    (clip_pieces), the patch draws the asphalt between the mouths and, between each pair of neighbouring arms, a curb + sidewalk corner: a fillet where they meet at an
    angle (small radius on sharp wedges, the wedge tip fully paved), the outside of the bend on an L corner, the road's own edge where one road runs straight through.
    The mouths move out until every corner fits. Call it after build_network and before draw_road."""
    arms = []
    for r in roads:
        if r.island is not None: continue                                       # roundabout rings have their own patch
        d, sN = r.nearest(*P)
        if d > 2.5: continue
        for sg in (1, -1):
            av = r.L / 2 - 2 if r.closed else (r.L - sN) if sg > 0 else sN
            if av > 7: arms.append(dict(r=r, sN=sN, sg=sg, T=min(8.0, av - 1), av=av))
    if len(arms) < 2: print("junction_patch: fewer than two arms at", P); return None
    def frame(a):
        s_ = a["sN"] + a["sg"] * a["T"]; x, y, tx, ty = a["r"].at(s_); u = (a["sg"] * tx, a["sg"] * ty); n = (-u[1], u[0]); hw = a["r"].hw
        a.update(s=s_, c=(x, y), u=u, n=n, hw=hw, ang=math.atan2(y - P[1], x - P[0]))
    for a in arms: frame(a)
    arms.sort(key=lambda a: a["ang"]); N = len(arms); LV = (0.0, CURB, CURB + SWK)
    def mouth(a, side, o): k = side * (a["hw"] + o); return (a["c"][0] + a["n"][0] * k, a["c"][1] + a["n"][1] * k)
    def corner(i, j):
        """Level polylines (road edge, curb outer, walk outer) from arm i's left mouth corner round to arm j's right one; second value = arms that need a longer mouth."""
        A_, B_ = arms[i], arms[j]; th = (math.atan2(B_["u"][1], B_["u"][0]) - math.atan2(A_["u"][1], A_["u"][0])) % (2 * math.pi)
        ui, uj, ni, nj = A_["u"], B_["u"], A_["n"], B_["n"]; chord = [[mouth(A_, 1, o), mouth(B_, -1, o)] for o in LV]
        if N == 2 and i == j: return chord, []
        if abs(th - math.pi) < .3:                                              # straight through
            if A_["r"] is B_["r"]:
                r_ = A_["r"]; n_ = max(2, int(abs(B_["s"] - A_["s"]) / 2.0)); ss = [A_["s"] + (B_["s"] - A_["s"]) * k / n_ for k in range(n_ + 1)]
                return [[r_.off(s_, A_["sg"] * (A_["hw"] + o)) for s_ in ss] for o in LV], []
            return chord, []
        cvx = th < math.pi; sw = 1 if cvx else -1; r = (rmax if th > 1.25 else racute) if cvx else rout
        X = _isect(mouth(A_, 1, 0), (-ui[0], -ui[1]), mouth(B_, -1, 0), (-uj[0], -uj[1]))
        pi_ = (mouth(A_, 1, 0)[0] + ni[0] * r * sw, mouth(A_, 1, 0)[1] + ni[1] * r * sw); pj_ = (mouth(B_, -1, 0)[0] - nj[0] * r * sw, mouth(B_, -1, 0)[1] - nj[1] * r * sw)
        Ot = _isect(pi_, (-ui[0], -ui[1]), pj_, (-uj[0], -uj[1]))
        if X is None or Ot is None: return chord, []
        need = [k for k, t_ in ((i, Ot[0]), (j, Ot[1])) if t_ < .3]             # the fillet's tangent point must sit inside the mouth
        if need: return chord, need
        O = (pi_[0] - ui[0] * Ot[0], pi_[1] - ui[1] * Ot[0]); out = []
        for o in LV:
            ro = r - o * sw; mi, mj = mouth(A_, 1, o), mouth(B_, -1, o)
            if ro > .05:
                fi = (O[0] - ni[0] * ro * sw, O[1] - ni[1] * ro * sw); fj = (O[0] + nj[0] * ro * sw, O[1] + nj[1] * ro * sw)
                a0 = math.atan2(fi[1] - O[1], fi[0] - O[0]); a1 = math.atan2(fj[1] - O[1], fj[0] - O[0]); da = (a1 - a0 + math.pi) % (2 * math.pi) - math.pi; k_ = max(2, int(abs(da) / .2))
                out.append([mi] + [(O[0] + ro * math.cos(a0 + da * q / k_), O[1] + ro * math.sin(a0 + da * q / k_)) for q in range(k_ + 1)] + [mj])
            else:
                Xo = _isect(mi, (-ui[0], -ui[1]), mj, (-uj[0], -uj[1]))
                out.append([mi, (mi[0] - ui[0] * Xo[0], mi[1] - ui[1] * Xo[0]), mj] if Xo and Xo[0] > .3 and Xo[1] > .3 else [mi, mj])      # sharp tip, or the whole wedge paved out to the mouths
        return out, []
    for _ in range(40):
        grow = set()
        for i in range(N): grow.update(corner(i, (i + 1) % N)[1])
        grow = {k for k in grow if arms[k]["T"] < min(tmax, arms[k]["av"] - 1) - .01}
        if not grow: break
        for k in grow: arms[k]["T"] = min(arms[k]["T"] + 1.0, tmax, arms[k]["av"] - 1); frame(arms[k])
    cs = [corner(i, (i + 1) % N)[0] for i in range(N)]
    _patch_draw(R, m, cs, [(arms[i], arms[(i + 1) % N]) for i in range(N)], arms, xwalk)
    return dict(p=P, arms=[(a["r"].name, a["sg"], round(a["T"], 1)) for a in arms])

def _patch_draw(R, m, cs, pairs, arms, xwalk):
    """Shared by the junction and roundabout patches: asphalt inside the ring of road-edge polylines, a curb + sidewalk band per corner, a crosswalk inside each mouth, then the arms' roads are clipped back to their mouths."""
    def dedupe(pl): return [p for k, p in enumerate(pl) if k == 0 or math.dist(p, pl[k - 1]) > .02]
    ring = dedupe([p for c in cs for p in c[0]])
    if math.dist(ring[0], ring[-1]) < .02: ring.pop()
    for t in triangulate(ring): R.poly(m["asphalt"], [(*q, Z_ASPH) for q in t])
    for c, (A_, B_) in zip(cs, pairs):
        l0, l1, l2 = dedupe(c[0]), dedupe(c[1]), dedupe(c[2])
        if not (A_["r"].curbs and B_["r"].curbs): continue
        for t in triangulate(l0 + l1[::-1]): R.poly(m["curb"], [(*q, Z_CURB) for q in t])
        for p, q in zip(l0[:-1], l0[1:]): R.poly(m["curb"], [(*q, 0.0), (*p, 0.0), (*p, Z_CURB), (*q, Z_CURB)])
        for p, q in zip(l1[:-1], l1[1:]): R.poly(m["curb"], [(*p, 0.0), (*q, 0.0), (*q, Z_CURB), (*p, Z_CURB)])
        if A_["r"].sw[0 if A_["sg"] > 0 else 1] or B_["r"].sw[1 if B_["sg"] > 0 else 0]:
            for t in triangulate(l1 + l2[::-1]): R.poly(m["walk"], [(*q, Z_WALK) for q in t])
    for a in arms:
        if xwalk and a["hw"] >= 3.5 and a["T"] > 5:
            sa, sb = sorted((a["sN"] + a["sg"] * (a["T"] - 3.0), a["sN"] + a["sg"] * (a["T"] - .5))); v = -a["hw"] + .5
            while v < a["hw"] - .4:
                if abs(v) > a["r"].mh + .5: strip(R, m["white"], a["r"], sa, sb, v, v + .5, Z_MARK)
                v += 1.05
    for r in {id(a["r"]): a["r"] for a in arms}.values():
        mine = [a for a in arms if a["r"] is r]; lo = [a for a in mine if a["sg"] < 0]; hi = [a for a in mine if a["sg"] > 0]
        a_ = lo[0]["sN"] - lo[0]["T"] if lo else -1.0; b_ = hi[0]["sN"] + hi[0]["T"] if hi else r.L + 1.0
        if not r.closed: clip_pieces(r, a_, b_)
        elif a_ < 0: clip_pieces(r, a_ + r.L, r.L + 1); clip_pieces(r, -1.0, b_)
        elif b_ > r.L: clip_pieces(r, a_, r.L + 1); clip_pieces(r, -1.0, b_ - r.L)
        else: clip_pieces(r, a_, b_)

def roundabout_patch(R, m, roads, ring, rf=4.0, gapm=6.0, xwalk=True):
    """Round 58: a roundabout built whole. `ring` is the ring Road (drawn by this patch, not by draw_road): every open road that ends inside or on it is an arm, cut back to a mouth
    `gapm` m outside the ring's outer edge; between neighbouring arms the outer curb + sidewalk follow the ring and turn into each arm with a fillet of radius rf.
    The asphalt is one piece from the mouths to the centre (the island disc is drawn on top by island_disc)."""
    cx, cy, ri = ring.island; Ro = ri + CURB + 2 * ring.hw; arms = []; LV = (0.0, CURB, CURB + SWK)
    for r in roads:
        if r.closed: continue
        for sg, s_end in ((1, 0.0), (-1, r.L)):
            x, y, _, _ = r.at(s_end)
            if math.hypot(x - cx, y - cy) > Ro + 2: continue
            T = 2.0
            while T < r.L - 1 and math.hypot(r.at(s_end + sg * T)[0] - cx, r.at(s_end + sg * T)[1] - cy) < Ro + gapm: T += .25
            s_ = s_end + sg * T; x, y, tx, ty = r.at(s_); u = (sg * tx, sg * ty)
            arms.append(dict(r=r, sN=s_end, sg=sg, T=T, s=s_, c=(x, y), u=u, n=(-u[1], u[0]), hw=r.hw, ang=math.atan2(y - cy, x - cx)))
    if len(arms) < 2: print("roundabout_patch: fewer than two arms"); return None
    arms.sort(key=lambda a: a["ang"]); N = len(arms)
    def mouth(a, side, o): k = side * (a["hw"] + o); return (a["c"][0] + a["n"][0] * k, a["c"][1] + a["n"][1] * k)
    def line_circle(p, d, rad):                                                 # first hit of the ray p + t d (t > 0) with the circle of radius rad about the centre
        fx, fy = p[0] - cx, p[1] - cy; b = fx * d[0] + fy * d[1]; c_ = fx * fx + fy * fy - rad * rad; disc = b * b - c_
        if disc < 0: return None
        t = -b - math.sqrt(disc); return (p[0] + d[0] * t, p[1] + d[1] * t) if t > 0 else None
    def turn(a, side, o):
        """Points from the arm's mouth corner (side +1 = its left, -1 = its right) in to the ring's outer edge at level o, ending on the ring; also the ring angle reached."""
        d = (-a["u"][0], -a["u"][1]); nn = (a["n"][0] * side, a["n"][1] * side); m0 = mouth(a, side, 0); mo = mouth(a, side, o)
        F = line_circle((m0[0] + nn[0] * rf, m0[1] + nn[1] * rf), d, Ro + rf)
        if F is None or rf - o <= .05:
            X = line_circle(mo, d, Ro + o) or mo; return [mo, X], math.atan2(X[1] - cy, X[0] - cx)
        ro = rf - o; fl = (F[0] - nn[0] * ro, F[1] - nn[1] * ro); l = math.hypot(F[0] - cx, F[1] - cy); fc = (F[0] - (F[0] - cx) / l * ro, F[1] - (F[1] - cy) / l * ro)
        a0 = math.atan2(fl[1] - F[1], fl[0] - F[0]); a1 = math.atan2(fc[1] - F[1], fc[0] - F[0]); da = (a1 - a0 + math.pi) % (2 * math.pi) - math.pi; k_ = max(2, int(abs(da) / .2))
        return [mo] + [(F[0] + ro * math.cos(a0 + da * q / k_), F[1] + ro * math.sin(a0 + da * q / k_)) for q in range(k_ + 1)], math.atan2(F[1] - cy, F[0] - cx)
    cs = []
    for i in range(N):
        A_, B_ = arms[i], arms[(i + 1) % N]; lv = []
        for o in LV:
            pa, aa = turn(A_, 1, o); pb, ab = turn(B_, -1, o); sweep = (ab - aa) % (2 * math.pi); k_ = max(2, int(sweep / .1))
            lv.append(pa + [(cx + (Ro + o) * math.cos(aa + sweep * q / k_), cy + (Ro + o) * math.sin(aa + sweep * q / k_)) for q in range(1, k_)] + pb[::-1])
        cs.append(lv)
    _patch_draw(R, m, cs, [(arms[i], arms[(i + 1) % N]) for i in range(N)], arms, xwalk)
    return dict(arms=[(a["r"].name, a["sg"], round(a["T"], 1)) for a in arms])

GEPS = 0.0          # round 58 (arcade map sets .002): a gap end and the rounded sample on it can differ by 1e-7, which dropped the whole stretch after the gap (no curb / sidewalk up to the next sample)
def _in(gaps, s0, s1):
    return any(g0 < s1 - GEPS and g1 > s0 + GEPS for g0, g1 in gaps)

def _samples(road, s0, s1, forced=()):
    xs = [s for s in road.s if s0 < s < s1]; xs += [s for s in forced if s0 < s < s1]; xs += [s0, s1]
    # thin the dense list: keep a vertex when the heading changed > 3 deg or 5 m passed
    xs = sorted(set(round(x, 3) for x in xs)); out = [xs[0]]; last = road.at(xs[0])
    for x in xs[1:-1]:
        t = road.at(x); ang = math.degrees(math.acos(max(-1, min(1, t[2] * last[2] + t[3] * last[3]))))
        if ang > 2.5 or x - out[-1] > 24 or any(abs(x - f) < .26 for f in forced): out.append(x); last = t
    out.append(xs[-1]); return out

def strip(b, mat, road, s0, s1, o0, o1, z, forced=(), gaps=(), solid=None, hwf=None):
    """Flat upward strip between lateral offsets o0..o1 (callables or numbers; o1 > o0, positive = left) from s0 to s1. solid=z_bottom adds both side walls (curbs)."""
    f0 = o0 if callable(o0) else (lambda s: o0); f1 = o1 if callable(o1) else (lambda s: o1); forced = list(forced) + [g for gg in gaps for g in gg]
    xs = _samples(road, s0, s1, forced)
    for a, c in zip(xs[:-1], xs[1:]):
        if gaps and _in(gaps, a, c): continue
        Ra, La, Rc, Lc = [(*road.off(s, f(s)), z) for s in (a, c) for f in (f0, f1)]
        b.poly(mat, [Ra, Rc, Lc, La])
        if solid is not None:
            Rb, Rcb, Lb, Lcb = [(*p[:2], solid) for p in (Ra, Rc, La, Lc)]
            b.poly(mat, [Rb, Rcb, Rc, Ra]); b.poly(mat, [Lcb, Lb, La, Lc])

def _ranges(s0, s1, gaps):
    segs = [(s0, s1)]
    for g0, g1 in sorted(gaps):
        out = []
        for a, c in segs:
            if g1 <= a or g0 >= c: out.append((a, c)); continue
            if g0 > a: out.append((a, g0))
            if g1 < c: out.append((g1, c))
        segs = out
    return segs

def draw_road(R, road, m):
    """R = flat Builder for road surfaces; m = materials dict (asphalt, walk, curb, grass, white, yel)."""
    mh = road.mh
    for (s0, s1, f0, f1, e0, e1) in road.pieces:
        forced = [s0 + k * f0 / 8 for k in range(9)] if f0 else []; forced += [s1 - k * f1 / 8 for k in range(9)] if f1 else []
        def hwf(s, f0=f0, f1=f1, s0=s0, s1=s1): return road.hw + (_flare(s - s0, f0) if f0 else 0) + (_flare(s1 - s, f1) if f1 else 0)
        strip(R, m[road.surf], road, max(0.0, s0 - e0) if not road.closed else s0, min(road.L, s1 + e1) if not road.closed else s1, lambda s: -hwf(s), hwf, Z_ASPH, forced)
        for side, sign in (("L", 1), ("R", -1)):
            g = road.gaps[side]
            if not road.curbs: continue
            if sign > 0: strip(R, m["curb"], road, s0, s1, lambda s: hwf(s), lambda s: hwf(s) + CURB, Z_CURB, forced, g, solid=0.0)
            else: strip(R, m["curb"], road, s0, s1, lambda s: -hwf(s) - CURB, lambda s: -hwf(s), Z_CURB, forced, g, solid=0.0)
            if road.sw[0 if sign > 0 else 1]:
                if sign > 0: strip(R, m["walk"], road, s0, s1, lambda s: hwf(s) + CURB, lambda s: hwf(s) + CURB + SWK, Z_WALK, forced, g)
                else: strip(R, m["walk"], road, s0, s1, lambda s: -hwf(s) - CURB - SWK, lambda s: -hwf(s) - CURB, Z_WALK, forced, g)
        if mh:
            g = road.gaps["M"]
            strip(R, m["curb"], road, s0, s1, -mh, mh, .16, forced, g, solid=0.0); strip(R, m["grass"], road, s0, s1, -mh + .22, mh - .22, .17, forced, g)
        # paint
        skip = list(road.gaps["K"]) + ([(s0 - 1, s0 + f0 + 2.5)] if f0 else []) + ([(s1 - f1 - 2.5, s1 + 1)] if f1 else [])
        if not road.mark: continue
        def line(o, w, dash=None, mat=m["white"]):
            for a, c in _ranges(s0 + (.4 if not f0 else 0), s1 - (.4 if not f1 else 0), skip):
                if dash:
                    k = a
                    while k + dash[0] <= c: strip(R, mat, road, k, k + dash[0], o - w / 2, o + w / 2, Z_MARK); k += dash[0] + dash[1]
                else: strip(R, mat, road, a, c, o - w / 2, o + w / 2, Z_MARK, forced)
        if road.island is not None: continue                                    # rings: no paint
        line(road.hw - .3, .12); line(-road.hw + .3, .12)
        if mh:
            line(mh + .55, .1, mat=m["yel"]); line(-mh - .55, .1, mat=m["yel"])
            lanes = max(1, round((road.hw - mh - .6) / 3.4))
            for k in range(1, lanes):
                o = mh + .6 + k * (road.hw - mh - .6) / lanes; line(o, .1, (2.2, 3.8)); line(-o, .1, (2.2, 3.8))
        elif road.hw >= 3.0: line(.12, .09, mat=m["yel"]); line(-.12, .09, mat=m["yel"])
    # crosswalks
    for j in road.junctions:
        if not road.xwalk or j['child'].name in getattr(road, 'keep_median', ()): continue          # no crosswalk where the median runs on (right-in/right-out)
        for sgn in (-1, 1):
            sc = j["sA"] + sgn * (j["w"] + 2.4); v = -road.hw + .5
            while v < road.hw - .4:
                if abs(v) > mh + .5: strip(R, m["white"], road, sc - 1.3, sc + 1.3, v, v + .5, Z_MARK)
                v += 1.05

def island_disc(R, T, m, cx, cy, r):
    """Round raised island: concrete ring + grass top."""
    n = 28
    for k in range(n):
        a0, a1 = 2 * math.pi * k / n, 2 * math.pi * (k + 1) / n
        for (rr0, rr1, z, mt) in ((r - .3, r, Z_CURB, m["curb"]),):
            R.poly(mt, [(cx + rr0 * math.cos(a0), cy + rr0 * math.sin(a0), z), (cx + rr1 * math.cos(a0), cy + rr1 * math.sin(a0), z), (cx + rr1 * math.cos(a1), cy + rr1 * math.sin(a1), z), (cx + rr0 * math.cos(a1), cy + rr0 * math.sin(a1), z)][::-1])
        R.poly(m["grass"], [(cx, cy, Z_CURB), (cx + (r - .3) * math.cos(a0), cy + (r - .3) * math.sin(a0), Z_CURB), (cx + (r - .3) * math.cos(a1), cy + (r - .3) * math.sin(a1), Z_CURB)][::-1])

def ring_road(name, cx, cy, Rc, hw, rank=5, seam=0.0, swo=1, flare=5.0):
    pts = [(cx + Rc * math.cos(seam + 2 * math.pi * k / 24), cy + Rc * math.sin(seam + 2 * math.pi * k / 24)) for k in range(24)]
    r = Road(name, pts, hw=hw, rank=rank, closed=True, sw=(0, swo), flare=flare, island=(cx, cy, Rc - hw - CURB)); return r      # CCW: left = inside, right = outside

def blob(ctrl, step=3.0):
    pts = catmull(ctrl, True, step)
    area = sum(pts[i][0] * pts[(i + 1) % len(pts)][1] - pts[(i + 1) % len(pts)][0] * pts[i][1] for i in range(len(pts)))
    return pts if area > 0 else pts[::-1]

def lake(R, m, ctrl, bank=1.3, step=3.0):
    """Water blob (CCW closed control points). Returns (ring points, centroid) ; draws bank + water."""
    ring = blob(ctrl, step); cx = sum(p[0] for p in ring) / len(ring); cy = sum(p[1] for p in ring) / len(ring); n = len(ring)
    for i in range(n):
        a, c = ring[i], ring[(i + 1) % n]; pa, pc = ring[i - 1], ring[(i + 2) % n]
        def out(p, q, r_):
            tx, ty = r_[0] - q[0], r_[1] - q[1]; l = math.hypot(tx, ty) or 1; return (p[0] + ty / l * bank, p[1] - tx / l * bank)
        oa, oc = out(a, pa, c), out(c, a, pc)
        R.poly(m["bank"], [(*oa, .035), (*a, .035), (*c, .035), (*oc, .035)])
        R.poly(m["water"], [(cx, cy, .07), (*a, .07), (*c, .07)])
    return ring, (cx, cy)

def lake_colliders(ring, cx, cy, shrink=.4):
    out = []
    for i in range(len(ring)):
        a, c = ring[i], ring[(i + 1) % len(ring)]
        pts = [(cx, cy)] + [(p[0] + (cx - p[0]) * shrink / max(1e-6, math.hypot(cx - p[0], cy - p[1])), p[1] + (cy - p[1]) * shrink / max(1e-6, math.hypot(cx - p[0], cy - p[1]))) for p in (a, c)]
        out.append({"t": "poly", "pts": [[round(p[0], 2), round(p[1], 2)] for p in pts]})
    return out

def lane_path(road, off, rev=False, step=3.0, s0=0.0, s1=None):
    s1 = road.L if s1 is None else s1; xs = _samples(road, s0, s1); pts = [road.off(s, off) for s in xs]
    return pts[::-1] if rev else pts


def flat_blob(R, mat, ctrl, z, step=3.0):
    """Flat star-shaped blob (fairways, greens, bunkers) from closed Catmull control points; returns the ring."""
    ring = blob(ctrl, step); cx = sum(p[0] for p in ring) / len(ring); cy = sum(p[1] for p in ring) / len(ring)
    for i in range(len(ring)): R.poly(mat, [(cx, cy, z), (*ring[i], z), (*ring[(i + 1) % len(ring)], z)])
    return ring


def triangulate(ring):
    """Ear-clipping triangulation of a simple polygon (any winding); returns a list of CCW triangles (point triples). Used for lakes that are not star-shaped."""
    pts = list(ring); area = sum(pts[i][0] * pts[(i + 1) % len(pts)][1] - pts[(i + 1) % len(pts)][0] * pts[i][1] for i in range(len(pts)))
    if area < 0: pts = pts[::-1]
    idx = list(range(len(pts))); tris = []
    def cross(a, b, c): return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    def inside_t(p, a, b, c): return cross(a, b, p) >= -1e-9 and cross(b, c, p) >= -1e-9 and cross(c, a, p) >= -1e-9
    guard = 0
    while len(idx) > 3 and guard < 20000:
        guard += 1; ear = False
        for k in range(len(idx)):
            i0, i1, i2 = idx[k - 1], idx[k], idx[(k + 1) % len(idx)]; a, b, c = pts[i0], pts[i1], pts[i2]
            if cross(a, b, c) <= 1e-9: continue
            if any(inside_t(pts[j], a, b, c) for j in idx if j not in (i0, i1, i2) and pts[j] not in (a, b, c)): continue
            tris.append((a, b, c)); idx.pop(k); ear = True; break
        if not ear: idx.pop(0)                                       # degenerate sliver: drop a vertex and carry on
    if len(idx) == 3: tris.append((pts[idx[0]], pts[idx[1]], pts[idx[2]]))
    return tris

def lake_poly(R, m, ring, bank=1.3, z=.02):
    """Lake from an explicit outline (traced water body): water via ear clipping (works for U / L shapes), bank ring drawn outside. Returns (ring CCW, triangles)."""
    pts = list(ring); area = sum(pts[i][0] * pts[(i + 1) % len(pts)][1] - pts[(i + 1) % len(pts)][0] * pts[i][1] for i in range(len(pts)))
    if area < 0: pts = pts[::-1]
    n = len(pts)
    for i in range(n):
        a, c = pts[i], pts[(i + 1) % n]; pa, pc = pts[i - 1], pts[(i + 2) % n]
        def out(p, q, r_):
            tx, ty = r_[0] - q[0], r_[1] - q[1]; l = math.hypot(tx, ty) or 1; return (p[0] + ty / l * bank, p[1] - tx / l * bank)
        oa, oc = out(a, pa, c), out(c, a, pc)
        R.poly(m["bank"], [(*oa, .012), (*a, .012), (*c, .012), (*oc, .012)])
    tris = triangulate(pts)
    for (a, b, c) in tris: R.poly(m["water"], [(*a, z), (*b, z), (*c, z)])
    return pts, tris

def tri_colliders(tris, shrink=.4):
    out = []
    for (a, b, c) in tris:
        cx, cy = (a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3; pts = []
        for p in (a, b, c):
            d = math.hypot(cx - p[0], cy - p[1]) or 1; pts.append((p[0] + (cx - p[0]) * min(shrink, d * .4) / d, p[1] + (cy - p[1]) * min(shrink, d * .4) / d))
        out.append({"t": "poly", "pts": [[round(p[0], 2), round(p[1], 2)] for p in pts]})
    return out
