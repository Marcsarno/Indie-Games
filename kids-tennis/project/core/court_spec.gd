class_name CourtSpec
extends RefCounted
## Court size in metres. Side 0 (the near player) owns z > 0, side 1 owns z < 0.

var half_len := 7.0
var half_w := 3.5
var net_h := 0.8


static func stylised() -> CourtSpec:
	return CourtSpec.new()


## Real proportions at about 70% scale, kept so the spike can compare both.
static func real70() -> CourtSpec:
	var c := CourtSpec.new()
	c.half_len = 8.3
	c.half_w = 2.9
	c.net_h = 0.75
	return c


static func side_sign(side: int) -> float:
	return 1.0 if side == 0 else -1.0


## True if a bounce at p is inside the half owned by `side`. Lines count as in.
func is_in(p: Vector3, side: int) -> bool:
	var s := side_sign(side)
	return absf(p.x) <= half_w + 0.06 and p.z * s >= 0.0 and absf(p.z) <= half_len + 0.06


## The service box a serve from `server` must land in: diagonally across, on the
## receiver's side, between the net and the service line. `from_right` is the server's
## own right (true on even point totals). Returned as (x0, z0, x1, z1).
func serve_box(server: int, from_right: bool) -> Vector4:
	var s := side_sign(server)
	# The server's right is +x for the near player and -x for the far one.
	var stand_x := s * (1.0 if from_right else -1.0)
	var bx := -stand_x * half_w
	var bz := -s * half_len * 0.5
	return Vector4(minf(0.0, bx), minf(0.0, bz), maxf(0.0, bx), maxf(0.0, bz))


## Where the server stands for a serve from that half (x sign only matters).
func serve_x(server: int, from_right: bool) -> float:
	return side_sign(server) * (1.0 if from_right else -1.0) * 0.9


static func in_box(p: Vector3, box: Vector4) -> bool:
	const LINE := 0.06
	return p.x >= box.x - LINE and p.x <= box.z + LINE and p.z >= box.y - LINE and p.z <= box.w + LINE
