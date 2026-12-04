class_name Ball
extends Node3D
## The ball you see: an oversized sphere, a blob shadow and the sim that moves it, and
## a glowing comet trail for special shots (`set_trail`).

const DRAW_RADIUS := 0.2
## Ghost balls in the trail, one per physics tick behind the ball.
const TRAIL_N := 14

var sim: BallSim
var mesh: MeshInstance3D
var shadow: MeshInstance3D
var _ghosts: Array[MeshInstance3D] = []
var _ghost_mats: Array[StandardMaterial3D] = []
var _hist := PackedVector3Array()
var _trail_t := 0.0
var _trail_len := 1.0
var _trail_col := Color.WHITE


func setup(court: CourtSpec) -> void:
	sim = BallSim.new(court)
	var m := StandardMaterial3D.new()
	m.albedo_color = Color("d9f23a")
	m.roughness = 1.0
	m.emission_enabled = true
	m.emission = Color("7a8a10")
	mesh = MeshInstance3D.new()
	mesh.mesh = Look.sphere(DRAW_RADIUS, 16)
	mesh.material_override = m
	add_child(mesh)
	shadow = Look.blob(self, 0.26)
	var gm := Look.sphere(DRAW_RADIUS, 10)
	for i in TRAIL_N:
		var gmat := StandardMaterial3D.new()
		gmat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
		gmat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
		gmat.blend_mode = BaseMaterial3D.BLEND_MODE_ADD
		gmat.no_depth_test = false
		var g := MeshInstance3D.new()
		g.mesh = gm
		g.material_override = gmat
		g.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		g.visible = false
		add_child(g)
		_ghosts.append(g)
		_ghost_mats.append(gmat)


## A comet trail in `col` for `secs` seconds (a perfect hit, a super shot, a signature
## move). 0 seconds clears it.
func set_trail(col: Color, secs: float) -> void:
	_trail_col = col
	_trail_t = secs
	_trail_len = maxf(secs, 0.01)
	_hist.clear()
	if secs <= 0.0:
		for g in _ghosts:
			g.visible = false


func _process(dt: float) -> void:
	if _trail_t <= 0.0:
		return
	_trail_t -= dt
	var fade := clampf(_trail_t / minf(_trail_len, 0.35), 0.0, 1.0)
	for i in TRAIL_N:
		var g := _ghosts[i]
		g.visible = _trail_t > 0.0 and i < _hist.size()
		if not g.visible:
			continue
		var k := 1.0 - float(i) / TRAIL_N
		g.position = _hist[i]
		g.scale = Vector3.ONE * (0.35 + 0.75 * k)
		var c := _trail_col
		c.a = 0.75 * k * fade
		_ghost_mats[i].albedo_color = c


func place(p: Vector3) -> void:
	sim.pos = p
	sync()


func sync() -> void:
	var p := sim.pos
	mesh.position = Vector3(p.x, maxf(p.y, DRAW_RADIUS * 0.8), p.z)
	if _trail_t > 0.0:
		_hist.insert(0, mesh.position)
		if _hist.size() > TRAIL_N:
			_hist.resize(TRAIL_N)
	shadow.position = Vector3(p.x, 0.025, p.z)
	var k := clampf(1.0 + p.y * 0.12, 1.0, 1.6)
	shadow.scale = Vector3(0.26 * k, 0.002, 0.26 * k)
