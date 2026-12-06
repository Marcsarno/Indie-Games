class_name TennisPlayer
extends Node3D
## One character on court: the rigged model, its clips, and the auto-run to `target`.
## The models and clips come from blender/build_all.py; ClipTable says where and when
## each swing meets the ball, so the match can stand the player in the right spot.

## Models are about 1.8 m tall; this is on top of Game.char_scale.
const MODEL_SCALE := 0.95
const BLEND := 0.12
## Ground speed that matches the run clip at normal playback, per unit of model scale.
const RUN_STRIDE := 1.7
## The same for the sprint clip (longer strides in a shorter cycle).
const SPRINT_STRIDE := 2.6
## The same for the side-step shuffle (a step out and a step in per cycle).
const SHUFFLE_STRIDE := 1.15
## Seconds to reach full speed from standing, and to brake into a spot from full speed
## (Tactics.ACCEL_T is what the reach rules allow for the start).
const DECEL_T := 0.14
## Long ears swing more: stiffness, damping, limit in degrees.
const EAR_SPRING := {"zip": [120.0, 6.0, 26.0], "luna": [200.0, 8.0, 18.0], "dash": [200.0, 8.0, 18.0]}

static var _shader: Shader

var side := 0
var look := ""
var stats := {}
var run_speed := 6.0
var speed_scale := 1.0
var target := Vector3.ZERO
## True while the player has time to side-step to `target` facing the net (the match
## sets it, with a slower speed_scale); a long or hurried move is a run.
var shuffle := false
## Manual movement (joystick): x is court right, y is towards the far end, length 0..1.
## While it is not zero the player goes that way instead of to `target`.
var drive := Vector2.ZERO
## Where manual movement may go, as a rectangle in x and z (set by the match).
var bounds := Rect2(-100, -100, 200, 200)
var info := {}
var model_scale := 1.0

var _pivot: Node3D
var _anim: AnimationPlayer
var _skel: Skeleton3D
var _mat: ShaderMaterial
var _hand_bone := -1
var _ring: MeshInstance3D
var _ring_mat: StandardMaterial3D
var _mood := 0
## Which clip the mood plays: points won alternate "cheer" and "win", points lost "lose"
## and "shrug", so a match doesn't repeat one reaction.
var _mood_clip := ""
var _moods := [0, 0, 0]
var _stance := "idle"
var _vel := Vector3.ZERO
var _moving := false
## Current ground speed (it builds up and brakes, rather than jumping) and the split
## step's hop (seconds into it, or below 0).
var _v_now := 0.0
var _left := 0.0
var _hop_t := -1.0
var _oneshot := false
var _hold := false
var _yaw := 0.0
var _flash := 0.0
var _eyes: EyeBones
var _blink_in := 2.0
var _blink_t := -1.0
## Eyes held at this openness (0 shut, 1 open); below 0 they blink by themselves.
var eyes_fixed := -1.0
## The super shot's jump (`super_jump`): seconds into it and its length; and the
## dizzy spin of a player beaten by one (`dizzy`).
var _jump_t := -1.0
var _jump_len := 1.0
var _spin := 0.0
var _dizzy_t := -1.0


## `p_scale` 0 means the normal on-court size. `on_court` false leaves out the ground
## shadow and the ring (the title screen shows a character on its own).
func setup(p_side: int, p_look: String, p_stats: Dictionary, p_scale := 0.0, on_court := true) -> void:
	side = p_side
	look = p_look
	stats = p_stats
	info = ClipTable.DATA[look]
	run_speed = Game.run_speed(stats)
	model_scale = p_scale if p_scale > 0.0 else Game.char_scale * MODEL_SCALE
	if on_court:
		Look.blob(self, 0.42 * model_scale)
	_pivot = Node3D.new()
	_pivot.scale = Vector3.ONE * model_scale
	add_child(_pivot)
	var scene: PackedScene = load("res://art/chars/%s.glb" % look)
	var model := scene.instantiate()
	_pivot.add_child(model)
	_skel = model.find_child("Skeleton3D", true, false)
	_anim = model.find_child("AnimationPlayer", true, false)
	if _shader == null:
		_shader = load("res://art/chars/character.gdshader")
	_mat = ShaderMaterial.new()
	_mat.shader = _shader
	for c in _skel.get_children():
		if c is MeshInstance3D:
			c.material_override = _mat
			c.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
			# The rest-pose bounds are too small for a jump or a full swing.
			c.extra_cull_margin = 2.0
	_hand_bone = _skel.find_bone("forearm.L")
	_eyes = EyeBones.new()
	_skel.add_child(_eyes)
	_eyes.add("eye.R")
	_eyes.add("eye.L")
	_blink_in = randf_range(0.5, 3.0)
	var springs := SpringBones.new()
	_skel.add_child(springs)
	springs.add("hair", Vector3(0.1, -0.85, -0.5), 90.0, 5.0, 55.0)
	springs.add("tail", Vector3(0, -0.2, -1.0), 140.0, 7.0, 30.0)
	var ear: Array = EAR_SPRING.get(look, [260.0, 9.0, 14.0])
	springs.add("ear.L", Vector3(0.3, 1.0, 0), ear[0], ear[1], ear[2])
	springs.add("ear.R", Vector3(-0.3, 1.0, 0), ear[0], ear[1], ear[2])
	_anim.animation_finished.connect(_on_clip_done)
	_anim.play("idle")
	_face(0.0)
	if side == 0 and on_court:
		_ring_mat = StandardMaterial3D.new()
		_ring_mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
		_ring_mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
		_ring = MeshInstance3D.new()
		_ring.mesh = Look.torus(0.62 * Game.char_scale, 0.74 * Game.char_scale)
		_ring.material_override = _ring_mat
		_ring.position.y = 0.03
		_ring.scale.y = 0.05
		add_child(_ring)
		set_ring(false)


## The model is built facing +Z. Side 0 looks towards -Z, side 1 towards +Z.
func _face(yaw: float) -> void:
	_pivot.rotation.y = (PI if side == 0 else 0.0) + yaw


func clip_time(clip: String, key: String) -> float:
	return float(info.clips[clip].get(key, 0.0))


## Where the racket meets the ball in `clip`, as a world offset from the feet.
func contact_offset(clip: String) -> Vector3:
	var c: Vector3 = info.clips[clip].contact_at * model_scale
	var s := CourtSpec.side_sign(side)
	return Vector3(c.x * s, c.z, -c.y * s)


## The free hand, where the ball is held before a serve.
func hand_pos() -> Vector3:
	var hand: Vector3 = info.hand_l
	return _skel.global_transform * (_skel.get_bone_global_pose(_hand_bone) * hand) + Vector3(0, 0.12, 0)


## Plays a one-shot clip so that its contact frame comes `lead` seconds from now.
func swing(clip := "forehand", lead := -1.0) -> void:
	var contact := clip_time(clip, "contact")
	var from := 0.0 if lead < 0.0 else clampf(contact - lead, 0.0, contact)
	_anim.play(clip, 0.06 if from > 0.05 else BLEND)
	_anim.seek(from, true)
	_oneshot = true
	_hold = false


## The super shot: a crouch, a big jump with a full spin and a glow, landing just as
## the racket meets the ball `lead` seconds from now (game time; the match slows it).
func super_jump(lead: float) -> void:
	_jump_t = 0.0
	_jump_len = maxf(lead, 0.15)


## Beaten by a super shot: spins round twice, then sits in the "lose" pose.
func dizzy() -> void:
	_dizzy_t = 0.0
	set_mood(2)


func is_swinging() -> bool:
	return _oneshot and not _hold


## Ball toss: goes up into the trophy pose and waits there for the hit.
func toss() -> void:
	_anim.play("serve-toss", BLEND)
	_oneshot = true
	_hold = true


## "idle" between points, "ready" when a ball may come.
func set_stance(s: String) -> void:
	_stance = s
	if _hold:
		_hold = false
		_oneshot = false


func set_mood(m: int, clip := "") -> void:
	_mood = m
	if m != 0:
		var pick: Array = ["", "cheer", "lose"] if _moods[m] % 2 == 0 else ["", "win", "shrug"]
		_mood_clip = clip if clip != "" else String(pick[m])
		_moods[m] += 1
		if not _anim.has_animation(_mood_clip):
			_mood_clip = "win" if m == 1 else "lose"
	if m != 0:
		_oneshot = false
		_hold = false


## Draws the character as a dark shape with a glowing edge (still to unlock).
func set_silhouette(on: bool) -> void:
	_mat.set_shader_parameter("silhouette", 1.0 if on else 0.0)


func hit_flash() -> void:
	_flash = 1.0


func set_ring(ready: bool) -> void:
	if _ring == null:
		return
	_ring_mat.albedo_color = Color(0.45, 1.0, 0.35, 0.95) if ready else Color(1, 1, 1, 0.35)
	var k := 1.15 if ready else 1.0
	_ring.scale = Vector3(k, 0.05, k)


func dist_to(p: Vector3) -> float:
	return Vector2(p.x - position.x, p.z - position.z).length()


func _on_clip_done(_clip: StringName) -> void:
	if not _hold:
		_oneshot = false


## Movement, called from the fixed tick.
func tick(dt: float) -> void:
	if drive.length() > 0.05:
		var v := Vector3(drive.x, 0.0, -drive.y) * CourtSpec.side_sign(side) * run_speed * speed_scale
		var np := position + v * dt
		np.x = clampf(np.x, bounds.position.x, bounds.end.x)
		np.z = clampf(np.z, bounds.position.y, bounds.end.y)
		_vel = (np - position) / dt
		_moving = _vel.length() > 0.3
		position = np
		target = np
		return
	var to := Vector3(target.x - position.x, 0.0, target.z - position.z)
	var d := to.length()
	_left = d
	_moving = d > 0.06
	if d > 0.001:
		var dir := to / d
		var vmax := run_speed * speed_scale
		# A change of direction costs speed (a turn back means stopping first); then it
		# builds up over ACCEL_T, and brakes into the spot so it arrives without a jolt.
		if _vel.length() > 0.1:
			_v_now *= clampf(0.35 + 0.65 * dir.dot(_vel.normalized()), 0.0, 1.0)
		_v_now = minf(_v_now + vmax / Tactics.ACCEL_T * dt, vmax)
		_v_now = minf(_v_now, sqrt(2.0 * vmax / DECEL_T * d) + 0.3)
		var stp := minf(d, _v_now * dt)
		position += dir * stp
		_vel = dir * (stp / dt)
	else:
		_vel = Vector3.ZERO
		_v_now = 0.0


## A split step: the little hop a player makes as the other one hits, to be ready to go
## either way.
func split_step() -> void:
	_hop_t = 0.0


## Blinks every few seconds, and squints happily after a win (see EyeBones).
func _tick_eyes(dt: float) -> void:
	if not _eyes.has_eyes():
		return
	var open := 1.0
	if eyes_fixed >= 0.0:
		open = eyes_fixed
	else:
		if _blink_t >= 0.0:
			_blink_t += dt
			if _blink_t >= 0.14:
				_blink_t = -1.0
				# Now and then a quick double blink.
				_blink_in = 0.18 if randf() < 0.15 else randf_range(2.5, 5.0)
		else:
			_blink_in -= dt
			if _blink_in <= 0.0:
				_blink_t = 0.0
		if _blink_t >= 0.0:
			open = 0.1 + 0.9 * absf(_blink_t / 0.07 - 1.0)
		if _mood == 1:
			open = minf(open, 0.35)
	_eyes.open = open


func _process(dt: float) -> void:
	_tick_eyes(dt)
	if _flash > 0.0:
		_flash = maxf(0.0, _flash - dt * 6.0)
		_mat.set_shader_parameter("flash", _flash * 0.25)
	var yaw := 0.0
	if not _oneshot:
		var clip := _stance
		var speed := 1.0
		if _mood != 0:
			clip = _mood_clip
		elif _moving:
			clip = "run"
			# Turn part of the way towards where the feet are going; backpedal when
			# the way is behind, so the player never turns away from the net.
			var s := CourtSpec.side_sign(side)
			var fwd := -_vel.z * s
			var right := _vel.x * s
			var ang := atan2(right, fwd)
			var v := _vel.length()
			speed = clampf(v / (RUN_STRIDE * model_scale), 0.8, 1.7)
			if shuffle and absf(right) > absf(fwd) * 1.2 and _anim.has_animation("shuffle"):
				# Side steps facing the net: the clip steps right; played backwards it
				# steps left.
				clip = "shuffle"
				speed = clampf(v / (SHUFFLE_STRIDE * model_scale), 0.7, 2.2) * signf(right)
				yaw = 0.0
			elif absf(ang) <= deg_to_rad(115.0):
				yaw = -clampf(ang, -1.3, 1.3)
				# Dashing (after a swipe, or the CPU hustling): the sprint clip.
				if speed_scale >= 1.4 and v > run_speed * 1.2 and _anim.has_animation("sprint"):
					clip = "sprint"
					speed = clampf(v / (SPRINT_STRIDE * model_scale), 0.8, 1.6)
			else:
				yaw = -clampf(wrapf(ang - PI, -PI, PI), -0.8, 0.8)
				speed = -speed
		if _anim.current_animation != clip:
			_anim.play(clip, 0.12 if clip == "sprint" else (0.18 if clip == "run" or clip == "shuffle" else 0.22))
		_anim.speed_scale = speed
	else:
		_anim.speed_scale = 1.0
	_yaw = lerp_angle(_yaw, yaw, minf(1.0, dt * 12.0))
	_tick_jump(dt)
	_face(_yaw + _spin)


func _tick_jump(dt: float) -> void:
	_spin = 0.0
	var lift := 0.0
	if _hop_t >= 0.0:
		_hop_t += dt
		lift = 0.07 * sin(clampf(_hop_t / 0.22, 0.0, 1.0) * PI)
		if _hop_t >= 0.22:
			_hop_t = -1.0
	if _jump_t >= 0.0:
		_jump_t += dt
		var k := _jump_t / _jump_len
		var glow := 0.0
		if k >= 1.15:
			_jump_t = -1.0
		elif k < 0.15:
			# Crouch.
			lift = -0.12 * sin(k / 0.15 * PI * 0.5)
		elif k < 0.95:
			# Up and round once, glowing, then down just before the racket meets the ball.
			var j := (k - 0.15) / 0.8
			lift = 0.75 * sin(j * PI)
			_spin = TAU * smoothstep(0.0, 0.8, j)
			glow = 0.45 * clampf(1.0 - absf(j - 0.55) * 1.8, 0.0, 1.0)
		_mat.set_shader_parameter("flash", glow)
	if _dizzy_t >= 0.0:
		_dizzy_t += dt
		var d := clampf(_dizzy_t / 1.2, 0.0, 1.0)
		_spin += TAU * 2.0 * (1.0 - pow(1.0 - d, 2.0))
		if _dizzy_t > 1.2:
			_dizzy_t = -1.0
	_pivot.position.y = lift * model_scale
