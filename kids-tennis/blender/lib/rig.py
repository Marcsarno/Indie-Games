"""The shared skeleton. Every character has the same bones with the same rest
orientation; only the joint positions differ.

Every bone points straight up with no roll. That makes every rest rotation the
identity (in Blender and, after export, in glTF and Godot), so an animation made of
rotations means the same thing on a bear, a girl and a puffin, whatever their sizes.
Only `root` is ever moved; all other bones only rotate.
"""
import bpy

# (name, parent)
BONES = [
    ("root", None),
    ("hips", "root"),
    ("spine", "hips"),
    ("head", "spine"),
    ("upper_arm.R", "spine"),
    ("forearm.R", "upper_arm.R"),
    ("racket", "forearm.R"),
    ("upper_arm.L", "spine"),
    ("forearm.L", "upper_arm.L"),
    ("thigh.R", "hips"),
    ("shin.R", "thigh.R"),
    ("foot.R", "shin.R"),
    ("thigh.L", "hips"),
    ("shin.L", "thigh.L"),
    ("foot.L", "shin.L"),
    ("tail", "hips"),
    ("hair", "head"),
    ("ear.R", "head"),
    ("ear.L", "head"),
    ("eye.R", "head"),
    ("eye.L", "head"),
]
BONE_NAMES = [b[0] for b in BONES]
# Moved by springs in the game, never keyed.
SPRING_BONES = ["tail", "hair", "ear.R", "ear.L"]
# Scaled by the game to blink and squint (match/eye_bones.gd), never keyed here, though the
# exporter still writes a rest track for them. Their head is the eye's centre.
FACE_BONES = ["eye.R", "eye.L"]
NOT_KEYED = SPRING_BONES + FACE_BONES


def full_joints(joints):
    """Adds the knees, halfway down each leg."""
    out = {k: tuple(v) for k, v in joints.items()}
    for s in ("R", "L"):
        a, b = out["thigh." + s], out["foot." + s]
        out["shin." + s] = tuple((a[i] + b[i]) * 0.5 for i in range(3))
    return out


def make_armature(joints, name="Armature"):
    """`joints` may leave out the eyes; they then sit at the head joint and do nothing."""
    data = bpy.data.armatures.new(name)
    arm = bpy.data.objects.new(name, data)
    bpy.context.scene.collection.objects.link(arm)
    bpy.context.view_layer.objects.active = arm
    bpy.ops.object.mode_set(mode="EDIT")
    made = {}
    joints = full_joints(joints)
    for s in ("R", "L"):
        joints.setdefault("eye." + s, joints["head"])
    for bone, parent in BONES:
        b = data.edit_bones.new(bone)
        x, y, z = joints[bone]
        b.head = (x, y, z)
        b.tail = (x, y, z + 0.1)
        b.roll = 0.0
        if parent:
            b.parent = made[parent]
        made[bone] = b
    bpy.ops.object.mode_set(mode="OBJECT")
    return arm
