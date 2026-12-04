"""Turns a static source model (separate named parts, no rig) into one skinned game mesh.

Steps: import the source GLB, apply transforms, give every part skin weights by a named
rule, bake base colour and soft ambient occlusion into vertex colours, join everything
into one mesh with one material and bind it to the shared skeleton.

Conventions (Blender space): the character faces -Y, +X is the character's LEFT, Z is up.
"""
import math
import re

import bmesh
import bpy
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

from . import rig

AO_DIST = 0.34
AO_RAYS = 48
AO_STRENGTH = 1.7
AO_FLOOR = 0.3
# Eye parts in every source model ("Oval eye 1", "Small oval eye -1", "Head eye +1").
EYE_RE = r"(?i)\beye [+-]?\d"


def smooth(a, b, x):
    t = min(1.0, max(0.0, (x - a) / (b - a)))
    return t * t * (3.0 - 2.0 * t)


def _side(x):
    return "L" if x > 0 else "R"


def _arm_weights(J, hands, v, side):
    s = Vector(J["upper_arm." + side])
    d = Vector(hands[side]) - s
    t = (v - s).dot(d) / d.length_squared
    w = smooth(0.36, 0.64, t)
    return {"upper_arm." + side: 1.0 - w, "forearm." + side: w}


def _torso_radius(rings, z):
    """Ellipse half-axes of the torso shell at height z, from the source loft rings."""
    if z <= rings[0][0]:
        return rings[0][1], rings[0][2]
    for a, b in zip(rings, rings[1:]):
        if z <= b[0]:
            k = (z - a[0]) / (b[0] - a[0])
            return a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k
    return rings[-1][1], rings[-1][2]


def _jersey_weights(J, rings, v):
    """The jersey is one shell with the sleeves fused on. Vertices that stick out past
    the torso ellipse belong to the sleeve and follow the upper arm."""
    rx, ry = _torso_radius(rings, v.z)
    out = math.sqrt((v.x / rx) ** 2 + (v.y / ry) ** 2)
    side = _side(v.x)
    s = Vector(J["upper_arm." + side])
    near = 1.0 - smooth(0.2, 0.3, (v - s).length)
    w = smooth(1.02, 1.3, out) * near
    return {"spine": 1.0 - w, "upper_arm." + side: w}


def _shorts_weights(J, v):
    side = _side(v.x)
    zt = J["thigh." + side][2]
    w = (1.0 - smooth(zt - 0.02, zt + 0.12, v.z)) * smooth(0.02, 0.09, abs(v.x))
    return {"hips": 1.0 - w, "thigh." + side: w}


def _leg_weights(J, v, side):
    """Thigh, shin and foot along one leg, blended at the knee and the ankle."""
    zk = J["shin." + side][2]
    za = J["foot." + side][2]
    foot = 1.0 - smooth(za - 0.02, za + 0.05, v.z)
    up = smooth(zk - 0.04, zk + 0.04, v.z)
    return {"thigh." + side: up * (1.0 - foot), "shin." + side: (1.0 - up) * (1.0 - foot),
            "foot." + side: foot}


def _add_knee_loops(obj, J, side):
    """Cuts extra edge rings around the knee so the leg can bend there."""
    zk = J["shin." + side][2]
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    for dz in (-0.05, -0.03, -0.01, 0.01, 0.03, 0.05):
        geom = bm.verts[:] + bm.edges[:] + bm.faces[:]
        bmesh.ops.bisect_plane(bm, geom=geom, dist=0.002, plane_co=(0, 0, zk + dz), plane_no=(0, 0, 1))
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    bm.to_mesh(obj.data)
    bm.free()


GROUP_OF_BONE = {
    "head": "head", "hair": "head", "ear.L": "head", "ear.R": "head",
    "hips": "torso", "spine": "torso", "tail": "torso",
    "upper_arm.L": "armL", "forearm.L": "armL", "upper_arm.R": "armR", "forearm.R": "armR",
    "thigh.L": "legL", "shin.L": "legL", "foot.L": "legL",
    "thigh.R": "legR", "shin.R": "legR", "foot.R": "legR",
    "racket": "racket", "eye.R": "head", "eye.L": "head",
}
# Which motion groups may darken which. Parts that move far apart during play (arms
# against the body) never shade each other, so the baked shading stays true in motion.
OCCLUDERS = {
    "head": ["head", "torso"], "torso": ["torso", "head"],
    "armL": ["armL"], "armR": ["armR"],
    "legL": ["legL", "torso", "ground"], "legR": ["legR", "torso", "ground"],
    "racket": ["racket"],
}


def _hemisphere(n):
    """Fixed cosine-weighted directions around +Z."""
    out = []
    golden = math.pi * (3.0 - math.sqrt(5.0))
    for i in range(n):
        u = (i + 0.5) / n
        r = math.sqrt(u)
        a = i * golden
        out.append(Vector((r * math.cos(a), r * math.sin(a), math.sqrt(1.0 - u))))
    return out


def _base_color(mat):
    node = mat.node_tree.nodes.get("Principled BSDF") if mat and mat.use_nodes else None
    if node is None:
        return (0.8, 0.8, 0.8), 0.67
    c = node.inputs["Base Color"].default_value
    return (c[0], c[1], c[2]), node.inputs["Roughness"].default_value


def _srgb(x):
    x = min(1.0, max(0.0, x))
    return 12.92 * x if x <= 0.0031308 else 1.055 * x ** (1.0 / 2.4) - 0.055


def build(cfg, source_path):
    """Returns (armature object, body object, info dict)."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=source_path, merge_vertices=True)
    scene = bpy.context.scene
    scene.render.fps = 30
    J = rig.full_joints(cfg["joints"])
    parts = []
    racket_rim = []
    for o in [o for o in scene.objects if o.type == "MESH"]:
        in_racket = o.parent is not None and "racket" in o.parent.name.lower()
        world = o.matrix_world.copy()
        o.parent = None
        o.data.transform(world)
        o.matrix_world = Matrix.Identity(4)
        rule = None
        if in_racket:
            rule = ["", "rigid", "racket"]
            if "rim" in o.name.lower():
                racket_rim.extend(v.co.copy() for v in o.data.vertices)
        else:
            for r in cfg["parts"]:
                if re.search(r[0], o.name):
                    rule = r
                    break
        if rule is None:
            raise RuntimeError("no skin rule for part %r" % o.name)
        parts.append((o, rule))
    for o in [o for o in scene.objects if o.type != "MESH"]:
        bpy.data.objects.remove(o)

    # Eye bones at the centre of each eye, so the game can squash the eyes to blink.
    joints = dict(cfg["joints"])
    for s_ in ("R", "L"):
        pts = [v.co for o, _r in parts if re.search(EYE_RE, o.name) for v in o.data.vertices]
        pts = [p for p in pts if _side(p.x) == s_]
        if pts:
            c = sum(pts, Vector()) / len(pts)
            joints["eye." + s_] = (c.x, c.y, c.z)

    # Skin weights and motion group for every vertex of every part.
    info = []
    for o, rule in parts:
        me = o.data
        cx = sum(v.co.x for v in me.vertices) / len(me.vertices)
        side = _side(cx)
        kind = rule[1]
        if kind == "leg":
            # New edge rings need new normals; a leg is a smooth tube, so plain smooth
            # shading is right for it.
            bpy.context.view_layer.objects.active = o
            if me.has_custom_normals:
                bpy.ops.mesh.customdata_custom_splitnormals_clear()
            _add_knee_loops(o, J, side)
            for p in me.polygons:
                p.use_smooth = True
            me.update()
        weights = []
        for v in me.vertices:
            p = v.co
            if re.search(EYE_RE, o.name):
                w = {"eye." + side: 1.0}
            elif kind == "rigid":
                w = {rule[2]: 1.0}
            elif kind == "side":
                w = {rule[2] + "." + side: 1.0}
            elif kind == "arm":
                w = _arm_weights(J, cfg["hands"], p, side)
            elif kind == "jersey":
                w = _jersey_weights(J, cfg["torso_rings"], p)
            elif kind == "shorts":
                w = _shorts_weights(J, p)
            elif kind == "leg":
                w = _leg_weights(J, p, side)
            else:
                raise RuntimeError("unknown rule " + kind)
            weights.append({b: x for b, x in w.items() if x > 0.001})
        if kind in ("jersey", "shorts"):
            group = "torso"
        elif kind == "leg":
            group = "leg" + side
        else:
            group = GROUP_OF_BONE[max(weights[0], key=weights[0].get)]
        color, rough = _base_color(me.materials[0] if me.materials else None)
        gloss = 1.0 if (rough < 0.5 or re.search(cfg.get("gloss") or "$^", o.name)) else 0.0
        info.append({"obj": o, "weights": weights, "group": group, "color": color, "gloss": gloss})

    # One BVH per motion group, plus the ground.
    soup = {}
    for it in info:
        me = it["obj"].data
        verts, polys = soup.setdefault(it["group"], ([], []))
        base = len(verts)
        verts.extend(v.co.copy() for v in me.vertices)
        polys.extend([base + i for i in p.vertices] for p in me.polygons)
    trees = {g: BVHTree.FromPolygons(v, p) for g, (v, p) in soup.items()}
    trees["ground"] = BVHTree.FromPolygons(
        [Vector((-5, -5, 0)), Vector((5, -5, 0)), Vector((5, 5, 0)), Vector((-5, 5, 0))], [[0, 1, 2, 3]])
    dirs = _hemisphere(AO_RAYS)

    for it in info:
        me = it["obj"].data
        occl = [trees[g] for g in OCCLUDERS[it["group"]] if g in trees]
        ao = []
        for v in me.vertices:
            n = v.normal
            t = n.orthogonal().normalized()
            b = n.cross(t)
            total = 0.0
            origin = v.co + n * 0.006
            for d in dirs:
                ray = t * d.x + b * d.y + n * d.z
                best = None
                for tree in occl:
                    hit = tree.ray_cast(origin, ray, AO_DIST)
                    if hit[0] is not None and (best is None or hit[3] < best):
                        best = hit[3]
                if best is not None:
                    total += 1.0 - best / AO_DIST
            ao.append(max(AO_FLOOR, 1.0 - AO_STRENGTH * total / AO_RAYS))
        # Two smoothing passes over mesh neighbours take out the ray noise.
        nbrs = [[] for _ in me.vertices]
        for e in me.edges:
            nbrs[e.vertices[0]].append(e.vertices[1])
            nbrs[e.vertices[1]].append(e.vertices[0])
        for _ in range(2):
            ao = [(ao[i] + sum(ao[j] for j in nb)) / (1 + len(nb)) for i, nb in enumerate(nbrs)]

        # Colour is stored sRGB-encoded: the game keeps vertex colours in 8 bits, and
        # linear values would band badly in the dark navy and black parts.
        while me.uv_layers:
            me.uv_layers.remove(me.uv_layers[0])
        me.uv_layers.new(name="UVMap")
        me.color_attributes.new("Col", "FLOAT_COLOR", "CORNER")
        col = me.color_attributes["Col"]
        uv = me.uv_layers["UVMap"]
        r, g, b_ = (_srgb(c) for c in it["color"])
        for loop in me.loops:
            col.data[loop.index].color = (r, g, b_, ao[loop.vertex_index])
            uv.data[loop.index].uv = (it["gloss"], 0.0)
        me.color_attributes.active_color = col
        me.color_attributes.render_color_index = 0
        o = it["obj"]
        groups = {}
        for i, w in enumerate(it["weights"]):
            total = sum(w.values())
            for bone, x in w.items():
                if bone not in groups:
                    groups[bone] = o.vertex_groups.new(name=bone)
                groups[bone].add([i], x / total, "REPLACE")
        me.materials.clear()

    # Join into one mesh with one material, bind to the shared skeleton.
    bpy.ops.object.select_all(action="DESELECT")
    for it in info:
        it["obj"].select_set(True)
    bpy.context.view_layer.objects.active = info[0]["obj"]
    bpy.ops.object.join()
    body = bpy.context.object
    body.name = "body"
    body.data.name = "body"
    mat = bpy.data.materials.new("char")
    body.data.materials.append(mat)
    arm = rig.make_armature(joints)
    for name in rig.BONE_NAMES:
        if name not in body.vertex_groups:
            body.vertex_groups.new(name=name)
    body.parent = arm
    mod = body.modifiers.new("Armature", "ARMATURE")
    mod.object = arm

    body.data.calc_loop_triangles()
    pivot = Vector(J["racket"])
    centre = sum(racket_rim, Vector()) / len(racket_rim)
    zs = [v.co.z for v in body.data.vertices]
    return arm, body, {
        "tris": len(body.data.loop_triangles), "verts": len(body.data.vertices), "parts": len(info),
        "height": max(zs), "racket_centre": centre,
        "racket_len": max((p - pivot).length for p in racket_rim),
    }


def export(arm, body, out_path):
    bpy.ops.object.select_all(action="DESELECT")
    arm.select_set(True)
    body.select_set(True)
    bpy.context.view_layer.objects.active = arm
    bpy.ops.export_scene.gltf(
        filepath=out_path, export_format="GLB", use_selection=True,
        export_animations=True, export_animation_mode="ACTIONS", export_frame_range=False,
        export_force_sampling=True, export_optimize_animation_size=False,
        export_anim_slide_to_zero=True, export_skins=True, export_yup=True,
        export_vertex_color="ACTIVE", export_all_vertex_colors=False,
        export_normals=True, export_texcoords=True, export_materials="EXPORT",
        export_cameras=False, export_lights=False, export_apply=False)
