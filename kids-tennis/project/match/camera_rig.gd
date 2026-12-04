class_name CameraRig
extends Camera3D
## Fixed camera behind the near baseline. It never chases the ball. On every resize it
## finds the closest position that still shows the whole court between the HUD margins.

var court: CourtSpec
var tilt_deg := 60.0
## Margins as fractions of the screen: top (score strip), bottom, sides.
var margin_top := 0.105
var margin_bottom := 0.05
var margin_side := 0.0
## How far inside the near sidelines the screen edge may cut (see `_points`).
var near_crop := 0.0
var _base := Vector3.ZERO
var _base_xf := Transform3D.IDENTITY
var _shake := 0.0
## The match intro: from close to the far player back to the fixed view.
var _fly_from := Transform3D.IDENTITY
var _fly_t := -1.0
var _fly_dur := 0.0


func setup(c: CourtSpec, tilt: float, p_fov: float) -> void:
	court = c
	tilt_deg = tilt
	fov = p_fov
	near = 0.5
	far = 150.0
	get_viewport().size_changed.connect(fit)
	fit()


func shake(amount: float) -> void:
	_shake = maxf(_shake, amount)


## Starts the intro move: a close look at the far end, then a swoop back to the
## usual view over `dur` seconds.
func fly_in(dur: float) -> void:
	var l := court.half_len
	var eye := Vector3(1.6, 3.0, -l + 9.5)
	var look := Vector3(0.4, 0.9, -l + 0.3)
	_fly_from = Transform3D(Basis.looking_at(look - eye, Vector3.UP), eye)
	_fly_t = 0.0
	_fly_dur = dur
	transform = _fly_from


func end_fly() -> void:
	_fly_t = -1.0
	transform = _base_xf


func flying() -> bool:
	return _fly_t >= 0.0


func _process(dt: float) -> void:
	if _fly_t >= 0.0:
		_fly_t += dt
		var k := smoothstep(0.3, 1.0, _fly_t / _fly_dur)
		transform = _fly_from.interpolate_with(_base_xf, k)
		if _fly_t >= _fly_dur:
			end_fly()
		return
	if _shake > 0.001:
		_shake = lerpf(_shake, 0.0, minf(1.0, dt * 9.0))
		position = _base + Vector3(randf_range(-1, 1), randf_range(-1, 1), 0) * _shake
	else:
		position = _base


## Where a point shows on screen in the settled view (not the intro), from 0 at the
## top to 1 at the bottom.
func screen_y(p: Vector3) -> float:
	var q := _base_xf.affine_inverse() * p
	if q.z > -0.1:
		return -1.0
	return 0.5 - 0.5 * (q.y / -q.z) / tan(deg_to_rad(fov) * 0.5)


func _points() -> Array[Vector3]:
	var w := court.half_w
	var l := court.half_len
	var head := 1.75 * Game.char_scale
	# Near end: the court's own corners (a lower camera may crop the run-off beside them,
	# `near_crop` metres in from each sideline) and the spot behind the baseline where
	# the player stands.
	var nx := w + 0.35 - near_crop
	return [
		Vector3(-nx, 0, l), Vector3(nx, 0, l), Vector3(0, 0, l + 1.7),
		Vector3(-w - 0.7, 0, -l - 0.4), Vector3(w + 0.7, 0, -l - 0.4),
		Vector3(-w, head, -l - 0.8), Vector3(w, head, -l - 0.8),
	]


func _fits(xf: Transform3D, aspect: float) -> bool:
	var inv := xf.affine_inverse()
	var ty := tan(deg_to_rad(fov) * 0.5)
	for p in _points():
		var q := inv * p
		if q.z > -0.1:
			return false
		var ny := (q.y / -q.z) / ty
		var nx := (q.x / -q.z) / (ty * aspect)
		if absf(nx) > 1.0 - margin_side * 2.0 or ny > 1.0 - margin_top * 2.0 or ny < -1.0 + margin_bottom * 2.0:
			return false
	return true


func _xf(z0: float, d: float) -> Transform3D:
	var t := deg_to_rad(tilt_deg)
	var dir := Vector3(0, sin(t), cos(t))
	var target := Vector3(0, 0, z0)
	return Transform3D(Basis.looking_at(-dir, Vector3.UP), target + dir * d)


func fit() -> void:
	if court == null:
		return
	var size := get_viewport().get_visible_rect().size
	var aspect := size.x / maxf(size.y, 1.0)
	var best_d := 1e9
	var best_z := 0.0
	var z := -4.0
	while z <= 4.0:
		var lo := 4.0
		var hi := 120.0
		if _fits(_xf(z, hi), aspect):
			for i in 24:
				var mid := (lo + hi) * 0.5
				if _fits(_xf(z, mid), aspect):
					hi = mid
				else:
					lo = mid
			if hi < best_d:
				best_d = hi
				best_z = z
		z += 0.25
	if best_d > 1e8:
		best_d = 40.0
	var xf := _xf(best_z, best_d)
	_base = xf.origin
	_base_xf = xf
	if _fly_t < 0.0:
		transform = xf
