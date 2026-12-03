"""Blocky pedestrian / hero: rigid parts in a joint hierarchy (no skinning), animated by pose functions, exported with NLA clips.
Faces +Y. Right side = +X. Joint names: pelvis > torso > head, armL/R > foreL/R, legL/R > shinL/R.  ~1.9 m tall; scale 0.92 in the city."""
import sys, os, math; sys.path.insert(0, os.path.dirname(__file__)); from kit import *

JOINTS = {  # name: (parent, local offset)
    "pelvis": (None, (0, 0, .90)), "torso": ("pelvis", (0, 0, .10)), "head": ("torso", (0, 0, .56)),
    "armL": ("torso", (-.27, 0, .50)), "foreL": ("armL", (0, 0, -.28)), "armR": ("torso", (.27, 0, .50)), "foreR": ("armR", (0, 0, -.28)),
    "legL": ("pelvis", (-.10, 0, -.10)), "shinL": ("legL", (0, 0, -.40)), "legR": ("pelvis", (.10, 0, -.10)), "shinR": ("legR", (0, 0, -.40)),
}

def make_character(name="ped", jacket="#3f6b3a", pants="#26303f", skin="#d9a577", hair="#1c1612", shoe="#1a1a1c", detail="plain", kit=False):
    jk = M("char_jacket", jacket); pt = M("char_pants", pants); sk = M("char_skin", skin); hr = M("char_hair", hair); sh = M("char_shoe", shoe)
    root = bpy.data.objects.new(name, None); bpy.context.scene.collection.objects.link(root)
    def part(jn, fn):
        b = Builder(f"{name}.{jn}"); fn(b); o = b.build()
        par, off = JOINTS[jn]; o.parent = bpy.data.objects[f"{name}.{par}"] if par else root; o.location = off; o.rotation_mode = "XYZ"
        o.name = f"{name}.{jn}"; return o
    part("pelvis", lambda b: b.box(pt, -.19, .19, -.11, .11, -.13, .10))
    def torso(b):
        b.box(jk, -.21, .21, -.12, .12, 0, .56)
        b.box(M("char_belt", "#15151a"), -.215, .215, -.125, .125, -.01, .06)
        if detail == "apron": b.box(M("char_apron", "#e8e4da"), -.2, .2, .121, .135, -.05, .45)
        if detail == "suit": b.box(M("char_tie", "#7a1212"), -.035, .035, .121, .135, .1, .5); b.box(M("char_shirt", "#e8e8ea"), -.07, .07, .12, .13, .38, .56)
        if kit:
            ap = M("char_apron", "#e8e4da"); b.box(ap, -.2, .2, .121, .14, -.05, .42); b.box(ap, -.2, -.14, .121, .14, .42, .56); b.box(ap, .14, .2, .121, .14, .42, .56)   # bib apron
            b.box(M("char_badge", "#e8c040"), -.16, -.08, .121, .135, .36, .46); b.box(M("char_badge", "#e8c040"), -.215, .215, -.127, .127, .05, .075)       # badge + duty belt stripe
            b.box(M("char_logo", "#f2c418"), .06, .16, .121, .133, .36, .46)                                                                       # chest logo patch (shop staff)
    part("torso", torso)
    def head(b):
        b.box(sk, -.05, .05, -.05, .05, 0, .09); b.box(sk, -.11, .11, -.11, .11, .09, .33)
        if detail == "cop": b.box(M("char_cap", "#14203f"), -.125, .125, -.125, .125, .27, .37); b.box(M("char_cap", "#14203f"), -.125, .125, .08, .2, .27, .30)
        else: b.box(hr, -.12, .12, -.12, .10, .24, .36); b.box(hr, -.12, .12, -.125, -.04, .09, .30)
        if detail == "shades": b.box(M("char_shades", "#0a0a0c"), -.1, .1, .105, .115, .19, .25)
        if kit:                                                                                   # round 61: a face, and optional parts on their own materials (the viewer shows them per person)
            for ex in (-.05, .05): b.box(sh, ex - .022, ex + .022, .109, .118, .2, .245)          # eyes
            b.box(M("char_belt", "#15151a"), -.04, .04, .109, .116, .125, .14)
            cap = M("char_cap", "#c8201c"); b.box(cap, -.128, .128, -.128, .118, .29, .385); b.box(cap, -.11, .11, .1, .25, .29, .315)          # cap with a brim
            b.box(M("char_mask", "#141416"), -.116, .116, .0, .121, .085, .185)                                                             # bandana over the mouth and nose
            b.box(M("char_hair2", hair), -.125, .125, -.135, -.03, -.06, .3); b.box(M("char_hair2", hair), -.125, .125, -.03, .04, .0, .12)     # long hair to the shoulders
    part("head", head)
    for s, n in ((-1, "L"), (1, "R")):
        part("arm" + n, lambda b, s=s: b.box(jk, s * .06 - .06, s * .06 + .06, -.065, .065, -.28, .04))
        def fore(b, s=s):
            b.box(jk, -.055, .055, -.06, .06, -.26, 0); b.box(sk, -.05, .05, -.055, .055, -.34, -.26)
            if kit and s > 0:                                                                     # right hand: pistol (drawn oversize so it reads from the game camera) / phone
                g = M("char_gun", "#17171a"); b.box(g, -.035, .035, -.06, .05, -.5, -.3); b.box(g, -.04, .04, -.02, .36, -.5, -.41); b.box(M("char_gun", "#17171a"), -.02, .02, .3, .36, -.41, -.38)
                b.box(M("char_phone", "#101014"), -.07, -.045, -.05, .05, -.4, -.22)
            if kit and s < 0:                                                                     # left hand: loot bag
                bg = M("char_bag", "#6b5a3a"); b.box(bg, -.16, .16, -.13, .13, -.78, -.42); b.box(bg, -.03, .03, -.02, .02, -.42, -.33); b.box(M("char_bagcash", "#4f9a4a"), -.1, .1, -.08, .08, -.42, -.39)
        part("fore" + n, fore)
        part("leg" + n, lambda b: b.box(pt, -.075, .075, -.08, .08, -.40, 0))
        part("shin" + n, lambda b: (b.box(pt, -.07, .07, -.075, .075, -.36, 0), b.box(sh, -.075, .075, -.10, .17, -.40, -.30)))
    return root

# ---- poses: t in [0,1) -> {joint: (rx, ry, rz)} and pelvis height offset -------------------------------------------------
def _gait(t, run=False):
    """Round 73 (user: "maybe improve the walking animations"; the old cycle was one sine wave per limb). Each leg runs the real phases of a step:
    heel strike with the knee nearly straight and the toes up, a small give at the knee as it takes the weight, flat foot under the body, push-off with the heel up,
    then the knee folds as the leg swings through. The hips shift over the standing leg, drop a little on the swinging side and turn with the stride; the shoulders turn the other way,
    the elbows bend more on the forward swing, the head stays level. The run leans in, kicks the heel up behind and carries the arms bent.
    ph = 0 is the leg passing under the body on its way forward; ph = pi/2 heel strike; ph = 3pi/2 push-off. Positive x on a hanging limb = forward."""
    p = 2 * math.pi * t; pose = {}; c3 = lambda a: max(0.0, math.cos(a))
    TH0, TH, K0, KS, KSW, KL, KLW, AA = (.22, .78, .15, 1.9, .75, .35, .3, .85) if run else (.10, .48, .06, 1.0, .55, .18, .8, .42)
    for side, ph in (("L", p), ("R", p + math.pi)):
        pose["leg" + side] = (TH0 + TH * math.sin(ph), 0, 0)
        pose["shin" + side] = (-(K0 + KS * c3(ph + KSW) ** (1.2 if run else 1.4) + KL * c3(ph - math.pi / 2 - KLW) ** 3), 0, 0)
        a = -AA * math.sin(ph); a *= 1.1 if a > 0 else .85                       # the arm goes back as its own leg goes forward; a little more reach in front than behind
        pose["arm" + side] = (a + (.05 if run else .03), 0, (-.06 if side == "L" else .06) if not run else 0)
        pose["fore" + side] = ((1.35 + .35 * a / AA) if run else (.2 + .34 * max(0.0, a / AA)), 0, 0)
    yaw = (-.16 if run else -.12) * math.sin(p)                                   # the hip on the side of the forward leg leads
    roll = (-.03 if run else -.05) * math.cos(p)                                  # the hip of the swinging leg drops
    lp, lt = (-.10, -.18) if run else (-.01, -.045)                               # forward lean = NEGATIVE x
    pose["pelvis"] = (lp, roll, yaw); pose["torso"] = (lt + .012 * math.cos(2 * p), -roll * .9, -2 * yaw); pose["head"] = (-(lp + lt) * .7, 0, yaw)
    dz = (-.02 - .045 * math.cos(2 * p)) if run else (-.05 * (1 - math.cos(2 * p)) / 2)      # walk: lowest with both feet down; run: highest in the air between steps
    return pose, ((.012 if run else .03) * math.cos(p), 0, dz)                    # and the hips move over the standing leg

def walk(t): return _gait(t)
def run(t): return _gait(t, True)
def idle(t):
    s = math.sin(2 * math.pi * t)
    return {"torso": (.015 * s, 0, 0), "head": (-.01 * s, .0, .03 * math.sin(2 * math.pi * t * 2)), "armL": (.03 * s, 0, .05), "armR": (-.03 * s, 0, -.05), "foreL": (.15, 0, 0), "foreR": (.15, 0, 0)}, .004 * s

def punch(t):
    """Right jab: wind-up 0-.22, strike .22-.4, hold to .5, recover to 1."""
    def seg(a, b, u): return a + (b - a) * (u * u * (3 - 2 * u))
    k = [(0, 0), (.22, 1), (.4, 2), (.5, 2), (1.0, 0)]
    cock = {"torso": (0, 0, .45), "armR": (-.5, 0, 0), "foreR": (1.6, 0, 0), "legL": (.35, 0, 0), "legR": (-.3, 0, 0), "armL": (.5, 0, -.1), "foreL": (1.3, 0, 0), "pelvis": (0, 0, .15), "shinR": (-.2, 0, 0)}
    hit = {"torso": (.1, 0, -.55), "armR": (1.45, 0, -.1), "foreR": (.05, 0, 0), "legL": (.6, 0, 0), "legR": (-.4, 0, 0), "armL": (.5, 0, -.1), "foreL": (1.4, 0, 0), "pelvis": (0, 0, -.3), "shinL": (-.25, 0, 0), "shinR": (-.35, 0, 0), "head": (-.05, 0, .2)}
    base = {}
    if t < .22: a, b, u = base, cock, t / .22
    elif t < .4: a, b, u = cock, hit, (t - .22) / .18
    elif t < .5: a, b, u = hit, hit, 0
    else: a, b, u = hit, base, (t - .5) / .5
    keys = set(a) | set(b); z = (0, 0, 0)
    return {j: tuple(seg(a.get(j, z)[i], b.get(j, z)[i], u) for i in range(3)) for j in keys}, -.05 * (1 if .22 <= t < .5 else 0) * min(1, (t - .22) / .1 if t < .32 else 1)

SEAT_DIST = 1.13 / .92      # stand->seat distance in car space (1.55 - 0.42) divided by the 0.92 character scale used in the city
SEAT_DZ = -.44              # pelvis drop when seated

def _smooth(u): return u * u * u * (u * (u * 6 - 15) + 10)
def keyed(keys):
    """keys: [(t, {joint: (rx, ry, rz)}, (dx, dy, dz))] -> pose fn(t). Smootherstep between keys; missing joints are rest."""
    def fn(t):
        t = min(max(t, 0), 1)
        for (t0, p0, o0), (t1, p1, o1) in zip(keys, keys[1:]):
            if t <= t1:
                u = _smooth((t - t0) / (t1 - t0) if t1 > t0 else 1); z3 = (0, 0, 0)
                pose = {j: tuple(p0.get(j, z3)[i] + (p1.get(j, z3)[i] - p0.get(j, z3)[i]) * u for i in range(3)) for j in set(p0) | set(p1)}
                return pose, tuple(o0[i] + (o1[i] - o0[i]) * u for i in range(3))
        return keys[-1][1], keys[-1][2]
    return fn

def enter_keys(side):          # side +1 = right door (turn clockwise to face forward), -1 = left door (counter-clockwise)
    sg = -side; Y = math.pi / 2 * sg                  # Blender: +z yaw is counter-clockwise
    D, DZ = SEAT_DIST, SEAT_DZ
    seated = {"pelvis": (0, 0, Y), "torso": (-.14, 0, 0), "legL": (1.45, 0, 0), "legR": (1.45, 0, 0), "shinL": (-1.45, 0, 0), "shinR": (-1.45, 0, 0),
              "armL": (.95, 0, 0), "armR": (.95, 0, 0), "foreL": (.55, 0, 0), "foreR": (.55, 0, 0), "head": (0, 0, 0)}
    return [(0.00, {}, (0, 0, 0)),
            (0.12, {"armR": (1.15, 0, .1), "foreR": (.25, 0, 0), "torso": (-.05, 0, 0)}, (0, 0, 0)),
            (0.26, {"armR": (.55, 0, .1), "foreR": (.5, 0, 0), "torso": (-.12, 0, 0), "legL": (.25, 0, 0)}, (0, .06 * D, 0)),
            (0.44, {"torso": (-.55, 0, 0), "head": (.35, 0, 0), "pelvis": (0, 0, Y * .28), "legL": (.8, 0, 0), "shinL": (-.7, 0, 0), "legR": (-.2, 0, 0), "armR": (.3, 0, 0), "foreR": (.4, 0, 0), "armL": (.3, 0, 0)}, (0, .45 * D, -.05)),
            (0.62, {"torso": (-.45, 0, 0), "head": (.3, 0, 0), "pelvis": (0, 0, Y * .75), "legL": (1.0, 0, 0), "shinL": (-1.0, 0, 0), "legR": (.7, 0, 0), "shinR": (-.8, 0, 0), "armL": (.6, 0, 0), "armR": (.6, 0, 0), "foreL": (.5, 0, 0), "foreR": (.5, 0, 0)}, (0, .85 * D, DZ * .55)),
            (0.80, seated, (0, D, DZ)),
            (1.00, seated, (0, D, DZ))]

def enter_fn(side): return keyed(enter_keys(side))
def exit_fn(side):
    f = enter_fn(side); return lambda t: f(1 - t)

# ---- combat clips -------------------------------------------------------------------------------------------------------
def mirror_pose(fn):
    """Left/right mirror of a pose function (second punch = the other arm)."""
    sw = {"armL": "armR", "armR": "armL", "foreL": "foreR", "foreR": "foreL", "legL": "legR", "legR": "legL", "shinL": "shinR", "shinR": "shinL"}
    def f(t):
        pose, off = fn(t); out = {}
        for j, (rx, ry, rz) in pose.items(): out[sw.get(j, j)] = (rx, -ry, -rz)
        if isinstance(off, tuple): off = (-off[0], off[1], off[2])
        return out, off
    return f

HIT = keyed([(0.0, {}, (0, 0, 0)),
             (0.30, {"torso": (.38, 0, -.12), "head": (.35, 0, .15), "pelvis": (.10, 0, 0), "armL": (.2, 0, -.7), "armR": (.2, 0, .7), "foreL": (.4, 0, 0), "foreR": (.4, 0, 0), "legL": (.2, 0, 0), "legR": (-.15, 0, 0)}, (0, -.08, -.03)),
             (1.0, {}, (0, 0, 0))])
FALL = keyed([(0.0, {}, (0, 0, 0)),
              (0.28, {"torso": (.45, 0, 0), "head": (.4, 0, 0), "pelvis": (.35, 0, 0), "armL": (.5, 0, -1.1), "armR": (.5, 0, 1.1), "legL": (.5, 0, 0), "legR": (-.3, 0, 0), "shinL": (-.5, 0, 0)}, (0, -.25, -.12)),
              (0.62, {"torso": (.2, 0, 0), "head": (.25, 0, 0), "pelvis": (1.25, 0, 0), "armL": (.3, 0, -1.3), "armR": (.3, 0, 1.3), "legL": (.25, 0, 0), "legR": (.1, 0, 0.1), "shinL": (-.3, 0, 0)}, (0, -.55, -.62)),
              (1.0, {"torso": (0, 0, 0), "head": (-.15, 0, 0), "pelvis": (1.57, 0, 0), "armL": (0.1, 0, -.9), "armR": (0.1, 0, .9), "legL": (.05, 0, -.08), "legR": (0, 0, .12)}, (0, -.62, -.74))])
def getup_fn(t): return FALL(1 - t)

# ---- round 61: robbery clips (gun, hands up, cowering, the clerk filling the bag, a phone call) -------------------------------
def aim(t):
    s = math.sin(2 * math.pi * t)
    return {"armR": (1.5 + .02 * s, 0, -.06), "foreR": (.06, 0, 0), "torso": (0, 0, -.22), "pelvis": (0, 0, .12), "head": (0, 0, .1), "armL": (.1, 0, .08), "foreL": (.3, 0, 0), "legL": (.16, 0, 0), "legR": (-.14, 0, 0)}, .003 * s
def shoot(t):
    k = math.sin(math.pi * min(1, t * 1.6)) * (1 - t); p, o = aim(0); p = dict(p)
    p["armR"] = (1.5 + .55 * k, 0, -.06); p["foreR"] = (.06 + .3 * k, 0, 0); p["torso"] = (.08 * k, 0, -.22); return p, o
def handsup(t):
    s = math.sin(2 * math.pi * t * 3) * .03
    return {"armL": (2.75 + s, 0, -.32), "armR": (2.75 - s, 0, .32), "foreL": (.35, 0, 0), "foreR": (.35, 0, 0), "torso": (.05, 0, 0), "head": (-.08, 0, s)}, 0
def cower(t):
    s = math.sin(2 * math.pi * t * 4) * .025
    return {"legL": (1.2, 0, -.12), "legR": (1.2, 0, .12), "shinL": (-2.2, 0, 0), "shinR": (-2.2, 0, 0), "pelvis": (-.25, 0, 0), "torso": (-.55 + s, 0, 0), "head": (-.45, 0, s),
            "armL": (2.3, 0, -.5), "armR": (2.3, 0, .5), "foreL": (1.75, 0, 0), "foreR": (1.75, 0, 0)}, (0, 0, -.44)
def bagfill(t):
    s = math.sin(2 * math.pi * t)
    return {"torso": (-.38, 0, .12 * s), "head": (-.2, 0, 0), "armL": (1.0 + .45 * s, 0, 0), "armR": (1.0 - .45 * s, 0, 0), "foreL": (.55 - .3 * s, 0, 0), "foreR": (.55 + .3 * s, 0, 0)}, -.02
def phone(t):
    s = math.sin(2 * math.pi * t)
    return {"armR": (.35, 0, .3), "foreR": (2.45, 0, 0), "head": (0, .12, .12 + .04 * s), "torso": (-.12, 0, .05 * s), "armL": (.6, 0, 0), "foreL": (1.2, 0, 0)}, 0

CLIPS = {"aim": (aim, 24, True), "shoot": (shoot, 9, False), "handsup": (handsup, 24, True), "cower": (cower, 24, True), "bagfill": (bagfill, 14, True), "phone": (phone, 48, True), "idle": (idle, 48, True), "walk": (walk, 24, True), "run": (run, 16, True), "punch": (punch, 20, False), "punch2": (mirror_pose(punch), 20, False), "hit": (HIT, 11, False), "fall": (FALL, 18, False), "getup": (getup_fn, 26, False), "enter_L": (enter_fn(-1), 58, False), "enter_R": (enter_fn(1), 58, False), "exit_L": (exit_fn(-1), 58, False), "exit_R": (exit_fn(1), 58, False)}

def apply_pose(root, name, clip, t):
    pose, dz = CLIPS[clip][0](t)
    d3 = dz if isinstance(dz, tuple) else (0, 0, dz)
    for jn, (par, off) in JOINTS.items():
        o = bpy.data.objects[f"{name}.{jn}"]; o.rotation_euler = pose.get(jn, (0, 0, 0))
        o.location = (off[0] + (d3[0] if jn == "pelvis" else 0), off[1] + (d3[1] if jn == "pelvis" else 0), off[2] + (d3[2] if jn == "pelvis" else 0))

def bake_clips(name):
    """Keyframe every clip into per-object actions and stack them as NLA tracks named after the clip (what the glTF exporter groups on)."""
    objs = [bpy.data.objects[f"{name}.{jn}"] for jn in JOINTS]
    for clip, (fn, n, loop) in CLIPS.items():
        for o in objs:
            ad = o.animation_data_create(); act = bpy.data.actions.new(f"{clip}.{o.name}"); ad.action = act
        for f in range(n + (1 if loop else 0)):
            apply_pose(None, name, clip, (f % n) / n if loop else f / (n - 1))
            for o in objs: o.keyframe_insert("location", frame=f); o.keyframe_insert("rotation_euler", frame=f)
        for o in objs:
            ad = o.animation_data; act = ad.action; tr = ad.nla_tracks.new(); tr.name = clip
            st = tr.strips.new(clip, 0, act); ad.action = None
    apply_pose(None, name, "idle", 0)

if __name__ == "__main__":
    reset(); world(); sun()
    root = make_character("hero", "#3f6b3a", "#26303f"); bake_clips("hero")
    p = export_glb("character_test") if False else None
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, "character_test.glb"), export_format="GLB", export_animations=True, export_animation_mode="NLA_TRACKS", export_yup=True)
    print("TRACKS", [t.name for t in bpy.data.objects["hero.pelvis"].animation_data.nla_tracks])


# ---- skinned export: one mesh + one armature (about 5 draw calls per person instead of ~20) -----------------------------------
def make_skinned(name="ped", **kw):
    """Build the rigid character, then bake it into ONE mesh skinned to an armature whose bones sit at the joints (bone axes = world axes at rest, so
    the pose functions apply unchanged). Returns the armature object."""
    root = make_character(name, **kw); bpy.context.view_layer.update()
    heads = {jn: bpy.data.objects[f"{name}.{jn}"].matrix_world.translation.copy() for jn in JOINTS}
    parts = [bpy.data.objects[f"{name}.{jn}"] for jn in JOINTS]
    arm_data = bpy.data.armatures.new(name + "_arm"); arm = bpy.data.objects.new(name + "_rig", arm_data); bpy.context.scene.collection.objects.link(arm)
    bpy.context.view_layer.objects.active = arm; bpy.ops.object.mode_set(mode="EDIT")
    for jn, (par, off) in JOINTS.items():
        eb = arm_data.edit_bones.new(jn); eb.head = heads[jn]; eb.tail = heads[jn] + Vector((0, .12, 0)); eb.roll = 0
        if par: eb.parent = arm_data.edit_bones[par]
    bpy.ops.object.mode_set(mode="OBJECT")
    bpy.ops.object.select_all(action="DESELECT")
    for o in parts: o.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.parent_clear(type="CLEAR_KEEP_TRANSFORM"); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    for jn, o in zip(JOINTS, parts):
        vg = o.vertex_groups.new(name=jn); vg.add(list(range(len(o.data.vertices))), 1.0, "REPLACE")
    bpy.ops.object.join(); mesh = bpy.context.object; mesh.name = name + "_body"
    mod = mesh.modifiers.new("Armature", "ARMATURE"); mod.object = arm; mesh.parent = arm
    for pb in arm.pose.bones: pb.rotation_mode = "XYZ"
    bpy.data.objects.remove(root)
    return arm

def apply_pose_skinned(arm, clip, t):
    pose, dz = CLIPS[clip][0](t); d3 = dz if isinstance(dz, tuple) else (0, 0, dz)
    for jn in JOINTS:
        pb = arm.pose.bones[jn]; pb.rotation_euler = pose.get(jn, (0, 0, 0)); pb.location = d3 if jn == "pelvis" else (0, 0, 0)

def bake_clips_skinned(arm):
    ad = arm.animation_data_create()
    for clip, (fn, n, loop) in CLIPS.items():
        act = bpy.data.actions.new(clip); ad.action = act
        for f in range(n + (1 if loop else 0)):
            apply_pose_skinned(arm, clip, (f % n) / n if loop else f / (n - 1))
            for pb in arm.pose.bones: pb.keyframe_insert("rotation_euler", frame=f); pb.keyframe_insert("location", frame=f)
        tr = ad.nla_tracks.new(); tr.name = clip; tr.strips.new(clip, 0, act); ad.action = None
    apply_pose_skinned(arm, "idle", 0)
