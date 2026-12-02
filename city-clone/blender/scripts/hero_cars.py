"""Round 69 (user: "upgrade the look of the three main cars"): Marc's Jeep and Aaron's Tesla rebuilt from scratch, Chris's motorcycle polished. Same contract as car.py /
hero_vehicles.py: root empty <kind> with ["dims"] = [length, width, wheelbase], +Y forward, origin at ground centre; doors <kind>_door_FL/FR/RL/RR (origin at the hinge, props
side / max_open_deg / tag); empties <kind>_seat_XX and <kind>_stand_XX. Bodies are side-profile extrusions, tapered in plan, bevelled and smooth shaded; the doors are panels
that sit a little proud of the body (so the shut lines show) over a dark opening.  Run: blender -b --python scripts/hero_cars.py [-- jeep tesla moto]  -> viewer/car_<kind>.glb"""
import bpy, bmesh, os, sys, math
from mathutils import Vector, Matrix
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "..", "..", "viewer"); IN = os.path.join(HERE, "..", "..", "art", "vehicles_in")
ONLY = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else ["jeep", "tesla", "moto"]

def hexc(h): h = h.lstrip("#"); return tuple(((int(h[i:i + 2], 16) / 255) ** 2.2) for i in (0, 2, 4)) + (1,)
def mat(name, h, rough=.5, metal=0, emit=0):
    m = bpy.data.materials.get(name)
    if m: return m
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = hexc(h); b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal
    if emit: b.inputs["Emission Color"].default_value = hexc(h); b.inputs["Emission Strength"].default_value = emit
    return m
def obj_from(bm, name, m=None):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o)
    if m: me.materials.append(m)
    return o
def prism(name, pts, x0, x1, m, fx=None):
    """Side profile pts [(y, z)...] extruded from x0 to x1 (fx(y, z) -> x scale, for plan taper / tumblehome)."""
    bm = bmesh.new(); a = [bm.verts.new((x0, y, z)) for y, z in pts]; b = [bm.verts.new((x1, y, z)) for y, z in pts]; n = len(pts)
    bm.faces.new(a); bm.faces.new(b[::-1])
    for i in range(n): bm.faces.new((a[i], b[i], b[(i + 1) % n], a[(i + 1) % n]))
    if fx:
        for v in bm.verts: v.co.x *= fx(v.co.y, v.co.z)
    return obj_from(bm, name, m)
def box(name, x0, x1, y0, y1, z0, z1, m): return prism(name, [(y0, z0), (y1, z0), (y1, z1), (y0, z1)], x0, x1, m)
def hexa(name, P, m):
    """8 points: outer quad P[0:4] then inner quad P[4:8] (same winding)."""
    bm = bmesh.new(); v = [bm.verts.new(p) for p in P]; bm.faces.new(v[0:4]); bm.faces.new(v[7:3:-1])
    for i in range(4): bm.faces.new((v[i], v[(i + 1) % 4], v[4 + (i + 1) % 4], v[4 + i]))
    return obj_from(bm, name, m)
def cyl(name, r, x0, x1, y, z, m, seg=28):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r, depth=abs(x1 - x0)); bmesh.ops.rotate(bm, verts=bm.verts, matrix=Matrix.Rotation(math.pi / 2, 3, "Y")); bmesh.ops.translate(bm, verts=bm.verts, vec=((x0 + x1) / 2, y, z)); return obj_from(bm, name, m)
def act(o): bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active = o
def bevel(o, w, seg=3, ang=28):
    act(o); md = o.modifiers.new("b", "BEVEL"); md.width = w; md.segments = seg; md.limit_method = "ANGLE"; md.angle_limit = math.radians(ang); md.harden_normals = False; bpy.ops.object.modifier_apply(modifier="b"); return o
def smooth(o, ang=38):
    me = o.data; bm = bmesh.new(); bm.from_mesh(me)
    for f in bm.faces: f.smooth = True
    for e in bm.edges: e.smooth = not (len(e.link_faces) == 2 and e.calc_face_angle(0) > math.radians(ang))
    bm.to_mesh(me); bm.free(); return o
def cut(o, cutters):
    for c in cutters:
        act(o); md = o.modifiers.new("c", "BOOLEAN"); md.operation = "DIFFERENCE"; md.object = c; md.solver = "EXACT"
        try: md.material_mode = "TRANSFER"
        except Exception: pass
        bpy.ops.object.modifier_apply(modifier="c"); bpy.data.objects.remove(c)
    return o
def join(name, objs):
    objs = [o for o in objs if o]; bpy.ops.object.select_all(action="DESELECT")
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); objs[0].name = name; return objs[0]
def empty(name, parent, loc): e = bpy.data.objects.new(name, None); bpy.context.scene.collection.objects.link(e); e.parent = parent; e.location = loc; return e
def set_origin(o, p):
    d = Vector(p) - o.location; o.data.transform(Matrix.Translation(-d)); o.location = Vector(p)

def wheel(name, r, w, x, y, tire, rim, dark, spokes=5, rim_r=.62, side=1, style="spoke"):
    t = bevel(cyl(name + "_t", r, x - w / 2, x + w / 2, y, r, tire, 32), .05, 3, 60)
    xo = x + side * (w / 2 + .003); parts = [t, cyl(name + "_w", r * rim_r, xo - side * .05, xo + side * .004, y, r, dark, 24)]
    if style == "disc": parts.append(bevel(cyl(name + "_d", r * rim_r * .97, xo, xo + side * .022, y, r, rim, 24), .012, 2, 60))
    for k in range(spokes):                                   # spokes: flat bars from the hub to the rim
        a = 2 * math.pi * k / spokes; s = box(name + "_s%d" % k, xo, xo + side * (.03 if style == "spoke" else .034), -.035 if style == "spoke" else -.02, .035 if style == "spoke" else .02, .03, r * rim_r * (.98 if style == "spoke" else .9), rim if style == "spoke" else dark)
        s.data.transform(Matrix.Rotation(a, 4, "X")); s.data.transform(Matrix.Translation((0, y, r))); parts.append(s)
    parts.append(bevel(cyl(name + "_r", r * rim_r, xo - side * .012, xo + side * .012, y, r, rim, 24), .008, 1, 60) if style == "spoke" else None)
    parts.append(cyl(name + "_h", r * .16, xo, xo + side * .045, y, r, rim, 12))
    return [p for p in parts if p]

def car(kind, S):
    L, W, WB = S["dims"]; hw = W / 2; r = S["r"]; ax = (WB / 2, -WB / 2); belt = S["belt"]; zt = S["ztop"]; ts = S["tumble"]
    paint = mat(S["paint_name"], S["paint"], rough=.26, metal=.25); glass = mat("gloss_glass_" + kind, S.get("glass", "#0d141c"), rough=.06, metal=.6); dark = mat("trim_dark_" + kind, "#141517", rough=.6)
    inner = mat("interior_" + kind, "#0b0c0e", rough=.9); tire = mat("tire_" + kind, "#0c0c0d", rough=.85); rim = mat("gloss_rim_" + kind, S["rim"], rough=.25, metal=.85)
    head = mat("headlight_" + kind, "#fff6dc", rough=.2, emit=2.4); tail = mat("taillight_" + kind, "#b80806", rough=.3, emit=.45); chrome = mat("gloss_chrome_" + kind, "#c9cdd2", rough=.12, metal=1); plate = mat("plate_" + kind, "#e8e6da", rough=.5)
    root = empty(kind, None, (0, 0, 0)); root["dims"] = S["dims"]; root["car_kind"] = kind
    yf, yr = L / 2, -L / 2; tf, tr, t0 = S["taper"]
    def plan(y, z):                                              # plan-view taper toward the nose and the tail
        k = 1
        if y > t0: u = (y - t0) / (yf - t0); k -= tf * u * u
        if y < -t0: u = (-y - t0) / (yf - t0); k -= tr * u * u
        return k
    # ---- lower body
    body = prism(kind + "_low", S["low"], -hw, hw, paint)
    bm = bmesh.new(); bm.from_mesh(body.data); bmesh.ops.subdivide_edges(bm, edges=[e for e in bm.edges if abs(e.verts[0].co.x - e.verts[1].co.x) > .1], cuts=1); bm.to_mesh(body.data); bm.free()
    for v in body.data.vertices: v.co.x *= plan(v.co.y, v.co.z)
    cutters = []
    for y in ax:
        for sd in (-1, 1): c = cyl("cut", r + .075, sd * (hw - .42), sd * (hw + .3), y, r + .01, inner, 28); cutters.append(c)
    for c in cutters: c.data.materials.clear(); c.data.materials.append(inner)
    cut(body, cutters); bevel(body, S["bevel"], 3, 30); smooth(body)
    fixed = [body]
    # ---- greenhouse: a dark core (its sides are the door openings), glass front and back
    tum = lambda y, z: 1 - (1 - ts) * max(0, (z - belt)) / (zt - belt)
    xb = hw - S["inset"]
    gh = prism(kind + "_gh", S["green"], -xb, xb, glass, fx=tum)
    for p in gh.data.polygons:
        if abs(p.normal.x) > .6: p.material_index = 1
    gh.data.materials.append(inner); bevel(gh, .03, 2, 30); smooth(gh); fixed.append(gh)
    X = lambda z, out=0: xb * tum(0, z) + out                    # half-width of the greenhouse side at height z
    def slab(name, quad, m, sd, out=.012, th=.03):               # a panel on the leaning greenhouse side: quad = [(y, z)] * 4
        P = [(sd * X(z, out), y, z) for y, z in quad] + [(sd * X(z, out - th), y, z) for y, z in quad]; return hexa(name, P if sd > 0 else [P[i] for i in (3, 2, 1, 0, 7, 6, 5, 4)], m)
    def bar(name, a, b, w, m, sd, out=.02):                      # a pillar / rail from a to b in the side view, w wide
        d = Vector((b[0] - a[0], b[1] - a[1])).normalized(); n = Vector((-d.y, d.x)) * w / 2
        return slab(name, [(a[0] - n.x, a[1] - n.y), (a[0] + n.x, a[1] + n.y), (b[0] + n.x, b[1] + n.y), (b[0] - n.x, b[1] - n.y)], m, sd, out, .05)
    for sd in (-1, 1):
        for i, (a, b, w) in enumerate(S["pillars"]): fixed.append(bar("p", a, b, w, S.get("pillar_mat") and dark or paint, sd))
        for q in S.get("fixed_glass", []): fixed.append(slab("g", q, glass, sd))
    if S.get("roof"):
        y0, y1, z0, z1, rw = S["roof"]; rf = bevel(box(kind + "_roof", -rw, rw, y0, y1, z0, z1, mat(S["roof_mat"], S["paint"], rough=.26, metal=.25) if S["roof_mat"].startswith("paint") else glass), .035, 2, 30); smooth(rf); fixed.append(rf)
    # ---- doors: paint panel on the flat body side + its window, over a dark opening
    doors = []
    for tag, (y0, y1, zs, win) in S["doors"].items():
        sd = 1 if tag[1] == "R" else -1; x = sd * (hw * plan((y0 + y1) / 2, 0))
        fixed.append(box("open", x - sd * .03, x + sd * .004, y0 + .02, y1 - .02, zs + .02, belt - .1, inner))
        pn = bevel(box("pn", x - sd * .01, x + sd * .028, y0 + .012, y1 - .012, zs, belt - .075, paint), .012, 2, 30); smooth(pn)
        hd = bevel(box("hd", x + sd * .028, x + sd * .05, y0 + .08, y0 + .26, belt - .2, belt - .165, chrome if S["handles"] == "chrome" else dark), .006, 1, 30)
        d = join(f"{kind}_door_{tag}", [pn, hd, slab("dw", win, glass, sd)]); set_origin(d, (x, y1, 0)); d.parent = root; d["side"] = sd; d["max_open_deg"] = 62; d["tag"] = tag; doors.append(d)
    # ---- wheels, lights, trim, extras
    for y, fr in ((ax[0], "F"), (ax[1], "R")):                   # round 71: each wheel is its own object (origin at the hub) so the page can spin and steer it
        for sd in (-1, 1):
            wx = sd * (hw - S["tw"] / 2 - S.get("wheel_in", .02)); w = join(f"{kind}_wheel_{fr}{'R' if sd > 0 else 'L'}", wheel("w", r, S["tw"], wx, y, tire, rim, dark, S["spokes"], S["rim_r"], sd, S["wheel"])); set_origin(w, (wx, y, r)); w.parent = root; w["r"] = r
    ex = S["extras"](dict(kind=kind, hw=hw, yf=yf, yr=yr, belt=belt, r=r, ax=ax, plan=plan, paint=paint, glass=glass, dark=dark, head=head, tail=tail, chrome=chrome, plate=plate, rim=rim, inner=inner))
    for part, keys in S.get("parts", {}).items():                # loose parts a crash can bend or knock off: <kind>_bumper_F / _bumper_R / _hood, each its own object
        got = [o for o in ex if any(o.name.startswith(k) for k in keys)]; ex = [o for o in ex if o not in got]
        if not got: continue
        p = join(f"{kind}_{part}", got); bb = [p.matrix_world @ Vector(c) for c in p.bound_box]; lo = Vector((min(v.x for v in bb), min(v.y for v in bb), min(v.z for v in bb))); hi = Vector((max(v.x for v in bb), max(v.y for v in bb), max(v.z for v in bb)))
        set_origin(p, (0, lo.y, hi.z) if part == "hood" else ((lo + hi) / 2)[:]); p.parent = root
    fixed += ex
    b = join(kind + "_body", fixed); b.parent = root
    for tag, (sx, sy) in S["seats"].items(): empty(f"{kind}_seat_{tag}", root, (sx, sy, 0)); empty(f"{kind}_stand_{tag}", root, ((1 if tag[1] == "R" else -1) * S["stand"], sy, 0))
    root["door_tags"] = ",".join(sorted(S["doors"])); return root

def lamp(name, x0, x1, y0, y1, z0, z1, m, bw=.015): o = bevel(box(name, x0, x1, y0, y1, z0, z1, m), bw, 2, 30); return smooth(o)
def arch(name, r0, r1, x0, x1, y, z, m, a0=8, a1=172, n=14):     # a wheel-arch flare: ring sector in the side view
    pts = [(y + r1 * math.cos(math.radians(a0 + (a1 - a0) * i / n)), z + r1 * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)] + [(y + r0 * math.cos(math.radians(a1 - (a1 - a0) * i / n)), z + r0 * math.sin(math.radians(a1 - (a1 - a0) * i / n))) for i in range(n + 1)]
    return smooth(bevel(prism(name, pts, x0, x1, m), .012, 2, 30), 50)

def jeep_extras(c):
    hw, yf, yr, belt, r, ax, plan = c["hw"], c["yf"], c["yr"], c["belt"], c["r"], c["ax"], c["plan"]; o = []; nx = hw * plan(yf, 0)
    o.append(lamp("bumpF", -nx - .02, nx + .02, yf - .1, yf + .07, .36, .58, c["dark"], .03)); o.append(lamp("bumpR", -nx - .02, nx + .02, yr - .07, yr + .1, .38, .6, c["dark"], .03))
    o.append(lamp("bumpFskid", -.5, .5, yf + .02, yf + .085, .3, .42, c["chrome"], .02))
    o.append(lamp("grille", -.47, .47, yf - .02, yf + .028, .66, .98, c["paint"], .02))
    for i in range(7): x = -.39 + i * .13; o.append(box("slot", x - .038, x + .038, yf + .02, yf + .036, .7, .94, c["inner"]))
    for sd in (-1, 1):
        o.append(lamp("head", sd * .52, sd * .86, yf - .03, yf + .03, .74, .94, c["head"], .03)); o.append(lamp("drl", sd * .5, sd * .88, yf - .03, yf + .026, .66, .7, c["chrome"], .008)); o.append(lamp("bumpFfog", sd * .62, sd * .8, yf + .04, yf + .08, .42, .52, c["head"], .02))
        o.append(lamp("tail", sd * (nx - .2), sd * (nx + .012), yr - .03, yr + .04, .78, 1.12, c["tail"], .02)); o.append(lamp("rev", sd * (nx - .2), sd * (nx + .008), yr - .028, yr + .03, .68, .76, c["plate"], .01))
        for y in ax: o.append(arch("flare", r + .05, r + .17, sd * (hw - .06), sd * (hw + .055), y, r + .01, c["dark"]))
        o.append(lamp("sill", sd * (hw - .04), sd * (hw + .05), ax[1] + r + .16, ax[0] - r - .16, .3, .42, c["dark"], .02))
        o.append(lamp("mir", sd * (hw - .02), sd * (hw + .2), .86, .98, belt + .02, belt + .2, c["dark"], .03))
        o.append(lamp("rail", sd * .74 - .025, sd * .74 + .025, -1.95, .1, 1.83, 1.87, c["dark"], .012))
        for y in (-1.8, -.05): o.append(box("foot", sd * .74 - .03, sd * .74 + .03, y - .05, y + .05, 1.78, 1.84, c["dark"]))
    for y in (-1.55, -.3): o.append(lamp("xbar", -.78, .78, y - .03, y + .03, 1.86, 1.895, c["dark"], .01))
    o.append(box("plateR", -.26, .26, yr - .012, yr + .02, .82, .96, c["plate"])); o.append(lamp("glassR", -.72, .72, yr - .005, yr + .03, 1.12, 1.62, c["glass"], .02)); o.append(lamp("handleR", -.2, .2, yr - .02, yr + .02, 1.0, 1.05, c["dark"], .01))
    hd = prism("hoodpanel", [(.98, 1.05), (2.24, 1.002), (2.24, 1.03), (.98, 1.078)], -.8, .8, c["paint"], fx=plan); o.append(smooth(bevel(hd, .012, 2, 30))); o.append(lamp("hoodbulge", -.4, .4, 1.05, 2.15, 1.03, 1.085, c["paint"], .025)); o.append(lamp("exh", .45, .55, yr - .08, yr + .1, .3, .37, c["chrome"], .02))
    return o
def tesla_extras(c):
    hw, yf, yr, belt, r, ax, plan = c["hw"], c["yf"], c["yr"], c["belt"], c["r"], c["ax"], c["plan"]; o = []; nx = hw * plan(yf, 0); rx = hw * plan(yr, 0)
    hd = prism("hoodpanel", [(1.02, .928), (1.5, .892), (2.0, .822), (2.2, .748), (2.2, .772), (2.0, .846), (1.5, .916), (1.02, .952)], -.74, .74, c["paint"], fx=plan); o.append(smooth(bevel(hd, .01, 2, 30)))
    o.append(lamp("bumpFlow", -nx + .02, nx - .02, yf - .1, yf + .02, .22, .44, c["paint"], .035)); o.append(lamp("bumpFintake", -.62, .62, yf - .06, yf + .03, .25, .37, c["inner"], .03)); o.append(lamp("nosechrome", -.1, .1, yf - .03, yf + .012, .6, .625, c["chrome"], .006)); o.append(lamp("bumpFsplit", -nx + .04, nx - .04, yf - .12, yf + .04, .17, .21, c["dark"], .012))
    o.append(lamp("bumpRdiff", -rx + .1, rx - .1, yr - .03, yr + .1, .2, .36, c["dark"], .03)); o.append(lamp("bumpRlow", -rx + .02, rx - .02, yr - .02, yr + .1, .34, .5, c["paint"], .035)); o.append(lamp("lip", -.62, .62, yr + .02, yr + .16, .985, 1.012, c["paint"], .01))
    o.append(lamp("tailbar", -.5, .5, yr - .012, yr + .03, .82, .845, c["tail"], .008)); o.append(box("plateR", -.26, .26, yr - .012, yr + .02, .58, .7, c["plate"]))
    for sd in (-1, 1):
        hl = lamp("head", sd * .4, sd * (nx - .03), yf - .26, yf - .1, .7, .765, c["head"], .025); cx = sd * (.4 + nx - .03) / 2; cy = yf - .18; hl.data.transform(Matrix.Translation((cx, cy, 0)) @ Matrix.Rotation(sd * -.38, 4, "Z") @ Matrix.Translation((-cx, -cy, 0))); o.append(hl)
        o.append(lamp("fogs", sd * .68, sd * (nx - .06), yf - .09, yf - .012, .3, .36, c["head"], .015)); o.append(lamp("belt", sd * (hw - .012), sd * (hw + .012), -1.2, .9, belt - .012, belt + .012, c["chrome"], .004))
        o.append(lamp("tail", sd * .5, sd * (rx + .01), yr - .03, yr + .05, .8, .9, c["tail"], .025))
        o.append(lamp("skirt", sd * (hw - .05), sd * (hw + .02), ax[1] + r + .12, ax[0] - r - .12, .16, .25, c["dark"], .02))
        o.append(lamp("mir", sd * (hw - .06), sd * (hw + .13), .8, .93, belt + .03, belt + .14, c["paint"], .035))
    return o

SPECS = {
 "jeep": dict(dims=[4.79, 2.0, 2.88], r=.4, tw=.3, belt=1.04, ztop=1.76, tumble=.9, inset=.05, bevel=.07, taper=(.07, .04, 1.3), paint="#f2f3f1", paint_name="paint_jeep", rim="#aeb4bb", spokes=6, rim_r=.6, wheel="spoke", handles="dark",
   low=[(-2.36, .46), (-2.395, .62), (-2.395, 1.04), (.95, 1.05), (2.25, 1.0), (2.385, .94), (2.395, .6), (2.33, .42), (2.1, .34), (-2.1, .34)],
   green=[(.9, 1.03), (.5, 1.74), (-2.2, 1.76), (-2.36, 1.72), (-2.39, 1.03)],
   pillars=[((.9, 1.03), (.5, 1.74), .13), ((-.17, 1.03), (-.2, 1.75), .12), ((-1.2, 1.03), (-1.22, 1.75), .12), ((-2.34, 1.03), (-2.3, 1.75), .16), ((.48, 1.72), (-2.3, 1.74), .1)],
   fixed_glass=[[(-2.24, 1.1), (-1.3, 1.1), (-1.3, 1.67), (-2.22, 1.67)]], roof=(-2.3, .5, 1.72, 1.8, .84), roof_mat="paint_jeep",
   doors={"FL": (-.16, .88, .44, [(-.1, 1.1), (.74, 1.1), (.44, 1.67), (-.12, 1.67)]), "FR": (-.16, .88, .44, [(-.1, 1.1), (.74, 1.1), (.44, 1.67), (-.12, 1.67)]),
          "RL": (-1.21, -.18, .44, [(-1.14, 1.1), (-.26, 1.1), (-.28, 1.67), (-1.15, 1.67)]), "RR": (-1.21, -.18, .44, [(-1.14, 1.1), (-.26, 1.1), (-.28, 1.67), (-1.15, 1.67)])},
   seats={"FL": (-.42, .28), "FR": (.42, .28), "RL": (-.42, -.72), "RR": (.42, -.72)}, stand=1.45, extras=jeep_extras, parts={"bumper_F": ["bumpF"], "bumper_R": ["bumpR"], "hood": ["hood"]}),
 "tesla": dict(dims=[4.74, 1.95, 2.86], r=.35, tw=.26, belt=.95, ztop=1.44, tumble=.8, inset=.04, bevel=.085, taper=(.09, .025, 1.55), wheel_in=.05, paint="#0d0e10", paint_name="gloss_tesla_black", rim="#9299a1", spokes=10, rim_r=.74, wheel="disc", handles="chrome", glass="#07090c",
   low=[(-2.3, .4), (-2.37, .58), (-2.36, .9), (-2.2, 1.0), (-1.4, .98), (.9, .93), (1.5, .89), (2.0, .82), (2.27, .72), (2.36, .58), (2.37, .42), (2.26, .2), (-2.2, .2)],
   green=[(.98, .9), (.2, 1.4), (-.4, 1.44), (-1.15, 1.37), (-2.1, .98), (-2.15, .92)],
   pillars=[((.98, .92), (.2, 1.41), .1), ((-.16, .94), (-.2, 1.44), .09), ((-1.2, .96), (-1.16, 1.37), .11), ((.2, 1.41), (-.4, 1.45), .07), ((-.4, 1.45), (-1.16, 1.38), .07), ((-1.16, 1.38), (-2.1, .99), .09)], pillar_mat=True,
   fixed_glass=[[(-1.85, 1.0), (-1.27, 1.0), (-1.27, 1.28), (-1.5, 1.2)]],
   doors={"FL": (-.15, .92, .3, [(-.1, 1.0), (.8, 1.0), (.24, 1.36), (-.13, 1.39)]), "FR": (-.15, .92, .3, [(-.1, 1.0), (.8, 1.0), (.24, 1.36), (-.13, 1.39)]),
          "RL": (-1.19, -.17, .3, [(-1.13, 1.0), (-.24, 1.0), (-.26, 1.39), (-1.1, 1.32)]), "RR": (-1.19, -.17, .3, [(-1.13, 1.0), (-.24, 1.0), (-.26, 1.39), (-1.1, 1.32)])},
   seats={"FL": (-.4, .2), "FR": (.4, .2), "RL": (-.4, -.75), "RR": (.4, -.75)}, stand=1.5, extras=tesla_extras, parts={"bumper_F": ["bumpF"], "bumper_R": ["bumpR"], "hood": ["hood"]}),
}

def moto():
    """Chris's sport bike, rebuilt on the old one's measurements (wheels r .33 at y +-.755, seat top .82, bars at 1.0) so the rider still sits right."""
    kind = "moto"; paint = mat("gloss_moto_green", "#2bcf12", rough=.22, metal=.3); dark = mat("trim_dark_moto", "#121315", rough=.55); inner = mat("interior_moto", "#0b0c0e", rough=.9); tire = mat("tire_moto", "#0c0c0d", rough=.85)
    alloy = mat("gloss_rim_moto", "#b9c0c8", rough=.22, metal=.9); chrome = mat("gloss_chrome_moto", "#d5d9de", rough=.1, metal=1); glass = mat("gloss_glass_moto", "#0a0e12", rough=.06, metal=.6); seatm = mat("seat_moto", "#17181b", rough=.8)
    head = mat("headlight_moto", "#fff6dc", rough=.2, emit=2.4); tail = mat("taillight_moto", "#b80806", rough=.3, emit=.45); plate = mat("plate_moto", "#e8e6da", rough=.5); engine = mat("gloss_moto_engine", "#3a3e44", rough=.35, metal=.8)
    root = empty(kind, None, (0, 0, 0)); root["dims"] = [2.17, .7, 1.51]; root["car_kind"] = kind; R = .33; AX = (.755, -.755)
    def shaped(name, pts, hwid, m, bw, fx=None, cuts=1):
        p = prism(name, pts, -hwid, hwid, m); bm = bmesh.new(); bm.from_mesh(p.data); bmesh.ops.subdivide_edges(bm, edges=[e for e in bm.edges if abs(e.verts[0].co.x - e.verts[1].co.x) > .05], cuts=cuts); bm.to_mesh(p.data); bm.free()
        if fx:
            for v in p.data.vertices: v.co.x *= fx(v.co.y, v.co.z)
        return smooth(bevel(p, bw, 3, 30), 40)
    WH = {}
    for y, w in ((AX[0], .12), (AX[1], .17)):                     # wheels: round tyres, a spoked alloy on both sides, a brake disc at the front (round 71: each wheel its own object, so it spins)
        o = WH.setdefault(y, [])
        o.append(smooth(bevel(cyl("tyre", R, -w / 2, w / 2, y, R, tire, 36), .048, 4, 60), 60))
        for sd in (-1, 1):
            xo = sd * (w / 2 - .012); o.append(cyl("well", R * .66, xo - sd * .02, xo + sd * .003, y, R, dark, 24)); o.append(bevel(cyl("ring", R * .66, xo - sd * .012, xo + sd * .014, y, R, alloy, 24), .006, 1, 60))
            for k in range(5):
                sp = box("sp", xo, xo + sd * .016, -.022, .022, .02, R * .64, alloy); sp.data.transform(Matrix.Rotation(2 * math.pi * k / 5 + .3, 4, "X")); sp.data.transform(Matrix.Translation((0, y, R))); o.append(sp)
            o.append(cyl("hub", .05, xo, xo + sd * .03, y, R, alloy, 12))
            if y > 0: o.append(cyl("disc", .15, xo + sd * .018, xo + sd * .026, y, R, chrome, 20))
    for y, parts in WH.items(): wj = join("moto_wheel_" + ("F" if y > 0 else "R"), parts); set_origin(wj, (0, y, R)); wj.parent = root; wj["r"] = R
    o = []
    o.append(arch("fender", R + .02, R + .05, -.075, .075, AX[0], R, paint, 25, 150, 12))
    for sd in (-1, 1):                                              # fork legs and swingarm
        o.append(smooth(bevel(prism("fork", [(.725, .3), (.785, .3), (.47, 1.0), (.41, 1.0)], sd * .1, sd * .15, alloy), .012, 2, 30)))
        o.append(smooth(bevel(prism("swing", [(-.8, .29), (-.8, .37), (-.1, .46), (-.1, .34)], sd * .11, sd * .15, alloy), .012, 2, 30)))
        o.append(box("peg", sd * .17, sd * .3, -.33, -.27, .35, .4, dark))
        o.append(box("grip", sd * .2, sd * .34, .38, .43, .985, 1.03, dark)); o.append(smooth(bevel(box("mirror", sd * .34, sd * .48, .52, .58, 1.12, 1.2, dark), .02, 2, 30))); o.append(prism("stem", [(.5, 1.0), (.54, 1.0), (.56, 1.15), (.52, 1.15)], sd * .2, sd * .36, dark))
        o.append(box("mglass", sd * .355, sd * .465, .515, .522, 1.135, 1.185, chrome))
        o.append(hexa("vent", [(sd * .285, y, z) for y, z in [(-.18, .46), (.3, .5), (.4, .78), (-.08, .76)]] + [(sd * .24, y, z) for y, z in [(-.18, .46), (.3, .5), (.4, .78), (-.08, .76)]], inner))
        o.append(smooth(bevel(box("lamp", sd * .04, sd * .2, .93, .985, .9, .975, head), .02, 2, 30)))
    o.append(box("bar", -.3, .3, .39, .42, .995, 1.02, dark))
    nose = lambda y, z: (1 - .45 * max(0, (y - .45) / .55) ** 2) * (1 - .3 * max(0, (.5 - z) / .3))
    o.append(shaped("fairing", [(1.0, .88), (.93, 1.04), (.5, 1.0), (.3, .86), (-.26, .84), (-.3, .5), (-.46, .3), (-.3, .2), (.42, .2), (.38, .46), (.45, .73), (.94, .8)], .27, paint, .035, nose))
    o.append(box("engine", -.2, .2, -.36, .28, .26, .7, engine)); o.append(shaped("belly", [(-.44, .3), (-.3, .17), (.4, .17), (.36, .34)], .19, paint, .03))
    o.append(shaped("tank", [(-.16, .82), (.42, .96), (.4, 1.05), (.12, 1.1), (-.14, 1.0)], .21, paint, .05, lambda y, z: 1 - .3 * max(0, (-y + .1) / .3)))
    o.append(shaped("tankbase", [(-.16, .66), (.34, .66), (.36, .84), (-.16, .84)], .2, dark, .02))
    o.append(shaped("seat", [(-.56, .74), (-.12, .76), (-.12, .835), (-.56, .82)], .15, seatm, .03))
    tailf = lambda y, z: 1 - .45 * max(0, (-y - .5) / .5)
    o.append(shaped("tail", [(-.5, .7), (-1.0, .95), (-.98, 1.03), (-.74, 1.0), (-.5, .84)], .16, paint, .035, tailf)); o.append(shaped("pillion", [(-.93, .99), (-.74, .985), (-.74, 1.035), (-.92, 1.055)], .11, seatm, .02))
    o.append(shaped("screen", [(.5, 1.0), (.9, 1.035), (.64, 1.24), (.47, 1.2)], .16, glass, .02, lambda y, z: 1 - .35 * max(0, (z - 1.0) / .24)))
    o.append(smooth(bevel(box("brake", -.09, .09, -1.0, -.97, .96, 1.01, tail), .012, 2, 30))); o.append(box("plate", -.08, .08, -1.02, -1.0, .78, .88, plate))
    ex = cyl("exhaust", .07, -.26, .26, 0, 0, chrome, 16); ex.data.transform(Matrix.Rotation(math.pi / 2, 4, "Z")); ex.data.transform(Matrix.Rotation(math.radians(12), 4, "X")); ex.data.transform(Matrix.Translation((.23, -.66, .42))); o.append(smooth(bevel(ex, .015, 2, 60), 60))
    tip = cyl("tip", .05, -.03, .03, 0, 0, inner, 12); tip.data.transform(Matrix.Rotation(math.pi / 2, 4, "Z")); tip.data.transform(Matrix.Rotation(math.radians(12), 4, "X")); tip.data.transform(Matrix.Translation((.23, -.93, .476))); o.append(tip)
    b = join("moto_body", o); b.parent = root; empty("moto_seat_FL", root, (0, -.36, 0)); empty("moto_stand_FL", root, (-.65, -.36, 0)); root["door_tags"] = "FL"; return root

for kind in ONLY:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    root = moto() if kind == "moto" else car(kind, SPECS[kind])
    ms = [o for o in bpy.context.scene.objects if o.type == "MESH"]; print("##", kind, "meshes", len(ms), "tris", sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in ms))
    if os.environ.get("BLEND"): bpy.ops.wm.save_as_mainfile(filepath=os.path.join(os.environ["BLEND"], kind + ".blend"))
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, f"car_{kind}.glb"), export_format="GLB", export_yup=True, export_extras=True, export_apply=True)
