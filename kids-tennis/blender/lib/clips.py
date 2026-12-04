"""Animation clips, written once and baked for every character.

A pose is a small table of numbers in the character's own terms, not bone angles:
which way each arm segment points, where each foot stands, how far the hips drop, how
the torso turns. `solve` turns that into bone rotations for one particular character
(legs by two-bone IK, so feet stay planted whatever the leg length). The same pose
table therefore works on a girl, a bear and a puffin.

Directions and offsets are (right, forward, up) as the character sees them.
Angles are (turn_right, lean_forward, lean_right) in degrees.

Pose keys:
  root      offset of the whole body, metres at Mina's size
  root_turn (turn_right,)
  drop      (metres the hips sink,) knees bend to keep the feet where they are
  hips, spine   angles relative to the parent
  head      angles relative to the root, so the head can stay on the ball while the body coils
  uaR faR uaL faL   direction of upper arm and forearm, in the torso's frame
  rk, rkn   direction of the racket (grip to head) and of its string face, relative to the root
  ftR ftL   offset of each ankle from where it stands at rest
  frR frL   (turn_right, toes_down) of each foot
"""
import math

from mathutils import Matrix, Quaternion, Vector

from . import rig

FPS = 30
MINA_HEAD_Z = 1.09
MINA_LEG = 0.343


def V(p):
    return Vector((-p[0], -p[1], p[2]))


def E(a):
    return (Matrix.Rotation(math.radians(-a[0]), 3, "Z") @ Matrix.Rotation(math.radians(a[1]), 3, "X")
            @ Matrix.Rotation(math.radians(-a[2]), 3, "Y"))


def _arc(a, b):
    return a.normalized().rotation_difference(b.normalized()).to_matrix()


def _frame(d, n):
    x = d.normalized()
    z = n - x * n.dot(x)
    if z.length < 1e-4:
        z = x.orthogonal()
    z.normalize()
    y = z.cross(x)
    return Matrix((x, y, z)).transposed()


class Geo:
    """What `solve` needs to know about one character."""

    def __init__(self, cfg, info):
        self.J = {k: Vector(v) for k, v in rig.full_joints(cfg["joints"]).items()}
        self.hands = {s: Vector(cfg["hands"][s]) for s in ("R", "L")}
        self.k = self.J["head"].z / MINA_HEAD_Z
        self.kl = (self.J["thigh.R"].z - self.J["foot.R"].z) / MINA_LEG
        self.racket_centre = info["racket_centre"]
        self.racket_rest = _frame(self.racket_centre - self.J["racket"], Vector((0, -1, 0)))


def solve(g, P):
    """Returns ({bone: 3x3 rotation relative to its parent}, root position, racket centre)."""
    J = g.J
    out = {}
    R_root = E((P["root_turn"][0], 0, 0))
    p_root = V(P["root"]) * g.k + Vector((0, 0, -P["drop"][0] * g.kl))
    out["root"] = R_root
    out["hips"] = E(P["hips"])
    R_hips = R_root @ out["hips"]
    p_hips = p_root + R_root @ J["hips"]
    out["spine"] = E(P["spine"])
    R_spine = R_hips @ out["spine"]
    p_spine = p_hips + R_hips @ (J["spine"] - J["hips"])
    out["head"] = R_spine.inverted() @ R_root @ E(P["head"])

    racket_centre = None
    for s in ("R", "L"):
        ua0 = J["forearm." + s] - J["upper_arm." + s]
        fa0 = g.hands[s] - J["forearm." + s]
        l_ua = _arc(ua0, V(P["ua" + s]))
        l_fa = _arc(fa0, l_ua.inverted() @ V(P["fa" + s]))
        out["upper_arm." + s] = l_ua
        out["forearm." + s] = l_fa
        if s == "R":
            R_fa = R_spine @ l_ua @ l_fa
            R_rk = R_root @ _frame(V(P["rk"]), V(P["rkn"])) @ g.racket_rest.inverted()
            out["racket"] = R_fa.inverted() @ R_rk
            p_sh = p_spine + R_spine @ (J["upper_arm.R"] - J["spine"])
            p_el = p_sh + R_spine @ l_ua @ ua0
            p_grip = p_el + R_fa @ (J["racket"] - J["forearm.R"])
            racket_centre = p_grip + R_rk @ (g.racket_centre - J["racket"])

    for s in ("R", "L"):
        H = p_hips + R_hips @ (J["thigh." + s] - J["hips"])
        t0 = J["shin." + s] - J["thigh." + s]
        s0 = J["foot." + s] - J["shin." + s]
        l1, l2 = t0.length, s0.length
        A = J["foot." + s] + V(P["ft" + s]) * g.k
        fr = P["fr" + s]
        R_foot = R_root @ E((fr[0], fr[1], 0))
        d = A - H
        dist = min(d.length, (l1 + l2) * 0.9995)
        n = d.normalized()
        a = (l1 * l1 - l2 * l2 + dist * dist) / (2.0 * dist)
        h = math.sqrt(max(0.0, l1 * l1 - a * a))
        pole = R_foot @ Vector((0, -1, 0)) + Vector((0, 0, 0.25))
        pole = pole - n * pole.dot(n)
        pole.normalize()
        K = H + n * a + pole * h
        A2 = H + n * dist
        l_th = _arc(t0, R_hips.inverted() @ (K - H))
        R_th = R_hips @ l_th
        l_sh = _arc(s0, R_th.inverted() @ (A2 - K))
        out["thigh." + s] = l_th
        out["shin." + s] = l_sh
        out["foot." + s] = (R_th @ l_sh).inverted() @ R_foot
    return out, p_root, racket_centre


# ---------------------------------------------------------------- pose tables

def P(base, **over):
    out = dict(base)
    for k, v in over.items():
        out[k] = tuple(v) if isinstance(v, (tuple, list)) else (v,)
    return out


READY = dict(
    root=(0, 0, 0), root_turn=(0,), drop=(0.06,),
    hips=(0, 8, 0), spine=(0, 14, 0), head=(0, 2, 0),
    uaR=(0.35, 0.45, -0.8), faR=(-0.3, 0.9, -0.15),
    uaL=(-0.35, 0.45, -0.8), faL=(0.3, 0.88, 0.0),
    rk=(-0.45, 0.62, 0.62), rkn=(0.8, 0.5, 0.1),
    ftR=(0.07, 0, 0), ftL=(-0.07, 0, 0), frR=(8, 0), frL=(-8, 0),
)

# Standing, racket held up in front and ready, its head above the hands.
IDLE = dict(
    root=(0, 0, 0), root_turn=(0,), drop=(0.0,),
    hips=(0, 0, 0), spine=(0, 3, 0), head=(0, 0, 0),
    uaR=(0.3, 0.2, -0.93), faR=(-0.2, 0.85, 0.25),
    uaL=(-0.4, 0.05, -0.9), faL=(-0.3, 0.25, -0.92),
    rk=(-0.12, 0.3, 0.95), rkn=(0.95, -0.2, 0.1),
    ftR=(0.02, 0, 0), ftL=(-0.02, 0, 0), frR=(6, 0), frL=(-6, 0),
)

TROPHY = P(
    IDLE, drop=0.05, root=(0.02, -0.02, 0), hips=(15, 0, 0), spine=(22, -8, 0), head=(8, -22, 0),
    uaL=(-0.8, 0.05, 0.6), faL=(-0.7, 0.05, 0.72),
    uaR=(0.9, -0.3, 0.25), faR=(0.25, -0.2, 0.95),
    rk=(-0.3, -0.5, 0.8), rkn=(0.7, 0.5, 0.4),
    ftR=(0.06, -0.05, 0), ftL=(-0.04, 0.05, 0), frR=(30, 0), frL=(10, 0),
)


def _idle(t):
    w = 2.0 * math.pi * t / 2.0
    s = math.sin(w)
    return P(IDLE, root=(0.008 * math.sin(w * 0.5 + 0.5), 0, 0.004 * s), spine=(0, 3 + 1.4 * s, 0),
             hips=(0, 0, 1.2 * math.sin(w * 0.5 + 0.5)), head=(4 * math.sin(w * 0.5 + 1.0), -1.0 * s, 0),
             faR=(0.2, 0.6, -0.75 + 0.03 * s), faL=(-0.3, 0.25 + 0.03 * s, -0.92))


def _ready(t):
    w = 2.0 * math.pi * t / 0.8
    b = math.sin(2 * w)
    sway = math.sin(w)
    return P(READY, drop=0.06 + 0.018 * b, root=(0.02 * sway, 0, 0), hips=(0, 8, 1.5 * sway),
             spine=(0, 14 + 1.5 * b, -1.0 * sway),
             rk=(-0.45 + 0.04 * sway, 0.62, 0.62), faL=(0.3, 0.88, 0.02 * b), faR=(-0.3, 0.9, -0.15 + 0.02 * b))


def _mix(a, b, k):
    return tuple(a[i] + (b[i] - a[i]) * k for i in range(len(a)))


def _stride(t, period, stride, lift, lean, pump, bounce, drop, sway=0.02):
    """One running cycle. The feet swing `stride` forward and back and lift `lift` on the
    way forward; the arms pump with the elbows bent, against the legs; the body bounces
    `bounce` twice a cycle (both feet leave the ground between steps), lowest as a foot
    lands, and sways `sway` towards the foot it stands on; the torso leans `lean` degrees."""
    w = 2.0 * math.pi * t / period
    s, c = math.sin(w), math.cos(w)
    sR, sL = -s, s
    up = bounce * (0.5 + 0.5 * math.cos(2 * w))

    def arm(side, sw):
        # Upper arm swings forward and back; the forearm stays at a right angle to it,
        # so the fist comes up in front and drops by the hip behind.
        u = Vector((0.0, pump * sw, -1.0)).normalized()
        f = (-side * 0.18, -u.z, u.y)
        return (side * 0.28, u.y, u.z), f

    uaR, faR = arm(1, sR)
    uaL, faL = arm(-1, sL)
    return P(
        READY, drop=drop, root=(sway * s, 0, up),
        hips=(10 * s, 6 + lean * 0.3, -5 * s), spine=(-16 * s, lean * 0.8, 7 * s), head=(0, lean * 0.3, -3 * s),
        ftR=(0.03, stride * s, up + lift * max(0.0, c)), ftL=(-0.03, -stride * s, up + lift * max(0.0, -c)),
        frR=(4, 30 * max(0.0, c) - 12 * max(0.0, s)), frL=(-4, 30 * max(0.0, -c) - 12 * max(0.0, -s)),
        uaR=uaR, faR=faR, uaL=uaL, faL=faL,
        # The racket stays up, tipping forward and back with the pumping arm, and leans
        # out to the side, so it never covers the face.
        rk=(0.6, 0.25 + 0.3 * sR * pump, 0.75), rkn=(1, -0.2, 0.1),
    )


def _run(t):
    return _stride(t, 0.4, stride=0.19, lift=0.18, lean=14, pump=0.6, bounce=0.05, drop=0.06)


def _sprint(t):
    """The dash after a swipe: longer strides, a deeper lean, big arm pumps."""
    return _stride(t, 10 / FPS, stride=0.25, lift=0.24, lean=34, pump=0.9, bounce=0.06, drop=0.08, sway=0.03)


def _shuffle(t):
    """Side steps to the right, facing the net, low and ready: the right foot steps out,
    the left one closes in after it, with a little bounce. The game plays it backwards
    for steps to the left. The feet are planted on the ground while the body moves past
    them (the game moves the character `L` per cycle)."""
    period = 9 / FPS
    k = (t / period) % 1.0
    L = 0.26

    def ease(a):
        return a * a * (3.0 - 2.0 * a)

    if k < 0.5:
        a = k / 0.5
        r, l = 0.07 + L * ease(a), -0.07
        lr, ll = 0.075 * math.sin(math.pi * a), 0.0
    else:
        a = (k - 0.5) / 0.5
        r, l = 0.07 + L, -0.07 + L * ease(a)
        lr, ll = 0.0, 0.055 * math.sin(math.pi * a)
    move = L * k
    up = 0.02 * abs(math.sin(2.0 * math.pi * k))
    w = 2.0 * math.pi * k
    return P(READY, drop=0.1, root=(0.0, 0.0, up),
             hips=(0, 10, 2.5 * math.sin(w)), spine=(0, 16, -2.0 * math.sin(w)), head=(0, 2, 0),
             ftR=(r - move, 0.0, lr), ftL=(l - move, 0.0, ll), frR=(12, 0), frL=(-12, 0),
             rk=(-0.45 + 0.03 * math.sin(w), 0.62, 0.62))


def _win(t):
    w = 2.0 * math.pi * t / 1.0
    a = math.sin(w - math.pi / 2)
    up, down = max(0.0, a), max(0.0, -a)
    jump = 0.22 * up
    wave = 0.14 * math.sin(2 * w)
    m = 0.5 + 0.5 * a

    def mix(lo, hi):
        return tuple(lo[i] + (hi[i] - lo[i]) * m for i in range(3))

    return P(
        IDLE, drop=0.07 * down, root=(0, 0, jump),
        hips=(0, 4 * down, 0), spine=(0, 8 * down - 8 * up, 0), head=(10 * math.sin(w), -6 - 8 * up, 0),
        ftR=(0.05 + 0.05 * up, 0, jump + 0.06 * up), ftL=(-0.05 - 0.05 * up, 0, jump + 0.06 * up),
        frR=(10, 25 * up), frL=(-10, 25 * up),
        uaR=mix((0.75, 0.3, 0.05), (0.5 + wave, 0.15, 0.85)), faR=mix((0.45, 0.4, 0.8), (0.4 + wave, 0.1, 0.92)),
        uaL=mix((-0.75, 0.3, 0.05), (-0.5 + wave, 0.15, 0.85)), faL=mix((-0.45, 0.4, 0.8), (-0.4 + wave, 0.1, 0.92)),
        rk=(0.25 + wave, 0.0, 0.95), rkn=(0, 1, 0),
    )


def _cheer(t):
    """"Yes!": the free fist pumps down twice a second, its knee coming up with it, the
    racket held high in the other hand."""
    w = 2.0 * math.pi * t / 1.0
    p = (0.5 - 0.5 * math.cos(2 * w)) ** 0.7
    return P(
        IDLE, drop=0.03 + 0.04 * p, hips=(-10 * p, 4 * p, 0), spine=(-14 * p, 4 + 10 * p, 0),
        head=(-6 * p, -6 + 6 * p, 0),
        uaL=_mix((-0.35, 0.55, 0.35), (-0.25, -0.35, -0.85), p),
        faL=_mix((-0.05, 0.2, 0.98), (0.0, 0.45, 0.9), p),
        uaR=(0.75, 0.15, 0.55), faR=(0.45, 0.2, 0.88), rk=(0.35, 0.05, 0.95), rkn=(0, 1, 0),
        ftL=(-0.03, 0.06 * p, 0.12 * p), frL=(-6, 25 * p), ftR=(0.05, 0, 0), frR=(8, 0),
    )


def _lose(t):
    """Head down and shaking "no, no", arms hanging, the racket dragging; then a scuff of
    the foot."""
    w = 2.0 * math.pi * t / 2.0
    s = math.sin(w)
    shake = math.sin(4 * w) * max(0.0, s)
    kick = max(0.0, -s)
    return P(
        IDLE, drop=0.03, root=(0.006 * s, 0, 0), hips=(0, 6, 0), spine=(0, 24 + 3 * s, 0),
        head=(32 * shake, 28, 0),
        uaR=(0.18, 0.05, -0.98), faR=(0.1, 0.15, -0.98), rk=(0.15, 0.35, -0.92), rkn=(1, 0, 0),
        uaL=(-0.18, 0.05, -0.98), faL=(-0.1, 0.15, -0.98),
        ftR=(0.03, 0.09 * kick, 0.03 * kick), frR=(6, 20 * kick),
    )


def _shrug(t):
    """"Aww!": the arms open out with the palms up and the head tips to one side, then
    they flop back down."""
    w = 2.0 * math.pi * t / 1.6
    a = (0.5 - 0.5 * math.cos(w)) ** 0.8
    return P(
        IDLE, drop=0.02, hips=(0, 2, 0), spine=(0, 8 - 12 * a, 0), head=(4 * math.sin(3 * w) * a, 6 - 10 * a, 22 * a),
        uaR=_mix((0.22, 0.1, -0.97), (0.85, 0.15, -0.5), a), faR=_mix((0.12, 0.3, -0.95), (0.55, 0.82, 0.12), a),
        uaL=_mix((-0.22, 0.1, -0.97), (-0.85, 0.15, -0.5), a), faL=_mix((-0.12, 0.3, -0.95), (-0.55, 0.82, 0.12), a),
        rk=_mix((0.15, 0.4, -0.9), (0.75, 0.55, -0.35), a), rkn=(0, 0, 1),
    )


FOREHAND = [
    (0, READY),
    (5, P(READY, drop=0.07, root=(0.03, -0.02, 0), hips=(30, 6, 0), spine=(45, 10, 0), head=(25, 0, 0),
          uaR=(0.8, -0.1, -0.55), faR=(0.75, -0.45, 0.35), rk=(0.3, -0.6, 0.75), rkn=(0.9, 0.3, -0.1),
          uaL=(-0.2, 0.75, -0.5), faL=(-0.1, 0.95, -0.05),
          ftR=(0.09, -0.06, 0), ftL=(-0.05, 0.06, 0), frR=(40, 0), frL=(10, 0))),
    (7, P(READY, drop=0.075, root=(0.02, 0.0, 0), hips=(15, 6, 0), spine=(25, 12, 0), head=(15, 2, 0),
          uaR=(0.85, 0.05, -0.6), faR=(0.85, -0.1, -0.5), rk=(0.55, -0.55, -0.6), rkn=(0.3, 0.6, -0.7),
          uaL=(-0.4, 0.6, -0.6), faL=(-0.3, 0.8, -0.2),
          ftR=(0.09, -0.06, 0), ftL=(-0.05, 0.07, 0), frR=(35, 0), frL=(5, 0))),
    (9, P(READY, drop=0.05, root=(0, 0.05, 0), hips=(-8, 6, 0), spine=(-12, 10, 0), head=(5, 2, 0),
          uaR=(0.6, 0.6, -0.5), faR=(0.55, 0.8, -0.2), rk=(0.9, 0.3, 0.3), rkn=(-0.15, 1, 0.15),
          uaL=(-0.55, 0.3, -0.75), faL=(-0.5, 0.5, -0.3),
          ftR=(0.09, -0.06, 0.0), ftL=(-0.05, 0.08, 0), frR=(20, 12), frL=(0, 0))),
    (12, P(READY, drop=0.04, root=(-0.02, 0.07, 0), hips=(-25, 4, 0), spine=(-40, 6, 0), head=(-5, 0, 0),
           uaR=(0.1, 0.9, 0.05), faR=(-0.5, 0.65, 0.55), rk=(-0.4, 0.6, 0.7), rkn=(-0.8, -0.4, -0.1),
           uaL=(-0.5, 0.2, -0.8), faL=(-0.35, 0.55, 0.0),
           ftR=(0.08, -0.05, 0.01), ftL=(-0.05, 0.08, 0), frR=(5, 25), frL=(-5, 0))),
    (16, P(READY, drop=0.04, root=(-0.02, 0.07, 0), hips=(-28, 2, 0), spine=(-50, 4, 0), head=(-8, 0, 0),
           uaR=(-0.25, 0.85, 0.2), faR=(-0.75, 0.25, 0.6), rk=(-0.6, -0.5, 0.6), rkn=(-0.6, -0.6, -0.4),
           uaL=(-0.5, 0.2, -0.8), faL=(-0.3, 0.6, 0.3),
           ftR=(0.08, -0.04, 0.0), ftL=(-0.05, 0.08, 0), frR=(0, 20), frL=(-5, 0))),
    (27, READY),
]

BACKHAND = [
    (0, READY),
    (5, P(READY, drop=0.07, root=(-0.03, -0.02, 0), hips=(-30, 6, 0), spine=(-50, 10, 0), head=(-25, 0, 0),
          uaR=(0.15, 0.8, -0.6), faR=(-0.75, 0.45, -0.3), rk=(-0.4, -0.6, 0.7), rkn=(-0.9, 0.3, -0.1),
          uaL=(-0.5, 0.35, -0.8), faL=(-0.3, 0.7, -0.2),
          ftR=(0.05, 0.06, 0), ftL=(-0.09, -0.06, 0), frR=(-10, 0), frL=(-40, 0))),
    (7, P(READY, drop=0.075, root=(-0.02, 0, 0), hips=(-15, 6, 0), spine=(-30, 12, 0), head=(-15, 2, 0),
          uaR=(0.2, 0.75, -0.65), faR=(-0.6, 0.6, -0.5), rk=(-0.55, -0.55, -0.55), rkn=(-0.3, 0.6, -0.7),
          uaL=(-0.5, 0.45, -0.75), faL=(-0.3, 0.8, -0.4),
          ftR=(0.05, 0.07, 0), ftL=(-0.09, -0.06, 0), frR=(-5, 0), frL=(-35, 0))),
    (9, P(READY, drop=0.05, root=(-0.02, 0.05, 0), hips=(-10, 6, 0), spine=(-14, 10, 0), head=(-8, 2, 0),
          uaR=(-0.05, 0.85, -0.5), faR=(-0.55, 0.8, -0.25), rk=(-0.92, 0.25, 0.3), rkn=(0.15, 1, 0.15),
          uaL=(-0.6, 0.55, -0.55), faL=(-0.45, 0.85, -0.25),
          ftR=(0.05, 0.08, 0), ftL=(-0.09, -0.06, 0), frR=(0, 0), frL=(-20, 12))),
    (12, P(READY, drop=0.04, root=(0.02, 0.07, 0), hips=(22, 4, 0), spine=(38, 6, 0), head=(5, 0, 0),
           uaR=(0.6, 0.75, 0.0), faR=(0.6, 0.45, 0.6), rk=(0.35, 0.55, 0.75), rkn=(0.8, -0.4, -0.1),
           uaL=(-0.2, 0.9, -0.1), faL=(0.35, 0.8, 0.45),
           ftR=(0.05, 0.08, 0), ftL=(-0.08, -0.05, 0.01), frR=(5, 0), frL=(-5, 25))),
    (16, P(READY, drop=0.04, root=(0.02, 0.07, 0), hips=(25, 2, 0), spine=(48, 4, 0), head=(8, 0, 0),
           uaR=(0.7, 0.55, 0.25), faR=(0.5, 0.1, 0.85), rk=(0.55, -0.5, 0.65), rkn=(0.6, -0.6, -0.4),
           uaL=(-0.1, 0.9, 0.05), faL=(0.5, 0.65, 0.55),
           ftR=(0.05, 0.08, 0), ftL=(-0.08, -0.04, 0), frR=(5, 0), frL=(0, 20))),
    (27, READY),
]

def _height(keys, k):
    """The same swing met lower (k < 0, knees bent, racket head down) or higher (k > 0,
    on the toes, arm up). The first and last poses stay the ready pose."""
    out = [keys[0]]
    for f, pose in keys[1:-1]:
        q = dict(pose)
        if k < 0:
            q["drop"] = (pose["drop"][0] + 0.09,)
            q["spine"] = (pose["spine"][0], pose["spine"][1] + 10, pose["spine"][2])
            q["hips"] = (pose["hips"][0], pose["hips"][1] + 5, pose["hips"][2])
            q["ftR"] = (pose["ftR"][0] + 0.03, pose["ftR"][1], pose["ftR"][2])
            q["ftL"] = (pose["ftL"][0] - 0.03, pose["ftL"][1], pose["ftL"][2])
        else:
            q["drop"] = (max(0.0, pose["drop"][0] - 0.05),)
            q["root"] = (pose["root"][0], pose["root"][1], pose["root"][2] + 0.035)
            q["spine"] = (pose["spine"][0], pose["spine"][1] - 8, pose["spine"][2])
            q["frR"] = (pose["frR"][0], pose["frR"][1] + 14)
            q["frL"] = (pose["frL"][0], pose["frL"][1] + 14)
        for key, dz in (("uaR", 0.32), ("faR", 0.5), ("rk", 0.75)):
            v = pose[key]
            q[key] = (v[0], v[1], v[2] + dz * k)
        out.append((f, q))
    out.append(keys[-1])
    return out


SERVE_TOSS = [
    (0, IDLE),
    (5, P(IDLE, drop=0.05, hips=(20, 4, 0), spine=(15, 6, 0), head=(5, 0, 0),
          uaL=(-0.25, 0.7, -0.6), faL=(-0.2, 0.95, -0.1),
          uaR=(0.6, -0.1, -0.8), faR=(0.7, -0.3, -0.6), rk=(0.5, -0.5, -0.6), rkn=(0.7, 0.7, 0),
          ftR=(0.05, -0.04, 0), ftL=(-0.03, 0.04, 0), frR=(25, 0), frL=(8, 0))),
    (10, P(IDLE, drop=0.0, root=(0.01, -0.01, 0), hips=(15, 0, 0), spine=(20, -4, 0), head=(8, -18, 0),
           uaL=(-0.75, 0.3, 0.5), faL=(-0.65, 0.25, 0.7),
           uaR=(0.9, -0.25, -0.1), faR=(0.7, -0.3, 0.6), rk=(0.2, -0.5, 0.85), rkn=(0.8, 0.5, 0),
           ftR=(0.06, -0.05, 0), ftL=(-0.04, 0.05, 0), frR=(30, 0), frL=(10, 0))),
    (15, TROPHY),
]

SERVE_HIT = [
    (0, TROPHY),
    (2, P(TROPHY, drop=0.075, uaR=(0.8, -0.2, 0.55), faR=(0.1, -0.4, 0.9), rk=(0.1, -0.5, -0.85),
          rkn=(0.9, 0.3, 0), uaL=(-0.3, 0.6, 0.3), faL=(-0.1, 0.8, -0.2), spine=(25, -4, 0))),
    (5, P(TROPHY, drop=0.0, root=(0, 0.06, 0.07), hips=(-5, 0, 0), spine=(-15, 4, 0), head=(0, -12, 0),
          uaR=(0.3, 0.3, 0.9), faR=(0.2, 0.35, 0.92), rk=(0.05, 0.3, 0.95), rkn=(0, 1, -0.25),
          uaL=(-0.4, 0.4, -0.6), faL=(0.2, 0.7, -0.3),
          ftR=(0.05, -0.02, 0.09), ftL=(-0.04, 0.05, 0.08), frR=(10, 30), frL=(0, 25))),
    (8, P(READY, drop=0.06, root=(0, 0.1, 0), hips=(-20, 8, 0), spine=(-40, 22, 0), head=(0, 8, 0),
          uaR=(0.0, 0.85, -0.45), faR=(-0.5, 0.6, -0.65), rk=(-0.6, 0.25, -0.75), rkn=(0.5, 0.8, -0.2),
          uaL=(-0.4, 0.3, -0.7), faL=(0.1, 0.6, -0.4),
          ftR=(0.06, 0.1, 0), ftL=(-0.05, 0.08, 0), frR=(0, 0), frL=(-5, 0))),
    (12, P(READY, drop=0.06, root=(0, 0.1, 0), hips=(-22, 8, 0), spine=(-45, 24, 0), head=(0, 6, 0),
           uaR=(-0.2, 0.7, -0.7), faR=(-0.6, 0.3, -0.75), rk=(-0.7, -0.2, -0.7), rkn=(0.5, -0.8, 0),
           uaL=(-0.4, 0.3, -0.7), faL=(0.1, 0.6, -0.4),
           ftR=(0.06, 0.1, 0), ftL=(-0.05, 0.08, 0), frR=(0, 0), frL=(-5, 0))),
    (22, READY),
]


def _keyed(keys):
    """Catmull-Rom through the key poses, so a swing keeps its speed through contact."""
    times = [k[0] / FPS for k in keys]
    poses = [k[1] for k in keys]

    def at(t):
        i = 0
        while i < len(times) - 2 and t > times[i + 1]:
            i += 1
        t0, t1 = times[i], times[i + 1]
        u = min(1.0, max(0.0, (t - t0) / (t1 - t0)))
        pa, pb = poses[i], poses[i + 1]
        pp = poses[i - 1] if i > 0 else pa
        pn = poses[i + 2] if i + 2 < len(poses) else pb
        tp = times[i - 1] if i > 0 else t0 - (t1 - t0)
        tn = times[i + 2] if i + 2 < len(poses) else t1 + (t1 - t0)
        out = {}
        h00 = 2 * u ** 3 - 3 * u ** 2 + 1
        h10 = u ** 3 - 2 * u ** 2 + u
        h01 = -2 * u ** 3 + 3 * u ** 2
        h11 = u ** 3 - u ** 2
        for key in pa:
            vals = []
            for a, b, p, n in zip(pa[key], pb[key], pp[key], pn[key]):
                ma = (b - p) / (t1 - tp) if i > 0 else 0.0
                mb = (n - a) / (tn - t0) if i + 2 < len(poses) else 0.0
                vals.append(h00 * a + h10 * (t1 - t0) * ma + h01 * b + h11 * (t1 - t0) * mb)
            out[key] = tuple(vals)
        return out

    return at


# name -> (frames, pose function of time, frame where the racket meets the ball or -1)
CLIPS = {
    "idle-loop": (60, _idle, -1),
    "ready-loop": (24, _ready, -1),
    "run-loop": (12, _run, -1),
    "sprint-loop": (10, _sprint, -1),
    "shuffle-loop": (9, _shuffle, -1),
    "forehand": (27, _keyed(FOREHAND), 9),
    "backhand": (27, _keyed(BACKHAND), 9),
    "forehand-low": (27, _keyed(_height(FOREHAND, -1)), 9),
    "backhand-low": (27, _keyed(_height(BACKHAND, -1)), 9),
    "forehand-high": (27, _keyed(_height(FOREHAND, 1)), 9),
    "backhand-high": (27, _keyed(_height(BACKHAND, 1)), 9),
    "serve-toss": (15, _keyed(SERVE_TOSS), -1),
    "serve-hit": (22, _keyed(SERVE_HIT), 5),
    "win-loop": (30, _win, -1),
    "lose-loop": (60, _lose, -1),
    "cheer-loop": (30, _cheer, -1),
    "shrug-loop": (48, _shrug, -1),
}


def pose_at(name, frame):
    return CLIPS[name][1](frame / FPS)


def apply_pose(arm, g, pose):
    """Puts the armature in one pose (for previews). Returns the racket centre."""
    rots, p_root, centre = solve(g, pose)
    B = arm.data.bones["root"].matrix_local.to_3x3()
    Bi = B.inverted()
    for pb in arm.pose.bones:
        pb.rotation_mode = "QUATERNION"
        if pb.name in rots:
            pb.rotation_quaternion = (Bi @ rots[pb.name] @ B).to_quaternion()
    arm.pose.bones["root"].location = Bi @ p_root
    return centre


def bake(arm, g):
    """Writes every clip as an action on its own NLA track. Returns the clip table."""
    import bpy

    B = arm.data.bones["root"].matrix_local.to_3x3()
    Bi = B.inverted()
    arm.animation_data_create()
    table = {}
    animated = [b for b in rig.BONE_NAMES if b not in rig.NOT_KEYED]
    for pb in arm.pose.bones:
        pb.rotation_mode = "QUATERNION"
    for name, (frames, fn, contact) in CLIPS.items():
        act = bpy.data.actions.new(name)
        quats = {b: [] for b in animated}
        locs = []
        centres = []
        for f in range(frames + 1):
            rots, p_root, centre = solve(g, fn(f / FPS))
            centres.append(centre)
            locs.append(Bi @ p_root)
            for b in animated:
                q = (Bi @ rots[b] @ B).to_quaternion()
                if quats[b] and quats[b][-1].dot(q) < 0.0:
                    q.negate()
                quats[b].append(q)
        for b in animated:
            path = 'pose.bones["%s"].rotation_quaternion' % b
            for i in range(4):
                fc = act.fcurves.new(path, index=i, action_group=b)
                fc.keyframe_points.add(frames + 1)
                for f, q in enumerate(quats[b]):
                    kp = fc.keyframe_points[f]
                    kp.co = (f, q[i])
                    kp.interpolation = "LINEAR"
        for i in range(3):
            fc = act.fcurves.new('pose.bones["root"].location', index=i, action_group="root")
            fc.keyframe_points.add(frames + 1)
            for f, p in enumerate(locs):
                kp = fc.keyframe_points[f]
                kp.co = (f, p[i])
                kp.interpolation = "LINEAR"
        track = arm.animation_data.nla_tracks.new()
        track.name = name
        track.strips.new(name, 0, act)
        entry = {"length": frames / FPS, "loop": name.endswith("-loop")}
        if contact >= 0:
            c = centres[contact]
            entry["contact"] = contact / FPS
            # (right, forward, up) of the racket centre when it meets the ball
            entry["contact_at"] = (round(-c.x, 3), round(-c.y, 3), round(c.z, 3))
        # Godot drops the "-loop" suffix on import and turns looping on instead.
        table[name.replace("-loop", "")] = entry
    return table
