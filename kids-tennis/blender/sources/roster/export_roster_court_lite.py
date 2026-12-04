"""Run against a source .blend in background Blender; source stays unchanged."""
import bpy, os
bpy.context.view_layer.update()
a=bpy.data.collections['Character • editable parts']
root=next(o for o in a.objects if o.name.endswith('_Root'))
racket=bpy.data.objects['Racket_Grip_Pivot']
def together(objs,name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:o.select_set(True)
    bpy.context.view_layer.objects.active=objs[0]
    bpy.ops.object.join()
    o=bpy.context.object;o.name=name
    return o
body=[o for o in a.objects if o.type=='MESH' and o.parent==root]
gear=[o for o in a.objects if o.type=='MESH' and o.parent==racket]
for o in body:
    o.data.calc_loop_triangles();n=len(o.data.loop_triangles)
    if n<96:continue
    bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
    tri=o.modifiers.new('Pretriangulate','TRIANGULATE');bpy.ops.object.modifier_apply(modifier=tri.name)
    m=o.modifiers.new('Court simplification','DECIMATE')
    m.ratio=(.17 if root.name.startswith('Mina') else .23) if 'Shorts' in o.name else .40 if o.name.startswith(('Round child face','Bear head','Oval eye','Small oval eye','Jersey','Hair •','One solid')) else (.40 if root.name.startswith('Mina') else .53)
    m.use_collapse_triangulate=True
    bpy.ops.object.modifier_apply(modifier=m.name)
together(body,root.name.replace('_Root','_Court_Mesh'))
together(gear,'Racket_Court_Mesh')
bpy.ops.object.select_all(action='DESELECT')
for o in a.objects:o.select_set(True)
bpy.ops.export_scene.gltf(filepath=os.path.splitext(bpy.data.filepath)[0]+'_Court_Lite.glb',export_format='GLB',use_selection=True)
