shader_type spatial;
// One shader for every character. The mesh has no textures: vertex colour holds the
// base colour (sRGB-encoded), its alpha holds baked ambient occlusion, and UV.x is 1
// on glossy parts (eyes, nose, beak). The aim is the soft clay look of the source renders.
render_mode cull_back;

uniform vec3 sky_tint : source_color = vec3(1.0, 1.0, 1.0);
uniform vec3 ground_tint : source_color = vec3(0.70, 0.74, 0.90);
uniform vec3 shade_tint : source_color = vec3(0.50, 0.42, 0.62);
uniform vec3 rim_tint : source_color = vec3(1.0, 0.96, 0.88);
uniform float rim_strength = 0.30;
uniform float wrap = 0.35;
uniform float ao_strength = 1.0;
// The soft warm glow where light turns to shade, as light does in real clay.
uniform vec3 terminator_tint : source_color = vec3(1.0, 0.52, 0.40);
uniform float terminator = 0.22;
// A faint, fine grain like the matte clay of the source renders.
uniform float grain = 0.022;
uniform float grain_scale = 80.0;
// A small window catch-light on glossy parts (eyes, noses), always facing the camera.
uniform float catch_light = 0.9;
uniform float flash = 0.0;
// 1 draws a dark shape with a glowing edge: a character still to unlock.
uniform float silhouette = 0.0;

varying float v_ao;
varying float v_gloss;
varying vec3 v_wn;
varying vec3 v_op;

float hash3(vec3 p) {
	p = fract(p * 0.3183099 + 0.1);
	p *= 17.0;
	return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float vnoise(vec3 x) {
	vec3 i = floor(x);
	vec3 f = fract(x);
	f = f * f * (3.0 - 2.0 * f);
	return mix(mix(mix(hash3(i), hash3(i + vec3(1, 0, 0)), f.x),
			mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), f.x), f.y),
		mix(mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), f.x),
			mix(hash3(i + vec3(0, 1, 1)), hash3(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}

void vertex() {
	v_ao = COLOR.a;
	v_gloss = UV.x;
	v_wn = normalize((MODEL_MATRIX * vec4(NORMAL, 0.0)).xyz);
	v_op = VERTEX;
}

void fragment() {
	vec3 base = COLOR.rgb;
	float ao = mix(1.0, v_ao, ao_strength);
	// Creases go towards a tinted darker shade of the same colour, not towards grey.
	vec3 col = base * mix(shade_tint, vec3(1.0), ao);
	// Two octaves of soft grain, none on the glossy parts.
	float g = vnoise(v_op * grain_scale) * 0.65 + vnoise(v_op * grain_scale * 2.7) * 0.35;
	col *= 1.0 + (g - 0.5) * 2.0 * grain * (1.0 - v_gloss);
	// Light from the sky above, bounce from the court below.
	col *= mix(ground_tint, sky_tint, smoothstep(-0.9, 0.5, v_wn.y));
	ALBEDO = mix(col, vec3(0.05, 0.07, 0.16), silhouette);
	ROUGHNESS = 1.0;
	SPECULAR = 0.0;
	METALLIC = 0.0;
	float fres = pow(1.0 - clamp(dot(normalize(NORMAL), normalize(VIEW)), 0.0, 1.0), 3.0);
	float up = smoothstep(-0.3, 0.7, v_wn.y);
	EMISSION = mix(base, rim_tint, 0.6) * fres * up * rim_strength * ao + vec3(flash);
	// The catch-light: a small soft spot up and to the left, as from a window.
	float cl = dot(normalize(NORMAL), normalize(vec3(-0.45, 0.55, 0.70)));
	EMISSION += vec3(1.0, 0.98, 0.94) * smoothstep(0.955, 0.985, cl) * v_gloss * catch_light
		* (1.0 - smoothstep(0.15, 0.45, dot(base, vec3(0.3, 0.55, 0.15))));
	EMISSION = mix(EMISSION, vec3(0.45, 0.62, 1.0) * pow(fres, 0.7) * 1.3, silhouette);
}

void light() {
	float ndl = dot(NORMAL, LIGHT);
	// A wrapped, soft-edged terminator instead of a hard Lambert cut-off.
	float d = smoothstep(-wrap, 1.0, ndl);
	DIFFUSE_LIGHT += d * ATTENUATION * LIGHT_COLOR / PI;
	// Light scattered just under the surface shows as a warm band at the terminator.
	float band = smoothstep(-wrap, 0.15, ndl) * (1.0 - smoothstep(0.15, 0.6, ndl));
	DIFFUSE_LIGHT += terminator_tint * band * terminator * ATTENUATION * LIGHT_COLOR / PI;
	vec3 h = normalize(VIEW + LIGHT);
	float nh = max(dot(NORMAL, h), 0.0);
	float s = pow(nh, mix(14.0, 120.0, v_gloss)) * mix(0.05, 1.2, v_gloss) * smoothstep(0.0, 0.2, ndl);
	SPECULAR_LIGHT += s * ATTENUATION * LIGHT_COLOR / PI;
}
