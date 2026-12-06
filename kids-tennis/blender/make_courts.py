"""Builds the scenery around the two courts in the same soft clay look as the characters.

    blender42 -b --disable-autoexec --python blender/make_courts.py -- [--only stadium]

Writes project/art/courts/<court>.glb: one static mesh per court with no textures.
Like the characters, vertex colour is the base colour (sRGB-encoded) and its alpha is
baked ambient occlusion. UV.x is 1 on glossy parts. UV.y says how a vertex may move in
the game's prop shader: 0 still, 1 crowd (bobs when a point is won), 2 leaves (sway).
The ground around the court is part of the mesh, so stands, trees and umbrellas leave
soft contact shadows on it; the court itself and its lines are drawn by the game.

Blender: Z up, the far end of the court is +Y. In Godot that is -Z (glTF Y-up export).
The stylised court is 7 m half length and 3.5 m half width (project/core/court_spec.gd).
"""
import math
import os
import random
import sys

import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from lib.model import ball, blade, limb, material, mesh, rod, tube  # noqa: E402

OUT = os.path.join(HERE, "..", "project", "art", "courts")
V = Vector
L, W = 7.0, 3.5
AO_RAYS = 20
AO_DIST = 2.2
SKIN = ["#f3c7a0", "#e0a878", "#b97a4f", "#8a5a3a", "#f6d3b4"]
SHIRTS = ["#f0604d", "#ffd23f", "#3aa6d8", "#7bc96f", "#b07cd8", "#ff9f43", "#ffffff", "#ef7fb0", "#2fb3a3"]
HAIR = ["#3b2a20", "#6b4428", "#2b2b2b", "#c98d4a", "#8d5a2b", "#e8c07a"]

# The ground's light map (bake_lightmap): what part of the ground it covers, in metres
# (x0, x1, y0, y1, Blender axes), and its size in pixels (2.3 cm a pixel).
LM_RECT = (-12.0, 12.0, -11.0, 13.0)
LM_RES = 1024
# The light baked on the ground, as the way it travels (Blender axes): high and soft,
# a little from the far side and the left, as in the concept art, so shadows fall
# slightly towards the camera where they can be seen (the net's on her side of it). The
# game's own sun, which lights the characters, comes from behind the camera (look.gd);
# from there every ground shadow fell out of sight.
SUN_DIR = Vector((0.25, -0.42, -0.87)).normalized()
SUN_ANGLE = 24.0
# How far the sky's shade reaches from walls and stands, in metres.
AO_REACH = 4.0
NET_H = 0.75

# What each part is: (gloss, motion). Motion 1 = crowd, 2 = leaves.
TAGS = {}


def tag(o, gloss=0.0, motion=0):
    TAGS[o.name] = (gloss, motion)
    return o


def opt(name, default=None):
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    return args[args.index(name) + 1] if name in args else default


class Mats:
    def __init__(self):
        self.m = {}

    def __call__(self, hexcolor, rough=0.7):
        key = (hexcolor, rough)
        if key not in self.m:
            self.m[key] = material("m%d" % len(self.m), hexcolor, rough)
        return self.m[key]


def box(name, centre, half, mat, power=7.0, seg=16, rings=10):
    """Rounded box: a squared-off ellipsoid, which bakes to soft clay edges."""
    return ball(name, centre, half, mat, seg=seg, rings=rings, power=power)


def ground(M, color, x0, x1, y0, y1, step):
    """The ground as a grid, finer near the scenery so its shadows have vertices."""
    xs = [x0 + i * step for i in range(int((x1 - x0) / step) + 1)]
    ys = [y0 + i * step for i in range(int((y1 - y0) / step) + 1)]
    v = [(x, y, 0.0) for y in ys for x in xs]
    n = len(xs)
    f = [(j * n + i, j * n + i + 1, (j + 1) * n + i + 1, (j + 1) * n + i)
         for j in range(len(ys) - 1) for i in range(n - 1)]
    o = mesh("Ground", v, f, M(color))
    for p in o.data.polygons:
        p.use_smooth = False
    return tag(o)


# ----------------------------------------------------------------- people

def person(M, rng, x, y, z, seated=True, cheer=None, scale=1.0, face=-1):
    """A small round fan: bean body, head, hair or a cap, little arms (up when cheering).
    `face` -1 looks towards -Y (the court)."""
    s = scale
    shirt = M(rng.choice(SHIRTS))
    skin = M(rng.choice(SKIN))
    hair = M(rng.choice(HAIR))
    cheer = rng.random() < 0.35 if cheer is None else cheer
    parts = []
    bz = z + (0.30 if seated else 0.55) * s
    parts.append(ball("Fan body", (x, y, bz), (0.21 * s, 0.17 * s, 0.27 * s), shirt, seg=8, rings=5))
    hz = bz + 0.36 * s
    parts.append(ball("Fan head", (x, y, hz), (0.17 * s, 0.16 * s, 0.17 * s), skin, seg=8, rings=5))
    if rng.random() < 0.3:
        parts.append(ball("Fan cap", (x, y + 0.01 * s, hz + 0.07 * s), (0.18 * s, 0.17 * s, 0.11 * s),
                          M(rng.choice(SHIRTS)), seg=8, rings=4))
        parts.append(ball("Fan brim", (x, y + face * 0.14 * s, hz + 0.05 * s), (0.13 * s, 0.09 * s, 0.025 * s),
                          parts[-1].data.materials[0], seg=8, rings=3))
    else:
        parts.append(ball("Fan hair", (x, y - face * 0.03 * s, hz + 0.05 * s), (0.18 * s, 0.165 * s, 0.14 * s),
                          hair, seg=8, rings=4))
    for q in (-1, 1):
        a = V((x + q * 0.19 * s, y, bz + 0.1 * s))
        b = a + (V((q * 0.12, 0, 0.36)) if cheer else V((q * 0.06, face * 0.08, -0.16))) * s
        parts.append(limb("Fan arm", a, b, 0.06 * s, 0.065 * s, skin if cheer else shirt, n=5))
    if not seated:
        for q in (-1, 1):
            parts.append(limb("Fan leg", (x + q * 0.08 * s, y, bz - 0.18 * s), (x + q * 0.09 * s, y, z + 0.06 * s),
                              0.07 * s, 0.065 * s, M("#2b3a6b"), n=5))
    for p in parts:
        tag(p, motion=1)
    return parts


# ----------------------------------------------------------------- stadium

def stadium():
    M = Mats()
    rng = random.Random(4)
    navy, cream, orange, cap = "#1f2f66", "#efe2cf", "#e2673a", "#f08a2b"
    ground(M, orange, -24, 24, -14, 26, 0.8)

    # Net posts: navy, orange caps (the net itself is drawn by the game).
    for q in (-1, 1):
        x = q * (W + 0.5)
        tag(rod("Post", (x, 0, 0), (x, 0, 0.9), 0.085, M(navy)))
        tag(ball("Post cap", (x, 0, 0.93), (0.12, 0.12, 0.07), M(cap), power=2.6), gloss=0.0)
        tag(ball("Post foot", (x, 0, 0.02), (0.16, 0.16, 0.04), M(navy), power=3))

    # Far wall: padded panels in navy with an orange rail, painted balls and stars.
    wall_y = L + 2.6
    for i in range(-6, 7):
        tag(box("Wall panel", (i * 2.0, wall_y, 0.55), (0.98, 0.22, 0.55), M(navy)))
        c = ["#ffd23f", "#f0604d", "#2fb3a3", "#ffffff"][i % 4]
        if i % 2 == 0:
            tag(ball("Wall ball", (i * 2.0, wall_y - 0.2, 0.55), (0.24, 0.05, 0.24), M("#e8f25a"), seg=14, rings=8))
        else:
            tag(box("Wall stripe", (i * 2.0, wall_y - 0.2, 0.55), (0.62, 0.04, 0.09), M(c), power=4))
    tag(box("Wall rail", (0, wall_y, 1.14), (13.2, 0.26, 0.08), M(cap), power=4, seg=24))

    # Side walls down both sides, lower, from the far wall to the net.
    for q in (-1, 1):
        x = q * (W + 3.4)
        for j in range(5):
            y = wall_y - 1.0 - j * 2.0
            tag(box("Side wall", (x, y, 0.4), (0.2, 0.98, 0.4), M(navy)))
        tag(box("Side rail", (x, wall_y - 5.0, 0.84), (0.24, 5.0, 0.06), M(cap), power=4))
        # Benches with towels and a ball basket by the side walls.
        bx = q * (W + 2.5)
        tag(box("Bench", (bx, 2.4, 0.42), (0.28, 1.0, 0.06), M("#2fb3a3"), power=4))
        for k in (-1, 1):
            tag(box("Bench leg", (bx, 2.4 + k * 0.8, 0.2), (0.22, 0.05, 0.2), M(navy), power=4))
        tag(box("Towel", (bx, 2.1, 0.5), (0.24, 0.3, 0.03), M("#ffffff"), power=3))
        tag(ball("Bottle", (bx + q * 0.05, 2.75, 0.6), (0.06, 0.06, 0.15), M("#3aa6d8", 0.4), seg=10, rings=6), gloss=1.0)
        tag(ball("Basket", (bx, 0.9, 0.3), (0.32, 0.32, 0.3), M("#1f2f66"), power=3.2, seg=14, rings=8))
        for k in range(6):
            a = k * 1.05
            tag(ball("Basket ball", (bx + 0.17 * math.cos(a), 0.9 + 0.17 * math.sin(a), 0.6 + 0.04 * (k % 2)),
                     (0.1, 0.1, 0.1), M("#e8f25a"), seg=10, rings=6))

    # Umpire chair beside the net.
    ux = -(W + 1.6)
    for k in (-1, 1):
        tag(rod("Chair leg", (ux + k * 0.35, -0.35, 0), (ux + k * 0.25, -0.25, 1.6), 0.05, M(navy)))
        tag(rod("Chair leg", (ux + k * 0.35, 0.35, 0), (ux + k * 0.25, 0.25, 1.6), 0.05, M(navy)))
    tag(box("Chair seat", (ux, 0, 1.68), (0.42, 0.42, 0.09), M(cap), power=4))
    tag(box("Chair back", (ux - 0.38, 0, 2.05), (0.07, 0.4, 0.34), M(cap), power=4))
    tag(ball("Chair umbrella", (ux, 0, 2.95), (0.75, 0.75, 0.22), M("#ffffff"), seg=16, rings=6, power=2.2))
    tag(rod("Chair pole", (ux, 0, 1.7), (ux, 0, 2.85), 0.03, M(navy)))
    person(M, rng, ux, 0.0, 1.77, seated=True, cheer=False, scale=1.0, face=1)

    # Ball kids in the far corners, ready to run.
    for q in (-1, 1):
        person(M, rng, q * (W + 0.55), L + 1.7, 0.0, seated=False, cheer=False, scale=0.85)

    # Stands behind the far wall: five rising tiers of seats, full of fans.
    for side in (-1, 1):
        x0, x1 = (-11.0, -3.6) if side < 0 else (3.6, 11.0)
        cx, hx = (x0 + x1) / 2, (x1 - x0) / 2
        for t in range(4):
            y = wall_y + 0.9 + t * 1.05
            z = 0.75 + t * 0.62
            tag(box("Tier", (cx, y + 0.1, z / 2), (hx, 0.58, z / 2), M(navy if t % 2 == 0 else "#28397a"), power=6))
            tag(box("Seat row", (cx, y - 0.15, z + 0.08), (hx - 0.05, 0.34, 0.09), M(cream), power=5))
            n = int(hx * 2 / 0.62)
            for k in range(n):
                px = x0 + 0.35 + k * (hx * 2 - 0.7) / max(1, n - 1)
                if rng.random() < 0.8:
                    person(M, rng, px + rng.uniform(-0.08, 0.08), y - 0.12, z + 0.12, seated=True)
        # Stand end walls.
        for xe in (x0 - 0.15, x1 + 0.15):
            tag(box("Stand end", (xe, wall_y + 2.6, 1.45), (0.16, 2.2, 1.45), M(navy), power=6))

    # Scoreboard between the stands (the game writes the score on its panel).
    sy = wall_y + 1.2
    tag(box("Board", (0, sy, 2.7), (2.9, 0.35, 1.45), M(navy), power=7))
    tag(box("Board top", (0, sy, 4.25), (3.05, 0.42, 0.24), M(cap), power=5))
    tag(box("Board panel", (0, sy - 0.33, 2.55), (2.35, 0.04, 0.85), M(cream), power=8))
    for q in (-1, 1):
        tag(box("Board leg", (q * 1.9, sy, 0.7), (0.22, 0.25, 0.7), M(navy), power=5))
        tag(ball("Board lamp", (q * 2.55, sy - 0.36, 3.75), (0.14, 0.05, 0.14), M("#ffd23f", 0.3)), gloss=1.0)

    # Trees and bushes beyond, so the top edge of the picture is green and sky.
    for k in range(14):
        x = -20 + k * 3.1 + rng.uniform(-0.6, 0.6)
        y = wall_y + 7.6 + rng.uniform(-0.4, 1.4)
        r = rng.uniform(1.6, 2.4)
        tag(ball("Bush", (x, y, 3.6 + rng.uniform(-0.3, 0.8)), (r, r * 0.8, r * 0.85),
                 M(rng.choice(["#5f9a3a", "#6aa843", "#558c34"])), seg=14, rings=8), motion=2)
    for q in (-1, 1):
        for k in range(3):
            tag(ball("Hedge", (q * (W + 5.0), 6.0 - k * 4.2, 0.7), (0.8, 2.0, 0.75), M("#5f9a3a"), power=3.2, seg=14, rings=8))
    # Flags on poles along the top of the stands.
    for q in (-1, 1):
        for k, c in enumerate(["#f0604d", "#ffd23f", "#2fb3a3"]):
            x = q * (5.0 + k * 3.2)
            top = wall_y + 6.0
            tag(rod("Flag pole", (x, top - 0.6, 3.6), (x, top - 0.6, 6.3), 0.04, M("#ffffff")))
            tag(blade("Flag", V((x, top - 0.6, 6.0)), V((x + 0.9, top - 0.6, 5.9)), 0.42, 0.03, M(c),
                      [(0, 1), (0.5, 1), (1, 0.85)]), motion=2)
    return M


# ----------------------------------------------------------------- beach

def palm(M, rng, x, y, h, lean):
    pts = [V((x, y, 0))]
    for k in range(1, 7):
        t = k / 6
        pts.append(V((x + lean[0] * t * t, y + lean[1] * t * t, h * t)))
    tag(tube("Palm trunk", pts, [0.28, 0.24, 0.21, 0.19, 0.17, 0.16, 0.15], M("#a8743f"), n=10))
    for k in range(1, 6):
        p = pts[k]
        tag(ball("Trunk ring", p, (0.22, 0.22, 0.05), M("#8c5d30"), seg=12, rings=4))
    top = pts[-1]
    for k in range(7):
        a = k * 2 * math.pi / 7 + rng.uniform(-0.2, 0.2)
        d = V((math.cos(a), math.sin(a), 0))
        tip = top + d * 2.1 + V((0, 0, -0.9))
        tag(blade("Palm leaf", top + V((0, 0, 0.1)), tip, 0.62, 0.05, M(rng.choice(["#4f9e3a", "#5cb346", "#468c33"])),
                  [(0, 0.3), (0.2, 0.9), (0.5, 1), (0.8, 0.7), (1, 0.15)]), motion=2)
    for k in range(3):
        a = k * 2.1
        tag(ball("Coconut", top + V((0.22 * math.cos(a), 0.22 * math.sin(a), -0.2)), (0.14, 0.14, 0.14), M("#6b4423")))


def umbrella(M, x, y, colors, h=2.4, r=1.3):
    tag(rod("Umbrella pole", (x, y, 0), (x, y, h + 0.1), 0.04, M("#ffffff")))
    n = 8
    for k in range(n):
        a0, a1 = k * 2 * math.pi / n, (k + 1) * 2 * math.pi / n
        v = [(x, y, h + 0.35)]
        for j in range(5):
            a = a0 + (a1 - a0) * j / 4
            v.append((x + r * math.cos(a), y + r * math.sin(a), h - 0.05))
        f = [(0, j + 1, j + 2) for j in range(4)]
        o = mesh("Umbrella", v, f, M(colors[k % 2]), out_from=(x, y, h - 1))
        sol = o.modifiers.new("t", "SOLIDIFY")
        sol.thickness = 0.04
        bpy.context.view_layer.objects.active = o
        bpy.ops.object.modifier_apply(modifier="t")
        tag(o)
    tag(ball("Umbrella top", (x, y, h + 0.37), (0.08, 0.08, 0.08), M("#ffffff")))


def beach():
    M = Mats()
    rng = random.Random(9)
    sand, wood = "#f2d49b", "#b98552"
    ground(M, sand, -24, 24, -14, 16.5, 0.8)
    # Wet sand where the sea begins (the sea itself is the game's water plane).
    tag(box("Wet sand", (0, 17.4, -0.02), (30, 1.2, 0.04), M("#d9b77c"), power=4, seg=24))

    for q in (-1, 1):
        x = q * (W + 0.5)
        tag(rod("Post", (x, 0, 0), (x, 0, 0.9), 0.09, M(wood)))
        tag(ball("Post cap", (x, 0, 0.93), (0.12, 0.12, 0.07), M("#ffffff"), power=2.6))

    # Rope fence on wooden posts along the far end and the sides.
    fy = L + 2.5
    for k in range(-7, 8):
        tag(rod("Fence post", (k * 1.9, fy, 0), (k * 1.9, fy, 0.8), 0.07, M(wood)))
        tag(ball("Fence top", (k * 1.9, fy, 0.82), (0.09, 0.09, 0.05), M(wood)))
    for z in (0.45, 0.72):
        tag(rod("Rope", (-13.3, fy, z), (13.3, fy, z), 0.035, M("#f4f1e8")))

    # Lifeguard tower as the scoreboard.
    ty = fy + 1.6
    for qx in (-1, 1):
        for qy in (-1, 1):
            tag(rod("Tower leg", (qx * 1.0, ty + qy * 0.7, 0), (qx * 0.8, ty + qy * 0.55, 2.0), 0.07, M("#ffffff")))
    tag(box("Tower deck", (0, ty, 2.05), (1.25, 0.95, 0.09), M(wood), power=5))
    tag(box("Board", (0, ty + 0.1, 2.9), (1.1, 0.75, 0.8), M("#f0604d"), power=7))
    tag(box("Board panel", (0, ty - 0.66, 2.85), (0.95, 0.04, 0.5), M("#fdf6e6"), power=8))
    tag(ball("Tower roof", (0, ty + 0.1, 3.85), (1.5, 1.2, 0.28), M("#ffffff"), power=2.4, seg=16, rings=6))
    tag(box("Tower stripe", (0, ty - 0.66, 3.5), (1.0, 0.04, 0.12), M("#ffffff"), power=6))
    for qx in (-1, 1):
        tag(rod("Ladder rail", (qx * 0.4, ty - 1.55, 0), (qx * 0.4, ty - 0.95, 2.0), 0.035, M("#ffffff")))
    for k in range(1, 5):
        z = 0.4 * k
        yk = ty - 1.55 + 0.6 * z / 2.0
        tag(rod("Ladder rung", (-0.4, yk, z), (0.4, yk, z), 0.03, M("#ffffff")))

    # Palms, umbrellas, towels with people, a sandcastle, a beach ball.
    for x, y, h, lean in [(-8.5, fy + 2.0, 5.2, (0.9, 0.4)), (-12.5, fy + 0.6, 4.4, (-0.6, 0.6)),
                          (8.8, fy + 1.4, 5.6, (-1.0, 0.5)), (12.8, fy + 2.4, 4.6, (0.5, -0.3)),
                          (-5.6, fy + 4.4, 4.0, (0.4, 0.2)), (5.2, fy + 4.8, 4.2, (-0.3, 0.3))]:
        palm(M, rng, x, y, h, lean)
    for x, y, c in [(-3.4, fy + 2.2, ("#f0604d", "#ffffff")), (3.6, fy + 2.0, ("#3aa6d8", "#ffffff")),
                    (-10.4, fy + 3.6, ("#ffd23f", "#ffffff")), (10.6, fy + 3.2, ("#2fb3a3", "#ffffff")),
                    (-W - 2.4, 4.6, ("#ef7fb0", "#ffffff")), (W + 2.4, 3.2, ("#ffd23f", "#f0604d"))]:
        umbrella(M, x, y, c)
    for x, y in [(-3.0, fy + 1.4), (-2.1, fy + 1.6), (3.2, fy + 1.3), (4.1, fy + 1.4), (-9.6, fy + 2.8),
                 (-10.6, fy + 2.6), (10.0, fy + 2.4), (11.0, fy + 2.5), (-6.8, fy + 1.6), (7.2, fy + 1.5),
                 (-1.6, fy + 3.6), (1.8, fy + 3.4)]:
        tag(box("Towel", (x, y, 0.02), (0.42, 0.75, 0.025), M(rng.choice(SHIRTS)), power=5))
        person(M, rng, x, y - 0.1, 0.02, seated=True)
    for x, y in [(-W - 1.8, 1.5), (W + 1.9, -1.0), (-W - 2.0, -2.5)]:
        person(M, rng, x, y, 0.0, seated=False, face=1 if x < 0 else -1)
    # Sandcastle and bucket at the side of the court.
    cx, cy = W + 2.2, 6.0
    tag(box("Castle", (cx, cy, 0.25), (0.6, 0.6, 0.25), M("#e8c27f"), power=4))
    for qx in (-1, 1):
        for qy in (-1, 1):
            tag(ball("Castle tower", (cx + qx * 0.5, cy + qy * 0.5, 0.42), (0.2, 0.2, 0.42), M("#e8c27f"), power=3, seg=12, rings=6))
    tag(rod("Castle flag", (cx, cy, 0.5), (cx, cy, 1.1), 0.02, M("#ffffff")))
    tag(blade("Castle pennant", V((cx, cy, 1.05)), V((cx + 0.3, cy, 1.0)), 0.18, 0.02, M("#f0604d"), [(0, 1), (1, 0.2)]), motion=2)
    tag(ball("Bucket", (cx - 1.1, cy - 0.4, 0.2), (0.22, 0.22, 0.22), M("#3aa6d8"), power=2.6, seg=12, rings=6))
    # Beach ball: six coloured wedges.
    bx, by, bz, br = -W - 2.0, 7.0, 0.3, 0.3
    for k, c in enumerate(["#f0604d", "#ffffff", "#ffd23f", "#ffffff", "#3aa6d8", "#ffffff"]):
        a0, a1 = k * math.pi / 3, (k + 1) * math.pi / 3
        v, f = [(bx, by, bz + br), (bx, by, bz - br)], []
        for j in range(4):
            a = a0 + (a1 - a0) * j / 3
            for i in range(1, 6):
                t = math.pi * i / 6
                v.append((bx + br * math.sin(t) * math.cos(a), by + br * math.sin(t) * math.sin(a), bz + br * math.cos(t)))
        for j in range(3):
            c0, c1 = 2 + j * 5, 2 + (j + 1) * 5
            f.append((0, c0, c1))
            for i in range(4):
                f.append((c0 + i, c0 + i + 1, c1 + i + 1, c1 + i))
            f.append((1, c1 + 4, c0 + 4))
        tag(mesh("Beach ball", v, f, M(c, 0.4), out_from=(bx, by, bz)), gloss=1.0)
    # Dunes with grass tufts beyond the people, and a small island on the sea.
    for k in range(9):
        x = -20 + k * 5.0 + rng.uniform(-1, 1)
        tag(ball("Dune", (x, fy + 6.2 + rng.uniform(-0.5, 0.5), -0.2), (3.2, 1.6, 0.9), M("#ecc98b"), seg=16, rings=8))
        for j in range(3):
            gx = x + rng.uniform(-1.5, 1.5)
            for b in range(4):
                a = b * 1.5
                tag(blade("Grass", V((gx, fy + 6.0, 0.5)), V((gx + 0.3 * math.cos(a), fy + 6.0 + 0.2 * math.sin(a), 1.2)), 0.12, 0.02,
                          M("#7bb04a"), [(0, 1), (1, 0.1)]), motion=2)
    return M


# ----------------------------------------------------------------- bake and export

def _hemisphere(n):
    out = []
    golden = math.pi * (3.0 - math.sqrt(5.0))
    for i in range(n):
        u = (i + 0.5) / n
        r = math.sqrt(u)
        a = i * golden
        out.append(V((r * math.cos(a), r * math.sin(a), math.sqrt(1.0 - u))))
    return out


def _srgb(x):
    x = min(1.0, max(0.0, x))
    return 12.92 * x if x <= 0.0031308 else 1.055 * x ** (1.0 / 2.4) - 0.055


def _plane(name, x0, x1, y0, y1, z, mat):
    o = mesh(name, [(x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z)], [(0, 1, 2, 3)], mat)
    uv = o.data.uv_layers.new(name="UVMap")
    for loop in o.data.loops:
        x, y, _ = o.data.vertices[loop.vertex_index].co
        uv.data[loop.index].uv = ((x - x0) / (x1 - x0), (y - y0) / (y1 - y0))
    return o


def _blur(a, r):
    """A soft box blur, three times (close to a gaussian), to smooth the bake's noise."""
    for _ in range(3):
        for axis in (0, 1):
            c = np.cumsum(np.pad(a, [(r + 1, r) if k == axis else (0, 0) for k in (0, 1)], mode="edge"), axis=axis)
            a = (np.take(c, range(2 * r + 1, c.shape[axis]), axis=axis) -
                 np.take(c, range(0, c.shape[axis] - 2 * r - 1), axis=axis)) / (2 * r + 1)
    return a


def bake_lightmap(name):
    """Bakes the light falling on the ground around the court with Cycles into
    project/art/courts/<name>_light.png: red is the sky's light (ambient occlusion: dark
    at the foot of walls, stands, posts and chairs), green the sun (soft shadows, the same
    sun as the game's). The game's court and ground shaders multiply their colours by it.
    The net is drawn by the game, so a stand-in casts its shadow here: the tape and bands
    solid, the mesh letting most light through."""
    scn = bpy.context.scene
    scn.render.engine = "CYCLES"
    scn.cycles.device = "CPU"
    scn.cycles.samples = int(opt("--samples", "96"))
    scn.render.bake.margin = 2
    world = bpy.data.worlds.new("Sky")
    scn.world = world
    world.light_settings.distance = AO_REACH
    extra = []
    span = W + 0.5
    navy = material("proxy navy", "#1f2f66")
    extra.append(box("Net tape", (0, 0, NET_H - 0.05), (span, 0.03, 0.05), navy, power=4))
    extra.append(box("Net band", (0, 0, 0.03), (span, 0.012, 0.03), navy, power=4))
    for q in (-1, 1):
        extra.append(box("Net end", (q * (span - 0.03), 0, NET_H / 2), (0.03, 0.013, NET_H / 2), navy, power=4))
    cord = material("proxy cord", "#1f2f66")
    nt = cord.node_tree
    out = nt.nodes.get("Material Output")
    mix = nt.nodes.new("ShaderNodeMixShader")
    mix.inputs[0].default_value = 0.5  # how much light the mesh lets through
    nt.links.new(nt.nodes.get("Principled BSDF").outputs[0], mix.inputs[1])
    nt.links.new(nt.nodes.new("ShaderNodeBsdfTransparent").outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs[0])
    mesh_o = mesh("Net mesh", [(-span, 0, 0.06), (span, 0, 0.06), (span, 0, NET_H - 0.1), (-span, 0, NET_H - 0.1)],
                  [(0, 1, 2, 3)], cord)
    extra.append(mesh_o)
    sun_data = bpy.data.lights.new("Sun", "SUN")
    sun_data.angle = math.radians(SUN_ANGLE)
    sun = bpy.data.objects.new("Sun", sun_data)
    scn.collection.objects.link(sun)
    sun.rotation_euler = SUN_DIR.to_track_quat("-Z", "Y").to_euler()

    x0, x1, y0, y1 = LM_RECT
    lm_mat = material("light map", "#ffffff", 1.0)
    plane = _plane("Light plane", x0, x1, y0, y1, 0.003, lm_mat)
    layers = {}
    for kind in ("AO", "SHADOW"):
        img = bpy.data.images.new("lm_" + kind, LM_RES, LM_RES, float_buffer=True)
        img.colorspace_settings.name = "Non-Color"
        node = lm_mat.node_tree.nodes.new("ShaderNodeTexImage")
        node.image = img
        lm_mat.node_tree.nodes.active = node
        # The mesh is see-through to the sky's light: only its tape and bands darken it.
        mesh_o.hide_render = kind == "AO"
        bpy.ops.object.select_all(action="DESELECT")
        plane.select_set(True)
        bpy.context.view_layer.objects.active = plane
        bpy.ops.object.bake(type=kind)
        a = np.array(img.pixels[:], dtype=np.float32).reshape(LM_RES, LM_RES, 4)[:, :, 0]
        layers[kind] = _blur(a, 1)
        print("%s %s: min %.2f mean %.2f max %.2f" % (name, kind, a.min(), a.mean(), a.max()))
    rgba = np.ones((LM_RES, LM_RES, 4), dtype=np.float32)
    rgba[:, :, 0] = np.clip(layers["AO"], 0, 1)
    rgba[:, :, 1] = np.clip(layers["SHADOW"], 0, 1)
    rgba[:, :, 2] = 0.0
    outimg = bpy.data.images.new(name + "_light", LM_RES, LM_RES)
    outimg.colorspace_settings.name = "Non-Color"
    outimg.pixels[:] = rgba.ravel()
    os.makedirs(OUT, exist_ok=True)
    outimg.filepath_raw = os.path.join(OUT, name + "_light.png")
    outimg.file_format = "PNG"
    outimg.save()
    print("%s light map -> %s" % (name, outimg.filepath_raw))
    for o in extra + [plane, sun]:
        bpy.data.objects.remove(o, do_unlink=True)


def bake_and_export(name):
    objs = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    verts, polys = [], []
    for o in objs:
        me = o.data
        base = len(verts)
        verts.extend(o.matrix_world @ v.co for v in me.vertices)
        polys.extend([base + i for i in p.vertices] for p in me.polygons)
    tree = BVHTree.FromPolygons(verts, polys)
    dirs = _hemisphere(AO_RAYS)
    for o in objs:
        me = o.data
        gloss, motion = TAGS.get(o.name, (0.0, 0))
        mat = me.materials[0]
        c = mat.node_tree.nodes.get("Principled BSDF").inputs["Base Color"].default_value
        is_ground = o.name.startswith("Ground")
        ao = []
        for v in me.vertices:
            p = o.matrix_world @ v.co
            n = (o.matrix_world.to_3x3() @ v.normal).normalized()
            if is_ground and (abs(p.x) < W + 0.6 and abs(p.y) < L + 0.7):
                ao.append(1.0)  # under the court: never seen
                continue
            t = n.orthogonal().normalized()
            b = n.cross(t)
            total = 0.0
            origin = p + n * 0.01
            for d in dirs:
                hit = tree.ray_cast(origin, t * d.x + b * d.y + n * d.z, AO_DIST)
                if hit[0] is not None:
                    total += 1.0 - hit[3] / AO_DIST
            ao.append(max(0.35, 1.0 - 1.15 * total / AO_RAYS))
        nbrs = [[] for _ in me.vertices]
        for e in me.edges:
            nbrs[e.vertices[0]].append(e.vertices[1])
            nbrs[e.vertices[1]].append(e.vertices[0])
        for _ in range(2 if not is_ground else 3):
            ao = [(ao[i] + sum(ao[j] for j in nb)) / (1 + len(nb)) for i, nb in enumerate(nbrs)]
        while me.uv_layers:
            me.uv_layers.remove(me.uv_layers[0])
        me.uv_layers.new(name="UVMap")
        col = me.color_attributes.new("Col", "FLOAT_COLOR", "CORNER")
        uv = me.uv_layers["UVMap"]
        r, g, b_ = (_srgb(x) for x in c[:3])
        m = 3 if is_ground else motion
        for loop in me.loops:
            col.data[loop.index].color = (r, g, b_, ao[loop.vertex_index])
            uv.data[loop.index].uv = (gloss, m)
        me.color_attributes.active_color = col
        me.color_attributes.render_color_index = 0
        me.materials.clear()
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.join()
    body = bpy.context.object
    body.name = name
    body.data.materials.append(bpy.data.materials.new("prop"))
    body.data.calc_loop_triangles()
    os.makedirs(OUT, exist_ok=True)
    path = os.path.join(OUT, name + ".glb")
    bpy.ops.export_scene.gltf(
        filepath=path, export_format="GLB", use_selection=True, export_yup=True,
        export_vertex_color="ACTIVE", export_all_vertex_colors=False, export_normals=True,
        export_texcoords=True, export_materials="EXPORT", export_animations=False,
        export_cameras=False, export_lights=False, export_apply=True)
    print("%s: %d triangles, %d vertices -> %s" % (name, len(body.data.loop_triangles), len(body.data.vertices), path))


def main():
    only = (opt("--only") or "stadium,beach").split(",")
    for name, fn in [("stadium", stadium), ("beach", beach)]:
        if name not in only:
            continue
        bpy.ops.wm.read_factory_settings(use_empty=True)
        TAGS.clear()
        fn()
        if "--no-light" not in sys.argv:
            bake_lightmap(name)
        bake_and_export(name)


main()
