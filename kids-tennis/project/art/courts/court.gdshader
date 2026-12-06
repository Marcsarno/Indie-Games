shader_type spatial;
// The playing surface: colour, a little grain, the lines (drawn here so they stay sharp
// at any size), the run-off around it in its own colour, worn patches where players
// stand, ball marks, a sheen, sand blown in (the beach), the net's shadow and a glow on
// the box a serve must land in.
render_mode unshaded, cull_disabled;

uniform vec3 surface : source_color = vec3(0.24, 0.37, 0.66);
uniform vec3 outer : source_color = vec3(0.22, 0.34, 0.62);
uniform vec3 line_col : source_color = vec3(0.97, 0.95, 0.90);
uniform float half_w = 3.5;
uniform float half_l = 7.0;
uniform float line_w = 0.085;
/// How far the run-off reaches past the sidelines (x) and the baselines (y).
uniform vec2 apron = vec2(0.7, 0.8);
/// 0 for a hard court in a stadium, 1 for sand drifting in from the edges.
uniform float sand = 0.0;
uniform vec3 sand_col : source_color = vec3(0.93, 0.82, 0.6);
/// The box a serve must land in: x0, z0, x1, z1. Glow 0 hides it.
uniform vec4 glow_rect = vec4(0.0);
uniform float glow = 0.0;
uniform vec3 glow_col : source_color = vec3(1.0, 0.86, 0.3);
/// Light baked in Blender (make_courts.py bake_lightmap): red the sky's light (soft
/// shade at the foot of walls, posts, the net), green the sun (soft shadows). `lm_rect`
/// is the ground it covers: x0, z0, x1, z1 in metres.
uniform sampler2D light_map : hint_default_white, filter_linear_mipmap, repeat_disable;
uniform vec4 lm_rect = vec4(-12.0, -13.0, 12.0, 11.0);
/// What the sky's shade and the sun's shadow turn a colour towards (cool, as in the
/// concept art's soft shadows).
uniform vec3 ao_tint : source_color = vec3(0.50, 0.46, 0.66);
uniform vec3 sun_shade : source_color = vec3(0.70, 0.72, 0.86);

varying vec3 v_wp;

float hash(vec2 p) {
	return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
	vec2 i = floor(p);
	vec2 f = fract(p);
	vec2 u = f * f * (3.0 - 2.0 * f);
	return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}

// Distance from p to the segment a-b.
float seg(vec2 p, vec2 a, vec2 b) {
	vec2 pa = p - a, ba = b - a;
	float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
	return length(pa - ba * h);
}

void vertex() {
	v_wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
}

void fragment() {
	vec2 p = v_wp.xz;
	float w = half_w, l = half_l;
	bool inside = abs(p.x) <= w && abs(p.y) <= l;
	vec3 col = inside ? surface : outer;
	// Acrylic hard-court grain and gentle large-scale variation.
	float g = noise(p * 22.0) * 0.5 + noise(p * 3.0) * 0.3 + noise(p * 0.6) * 0.2;
	col *= 0.96 + 0.08 * g;
	// The far end a little lighter, the near end a little deeper: depth.
	col *= mix(1.04, 0.95, smoothstep(-l, l, p.y));
	// Worn, lighter patches where players stand behind each baseline, broken up.
	for (int s = -1; s <= 1; s += 2) {
		vec2 q = (p - vec2(0.0, float(s) * (l + 0.45))) / vec2(1.9, 1.0);
		float wear = smoothstep(1.0, 0.2, length(q)) * (0.55 + 0.45 * noise(p * 4.0));
		col = mix(col, col * 1.16 + vec3(0.02), wear * 0.55);
	}
	// Ball marks: a few short smudges, darker, scattered over the court.
	vec2 cell = floor(p / 0.55);
	float r = hash(cell);
	if (r > 0.9 && inside) {
		vec2 o = vec2(hash(cell + 3.1), hash(cell + 7.7)) * 0.4 + 0.075;
		vec2 q = p - cell * 0.55 - o;
		float a = hash(cell + 1.3) * 3.14159;
		q = vec2(cos(a) * q.x + sin(a) * q.y, -sin(a) * q.x + cos(a) * q.y);
		float mark = smoothstep(1.0, 0.4, length(q / vec2(0.075, 0.03)));
		col *= 1.0 - 0.16 * mark;
	}
	// A broad soft sheen towards the far end, as from a low sun.
	col += vec3(0.05, 0.055, 0.06) * exp(-pow((p.y + l * 0.55) / 3.2, 2.0)) * (0.7 + 0.3 * g);
	// Serve target box.
	if (glow > 0.0) {
		vec2 c = (glow_rect.xy + glow_rect.zw) * 0.5;
		vec2 hsz = abs(glow_rect.zw - glow_rect.xy) * 0.5;
		vec2 q = abs(p - c) - hsz;
		float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
		float fill = smoothstep(0.02, -0.02, d);
		float edge = smoothstep(0.25, 0.0, abs(d + 0.06));
		col += glow_col * glow * 0.22 * fill;
		col = mix(col, glow_col, glow * 0.65 * edge * fill);
	}
	// Lines.
	float d = 1e3;
	for (int s = -1; s <= 1; s += 2) {
		float fs = float(s);
		d = min(d, seg(p, vec2(-w, fs * l), vec2(w, fs * l)));
		d = min(d, seg(p, vec2(fs * w, -l), vec2(fs * w, l)));
		d = min(d, seg(p, vec2(-w, fs * l * 0.5), vec2(w, fs * l * 0.5)));
		d = min(d, seg(p, vec2(0.0, fs * l), vec2(0.0, fs * (l - 0.28))));
	}
	d = min(d, seg(p, vec2(0.0, -l * 0.5), vec2(0.0, l * 0.5)));
	float aa = fwidth(d) * 1.2;
	float line = smoothstep(line_w * 0.5 + aa, line_w * 0.5 - aa, d);
	// A faint soft edge beside each line, as paint on a hard court has.
	float halo = smoothstep(line_w * 0.5 + 0.06, line_w * 0.5, d) * 0.06;
	col = mix(col * (1.0 + halo), line_col * (0.97 + 0.03 * g), line);
	// The edge of the coloured area meets the run-off with a soft dark seam.
	vec2 e = abs(p) - vec2(w, l) - apron;
	float edge = max(e.x, e.y);
	col *= 1.0 - 0.25 * smoothstep(-0.12, 0.0, edge);
	// The baked light, over everything painted on the ground (lines included).
	vec2 luv = (p - lm_rect.xy) / (lm_rect.zw - lm_rect.xy);
	vec2 lm = texture(light_map, luv).rg;
	col *= mix(ao_tint, vec3(1.0), lm.r);
	col *= mix(sun_shade, vec3(1.0), lm.g);
	// Sand blown in from the edges, in ragged drifts, a little onto the court itself.
	if (sand > 0.0) {
		float n = noise(p * 1.3) * 0.6 + noise(p * 5.0) * 0.4;
		float drift = smoothstep(-1.6 + 0.9 * n, 0.0, edge) + smoothstep(0.86, 0.97, noise(p * 0.9 + 4.0)) * 0.12;
		col = mix(col, sand_col * (0.92 + 0.1 * n), clamp(drift, 0.0, 1.0) * sand);
	}
	ALBEDO = col;
}
