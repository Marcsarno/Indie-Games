"""Plan v10 (round 56; user on the v9 concepts: "not enough turns. there are not islands in coconut creek. just canals. i like c the best. keep that grid style of
driving for like 65% of the map, but then add some variety. try again."). Concept D: THE GRID + THE CANALS. 1000 x 900 m.
West two thirds = a street grid that makes you turn: uneven blocks, streets that jog at the avenues, superblocks round the landmarks (T-junctions), alleys,
two straight canals with only some streets bridged (the rest dead-end at a ramp or the bank), one diagonal boulevard. East third = the variety: a sweeping parkway,
Trash Mountain's dirt road, the Wynmoor lake loop, the Hammocks' S-bend cul-de-sacs, a twisty lakeshore road linking them."""
import sys, os, json, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "v9"))
import plan_v9 as P9
P9.KIND["avenue"] = ("#ffb86b", 15, "AVENUES: the two wide cross-town streets"); P9.KIND["alley"] = ("#8f949c", 5, "ALLEYS: car-wide cut-throughs")
D = P9.C("D", "D · THE GRID + THE CANALS", "Two thirds street grid, two canals, one diagonal; a third of something else.", [])
X = [60, 150, 250, 330, 430, 520, 620, 740]; Y = [60, 150, 230, 330, 420, 520, 600, 710, 790, 840]
CAN1 = 290; CAN2 = 655                                              # canal 1 runs north-south at x 290, canal 2 east-west at y 655 (from canal 1 to the parkway)
def cx(i, y):                                                       # streets jog where they cross Sample Rd (y 420)
    return X[i] + {1: 26, 3: 18, 5: -22}.get(i, 0) * (1 if y > 420 else 0)
def ry(j, x):                                                       # and where they cross Lyons Rd (x 430)
    return Y[j] + {2: 22, 5: -20, 8: 0}.get(j, 0) * (1 if x > 430 else 0)
GONE_C = {(5, 7), (1, 6), (6, 1), (6, 2), (1, 7), (3, 6), (5, 6)}   # (column, row interval): superblocks (Promenade, Publix, school, Butterfly) + canal 2 without a bridge
GONE_R = {(3, 0), (2, 5), (2, 6)} | {(j, 2) for j in (2, 3, 5, 6, 8)}   # (row, column interval): casino, school + rows that stop at canal 1
for i in range(7):                                                  # column 7 is the parkway (drawn below)
    for j in range(len(Y) - 1):
        if (i, j) in GONE_C: continue
        ym = (Y[j] + Y[j + 1]) / 2; x = cx(i, ym); kind = "avenue" if i == 4 else "tight"
        D.road("Lyons Rd" if i == 4 else f"{i + 1} Ave", kind, [(x, Y[j]), (x, Y[j + 1])], smooth=False)
for j in range(len(Y)):
    for i in range(len(X) - 1):
        if (j, i) in GONE_R: continue
        xm = (X[i] + X[i + 1]) / 2; y = ry(j, xm); x0 = min(cx(i, y - 1), cx(i, y + 1)); x1 = max(cx(i + 1, y - 1), cx(i + 1, y + 1)) if i + 1 < 7 else X[7] + 12
        kind = "avenue" if j == 4 else "bridge" if i == 2 else "tight"
        D.road("Sample Rd" if j == 4 else f"{j + 1} St", kind, [(x0, y), (x1, y)], smooth=False)
for i in (0, 1, 3, 4, 5, 6):                                        # the jogs themselves: a short piece along Sample Rd joins the two halves of a street
    pass
D.road("Lyons Bridge", "bridge", [(430, 630), (430, 680)], smooth=False); D.road("7 Ave Bridge", "bridge", [(620, 630), (620, 680)], smooth=False)
D.road("The Diagonal", "straight", [(60, 60), (800, 780)], smooth=False)
for (x, y0, y1) in ((105, 420, 520), (200, 150, 330), (380, 150, 230), (475, 520, 600), (570, 330, 420), (680, 330, 420), (380, 710, 840), (680, 710, 840)): D.road("alley", "alley", [(x, y0), (x, y1)], smooth=False)
for (y, x0, x1) in ((375, 330, 430), (560, 60, 250), (190, 430, 520), (470, 620, 740)): D.road("alley", "alley", [(x0, y), (x1, y)], smooth=False)
D.water = [("line", [(CAN1, 40), (CAN1, 860)], 18), ("line", [(CAN1, CAN2), (752, CAN2)], 18), ("ell", 885, 440, 58, 42), ("ell", 905, 190, 34, 24)]
D.hills = [(885, 735, 92, 96)]
D.rbt = [(430, 420, 30, "City Hall Circle")]
# ---- the east third: variety
D.road("Canal Parkway", "fast", [(740, 60), (772, 190), (744, 330), (776, 470), (748, 600), (772, 720), (744, 840)])
D.road("Mountain Rd", "dirt", [(800, 780), (850, 820), (930, 800), (965, 730), (930, 660), (868, 664), (850, 720), (885, 735)]); D.road("Mountain Rd", "dirt", [(772, 720), (800, 780)])
D.road("Wynmoor Loop", "twisty", [(776, 470), (810, 500), (885, 510), (960, 480), (968, 420), (930, 378), (850, 372), (800, 400)], closed=True)
D.road("Hammocks", "chic", [(772, 190), (820, 250), (880, 262), (940, 240), (962, 180), (940, 110), (880, 84), (800, 96), (740, 60)])
D.road("Hammocks", "chic", [(880, 262), (872, 226)], smooth=False); D.road("Hammocks", "chic", [(940, 110), (912, 150)], smooth=False); D.road("Hammocks", "chic", [(820, 250), (836, 200), (862, 160)])
D.road("Lakeshore Dr", "twisty", [(962, 180), (985, 280), (968, 340), (968, 420)]); D.road("Lakeshore Dr", "twisty", [(960, 480), (984, 560), (965, 730)])
# ---- landmarks (in the superblocks)
D.L("PROMENADE", 525, 750, 150, 56); D.L("PUBLIX", 150, 660, 120, 56); D.L("CASINO", 105, 325, 64, 110); D.L("CITY HALL", 430, 420, 26, 26); D.L("POLICE", 585, 458, 50, 40)
D.L("HIGH SCHOOL", 560, 290, 60, 50); D.L("WALMART", 205, 100, 80, 50); D.L("DEALERS", 385, 100, 80, 44); D.L("McD", 380, 276, 44, 34); D.L("GARAGE", 690, 560, 60, 44)
D.L("BUTTERFLY WORLD", 150, 752, 110, 46); D.L("WYNMOOR", 885, 536, 110, 30); D.L("DAVE", 905, 150, 20, 18)
STAD = [(645, 180), (700, 180), (722, 215), (700, 250), (645, 250), (623, 215)]; D.road("Stadium Oval", "chic", STAD, closed=True)
D.jumps = [(CAN1, 330, "canal ramp"), (CAN1, 600, "canal ramp"), (CAN1, 230, "canal ramp"), (520, CAN2, "canal ramp"), (690, 560, "garage roof"), (525, 750, "fountain"), (885, 735, "summit"), (672, 215, "stadium"), (905, 215, "lake hop")]
if __name__ == "__main__":
    km = P9.draw(D, "concept_D.png") / 1000
    nodes = {}
    for r in D.roads:
        if r["kind"] in ("tight", "avenue", "bridge", "alley", "straight"):
            for p in (r["pts"][0], r["pts"][-1]): k = (round(p[0] / 6), round(p[1] / 6)); nodes[k] = nodes.get(k, 0) + 1
    grid_km = sum(math.dist(a, b) for r in D.roads if r["kind"] in ("tight", "avenue", "bridge", "alley", "straight") for a, b in zip(r["pts"], r["pts"][1:])) / 1000
    json.dump(dict(title=D.title, km=km, roads=D.roads, landmarks=D.lmk, jumps=D.jumps, water=D.water, hills=D.hills, roundabouts=D.rbt), open("concept_D.json", "w"))
    print("km", km, "grid share of road", round(grid_km / km, 2), "junctions", sum(1 for v in nodes.values() if v >= 3))
