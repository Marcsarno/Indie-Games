shader_type spatial;
// The scenery around the courts (blender/make_courts.py), in the same clay look as the
// characters: vertex colour is the base colour (sRGB-encoded), its alpha baked ambient
// occlusion, UV.x 1 on glossy parts. UV.y says how a vertex moves (the glTF export
// stores 1 - v): 0 still, 1 crowd, 2 leaves and flags, 3 ground.
render_mode cull_back;

uniform vec3 sky_tint : source_color = vec3(1.0, 1.0, 1.0);
uniform vec3 ground_tint : source_color = vec3(0.78, 0.78, 0.88);
uniform vec3 shade_tint : source_color = vec3(0.52, 0.40, 0.58);
uniform float wrap = 0.45;
/// 0 calm, 1 the crowd jumps (a point was just won).
uniform float cheer = 0.0;
uniform float grain = 0.035;
/// The ground's baked light (see court.gdshader): it replaces the ground's vertex shade
/// where it reaches.
uniform sampler2D light_map : hint_default_white, filter_linear_mipmap, repeat_disable;
uniform vec4 lm_rect = vec4(-12.0, -13.0, 12.0, 11.0);
uniform float use_lm = 0.0;
uniform vec3 sun_shade : source_color = vec3(0.70, 0.72, 0.86);

varying float v_ao;
varying float v_gloss;
varying float v_kind;
varying vec3 v_wn;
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

void vertex() {
	v_ao = COLOR.a;
	v_gloss = UV.x;
	v_kind = floor(1.0 - UV.y + 0.5);
	vec3 wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
	if (v_kind > 0.5 && v_kind < 1.5) {
		// Fans: each about half a metre of stand has its own rhythm.
		float id = hash(floor(wp.xz * vec2(1.6, 1.0)));
		float idle = 0.02 * sin(TIME * (1.5 + id) + id * 6.28);
		float jump = cheer * 0.22 * max(0.0, sin(TIME * (9.0 + id * 4.0) + id * 6.28));
		VERTEX.y += idle + jump;
	} else if (v_kind > 1.5 && v_kind < 2.5) {
		float h = max(0.0, wp.y - 0.4);
		VERTEX.x += 0.035 * h * sin(TIME * 1.3 + wp.x * 0.35 + wp.z * 0.2);
		VERTEX.z += 0.02 * h * sin(TIME * 1.7 + wp.x * 0.5);
	}
	v_wp = wp;
	v_wn = normalize((MODEL_MATRIX * vec4(NORMAL, 0.0)).xyz);
}

void fragment() {
	vec3 base = COLOR.rgb;
	if (v_kind > 2.5) {
		// Ground: fine grain and soft blotches so it is not a flat colour.
		float g = noise(v_wp.xz * 9.0) * 0.6 + noise(v_wp.xz * 1.3) * 0.4;
		base *= 1.0 + grain * (g - 0.5) * 2.0;
	}
	float ao = v_ao;
	vec3 sun = vec3(1.0);
	if (v_kind > 2.5 && use_lm > 0.5) {
		vec2 luv = (v_wp.xz - lm_rect.xy) / (lm_rect.zw - lm_rect.xy);
		if (luv.x > 0.0 && luv.x < 1.0 && luv.y > 0.0 && luv.y < 1.0) {
			vec2 lm = texture(light_map, luv).rg;
			ao = lm.r;
			sun = mix(sun_shade, vec3(1.0), lm.g);
		}
	}
	vec3 col = base * mix(shade_tint, vec3(1.0), ao) * sun;
	col *= mix(ground_tint, sky_tint, smoothstep(-0.9, 0.5, v_wn.y));
	ALBEDO = col;
	ROUGHNESS = 1.0;
	SPECULAR = 0.0;
	float fres = pow(1.0 - clamp(dot(normalize(NORMAL), normalize(VIEW)), 0.0, 1.0), 3.0);
	EMISSION = base * fres * 0.18 * v_ao * step(v_kind, 2.5);
}

void light() {
	float ndl = dot(NORMAL, LIGHT);
	float d = smoothstep(-wrap, 1.0, ndl);
	DIFFUSE_LIGHT += d * ATTENUATION * LIGHT_COLOR / PI;
	vec3 h = normalize(VIEW + LIGHT);
	float s = pow(max(dot(NORMAL, h), 0.0), 90.0) * v_gloss * smoothstep(0.0, 0.2, ndl);
	SPECULAR_LIGHT += s * ATTENUATION * LIGHT_COLOR / PI;
}
