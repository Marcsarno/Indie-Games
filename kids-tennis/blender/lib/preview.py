"""Quick Cycles pictures of single poses, to check rigs and clips without the game."""
import math

import bpy
from mathutils import Vector

from . import clips


def setup(body, size=(240, 300), samples=12):
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = samples
    scene.cycles.use_denoising = True
    scene.render.resolution_x, scene.render.resolution_y = size
    scene.render.film_transparent = False
    scene.view_settings.view_transform = "Standard"
    mat = body.data.materials[0]
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    attr = nt.nodes.new("ShaderNodeAttribute")
    attr.attribute_name = "Col"
    gamma = nt.nodes.new("ShaderNodeGamma")
    gamma.inputs[1].default_value = 2.2
    mix = nt.nodes.new("ShaderNodeMixRGB")
    mix.blend_type = "MULTIPLY"
    mix.inputs[0].default_value = 1.0
    nt.links.new(attr.outputs["Color"], gamma.inputs[0])
    nt.links.new(gamma.outputs[0], mix.inputs[1])
    nt.links.new(attr.outputs["Alpha"], mix.inputs[2])
    nt.links.new(mix.outputs[0], bsdf.inputs["Base Color"])
    bsdf.inputs["Roughness"].default_value = 0.65
    world = bpy.data.worlds.new("w")
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs[0].default_value = (0.75, 0.82, 0.95, 1)
    world.node_tree.nodes["Background"].inputs[1].default_value = 0.9
    scene.world = world
    sun = bpy.data.objects.new("sun", bpy.data.lights.new("sun", "SUN"))
    sun.data.energy = 3.0
    sun.data.angle = 0.2
    sun.rotation_euler = (math.radians(50), 0, math.radians(-35))
    scene.collection.objects.link(sun)
    bpy.ops.mesh.primitive_plane_add(size=30)
    ground = bpy.context.object
    gm = bpy.data.materials.new("ground")
    gm.use_nodes = True
    gm.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.1, 0.3, 0.6, 1)
    ground.data.materials.append(gm)
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
    cam.data.lens = 60
    scene.collection.objects.link(cam)
    scene.camera = cam
    return cam


VIEWS = {
    # where the camera sits, as (right, forward, up) from the character
    "back": (0.9, -5.0, 3.6),     # like the near player in the game
    "front": (-1.6, 5.0, 2.2),    # like the far player
    "side": (5.5, 0.4, 1.4),
}


def shot(cam, view, path, target_z=0.95):
    r, f, u = VIEWS[view]
    cam.location = (-r, -f, u)
    look = Vector((0, 0, target_z)) - cam.location
    cam.rotation_euler = look.to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.render.filepath = path
    bpy.ops.render.render(write_still=True)


def sheet(arm, g, cam, clip, frames, views, out_dir, tag):
    paths = []
    for f in frames:
        clips.apply_pose(arm, g, clips.pose_at(clip, f))
        bpy.context.view_layer.update()
        for v in views:
            p = "%s/%s_%s_%s_%02d.png" % (out_dir, tag, clip, v, f)
            shot(cam, v, p)
            paths.append(p)
    return paths
