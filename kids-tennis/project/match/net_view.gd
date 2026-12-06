class_name NetView
extends Node3D
## The net, built in code: a cord mesh that hangs in a gentle curve and ripples when the
## ball hits it, navy bands along the bottom and both ends, a white headband with
## stitching and printed balls, the cable through it to a winder on each post, and the
## centre strap. The posts themselves are part of the court's baked scenery.
## The top of the net stays at `CourtSpec.net_h` all along, the height the ball
## simulation uses, so the ball is never seen to pass through the tape.

const CORD := Color(0.10, 0.14, 0.32)
const NAVY := Color("1f2f66")
const TAPE := Color("fbf7ee")
const BALL := Color("f08a2b")

const NET_SHADER := """
shader_type spatial;
render_mode unshaded, cull_disabled, depth_draw_always;
uniform vec3 cord : source_color = vec3(0.10, 0.14, 0.32);
uniform vec2 cells = vec2(120.0, 11.0);
uniform float span = 4.0;
// Ripple from the last ball into the net: x where it hit, seconds since, strength.
uniform vec3 ripple = vec3(0.0, 99.0, 0.0);
varying float v_shade;

void vertex() {
	float x = VERTEX.x;
	float y = UV.y;                       // 0 at the tape, 1 at the bottom
	// The net bellies a little away from the tape, most in the middle and low down.
	float belly = 0.05 * (1.0 - pow(x / span, 2.0)) * sin(3.14159 * y);
	float d = abs(x - ripple.x);
	float t = ripple.y;
	float wave = ripple.z * exp(-t * 2.6) * exp(-d * 1.1) * sin(d * 7.0 - t * 16.0) * sin(3.14159 * y);
	VERTEX.z += belly + wave;
	v_shade = 0.82 + 0.25 * (belly / 0.05) + 2.5 * wave;
}

void fragment() {
	vec2 c = UV * cells;
	vec2 g = abs(fract(c) - 0.5);
	vec2 aa = fwidth(c);
	float thick = 0.13;
	float lx = smoothstep(0.5 - thick - aa.x, 0.5 - thick + aa.x, g.x);
	float ly = smoothstep(0.5 - thick - aa.y, 0.5 - thick + aa.y, g.y);
	float line = max(lx, ly);
	// Cells too small to draw fade into the net's average look instead of shimmering.
	float far = smoothstep(0.35, 0.7, max(aa.x, aa.y));
	float cover = mix(line, 0.62, far);
	// Knots where cords cross catch a little light.
	float knot = lx * ly * (1.0 - far);
	ALBEDO = cord * v_shade * mix(1.08, 0.82, UV.y) + vec3(0.12) * knot;
	ALPHA = clamp(mix(0.1, 0.96, cover), 0.0, 1.0);
}
"""

var _mat: ShaderMaterial
var _ripple_t := 99.0
var _ripple_x := 0.0
var _ripple_amp := 0.0


func build(c: CourtSpec) -> void:
	var span := c.half_w + 0.5
	var top := c.net_h
	var tape_h := 0.1
	var band := 0.055

	# Cord mesh, between the bottom band and the tape.
	var y0 := band
	var y1 := top - tape_h * 0.6
	var sh := Shader.new()
	sh.code = NET_SHADER
	_mat = ShaderMaterial.new()
	_mat.shader = sh
	_mat.set_shader_parameter("cord", CORD)
	_mat.set_shader_parameter("span", span)
	_mat.set_shader_parameter("cells", Vector2(span * 2.0 / 0.07, (y1 - y0) / 0.07))
	var mi := MeshInstance3D.new()
	mi.mesh = _grid(span, y0, y1, 64, 6)
	mi.material_override = _mat
	mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	add_child(mi)

	# Bottom band and the bands down each end, laced to the posts.
	Look.part(self, Look.box(Vector3(span * 2.0, band, 0.02)), NAVY, Vector3(0, band * 0.5, 0.0))
	for q in [-1.0, 1.0]:
		Look.part(self, Look.box(Vector3(0.06, top, 0.025)), NAVY, Vector3(q * (span - 0.03), top * 0.5, 0))
		# Winder on the outside of the post, with its handle.
		var px: float = q * (span + 0.11)
		Look.part(self, Look.cyl(0.05, 0.05, 0.07, 12), Color("c8ccd8"), Vector3(px, top - 0.12, 0),
			Vector3.ONE).rotation = Vector3(0, 0, PI * 0.5)
		Look.part(self, Look.box(Vector3(0.02, 0.13, 0.02)), Color("c8ccd8"), Vector3(px + q * 0.04, top - 0.18, 0.03))
		Look.part(self, Look.sphere(0.025, 8), NAVY, Vector3(px + q * 0.05, top - 0.24, 0.05))

	# Cable from winder to winder, showing between the tape ends and the posts.
	var cable := Look.part(self, Look.cyl(0.012, 0.012, span * 2.0 + 0.2, 6), Color("3a3f52"),
		Vector3(0, top - 0.035, 0))
	cable.rotation = Vector3(0, 0, PI * 0.5)

	# Headband: white tape with thickness, a stitched seam along it, and printed balls.
	Look.part(self, Look.box(Vector3(span * 2.0 - 0.1, tape_h, 0.05)), TAPE, Vector3(0, top - tape_h * 0.5, 0))
	for side in [-1.0, 1.0]:
		Look.part(self, Look.box(Vector3(span * 2.0 - 0.14, 0.008, 0.002)), Color("c9c3b4"),
			Vector3(0, top - tape_h * 0.5 - 0.022, side * 0.026), Vector3.ONE, true)
		var n := 7
		for i in n:
			var x := lerpf(-span + 0.8, span - 0.8, float(i) / float(n - 1))
			if absf(x) < 0.3 or absf(absf(x) - span * 0.5) < 0.6:
				continue
			Look.part(self, Look.cyl(0.024, 0.024, 0.002, 12), BALL,
				Vector3(x, top - tape_h * 0.5 + 0.004, side * 0.0262), Vector3.ONE, true).rotation = Vector3(PI * 0.5, 0, 0)

	# The game's name printed on the tape, on both halves and both faces.
	for side in [-1.0, 1.0]:
		for q in [-1.0, 1.0]:
			var lb := Label3D.new()
			lb.text = "ARIANNA'S TENNIS"
			lb.font_size = 64
			lb.outline_size = 0
			lb.pixel_size = 0.0011
			lb.modulate = NAVY
			lb.shaded = false
			lb.double_sided = false
			lb.position = Vector3(q * span * 0.5, top - tape_h * 0.5 + 0.004, side * 0.0265)
			lb.rotation = Vector3(0, 0.0 if side > 0.0 else PI, 0)
			add_child(lb)

	# Centre strap pulling the tape down, with its buckle and ground anchor.
	Look.part(self, Look.box(Vector3(0.05, top - 0.02, 0.054)), TAPE, Vector3(0, (top - 0.02) * 0.5, 0))
	Look.part(self, Look.box(Vector3(0.07, 0.05, 0.06)), Color("c8ccd8"), Vector3(0, 0.22, 0))
	Look.part(self, Look.box(Vector3(0.16, 0.012, 0.1)), Color("2a3560"), Vector3(0, 0.006, 0))


## A grid in x (-span..span) and y (y0..y1), UV.x along it and UV.y from the top down.
func _grid(span: float, y0: float, y1: float, nx: int, ny: int) -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	for j in ny + 1:
		for i in nx + 1:
			var u := float(i) / nx
			var v := float(j) / ny
			st.set_uv(Vector2(u, v))
			st.add_vertex(Vector3(lerpf(-span, span, u), lerpf(y1, y0, v), 0.0))
	for j in ny:
		for i in nx:
			var a := j * (nx + 1) + i
			st.add_index(a)
			st.add_index(a + 1)
			st.add_index(a + nx + 1)
			st.add_index(a + 1)
			st.add_index(a + nx + 2)
			st.add_index(a + nx + 1)
	return st.commit()


## The ball went into the net at `x`: the cords ripple out from there.
func hit(x: float, strength := 1.0) -> void:
	_ripple_x = x
	_ripple_t = 0.0
	_ripple_amp = 0.06 * strength


func _process(dt: float) -> void:
	if _ripple_t < 3.0:
		_ripple_t += dt
		_mat.set_shader_parameter("ripple", Vector3(_ripple_x, _ripple_t, _ripple_amp))
