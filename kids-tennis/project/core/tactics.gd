class_name Tactics
extends RefCounted
## Where shots go and when the CPU gets one wrong. Shared by the game (match.gd,
## ai_controller.gd) and the balance simulation (tests/balance.gd), so both play by the
## same rules. Replaces core/odds.gd (the CPU's planned misses).
##
## The user, after she beat the whole ladder losing few points: the CPU must always try
## for the ball ("there shouldn't be any occasions where they don't swing at all unless
## they're so far away from the ball"), points should be won "when you're hitting it,
## not in an easy spot for them to return", the CPU should "sidestep and run" for most
## returns, its balls should make her move, with "more variety of where the ball lands",
## and "swipe left for your backhand or right for the forehand ... or if you want to
## slam it, you can swipe straight forward".
##
## So: the CPU returns every ball it can run to. It only gets one wrong now and then,
## with a real swing that puts the ball in the net or out, and much more often when it
## had to stretch for the ball. Her timing decides where her ball goes: a perfect one
## goes to the far corner away from the CPU, an OK one lands near it.

## Her strokes, from the way she swiped.
enum { FH, BH, SLAM, WRONG, DROP }

## A CPU error: into the net, long, or wide.
enum { ERR_NET, ERR_LONG, ERR_WIDE }

## Extra error chance a super shot gives the CPU (the user: "an extra 50% chance") when
## the difficulty row has no `super` column. The rows start there on Easy and come down
## for the later opponents, who save more supers ("What a save!").
const SUPER_ERR := 0.5

## Players build up to full speed over this long (player.gd); the reach rules count the
## start as half of it lost.
const ACCEL_T := 0.18

## A player who gets to the spot this long before the ball, or longer, is comfortable;
## any less is a stretch (a fast ball to the corner gives the other player very little).
const EASY_T := 0.5


## How stretched a player is for a ball, 0 (there in time, with room to spare) to 1
## (only just in reach). `gap` is the distance to the spot to stand when the ball was
## hit, `t` the time it has to run (after its reaction time), `reach` how far short of
## the spot it can stop and still hit the ball.
static func stretch(gap: float, t: float, speed: float, reach: float) -> float:
	var spare := t - ACCEL_T * 0.5 - gap / maxf(speed, 0.1)
	return clampf((EASY_T - spare) / (EASY_T + reach / maxf(speed, 0.1)), 0.0, 1.0)


## The chance the CPU gets a ball it reached wrong (net or out). `d` is a difficulty row
## (Game.DIFFICULTY, blended): `err` on a comfortable ball, plus `press` times the
## stretch squared, so only real stretches cost much.
static func cpu_error(d: Dictionary, s: float, super_shot := false) -> float:
	var e := float(d.err) + float(d.press) * s * s
	if super_shot:
		e += float(d.get("super", SUPER_ERR))
	return clampf(e, 0.0, 0.95)


## Which error: mostly the net, sometimes long, sometimes wide.
static func error_kind(rng: RandomNumberGenerator) -> int:
	var r := rng.randf()
	return ERR_NET if r < 0.55 else (ERR_LONG if r < 0.8 else ERR_WIDE)


## The open side for a hitter on `side`, in the hitter's own aim terms (+1 is their
## right): away from the opponent at `opp_x`; with the opponent in the middle,
## cross-court from where the hitter stands (`me_x`), as real players do.
static func open_side(side: int, opp_x: float, me_x: float, fallback := 1.0) -> float:
	var sgn := CourtSpec.side_sign(side)
	if absf(opp_x) > 0.5:
		return -signf(opp_x) * sgn
	if absf(me_x) > 0.3:
		return -signf(me_x) * sgn
	return fallback


## Her shot (the near player), from her stroke and timing. `early` says which side of
## the ideal moment an OK hit was on. Returns an intent for HitResolver.resolve.
## - forehand or backhand the right way: PERFECT to the far corner away from the CPU,
##   deep and fast; GOOD to the open side; OK a slower ball near the middle.
## - SLAM (straight up): the fastest ball, deep, not as wide. It needs GOOD timing: an
##   OK slam goes long (early) or wide (late).
## - WRONG (sideways the wrong way for this ball): it comes off the frame, a slow ball
##   to the middle that the CPU can attack.
static func her_intent(stroke: int, q: int, early: bool, open: float) -> Dictionary:
	var it := {"type": HitResolver.FLAT, "aim": 0.0, "power": 0.5, "charged": false, "stroke": stroke}
	match stroke:
		SLAM:
			it.slam = true
			it.power = 1.0
			if q == HitResolver.Q_PERFECT:
				it.aim = open * 0.75
			elif q == HitResolver.Q_GOOD:
				it.aim = open * 0.5
			else:
				it.aim = open * 0.5
				it.out = "long" if early else "wide"
		WRONG:
			it.aim = open * 0.1
			it.power = 0.0
			it.weak = true
		DROP:
			it.type = HitResolver.DROP
			it.aim = open * 0.5
		_:
			it.aim = open * [0.25, 0.68, 0.95][q]
			it.power = [0.38, 0.7, 0.92][q]
			it.weak = q == HitResolver.Q_OK
	return it


## The CPU's shot. `opp` is her position; `weak` true when her ball was easy (off the
## frame, or an OK hit); `s` how stretched the CPU was. `d.hard` is how often a
## comfortable CPU attacks (to the open side, deep and fast); a stretched one rarely
## can, and its ordinary ball is slower and nearer the middle. `d.width` is how much of
## the court's width its ordinary balls use, at depths from short to deep.
static func cpu_intent(court: CourtSpec, rng: RandomNumberGenerator, d: Dictionary, side: int,
		opp: Vector3, weak: bool, s: float) -> Dictionary:
	var sgn := CourtSpec.side_sign(side)
	var xmax := court.half_w - 0.7
	var attack := float(d.hard) * (1.0 - s)
	if weak:
		attack = minf(0.95, attack + 0.45 * (1.0 - s))
	var away := -signf(opp.x) if absf(opp.x) > 0.3 else (1.0 if rng.randf() < 0.5 else -1.0)
	var wx := 0.0
	var power := 0.5
	var type := HitResolver.FLAT
	if rng.randf() < attack:
		wx = away * xmax * rng.randf_range(0.7, 1.0)
		power = rng.randf_range(0.7, 1.0)
		var r := rng.randf()
		if r < 0.12 and absf(opp.z) > court.half_len * 0.8:
			type = HitResolver.DROP
		elif r < 0.3:
			type = HitResolver.TOPSPIN
	else:
		var width := float(d.width) * (1.0 - 0.5 * s)
		wx = rng.randf_range(-1.0, 1.0) * xmax * width
		power = rng.randf_range(0.15, 0.8) * (1.0 - 0.4 * s)
	return {"type": type, "aim": wx / xmax * sgn, "power": power, "charged": false}


## A CPU error as an intent: a real swing whose ball goes into the net or out.
static func error_intent(kind: int, aim: float) -> Dictionary:
	var it := {"type": HitResolver.FLAT, "aim": aim, "power": 0.6, "charged": false}
	it.out = ["net", "long", "wide"][kind]
	return it
