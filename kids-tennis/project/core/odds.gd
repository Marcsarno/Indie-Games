class_name Odds
extends RefCounted
## When the CPU misses a ball it has run to. Shared by the game (match.gd) and the
## balance simulation (tests/balance.gd), so both use the same numbers.
##
## The user's rule (phase 3, docs/PHASE3.md section 1b): the CPU returns the child's
## first ball of a point; it misses that one only after a perfect hit, about 10% of the
## time in all. Later in the point it tires a little with each ball, so points last but
## do end. A super shot adds 50 points on top.

## Extra miss chance a super shot gives (the user: "an extra 50% chance of scoring").
const CHARGED := 0.5


## `d` is a difficulty row (Game.DIFFICULTY, blended): `tire` is the miss chance added per
## return after the first (up to three times), `beat` the chance a perfect hit beats it.
## `nth` counts the CPU's returns in this point before this one (0 for its first; its
## serve does not count).
static func miss_chance(d: Dictionary, nth: int, perfect: bool, charged: bool) -> float:
	var m := float(d.tire) * float(mini(nth, 3))
	if perfect:
		m += float(d.beat) * (1.0 - m)
	if charged:
		m += CHARGED
	return clampf(m, 0.0, 0.95)
