extends SceneTree
## Headless balance numbers: how often serves fault, for the CPU at each difficulty
## level and for the child at several assist levels.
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
