extends Node3D
## Match controller: builds the scene and runs the state machine
## Boot -> Serve -> Toss -> Rally -> PointEnd -> (Serve | MatchEnd).

enum St { BOOT, SERVE, TOSS, RALLY, POINT_END, MATCH_END }

const HUMAN := 0
const CPU := 1
const TOSS_V := 6.2
const TOSS_APEX := TOSS_V / BallSim.GRAVITY

var court: CourtSpec
var rng := RandomNumberGenerator.new()
var scoring: Scoring
var ai: AIController
var state := St.BOOT
var state_t := 0.0
var players: Array[TennisPlayer] = []
var ball: Ball
var cam: CameraRig
var hud: Hud
var swipe: SwipeDetector
var land_ring: MeshInstance3D

var last_hitter := -1
var pred := {}
var rally := 0
var serving := false
var gauge := 0.0
var charges := 0
var pending := {}
var miss_streak := 0
var widen := 1.0
var toss_t := 0.0
var toss_from := Vector3.ZERO
var cpu_timer := 0.0
var cpu_goal := Vector3.ZERO
var cpu_serve_t := 0.0
var serve_ready_t := 0.0
var end_side := -1
var awarded := false
var last_point := ""
var _low_t := 0.0
var _run_t := 0.0


func _ready() -> void:
	court = Game.make_court()
	rng.seed = Game.seed_value

	var env := Environment.new()
	env.background_mode = Environment.BG_COLOR
	env.background_color = Color("78c0f2")
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color.WHITE
	env.ambient_light_energy = 0.8
	var we := WorldEnvironment.new()
	we.environment = env
	add_child(we)
	var sun := DirectionalLight3D.new()
	sun.rotation_degrees = Vector3(-52, 28, 0)
	sun.light_energy = 0.85
	add_child(sun)

	var view := CourtView.new()
	add_child(view)
	view.build(court)

	var looks := ["mina", "penny"]
	for i in 2:
		var p := TennisPlayer.new()
		add_child(p)
		p.setup(i, looks[i], Game.CHARACTERS[looks[i]])
		p.position = _home(i)
		p.target = p.position
		players.append(p)

	ball = Ball.new()
	add_child(ball)
	ball.setup(court)
	ball.place(Vector3(0, 1.0, court.half_len))

	land_ring = Look.part(self, Look.torus(0.42, 0.55), Color.WHITE, Vector3.ZERO, Vector3(1, 0.05, 1), true)
	land_ring.visible = false

	cam = CameraRig.new()
	add_child(cam)
	cam.setup(court, Game.cam_tilt_deg, Game.cam_fov)
	cam.make_current()

	hud = Hud.new()
	add_child(hud)
	swipe = SwipeDetector.new()
	add_child(swipe)
	swipe.intent.connect(_on_intent)
	swipe.touched.connect(_on_touched)

	hud.set_score([0, 0])
	hud.show_overlay("KIDS\nTENNIS", "TAP TO PLAY", "No sound? Check the silent switch.", 0)


func _home(side: int) -> Vector3:
	return Vector3(0, 0, CourtSpec.side_sign(side) * (court.half_len - 0.3))


func _hand(side: int) -> Vector3:
	var s := CourtSpec.side_sign(side)
	return players[side].position + Vector3(-0.3 * s, 1.05, -0.45 * s)


## Where a player stands so the ball arrives on the racket side.
func _stand_for(side: int, hit: Vector3) -> Vector3:
	var s := CourtSpec.side_sign(side)
	var x := clampf(hit.x - 0.4 * s, -(court.half_w + 1.2), court.half_w + 1.2)
	var z := clampf(hit.z * s + 0.15, 0.9, court.half_len + 1.6)
	return Vector3(x, 0, z * s)


func _start_match() -> void:
	scoring = Scoring.new(Game.points_to_win, HUMAN)
	ai = AIController.new(Game.diff(), rng)
	players[CPU].speed_scale = Game.diff().speed
	gauge = 0.0
	charges = 0
	miss_streak = 0
	widen = 1.0
	hud.hide_overlay()
	hud.set_score(scoring.points)
	hud.set_gauge(gauge, charges)
	_enter_serve(true)


func _enter_serve(reposition: bool) -> void:
	state = St.SERVE
	state_t = 0.0
	pred = {}
	pending = {}
	last_hitter = -1
	rally = 0
	land_ring.visible = false
	var sv := scoring.server
	if reposition:
		for i in 2:
			players[i].set_mood(0)
		var s := CourtSpec.side_sign(sv)
		players[sv].target = Vector3(0.9 * s, 0, s * (court.half_len + 0.35))
		players[1 - sv].target = _home(1 - sv)
	cpu_timer = 1.2 if reposition else 0.5
	serve_ready_t = 0.35 if reposition else 0.0
	hud.set_hint("TAP!" if sv == HUMAN else "")


func _on_touched() -> void:
	if state == St.BOOT:
		Sfx.play("start")
		_start_match()
	elif state == St.MATCH_END and state_t > 1.2:
		Sfx.play("start")
		_start_match()


func _on_intent(d: Dictionary) -> void:
	match state:
		St.SERVE:
			if scoring.server == HUMAN and state_t >= serve_ready_t:
				_toss()
		St.TOSS:
			if scoring.server == HUMAN:
				pending = d
		St.RALLY:
			# The first swipe inside the window counts; mashing does not improve it.
			if _swing_open():
				if pending.is_empty():
					pending = d
					pending.at = ball.sim.time
			else:
				players[HUMAN].swing()


func _toss() -> void:
	state = St.TOSS
	state_t = 0.0
	toss_t = 0.0
	toss_from = _hand(scoring.server)
	pending = {}
	cpu_serve_t = TOSS_APEX + clampf(rng.randfn(0.0, 0.06), -0.12, 0.12)
	Sfx.play("toss")
	hud.set_hint("SWIPE UP!" if scoring.server == HUMAN else "")


func _serve_hit(side: int, intent: Dictionary, q: int) -> void:
	var it := intent.duplicate()
	it.type = HitResolver.FLAT
	it.power = 0.25
	it.charged = false
	var err: float = 0.9 * (1.0 - Game.assist) if side == HUMAN else float(Game.diff().aim_err) * 0.5
	var spec := HitResolver.resolve(it, q, players[side].stats, court, side, rng,
		Game.assist if side == HUMAN else 0.0, err, Game.diff().pace)
	spec.flight = [0.95, 0.85, 0.72][q] * float(Game.diff().pace)
	_launch(side, spec, q, true)
	serving = true
	hud.set_hint("")


func _launch(side: int, spec: Dictionary, q: int, serving_now := false) -> void:
	var from := ball.sim.pos
	from.y = clampf(from.y, 0.45, 2.9)
	var sol := ShotSolver.solve(court, from, spec.target, spec.flight, spec.spin)
	ball.sim.launch(from, sol.vel, sol.spin)
	last_hitter = side
	serving = false
	rally += 1
	state = St.RALLY
	state_t = 0.0
	pending = {}
	pred = ShotSolver.predict(ball.sim, court.half_len + 1.0)
	players[side].swing()
	players[side].target = _home(side)
	var rc := 1 - side
	var goal := players[rc].position
	if pred.has_hit and not pred.net:
		goal = _stand_for(rc, pred.hit)
	if rc == CPU:
		cpu_goal = goal
		var pressure := 0.35 if spec.get("charged", false) else (0.12 if q == HitResolver.Q_PERFECT else 0.0)
		# The CPU tires in a long rally, so rallies end and the child wins them.
		pressure += rally * float(Game.diff().fumble) * 0.08
		ai.plan(pred, court, CPU, 0.0 if serving_now else pressure)
	else:
		players[rc].target = goal
	land_ring.visible = pred.has_land and not pred.net
	if land_ring.visible:
		land_ring.position = Vector3(pred.land.x, 0.03, pred.land.z)
	Sfx.play("hit_perfect" if q == HitResolver.Q_PERFECT else "hit")
	if spec.get("charged", false):
		cam.shake(0.22)


## True while a swipe will count. The ring under the player is green for this long.
func _swing_open() -> bool:
	if state != St.RALLY or last_hitter != CPU or pred.is_empty():
		return false
	if not pred.has_hit or pred.net or ball.sim.bounces >= 2:
		return false
	var t := ball.sim.time
	var d := Game.diff()
	return t >= pred.hit_t - float(d.early) * widen and t <= pred.hit_t + float(d.late) * widen


func _human_hit() -> void:
	var it := pending
	var q := HitResolver.quality_for(float(it.at) - float(pred.hit_t), float(Game.diff().qscale) * widen)
	if it.get("charged", false):
		if charges > 0:
			charges -= 1
			q = HitResolver.Q_PERFECT
			Sfx.play("charge")
		else:
			it.charged = false
	var spec := HitResolver.resolve(it, q, players[HUMAN].stats, court, HUMAN, rng,
		Game.assist, 0.9 * (1.0 - Game.assist), Game.diff().pace)
	_launch(HUMAN, spec, q)
	if charges < 2:
		gauge += [0.12, 0.22, 0.36][q]
		if gauge >= 1.0:
			gauge -= 1.0
			charges += 1
			Sfx.play("charge", -6.0)
		if charges >= 2:
			gauge = 0.0
	hud.set_gauge(gauge, charges)
	hud.flash(["OK", "GOOD!", "PERFECT!"][q], [Color.WHITE, Color("9be36b"), Hud.GOLD][q])
	miss_streak = 0


func _cpu_hit() -> void:
	var it := ai.make_intent(court, CPU, players[HUMAN].position)
	var q := ai.quality()
	var spec := HitResolver.resolve(it, q, players[CPU].stats, court, CPU, rng, 0.0,
		Game.diff().aim_err, Game.diff().pace)
	ai.active = false
	_launch(CPU, spec, q)


func _end_point(winner: int, text: String) -> void:
	state = St.POINT_END
	state_t = 0.0
	end_side = winner
	awarded = false
	land_ring.visible = false
	pending = {}
	hud.set_hint("")
	scoring.best_rally = maxi(scoring.best_rally, rally)
	last_point = "%s to %d, last hitter %d, bounces %d, rally %d, ball %s" % [
		text if text != "" else "second bounce", winner, last_hitter, ball.sim.bounces, rally, ball.sim.pos]
	if winner < 0:
		hud.message("LET")
		return
	players[winner].set_mood(1)
	players[1 - winner].set_mood(2)
	if winner == HUMAN:
		hud.message(text if text != "" else "POINT!", Hud.GOLD)
		Sfx.play("win")
	else:
		hud.message(text if text != "" else "NICE TRY!")
		Sfx.play("lose", -4.0)
		if last_hitter == CPU:
			# The player missed a ball. After two in a row, widen the hit window.
			miss_streak += 1
			if miss_streak >= 2:
				widen = minf(1.6, widen + 0.3)


func _on_ball_event(ev: int) -> void:
	if ev == BallSim.EV_NET:
		Sfx.play("net")
		_end_point(-1 if serving else 1 - last_hitter, "NET")
	elif ev == BallSim.EV_BOUNCE:
		Sfx.play("bounce")
		if ball.sim.bounces == 1:
			land_ring.visible = false
			if not court.is_in(ball.sim.pos, 1 - last_hitter):
				Sfx.play("out")
				_end_point(1 - last_hitter, "OUT")
		elif ball.sim.bounces == 2:
			_end_point(last_hitter, "")


func _physics_process(dt: float) -> void:
	state_t += dt
	match state:
		St.SERVE:
			ball.place(_hand(scoring.server))
			if scoring.server == CPU:
				cpu_timer -= dt
				if cpu_timer <= 0.0 and players[CPU].dist_to(players[CPU].target) < 0.1:
					_toss()
		St.TOSS:
			_tick_toss(dt)
		St.RALLY:
			_tick_rally(dt)
		St.POINT_END:
			_tick_point_end()
		St.BOOT:
			ball.place(_hand(HUMAN))
		_:
			pass
	for p in players:
		p.tick(dt)
	players[HUMAN].set_ring(_swing_open() and pending.is_empty())


func _tick_toss(dt: float) -> void:
	toss_t += dt
	var sv := scoring.server
	ball.place(toss_from + Vector3(0, TOSS_V * toss_t - 0.5 * BallSim.GRAVITY * toss_t * toss_t, 0))
	if sv == HUMAN:
		if not pending.is_empty() and toss_t > 0.15:
			var q := HitResolver.quality_for((toss_t - TOSS_APEX) * 0.8)
			var it := pending
			_serve_hit(HUMAN, it, q)
			if q == HitResolver.Q_PERFECT:
				hud.flash("PERFECT!")
			return
	elif toss_t >= cpu_serve_t:
		_serve_hit(CPU, ai.make_intent(court, CPU, players[HUMAN].position), ai.quality())
		return
	if toss_t >= TOSS_APEX * 2.0:
		# Nobody hit the toss: catch it and try again, with no penalty.
		_enter_serve(false)


func _tick_rally(dt: float) -> void:
	if not pending.is_empty() and ball.sim.time >= pred.hit_t - Game.CONTACT_LEAD:
		if players[HUMAN].dist_to(pred.hit) <= Game.REACH_HUMAN:
			_human_hit()
		elif not _swing_open():
			pending = {}
	if last_hitter == HUMAN:
		ai.react_left -= dt
		if ai.react_left <= 0.0:
			players[CPU].target = cpu_goal
		if ai.active and ball.sim.time >= ai.hit_t:
			if players[CPU].dist_to(pred.hit) <= Game.REACH_CPU and not ai.fumble:
				_cpu_hit()
			else:
				ai.active = false
				players[CPU].swing()
	for i in 2:
		var ev := ball.sim.step()
		if ev != BallSim.EV_NONE:
			_on_ball_event(ev)
		if state != St.RALLY:
			break
	ball.sync()
	if state == St.RALLY and (ball.sim.time > 7.0 or absf(ball.sim.pos.z) > court.half_len + 14.0):
		_end_point(last_hitter if ball.sim.bounces >= 1 else 1 - last_hitter, "")


func _tick_point_end() -> void:
	if state_t < 1.4:
		for i in 2:
			ball.sim.step()
		ball.sync()
	if end_side < 0:
		if state_t >= 1.0:
			_enter_serve(true)
		return
	if not awarded and state_t >= 0.45:
		awarded = true
		scoring.award(end_side)
		hud.set_score(scoring.points)
	if state_t >= 2.0:
		var w := scoring.winner()
		if w < 0:
			_enter_serve(true)
		else:
			state = St.MATCH_END
			state_t = 0.0
			var stars := 3 if w == HUMAN else (2 if scoring.best_rally >= 4 else 1)
			hud.show_overlay("YOU WIN!" if w == HUMAN else "NICE TRY!", "PLAY AGAIN", "", stars)


func _process(dt: float) -> void:
	_run_t += dt
	var fps := Engine.get_frames_per_second()
	# Fallback: if the frame rate stays under 40, render the 3D view at 75% size.
	if _run_t > 5.0 and get_viewport().scaling_3d_scale > 0.9:
		_low_t = _low_t + dt if fps < 40.0 else 0.0
		if _low_t > 3.0:
			get_viewport().scaling_3d_scale = 0.75
	hud.set_debug("%d fps  x%.2f  %s  %s" % [fps, get_viewport().scaling_3d_scale,
		Game.diff().name, Game.build_stamp])
	if Game.debug and OS.has_feature("web"):
		# Test hook for the automated play script (tools/play.cjs).
		var info := {
			"state": St.keys()[state], "can_hit": _swing_open(), "fps": fps,
			"points": scoring.points if scoring != null else [0, 0],
			"server": scoring.server if scoring != null else 0, "rally": rally,
			"toss_t": toss_t, "last_point": last_point, "pending": not pending.is_empty(), "swipe_id": swipe._id, "state_t": state_t, "charges": charges, "widen": widen,
			"scale": get_viewport().scaling_3d_scale,
		}
		JavaScriptBridge.eval("window.TENNIS=" + JSON.stringify(info), true)
