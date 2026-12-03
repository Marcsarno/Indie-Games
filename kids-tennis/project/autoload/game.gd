extends Node
## Settings, tuning tables and the current selection. Autoload: Game.

const DIFFICULTY := [
	{"name": "Easy", "react": 0.35, "speed": 0.80, "aim_err": 1.3, "hard": 0.10, "perfect": 0.10, "pace": 1.22, "fumble": 0.22},
	{"name": "Medium", "react": 0.20, "speed": 0.95, "aim_err": 0.8, "hard": 0.30, "perfect": 0.25, "pace": 1.08, "fumble": 0.10},
	{"name": "Hard", "react": 0.10, "speed": 1.05, "aim_err": 0.4, "hard": 0.55, "perfect": 0.45, "pace": 1.0, "fumble": 0.03},
]

const CHARACTERS := {
	"mina": {"name": "Mina", "speed": 3, "power": 2, "control": 4, "spin": 3},
	"penny": {"name": "Penny Puffin", "speed": 3, "power": 3, "control": 3, "spin": 3},
}

## Hit timing for the human player, in seconds around the ideal moment.
const HIT_EARLY := 0.30
const HIT_LATE := 0.20
## A swipe made a little too early is remembered this long.
const SWIPE_BUFFER := 0.25
const REACH_HUMAN := 1.7
const REACH_CPU := 1.3

var difficulty := 0
var assist := 0.7
var points_to_win := 3
var cam_tilt_deg := 60.0
var cam_fov := 48.0
## Characters are drawn larger than life so small children can read them.
var char_scale := 1.7
var court_variant := "stylised"
var debug := false
var seed_value := 0
var build_stamp := "dev"


func _ready() -> void:
	seed_value = int(Time.get_unix_time_from_system())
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
				difficulty = clampi(int(kv[1]), 0, 2)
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
				court_variant = kv[1]
			"debug":
				debug = kv[1] == "1"
			"seed":
				seed_value = int(kv[1])


func diff() -> Dictionary:
	return DIFFICULTY[difficulty]


func make_court() -> CourtSpec:
	return CourtSpec.real70() if court_variant == "real" else CourtSpec.stylised()


static func run_speed(stats: Dictionary) -> float:
	return lerpf(4.5, 7.5, (float(stats.get("speed", 3)) - 1.0) / 4.0)
