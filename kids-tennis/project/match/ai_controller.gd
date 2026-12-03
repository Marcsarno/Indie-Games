class_name AIController
extends RefCounted
## The CPU opponent. It produces the same kind of shot intent a finger does and goes
## through the same resolver and solver, so it cannot cheat on physics.

var diff: Dictionary
var rng: RandomNumberGenerator
var active := false
var react_left := 0.0
var hit_t := 0.0
## True if the CPU will swing and miss this ball, even though it got there.
var fumble := false


func _init(d: Dictionary, r: RandomNumberGenerator) -> void:
	diff = d
	rng = r


## Called when a ball starts coming towards the CPU.
## `pressure` is extra chance of a miss, from a perfect or charged incoming shot.
func plan(pred: Dictionary, court: CourtSpec, side: int, pressure := 0.0) -> void:
	active = pred.has_hit and not pred.net and court.is_in(pred.land, side)
	fumble = active and rng.randf() < float(diff.fumble) + pressure
	react_left = diff.react
	if active:
		hit_t = pred.hit_t + clampf(rng.randfn(0.0, 0.05), -0.1, 0.1)


func quality() -> int:
	var r := rng.randf()
	if r < diff.perfect:
		return HitResolver.Q_PERFECT
	return HitResolver.Q_GOOD if r < 0.75 else HitResolver.Q_OK


## Chooses where to hit. `opp` is the other player's position.
func make_intent(court: CourtSpec, side: int, opp: Vector3) -> Dictionary:
	var sgn := CourtSpec.side_sign(side)
	var xmax := court.half_w - 0.7
	var wx := 0.0
	var type := HitResolver.FLAT
	var power := rng.randf_range(0.35, 0.75)
	if rng.randf() < diff.hard:
		# A hard-to-return shot: away from the opponent, deeper and faster.
		wx = -xmax if opp.x > 0.0 else xmax
		power = rng.randf_range(0.7, 1.0)
		var r := rng.randf()
		if r < 0.15 and absf(opp.z) > court.half_len * 0.8:
			type = HitResolver.DROP
		elif r < 0.3:
			type = HitResolver.TOPSPIN
	else:
		# A friendly shot, near where the opponent already is.
		wx = clampf(opp.x * 0.6 + rng.randf_range(-1.0, 1.0), -xmax, xmax)
	return {"type": type, "aim": wx / xmax * sgn, "power": power, "charged": false}
