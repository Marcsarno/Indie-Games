class_name EyeBones
extends SkeletonModifier3D
## Squashes the eyes for a blink or a happy squint. The exported clips carry a track
## for every bone, eyes included, so the scale is set here, after the clip has posed
## the skeleton, the same way SpringBones moves the ears and tails.

## 1 is wide open, 0 shut.
var open := 1.0
var _bones: Array[int] = []


func add(bone: String) -> void:
	var i := get_skeleton().find_bone(bone)
	if i >= 0:
		_bones.append(i)


func has_eyes() -> bool:
	return not _bones.is_empty()


func _process_modification_with_delta(_delta: float) -> void:
	var sk := get_skeleton()
	if sk == null:
		return
	for i in _bones:
		sk.set_bone_pose_scale(i, Vector3(1.0, open, 1.0))
