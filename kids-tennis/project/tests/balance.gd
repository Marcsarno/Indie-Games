extends SceneTree
## Headless balance numbers: how often serves fault, for the CPU at each difficulty
## level and for the child at several assist levels; then whole matches against the
## CPU at each step of the ladder, for three kinds of child (see `_matches`).
## Run: godot --headless --path project -s tests/balance.gd
## Quick look while tuning (typical child, the odd ladder rungs, 120 matches, no serves):
##   godot --headless --path project -s tests/balance.gd -- quick [dash=2.0] [kid=steady]

const N := 4000


func _init() -> void:
	var c := CourtSpec.stylised()
	var rng := RandomNumberGenerator.new()
	rng.seed = 11
	var stats := {"power": 3, "control": 3, "spin": 3}
	var game: Node = load("res://autoload/game.gd").new()
	game._can_save = false
	for a in OS.get_cmdline_user_args():
		if a == "quick":
			quick = true
		elif a.begins_with("dash="):
			dash = float(a.substr(5))
		elif a.begins_with("set="):
			# set=err:0.04,0.02,0.01,0.005 tries other values for a column of Game.DIFFICULTY.
			var kv := a.substr(4).split(":")
			over[kv[0]] = Array(kv[1].split(",")).map(func(v: String) -> float: return float(v))
		elif a.begins_with("kid="):
			quick_kid = a.substr(4)
		elif a.begins_with("slow="):
			slow = float(a.substr(5))
		elif a.begins_with("wide="):
			wide = float(a.substr(5))
	if quick:
		_matches(game, c, rng)
		game.free()
		quit()
		return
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
# ShotSolver and the ball simulation, so nets, outs and service faults are real, and
# where shots go comes from core/tactics.gd as in the game. What is modelled rather
# than played is the people:
#  - the child runs by itself (AUTO) and swipes at a time spread around the right one:
#    normal, `late` seconds late on average, `sd` wide; a swipe outside the hit window
#    is a miss, and two misses in a row widen the window as the match does. She swipes
#    the right way (forehand or backhand) on `side_p` of balls and slams on `slam_p`;
#    her timing decides where her ball goes (Tactics.her_intent);
#  - every fourth hit of hers fills the super meter; she taps SUPER on 9 balls in 10
#    that come while it is full; a super never misses and adds the row's `super` to
#    the CPU's chance of getting the ball wrong;
#  - the CPU goes for every ball: it loses the point on a ball it cannot run to (its
#    reaction time, then its speed, within reach), and gets one it reached wrong at
#    Tactics.cpu_error, more often the more it had to stretch; its own shots come from
#    Tactics.cpu_intent and attack her weak balls;
#  - swiping to run (from match 2): a ball whose standing spot is more than `wide` to
#    her side needs a sideways swipe, which she makes on `run_p` of them, `run_t`
#    seconds after the CPU's hit; then she sprints at `dash` times her speed.
# Drop shots are left out.

## Copied from match.gd (a -s script cannot load it); `quick` can override them.
var wide := 1.4
var dash := 2.0
var quick := false
var quick_kid := "steady"
var over := {}
## Without the sideways swipe she jogs towards a wide ball at this share of her speed.
var slow := 0.25

## `side_p`: how often she swipes the right way (forehand right, backhand left);
## `slam_p`: how often she slams instead (straight up), whatever the timing.
const KIDS := [
	{"name": "sharp", "late": 0.0, "sd": 0.08, "run_p": 1.0, "run_t": 0.3, "side_p": 0.99, "slam_p": 0.1},
	{"name": "steady", "late": 0.04, "sd": 0.14, "run_p": 0.95, "run_t": 0.35, "side_p": 0.96, "slam_p": 0.15},
	{"name": "typical", "late": 0.08, "sd": 0.26, "run_p": 0.85, "run_t": 0.45, "side_p": 0.9, "slam_p": 0.2},
	{"name": "wild", "late": 0.12, "sd": 0.42, "run_p": 0.7, "run_t": 0.6, "side_p": 0.75, "slam_p": 0.25},
]
## She has to swipe to run to wide balls from match 2 (match.gd `_run_required`).
const RUN_FROM := 0.19
const SHUFFLE_K := 0.55
const MATCHES := 240


func _matches(game: Node, c: CourtSpec, rng: RandomNumberGenerator) -> void:
	var kid_stats := {"speed": 3, "power": 2, "control": 4, "spin": 3}   # Mina
	var cpu_stats := {"speed": 3, "power": 3, "control": 3, "spin": 3}
	print("\nMatches to %d against the CPU, moving by AUTO (%d per cell):" % [game.points_to_win,
		120 if quick else MATCHES])
	print("  child wins the match % (points won %, shots a point) at each level")
	# The nine rungs of the ladder the first time up, then the first rung of the next lap.
	var levels := []
	for r in 9:
		levels.append(r * float(game.LADDER_STEP))
	levels.append(float(game.LAP_STEP))
	var n_matches := MATCHES
	var kids := KIDS
	if quick:
		levels = [0.0, 0.4, 0.8, 1.2, 1.6]
		n_matches = 120
		kids = KIDS.filter(func(k: Dictionary) -> bool: return quick_kid == "all" or k.name == quick_kid)
		print("quick: dash %.2f, wide %.2f, slow %.2f, %s" % [dash, wide, slow, over])
	var head := "  %-8s" % ""
	for l in levels:
		head += "  L%.1f            " % l
	print(head)
	for kid: Dictionary in kids:
		var line := "  %-8s" % kid.name
		var line2 := "  %-8s" % ""
		var line3 := "  %-8s" % ""
		for l: float in levels:
			game.set_level(l)
			for key: String in over:
				var row: Array = over[key]
				var lv: float = game.level
				game.diff()[key] = lerpf(row[int(floorf(lv))], row[int(ceilf(lv))], lv - floorf(lv))
			var won := 0
			var pts := Vector2.ZERO
			var shots := 0
			var rallies := 0
			var tot := {"kid_hits": 0, "kid_perfect": 0, "faced": 0, "cpu_err": 0, "cpu_beaten": 0,
				"supers": 0, "super_won": 0, "wides": 0, "wide_lost": 0, "slams": 0, "slam_out": 0, "wrong": 0,
				"k_out": 0, "c_out": 0, "k_far": 0, "k_miss": 0, "faced_s": 0, "stretch": 0.0}
			for m in n_matches:
				var r := _match(game, c, rng, kid, kid_stats, cpu_stats, m % 2)
				won += 1 if r.won else 0
				pts += r.points
				shots += r.shots
				rallies += r.rallies
				for k: String in tot:
					tot[k] += r.st[k]
			line += "  %3.0f%% (%2.0f%%, %4.1f)  " % [100.0 * won / n_matches, 100.0 * pts.x / (pts.x + pts.y),
				float(shots) / maxf(1.0, rallies)]
			var plain := maxf(1, tot.faced - tot.faced_s)
			line2 += "  E%2.0f s.%02.0f S%3.1f/%2.0f W%2.0f/%2.0f%%" % [
				100.0 * tot.cpu_err / plain, 100.0 * tot.stretch / plain, float(tot.supers) / n_matches,
				100.0 * tot.super_won / maxf(1, tot.supers), float(tot.wides) / n_matches,
				100.0 * tot.wide_lost / maxf(1, tot.wides)]
			# How points end, a match: she lost it by a miss, a ball out of reach, a wide
			# ball, her ball out; she won it by a CPU ball out (not an error).
			line3 += "  m%3.1f f%3.1f w%3.1f o%3.1f c%3.1f" % [float(tot.k_miss) / n_matches,
				float(tot.k_far) / n_matches, float(tot.wide_lost) / n_matches,
				float(tot.k_out) / n_matches, float(tot.c_out) / n_matches]
		print(line)
		print(line2)
		print(line3)
	print("  E: % of her balls (not serves, not supers) the CPU gets wrong; s: how stretched it was")
	print("  for them on average; S: super shots a match / % of them the CPU misses (or cannot")
	print("  reach); W: wide balls she must swipe to run to, a match / % of them")
	print("  she loses (no swipe, or too late).")
	print("  Points a match she loses by m: a missed swipe, f: a ball out of reach, w: a wide ball,")
	print("  o: her ball out or in the net; c: points a match she wins by the CPU's ball going out.")
	print("  The ladder: rung r is level %.2f r on the first time up, +%.1f each time after;" % [
		game.LADDER_STEP, game.LAP_STEP])
	print("  each lost match in a row takes %.1f off (at most three)." % game.LOSS_EASE)


func _match(game: Node, c: CourtSpec, rng: RandomNumberGenerator, kid: Dictionary,
		kid_stats: Dictionary, cpu_stats: Dictionary, first: int) -> Dictionary:
	var d: Dictionary = game.diff()
	var sc := Scoring.new(game.points_to_win, first)
	var st := {"widen": 1.0, "misses": 0, "shots": 0, "kid_hits": 0, "kid_perfect": 0, "kid_n": 0,
		"faced": 0, "cpu_err": 0, "cpu_beaten": 0, "ready": false, "supers": 0, "super_won": 0,
		"wides": 0, "wide_lost": 0, "slams": 0, "slam_out": 0, "wrong": 0,
		"k_out": 0, "c_out": 0, "k_far": 0, "k_miss": 0, "faced_s": 0, "stretch": 0.0}
	var rallies := 0
	while sc.winner() < 0:
		sc.award(_point(game, c, rng, d, kid, kid_stats, cpu_stats, sc, st))
		rallies += 1
	return {"won": sc.winner() == 0, "points": Vector2(sc.points[0], sc.points[1]),
		"shots": st.shots, "rallies": rallies, "st": st}


func _home(c: CourtSpec, side: int) -> Vector3:
	return Vector3(0, 0, CourtSpec.side_sign(side) * (c.half_len - 0.3))


## One shot from `from`: where it goes, as ShotSolver.predict sees it.
func _fly(c: CourtSpec, from: Vector3, spec: Dictionary) -> Dictionary:
	from.y = clampf(from.y, 0.45, 2.9)
	var sol := ShotSolver.into_net(from, spec.target.x, spec.flight) if spec.get("into_net", false) \
		else ShotSolver.solve(c, from, spec.target, spec.flight, spec.spin)
	var sim := BallSim.new(c)
	sim.launch(from, sol.vel, sol.spin)
	return ShotSolver.predict(sim, c.half_len + 0.4)


## Can a player at `pos` get to the ball in time? The spot to stand is about 0.75 m to
## the side of the ball; within reach - 0.4 of it counts (match.gd `_in_reach`).
func _reaches(pos: Vector3, pred: Dictionary, speed: float, react: float, reach: float) -> bool:
	var hit: Vector3 = pred.hit
	var gap := maxf(0.0, Vector2(hit.x - pos.x, hit.z - pos.z).length() - 0.75)
	return gap - speed * maxf(0.0, float(pred.hit_t) - react - Tactics.ACCEL_T * 0.5) <= reach - 0.4


## True if the spot to stand for this ball (about 0.75 m beside it, on the nearer side)
## is more than WIDE to her side.
func _wide(pos: Vector3, pred: Dictionary) -> bool:
	var hx: float = pred.hit.x
	var sx := hx - 0.75 if absf(hx - 0.75 - pos.x) < absf(hx + 0.75 - pos.x) else hx + 0.75
	return absf(sx - pos.x) > wide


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
	var serve_ball := true
	var was_super := false
	var weak := false
	var rally := 1
	while true:
		var rc := 1 - hitter
		if pred.net or not pred.has_land or not c.is_in(pred.land, rc):
			if not serve_ball:
				st["k_out" if hitter == 0 else "c_out"] += 1
			return rc
		if not pred.has_hit:
			return hitter
		# The hitter heads back to the middle while the ball flies.
		# Side steps (slower) when the middle is near (match.gd SHUFFLE_K).
		var rec_k := SHUFFLE_K if pos[hitter].distance_to(_home(c, hitter)) < 2.6 else 1.0
		pos[hitter] = pos[hitter].move_toward(_home(c, hitter), speed[hitter] * rec_k * float(pred.hit_t))
		var intent: Dictionary
		var q: int
		var at: Vector3 = pred.hit
		if rc == 0:
			var use_super: bool = st.ready and rng.randf() < 0.9
			if not use_super and float(game.level) >= RUN_FROM and _wide(pos[0], pred):
				# A wide ball: she swipes sideways (or not), then sprints.
				st.wides += 1
				var t_run := maxf(0.2, rng.randfn(float(kid.run_t), 0.1))
				var swiped := rng.randf() <= float(kid.run_p)
				if (swiped and not _reaches(pos[0], pred, speed[0] * dash, t_run, game.REACH_HUMAN)) \
						or (not swiped and not _reaches(pos[0], pred, speed[0] * slow, 0.0, game.REACH_HUMAN)):
					st.wide_lost += 1
					return 1
			elif not use_super and not _reaches(pos[0], pred, speed[0], 0.0, game.REACH_HUMAN):
				st.k_far += 1
				return 1
			var off: float = 0.0 if use_super else rng.randfn(kid.late, kid.sd)
			# The same window as the game, shut before the ball's second bounce (match.gd).
			if off < -float(d.early) * st.widen or off > game.late_window(float(d.late) * st.widen, pred):
				st.misses += 1
				st.k_miss += 1
				if st.misses >= 2:
					st.widen = minf(1.6, st.widen + 0.3)
				return 1
			st.misses = 0
			q = HitResolver.quality_for(off, float(d.qscale) * st.widen)
			if not use_super:
				st.kid_hits += 1
				st.kid_perfect += 1 if q == HitResolver.Q_PERFECT else 0
			if use_super:
				q = HitResolver.Q_PERFECT
				intent = {"type": HitResolver.FLAT, "aim": -0.85 if pos[1].x > 0.0 else 0.85, "power": 1.0, "charged": true}
				st.ready = false
				st.supers += 1
				st.kid_n = 0
				weak = false
			else:
				# Her stroke (match.gd `_stroke_for`): the right way on `side_p` of balls,
				# a slam on `slam_p` of them; the timing decides where it goes.
				var stroke := Tactics.FH
				if rng.randf() < float(kid.slam_p):
					stroke = Tactics.SLAM
					st.slams += 1
				elif rng.randf() > float(kid.side_p):
					stroke = Tactics.WRONG
					st.wrong += 1
				var open := Tactics.open_side(0, pos[1].x, at.x, 1.0 if rng.randf() < 0.5 else -1.0)
				intent = Tactics.her_intent(stroke, q, off < 0.0, open)
				st.slam_out += 1 if intent.has("out") else 0
				if stroke == Tactics.WRONG:
					q = HitResolver.Q_OK
				weak = bool(intent.get("weak", false))
				# Her hits fill the meter whether they are in one point or not (match.gd).
				st.kid_n += 1
				if st.kid_n >= game.SUPER_HITS:
					st.ready = true
			was_super = use_super
			pred = _fly(c, pred.hit, HitResolver.resolve(intent, q, kid_stats, c, 0, rng,
				game.assist, 0.0 if use_super else 0.9 * (1.0 - game.assist), d.pace))
		else:
			# The CPU goes for every ball (match.gd): it misses only one it cannot reach,
			# or one it gets wrong (core/tactics.gd), more often when stretched.
			var gap := maxf(0.0, Vector2(at.x - pos[1].x, at.z - pos[1].z).length() - 0.75)
			var stretch := Tactics.stretch(gap, float(pred.hit_t) - float(d.react), speed[1], game.REACH_CPU - 0.4)
			st.faced += 1 if not serve_ball else 0
			if not _reaches(pos[1], pred, speed[1], float(d.react), game.REACH_CPU):
				st.cpu_beaten += 1
				st.super_won += 1 if was_super else 0
				return 0
			st.faced_s += 1 if was_super else 0
			st.stretch += stretch if not was_super else 0.0
			if rng.randf() < Tactics.cpu_error(d, stretch, was_super):
				st.cpu_err += 1 if not was_super else 0
				st.super_won += 1 if was_super else 0
				return 0
			intent = Tactics.cpu_intent(c, rng, d, 1, pos[0], weak, stretch)
			var x := rng.randf()
			q = HitResolver.Q_PERFECT if x < float(d.perfect) * (1.0 - stretch) else (HitResolver.Q_GOOD if x < 0.75 * (1.0 - 0.5 * stretch) else HitResolver.Q_OK)
			pred = _fly(c, pred.hit, HitResolver.resolve(intent, q, cpu_stats, c, 1, rng, 0.0, d.aim_err, d.pace))
		# The receiver hit it from beside the ball.
		pos[rc] = Vector3(at.x, 0, at.z)
		serve_ball = false
		hitter = rc
		rally += 1
		st.shots += 1
	return 0
