extends Node
## Sound effects, the crowd and the music. Autoload: Sfx.
##
## The effects are files made by tools/make_sfx.py (built from tones, noise and filters;
## no recordings) in res://audio/sfx/. A name with variants is stored as name_1, name_2 ...
## and each play picks one at random with a small random change of pitch, so a rally never
## sounds like a machine. Long crowd and fanfare sounds have voices of their own, so quick
## knocks never cut them off. The crowd's murmur loops under a match and follows `crowd()`.
##
## The music is the user's two songs (res://audio/music/), played one after the other as a
## soundtrack. It does not restart when the screen changes: it only gets quieter in a match.

const VOICES := 12
const LONG_VOICES := 4
const DIR := "res://audio/sfx/"
## name: [variants (0: one file without a number), volume dB, random pitch +/-, long]
const SOUNDS := {
	# Rackets and the ball.
	"hit": [3, 0.0, 0.04, false],
	"hit_perfect": [0, 0.0, 0.0, false],
	"hit_far": [2, -4.0, 0.04, false],
	"slam": [0, 0.0, 0.03, false],
	"super_hit": [0, 0.0, 0.0, false],
	"bounce": [2, -2.0, 0.06, false],
	"bounce_sand": [2, -2.0, 0.08, false],
	"net": [0, -1.0, 0.05, false],
	"toss": [0, -6.0, 0.05, false],
	# Bodies and air.
	"swing": [2, -6.0, 0.08, false],
	"dash": [0, -5.0, 0.08, false],
	"squeak": [3, -8.0, 0.08, false],
	"step_sand": [2, -6.0, 0.1, false],
	# Calls, points, the end of a match.
	"fault": [0, -5.0, 0.0, false],
	"point_win": [0, -8.0, 0.0, false],
	"point_lose": [0, -9.0, 0.0, false],
	"drumroll": [0, 2.0, 0.0, true],
	"fanfare": [0, -4.0, 0.0, true],
	"lose_sting": [0, -6.0, 0.0, true],
	# The crowd.
	"cheer_big": [0, -6.0, 0.03, true],
	"cheer_small": [0, -9.0, 0.04, true],
	"ooh": [0, -8.0, 0.04, true],
	"aww": [0, -12.0, 0.04, true],
	"applause": [0, -7.0, 0.0, true],
	# Screens and menus.
	"ui_tick": [0, -4.0, 0.0, false],
	"ui_tap": [0, -4.0, 0.05, false],
	"ui_pop": [0, -4.0, 0.0, false],
	"start": [0, -5.0, 0.0, false],
	"locked": [0, -4.0, 0.0, false],
	"sparkle": [0, -8.0, 0.0, false],
	"star_1": [0, -12.0, 0.0, false],
	"star_2": [0, -12.0, 0.0, false],
	"star_3": [0, -12.0, 0.0, false],
	"rank_up": [0, -6.0, 0.0, false],
	"climb": [0, -7.0, 0.0, false],
	"card_whoosh": [0, -5.0, 0.0, false],
	"card_slam": [0, -5.0, 0.0, false],
	# The super shot.
	"super_ready": [0, -5.0, 0.0, false],
	"super_rise": [0, -5.0, 0.0, false],
}
## The soundtrack, in the order it plays (the first song of a visit is picked at random).
const SONGS := ["res://audio/music/song_1.ogg", "res://audio/music/song_2.ogg"]
## Music volume on the title screen and, under the effects, in a match.
const MUSIC_DB := {"title": -9.0, "match": -13.0}
## The crowd's murmur at full level (crowd(0)); quieter levels are below this.
const CROWD_DB := -8.0

## The last sounds played, newest last (for the debug hook and the browser checks).
var recent: Array[String] = []

var _streams := {}
var _players: Array[AudioStreamPlayer] = []
var _long: Array[AudioStreamPlayer] = []
var _next := 0
var _next_long := 0
var _music: AudioStreamPlayer
var _music_id := ""
var _song := 0
var _music_want := -80.0
var _crowd: AudioStreamPlayer
var _crowd_want := -80.0
var _rng := RandomNumberGenerator.new()


func _ready() -> void:
	# Menu sounds play while the game is paused.
	process_mode = Node.PROCESS_MODE_ALWAYS
	_rng.randomize()
	_music = AudioStreamPlayer.new()
	_music.volume_db = -80.0
	_music.finished.connect(_next_song)
	add_child(_music)
	_song = _rng.randi() % SONGS.size()
	for i in VOICES + LONG_VOICES:
		var p := AudioStreamPlayer.new()
		add_child(p)
		(_players if i < VOICES else _long).append(p)
	for name: String in SOUNDS:
		var n := int(SOUNDS[name][0])
		var list: Array[AudioStream] = []
		for k in maxi(n, 1):
			var s := _load(name if n == 0 else "%s_%d" % [name, k + 1])
			if s != null:
				list.append(s)
		if not list.is_empty():
			_streams[name] = list
	_crowd = AudioStreamPlayer.new()
	_crowd.volume_db = -80.0
	add_child(_crowd)
	var loop := _load("crowd_loop")
	if loop is AudioStreamOggVorbis:
		(loop as AudioStreamOggVorbis).loop = true
	_crowd.stream = loop


func _load(file: String) -> AudioStream:
	for ext: String in ["wav", "ogg"]:
		var path := DIR + file + "." + ext
		if ResourceLoader.exists(path):
			return load(path)
	push_warning("missing sound " + file)
	return null


func play(name: String, volume_db := 0.0, pitch := 1.0) -> void:
	if not _streams.has(name):
		return
	var info: Array = SOUNDS[name]
	var list: Array = _streams[name]
	var p: AudioStreamPlayer
	if bool(info[3]):
		p = _long[_next_long]
		_next_long = (_next_long + 1) % LONG_VOICES
	else:
		p = _players[_next]
		_next = (_next + 1) % VOICES
	p.stream = list[_rng.randi() % list.size()]
	p.volume_db = float(info[1]) + volume_db
	var j := float(info[2])
	p.pitch_scale = pitch * (1.0 + _rng.randf_range(-j, j))
	p.play()
	recent.append(name)
	if recent.size() > 24:
		recent.pop_front()


## The crowd's murmur: 0 is full (a long rally), lower is quieter, -80 is off. It glides
## there rather than jumping.
func crowd(level_db: float) -> void:
	_crowd_want = level_db
	if level_db > -60.0 and not _crowd.playing and _crowd.stream != null:
		_crowd.volume_db = -60.0
		_crowd.play()


func _process(dt: float) -> void:
	if _music.playing:
		_music.volume_db = move_toward(_music.volume_db, _music_want, dt * 12.0)
		if _music_want <= -60.0 and _music.volume_db <= -59.0:
			_music.stop()
	if not _crowd.playing:
		return
	var want := CROWD_DB + _crowd_want if _crowd_want > -60.0 else -80.0
	_crowd.volume_db = move_toward(_crowd.volume_db, want, dt * (14.0 if want > _crowd.volume_db else 24.0))
	if _crowd_want <= -60.0 and _crowd.volume_db <= -59.0:
		_crowd.stop()


## The crowd's murmur as heard now, in dB (-80 when it is off).
func crowd_db() -> float:
	return _crowd.volume_db if _crowd.playing else -80.0


## Background music: "title", "match", or "" for none. Off when Game.music is off.
## The soundtrack keeps playing from one screen to the next; this only sets how loud it
## is (it glides there in _process) and starts or stops it.
func music(id: String) -> void:
	if not Game.music:
		id = ""
	_music_id = id
	_music_want = float(MUSIC_DB.get(id, -80.0))
	if id == "" or _music.playing:
		return
	_play_song(_music_want)


## Turns the music on or off without changing which screen it is for.
func refresh_music(wanted: String) -> void:
	music(wanted)


## The song playing and its volume, for the debug hook ("" when there is none).
func music_state() -> String:
	if not _music.playing:
		return ""
	return "%s %.1f" % [SONGS[_song].get_file().get_basename(), _music.volume_db]


func _play_song(volume_db: float) -> void:
	var st: AudioStream = load(SONGS[_song])
	if st == null:
		return
	_music.stream = st
	_music.volume_db = volume_db
	_music.play()


## When a song ends the next one starts, unless the music was being faded out.
func _next_song() -> void:
	_song = (_song + 1) % SONGS.size()
	if _music_want > -60.0:
		_play_song(_music_want)
