class_name Scoring
extends RefCounted
## Points count 1, 2, 3. First to `target` wins, no deuce, the server switches every point.

var points: Array[int] = [0, 0]
var target := 3
var server := 0
var best_rally := 0


func _init(points_to_win := 3, first_server := 0) -> void:
	target = points_to_win
	server = first_server


func award(side: int) -> void:
	points[side] += 1
	server = 1 - server


func winner() -> int:
	for i in 2:
		if points[i] >= target:
			return i
	return -1


## The rankings after a match (hud.gd `_draw_rankings`): where everyone stands once she
## has beaten `beaten` of the `n` opponents (gentlest first). She is ranked under the
## ones she has not beaten yet and above the ones she has. Returns her rank and each
## opponent's (1 is the top).
static func ranks(n: int, beaten: int) -> Dictionary:
	var opp := []
	for i in n:
		opp.append(n + 1 - i if i < beaten else n - i)
	return {"me": n + 1 - beaten, "opp": opp}
