extends SceneTree
## Headless balance numbers: how often serves fault, for the CPU at each difficulty
## level and for the child at several assist levels; then whole matches against the
## CPU at each step of the ladder, for three kinds of child (see `_matches`).
## Run: godot --headless --path project -s tests/balance.gd

const N := 4000


func _init() -> void:
	var c := CourtSpec.stylised()
	var rng := RandomNumberGenerator.new()
	rng.seed = 11
	var stats := {"power": 3, "control": 3, "spin": 3}
	var game: Node = load("res://autoload/game.gd").new()
	game._can_save = false
	print("CPU serves (first-serve faults, double faults):")
	for lvl in [0.0, 1.0, 2.0, 3.0]:
		if lvl > float(game.DIFFICULTY.size() - 1):
			continue
		game.set_level(lvl)
		var d: Dictionary = game.diff()
		# The same split as AIController.quality().
		var r := _faults(c, rng, stats, 1, 0.0, float(d.aim_err) * 0.8, func() -> int:
			var x := rng.randf()
			return HitResolver.Q_PERFECT if x < float(d.perfect) else (HitResolver.Q_GOOD if x < 0.75 else HitResolver.Q_OK))
		print("  level %.0f: %4.1f%% first, %4.1f%% double" % [lvl, r.x * 100.0, r.y * 100.0])
	print("Child serves:")
	for assist in [0.9, 0.7, 0.5, 0.3, 0.0]:
		var r := _faults(c, rng, stats, 0, assist, 1.1 * (1.0 - assist), func() -> int:
			var x := rng.randf()
			return HitResolver.Q_PERFECT if x < 0.3 else (HitResolver.Q_GOOD if x < 0.7 else HitResolver.Q_OK))
		print("  assist %.1f: %4.1f%% first, %4.1f%% double" % [assist, r.x * 100.0, r.y * 100.0])
	_matches(game, c, rng)
	game.free()
	quit()


func _serve_in(c: CourtSpec, rng: RandomNumberGenerator, stats: Dictionary, side: int, right: bool,
		assist: float, err: float, q: int, second: bool) -> bool:
	var box := c.serve_box(side, right)
	var spec := HitResolver.resolve_serve({"aim": rng.randf_range(-1.0, 1.0)}, q, stats, box, side, rng, assist, err, second)
	# The solver lands within 5 cm of its target and always clears the net
	# (tests/run_tests.gd checks both), so the target decides it.
	return CourtSpec.in_box(spec.target, box)


func _faults(c: CourtSpec, rng: RandomNumberGenerator, stats: Dictionary, side: int, assist: float,
		err: float, quality: Callable) -> Vector2:
	var first := 0
	var double := 0
	for i in N:
		var right := i % 2 == 0
		if not _serve_in(c, rng, stats, side, right, assist, err, quality.call(), false):
			first += 1
			if not _serve_in(c, rng, stats, side, right, assist, err, quality.call(), true):
				double += 1
	return Vector2(first, double) / float(N)


# --- Whole matches ---------------------------------------------------------------
# A rally model built from the game's own parts: every shot goes through HitResolver,
# ShotSolver and the ball simulation, so nets, outs and service faults are real. What
# is modelled rather than played is the people:
#  - the child runs by itself (AUTO) and swipes at a time spread around the right one:
#    normal, `late` seconds late on average, `sd` wide; a swipe outside the hit window
#    is a miss, and two misses in a row widen the window as the match does;
#  - the CPU fumbles as AIController.plan does, and misses a ball it cannot run to
#    (its reaction time, then its speed) within reach.
# Charged shots and drop shots are left out, so a real child does a little better.

const KIDS := [
	{"name": "steady", "late": 0.04, "sd": 0.14},
	{"name": "typical", "late": 0.08, "sd": 0.26},
	{"name": "wild", "late": 0.12, "sd": 0.42},
]
const MATCHES := 240


func _matches(game: Node, c: CourtSpec, rng: RandomNumberGenerator) -> void:
	var kid_stats := {"speed": 3, "power": 2, "control": 4, "spin": 3}   # Mina
	var cpu_stats := {"speed": 3, "power": 3, "control": 3, "spin": 3}
	print("\nMatches to 3 against the CPU, moving by AUTO (%d per cell):" % MATCHES)
	print("  child wins the match % (points won %, mean rally) at each level")
	var levels := [0.0, 0.3, 0.6, 0.9, 1.2, 1.7, 2.2, 3.0]
	var head := "  %-8s" % ""
	for l in levels:
		head += "  L%.1f          " % l
	print(head)
	for kid: Dictionary in KIDS:
		var line := "  %-8s" % kid.name
		for l: float in levels:
			game.set_level(l)
			var won := 0
			var pts := Vector2.ZERO
			var shots := 0
			var rallies := 0
			for m in MATCHES:
				var r := _match(game, c, rng, kid, kid_stats, cpu_stats, m % 2)
				won += 1 if r.won else 0
				pts += r.points
				shots += r.shots
				rallies += r.rallies
			line += "  %3.0f%% (%2.0f%%, %3.1f)" % [100.0 * won / MATCHES, 100.0 * pts.x / (pts.x + pts.y),
				float(shots) / maxf(1.0, rallies)]
		print(line)
	print("  The ladder: rung r is level %.2f r on the first time up, +%.1f each time after;" % [
		game.LADDER_STEP, game.LAP_STEP])
	print("  each lost match in a row takes %.1f off (at most three)." % game.LOSS_EASE)


func _match(game: Node, c: CourtSpec, rng: RandomNumberGenerator, kid: Dictionary,
		kid_stats: Dictionary, cpu_stats: Dictionary, first: int) -> Dictionary:
	var d: Dictionary = game.diff()
	var sc := Scoring.new(3, first)
	var st := {"widen": 1.0, "misses": 0, "shots": 0}
	var rallies := 0
	while sc.winner() < 0:
		sc.award(_point(game, c, rng, d, kid, kid_stats, cpu_stats, sc, st))
		rallies += 1
	return {"won": sc.winner() == 0, "points": Vector2(sc.points[0], sc.points[1]),
		"shots": st.shots, "rallies": rallies}


func _home(c: CourtSpec, side: int) -> Vector3:
	return Vector3(0, 0, CourtSpec.side_sign(side) * (c.half_len - 0.3))


## One shot from `from`: where it goes, as ShotSolver.predict sees it.
func _fly(c: CourtSpec, from: Vector3, spec: Dictionary) -> Dictionary:
	from.y = clampf(from.y, 0.45, 2.9)
	var sol := ShotSolver.solve(c, from, spec.target, spec.flight, spec.spin)
	var sim := BallSim.new(c)
	sim.launch(from, sol.vel, sol.spin)
	return ShotSolver.predict(sim, c.half_len + 0.4)


## Can a player at `pos` get to the ball in time? The spot to stand is about 0.75 m to
## the side of the ball; within reach - 0.4 of it counts (match.gd `_in_reach`).
func _reaches(pos: Vector3, pred: Dictionary, speed: float, react: float, reach: float) -> bool:
	var hit: Vector3 = pred.hit
	var gap := maxf(0.0, Vector2(hit.x - pos.x, hit.z - pos.z).length() - 0.75)
	return gap - speed * maxf(0.0, float(pred.hit_t) - react) <= reach - 0.4


## Plays one point; returns the winner (0 the child, 1 the CPU).
func _point(game: Node, c: CourtSpec, rng: RandomNumberGenerator, d: Dictionary, kid: Dictionary,
		kid_stats: Dictionary, cpu_stats: Dictionary, sc: Scoring, st: Dictionary) -> int:
	var server := sc.server
	var right := (sc.points[0] + sc.points[1]) % 2 == 0
	var box := c.serve_box(server, right)
	var pos: Array[Vector3] = [_home(c, 0), _home(c, 1)]
	pos[server].x = c.serve_x(server, right)
	var speed := [game.run_speed(kid_stats), game.run_speed(cpu_stats) * float(d.speed)]
	# The serve: a fault, then a safer second serve.
	var pred := {}
	for attempt in 2:
		var q: int
		var err: float
		var assist := 0.0
		if server == 0:
			var x := rng.randf()
			q = HitResolver.Q_PERFECT if x < 0.3 else (HitResolver.Q_GOOD if x < 0.7 else HitResolver.Q_OK)
			assist = game.assist
			err = 1.1 * (1.0 - assist)
		else:
			var x := rng.randf()
			q = HitResolver.Q_PERFECT if x < float(d.perfect) else (HitResolver.Q_GOOD if x < 0.75 else HitResolver.Q_OK)
			err = float(d.aim_err) * 0.8
		var spec := HitResolver.resolve_serve({"aim": rng.randf_range(-1.0, 1.0)}, q,
			kid_stats if server == 0 else cpu_stats, box, server, rng, assist, err, attempt == 1)
		var from := pos[server] + Vector3(0.3 * CourtSpec.side_sign(server), 2.2, 0)
		pred = _fly(c, from, spec)
		if not pred.net and pred.has_land and CourtSpec.in_box(pred.land, box):
			break
		if attempt == 1:
			return 1 - server
	var hitter := server
	var last_q := HitResolver.Q_GOOD
	var rally := 1
	while true:
		var rc := 1 - hitter
		if pred.net or not pred.has_land or not c.is_in(pred.land, rc):
			return rc
		if not pred.has_hit:
			return hitter
		# The hitter heads back to the middle while the ball flies.
		pos[hitter] = pos[hitter].move_toward(_home(c, hitter), speed[hitter] * float(pred.hit_t))
		var intent: Dictionary
		var q: int
		var at: Vector3 = pred.hit
		if rc == 0:
			if not _reaches(pos[0], pred, speed[0], 0.0, game.REACH_HUMAN):
				return 1
			var off: float = rng.randfn(kid.late, kid.sd)
			if off < -float(d.early) * st.widen or off > float(d.late) * st.widen:
				st.misses += 1
				if st.misses >= 2:
					st.widen = minf(1.6, st.widen + 0.3)
				return 1
			st.misses = 0
			q = HitResolver.quality_for(off, float(d.qscale) * st.widen)
			var y := rng.randf()
			intent = {"type": HitResolver.TOPSPIN if y < 0.1 else (HitResolver.LOB if y < 0.18 else HitResolver.FLAT),
				"aim": rng.randf_range(-0.7, 0.7), "power": rng.randf_range(0.3, 0.85)}
			pred = _fly(c, pred.hit, HitResolver.resolve(intent, q, kid_stats, c, 0, rng,
				game.assist, 0.9 * (1.0 - game.assist), d.pace))
		else:
			var pressure := (0.12 if last_q == HitResolver.Q_PERFECT else 0.0) + rally * float(d.fumble) * 0.08
			if rng.randf() < float(d.fumble) + pressure:
				return 0
			if not _reaches(pos[1], pred, speed[1], float(d.react), game.REACH_CPU):
				return 0
			intent = _cpu_intent(c, rng, d, pos[0])
			var x := rng.randf()
			q = HitResolver.Q_PERFECT if x < float(d.perfect) else (HitResolver.Q_GOOD if x < 0.75 else HitResolver.Q_OK)
			pred = _fly(c, pred.hit, HitResolver.resolve(intent, q, cpu_stats, c, 1, rng, 0.0, d.aim_err, d.pace))
		# The receiver hit it from beside the ball.
		pos[rc] = Vector3(at.x, 0, at.z)
		last_q = q
		hitter = rc
		rally += 1
		st.shots += 1
	return 0


## AIController.make_intent for an opponent that runs by itself (spread 0), copied
## because AIController needs the Game autoload, which a -s script does not have.
func _cpu_intent(c: CourtSpec, rng: RandomNumberGenerator, d: Dictionary, opp: Vector3) -> Dictionary:
	var sgn := CourtSpec.side_sign(1)
	var xmax := c.half_w - 0.7
	var wx := 0.0
	var type := HitResolver.FLAT
	var power := rng.randf_range(0.35, 0.75)
	if rng.randf() < float(d.hard):
		wx = -xmax if opp.x > 0.0 else xmax
		power = rng.randf_range(0.7, 1.0)
		var r := rng.randf()
		if r < 0.15 and absf(opp.z) > c.half_len * 0.8:
			type = HitResolver.DROP
		elif r < 0.3:
			type = HitResolver.TOPSPIN
	else:
		wx = clampf(opp.x * 0.6 + rng.randf_range(-1.0, 1.0), -xmax, xmax)
	return {"type": type, "aim": wx / xmax * sgn, "power": power, "charged": false}
