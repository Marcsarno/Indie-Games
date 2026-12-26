// Shapes: the pillow cube, the gift-box shooters, tray, scenery.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { HEX } from './grid.js';

// A cube with soft edges in 24 points and 44 triangles, so thousands are cheap.
export function pillow(size = 1, bevel = .11) {
  const h = size / 2, n = h - bevel * size, P = [], N = [], I = [], key = {};
  const vid = (f, s) => key[f + s.join()];
  for (let a = 0; a < 3; a++) for (const sg of [1, -1]) for (const u of [1, -1]) for (const v of [1, -1]) {
    const s = [0, 0, 0]; s[a] = sg; s[(a + 1) % 3] = u; s[(a + 2) % 3] = v;
    key[a + s.join()] = P.length / 3;
    const p = s.map((q, k) => q * (k === a ? h : n)); P.push(...p);
    const nn = s.map((q, k) => k === a ? q : q * .16), l = Math.hypot(...nn); N.push(...nn.map(q => q / l));
  }
  const tri = (a, b, c) => { const g = i => new THREE.Vector3().fromArray(P, i * 3), A = g(a), B = g(b), C = g(c), m = A.clone().add(B).add(C); const nr = B.sub(A).cross(C.sub(A)); nr.dot(m) > 0 ? I.push(a, b, c) : I.push(a, c, b); };
  const quad = (a, b, c, d) => { tri(a, b, c); tri(a, c, d); };
  for (let a = 0; a < 3; a++) for (const s of [1, -1]) { const c = (u, v) => { const q = [0, 0, 0]; q[a] = s; q[(a + 1) % 3] = u; q[(a + 2) % 3] = v; return vid(a, q); }; quad(c(1, 1), c(1, -1), c(-1, -1), c(-1, 1)); }
  for (let a = 0; a < 3; a++) { const b = (a + 1) % 3, c = (a + 2) % 3; for (const sa of [1, -1]) for (const sb of [1, -1]) { const q = w => { const s = [0, 0, 0]; s[a] = sa; s[b] = sb; s[c] = w; return s; }; quad(vid(a, q(1)), vid(a, q(-1)), vid(b, q(-1)), vid(b, q(1))); } }
  for (const x of [1, -1]) for (const y of [1, -1]) for (const z of [1, -1]) tri(vid(0, [x, y, z]), vid(1, [x, y, z]), vid(2, [x, y, z]));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
}

const tint = (g, hex) => { g = g.index ? g.toNonIndexed() : g; const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.deleteAttribute('uv'); return g; };
const at = (g, x, y, z, rx = 0, ry = 0, rz = 0) => { g.rotateX(rx); g.rotateY(ry); g.rotateZ(rz); g.translate(x, y, z); return g; };

// --- shooters: gift boxes with a face, a bow and a cannon where the bow's knot would be
const strip = g => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); return g; };
const bow = (s, o = 0) => { const g = new THREE.SphereGeometry(1, 14, 10); g.scale(.2 + o, .125 + o, .13 + o); return at(g, s * .31, .52, .06, 0, 0, s * .5); };
const boxG = new RoundedBoxGeometry(.86, .8, .7, 3, .17);
const nozzle = (r, h) => new THREE.CylinderGeometry(r * .86, r, h, 18);
const lid = () => at(new RoundedBoxGeometry(.98, .26, .8, 3, .09), 0, .3, 0);
const bodyG = mergeGeometries([boxG.clone(), lid(), at(nozzle(.17, .3), 0, .54, 0), at(new RoundedBoxGeometry(.24, .13, .3, 2, .06), -.22, -.43, .06), at(new RoundedBoxGeometry(.24, .13, .3, 2, .06), .22, -.43, .06)].map(strip));
const hullG = mergeGeometries([new RoundedBoxGeometry(.95, .89, .74, 3, .2), at(new RoundedBoxGeometry(1.07, .35, .84, 3, .12), 0, .3, 0), at(nozzle(.22, .36), 0, .54, 0), at(new THREE.TorusGeometry(.17, .1, 8, 18), 0, .7, 0, Math.PI / 2), ...[1, -1].map(q => bow(q, .05)), at(new RoundedBoxGeometry(.32, .2, .3, 2, .08), -.22, -.43, .02), at(new RoundedBoxGeometry(.32, .2, .3, 2, .08), .22, -.43, .02)].map(strip));
const dark = 0x1d1626;
const faceG = mergeGeometries([
  ...[1, -1].map(q => tint(bow(q), 0xffc928)), tint(at(new THREE.TorusGeometry(.165, .055, 8, 20), 0, .7, 0, Math.PI / 2), 0xffc928),
  tint(at(new RoundedBoxGeometry(.2, .27, .82, 2, .05), 0, .3, 0), 0xffc928), tint(at(new RoundedBoxGeometry(.2, .78, .72, 2, .05), 0, 0, 0), 0xffc928),
  ...[-1, 1].flatMap(s => [tint(at(new THREE.SphereGeometry(.135, 16, 12).scale(1, 1.1, .7), s * .165, .25, .39), 0xffffff), tint(at(new THREE.SphereGeometry(.066, 10, 8), s * .14, .265, .475), dark)])
]);
export const lit = o => new THREE.MeshStandardMaterial({ roughness: .22, metalness: 0, envMapIntensity: 1.1, ...o });
// Every cube face gets a moulded look: darker seam, raised middle, a bright line on its upper edge.
// With ao, eight per-cube corner values darken the nooks between cubes.
export function cubeMat(o, ao) {
  const m = lit(o);
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vL; varying float vAo;${ao ? '\nattribute vec4 aoA; attribute vec4 aoB;' : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvL = position; vAo = 1.;${ao ? `\nvec4 q = position.z > 0. ? aoB : aoA; vec2 h = position.y > 0. ? q.zw : q.xy; vAo = position.x > 0. ? h.y : h.x;` : ''}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vL; varying float vAo;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 a = abs(vL); float big = max(a.x, max(a.y, a.z)), mid = max(min(a.x, a.y), min(max(a.x, a.y), a.z));
        float seam = smoothstep(.385, .47, mid), pad = 1. - smoothstep(.27, .33, mid), ring = smoothstep(.27, .32, mid) * (1. - smoothstep(.34, .4, mid));
        float up = a.y < big - .001 ? smoothstep(.2, .34, vL.y) : 0.;
        diffuseColor.rgb *= (1. - .42 * seam) * (1. + .05 * pad) * mix(.38, 1., vAo); diffuseColor.rgb += (diffuseColor.rgb * .5 + .05) * ring * up * vAo;`)
      .replace('#include <aomap_fragment>', '#include <aomap_fragment>\nreflectedLight.indirectSpecular *= vAo * vAo; reflectedLight.directSpecular *= vAo;');
  };
  m.customProgramCacheKey = () => ao ? 'cubeAo' : 'cube'; return m;
}
const FACE = lit({ vertexColors: true, roughness: .25 }), HULL = new THREE.MeshBasicMaterial({ color: dark, side: THREE.BackSide });
const SLATE = 0x66718f, MATS = {};
const mat = (hex, dim) => MATS[hex + (dim ? 'd' : '')] ||= lit({ color: dim ? new THREE.Color(hex).multiplyScalar(.6).lerp(new THREE.Color(0x7480c0), .12) : new THREE.Color(hex) });
const NUM = {};
export function numberTexture(t) {
  if (NUM[t]) return NUM[t];
  const c = document.createElement('canvas'); c.width = 128; c.height = 96; const g = c.getContext('2d');
  g.font = '72px "Titan One", "Arial Black", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 17; g.strokeStyle = '#1d1626'; g.strokeText(t, 64, 52); g.fillStyle = '#fff'; g.fillText(t, 64, 52);
  const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; return NUM[t] = x;
}
const PLANE = new THREE.PlaneGeometry(.78, .585);
export function shooterMesh(c) {
  const g = new THREE.Group(), tilt = new THREE.Group(); tilt.rotation.x = .3; g.add(tilt);
  const hull = new THREE.Mesh(hullG, HULL), body = new THREE.Mesh(bodyG, mat(HEX[c])), face = new THREE.Mesh(faceG, FACE);
  const num = new THREE.Mesh(PLANE, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false })); num.position.set(0, -.16, .4);
  tilt.add(hull, body, face, num); g.userData = { tilt, body, num, face, txt: '' };
  g.setLook = (txt, hidden, dim) => { txt = hidden ? '?' : '' + txt; if (txt !== g.userData.txt) { num.material.map = numberTexture(txt); num.material.needsUpdate = !g.userData.txt; g.userData.txt = txt; } body.material = mat(hidden ? SLATE : HEX[c], dim); num.material.opacity = dim ? .62 : 1; };
  return g;
}

export function trayMesh(n, pitch) {
  const g = new THREE.Group(), w = n * pitch + pitch * .22, h = pitch * 1.12;
  const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; };
  const b = (w, h, r) => new RoundedBoxGeometry(w, h, 20, 4, r);
  add(b(w + 8, h + 8, 9.9), new THREE.MeshBasicMaterial({ color: dark }), 0, -1, -64);
  g.userData.rim = add(b(w, h, 9.9), lit({ color: 0xd3202e, roughness: .28 }), 0, 0, -54);
  const well = lit({ color: 0x0f3a3a, roughness: .7 }), lip = lit({ color: 0xffe9d2 });
  for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * pitch; add(b(pitch * .9, pitch * .9, 9.9), lip, x, 0, -50); add(b(pitch * .8, pitch * .8, 9.9), well, x, 0, -46.5); }
  // snow has settled along the top edge
  const L = [], rr = q => Math.abs(Math.sin(q * 91.7) * 437.5) % 1; for (let x = -w / 2 + pitch * .12, k = 0; x < w / 2 - pitch * .08; k++) { const s = pitch * (.1 + rr(k) * .085); const o = new THREE.SphereGeometry(s, 14, 10); o.scale(1.5, .8 + rr(k + 9) * .5, .6); o.translate(x, h / 2 - s * .15, 0); L.push(strip(o)); x += s * 1.35; }
  add(mergeGeometries(L), lit({ color: 0xf4f8ff, roughness: .75, envMapIntensity: .5 }), 0, 0, -36);
  return g;
}

export function fruitcake(cube) {
  const g = new THREE.Group(), L = [], cs = [0x5b2c14, 0x6d3718, 0xe0202c, 0x1fa845, 0xffc21a, 0x4a2210, 0x5b2c14, 0x6d3718];
  for (let x = 0; x < 5; x++) for (let y = 0; y < 3; y++) for (let z = 0; z < 3; z++) L.push([x - 2, y - 1, z - 1, y === 2 ? ((x + z) % 3 ? 0xfbf6ee : cs[2 + (x + z) % 3]) : cs[(x * 5 + y * 3 + z * 7) % 8]]);
  const m = new THREE.InstancedMesh(cube, cubeMat({ roughness: .4 }), L.length), M = new THREE.Matrix4(), C = new THREE.Color();
  L.forEach(([x, y, z, c], i) => { m.setMatrixAt(i, M.makeTranslation(x, y, z)); m.setColorAt(i, C.set(c)); }); m.frustumCulled = false; g.add(m); return g;
}

export function santaMesh(cube, S) {
  const root = new THREE.Group(), parts = {};
  for (const p of S.parts) {
    const has = new Set(p.cells.map(c => c.slice(0, 3).join())), show = p.cells.filter(([x, y, z]) => [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].some(d => !has.has([x + d[0], y + d[1], z + d[2]].join())));
    const m = new THREE.InstancedMesh(cube, cubeMat({ roughness: .3, envMapIntensity: 1.1 }), show.length), M = new THREE.Matrix4(), C = new THREE.Color();
    show.forEach(([x, y, z, h], i) => { m.setMatrixAt(i, M.makeTranslation(x - p.pivot[0], y - p.pivot[1], z - p.pivot[2])); m.setColorAt(i, C.set(h)); });
    m.castShadow = true; m.frustumCulled = false; const g = new THREE.Group(); g.position.set(...p.pivot); g.userData.home = g.position.clone(); g.add(m); parts[p.name] = g; root.add(g);
  }
  if (parts.jaw && parts.head) { parts.jaw.position.sub(parts.head.position); parts.head.add(parts.jaw); }
  root.userData.parts = parts; return root;
}
