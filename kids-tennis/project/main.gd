extends Node3D
## Entry point: the match, or the character viewer when the URL asks for it.

func _ready() -> void:
	if Game.viewer != "":
		add_child(Viewer.new())
	else:
		add_child(preload("res://match/match.gd").new())
