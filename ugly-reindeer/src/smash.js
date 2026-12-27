// Everything that happens when a cube breaks. A struck cube goes white hot and swells for a blink, splits along its own edges into
// tumbling pieces that bounce on the snow, throws sparks and a ring, and sends a ripple of light and lift through the cubes around it.
import * as THREE from 'three';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), S = V(), A = V(), B = V(), C = V(), K = new THREE.Color(), WHITE = new THREE.Color(0xffffff), Z = V(0, 0, 1);
const rnd = (a, b) => a + Math.random() * (b - a), canvas = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };

// ---- the ripple, worked out on the graphics chip for every cube at once
const WAVES = 16;
export const ripple = { pos: Array.from({ length: WAVES }, () => new THREE.Vector4(0, 0, 0, 0)), age: new Float32Array(WAVES).fill(9) };
export function rippleMat(m) {
  const was = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => {
    was.call(m, s, r); s.uniforms.uW = { value: ripple.pos }; s.uniforms.uAge = { value: ripple.age };
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nuniform vec4 uW[${WAVES}]; uniform float uAge[${WAVES}]; varying float vHot;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vec3 ip = instanceMatrix[3].xyz, push = vec3(0.), away = normalize(vec3(ip.x, (ip.y - 17.) * .5, ip.z) + .001); float hot = 0.;
        for (int i = 0; i < ${WAVES}; i++) { float age = uAge[i]; if (age > .6) continue; vec3 q = ip - uW[i].xyz; float r = length(q); if (r > 9.) continue;
          float f = r - 1. - age * 25., ring = exp(-f * f * .55) * exp(-age * 5.5) * (1. - r / 9.) * uW[i].w, dent = exp(-r * .75) * exp(-age * 16.) * uW[i].w;
          push += away * ring * .95 + q / (r + .2) * ring * .35 - away * dent * .7; hot += ring * .8 + dent * .75; }
        hot = min(hot, 1.3); transformed = transformed * (1. + hot * .1) + push; vHot = hot;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vHot;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += (diffuseColor.rgb * 1.5 + vec3(.30, .22, .10)) * vHot * vHot;');
  };
  return m;
}
function wave(x, y, z, k) {
  let old = 0; for (let i = 0; i < WAVES; i++) { const w = ripple.pos[i]; if (ripple.age[i] < .1 && Math.hypot(w.x - x, w.y - y, w.z - z) < 4.5) { w.w = Math.min(1.5, w.w + k * .3); return; } if (ripple.age[i] > ripple.age[old]) old = i; }
  ripple.pos[old].set(x, y, z, k); ripple.age[old] = 0;
}

// ---- glowing sprites, one draw call per picture
function sprites(scene, tex, n, order) {
  const mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }), n), list = Array.from({ length: n }, () => ({ l: 0, p: V(), v: V(), c: new THREE.Color() })); let k = 0;
  mesh.frustumCulled = false; mesh.renderOrder = order; scene.add(mesh); for (let i = 0; i < n; i++) mesh.setColorAt(i, K.set(0)); mesh.count = 0;
  return { mesh, list, add(p, a, b, life, hex, o = {}) { const s = list[k = (k + 1) % n]; s.p.copy(p); s.a = a; s.b = b; s.l = s.L = life; s.c.set(hex); s.r = o.r ?? Math.random() * 6; s.long = o.long || 0; o.v ? s.v.copy(o.v) : s.v.set(0, 0, 0); s.g = o.g || 0; s.k = o.k ?? 1; },
    step(dt, cam) {
      let n = 0; cam.matrixWorld.extractBasis(A, B, C); const right = A.clone(), up = B.clone();
      for (const s of list) {
        if (s.l <= 0) continue; s.l -= dt; if (s.l <= 0) continue; const t = 1 - s.l / s.L, z = s.a + (s.b - s.a) * (1 - (1 - t) ** 3); s.v.y -= s.g * dt; s.p.addScaledVector(s.v, dt);
        let r = s.r, len = z; if (s.long) { const x = s.v.dot(right), y = s.v.dot(up); r = Math.atan2(y, x); len = z + Math.hypot(x, y) * s.long; }
        mesh.setMatrixAt(n, M.compose(s.p, Q.copy(cam.quaternion).multiply(Q2.setFromAxisAngle(Z, r)), S.set(len, z, 1))); mesh.setColorAt(n++, K.copy(s.c).multiplyScalar(s.k * (1 - t) ** (s.long ? .7 : 1.3)));
      }
      mesh.count = n; mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true;
    } };
}
const ringT = () => canvas(128, 128, g => { const l = g.createRadialGradient(64, 64, 34, 64, 64, 63); l.addColorStop(0, 'rgba(255,255,255,0)'); l.addColorStop(.62, 'rgba(255,255,255,.35)'); l.addColorStop(.82, 'rgba(255,255,255,1)'); l.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = l; g.fillRect(0, 0, 128, 128); });
const sparkT = () => canvas(64, 16, g => { const l = g.createLinearGradient(0, 0, 64, 0); l.addColorStop(0, 'rgba(255,255,255,0)'); l.addColorStop(.85, 'rgba(255,255,255,1)'); l.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = l; g.beginPath(); g.moveTo(0, 8); g.lineTo(56, 2); g.lineTo(64, 8); g.lineTo(56, 14); g.fill(); });

export function makeSmash({ world, rig, cam, cube, mat, star, glow, sound, calm }) {
  const N = 2000, bits = new THREE.InstancedMesh(cube, mat, N), pool = Array.from({ length: N }, () => ({ l: 0, p: V(), v: V(), q: new THREE.Quaternion(), ax: V(), s: V(), c: new THREE.Color() })); let bi = 0, thumpAt = 0, tick = 0;
  bits.frustumCulled = false; for (let i = 0; i < N; i++) bits.setColorAt(i, WHITE); bits.count = 0; world.add(bits);
  const HOT = 70, hot = new THREE.InstancedMesh(cube, new THREE.MeshBasicMaterial({ toneMapped: false }), HOT), hots = []; hot.frustumCulled = false; hot.count = 0; for (let i = 0; i < HOT; i++) hot.setColorAt(i, WHITE); world.add(hot);
  const stars = sprites(world, star, 70, 4), rings = sprites(world, ringT(), 50, 3), sparks = sprites(world, sparkT(), 260, 5), glows = sprites(world, glow, 60, 2);
  const api = { low: false, bits, waves: ripple };

  // one loose piece. s: size or [x, y, z]; o: {q start turn, delay, spin, heat, whole: breaks again on the snow, drag}
  const piece = api.piece = (p, v, s, hex, life, o = {}) => {
    const b = pool[bi]; bi = (bi + 1) % N; b.p.copy(p); b.v.copy(v); s.length ? b.s.set(...s) : b.s.set(s, s, s); b.l = b.L = life; b.age = 0; b.d = o.delay || 0; b.heat = o.heat || 0; b.whole = o.whole || 0; b.drag = o.drag || 0; b.hex = hex; b.c.set(hex);
    o.q ? b.q.copy(o.q) : b.q.set(Math.random() - .5, Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize(); b.ax.set(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize(); b.w = o.spin ?? rnd(6, 20); return b;
  };
  api.flash = (p, s = 5, l = .14, hex = 0xffffff) => stars.add(p, s * .55, s, l, hex);
  api.ring = (p, a, b, l, hex, k = 1) => rings.add(p, a, b, l, hex, { k });

  // p: where (world), out: away from the model (world), at: the cube's place inside the model, k: strength, big: the last cube of a gift
  api.shatter = (p, out, at, hex, k = 1, big = false) => {
    rig.getWorldQuaternion(Q2); const q = Q2.clone(), few = api.low ? .5 : 1; wave(...at, big ? 1.5 : .85 * Math.min(1, k + .3));
    if (hots.length < HOT) hots.push({ p: p.clone(), q, out: out.clone(), t: 0, big, c: new THREE.Color(hex) });
    // eight corners of the cube, still in place, then flung apart
    const speed = big ? 24 : 16, n = Math.round(8 * Math.min(1, k) * few);
    for (let c = 0; c < 8; c++) {
      if (Math.random() > n / 8) continue; const x = c & 1 ? .25 : -.25, y = c & 2 ? .25 : -.25, z = c & 4 ? .25 : -.25; A.set(x, y, z).applyQuaternion(q); B.copy(p).add(A);
      C.copy(out).multiplyScalar(speed * rnd(.35, 1.15)).addScaledVector(A, rnd(26, 46)); C.y += rnd(3, 15); C.z += rnd(0, 7);
      const thin = Math.random() < .35; piece(B, C, thin ? [.62, .55, .24] : .58 * rnd(.8, 1.15), hex, rnd(1, 1.9), { q, delay: .045, heat: 1 });
    }
    if (Math.random() < (big ? 1 : .09) * k) { C.set(p.x * -.12 + rnd(-9, 9), rnd(10, 24), rnd(38, 62)); piece(p, C, .95, hex, 1.5, { q, delay: .05, heat: 1, spin: rnd(8, 15) }); }   // one comes straight at you
    const m = Math.round((big ? 12 : 3) * k * few); for (let i = 0; i < m; i++) { C.copy(out).multiplyScalar(rnd(14, 40)); C.x += rnd(-22, 22); C.y += rnd(-10, 26); C.z += rnd(0, 18); sparks.add(p, .3, .16, rnd(.16, .36), i % 3 ? 0xffd98a : 0xffffff, { v: C, g: 46, long: .055, k: 1.2 }); }
    A.copy(p).addScaledVector(out, .8); stars.add(A, big ? 7 : 2.6, big ? 13 : rnd(4.4, 6.4), big ? .22 : .13, 0xffffff); glows.add(A, 3, big ? 17 : 7.5, big ? .34 : .2, hex, { k: .85 });
    if (big || Math.random() < .34 * k) rings.add(A, 1, big ? 17 : 7, big ? .42 : .26, big ? 0xffe2a0 : hex, { k: big ? 1 : .8 });
  };
  // a chunk that has come loose: falls as one piece, then goes to bits on the snow
  api.chunk = list => { api.fell = (api.fell || 0) + list.length; api.from = list.reduce((a, c) => a + c.p.y, 0) / list.length; rig.getWorldQuaternion(Q2); const q = Q2.clone(), side = rnd(-3, 3); list.forEach(({ p, hex }, i) => { C.set(side + p.x * .08, 7, 3 + p.z * .06); piece(p, C, 1, hex, 6, { q, spin: .5, whole: i % (api.low ? 3 : 1) ? 0 : 1, heat: .7 }); }); };

  api.step = (dt, real) => {
    for (let i = 0; i < WAVES; i++) ripple.age[i] += dt; thumpAt -= real; tick -= real;
    let n = 0; for (let i = hots.length; i--;) {
      const h = hots[i]; h.t += dt / (h.big ? .1 : .07); if (h.t >= 1) { hots.splice(i, 1); continue; } const s = (h.big ? 1.25 : 1.04) + Math.sin(h.t * Math.PI * .75) * (h.big ? 1.1 : .6);
      hot.setMatrixAt(n, M.compose(A.copy(h.p).addScaledVector(h.out, .25 + h.t * .5), h.q, S.set(s, s, s))); hot.setColorAt(n++, K.copy(h.c).lerp(WHITE, 1 - h.t * .55));
    } hot.count = n; hot.instanceMatrix.needsUpdate = hot.instanceColor.needsUpdate = true;
    n = 0; for (const b of pool) {
      if (b.l <= 0) continue; b.d -= dt; if (b.d > 0) continue; b.l -= dt; b.age += dt; if (b.l <= 0) continue; b.v.y -= 58 * dt; if (b.drag) b.v.multiplyScalar(Math.exp(-b.drag * dt)); b.p.addScaledVector(b.v, dt); const r = b.s.x * .5;
      if (b.p.y < r && b.v.y < 0) {
        b.p.y = r; const v = -b.v.y;
        if (b.whole) { b.l = 0; if (thumpAt <= 0) { thumpAt = .09; sound.crash?.(); api.onLand?.(); } rings.add(b.p, 1, 6, .25, 0xdfe8ff, { k: .5 }); for (let i = 0; i < 5; i++) piece(b.p, C.set(rnd(-15, 15), rnd(9, 26), rnd(-8, 16)), .5 * rnd(.7, 1.1), b.hex, rnd(.8, 1.5), { heat: .5 }); piece(b.p, C.set(rnd(-10, 10), rnd(6, 14), rnd(-4, 10)), .4, 0xf4f6ff, .6); continue; }
        if (v > 9 && tick <= 0) { tick = .035; sound.tick?.(Math.min(1, v / 40), b.p.x / 18); }
        b.v.y = v > 5 ? v * rnd(.3, .5) : 0; b.v.x *= .66; b.v.z *= .66; b.w *= .55;
      }
      if (b.w > .01) b.q.premultiply(Q.setFromAxisAngle(b.ax, b.w * dt)); const f = Math.min(1, b.l * 3.4), pop = 1 + b.heat * .5 * Math.max(0, 1 - b.age * 7);
      bits.setMatrixAt(n, M.compose(b.p, b.q, S.copy(b.s).multiplyScalar(f * pop))); bits.setColorAt(n++, b.heat && b.age < .16 ? K.copy(b.c).multiplyScalar(1 + b.heat * 5 * (1 - b.age / .16)).lerp(WHITE, b.heat * .5 * (1 - b.age / .16)) : b.c);
    } bits.count = n; bits.instanceMatrix.needsUpdate = bits.instanceColor.needsUpdate = true;
    for (const s of [stars, rings, sparks, glows]) s.step(dt || real * .25, cam);
  };
  return api;
}
