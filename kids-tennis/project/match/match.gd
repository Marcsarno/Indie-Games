extends Node3D
## Match controller: builds the scene and runs the state machine
## Boot -> Intro -> Serve -> Toss -> Rally -> PointEnd -> (Serve | MatchEnd).

enum St { BOOT, INTRO, SERVE, TOSS, RALLY, POINT_END, MATCH_END }

const HUMAN := 0
const CPU := 1
## A serve swipe starts the swing; the racket reaches the ball this much later.
const SERVE_LEAD := 0.1
## When the player moves by hand (tap or joystick) the rule is the one drawn on the
## court: stand inside the green ring. This is the ring's radius plus a little.
const REACH_MANUAL := 1.2
const STAND_RING := 1.0
const TRAIL_DOTS := 7
## The walk-on and camera move before a match (a tap skips it).
## 2.6 until the opponents got a card each: it holds for Hud.INTRO_HOLD, then the swoop.
const INTRO_T := 3.9
## A tap this close to the landing ring or the standing spot sends the player to the
## standing spot, so a child who taps the ring still gets there.
const TAP_SNAP := 2.2
## A touch this close to the joystick's centre takes hold of it (canvas pixels).
const STICK_GRAB := 175.0
## Swipe to run (phase 3): a ball whose standing spot is more than WIDE metres to her
## side needs a sideways swipe from match 3 on. Without one she only jogs towards it at
## JOG of her speed, so a really wide ball goes past; with one she sprints (DASH_SPEED).
## tests/balance.gd chose these (`quick` mode).
const WIDE := 1.4
const JOG := 0.25
const DASH_SPEED := 2.0
## Side steps go at this share of full speed (player.gd plays the shuffle clip).
const SHUFFLE_K := 0.55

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
var view: CourtView
var _env: Environment

var last_hitter := -1
var pred := {}
var rally := 0
var _slow_until := 0
## The game's normal speed (1, or what `?speed=` set), to come back to after slow motion.
var _base_time_scale := 1.0
## Coming back to normal speed after a super shot: real seconds so far (below 0: not),
## and the speed it started from.
var _ramp := -1.0
var _ramp_from := 1.0
## The super shot (docs/PHASE3.md section 4b): her hits towards it (any four, counted
## across points; emptied when used and at a new match), whether the meter
## is full, whether one is under way, and whether the last ball was one.
var super_hits := 0
var super_ready := false
var super_on := false
var last_super := false
## Shock rings from super hits: [mesh, material, real seconds].
var _rings: Array = []
## The CPU's returns so far in this point, not counting a return of serve.
var cpu_returns := 0
## Her rally hits in this point (serves do not count).
var her_hits := 0
## How far the CPU had to stretch for the ball now coming to it (Tactics.stretch), and
## whether her last ball was an easy one (it attacks those).
var cpu_stretch := 0.0
var her_weak := false
## True when the CPU could not get to her last ball, or lunged and missed it: WINNER!
var cpu_beaten := false
## Which way she must swipe for the ball now coming: 1 forehand (right), -1 backhand
## (left); `side_either` when the ball comes so straight at her that either will do.
var side_need := 1
var side_either := false
## -1 or 1 while a wide ball is coming to her side and she has not run to it yet.
var run_need := 0
## Sideways swipes made in matches, for the tip that fades out after a few.
var runs_done := 0
var last_dx := 0.0
## Her last shot, for the debug hook: what the finger asked for and where it went.
var last_shot := {}
var intents: Array[String] = []
var shots: Array[String] = []
## The timing meter as last shown, and where her last swipe fell on it (debug and tests).
var meter := {}
var meter_res := {}
## What the meter said, frame by frame ([time, phase]) for the last second, so a swipe's
## result can be checked against what was on screen when the finger began to move.
var _phase_hist: Array = []
var _marks := 0
## A swipe that began inside the window still counts if the finger lifts this long after
## the window closed (a slow swipe), so the meter's promise holds.
const LATE_GRACE := 0.2
## True while the ball in the air is a serve.
var ball_is_serve := false
## Quality of the last shot the child hit (HitResolver.Q_*).
var last_q := 0
var serving := false
## The character shown on the title, which may still be locked (Game.p1 is the last
## unlocked one chosen).
var browse := ""
## The first time: a practice rally (no score) until the child has hit three balls.
var practice := false
## Pass-and-play: a second child plays the far player by swiping in the top half.
var two_p := false
var swipe2: SwipeDetector
var pending2 := {}
## On the title in two-player mode: 1 while player 1 picks, 2 while player 2 does.
var pick_stage := 1
var practice_hits := 0
var practice_balls := 0
## The first serve of this point was a fault; this is the second.
var second_serve := false
var serve_box := Vector4.ZERO
var gauge := 0.0
var charges := 0
var pending := {}
var miss_streak := 0
var widen := 1.0
var toss_t := 0.0
var toss_from := Vector3.ZERO
var toss_to := Vector3.ZERO
var toss_v := 6.0
var toss_apex := 0.5
var serve_at := -1.0
var serve_q := 0
## Per player: where to stand for the coming ball, which swing, and whether it has begun.
var stand: Array[Vector3] = [Vector3.ZERO, Vector3.ZERO]
var swing_clip: Array[String] = ["forehand", "forehand"]
var swing_started: Array[bool] = [false, false]
var cpu_timer := 0.0
var cpu_goal := Vector3.ZERO
var cpu_serve_t := 0.0
var serve_ready_t := 0.0
var end_side := -1
var awarded := false
var last_point := ""
## Why the CPU last failed to return a ball (shown by the debug hook).
var cpu_note := ""
var _low_t := 0.0
var _run_t := 0.0
var showcase: TennisPlayer
## Moving by hand: where to stand (shown on the court), the last tapped spot, the stick.
var stand_mark: Node3D
var stand_arrow: MeshInstance3D
var trail: Node3D
var tap_mark: MeshInstance3D
var tap_t := 1.0
var stick_id := -1
var stick_vec := Vector2.ZERO
var moved_by_hand := false
var start_after_menu := false
var _hint := ""
var _ball_acc := 0.0


func _ready() -> void:
	_base_time_scale = Engine.time_scale
	court = Game.make_court()
	rng.seed = Game.seed_value

	_env = Look.light_scene(self)
	_build_court()

	_make_player(0, Game.p1)
	_make_player(1, Game.p2)

	ball = Ball.new()
	add_child(ball)
	ball.setup(court)
	ball.place(Vector3(0, 1.0, court.half_len))

	land_ring = Look.part(self, Look.torus(0.42, 0.55), Color.WHITE, Vector3.ZERO, Vector3(1, 0.05, 1), true)
	land_ring.visible = false
	stand_mark = Node3D.new()
	add_child(stand_mark)
	Look.part(stand_mark, Look.torus(STAND_RING - 0.14, STAND_RING), Hud.GREEN, Vector3(0, 0.035, 0), Vector3(1, 0.05, 1), true)
	for i in 2:
		Look.part(stand_mark, Look.sphere(1.0, 12), Hud.GREEN, Vector3(-0.2 + i * 0.4, 0.035, 0.0),
			Vector3(0.13, 0.004, 0.27), true)
	# A bouncing arrow over the ring, so it is easy to find.
	var cone := CylinderMesh.new()
	cone.top_radius = 0.26
	cone.bottom_radius = 0.0
	cone.height = 0.42
	cone.radial_segments = 16
	stand_arrow = Look.part(stand_mark, cone, Hud.GREEN, Vector3(0, 1.4, 0), Vector3.ONE, true)
	stand_mark.visible = false
	# Dots that run from the player to the ring.
	trail = Node3D.new()
	add_child(trail)
	for i in TRAIL_DOTS:
		Look.part(trail, Look.sphere(1.0, 10), Hud.GREEN, Vector3.ZERO, Vector3(0.09, 0.004, 0.09), true)
	trail.visible = false
	tap_mark = Look.part(self, Look.sphere(1.0, 16), Hud.CORAL, Vector3.ZERO, Vector3(0.4, 0.004, 0.4), true)
	tap_mark.visible = false

	cam = CameraRig.new()
	add_child(cam)
	cam.near_crop = Game.cam_crop
	cam.setup(court, Game.cam_tilt_deg, Game.cam_fov)
	view.fit_board(cam, cam.margin_top)
	get_viewport().size_changed.connect(func() -> void:
		if view != null:
			view.fit_board(cam, cam.margin_top))
	cam.make_current()

	hud = Hud.new()
	add_child(hud)
	swipe = SwipeDetector.new()
	add_child(swipe)
	swipe.intent.connect(_on_intent)
	swipe.touched.connect(_on_touched)
	swipe.stroke.connect(hud.trail_point)
	swipe.dragged.connect(_on_dragged)
	swipe.released.connect(_on_released)
	# The menu pauses the game; touches and the debug hook carry on.
	swipe.process_mode = Node.PROCESS_MODE_ALWAYS
	swipe2 = SwipeDetector.new()
	swipe2.zone_top = 0.0
	swipe2.zone_bottom = 0.5
	swipe2.flip = true
	add_child(swipe2)
	swipe2.intent.connect(_on_intent_p2)
	swipe2.touched.connect(func(pos: Vector2, _i: int) -> void:
		if not two_p or hud.options_open or hud.button_hit(pos) != "" or state == St.BOOT \
				or state == St.INTRO or state == St.MATCH_END:
			swipe2.eat = true)
	get_tree().process_frame.connect(_publish)

	hud.set_score([0, 0])
	_show_picker()


func _build_court() -> void:
	if view != null:
		view.queue_free()
	view = CourtView.new()
	add_child(view)
	view.build(court, Game.court)
	view.fit_board(cam, cam.margin_top)
	_env.background_color = view.sky_color()
	if scoring != null:
		view.set_score(scoring.points)


func _make_player(side: int, look: String) -> void:
	var p := TennisPlayer.new()
	add_child(p)
	p.setup(side, look, Game.CHARACTERS[look])
	p.position = _home(side)
	p.target = p.position
	var bx := court.half_w + 1.8
	p.bounds = Rect2(-bx, 0.9, bx * 2.0, court.half_len + 0.7)
	if players.size() > side:
		players[side].queue_free()
		players[side] = p
	else:
		players.append(p)


## Title screen: the chosen character stands in front of the camera, arrows change it.
func _show_picker() -> void:
	state = St.BOOT
	state_t = 0.0
	for p in players:
		p.visible = false
	ball.visible = false
	land_ring.visible = false
	stand_mark.visible = false
	tap_mark.visible = false
	_drop_stick()
	hud.set_play(false)
	Sfx.music("title")
	pick_stage = 1
	browse = Game.p1
	_set_showcase(Game.p1)


func _set_showcase(look: String) -> void:
	if showcase != null:
		showcase.queue_free()
	var dist := 8.0
	var view_h := 2.0 * dist * tan(deg_to_rad(cam.fov) * 0.5)
	var s := 0.33 * view_h / 1.8
	showcase = TennisPlayer.new()
	cam.add_child(showcase)
	showcase.setup(1, look, {}, s, false)
	showcase.position = Vector3(0, 0.04 * view_h - 0.9 * s, -dist)
	showcase.rotation.y = -0.3
	showcase.set_silhouette(not Game.is_unlocked(look))
	hud.show_picker(Game.CHARACTERS[look], {} if Game.two_player else _ladder_info(), {"need": Game.stars_needed(look),
		"court": CourtView.COURTS[Game.court].title, "court_need": Game.stars_needed(Game.court),
		"two": Game.two_player, "stage": pick_stage})


func _ladder_info() -> Dictionary:
	return {"rung": Game.rung, "count": Game.ladder().size(), "laps": Game.laps, "stars": Game.stars,
		"next": Game.CHARACTERS[Game.next_opponent()].short}


func _manual() -> bool:
	return Game.move_mode != "auto" and not two_p


## The CPU's reach (it used to be longer while it hustled to her first balls).
func _reach_cpu() -> float:
	return Game.REACH_CPU


func _reach_human() -> float:
	return REACH_MANUAL if _manual() else Game.REACH_HUMAN


## Where a touch points to on the ground.
func _court_point(pos: Vector2) -> Variant:
	var v := get_viewport().get_visible_rect().size
	var ty := tan(deg_to_rad(cam.fov) * 0.5)
	var local := Vector3((pos.x / v.x * 2.0 - 1.0) * ty * v.x / v.y, (1.0 - pos.y / v.y * 2.0) * ty, -1.0)
	var dir := cam.global_transform.basis * local
	if dir.y > -0.001:
		return null
	var from := cam.global_position
	return from + dir * (-from.y / dir.y)


## Ground point to canvas pixels (for the debug hook).
func _to_screen(p: Vector3) -> Array:
	var q := cam.unproject_position(p)
	return [q.x, q.y]


## Tap-to-move: run to the tapped spot on your own half.
func _tap_move(pos: Vector2) -> void:
	var hit: Variant = _court_point(pos)
	if hit == null:
		return
	var p: Vector3 = hit
	var b := players[HUMAN].bounds
	p = Vector3(clampf(p.x, b.position.x, b.end.x), 0.0, clampf(p.z, b.position.y, b.end.y))
	if _ball_coming():
		var land: Vector3 = pred.land if pred.has_land else pred.hit
		if minf(_flat(p, land), minf(_flat(p, stand[HUMAN]), _flat(p, pred.hit))) < TAP_SNAP:
			p = stand[HUMAN]
	players[HUMAN].target = p
	moved_by_hand = true
	tap_mark.position = Vector3(p.x, 0.04, p.z)
	tap_mark.visible = true
	tap_t = 0.0
	Sfx.play("ui_tick")


func _flat(a: Vector3, b: Vector3) -> float:
	return Vector2(a.x - b.x, a.z - b.z).length()


## True while a ball the near player could return is on its way to them.
func _ball_coming() -> bool:
	return state == St.RALLY and last_hitter == CPU and not pred.is_empty() and pred.has_hit \
		and not pred.net and ball.sim.bounces < 2


func _stick_to(pos: Vector2) -> void:
	var v := (pos - hud.stick_centre()) / Hud.STICK_R
	if v.length() > 1.0:
		v = v.normalized()
	stick_vec = v if v.length() > 0.14 else Vector2.ZERO
	hud.set_stick(v)


func _drop_stick() -> void:
	stick_id = -1
	hud.float_stick(Vector2(-1, -1))
	stick_vec = Vector2.ZERO
	hud.set_stick(Vector2.ZERO)
	if players.size() > HUMAN:
		players[HUMAN].drive = Vector2.ZERO


func _on_dragged(pos: Vector2, index: int) -> void:
	if index == stick_id:
		_stick_to(pos)


func _on_released(_pos: Vector2, index: int) -> void:
	if index == stick_id:
		_drop_stick()


func _open_options(first: bool) -> void:
	swipe.cancel()
	_drop_stick()
	var in_match := state != St.BOOT
	hud.show_options(in_match, first)
	if in_match:
		get_tree().paused = true
	Sfx.play("ui_tick")


func _options_tap(id: String) -> void:
	match id:
		"move_auto", "move_tap", "move_stick":
			Game.move_mode = id.substr(5)
			_apply_move_mode()
		"side_l", "side_r":
			if Game.move_mode == "stick":
				Game.stick_left = id == "side_l"
		"music_on", "music_off":
			Game.music = id == "music_on"
			Game.save()
			Sfx.refresh_music("title" if state == St.BOOT else "match")
		"sound_on", "sound_off":
			Game.sound = id == "sound_on"
			Game.apply_sound()
		"reset":
			if hud.reset_armed:
				Game.reset_ladder()
				hud.reset_done()
			else:
				hud.reset_armed = true
		"quit":
			_close_options()
			_show_picker()
			return
		"done":
			_close_options()
			if start_after_menu:
				start_after_menu = false
				_start_match(not Game.practiced and not Game.p2_fixed)
			elif state == St.BOOT:
				_set_showcase(browse if browse != "" else Game.p1)
			return
		_:
			return
	Sfx.play("ui_tick")
	hud.refresh_options()


func _close_options() -> void:
	hud.hide_options()
	get_tree().paused = false
	Game.seen_options = true
	Game.save()
	Sfx.play("ui_tick")


## The way of moving changed in the menu, maybe in the middle of a rally.
func _apply_move_mode() -> void:
	_drop_stick()
	moved_by_hand = false
	if not _manual() and _ball_coming():
		players[HUMAN].target = stand[HUMAN]


## Serves start from the server's right on even point totals, as in real tennis.
func _from_right() -> bool:
	return (scoring.points[0] + scoring.points[1]) % 2 == 0


func _home(side: int) -> Vector3:
	return Vector3(0, 0, CourtSpec.side_sign(side) * (court.half_len - 0.3))


func _hand(side: int) -> Vector3:
	return players[side].hand_pos()


## Where a player stands so that `clip` puts the racket on the ball at `hit`.
func _stand_for(side: int, hit: Vector3, clip: String) -> Vector3:
	var s := CourtSpec.side_sign(side)
	var off := players[side].contact_offset(clip)
	var x := clampf(hit.x - off.x, -(court.half_w + 1.8), court.half_w + 1.8)
	var z := clampf((hit.z - off.z) * s, 0.9, court.half_len + 1.6)
	return Vector3(x, 0, z * s)


## Picks forehand or backhand for the coming ball and returns where to stand for it.
## Forehand unless the backhand spot is clearly closer.
func _plan_receive(side: int, hit: Vector3) -> Vector3:
	var fh_clip := _with_height(side, "forehand", hit.y)
	var bh_clip := _with_height(side, "backhand", hit.y)
	var fh := _stand_for(side, hit, fh_clip)
	var bh := _stand_for(side, hit, bh_clip)
	var back := players[side].dist_to(bh) + 0.6 < players[side].dist_to(fh)
	swing_clip[side] = bh_clip if back else fh_clip
	stand[side] = bh if back else fh
	if side == HUMAN:
		# The swipe she must make for it: right for a forehand, left for a backhand.
		# A ball straight at her takes either.
		side_need = -1 if back else 1
		side_either = absf(players[side].dist_to(bh) - players[side].dist_to(fh)) < 0.9
	swing_started[side] = false
	return stand[side]


func _start_match(practice_first := false) -> void:
	practice = practice_first
	two_p = Game.two_player and not practice
	pending2 = {}
	# The near player's swipes stay in the bottom half when two play.
	swipe.zone_top = 0.5 if two_p else 0.12
	practice_hits = 0
	practice_balls = 0
	if showcase != null:
		showcase.queue_free()
		showcase = null
	# The ladder: every win brings the next opponent, a little harder than the last.
	if not Game.p2_fixed and not two_p:
		Game.p2 = Game.next_opponent()
	Game.set_level(0.0 if practice or two_p else Game.match_level())
	moved_by_hand = false
	var looks := [Game.p1, Game.p2]
	for i in 2:
		if players[i].look != looks[i]:
			_make_player(i, looks[i])
		players[i].visible = true
		players[i].position = _home(i)
		players[i].target = players[i].position
	ball.visible = true
	second_serve = false
	# In practice the CPU serves every ball, gently, and nobody keeps score.
	scoring = Scoring.new(99 if practice else Game.points_to_win, CPU if practice else HUMAN)
	ai = AIController.new(Game.diff(), rng)
	players[CPU].speed_scale = Game.diff().speed
	gauge = 0.0
	charges = 0
	super_hits = 0
	super_ready = false
	last_super = false
	hud.super_col = Game.SUPERS[players[HUMAN].look].color
	miss_streak = 0
	widen = 1.0
	hud.hide_overlay()
	hud.set_score(scoring.points)
	hud.set_names(["", ""] if practice else [String(Game.CHARACTERS[Game.p1].short), String(Game.CHARACTERS[Game.p2].short)])
	view.set_score(scoring.points)
	hud.set_gauge(gauge, charges)
	hud.set_play(true)
	Sfx.music("match")
	if practice:
		hud.message("PRACTICE!", Color.WHITE)
		hud.flash("HIT 3 BALLS", Hud.GOLD, 1.4)
		_enter_serve(true)
	else:
		if two_p:
			hud.message("2 PLAYERS", Color.WHITE)
			hud.flash("VS " + String(Game.CHARACTERS[Game.p2].short).to_upper(), Hud.GOLD, 1.8)
		else:
			# The opponent's card, with their place in the rankings.
			hud.show_intro(Game.p2, -1 if Game.p2_fixed else int(Scoring.ranks(Game.ladder().size(), Game.rung).opp[Game.rung]))
		_begin_intro()


## The camera holds on the opponent, showing off in place while their card is up, then
## swoops back as she walks on from the side. Two players both walk on.
func _begin_intro() -> void:
	state = St.INTRO
	state_t = 0.0
	var l := court.half_len
	players[HUMAN].position = Vector3(court.half_w + 2.6, 0, l - 0.3)
	players[CPU].position = Vector3(-(court.half_w + 1.2), 0, -(l - 0.3))
	for i in 2:
		players[i].target = _home(i)
		players[i].set_mood(0)
	if not two_p:
		players[CPU].position = _home(CPU)
		players[CPU].set_mood(1, "cheer")
	cam.fly_in(INTRO_T, 0.0 if two_p else Hud.INTRO_HOLD)


func _end_intro() -> void:
	cam.end_fly()
	hud.hide_intro()
	for i in 2:
		players[i].position = players[i].target
		players[i].set_mood(0)
	_enter_serve(true)


func _enter_serve(reposition: bool) -> void:
	state = St.SERVE
	state_t = 0.0
	pred = {}
	pending = {}
	last_hitter = -1
	rally = 0
	hud.set_gauge(gauge, charges)
	cpu_returns = 0
	her_hits = 0
	cpu_beaten = false
	land_ring.visible = false
	var sv := scoring.server
	serve_box = court.serve_box(sv, _from_right())
	view.set_serve_box(serve_box, 1.0)
	if reposition:
		for i in 2:
			players[i].set_mood(0)
		var s := CourtSpec.side_sign(sv)
		players[sv].target = Vector3(court.serve_x(sv, _from_right()), 0, s * (court.half_len + 0.35))
		# The receiver waits a little towards the box the serve must land in.
		players[1 - sv].target = _home(1 - sv) + Vector3((serve_box.x + serve_box.z) * 0.3, 0, 0)
	players[sv].set_stance("idle")
	players[1 - sv].set_stance("ready")
	cpu_timer = 1.2 if reposition else 0.5
	serve_ready_t = 0.35 if reposition else 0.0
	hud.set_hint("TAP!" if sv == HUMAN else ("PLAYER 2: TAP!" if two_p else ""))
	if second_serve:
		hud.flash("2ND SERVE", Hud.GOLD, 1.0)
	elif reposition and not practice and scoring.winner() < 0 \
			and maxi(scoring.points[0], scoring.points[1]) == scoring.target - 1:
		hud.flash("MATCH POINT!", Hud.GOLD, 1.4)
		Sfx.play("drumroll")


func _on_touched(pos: Vector2, index: int) -> void:
	if hud.options_open:
		swipe.eat = true
		_options_tap(hud.options_hit(pos))
		return
	var btn := hud.button_hit(pos)
	if state == St.BOOT:
		swipe.eat = true
		var step := hud.picker_hit(pos)
		if step != 0:
			var ids := Game.CHARACTERS.keys()
			browse = ids[posmod(ids.find(browse) + step, ids.size())]
			if Game.is_unlocked(browse):
				if pick_stage == 2:
					Game.p2 = browse
				else:
					Game.pick(browse)
			Sfx.play("ui_tap")
			_set_showcase(browse)
		elif btn == "gear":
			_open_options(false)
		elif btn == "two":
			Game.two_player = not Game.two_player
			pick_stage = 1
			browse = Game.p1
			Sfx.play("ui_tap")
			_set_showcase(browse)
		elif btn == "court":
			var cs := CourtView.COURTS.keys()
			Game.court = cs[(cs.find(Game.court) + 1) % cs.size()]
			if Game.is_unlocked(Game.court):
				Game.save()
			Sfx.play("ui_tap")
			_build_court()
			_set_showcase(browse)
		elif not Game.is_unlocked(browse) or not Game.is_unlocked(Game.court):
			Sfx.play("locked")
			hud.flash("LOCKED", Hud.GOLD, 0.6)
		elif Game.two_player and pick_stage == 1:
			# Now the second child picks.
			pick_stage = 2
			Sfx.play("ui_tap")
			if not Game.is_unlocked(Game.p2) or Game.p2 == Game.p1:
				Game.p2 = Game.unlocked.filter(func(k: String) -> bool: return k != Game.p1)[0]
			browse = Game.p2
			_set_showcase(browse)
		else:
			Sfx.play("start")
			_start_match(not Game.practiced and not Game.p2_fixed and not Game.two_player)
	elif state == St.MATCH_END:
		# Only the two buttons answer (hud.button_hit gives them once they have popped in).
		swipe.eat = true
		if btn == "home":
			Sfx.play("ui_tap")
			_show_picker()
		elif btn == "next":
			Sfx.play("start")
			_start_match()
	elif state == St.INTRO and btn != "pause":
		swipe.eat = true
		_end_intro()
	elif btn == "pause":
		swipe.eat = true
		_open_options(false)
	elif btn == "super":
		swipe.eat = true
		_start_super()
	elif Game.move_mode == "stick" and stick_id == -1 \
			and (pos.distance_to(hud.stick_home()) < STICK_GRAB or hud.stick_zone().has_point(pos)):
		swipe.eat = true
		stick_id = index
		# A thumb on the drawn stick pushes it from its home spot; anywhere else in the
		# corner, the stick comes to the thumb.
		if pos.distance_to(hud.stick_home()) > Hud.STICK_R:
			hud.float_stick(pos)
		_stick_to(pos)


func _on_intent(d: Dictionary) -> void:
	if Game.debug:
		intents.append("%s %s tap=%s lane=%d pow=%.2f run=%d t=%.2f open=%s pend=%s" % [St.keys()[state],
			["flat", "topspin", "slice", "drop", "lob"][int(d.type)], d.tap, int(d.lane), float(d.power),
			int(d.get("run", 0)), ball.sim.time if ball else 0.0, _swing_open(), not pending.is_empty()])
		if intents.size() > 12:
			intents.pop_front()
	match state:
		St.SERVE:
			if scoring.server == HUMAN and state_t >= serve_ready_t:
				_toss()
		St.TOSS:
			# The serve is hit with a swipe, like every other shot, timed against the top
			# of the toss from when the swipe began.
			if scoring.server == HUMAN and not d.tap and pending.is_empty():
				pending = d
				pending.toss_at = _frame_time(toss_t - _swipe_lag(d))
				var sdt := (float(pending.toss_at) - toss_apex) * 0.8
				var lab := HitResolver.timing_label(sdt, toss_apex * 0.8, toss_apex * 0.8)
				lab = {"too early": "early", "too late": "late"}.get(lab, lab)
				hud.meter_mark(sdt, lab)
				_marks += 1
				meter_res = {"label": lab, "dt": snappedf(sdt, 0.001), "serve": true,
					"shown": _shown_at(float(pending.toss_at)), "n": _marks}
		St.RALLY:
			if Game.move_mode == "tap" and d.tap and not d.charged:
				_tap_move(d.pos)
				return
			# Only a swipe hits (her playtest: a tap hitting too made swiping feel like it
			# did nothing). A tap says so.
			if d.tap:
				if _ball_coming():
					hud.flash("SWIPE!", Color.WHITE, 0.5)
				return
			# The first swipe inside the window counts; mashing does not improve it. Its
			# timing counts from when the finger began to move, which is when the timing
			# meter says to swipe; a slow swipe begun in time still counts.
			var at := _frame_time(ball.sim.time - _swipe_lag(d))
			var grace := not pred.is_empty() and ball.sim.time <= float(pred.hit_t) + _late_w() + LATE_GRACE
			var open := _swing_open() or (_swing_open(HUMAN, at) and grace)
			var dir := int(d.get("side", 0))
			# A sideways swipe before the ball is hers to hit, or towards a wide ball she has
			# not run to yet, is a run that way. Inside the window it is her forehand
			# (right) or backhand (left).
			# "Has to run" is what the meter shows (RUN!): once she is in reach of a wide
			# ball anyway, the meter says SWIPE! and a sideways swipe is her stroke. It used
			# to stay a run until she had swiped once, so a forehand made her dash instead
			# of hit, and the wrong way stepped her off the ball with nothing on the meter.
			var must_run := _must_run()
			if dir != 0 and not _manual() and not two_p and (must_run or not open):
				if not must_run and pending.is_empty():
					# Too early or too late to be a stroke: the meter says which.
					if _ball_coming() and _shown_at(at) == "too early":
						_mark_meter(at, false)
					elif _missable() and _shown_at(at) != "too early":
						_mark_meter(at, false)
				_dash(dir)
				return
			# A wide ball she has to run to first (from match 2): the meter says RUN!, so a
			# swipe up does not count yet; she can still run and swipe again.
			if _must_run() and pending.is_empty():
				_mark_meter(at, false, "run first")
				return
			if open:
				if pending.is_empty():
					pending = d
					pending.at = at
					pending.stroke = _stroke_for(d)
					_mark_meter(at, true, "wrong way" if int(pending.stroke) == Tactics.WRONG else "")
			else:
				if _missable() and pending.is_empty():
					_mark_meter(at, false)
				if not players[HUMAN].is_swinging():
					players[HUMAN].swing("forehand")
					Sfx.play("swing")
		St.POINT_END:
			# A swipe just after the ball went by her: the meter says it was too late.
			if not d.tap and _missable() and pending.is_empty() and state_t < 1.0:
				_mark_meter(_frame_time(ball.sim.time - _swipe_lag(d)), false)


## How long ago, in game time, a swipe began as she saw it: the time since the finger
## started to move, plus the phone's own touch and screen delay (`Game.input_lag`).
func _swipe_lag(d: Dictionary) -> float:
	return (float(d.get("lag", 0.0)) + Game.input_lag) * Engine.time_scale


func _toss() -> void:
	state = St.TOSS
	state_t = 0.0
	toss_t = 0.0
	var sv := scoring.server
	# The ball leaves the free hand and tops out where the serve swing meets it.
	toss_from = _hand(sv)
	toss_to = players[sv].position + players[sv].contact_offset("serve-hit")
	toss_to.y = clampf(toss_to.y, toss_from.y + 0.6, 2.9)
	toss_v = sqrt(2.0 * BallSim.GRAVITY * (toss_to.y - toss_from.y))
	toss_apex = toss_v / BallSim.GRAVITY
	serve_at = -1.0
	pending = {}
	cpu_serve_t = toss_apex + clampf(rng.randfn(0.0, 0.05), -0.1, 0.1)
	players[sv].toss()
	Sfx.play("toss", 0.0 if sv == HUMAN else -8.0)
	# The timing meter says when; the finger beside it shows how.
	hud.set_hint("", "swipe" if scoring.server == HUMAN else "")


func _serve_hit(side: int, intent: Dictionary, q: int) -> void:
	var it := intent.duplicate()
	it.type = HitResolver.FLAT
	it.power = 0.25
	it.charged = false
	# tests/balance.gd measures the fault rates these give.
	var kid := side == HUMAN or two_p
	var err: float = 1.1 * (1.0 - Game.assist) if kid else float(Game.diff().aim_err) * 0.8
	var spec := HitResolver.resolve_serve(it, q, players[side].stats, serve_box, side, rng,
		Game.assist if kid else 0.0, err, second_serve)
	spec.flight *= float(Game.diff().pace) * (1.3 if practice else 1.0)
	if Game.force_fault == 2 or (Game.force_fault == 1 and not second_serve):
		spec.target.z = -CourtSpec.side_sign(side) * (court.half_len * 0.5 + 0.8)
	_launch(side, spec, q, true)
	serving = true
	hud.set_hint("")


func _launch(side: int, spec: Dictionary, q: int, serving_now := false) -> void:
	var from := ball.sim.pos
	from.y = clampf(from.y, 0.45, 2.9)
	var sol := ShotSolver.into_net(from, spec.target.x, spec.flight) if spec.get("into_net", false) \
		else ShotSolver.solve(court, from, spec.target, spec.flight, spec.spin)
	ball.sim.launch(from, sol.vel, sol.spin)
	if side == CPU and last_hitter == HUMAN and not ball_is_serve:
		cpu_returns += 1
	if side == HUMAN and not serving_now:
		her_hits += 1
	ball_is_serve = serving_now
	if side == HUMAN:
		last_q = q
	last_super = false
	cpu_beaten = false
	last_hitter = side
	serving = false
	rally += 1
	state = St.RALLY
	state_t = 0.0
	pending = {}
	pred = ShotSolver.predict(ball.sim, court.half_len + 0.4)
	if not players[side].is_swinging():
		players[side].swing(swing_clip[side], 0.03)
	players[side].hit_flash()
	# After a shot the player goes back to the middle, unless they move by hand.
	if side == CPU or not _manual():
		players[side].target = _home(side)
	run_need = 0
	if not (side == HUMAN and super_on):
		# Back towards the middle: side steps facing the net when it is near.
		var base := float(Game.diff().speed) if side == CPU and not two_p else 1.0
		var rec := not two_p and players[side].dist_to(_home(side)) < 2.6
		players[side].shuffle = rec
		players[side].speed_scale = base * (SHUFFLE_K if rec else 1.0)
	for p in players:
		p.set_stance("ready")
	var rc := 1 - side
	var goal := players[rc].position
	stand[rc] = goal
	swing_started[rc] = true
	if pred.has_hit and not pred.net:
		goal = _plan_receive(rc, pred.hit)
		if rc == HUMAN and _manual():
			# Keep the ring on screen: a wide ball is reached from just inside the edge
			# (the ring is smaller than the reach, so this stays fair).
			stand[HUMAN].x = clampf(stand[HUMAN].x, -(court.half_w + 0.3), court.half_w + 0.3)
			stand[HUMAN].z = minf(stand[HUMAN].z, court.half_len + 1.1)
			goal = stand[HUMAN]
	pending2 = {}
	if rc == CPU and two_p:
		ai.active = false
		players[CPU].target = goal
	elif rc == CPU:
		cpu_goal = goal
		# The CPU goes for every ball that is going in and swings at it. It returns the
		# ones it gets to, except now and then, more often when it had to stretch
		# (core/tactics.gd). A super shot adds its 50 points.
		var dd := Game.diff()
		var spd := players[CPU].run_speed * float(dd.speed)
		cpu_stretch = Tactics.stretch(players[CPU].dist_to(goal), float(pred.hit_t) - float(dd.react),
			spd, Game.REACH_CPU - 0.4)
		var sup: bool = spec.get("charged", false)
		_set_pace(CPU, goal, float(pred.hit_t) - float(dd.react), float(dd.speed))
		players[CPU].split_step()
		ai.plan(pred, court, CPU, Tactics.cpu_error(dd, cpu_stretch, sup), sup)
		if ai.whiff:
			# A super it cannot handle: it lunges to just short of the ball.
			var away := signf(goal.x - pred.hit.x)
			cpu_goal.x += (away if away != 0.0 else 1.0) * ai.whiff_off
	elif rc == HUMAN and not two_p and not _manual():
		players[HUMAN].split_step()
		_plan_run(goal)
	elif not _manual():
		players[rc].target = goal
	land_ring.visible = pred.has_land and not pred.net
	if land_ring.visible:
		land_ring.position = Vector3(pred.land.x, 0.03, pred.land.z)
	_hit_sound(side, q, serving_now)
	if spec.get("charged", false):
		cam.shake(0.22)
	if super_on:
		pass
	elif q == HitResolver.Q_PERFECT and (side == HUMAN or two_p):
		# A perfect hit should feel like one: a moment of slow motion, the camera
		# leaning in, a gold comet and the crowd.
		cam.push(0.35)
		ball.set_trail(Hud.GOLD, 0.9)
		_slow_motion(0.3, 0.16)
		view.cheer(0.5)
	else:
		ball.set_trail(Color.WHITE, 0.0)


## A player can return the ball from near the ideal spot, or from anywhere within
## `reach` of the ball itself. The second rule keeps the game as forgiving as it was
## before the swings had real contact points.
func _in_reach(side: int, reach: float) -> bool:
	if side == HUMAN and _manual():
		return players[side].dist_to(stand[side]) <= REACH_MANUAL
	return players[side].dist_to(pred.hit) <= reach or players[side].dist_to(stand[side]) <= reach - 0.4


## Forehand or backhand, from which side of the player the ball is on right now.
func _run_required() -> bool:
	# Match 1 (and the practice rally) only shows the arrow: she runs by herself.
	return not practice and not two_p and not _manual() and (Game.rung >= 1 or Game.laps > 0)


## She is about to receive: run to the ball by herself, unless it is wide and running
## is up to her (then jog towards it and show the arrow).
func _plan_run(goal: Vector3) -> void:
	var me := players[HUMAN]
	var dx := goal.x - me.position.x
	last_dx = dx
	var going_in: bool = pred.has_land and court.is_in(pred.land, HUMAN)
	if absf(dx) <= WIDE or not going_in:
		_set_pace(HUMAN, goal, float(pred.hit_t), 1.0)
		me.target = goal
		return
	run_need = 1 if dx > 0.0 else -1
	me.target = goal
	me.shuffle = false
	me.speed_scale = JOG if _run_required() else 1.0


## How a player goes to `goal` with `t` seconds to get there at `full` speed: side steps
## facing the net at SHUFFLE_K of it when there is plenty of time and it is near, else a
## run. Either way it gets there in time when it can (the reach rules use full speed).
func _set_pace(side: int, goal: Vector3, t: float, full: float) -> void:
	var p := players[side]
	var dist := p.dist_to(goal)
	var calm := not two_p and dist < 2.6 \
		and dist / maxf(p.run_speed * full * SHUFFLE_K, 0.1) + Tactics.ACCEL_T + 0.3 < t
	p.shuffle = calm
	p.speed_scale = full * (SHUFFLE_K if calm else 1.0)


## A sideways swipe: towards a wide ball she sprints to it; the wrong way she takes a
## step that way (and can still swipe back). With no ball coming, just a step.
## Towards a ball that is not wide she sprints too; away from it, nothing.
func _dash(dir: int) -> void:
	var me := players[HUMAN]
	runs_done += 1
	Sfx.play("dash")
	Sfx.play("step_sand" if Game.court == "beach" else "squeak")
	var coming := _ball_coming()
	var toward := run_need == dir or (run_need == 0 and coming and signf(stand[HUMAN].x - me.position.x) == dir)
	if coming and toward:
		run_need = 0
		me.target = stand[HUMAN]
		me.speed_scale = DASH_SPEED
		me.shuffle = false
		return
	if coming:
		# A swipe away from a ball that is coming (one she runs to by herself, or a wide
		# one the RUN! arrow points the other way to) does not pull her off it.
		return
	var x := clampf(me.position.x + dir * 1.0, -(court.half_w + 1.2), court.half_w + 1.2)
	me.target = Vector3(x, 0.0, me.target.z)
	me.speed_scale = 1.0
	me.shuffle = false


## Her stroke from the swipe (core/tactics.gd): straight up a SLAM, sideways the right
## way a forehand or backhand, the wrong way off the frame, pulled back a drop shot.
## -1 in pass-and-play and when moving by hand, which keep aiming by the swipe's angle.
func _stroke_for(d: Dictionary) -> int:
	if two_p or _manual():
		return -1
	if int(d.get("type", 0)) == HitResolver.DROP:
		return Tactics.DROP
	var dir := int(d.get("side", 0))
	if dir == 0:
		return Tactics.SLAM
	if dir == side_need or side_either:
		return Tactics.FH if dir > 0 else Tactics.BH
	return Tactics.WRONG


## The swing she plays: the side her swipe chose when it may (a wrong-way swipe is seen
## to be wrong), else the side of the ball; low, plain or high from its height.
func _her_clip() -> String:
	var st := int(pending.get("stroke", -1))
	if st == Tactics.FH or st == Tactics.BH or st == Tactics.WRONG:
		var dir := int(pending.get("side", 0))
		return _with_height(HUMAN, "forehand" if dir > 0 else "backhand", float(pred.hit.y))
	return _clip_for_ball(HUMAN)


func _clip_for_ball(side: int) -> String:
	var s := CourtSpec.side_sign(side)
	var hit: Vector3 = pred.hit
	var ball_x := (hit.x - players[side].position.x) * s
	var mid := (players[side].contact_offset("forehand").x + players[side].contact_offset("backhand").x) * 0.5 * s
	return _with_height(side, "forehand" if ball_x >= mid else "backhand", hit.y)


## The plain, low or high version of a swing: whichever meets the ball nearest its
## height. The plain one wins close calls, so the low and high ones are for balls that
## are clearly down at the shoes or up over the shoulder.
func _with_height(side: int, base: String, y: float) -> String:
	var best := base
	var gap := absf(players[side].contact_offset(base).y - y) - 0.12
	for v: String in [base + "-low", base + "-high"]:
		if not players[side].info.clips.has(v):
			continue
		var g := absf(players[side].contact_offset(v).y - y)
		if g < gap:
			best = v
			gap = g
	return best


## True while a swipe will count. The ring under the player is green for this long.
## With `at`, whether a swipe begun at that ball time falls in the window.
func _swing_open(side := HUMAN, at := -1e9) -> bool:
	if state != St.RALLY or last_hitter != 1 - side or pred.is_empty():
		return false
	if not pred.has_hit or pred.net or ball.sim.bounces >= 2:
		return false
	var t := ball.sim.time if at <= -1e8 else at
	var d := Game.diff()
	return t >= pred.hit_t - float(d.early) * widen and t <= pred.hit_t + _late_w()


## How long after the ideal moment a swipe still counts: the difficulty's late window,
## closed early enough that the ball has not bounced twice by the time the swipe is done.
func _late_w() -> float:
	return Game.late_window(float(Game.diff().late) * widen, pred, Game.input_lag * Engine.time_scale)


## Puts her swipe on the timing meter: a tick where it began and what it was. A swipe
## that counts is never called too early or too late (it is an OK hit, "early"/"late").
func _mark_meter(at: float, counted: bool, why := "") -> void:
	if two_p:
		return
	var d := Game.diff()
	var dt := at - float(pred.hit_t)
	var label := HitResolver.timing_label(dt, float(d.early) * widen, _late_w(), float(d.qscale) * widen)
	if why != "":
		label = why
	elif not counted and _shown_at(at) == "run":
		# Begun while the meter said RUN!: that is what it was, whenever it arrived.
		label = "run first"
	elif counted:
		label = {"too early": "early", "too late": "late"}.get(label, label)
	else:
		label = "too early" if dt < 0.0 else "too late"
	hud.meter_mark(dt, label)
	_marks += 1
	meter_res = {"label": label, "dt": snappedf(dt, 0.001), "shown": _shown_at(at), "n": _marks}


## The meter's word on screen at time `t` (ball time in a rally, toss time on a serve):
## "run" while it says RUN!, "gone" once it has gone.
func _shown_at(t: float) -> String:
	var h := _frame_at(t)
	return "gone" if h.is_empty() else String(h[1])


## The frame of the meter on screen at time `t`: the last one drawn at or before it, if
## it was drawn within a few hundredths of a second (else empty).
func _frame_at(t: float) -> Array:
	var best := []
	for h: Array in _phase_hist:
		if float(h[0]) <= t + 0.0001:
			best = h
	if not best.is_empty() and t - float(best[0]) > 0.035:
		return []
	return best


## A swipe is judged at the frame that was on screen when the finger began to move, so
## what the meter said then is exactly what the swipe gets (at most a frame earlier).
func _frame_time(t: float) -> float:
	var h := _frame_at(t)
	return t if h.is_empty() else float(h[0])


## A wide ball she has to run to first, and has not: the meter says RUN!.
func _must_run() -> bool:
	return run_need != 0 and _run_required() and _ball_coming() and not _in_reach(HUMAN, _reach_human())


## A ball the CPU sent her that she could have hit: a swipe at it, in time or not, goes
## on the meter (it may have bounced twice by now).
func _missable() -> bool:
	return last_hitter == CPU and not pred.is_empty() and pred.has_hit and not pred.net and not two_p


## The timing meter, always on (her request: "add a sort of meter and hint so you can
## learn the timing"). Fed from the same window and quality numbers as the hit itself.
func _update_meter() -> void:
	var m := {}
	if not two_p and not super_on:
		if _ball_coming():
			var d := Game.diff()
			var qs := float(d.qscale) * widen
			m = {"dt": ball.sim.time - float(pred.hit_t), "e": float(d.early) * widen, "l": _late_w(),
				"qs": qs, "swung": not pending.is_empty(),
				"run": run_need if _must_run() else 0,
				# Which way to swipe: right for a forehand, left for a backhand.
				"side": side_need, "either": side_either,
				# Where she has to be to hit it: the meter sits on the court just under it.
				"at": cam.unproject_position(stand[HUMAN])}
		elif state == St.TOSS and scoring.server == HUMAN and serve_at < 0.0:
			m = {"dt": (toss_t - toss_apex) * 0.8, "e": toss_apex * 0.8, "l": toss_apex * 0.8, "qs": 1.0,
				"swung": not pending.is_empty(), "side": 0, "either": false, "run": 0, "serve": true,
				"at": cam.unproject_position(players[HUMAN].position)}
	if not m.is_empty():
		m.phase = HitResolver.timing_label(float(m.dt), float(m.e), float(m.l), float(m.qs))
		var now := toss_t if m.has("serve") else ball.sim.time
		if not _phase_hist.is_empty() and float(_phase_hist[-1][0]) > now:
			_phase_hist.clear()
		_phase_hist.append([now, "run" if int(m.get("run", 0)) != 0 else m.phase])
		while _phase_hist.size() > 90:
			_phase_hist.pop_front()
	meter = m
	hud.set_meter(m)


func _human_hit() -> void:
	if practice:
		practice_hits += 1
		hud.flash("%d!" % practice_hits if practice_hits < 3 else "GREAT!", Hud.GOLD, 0.5)
	var it := pending
	var q := HitResolver.quality_for(float(it.at) - float(pred.hit_t), float(Game.diff().qscale) * widen)
	# Holding a finger down no longer charges a shot (the super shot replaced it).
	var is_super: bool = it.get("super", false)
	it.charged = is_super
	if is_super:
		q = HitResolver.Q_PERFECT
	var stroke := int(it.get("stroke", -1))
	if not is_super and stroke >= 0:
		# Her timing decides where it goes (core/tactics.gd): a perfect forehand or backhand
		# to the far corner away from the CPU, an OK one near the middle.
		var fall := 1.0 if stroke == Tactics.FH else -1.0
		var open := Tactics.open_side(HUMAN, players[CPU].position.x, players[HUMAN].position.x, fall)
		var placed := Tactics.her_intent(stroke, q, float(it.at) < float(pred.hit_t), open)
		placed.pos = it.get("pos", Vector2.ZERO)
		it = placed
		if stroke == Tactics.WRONG:
			q = HitResolver.Q_OK
	her_weak = bool(it.get("weak", false))
	var spec := HitResolver.resolve(it, q, players[HUMAN].stats, court, HUMAN, rng,
		Game.assist, 0.0 if is_super else 0.9 * (1.0 - Game.assist), Game.diff().pace)
	last_shot = {"type": ["flat", "topspin", "slice", "drop", "lob"][int(spec.type)], "tap": it.get("tap", false),
		"stroke": ["fh", "bh", "slam", "wrong", "drop"][stroke] if stroke >= 0 else "",
		"lane": it.get("lane", -1), "power": snappedf(float(it.get("power", 0.0)), 0.01), "q": q,
		"x": snappedf(spec.target.x, 0.01), "z": snappedf(spec.target.z, 0.01)}
	if Game.debug:
		shots.append(JSON.stringify(last_shot))
		if shots.size() > 12:
			shots.pop_front()
	_launch(HUMAN, spec, q)
	if is_super:
		_super_contact()
		return
	if not super_ready and not practice and not two_p:
		super_hits += 1
		gauge = float(super_hits) / Game.SUPER_HITS
		if super_hits >= Game.SUPER_HITS:
			super_ready = true
			charges = 1
			Sfx.play("super_ready")
			hud.message("SUPER!", Hud.GOLD)
	hud.set_gauge(gauge, charges)
	# Name the shot when the swipe made a special one, so she sees her swipe counted.
	var named: String = {HitResolver.TOPSPIN: "TOPSPIN!", HitResolver.SLICE: "SLICE!",
		HitResolver.LOB: "LOB!", HitResolver.DROP: "DROP SHOT!"}.get(int(spec.type), "")
	# The timing meter says GOOD!, EARLY or LATE; the middle of the screen keeps PERFECT!
	# and the shot's name.
	if stroke == Tactics.SLAM and q != HitResolver.Q_OK:
		named = "SLAM!"
	if q == HitResolver.Q_PERFECT:
		hud.flash("PERFECT SLAM!" if named == "SLAM!" else "PERFECT!", Hud.GOLD)
	elif named != "":
		hud.flash(named, Color("ff8a5c") if named == "SLAM!" else Color("8fd3ff"), 0.6)
	miss_streak = 0


## Pass-and-play: the far player swings from the second child's swipe, the same way
## the near player does.
func _tick_p2(t: float) -> void:
	if pending2.is_empty():
		return
	var hit_at: float = pred.hit_t - Game.CONTACT_LEAD
	if not swing_started[CPU] and t >= hit_at - players[CPU].clip_time(swing_clip[CPU], "contact"):
		swing_started[CPU] = true
		swing_clip[CPU] = _clip_for_ball(CPU)
		players[CPU].swing(swing_clip[CPU], maxf(hit_at - t, 0.03))
	if t >= hit_at:
		if _in_reach(CPU, Game.REACH_HUMAN):
			var it := pending2
			var q := HitResolver.quality_for(float(it.at) - float(pred.hit_t), float(Game.diff().qscale))
			it.charged = false
			var spec := HitResolver.resolve(it, q, players[CPU].stats, court, CPU, rng,
				Game.assist, 0.9 * (1.0 - Game.assist), Game.diff().pace)
			_launch(CPU, spec, q)
			hud.flash(["OK", "GOOD!", "PERFECT!"][q], [Color.WHITE, Color("9be36b"), Hud.GOLD][q])
		elif not _swing_open(CPU):
			pending2 = {}


func _on_intent_p2(d: Dictionary) -> void:
	if not two_p:
		return
	match state:
		St.SERVE:
			if scoring.server == CPU and state_t >= serve_ready_t:
				_toss()
		St.TOSS:
			if scoring.server == CPU:
				pending2 = d
		St.RALLY:
			if _swing_open(CPU):
				if pending2.is_empty():
					pending2 = d
					pending2.at = ball.sim.time
			elif not players[CPU].is_swinging():
				players[CPU].swing("forehand")
				Sfx.play("swing", -10.0)


func _cpu_hit() -> void:
	var it: Dictionary
	if ai.error:
		# A real swing that goes wrong: into the net, long or wide.
		it = Tactics.error_intent(ai.error_kind, rng.randf_range(-0.7, 0.7))
		cpu_note = "error: " + ["net", "long", "wide"][ai.error_kind]
	else:
		it = ai.make_intent(court, CPU, players[HUMAN].position, her_weak, cpu_stretch, practice)
	var q := ai.quality(cpu_stretch)
	var spec := HitResolver.resolve(it, q, players[CPU].stats, court, CPU, rng, 0.0,
		Game.diff().aim_err, Game.diff().pace)
	ai.active = false
	ai.resolved = true
	var saved := last_super
	_launch(CPU, spec, q)
	if saved:
		hud.flash("WHAT A SAVE!", Color.WHITE, 1.2)


func _end_point(winner: int, text: String) -> void:
	state = St.POINT_END
	state_t = 0.0
	end_side = winner
	awarded = false
	land_ring.visible = false
	pending = {}
	if super_on:
		_abort_super()
	hud.super_window = -1.0
	hud.set_hint("")
	_hint = ""
	run_need = 0
	hud.set_run(0, Vector2.ZERO, false)
	if not super_on:
		players[HUMAN].speed_scale = 1.0
	scoring.best_rally = maxi(scoring.best_rally, rally)
	last_point = "%s to %d, last hitter %d, bounces %d, rally %d, ball %s, cpu %s" % [
		text if text != "" else "second bounce", winner, last_hitter, ball.sim.bounces, rally, ball.sim.pos, cpu_note]
	cpu_note = ""
	view.set_serve_box(serve_box, 0.0)
	if winner < 0:
		hud.message(text if text != "" else "LET", Hud.GOLD if text == "FAULT" else Color.WHITE)
		return
	second_serve = false
	if practice:
		if winner == HUMAN:
			view.cheer(1.0)
			Sfx.play("point_win")
			Sfx.play("cheer_small", -4.0)
		hud.message("NICE!" if winner == HUMAN or practice_hits > 0 else "TRY AGAIN!", Hud.GOLD if winner == HUMAN else Color.WHITE)
		return
	players[winner].set_mood(1)
	players[1 - winner].set_mood(2)
	if two_p:
		view.cheer(1.0)
		hud.message(text if text != "" else "POINT!", Hud.GOLD)
		Sfx.play("point_win")
		Sfx.play("cheer_small")
		return
	if winner == HUMAN:
		view.cheer(1.0)
		var beat := cpu_beaten and last_hitter == HUMAN
		var word := "WINNER!" if beat else "POINT!"
		if beat and last_super:
			word = "SUPER WINNER!"
			players[CPU].dizzy()
		hud.message(text if text != "" else word, Hud.GOLD)
		Sfx.play("point_win")
		# The crowd roars for a winner, a super or a long rally, and claps for the rest.
		Sfx.play("cheer_big" if beat or last_super or rally >= 6 else "cheer_small")
	else:
		hud.message(text if text != "" else "NICE TRY!")
		Sfx.play("point_lose")
		if rally >= 5:
			# A long rally lost: the crowd is sorry too.
			Sfx.play("aww")
		if last_hitter == CPU:
			# The player missed a ball. After two in a row, widen the hit window.
			miss_streak += 1
			if miss_streak >= 2:
				widen = minf(1.6, widen + 0.3)


## A serve into the net or outside the box: a second serve, or after two a point lost.
func _fault() -> void:
	if second_serve:
		_end_point(1 - scoring.server, "DOUBLE FAULT")
	else:
		second_serve = true
		_end_point(-1, "FAULT")


func _on_ball_event(ev: int) -> void:
	if ev == BallSim.EV_NET:
		Sfx.play("net")
		view.net_hit(ball.sim.pos.x, clampf(ball.sim.vel.length() / 12.0 + 0.4, 0.5, 1.3))
		if serving:
			_fault()
		else:
			_end_point(1 - last_hitter, "NET")
	elif ev == BallSim.EV_BOUNCE:
		_bounce_sound()
		if ball.sim.bounces == 1:
			land_ring.visible = false
			if serving:
				serving = false
				view.set_serve_box(serve_box, 0.0)
				if not CourtSpec.in_box(ball.sim.pos, serve_box):
					Sfx.play("fault")
					_fault()
			elif not court.is_in(ball.sim.pos, 1 - last_hitter):
				# A ball only just out makes the crowd go "ooh".
				var miss := maxf(absf(ball.sim.pos.x) - court.half_w, absf(ball.sim.pos.z) - court.half_len)
				if miss < 0.45:
					Sfx.play("ooh")
				_end_point(1 - last_hitter, "OUT")
		elif ball.sim.bounces == 2:
			_end_point(last_hitter, "")


## The racket: hers knocks (rings on a perfect, cracks on a slam); the CPU's is further
## away. The super shot has its own sound (`_super_contact`).
func _hit_sound(side: int, q: int, serve_hit: bool) -> void:
	if side == CPU:
		Sfx.play("hit_far")
	elif super_on:
		return
	elif not serve_hit and String(last_shot.get("stroke", "")) == "slam" and q != HitResolver.Q_OK:
		Sfx.play("slam")
	else:
		Sfx.play("hit_perfect" if q == HitResolver.Q_PERFECT else "hit")


## The ball on the court: a knock on the hard court, a puff in the sand; softer on the far
## side and for a slow ball.
func _bounce_sound() -> void:
	var near := clampf(0.5 + ball.sim.pos.z / (2.0 * court.half_len), 0.0, 1.0)
	var pace := clampf(ball.sim.vel.length() / 14.0, 0.4, 1.0)
	Sfx.play("bounce_sand" if Game.court == "beach" else "bounce", lerpf(-8.0, 0.0, near) + linear_to_db(pace))


## How loud the crowd murmurs (Sfx.crowd): quiet between points, louder as a rally goes
## on, off on the title screen, a smaller crowd at the beach and in practice.
func _crowd_level() -> float:
	if state == St.BOOT:
		return -80.0
	var lv := -9.0 if Game.court == "beach" else -6.0
	if practice:
		lv -= 6.0
	if state == St.RALLY and not serving:
		lv += minf(float(rally), 10.0) * 0.6
	return lv


func _physics_process(dt: float) -> void:
	state_t += dt
	Sfx.crowd(_crowd_level())
	if state == St.SERVE or state == St.TOSS or (state == St.RALLY and serving):
		view.set_serve_box(serve_box, (1.0 if second_serve else 0.7) + 0.25 * sin(state_t * 6.0))
	match state:
		St.SERVE:
			ball.place(_hand(scoring.server))
			if scoring.server == CPU and not two_p:
				cpu_timer -= dt
				if cpu_timer <= 0.0 and players[CPU].dist_to(players[CPU].target) < 0.1:
					_toss()
		St.TOSS:
			_tick_toss(dt)
		St.RALLY:
			_tick_rally(dt)
		St.POINT_END:
			_tick_point_end(dt)
		St.BOOT:
			ball.place(_hand(HUMAN))
		St.INTRO:
			ball.place(_hand(HUMAN))
			if not two_p and state_t >= Hud.INTRO_HOLD and state_t - dt < Hud.INTRO_HOLD:
				players[CPU].set_mood(0)
			if state_t >= INTRO_T:
				_end_intro()
		_:
			pass
	# Moving by hand: the joystick (or the arrow keys) drives the near player.
	var drive := Vector2.ZERO
	if _manual() and (state == St.RALLY or (state == St.TOSS and scoring.server == CPU)):
		if Game.move_mode == "stick":
			drive = Vector2(stick_vec.x, -stick_vec.y)
			var keys := Input.get_vector(&"ui_left", &"ui_right", &"ui_down", &"ui_up")
			if keys.length() > 0.1:
				drive = keys
		if drive.length() > 0.05:
			moved_by_hand = true
	players[HUMAN].drive = drive
	for p in players:
		p.tick(dt)
	var coming := _ball_coming()
	var in_reach := coming and _in_reach(HUMAN, _reach_human())
	players[HUMAN].set_ring(_swing_open() and pending.is_empty() and (in_reach or (not _manual() and run_need == 0)))
	_update_meter()
	# The run arrow beside her while a wide ball is coming and she has not run yet. In
	# the first matches she runs by herself, so it goes once she is there.
	if run_need != 0 and not _run_required() and players[HUMAN].dist_to(stand[HUMAN]) < 0.6:
		run_need = 0
	if run_need != 0 and coming and state == St.RALLY:
		var head: Vector3 = players[HUMAN].position + Vector3(0, 0.75 * Game.char_scale, 0)
		hud.set_run(run_need, cam.unproject_position(head), runs_done < 3)
	else:
		hud.set_run(0, Vector2.ZERO, false)
	if two_p:
		players[CPU].set_ring(_swing_open(CPU) and pending2.is_empty())
	# The SUPER button shows while a ball comes to her and the meter is full; its ring
	# runs down until the ball arrives.
	var left_t: float = (pred.hit_t - ball.sim.time) if coming else 0.0
	if super_ready and coming and pending.is_empty() and not super_on and left_t > 0.12:
		hud.super_window = clampf(left_t / maxf(float(pred.hit_t), 0.01), 0.0, 1.0)
	else:
		hud.super_window = -1.0
	stand_mark.visible = _manual() and coming
	trail.visible = stand_mark.visible and not in_reach
	if stand_mark.visible:
		stand_mark.position = Vector3(stand[HUMAN].x, 0.0, stand[HUMAN].z)
		var sp: Array = _to_screen(stand_mark.position)
		hud.hint_at = Vector2(sp[0], sp[1])
	# Until the player has moved once, say how (and show it with a finger). In the
	# practice rally, also say when to swipe.
	var want := ""
	var icon := ""
	if state == St.RALLY and _manual() and coming and not in_reach and (not moved_by_hand or practice):
		want = "TAP THE GREEN RING!" if Game.move_mode == "tap" else "DRAG THE STICK!"
		icon = "tapat" if Game.move_mode == "tap" else "stick"
	elif state == St.RALLY and practice and coming and pending.is_empty() and run_need == 0:
		# The timing meter says when and which way; the finger beside it shows how (not
		# while the run arrow has its own finger).
		icon = "swipe"
	if hud.super_window >= 0.0 and Game.super_taps < 3:
		want = "TAP SUPER!"
		icon = "super"
	if state == St.RALLY and want + icon != _hint:
		_hint = want + icon
		hud.set_hint(want, icon)
	_cam_follow()


## Where the camera slides: towards the server while serving, then towards the near
## player, blended with the spot they should run to when a ball is coming. Less when
## moving by tapping (the tap point must not run away from the finger), and not at
## all with two players sharing the screen.
func _cam_follow() -> void:
	var share := Game.cam_pan * (0.6 if Game.move_mode == "tap" else 1.0)
	if two_p:
		share = 0.0
	var x := 0.0
	match state:
		St.SERVE, St.TOSS:
			x = players[scoring.server].position.x
		St.RALLY, St.POINT_END:
			x = players[HUMAN].position.x
			if _ball_coming():
				x = lerpf(x, stand[HUMAN].x, 0.5)
	cam.pan_target = x * share


func _tick_toss(dt: float) -> void:
	toss_t += dt
	var sv := scoring.server
	var p := toss_from.lerp(toss_to, smoothstep(0.0, toss_apex, toss_t))
	p.y = toss_from.y + toss_v * toss_t - 0.5 * BallSim.GRAVITY * toss_t * toss_t
	ball.place(p)
	if serve_at < 0.0:
		if sv == HUMAN:
			if not pending.is_empty() and toss_t > 0.15:
				serve_q = HitResolver.quality_for((float(pending.get("toss_at", toss_t)) - toss_apex) * 0.8)
				serve_at = toss_t + SERVE_LEAD
				players[HUMAN].swing("serve-hit", SERVE_LEAD)
				Sfx.play("swing")
		elif two_p:
			if not pending2.is_empty() and toss_t > 0.15:
				serve_q = HitResolver.quality_for((toss_t - toss_apex) * 0.8)
				serve_at = toss_t + SERVE_LEAD
				players[CPU].swing("serve-hit", SERVE_LEAD)
		else:
			var lead := players[CPU].clip_time("serve-hit", "contact")
			if toss_t >= cpu_serve_t - lead:
				serve_q = ai.quality()
				serve_at = cpu_serve_t
				players[CPU].swing("serve-hit", lead)
	elif toss_t >= serve_at:
		var it := pending if sv == HUMAN else (pending2 if two_p else ai.serve_intent())
		_serve_hit(sv, it, serve_q)
		if sv == HUMAN and serve_q == HitResolver.Q_PERFECT:
			hud.flash("PERFECT!")
		return
	if serve_at < 0.0 and toss_t >= toss_apex * 2.0:
		# Nobody hit the toss: catch it and try again, with no penalty.
		_enter_serve(false)


func _tick_rally(dt: float) -> void:
	var t := ball.sim.time
	if not pending.is_empty():
		var hit_at: float = pred.hit_t - Game.CONTACT_LEAD
		var reach := _in_reach(HUMAN, _reach_human())
		# Start the swing early enough that its contact frame lands on the hit.
		if not swing_started[HUMAN] and t >= hit_at - players[HUMAN].clip_time(swing_clip[HUMAN], "contact"):
			swing_started[HUMAN] = true
			swing_clip[HUMAN] = _her_clip()
			players[HUMAN].swing(swing_clip[HUMAN], maxf(hit_at - t, 0.03))
			Sfx.play("swing")
		if t >= hit_at:
			if reach or pending.get("super", false):
				_human_hit()
			elif not _swing_open():
				pending = {}
	# Her hit just above starts a new ball, whose clock starts again from 0. Reading the
	# old ball's time here made the CPU give up on her ball at once whenever the CPU's own
	# ball had taken longer to reach her than hers would take to reach it: it swung at
	# nothing straight away and stood still (the user: "standing next to the ball without
	# even having to move and then not swing").
	t = ball.sim.time
	if last_hitter == HUMAN and two_p:
		_tick_p2(t)
	elif last_hitter == HUMAN:
		ai.react_left -= dt
		if ai.react_left <= 0.0:
			players[CPU].target = cpu_goal
		# The CPU always swings at a ball that is going in, even one it cannot get to (a
		# lunge: the low swing, reaching). Its errors are real swings into the net or out
		# (`_cpu_hit`); against a super it may lunge and miss (`whiff_dt`).
		var swing_t := ai.hit_t + ai.whiff_dt
		if ai.active and not swing_started[CPU] and t >= swing_t - players[CPU].clip_time(swing_clip[CPU], "contact"):
			swing_started[CPU] = true
			var reach_now := _in_reach(CPU, _reach_cpu())
			var clip := _clip_for_ball(CPU)
			var gap := players[CPU].dist_to(stand[CPU])
			if (not reach_now or ai.whiff or gap > 0.45 or cpu_stretch > 0.7) and not clip.ends_with("-high"):
				var low := clip.trim_suffix("-low") + "-low"
				if players[CPU].info.clips.has(low):
					clip = low
			swing_clip[CPU] = clip
			players[CPU].swing(swing_clip[CPU], maxf(swing_t - t, 0.03))
			Sfx.play("swing", -10.0)
			if ai.whiff or not reach_now:
				# A lunge that will not get there: the crowd sees it coming.
				Sfx.play("ooh", -2.0)
		if ai.active and not ai.resolved and t >= ai.hit_t:
			if _in_reach(CPU, _reach_cpu()) and not ai.whiff:
				_cpu_hit()
			else:
				ai.resolved = true
				cpu_beaten = true
				cpu_note = "lunged and missed" if ai.whiff else "short by %.1f m" % (players[CPU].dist_to(pred.hit) - Game.REACH_CPU)
		if ai.active and ai.resolved and swing_started[CPU]:
			ai.active = false
	for i in _ball_steps(dt):
		var ev := ball.sim.step()
		if ev != BallSim.EV_NONE:
			_on_ball_event(ev)
		if state != St.RALLY:
			break
	ball.sync()
	if state == St.RALLY and (ball.sim.time > 7.0 or absf(ball.sim.pos.z) > court.half_len + 14.0):
		_end_point(last_hitter if ball.sim.bounces >= 1 else 1 - last_hitter, "")


## How many fixed ball steps fit in this tick: two at normal speed, fewer under
## `?speed=`, so slow motion slows the ball together with the players.
func _ball_steps(dt: float) -> int:
	_ball_acc += dt
	var n := int(_ball_acc / BallSim.DT + 0.001)
	_ball_acc -= n * BallSim.DT
	return n


func _tick_point_end(dt: float) -> void:
	if state_t < 1.4:
		for i in _ball_steps(dt):
			ball.sim.step()
		ball.sync()
	if end_side < 0:
		if state_t >= 1.0:
			_enter_serve(true)
		return
	if practice:
		if not awarded:
			awarded = true
			practice_balls += 1
		if state_t >= 1.6:
			if practice_hits >= 3 or practice_balls >= 8:
				Game.practiced = true
				Game.save()
				_start_match()
			else:
				_enter_serve(true)
		return
	if not awarded and state_t >= 0.45:
		awarded = true
		scoring.award(end_side)
		hud.set_score(scoring.points)
		view.set_score(scoring.points)
	if state_t >= 2.0:
		var w := scoring.winner()
		if w < 0:
			_enter_serve(true)
		else:
			state = St.MATCH_END
			state_t = 0.0
			# The match winner jumps for joy, whatever the last point's cheer was.
			players[w].set_mood(1, "win")
			players[1 - w].set_mood(2, "lose")
			var won := w == HUMAN
			# A fanfare and applause for a win; a soft tune and kinder applause for a loss.
			Sfx.play("fanfare" if won or two_p else "lose_sting")
			Sfx.play("applause", 0.0 if won or two_p else -6.0)
			var stars := 3 if won else (2 if scoring.best_rally >= 4 else 1)
			stand_mark.visible = false
			if two_p:
				var who: String = Game.CHARACTERS[Game.p1 if w == HUMAN else Game.p2].short
				hud.show_overlay(who.to_upper() + " WINS!", "PLAY AGAIN", "Player %d" % (w + 1), 3)
				hud.confetti()
			elif Game.p2_fixed:
				hud.show_overlay("YOU WIN!" if won else "NICE TRY!", "PLAY AGAIN", "", stars, {"face": Game.p2})
				if won:
					hud.confetti()
			else:
				var ids: Array = Game.ladder()
				var from := Game.rung
				var res := Game.record_result(won, stars)
				var to := from
				if won:
					to = ids.size() if res.champion else from + 1
				var end := {"ladder": ids, "me": Game.p1, "from": from, "to": to, "won": won,
					"face": Game.next_opponent() if not res.champion else Game.p1}
				var news := ""
				for id: String in res.new:
					var nm: String = Game.CHARACTERS[id].short if Game.CHARACTERS.has(id) else "the " + String(CourtView.COURTS[id].title)
					news += (", " if news != "" else "New: ") + nm
				if news != "":
					news += "!"
				if won:
					hud.confetti(220 if res.champion else 140)
				if res.champion:
					hud.show_overlay("CHAMPION!", "PLAY AGAIN", news if news != "" else "You beat all nine!", stars, end)
				elif won:
					hud.show_overlay("YOU WIN!", "NEXT MATCH", news, stars, end)
				else:
					hud.show_overlay("NICE TRY!", "TRY AGAIN", news, stars, end)


## The super shot (docs/PHASE3.md section 4b). The tap runs her to the ball, swings at
## the perfect moment and aims at the open side; time slows so the swing and the camera
## move take about a second, then it hits (`_super_contact`).
func _start_super() -> void:
	if not super_ready or super_on or pred.is_empty() or not _ball_coming():
		return
	var left_t := maxf(float(pred.hit_t) - ball.sim.time, 0.05)
	super_on = true
	super_ready = false
	super_hits = 0
	gauge = 0.0
	charges = 0
	hud.set_gauge(gauge, charges)
	hud.super_window = -1.0
	var aim := -0.85 if players[CPU].position.x > 0.0 else 0.85
	pending = {"type": HitResolver.FLAT, "aim": aim, "lane": 0 if aim < 0.0 else 4, "power": 1.0,
		"charged": true, "super": true, "tap": false, "at": float(pred.hit_t)}
	players[HUMAN].target = stand[HUMAN]
	run_need = 0
	players[HUMAN].speed_scale = 3.0
	players[HUMAN].super_jump(left_t)
	_slow_until = 0
	_ramp = -1.0
	_super_speed()
	var p := stand[HUMAN]
	cam.cinematic(Vector3(p.x, 0, p.z), 1.0 if pred.hit.x >= p.x else -1.0)
	hud.set_super_fx(1.0)
	hud.set_hint("")
	_hint = ""
	Game.super_taps += 1
	Game.save()
	Sfx.play("super_rise")


## Slow motion while a super shot is under way: about 0.6 while the ball is still
## coming, easing to 0.3 for the jump and the hit.
func _super_speed() -> void:
	var r := float(pred.hit_t) - ball.sim.time
	Engine.time_scale = _base_time_scale * lerpf(0.3, 0.6, smoothstep(0.3, 0.9, r))


## The racket meets the ball: a flash, a shock ring, the comet, the crowd, and time
## speeding back up while the ball crosses the court.
func _super_contact() -> void:
	super_on = false
	last_super = true
	var info: Dictionary = Game.SUPERS[players[HUMAN].look]
	players[HUMAN].speed_scale = 1.0
	hud.white_flash()
	cam.end_cinematic()
	cam.shake(0.35)
	ball.set_trail(info.color, 2.0)
	_shock_ring(ball.sim.pos, info.color)
	view.cheer(1.0)
	Sfx.play("super_hit")
	hud.flash(info.name, info.color, 1.6)
	_ramp_from = Engine.time_scale
	_ramp = 0.0


## The point ended before the super hit (it should not happen): undo it and keep it.
func _abort_super() -> void:
	super_on = false
	super_ready = true
	charges = 1
	hud.set_gauge(gauge, charges)
	players[HUMAN].speed_scale = 1.0
	cam.end_cinematic()
	_ramp_from = Engine.time_scale
	_ramp = 0.0


func _shock_ring(at: Vector3, col: Color) -> void:
	var mat := StandardMaterial3D.new()
	mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	mat.blend_mode = BaseMaterial3D.BLEND_MODE_ADD
	mat.albedo_color = col
	var m := MeshInstance3D.new()
	m.mesh = Look.torus(0.42, 0.5)
	m.material_override = mat
	m.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	m.position = at
	m.rotation.x = PI * 0.5
	add_child(m)
	_rings.append([m, mat, 0.0])


func _tick_rings(real_dt: float) -> void:
	for r: Array in _rings:
		r[2] += real_dt
		var k: float = r[2] / 0.45
		(r[0] as MeshInstance3D).scale = Vector3.ONE * (0.4 + 4.5 * k)
		var c: Color = (r[1] as StandardMaterial3D).albedo_color
		c.a = clampf(1.0 - k, 0.0, 1.0)
		(r[1] as StandardMaterial3D).albedo_color = c
		if k >= 1.0:
			(r[0] as MeshInstance3D).queue_free()
	_rings = _rings.filter(func(r: Array) -> bool: return r[2] < 0.45)


## Slows the game to `scale` for `secs` real seconds (the clock that `?speed=` set
## comes back after).
func _slow_motion(scale: float, secs: float) -> void:
	if super_on or _ramp >= 0.0:
		return
	_slow_until = Time.get_ticks_msec() + int(secs * 1000.0)
	Engine.time_scale = _base_time_scale * scale


func _process(dt: float) -> void:
	if _slow_until > 0 and Time.get_ticks_msec() >= _slow_until:
		_slow_until = 0
		Engine.time_scale = _base_time_scale
	var real_dt := dt / maxf(Engine.time_scale, 0.01)
	if super_on and not pred.is_empty():
		_super_speed()
	if _ramp >= 0.0:
		_ramp += real_dt
		var k := minf(1.0, _ramp / 0.45)
		Engine.time_scale = lerpf(_ramp_from, _base_time_scale, k * k)
		if k >= 1.0:
			_ramp = -1.0
			hud.set_super_fx(0.0)
		else:
			hud.set_super_fx(1.0 - k)
	_tick_rings(real_dt)
	_run_t += dt
	var fps := Engine.get_frames_per_second()
	# Fallback: if the frame rate stays under 40, render the 3D view at 75% size.
	if _run_t > 5.0 and get_viewport().scaling_3d_scale > 0.9:
		_low_t = _low_t + dt if fps < 40.0 else 0.0
		if _low_t > 3.0:
			get_viewport().scaling_3d_scale = 0.75
	hud.set_debug("%d fps  x%.2f  %s  %s" % [fps, get_viewport().scaling_3d_scale,
		Game.diff().name, Game.build_stamp])
	if tap_mark.visible:
		tap_t += dt
		tap_mark.scale = Vector3(0.4, 0.004, 0.4) * (1.0 - tap_t / 0.5)
		tap_mark.visible = tap_t < 0.5
	if stand_mark.visible:
		stand_mark.scale = Vector3.ONE * (1.0 + 0.08 * sin(_run_t * 8.0))
		stand_arrow.position.y = 1.35 + 0.22 * absf(sin(_run_t * 5.0))
	if trail.visible:
		var a := players[HUMAN].position
		var b := stand_mark.position
		var gap := a.distance_to(b)
		var dots := trail.get_children()
		for i in dots.size():
			# The dots flow towards the ring, and none sit on the player or inside the ring.
			var k := (float(i) + fmod(_run_t * 2.0, 1.0)) / float(dots.size())
			var at := a.lerp(b, lerpf(0.35 / maxf(gap, 0.01), 1.0 - STAND_RING / maxf(gap, 0.01), k))
			var d: MeshInstance3D = dots[i]
			d.position = Vector3(at.x, 0.04, at.z)
			d.visible = gap > STAND_RING + 0.4


## Test hook for the automated play scripts (tools/play.cjs). Runs while paused too.
func _publish() -> void:
	if Game.debug and OS.has_feature("web"):
		var fps := Engine.get_frames_per_second()
		var v := get_viewport().get_visible_rect().size
		var info := {
			"state": St.keys()[state], "can_hit": _swing_open(), "fps": fps,
			"level": Game.level, "rung": Game.rung, "laps": Game.laps, "stars": Game.stars,
			"move": Game.move_mode, "menu": hud.options_open, "paused": get_tree().paused,
			"last_hitter": last_hitter, "coming": _ball_coming(), "view": [v.x, v.y], "pan": cam.pan(),
			"run": run_need, "run_req": _run_required(), "px": snappedf(players[HUMAN].position.x, 0.01),
			"sx": snappedf(stand[HUMAN].x, 0.01), "reach": _ball_coming() and _in_reach(HUMAN, _reach_human()),
			"left_t": snappedf(float(pred.get("hit_t", 0.0)) - ball.sim.time, 0.01), "runs": runs_done, "dx": snappedf(last_dx, 0.01),
			"super": super_ready, "super_on": super_on, "super_hits": super_hits, "super_win": hud.super_window,
			"super_px": [hud.gauge_pos().x, hud.gauge_pos().y], "time_scale": Engine.time_scale,
			"stand_px": _to_screen(stand[HUMAN]), "me_px": _to_screen(players[HUMAN].position),
			"land_px": _to_screen(pred.land) if _ball_coming() and pred.has_land else [],
			"ball_px": _to_screen(ball.sim.pos) if ball else [], "hit_px": _to_screen(pred.hit) if _ball_coming() and pred.has_hit else [],
			"meter_px": [hud.meter_rect().get_center().x, hud.meter_rect().get_center().y],
			"in_reach": _ball_coming() and _in_reach(HUMAN, _reach_human()),
			"stick_px": [hud.stick_centre().x, hud.stick_centre().y], "cpu_note": cpu_note,
			"opt": hud.options_rects() if hud.options_open else {}, "end_btn": hud.end_buttons(), "trail": hud._trail.size(),
			"meter": {} if meter.is_empty() else {"phase": meter.phase, "dt": snappedf(float(meter.dt), 0.001),
				"e": meter.e, "l": meter.l, "g": HitResolver.GOOD_T * float(meter.qs), "p": HitResolver.PERFECT_T * float(meter.qs),
				"swung": meter.swung, "serve": meter.get("serve", false), "side": meter.get("side", 0),
				"either": meter.get("either", false)}, "meter_res": meter_res, "cpu_stretch": snappedf(cpu_stretch, 0.01),
			"cpu": [snappedf(players[CPU].position.x, 0.01), snappedf(players[CPU].position.z, 0.01),
				snappedf(players[CPU].target.x, 0.01), snappedf(players[CPU].target.z, 0.01),
				snappedf(players[CPU].speed_scale, 0.01), players[CPU].shuffle],
			"hit": [snappedf(float(pred.get("hit", Vector3.ZERO).x), 0.01), snappedf(float(pred.get("hit", Vector3.ZERO).y), 0.01),
				snappedf(float(pred.get("hit", Vector3.ZERO).z), 0.01), snappedf(float(pred.get("hit_t", 0.0)), 0.01)],
			"points": scoring.points if scoring != null else [0, 0],
			"server": scoring.server if scoring != null else 0, "rally": rally,
			"toss_t": toss_t, "last_point": last_point, "pending": not pending.is_empty(), "shot": last_shot, "sfx": Sfx.recent, "crowd": snappedf(Sfx.crowd_db(), 0.1), "music": Sfx.music_state(), "intents": intents, "shots": shots, "swipe_id": swipe._id, "state_t": state_t, "charges": charges, "widen": widen,
			"scale": get_viewport().scaling_3d_scale, "p1": Game.p1, "p2": Game.p2, "practice": practice,
			"swings": swing_clip,
		}
		JavaScriptBridge.eval("window.TENNIS=" + JSON.stringify(info), true)
