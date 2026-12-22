"""Small test robot. Run: blender -b --python make_robot.py -- <out.fbx>"""
import bpy, sys
bpy.ops.wm.read_factory_settings(use_empty=True)
def mat(name, c):
    m = bpy.data.materials.new(name); m.use_nodes = True
    m.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (*c, 1); m.diffuse_color = (*c, 1); return m
BODY, DARK, GLOW = mat("Body", (.95, .35, .12)), mat("Dark", (.05, .07, .12)), mat("Glow", (.2, .9, 1))
def box(loc, scale, m, bevel=.08):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.object; o.scale = scale
    bpy.ops.object.transform_apply(location=False, scale=True)
    b = o.modifiers.new("b", "BEVEL"); b.width = bevel; b.segments = 4
    o.data.materials.append(m); bpy.ops.object.shade_smooth(); return o
parts = [box((0, 0, .75), (.7, .5, .6), BODY), box((0, 0, 1.4), (.85, .65, .6), BODY, .15),
         box((0, -.31, 1.4), (.65, .08, .36), DARK, .03),
         box((-.16, -.36, 1.42), (.13, .04, .16), GLOW, .015), box((.16, -.36, 1.42), (.13, .04, .16), GLOW, .015)]
for x in (-.2, .2): parts += [box((x, -.04, .22), (.24, .4, .44), DARK, .06)]
for x in (-.47, .47): parts += [box((x, 0, .75), (.18, .26, .5), DARK, .06)]
bpy.ops.mesh.primitive_cylinder_add(radius=.03, depth=.3, location=(0, 0, 1.8)); parts.append(bpy.context.object); parts[-1].data.materials.append(DARK)
bpy.ops.mesh.primitive_uv_sphere_add(radius=.09, location=(0, 0, 1.98)); parts.append(bpy.context.object); parts[-1].data.materials.append(GLOW)
for o in parts: o.select_set(True)
bpy.context.view_layer.objects.active = parts[0]
bpy.ops.object.convert(target="MESH"); bpy.ops.object.join(); bpy.context.object.name = "Robot"
bpy.ops.export_scene.fbx(filepath=sys.argv[-1], use_selection=True, bake_space_transform=True, apply_scale_options="FBX_SCALE_ALL")
