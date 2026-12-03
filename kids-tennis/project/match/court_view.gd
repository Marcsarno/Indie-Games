class_name CourtView
extends Node3D
## The Stadium court from the concept art, built from simple generated geometry:
## blue hard court, white line quads, orange run-off, navy net with orange post caps,
## stands and a scoreboard at the far end.

const BLUE := Color("3d5fa8")
const ORANGE := Color("e2673a")
const NAVY := Color("1f2f66")
const CREAM := Color("efe2cf")
const CAP := Color("f08a2b")
const GREEN := Color("5f9a3a")
const LINE_W := 0.08

const NET_SHADER := """
shader_type spatial;
render_mode unshaded, cull_disabled;
void fragment() {
	vec2 g = fract(UV * vec2(56.0, 7.0));
	float line = step(0.8, max(g.x, g.y));
	ALBEDO = vec3(0.12, 0.17, 0.38);
	ALPHA = mix(0.22, 0.95, line);
}
"""


func build(c: CourtSpec) -> void:
	var w := c.half_w
	var l := c.half_len
	var ground := PlaneMesh.new()
	ground.size = Vector2(90, 90)
	Look.part(self, ground, ORANGE, Vector3(0, -0.02, 0), Vector3.ONE, true)
	var surf := PlaneMesh.new()
	surf.size = Vector2(w * 2.0 + 1.4, l * 2.0 + 1.6)
	Look.part(self, surf, BLUE, Vector3.ZERO, Vector3.ONE, true)

	for s in [-1.0, 1.0]:
		_line(Vector3(0, 0, s * l), Vector2(w * 2.0 + LINE_W, LINE_W))
		_line(Vector3(s * w, 0, 0), Vector2(LINE_W, l * 2.0))
		_line(Vector3(0, 0, s * l * 0.5), Vector2(w * 2.0, LINE_W))
		_line(Vector3(0, 0, s * (l - 0.15)), Vector2(LINE_W, 0.3))
	_line(Vector3.ZERO, Vector2(LINE_W, l))

	# Net: a see-through grid, a white band on top, two posts with orange caps.
	var span := w + 0.5
	var net := MeshInstance3D.new()
	var q := QuadMesh.new()
	q.size = Vector2(span * 2.0, c.net_h)
	net.mesh = q
	var sh := Shader.new()
	sh.code = NET_SHADER
	var sm := ShaderMaterial.new()
	sm.shader = sh
	net.material_override = sm
	net.position = Vector3(0, c.net_h * 0.5, 0)
	add_child(net)
	Look.part(self, Look.box(Vector3(span * 2.0, 0.07, 0.04)), Color.WHITE, Vector3(0, c.net_h, 0), Vector3.ONE, true)
	Look.part(self, Look.box(Vector3(span * 2.0, 0.01, 0.5)), Color(0.05, 0.08, 0.2, 0.2), Vector3(0, 0.012, -0.3), Vector3.ONE, true)
	for s in [-1.0, 1.0]:
		Look.part(self, Look.cyl(0.08, 0.08, c.net_h + 0.1), NAVY, Vector3(s * span, (c.net_h + 0.1) * 0.5, 0))
		Look.part(self, Look.cyl(0.11, 0.11, 0.1), CAP, Vector3(s * span, c.net_h + 0.13, 0))

	# Far end: wall, stands, scoreboard and bushes.
	var back := -(l + 4.2)
	Look.part(self, Look.box(Vector3(26, 1.0, 0.6)), NAVY, Vector3(0, 0.5, back))
	for s in [-1.0, 1.0]:
		for i in 4:
			Look.part(self, Look.box(Vector3(8.5, 0.55, 1.1)), CREAM.darkened(0.06 * (i % 2)),
				Vector3(s * 8.2, 1.25 + i * 0.55, back - 0.6 - i * 1.1))
		Look.part(self, Look.box(Vector3(8.9, 1.2, 0.3)), NAVY, Vector3(s * 8.2, 0.6, back + 0.4))
		for b in 3:
			Look.part(self, Look.sphere(1.0, 12), GREEN.darkened(0.08 * b),
				Vector3(s * (10.5 + b * 2.4), 3.4 + (b % 2) * 0.5, back - 6.5), Vector3(2.6, 2.2, 2.0))
	Look.part(self, Look.box(Vector3(5.6, 3.0, 0.6)), NAVY, Vector3(0, 2.5, back - 0.5))
	Look.part(self, Look.box(Vector3(5.8, 0.5, 0.8)), CAP, Vector3(0, 4.2, back - 0.5))
	Look.part(self, Look.box(Vector3(4.4, 1.5, 0.1)), CREAM, Vector3(0, 2.6, back - 0.15), Vector3.ONE, true)


func _line(pos: Vector3, size: Vector2) -> void:
	var m := PlaneMesh.new()
	m.size = size
	Look.part(self, m, Color.WHITE, pos + Vector3(0, 0.008, 0), Vector3.ONE, true)
