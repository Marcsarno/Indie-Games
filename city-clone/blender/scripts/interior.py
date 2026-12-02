"""Round 61 (phase 2): walk-in shop interiors for the robberies. One small room per shop type, seen from the game camera (which looks north and down),
so the south wall is cut low and the north wall carries the signs. Blender +X = east, +Y = north (the back of the shop), +Z = up; the door is in the
middle of the south wall at (0, 0). Every model comes with a JSON of walk blockers and named spots, in the same x / y metres.
Run: blender -b --python scripts/interior.py  -> viewer/interior_<key>.glb + .json"""
import bpy, os, sys, math, json, random
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "viewer")

def room(b, W, D, H, wall, trim, floor_a, floor_b, door=1.3, back=None, step=1.0):
    """Tiled floor, three full walls, a low south wall with a door gap, a dark skirt outside so nothing shows past the edges."""
    hx = W / 2; nx = int(W / step); ny = int(D / step)
    for i in range(nx):
        for j in range(ny):
            b.box(floor_a if (i + j) % 2 == 0 else floor_b, -hx + i * step, -hx + (i + 1) * step, j * step, (j + 1) * step, -.05, 0)
    b.box(back or wall, -hx - .25, hx + .25, D, D + .25, 0, H); b.box(trim, -hx - .25, hx + .25, D - .02, D, 0, .12)          # north wall
    for s in (-1, 1):
        x0, x1 = (hx, hx + .25) if s > 0 else (-hx - .25, -hx)
        b.prism(wall, (x0, x1, 0, D), (x0, x1, D * .45, D), 1.1, H); b.box(wall, x0, x1, 0, D, 0, 1.1)                           # side walls step down toward the camera
        b.box(trim, x0 if s > 0 else x1 - .02, x0 + .02 if s > 0 else x1, 0, D, 0, .12)
    for (x0, x1) in ((-hx - .25, -door), (door, hx + .25)):                                                                     # south wall: knee-high, glass above is implied
        b.box(wall, x0, x1, -.25, 0, 0, .75); b.box(trim, x0, x1, -.27, .02, .75, .82)
    for x in (-door, door): b.box(trim, x - .08, x + .08, -.27, .02, 0, 2.3)                                                    # door posts
    b.box(M("in_void", "#08080b"), -hx - 40, hx + 40, -40, D + 40, -.3, -.06)

def table(b, top, leg, seat, x, y, n=4):
    b.cyl(leg, (x, y, .36), .06, .72, "z", 8); b.cyl(leg, (x, y, .02), .28, .04, "z", 10); b.box(top, x - .55, x + .55, y - .55, y + .55, .72, .78)
    for k in range(n):
        a = math.pi / 4 + k * math.pi / 2; sx, sy = x + math.cos(a) * 1.0, y + math.sin(a) * 1.0
        b.cyl(leg, (sx, sy, .22), .05, .44, "z", 8); b.cyl(seat, (sx, sy, .47), .2, .08, "z", 10)

def booth(b, seat, top, leg, x, y, side):
    """A booth against a side wall: two benches facing each other across a table. side = -1 west wall, +1 east wall."""
    x0, x1 = (x, x + 1.5) if side < 0 else (x - 1.5, x)
    for yy in (y - 1.05, y + .6):
        b.box(seat, x0, x1, yy, yy + .45, 0, .46); b.box(seat, x0, x1, yy + (0 if yy < y else .33), yy + (.12 if yy < y else .45), .46, 1.1)
    b.box(top, x0, x1, y - .42, y + .42, .7, .76); b.box(leg, (x0 + x1) / 2 - .05, (x0 + x1) / 2 + .05, y - .05, y + .05, 0, .7)

def register(b, body, dark, screen, x, y, z=1.06):
    b.box(body, x - .26, x + .26, y - .22, y + .22, z, z + .14); b.box(dark, x - .2, x + .2, y - .2, y + .12, z + .14, z + .2)             # drawer + keys
    b.prism(dark, (x - .2, x + .2, y + .1, y + .2), (x - .2, x + .2, y + .2, y + .26), z + .14, z + .52); b.box(screen, x - .17, x + .17, y + .26, y + .27, z + .22, z + .48)   # the screen faces the clerk
    b.box(screen, x - .12, x + .12, y - .225, y - .22, z + .03, z + .11)                                                                # price display faces the customer

def mcd():
    b = Builder("interior_mcd"); W, D, H = 16, 12, 3.2; hx = W / 2
    wall, trim, red, yel = M("in_wall", "#efe6d2"), M("in_trim", "#6b3a22"), M("in_red", "#c8201c"), M("in_yel", "#f6c21c")
    fa, fb, kfl = M("in_tile_a", "#e9e2d2"), M("in_tile_b", "#b9412e"), M("in_ktile", "#9aa0a6")
    steel, dsteel, dark, wood, white = M("in_steel", "#c5cace", rough=.45), M("in_dsteel", "#7f868c", rough=.5), M("in_dark", "#23262b"), M("in_wood", "#a9743f"), M("in_white", "#f4f2ec")
    room(b, W, D, H, wall, trim, fa, fb, back=M("in_back", "#d9d2c2"))
    b.box(kfl, -hx, hx, 8.9, D, -.01, .012)                                                                                     # kitchen floor behind the counter
    b.box(red, -hx, hx, D - .03, D, 2.2, H); b.box(yel, -hx, hx, D - .04, D, 2.12, 2.2)                                           # red band with a yellow line round the top
    for s in (-1, 1): x0 = hx - .03 if s > 0 else -hx; b.box(red, x0, x0 + .03, 5.4, D, 2.2, H)
    # counter (customers south of it, staff north), a swing gate at the east end
    CX0, CX1, CY0, CY1 = -6.4, 3.6, 8.0, 8.9
    b.box(red, CX0, CX1, CY0, CY0 + .08, 0, 1.0); b.box(white, CX0, CX1, CY0 + .08, CY1, 0, 1.0); b.box(steel, CX0 - .05, CX1 + .05, CY0 - .08, CY1 + .05, 1.0, 1.06)
    for x in range(-6, 4, 2): b.box(yel, x - .02, x + .02, CY0 - .005, CY0, .1, .9)
    b.box(white, -hx, CX0, CY0, CY1, 0, 1.0); b.box(steel, -hx, CX0, CY0 - .08, CY1 + .05, 1.0, 1.06)                               # the counter runs on to the west wall
    b.box(dsteel, CX1 + .05, CX1 + 1.5, CY0 + .35, CY0 + .43, .25, .95)                                                           # swing gate
    b.box(white, 5.1, hx, CY0, CY1, 0, 1.0); b.box(steel, 5.1, hx, CY0 - .08, CY1 + .05, 1.0, 1.06)
    scr = M("in_screen", "#3fd0ff", emit=1.2)
    for x in (-3.0, 1.0): register(b, M("in_reg", "#2b2f36"), dark, scr, x, 8.42)
    # menu boards over the counter, lit, facing south
    mb = M("in_menu", "#1b1b1f"); mlit = M("in_menu_lit", "#fff3d0", emit=1.6)
    b.box(dsteel, CX0, CX1 + 1.5, 8.86, 8.94, 2.95, 3.02)
    for k in range(4):
        x0 = CX0 + .2 + k * 2.6; b.box(mb, x0, x0 + 2.4, 8.9, 9.0, 2.05, 2.95); b.box(mlit, x0 + .08, x0 + 2.32, 8.89, 8.9, 2.12, 2.88)
        for r in range(3):
            z = 2.68 - r * .26
            b.box(M("in_food_a", "#c9762a", emit=1.2), x0 + .18, x0 + .52, 8.885, 8.89, z - .08, z + .1); b.box(M("in_food_b", "#3f8a3a", emit=1.2), x0 + .18, x0 + .52, 8.884, 8.885, z - .02, z + .02)
            b.box(dark, x0 + .64, x0 + 1.5, 8.885, 8.89, z - .02, z + .04); b.box(M("in_price", "#c8201c", emit=1.2), x0 + 1.8, x0 + 2.18, 8.885, 8.89, z - .04, z + .06)
    # the golden M on the back wall, built from boxes
    gm = M("in_arch", "#f6c21c", emit=.9); mx, mz = 6.3, 2.05
    for (dx0, dx1, top) in ((-.62, -.44, .78), (-.09, .09, .5), (.44, .62, .78)): b.box(gm, mx + dx0, mx + dx1, D - .08, D - .03, mz, mz + top)
    for s in (-1, 1):
        for k in range(4):
            u = k / 4; x0 = mx + s * (.44 - u * .35); z0 = mz + .78 + (.14 if k in (1, 2) else .06) - (.28 * max(0, u - .5))
            b.box(gm, min(x0, x0 - s * .14), max(x0, x0 - s * .14), D - .08, D - .03, z0 - .12, z0 + .04)
    b.box(red, mx - .9, mx + .9, D - .05, D - .03, mz - .2, mz + 1.15)
    # kitchen line along the back wall: fryers with baskets, a griddle with a hood, shelves, a drinks tower, a door to the back
    for k, x in enumerate((-7.2, -6.0, -4.8)):
        b.box(steel, x - .5, x + .5, 11.0, 11.9, 0, .95); b.box(dark, x - .38, x + .38, 11.1, 11.75, .95, .97); b.box(M("in_oil", "#d7a13a"), x - .34, x + .34, 11.14, 11.7, .955, .975)
        b.box(dsteel, x - .3, x + .3, 11.2, 11.6, .97, 1.12); b.box(dark, x - .03, x + .03, 10.85, 11.2, 1.08, 1.12)
    b.box(steel, -3.9, -.9, 11.0, 11.9, 0, .92); b.box(dark, -3.8, -1.0, 11.05, 11.85, .92, .95)
    for k in range(4): b.cyl(M("in_patty", "#5b3320"), (-3.4 + k * .65, 11.45, .96), .13, .03, "z", 8)
    b.prism(dsteel, (-7.8, -.8, 10.9, 12.0), (-7.4, -1.2, 11.2, 12.0), 2.25, 2.9)                                                # extractor hood
    b.box(steel, -.5, 2.6, 11.35, 11.95, 0, .95)
    for z in (1.5, 2.0): b.box(dsteel, -.5, 2.6, 11.55, 11.95, z, z + .04)
    for k in range(7): b.box(M("in_box_" + "ab"[k % 2], ("#d9b77a", "#c8201c")[k % 2]), -.4 + k * .42, -.08 + k * .42, 11.6, 11.9, 1.54, 1.82)
    for k in range(5): b.box(white, -.3 + k * .55, .1 + k * .55, 11.6, 11.9, 2.04, 2.3)
    b.box(dark, 3.0, 4.0, 11.94, 12.0, 0, 2.1); b.box(dsteel, 3.08, 3.92, 11.92, 11.94, .06, 2.04); b.box(steel, 3.75, 3.85, 11.88, 11.92, 1.0, 1.1)   # back door
    # the pass: a steel shelf between kitchen and counter with wrapped burgers and fry boxes
    b.box(steel, -5.8, 2.6, 9.9, 10.5, .86, .9)
    for x in (-5.7, -1.6, 2.5): b.box(dsteel, x - .04, x + .04, 9.95, 10.45, 0, .86)
    b.box(dsteel, -5.8, 2.6, 10.15, 10.25, 1.3, 1.34)
    for x in (-5.7, 2.5): b.box(dsteel, x - .03, x + .03, 10.15, 10.25, .9, 1.3)
    for k in range(9): b.box(M("in_wrap_" + "ab"[k % 2], ("#f6c21c", "#f4f2ec")[k % 2]), -5.4 + k * .9, -5.1 + k * .9, 10.0, 10.3, .9, 1.0)
    for k in range(4): b.box(red, -4.9 + k * 1.9, -4.72 + k * 1.9, 10.3, 10.42, .9, 1.08); b.box(yel, -4.88 + k * 1.9, -4.74 + k * 1.9, 10.32, 10.4, 1.08, 1.16)
    # counter clutter: tray stack, card readers, a bag, cups
    b.box(M("in_tray", "#6b3a22"), -5.6, -5.0, 8.2, 8.65, 1.06, 1.18)
    for x in (-3.0, 1.0): b.box(dark, x + .45, x + .57, 8.08, 8.24, 1.06, 1.16)
    b.box(M("in_paper", "#b98a52"), -1.3, -1.05, 8.3, 8.5, 1.06, 1.4)
    # drinks station on the east wall, customer side; bins by the door; a wet floor sign
    b.box(white, 6.9, 7.98, 4.9, 7.6, 0, 1.0); b.box(steel, 6.85, 8.0, 4.85, 7.65, 1.0, 1.05); b.box(dark, 7.3, 7.95, 5.2, 6.6, 1.05, 1.9)
    for k in range(5): b.box(M("in_soda_" + str(k), ("#c8201c", "#2f64ad", "#3f8a3a", "#e98a1c", "#5b3320")[k], emit=.5), 7.28, 7.3, 5.28 + k * .26, 5.48 + k * .26, 1.5, 1.82)
    for k in range(3): b.cyl(white, (7.25, 6.85 + k * .22, 1.14), .07, .18, "z", 8)
    for x in (-7.3, 7.3): b.box(wood, x - .4, x + .4, .25, 1.05, 0, 1.15); b.box(dark, x - .28, x + .28, .2, .25, .75, .98); b.box(M("in_tray", "#6b3a22"), x - .36, x + .36, .3, 1.0, 1.15, 1.2)
    ws = M("in_wet", "#f2d21c"); b.prism(ws, (-2.2, -1.8, 5.9, 6.3), (-2.03, -1.97, 6.07, 6.13), 0, .62)
    # seating: booths on both side walls, four tables in the middle, the aisle from the door to the counter stays clear
    seat, top = M("in_seat", "#b3301f"), M("in_top", "#e7ddc8")
    for y in (2.2, 5.0): booth(b, seat, top, dsteel, -hx, y, -1)
    booth(b, seat, top, dsteel, hx, 2.6, 1)
    for (x, y) in ((-4.0, 2.2), (-4.0, 5.2), (3.6, 2.4), (3.6, 5.3)): table(b, top, dsteel, M("in_stool", "#f6c21c"), x, y)
    # the exit mat inside the door (no hanging lamps: from the game camera they read as flags lying on the floor)
    b.box(M("in_mat", "#2f6b3a"), -1.2, 1.2, .1, 1.1, 0, .015)
    o = b.build(vc=True)
    blocks = [[-8, 3.6, 7.9, 8.95], [5.1, 8, 7.9, 8.95], [3.6, 5.1, 8.3, 8.5],                       # counter (+ the gate: staff only)
              [6.85, 8, 4.85, 7.65], [-7.7, -6.9, .25, 1.05], [6.9, 7.7, .25, 1.05],
              [-8, -6.5, 1.15, 3.25], [-8, -6.5, 3.95, 6.05], [6.5, 8, 1.55, 3.65],
              [-4.55, -3.45, 1.65, 2.75], [-4.55, -3.45, 4.65, 5.75], [3.05, 4.15, 1.85, 2.95], [3.05, 4.15, 4.75, 5.85]]
    spots = dict(size=[W, D], door=[0, .6], inside=[0, 1.6, 0], clerk=[1.0, 9.45, 180], clerk2=[-3.0, 9.45, 180], bag=[1.0, 8.3], register=[1.0, 8.45], look=dict(jacket="#c8201c", kit=["char_cap", "char_apron", "char_logo"]), staff=[],
                 customers=[[-.3, 6.7, 0], [-5.4, 5.0, 90], [5.6, 6.2, 60], [-2.6, 2.3, 200]], hide=[[-5.6, 6.8], [5.9, 3.9], [-2.4, 3.6], [2.0, 6.6]], cam=dict(pitch=52, dist=17))
    return o, dict(blocks=blocks, **spots)

PROD = ["#c8201c", "#2f64ad", "#3f8a3a", "#e98a1c", "#f2d21c", "#8a3a8a", "#f4f2ec", "#1c9ad6", "#d9668a", "#5b3320", "#2aa198", "#f08a5d"]
def gondola(b, base, x, y0, y1, seed=1, w=.8, h=1.5):
    """A double-sided shop shelf running north-south at x, stocked with coloured boxes."""
    r = random.Random(seed); b.box(base, x - w / 2, x + w / 2, y0, y1, 0, .12); b.box(base, x - .03, x + .03, y0, y1, .12, h); b.box(base, x - w / 2, x + w / 2, y0, y1, h, h + .04)
    for z in (.5, .86, 1.2): b.box(base, x - w / 2, x + w / 2, y0, y1, z - .03, z)
    for z in (.12, .5, .86, 1.2):
        for sd in (-1, 1):
            y = y0 + .08
            while y < y1 - .3:
                l = r.uniform(.3, .6); hh = r.uniform(.2, .3) if z < 1.2 else r.uniform(.16, .26); c = M("in_prod_" + str(r.randrange(len(PROD))), PROD[r.randrange(len(PROD))])
                xa, xb = (x - w / 2 + .02, x - .05) if sd < 0 else (x + .05, x + w / 2 - .02); b.box(c, xa, xb, y, y + l - .04, z, z + hh); y += l

def cooler(b, x0, x1, y0, y1, axis, n, seed=3, h=2.2):
    """A wall of glass-door drink coolers. axis 'x': runs east-west against the north wall, doors face south; 'y': runs north-south against the east wall, doors face west."""
    r = random.Random(seed); fr = M("in_cool_frame", "#3a4046"); back = M("in_cool_back", "#dff3ff", emit=.9); b.box(fr, x0, x1, y0, y1, 0, h); L = (x1 - x0) if axis == "x" else (y1 - y0)
    for k in range(n):
        a0 = (x0 if axis == "x" else y0) + k * L / n + .06; a1 = a0 + L / n - .12
        if axis == "x": b.box(back, a0, a1, y0 - .02, y0, .25, h - .15)
        else: b.box(back, x0 - .02, x0, a0, a1, .25, h - .15)
        for row in range(5):
            z = .3 + row * .36; c = M("in_can_" + str(r.randrange(len(PROD))), PROD[r.randrange(len(PROD))], emit=.35)
            if axis == "x": b.box(c, a0 + .06, a1 - .06, y0 - .04, y0 - .02, z, z + .24)
            else: b.box(c, x0 - .04, x0 - .02, a0 + .06, a1 - .06, z, z + .24)
        if axis == "x": b.box(fr, a1 - .02, a1 + .1, y0 - .06, y0, .2, h - .1)
        else: b.box(fr, x0 - .06, x0, a1 - .02, a1 + .1, .2, h - .1)

def till(b, body, dark, screen, x, y, z=1.0):
    b.box(body, x - .22, x + .22, y - .26, y + .26, z, z + .14); b.box(dark, x - .2, x + .2, y - .2, y + .2, z + .14, z + .2); b.box(dark, x - .05, x + .05, y - .05, y + .05, z + .2, z + .42); b.box(screen, x - .18, x + .18, y - .16, y + .16, z + .42, z + .46)

def cvs():
    b = Builder("interior_cvs"); W, D, H = 18, 13, 3.2; hx = W / 2
    wall, trim, red, white, grey, dark = M("in_wall", "#f1efe9"), M("in_trim", "#8a8f96"), M("in_red", "#c21f2b"), M("in_white", "#f6f5f1"), M("in_grey", "#b9bec4"), M("in_dark", "#23262b")
    room(b, W, D, H, wall, trim, M("in_tile_a", "#ecebe6"), M("in_tile_b", "#dcdad3"), back=M("in_back", "#e9e7e1"))
    b.box(red, -hx, hx, D - .03, D, 2.35, H)                                                                                     # red band + the sign on the back wall
    b.box(M("in_sign_cvs", "#ffffff", tex="sign_cc_cvs", fit=True, emit=.5), -2.6, 2.6, D - .08, D - .03, 2.4, 3.15)
    for s in (-1, 1): x0 = hx - .03 if s > 0 else -hx; b.box(red, x0, x0 + .03, 5.9, D, 2.35, H)
    for x in (-1.5, 1.5): b.box(red, x - .06, x + .06, 0, D - 2.6, -.008, .012)                                                    # red guide lines down the centre aisle
    # pharmacy at the back: counter, shelves of small white boxes, a green cross
    b.box(white, -4.6, 4.6, 10.5, 11.2, 0, 1.05); b.box(red, -4.6, 4.6, 10.47, 10.5, .7, .82); b.box(grey, -4.7, 4.7, 10.42, 11.25, 1.05, 1.1)
    for x in (-4.6, 4.45): b.box(white, x, x + .15, 11.2, D, 0, 1.6)
    for z in (.5, .95, 1.4, 1.85): b.box(grey, -4.3, 4.3, D - .5, D - .03, z - .03, z)
    r = random.Random(7)
    for z in (.5, .95, 1.4, 1.85):
        x = -4.2
        while x < 4.0: l = r.uniform(.18, .34); b.box(M("in_med_" + str(r.randrange(3)), ("#f6f5f1", "#dfe8f2", "#f2e6d0")[r.randrange(3)]), x, x + l - .03, D - .45, D - .1, z, z + r.uniform(.16, .3)); x += l
    gc = M("in_cross", "#2fbf5a", emit=1.4); b.box(gc, -6.4, -5.2, D - .08, D - .03, 1.75, 2.1); b.box(gc, -5.975, -5.625, D - .08, D - .03, 1.33, 2.52)
    till(b, M("in_reg", "#2b2f36"), dark, M("in_screen", "#3fd0ff", emit=1.2), 2.2, 10.85, 1.1)
    # front checkout on the west side: a long counter, two tills, the cigarette wall behind
    CX0, CX1, CY0, CY1 = -6.9, -6.0, 1.7, 6.3
    b.box(white, CX0, CX1, CY0, CY1, 0, .95); b.box(red, CX1 - .03, CX1, CY0, CY1, .25, .7); b.box(grey, CX0 - .05, CX1 + .05, CY0 - .05, CY1 + .05, .95, 1.0)
    for y in (3.2, 5.0): till(b, M("in_reg", "#2b2f36"), dark, M("in_screen", "#3fd0ff", emit=1.2), -6.45, y)
    b.box(grey, CX0, CX1, CY0 - .45, CY0, 0, .9); b.box(grey, CX0, CX1, CY1, CY1 + .45, 0, .9)
    b.box(dark, -hx, -hx + .35, 1.6, 6.4, 1.1, 2.5)
    for z in (1.2, 1.55, 1.9, 2.25):
        y = 1.7
        while y < 6.2: l = r.uniform(.14, .24); b.box(M("in_cig_" + str(r.randrange(5)), ("#c21f2b", "#f6f5f1", "#2f64ad", "#f2d21c", "#3f8a3a")[r.randrange(5)]), -hx + .35, -hx + .45, y, y + l - .03, z, z + .22); y += l
    for k in range(3): b.box(M("in_candy_" + str(k), PROD[k * 3 + 1]), CX1, CX1 + .3, 1.9 + k * .5, 2.3 + k * .5, 0, .7)             # impulse racks on the customer side
    # four aisles of shelves, drink coolers down the east wall, a photo kiosk and an ATM by the door
    sh = M("in_shelf", "#d2d5d9")
    for k, x in enumerate((-3.9, -1.95, 1.95, 3.9)): gondola(b, sh, x, 2.7, 9.2, seed=11 + k)
    cooler(b, hx - .75, hx, 2.0, 10.0, "y", 8, seed=5)
    b.box(dark, 5.9, 6.7, .2, .8, 0, 1.25); b.box(M("in_kiosk", "#ffd23f", emit=.7), 5.95, 6.65, .19, .2, .75, 1.2); b.box(red, 5.9, 6.7, .2, .8, 1.25, 1.6)
    b.box(grey, -3.6, -2.9, .2, .85, 0, 1.5); b.box(M("in_atm", "#3fd0ff", emit=1.0), -3.5, -3.0, .19, .2, .95, 1.35)
    b.box(M("in_mat", "#2f6b3a"), -1.2, 1.2, .1, 1.1, 0, .015)
    o = b.build(vc=True)
    blocks = [[-9, CX1, 1.2, 1.75], [-9, CX1, 6.25, 6.8], [CX0, CX1, 1.7, 6.3], [-4.7, 4.7, 10.4, 11.25], [-4.7, -4.4, 11.2, 13], [4.4, 4.7, 11.2, 13], [hx - .8, hx, 2, 10], [5.9, 6.7, .2, .8], [-3.6, -2.9, .2, .85], [CX1, CX1 + .3, 1.9, 3.4]] + \
             [[x - .42, x + .42, 2.7, 9.2] for x in (-3.9, -1.95, 1.95, 3.9)]
    spots = dict(size=[W, D], door=[0, .6], inside=[0, 1.6, 0], clerk=[-7.7, 3.2, 270], bag=[-6.45, 4.1], register=[-6.45, 3.2], look=dict(jacket="#c21f2b", kit=["char_logo"]),
                 customers=[[2.9, 6.2, 0], [-2.9, 4.6, 180], [.4, 8.6, 0], [5.9, 4.4, 270]], staff=[[.2, 12.0, 180, dict(jacket="#f4f4f2", kit=["char_hair2"])]], cam=dict(pitch=52, dist=18))
    return o, dict(blocks=blocks, **spots)

def seven():
    b = Builder("interior_seven"); W, D, H = 13, 10, 3.1; hx = W / 2
    wall, trim, green, orange, red, white, grey, dark = M("in_wall", "#f2f0ea"), M("in_trim", "#0a8a5e"), M("in_green", "#0a8a5e"), M("in_orange", "#f47b20"), M("in_red", "#e2231a"), M("in_white", "#f6f5f1"), M("in_grey", "#b9bec4"), M("in_dark", "#23262b")
    room(b, W, D, H, wall, trim, M("in_tile_a", "#e6e4dd"), M("in_tile_b", "#d2cfc7"), back=M("in_back", "#e9e7e1"))
    for (m_, z0, z1) in ((orange, 2.74, 2.9), (green, 2.56, 2.74), (red, 2.4, 2.56)):                                              # the three stripes round the walls
        b.box(m_, -hx, hx, D - .03, D, z0, z1)
        for s in (-1, 1): x0 = hx - .03 if s > 0 else -hx; b.box(m_, x0, x0 + .03, 4.6, D, z0, z1)
    b.box(M("in_sign_711", "#ffffff", tex="sign_cc_7eleven", fit=True, emit=.5), 3.6, 6.2, D - .08, D - .03, 1.5, 2.3)
    # counter on the east side, the till, lottery tickets, the cigarette wall behind the clerk
    CX0, CX1, CY0, CY1 = 3.9, 4.8, 1.6, 5.6
    b.box(white, CX0, CX1, CY0, CY1, 0, .95); b.box(green, CX0, CX0 + .03, CY0, CY1, .2, .45); b.box(orange, CX0, CX0 + .03, CY0, CY1, .45, .6); b.box(grey, CX0 - .05, CX1 + .05, CY0 - .05, CY1 + .05, .95, 1.0)
    till(b, M("in_reg", "#2b2f36"), dark, M("in_screen", "#3fd0ff", emit=1.2), 4.35, 3.0)
    b.box(grey, CX0, CX1, CY0 - .4, CY0, 0, .9); b.box(grey, CX0, CX1, CY1, CY1 + .4, 0, .9)
    r = random.Random(9)
    for k in range(6): b.box(M("in_lotto_" + str(k), PROD[(k * 5) % len(PROD)], emit=.4), 4.05, 4.3, 4.3 + k * .2, 4.47 + k * .2, 1.0, 1.02 + .02 * (k % 2))
    b.box(dark, hx - .35, hx, 1.6, 5.6, 1.05, 2.3)
    for z in (1.15, 1.5, 1.85):
        y = 1.7
        while y < 5.4: l = r.uniform(.14, .24); b.box(M("in_cig_" + str(r.randrange(5)), ("#c21f2b", "#f6f5f1", "#2f64ad", "#f2d21c", "#3f8a3a")[r.randrange(5)]), hx - .45, hx - .35, y, y + l - .03, z, z + .24); y += l
    for k in range(3): b.box(M("in_dog_" + str(k), "#a9552a"), 4.1, 4.6, 1.75 + k * .12, 1.83 + k * .12, 1.06, 1.12); 
    b.box(grey, 4.0, 4.7, 1.68, 2.2, 1.0, 1.06)                                                                                  # hot-dog roller on the end of the counter
    # coolers across the back wall, slush machines + coffee on the west wall
    cooler(b, -hx, 3.2, D - .75, D, "x", 8, seed=4)
    b.box(white, -hx, -hx + .9, 2.4, 8.2, 0, .95); b.box(grey, -hx, -hx + .95, 2.35, 8.25, .95, 1.0)
    for k, c in enumerate(("#e2231a", "#2f64ad", "#3fbf5a")):
        y = 3.0 + k * .9; b.box(dark, -hx + .1, -hx + .8, y - .32, y + .32, 1.0, 1.35); b.cyl(M("in_slush_" + str(k), c, emit=.6), (-hx + .45, y, 1.6), .26, .5, "z", 10); b.box(dark, -hx + .2, -hx + .7, y - .26, y + .26, 1.85, 1.95)
    for k in range(3): y = 6.2 + k * .6; b.box(dark, -hx + .15, -hx + .7, y - .2, y + .2, 1.0, 1.5); b.cyl(M("in_pot", "#5b3320"), (-hx + .8, y, 1.12), .1, .24, "z", 8)
    for k in range(6): b.cyl(white, (-hx + .6, 2.6 + (k % 3) * .14, 1.08 + (k // 3) * .16), .06, .16, "z", 8)
    sh = M("in_shelf", "#d2d5d9")
    for k, x in enumerate((-3.5, -1.3, 1.3)): gondola(b, sh, x, 3.2, 7.9, seed=21 + k, h=1.4)
    b.box(grey, -5.9, -5.2, .2, .85, 0, 1.5); b.box(M("in_atm", "#3fd0ff", emit=1.0), -5.8, -5.3, .19, .2, .95, 1.35); b.box(green, -5.9, -5.2, .2, .85, 1.5, 1.7)
    b.box(white, 1.9, 3.3, .25, 1.0, 0, .85); b.box(M("in_ice", "#bfe9ff", emit=.5), 1.95, 3.25, .3, .95, .85, .87)                    # ice-cream chest by the door
    b.box(M("in_mat", "#2f6b3a"), -1.2, 1.2, .1, 1.1, 0, .015)
    o = b.build(vc=True)
    blocks = [[CX0, 6.5, 1.15, 1.65], [CX0, 6.5, 5.55, 6.05], [CX0, CX1, 1.6, 5.6], [-hx, 3.2, D - .8, D], [-hx, -hx + .95, 2.35, 8.25], [-5.9, -5.2, .2, .85], [1.9, 3.3, .25, 1.0]] + [[x - .42, x + .42, 3.2, 7.9] for x in (-3.5, -1.3, 1.3)]
    spots = dict(size=[W, D], door=[0, .6], inside=[0, 1.6, 0], clerk=[5.6, 3.0, 90], bag=[4.35, 3.9], register=[4.35, 3.0], look=dict(jacket="#0a6b4e", kit=["char_cap", "char_logo"], cap="#0a6b4e"),
                 customers=[[-2.4, 5.6, 0], [0, 8.4, 0]], staff=[], cam=dict(pitch=52, dist=15))
    return o, dict(blocks=blocks, **spots)

if __name__ == "__main__":
    for key, fn in (("mcd", mcd), ("cvs", cvs), ("seven", seven)):
        bpy.ops.wm.read_factory_settings(use_empty=True)
        o, info = fn()
        bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, f"interior_{key}.glb"), export_format="GLB", export_yup=True, export_extras=True, export_apply=True)
        json.dump(info, open(os.path.join(OUT, f"interior_{key}.json"), "w"))
        print("interior", key, "written", len(o.data.polygons), "faces")
