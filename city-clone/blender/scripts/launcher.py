"""Roof rocket launcher. Round 72 (user: "have them come out of the roof in an animation, transformer style"): rebuilt so it unfolds in stages.
Parts (each its own object, pivot at its joint; Blender +Y = forward, +Z = up; viewer/rocket.js drives them):
  launcher (root, at the roof surface) > base (frame round the opening), hatch_L / hatch_R (roof doors, swing outward about their outer edges; material ln_hatch takes the car's paint),
  lift (rises out of the roof) > yaw (turns) > pitch (tilts) > core + arm_L / arm_R (the rocket pods: folded upright against the core, they swing down and out to the sides)
  > tube_0..3 (barrels that slide forward) > muzzle_0..3 empties; sight (a scope on the core that flips up last).
Run: blender -b --python scripts/launcher.py  -> viewer/launcher.glb"""
import bpy, os, sys, math
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "viewer")
bpy.ops.wm.read_factory_settings(use_empty=True)
gun, dark, black, yel, steel, red, hatchm = M("ln_gun", "#3d434a", rough=.45), M("ln_dark", "#23262a", rough=.6), M("ln_black", "#0e0f10"), M("ln_yellow", "#e2b42a"), M("ln_steel", "#9aa1a8", rough=.3), M("ln_red", "#ff2a1a", emit=2.0), M("ln_hatch", "#f2f3f1", rough=.3)

def empty(name, parent, loc):
    e = bpy.data.objects.new(name, None); bpy.context.scene.collection.objects.link(e); e.parent = parent; e.location = loc; return e
def part(name, parent, loc, fill):
    b = Builder(name); fill(b); o = b.build(bevel=.008); o.parent = parent; o.location = loc; return o

HX, HY = .6, .5                                                                        # half size of the roof opening
root = empty("launcher", None, (0, 0, 0))
def base(b):
    for (x0, x1, y0, y1) in ((-HX - .04, HX + .04, -HY - .04, -HY), (-HX - .04, HX + .04, HY, HY + .04), (-HX - .04, -HX, -HY, HY), (HX, HX + .04, -HY, HY)): b.box(dark, x0, x1, y0, y1, 0, .035)
    for k in range(6): x = -HX + k * .2; b.box(yel if k % 2 == 0 else black, x, x + .2, HY + .04, HY + .055, .005, .03)
    b.box(black, -HX, HX, -HY, HY, -.02, .004)                                         # the dark hole under the doors
part("base", root, (0, 0, 0), base)
for s, nm in ((-1, "hatch_L"), (1, "hatch_R")):                                        # roof doors: each covers half the opening, hinged on its outer edge
    def hatch(b, s=s):
        x0, x1 = (0, HX) if s < 0 else (-HX, 0)
        b.box(hatchm, x0, x1, -HY, HY, 0, .035)
        b.box(dark, x0 + .05, x1 - .05, -HY + .06, HY - .06, -.03, 0)                   # ribbed underside, seen when it stands open
        for y in (-.3, 0, .3): b.box(steel, x0 + .08, x1 - .08, y - .02, y + .02, -.045, -.03)
    part(nm, root, (s * HX, 0, .012), hatch)
lift = empty("lift", root, (0, 0, -.62))                                              # down inside the roof; the page raises it to 0
def mast(b):
    b.box(steel, -.09, .09, -.09, .09, 0, .62); b.box(dark, -.2, .2, -.2, .2, .54, .62)
    for sx in (-1, 1): b.prism(steel, (sx * .2 - .02, sx * .2 + .02, -.03, .03), (sx * .09 - .02, sx * .09 + .02, -.03, .03), .1, .54)   # braces
part("mast", lift, (0, 0, 0), mast)
yaw = empty("yaw", lift, (0, 0, .62))
def turret(b):
    b.cyl(dark, (0, 0, .03), .26, .06, axis="z", segs=18); b.cyl(steel, (0, 0, .07), .2, .03, axis="z", segs=18)
    b.box(gun, -.13, .13, -.2, .2, .08, .2)
    for sx in (-1, 1): b.box(dark, sx * .13, sx * .17, -.07, .07, .16, .32)             # trunnion cheeks
part("turret", yaw, (0, 0, 0), turret)
pitch = empty("pitch", yaw, (0, 0, .26))
def core(b):
    b.box(gun, -.12, .12, -.3, .28, -.07, .09); b.box(dark, -.1, .1, .28, .33, -.05, .07)
    b.cyl(red, (0, .335, .01), .045, .02, axis="y", segs=12)                            # the sensor eye
    b.box(yel, -.12, .12, -.3, -.27, -.07, .09)
part("core", pitch, (0, 0, 0), core)
TUBES = ((-1, .06), (-1, -.06), (1, .06), (1, -.06))                                    # (side, z) : two barrels per pod
for s, nm in ((-1, "arm_L"), (1, "arm_R")):
    arm = empty(nm, pitch, (s * .12, 0, .0))
    def pod(b, s=s):
        x0, x1 = (-.42, -.03) if s < 0 else (.03, .42)
        b.box(gun, x0, x1, -.36, .3, -.13, .13); b.box(yel, x0, x1, -.36, -.32, -.13, .13); b.box(dark, x0 + .03, x1 - .03, .3, .32, -.11, .11)
        b.box(steel, min(0, s * .03), max(0, s * .03), -.08, .08, -.04, .04)             # the hinge knuckle
        b.box(dark, x0 + .02, x1 - .02, -.2, .2, .13, .15)
    part(nm + "_pod", arm, (0, 0, 0), pod)
    for i, (ts, tz) in enumerate(TUBES):
        if ts != s: continue
        tube = empty(f"tube_{i}", arm, (s * .225, .12, tz))
        part(f"tube_{i}_m", tube, (0, 0, 0), lambda b: (b.cyl(steel, (0, .1, 0), .052, .34, axis="y", segs=12), b.cyl(black, (0, .275, 0), .04, .012, axis="y", segs=12)))
        empty(f"muzzle_{i}", tube, (0, .3, 0))
sight = empty("sight", pitch, (0, -.12, .09))
part("sight_m", sight, (0, 0, 0), lambda b: (b.box(dark, -.03, .03, -.02, .02, 0, .16), b.box(gun, -.05, .05, -.07, .09, .16, .22), b.cyl(red, (0, .095, .19), .022, .012, axis="y", segs=10)))
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, "launcher.glb"), export_format="GLB", export_yup=True, export_extras=True, export_apply=True)
print("launcher.glb written")
