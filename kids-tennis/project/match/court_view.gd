class_name CourtView
extends Node3D
## A court and everything around it. The playing surface and its lines are one plane
## with art/courts/court.gdshader; the scenery (stands, fans, scoreboard, trees, the
## beach) is one baked model per court from blender/make_courts.py with
## art/courts/prop.gdshader; the net is drawn here.

const COURTS := {
	"stadium": {
		"title": "Stadium", "surface": Color("3d5fa8"), "outer": Color("3a5aa0"),
		"far": Color("e2673a"), "sky": Color("78c0f2"),
		"board_at": Vector3(0, 2.55, -10.43), "board_size": 0.0115, "board_ink": Color("1f2f66"),
	},
	"beach": {
		"title": "Beach", "surface": Color("2f9fae"), "outer": Color("2b93a1"),
		"far": Color("f2d49b"), "sky": Color("86cdf5"),
		"board_at": Vector3(0, 2.85, -10.40), "board_size": 0.0085, "board_ink": Color("c0392b"),
	},
}

const NAVY := Color("1f2f66")

const NET_SHADER := """
shader_type spatial;
render_mode unshaded, cull_disabled;
uniform vec3 cord : source_color = vec3(0.12, 0.17, 0.38);
void fragment() {
	vec2 cells = UV * vec2(64.0, 8.0);
	vec2 g = abs(fract(cells) - 0.5);
	vec2 aa = fwidth(cells) * 1.5;
	float line = max(smoothstep(0.5 - 0.12 - aa.x, 0.5 - 0.12 + aa.x, g.x),
		smoothstep(0.5 - 0.12 - aa.y, 0.5 - 0.12 + aa.y, g.y));
	// Darker towards the bottom, where the net hangs heavier.
	ALBEDO = cord * mix(0.85, 1.1, UV.y);
	ALPHA = mix(0.16, 0.95, line);
}
"""

var court_id := "stadium"
var _props_mat: ShaderMaterial
var _surface_mat: ShaderMaterial
var _board: Label3D
var _sea_mat: ShaderMaterial
var _cheer := 0.0

static var _prop_shader: Shader


func build(c: CourtSpec, id := "stadium") -> void:
	court_id = id if COURTS.has(id) else "stadium"
	var info: Dictionary = COURTS[court_id]
	var w := c.half_w
	var l := c.half_len

	# Far ground beyond the baked scenery, and the sea at the beach.
	var far := PlaneMesh.new()
	far.size = Vector2(400, 400)
	Look.part(self, far, info.far, Vector3(0, -0.06, 0), Vector3.ONE, true)
	if court_id == "beach":
		_add_sea()

	# Scenery.
	if _prop_shader == null:
		_prop_shader = load("res://art/courts/prop.gdshader")
	_props_mat = ShaderMaterial.new()
	_props_mat.shader = _prop_shader
	var scene: PackedScene = load("res://art/courts/%s.glb" % court_id)
	var props := scene.instantiate()
	add_child(props)
	for m in props.find_children("*", "MeshInstance3D", true, false):
		(m as MeshInstance3D).material_override = _props_mat
		(m as MeshInstance3D).cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		(m as MeshInstance3D).extra_cull_margin = 1.0

	# Playing surface with its lines.
	var surf := PlaneMesh.new()
	surf.size = Vector2(w * 2.0 + 1.4, l * 2.0 + 1.6)
	var mi := MeshInstance3D.new()
	mi.mesh = surf
	mi.position.y = 0.004
	_surface_mat = ShaderMaterial.new()
	_surface_mat.shader = load("res://art/courts/court.gdshader")
	_surface_mat.set_shader_parameter("surface", info.surface)
	_surface_mat.set_shader_parameter("outer", info.outer)
	_surface_mat.set_shader_parameter("half_w", w)
	_surface_mat.set_shader_parameter("half_l", l)
	mi.material_override = _surface_mat
	mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	add_child(mi)

	# Net: a see-through mesh between the posts, a white tape along the top.
	var span := w + 0.5
	var net := MeshInstance3D.new()
	var q := QuadMesh.new()
	q.size = Vector2(span * 2.0, c.net_h - 0.04)
	net.mesh = q
	var sh := Shader.new()
	sh.code = NET_SHADER
	var sm := ShaderMaterial.new()
	sm.shader = sh
	net.material_override = sm
	net.position = Vector3(0, (c.net_h - 0.04) * 0.5, 0)
	net.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	add_child(net)
	Look.part(self, Look.box(Vector3(span * 2.0, 0.08, 0.05)), Color("fbf7ee"), Vector3(0, c.net_h - 0.02, 0), Vector3.ONE, true)
	Look.part(self, Look.box(Vector3(0.05, c.net_h, 0.03)), Color("fbf7ee"), Vector3(0, c.net_h * 0.5, 0), Vector3.ONE, true)

	# The score on the scoreboard.
	_board = Label3D.new()
	_board.text = "0 - 0"
	_board.font_size = 160
	_board.outline_size = 0
	_board.pixel_size = info.board_size
	_board.modulate = info.board_ink
	_board.position = info.board_at
	_board.shaded = false
	_board.double_sided = false
	_board.no_depth_test = false
	add_child(_board)


func sky_color() -> Color:
	return COURTS[court_id].sky


func set_score(p: Array) -> void:
	if _board != null:
		_board.text = "%d - %d" % [p[0], p[1]]


## Shows the score on the scoreboard only when all of it is below the HUD's score strip
## (`top`, a share of the screen height); half hidden, it looked like a second score.
func fit_board(cam: CameraRig, top: float) -> void:
	if _board != null:
		_board.visible = cam.screen_y(_board.position + Vector3(0, 0.7, 0)) > top


## The crowd jumps for a moment.
func cheer(amount := 1.0) -> void:
	_cheer = maxf(_cheer, amount)


## The box a serve must land in (x0, z0, x1, z1), or glow 0 to hide it.
func set_serve_box(rect: Vector4, glow: float) -> void:
	_surface_mat.set_shader_parameter("glow_rect", rect)
	_surface_mat.set_shader_parameter("glow", glow)


func _process(dt: float) -> void:
	if _cheer > 0.0:
		_cheer = maxf(0.0, _cheer - dt * 0.6)
		_props_mat.set_shader_parameter("cheer", minf(1.0, _cheer * 1.5))


func _add_sea() -> void:
	var sea := PlaneMesh.new()
	sea.size = Vector2(300, 140)
	sea.subdivide_width = 1
	sea.subdivide_depth = 1
	var mi := MeshInstance3D.new()
	mi.mesh = sea
	mi.position = Vector3(0, -0.03, -16.6 - 70.0)
	var s := Shader.new()
	s.code = """
shader_type spatial;
render_mode unshaded;
varying vec3 wp;
void vertex() { wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; }
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
	vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
	return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
void fragment() {
	float d = -16.6 - wp.z;              // metres out from the shore
	vec3 shallow = vec3(0.36, 0.80, 0.82);
	vec3 deep = vec3(0.13, 0.52, 0.78);
	vec3 col = mix(shallow, deep, smoothstep(0.0, 9.0, d));
	float n = noise(vec2(wp.x * 0.35 + TIME * 0.15, wp.z * 0.9 - TIME * 0.2));
	float waves = smoothstep(0.62, 0.7, n) * smoothstep(30.0, 4.0, d);
	col = mix(col, vec3(0.9, 0.97, 1.0), waves * 0.35);
	// Foam where the water meets the sand, moving in and out.
	float edge = 0.6 + 0.35 * sin(TIME * 0.8 + wp.x * 0.25);
	float foam = smoothstep(edge + 0.5, edge, d) * (0.75 + 0.25 * noise(vec2(wp.x * 2.0, TIME)));
	col = mix(col, vec3(1.0), foam);
	ALBEDO = col;
}
"""
	_sea_mat = ShaderMaterial.new()
	_sea_mat.shader = s
	mi.material_override = _sea_mat
	add_child(mi)
