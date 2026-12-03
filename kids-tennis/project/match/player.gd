class_name TennisPlayer
extends Node3D
## A placeholder character built from primitives, with code-driven motion.
## It auto-runs to `target`; the real rigged characters replace this in M2.
## Built facing -Z; the far player is turned around.

const SKIN := Color("f2b98a")

var side := 0
var stats := {}
var run_speed := 6.0
var speed_scale := 1.0
var target := Vector3.ZERO

var _body: Node3D
var _arm: Node3D
var _ring: MeshInstance3D
var _ring_mat: StandardMaterial3D
var _mood := 0
var _t := 0.0
var _swing := -1.0
var _moving := false
var _lean := 0.0


func setup(p_side: int, look: String, p_stats: Dictionary) -> void:
	side = p_side
	stats = p_stats
	run_speed = Game.run_speed(stats)
	Look.blob(self, 0.48 * Game.char_scale)
	_body = Node3D.new()
	_body.scale = Vector3.ONE * Game.char_scale
	add_child(_body)
	if side == 1:
		_body.rotation.y = PI
	_arm = Node3D.new()
	_body.add_child(_arm)
	if look == "penny":
		_build_penny()
	else:
		_build_mina()
	_build_racket()
	if side == 0:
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


func _build_mina() -> void:
	var b := _body
	var s := Look.sphere(0.5)
	for x in [-0.15, 0.15]:
		Look.part(b, s, Color.WHITE, Vector3(x, 0.08, -0.03), Vector3(0.2, 0.15, 0.3))
		Look.part(b, Look.cyl(0.065, 0.07, 0.32), SKIN, Vector3(x * 0.95, 0.3, 0))
		Look.part(b, Look.box(Vector3(0.02, 0.2, 0.1)), Color.WHITE, Vector3(x * 1.65, 0.52, 0))
	Look.part(b, Look.cyl(0.23, 0.25, 0.24), Color("1f2f66"), Vector3(0, 0.52, 0))
	Look.part(b, s, Color("f0604d"), Vector3(0, 0.86, 0), Vector3(0.54, 0.62, 0.44))
	Look.part(b, Look.sphere(0.31), SKIN, Vector3(0, 1.36, 0))
	Look.part(b, Look.sphere(0.33), Color("4a2c22"), Vector3(0, 1.41, 0.06))
	Look.part(b, Look.sphere(0.17), Color("4a2c22"), Vector3(0, 1.2, 0.4), Vector3(1, 1.25, 1))
	Look.part(b, Look.sphere(0.075), Color("f08a2b"), Vector3(0, 1.34, 0.33))
	for x in [-0.11, 0.11]:
		Look.part(b, Look.sphere(0.045, 8), Color.BLACK, Vector3(x, 1.37, -0.28))
		Look.part(b, Look.sphere(0.06, 8), SKIN, Vector3(x * 2.8, 1.33, 0))
	var la := Look.part(b, Look.cyl(0.055, 0.06, 0.34), SKIN, Vector3(-0.31, 0.84, -0.05))
	la.rotation = Vector3(0.5, 0, -0.35)
	_arm.position = Vector3(0.3, 0.95, 0)
	var ua := Look.part(_arm, Look.cyl(0.06, 0.055, 0.32), SKIN, Vector3(0, 0, -0.16))
	ua.rotation.x = PI / 2
	Look.part(_arm, Look.cyl(0.07, 0.07, 0.07), Color.WHITE, Vector3(0, 0, -0.3)).rotation.x = PI / 2


func _build_penny() -> void:
	var b := _body
	var s := Look.sphere(0.5)
	var navy := Color("2b2d42")
	var orange := Color("ff8c42")
	for x in [-0.17, 0.17]:
		Look.part(b, s, orange, Vector3(x, 0.06, -0.1), Vector3(0.24, 0.11, 0.32))
		Look.part(b, Look.sphere(0.05, 8), Color.BLACK, Vector3(x * 0.75, 1.27, -0.3))
	Look.part(b, s, navy, Vector3(0, 0.58, 0), Vector3(0.92, 1.0, 0.82))
	Look.part(b, s, Color.WHITE, Vector3(0, 0.54, -0.17), Vector3(0.68, 0.8, 0.52))
	Look.part(b, Look.sphere(0.33), navy, Vector3(0, 1.22, 0))
	Look.part(b, Look.sphere(0.27), Color.WHITE, Vector3(0, 1.19, -0.11), Vector3(1.05, 0.9, 0.8))
	Look.part(b, Look.cyl(0.0, 0.13, 0.3), orange, Vector3(0, 1.15, -0.4)).rotation.x = -PI / 2
	var band := Look.part(b, Look.torus(0.29, 0.35), Color("2bb3a3"), Vector3(0, 1.38, 0.02))
	band.rotation.x = 0.18
	band.scale.y = 1.3
	Look.part(b, s, navy, Vector3(-0.44, 0.64, 0), Vector3(0.16, 0.5, 0.34)).rotation.z = -0.25
	_arm.position = Vector3(0.42, 0.78, 0)
	Look.part(_arm, s, navy, Vector3(0, 0, -0.14), Vector3(0.15, 0.2, 0.42))


func _build_racket() -> void:
	var orange := Color("f08a2b")
	var r := Node3D.new()
	r.position = Vector3(0, 0, -0.32)
	_arm.add_child(r)
	Look.part(r, Look.cyl(0.03, 0.03, 0.34, 8), orange.darkened(0.25), Vector3(0, 0, -0.17)).rotation.x = PI / 2
	var head := Node3D.new()
	head.position = Vector3(0, 0, -0.58)
	head.rotation.z = 0.9
	head.scale = Vector3(0.85, 1.0, 1.15)
	r.add_child(head)
	Look.part(head, Look.torus(0.2, 0.25, 20), orange, Vector3.ZERO)
	Look.part(head, Look.cyl(0.2, 0.2, 0.012, 16), Color(1, 1, 1, 0.55), Vector3.ZERO, Vector3.ONE, true)


func swing() -> void:
	_swing = 0.0


func set_mood(m: int) -> void:
	_mood = m
	_t = 0.0


func set_ring(ready: bool) -> void:
	if _ring == null:
		return
	_ring_mat.albedo_color = Color(0.45, 1.0, 0.35, 0.95) if ready else Color(1, 1, 1, 0.35)
	var k := 1.15 if ready else 1.0
	_ring.scale = Vector3(k, 0.05, k)


func dist_to(p: Vector3) -> float:
	return Vector2(p.x - position.x, p.z - position.z).length()


## Movement, called from the fixed tick.
func tick(dt: float) -> void:
	var to := Vector3(target.x - position.x, 0.0, target.z - position.z)
	var d := to.length()
	_moving = d > 0.06
	if d > 0.001:
		var stp := minf(d, run_speed * speed_scale * dt)
		position += to / d * stp
		_lean = clampf(to.x / maxf(d, 0.5), -1.0, 1.0) if _moving else 0.0
	else:
		_lean = 0.0


func _process(dt: float) -> void:
	_t += dt
	var y := 0.0
	var tilt := 0.0
	var arm_y := -0.5
	var arm_x := 0.0
	if _mood == 1:
		y = absf(sin(_t * 7.0)) * 0.4
		arm_x = 1.1
		arm_y = 0.2
	elif _mood == 2:
		tilt = -0.28
		y = -0.03
	elif _moving:
		y = absf(sin(_t * 13.0)) * 0.08
	else:
		y = sin(_t * 3.0) * 0.012
	if _swing >= 0.0:
		_swing += dt / 0.3
		var k := clampf(_swing, 0.0, 1.0)
		var e := 1.0 - pow(1.0 - k, 3.0)
		arm_y = lerpf(-2.1, 1.3, e)
		arm_x = sin(k * PI) * 0.35
		if _swing >= 1.5:
			_swing = -1.0
	_body.position.y = y
	_body.rotation.x = lerpf(_body.rotation.x, tilt, minf(1.0, dt * 10.0))
	var face := 1.0 if side == 0 else -1.0
	_body.rotation.z = lerpf(_body.rotation.z, -_lean * 0.16 * face, minf(1.0, dt * 10.0))
	_arm.rotation = Vector3(arm_x, lerp_angle(_arm.rotation.y, arm_y, minf(1.0, dt * 30.0)), 0)
