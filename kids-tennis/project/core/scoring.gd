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
