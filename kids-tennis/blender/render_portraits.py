"""Renders a head-and-shoulders portrait of every character for the ladder screen.

    blender42 -b --disable-autoexec --python blender/render_portraits.py -- [--only mina,kiki] [--size 256]

Reads project/art/chars/<id>.glb (built by build_all.py), poses it in its idle clip and
writes project/art/portraits/<id>.png with a transparent background.
"""
import math
import os
import sys

import bpy
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
CHARS = os.path.join(HERE, "..", "project", "art", "chars")
OUT = os.path.join(HERE, "..", "project", "art", "portraits")
IDS = ["mina", "penny", "barnaby", "zip", "pogo", "luna", "gus", "kiki", "wobble", "dash"]


def opt(name, default=None):
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    return args[args.index(name) + 1] if name in args else default


def vertex_colour_material(mesh):
    """The game colours the characters by vertex colour; do the same here."""
    if not mesh.data.color_attributes:
        return
    name = mesh.data.color_attributes[0].name
    for mat in mesh.data.materials:
        if mat is None:
            continue
        mat.use_nodes = True
        nt = mat.node_tree
        bsdf = next((n for n in nt.nodes if n.type == "BSDF_PRINCIPLED"), None)
        if bsdf is None:
            continue
        attr = nt.nodes.new("ShaderNodeAttribute")
        attr.attribute_name = name
        nt.links.new(attr.outputs["Color"], bsdf.inputs["Base Color"])
        bsdf.inputs["Roughness"].default_value = 0.6


def render(cid, size):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=os.path.join(CHARS, cid + ".glb"))
    arm = next(o for o in bpy.context.scene.objects if o.type == "ARMATURE")
    meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    # Only the body: the small extra meshes have no colours.
    for m in [m for m in meshes if not m.data.color_attributes]:
        bpy.data.objects.remove(m)
    meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    for m in meshes:
        vertex_colour_material(m)
    pose = next((a for a in bpy.data.actions if a.name.lower().startswith("ready")), None)
    if pose is not None:
        arm.animation_data_create()
        arm.animation_data.action = pose
        bpy.context.scene.frame_set(int(pose.frame_range[0]))
        arm.animation_data.action = None
    # No racket in a portrait: it would cover the face.
    if "racket" in arm.pose.bones:
        arm.pose.bones["racket"].scale = (0.0, 0.0, 0.0)
    bpy.context.view_layer.update()
    # Frame the head: the top of the meshes and the head bone.
    head = arm.matrix_world @ arm.pose.bones["head"].head if "head" in arm.pose.bones else Vector((0, 0, 1.0))
    top = max((m.matrix_world @ Vector(c)).z for m in meshes for c in m.bound_box)
    span = max(0.35, (top - head.z) * 1.55)
    centre = Vector((head.x, head.y, head.z + span * 0.36))
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 24
    scene.cycles.use_denoising = True
    scene.render.resolution_x = scene.render.resolution_y = size
    scene.render.film_transparent = True
    scene.view_settings.view_transform = "Standard"
    world = bpy.data.worlds.new("w")
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs[0].default_value = (0.9, 0.92, 1.0, 1)
    world.node_tree.nodes["Background"].inputs[1].default_value = 0.55
    scene.world = world
    for rot, energy in (((50, 0, -30), 2.4), ((60, 0, 140), 0.8)):
        sun = bpy.data.objects.new("sun", bpy.data.lights.new("sun", "SUN"))
        sun.data.energy = energy
        sun.data.angle = 0.3
        sun.rotation_euler = tuple(math.radians(a) for a in rot)
        scene.collection.objects.link(sun)
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
    cam.data.type = "ORTHO"
    cam.data.ortho_scale = span * 1.2
    scene.collection.objects.link(cam)
    scene.camera = cam
    # A little from the side, a little from above, facing the character (it faces -Y).
    cam.location = centre + Vector((0.9, -3.0, 0.5))
    cam.rotation_euler = (centre - cam.location).to_track_quat("-Z", "Y").to_euler()
    os.makedirs(OUT, exist_ok=True)
    scene.render.filepath = os.path.join(OUT, cid + ".png")
    bpy.ops.render.render(write_still=True)


def main():
    only = opt("--only")
    size = int(opt("--size", "256"))
    for cid in (only.split(",") if only else IDS):
        render(cid, size)


main()
