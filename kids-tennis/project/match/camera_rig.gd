class_name CameraRig
extends Camera3D
## Camera behind the near baseline. On every resize it finds the closest position that
## still shows the whole court between the HUD margins. In play it slides gently left
## and right (never turning) towards where the near player is going (`pan_target`, set
## by the match each frame), and leans in for a moment on a perfect hit (`push`).
## It never chases the ball.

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
## Sideways slide: the match sets the target in metres; the camera eases to it.
var pan_target := 0.0
var max_pan := 1.5
var _pan := 0.0
## The lean in on a perfect hit: metres forward, and seconds since it started.
var _push_amt := 0.0
var _push_t := 9.0
## The super shot's cinematic view (`cinematic`): how far the camera has moved into it
## (0 to 1, eased), where it is heading, and the view itself.
var _cine_w := 0.0
var _cine_on := false
var _cine_xf := Transform3D.IDENTITY
## The match intro: from close to the far player back to the fixed view.
var _fly_from := Transform3D.IDENTITY
var _fly_t := -1.0
var _fly_dur := 0.0
var _fly_hold := 0.0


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


## Leans the camera `amount` metres towards the court and back, over about half a second.
func push(amount: float) -> void:
	_push_amt = amount
	_push_t = 0.0


## The super shot: a low view beside the near player at `p`, close, looking past them
## down the court. `side` is -1 or 1: which side of the player the camera goes to.
func cinematic(p: Vector3, side: float) -> void:
	# Far enough to see all of her in the air (she is about 1.7 m x char_scale tall),
	# low, a little to the side, looking just past her towards the net.
	var s := Game.char_scale
	var eye := p + Vector3(side * 2.4 * s, 1.15 * s, 3.6 * s)
	var look := p + Vector3(-side * 0.2 * s, 1.0 * s, -1.4 * s)
	_cine_xf = Transform3D(Basis.looking_at(look - eye, Vector3.UP), eye)
	_cine_on = true


## Back to the usual view.
func end_cinematic() -> void:
	_cine_on = false


## The camera's sideways offset now, in metres.
func pan() -> float:
	return _pan


## Starts the intro move: a close look at the far end, held for `hold` seconds, then a
## swoop back to the usual view, `dur` seconds in all.
func fly_in(dur: float, hold := 0.0) -> void:
	_fly_hold = hold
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
	if Game.cam_at.size() == 6:
		var a := Game.cam_at
		look_at_from_position(Vector3(a[0], a[1], a[2]), Vector3(a[3], a[4], a[5]))
		return
	if _fly_t >= 0.0:
		_fly_t += dt
		var k := smoothstep(0.3, 1.0, _fly_t / _fly_dur) if _fly_hold <= 0.0 else \
			smoothstep(0.0, 1.0, (_fly_t - _fly_hold) / maxf(_fly_dur - _fly_hold, 0.01))
		transform = _fly_from.interpolate_with(_base_xf, k)
		if _fly_t >= _fly_dur:
			end_fly()
		return
	# Ease towards the target: most of a change within about half a second.
	_pan = lerpf(_pan, clampf(pan_target, -max_pan, max_pan), 1.0 - exp(-dt * 4.0))
	var at := _base + Vector3(_pan, 0, 0)
	if _push_t < 1.0:
		_push_t += dt
		var env := smoothstep(0.0, 0.09, _push_t) * exp(-maxf(0.0, _push_t - 0.09) * 5.0)
		at += -_base_xf.basis.z * _push_amt * env
	if _shake > 0.001:
		_shake = lerpf(_shake, 0.0, minf(1.0, dt * 9.0))
		at += Vector3(randf_range(-1, 1), randf_range(-1, 1), 0) * _shake
	var xf := Transform3D(_base_xf.basis, at)
	# The cinematic moves in real time, whatever the slow motion: in quickly, out a
	# little slower.
	var real_dt := dt / maxf(Engine.time_scale, 0.01)
	_cine_w = move_toward(_cine_w, 1.0 if _cine_on else 0.0, real_dt / (0.35 if _cine_on else 0.55))
	if _cine_w > 0.0:
		xf = xf.interpolate_with(_cine_xf, smoothstep(0.0, 1.0, _cine_w))
	transform = xf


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
