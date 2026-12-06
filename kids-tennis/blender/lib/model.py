"""Modelling helpers for the generated characters (see blender/make_models.py).

The shapes and sizes follow the supplied Mina and Barnaby models
(blender/sources/roster/build_roster_polished.py): lofted jersey and shorts, tapered
limbs, soft welds between arm and hand, a racket under its own grip pivot.

Conventions: the character faces -Y, +X is the character's LEFT, Z is up, metres.
Every mesh is built in world coordinates, so objects keep identity transforms.
"""
from math import acos, cos, exp, pi, sin, sqrt

import bmesh
import bpy
from mathutils import Euler, Matrix, Vector
from mathutils.bvhtree import BVHTree


def material(name, hexcolor, rough=0.67):
    h = hexcolor.lstrip("#")
    srgb = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    lin = [x / 12.92 if x < 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in srgb]
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*lin, 1)
    m.use_nodes = True
    b = m.node_tree.nodes.get("Principled BSDF")
    b.inputs["Base Color"].default_value = (*lin, 1)
    b.inputs["Roughness"].default_value = rough
    return m


def mesh(name, verts, faces, mat, out_from=None):
    """`out_from`: a point the surface faces away from, for open surfaces."""
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(v) for v in verts], [], faces)
    me.update()
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    if out_from is not None:
        c = Vector(out_from)
        if sum((p.center - c).dot(p.normal) * p.area for p in me.polygons) < 0:
            me.flip_normals()
    o = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(o)
    me.materials.append(mat)
    for p in me.polygons:
        p.use_smooth = True
    return o


def _rot(rot):
    if rot is None:
        return Matrix.Identity(3)
    if isinstance(rot, Matrix):
        return rot.to_3x3()
    if hasattr(rot, "to_matrix"):
        return rot.to_matrix()
    return Euler(rot).to_matrix()


def ball(name, p, s, mat, rot=None, seg=16, rings=8, power=2.0, bumps=()):
    """Ellipsoid. `power` above 2 squares it off (a rounded box), `bumps` are
    (direction, height, width in radians) swellings on the surface."""
    p = Vector(p)
    R = _rot(rot)
    bumps = [(Vector(d).normalized(), a, w) for d, a, w in bumps]

    def pt(t, a):
        d = Vector((sin(t) * cos(a), sin(t) * sin(a), cos(t)))
        f = 1.0
        if power != 2.0:
            f = (abs(d.x) ** power + abs(d.y) ** power + abs(d.z) ** power) ** (-1.0 / power)
        for bd, amp, wid in bumps:
            ang = acos(max(-1.0, min(1.0, d.dot(bd))))
            f *= 1.0 + amp * exp(-(ang / wid) ** 2)
        return p + R @ Vector((s[0] * d.x * f, s[1] * d.y * f, s[2] * d.z * f))

    v = [pt(0, 0)]
    for k in range(1, rings):
        for j in range(seg):
            v.append(pt(pi * k / rings, 2 * pi * j / seg))
    v.append(pt(pi, 0))
    f = []
    last = len(v) - 1
    for j in range(seg):
        f.append((0, 1 + j, 1 + (j + 1) % seg))
        b = 1 + (rings - 2) * seg
        f.append((last, b + (j + 1) % seg, b + j))
    for k in range(rings - 2):
        for j in range(seg):
            a, b = 1 + k * seg, 1 + (k + 1) * seg
            f.append((a + j, b + j, b + (j + 1) % seg, a + (j + 1) % seg))
    return mesh(name, v, f, mat)


def loft(name, rings, n, mat):
    """Stack of ellipses. rings: (z, centre x, centre y, half width, half depth)."""
    v, f = [], []
    for z, x, y, rx, ry in rings:
        for j in range(n):
            a = 2 * pi * j / n
            v.append((x + rx * cos(a), y + ry * sin(a), z))
    for k in range(len(rings) - 1):
        for j in range(n):
            f.append((k * n + j, k * n + (j + 1) % n, (k + 1) * n + (j + 1) % n, (k + 1) * n + j))
    f.extend([tuple(range(n - 1, -1, -1)), tuple(range((len(rings) - 1) * n, len(rings) * n))])
    return mesh(name, v, f, mat)


def limb(name, a, b, r1, r2, mat, n=12):
    """Tapered arm or leg with rounded ends."""
    a, b = Vector(a), Vector(b)
    d = b - a
    frame = d.to_track_quat("Z", "Y").to_matrix()
    v, f = [], []
    prof = [(0, r1 * .62), (.13, r1 * .95), (.33, r1), (.68, r2), (.9, r2 * .85), (1, r2 * .50)]
    for w, rr in prof:
        for j in range(n):
            v.append(a + d * w + frame @ Vector((rr * cos(2 * pi * j / n), rr * sin(2 * pi * j / n), 0)))
    for i in range(len(prof) - 1):
        for j in range(n):
            f.append((i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j))
    f.extend([tuple(range(n - 1, -1, -1)), tuple(range((len(prof) - 1) * n, len(prof) * n))])
    return mesh(name, v, f, mat)


def rod(name, a, b, r, mat, r2=None, k=10):
    a, b = Vector(a), Vector(b)
    r2 = r if r2 is None else r2
    frame = (b - a).to_track_quat("Z", "Y").to_matrix()
    v, f = [], []
    for p, rr in ((a, r), (b, r2)):
        for j in range(k):
            v.append(p + frame @ Vector((rr * cos(2 * pi * j / k), rr * sin(2 * pi * j / k), 0)))
    for j in range(k):
        f.append((j, (j + 1) % k, k + (j + 1) % k, k + j))
    f.extend([tuple(range(k - 1, -1, -1)), tuple(range(k, 2 * k))])
    return mesh(name, v, f, mat)


def tube(name, pts, radii, mat, n=10, flat=1.0, sub=4, up=(0, 0, 1)):
    """Smooth swept tube through `pts` with a radius per point and rounded ends.
    `flat` squashes the cross-section sideways (across `up`)."""
    P = [Vector(p) for p in pts]
    if isinstance(radii, (int, float)):
        radii = [radii] * len(P)
    path, rad = [], []
    last = len(P) - 1
    for i in range(last):
        a, b, c, d = [P[max(0, min(last, j))] for j in (i - 1, i, i + 1, i + 2)]
        ra, rb, rc, rd = [radii[max(0, min(last, j))] for j in (i - 1, i, i + 1, i + 2)]
        for j in range(sub):
            t = j / sub
            path.append(.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t
                              + (-a + 3 * b - 3 * c + d) * t * t * t))
            rad.append(max(1e-4, .5 * ((2 * rb) + (-ra + rc) * t + (2 * ra - 5 * rb + 4 * rc - rd) * t * t
                                       + (-ra + 3 * rb - 3 * rc + rd) * t * t * t)))
    path.append(P[-1])
    rad.append(radii[-1])
    t0 = (path[1] - path[0]).normalized()
    t1 = (path[-1] - path[-2]).normalized()
    p0, r0, p1, r1 = path[0], rad[0], path[-1], rad[-1]
    for th in (0.6, 1.15):  # two shrinking rings past each end round it off
        path.insert(0, p0 - t0 * (r0 * sin(th)))
        rad.insert(0, r0 * cos(th))
        path.append(p1 + t1 * (r1 * sin(th)))
        rad.append(r1 * cos(th))
    v, f = [], []
    prev_t = None
    v1 = None
    for i, p in enumerate(path):
        t = (path[min(i + 1, len(path) - 1)] - path[max(i - 1, 0)]).normalized()
        if v1 is None:
            u = Vector(up)
            v1 = u - t * u.dot(t)
            if v1.length < 1e-4:
                v1 = Vector((1, 0, 0)) - t * t.x
            v1.normalize()
        else:
            v1 = (prev_t.rotation_difference(t) @ v1).normalized()
        prev_t = t
        w = t.cross(v1)
        for j in range(n):
            a = 2 * pi * j / n
            v.append(p + rad[i] * (v1 * cos(a) + w * (flat * sin(a))))
    for i in range(len(path) - 1):
        for j in range(n):
            f.append((i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j))
    f.extend([tuple(range(n - 1, -1, -1)), tuple(range((len(path) - 1) * n, len(path) * n))])
    return mesh(name, v, f, mat)


def ring(name, centre, rx, ry, tube_r, mat, rot=None, n=32, m=8, flat=1.0):
    """Torus lying in its own XY plane (turn it with `rot`); `flat` squashes it flat."""
    c = Vector(centre)
    R = _rot(rot)
    v, f = [], []
    for j in range(n):
        a = 2 * pi * j / n
        radial = Vector((cos(a), sin(a), 0))
        for k in range(m):
            b = 2 * pi * k / m
            pt = Vector((rx * cos(a), ry * sin(a), 0)) + radial * (tube_r * cos(b)) + Vector((0, 0, tube_r * flat * sin(b)))
            v.append(c + R @ pt)
    for j in range(n):
        for k in range(m):
            f.append((j * m + k, ((j + 1) % n) * m + k, ((j + 1) % n) * m + (k + 1) % m, j * m + (k + 1) % m))
    return mesh(name, v, f, mat)


def blade(name, a, b, w, th, mat, profile, n=14):
    """Flat rounded shape (an ear) from base `a` to tip `b`, facing forward.
    profile: (position 0..1, width factor)."""
    a, b = Vector(a), Vector(b)
    axis = b - a
    ax = axis.normalized()
    side = ax.cross(Vector((0, 1, 0))).normalized()
    depth = side.cross(ax).normalized()
    v, f = [], []
    for u, k in profile:
        for j in range(n):
            ang = 2 * pi * j / n
            v.append(a + axis * u + side * (w * k * cos(ang)) + depth * (th * (0.45 + 0.55 * k) * sin(ang)))
    for i in range(len(profile) - 1):
        for j in range(n):
            f.append((i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j))
    f.extend([tuple(range(n - 1, -1, -1)), tuple(range((len(profile) - 1) * n, len(profile) * n))])
    return mesh(name, v, f, mat)


def _smooth(x):
    x = max(0.0, min(1.0, x))
    return x * x * (3 - 2 * x)


def shell(name, centre, radii, mat, t0, t1, a0=None, a1=None, cols=48, rows=12,
          outer=1.06, inner=0.97, edge=0.2):
    """A pad of clay lying on an ellipsoid (hair, a cap): from polar angle t0(a) down
    to t1(a) (0 = crown), all the way round or only from azimuth a0 to a1 (0 = the
    character's left, pi/2 = the back). The rim tucks into the head so it reads thick."""
    c = Vector(centre)
    closed = a0 is None
    fn0 = t0 if callable(t0) else (lambda a: t0)
    fn1 = t1 if callable(t1) else (lambda a: t1)
    ncol = cols if closed else cols + 1
    v, f = [], []
    for j in range(ncol):
        a = 2 * pi * j / cols if closed else a0 + (a1 - a0) * j / cols
        ea = 1.0 if closed else min(j, cols - j) / (cols * edge * 0.5)
        ta, tb = fn0(a), fn1(a)
        for k in range(rows + 1):
            u = k / rows
            e = (1 - u) / edge
            if ta > 0.05:
                e = min(e, u / edge)
            m = inner + (outer - inner) * _smooth(min(1.0, e, ea))
            t = max(0.02, ta + (tb - ta) * u)
            v.append(c + Vector((radii[0] * m * sin(t) * cos(a), radii[1] * m * sin(t) * sin(a), radii[2] * m * cos(t))))
    for j in range(ncol - (0 if closed else 1)):
        jn = (j + 1) % ncol
        for k in range(rows):
            f.append((j * (rows + 1) + k, jn * (rows + 1) + k, jn * (rows + 1) + k + 1, j * (rows + 1) + k + 1))
    return mesh(name, v, f, mat, out_from=c)


def weld(parts, name, voxel, target, ratio=None, iterations=7, factor=.82):
    """Fuses parts of one colour into one smooth shell (as the supplied models do),
    then thins it to `target` triangles (or to `ratio` of what the remesh made)."""
    bpy.ops.object.select_all(action="DESELECT")
    for o in parts:
        o.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    if len(parts) > 1:
        bpy.ops.object.join()
    o = bpy.context.object
    o.name = name
    o.data.name = name
    m = o.modifiers.new("remesh", "REMESH")
    m.mode = "VOXEL"
    m.voxel_size = voxel
    m.use_smooth_shade = True
    bpy.ops.object.modifier_apply(modifier=m.name)
    m = o.modifiers.new("smooth", "SMOOTH")
    m.iterations = iterations
    m.factor = factor
    bpy.ops.object.modifier_apply(modifier=m.name)
    m = o.modifiers.new("tri", "TRIANGULATE")
    bpy.ops.object.modifier_apply(modifier=m.name)
    o.data.calc_loop_triangles()
    m = o.modifiers.new("decimate", "DECIMATE")
    m.ratio = ratio if ratio else min(.95, target / len(o.data.loop_triangles))
    bpy.ops.object.modifier_apply(modifier=m.name)
    for p in o.data.polygons:
        p.use_smooth = True
    return o


class Surf:
    """Finds points on the front of some parts, to seat face details on them."""

    def __init__(self, objs):
        verts, polys = [], []
        for o in objs:
            base = len(verts)
            verts.extend(v.co.copy() for v in o.data.vertices)
            polys.extend([base + i for i in p.vertices] for p in o.data.polygons)
        self.tree = BVHTree.FromPolygons(verts, polys)

    def y(self, x, z):
        hit = self.tree.ray_cast(Vector((x, -3.0, z)), Vector((0, 1, 0)))
        if hit[0] is None:
            raise RuntimeError("no surface in front at x=%.3f z=%.3f" % (x, z))
        return hit[0].y

    def at(self, x, z, sink=0.0):
        """Point on the surface, pushed `sink` metres into it."""
        return Vector((x, self.y(x, z) + sink, z))

    def seat(self, x, z, sink=0.0):
        """Point on the surface and the rotation that lays a part flat on it there
        (the part's own -Y ends up pointing out of the surface)."""
        e = 0.012
        dx = (self.y(x + e, z) - self.y(x - e, z)) / (2 * e)
        dz = (self.y(x, z + e) - self.y(x, z - e)) / (2 * e)
        out = Vector((dx, -1.0, dz)).normalized()
        q = Vector((0, -1, 0)).rotation_difference(out)
        return Vector((x, self.y(x, z), z)) - out * sink, q.to_matrix()


def line_on(surf, name, pts, rad, mat, n=6):
    """A thin clay line (smile, brow) lying on a surface. pts: (x, z)."""
    return tube(name, [surf.at(x, z, rad * 0.25) for x, z in pts], rad, mat, n=n, sub=3)


def group(name, objs, at):
    g = bpy.data.objects.new(name, None)
    bpy.context.scene.collection.objects.link(g)
    g.location = at
    bpy.context.view_layer.update()
    for o in objs:
        w = o.matrix_world.copy()
        o.parent = g
        o.matrix_world = w
    return g


def racket(grip, rim_mat, string_mat, ang=-.54):
    """The club racket, as in the supplied models. Returns its parts."""
    grip = Vector(grip)
    rot = Matrix.Rotation(ang, 3, "Y")
    centre = grip + rot @ Vector((0, 0, .473))

    def rp(x, z, y=0):
        return centre + rot @ Vector((x, y, z))

    # the rim is an ellipse in the racket's own XZ plane
    turn = rot @ Matrix.Rotation(pi / 2, 3, "X")
    parts = [ring("Racket orange oval rim", centre, .166, .229, .031, rim_mat, rot=turn, n=26, m=7)]
    for q in (-1, 1):
        parts.append(rod("Racket V throat %+d" % q, rp(q * .068, -.19), rp(q * .014, -.327), .018, rim_mat, k=8))
    parts.append(rod("Racket handle", rp(0, -.30), rp(0, -.547), .036, rim_mat, k=12))
    parts.append(rod("Racket end cap", rp(0, -.533), rp(0, -.554), .044, rim_mat, k=12))
    # thick cream strings in an open grid, as the concept sheets draw them
    for j in range(-3, 4):
        x = j * .039
        h = .221 * sqrt(1 - (x / .157) ** 2)
        parts.append(rod("Racket vertical string %d" % j, rp(x, -h), rp(x, h), .0085, string_mat, k=5))
    for j in range(-4, 5):
        z = j * .044
        h = .157 * sqrt(1 - (z / .228) ** 2)
        parts.append(rod("Racket horizontal string %d" % j, rp(-h, z, -.005), rp(h, z, -.005), .0085, string_mat, k=5))
    return parts
