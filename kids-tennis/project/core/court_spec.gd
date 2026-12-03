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
