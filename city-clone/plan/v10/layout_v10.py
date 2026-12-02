"""Round 57: concept D (plan_v10.py, the user's pick: "hell yes. i love it. build this in 3d. make sure publix and daves house are on opposite sides of the
map. houses can have drive ways. not just daves") as builder data: layout.json in the plan/v7 schema that blender/scripts/cc_scene.py reads (WORLD=arcade),
plus the arcade extras (canals, rank overrides, mountain, ramps, sites). 1000 x 900 m, x east, y north. Publix is north-west (150, 660), Dave south-east (868, 147).
Streets are built as the longest continuous runs so roads.py sees real streets; a street that ends on another one runs 2 m past its centre-line (that is how
roads.py finds the junction); where the plan's Diagonal crosses the grid it goes exactly through grid corners (rows/columns were nudged for that)."""
import json, math, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, "..", "v9")); from plan_v9 import cr
X = [60, 150, 250, 330, 430, 520, 620, 740]; Y = [60, 150, 250, 330, 430, 520, 620, 710, 790, 840]
CAN1 = 290.0; CAN2 = 665.0; CW = 16.0
LY, SA = 4, 4                                                        # Lyons Rd = column 4 (x 430), Sample Rd = row 4 (y 430)
def cxj(i, y): return X[i] + ({1: 26, 3: 18}.get(i, 0) if y > Y[SA] else 0)          # columns jog north of Sample Rd
def ryj(j, x): return Y[j] + ({2: 22, 3: 16}.get(j, 0) if x > X[LY] else 0)         # rows jog east of Lyons Rd
PKW = cr([(744, 60), (772, 190), (744, 330), (776, 470), (748, 600), (772, 720), (750, 840)], n=24)      # round 58: the parkway ends ON 1 St and 10 St (L corners, built as junction patches), no stubs past them
def pkx(y): return min(PKW, key=lambda p: abs(p[1] - y))[0]
GONE_C = {(5, 7), (1, 5), (1, 6), (1, 7), (6, 1), (6, 2), (1, 2), (1, 3), (3, 6)}    # (column, row interval) with no street: Promenade, Publix, Butterfly, school, casino, canal 2
GONE_R = {(3, 0), (3, 1), (6, 0), (6, 1), (2, 5), (2, 6)}                             # (row, column interval): casino, Publix, school
NOBR1 = {2: "ramp", 3: "ramp", 5: "end", 6: "ramp", 8: "end"}                         # rows that do not bridge canal 1
ROADS = []; RAMPS = []
def road(name, kind, w, pts, rank=None, closed=False, **kw):
    d = dict(name=name, kind=kind, w=w, closed=closed, pts=[[round(x, 2), round(y, 2)] for x, y in pts]); d.update(kw)
    if rank is not None: d["rank"] = rank
    ROADS.append(d)
RC = 27.0                                                            # City Hall Circle (r 30): the avenues run 3 m past the ring's centre-line, so the ring (rank 13) cuts them and opens its sidewalk for each mouth
# ---- columns (rank 5) and Lyons Rd
for i in range(7):
    runs = []; cur = None
    for j in range(len(Y) - 1):
        ok = (i, j) not in GONE_C; x = cxj(i, (Y[j] + Y[j + 1]) / 2); ya, yb = ryj(j, X[i] + (1 if i > LY else 0)), ryj(j + 1, X[i] + (1 if i > LY else 0))
        if ok and cur and cur[0] == x: cur[2] = yb
        else:
            if cur: runs.append(cur)
            cur = [x, ya, yb] if ok else None
    if cur: runs.append(cur)
    for k, (x, y0, y1) in enumerate(runs):
        if i == LY:
            if y0 < Y[SA] < y1:
                road("Lyons Rd", "art", 20, [(x, y0 - 2), (x, Y[SA] - RC)]); road("Lyons Rd N", "art", 20, [(x, Y[SA] + RC), (x, y1 + 2)], rank=12, mh=2.0, flare=7.0)
            continue
        a = y0 - (2 if y0 > Y[0] else 0 if i == 0 else 4); b = y1 + (2 if y1 < Y[-1] else 0 if i == 0 else 4)      # 1 Ave ends exactly on the two west corners (junction patches)
        if i == 5 and y0 <= CAN2 <= y1:                              # 6 Ave stops at canal 2 on both banks: a ramp each side (jump it either way)
            road(f"{i + 1} Ave", "loc", 8, [(x, a), (x, CAN2 - 14)], rank=5); road(f"{i + 1} Ave N", "loc", 8, [(x, CAN2 + 14), (x, b)], rank=5)
            RAMPS.append([x + 2.0, CAN2 - 21, 90.0, 7.0, 3.6, 36]); RAMPS.append([x - 2.0, CAN2 + 21, -90.0, 7.0, 3.6, 36]); continue      # each ramp in its own right-hand lane; 6th value = longest flight (m), so you land just past the far bank
        road(f"{i + 1} Ave" + ("" if k == 0 else " N"), "loc", 8, [(x, a), (x, b)], rank=5)
# ---- rows (rank 4) and Sample Rd
for j in range(len(Y)):
    segs = []
    for i in range(len(X) - 1):
        if (j, i) in GONE_R: continue
        xm = (X[i] + X[i + 1]) / 2; y = ryj(j, xm); x0 = cxj(i, y - 1) if i > 0 else X[0]; x1 = cxj(i + 1, y - 1) if i + 1 < 7 else pkx(y)
        if i == 2 and j in NOBR1:                                    # canal 1: stop on both banks
            segs.append([y, x0, CAN1 - 13, None]); segs.append([y, CAN1 + 13, x1, None])
            if NOBR1[j] == "ramp": RAMPS.append([CAN1 - 20, y - 2.0, 0.0, 7.0, 3.6, 36]); RAMPS.append([CAN1 + 20, y + 2.0, 180.0, 7.0, 3.6, 36])
            continue
        segs.append([y, x0, x1, None])
    runs = []
    for s in segs:
        if runs and runs[-1][0] == s[0] and abs(runs[-1][2] - s[1]) < 30 and not (abs(runs[-1][2] - (CAN1 - 13)) < .1): runs[-1][2] = s[2]
        else: runs.append(s[:3])
    for k, (y, x0, x1) in enumerate(runs):
        e0 = 0 if abs(x0 - (CAN1 + 13)) < .1 else ((0 if j in (0, 9) else 4) if x0 <= X[0] else 2); e1 = 0 if abs(x1 - (CAN1 - 13)) < .1 or (j in (0, 9) and x1 >= 700) else 2      # 1 St / 10 St end exactly on the corners
        if j == SA:
            road("Sample Rd", "art", 16, [(x0 - e0, y), (X[LY] - RC, y)], rank=9); road("Sample Rd E", "art", 16, cr([(X[LY] + RC, y), (640, y), (690, y + 2), (728, y + 8), (pkx(y + 10) + 2.5, y + 10)], n=10), rank=9); break      # eases 10 m north to line up with Wynmoor Blvd across the parkway
        road(f"{j + 1} St" + ("" if k == 0 else f" {'ABCD'[k]}"), "loc", 8, [(x0 - e0, y), (x1 + e1, y)], rank=4)
# ---- the Diagonal (through the grid corners), the parkway, alleys
k_ = RC / math.sqrt(2)
DQ = next((a[0] + (b[0] - a[0]) * (a[0] - a[1]) / ((a[0] - a[1]) - (b[0] - b[1])),) * 2 for a, b in zip(PKW, PKW[1:]) if a[1] > 600 and (a[0] - a[1]) * (b[0] - b[1]) <= 0)      # where the line y = x meets the parkway
road("The Diagonal", "art", 14, [(X[0], Y[0]), (X[LY] - k_, Y[SA] - k_)], rank=11, flare=6.0); road("The Diagonal N", "art", 14, [(X[LY] + k_, Y[SA] + k_), DQ], rank=11, flare=6.0)
road("Canal Pkwy", "art", 18, PKW, rank=11.5, flare=6.5, smooth=True)
for (x, y0, y1) in ((118, 430, 520), (475, 520, 620), (680, 710, 790)): road("alley", "alley", 5, [(x, y0 - 2), (x, y1 + 2)], rank=2)
road("alley", "alley", 5, [(428, 205), (522, 205)], rank=2)
# ---- the east third
def px(y, d=2): return pkx(y) - d                                     # a point just past the parkway's centre-line (coming from the east)
road("Hammocks Way", "loc", 9, cr([(px(200, 2.5), 200.5), (792, 205), (814, 236), (866, 252), (924, 236), (952, 186), (940, 126), (890, 92), (820, 88), (px(96, 2.5), 96)], n=10), rank=4)
road("Dave's Ct", "loc", 8, [(866, 254), (868, 212), (868, 174)], rank=3.6)
WYN = [(830, 392), (885, 378), (940, 392), (962, 440), (945, 488), (885, 504), (830, 490), (812, 440)]            # counter-clockwise round the lake
road("Wynmoor Loop", "loc", 9, cr(WYN, closed=True, n=8), closed=True)
road("Wynmoor Blvd", "loc", 10, [(px(440), 440), (815, 440)], rank=4)
def tee(C, k, side, closed=False, past=2.5, out=24.0):               # a square T onto the spline through C at its control point k: (end just past the centre-line, approach point `out` m away); side +1 = right of travel
    a, b = C[(k - 1) % len(C)] if closed or k > 0 else C[k], C[(k + 1) % len(C)] if closed or k + 1 < len(C) else C[k]; tx, ty = b[0] - a[0], b[1] - a[1]; l = math.hypot(tx, ty); nx, ny = side * ty / l, -side * tx / l
    return (C[k][0] - nx * past, C[k][1] - ny * past), (C[k][0] + nx * out, C[k][1] + ny * out)
HAM = [(924, 236), (952, 186), (940, 126)]                                                    # Hammocks Way's east side (clockwise: outside = left)
l0, l1 = tee(HAM, 1, -1); w0, w1 = tee(WYN, 2, 1, True); n0, n1 = tee(WYN, 4, 1, True)
road("Lakeshore Dr", "loc", 8, cr([l0, l1, (990, 226), (988, 300), (977, 346), w1, w0], n=10), rank=3.5)          # round 58: leaves Hammocks Way and meets the Wynmoor loop square on
road("Lakeshore Dr N", "loc", 8, cr([n0, n1, (980, 548), (984, 610), (972, 652)], n=10), rank=3.5)
MTN = dict(x=880.0, y=745.0, rx=92.0, ry=86.0, h=17.0,
           road=[[round(a, 1), round(b, 1)] for a, b in cr([(pkx(745) + 9, 745), (800, 748), (826, 790), (880, 812), (938, 794), (956, 744), (934, 700), (886, 688), (852, 708), (846, 746), (866, 762), (892, 746)], n=10)],
           road2=[[round(a, 1), round(b, 1)] for a, b in cr([(972, 652), (962, 676), (944, 694)], n=6)], summit=[880.0, 745.0])
RAMPS.append([896.0, 746.0, 180.0, 7.0, 5.0])                                                                         # the summit jump: west, down the mountain toward the grid
PATCHES = [[X[0], Y[0]], [X[0], Y[-1]], [150, 150], [250, 250], [330, 330], [520, 520], [620, 620], [710, 710], [round(DQ[0], 2), round(DQ[1], 2)], list(PKW[0]), list(PKW[-1])]      # round 58: junctions roads.junction_patch builds whole
PATCHES += [[pkx(ryj(j, 700)), ryj(j, 700)] for j in range(1, 9) if j != SA and (j, 6) not in GONE_R] + [[pkx(Y[SA] + 10), Y[SA] + 10], [pkx(200.5), 200.5], [pkx(96), 96]]      # every street that meets the curving parkway
PATCHES += [list(HAM[1]), [866, 252], list(WYN[2]), list(WYN[4]), [812, 440]]                  # the east side: Lakeshore Dr on Hammocks Way and on the Wynmoor loop, Dave's Ct, Wynmoor Blvd
# ---- lots + buildings (in the superblocks). dir: v = rows of stalls along y, h = along x, n = no parking
def B(label, x0, y0, x1, y1, color="#999"): return dict(label=label, x0=x0, y0=y0, x1=x1, y1=y1, color=color)
def lot(x0, y0, x1, y1, d, *b): return dict(poly=[[x0, y0], [x1, y0], [x1, y1], [x0, y1]], dir=d, step=3, buildings=list(b))
LOTS = [
    lot(70, 530, 240, 700, "h", B("PUBLIX", 92, 656, 238, 698, "#2e8b3e")),
    lot(442, 720, 610, 780, "n", B("PLAZA", 444, 736, 608, 764, "#e4d9c2"), B("SHOPS", 446, 766, 606, 779, "#c2457a"), B("SHOPS_N", 446, 721, 606, 734, "#c2457a")),
    lot(70, 260, 240, 420, "h", B("SEMINOLE CASINO", 96, 300, 222, 372, "#c8901e")),
    lot(356, 466, 416, 513, "n", B("CITY HALL", 360, 468, 414, 511, "#2f6fb3")),      # round 58: moved north, clear of the circle and its sidewalk
    lot(530, 440, 610, 510, "h", B("POLICE", 534, 468, 606, 506, "#1d3f8a")),
    lot(340, 258, 420, 322, "h", B("PAD:fastfood:mcd:s", 368, 296, 392, 314, "#d6332a")),
    lot(160, 70, 240, 140, "h", B("P:walmart:s:9", 164, 102, 236, 138, "#2a5aa8")),
    lot(340, 70, 420, 140, "h", B("TOYOTA", 352, 106, 408, 136, "#9aa0a6")),
    lot(630, 530, 730, 610, "n", B("GARAGE", 646, 544, 714, 596, "#7a7f8a")),
    lot(530, 356, 610, 420, "h", B("STRIP:w:3:cc_7eleven", 580, 360, 606, 416, "#d9c9a8")),   # (moved off the block the Diagonal crosses)
    lot(440, 282, 510, 336, "n", B("P:cvs:w:6", 462, 286, 506, 332, "#c8201c")),
    lot(440, 70, 510, 140, "h", B("MAACO", 452, 106, 498, 134, "#1d3b6e")),      # round 62 (phase 3): the garage (repair, respray, upgrades, cars)
]
# round 61 (phase 2): shops you can walk into and hold up (viewer/rob.js). door = the ring in front of the entrance, out = where you stand when you come back out, take = the register
SHOPS = [dict(id="mcd", kind="mcd", name="McDonald's", door=[380.0, 297.4], out=[380.0, 294.8], take=[320, 640], col="#d6332a", ch="M"),
         dict(id="cvs", kind="cvs", name="CVS", door=[460.3, 309.0], out=[457.6, 309.0], take=[450, 900], col="#c8201c", ch="C"),
         dict(id="711", kind="seven", name="7-Eleven", door=[577.2, 384.8], out=[574.6, 384.8], take=[180, 420], col="#0a8a5e", ch="7")]
# round 62 (phase 3): the garage marker in front of the Maaco bays, and the house that becomes home (the builder picks the generated house nearest this point)
GARAGE = dict(name="Maaco", at=[475.0, 101.5]); HOME_NEAR = [200.0, 478.0]
# round 61 (phase 2): where each character waits when you are not playing him (at = x, y, facing deg; ride = his parked ride x, y, heading deg). viewer/crew.js
CREW = [{"id": "marc", "at": [221.0, 603.0, 0], "ride": [217.0, 600.0, 180]}, {"id": "aaron", "at": [209.0, 398.0, 0], "ride": [206.3, 395.0, 0]}, {"id": "chris", "at": [549.5, 396.5, 0], "ride": [548.0, 393.5, 0]}]
LAKES = [dict(x=887.0, y=441.0, rx=44.0, ry=28.0), dict(x=822.0, y=150.0, rx=20.0, ry=22.0)]
CULS = [dict(x=868.0, y=172.0, r=11.0, drives=[[865.0, 159.0]])]                              # drives: where the circle's curb opens for a driveway (Dave's)
ZONES = [dict(label="TRASH MOUNTAIN", poly=[[MTN["x"] - MTN["rx"], MTN["y"] - MTN["ry"]], [MTN["x"] + MTN["rx"], MTN["y"] - MTN["ry"]], [MTN["x"] + MTN["rx"], MTN["y"] + MTN["ry"]], [MTN["x"] - MTN["rx"], MTN["y"] + MTN["ry"]]], color="#8a7a52"),
         dict(label="BUTTERFLY WORLD PARK", poly=[[70, 720], [240, 720], [240, 780], [70, 780]], color="#7cc05a"),
         dict(label="COCONUT CREEK HIGH", poly=[[528, 158], [736, 158], [736, 338], [528, 338]], color="#7cae5e"),
         dict(label="STADIUM", poly=[[630, 354], [736, 354], [736, 422], [630, 422]], color="#7cc05a"),
         dict(label="WYNMOOR", poly=[[800, 340], [990, 340], [990, 545], [800, 545]], color="#6aa548")]
out = dict(bounds=dict(xw=0, xe=1000, ys=0, yn=900), arterials=dict(x441=-1e6, xpower=1e6), canal=dict(x=CAN1, y0=44, y1=856, w=CW),
           canals=[dict(x0=CAN1, y0=44, x1=CAN1, y1=856, w=CW), dict(x0=CAN1 + CW / 2, y0=CAN2, x1=pkx(CAN2) - 16, y1=CAN2, w=CW)],
           roads=ROADS, culs=CULS, roundabouts=[dict(x=X[LY], y=Y[SA], r=30, rank=13)], patches=PATCHES, lakes=LAKES, houses=[], zones=ZONES, lots=LOTS, cuts=[], jumps=[], breakers=[], hides=[], stars=[], bridges=[], blocks=[], routes=[],
           dave=[868.0, 147.0], publix=[205.0, 640.0], gate=[790.0, 440.0], mountain=MTN, ramps=RAMPS, no_houses=["Wynmoor Loop", "Wynmoor Blvd", "Canal Pkwy"],
           shops=SHOPS, crew=CREW, garage=GARAGE, home_near=HOME_NEAR, sites=dict(school=[270, 112], stadium=[683, 388], butterfly=[155, 750], wynmoor=[887, 441], gate=[792, 440]))
json.dump(out, open(os.path.join(HERE, "layout.json"), "w"))
if __name__ == "__main__":
    from PIL import Image, ImageDraw
    S = 1.2; im = Image.new("RGB", (int(1000 * S), int(900 * S)), "#5d9a3a"); d = ImageDraw.Draw(im); P = lambda x, y: (x * S, (900 - y) * S)
    for c in out["canals"]: d.line([P(c["x0"], c["y0"]), P(c["x1"], c["y1"])], fill="#3f8fd0", width=int(c["w"] * S))
    for l in LAKES: d.ellipse([P(l["x"] - l["rx"], l["y"] + l["ry"]), P(l["x"] + l["rx"], l["y"] - l["ry"])], fill="#3f8fd0")
    d.ellipse([P(MTN["x"] - MTN["rx"], MTN["y"] + MTN["ry"]), P(MTN["x"] + MTN["rx"], MTN["y"] - MTN["ry"])], fill="#867d4e"); d.line([P(*p) for p in MTN["road"]], fill="#c9a36b", width=6); d.line([P(*p) for p in MTN["road2"]], fill="#c9a36b", width=6)
    for l in LOTS:
        p = l["poly"]; d.rectangle([P(p[0][0], p[2][1]), P(p[2][0], p[0][1])], fill="#6a6c70")
        for b in l["buildings"]: d.rectangle([P(b["x0"], b["y1"]), P(b["x1"], b["y0"])], fill=b["color"])
    for r in ROADS: d.line([P(*p) for p in r["pts"]] + ([P(*r["pts"][0])] if r["closed"] else []), fill="#2b2e34", width=max(2, int(r["w"] * S)))
    for r in ROADS: d.line([P(*p) for p in r["pts"]] + ([P(*r["pts"][0])] if r["closed"] else []), fill={"art": "#ffb86b", "alley": "#8f949c"}.get(r["kind"], "#e8e8e8"), width=1)
    for (x, y, *_) in RAMPS: q = P(x, y); d.ellipse([q[0] - 5, q[1] - 5, q[0] + 5, q[1] + 5], fill="#ffe14a")
    d.ellipse([P(X[LY] - 30, Y[SA] + 30), P(X[LY] + 30, Y[SA] - 30)], outline="#ff5fa2", width=5)
    im.save(os.path.join(HERE, "layout_check.png")); print(len(ROADS), "roads", len(RAMPS), "ramps", round(sum(math.dist(a, b) for r in ROADS for a, b in zip(r["pts"], r["pts"][1:])) / 1000, 1), "km")
