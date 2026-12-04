class_name Viewer
extends Node3D
## Shows characters on their own, for checking models, shading and clips.
##   ?viewer=mina,barnaby,penny&clip=forehand&t=0.3&yaw=30&pitch=18&dist=9
## `t` freezes the clip at that time; leave it out to see it play. Yaw 0 looks at the
## characters' faces, 180 is the view from behind.

func _ready() -> void:
	Look.light_scene(self)
	Look.part(self, Look.box(Vector3(60, 0.1, 60)), Color("2f6fb5"), Vector3(0, -0.05, 0))
	var ids := Game.viewer.split(",", false)
	var gap := 2.9
	for i in ids.size():
		if not ClipTable.DATA.has(ids[i]):
			continue
		var p := TennisPlayer.new()
		add_child(p)
		p.setup(1, ids[i], {})
		p.position = Vector3((i - (ids.size() - 1) * 0.5) * gap, 0, 0)
		p.target = p.position
		if Game.view_eyes >= 0.0:
			p.eyes_fixed = Game.view_eyes
			p._tick_eyes(0.0)
		var anim := p._anim
		if anim.has_animation(Game.view_clip):
			anim.play(Game.view_clip)
			if Game.view_t >= 0.0:
				p.set_process(false)
				anim.seek(Game.view_t, true)
				anim.pause()
			else:
				p.set_process(false)
				anim.get_animation(Game.view_clip).loop_mode = Animation.LOOP_LINEAR
	var cam := Camera3D.new()
	cam.fov = 30.0
	add_child(cam)
	var yaw := deg_to_rad(Game.view_yaw)
	var pitch := deg_to_rad(Game.view_pitch)
	var aim := Vector3(0, 1.45, 0)
	cam.position = aim + Vector3(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch)) * Game.view_dist
	cam.look_at(aim)
	cam.make_current()
	if OS.has_feature("web"):
		JavaScriptBridge.eval("window.TENNIS={state:'VIEWER'}", true)
