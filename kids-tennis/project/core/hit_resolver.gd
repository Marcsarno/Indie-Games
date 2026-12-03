class_name HitResolver
extends RefCounted
## Turns a shot intent (from a finger or from the CPU) plus hit quality and character
## stats into a shot spec: target point, flight time and spin.

enum { FLAT, TOPSPIN, SLICE, DROP, LOB }
enum { Q_OK, Q_GOOD, Q_PERFECT }

const PERFECT_T := 0.07
const GOOD_T := 0.16


static func quality_for(dt: float, widen := 1.0) -> int:
	var a := absf(dt)
	if a <= PERFECT_T * widen:
		return Q_PERFECT
	if a <= GOOD_T * widen:
		return Q_GOOD
	return Q_OK


## intent: {type, aim (-1 left .. 1 right, from the hitter's view), power 0..1, charged}
static func resolve(intent: Dictionary, quality: int, stats: Dictionary, court: CourtSpec,
		side: int, rng: RandomNumberGenerator, assist: float, err_radius: float, pace: float) -> Dictionary:
	var sgn := CourtSpec.side_sign(side)
	var aim: float = clampf(intent.get("aim", 0.0), -1.0, 1.0)
	var power: float = clampf(intent.get("power", 0.5), 0.0, 1.0)
	var type: int = intent.get("type", FLAT)
	var charged: bool = intent.get("charged", false)

	var depth := lerpf(0.45, 0.86, power)
	var flight := lerpf(1.05, 0.8, power)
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
	return {"target": target, "flight": flight, "spin": spin, "type": type, "charged": charged}
