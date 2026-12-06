"""Builds the source models of the seven generated characters from the concept
turnarounds in blender/sources/concepts/.

    blender42 -b --disable-autoexec --python blender/make_models.py -- [options]

    --only gus,luna      build just these
    --shots DIR          also render front, three-quarter and back pictures into DIR
    --views front,back   which of those views
    --size 480x480       picture size

Writes blender/sources/generated/<id>.glb (a static model: named parts, the racket
under its own grip pivot, the same layout as the supplied Mina and Barnaby) and
blender/chars/<id>.json (joints and skin rules). build_all.py then rigs them exactly
like the supplied models.

The body follows the supplied models' measurements: `stocky` 0 is Mina's build and 1 is
Barnaby's. Heights in this file are before the stocky drop (see `drop`).
"""
import json
import os
import sys
from math import cos, pi, sin

import bpy
from mathutils import Matrix, Vector

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from lib.model import (Surf, ball, blade, group, limb, line_on, loft, material, mesh,  # noqa: E402
                       racket, ring, rod, shell, tube, weld)

V = Vector
HEAD = V((0, -.012, 1.408))
NECK = V((0, -.012, 1.10))
HEAD_SCALE = 1.14
TRI_EAR = [(0, .9), (.1, 1.0), (.3, .9), (.55, .66), (.78, .4), (.93, .2), (1, .07)]
LONG_EAR = [(0, .5), (.12, .78), (.35, 1.0), (.65, .97), (.85, .72), (.96, .38), (1, .12)]


def L(a, b, s):
    return a + (b - a) * s


class Build:
    """What a head or tail function needs: materials by name and the head centre."""

    def __init__(self, colors):
        self.mats = {}
        for k, v in colors.items():
            self.mats[k] = material(k, v[0], v[1]) if isinstance(v, (list, tuple)) else material(k, v)
        self.H = HEAD.copy()
        self.ears = None
        self.tail = None

    def M(self, k):
        return self.mats[k]


def eyes(B, S, x, z, r, mat="eye"):
    for q in (-1, 1):
        p, R = S.seat(q * x, z, sink=r[1] * 0.2)
        ball("Head eye %+d" % q, p, r, B.M(mat), rot=R, seg=14, rings=8)


def smile(B, S, z, w=.068, lift=.024, rad=.012, x=0.0):
    pts = [(x - w, z + lift), (x - w * .58, z + lift * .25), (x, z), (x + w * .58, z + lift * .25), (x + w, z + lift)]
    line_on(S, "Head smile", pts, rad, B.M("ink"))


def human_ears(B, x=.35):
    for q in (-1, 1):
        ball("Head ear %+d" % q, B.H + V((q * x, .01, -.058)), (.081, .077, .093), B.M("skin"), seg=14, rings=8)


def pointed_ears(B, base, tip, w, th, tufts=False):
    """Triangular ears with a cream inside. base/tip are for the left ear, from the head centre."""
    for q in (-1, 1):
        a = B.H + V((q * base[0], base[1], base[2]))
        b = B.H + V((q * tip[0], tip[1], tip[2]))
        blade("Ear outer %+d" % q, a, b, w, th, B.M("skin"), TRI_EAR, n=16)
        fwd = V((0, -th * .75, 0))
        blade("Ear inner %+d" % q, a.lerp(b, .14) + fwd, a.lerp(b, .7) + fwd, w * .6, th * .45, B.M("cream"), TRI_EAR)
        if tufts:
            ax = (b - a).normalized()
            blade("Ear dark tip %+d" % q, a.lerp(b, .72), a.lerp(b, 1.03), w * .53, th * .8, B.M("dark"),
                  [(0, 1.0), (.45, .78), (.8, .45), (1, .15)], n=16)
            for ang in (-.62, 0, .62):
                d = Matrix.Rotation(ang, 3, "Y") @ ax
                o = a.lerp(b, .9)
                rod("Ear tuft %+d %.1f" % (q, ang), o, o + d * .16, .036, B.M("dark"), r2=.006, k=8)
    B.ears = (base[0] * .95, base[1], B.H.z + base[2] + .03)


# ---- heads -------------------------------------------------------------------------

def head_gus(B):
    H, M = B.H, B.M
    head = ball("Head gator", H + V((0, .008, -.008)), (.43, .33, .35), M("skin"), seg=36, rings=18,
                bumps=[((q * .44, -.30, .85), .31, .26) for q in (-1, 1)])
    snout = ball("Head upper snout", H + V((0, -.29, -.07)), (.34, .26, .11), M("dark"), seg=24, rings=12, power=3.0)
    jaw = ball("Head lower jaw", H + V((0, -.21, -.21)), (.33, .27, .16), M("light"), seg=24, rings=12, power=2.6)
    eyes(B, Surf([head]), .205, H.z + .225, (.044, .026, .064))
    Ss = Surf([snout])
    for q in (-1, 1):
        p, R = Ss.seat(q * .07, H.z - .025, sink=.006)
        ball("Head nostril %+d" % q, p, (.024, .014, .02), M("ink"), rot=R, seg=10, rings=6)
        ball("Head tooth %+d" % q, H + V((q * .20, -.47, -.19)), (.03, .028, .042), M("cream"), seg=10, rings=6)
    smile(B, Surf([jaw]), H.z - .275, w=.085, lift=.03, rad=.013)
    # tail down to the ground, three spikes along the top
    pts = [(0, .12, .56), (0, .30, .44), (0, .50, .24), (0, .66, .10), (0, .76, .06)]
    rad = [.13, .125, .09, .05, .025]
    tube("Tail", pts, rad, M("skin"), n=14)
    for (x, y, z), r in zip(pts[1:4], rad[1:4]):
        n = V((0, .55, .84))
        o = V((x, y, z)) + n * (r * .78)
        rod("Tail spike %.2f" % y, o, o + n * (.07 + r * .5), r * .55, M("dark"), r2=.01, k=10)
    B.ears = (.2, 0, H.z + .2)
    B.tail = (0, .15, .56)


def head_luna(B):
    H, M = B.H, B.M
    head = ball("Head lynx", H, (.40, .31, .345), M("skin"), seg=36, rings=18,
                bumps=[((q * .9, -.15, -.42), .13, .5) for q in (-1, 1)])
    mask = ball("Head cream muzzle", H + V((0, -.165, -.115)), (.30, .19, .15), M("cream"), seg=24, rings=12)
    S = Surf([head, mask])
    p, R = S.seat(0, H.z - .045, sink=.008)
    ball("Head nose", p, (.042, .026, .03), M("dark"), rot=R, seg=12, rings=8)
    smile(B, S, H.z - .125, w=.06, lift=.022)
    eyes(B, S, .13, H.z + .015, (.034, .022, .058))
    for q in (-1, 1):
        line_on(S, "Head brow %+d" % q, [(q * .075, H.z + .105), (q * .125, H.z + .13), (q * .175, H.z + .135)], .011, M("dark"))
        line_on(S, "Head lash %+d" % q, [(q * .158, H.z + .052), (q * .188, H.z + .07)], .008, M("dark"))
    pointed_ears(B, (.25, 0, .22), (.37, 0, .60), .17, .08, tufts=True)
    tube("Tail", [(0, .13, .60), (.01, .26, .59), (.05, .35, .55), (.09, .40, .49)], [.05, .058, .06, .058], M("skin"))
    tube("Tail dark tip", [(.07, .38, .52), (.095, .41, .47), (.11, .42, .43)], [.062, .064, .05], M("dark"))
    B.tail = (0, .14, .58)


def head_pogo(B):
    H, M = B.H, B.M
    R = (.371, .307, .356)
    head = ball("Head face", H, R, M("skin"), seg=32, rings=16)
    human_ears(B)
    S = Surf([head])
    eyes(B, S, .127, H.z, (.036, .022, .058))
    for q in (-1, 1):
        line_on(S, "Head brow %+d" % q, [(q * .09, H.z + .092), (q * .13, H.z + .108), (q * .168, H.z + .1)], .010, M("hair"))
    p, Rn = S.seat(0, H.z - .055, sink=.012)
    ball("Head nose", p, (.04, .034, .033), M("skin"), rot=Rn, seg=14, rings=8)
    smile(B, S, H.z - .13, w=.064, lift=.024, x=.004)
    shell("Head hair", H, R, M("hair"), t0=.5, t1=lambda a: 2.2 - 1.25 * max(0.0, -sin(a)) ** .7,
          outer=1.055, edge=.14, cols=40, rows=10)
    shell("Head cap", H + V((0, 0, .03)), R, M("cap"), t0=0, t1=lambda a: 1.42 - .32 * max(0.0, -sin(a)),
          outer=1.15, inner=.99, edge=.14, cols=40, rows=12)
    ball("Head cap brim", H + V((0, -.35, .212)), (.29, .24, .04), M("cream"), rot=(-.05, 0, 0), seg=28, rings=10)
    ball("Head cap button", H + V((0, 0, .03 + R[2] * 1.15 + .008)), (.052, .052, .03), M("cap"), seg=14, rings=8)
    B.ears = (.35, 0, H.z - .06)


def head_zip(B):
    H, M = B.H, B.M
    head = ball("Head hare", H, (.355, .31, .35), M("skin"), seg=36, rings=18)
    muzzle = ball("Head cream muzzle", H + V((0, -.235, -.105)), (.165, .11, .13), M("cream"), seg=24, rings=14)
    S = Surf([head, muzzle])
    p, R = S.seat(0, H.z - .05, sink=.008)
    ball("Head nose", p, (.046, .028, .032), M("eye"), rot=R, seg=12, rings=8)
    smile(B, S, H.z - .135, w=.058, lift=.022)
    eyes(B, S, .155, H.z + .02, (.036, .022, .058))
    for q in (-1, 1):
        a = H + V((q * .14, .01, .27))
        b = H + V((q * .25, .01, .95))
        blade("Ear outer %+d" % q, a, b, .135, .075, M("skin"), LONG_EAR, n=16)
        f = V((0, -.056, 0))
        blade("Ear inner %+d" % q, a.lerp(b, .2) + f, a.lerp(b, .9) + f, .082, .034, M("lilac"), LONG_EAR)
    ball("Tail", (0, .2, .6), (.078, .075, .075), M("cream"), seg=14, rings=8)
    B.ears = (.15, .01, H.z + .3)
    B.tail = (0, .15, .6)


def head_dash(B):
    H, M = B.H, B.M
    head = ball("Head dingo", H, (.385, .31, .345), M("skin"), seg=36, rings=18,
                bumps=[((q * .9, -.15, -.42), .08, .5) for q in (-1, 1)])
    mask = ball("Head cream cheeks", H + V((0, -.16, -.12)), (.30, .19, .145), M("cream"), seg=24, rings=12)
    ball("Head snout top", H + V((0, -.33, -.05)), (.125, .17, .075), M("skin"), seg=20, rings=12)
    low = ball("Head snout under", H + V((0, -.325, -.085)), (.13, .17, .075), M("cream"), seg=20, rings=12)
    ball("Head nose", H + V((0, -.49, -.035)), (.055, .045, .042), M("eye"), seg=14, rings=8)
    S = Surf([head, mask])
    smile(B, Surf([low]), H.z - .118, w=.05, lift=.02)
    eyes(B, S, .145, H.z + .02, (.034, .022, .058))
    for q in (-1, 1):
        line_on(S, "Head brow %+d" % q, [(q * .09, H.z + .112), (q * .135, H.z + .132), (q * .18, H.z + .118)], .010, M("ink"))
    pointed_ears(B, (.235, 0, .22), (.33, 0, .63), .15, .075)
    tube("Tail", [(0, .13, .58), (.02, .27, .56), (.06, .38, .49), (.10, .44, .40)], [.05, .07, .082, .07], M("skin"))
    tube("Tail cream tip", [(.085, .42, .435), (.11, .455, .36), (.125, .47, .29)], [.084, .074, .035], M("cream"))
    B.tail = (0, .14, .57)


def head_wobble(B):
    H, M = B.H, B.M
    R = (.385, .315, .355)
    head = ball("Head face", H, R, M("skin"), seg=32, rings=16)
    human_ears(B, .365)
    S = Surf([head])
    eyes(B, S, .13, H.z + .005, (.034, .022, .056))
    for q in (-1, 1):
        line_on(S, "Head brow %+d" % q, [(q * .07, H.z + .085), (q * .12, H.z + .115), (q * .17, H.z + .13)], .012, M("ink"))
        pts = [(q * .02, H.z - .105), (q * .10, H.z - .125), (q * .20, H.z - .115), (q * .27, H.z - .07)]
        tube("Head moustache %+d" % q, [S.at(x, z, -.02) for x, z in pts], [.05, .085, .08, .045], M("cream"),
             n=12, flat=.7)
    p, Rn = S.seat(0, H.z - .045, sink=.02)
    ball("Head nose", p, (.062, .055, .052), M("nose"), rot=Rn, seg=16, rings=10)
    line_on(S, "Head smile", [(-.036, H.z - .178), (0, H.z - .192), (.036, H.z - .178)], .011, M("ink"))
    shell("Head grey hair", H, R, M("hair"), t0=1.02, t1=2.35, a0=-.5, a1=pi + .5, outer=1.075, edge=.24, cols=40, rows=10)
    B.ears = (.36, 0, H.z - .06)


def head_kiki(B):
    H, M = B.H, B.M
    head = ball("Head koala", H, (.43, .32, .36), M("skin"), seg=36, rings=18)
    muzzle = ball("Head light muzzle", H + V((0, -.175, -.125)), (.27, .17, .14), M("light"), seg=24, rings=12)
    S = Surf([head, muzzle])
    p, R = S.seat(0, H.z - .045, sink=.012)
    ball("Head nose", p, (.075, .05, .115), M("nose"), rot=R, seg=16, rings=10)
    eyes(B, S, .175, H.z + .02, (.03, .02, .046))
    smile(B, S, H.z - .2, w=.055, lift=.02)
    for q in (-1, 1):
        ball("Ear outer %+d" % q, H + V((q * .41, .03, .21)), (.21, .09, .21), M("skin"), seg=24, rings=12)
        ball("Ear inner %+d" % q, H + V((q * .41, -.035, .21)), (.155, .05, .155), M("light"), seg=20, rings=10)
    B.ears = (.33, .03, H.z + .14)


# ---- the roster --------------------------------------------------------------------

EYE = ("14161F", .4)
SNEAKER = {"shoe": "F8F1E4", "sole": "E9DDC8", "cuff": "F8F1E4"}
ROSTER = {
    "gus": {
        "name": "Gus Gator", "stocky": 1.0, "top": "tee", "feet": "bare", "head": head_gus,
        "colors": {"skin": "6E8A3B", "dark": "5A7430", "light": "A9C46B", "cream": "F6E7B8", "ink": "1B1F1A",
                   "eye": EYE, "shirt": "F0AE2B", "shorts": "1D2A55"},
    },
    "luna": {
        "name": "Luna Lynx", "stocky": 0.2, "top": "tee", "feet": "sneaker", "collar": "ring", "head": head_luna,
        "colors": {"skin": "C9743E", "cream": "F8DDB0", "dark": "4A2F38", "ink": "3A2228", "eye": ("2B1B22", .4),
                   "shirt": "7C3668", "shorts": "4B2643", "shoe": "7C3668", "sole": "F6E6C8", "cuff": "F6E6C8"},
    },
    "pogo": {
        "name": "Captain Pogo", "stocky": 0.0, "top": "tee", "feet": "sneaker", "head": head_pogo,
        "colors": dict(SNEAKER, skin="8F5632", hair="1F1B1E", cap="2F54E3", cream="F6EAD2", ink="2A1712",
                       eye=("2A1712", .4), shirt="FFD21E", shorts="1F2B55"),
    },
    "zip": {
        "name": "Zip the Hare", "stocky": 0.15, "top": "tee", "feet": "sneaker", "stripe": True,
        "wristband": "band", "head": head_zip,
        "colors": dict(SNEAKER, skin="8B8387", lilac="BBA6DB", cream="F6E7C8", ink="1B1A1E", eye=EYE,
                       band="A9A1A6", shirt="A5E12D", shorts="3B3E49"),
    },
    "dash": {
        "name": "Dash Dingo", "stocky": 0.1, "top": "tee", "feet": "sneaker", "head": head_dash,
        "colors": dict(SNEAKER, skin="F0A64B", cream="FBE3B4", ink="3A2418", eye=EYE,
                       shirt="C5432E", shorts="3E5B9B"),
    },
    "wobble": {
        "name": "Professor Wobble", "stocky": 0.55, "top": "tee", "feet": "sneaker", "collar": "polo",
        "head": head_wobble,
        "colors": dict(SNEAKER, skin="F4B084", nose="F09C7C", hair="A9A9B3", cream="F7EBD3", ink="3A231A",
                       eye=("3A231A", .4), shirt="2B7486", placket="225E6D", shorts="7B2831"),
    },
    "kiki": {
        "name": "Kiki Koala", "stocky": 0.9, "top": "tank", "feet": "bare", "head": head_kiki,
        "colors": {"skin": "8C8B96", "light": "D0CED2", "nose": ("1E1C22", .4), "eye": ("1F2A5C", .4),
                   "ink": "1E1C22", "cream": "F8E9CF", "shirt": "FF8B69", "shorts": "1E2A58"},
    },
}


def build(cid, c):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    B = Build(c["colors"])
    M = B.M
    s = c["stocky"]
    drop = .078 * s
    # the concept sheets have thicker limbs than Mina; Barnaby's are already that thick
    chunk_leg, chunk_arm = L(1.3, 1.06, s), L(1.22, 1.04, s)
    tee = c["top"] == "tee"

    # jersey shell and neck
    cx = L(.292, .35, s)
    depth = [L(a, b, s) for a, b in ((.146, .188), (.150, .194), (.158, .199), (.137, .163), (.111, .129), (.098, .103))]
    rings = [(z, 0, 0, cx * k, d) for z, k, d in zip((.70, .714, .87, 1.008, 1.065, 1.089), (.97, 1, .98, .90, .73, .51), depth)]
    jersey = loft("Jersey shell", rings, 28, M("shirt"))
    ball("Neck", (0, 0, 1.077), (L(.114, .138, s), L(.10, .124, s), .117), M("skin"))
    if c.get("collar") == "ring":
        ring("Collar", (0, 0, 1.088), cx * .5, .105, .026, M("cream"), flat=.8, n=24, m=6)
    elif c.get("collar") == "polo":
        ring("Collar band", (0, .01, 1.086), cx * .5, .108, .03, M("cream"), flat=.6, n=24, m=6)
        for q in (-1, 1):
            ball("Collar lobe %+d" % q, (q * .088, -.118, 1.068), (.098, .062, .026), M("cream"),
                 rot=(.5, 0, q * .32), seg=16, rings=8)
        Sj = Surf([jersey])
        line_on(Sj, "Placket", [(0, 1.04), (0, .995), (0, .95)], .013, M("placket"))
        p, R = Sj.seat(0, .985, sink=-.008)
        ball("Placket button", p, (.017, .009, .017), M("cream"), rot=R, seg=8, rings=6)
    elif not tee:
        ring("Trim neck", (0, -.012, 1.068), cx * .56, .128, .02, M("cream"), rot=(.16, 0, 0), n=24, m=6)

    # shorts: waistband and two legs fused into one shell
    hips = L(.247, .288, s)
    sp = [loft("Shorts waistband", [(.573, 0, 0, hips * .94, .153), (.644, 0, 0, hips, L(.147, .176, s)),
                                    (.721, 0, 0, hips * 1.10, L(.146, .178, s))], 20, M("shorts"))]
    x, wid = L(.139, .159, s), L(.135, .160, s)
    feet = {}
    for q in (-1, 1):
        sp.append(loft("Shorts leg %+d" % q, [
            (.465, q * (x + .021), 0, wid, L(.129, .140, s)), (.483, q * (x + .020), 0, wid * 1.03, L(.133, .145, s)),
            (.607, q * x, 0, wid, L(.135, .157, s)), (.681, q * x, 0, wid * .97, L(.13, .149, s))], 20, M("shorts")))
        fx = q * L(.203, .232, s)
        bare = c["feet"] == "bare"
        leg = limb("Leg %+d" % q, (q * L(.152, .171, s), .005, .493), (fx, -.016, .105),
                   L(.100, .126, s) * chunk_leg, L(.082, .105, s) * chunk_leg, M("skin"))
        big = 1.0 if c["feet"] == "bare" else 1.15
        ry, rx = L(.174, .217, s) * big, L(.136, .157, s) * big
        foot = loft("Shoe %+d" % q, [
            (.004, fx, -.062, rx * .77, ry * .80), (.025, fx, -.069, rx * .98, ry * .99), (.069, fx, -.070, rx, ry),
            (.111, fx, -.056, rx * .93, ry * .94), (.159, fx, -.022, rx * .76, ry * .77), (.180, fx, .007, rx * .50, ry * .49)],
            18, M("skin" if bare else "shoe"))
        if bare:
            feet[q] = (leg, foot)
        else:
            loft("Sole %+d" % q, [(.006, fx, -.062, rx * .79, ry * .83), (.021, fx, -.069, rx * .99, ry),
                                  (.037, fx, -.069, rx * .997, ry * 1.008)], 18, M("sole"))
            loft("Cuff %+d" % q, [(.14, fx, .006, .104, .105), (.158, fx, .008, .113, .114), (.2, fx, .012, .114, .114),
                                  (.218, fx, .014, .104, .104)], 16, M("cuff"))
            ball("Shoe tongue %+d" % q, (fx, -.072, .134), (rx * .42, .06, .032), M("shoe"), rot=(.45, 0, 0), seg=12, rings=6)
    shorts = weld(sp, "Shorts", .012, None, ratio=.14, iterations=9, factor=.9)
    if c.get("stripe"):
        Sx = Surf([shorts])
        for q in (-1, 1):
            vs, fs = [], []
            for k in range(15):
                z = .497 + .2 * k / 14
                for j in range(6):
                    y = -.055 + .11 * j / 5 + (z - .6) * .12
                    hit = Sx.tree.ray_cast(V((q * 1.0, y, z)), V((-q, 0, 0)))
                    vs.append((hit[0].x + .008 * q, y, z) if hit[0] is not None else (q * .267, y, z))
            for k in range(14):
                for j in range(5):
                    fs.append((6 * k + j, 6 * k + j + 1, 6 * (k + 1) + j + 1, 6 * (k + 1) + j))
            mesh("Stripe %+d" % q, vs, fs, M("cream"), out_from=(0, 0, .6))

    # arms; the racket hand is the character's right (-X)
    arms, sleeves, hand_at = {}, [], {}
    r1, r2 = L(.103, .135, s) * chunk_arm, L(.080, .102, s) * chunk_arm
    for q in (-1, 1):
        sh = V((q * L(.235, .274, s), 0, 1.000))
        end = V((q * L(.458, .496, s), -.106 if q < 0 else -.016, .694 if q < 0 else .672))
        arm = limb("Arm %+d" % q, sh, end, r1, r2, M("skin"))
        hand = V((end.x, end.y - .018, end.z - .019))
        mit = ball("Mitten hand %+d" % q, hand, (L(.094, .116, s) * chunk_arm, L(.087, .103, s) * chunk_arm, L(.095, .111, s) * chunk_arm), M("skin"))
        arms[q] = (arm, mit)
        hand_at[q] = (sh, end, hand)
        if tee:
            sleeves.append(limb("Sleeve %+d" % q, sh.lerp(end, -.02), sh.lerp(end, .38), r1 * 1.13, r1 * 1.06, M("shirt")))
        else:
            # cream piping along the tank top's armhole, front and back
            tree = Surf([jersey]).tree
            for face, y0 in (("front", -3.0), ("back", 3.0)):
                pts = []
                for px, pz in ((.15, 1.076), (.185, 1.03), (.225, .97), (.275, .915), (.315, .885)):
                    hit = tree.ray_cast(V((q * px, y0, pz)), V((0, -y0, 0)).normalized())[0]
                    pts.append(hit + V((0, .003 if y0 > 0 else -.003, 0)))
                tube("Trim armhole %s %+d" % (face, q), pts, .015, M("cream"), n=6, sub=3)
        if q < 0 and c.get("wristband"):
            limb("Wristband", sh.lerp(end, .76), sh.lerp(end, 1.0), r2 * 1.09, r2 * 1.08, M(c["wristband"]))

    before = set(bpy.data.objects)
    c["head"](B)
    # The concept sheets draw the heads bigger than the body measurements give: grow the
    # head (and ears) about the neck, so it stays seated on the collar.
    hk = c.get("head_scale", HEAD_SCALE)
    for o in set(bpy.data.objects) - before:
        if o.type == "MESH" and not o.name.startswith("Tail"):
            for v in o.data.vertices:
                v.co = NECK + (v.co - NECK) * hk
            o.data.update()
    if B.ears:
        B.ears = tuple(NECK + (V(B.ears) - NECK) * hk)

    # stockier characters stand lower: everything above the shins comes down
    def D(z):
        return z - drop * max(0.0, min(1.0, (z - .182) / .30))

    for o in bpy.data.objects:
        if o.type == "MESH":
            for v in o.data.vertices:
                v.co.z = D(v.co.z)
            o.data.update()

    for q in (-1, 1):
        weld(list(arms[q]), "Arm and hand %+d" % q, .013, 420)
        if q in feet:
            weld(list(feet[q]), "Leg and paw %+d" % q, .012, 460)
    if tee:
        weld([jersey] + sleeves, "Jersey one piece", .012, 1250)

    body_parts = [o for o in bpy.data.objects if o.type == "MESH"]
    grip = V(hand_at[-1][2])
    grip.z = D(grip.z)
    pivot = group("Racket_Grip_Pivot", racket(grip, material("Tangerine racket", "FA8414"), material("Racket cream", "FFEDC6")), grip)
    root = group(c["name"].replace(" ", "_") + "_Root", body_parts + [pivot], (0, 0, 0))

    def P(v):
        return [round(v[0], 4), round(v[1], 4), round(D(v[2]), 4)]

    shR, endR, handR = hand_at[-1]
    shL, endL, _ = hand_at[1]
    ex, ey, ez = B.ears
    tail = B.tail or (0, .14, .6)
    foot_z = .15 + .02 * s
    cfg = {
        "id": cid, "name": c["name"], "source": "sources/generated/%s.glb" % cid,
        "joints": {
            "root": [0, 0, 0], "hips": P((0, 0, .62)), "spine": P((0, 0, .74)), "head": P((0, 0, 1.09)),
            "upper_arm.R": P(shR), "forearm.R": P(shR.lerp(endR, .5)), "racket": P(handR),
            "upper_arm.L": P(shL), "forearm.L": P(shL.lerp(endL, .5)),
            "thigh.R": P((-L(.152, .171, s), .005, .493)), "foot.R": [round(-L(.203, .232, s), 4), -.016, foot_z],
            "thigh.L": P((L(.152, .171, s), .005, .493)), "foot.L": [round(L(.203, .232, s), 4), -.016, foot_z],
            "tail": P(tail), "hair": P(NECK + (V((0, .3, 1.3)) - NECK) * hk),
            "ear.R": P((-ex, ey, ez)), "ear.L": P((ex, ey, ez)),
        },
        "hands": {"R": P(endR), "L": P(endL)},
        "torso_rings": [[round(D(r[0]), 4), round(r[3], 4), round(r[4], 4)] for r in rings],
        "parts": [
            ["^Arm", "arm"],
            ["^Wristband", "rigid", "forearm.R"],
            ["^Jersey", "jersey"] if tee else ["^Jersey", "rigid", "spine"],
            ["^Neck|^Collar|^Placket|^Trim", "rigid", "spine"],
            ["^Shorts|^Stripe", "shorts"],
            ["^Leg", "leg"],
            ["^Shoe|^Sole|^Cuff", "side", "foot"],
            ["^Ear", "side", "ear"],
            ["^Tail", "rigid", "tail"],
            ["^Head", "rigid", "head"],
        ],
    }
    return root, cfg


def export(root, path):
    bpy.ops.object.select_all(action="DESELECT")
    for o in bpy.data.objects:
        o.select_set(True)
    bpy.context.view_layer.objects.active = root
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", use_selection=True)


def shots(cid, out_dir):
    """Front, three-quarter and back studio pictures, framed like the concept sheets."""
    S = bpy.context.scene
    top = max((o.matrix_world @ v.co).z for o in bpy.data.objects if o.type == "MESH" for v in o.data.vertices)
    bpy.ops.mesh.primitive_plane_add(size=200, location=(0, 0, 0))
    bpy.context.object.data.materials.append(material("Backdrop", "9DBBE6"))
    for name, p, w, size in (("key", (-3, -4, 6), 460, 4), ("fill", (3, -4, 3), 175, 3), ("rim", (1, 3, 5), 375, 3)):
        d = bpy.data.lights.new(name, "AREA")
        d.energy, d.shape, d.size = w, "DISK", size
        o = bpy.data.objects.new(name, d)
        S.collection.objects.link(o)
        o.location = p
        o.rotation_euler = (V((0, 0, .9)) - o.location).to_track_quat("-Z", "Y").to_euler()
    S.world = bpy.data.worlds.new("w")
    S.world.use_nodes = True
    S.world.node_tree.nodes["Background"].inputs[0].default_value = (.20, .26, .35, 1)
    S.world.node_tree.nodes["Background"].inputs[1].default_value = .39
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
    S.collection.objects.link(cam)
    S.camera = cam
    cam.data.type = "ORTHO"
    cam.data.ortho_scale = max(2.3, top + .4)
    size = [int(x) for x in (opt("--size") or "480x480").split("x")]
    S.render.engine = "CYCLES"
    S.cycles.device = "CPU"
    S.cycles.samples = 24
    S.cycles.use_denoising = True
    S.render.resolution_x, S.render.resolution_y = size
    S.view_settings.view_transform = "AgX"
    S.view_settings.look = "AgX - Medium High Contrast"
    os.makedirs(out_dir, exist_ok=True)
    views = (opt("--views") or "front,threeq,back").split(",")
    for i, (name, ang) in enumerate((("front", 0), ("threeq", -38), ("back", 180))):
        if name not in views:
            continue
        a = ang * pi / 180
        target = V((-.05, 0, top * .5))
        cam.location = target + V((6 * sin(a), -6 * cos(a), 1.5))
        cam.rotation_euler = (target - cam.location).to_track_quat("-Z", "Y").to_euler()
        S.render.filepath = os.path.join(out_dir, "%s_%d_%s.png" % (cid, i, name))
        bpy.ops.render.render(write_still=True)


def opt(name, default=None):
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    return args[args.index(name) + 1] if name in args else default


def main():
    only = opt("--only")
    out = os.path.join(HERE, "sources", "generated")
    os.makedirs(out, exist_ok=True)
    for cid, c in ROSTER.items():
        if only and cid not in only.split(","):
            continue
        root, cfg = build(cid, c)
        export(root, os.path.join(out, cid + ".glb"))
        with open(os.path.join(HERE, "chars", cid + ".json"), "w") as f:
            f.write(json.dumps(cfg, indent=2) + "\n")
        tris = sum(len(p.vertices) - 2 for o in bpy.data.objects if o.type == "MESH" for p in o.data.polygons)
        print("MODEL %s: %d parts, %d triangles" % (cid, sum(1 for o in bpy.data.objects if o.type == "MESH"), tris))
        if opt("--shots"):
            shots(cid, opt("--shots"))


main()
