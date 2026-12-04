class_name Odds
extends RefCounted
## When the CPU misses a ball it has run to. Shared by the game (match.gd) and the
## balance simulation (tests/balance.gd), so both use the same numbers.
##
## The user's rule (phase 3, docs/PHASE3.md section 1b): the CPU returns the child's
## first ball of a point; it misses that one only after a perfect hit, about 10% of the
## time in all. Later in the point it tires a little with each ball, so points last but
## do end. A super shot adds 50 points on top.
##
## Then (her next playtest: "still too easy... not enough volleys", the super never came
## before match 4): the CPU returns her first FREE_HITS - 1 hits of every point, whatever
## they are, and hustles to reach them (`free_hit`), so any point she keeps going fills
## the super meter on her third hit. From that hit on, the rules above apply.

## Her hits in a point the CPU always gets back: the first two (the super needs three).
const FREE_HITS := 3

## Extra miss chance a super shot gives (the user: "an extra 50% chance of scoring").
const CHARGED := 0.5


## `d` is a difficulty row (Game.DIFFICULTY, blended): `tire` is the miss chance added per
## return after the first (up to three times), `beat` the chance a perfect hit beats it.
## `nth` counts the CPU's returns in this point before this one (0 for its first; its
## serve does not count). `her_hits` counts her rally hits in the point, this one included.
static func miss_chance(d: Dictionary, nth: int, perfect: bool, charged: bool, her_hits := 99) -> float:
	if free_hit(her_hits) and not charged:
		return 0.0
	var m := float(d.tire) * float(mini(nth, 3))
	if perfect:
		m += float(d.beat) * (1.0 - m)
	if charged:
		m += CHARGED
	return clampf(m, 0.0, 0.95)


## True while the ball the CPU faces is one of her first FREE_HITS - 1 rally hits of the
## point: it will get there and send it back.
static func free_hit(her_hits: int) -> bool:
	return her_hits < FREE_HITS
