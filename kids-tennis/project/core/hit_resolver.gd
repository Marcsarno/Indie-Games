class_name HitResolver
extends RefCounted
## Turns a shot intent (from a finger or from the CPU) plus hit quality and character
## stats into a shot spec: target point, flight time and spin.

enum { FLAT, TOPSPIN, SLICE, DROP, LOB }
enum { Q_OK, Q_GOOD, Q_PERFECT }

## 0.07 until phase 3, when a third of a child's hits were PERFECT; the user asked for it
## to be rare enough to feel special (about 1 hit in 7 for a typical child).
const PERFECT_T := 0.036
const GOOD_T := 0.16


static func quality_for(dt: float, widen := 1.0) -> int:
	var a := absf(dt)
	if a <= PERFECT_T * widen:
		return Q_PERFECT
	if a <= GOOD_T * widen:
		return Q_GOOD
	return Q_OK


## Where a swipe made `dt` seconds after the ideal moment falls, for the timing meter:
## "too early" / "too late" (outside the window, no hit), "early" / "late" (an OK hit),
## "good", "perfect". The same rule as `quality_for`, so the meter never disagrees with
## the hit it promises.
static func timing_label(dt: float, early: float, late: float, qscale := 1.0) -> String:
	if dt < -early:
		return "too early"
	if dt > late:
		return "too late"
	match quality_for(dt, qscale):
		Q_PERFECT:
			return "perfect"
		Q_GOOD:
			return "good"
	return "early" if dt < 0.0 else "late"


## intent: {type, aim (-1 left .. 1 right, from the hitter's view), power 0..1, charged}
static func resolve(intent: Dictionary, quality: int, stats: Dictionary, court: CourtSpec,
		side: int, rng: RandomNumberGenerator, assist: float, err_radius: float, pace: float) -> Dictionary:
	var sgn := CourtSpec.side_sign(side)
	var aim: float = clampf(intent.get("aim", 0.0), -1.0, 1.0)
	var power: float = clampf(intent.get("power", 0.5), 0.0, 1.0)
	var type: int = intent.get("type", FLAT)
	var charged: bool = intent.get("charged", false)

	var depth := lerpf(0.45, 0.86, power)
	# A longer swipe is a clearly faster ball (1.05 to 0.8 until her "swiping does not
	# seem to work" playtest).
	var flight := lerpf(1.12, 0.72, power)
	var spin := 10.0
	var arc_shot := false
	match type:
		TOPSPIN:
			spin = 55.0
			flight *= 1.05
		SLICE:
			spin = -45.0
			flight *= 1.1
		DROP:
			depth = 0.22
			flight = 1.0
			spin = -30.0
			arc_shot = true
		LOB:
			depth = 0.84
			flight = 1.9
			spin = 15.0
			arc_shot = true
	if charged:
		type = FLAT
		depth = maxf(depth, 0.7)
		flight = 0.62
		spin = 20.0
		arc_shot = false
	# Her slam (straight up): the fastest ordinary ball, flat and deep.
	if intent.get("slam", false) and not charged:
		depth = 0.82
		flight = 0.6
		spin = 20.0
	# Off the frame (a sideways swipe the wrong way): slow, loopy and short.
	if intent.get("weak", false) and power <= 0.01:
		depth = 0.5
		flight = 1.35
		spin = 5.0
		arc_shot = true

	var p_stat: float = stats.get("power", 3)
	var c_stat: float = stats.get("control", 3)
	var s_stat: float = stats.get("spin", 3)
	if not arc_shot:
		flight *= [1.12, 1.0, 0.9][quality] / lerpf(0.85, 1.15, (p_stat - 1.0) / 4.0)
	flight *= pace
	spin *= lerpf(0.6, 1.4, (s_stat - 1.0) / 4.0)

	var target := Vector3(aim * (court.half_w - 0.7) * sgn, 0.0, -sgn * depth * court.half_len)
	var r: float = err_radius * lerpf(1.6, 0.5, (c_stat - 1.0) / 4.0) * [1.6, 1.0, 0.35][quality]
	var a := rng.randf() * TAU
	var m := sqrt(rng.randf()) * r
	target += Vector3(cos(a) * m, 0.0, sin(a) * m)
	if assist >= 0.5:
		target.x = clampf(target.x, -(court.half_w - 0.25), court.half_w - 0.25)
		target.z = -sgn * clampf(absf(target.z), 1.0, court.half_len - 0.25)
	# A ball that is meant to miss (an OK slam, a CPU error), after the help above.
	match String(intent.get("out", "")):
		"long":
			target.z = -sgn * (court.half_len + rng.randf_range(0.6, 1.2))
		"wide":
			var w := signf(target.x) if absf(target.x) > 0.3 else (1.0 if rng.randf() < 0.5 else -1.0)
			target.x = w * (court.half_w + rng.randf_range(0.5, 1.0))
		"net":
			# Low and flat into the tape (ShotSolver.into_net, not the solver, which would
			# lift it over).
			target = Vector3(clampf(target.x * 0.5, -court.half_w + 0.5, court.half_w - 0.5), 0.0, 0.0)
			flight = 0.45
			spin = 0.0
	return {"target": target, "flight": flight, "spin": spin, "type": type, "charged": charged,
		"into_net": String(intent.get("out", "")) == "net"}


## A serve aimed into `box` (x0, z0, x1, z1): the finger's aim moves it across the box,
## the quality and Control set the scatter. A second serve is safer.
static func resolve_serve(intent: Dictionary, quality: int, stats: Dictionary, box: Vector4,
		side: int, rng: RandomNumberGenerator, assist: float, err_radius: float, second: bool) -> Dictionary:
	var sgn := CourtSpec.side_sign(side)
	var aim: float = clampf(intent.get("aim", 0.0), -1.0, 1.0)
	var cx := (box.x + box.z) * 0.5
	var hx := (box.z - box.x) * 0.5
	var target := Vector3(cx + aim * sgn * hx * 0.8, 0.0, (box.y + box.w) * 0.5 - sgn * 0.7)
	var c_stat: float = stats.get("control", 3)
	var r: float = err_radius * lerpf(1.6, 0.5, (c_stat - 1.0) / 4.0) * [1.6, 1.0, 0.35][quality]
	if second:
		r *= 0.5
	var a := rng.randf() * TAU
	var m := sqrt(rng.randf()) * r
	target += Vector3(cos(a) * m, 0.0, sin(a) * m)
	# Lots of help: every serve lands in. Some help: the second serve always lands in.
	if assist >= 0.85 or (second and assist >= 0.4):
		target.x = clampf(target.x, box.x + 0.25, box.z - 0.25)
		target.z = clampf(target.z, box.y + 0.3, box.w - 0.3)
	var p_stat: float = stats.get("power", 3)
	var flight: float = [0.95, 0.85, 0.72][quality] / lerpf(0.9, 1.1, (p_stat - 1.0) / 4.0)
	if second:
		flight *= 1.1
	return {"target": target, "flight": flight, "spin": 15.0, "type": FLAT, "charged": false}
