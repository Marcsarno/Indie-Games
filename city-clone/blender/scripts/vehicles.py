"""All drivable vehicles from the concept sheets (art/coconut-19/20/21): one parametric low-poly builder, chunky boxy style.
make_vehicle(kind, color, name) -> root Empty (same contract as car.make_car, so the page's enter/exit + doors work for every kind):
   <name>_body, <name>_door_FL/FR(/RL/RR) (origin at the hinge, rotate about Z), <name>_seat_XX / <name>_stand_XX empties.
   root["dims"] = [length, width, wheelbase] (the page sizes the collision box and steering from it); materials named paint_* are recoloured per car.
+Y forward, origin at ground centre. Run: blender -b --python scripts/vehicles.py  -> out/car_<kind>.glb for every kind + art-review/round19/vehicles.png"""
import sys, os, math; sys.path.insert(0, os.path.dirname(__file__)); from kit import *

DOOR_DEG = 62
# kind: L, W, wheel r, axles (y), belt z, kind of body, doors rows {row: (hinge_y, rear_y)}, default colour, extras
SPECS = {
    "sedan":     dict(L=4.5, W=1.8, r=.34, axles=(1.40, -1.40), belt=.92, body="car", cab=(-1.25, 1.05), roof=1.42, hood=.88, trunk=.90, rows={"F": (1.0, -.12), "R": (-.18, -1.15)}, color="#e8e2d0"),
    "taxi":      dict(L=4.5, W=1.8, r=.34, axles=(1.40, -1.40), belt=.92, body="car", cab=(-1.25, 1.05), roof=1.42, hood=.88, trunk=.90, rows={"F": (1.0, -.12), "R": (-.18, -1.15)}, color="#f2c21c", extra="taxi"),
    "police":    dict(L=4.6, W=1.82, r=.34, axles=(1.42, -1.42), belt=.92, body="car", cab=(-1.25, 1.05), roof=1.42, hood=.88, trunk=.90, rows={"F": (1.0, -.12), "R": (-.18, -1.15)}, color="#1c1c20", extra="police"),
    "hatchback": dict(L=3.9, W=1.7, r=.31, axles=(1.22, -1.20), belt=.88, body="car", cab=(-1.70, .80), roof=1.42, hood=.84, trunk=None, rows={"F": (.76, -.30), "R": (-.34, -1.20)}, color="#1fb3a8"),
    "coupe":     dict(L=4.3, W=1.78, r=.33, axles=(1.35, -1.30), belt=.82, body="car", cab=(-1.05, .80), roof=1.24, hood=.78, trunk=.84, rows={"F": (.76, -.70)}, color="#d42a24", extra="spoiler"),
    "suv":       dict(L=4.6, W=1.86, r=.40, axles=(1.45, -1.40), belt=1.10, body="car", cab=(-2.05, .95), roof=1.86, hood=1.06, trunk=None, rows={"F": (.92, -.20), "R": (-.24, -1.30)}, color="#6b7a3a", extra="rails"),
    "minivan":   dict(L=4.9, W=1.86, r=.36, axles=(1.55, -1.55), belt=1.02, body="car", cab=(-2.25, 1.25), roof=1.82, hood=.98, trunk=None, rows={"F": (1.20, .05), "R": (0.0, -1.20)}, color="#7a9cc4", extra="rails"),
    "pickup":    dict(L=5.3, W=1.86, r=.40, axles=(1.80, -1.65), belt=1.10, body="pickup", cab=(-.75, 1.20), roof=1.86, hood=1.08, rows={"F": (1.15, .20), "R": (.16, -.70)}, color="#2f78c8"),
    "tow":       dict(L=5.8, W=1.95, r=.42, axles=(2.00, -1.75), belt=1.16, body="tow", cab=(-.20, 1.70), roof=1.95, hood=1.12, rows={"F": (1.65, .45)}, color="#f0f0ee"),
    "van":       dict(L=5.3, W=1.95, r=.38, axles=(1.75, -1.75), belt=1.08, body="van", cab=(-2.55, 1.40), roof=2.25, hood=1.05, rows={"F": (1.35, .30)}, color="#ecebe6"),
    "ambulance": dict(L=6.3, W=2.10, r=.40, axles=(2.05, -1.90), belt=1.10, body="box", cab=(.95, 2.05), roof=2.10, hood=1.05, box=(-3.10, .90, 2.75), rows={"F": (2.00, 1.05)}, color="#f4f4f2", extra="ambulance"),
    "boxtruck":  dict(L=7.4, W=2.25, r=.46, axles=(2.40, -2.30), belt=1.30, body="box", cab=(1.75, 2.75), roof=2.55, hood=1.25, box=(-3.65, 1.65, 3.40), rows={"F": (2.70, 1.85)}, color="#3d8a46"),
    "flatbed":   dict(L=7.0, W=2.20, r=.46, axles=(2.30, -2.15), belt=1.30, body="flatbed", cab=(1.45, 2.55), roof=2.50, hood=1.25, rows={"F": (2.50, 1.55)}, color="#e8b623"),
    "garbage":   dict(L=8.4, W=2.40, r=.50, axles=(2.85, -1.85, -3.10), belt=1.40, body="garbage", cab=(2.15, 3.25), roof=2.75, hood=1.35, rows={"F": (3.20, 2.25)}, color="#3f8a44"),
    "bus":       dict(L=11.6, W=2.50, r=.50, axles=(3.80, -3.40), belt=1.25, body="bus", roof=3.05, rows={"F": (5.55, 4.70)}, color="#f2f2f0"),
    # round 62 (phase 3): twelve more for the road and the garage. vortex / stingray = the two supercars (low wedge with a big wing / curvy mid-engine)
    "vortex":    dict(L=4.6, W=2.04, r=.36, z0=.17, axles=(1.42, -1.38), belt=.66, body="super", cab=(-.75, .80), roof=1.12, rows={"F": (.62, -.55)}, color="#f2c21c", extra="wing"),
    "stingray":  dict(L=4.55, W=2.0, r=.36, z0=.18, axles=(1.40, -1.36), belt=.70, body="super", cab=(-.85, .70), roof=1.17, rows={"F": (.55, -.62)}, color="#e2231a", extra="curvy"),
    "muscle":    dict(L=4.95, W=1.94, r=.37, axles=(1.55, -1.45), belt=.86, body="car", cab=(-1.25, .30), roof=1.30, hood=.84, trunk=.88, rows={"F": (.25, -.95)}, color="#2a55c8", extra="muscle"),
    "convertible": dict(L=4.5, W=1.84, r=.34, axles=(1.40, -1.35), belt=.86, body="car", cab=(-1.15, .75), roof=1.3, hood=.82, trunk=.86, rows={"F": (.70, -.55)}, color="#e8508a", open=True),
    "wagon":     dict(L=4.9, W=1.84, r=.35, axles=(1.50, -1.45), belt=.94, body="car", cab=(-2.25, 1.05), roof=1.50, hood=.90, trunk=None, rows={"F": (1.0, -.12), "R": (-.18, -1.20)}, color="#7a5a34", extra="woody"),
    "limo":      dict(L=7.6, W=1.9, r=.35, axles=(2.75, -2.65), belt=.94, body="car", cab=(-2.75, 2.15), roof=1.44, hood=.90, trunk=.92, rows={"F": (2.10, 1.0), "R": (-1.55, -2.60)}, color="#101014", extra="limo"),
    "lifted":    dict(L=5.6, W=2.2, r=.62, axles=(1.90, -1.75), belt=1.56, body="pickup", cab=(-.80, 1.25), roof=2.34, hood=1.52, rows={"F": (1.20, .20), "R": (.16, -.75)}, color="#2f9a3a", extra="lifted"),
    "schoolbus": dict(L=10.4, W=2.5, r=.50, axles=(3.40, -3.00), belt=1.25, body="bus", roof=3.0, rows={"F": (4.95, 4.10)}, color="#f2b61c", extra="school"),
    "firetruck": dict(L=8.4, W=2.45, r=.50, axles=(2.85, -2.60), belt=1.40, body="box", cab=(2.05, 3.30), roof=2.75, hood=1.40, box=(-4.14, 1.95, 2.70), rows={"F": (3.20, 2.20)}, color="#d01f1f", extra="fire"),
    "mailtruck": dict(L=4.5, W=1.95, r=.34, axles=(1.45, -1.50), belt=1.12, body="van", cab=(-2.15, 1.35), roof=2.35, hood=1.05, rows={"F": (1.30, .35)}, color="#f4f4f2", extra="mail"),
    "icecream":  dict(L=5.8, W=2.15, r=.40, axles=(1.95, -1.75), belt=1.15, body="box", cab=(.95, 1.95), roof=2.15, hood=1.10, box=(-2.84, .90, 2.85), rows={"F": (1.90, 1.0)}, color="#f6f2ea", extra="icecream"),
    "golfcart":  dict(L=2.5, W=1.25, r=.22, z0=.2, axles=(.85, -.85), belt=.72, body="cart", roof=1.85, rows={"F": (.42, -.38)}, color="#f4f4f2", open=True),
}

def _m(n, h, **kw): return M("veh_" + n, h, **kw)

def make_vehicle(kind="sedan", color=None, name="car"):
    S = SPECS[kind]; L, W, r, belt, roof = S["L"], S["W"], S["r"], S["belt"], S["roof"]; hx, hy = W / 2, L / 2; color = color or S["color"]
    paint = M("paint_" + color.lstrip("#"), color, rough=.5)                      # recoloured per car by the page
    glass = _m("glass", "#56708a", rough=.12); dark = _m("trim", "#232428"); tire = _m("tire", "#18181b"); hub = _m("hub", "#c9ccd1", rough=.35); hubc = _m("hubcap", "#7d8188"); inner = _m("interior", "#16171a")
    head = _m("head", "#fff2c8", emit=2.0); tail = _m("tail", "#e01818", emit=1.5); amber = _m("amber", "#f29a1c", emit=1.2); grey = _m("grey", "#8d9096"); white = _m("white", "#f4f4f2")
    body_m = paint
    if kind == "police": body_m = _m("police_black", "#1c1c20", rough=.5)
    if kind in ("ambulance", "tow"): body_m = _m("ems_white", "#f4f4f2", rough=.5)
    if kind == "schoolbus": body_m = _m("school_yellow", "#f2b61c", rough=.5)
    if kind == "firetruck": body_m = _m("fire_red", "#d01f1f", rough=.45)
    if kind in ("mailtruck", "icecream"): body_m = _m("ems_white", "#f4f4f2", rough=.5)
    if kind == "bus": body_m = _m("bus_white", "#f2f2f0", rough=.5)
    root = bpy.data.objects.new(name, None); bpy.context.scene.collection.objects.link(root)
    b = Builder(name + "_body"); z0 = S.get("z0", r * .95)                                     # body floor height above ground
    # wheels + arches
    for ai, ay in enumerate(S["axles"]):                                                            # round 71: each wheel is its own object <name>_wheel_<F|M|R><L|R>, origin at the hub, so the page can spin and steer it
        for s in (-1, 1):
            wb = Builder(f"{name}_wheel_{'F' if ai == 0 else 'R' if ai == len(S['axles']) - 1 else 'M'}{'R' if s > 0 else 'L'}")
            wb.cyl(tire, (0, 0, 0), r, .32, "x", 16); wb.cyl(hub, (s * .16, 0, 0), r * .62, .03, "x", 12); wb.cyl(hubc, (s * .18, 0, 0), r * .2, .03, "x", 8)
            for (y0_, y1_, z0_, z1_) in ((-.035, .035, r * .26, r * .54), (-.035, .035, -r * .54, -r * .26), (r * .26, r * .54, -.035, .035), (-r * .54, -r * .26, -.035, .035)): wb.box(dark, s * .172 - .006, s * .172 + .006, y0_, y1_, z0_, z1_)      # four dark slots: without them a spinning hub looks still
            w = wb.build(vc=True); w.parent = root; w.location = (s * (hx - .13), ay, r); w["r"] = r
            if S["body"] not in ("bus", "cart"): b.box(dark, s * hx - .012, s * hx + .012, ay - r * 1.15, ay + r * 1.15, z0 - .02, z0 + r * .55)                  # wheel arch
    # bumpers / lights
    bump = body_m if S["body"] in ("car", "van", "super") else dark
    if S["body"] != "cart":                                                                         # round 71: <name>_bumper_F / _R are their own objects (origin at their centre) so a crash can hang them and knock them off
        for tag, sg in (("F", 1), ("R", -1)):
            bb = Builder(f"{name}_bumper_{tag}"); bb.box(bump, -hx + .03, hx - .03, -.08, .08, -.12, .12); bb.box(dark, -hx + .08, hx - .08, -.06, .06, -.24, -.11)
            bo = bb.build(vc=True); bo.parent = root; bo.location = (0, sg * (hy - .06), z0 + .14)
    opn = bool(S.get("open"))
    def lights(yf, zf, yb, zb):
        for s in (-1, 1):
            b.box(grey, s * (hx - .32) - .2, s * (hx - .32) + .2, yf - .03, yf + .03, zf - .03, zf + .19); b.box(head, s * (hx - .32) - .17, s * (hx - .32) + .17, yf - .02, yf + .06, zf, zf + .16); b.box(amber, s * (hx - .1) - .06, s * (hx - .1) + .06, yf - .04, yf + .04, zf, zf + .14)
            b.box(tail, s * (hx - .25) - .15, s * (hx - .25) + .15, yb - .05, yb + .02, zb, zb + .2)
    kindb = S["body"]
    if kindb == "car":
        cy0, cy1 = S["cab"]; hood, trunk = S["hood"], S["trunk"]
        b.box(body_m, -hx, hx, -hy + .06, hy - .06, z0, belt)                                           # lower body
        b.prism(body_m, (-hx, hx, cy1 - .02, hy - .06), (-hx + .05, hx - .05, cy1 - .02, hy - .25), belt, max(belt, hood) + .0)  # hood slab (flat top at belt)
        hb = Builder(name + "_hood"); hl = hy - .2 - (cy1 + .04); hb.box(body_m, -hx + .07, hx - .07, 0, hl, 0, .035); ho = hb.build(vc=True); ho.parent = root; ho.location = (0, cy1 + .04, max(belt, hood) - .005)      # round 71: the bonnet panel, hinged at the windscreen end (origin), so a front crash can buckle it
        if trunk is not None:
            b.box(body_m, -hx, hx, -hy + .06, cy0 + .02, belt, trunk - .02)
            tb = Builder(name + "_trunk"); tl = (cy0 - .02) - (-hy + .1); tb.box(body_m, -hx + .04, hx - .04, -tl, 0, 0, .045); to = tb.build(vc=True); to.parent = root; to.location = (0, cy0 - .02, trunk - .022)      # the boot lid, hinged at the rear window end
        tw = .14                                                                                        # cabin taper
        rb, fb = (.42 if trunk is not None else .10), .58                                                # rake of the rear and front glass
        if opn:                                                                                         # convertible: a windscreen, an open tub with two seats, the folded top behind them
            tan = _m("seat_tan", "#c9a36a"); b.prism(glass, (-hx + .05, hx - .05, cy1 - .1, cy1), (-hx + .14, hx - .14, cy1 - .5, cy1 - .44), belt, belt + .44); b.box(dark, -hx + .12, hx - .12, cy1 - .52, cy1 - .42, belt + .42, belt + .47)
            b.box(inner, -hx + .12, hx - .12, cy0 + .05, cy1 - .12, belt - .04, belt + .012)
            for sx in (-.42, .42): b.box(tan, sx - .26, sx + .26, cy0 + .5, cy0 + 1.05, belt - .02, belt + .06); b.box(tan, sx - .26, sx + .26, cy0 + .38, cy0 + .56, belt - .02, belt + .36)
            b.box(dark, -hx + .1, hx - .1, cy0 + .02, cy0 + .34, belt, belt + .12)
        else:
            b.prism(glass, (-hx + .04, hx - .04, cy0, cy1), (-hx + tw + .04, hx - tw - .04, cy0 + rb, cy1 - fb), belt, roof - .06)
            b.prism(body_m, (-hx + tw + .03, hx - tw - .03, cy0 + rb - .02, cy1 - fb + .02), (-hx + tw + .07, hx - tw - .07, cy0 + rb + .02, cy1 - fb - .03), roof - .07, roof)
        for s in (-1, 1):
            b.box(dark, s * hx - .012, s * hx + .012, -hy + .35, hy - .4, belt - .36, belt - .3)           # side trim strip
        for s in (-1, 1):                                                                               # pillars
            for py in (() if opn else ((cy0 + cy1) / 2,) if kind != "limo" else (cy0 + 1.2, (cy0 + cy1) / 2 - .2, cy1 - 1.35)):
                b.prism(body_m, (s * (hx - .04) - .04, s * (hx - .04) + .04, py - .05, py + .05), (s * (hx - tw - .04) - .04, s * (hx - tw - .04) + .04, py - .05, py + .05), belt, roof - .06)
        lights(hy - .04, belt - .26, -hy + .04, belt - .22)
        b.box(dark, -.45, .45, hy - .07, hy - .02, belt - .32, belt - .1)                                 # grille
    elif kindb in ("pickup", "tow", "flatbed", "box", "garbage"):
        cy0, cy1 = S["cab"]; hood = S["hood"]
        b.box(dark, -hx + .12, hx - .12, -hy + .3, cy0, z0 - .05, z0 + .25)                             # frame rails
        b.box(body_m if kindb in ("pickup", "tow") else paint, -hx, hx, cy1, hy - .06, z0, hood)          # hood / nose
        cab_m = paint if kind not in ("tow",) else body_m
        b.box(cab_m, -hx, hx, cy0, cy1, z0, belt); b.prism(glass, (-hx + .03, hx - .03, cy0 + .02, cy1), (-hx + .1, hx - .1, cy0 + .02, cy1 - .30), belt, roof - .06)
        b.box(cab_m, -hx + .1, hx - .1, cy0 + .02, cy1 - .30, roof - .06, roof)
        b.box(dark, -.55, .55, hy - .07, hy - .02, hood - .38, hood - .08)
        lights(hy - .04, hood - .30, -hy + .04, z0 + .3)
        if kindb == "pickup":
            b.box(body_m, -hx, hx, -hy + .06, cy0, z0, belt - .12); b.box(dark, -hx + .08, hx - .08, -hy + .14, cy0 - .06, belt - .2, belt - .1)   # bed with a dark floor
        if kindb == "tow":
            red = _m("tow_red", "#c8261e"); b.box(body_m, -hx, hx, -hy + .06, cy0, z0, belt - .15)
            for s in (-1, 1): b.box(red, s * hx - .02, s * hx + .02, -hy + .1, hy - .1, z0 + .35, z0 + .52)
            b.box(red, -.25, .25, -1.2, -.6, belt - .15, belt + .9); b.prism(red, (-.18, .18, -1.1, -.7), (-.12, .12, -2.9, -2.6), belt + .9, belt + 2.0)
            b.box(dark, -.04, .04, -2.8, -2.72, belt + .9, belt + 1.95); b.box(grey, -.12, .12, -2.84, -2.68, belt + .7, belt + .9)
            b.box(amber, -.7, .7, cy0 + .3, cy0 + .55, roof, roof + .14)
        if kindb == "flatbed":
            wood = _m("deck", "#8a5f3c"); b.box(dark, -hx, hx, -hy + .06, cy0 - .1, z0 + .2, z0 + .42); b.box(wood, -hx + .04, hx - .04, -hy + .1, cy0 - .14, z0 + .42, z0 + .48)
            for x in (-hx + .05, hx - .15): b.box(dark, x, x + .1, cy0 - .3, cy0 - .2, z0 + .48, roof - .1)
            b.box(dark, -hx + .05, hx - .05, cy0 - .3, cy0 - .2, roof - .2, roof - .1)
        if kindb == "box":
            y0b, y1b, hb = S["box"]; bm = white if kind == "boxtruck" else body_m
            b.box(bm, -hx, hx, y0b, y1b, z0 + .15, hb); b.box(grey, -hx - .01, hx + .01, y0b, y0b + .08, z0 + .15, hb)
            if kind == "ambulance":
                red = _m("ems_red", "#d01f1f")
                for s in (-1, 1): b.box(red, s * hx - .015, s * hx + .015, y0b, hy - .3, belt - .1, belt + .12)
                for s in (-1, 1):
                    cx = (y0b + y1b) / 2; b.box(red, s * hx - .02, s * hx + .02, cx - .12, cx + .12, belt + .4, belt + 1.15); b.box(red, s * hx - .02, s * hx + .02, cx - .38, cx + .38, belt + .66, belt + .9)
                b.box(red, -hx + .1, hx - .1, y1b - .2, y1b, hb, hb + .14); b.box(white, -.3, .3, y1b - .2, y1b, hb, hb + .14)
        if kindb == "garbage":
            gm = paint; b.box(gm, -hx, hx, -hy + .5, cy0 - .1, z0 + .2, roof + .25); b.prism(gm, (-hx, hx, -hy + .06, -hy + .55), (-hx + .1, hx - .1, -hy + .2, -hy + .5), z0 + .3, roof + .1)
            for yy in (-1.5, 0.0, 1.0): b.box(grey, -hx - .02, hx + .02, yy, yy + .1, z0 + .3, roof + .2)
            b.box(amber, -.5, .5, cy0 + .4, cy0 + .6, roof, roof + .12)
    elif kindb == "van":
        cy0, cy1 = S["cab"]
        b.box(body_m, -hx, hx, -hy + .06, cy1, z0, roof - .05); b.prism(body_m, (-hx, hx, cy1, hy - .06), (-hx + .05, hx - .05, cy1, hy - .5), z0, belt)
        b.prism(glass, (-hx + .05, hx - .05, cy1 - .02, cy1 + .02), (-hx + .1, hx - .1, cy1 - .5, cy1 - .46), belt, roof - .1)
        b.box(body_m, -hx + .03, hx - .03, -hy + .1, cy1 - .5, roof - .1, roof)
        for s in (-1, 1): b.box(glass, s * hx - .015, s * hx + .015, cy1 - .9, cy1 - .05, belt + .05, roof - .25)
        lights(hy - .04, belt - .3, -hy + .04, belt)
        b.box(dark, -.5, .5, hy - .07, hy - .02, belt - .4, belt - .1)
    elif kindb == "bus":
        blue = _m("bus_blue", "#2a6cc0")
        b.box(body_m, -hx, hx, -hy + .06, hy - .06, z0, roof); b.box(dark, -hx - .01, hx + .01, -hy + .1, hy - .1, z0, z0 + .3)
        if kind != "schoolbus": b.box(blue, -hx - .015, hx + .015, -hy + .1, hy - .1, belt - .45, belt + .05)
        for s in (-1, 1): b.box(glass, s * hx - .02, s * hx + .02, -hy + .4, hy - .9, belt + .2, roof - .45)
        b.box(glass, -hx + .1, hx - .1, hy - .07, hy - .02, belt - .1, roof - .3); b.box(dark, -hx + .2, hx - .2, hy - .08, hy - .03, roof - .28, roof - .1)
        b.box(glass, -hx + .2, hx - .2, -hy + .02, -hy + .07, belt + .3, roof - .4)
        for yy in (-2.5, 1.5): b.box(grey, -.6, .6, yy - .8, yy + .8, roof, roof + .22)
        lights(hy - .04, z0 + .35, -hy + .04, z0 + .5)
    elif kindb == "super":                                                                              # round 62: supercars. A long wedge nose, a glass canopy pushed forward, the engine under slats behind it
        cy0, cy1 = S["cab"]; curvy = S.get("extra") == "curvy"; nz = z0 + (.3 if curvy else .2)
        b.box(body_m, -hx, hx, -hy + .06, cy1, z0, belt)                                                # body behind the nose
        b.prism(body_m, (-hx, hx, cy1, hy - .05), (-hx + .04, hx - .04, cy1, cy1 + (.55 if curvy else .2)), z0, belt)                          # the wedge
        if curvy:
            for s in (-1, 1): b.prism(body_m, (s * (hx - .28) - .28, s * (hx - .28) + .28, cy1 - .1, hy - .2), (s * (hx - .3) - .22, s * (hx - .3) + .22, cy1 - .1, hy - 1.0), belt - .06, belt + .09)     # front wing humps
        b.box(dark, -hx + .1, hx - .1, hy - .1, hy + .04, z0 - .04, z0 + .05)                             # splitter
        if not curvy:
            for s in (-1, 1): b.prism(body_m, (s * (hx - .2) - .2, s * (hx - .2) + .2, S["axles"][0] - .62, S["axles"][0] + .62), (s * (hx - .22) - .16, s * (hx - .22) + .16, S["axles"][0] - .4, S["axles"][0] + .3), z0 + .2, r * 2 + .06)      # front wings over the wheels
        b.prism(glass, (-hx + .1, hx - .1, cy0, cy1), (-hx + .34, hx - .34, cy0 + (.7 if curvy else .5), cy1 - .95), belt, roof - .05)
        b.prism(body_m, (-hx + .33, hx - .33, cy0 + (.68 if curvy else .48), cy1 - .93), (-hx + .37, hx - .37, cy0 + (.72 if curvy else .52), cy1 - .97), roof - .06, roof)
        dk0, dk1 = -hy + .25, cy0 + .1                                                                  # engine deck
        b.prism(body_m, (-hx + .05, hx - .05, dk0, dk1), (-hx + .2, hx - .2, dk0 + .1, dk1), belt, belt + (.2 if curvy else .14))
        for k in range(5): yy = dk0 + .3 + k * (dk1 - dk0 - .5) / 5; b.box(dark, -.5, .5, yy, yy + .1, belt + .14, belt + (.215 if curvy else .16))
        for s in (-1, 1):
            b.box(dark, s * hx - .02, s * hx + .02, cy0 - .55, cy0 + .05, belt - .32, belt - .06)        # side intake
            b.prism(body_m, (s * (hx - .2) - .2, s * (hx - .2) + .2, -hy + .1, cy0 - .2), (s * (hx - .22) - .16, s * (hx - .22) + .16, -hy + .3, cy0 - .5), belt, belt + .1)   # rear haunches
            b.box(dark, s * hx - .015, s * hx + .015, -hy + .5, hy - .7, z0 + .02, z0 + .1)                # sill
        for s in (-1, 1):                                                                               # lights: slim and angled
            b.prism(head, (s * (hx - .3) - .22, s * (hx - .3) + .22, hy - .62, hy - .3), (s * (hx - .3) - .2, s * (hx - .3) + .2, hy - .7, hy - .5), z0 + .3, z0 + .36)
        if curvy: b.box(tail, -hx + .12, hx - .12, -hy + .03, -hy + .08, belt - .14, belt - .06)          # one light bar right across
        else:
            for s in (-1, 1): b.box(tail, s * (hx - .35) - .28, s * (hx - .35) + .28, -hy + .03, -hy + .08, belt - .16, belt - .07)
        b.box(dark, -hx + .2, hx - .2, -hy + .02, -hy + .07, z0 + .02, belt - .22)                         # rear grille / diffuser
        for sx in ((-.3, .3) if not curvy else (-.12, .12)): b.cyl(grey, (sx, -hy + .02, z0 + .16), .07, .1, "y", 8)
        if curvy: b.prism(dark, (-.22, .22, cy0 + .5, cy0 + 1.0), (-.18, .18, cy0 + .5, cy0 + .9), roof, roof + .1); b.box(body_m, -hx + .12, hx - .12, -hy + .08, -hy + .3, belt + .1, belt + .15)    # roof scoop + lip spoiler
        else:
            for s in (-1, 1): b.box(dark, s * .7 - .04, s * .7 + .04, -hy + .22, -hy + .34, belt, belt + .52)
            b.box(body_m, -hx + .02, hx - .02, -hy + .08, -hy + .46, belt + .5, belt + .55); 
            for s in (-1, 1): b.box(body_m, s * (hx - .04) - .03, s * (hx - .04) + .03, -hy + .06, -hy + .5, belt + .44, belt + .62)       # the big wing with end plates
    elif kindb == "cart":                                                                               # golf cart: a deck, a little nose, a bench, four posts and a canopy
        tan = _m("seat_tan", "#c9a36a")
        b.box(dark, -hx + .04, hx - .04, -hy + .05, hy - .05, z0 - .02, z0 + .1); b.prism(body_m, (-hx, hx, hy - .75, hy), (-hx + .08, hx - .08, hy - .75, hy - .3), z0 + .08, z0 + .52)
        b.box(body_m, -hx, hx, -hy, -.42, z0 + .08, z0 + .56); b.box(tan, -hx + .06, hx - .06, -.42, .08, z0 + .1, z0 + .5); b.box(tan, -hx + .06, hx - .06, -.5, -.38, z0 + .5, z0 + .98)
        b.box(dark, -.32, -.26, .3, .36, z0 + .1, z0 + .85); b.cyl(dark, (-.29, .3, z0 + .9), .15, .03, "y", 10)
        for (px, py) in ((-hx + .05, hy - .7), (hx - .05, hy - .7), (-hx + .05, -hy + .2), (hx - .05, -hy + .2)): b.box(dark, px - .025, px + .025, py - .025, py + .025, z0 + .5, roof - .06)
        b.box(white, -hx - .02, hx + .02, -hy + .05, hy - .5, roof - .06, roof); b.prism(glass, (-hx + .06, hx - .06, hy - .72, hy - .68), (-hx + .06, hx - .06, hy - .62, hy - .58), z0 + .52, roof - .2)
        for s in (-1, 1): b.box(head, s * (hx - .25) - .1, s * (hx - .25) + .1, hy - .02, hy + .02, z0 + .3, z0 + .42); b.box(tail, s * (hx - .2) - .08, s * (hx - .2) + .08, -hy - .02, -hy + .02, z0 + .36, z0 + .46)
        for k in range(2): b.box(_m("golf_bag_" + str(k), ("#2f5fb8", "#b3301f")[k]), -.35 + k * .45, -.1 + k * .45, -hy + .08, -hy + .36, z0 + .56, z0 + 1.25)       # two golf bags on the back
    if kind in ("suv", "minivan", "wagon"):
        cy0, cy1 = S["cab"]
        for s in (-1, 1): b.box(dark, s * (hx - .3) - .04, s * (hx - .3) + .04, cy0 + .2, cy1 - .6, roof, roof + .08)
    if kind == "spoiler" or S.get("extra") == "spoiler":
        b.box(body_m, -hx + .1, hx - .1, -hy + .1, -hy + .35, S["trunk"] + .25, S["trunk"] + .3)
        for s in (-1, 1): b.box(dark, s * .6 - .04, s * .6 + .04, -hy + .2, -hy + .3, S["trunk"], S["trunk"] + .25)
    if S.get("extra") == "taxi":
        sign = M("veh_taxi_sign", "#ffffff", tex="sign_taxi_roof", fit=True); b.box(sign, -.38, .38, -.3, -.12, roof, roof + .22); b.box(_m("taxi_y", "#f2c21c"), -.38, .38, -.12, .12, roof, roof + .22)
        chk = _m("checker", "#18181a")
        for s in (-1, 1):
            for k in range(10):
                yy = -1.1 + k * .22
                if k % 2 == 0: b.box(chk, s * hx - .01, s * hx + .01, yy, yy + .11, belt - .2, belt - .12)
                else: b.box(chk, s * hx - .01, s * hx + .01, yy, yy + .11, belt - .12, belt - .04)
    if S.get("extra") == "police":
        bar_r, bar_b = _m("bar_red", "#e01c1c", emit=1.5), _m("bar_blue", "#1c4fe0", emit=1.5)
        b.box(dark, -.62, .62, -.32, -.12, roof, roof + .05); b.box(bar_b, -.62, -.05, -.32, -.12, roof + .05, roof + .17); b.box(bar_r, .05, .62, -.32, -.12, roof + .05, roof + .17); b.box(white, -.05, .05, -.32, -.12, roof + .05, roof + .17)
    if S.get("extra") == "ambulance":
        y1b = S["box"][1]
        for k, xx in enumerate((-.9, -.5, -.1, .3, .7)): b.box(_m("bar_red", "#e01c1c", emit=1.5) if k % 2 == 0 else white, xx, xx + .3, y1b - .2, y1b, S["box"][2] + .02, S["box"][2] + .16)
    ex = S.get("extra")
    if ex == "muscle":
        cy0, cy1 = S["cab"]; b.box(dark, -.3, .3, cy1 + .35, cy1 + 1.1, S["hood"], S["hood"] + .1)                                      # hood scoop, two stripes nose to tail, a lip spoiler
        for sx in (-.2, .2):
            b.box(white, sx - .09, sx + .09, cy1 + 1.15, hy - .2, S["hood"] - .004, S["hood"] + .012); b.box(white, sx - .09, sx + .09, cy0 + .45, cy1 - .62, roof, roof + .012); b.box(white, sx - .09, sx + .09, -hy + .1, cy0, S["trunk"] + .02, S["trunk"] + .032)
        b.box(body_m, -hx + .06, hx - .06, -hy + .06, -hy + .26, S["trunk"] + .02, S["trunk"] + .12)
    if ex == "woody":
        wood = _m("woody", "#a9743f")
        for s in (-1, 1): b.box(wood, s * hx - .018, s * hx + .018, -hy + .3, hy - 1.3, z0 + .28, belt - .08)
    if ex == "limo":
        for s in (-1, 1): b.box(grey, s * hx - .014, s * hx + .014, -hy + .3, hy - .5, belt - .05, belt - .01)
        b.box(dark, -.05, .05, -hy + .5, -hy + .56, S["trunk"], S["trunk"] + .5)                                                          # aerial
    if ex == "lifted":
        cy0, cy1 = S["cab"]
        b.box(dark, -hx + .2, hx - .2, cy0 + .1, cy0 + .2, roof, roof + .3); b.box(dark, -hx + .2, hx - .2, cy0 + .1, cy0 + .2, roof + .26, roof + .34)
        for k in range(4): b.box(head, -hx + .32 + k * (W - .64) / 4, -hx + .32 + (k + .7) * (W - .64) / 4, cy0 + .2, cy0 + .24, roof + .08, roof + .28)       # roll-bar lights
        b.box(grey, -hx + .2, hx - .2, hy + .02, hy + .12, z0 + .12, z0 + .22); b.box(grey, -hx + .2, hx - .2, hy + .02, hy + .12, z0 + .5, z0 + .6)                                  # bull bar: two rails and uprights
        for sx in (-.75, 0, .75): b.box(grey, sx - .05, sx + .05, hy + .02, hy + .12, z0 + .12, z0 + .6)
        for s in (-1, 1): b.box(dark, s * hx - .1, s * hx + .1, -hy + .2, hy - .2, z0 - .16, z0 - .04)                                    # side steps
    if ex == "school":
        blk = _m("school_black", "#141416"); red = _m("bar_red", "#e01c1c", emit=1.2)
        for zz in (belt - .5, belt - .1, belt + .16):
            for s in (-1, 1): b.box(blk, s * hx - .02, s * hx + .02, -hy + .1, hy - .1, zz, zz + .07)
        b.box(blk, -hx + .1, hx - .1, hy - .09, hy - .02, z0 + .05, z0 + .5)
        for sx in (-.95, -.6, .6, .95):
            b.box(red if abs(sx) > .8 else amber, sx - .14, sx + .14, hy - .09, hy - .02, roof - .22, roof - .06); b.box(red if abs(sx) > .8 else amber, sx - .14, sx + .14, -hy + .02, -hy + .09, roof - .22, roof - .06)
        b.cyl(red, (-hx - .05, hy - 2.2, belt + .5), .3, .04, "x", 8)                                                                      # the stop paddle
    if ex == "fire":
        cy0, cy1 = S["cab"]; y0b, y1b, hb = S["box"]
        for s in (-1, 1): b.box(white, s * hx - .02, s * hx + .02, -hy + .1, hy - .2, belt - .25, belt - .1); b.box(grey, s * hx - .03, s * hx + .03, y0b + .5, y1b - .5, z0 + .4, belt - .35)       # white stripe, equipment lockers
        for s in (-1, 1): b.box(grey, s * .42 - .04, s * .42 + .04, y0b - .6, y1b + .6, hb + .12, hb + .2)                                 # ladder
        for k in range(12): yy = y0b - .5 + k * (y1b - y0b + 1.0) / 12; b.box(grey, -.42, .42, yy, yy + .05, hb + .13, hb + .18)
        for k, xx in enumerate((-.9, -.5, -.1, .3, .7)): b.box(_m("bar_red", "#e01c1c", emit=1.5) if k % 2 == 0 else white, xx, xx + .3, cy0 + .5, cy0 + .75, roof, roof + .15)
        b.box(grey, -hx + .02, hx - .02, hy - .1, hy + .1, z0 - .02, z0 + .34); b.cyl(grey, (hx + .02, y1b - .5, z0 + .75), .16, .1, "x", 10)
    if ex == "mail":
        blue = _m("mail_blue", "#1f4fa3"); red = _m("mail_red", "#d01f1f")
        for s in (-1, 1): b.box(blue, s * hx - .018, s * hx + .018, -hy + .1, hy - .5, belt - .2, belt - .02); b.box(red, s * hx - .018, s * hx + .018, -hy + .1, hy - .5, belt - .3, belt - .22)
        b.box(blue, -hx + .1, hx - .1, -hy + .04, -hy + .08, belt - .2, belt - .02)
    if ex == "icecream":
        y0b, y1b, hb = S["box"]; pink = _m("ice_pink", "#f08ab4"); cone = _m("ice_cone", "#d9a45a"); mint = _m("ice_mint", "#8ad9c0")
        for s in (-1, 1): b.box(pink, s * hx - .018, s * hx + .018, y0b, hy - .3, z0 + .15, belt - .2)
        b.box(glass, hx - .01, hx + .02, y0b + .7, y1b - .5, belt + .25, hb - .55)                                                          # serving window on the kerb side, a striped awning over it
        for k in range(6): yy = y0b + .6 + k * (y1b - y0b - 1.0) / 6; b.prism(pink if k % 2 == 0 else white, (hx, hx + .02, yy, yy + (y1b - y0b - 1.0) / 6), (hx + .55, hx + .57, yy, yy + (y1b - y0b - 1.0) / 6), hb - .35, hb - .55)
        cyy = (y0b + y1b) / 2; b.cyl(cone, (0, cyy, hb + .45), .1, .9, "z", 10, r2=.38); b.cyl(pink, (0, cyy, hb + 1.05), .4, .34, "z", 10, r2=.3); b.cyl(mint, (0, cyy, hb + 1.36), .3, .3, "z", 10, r2=.16); b.cyl(_m("bar_red", "#e01c1c", emit=1.0), (0, cyy, hb + 1.6), .1, .16, "z", 8)
    body = b.build(bevel=0.05, vc=True); body.parent = root
    if opn:                                                                                             # open cars show a driver; the page hides it while nobody is at the wheel (<name>_driver)
        dv = Builder(name + "_driver"); sk = _m("drv_skin", "#d9a577"); sh = _m("drv_shirt", "#3a4f7a"); hr = _m("drv_hair", "#2a1c12"); zs = belt + (.0 if kindb != "cart" else -.1)
        sy = (S["cab"][0] + .72) if kindb != "cart" else -.2; sx = -.42 if kindb != "cart" else -.3
        dv.box(sh, sx - .2, sx + .2, sy - .1, sy + .14, zs - .2, zs + .42); dv.box(sk, sx - .11, sx + .11, sy - .09, sy + .13, zs + .46, zs + .7); dv.box(hr, sx - .12, sx + .12, sy - .11, sy + .1, zs + .64, zs + .74)
        dv.box(sh, sx - .28, sx - .18, sy + .05, sy + .5, zs + .2, zs + .3); dv.box(sh, sx + .18, sx + .28, sy + .05, sy + .5, zs + .2, zs + .3)
        dvo = dv.build(vc=True); dvo.parent = root
    # doors: panels on the outside of the body sides, hinge at the front edge
    names = []
    hinge_x = hx + .02
    for s, side in ((-1, "L"), (1, "R")):
        for row, (yh, yr) in S["rows"].items():
            tag = row + side; d = Builder(f"{name}_door_{tag}")
            dm = body_m
            if kind == "police": dm = white
            top = (S["roof"] - .12) if kindb in ("car", "van", "pickup", "tow", "flatbed", "box", "garbage", "super") else belt + .9
            if kindb == "bus": top = S["roof"] - .3
            def panel(m, z0_, z1_, inset=0.0, y0_=yr, y1_=yh): x = s * .0; d.box(m, min(0, s * .05), max(0, s * .05), y0_ - yh + inset, y1_ - yh - inset, z0_, z1_)
            panel(dm, z0 + .05, belt if kindb != "cart" else z0 + .3)
            if kindb == "bus": panel(glass, belt, top)
            elif not opn:                                   # round 70 (user: "like the cars have two sets of windows at different angles"): the door glass leans with the cabin instead of standing straight up outside it
                lean = {"car": .14, "pickup": .07, "tow": .07, "flatbed": .07, "box": .07, "garbage": .07, "super": .24}.get(kindb, 0); zt_ = top - .05; sh = -s * lean * (zt_ - belt) / max(.05, roof - .06 - belt)
                a0, a1 = sorted((s * -.045, s * .012)); fr = .2 if (lean and row == "F") else 0; rr = .16 if (lean and row == "R") else 0
                d.prism(glass, (a0, a1, yr - yh + .06, -.06), (a0 + sh, a1 + sh, yr - yh + .06 + rr, -.06 - fr), belt, zt_)
            if kind == "police" and row == "F": d.box(M("veh_police_door", "#ffffff", tex="sign_police_door", fit=True), min(0, s * .055), max(0, s * .055), yr - yh + .05, -.05, belt - .45, belt - .12)
            if kind == "taxi": pass
            if kindb != "cart": d.box(dark, min(0, s * .07), max(0, s * .07), yr - yh + .08, yr - yh + .26, belt - .16, belt - .1)
            if row == "F" and kindb not in ("bus", "cart") and not opn: d.box(body_m if kind != "police" else dark, min(s * .05, s * .22), max(s * .05, s * .22), -.3, -.05, belt + .05, belt + .22)   # mirror
            door = d.build(bevel=0.01, vc=True); door.parent = root; door.location = (s * hinge_x, yh, 0)
            door["side"] = s; door["max_open_deg"] = DOOR_DEG; door["tag"] = tag; names.append(tag)
    for tag in names:
        s = 1 if tag[1] == "R" else -1; yh, yr = S["rows"][tag[0]]; y = (yh + yr) / 2 - .1
        for k_, x in (("seat", s * (hx - .5)), ("stand", s * (hx + .65))):
            e = bpy.data.objects.new(f"{name}_{k_}_{tag}", None); bpy.context.scene.collection.objects.link(e); e.parent = root; e.location = (x, y, 0)
    ax = S["axles"]; root["car_kind"] = kind; root["door_tags"] = ",".join(names); root["dims"] = [L, W, round(ax[0] - ax[-1], 2)]
    return root

KINDS = list(SPECS)
if __name__ == "__main__":
    import json
    if os.environ.get("SHEET", "1") == "1":
        reset(); mood_ok = True
        try:
            import mood; mood.florida(); mood._transform()
        except Exception: mood_ok = False
        g = Builder("ground"); g.box(M("veh_ground", "#9a9890"), -40, 40, -30, 30, -.1, 0); g.build()
        xs = 0.0
        for k, kind in enumerate(KINDS):
            col, row = k % 5, k // 5; make_vehicle(kind, None, f"v_{kind}").location = (-22 + col * 11, 14 - row * 14, 0)
        game_camera((0, 0, 0), 45, 56); render(os.path.join(os.path.dirname(__file__), "..", "..", "art-review", "round19", "vehicles.png"), 1400, 900, samples=16, keep_transform=True)
    only = [k for k in os.environ.get("ONLY", "").split(",") if k]
    for kind in (only or KINDS):
        reset(); make_vehicle(kind, None, "car"); print("GLB", kind, export_glb(f"car_{kind}"))
    json.dump({k: {"dims": [SPECS[k]["L"], SPECS[k]["W"], round(SPECS[k]["axles"][0] - SPECS[k]["axles"][-1], 2)], "color": SPECS[k]["color"]} for k in KINDS}, open(os.path.join(OUT, "vehicle_kinds.json"), "w"))
