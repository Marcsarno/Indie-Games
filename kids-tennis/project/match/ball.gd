class_name Ball
extends Node3D
## The ball you see: an oversized sphere, a blob shadow and the sim that moves it.

const DRAW_RADIUS := 0.2

var sim: BallSim
var mesh: MeshInstance3D
var shadow: MeshInstance3D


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


func place(p: Vector3) -> void:
	sim.pos = p
	sync()


func sync() -> void:
	var p := sim.pos
	mesh.position = Vector3(p.x, maxf(p.y, DRAW_RADIUS * 0.8), p.z)
	shadow.position = Vector3(p.x, 0.025, p.z)
	var k := clampf(1.0 + p.y * 0.12, 1.0, 1.6)
	shadow.scale = Vector3(0.26 * k, 0.002, 0.26 * k)
