class_name AIController
extends RefCounted
## The CPU opponent. It produces the same kind of shot intent a finger does and goes
## through the same resolver and solver, so it cannot cheat on physics.

var diff: Dictionary
var rng: RandomNumberGenerator
var active := false
var react_left := 0.0
var hit_t := 0.0
## True if the CPU will get this ball wrong although it got there: a real swing that
## puts it into the net or out (Tactics.cpu_error; more often when it had to stretch).
var error := false
var error_kind := Tactics.ERR_NET
## True if it lunges and just misses (only against a super shot): it runs to just short
## of the ball and swings on time, so the racket is seen to go past it.
var whiff := false
var whiff_dt := 0.0
var whiff_off := 0.0
## True once the ball has reached the hit point and the return was made or missed.
var resolved := false


func _init(d: Dictionary, r: RandomNumberGenerator) -> void:
	diff = d
	rng = r


## Called when a ball starts coming towards the CPU. `err` is the chance it gets the
## ball wrong once there (Tactics.cpu_error). It always goes for a ball that is going in,
## and always swings at it.
func plan(pred: Dictionary, court: CourtSpec, side: int, err := 0.0, super_shot := false) -> void:
	active = pred.has_hit and not pred.net and court.is_in(pred.land, side)
	error = active and (rng.randf() < err or Game.force_fumble)
	error_kind = Tactics.error_kind(rng)
	whiff = error and super_shot
	resolved = false
	whiff_dt = 0.0
	whiff_off = 0.0
	if whiff:
		whiff_dt = rng.randf_range(-0.05, 0.07)
		whiff_off = rng.randf_range(0.5, 0.65)
	react_left = diff.react
	if active:
		hit_t = pred.hit_t + clampf(rng.randfn(0.0, 0.04), -0.08, 0.08)


func quality(stretched := 0.0) -> int:
	var r := rng.randf()
	if r < float(diff.perfect) * (1.0 - stretched):
		return HitResolver.Q_PERFECT
	return HitResolver.Q_GOOD if r < 0.75 * (1.0 - 0.5 * stretched) else HitResolver.Q_OK


## Where to hit (Tactics.cpu_intent). `opp` is the other player's position, `weak` true
## when her ball was an easy one, `stretched` how far the CPU had to reach. `friendly`
## (the practice rally) puts every ball near her.
func make_intent(court: CourtSpec, side: int, opp: Vector3, weak := false, stretched := 0.0, friendly := false) -> Dictionary:
	if friendly:
		var sgn := CourtSpec.side_sign(side)
		var xmax := court.half_w - 0.7
		var wx := clampf(opp.x * 0.6 + rng.randf_range(-0.8, 0.8), -xmax, xmax)
		return {"type": HitResolver.FLAT, "aim": wx / xmax * sgn, "power": rng.randf_range(0.35, 0.6), "charged": false}
	return Tactics.cpu_intent(court, rng, diff, side, opp, weak, stretched)


## Where to serve: anywhere across the box.
func serve_intent() -> Dictionary:
	return {"aim": rng.randf_range(-1.0, 1.0)}
