extends Node
## Sound effects made in code (no audio files yet), with a cap on voices. Autoload: Sfx.

const RATE := 22050
const VOICES := 8

var _streams := {}
var _players: Array[AudioStreamPlayer] = []
var _next := 0
var _music: AudioStreamPlayer
var _music_id := ""


func _ready() -> void:
	# Menu sounds play while the game is paused.
	process_mode = Node.PROCESS_MODE_ALWAYS
	_music = AudioStreamPlayer.new()
	_music.volume_db = -9.0
	add_child(_music)
	for i in VOICES:
		var p := AudioStreamPlayer.new()
		add_child(p)
		_players.append(p)
	_streams["hit"] = _tone([[420.0, 0.05]], 0.9, 0.5)
	_streams["hit_perfect"] = _tone([[560.0, 0.05], [840.0, 0.07]], 0.9, 0.3)
	_streams["bounce"] = _tone([[150.0, 0.07]], 0.8, 0.2)
	_streams["net"] = _tone([[110.0, 0.12]], 0.6, 0.6)
	_streams["toss"] = _tone([[300.0, 0.05], [380.0, 0.05]], 0.4, 0.0)
	_streams["win"] = _tone([[523.0, 0.1], [659.0, 0.1], [784.0, 0.1], [1047.0, 0.22]], 0.6, 0.0)
	_streams["lose"] = _tone([[392.0, 0.14], [330.0, 0.14], [262.0, 0.26]], 0.5, 0.0)
	_streams["start"] = _tone([[392.0, 0.08], [523.0, 0.08], [784.0, 0.16]], 0.6, 0.0)
	_streams["charge"] = _tone([[660.0, 0.06], [880.0, 0.06], [1320.0, 0.12]], 0.5, 0.0)
	_streams["whoosh"] = _tone([[90.0, 0.13]], 0.35, 0.95)
	_streams["tick"] = _tone([[700.0, 0.04]], 0.4, 0.0)
	_streams["out"] = _tone([[240.0, 0.1], [200.0, 0.16]], 0.5, 0.0)
	# The super shot: the meter filling, the rising whoosh of the slow motion, the hit.
	_streams["super_ready"] = _tone([[784.0, 0.06], [988.0, 0.06], [1175.0, 0.06], [1568.0, 0.16]], 0.55, 0.0)
	_streams["super_rise"] = _sweep(140.0, 900.0, 1.0, 0.55, 0.45)
	_streams["super_hit"] = _tone([[70.0, 0.05], [523.0, 0.06], [784.0, 0.08], [1047.0, 0.3]], 1.0, 0.35)


## Background music: "title", "match", or "" for none. Off when Game.music is off.
## The loops are made by tools/make_music.py.
func music(id: String) -> void:
	if not Game.music:
		id = ""
	if id == _music_id:
		return
	_music_id = id
	_music.stop()
	if id == "":
		return
	var st: AudioStream = load("res://audio/music_%s.ogg" % id)
	if st is AudioStreamOggVorbis:
		(st as AudioStreamOggVorbis).loop = true
	_music.stream = st
	_music.play()


## Turns the music on or off without changing which tune is wanted.
func refresh_music(wanted: String) -> void:
	_music_id = "-"
	music(wanted)


func play(name: String, volume_db := 0.0) -> void:
	if not _streams.has(name):
		return
	var p := _players[_next]
	_next = (_next + 1) % VOICES
	p.stream = _streams[name]
	p.volume_db = volume_db
	p.play()


## A glide from `f0` to `f1` Hz over `secs`, getting louder, with some noise in it.
func _sweep(f0: float, f1: float, secs: float, gain: float, noise: float) -> AudioStreamWAV:
	var data := PackedByteArray()
	var rng := RandomNumberGenerator.new()
	rng.seed = 9
	var count := int(secs * RATE)
	var phase := 0.0
	for i in count:
		var k := float(i) / count
		phase += TAU * lerpf(f0, f1, k * k) / RATE
		var env := minf(1.0, k * 3.0) * minf(1.0, (1.0 - k) * 12.0) * (0.4 + 0.6 * k)
		var s := sin(phase) * (1.0 - noise) + rng.randf_range(-1.0, 1.0) * noise
		var v := int(clampf(s * env * gain, -1.0, 1.0) * 32000.0)
		data.append(v & 0xFF)
		data.append((v >> 8) & 0xFF)
	var w := AudioStreamWAV.new()
	w.format = AudioStreamWAV.FORMAT_16_BITS
	w.mix_rate = RATE
	w.stereo = false
	w.data = data
	return w


## Builds a short 16-bit mono clip from a list of [frequency, seconds] notes.
func _tone(notes: Array, gain: float, noise: float) -> AudioStreamWAV:
	var data := PackedByteArray()
	var rng := RandomNumberGenerator.new()
	rng.seed = 7
	for n in notes:
		var freq: float = n[0]
		var count := int(float(n[1]) * RATE)
		for i in count:
			var t := float(i) / RATE
			var env := minf(1.0, float(i) / 60.0) * pow(1.0 - float(i) / count, 1.6)
			var s := sin(TAU * freq * t) * (1.0 - noise) + rng.randf_range(-1.0, 1.0) * noise
			var v := int(clampf(s * env * gain, -1.0, 1.0) * 32000.0)
			data.append(v & 0xFF)
			data.append((v >> 8) & 0xFF)
	var w := AudioStreamWAV.new()
	w.format = AudioStreamWAV.FORMAT_16_BITS
	w.mix_rate = RATE
	w.stereo = false
	w.data = data
	return w
