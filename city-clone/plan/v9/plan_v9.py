"""Plan v9 (round 55; user: "do some research on what makes a GTA map fun. skip trying to mimic coconut creek exact. Just make a fun drivable map. keep the publix
and other coconut creek landmarks ... come up with a couple more 2d iteration plans"). Three concepts, each 1000 x 900 m, same landmark set, different skeleton:
A ISLANDS (water + bridges = chokepoints), B FIGURE EIGHT (one flowing circuit that crosses itself), C GRID + DIAGONAL (dense blocks, many escape choices).
Draws concept_A/B/C.png and writes concepts.json. x east, y north, metres."""
import json, math, sys
from PIL import Image, ImageDraw, ImageFont
W, H = 1000, 900
def cr(pts, closed=False, n=12):
    P = list(pts); out = []; N = len(P)
    for i in (range(N) if closed else range(N - 1)):
        p0 = P[(i - 1) % N] if closed or i > 0 else P[0]; p1 = P[i % N]; p2 = P[(i + 1) % N]; p3 = P[(i + 2) % N] if closed or i + 2 < N else P[-1]
        for k in range(n):
            t = k / n; t2, t3 = t * t, t * t * t
            out.append(tuple(.5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3) for j in (0, 1)))
    if not closed: out.append(tuple(P[-1]))
    return out
KIND = {"fast": ("#ffd24a", 20, "FAST: wide sweepers, drift corners"), "straight": ("#ff8a3c", 22, "STRAIGHT: top-speed run"), "twisty": ("#4fd0ff", 9, "TWISTY: two-lane bends, hairpins"),
        "chic": ("#ff5fa2", 14, "CHICANES: S-bends, roundabouts"), "tight": ("#d9d9d9", 7, "TIGHT: short blocks, alleys, slalom"), "dirt": ("#c9a36b", 8, "DIRT: mountain / off-road"),
        "bridge": ("#ffffff", 12, "BRIDGE: choke point (cops block these)"), "local": ("#b8b8c0", 9, "")}
COL = {"PUBLIX": "#2e8b3e", "PROMENADE": "#c2457a", "GARAGE": "#7a7f8a", "CASINO": "#c8901e", "CITY HALL": "#2f6fb3", "POLICE": "#1d3f8a", "BUTTERFLY WORLD": "#58b368", "WYNMOOR": "#d8cdb6",
       "HIGH SCHOOL": "#c9a77e", "WALMART": "#2a5aa8", "DEALERS": "#9aa0a6", "McD": "#d6332a", "DAVE": "#e33b3b"}
class C:
    def __init__(s, key, title, pitch, why): s.key, s.title, s.pitch, s.why = key, title, pitch, why; s.roads = []; s.water = []; s.land = []; s.hills = []; s.lmk = []; s.jumps = []; s.rbt = []; s.base = "#5d9a3a"; s.notes = []
    def road(s, name, kind, pts, closed=False, smooth=True): s.roads.append(dict(name=name, kind=kind, closed=closed, pts=[(round(x, 1), round(y, 1)) for x, y in (cr(pts, closed) if smooth else pts)]))
    def L(s, name, x, y, w, h): s.lmk.append((name, x - w / 2, y - h / 2, x + w / 2, y + h / 2))
def lemniscate(cx, cy, a, rot, n=72):
    out = []; r = math.radians(rot)
    for i in range(n):
        t = 2 * math.pi * i / n; d = 1 + math.sin(t) ** 2; x, y = a * math.cos(t) / d, a * math.sin(t) * math.cos(t) / d * 1.25
        out.append((cx + x * math.cos(r) - y * math.sin(r), cy + x * math.sin(r) + y * math.cos(r)))
    return out

# ---------------------------------------------------------------- A: THE ISLANDS
A = C("A", "A · THE ISLANDS", "Three islands, six bridges.", ["Water splits the town into three islands, each with its own look and its own ring road.",
      "Bridges are the choke points: cops block them, so you jump the channel off a ramp instead.", "Small islands = you always know where you are (GTA 3 / Vice City)."])
A.base = "#3f8fd0"
A.land = [[(40, 430), (60, 700), (190, 850), (430, 860), (486, 700), (440, 520), (300, 450), (150, 410)],            # NW: shops island
          [(560, 860), (820, 860), (960, 720), (965, 400), (900, 150), (760, 120), (640, 300), (540, 480), (566, 660)],    # E: mountain island
          [(40, 300), (60, 90), (300, 40), (640, 40), (700, 110), (580, 240), (430, 370), (270, 340), (130, 320)]]         # S: lake island
A.hills = [(800, 640, 105, 88)]; A.water = [("ell", 250, 180, 95, 55)]
A.road("Shops Ring", "fast", [(90, 450), (100, 690), (205, 810), (410, 818), (446, 700), (408, 545), (290, 482), (160, 448)], closed=True)
A.road("Mountain Ring", "fast", [(600, 815), (810, 820), (920, 700), (925, 410), (866, 190), (770, 165), (668, 318), (580, 486), (604, 660)], closed=True)
A.road("Lake Ring", "twisty", [(90, 270), (104, 110), (300, 78), (610, 76), (650, 118), (556, 222), (420, 330), (270, 300), (150, 286)], closed=True)
A.road("Promenade Blvd", "straight", [(100, 620), (446, 640)], smooth=False); A.road("Lyons Blvd", "straight", [(600, 560), (925, 560)], smooth=False)
A.road("Mountain Rd", "dirt", [(770, 822), (776, 740), (840, 700), (872, 640), (830, 585), (776, 598), (800, 640)])
A.road("Hammock streets", "tight", [(300, 78), (300, 130)], smooth=False); A.road("Hammock streets", "tight", [(420, 78), (430, 200), (420, 330)]); A.road("Hammock streets", "tight", [(360, 205), (556, 222)], smooth=False); A.road("Hammock streets", "tight", [(520, 76), (500, 215)], smooth=False)
A.road("School Loop", "chic", [(668, 318), (740, 330), (800, 300), (866, 190)]); A.road("Wynmoor Blvd", "local", [(925, 470), (860, 470), (800, 420), (740, 440), (668, 400)])
for nm, p, q in (("North Bridge", (446, 760), (600, 760)), ("City Hall Bridge", (428, 570), (584, 540)), ("Casino Bridge", (190, 452), (200, 292)), ("Canal Bridge", (330, 492), (380, 318)), ("School Bridge", (600, 172), (700, 240)), ("South Bridge", (650, 118), (770, 165))):
    A.road(nm, "bridge", [p, q], smooth=False)
A.L("PROMENADE", 270, 730, 150, 70); A.L("PUBLIX", 330, 560, 90, 50); A.L("CASINO", 150, 530, 70, 50); A.L("GARAGE", 370, 680, 46, 36); A.L("WALMART", 180, 650, 70, 40)
A.L("CITY HALL", 650, 600, 54, 44); A.L("POLICE", 660, 510, 50, 34); A.L("BUTTERFLY WORLD", 682, 746, 76, 46); A.L("HIGH SCHOOL", 780, 250, 84, 50); A.L("WYNMOOR", 860, 400, 80, 44); A.L("McD", 760, 520, 44, 34); A.L("DEALERS", 870, 520, 70, 36)
A.L("DAVE", 250, 140, 20, 18)
A.jumps = [(498, 660, "channel"), (490, 470, "channel"), (410, 400, "channel"), (800, 640, "summit"), (370, 680, "roof"), (270, 760, "fountain"), (600, 250, "channel")]

# ---------------------------------------------------------------- B: THE FIGURE EIGHT
B = C("B", "B · THE FIGURE EIGHT", "One big circuit that crosses itself in the middle.", ["The main road is a racing figure-8: you never have to stop, and every lap passes City Hall twice.",
      "The crossing is the showpiece: a big X-junction where chases collide.", "Each loop wraps a set piece: the lake on one side, Trash Mountain on the other. Cut-throughs across each loop."])
B.road("The Eight", "fast", lemniscate(500, 450, 440, 32), closed=True, smooth=False)
B.hills = [(712, 584, 120, 92)]; B.water = [("ell", 290, 318, 104, 70)]
B.road("Lyons Blvd", "straight", [(500, 40), (500, 860)], smooth=False)
B.road("Sample Rd", "chic", [(40, 620), (130, 640), (220, 600), (300, 610), (380, 560), (440, 490), (500, 450)]); B.road("Sample Rd", "chic", [(500, 450), (560, 410), (620, 340), (700, 330), (780, 290), (870, 300), (960, 270)])
B.road("Lakeshore Dr", "twisty", [(150, 300), (175, 390), (250, 420), (350, 408), (410, 350), (390, 270), (300, 232), (200, 244)], closed=True)
B.road("Mountain Rd", "dirt", [(585, 520), (620, 610), (700, 690), (790, 670), (830, 590), (780, 520), (700, 540), (712, 584)])
B.road("Coast Rd", "twisty", [(40, 620), (60, 760), (160, 850), (500, 860)]); B.road("Coast Rd", "twisty", [(500, 40), (840, 50), (940, 140), (960, 270)])
for i, x in enumerate((560, 620, 680, 740)): B.road("Hammock streets", "tight", [(x, 120 + (i % 2) * 10), (x + 10, 200), (x, 262 - i * 6)])
B.road("Hammock streets", "tight", [(500, 150), (800, 140)], smooth=False); B.road("Hammock streets", "tight", [(500, 215), (800, 205)], smooth=False)
B.road("Promenade Blvd", "local", [(160, 850), (200, 740), (300, 700), (500, 700)]); B.road("Wynmoor Blvd", "local", [(960, 270), (930, 420), (880, 470)])
B.rbt = [(500, 450, 44, "City Hall Circle")]; B.L("CITY HALL", 500, 450, 40, 34); B.L("POLICE", 585, 395, 46, 32); B.L("PUBLIX", 400, 760, 110, 54); B.L("PROMENADE", 230, 790, 130, 60); B.L("GARAGE", 330, 660, 46, 36); B.L("CASINO", 110, 530, 74, 52)
B.L("WALMART", 100, 700, 70, 40); B.L("DEALERS", 420, 620, 80, 34); B.L("McD", 420, 372, 44, 34); B.L("BUTTERFLY WORLD", 572, 826, 80, 44); B.L("HIGH SCHOOL", 660, 80, 90, 44); B.L("WYNMOOR", 900, 400, 70, 60); B.L("DAVE", 290, 318, 20, 18)
B.jumps = [(500, 450, "the crossing"), (712, 584, "summit"), (330, 660, "roof"), (230, 790, "fountain"), (350, 408, "lake hop"), (640, 300, "crest")]
B.road("Dave's Causeway", "tight", [(410, 350), (350, 330), (300, 318)], smooth=False)

# ---------------------------------------------------------------- C: GRID + DIAGONAL
Cc = C("C", "C · THE GRID + THE DIAGONAL", "A tight downtown of short blocks, cut by one long diagonal.", ["Short blocks = a turn every few seconds: the most escape choices in a chase, alleys through every block.",
       "One diagonal boulevard slices the grid (odd-shaped corners, long sightlines to the landmark at each end).", "A river on the east with two bridges; the fast coast road wraps the lot."])
gx = [240, 330, 420, 510, 600, 690]; gy = [250, 330, 410, 490, 570, 650]
for x in gx: Cc.road("Grid", "tight", [(x, gy[0]), (x, gy[-1])], smooth=False)
for y in gy: Cc.road("Grid", "tight", [(gx[0], y), (gx[-1], y)], smooth=False)
Cc.road("The Diagonal", "straight", [(90, 110), (880, 800)], smooth=False)
Cc.road("Coast Rd", "fast", [(700, 820), (560, 850), (300, 840), (120, 745), (60, 520), (66, 250), (110, 120), (300, 60), (600, 56), (760, 90)])
Cc.water = [("line", [(770, 0), (750, 200), (790, 400), (760, 600), (800, 900)], 46), ("ell", 150, 612, 56, 48)]
Cc.hills = [(900, 300, 90, 110)]
Cc.road("River Rd", "twisty", [(760, 90), (716, 200), (742, 330), (724, 470), (740, 600), (700, 820)])
Cc.road("Mountain Rd", "dirt", [(830, 180), (900, 190), (950, 280), (910, 380), (860, 330), (900, 300)]); Cc.road("East Side", "local", [(826, 520), (846, 640), (880, 800)]); Cc.road("East Side", "local", [(826, 520), (830, 180)])
for nm, p, q in (("South Bridge", (724, 250), (830, 250)), ("North Bridge", (735, 520), (826, 520))): Cc.road(nm, "bridge", [p, q], smooth=False)
Cc.road("Lakeshore Dr", "twisty", [(62, 520), (130, 540), (222, 566), (240, 650)]); Cc.road("Lakeshore Dr", "twisty", [(240, 650), (214, 722), (150, 748), (120, 745)])
Cc.road("Alleys", "local", [(285, 250), (285, 650)], smooth=False); Cc.road("Alleys", "local", [(465, 250), (465, 650)], smooth=False); Cc.road("Alleys", "local", [(240, 290), (690, 290)], smooth=False)
Cc.rbt = [(465, 437, 26, "City Hall Circle")]
Cc.L("CITY HALL", 465, 437, 30, 30); Cc.L("POLICE", 555, 372, 56, 40); Cc.L("PUBLIX", 375, 610, 70, 50); Cc.L("PROMENADE", 465, 730, 200, 60); Cc.L("GARAGE", 645, 340, 56, 44); Cc.L("CASINO", 150, 330, 80, 60)
Cc.L("WALMART", 420, 150, 110, 54); Cc.L("DEALERS", 600, 160, 100, 40); Cc.L("McD", 375, 452, 44, 34); Cc.L("BUTTERFLY WORLD", 916, 690, 76, 50); Cc.L("HIGH SCHOOL", 555, 612, 70, 48); Cc.L("WYNMOOR", 900, 520, 70, 60); Cc.L("DAVE", 168, 700, 20, 18)
Cc.jumps = [(645, 340, "roof"), (465, 730, "fountain"), (778, 380, "river"), (770, 640, "river"), (900, 300, "summit"), (150, 612, "lake hop")]

def draw(c, path):
    S = 1.25; im = Image.new("RGB", (int(W * S) + 40, int(H * S) + 290), "#1b2619"); d = ImageDraw.Draw(im)
    try: F = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 13); FS = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 14); FB = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 26)
    except Exception: F = FS = FB = ImageFont.load_default()
    OY = 96; P = lambda x, y: (20 + x * S, OY + (H - y) * S)
    d.text((20, 14), c.title, fill="#fff", font=FB); d.text((20, 50), c.pitch + "   1000 x 900 m", fill="#cfd8c8", font=FS)
    d.rectangle([P(0, H), P(W, 0)], fill=c.base)
    for poly in c.land: d.polygon([P(*p) for p in cr(poly, True)], fill="#5d9a3a")
    for w in c.water:
        if w[0] == "ell": _, x, y, rx, ry = w; d.ellipse([P(x - rx, y + ry), P(x + rx, y - ry)], fill="#3f8fd0")
        else: d.line([P(*p) for p in cr(w[1])], fill="#3f8fd0", width=int(w[2] * S), joint="curve")
    for (x, y, rx, ry) in c.hills:
        for k, col in ((1, "#7d7448"), (.72, "#867d4e"), (.45, "#93895a"), (.2, "#a39a6a")): d.ellipse([P(x - rx * k, y + ry * k), P(x + rx * k, y - ry * k)], fill=col)
    for n, x0, y0, x1, y1 in c.lmk: d.rectangle([P(x0, y1), P(x1, y0)], fill=COL[n], outline="#101410")
    order = ["local", "alley", "tight", "dirt", "twisty", "chic", "avenue", "fast", "straight", "bridge"]
    for r in sorted(c.roads, key=lambda r: order.index(r["kind"])):
        col, wdt, _ = KIND[r["kind"]]; pts = [P(*p) for p in r["pts"]] + ([P(*r["pts"][0])] if r["closed"] else [])
        d.line(pts, fill="#2b2e34", width=int((wdt + 5) * S), joint="curve"); d.line(pts, fill=col, width=max(3, int(wdt * S * .5)), joint="curve")
    for x, y, r_, n in c.rbt: d.ellipse([P(x - r_, y + r_), P(x + r_, y - r_)], outline="#2b2e34", width=int(11 * S)); d.ellipse([P(x - r_, y + r_), P(x + r_, y - r_)], outline="#ff5fa2", width=int(4 * S))
    for x, y, n in c.jumps: q = P(x, y); d.ellipse([q[0] - 10, q[1] - 10, q[0] + 10, q[1] + 10], fill="#ffe14a", outline="#111"); d.text((q[0] - 3, q[1] - 8), "J", fill="#111", font=F)
    for n, x0, y0, x1, y1 in c.lmk:
        q = P((x0 + x1) / 2, y1); tw = d.textlength(n, font=F); d.rectangle([q[0] - tw / 2 - 3, q[1] - 18, q[0] + tw / 2 + 3, q[1] - 1], fill="#101410"); d.text((q[0] - tw / 2, q[1] - 17), n, fill="#fff", font=F)
    for (x, y, rx, ry) in c.hills: q = P(x, y - ry * .55); d.text((q[0] - 56, q[1]), "TRASH MOUNTAIN", fill="#fff", font=F)
    y0 = OY + int(H * S) + 14; used = [k for k in order[::-1] if k != "local" and any(r["kind"] == k for r in c.roads)]
    for i, k in enumerate(used):
        col, _, txt = KIND[k]; xx = 20 + (i % 2) * 630; yy = y0 + (i // 2) * 24; d.line([(xx, yy + 9), (xx + 40, yy + 9)], fill=col, width=7); d.text((xx + 50, yy), txt, fill="#e8eee2", font=FS)
    yy = y0 + ((len(used) + 1) // 2) * 24 + 8; d.ellipse([20, yy, 40, yy + 20], fill="#ffe14a", outline="#111"); d.text((27, yy + 2), "J", fill="#111", font=F); d.text((70, yy + 2), "jump / ramp", fill="#e8eee2", font=FS)
    L = sum(math.dist(a, b) for r in c.roads for a, b in zip(r["pts"], r["pts"][1:])); nj = len(c.jumps); nb = sum(1 for r in c.roads if r["kind"] == "bridge")
    d.text((330, yy + 2), f"{L/1000:.1f} km of road   ·   {nj} jumps   ·   {nb} bridges", fill="#cfd8c8", font=FS)
    im.save(path); return round(L)
if __name__ == "__main__":
    out = {}
    for c in (A, B, Cc): out[c.key] = dict(title=c.title, km=draw(c, f"concept_{c.key}.png") / 1000, roads=c.roads, landmarks=c.lmk, jumps=c.jumps, water=c.water, land=c.land, hills=c.hills)
    json.dump(out, open("concepts.json", "w")); print({k: v["km"] for k, v in out.items()})
