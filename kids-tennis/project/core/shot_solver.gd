class_name ShotSolver
extends RefCounted
## Predictive arc solver. The same code aims the player's shots, aims the CPU's shots
## and draws the landing ring, so every shot is deterministic.


## Spin vector for a signed amount in rad/s: positive is topspin, negative is slice.
static func spin_vec(vel: Vector3, amount: float) -> Vector3:
	var h := Vector3(vel.x, 0.0, vel.z)
	if h.length_squared() < 0.000001:
		return Vector3.ZERO
	return Vector3.UP.cross(h.normalized()) * amount


## Flies a ball until its first bounce or the net.
static func fly(court: CourtSpec, from: Vector3, vel: Vector3, spin_amount: float, friction := 0.8) -> Dictionary:
	var s := BallSim.new(court)
	s.friction = friction
	s.launch(from, vel, spin_vec(vel, spin_amount))
	while s.time < 8.0:
		if s.step() != BallSim.EV_NONE:
			break
	return {"pos": s.pos, "time": s.contact_time if not s.net_hit else s.time, "net": s.net_hit, "clear": s.net_cross_y}


## A ball that will not clear: aimed low at the net, `t` seconds away (a CPU error).
static func into_net(from: Vector3, x: float, t: float) -> Dictionary:
	var p := Vector3(x, 0.4, 0.0)
	var v := (p - from) / t + Vector3(0.0, 0.5 * BallSim.GRAVITY * t, 0.0)
	return {"vel": v, "spin": Vector3.ZERO}


## Launch velocity so the first bounce is at `target` after about `flight` seconds.
## Starts from the drag-free answer, then corrects with simulate-and-adjust passes.
## If the arc would not clear the net, the flight time is raised until it does.
static func solve(court: CourtSpec, from: Vector3, target: Vector3, flight: float, spin_amount: float) -> Dictionary:
	var g := BallSim.GRAVITY
	var to := Vector3(target.x, BallSim.RADIUS, target.z)
	var crosses := (from.z > 0.0) != (to.z > 0.0)
	var t := maxf(flight, 0.25)
	var out := {}
	for attempt in 10:
		var v := (to - from) / t + Vector3(0.0, 0.5 * g * t, 0.0)
		var r := {}
		for i in 12:
			r = fly(court, from, v, spin_amount)
			if r.net:
				# Usually drag left the ball short of the net: push it forward and try again.
				v.x *= 1.05
				v.z *= 1.05
				continue
			var e: Vector3 = to - r.pos
			var te: float = t - r.time
			if Vector2(e.x, e.z).length() < 0.005 and absf(te) < 0.004:
				break
			v.x += e.x / r.time
			v.z += e.z / r.time
			v.y += 0.5 * g * te
		out = {"vel": v, "spin": spin_vec(v, spin_amount), "land": r.pos, "time": r.time, "net": r.net}
		if not r.net and (not crosses or r.clear >= court.net_h + 0.25):
			break
		t *= 1.12
	return out


## Looks ahead from a live ball. Times are on the ball's own clock (sim.time).
## `hit` is where the receiver should meet the ball: the top of the arc after the
## bounce, or the point where the ball passes `max_z` behind the baseline if sooner.
static func predict(sim: BallSim, max_z: float) -> Dictionary:
	var s := sim.clone()
	var d := {
		"net": false, "has_land": false, "land": Vector3.ZERO, "land_t": 0.0,
		"has_hit": false, "hit": Vector3.ZERO, "hit_t": 0.0, "second_t": 0.0,
	}
	var limit := s.time + 8.0
	while s.time < limit:
		var vy := s.vel.y
		var ev := s.step()
		if ev == BallSim.EV_NET:
			d.net = true
			break
		if ev == BallSim.EV_BOUNCE:
			if not d.has_land:
				d.has_land = true
				d.land = s.pos
				d.land_t = s.time
			else:
				d.second_t = s.time
				if not d.has_hit:
					d.has_hit = true
					d.hit = s.pos
					d.hit_t = s.time
				break
		elif d.has_land and not d.has_hit:
			# The top of the bounce, or the back limit. A ball that lands close to the
			# limit still gets room to come up off the ground.
			if (vy > 0.0 and s.vel.y <= 0.0) or absf(s.pos.z) >= maxf(max_z, absf(d.land.z) + 0.7):
				d.has_hit = true
				d.hit = s.pos
				d.hit_t = s.time
	return d
