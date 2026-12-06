class_name Hud
extends CanvasLayer
## Score strip, messages, special gauge, and the Tap to Play and results overlays.
## Built from Control nodes in code; almost no text, large targets.

const NAVY := Color("1f2f66")
const CORAL := Color("f0604d")
const GOLD := Color("ffd23f")
## Picker arrows: distance from the screen edge, and height as a fraction of the screen.
const ARROW_X := 84.0
const ARROW_Y := 0.46
const GREEN := Color("9be36b")
const PANEL := Color(0.11, 0.17, 0.42, 0.97)
## Joystick: how far the knob travels, in canvas pixels.
const STICK_R := 84.0
const MOVE_TEXT := {
	"auto": ["AUTO", "Runs to the ball by itself. You just swipe!"],
	"tap": ["TAP", "Tap the court to run there. Swipe to hit."],
	"stick": ["STICK", "Drag the stick to run. Swipe to hit."],
}


class Paint:
	extends Control
	var fn: Callable

	func _draw() -> void:
		if fn.is_valid():
			fn.call(self)


var points: Array[int] = [0, 0]
var gauge := 0.0
## The super shot (match.gd): `charges` is 1 when the meter is full. `super_window` runs
## from 1 down to 0 while the SUPER button can be tapped (below 0: no ball to use it on).
## `super_fx` darkens the screen's edges and draws speed lines (0 to 1).
var super_window := -1.0
var super_fx := 0.0
var super_col := Color("ff5fa2")
var _white := 0.0
var _fx_paint: Paint
var names: Array = ["", ""]
var hint_icon := ""
## The run arrow: -1 or 1 (0 hides it), drawn beside `run_at` (her head on screen);
## `run_tip` adds a finger showing the sideways swipe, for her first few runs.
var run_dir := 0
## The glowing line that follows her swiping finger: [position, time] pairs.
var _trail: Array = []
const TRAIL_LIFE := 0.35
## The timing meter (Match._update_meter): {dt, e, l, qs, phase, swung, aim, aim_at, run,
## serve}, empty when no ball is coming to her. `_mark` is her last swipe on it.
var meter := {}
var _mark := {}
## The meter sits on the court just under the spot she has to get to (her request: "it
## should move to the appropriate place where you have to go to hit"), below her feet,
## where the ball never flies, and glides there as the spot changes. It is symmetric: the
## perfect moment is its middle (before, the gold sat 70% along and a swipe with the ball
## in the middle was 0.3 s early).
const METER_W := 380.0
const METER_H := 32.0
## Below the spot's feet by this much, kept this far above the bottom edge (clear of the
## SUPER button and the home bar).
const METER_BELOW := 140.0
const METER_BOTTOM := 250.0
## Seconds of "wait" shown before the window opens.
const METER_PRE := 0.2
const MARK_T := 1.1
const METER_WORDS := {"perfect": ["PERFECT!", "ffd23f"], "good": ["GOOD!", "6be36b"], "early": ["EARLY", "ffffff"],
	"late": ["LATE", "ffffff"], "too early": ["TOO EARLY!", "ffa04d"], "too late": ["TOO LATE!", "ffa04d"],
	"run first": ["RUN FIRST!", "ffa04d"], "wrong way": ["WRONG WAY!", "ff6b5a"]}
## The meter as last shown, for a swipe made just after it went (TOO LATE!).
var _last_meter := {}
## The meter's centre on screen, gliding towards where it should be (x < 0: not placed).
var _meter_c := Vector2(-1, -1)
var run_at := Vector2.ZERO
var run_tip := false
## Falling confetti: [pos, vel, angle, spin, colour, size] per piece.
var _conf: Array = []
## Seconds since the results came up, for the stars popping in one by one.
var _stars_t := 99.0
var _stars_popped := 0
## Canvas point the "tapat" and "stick" hint fingers use (the standing ring).
var hint_at := Vector2.ZERO
## Height of the hint word ("TAP!"), as a share of the screen: above the near player.
const HINT_Y := 0.52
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
var _picker := false
var _pick: Dictionary = {}
var _pick_paint: Paint
var _pick_name: Label
var _t := 0.0
## The controls menu is up: every touch belongs to it.
var options_open := false
var reset_armed := false
var _opt_in_match := false
var _opt_first := false
var _opt_reset_done := false
var _opt_paint: Paint
## A match is on: the pause button and (in stick mode) the joystick are drawn.
var _play := false
var _stick := Vector2.ZERO
## Where the floating joystick's base is while held, or x < 0 at its home spot.
var stick_at := Vector2(-1, -1)
var _ladder := {}
## On the title: {need: stars for a locked character (0 if unlocked), court: name,
## court_need: stars for a locked court}.
var _lock := {}
var _home_btn := false
## The match-end screen (phase 3, her playtest: "buttons for going forward to the next match
## less confusing", "an animation of climbing the ladder"): `ladder` (the opponents'
## ids, bottom rung first), `me`, `from` (the rung she played on), `to` (where she goes:
## from + 1 after a win, the top for a champion, `from` after a loss), `button` (its
## words) and `face` (the face on the button). Empty when there is no ladder to show.
var _end := {}
var _end_t := 0.0
## The opponent's card as a match starts (`show_intro`): {id, rank, t}. Empty when none.
var _intro := {}
## How long the card holds before it slides away (the camera swoops back then).
const INTRO_HOLD := 2.3
var _portraits := {}
## When she climbs (seconds after the screen opens) and for how long.
const CLIMB_AT := 1.3
const CLIMB_T := 1.0
## Her rank badge's pop as her number changes (0 to 1, while drawing her row).
var _rank_pop := 0.0


func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	_root = Control.new()
	_root.set_anchors_preset(Control.PRESET_FULL_RECT)
	_root.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(_root)
	_fx_paint = Paint.new()
	_fx_paint.fn = _draw_fx
	_fx_paint.set_anchors_preset(Control.PRESET_FULL_RECT)
	_fx_paint.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_root.add_child(_fx_paint)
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
	_pick_paint = Paint.new()
	_pick_paint.fn = _draw_picker
	_pick_paint.set_anchors_preset(Control.PRESET_FULL_RECT)
	_pick_paint.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_root.add_child(_pick_paint)
	_pick_name = _label(56, GOLD, NAVY, 12)
	_title = _label(104, Color.WHITE, NAVY)
	_sub = _label(40, Color.WHITE, NAVY, 8)
	_foot = _label(64, GOLD, NAVY)
	_opt_paint = Paint.new()
	_opt_paint.fn = _draw_options
	_opt_paint.set_anchors_preset(Control.PRESET_FULL_RECT)
	_opt_paint.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_opt_paint.visible = false
	_root.add_child(_opt_paint)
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
	# Between the net and the hint, so PERFECT! and a tip never sit on top of each other
	# (the timing meter sits under both).
	_row(_flash, v.y * 0.43, 90)
	_row(_hint, v.y * HINT_Y, 90)
	var lad := _end.has("ladder")
	_title.add_theme_font_size_override("font_size", 62 if _picker else (88 if lad else 104))
	# With the ladder the title goes under the score pucks (they end 134 px below the inset).
	_row(_title, (v.y * 0.105 if _picker else (WebPlatform.top + 205.0 if lad else v.y * 0.3)), 260)
	_row(_sub, (v.y * 0.955 if _picker else (WebPlatform.top + 378.0 if lad else v.y * 0.6)), 120)
	_row(_foot, v.y * (0.895 if _picker else 0.66), 100)
	_row(_pick_name, v.y * 0.675, 80)
	_pick_paint.queue_redraw()
	_dbg.position = Vector2(14, v.y - WebPlatform.bottom - 34)
	_dbg.size = Vector2(v.x, 28)
	_paint.queue_redraw()
	_star_paint.queue_redraw()
	_opt_paint.queue_redraw()


func _process(dt: float) -> void:
	_t += dt
	if super_fx > 0.01 or _white > 0.0:
		_white = maxf(0.0, _white - dt / maxf(Engine.time_scale, 0.01) * 2.2)
		_fx_paint.queue_redraw()
	if _foot.visible:
		_foot.scale = Vector2.ONE * (1.0 + sin(_t * 4.0) * 0.05)
	if charges > 0:
		_paint.queue_redraw()
	if _picker:
		_pick_paint.queue_redraw()
	if hint_icon != "" or run_dir != 0:
		_paint.queue_redraw()
	if not _intro.is_empty():
		var was_i := float(_intro.t)
		_intro.t = was_i + dt
		for cue: Array in [[0.0, "card_whoosh", 0.0], [0.14, "card_slam", 0.0], [0.55, "sparkle", 0.0]]:
			if was_i <= float(cue[0]) and float(_intro.t) > float(cue[0]):
				Sfx.play(cue[1], cue[2])
		if float(_intro.t) > INTRO_HOLD + 0.4:
			_intro = {}
		_paint.queue_redraw()
	if meter.is_empty() and _mark.is_empty():
		_meter_c = Vector2(-1, -1)
	elif _meter_c.x < 0.0:
		_meter_c = _meter_goal()
	else:
		var real_dt := dt / maxf(Engine.time_scale, 0.01)
		_meter_c = _meter_c.lerp(_meter_goal(), 1.0 - exp(-9.0 * real_dt))
	if not _mark.is_empty():
		_mark.t = float(_mark.t) + dt / maxf(Engine.time_scale, 0.01)
		if float(_mark.t) > MARK_T:
			_mark = {}
		_paint.queue_redraw()
	if not _trail.is_empty():
		while not _trail.is_empty() and _t - float(_trail[0][1]) > TRAIL_LIFE:
			_trail.pop_front()
		_paint.queue_redraw()
	if not _end.is_empty() and _end_t < 6.0:
		var was := _end_t
		_end_t += dt
		_star_paint.queue_redraw()
		# A rising sound as she climbs, a pop as the buttons come.
		if _end.has("ladder") and _end.to != _end.from and was < CLIMB_AT and _end_t >= CLIMB_AT:
			Sfx.play("climb")
		var stamp := CLIMB_AT + CLIMB_T * 0.55
		if _end.has("ladder") and _end.to != _end.from and was < stamp and _end_t >= stamp:
			Sfx.play("rank_up")
			confetti(90)
		if was < _buttons_at() and _end_t >= _buttons_at():
			Sfx.play("ui_pop")
	if not _end.is_empty() and _end_t >= _buttons_at():
		_star_paint.queue_redraw()
	if _star_paint.visible and (_stars_t < 3.0 or not _conf.is_empty()):
		_stars_t += dt
		while _stars_popped < stars and _stars_t >= _pop_at(_stars_popped):
			_stars_popped += 1
			Sfx.play("star_%d" % clampi(_stars_popped, 1, 3))
		var v := _size()
		for piece: Array in _conf:
			piece[1].y += 900.0 * dt
			piece[1].x *= 1.0 - 1.5 * dt
			piece[1].y = minf(piece[1].y, 520.0)
			piece[0] += piece[1] * dt + Vector2(sin(_t * 3.0 + piece[2]) * 40.0 * dt, 0)
			piece[2] += piece[3] * dt
		_conf = _conf.filter(func(q: Array) -> bool: return q[0].y < v.y + 40.0)
		_star_paint.queue_redraw()


func set_score(p: Array[int]) -> void:
	points = p.duplicate()
	for i in 2:
		_score[i].text = str(points[i])
	_paint.queue_redraw()


## The players' names under the score.
func set_names(n: Array) -> void:
	names = n.duplicate()
	_paint.queue_redraw()


func set_gauge(g: float, c: int) -> void:
	gauge = g
	charges = c
	_paint.queue_redraw()


## A point of the swiping finger (`first` when it touches down).
func trail_point(pos: Vector2, first: bool) -> void:
	if not _play or options_open:
		return
	if first:
		_trail.clear()
	_trail.append([pos, _t])
	_paint.queue_redraw()


## A comet that follows the finger and fades: gold glow, white core, thick at the newest end.
func _draw_trail(c: Control) -> void:
	var n := _trail.size()
	if n < 2:
		if n == 1:
			c.draw_circle(_trail[0][0], 16.0, Color(1, 1, 1, 0.5))
		return
	for i in range(1, n):
		var a: Vector2 = _trail[i - 1][0]
		var b: Vector2 = _trail[i][0]
		var age := (_t - float(_trail[i][1])) / TRAIL_LIFE
		var k := float(i) / float(n - 1)
		var alpha := clampf(1.0 - age, 0.0, 1.0)
		c.draw_line(a, b, Color(GOLD, 0.45 * alpha), 10.0 + 34.0 * k, true)
		c.draw_line(a, b, Color(1, 1, 1, 0.9 * alpha), 4.0 + 14.0 * k, true)
	c.draw_circle(_trail[n - 1][0], 14.0, Color(1, 1, 1, 0.9))


func set_meter(m: Dictionary) -> void:
	if m.is_empty() and meter.is_empty():
		return
	meter = m
	if not m.is_empty():
		_last_meter = m
	_paint.queue_redraw()


## Her swipe on the meter: `dt` seconds after the ideal moment, and what it was
## (a key of METER_WORDS).
func meter_mark(dt: float, label: String) -> void:
	_mark = {"dt": dt, "label": label, "t": 0.0, "m": (meter if not meter.is_empty() else _last_meter).duplicate()}
	_paint.queue_redraw()


func meter_rect() -> Rect2:
	var c := _meter_c if _meter_c.x >= 0.0 else _meter_goal()
	return Rect2(c.x - METER_W * 0.5, c.y - METER_H * 0.5, METER_W, METER_H)


## Where the meter should be: under the spot she has to reach, kept on screen with room
## for the round button at either end.
func _meter_goal() -> Vector2:
	var v := _size()
	var m: Dictionary = meter
	if m.is_empty() and not _mark.is_empty():
		m = _mark.m
	var at: Vector2 = m.get("at", Vector2(v.x * 0.5, v.y * 0.7))
	var x := clampf(at.x, METER_W * 0.5 + 66.0, v.x - METER_W * 0.5 - 66.0)
	var y := clampf(at.y + METER_BELOW, v.y * 0.5, v.y - WebPlatform.bottom - METER_BOTTOM)
	return Vector2(x, y)


## Seconds either side of the middle (the perfect moment) that the bar shows.
func _meter_half(e: float, l: float) -> float:
	return maxf(e, l) + METER_PRE


func _meter_x(r: Rect2, e: float, l: float, dt: float) -> float:
	var half := _meter_half(e, l)
	return r.position.x + r.size.x * clampf(0.5 + dt / (2.0 * half), 0.0, 1.0)


## A bar for the swing window, the perfect moment in its middle: dark while it is too
## early, pale green for an OK hit, green for GOOD, gold for PERFECT with notches pointing
## at it, red once it is too late; a ball slides along it in time with the real ball.
## Above it what to do now (or what her swipe was); at the end on the swipe's side a round
## button pointing the way; after a swipe, a tick where it began.
func _draw_meter(c: Control) -> void:
	var on := not meter.is_empty()
	var marked := not _mark.is_empty() and not (_mark.m as Dictionary).is_empty()
	if not on and not marked:
		return
	# A swipe too early, or before running to a wide ball, does not count: once that has
	# passed (the window opens, she has run), the live prompt is back (she can still
	# swipe), with her tick left on the bar.
	var lab := String(_mark.label) if marked else ""
	var show_mark := marked and not (on and not bool(meter.swung) and (
		(lab == "too early" and String(meter.phase) != "too early") or (lab == "run first" and int(meter.run) == 0)))
	var m: Dictionary = meter if on else _mark.m
	var r := meter_rect()
	var e := float(m.e)
	var l := float(m.l)
	var qs := float(m.qs)
	var g := HitResolver.GOOD_T * qs
	var p := HitResolver.PERFECT_T * qs
	var a := 1.0 if on else clampf((MARK_T - float(_mark.t)) / 0.35, 0.0, 1.0)
	var y0 := r.position.y
	var h := r.size.y
	var cy := y0 + h * 0.5
	var rad := int(h * 0.5)
	var ph := String(m.get("phase", ""))
	var live := on and not show_mark and not bool(m.swung)
	# The bar: a soft shadow, a navy rim, a dark track.
	_box(c, Rect2(r.position + Vector2(0, 7), r.size).grow(9), Color(0, 0, 0, 0.22 * a), rad + 9)
	_box(c, r.grow(8), Color(NAVY, 0.92 * a), rad + 8)
	_box(c, r, Color(0.2, 0.25, 0.42, a), rad)
	var x_open := _meter_x(r, e, l, -e)
	var x_shut := _meter_x(r, e, l, l)
	var x_mid := _meter_x(r, e, l, 0.0)
	# Too late: red to the end (the window can shut early, before a second bounce).
	if x_shut < r.end.x - 1.0:
		_box(c, Rect2(x_shut - rad, y0, r.end.x - x_shut + rad, h), Color(0.85, 0.3, 0.3, 0.55 * a), rad)
	c.draw_rect(Rect2(x_open, y0, x_shut - x_open, h), Color(0.58, 0.86, 0.58, 0.6 * a))
	var xg0 := _meter_x(r, e, l, -g)
	var xg1 := _meter_x(r, e, l, minf(g, l))
	c.draw_rect(Rect2(xg0, y0, xg1 - xg0, h), Color(0.22, 0.8, 0.3, a))
	# A shine along the top.
	c.draw_line(Vector2(r.position.x + rad, y0 + 5), Vector2(r.end.x - rad, y0 + 5), Color(1, 1, 1, 0.16 * a), 3.0)
	# PERFECT: gold in the middle, taller than the bar, with a notch above and below
	# pointing at it; it glows while the ball is close.
	var xp0 := _meter_x(r, e, l, -p)
	var xp1 := _meter_x(r, e, l, minf(p, l))
	var near := live and absf(float(m.dt)) < g
	if near:
		var gl := 0.35 + 0.25 * sin(_t * 14.0)
		_box(c, Rect2(xp0, y0 - 8, xp1 - xp0, h + 16).grow(7), Color(GOLD, gl * a), 10)
	_box(c, Rect2(xp0, y0 - 7, xp1 - xp0, h + 14).grow(3), Color(NAVY, a), 6)
	_box(c, Rect2(xp0, y0 - 7, xp1 - xp0, h + 14), Color(GOLD, a), 4)
	for s2: float in [-1.0, 1.0]:
		var tip := Vector2(x_mid, cy + s2 * (h * 0.5 + 12.0))
		var base_y := tip.y + s2 * 20.0
		c.draw_colored_polygon(PackedVector2Array([tip + Vector2(0, -s2 * 4.0), Vector2(x_mid - 17, base_y + s2 * 3.0),
			Vector2(x_mid + 17, base_y + s2 * 3.0)]), Color(NAVY, a))
		c.draw_colored_polygon(PackedVector2Array([tip, Vector2(x_mid - 12, base_y), Vector2(x_mid + 12, base_y)]),
			Color(GOLD, a))
	# What to do now (or, after a swipe, what it was), above the bar.
	var word := ""
	var col := Color.WHITE
	var size := 44
	if show_mark:
		var w: Array = METER_WORDS.get(String(_mark.label), ["", "ffffff"])
		word = w[0]
		col = Color(String(w[1]))
		size = int(lerpf(64.0, 48.0, clampf(float(_mark.t) / 0.18, 0.0, 1.0)))
	elif live:
		if int(m.run) != 0:
			word = "RUN!"
			col = Color("ffa04d")
		else:
			match ph:
				"too early":
					word = "WAIT..."
				"early":
					word = "READY..."
				"good":
					word = "SWIPE!"
					col = Color("6be36b")
				"perfect":
					word = "NOW!"
					col = GOLD
					size = 58
				"late":
					word = "QUICK!"
					col = Color("ffa04d")
	if word != "":
		_txt(c, Rect2(r.position.x - 80.0, y0 - 78.0, r.size.x + 160.0, 60.0), word, size, Color(col, a),
			HORIZONTAL_ALIGNMENT_CENTER, 12)
	# Which way, as one big round button at the end of the bar on that side: the swipe to
	# make now. Its colour is the timing: grey while too early, white when READY, green
	# while a swipe hits, gold on NOW!. UP on a serve; RUN (orange) towards a wide ball; red,
	# pointing the right way, after a swipe the wrong way.
	var serve := bool(m.get("serve", false))
	var sd := int(m.get("side", 1))
	if sd == 0:
		sd = 1
	var bdir := Vector2.ZERO
	var bname := ""
	var bcol := Color.WHITE
	var bk := 1.0
	var pulse := false
	if live and ph != "too late":
		if int(m.run) != 0:
			bdir = Vector2(signf(float(m.run)), 0)
			bname = "RUN"
			bcol = Color("ffa04d")
			pulse = true
		else:
			bdir = Vector2(0, -1) if serve else Vector2(sd, 0)
			bname = "UP" if serve else ("FOREHAND" if sd > 0 else "BACKHAND")
			match ph:
				"too early":
					bk = 0.55
				"good", "late":
					bcol = Color("6be36b")
					pulse = true
				"perfect":
					bcol = GOLD
					pulse = true
	elif show_mark and String(_mark.label) == "wrong way":
		bdir = Vector2(sd, 0)
		bname = "FOREHAND" if sd > 0 else "BACKHAND"
		bcol = Color("ff6b5a")
		bk = a
		pulse = fmod(float(_mark.t), 0.3) < 0.15
	if bdir != Vector2.ZERO:
		var side_x := bdir.x if bdir.x != 0.0 else 1.0
		var bc := Vector2(r.end.x + 14.0 if side_x > 0.0 else r.position.x - 14.0, cy)
		var br := 38.0 * (1.0 + (0.12 * absf(sin(_t * 9.0)) if pulse else 0.0))
		c.draw_circle(bc + Vector2(0, 5), br + 7.0, Color(0, 0, 0, 0.22 * bk))
		c.draw_circle(bc, br + 6.0, Color(NAVY, bk))
		c.draw_circle(bc, br, Color(bcol, bk))
		var light := bcol == Color.WHITE or bcol == GOLD
		_arrow(c, bc - bdir * 21.0, bc + bdir * 23.0, Color(NAVY, bk) if light else Color(1, 1, 1, bk))
		var nx := clampf(bc.x - 90.0, 4.0, _size().x - 184.0)
		_txt(c, Rect2(nx, cy + 48.0, 180.0, 28.0), bname, 22, Color(1, 1, 1, 0.95 * bk),
			HORIZONTAL_ALIGNMENT_CENTER, 6)
	# SLAM (straight up) is the other choice: small, under the middle, while it is GOOD.
	if live and int(m.run) == 0 and not serve and ph in ["good", "perfect"]:
		var mid := Vector2(x_mid, y0 + h + 44.0)
		c.draw_colored_polygon(PackedVector2Array([mid + Vector2(0, -10), mid + Vector2(-9, 4), mid + Vector2(9, 4)]),
			Color(1, 1, 1, 0.75))
		_txt(c, Rect2(mid.x - 70.0, mid.y + 4.0, 140.0, 26.0), "SLAM", 19, Color(1, 1, 1, 0.75), HORIZONTAL_ALIGNMENT_CENTER, 5)
	# The ball, sliding to the middle in time with the real one, with a short trail.
	if on and float(m.dt) <= l + 0.05:
		var dt := float(m.dt)
		for k2 in [3, 2, 1]:
			var tx := _meter_x(r, e, l, dt - 0.05 * k2)
			c.draw_circle(Vector2(tx, cy), 17.0 - 2.0 * k2, Color(0.91, 0.94, 0.34, 0.16 * (4 - k2) * a))
		var b := Vector2(_meter_x(r, e, l, dt), cy)
		var bs := 1.0 + (0.12 if ph == "perfect" and live else 0.0)
		c.draw_circle(b + Vector2(0, 4), 24.0 * bs, Color(0, 0, 0, 0.25))
		c.draw_circle(b, 24.0 * bs, NAVY)
		c.draw_circle(b, 19.0 * bs, Color("e8f056"))
		c.draw_arc(b + Vector2(-16, 0) * bs, 12.0 * bs, -0.9, 0.9, 10, Color.WHITE, 3.0, true)
		c.draw_arc(b + Vector2(16, 0) * bs, 12.0 * bs, PI - 0.9, PI + 0.9, 10, Color.WHITE, 3.0, true)
	# Her swipe: a tick where it began.
	if marked:
		var tick: Array = METER_WORDS.get(String(_mark.label), ["", "ffffff"])
		var mx := _meter_x(r, e, l, float(_mark.dt))
		c.draw_line(Vector2(mx, y0 - 16), Vector2(mx, y0 + h + 16), Color(NAVY, a), 13.0)
		c.draw_line(Vector2(mx, y0 - 14), Vector2(mx, y0 + h + 14), Color(Color(String(tick[1])), a), 7.0)


func _arrow(c: Control, from: Vector2, to: Vector2, col: Color) -> void:
	var d := (to - from).normalized()
	var n := Vector2(-d.y, d.x)
	c.draw_line(from, to - d * 14.0, NAVY, 16.0, true)
	c.draw_line(from, to - d * 14.0, col, 9.0, true)
	var head := PackedVector2Array([to + d * 6.0, to - d * 22.0 + n * 20.0, to - d * 22.0 - n * 20.0])
	c.draw_colored_polygon(head, NAVY)
	var head2 := PackedVector2Array([to, to - d * 18.0 + n * 14.0, to - d * 18.0 - n * 14.0])
	c.draw_colored_polygon(head2, col)


## The opponent's card (her request: "give them interesting openings"): a slanted band
## in their colour slides in with paint splats, their name slams down, their funny line
## and their rank stamp in. `rank` < 1 leaves the rank off.
func show_intro(id: String, rank: int) -> void:
	_intro = {"id": id, "rank": rank, "t": 0.0}
	_paint.queue_redraw()


func hide_intro() -> void:
	_intro = {}
	_paint.queue_redraw()


func _draw_intro(c: Control) -> void:
	if _intro.is_empty():
		return
	var v := _size()
	var t := float(_intro.t)
	var id := String(_intro.id)
	var col: Color = Game.SUPERS[id].color if Game.SUPERS.has(id) else Color("4aa3ff")
	var info: Dictionary = Game.INTROS.get(id, {})
	# In from the left, out to the right.
	var inx := -v.x * (1.0 - _ease_out(clampf(t / 0.22, 0.0, 1.0)))
	var out := _ease_in(clampf((t - INTRO_HOLD) / 0.35, 0.0, 1.0))
	var dx := inx + out * v.x * 1.2
	var y0 := v.y * 0.635
	var y1 := v.y * 0.775
	var tilt := 70.0
	# Paint splats behind the band, popping in.
	var rng := RandomNumberGenerator.new()
	rng.seed = hash(id)
	var pop := _ease_out(clampf((t - 0.08) / 0.2, 0.0, 1.0))
	for i in 7:
		# Most above the band, round its top edge; a couple at its ends below.
		var fx := rng.randf_range(0.04, 0.96)
		var fy := y0 - tilt * (fx - 0.5) - rng.randf_range(10.0, 110.0) if i < 5 else y1 + rng.randf_range(10.0, 60.0)
		var at := Vector2(fx * v.x, fy) + Vector2(dx, 0)
		var r := rng.randf_range(40.0, 70.0) * pop
		var sp := col.darkened(rng.randf_range(0.1, 0.35))
		c.draw_circle(at, r, sp)
		for j in 7:
			var a := rng.randf() * TAU
			var d := r * rng.randf_range(0.9, 1.8)
			c.draw_circle(at + Vector2(cos(a), sin(a)) * d, r * rng.randf_range(0.1, 0.26), sp)
	# The band: white edge, colour, a dark stripe under it.
	var band := func(a: float, b: float, cc: Color) -> void:
		c.draw_colored_polygon(PackedVector2Array([Vector2(-40 + dx, a + tilt * 0.5), Vector2(v.x + 40 + dx, a - tilt * 0.5),
			Vector2(v.x + 40 + dx, b - tilt * 0.5), Vector2(-40 + dx, b + tilt * 0.5)]), cc)
	band.call(y0 - 14.0, y1 + 14.0, Color.WHITE)
	band.call(y0, y1, col)
	band.call(y1 - 22.0, y1, col.darkened(0.35))
	band.call(y1 + 14.0, y1 + 34.0, NAVY)
	# The name slams down: big, slanted, thick outline, a hard shadow.
	var font := ThemeDB.fallback_font
	var name: String = String(Game.CHARACTERS[id].name if Game.CHARACTERS.has(id) else id).to_upper()
	var size := 118
	var w := font.get_string_size(name, HORIZONTAL_ALIGNMENT_LEFT, -1, size).x
	if w > v.x - 120.0:
		size = int(size * (v.x - 120.0) / w)
		w = font.get_string_size(name, HORIZONTAL_ALIGNMENT_LEFT, -1, size).x
	var slam := clampf((t - 0.12) / 0.14, 0.0, 1.0)
	if slam > 0.0:
		var k := lerpf(2.6, 1.0, _ease_in(slam))
		var shake := Vector2(sin(t * 90.0), cos(t * 70.0)) * 10.0 * clampf(1.0 - (t - 0.26) / 0.25, 0.0, 1.0) if t > 0.26 else Vector2.ZERO
		var ctr := Vector2(v.x * 0.5 + dx, (y0 + y1) * 0.5 + 6.0) + shake
		c.draw_set_transform_matrix(Transform2D(-0.09, Vector2.ONE * k, -0.22, ctr))
		var base := Vector2(-w * 0.5, size * 0.36)
		var a := slam
		c.draw_string_outline(font, base + Vector2(10, 10), name, HORIZONTAL_ALIGNMENT_LEFT, -1, size, 30, Color(NAVY, a))
		c.draw_string(font, base + Vector2(10, 10), name, HORIZONTAL_ALIGNMENT_LEFT, -1, size, Color(NAVY, a))
		c.draw_string_outline(font, base, name, HORIZONTAL_ALIGNMENT_LEFT, -1, size, 26, Color(NAVY, a))
		c.draw_string(font, base, name, HORIZONTAL_ALIGNMENT_LEFT, -1, size, Color(1, 1, 1, a))
		c.draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)
	# Their line, on a dark strip sliding in from the right.
	var lu := _ease_out(clampf((t - 0.4) / 0.22, 0.0, 1.0))
	if lu > 0.0:
		var ly := y1 + 50.0
		var sx := v.x * (1.0 - lu) + dx
		var strip := Rect2(36 + sx, ly, v.x - 72, 112)
		_box(c, strip, Color(0.05, 0.07, 0.18, 0.92), 14, Color(col, 1.0), 4)
		_txt_wrap(c, strip.grow_individual(-24, 0, -24, 0), String(info.get("line", "")), 38, Color.WHITE)
	# The rank and the kind of player, stamped on the band's top edge.
	var su := clampf((t - 0.55) / 0.16, 0.0, 1.0)
	if su > 0.0:
		var k := lerpf(2.0, 1.0, su) + sin(su * PI) * 0.1
		if int(_intro.rank) > 0:
			var at := Vector2(118 + dx, y0 + tilt * 0.3 - 30.0)
			c.draw_set_transform(at, -0.2, Vector2.ONE * k)
			c.draw_circle(Vector2.ZERO, 62, NAVY)
			c.draw_circle(Vector2.ZERO, 54, GOLD)
			_txt(c, Rect2(-60, -46, 120, 40), "RANK", 24, NAVY)
			_txt(c, Rect2(-60, -14, 120, 56), "#%d" % int(_intro.rank), 48, NAVY)
			if int(_intro.rank) == 1:
				_crown(c, Vector2(0, -70), 1.0)
		var kind := String(info.get("kind", ""))
		if kind != "":
			var at2 := Vector2(v.x - 150 + dx, y0 - tilt * 0.3 - 26.0)
			c.draw_set_transform(at2, 0.12, Vector2.ONE * k)
			_box(c, Rect2(-120, -30, 240, 60), Color.WHITE, 16, NAVY, 5)
			_txt(c, Rect2(-120, -30, 240, 60), kind, 32, NAVY)
		c.draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)
	# TAP TO SKIP, small, once it has all landed.
	if t > 1.0 and out <= 0.0:
		_txt(c, Rect2(0, v.y - WebPlatform.bottom - 120, v.x, 50), "TAP TO PLAY", 30, Color(1, 1, 1, 0.55 + 0.25 * sin(_t * 5.0)),
			HORIZONTAL_ALIGNMENT_CENTER, 8)


static func _ease_out(x: float) -> float:
	return 1.0 - (1.0 - x) * (1.0 - x) * (1.0 - x)


static func _ease_in(x: float) -> float:
	return x * x * x


func set_run(dir: int, at: Vector2, tip: bool) -> void:
	if dir == 0 and run_dir == 0:
		return
	run_dir = dir
	run_at = at
	run_tip = tip
	_paint.queue_redraw()


## Three chevrons beside her that slide out towards the ball, and the word SWIPE.
func _draw_run(c: Control) -> void:
	if run_dir == 0 or not _play:
		return
	var dir := float(run_dir)
	var cyc := fmod(_t * 1.6, 1.0)
	var base := run_at + Vector2(dir * 95.0, 0)
	for i in 3:
		var k := fmod(cyc + i / 3.0, 1.0)
		var at := base + Vector2(dir * (k * 120.0), 0)
		var a := sin(k * PI)
		var s := 34.0
		var pts := PackedVector2Array([at + Vector2(-dir * s * 0.6, -s), at + Vector2(dir * s * 0.6, 0),
			at + Vector2(-dir * s * 0.6, s)])
		c.draw_polyline(pts, Color(NAVY, a), 26.0, true)
		c.draw_polyline(pts, Color(GOLD, a), 14.0, true)
	# The word only without the timing meter: with it, the meter says RUN! under the spot.
	if meter.is_empty():
		var tw := 200.0
		var tx := base.x + dir * 60.0 - tw * 0.5
		_txt(c, Rect2(tx, base.y + 40, tw, 50), "SWIPE", 34, Color.WHITE, HORIZONTAL_ALIGNMENT_CENTER, 10)
	if run_tip:
		# A finger under the chevrons, swiping the way they point.
		var k2 := smoothstep(0.1, 0.7, fmod(_t, 1.2) / 1.2)
		var a2 := base + Vector2(0, 120)
		var b2 := a2 + Vector2(dir * 170.0, 0)
		var p := a2.lerp(b2, k2)
		c.draw_line(a2, p, Color(1, 1, 1, 0.55), 18.0, true)
		_finger(c, p)


## The hint line, with a moving finger beside it: "TAP!" taps, "SWIPE UP!" swipes.
## `icon` "tapat" taps at `hint_at` (the standing ring); "stick" drags the joystick
## towards `hint_at`.
func set_hint(t: String, icon := "") -> void:
	_hint.text = t
	if icon == "":
		icon = {"TAP!": "tap", "SWIPE UP!": "swipe"}.get(t, "")
	hint_icon = icon if (t != "" or icon != "") else ""
	_paint.queue_redraw()


## Where the special gauge sits: the middle, or a bottom corner when moving by hand,
## so the standing ring near the baseline is not hidden under it.
func gauge_pos() -> Vector2:
	var v := _size()
	# High enough for the SUPER button and its glow to fit above the home bar.
	var y := v.y - WebPlatform.bottom - 124.0
	match Game.move_mode:
		"stick":
			return Vector2(v.x - 96.0 if Game.stick_left else 96.0, y)
		"tap":
			return Vector2(v.x - 96.0, y)
	# To the right, off the bottom middle where her swipes start, so a swipe is never
	# taken for a tap on SUPER.
	return Vector2(v.x - 120.0, y - 60.0)


func _draw_hint_icon(c: Control) -> void:
	if hint_icon == "" or not _play:
		return
	var v := _size()
	var cyc := fmod(_t, 1.2) / 1.2
	match hint_icon:
		"tap":
			var press := clampf(1.0 - absf(cyc - 0.35) * 5.0, 0.0, 1.0)
			var at := Vector2(v.x * 0.5, v.y * HINT_Y + 120.0)
			if press > 0.0:
				c.draw_arc(at, 20.0 + 40.0 * press, 0, TAU, 32, Color(1, 1, 1, 0.8 * press), 6.0, true)
			_finger(c, at + Vector2(0, 14.0 * press))
		"swipe":
			var k := smoothstep(0.1, 0.7, cyc)
			# Under the timing meter, sideways the way the meter's button points (up for a
			# serve).
			var sd := int(meter.get("side", 0)) if not meter.is_empty() else 0
			var mr := meter_rect()
			var low := minf(mr.end.y + 150.0, v.y - WebPlatform.bottom - 40.0)
			var a := Vector2(clampf(mr.position.x + 30.0, 70.0, v.x - 70.0), low)
			var b := a - Vector2(0, 150)
			if sd != 0:
				a = Vector2(clampf(mr.get_center().x - sd * 130.0, 70.0, v.x - 70.0), low)
				b = a + Vector2(sd * 240.0, -30.0)
			var at := a.lerp(b, k)
			if k > 0.02 and cyc < 0.85:
				c.draw_line(a, at, Color(1, 1, 1, 0.55), 18.0, true)
			_finger(c, at)
		"tapat":
			var press := clampf(1.0 - absf(cyc - 0.35) * 5.0, 0.0, 1.0)
			if press > 0.0:
				c.draw_arc(hint_at, 20.0 + 40.0 * press, 0, TAU, 32, Color(1, 1, 1, 0.8 * press), 6.0, true)
			_finger(c, hint_at + Vector2(0, 10.0 + 14.0 * press))
		"super":
			var press := clampf(1.0 - absf(cyc - 0.35) * 5.0, 0.0, 1.0)
			var at := gauge_pos()
			if press > 0.0:
				c.draw_arc(at, 80.0 + 40.0 * press, 0, TAU, 40, Color(1, 1, 1, 0.8 * press), 6.0, true)
			_finger(c, at + Vector2(30, 20.0 + 14.0 * press))
		"stick":
			var sc := stick_centre()
			var dir := (hint_at - sc).normalized() if hint_at.distance_to(sc) > 1.0 else Vector2.UP
			var k := smoothstep(0.1, 0.6, cyc)
			_finger(c, sc + dir * STICK_R * k + Vector2(0, 30))


## A pointing hand, fingertip at `tip`.
func _finger(c: Control, tip: Vector2) -> void:
	for pass_i in 2:
		var col := NAVY if pass_i == 0 else Color.WHITE
		var g := 6.0 if pass_i == 0 else 0.0
		c.draw_line(tip + Vector2(0, 12), tip + Vector2(0, 70), col, 30.0 + g * 2.0, true)
		c.draw_circle(tip + Vector2(0, 12), 15.0 + g, col)
		c.draw_circle(tip + Vector2(12, 96), 38.0 + g, col)
		c.draw_line(tip + Vector2(-26, 92), tip + Vector2(-40, 70), col, 22.0 + g * 2.0, true)
		c.draw_circle(tip + Vector2(-40, 70), 11.0 + g, col)
	c.draw_line(tip + Vector2(14, 70), tip + Vector2(30, 70), Color(0.12, 0.18, 0.4, 0.35), 4.0, true)


func set_debug(t: String) -> void:
	# The frame rate and build stamp are for grown-ups testing: only with `?debug=1`.
	_dbg.visible = Game.debug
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


func flash(text: String, color := GOLD, hold := 0.35) -> void:
	_pop(_flash, text, color, hold)


## The title screen with the character picker. `who` is a Game.CHARACTERS row;
## `ladder` is {rung, count, next (a short name), laps, stars}.
func show_picker(who: Dictionary, ladder := {}, lock := {}) -> void:
	_picker = true
	_lock = lock
	_play = false
	_home_btn = false
	_ladder = ladder
	_pick = who
	_shade.visible = false
	_star_paint.visible = false
	stars = 0
	for n: Control in [_title, _foot, _sub, _pick_paint, _pick_name]:
		n.visible = true
	for l in _score:
		l.visible = false
	_title.text = "PLAYER 2" if int(lock.get("stage", 1)) == 2 else ("PLAYER 1" if lock.get("two", false) else "ARIANNA'S TENNIS")
	_foot.text = "NEXT: PLAYER 2" if lock.get("two", false) and int(lock.get("stage", 1)) == 1 else "TAP TO PLAY"
	_sub.text = "No sound? Check the silent switch."
	if int(lock.get("need", 0)) > 0:
		_foot.text = "%d STARS TO UNLOCK" % int(lock.need)
		_sub.text = "or beat %s in a match" % String(who.short).to_upper()
	elif int(lock.get("court_need", 0)) > 0:
		_foot.text = "%d STARS FOR THE %s" % [int(lock.court_need), String(lock.court).to_upper()]
		_sub.text = "Tap the court button to change"
	_foot.add_theme_font_size_override("font_size", 64 if _foot.text.length() <= 12 else 46)
	_pick_name.text = String(who.name).to_upper()
	_pick_name.add_theme_font_size_override("font_size", 56 if _pick_name.text.length() <= 13 else 46)
	_hint.text = ""
	_layout()


## -1 or +1 when the touch is on the left or right arrow of the picker, else 0.
func picker_hit(pos: Vector2) -> int:
	if not _picker:
		return 0
	var v := _size()
	if pos.distance_to(Vector2(ARROW_X, v.y * ARROW_Y)) < 100.0:
		return -1
	if pos.distance_to(Vector2(v.x - ARROW_X, v.y * ARROW_Y)) < 100.0:
		return 1
	return 0


func _end_picker() -> void:
	_picker = false
	_pick_paint.visible = false
	_pick_name.visible = false
	for l in _score:
		l.visible = true
	_layout()


## The end of a match: the title, the stars, the ladder (if `end` has one) and two buttons,
## a big one with `button` on it (NEXT MATCH, TRY AGAIN, PLAY AGAIN) and MENU.
func show_overlay(title: String, button: String, sub: String, star_count: int, end := {}) -> void:
	_end_picker()
	_play = false
	_home_btn = true
	_end = end.duplicate()
	_end.button = button
	_end_t = 0.0
	_paint.queue_redraw()
	_shade.visible = true
	_title.visible = true
	_foot.visible = false
	_sub.visible = true
	_title.text = title
	_sub.text = sub
	_layout()
	stars = star_count
	_stars_t = 0.0
	_stars_popped = 0
	_star_paint.visible = true
	_star_paint.queue_redraw()
	_hint.text = ""


## A burst of confetti from the top of the screen.
func confetti(count := 140) -> void:
	var v := _size()
	var cols := [GOLD, CORAL, GREEN, Color("4aa3ff"), Color("ff7ad9"), Color.WHITE]
	for i in count:
		var x := randf() * v.x
		_conf.append([Vector2(x, -randf() * v.y * 0.35 - 20.0),
			Vector2(randf_range(-260, 260), randf_range(-200, 200)), randf() * TAU,
			randf_range(-9.0, 9.0), cols[i % cols.size()], Vector2(randf_range(14, 24), randf_range(8, 12))])
	_star_paint.queue_redraw()


func _pop_at(i: int) -> float:
	return 0.35 + i * 0.35


func hide_overlay() -> void:
	_conf.clear()
	_home_btn = false
	_end = {}
	if _picker:
		_end_picker()
	for n: Control in [_shade, _title, _foot, _sub, _star_paint]:
		n.visible = false


func _draw_picker(c: Control) -> void:
	if not _picker:
		return
	var v := _size()
	# arrows either side of the character
	for i in 2:
		var dir := -1.0 if i == 0 else 1.0
		var p := Vector2(ARROW_X if i == 0 else v.x - ARROW_X, v.y * ARROW_Y)
		c.draw_circle(p, 58, NAVY)
		c.draw_circle(p, 50, Color.WHITE)
		c.draw_colored_polygon(PackedVector2Array([
			p + Vector2(26 * dir, 0), p + Vector2(-16 * dir, -28), p + Vector2(-16 * dir, 28)]), CORAL)
	_draw_corner(c, true)
	_draw_ladder(c)
	_draw_court_button(c)
	if not _lock.is_empty():
		_draw_two_button(c)
	var locked := int(_lock.get("need", 0)) > 0
	if locked:
		_lock_icon(c, Vector2(v.x * 0.5, v.y * 0.43), 1.6)
	# four stats, five dots each
	var font := ThemeDB.fallback_font
	var keys := ["speed", "power", "control", "spin"]
	for r in keys.size():
		var y := v.y * 0.728 + r * 42.0
		c.draw_string_outline(font, Vector2(v.x * 0.5 - 250, y + 10), keys[r].to_upper(), HORIZONTAL_ALIGNMENT_RIGHT, 210, 28, 8, NAVY)
		c.draw_string(font, Vector2(v.x * 0.5 - 250, y + 10), keys[r].to_upper(), HORIZONTAL_ALIGNMENT_RIGHT, 210, 28, Color.WHITE)
		for k in 5:
			var p := Vector2(v.x * 0.5 - 6 + k * 42.0, y)
			c.draw_circle(p, 16, NAVY)
			c.draw_circle(p, 12, GOLD if k < int(_pick.get(keys[r], 0)) and not locked else Color(1, 1, 1, 0.3))


func _draw_hud(c: Control) -> void:
	if _picker:
		return
	var v := _size()
	var top := WebPlatform.top + 74.0
	c.draw_circle(Vector2(v.x * 0.5 - 105, top), 62, Color.WHITE)
	c.draw_circle(Vector2(v.x * 0.5 - 105, top), 55, CORAL)
	c.draw_circle(Vector2(v.x * 0.5 + 105, top), 62, Color.WHITE)
	c.draw_circle(Vector2(v.x * 0.5 + 105, top), 55, Color("2b2d42"))
	c.draw_rect(Rect2(v.x * 0.5 - 14, top - 5, 28, 10), Color.WHITE)
	for i in 2:
		if names[i] != "":
			_txt(c, Rect2(v.x * 0.5 + (-105.0 if i == 0 else 105.0) - 110, top + 60, 220, 40),
				String(names[i]).to_upper(), 26)
	if _play and _intro.is_empty():
		_draw_super(c)
	if _play:
		_draw_corner(c, false)
		if Game.move_mode == "stick":
			var sc := stick_centre()
			c.draw_circle(sc, STICK_R + 22.0, Color(0.1, 0.15, 0.35, 0.28))
			c.draw_arc(sc, STICK_R + 22.0, 0, TAU, 48, Color(1, 1, 1, 0.75), 6, true)
			var k := sc + _stick * STICK_R
			c.draw_circle(k, 46, NAVY)
			c.draw_circle(k, 40, Color(1, 1, 1, 0.92))
	_draw_run(c)
	_draw_hint_icon(c)
	if _play:
		_draw_meter(c)
	_draw_trail(c)
	_draw_intro(c)


## The super meter: a ring that fills a quarter with each of her hits (across points); full, it glows
## and says SUPER; when a ball is coming it becomes a big pulsing button with a ring
## that runs down until the ball arrives.
func _draw_super(c: Control) -> void:
	var g := gauge_pos()
	var pulse := 0.5 + 0.5 * sin(_t * 10.0)
	if charges > 0 and super_window >= 0.0:
		var r := 66.0 + pulse * 8.0
		c.draw_circle(g, r + 26.0, Color(super_col, 0.25 + 0.2 * pulse))
		c.draw_circle(g, r + 8.0, Color.WHITE)
		c.draw_circle(g, r, super_col.lerp(Color.WHITE, pulse * 0.3))
		c.draw_arc(g, r + 20.0, -PI / 2, -PI / 2 + TAU * clampf(super_window, 0.0, 1.0), 48, GOLD, 10, true)
		_txt(c, Rect2(g.x - 120, g.y - 32, 240, 64), "SUPER", 40)
		return
	c.draw_arc(g, 46, 0, TAU, 48, Color(0.1, 0.15, 0.35, 0.55), 16, true)
	if charges > 0:
		c.draw_circle(g, 40, Color(super_col, 0.55 + 0.3 * pulse))
		c.draw_arc(g, 46, 0, TAU, 48, GOLD.lerp(Color.WHITE, pulse * 0.5), 12, true)
		_txt(c, Rect2(g.x - 80, g.y - 20, 160, 40), "SUPER", 26)
		return
	if gauge > 0.01:
		c.draw_arc(g, 46, -PI / 2, -PI / 2 + TAU * clampf(gauge, 0, 1), 48, GOLD, 12, true)
	for i in Game.SUPER_HITS:
		var p := g + Vector2((i - (Game.SUPER_HITS - 1) * 0.5) * 22.0, 0)
		c.draw_circle(p, 8, GOLD if float(i) < gauge * Game.SUPER_HITS - 0.01 else Color(1, 1, 1, 0.35))


## Darkened edges and speed lines during a super shot, and the white flash at its hit.
func _draw_fx(c: Control) -> void:
	var v := _size()
	if super_fx > 0.01:
		var a := super_fx
		var dark := Color(0.03, 0.0, 0.14, 0.78 * a)
		var clear := Color(0.03, 0.0, 0.14, 0.0)
		var e := v.x * 0.3
		var cols := PackedColorArray([dark, dark, clear, clear])
		c.draw_polygon(PackedVector2Array([Vector2(0, 0), Vector2(v.x, 0), Vector2(v.x - e, e), Vector2(e, e)]), cols)
		c.draw_polygon(PackedVector2Array([v, Vector2(0, v.y), Vector2(e, v.y - e), Vector2(v.x - e, v.y - e)]), cols)
		c.draw_polygon(PackedVector2Array([Vector2(0, v.y), Vector2(0, 0), Vector2(e, e), Vector2(e, v.y - e)]), cols)
		c.draw_polygon(PackedVector2Array([Vector2(v.x, 0), v, Vector2(v.x - e, v.y - e), Vector2(v.x - e, e)]), cols)
		var rng := RandomNumberGenerator.new()
		rng.seed = int(_t * 24.0)
		var centre := v * Vector2(0.5, 0.55)
		for i in 28:
			var ang := rng.randf() * TAU
			var dir := Vector2(cos(ang), sin(ang))
			var r0 := rng.randf_range(0.36, 0.55) * v.y
			var r1 := r0 + rng.randf_range(0.12, 0.35) * v.y
			c.draw_line(centre + dir * r0, centre + dir * r1, Color(1, 1, 1, 0.45 * a), rng.randf_range(2.0, 7.0))
	if _white > 0.0:
		c.draw_rect(Rect2(Vector2.ZERO, v), Color(1, 1, 1, 0.9 * _white))


func white_flash() -> void:
	_white = 1.0
	_fx_paint.queue_redraw()


func set_super_fx(a: float) -> void:
	super_fx = a
	_fx_paint.queue_redraw()


func _draw_stars(c: Control) -> void:
	var v := _size()
	if not _end.is_empty():
		_draw_rankings(c)
		_draw_end_buttons(c)
	if stars <= 0:
		return
	var lad := _end.has("ladder")
	var row_y := (WebPlatform.top + 305.0) if lad else v.y * 0.47
	var ks := 0.62 if lad else 1.0
	for i in 3:
		var center := Vector2(v.x * 0.5 + (i - 1) * 150.0 * ks, row_y - (30.0 * ks if i == 1 else 0.0))
		var earned := i < stars
		# Earned stars pop in one after another: grow past full size, then settle.
		var u := clampf((_stars_t - _pop_at(i)) / 0.3, 0.0, 1.0) if earned else 0.0
		if u <= 0.0:
			_star_shape(c, center, ks, Color(1, 1, 1, 0.25))
		else:
			_star_shape(c, center, ks * (lerpf(0.2, 1.0, u) + sin(u * PI) * 0.4), GOLD)
	for piece: Array in _conf:
		var sz: Vector2 = piece[5]
		c.draw_set_transform(piece[0], piece[2], Vector2(1.0, absf(cos(piece[2] * 1.7)) + 0.2))
		c.draw_rect(Rect2(-sz * 0.5, sz), piece[4])
	c.draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)


func _star_shape(c: Control, center: Vector2, k: float, col: Color) -> void:
	var pts := PackedVector2Array()
	for j in 10:
		var r := (66.0 if j % 2 == 0 else 28.0) * k
		var a := -PI / 2 + j * TAU / 10.0
		pts.append(center + Vector2(cos(a), sin(a)) * r)
	c.draw_colored_polygon(pts, col)
	pts.append(pts[0])
	c.draw_polyline(pts, NAVY, 6.0, true)


func _home_rect() -> Rect2:
	var v := _size()
	return Rect2(v.x * 0.5 - 120, v.y - WebPlatform.bottom - 150, 240, 80)


## The big button at the end of a match.
func _next_rect() -> Rect2:
	var v := _size()
	return Rect2(v.x * 0.5 - 310, v.y - WebPlatform.bottom - 330, 620, 150)


## Where the end buttons are, for the debug hook (canvas pixels), once they answer.
func end_buttons() -> Dictionary:
	if _end.is_empty() or _end_t < _buttons_at():
		return {}
	return {"next": [_next_rect().get_center().x, _next_rect().get_center().y],
		"home": [_home_rect().get_center().x, _home_rect().get_center().y]}


## Seconds after the end screen opens when its buttons appear: after the climb if she
## climbs, otherwise once the stars are in.
func _buttons_at() -> float:
	if _end.has("ladder") and _end.get("to", 0) != _end.get("from", 0):
		return CLIMB_AT + CLIMB_T + 0.9
	return 1.6


func _portrait(id: String) -> Texture2D:
	if not _portraits.has(id):
		var p := "res://art/portraits/%s.png" % id
		_portraits[id] = load(p) if ResourceLoader.exists(p) else null
	return _portraits[id]


## A face in a circle: a coloured disc, the portrait clipped to it, a rim.
func _face(c: Control, id: String, at: Vector2, r: float, rim: Color, dim := 0.0) -> void:
	c.draw_circle(at, r + 5.0, rim)
	var col: Color = Game.SUPERS[id].color if Game.SUPERS.has(id) else Color("4aa3ff")
	c.draw_circle(at, r, col.lerp(Color.WHITE, 0.35))
	var tex := _portrait(id)
	if tex != null:
		var pts := PackedVector2Array()
		var uvs := PackedVector2Array()
		for i in 32:
			var a := TAU * i / 32.0
			var d := Vector2(cos(a), sin(a))
			pts.append(at + d * r)
			# The portrait is a little larger than the disc, its face a little high.
			uvs.append(Vector2(0.5, 0.47) + d * 0.43)
		var tint := Color(1, 1, 1).lerp(Color(0.25, 0.28, 0.45), dim)
		c.draw_polygon(pts, PackedColorArray([tint]), uvs, tex)


## The rankings (her playtest: "I just meant climb the rankings. Needs to look and feel
## rewarding as you win, and interesting to have the next challenger"). Five rows of
## the board around her; after a win her row slides up past the one she beat, her rank
## number pops, RANK UP! stamps in, then the next challenger lights up with their line.
func _draw_rankings(c: Control) -> void:
	if not _end.has("ladder"):
		return
	var v := _size()
	var ids: Array = _end.ladder
	var n := ids.size()
	var from: int = _end.from
	var to: int = _end.to
	var won: bool = _end.get("won", false)
	var before := Scoring.ranks(n, from)
	var after := Scoring.ranks(n, to)
	var climb := clampf((_end_t - CLIMB_AT) / CLIMB_T, 0.0, 1.0)
	var e := climb * climb * (3.0 - 2.0 * climb)
	var top := WebPlatform.top + 440.0
	var bottom := _next_rect().position.y - 36.0
	var row_h := clampf((bottom - top) / 5.4, 78.0, 124.0)
	var mid := (top + bottom) * 0.5
	var me_rank := lerpf(float(before.me), float(after.me), e)
	# The board holds still and shows where she ends up (the next challenger and two
	# more above her, one below), so her row is seen to move up past the one she beat.
	var view := clampf(float(after.me) - 1.0, 3.0, float(n + 1) - 2.0)
	var slot := func(k: float) -> float: return mid + (k - view) * row_h
	_box(c, Rect2(28, mid - row_h * 2.5 - 22.0, v.x - 56, row_h * 5.0 + 44.0), Color(NAVY, 0.72), 34)
	# A tab on the board's top edge.
	var tab := Rect2(v.x * 0.5 - 150, mid - row_h * 2.5 - 50.0, 300, 56)
	_box(c, tab, GOLD, 28, NAVY, 5)
	_txt(c, tab, "RANKINGS", 34, NAVY)
	var next_i := to if won else from
	var spot := smoothstep(0.0, 1.0, (_end_t - (CLIMB_AT + CLIMB_T + 0.25)) / 0.35) if won else \
		smoothstep(0.0, 1.0, (_end_t - 0.9) / 0.35)
	var rows := []
	for i in n:
		var k := float(before.opp[i])
		if i == from and won:
			k = lerpf(float(before.opp[i]), float(after.opp[i]), e)
		rows.append([k, String(ids[i]), i])
	for row: Array in rows:
		var i: int = row[2]
		var state := "beaten" if (i < from or (i == from and won and climb >= 0.5)) else "ahead"
		var hl := spot if (i == next_i and next_i < n) else 0.0
		var dip := sin(climb * PI) if (i == from and won) else 0.0
		_rank_row(c, float(row[0]), slot.call(float(row[0])), view, row_h, row[1], state, hl, -dip)
	# Her row last, on top: it rises past the one she beat, a little bigger as it goes.
	var lift := sin(climb * PI)
	var show_rank := int(after.me) if climb >= 0.5 else int(before.me)
	# Her new number pops in its badge as she passes them.
	_rank_pop = sin(clampf((climb - 0.5) / 0.35, 0.0, 1.0) * PI) if won else 0.0
	var stamped := won and _end_t >= CLIMB_AT + CLIMB_T * 0.55
	_rank_row(c, me_rank, slot.call(me_rank), view, row_h, String(_end.me), "me", 0.0, lift, show_rank, stamped)
	_rank_pop = 0.0
	# RANK UP! stamps onto her row (in place of YOU) once she has passed them.
	if stamped:
		var u := clampf((_end_t - (CLIMB_AT + CLIMB_T * 0.55)) / 0.22, 0.0, 1.0)
		var at := Vector2(v.x - 160.0, slot.call(me_rank))
		var k := lerpf(2.2, 1.0, u) + sin(u * PI) * 0.15
		c.draw_set_transform(at, -0.07, Vector2.ONE * k)
		var label := "#1!" if int(after.me) == 1 else "RANK UP!"
		_box(c, Rect2(-118, -30, 236, 60), Color(CORAL, u), 16, Color(Color.WHITE, u), 5)
		_txt(c, Rect2(-118, -30, 236, 60), label, 40, Color(1, 1, 1, u), HORIZONTAL_ALIGNMENT_CENTER, 8)
		c.draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)


## One row of the rankings at board position `k` (its rank, fractional while moving),
## faded out towards the board's edges. `state` is "me", "beaten" or "ahead"; `hl` lights
## it up as the next challenger; `lift` (-1..1) nudges it sideways and scales it as it
## overtakes or is overtaken.
func _rank_row(c: Control, k: float, y: float, view: float, row_h: float, id: String, state: String,
		hl: float, lift: float, rank := -1, stamped := false) -> void:
	var v := _size()
	var a := clampf((2.75 - absf(k - view)) / 0.5, 0.0, 1.0)
	if a <= 0.0:
		return
	var me := state == "me"
	var col: Color = Game.SUPERS[id].color if Game.SUPERS.has(id) else Color("4aa3ff")
	var sc := 1.0 + 0.07 * maxf(lift, 0.0) + 0.05 * hl + 0.015 * hl * sin(_t * 6.0)
	var ctr := Vector2(v.x * 0.5 + 26.0 * lift, y)
	c.draw_set_transform(ctr, 0.0, Vector2.ONE * sc)
	var w := v.x - 90.0
	var h := row_h - 14.0
	var r := Rect2(-w * 0.5, -h * 0.5, w, h)
	var fill := Color(GOLD, a) if me else Color(0.16, 0.23, 0.5, 0.9 * a)
	if hl > 0.0:
		# The next challenger glows in their colour.
		_box(c, r.grow(14.0 * hl), Color(col, 0.35 * a * hl), 34)
		_box(c, r.grow(6.0 * hl), Color(col, a * hl), 26)
	_box(c, r, fill, 22, Color(1, 1, 1, a) if me else Color(1, 1, 1, 0.25 * a), 4 if me else 2)
	var ink := NAVY if me else Color.WHITE
	# The rank, in a badge; a crown on number one.
	var shown := rank if rank > 0 else int(round(k))
	var bx := -w * 0.5 + 56.0
	var bk := 1.0 + (0.6 * _rank_pop if me else 0.0)
	c.draw_circle(Vector2(bx, 0), (h * 0.36 + 4.0) * bk, Color(NAVY, a) if not me else Color(1, 1, 1, a))
	c.draw_circle(Vector2(bx, 0), h * 0.36 * bk, Color(1, 1, 1, a) if not me else Color(NAVY, a))
	_txt(c, Rect2(bx - 60, -30, 120, 60), "#%d" % shown, int(h * 0.3 * bk), Color(NAVY, a) if not me else Color(GOLD, a))
	if shown == 1:
		_crown(c, Vector2(bx, -h * 0.36 * bk - 10.0), 0.9, a)
	# The next challenger's face is bigger and bobs, as if itching to play.
	var fk := 1.0 + 0.25 * hl
	var fy := -4.0 * hl * absf(sin(_t * 5.0))
	_face(c, id, Vector2(bx + h * 0.36 + 58.0, fy), h * 0.38 * fk, Color(Color.WHITE, a) if not me else Color(NAVY, a),
		0.0 if (me or state == "ahead" or hl > 0.0) else 0.35)
	var nx := bx + h * 0.36 + 58.0 + h * 0.38 + 22.0
	var nm: String = Game.CHARACTERS[id].short if Game.CHARACTERS.has(id) else id
	var right := w * 0.5 - 20.0
	if hl > 0.01:
		# The next challenger: what kind of player they are under their name, and a tag.
		nx += 10.0 * hl
		_txt(c, Rect2(nx, -h * 0.5 + 6.0, right - nx, h * 0.56), nm.to_upper(), int(h * 0.36), Color(1, 1, 1, a),
			HORIZONTAL_ALIGNMENT_LEFT, 8)
		var kind: String = Game.INTROS.get(id, {}).get("kind", "")
		_txt(c, Rect2(nx, h * 0.04, right - nx, h * 0.4), kind, int(h * 0.22), Color(col.lightened(0.3), a * hl),
			HORIZONTAL_ALIGNMENT_LEFT, 6)
		var tag := Rect2(right - 150.0, -26.0, 150.0, 52.0)
		var tk := sc * (lerpf(1.8, 1.0, hl) + 0.05 * sin(_t * 6.0))
		c.draw_set_transform(ctr + tag.get_center() * sc, 0.1, Vector2.ONE * tk)
		_box(c, Rect2(-75, -26, 150, 52), Color(col, a * hl), 16, Color(Color.WHITE, a * hl), 4)
		_txt(c, Rect2(-75, -26, 150, 52), "NEXT!" if _end.get("won", false) else "AGAIN!", 32, Color(NAVY, a * hl))
		c.draw_set_transform(ctr, 0.0, Vector2.ONE * sc)
	else:
		_txt(c, Rect2(nx, -h * 0.5, right - nx, h), nm.to_upper(), int(h * 0.36), Color(ink, a),
			HORIZONTAL_ALIGNMENT_LEFT, 0 if me else 8)
	if me and not stamped:
		_box(c, Rect2(right - 104.0, -24, 104, 48), Color(NAVY, a), 24)
		_txt(c, Rect2(right - 104.0, -24, 104, 48), "YOU", 30, Color(GOLD, a))
	elif not me and state == "beaten":
		_star_shape(c, Vector2(right - 40.0, 0), 0.4, Color(GOLD, a))
	c.draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)


func _crown(c: Control, at: Vector2, k: float, a := 1.0) -> void:
	var w := 34.0 * k
	var pts := PackedVector2Array([at + Vector2(-w, 10 * k), at + Vector2(-w, -14 * k), at + Vector2(-w * 0.5, 0),
		at + Vector2(0, -20 * k), at + Vector2(w * 0.5, 0), at + Vector2(w, -14 * k), at + Vector2(w, 10 * k)])
	var outline := pts.duplicate()
	outline.append(pts[0])
	c.draw_colored_polygon(pts, Color(GOLD, a))
	c.draw_polyline(outline, Color(NAVY, a), 4.0, true)


func _cup(c: Control, at: Vector2, k: float) -> void:
	var w := 46.0 * k
	c.draw_colored_polygon(PackedVector2Array([at + Vector2(-w, -w), at + Vector2(w, -w),
		at + Vector2(w * 0.55, w * 0.35), at + Vector2(-w * 0.55, w * 0.35)]), GOLD)
	c.draw_rect(Rect2(at + Vector2(-w * 0.12, w * 0.35), Vector2(w * 0.24, w * 0.4)), GOLD)
	c.draw_rect(Rect2(at + Vector2(-w * 0.5, w * 0.72), Vector2(w, w * 0.22)), GOLD)
	c.draw_arc(at + Vector2(-w, -w * 0.45), w * 0.38, PI * 0.5, PI * 1.5, 16, GOLD, 9.0, true)
	c.draw_arc(at + Vector2(w, -w * 0.45), w * 0.38, -PI * 0.5, PI * 0.5, 16, GOLD, 9.0, true)


## NEXT MATCH (or TRY AGAIN, PLAY AGAIN) with the opponent's face, and MENU under it. They
## pop in once the climb is done; nothing else on this screen answers a tap.
func _draw_end_buttons(c: Control) -> void:
	var u := clampf((_end_t - _buttons_at()) / 0.25, 0.0, 1.0)
	if u <= 0.0:
		return
	var k := lerpf(0.6, 1.0, u) + sin(u * PI) * 0.12 + 0.03 * sin(_t * 4.0)
	var r := _next_rect()
	var ctr := r.get_center()
	c.draw_set_transform(ctr, 0.0, Vector2.ONE * k)
	var lr := Rect2(-r.size * 0.5, r.size)
	_box(c, Rect2(lr.position + Vector2(0, 10), lr.size), Color("3f8f2f"), 40)
	_box(c, lr, Color("5cc23c"), 40, Color.WHITE, 8)
	var face: String = _end.get("face", "")
	var tx := -r.size.x * 0.5 + 40.0
	if face != "":
		_face(c, face, Vector2(-r.size.x * 0.5 + 82, 0), 50.0, Color.WHITE)
		tx += 100.0
	# The text fills the room between the face and the play arrow.
	_txt(c, Rect2(tx, -40, r.size.x * 0.5 - 90.0 - tx, 80), String(_end.button), 50,
		Color.WHITE, HORIZONTAL_ALIGNMENT_CENTER, 12)
	# A play arrow at the right end.
	var ax := r.size.x * 0.5 - 62.0
	c.draw_colored_polygon(PackedVector2Array([Vector2(ax - 18, -28), Vector2(ax + 26, 0), Vector2(ax - 18, 28)]), NAVY)
	c.draw_colored_polygon(PackedVector2Array([Vector2(ax - 14, -21), Vector2(ax + 18, 0), Vector2(ax - 14, 21)]), Color.WHITE)
	c.draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)
	var hr := _home_rect()
	c.draw_set_transform(hr.get_center(), 0.0, Vector2.ONE * lerpf(0.6, 1.0, u))
	_box(c, Rect2(-hr.size * 0.5, hr.size), Color.WHITE, 40, NAVY, 6)
	_txt(c, Rect2(-hr.size * 0.5, hr.size), "MENU", 38, NAVY)
	c.draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)


func _corner() -> Vector2:
	return Vector2(_size().x - 66.0, WebPlatform.top + 74.0)


## The joystick floats: it sits at its home spot until a thumb lands anywhere in its
## corner (stick_zone), then its base is wherever that thumb came down.
func stick_centre() -> Vector2:
	return stick_at if stick_at.x >= 0.0 else stick_home()


func stick_home() -> Vector2:
	var v := _size()
	return Vector2(136.0 if Game.stick_left else v.x - 136.0, v.y - WebPlatform.bottom - 142.0)


## The lower corner on the stick's side, where a touch takes hold of the stick.
func stick_zone() -> Rect2:
	var v := _size()
	var w := v.x * 0.46
	var top := v.y * 0.6
	return Rect2(0.0 if Game.stick_left else v.x - w, top, w, v.y - top)


## Puts the stick's base under a thumb (kept far enough in that the whole ring shows),
## or back home for Vector2(-1, -1).
func float_stick(at: Vector2) -> void:
	if at.x >= 0.0:
		var v := _size()
		var m := STICK_R + 26.0
		at = Vector2(clampf(at.x, m, v.x - m), clampf(at.y, v.y * 0.45, v.y - WebPlatform.bottom - m))
	stick_at = at
	_paint.queue_redraw()


## Which button a touch is on: "gear" or "court" (title), "pause" (in a match),
## "home" (results), or "".
func button_hit(pos: Vector2) -> String:
	if _play and charges > 0 and super_window >= 0.0 and pos.distance_to(gauge_pos()) < 110.0:
		return "super"
	if (_picker or _play) and pos.distance_to(_corner()) < 72.0:
		return "gear" if _picker else "pause"
	if _picker and _court_rect().grow(16).has_point(pos):
		return "court"
	if _picker and pos.distance_to(_two_centre()) < 60.0:
		return "two"
	if _home_btn and not _end.is_empty() and _end_t >= _buttons_at():
		if _next_rect().grow(16).has_point(pos):
			return "next"
		if _home_rect().grow(18).has_point(pos):
			return "home"
	return ""


func set_play(on: bool) -> void:
	_play = on
	_paint.queue_redraw()


func set_stick(v: Vector2) -> void:
	_stick = v
	_paint.queue_redraw()


func show_options(in_match: bool, first: bool) -> void:
	options_open = true
	reset_armed = false
	_opt_reset_done = false
	_opt_in_match = in_match
	_opt_first = first
	_opt_paint.visible = true
	_opt_paint.queue_redraw()


func hide_options() -> void:
	options_open = false
	_opt_paint.visible = false


func refresh_options() -> void:
	_opt_paint.queue_redraw()
	_paint.queue_redraw()


func reset_done() -> void:
	reset_armed = false
	_opt_reset_done = true
	_opt_paint.queue_redraw()


func _opt_layout() -> Dictionary:
	var v := _size()
	var w := minf(v.x - 48.0, 660.0)
	var h := 560.0
	var x0 := (v.x - w) * 0.5
	var y0 := maxf(WebPlatform.top + 24.0, (v.y - h) * 0.5)
	var r := {"panel": Rect2(x0, y0, w, h)}
	var bx := x0 + w - 22 - 160
	r["sound_on"] = Rect2(bx - 174, y0 + 140, 160, 76)
	r["sound_off"] = Rect2(bx, y0 + 140, 160, 76)
	r["music_on"] = Rect2(bx - 174, y0 + 236, 160, 76)
	r["music_off"] = Rect2(bx, y0 + 236, 160, 76)
	r["quit" if _opt_in_match else "reset"] = Rect2(x0 + 22, y0 + 332, w - 44, 76)
	r["done"] = Rect2(x0 + 120, y0 + h - 122, w - 240, 96)
	return r


## Centres of the menu controls in canvas pixels (for the test scripts).
func options_rects() -> Dictionary:
	var out := {}
	var r := _opt_layout()
	for id: String in r:
		var c := (r[id] as Rect2).get_center()
		out[id] = [c.x, c.y]
	return out


## The id of the menu control under a touch, or "".
func options_hit(pos: Vector2) -> String:
	var r := _opt_layout()
	for id: String in r:
		if id != "panel" and (r[id] as Rect2).grow(8).has_point(pos):
			return id
	return ""


func _box(c: Control, rect: Rect2, fill: Color, radius: int, border := Color.TRANSPARENT, bw := 0) -> void:
	var sb := StyleBoxFlat.new()
	sb.bg_color = fill
	sb.set_corner_radius_all(radius)
	sb.border_color = border
	sb.set_border_width_all(bw)
	sb.anti_aliasing_size = 1.5
	c.draw_style_box(sb, rect)


func _txt(c: Control, rect: Rect2, text: String, size: int, color := Color.WHITE,
		align := HORIZONTAL_ALIGNMENT_CENTER, outline := 0) -> void:
	var font := ThemeDB.fallback_font
	var at := Vector2(rect.position.x, rect.position.y + rect.size.y * 0.5 + size * 0.36)
	if outline > 0:
		c.draw_string_outline(font, at, text, align, rect.size.x, size, outline, NAVY)
	c.draw_string(font, at, text, align, rect.size.x, size, color)


## Text that wraps onto a second line if it must, centred in `rect` top to bottom.
func _txt_wrap(c: Control, rect: Rect2, text: String, size: int, color := Color.WHITE,
		align := HORIZONTAL_ALIGNMENT_CENTER) -> void:
	var font := ThemeDB.fallback_font
	var box := font.get_multiline_string_size(text, align, rect.size.x, size, 2)
	var at := Vector2(rect.position.x, rect.position.y + (rect.size.y - box.y) * 0.5 + font.get_ascent(size))
	c.draw_multiline_string(font, at, text, align, rect.size.x, size, 2, color)


func _star(c: Control, at: Vector2, r: float, color: Color) -> void:
	var pts := PackedVector2Array()
	for k in 10:
		var a := -PI / 2 + k * TAU / 10.0
		pts.append(at + Vector2(cos(a), sin(a)) * (r if k % 2 == 0 else r * 0.45))
	c.draw_colored_polygon(pts, color)


## The round button in the top right corner: a gear on the title, pause bars in a match.
func _draw_corner(c: Control, gear: bool) -> void:
	var p := _corner()
	c.draw_circle(p, 46, NAVY)
	c.draw_circle(p, 40, Color.WHITE)
	if gear:
		for k in 8:
			var a := k * TAU / 8.0
			c.draw_line(p + Vector2(cos(a), sin(a)) * 14.0, p + Vector2(cos(a), sin(a)) * 30.0, NAVY, 11.0, true)
		c.draw_circle(p, 22, NAVY)
		c.draw_circle(p, 9, Color.WHITE)
	else:
		c.draw_rect(Rect2(p.x - 15, p.y - 17, 11, 34), NAVY)
		c.draw_rect(Rect2(p.x + 4, p.y - 17, 11, 34), NAVY)


func _two_centre() -> Vector2:
	return Vector2(84.0, _court_rect().get_center().y)


## The one/two players button, under the star count: one or two little heads.
func _draw_two_button(c: Control) -> void:
	var p := _two_centre()
	var two: bool = _lock.get("two", false)
	c.draw_circle(p, 46, NAVY)
	c.draw_circle(p, 40, GOLD if two else Color.WHITE)
	var heads := [Vector2(-13, 0), Vector2(13, 0)] if two else [Vector2.ZERO]
	for h: Vector2 in heads:
		c.draw_circle(p + h + Vector2(0, -8), 10, NAVY)
		c.draw_colored_polygon(PackedVector2Array([p + h + Vector2(-14, 22), p + h + Vector2(14, 22),
			p + h + Vector2(10, 6), p + h + Vector2(-10, 6)]), NAVY)
	_txt(c, Rect2(p.x - 60, p.y + 44, 120, 34), "2 PLAYERS" if two else "1 PLAYER", 22, Color.WHITE, HORIZONTAL_ALIGNMENT_CENTER, 6)


func _court_rect() -> Rect2:
	var v := _size()
	return Rect2(v.x * 0.5 - 170, v.y * 0.105 + 84.0 + 112.0, 340, 66)


## The court button: the court's name between two little arrows; a padlock when locked.
func _draw_court_button(c: Control) -> void:
	if _lock.is_empty():
		return
	var r := _court_rect()
	var locked := int(_lock.get("court_need", 0)) > 0
	var fill := Color("2fb3a3") if String(_lock.court) == "Beach" else CORAL
	if locked:
		fill = fill.darkened(0.45)
	c.draw_circle(r.position + Vector2(33, 33), 36, NAVY)
	c.draw_circle(r.end - Vector2(33, 33), 36, NAVY)
	c.draw_rect(Rect2(r.position.x + 33, r.position.y - 3, r.size.x - 66, r.size.y + 6), NAVY)
	c.draw_circle(r.position + Vector2(33, 33), 30, fill)
	c.draw_circle(r.end - Vector2(33, 33), 30, fill)
	c.draw_rect(Rect2(r.position.x + 33, r.position.y + 3, r.size.x - 66, r.size.y - 6), fill)
	for i in 2:
		var dir := -1.0 if i == 0 else 1.0
		var p := Vector2(r.position.x + 34 if i == 0 else r.end.x - 34, r.position.y + 33)
		c.draw_colored_polygon(PackedVector2Array([p + Vector2(13 * dir, 0), p + Vector2(-9 * dir, -15), p + Vector2(-9 * dir, 15)]), Color.WHITE)
	var label := String(_lock.court).to_upper()
	var shift := 22.0 if locked else 0.0
	_txt(c, Rect2(r.position.x + 60 - shift, r.position.y + 4, r.size.x - 120, r.size.y - 8), label, 36, Color.WHITE, HORIZONTAL_ALIGNMENT_CENTER, 8)
	if locked:
		_lock_icon(c, Vector2(r.end.x - 82, r.position.y + 35), 0.62)


func _lock_icon(c: Control, at: Vector2, k: float) -> void:
	c.draw_arc(at + Vector2(0, -14) * k, 20 * k, PI, TAU, 20, NAVY, 14 * k, true)
	c.draw_arc(at + Vector2(0, -14) * k, 20 * k, PI, TAU, 20, Color.WHITE, 7 * k, true)
	var body := Rect2(at + Vector2(-30, -10) * k, Vector2(60, 46) * k)
	c.draw_rect(body.grow(5 * k), NAVY)
	c.draw_rect(body, GOLD)
	c.draw_circle(at + Vector2(0, 10) * k, 7 * k, NAVY)


## Under the title: one dot per ladder match (won, next, still to come) and who is next.
func _draw_ladder(c: Control) -> void:
	if _ladder.is_empty():
		return
	var v := _size()
	var n: int = _ladder.count
	var y := v.y * 0.105 + 84.0
	var step := 58.0
	var x0 := v.x * 0.5 - step * (n - 1) * 0.5
	for i in n:
		var p := Vector2(x0 + i * step, y)
		if i < int(_ladder.rung):
			c.draw_circle(p, 22, NAVY)
			_star(c, p, 17, GOLD)
		elif i == int(_ladder.rung):
			var k := 0.5 + 0.5 * sin(_t * 5.0)
			c.draw_circle(p, 23 + k * 3.0, Color.WHITE)
			c.draw_circle(p, 17 + k * 2.0, CORAL)
		else:
			c.draw_circle(p, 18, NAVY)
			c.draw_circle(p, 13, Color(0.75, 0.85, 1.0))
	var line := "MATCH %d OF %d   NEXT: %s" % [int(_ladder.rung) + 1, n, String(_ladder.next).to_upper()]
	_txt(c, Rect2(0, y + 30, v.x, 44), line, 30, Color.WHITE, HORIZONTAL_ALIGNMENT_CENTER, 8)
	# stars earned so far, and cups (finished ladders), top left
	var top := WebPlatform.top + 74.0
	c.draw_circle(Vector2(62, top), 30, NAVY)
	_star(c, Vector2(62, top), 22, GOLD)
	_txt(c, Rect2(100, top - 26, 160, 52), str(int(_ladder.stars)), 46, Color.WHITE, HORIZONTAL_ALIGNMENT_LEFT, 10)
	if int(_ladder.laps) > 0:
		_txt(c, Rect2(0, y + 68, v.x, 40), "CUPS WON: %d" % int(_ladder.laps), 26, GOLD, HORIZONTAL_ALIGNMENT_CENTER, 8)


func _draw_move_icon(c: Control, mode: String, at: Vector2, col: Color) -> void:
	match mode:
		"auto":
			c.draw_circle(at + Vector2(-26, 4), 28, col)
			for k in 3:
				c.draw_line(at + Vector2(-84, -14 + k * 18), at + Vector2(-62 - k % 2 * 8, -14 + k * 18), col, 6.0, true)
			c.draw_colored_polygon(PackedVector2Array([
				at + Vector2(14, -12), at + Vector2(14, 20), at + Vector2(36, 4)]), col)
			c.draw_circle(at + Vector2(62, 4), 15, GOLD)
			c.draw_arc(at + Vector2(62, 4), 15, 0, TAU, 24, NAVY, 3.0, true)
		"tap":
			c.draw_arc(at + Vector2(-8, -8), 50, 0, TAU, 40, col, 6.0, true)
			c.draw_arc(at + Vector2(-8, -8), 30, 0, TAU, 32, col, 6.0, true)
			c.draw_circle(at + Vector2(-8, -8), 13, CORAL)
			c.draw_line(at + Vector2(6, 6), at + Vector2(44, 52), NAVY, 34.0, true)
			c.draw_circle(at + Vector2(6, 6), 17, NAVY)
			c.draw_line(at + Vector2(6, 6), at + Vector2(44, 52), Color.WHITE, 24.0, true)
			c.draw_circle(at + Vector2(6, 6), 12, Color.WHITE)
		"stick":
			c.draw_arc(at, 54, 0, TAU, 40, col, 7.0, true)
			c.draw_circle(at + Vector2(18, -16), 30, NAVY)
			c.draw_circle(at + Vector2(18, -16), 25, GOLD)


func _toggle(c: Control, rect: Rect2, text: String, on: bool, enabled := true) -> void:
	var a := 1.0 if enabled else 0.35
	if on:
		_box(c, rect, Color(GOLD, a), 38, Color(1, 1, 1, a), 5)
		_txt(c, rect, text, 34, Color(NAVY, a))
	else:
		_box(c, rect, Color(1, 1, 1, 0.14 * a), 38, Color(1, 1, 1, 0.5 * a), 4)
		_txt(c, rect, text, 34, Color(1, 1, 1, a))


func _draw_options(c: Control) -> void:
	if not options_open:
		return
	var v := _size()
	var r := _opt_layout()
	var panel: Rect2 = r.panel
	c.draw_rect(Rect2(Vector2.ZERO, v), Color(0.04, 0.07, 0.2, 0.62))
	_box(c, panel, PANEL, 40, Color.WHITE, 6)
	var left := panel.position.x + 30.0
	_txt(c, Rect2(panel.position.x, panel.position.y + 34, panel.size.x, 70), "PAUSED" if _opt_in_match else "MENU", 62, GOLD)
	_txt(c, Rect2(left, (r.sound_on as Rect2).position.y, 240, 76), "SOUND", 32, Color.WHITE, HORIZONTAL_ALIGNMENT_LEFT)
	_toggle(c, r.sound_on, "ON", Game.sound)
	_toggle(c, r.sound_off, "OFF", not Game.sound)
	_txt(c, Rect2(left, (r.music_on as Rect2).position.y, 240, 76), "MUSIC", 32, Color.WHITE, HORIZONTAL_ALIGNMENT_LEFT)
	_toggle(c, r.music_on, "ON", Game.music)
	_toggle(c, r.music_off, "OFF", not Game.music)
	if _opt_in_match:
		_box(c, r.quit, Color(1, 1, 1, 0.14), 38, Color(1, 1, 1, 0.5), 4)
		_txt(c, r.quit, "QUIT THIS MATCH", 32)
	else:
		var text := "START THE LADDER OVER"
		if reset_armed:
			text = "SURE? TAP AGAIN"
		elif _opt_reset_done:
			text = "BACK TO MATCH 1"
		_box(c, r.reset, Color(CORAL, 0.85) if reset_armed else Color(1, 1, 1, 0.14), 38, Color(1, 1, 1, 0.5), 4)
		_txt(c, r.reset, text, 32)
	_box(c, r.done, CORAL, 48, Color.WHITE, 6)
	_txt(c, r.done, "PLAY!" if _opt_first else "DONE", 50)
