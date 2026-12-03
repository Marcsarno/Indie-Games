class_name Hud
extends CanvasLayer
## Score strip, messages, special gauge, and the Tap to Play and results overlays.
## Built from Control nodes in code; almost no text, large targets.

const NAVY := Color("1f2f66")
const CORAL := Color("f0604d")
const GOLD := Color("ffd23f")


class Paint:
	extends Control
	var fn: Callable

	func _draw() -> void:
		if fn.is_valid():
			fn.call(self)


var points: Array[int] = [0, 0]
var gauge := 0.0
var charges := 0
var stars := 0

var _root: Control
var _paint: Paint
var _score: Array[Label] = []
var _msg: Label
var _flash: Label
var _hint: Label
var _dbg: Label
var _shade: ColorRect
var _title: Label
var _sub: Label
var _foot: Label
var _star_paint: Paint
var _t := 0.0


func _ready() -> void:
	_root = Control.new()
	_root.set_anchors_preset(Control.PRESET_FULL_RECT)
	_root.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(_root)
	_paint = Paint.new()
	_paint.fn = _draw_hud
	_paint.set_anchors_preset(Control.PRESET_FULL_RECT)
	_paint.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_root.add_child(_paint)
	for i in 2:
		_score.append(_label(76, Color.WHITE, NAVY))
	_msg = _label(120, Color.WHITE, NAVY)
	_flash = _label(64, GOLD, NAVY)
	_hint = _label(60, Color.WHITE, NAVY)
	_dbg = _label(20, Color(1, 1, 1, 0.75), Color(0, 0, 0, 0.5), 4)
	_dbg.horizontal_alignment = HORIZONTAL_ALIGNMENT_LEFT
	_shade = ColorRect.new()
	_shade.color = Color(0.06, 0.1, 0.28, 0.45)
	_shade.set_anchors_preset(Control.PRESET_FULL_RECT)
	_shade.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_root.add_child(_shade)
	_star_paint = Paint.new()
	_star_paint.fn = _draw_stars
	_star_paint.set_anchors_preset(Control.PRESET_FULL_RECT)
	_star_paint.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_root.add_child(_star_paint)
	_title = _label(104, Color.WHITE, NAVY)
	_sub = _label(40, Color.WHITE, NAVY, 8)
	_foot = _label(64, GOLD, NAVY)
	_msg.modulate.a = 0.0
	_flash.modulate.a = 0.0
	get_viewport().size_changed.connect(_layout)
	WebPlatform.insets_changed.connect(_layout)
	_layout()
	hide_overlay()


func _label(size: int, color: Color, outline: Color, outline_px := 14) -> Label:
	var l := Label.new()
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_color", color)
	l.add_theme_color_override("font_outline_color", outline)
	l.add_theme_constant_override("outline_size", outline_px)
	l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	l.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_root.add_child(l)
	return l


func _size() -> Vector2:
	return get_viewport().get_visible_rect().size


func _row(l: Label, y: float, h: float) -> void:
	var v := _size()
	l.position = Vector2(0, y - h * 0.5)
	l.size = Vector2(v.x, h)
	l.pivot_offset = l.size * 0.5


func _layout() -> void:
	var v := _size()
	var top := WebPlatform.top + 74.0
	for i in 2:
		var cx := v.x * 0.5 + (-105.0 if i == 0 else 105.0)
		_score[i].position = Vector2(cx - 60, top - 60)
		_score[i].size = Vector2(120, 120)
	_row(_msg, v.y * 0.36, 160)
	_row(_flash, v.y * 0.62, 90)
	_row(_hint, v.y * 0.74, 90)
	_row(_title, v.y * 0.3, 260)
	_row(_sub, v.y * 0.86, 120)
	_row(_foot, v.y * 0.66, 100)
	_dbg.position = Vector2(14, v.y - WebPlatform.bottom - 34)
	_dbg.size = Vector2(v.x, 28)
	_paint.queue_redraw()
	_star_paint.queue_redraw()


func _process(dt: float) -> void:
	_t += dt
	if _foot.visible:
		_foot.scale = Vector2.ONE * (1.0 + sin(_t * 4.0) * 0.05)
	if charges > 0:
		_paint.queue_redraw()


func set_score(p: Array[int]) -> void:
	points = p.duplicate()
	for i in 2:
		_score[i].text = str(points[i])
	_paint.queue_redraw()


func set_gauge(g: float, c: int) -> void:
	gauge = g
	charges = c
	_paint.queue_redraw()


func set_hint(t: String) -> void:
	_hint.text = t


func set_debug(t: String) -> void:
	_dbg.text = t


func _pop(l: Label, text: String, color: Color, hold: float) -> void:
	l.text = text
	l.add_theme_color_override("font_color", color)
	l.modulate.a = 1.0
	l.scale = Vector2.ONE * 0.4
	var tw := create_tween()
	tw.tween_property(l, "scale", Vector2.ONE, 0.18).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
	tw.tween_interval(hold)
	tw.tween_property(l, "modulate:a", 0.0, 0.25)


func message(text: String, color := Color.WHITE) -> void:
	_pop(_msg, text, color, 1.0)


func flash(text: String, color := GOLD) -> void:
	_pop(_flash, text, color, 0.35)


func show_overlay(title: String, foot: String, sub: String, star_count: int) -> void:
	_shade.visible = true
	_title.visible = true
	_foot.visible = true
	_sub.visible = true
	_title.text = title
	_foot.text = foot
	_sub.text = sub
	stars = star_count
	_star_paint.visible = star_count > 0
	_star_paint.queue_redraw()
	_hint.text = ""


func hide_overlay() -> void:
	for n: Control in [_shade, _title, _foot, _sub, _star_paint]:
		n.visible = false


func _draw_hud(c: Control) -> void:
	var v := _size()
	var top := WebPlatform.top + 74.0
	c.draw_circle(Vector2(v.x * 0.5 - 105, top), 62, Color.WHITE)
	c.draw_circle(Vector2(v.x * 0.5 - 105, top), 55, CORAL)
	c.draw_circle(Vector2(v.x * 0.5 + 105, top), 62, Color.WHITE)
	c.draw_circle(Vector2(v.x * 0.5 + 105, top), 55, Color("2b2d42"))
	c.draw_rect(Rect2(v.x * 0.5 - 14, top - 5, 28, 10), Color.WHITE)
	# Special gauge: a ring that fills, with a dot for each stored charge.
	var g := Vector2(v.x * 0.5, v.y - WebPlatform.bottom - 96.0)
	var glow := 0.5 + 0.5 * sin(_t * 6.0)
	c.draw_arc(g, 46, 0, TAU, 48, Color(0.1, 0.15, 0.35, 0.55), 16, true)
	if gauge > 0.01:
		c.draw_arc(g, 46, -PI / 2, -PI / 2 + TAU * clampf(gauge, 0, 1), 48, GOLD, 12, true)
	for i in 2:
		var p := g + Vector2(-16 + i * 32, 0)
		c.draw_circle(p, 13, Color(0.1, 0.15, 0.35, 0.7))
		if i < charges:
			c.draw_circle(p, 10 + glow * 2.0, GOLD.lerp(Color.WHITE, glow * 0.5))


func _draw_stars(c: Control) -> void:
	var v := _size()
	for i in 3:
		var center := Vector2(v.x * 0.5 + (i - 1) * 150.0, v.y * 0.47 - (30.0 if i == 1 else 0.0))
		var pts := PackedVector2Array()
		for k in 10:
			var r := 66.0 if k % 2 == 0 else 28.0
			var a := -PI / 2 + k * TAU / 10.0
			pts.append(center + Vector2(cos(a), sin(a)) * r)
		c.draw_colored_polygon(pts, GOLD if i < stars else Color(1, 1, 1, 0.25))
		pts.append(pts[0])
		c.draw_polyline(pts, NAVY, 6.0, true)
