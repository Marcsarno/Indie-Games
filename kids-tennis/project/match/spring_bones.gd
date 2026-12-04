class_name SpringBones
extends SkeletonModifier3D
## Makes loose parts (ponytail, tail, ears) lag behind the body and swing back.
## These bones are never keyed in the clips, so this is their only motion.

var _items: Array[Dictionary] = []


## `dir` is where the part points from its joint, in the model's own axes.
func add(bone: String, dir: Vector3, stiffness: float, damping: float, limit_deg: float) -> void:
	var sk := get_skeleton()
	var idx := sk.find_bone(bone)
	if idx < 0:
		return
	_items.append({"idx": idx, "parent": sk.get_bone_parent(idx), "dir": dir.normalized(),
		"stiff": stiffness, "damp": damping, "limit": deg_to_rad(limit_deg),
		"tip": Vector3.ZERO, "vel": Vector3.ZERO, "live": false})


func _process_modification_with_delta(delta: float) -> void:
	var sk := get_skeleton()
	if sk == null:
		return
	var dt := minf(delta, 0.05)
	for it in _items:
		var rest := sk.get_bone_rest(it.idx)
		var parent_g: Transform3D = sk.global_transform * sk.get_bone_global_pose(it.parent)
		var pb := parent_g.basis.orthonormalized()
		var joint: Vector3 = parent_g * rest.origin
		var home: Vector3 = (pb * (it.dir as Vector3)).normalized()
		var length := 0.3 * parent_g.basis.get_scale().y
		var want := joint + home * length
		if not it.live:
			it.live = true
			it.tip = want
			it.vel = Vector3.ZERO
		var vel: Vector3 = it.vel
		vel += (want - (it.tip as Vector3)) * float(it.stiff) * dt
		vel.y -= 4.0 * dt
		vel *= exp(-float(it.damp) * dt)
		var tip: Vector3 = (it.tip as Vector3) + vel * dt
		var d := (tip - joint).normalized()
		var ang := home.angle_to(d)
		if ang > float(it.limit):
			d = home.slerp(d, float(it.limit) / ang).normalized()
			vel *= 0.5
		it.tip = joint + d * length
		it.vel = vel
		var q := Quaternion(home, d) if ang > 0.0005 else Quaternion.IDENTITY
		var pq := pb.get_rotation_quaternion()
		sk.set_bone_pose_rotation(it.idx, pq.inverse() * q * pq * rest.basis.get_rotation_quaternion())
