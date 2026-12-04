class_name SwipeDetector
extends Node
## Turns touches into shot intents. One detector per player half; only the first
## touch inside its zone counts, so a stray palm does nothing.

signal intent(d: Dictionary)
## Every touch, before it can become a swipe. A listener that uses the touch for
## something else (a button, the joystick) sets `eat` and no swipe starts from it.
signal touched(pos: Vector2, index: int)
signal dragged(pos: Vector2, index: int)
signal released(pos: Vector2, index: int)
## The finger that may become a swipe, as it goes down and moves (for the drawn trail).
signal stroke(pos: Vector2, first: bool)

const MIN_SWIPE := 40.0
const HOLD_T := 0.4
## Fraction of the screen height. The plan said 0.6; 0.5 is easier for a small thumb.
const LOB_FRAC := 0.5
const CURVE_FRAC := 0.18
const MAX_ANGLE := 0.7
## Within this of straight up a swipe is a SLAM; further over it goes left (a backhand,
## or a run left before the ball is hers) or right (a forehand, or a run right). The user:
## "swipe left for your backhand or right for the forehand ... or if you want to slam it,
## you can swipe straight forward".
const SLAM_ANGLE := 0.5236   # 30 degrees

## The zone, as fractions of the viewport height.
var zone_top := 0.12
var zone_bottom := 1.0
## Swipes cannot start this close to the bottom edge (iPhone home gesture).
var bottom_dead_px := 40.0
## Nor this close to the left and right edges, where Safari's back and forward swipes are.
var side_dead_px := 20.0
## True for the far player in pass-and-play, whose "up" is down the screen.
var flip := false

var eat := false
var _id := -1
var _pts := PackedVector2Array()
var _t0 := 0.0
var _move_t := -1.0


func _now() -> float:
	return Time.get_ticks_msec() / 1000.0


func _view() -> Vector2:
	return get_viewport().get_visible_rect().size


func _input(e: InputEvent) -> void:
	if e is InputEventScreenTouch:
		var t := e as InputEventScreenTouch
		if t.pressed:
			eat = false
			touched.emit(t.position, t.index)
			var v := _view()
			var y := t.position.y
			var x := t.position.x
			if not eat and _id == -1 and y >= v.y * zone_top and y <= v.y * zone_bottom \
					and (flip or y <= v.y - bottom_dead_px) and x >= side_dead_px and x <= v.x - side_dead_px:
				_id = t.index
				_pts = PackedVector2Array([t.position])
				_t0 = _now()
				_move_t = -1.0
				stroke.emit(t.position, true)
		elif t.index == _id:
			# A cancelled touch is treated as a release.
			_pts.append(t.position)
			_finish()
		else:
			released.emit(t.position, t.index)
	elif e is InputEventScreenDrag:
		var g := e as InputEventScreenDrag
		if g.index == _id:
			_pts.append(g.position)
			stroke.emit(g.position, false)
			if _move_t < 0.0 and g.position.distance_to(_pts[0]) > 20.0:
				_move_t = _now()
		else:
			dragged.emit(g.position, g.index)


func _finish() -> void:
	_id = -1
	var now := _now()
	var hold := (_move_t if _move_t >= 0.0 else now) - _t0
	var pts := _pts
	if flip:
		var v := _view()
		pts = PackedVector2Array()
		for p in _pts:
			pts.append(v - p)
	var d := classify(pts, hold, _view().y)
	d.pos = _pts[0]
	# Seconds since the swipe began (the finger started to move, or touched down for a
	# tap): its timing counts from then, which is when a child feels she swiped.
	d.lag = now - (_move_t if _move_t >= 0.0 else _t0)
	intent.emit(d)


## Drops a touch in progress (the menu opened over it).
func cancel() -> void:
	_id = -1


## Pure classification, so recorded touch sequences can be unit tested.
static func classify(pts: PackedVector2Array, hold_before_move: float, view_h: float) -> Dictionary:
	var out := {"type": HitResolver.FLAT, "aim": 0.0, "lane": 2, "power": 0.5, "charged": false, "tap": false, "run": 0, "side": 0}
	if pts.is_empty():
		return out
	var a := pts[0]
	var d := pts[pts.size() - 1] - a
	var length := d.length()
	out.charged = hold_before_move >= HOLD_T
	if length < MIN_SWIPE:
		out.tap = true
		if out.charged:
			out.power = 1.0
		else:
			out.type = HitResolver.DROP
		return out
	# A swipe pulled back towards yourself is a drop shot, aimed by its sideways lean.
	var down := d.y > absf(d.x) * 0.6
	var ang := clampf(atan2(d.x, absf(d.y)), -MAX_ANGLE, MAX_ANGLE)
	var lane := roundi(remap(ang, -MAX_ANGLE, MAX_ANGLE, 0.0, 4.0))
	out.lane = lane
	out.aim = (lane - 2) / 2.0
	out.power = clampf(inverse_lerp(MIN_SWIPE, view_h * 0.3, length), 0.0, 1.0)
	# `side` is -1 or 1 for a sideways swipe (0: straight up, a slam). `run` repeats it:
	# before the ball is hers to hit, a sideways swipe is a run that way. The lane fields
	# stay filled in for pass-and-play and the serve, which aim by angle.
	if not down and atan2(absf(d.x), -d.y) > SLAM_ANGLE:
		out.side = -1 if d.x < 0.0 else 1
		out.run = out.side
	if down:
		out.type = HitResolver.DROP
		return out
	if length >= view_h * LOB_FRAC:
		out.type = HitResolver.LOB
		return out
	var dev := 0.0
	for p in pts:
		var c := (p - a).cross(d) / length
		if absf(c) > absf(dev):
			dev = c
	if absf(dev) / length > CURVE_FRAC:
		# Bending to the right is topspin, to the left is slice.
		out.type = HitResolver.TOPSPIN if dev < 0.0 else HitResolver.SLICE
	return out
