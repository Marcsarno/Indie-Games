extends SceneTree
## Headless unit tests for the simulation core.
## Run: godot --headless --path project -s tests/run_tests.gd
## (GUT could not be downloaded in the first build session; these use the same
## assert style and can move to GUT later.)

var _fail := 0
var _count := 0


func _init() -> void:
	_test_ball_sim()
	_test_solver()
	_test_scoring()
	_test_swipes()
	_test_quality()
	_test_ladder()
	_test_serve()
	_test_clips()
	print("%d checks, %d failed" % [_count, _fail])
	quit(1 if _fail > 0 else 0)


func ok(cond: bool, what: String) -> void:
	_count += 1
	if not cond:
		_fail += 1
		print("FAIL: " + what)


func _test_ball_sim() -> void:
	var court := CourtSpec.stylised()
	var paths := []
	for run in 2:
		var s := BallSim.new(court)
		s.launch(Vector3(1, 1, 6), Vector3(-2, 5, -12), Vector3(30, 0, 0))
		for i in 400:
			s.step()
		paths.append(s.pos)
	ok(paths[0] == paths[1], "same launch gives the same path")

	var b := BallSim.new(court)
	b.launch(Vector3(0, 2, 3), Vector3.ZERO, Vector3.ZERO)
	var vy_in := 0.0
	var ev := BallSim.EV_NONE
	while ev != BallSim.EV_BOUNCE:
		vy_in = b.vel.y
		ev = b.step()
	ok(b.vel.y > 0.0 and b.vel.y < absf(vy_in), "a bounce loses energy")
	ok(absf(b.vel.y / vy_in + BallSim.RESTITUTION) < 0.05, "bounce uses the restitution value")

	var n := BallSim.new(court)
	n.launch(Vector3(0, 0.5, 2), Vector3(0, 0, -10), Vector3.ZERO)
	var hit_net := false
	for i in 200:
		if n.step() == BallSim.EV_NET:
			hit_net = true
			break
	ok(hit_net and n.pos.z > 0.0, "a low ball hits the net and stays on its side")

	ok(court.is_in(Vector3(court.half_w, 0, -1), 1), "a ball on the sideline is in")
	ok(not court.is_in(Vector3(court.half_w + 0.2, 0, -1), 1), "a ball past the sideline is out")
	ok(not court.is_in(Vector3(0, 0, -court.half_len - 0.2), 1), "a ball past the baseline is out")
	ok(not court.is_in(Vector3(0, 0, 1), 1), "a ball on the wrong side is out")


func _test_solver() -> void:
	var worst := 0.0
	var net_fail := 0
	for court: CourtSpec in [CourtSpec.stylised(), CourtSpec.real70()]:
		var shots := [[0.8, 10.0], [1.05, 55.0], [1.1, -45.0], [1.0, -30.0], [1.9, 15.0], [0.62, 20.0]]
		for shot in shots:
			for fx in [-3.0, 0.0, 3.0]:
				for fz in [court.half_len + 1.0, court.half_len * 0.5, 2.0]:
					for tx in [-(court.half_w - 0.3), 0.0, court.half_w - 0.3]:
						for tz in [-1.5, -court.half_len * 0.5, -(court.half_len - 0.3)]:
							var from := Vector3(fx, 0.9, fz)
							var target := Vector3(tx, 0, tz)
							var sol := ShotSolver.solve(court, from, target, shot[0], shot[1])
							if sol.net:
								net_fail += 1
								continue
							var e: Vector3 = sol.land - Vector3(tx, BallSim.RADIUS, tz)
							worst = maxf(worst, Vector2(e.x, e.z).length())
	ok(worst < 0.05, "every solved shot lands within 5 cm (worst %.3f m)" % worst)
	ok(net_fail == 0, "no solved shot ends in the net (%d did)" % net_fail)

	var c := CourtSpec.stylised()
	var sol2 := ShotSolver.solve(c, Vector3(0, 0.9, 6), Vector3(1, 0, -5), 0.9, 10.0)
	var s := BallSim.new(c)
	s.launch(Vector3(0, 0.9, 6), sol2.vel, sol2.spin)
	var p := ShotSolver.predict(s, c.half_len + 1.0)
	ok(p.has_land and p.land.distance_to(sol2.land) < 0.001, "prediction matches the solver")
	ok(p.has_hit and p.hit_t > p.land_t, "the hit point comes after the bounce")


func _test_scoring() -> void:
	var sc := Scoring.new(3, 0)
	ok(sc.winner() == -1, "no winner at the start")
	sc.award(0)
	ok(sc.server == 1, "the server switches after a point")
	sc.award(1)
	sc.award(0)
	ok(sc.winner() == -1 and sc.server == 1, "2-1 is not a win")
	sc.award(0)
	ok(sc.winner() == 0, "first to 3 wins, no deuce")
	var four := Scoring.new(4, 1)
	for i in 3:
		four.award(1)
	ok(four.winner() == -1, "first-to-4 match is not won at 3")
	four.award(1)
	ok(four.winner() == 1, "first-to-4 match is won at 4")


func _stroke(from: Vector2, to: Vector2, bend := 0.0) -> PackedVector2Array:
	var pts := PackedVector2Array()
	var d := to - from
	var side := Vector2(-d.y, d.x).normalized()
	for i in 11:
		var k := i / 10.0
		pts.append(from + d * k + side * sin(k * PI) * bend)
	return pts


func _test_swipes() -> void:
	var h := 1280.0
	var up := SwipeDetector.classify(_stroke(Vector2(360, 1000), Vector2(360, 760)), 0.05, h)
	ok(up.type == HitResolver.FLAT and up.lane == 2 and not up.tap, "straight up is a flat shot down the middle")
	var left := SwipeDetector.classify(_stroke(Vector2(360, 1000), Vector2(200, 800)), 0.05, h)
	ok(left.lane == 0 and left.aim < 0.0, "swiping up-left aims left")
	var right := SwipeDetector.classify(_stroke(Vector2(360, 1000), Vector2(430, 800)), 0.05, h)
	ok(right.lane == 3, "a small angle to the right snaps to the next lane")
	var tap := SwipeDetector.classify(_stroke(Vector2(360, 1000), Vector2(365, 995)), 0.05, h)
	ok(tap.tap and tap.type == HitResolver.DROP, "a tap is a drop shot")
	var lob := SwipeDetector.classify(_stroke(Vector2(360, 1100), Vector2(360, 400)), 0.05, h)
	ok(lob.type == HitResolver.LOB, "a long swipe is a lob")
	var curve_r := SwipeDetector.classify(_stroke(Vector2(360, 1000), Vector2(360, 760), 80.0), 0.05, h)
	var curve_l := SwipeDetector.classify(_stroke(Vector2(360, 1000), Vector2(360, 760), -80.0), 0.05, h)
	ok(curve_r.type == HitResolver.TOPSPIN and curve_l.type == HitResolver.SLICE, "curved swipes give topspin and slice")
	var held := SwipeDetector.classify(_stroke(Vector2(360, 1000), Vector2(360, 760)), 0.5, h)
	ok(held.charged and not up.charged, "holding before the swipe charges the shot")
	var short_pow := SwipeDetector.classify(_stroke(Vector2(360, 1000), Vector2(360, 940)), 0.05, h)
	ok(short_pow.power < up.power, "a longer swipe has more power")
	ok(SwipeDetector.classify(PackedVector2Array(), 0.0, h).lane == 2, "an empty touch does not crash")
	var down := SwipeDetector.classify(_stroke(Vector2(360, 900), Vector2(300, 1080)), 0.05, h)
	ok(down.type == HitResolver.DROP and not down.tap and down.aim < 0.0, "a swipe pulled back is a drop shot, aimed by its lean")
	var side := SwipeDetector.classify(_stroke(Vector2(360, 900), Vector2(560, 880)), 0.05, h)
	ok(side.type == HitResolver.FLAT and side.lane == 4, "a sideways swipe is still a flat shot to the edge lane")
	ok(side.run == 1, "a sideways swipe to the right is a run to the right")
	var side_l := SwipeDetector.classify(_stroke(Vector2(360, 900), Vector2(160, 915)), 0.05, h)
	ok(side_l.run == -1, "a swipe to the left that dips a little is still a run to the left")
	var steep := SwipeDetector.classify(_stroke(Vector2(360, 1000), Vector2(210, 874)), 0.05, h)
	ok(steep.side == -1 and steep.run == -1, "50 degrees to the left is a backhand (a run before the ball is hers)")
	ok(left.side == -1 and right.side == 0, "38 degrees to the left is a backhand; 19 to the right is still a slam")
	ok(side.side == 1, "a sideways swipe to the right is a forehand")
	ok(up.side == 0 and down.side == 0 and tap.side == 0, "straight up (a slam), drops and taps have no side")
	ok(up.run == 0 and down.run == 0 and tap.run == 0, "slams, drops and taps are not runs")


func _test_ladder() -> void:
	var g: Node = load("res://autoload/game.gd").new()
	g._can_save = false
	g.p1 = "mina"
	ok(g.ladder().size() == 9 and not g.ladder().has("mina"), "the ladder is the nine other characters")
	var first: String = g.next_opponent()
	var l0: float = g.match_level()
	ok(not g.record_result(true, 3).champion and g.rung == 1, "a win moves one step up")
	ok(g.next_opponent() != first and g.match_level() > l0, "the next match is a new opponent and harder")
	var l1: float = g.match_level()
	g.record_result(false, 1)
	ok(g.rung == 1 and g.match_level() < l1, "a loss repeats the match, a little easier")
	g.record_result(true, 3)
	ok(g.losses == 0 and g.rung == 2, "a win clears the easing")
	var champion := false
	for i in 7:
		champion = g.record_result(true, 3).champion
	ok(champion and g.rung == 0 and g.laps == 1, "nine wins finish the ladder and start a harder one")
	ok(g.match_level() > l0, "the second ladder starts harder than the first")
	g.set_level(0.5)
	var d: Dictionary = g.diff()
	var rows: Array = g.DIFFICULTY
	ok(absf(float(d.err) - lerpf(rows[0].err, rows[1].err, 0.5)) < 0.0001 and absf(float(d.pace) - 1.15) < 0.001,
		"a level between two rows blends them")
	g.set_level(5.0)
	ok(float(g.diff().err) == float(rows[-1].err), "the level stops at the hardest row")
	_test_tactics(g)
	g.set_level(0.0)
	var easy_assist: float = g.assist
	g.set_level(2.0)
	ok(easy_assist >= 0.75 and g.assist <= 0.5, "help eases off on harder levels")
	g.free()

	# Unlocks: the first four to start with, a beaten opponent and star totals add more,
	# and every character keeps its own place on the ladder.
	var u: Node = load("res://autoload/game.gd").new()
	u._can_save = false
	u.p1 = "mina"
	ok(u.is_unlocked("zip") and not u.is_unlocked("kiki") and not u.is_unlocked("beach"), "four characters and the Stadium to start")
	u.p2 = "kiki"
	var r: Dictionary = u.record_result(true, 3)
	ok(u.is_unlocked("kiki") and r.new.has("kiki"), "beating a character unlocks them")
	u.p2 = "barnaby"
	u.stars = 5
	r = u.record_result(true, 3)
	ok(u.is_unlocked("beach") and r.new.has("beach") and u.is_unlocked("wobble") == false, "eight stars unlock the Beach")
	ok(u.stars_needed("wobble") == 10 and u.stars_needed("zip") == 0, "a locked character shows its star count")
	u.pick("zip")
	ok(u.rung == 0, "a new character starts its own ladder")
	u.rung = 4
	u.pick("mina")
	ok(u.rung == 2, "the first character's place is kept")
	u.pick("zip")
	ok(u.rung == 4, "and the second's")
	u.free()


## core/tactics.gd: the CPU always tries, gets a stretched ball wrong more often, and her
## timing decides where her ball goes.
func _test_tactics(g: Node) -> void:
	g.set_level(0.0)
	var e: Dictionary = g.diff()
	ok(Tactics.stretch(1.0, 1.2, 5.0, 0.9) == 0.0, "a ball it gets to with time to spare is no stretch")
	ok(Tactics.stretch(3.0, 0.6, 5.0, 0.9) > 0.8, "a fast ball to the far side is a big stretch")
	ok(Tactics.stretch(2.0, 0.9, 5.0, 0.9) > Tactics.stretch(1.0, 0.9, 5.0, 0.9), "further is more of a stretch")
	ok(Tactics.cpu_error(e, 0.0) == float(e.err) and float(e.err) <= 0.1, "a comfortable ball is rarely wrong")
	ok(Tactics.cpu_error(e, 1.0) > 0.6, "a full stretch is often wrong on Easy")
	ok(absf(Tactics.cpu_error(e, 0.0, true) - float(e.err) - 0.5) < 0.0001, "a super adds the user's 50% on Easy")
	g.set_level(2.0)
	var hd: Dictionary = g.diff()
	ok(Tactics.cpu_error(hd, 0.5) < Tactics.cpu_error(e, 0.5), "a harder opponent gets fewer wrong")
	ok(Tactics.cpu_error(hd, 0.0, true) < Tactics.cpu_error(e, 0.0, true), "and saves more supers")
	var rng := RandomNumberGenerator.new()
	rng.seed = 5
	var kinds := [0, 0, 0]
	for i in 400:
		kinds[Tactics.error_kind(rng)] += 1
	ok(kinds[Tactics.ERR_NET] > kinds[Tactics.ERR_LONG] and kinds[Tactics.ERR_WIDE] > 40, "errors: mostly the net, some long or wide")
	# The open side: away from the opponent; with the opponent in the middle, cross-court.
	ok(Tactics.open_side(0, 1.5, 0.0) == -1.0 and Tactics.open_side(0, -1.5, 0.0) == 1.0, "she aims away from the CPU")
	ok(Tactics.open_side(1, 1.5, 0.0) == 1.0, "the CPU's aim is from its own side")
	ok(Tactics.open_side(0, 0.0, 1.0) == -1.0, "with the CPU in the middle she goes cross-court")
	var p := Tactics.her_intent(Tactics.FH, HitResolver.Q_PERFECT, false, 1.0)
	var o := Tactics.her_intent(Tactics.FH, HitResolver.Q_OK, false, 1.0)
	ok(p.aim > 0.9 and p.power > o.power and absf(o.aim) < 0.3 and o.weak and not p.weak,
		"a perfect hit goes fast to the far corner, an OK one slow near the middle")
	var w := Tactics.her_intent(Tactics.WRONG, HitResolver.Q_PERFECT, false, 1.0)
	ok(w.weak and w.power == 0.0, "the wrong way is a weak pop-up")
	var sg := Tactics.her_intent(Tactics.SLAM, HitResolver.Q_GOOD, false, 1.0)
	ok(sg.slam and not sg.has("out"), "a good slam stays in")
	ok(Tactics.her_intent(Tactics.SLAM, HitResolver.Q_OK, true, 1.0).out == "long"
		and Tactics.her_intent(Tactics.SLAM, HitResolver.Q_OK, false, 1.0).out == "wide", "an OK slam goes long (early) or wide (late)")
	# Her weak balls get attacked: the CPU's ball goes further from her.
	var c := CourtSpec.stylised()
	var her := Vector3(-1.0, 0, c.half_len - 0.3)
	var far := [0.0, 0.0]
	for weak in [false, true]:
		for i in 400:
			var it := Tactics.cpu_intent(c, rng, hd, 1, her, weak, 0.0)
			var x: float = it.aim * (c.half_w - 0.7) * CourtSpec.side_sign(1)
			far[int(weak)] += absf(x - her.x) / 400.0
	ok(far[1] > far[0] + 0.5, "a weak ball of hers is punished: the CPU's ball goes further from her")
	# Errors are real shots: into the net, long or wide.
	for k in [Tactics.ERR_NET, Tactics.ERR_LONG, Tactics.ERR_WIDE]:
		var spec := HitResolver.resolve(Tactics.error_intent(k, 0.3), HitResolver.Q_GOOD,
			{"power": 3, "control": 3, "spin": 3}, c, 1, rng, 0.0, 0.4, 1.0)
		var from := Vector3(0.5, 1.0, -c.half_len + 0.5)
		var sol := ShotSolver.into_net(from, spec.target.x, spec.flight) if spec.into_net \
			else ShotSolver.solve(c, from, spec.target, spec.flight, spec.spin)
		var sim := BallSim.new(c)
		sim.launch(from, sol.vel, sol.spin)
		var pr := ShotSolver.predict(sim, c.half_len + 0.4)
		ok(pr.net if k == Tactics.ERR_NET else (pr.has_land and not c.is_in(pr.land, 0)),
			"a CPU error %s really misses" % ["into the net", "long", "wide"][k])


func _test_quality() -> void:
	ok(HitResolver.quality_for(0.036) == HitResolver.Q_PERFECT, "0.036 s is still perfect")
	ok(HitResolver.quality_for(-0.037) == HitResolver.Q_GOOD, "just past the perfect window is good")
	ok(HitResolver.quality_for(0.16) == HitResolver.Q_GOOD, "0.16 s is still good")
	ok(HitResolver.quality_for(0.161) == HitResolver.Q_OK, "just past the good window is ok")
	ok(HitResolver.quality_for(0.05, 1.6) == HitResolver.Q_PERFECT, "a widened window is more forgiving")
	# The timing meter's words follow the same rule as the hit, across the whole window.
	var agree := true
	var q_of := {"perfect": HitResolver.Q_PERFECT, "good": HitResolver.Q_GOOD, "early": HitResolver.Q_OK, "late": HitResolver.Q_OK}
	for i in 241:
		var dt := -0.6 + i * 0.005
		var lab := HitResolver.timing_label(dt, 0.5, 0.4, 1.4)
		if dt < -0.5 or dt > 0.4:
			agree = agree and lab == ("too early" if dt < 0.0 else "too late")
		else:
			agree = agree and q_of.get(lab, -1) == HitResolver.quality_for(dt, 1.4)
	ok(agree, "the timing meter's word matches the hit quality everywhere")
	# The rankings: she starts last, passes one opponent a win, and is first at the end.
	var r0 := Scoring.ranks(9, 0)
	var r3 := Scoring.ranks(9, 3)
	var r9 := Scoring.ranks(9, 9)
	ok(r0.me == 10 and r0.opp[0] == 9 and r0.opp[8] == 1, "she starts at #10, the gentlest at #9")
	ok(r3.me == 7 and r3.opp[2] == 8 and r3.opp[3] == 6, "after three wins she is #7, between them")
	ok(r9.me == 1 and r9.opp[8] == 2, "a champion is #1")
	var all := [r3.me]
	all.append_array(r3.opp)
	all.sort()
	ok(all == [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], "every rank is held once")


func _test_serve() -> void:
	var c := CourtSpec.stylised()
	var rng := RandomNumberGenerator.new()
	rng.seed = 7
	var stats := {"power": 3, "control": 3, "spin": 3}
	var bad := 0
	var diag := true
	for server in 2:
		for right in [true, false]:
			var box := c.serve_box(server, right)
			var sx := c.serve_x(server, right)
			# Diagonal: the box is on the other side of the centre line from the server.
			diag = diag and signf((box.x + box.z) * 0.5) == -signf(sx)
			for aim in [-1.0, 0.0, 1.0]:
				for q in 3:
					var spec := HitResolver.resolve_serve({"aim": aim}, q, stats, box, server, rng, 0.0, 0.0, false)
					var from := Vector3(sx, 2.3, CourtSpec.side_sign(server) * (c.half_len + 0.35))
					var sol := ShotSolver.solve(c, from, spec.target, spec.flight, spec.spin)
					if sol.net or not CourtSpec.in_box(sol.land, box):
						bad += 1
	ok(diag, "every service box is diagonally across from the server")
	ok(bad == 0, "serves with no scatter clear the net and land in the box (%d did not)" % bad)
	# With help on, a wild second serve is still pulled into the box.
	var box2 := c.serve_box(0, true)
	var in_all := true
	for i in 50:
		var spec := HitResolver.resolve_serve({"aim": 1.0}, HitResolver.Q_OK, stats, box2, 0, rng, 0.7, 2.5, true)
		in_all = in_all and CourtSpec.in_box(spec.target, box2)
	ok(in_all, "a helped second serve always aims inside the box")
	ok(not CourtSpec.in_box(Vector3(0.5, 0, -4.2), box2), "past the service line is out of the box")


## Every character has low and high versions of both swings, meeting the ball
## lower and higher than the plain one, at the same moment in the clip.
func _test_clips() -> void:
	for id: String in ClipTable.DATA:
		var clips: Dictionary = ClipTable.DATA[id].clips
		for base in ["forehand", "backhand"]:
			var lo: Dictionary = clips.get(base + "-low", {})
			var hi: Dictionary = clips.get(base + "-high", {})
			var mid: Dictionary = clips[base]
			ok(not lo.is_empty() and not hi.is_empty(), "%s has %s-low and -high" % [id, base])
			if lo.is_empty() or hi.is_empty():
				continue
			ok(lo.contact_at.z + 0.3 < mid.contact_at.z and mid.contact_at.z + 0.3 < hi.contact_at.z,
				"%s %s: low %.2f < plain %.2f < high %.2f" % [id, base, lo.contact_at.z, mid.contact_at.z, hi.contact_at.z])
			ok(is_equal_approx(lo.contact, mid.contact) and is_equal_approx(hi.contact, mid.contact),
				"%s %s variants share the contact time" % [id, base])
