extends Node
## Settings, tuning tables and the current selection. Autoload: Game.

const DIFFICULTY := [
	{"name": "Easy", "react": 0.35, "speed": 0.80, "aim_err": 1.3, "hard": 0.10, "perfect": 0.10, "pace": 1.22, "fumble": 0.22,
		"early": 0.60, "late": 0.30, "qscale": 1.4},
	{"name": "Medium", "react": 0.20, "speed": 0.95, "aim_err": 0.8, "hard": 0.30, "perfect": 0.25, "pace": 1.08, "fumble": 0.10,
		"early": 0.45, "late": 0.22, "qscale": 1.15},
	{"name": "Hard", "react": 0.10, "speed": 1.05, "aim_err": 0.4, "hard": 0.55, "perfect": 0.45, "pace": 1.0, "fumble": 0.03,
		"early": 0.35, "late": 0.18, "qscale": 1.0},
]

## In picker order. Four stats from 1 to 5, twelve points each (docs/PHASE1.md).
const CHARACTERS := {
	"mina": {"name": "Mina", "short": "Mina", "speed": 3, "power": 2, "control": 4, "spin": 3},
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

## A swipe counts from `early` seconds before the ideal moment to `late` seconds after
## (per difficulty row). An early swipe is held until the ball is this close in time
## to the spot the swing clip reaches, so the racket visibly meets the ball.
const CONTACT_LEAD := 0.03
## How far from the ideal standing spot a player can be and still reach the ball, plus 0.4.
const REACH_HUMAN := 1.7
const REACH_CPU := 1.3

## Opponents in ladder order, gentlest first. The player's own character is left out,
## so a ladder is nine matches. Each one is LADDER_STEP of a difficulty row harder.
const LADDER := ["penny", "kiki", "mina", "barnaby", "wobble", "pogo", "gus", "luna", "zip", "dash"]
const LADDER_STEP := 0.2
## Each lost match in a row makes the next try this much easier (at most three steps).
const LOSS_EASE := 0.1
## A finished ladder starts again this much harder.
const LAP_STEP := 0.3
const MOVE_MODES := ["auto", "tap", "stick"]
const SAVE_KEY := "kids-tennis-v1"

## 0 = Easy, 1 = Medium, 2 = Hard; anything between blends two rows. `base_level` is
## where the ladder starts (`?diff=`), `level` is the match being played.
var base_level := 0.0
var level := 0.0
var _diff := {}
## Saved progress and settings.
var rung := 0
var laps := 0
var losses := 0
var stars := 0
## How the near player moves: "auto" runs by itself, "tap" runs to a tapped spot,
## "stick" follows an on-screen joystick.
var move_mode := "auto"
var stick_left := true
var sound := true
## False until the player has seen the controls menu once.
var seen_options := false
var _can_save := true
## Debug: the CPU misses every ball it reaches (`?fumble=1`), to look at the miss.
var force_fumble := false
## Test only (`?fault=1`): every first serve goes long; 2: every serve does.
var force_fault := 0
var assist := 0.7
var points_to_win := 3
var cam_tilt_deg := 60.0
var cam_fov := 48.0
## Characters are drawn larger than life so small children can read them.
var char_scale := 1.7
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
## Character viewer (see match/viewer.gd): ids to show, clip, time in the clip, camera.
var viewer := ""
var view_clip := "idle"
var view_t := -1.0
var view_yaw := 0.0
var view_pitch := 18.0
var view_dist := 9.0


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
				base_level = clampf(float(kv[1]), 0.0, 2.0)
				set_level(base_level)
			"move":
				if MOVE_MODES.has(kv[1]):
					move_mode = kv[1]
					seen_options = true
					_can_save = false
			"rung":
				rung = clampi(int(kv[1]), 0, 8)
				_can_save = false
			"fumble":
				force_fumble = kv[1] == "1"
			"fault":
				force_fault = int(kv[1])
			"assist":
				assist = clampf(float(kv[1]), 0.0, 1.0)
			"points":
				points_to_win = clampi(int(kv[1]), 1, 9)
			"cam":
				cam_tilt_deg = clampf(float(kv[1]), 35.0, 89.0)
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


## The nine opponents for the current character.
func ladder() -> Array:
	return LADDER.filter(func(k: String) -> bool: return k != p1)


func next_opponent() -> String:
	var l := ladder()
	return l[clampi(rung, 0, l.size() - 1)]


func match_level() -> float:
	return clampf(base_level + laps * LAP_STEP + rung * LADDER_STEP - mini(losses, 3) * LOSS_EASE, 0.0, 2.0)


## Books a finished match. Returns true when that win finished the ladder.
func record_result(won: bool, earned: int) -> bool:
	stars += earned
	var champion := false
	if won:
		losses = 0
		rung += 1
		if rung >= ladder().size():
			rung = 0
			laps += 1
			champion = true
	else:
		losses += 1
	save()
	return champion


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
	var text := JSON.stringify({"rung": rung, "laps": laps, "losses": losses, "stars": stars,
		"move": move_mode, "stick_left": stick_left, "sound": sound, "seen": seen_options, "p1": p1})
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
	if MOVE_MODES.has(d.get("move", "")):
		move_mode = d.move
	stick_left = bool(d.get("stick_left", true))
	sound = bool(d.get("sound", true))
	seen_options = bool(d.get("seen", false))
	if CHARACTERS.has(d.get("p1", "")):
		p1 = d.p1
	apply_sound()


func make_court() -> CourtSpec:
	return CourtSpec.real70() if court_variant == "real" else CourtSpec.stylised()


static func run_speed(stats: Dictionary) -> float:
	return lerpf(4.5, 7.5, (float(stats.get("speed", 3)) - 1.0) / 4.0)
