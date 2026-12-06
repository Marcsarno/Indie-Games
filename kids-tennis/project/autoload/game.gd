extends Node
## Settings, tuning tables and the current selection. Autoload: Game.

## Per row: `react` (s) and `speed` (share of its run speed) for getting to the ball;
## `aim_err` its scatter; `hard` how often a comfortable CPU attacks the open side;
## `width` how much of the court's width its ordinary balls use; `perfect` its share of
## perfect hits; `pace` a multiplier on flight times (above 1 is slower); `err` the
## chance it gets a comfortable ball wrong and `press` the extra chance when it had to
## stretch all the way (Tactics.cpu_error); `super` the extra chance her super shot
## gives it (the user's 50% on Easy; the later opponents save more of them);
## `early`/`late`/`qscale` her timing window. Tuned with tests/balance.gd after she won
## the whole ladder losing few points (NOTES.md, "The CPU always tries").
const DIFFICULTY := [
	{"name": "Easy", "react": 0.35, "speed": 0.80, "aim_err": 1.3, "hard": 0.12, "width": 0.6, "perfect": 0.10, "pace": 1.22,
		"err": 0.10, "press": 0.7, "super": 0.5, "early": 0.60, "late": 0.45, "qscale": 1.4},
	{"name": "Medium", "react": 0.20, "speed": 0.95, "aim_err": 0.8, "hard": 0.30, "width": 0.85, "perfect": 0.25, "pace": 1.08,
		"err": 0.03, "press": 0.38, "super": 0.36, "early": 0.44, "late": 0.30, "qscale": 1.15},
	{"name": "Hard", "react": 0.10, "speed": 1.05, "aim_err": 0.4, "hard": 0.5, "width": 1.0, "perfect": 0.45, "pace": 1.0,
		"err": 0.008, "press": 0.2, "super": 0.2, "early": 0.31, "late": 0.20, "qscale": 1.0},
	# Past Hard, for later times up the ladder (each one starts LAP_STEP harder).
	{"name": "Super", "react": 0.06, "speed": 1.12, "aim_err": 0.25, "hard": 0.65, "width": 1.0, "perfect": 0.60, "pace": 0.94,
		"err": 0.004, "press": 0.14, "super": 0.1, "early": 0.27, "late": 0.16, "qscale": 0.95},
]

## In picker order. Four stats from 1 to 5, twelve points each (docs/PHASE1.md).
const CHARACTERS := {
	"mina": {"name": "Arianna", "short": "Arianna", "speed": 3, "power": 2, "control": 4, "spin": 3},
	"penny": {"name": "Penny Puffin", "short": "Penny", "speed": 3, "power": 3, "control": 3, "spin": 3},
	"barnaby": {"name": "Barnaby Bear", "short": "Barnaby", "speed": 2, "power": 4, "control": 3, "spin": 2},
	"zip": {"name": "Zip the Hare", "short": "Zip", "speed": 5, "power": 2, "control": 3, "spin": 2},
	"pogo": {"name": "Captain Pogo", "short": "Pogo", "speed": 3, "power": 3, "control": 4, "spin": 2},
	"luna": {"name": "Luna Lynx", "short": "Luna", "speed": 4, "power": 2, "control": 2, "spin": 4},
	"gus": {"name": "Gus Gator", "short": "Gus", "speed": 2, "power": 5, "control": 3, "spin": 2},
	"kiki": {"name": "Kiki Koala", "short": "Kiki", "speed": 2, "power": 2, "control": 5, "spin": 3},
	"wobble": {"name": "Professor Wobble", "short": "Wobble", "speed": 2, "power": 3, "control": 3, "spin": 4},
	"dash": {"name": "Dash Dingo", "short": "Dash", "speed": 5, "power": 3, "control": 2, "spin": 2},
}

## Each character's super shot (match.gd `_start_super`): its name and the colour of its
## comet. Arianna's is the Star Shot (docs/PHASE3.md section 4b).
const SUPERS := {
	"mina": {"name": "STAR SHOT", "color": Color("ff5fa2")},
	"penny": {"name": "PUFFIN ROCKET", "color": Color("4fc3f7")},
	"barnaby": {"name": "BEAR BLAST", "color": Color("ff9f43")},
	"zip": {"name": "ZIP STREAK", "color": Color("ffe14d")},
	"pogo": {"name": "POGO POWER", "color": Color("66e07a")},
	"luna": {"name": "MOONBEAM", "color": Color("c3a6ff")},
	"gus": {"name": "GATOR GULP", "color": Color("9be36b")},
	"kiki": {"name": "KOALA COMET", "color": Color("8fd3ff")},
	"wobble": {"name": "WOBBLE WALLOP", "color": Color("ff8a65")},
	"dash": {"name": "OUTBACK BLAST", "color": Color("ff6b3d")},
}
## The card each opponent gets as the match starts (hud.gd `show_intro`): a funny line
## under the name, and what kind of player they are. The user asked for "interesting
## openings", like the character cards in a comic shooter; these are our own.
const INTROS := {
	"penny": {"line": "Eats fish for breakfast. Aces for lunch.", "kind": "ALL-ROUNDER"},
	"kiki": {"line": "Sleeps 20 hours a day. Plays tennis the other 4.", "kind": "THE WALL"},
	"mina": {"line": "Star of the court. Star of the show.", "kind": "TECHNICAL"},
	"barnaby": {"line": "Gives the best hugs. Hits the hardest balls.", "kind": "POWER"},
	"wobble": {"line": "Did the math. The math says you lose.", "kind": "TRICK SHOTS"},
	"pogo": {"line": "Reaches every ball. And the top shelf.", "kind": "LONG REACH"},
	"gus": {"line": "Big teeth. Bigger swing.", "kind": "POWER"},
	"luna": {"line": "Sees in the dark. Slices in the light.", "kind": "SLICE"},
	"zip": {"line": "Already at the ball. Already bored.", "kind": "SPEED"},
	"dash": {"line": "Number one. Never lost. Until today?", "kind": "CHAMPION"},
}

## Her hits that fill the super meter. Three in one point until the user found it still
## too hard to build: now any four of her hits, "whether consecutive or not"; the count
## carries over from point to point and empties when the super is used.
const SUPER_HITS := 4

## A swipe counts from `early` seconds before the ideal moment to `late` seconds after
## (per difficulty row). An early swipe is held until the ball is this close in time
## to the spot the swing clip reaches, so the racket visibly meets the ball.
const CONTACT_LEAD := 0.03
## The late part of that window shuts this long before the ball's second bounce, when
## that comes sooner, so a swipe begun while the meter still says QUICK! has time to finish.
const LATE_MARGIN := 0.15

## How long after the ideal moment a swipe at this ball still counts. `extra` widens the
## margin before the second bounce: the game passes the phone's input lag, because a swipe
## is timed that much before the game hears it but still ends when it ends.
static func late_window(late: float, pred: Dictionary, extra := 0.0) -> float:
	var l := late
	if float(pred.get("second_t", 0.0)) > float(pred.get("hit_t", 0.0)):
		l = minf(l, float(pred.second_t) - float(pred.hit_t) - LATE_MARGIN - extra)
	return maxf(l, 0.0)
## How far from the ideal standing spot a player can be and still reach the ball, plus 0.4.
const REACH_HUMAN := 1.7
const REACH_CPU := 1.3

## Opponents in ladder order, gentlest first. The player's own character is left out,
## so a ladder is nine matches. Each one is LADDER_STEP of a difficulty row harder.
const LADDER := ["penny", "kiki", "mina", "barnaby", "wobble", "pogo", "gus", "luna", "zip", "dash"]
## 0.15 until phase 3, when the user felt no difference between matches; 0.25 with the
## super shot, 0.22 once wide balls needed a sideways swipe from match 3, then 0.2 once
## the CPU returned her first two hits of every point (match 9 is level 1.6). See the
## table in NOTES.md ("Phase 3 build").
const LADDER_STEP := 0.2
## Each lost match in a row makes the next try this much easier (at most three steps).
const LOSS_EASE := 0.1
## A finished ladder starts again this much harder.
const LAP_STEP := 0.5
## Playable from the start (docs/PHASE2.md: the first four characters).
const STARTERS := ["mina", "penny", "barnaby", "zip"]
## The others unlock when the player beats them, or at this many stars in total.
const UNLOCK_STARS := {"kiki": 5, "wobble": 10, "pogo": 15, "gus": 20, "luna": 25, "dash": 30}
## Courts after the first unlock at this many stars.
const COURT_STARS := {"beach": 8}
const MOVE_MODES := ["auto", "tap", "stick"]
const SAVE_KEY := "kids-tennis-v1"

## 0 = Easy, 1 = Medium, 2 = Hard, 3 = Super; anything between blends two rows. `base_level` is
## where the ladder starts (`?diff=`), `level` is the match being played.
var base_level := 0.0
var level := 0.0
var _diff := {}
## Saved progress and settings. rung, laps and losses belong to the character being
## played (`p1`); `progress` keeps every character's own.
var rung := 0
var laps := 0
var losses := 0
var progress := {}
var stars := 0
var unlocked: Array = STARTERS.duplicate()
var courts_unlocked: Array = ["stadium"]
## How the near player moves: "auto" runs by itself, "tap" runs to a tapped spot,
## "stick" follows an on-screen joystick.
var move_mode := "auto"
var stick_left := true
var sound := true
var music := true
## Seconds a phone adds between a finger moving and the game hearing it, plus the time
## the picture she reacted to took to reach the screen (touch sampling, a frame to read
## the touch, a frame or two to show the meter). Taken off every swipe's time, so a swipe
## made as the meter's ball reaches the gold counts as on the gold. A first guess for an
## iPhone (50 ms); `?lag=<ms>` tries another.
var input_lag := 0.05
## Test only (`?runoff=concept`): the run-off around the court in the ground's orange, as
## in the concept art, instead of a darker shade of the court.
var runoff := ""
## False until the player has seen the controls menu once.
var seen_options := false
## False until the first practice rally is done.
var practiced := false
## Super shots played so far; the "TAP SUPER!" tip shows for the first few.
var super_taps := 0
var _can_save := true
## Debug: the CPU gets every ball it reaches wrong (`?fumble=1`), to look at its errors.
var force_fumble := false
## Test only (`?fault=1`): every first serve goes long; 2: every serve does.
var force_fault := 0
## How much the child's shots are helped in: 1 lands everything, 0 is none. It eases
## off as the matches get harder, unless the page address sets it (`?assist=`).
var assist := 0.7
var assist_auto := true
## First to this many points wins (the user asked for 5 in phase 3).
var points_to_win := 5
## The camera's angle above the ground. The plan locked 60; the user asked for a lower
## camera (Dec 4, 2026), which shows the near character's body instead of the top of a head.
var cam_tilt_deg := 45.0
var cam_fov := 48.0
## Metres the screen may cut inside the near sidelines (CameraRig.near_crop). 1.0 since
## the camera follows the player sideways (was 0.7).
var cam_crop := 1.0
## How far the camera slides with the near player: the share of their sideways offset
## it follows (`?pan=0` keeps it still). Two-player matches always keep it still.
var cam_pan := 0.4
## Test only (`?camat=x,y,z,lx,ly,lz`): a fixed camera at x,y,z looking at lx,ly,lz.
var cam_at := PackedFloat32Array()
## Characters are drawn larger than life so small children can read them: 1.7 at first,
## 1.45 in the third round ("slightly smaller"), 1.15 after the phase 3 playtest ("make the
## court bigger, characters are too big for the court"). The court fills the phone's width
## already, so a bigger court means smaller players on it; distances in play are court
## metres and do not change with this.
var char_scale := 1.15
var court_variant := "stylised"
## Which court is played on: "stadium" or "beach" (match/court_view.gd).
var court := "stadium"
var debug := false
var seed_value := 0
var build_stamp := "dev"
## Who plays: the near player and the far (CPU) player.
var p1 := "mina"
var p2 := "penny"
## False: a new opponent is drawn for every match. True when the page address names one.
var p2_fixed := false
## Pass-and-play: two children on one phone (not saved).
var two_player := false
## Character viewer (see match/viewer.gd): ids to show, clip, time in the clip, camera.
var viewer := ""
var view_clip := "idle"
var view_t := -1.0
var view_yaw := 0.0
var view_pitch := 18.0
var view_dist := 9.0
## How open the eyes are in the viewer (1 open, 0 shut); below 0 they blink as in play.
var view_eyes := -1.0


func _ready() -> void:
	seed_value = int(Time.get_unix_time_from_system())
	_load()
	set_level(base_level)
	if not OS.has_feature("web"):
		return
	var stamp: Variant = JavaScriptBridge.eval("window.BUILD_STAMP || 'dev'", true)
	if stamp is String:
		build_stamp = stamp
	var q: Variant = JavaScriptBridge.eval("window.location.search", true)
	if not (q is String) or (q as String).length() < 2:
		return
	for pair in (q as String).substr(1).split("&", false):
		var kv := pair.split("=")
		if kv.size() != 2:
			continue
		match kv[0]:
			"diff":
				base_level = clampf(float(kv[1]), 0.0, float(DIFFICULTY.size() - 1))
				set_level(base_level)
			"move":
				if MOVE_MODES.has(kv[1]):
					move_mode = kv[1]
					seen_options = true
					# The browser checks skip the practice rally unless they ask for it.
					if not (q as String).contains("practice=1"):
						practiced = true
					_can_save = false
			"practice":
				practiced = kv[1] != "1"
			"rung":
				rung = clampi(int(kv[1]), 0, 8)
				_can_save = false
			"laps":
				laps = clampi(int(kv[1]), 0, 9)
				_can_save = false
			"fumble":
				force_fumble = kv[1] == "1"
			"fault":
				force_fault = int(kv[1])
			"assist":
				assist = clampf(float(kv[1]), 0.0, 1.0)
				assist_auto = false
			"unlock":
				# Test only: everything unlocked.
				unlocked = CHARACTERS.keys()
				courts_unlocked = CourtView.COURTS.keys()
				_can_save = false
			"points":
				points_to_win = clampi(int(kv[1]), 1, 9)
			"cam":
				cam_tilt_deg = clampf(float(kv[1]), 35.0, 89.0)
			"camat":
				var nums := PackedFloat32Array()
				for t: String in (kv[1] as String).split(","):
					nums.append(float(t))
				if nums.size() == 6:
					cam_at = nums
			"crop":
				cam_crop = float(kv[1])
			"pan":
				cam_pan = clampf(float(kv[1]), 0.0, 1.0)
			"fov":
				cam_fov = clampf(float(kv[1]), 20.0, 80.0)
			"cscale":
				char_scale = clampf(float(kv[1]), 0.5, 3.0)
			"court":
				if kv[1] == "real":
					court_variant = kv[1]
				elif CourtView.COURTS.has(kv[1]):
					court = kv[1]
					_can_save = false
			"debug":
				debug = kv[1] == "1"
			"two":
				two_player = kv[1] == "1"
			"music":
				music = kv[1] == "1"
			"lag":
				input_lag = clampf(float(kv[1]) / 1000.0, 0.0, 0.3)
			"runoff":
				runoff = kv[1]
			"seed":
				seed_value = int(kv[1])
			"speed":
				Engine.time_scale = clampf(float(kv[1]), 0.05, 4.0)
			"p1":
				if CHARACTERS.has(kv[1]):
					p1 = kv[1]
			"p2":
				if CHARACTERS.has(kv[1]):
					p2 = kv[1]
					p2_fixed = true
			"viewer":
				viewer = kv[1]
			"clip":
				view_clip = kv[1]
			"t":
				view_t = float(kv[1])
			"yaw":
				view_yaw = float(kv[1])
			"pitch":
				view_pitch = float(kv[1])
			"dist":
				view_dist = float(kv[1])
			"eyes":
				view_eyes = float(kv[1])


func diff() -> Dictionary:
	return _diff


## Blends the two difficulty rows either side of `l`.
func set_level(l: float) -> void:
	level = clampf(l, 0.0, float(DIFFICULTY.size() - 1))
	var a: Dictionary = DIFFICULTY[int(floorf(level))]
	var b: Dictionary = DIFFICULTY[int(ceilf(level))]
	var k := level - floorf(level)
	_diff = {}
	for key: String in a:
		if a[key] is String:
			_diff[key] = "L%.1f" % level
		else:
			_diff[key] = lerpf(float(a[key]), float(b[key]), k)
	if assist_auto:
		# 0.76 on Easy, 0.5 on Hard (shots are no longer pulled into the court), 0.37 on Super.
		assist = clampf(0.76 - 0.13 * level, 0.3, 0.8)


## The nine opponents for the current character.
func ladder() -> Array:
	return LADDER.filter(func(k: String) -> bool: return k != p1)


func next_opponent() -> String:
	var l := ladder()
	return l[clampi(rung, 0, l.size() - 1)]


func match_level() -> float:
	return clampf(base_level + laps * LAP_STEP + rung * LADDER_STEP - mini(losses, 3) * LOSS_EASE,
		0.0, float(DIFFICULTY.size() - 1))


## Books a finished match. Returns {champion: the win finished the ladder,
## new: characters and courts unlocked by it}.
func record_result(won: bool, earned: int) -> Dictionary:
	stars += earned
	var champion := false
	var fresh: Array = []
	if won:
		if not unlocked.has(p2):
			unlocked.append(p2)
			fresh.append(p2)
		losses = 0
		rung += 1
		if rung >= ladder().size():
			rung = 0
			laps += 1
			champion = true
	else:
		losses += 1
	fresh.append_array(_unlock_by_stars())
	save()
	return {"champion": champion, "new": fresh}


func _unlock_by_stars() -> Array:
	var fresh: Array = []
	for id: String in UNLOCK_STARS:
		if stars >= int(UNLOCK_STARS[id]) and not unlocked.has(id):
			unlocked.append(id)
			fresh.append(id)
	for id: String in COURT_STARS:
		if stars >= int(COURT_STARS[id]) and not courts_unlocked.has(id):
			courts_unlocked.append(id)
			fresh.append(id)
	return fresh


func is_unlocked(id: String) -> bool:
	return unlocked.has(id) if CHARACTERS.has(id) else courts_unlocked.has(id)


## Stars needed for a character or a court that is still locked (0 when unlocked).
func stars_needed(id: String) -> int:
	if is_unlocked(id):
		return 0
	return int(UNLOCK_STARS.get(id, COURT_STARS.get(id, 0)))


## Switches the near player's character, keeping each character's ladder apart.
func pick(id: String) -> void:
	progress[p1] = {"rung": rung, "laps": laps, "losses": losses}
	p1 = id
	var pr: Dictionary = progress.get(id, {})
	rung = clampi(int(pr.get("rung", 0)), 0, 8)
	laps = maxi(0, int(pr.get("laps", 0)))
	losses = maxi(0, int(pr.get("losses", 0)))
	save()


func reset_ladder() -> void:
	rung = 0
	laps = 0
	losses = 0
	save()


func apply_sound() -> void:
	AudioServer.set_bus_mute(0, not sound)


func save() -> void:
	if not _can_save:
		return
	progress[p1] = {"rung": rung, "laps": laps, "losses": losses}
	var text := JSON.stringify({"rung": rung, "laps": laps, "losses": losses, "stars": stars,
		"move": move_mode, "stick_left": stick_left, "sound": sound, "music": music, "seen": seen_options, "practiced": practiced, "super_taps": super_taps, "p1": p1,
		"progress": progress, "unlocked": unlocked, "courts": courts_unlocked, "court": court})
	if OS.has_feature("web"):
		JavaScriptBridge.eval("try{localStorage.setItem('%s',%s)}catch(e){}" % [SAVE_KEY, JSON.stringify(text)], true)
	else:
		var f := FileAccess.open("user://save.json", FileAccess.WRITE)
		if f != null:
			f.store_string(text)


func _load() -> void:
	var text := ""
	if OS.has_feature("web"):
		var r: Variant = JavaScriptBridge.eval("(function(){try{return localStorage.getItem('%s')||''}catch(e){return ''}})()" % SAVE_KEY, true)
		if r is String:
			text = r
	elif FileAccess.file_exists("user://save.json"):
		text = FileAccess.get_file_as_string("user://save.json")
	var d: Variant = JSON.parse_string(text) if text != "" else null
	if not (d is Dictionary):
		return
	rung = clampi(int(d.get("rung", 0)), 0, 8)
	laps = maxi(0, int(d.get("laps", 0)))
	losses = maxi(0, int(d.get("losses", 0)))
	stars = maxi(0, int(d.get("stars", 0)))
	# The way of moving is no longer a choice in the menus (phase 3: one way to play);
	# a saved choice from before is ignored, and only `?move=` changes it.
	stick_left = bool(d.get("stick_left", true))
	sound = bool(d.get("sound", true))
	music = bool(d.get("music", true))
	seen_options = bool(d.get("seen", false))
	# Players from before the practice rally existed have already played.
	practiced = bool(d.get("practiced", seen_options))
	super_taps = maxi(0, int(d.get("super_taps", 0)))
	if CHARACTERS.has(d.get("p1", "")):
		p1 = d.p1
	if d.get("progress") is Dictionary:
		progress = d.progress
	for id: Variant in d.get("unlocked", []):
		if CHARACTERS.has(id) and not unlocked.has(id):
			unlocked.append(id)
	for id: Variant in d.get("courts", []):
		if CourtView.COURTS.has(id) and not courts_unlocked.has(id):
			courts_unlocked.append(id)
	# Stars earned before unlocks existed count too.
	_unlock_by_stars()
	if not unlocked.has(p1):
		unlocked.append(p1)
	if courts_unlocked.has(d.get("court", "")):
		court = d.court
	apply_sound()


func make_court() -> CourtSpec:
	return CourtSpec.real70() if court_variant == "real" else CourtSpec.stylised()


static func run_speed(stats: Dictionary) -> float:
	return lerpf(4.5, 7.5, (float(stats.get("speed", 3)) - 1.0) / 4.0)
