class_name BallSim
extends RefCounted
## Kinematic tennis ball: gravity, drag, Magnus force, court bounce and a net test.
## No nodes and no physics engine, so it runs the same in tests, the solver and the game.

const GRAVITY := 12.0
const RADIUS := 0.09
const DRAG := 0.012
const MAGNUS := 0.004
const RESTITUTION := 0.75
const SPIN_KICK := 0.03
const DT := 1.0 / 120.0

enum { EV_NONE, EV_BOUNCE, EV_NET }

var court: CourtSpec
var friction := 0.8
var pos := Vector3.ZERO
var vel := Vector3.ZERO
var spin := Vector3.ZERO
var bounces := 0
var net_hit := false
var time := 0.0
## Ball height when it last crossed the net plane, -1 if it has not.
var net_cross_y := -1.0
## Exact time of the last bounce (inside the step), for the solver.
var contact_time := 0.0


func _init(c: CourtSpec) -> void:
	court = c


func launch(p: Vector3, v: Vector3, w: Vector3) -> void:
	pos = p
	vel = v
	spin = w
	bounces = 0
	net_hit = false
	time = 0.0
	net_cross_y = -1.0


func clone() -> BallSim:
	var s := BallSim.new(court)
	s.friction = friction
	s.pos = pos
	s.vel = vel
	s.spin = spin
	s.bounces = bounces
	s.net_hit = net_hit
	s.time = time
	s.net_cross_y = net_cross_y
	s.contact_time = contact_time
	return s


## Advances one fixed step (semi-implicit Euler) and returns the event that happened.
func step() -> int:
	var prev := pos
	var acc := Vector3(0.0, -GRAVITY, 0.0) - DRAG * vel.length() * vel + MAGNUS * spin.cross(vel)
	vel += acc * DT
	pos += vel * DT
	time += DT
	var ev := EV_NONE

	if not net_hit and prev.z != pos.z and (prev.z > 0.0) != (pos.z > 0.0):
		var k := prev.z / (prev.z - pos.z)
		var y := lerpf(prev.y, pos.y, k)
		var x := lerpf(prev.x, pos.x, k)
		net_cross_y = y
		if y < court.net_h + RADIUS * 0.5 and absf(x) < court.half_w + 0.5:
			var back := 1.0 if prev.z > 0.0 else -1.0
			pos = Vector3(x, y, back * (RADIUS + 0.02))
			vel = Vector3(vel.x * 0.15, minf(vel.y, 0.0) * 0.3, -vel.z * 0.06)
			spin = Vector3.ZERO
			net_hit = true
			ev = EV_NET

	if pos.y < RADIUS and vel.y < 0.0:
		# Put the ball at the exact contact point, so landing spots are not quantised by the step.
		var back_k := 0.0
		if prev.y > pos.y and prev.y >= RADIUS:
			back_k = (RADIUS - pos.y) / (prev.y - pos.y)
			pos = pos.lerp(prev, back_k)
		contact_time = time - back_k * DT
		pos.y = RADIUS
		var h := Vector3(vel.x, 0.0, vel.z)
		var top := 0.0
		if h.length_squared() > 0.0001:
			top = spin.dot(Vector3.UP.cross(h.normalized()))
			h = h * friction + h.normalized() * top * SPIN_KICK
		vel = Vector3(h.x, -vel.y * RESTITUTION * clampf(1.0 + top * 0.002, 0.8, 1.12), h.z)
		spin *= 0.5
		bounces += 1
		if ev == EV_NONE:
			ev = EV_BOUNCE
	return ev
