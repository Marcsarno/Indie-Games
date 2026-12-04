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
uniform float flash = 0.0;
// 1 draws a dark shape with a glowing edge: a character still to unlock.
uniform float silhouette = 0.0;

varying float v_ao;
varying float v_gloss;
varying vec3 v_wn;

void vertex() {
	v_ao = COLOR.a;
	v_gloss = UV.x;
	v_wn = normalize((MODEL_MATRIX * vec4(NORMAL, 0.0)).xyz);
}

void fragment() {
	vec3 base = COLOR.rgb;
	float ao = mix(1.0, v_ao, ao_strength);
	// Creases go towards a tinted darker shade of the same colour, not towards grey.
	vec3 col = base * mix(shade_tint, vec3(1.0), ao);
	// Light from the sky above, bounce from the court below.
	col *= mix(ground_tint, sky_tint, smoothstep(-0.9, 0.5, v_wn.y));
	ALBEDO = mix(col, vec3(0.05, 0.07, 0.16), silhouette);
	ROUGHNESS = 1.0;
	SPECULAR = 0.0;
	METALLIC = 0.0;
	float fres = pow(1.0 - clamp(dot(normalize(NORMAL), normalize(VIEW)), 0.0, 1.0), 3.0);
	float up = smoothstep(-0.3, 0.7, v_wn.y);
	EMISSION = mix(base, rim_tint, 0.6) * fres * up * rim_strength * ao + vec3(flash);
	EMISSION = mix(EMISSION, vec3(0.45, 0.62, 1.0) * pow(fres, 0.7) * 1.3, silhouette);
}

void light() {
	float ndl = dot(NORMAL, LIGHT);
	// A wrapped, soft-edged terminator instead of a hard Lambert cut-off.
	float d = smoothstep(-wrap, 1.0, ndl);
	DIFFUSE_LIGHT += d * ATTENUATION * LIGHT_COLOR / PI;
	vec3 h = normalize(VIEW + LIGHT);
	float nh = max(dot(NORMAL, h), 0.0);
	float s = pow(nh, mix(14.0, 120.0, v_gloss)) * mix(0.05, 1.2, v_gloss) * smoothstep(0.0, 0.2, ndl);
	SPECULAR_LIGHT += s * ATTENUATION * LIGHT_COLOR / PI;
}
