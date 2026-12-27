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
const dark = 0x1d1626;
const at = (g, x, y, z, rx = 0, ry = 0, rz = 0) => { g.rotateX(rx); g.rotateY(ry); g.rotateZ(rz); g.translate(x, y, z); return g; };

// --- shooters: gift boxes with a lid, a bow, a golden cannon in the knot and a drawn face
const strip = g => { g = g.index ? g.toNonIndexed() : g.clone(); g.deleteAttribute('uv'); return g; };
const grey = (g, v) => { g = strip(g); const n = g.attributes.position.count; g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3).fill(v), 3)); return g; };
const box = (w, h, d, r, x = 0, y = 0, z = 0) => at(new RoundedBoxGeometry(w, h, d, 3, r), x, y, z);
const lobe = (s, o = 0) => { const g = new THREE.SphereGeometry(1, 18, 14); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), k = .62 + .38 * (x + 1) / 2; p.setY(i, p.getY(i) * k); p.setZ(i, p.getZ(i) * k); } g.computeVertexNormals(); g.scale(s * (.235 + o), .16 + o, .155 + o); if (s < 0) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; } g.computeVertexNormals(); } return at(g, s * .27, .5, .1, 0, 0, s * .42); };
const barrel = o => at(new THREE.CylinderGeometry(.115 + o, .165 + o, .25, 22, 1, !o), 0, .53, .04), lipG = o => at(new THREE.TorusGeometry(.135, .048 + o, 10, 26), 0, .66, .04, Math.PI / 2);
const feet = o => [-1, 1].map(s => box(.24 + o, .14 + o, .34 + o, .06, s * .23, -.45, .04));
const bodyG = mergeGeometries([grey(box(.88, .68, .7, .12, 0, -.1, 0), .9), grey(box(1, .23, .82, .085, 0, .28, 0), 1.12), ...feet(0).map(g => grey(g, .72))]);
const hullG = mergeGeometries([box(.98, .78, .74, .16, 0, -.1, 0), box(1.1, .33, .86, .13, 0, .28, 0), barrel(.05), lipG(.05), lobe(1, .05), lobe(-1, .05), ...feet(.1)].map(strip));
const GOLDC = 0xffbf1f, goldG = mergeGeometries([lobe(1), lobe(-1), barrel(0), lipG(0), box(.2, .25, .84, .05, 0, .28, 0)].map(g => tint(g, GOLDC)).concat([tint(at(new THREE.CircleGeometry(.12, 20), 0, .64, .04, -Math.PI / 2), 0x2a1206)]));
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
const GOLD = lit({ vertexColors: true, roughness: .24, metalness: .28, envMapIntensity: 1.5 }), HULL = new THREE.MeshBasicMaterial({ color: dark, side: THREE.BackSide });
const SLATE = 0x66718f, MATS = {};
const mat = (hex, dim) => MATS[hex + (dim ? 'd' : '')] ||= lit({ vertexColors: true, roughness: .26, color: dim ? new THREE.Color(hex).multiplyScalar(.7).lerp(new THREE.Color(0x7480c0), .08) : new THREE.Color(hex) });
const NUM = {}, MOOD = {};
const tex = c => { const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 4; return x; };
export function numberTexture(t) {
  if (NUM[t]) return NUM[t];
  const c = document.createElement('canvas'); c.width = 192; c.height = 128; const g = c.getContext('2d');
  g.font = '92px "Titan One", "Arial Black", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 24; g.strokeStyle = '#1d1626'; g.strokeText(t, 96, 72); g.fillStyle = '#1d1626'; g.fillText(t, 96, 77); const l = g.createLinearGradient(0, 30, 0, 110); l.addColorStop(.35, '#fff'); l.addColorStop(1, '#ffe2a6'); g.fillStyle = l; g.fillText(t, 96, 69);
  return NUM[t] = tex(c);
}
// Faces: calm, blink, fire (furious), stuck (worried), glee
export function moodTexture(m) {
  if (MOOD[m]) return MOOD[m];
  const c = document.createElement('canvas'); c.width = 320; c.height = 200; const g = c.getContext('2d'); g.lineCap = g.lineJoin = 'round'; const ink = '#1d1626', pi = Math.PI;
  const blush = () => { for (const x of [46, 274]) { const l = g.createRadialGradient(x, 122, 0, x, 122, 34); l.addColorStop(0, 'rgba(255,110,120,.75)'); l.addColorStop(1, 'rgba(255,110,120,0)'); g.fillStyle = l; g.fillRect(x - 36, 86, 72, 72); } };
  const eye = (x, r, px, py, pr) => { g.fillStyle = ink; g.beginPath(); g.ellipse(x, 74, r + 7, r * 1.14 + 7, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, 74, r, r * 1.14, 0, 0, 7); g.fill(); g.fillStyle = ink; g.beginPath(); g.ellipse(x + px, 74 + py, pr, pr * 1.12, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + px - pr * .35, 74 + py - pr * .42, pr * .36, 0, 7); g.arc(x + px + pr * .36, 74 + py + pr * .4, pr * .17, 0, 7); g.fill(); };
  const line = (w, col, f) => { g.lineWidth = w; g.strokeStyle = col; g.beginPath(); f(); g.stroke(); };
  const both = f => { line(20, 'rgba(255,255,255,.9)', f); line(11, ink, f); };
  const shout = (y, w, h) => { g.fillStyle = ink; g.beginPath(); g.moveTo(160 - w, y); g.quadraticCurveTo(160, y - 12, 160 + w, y); g.quadraticCurveTo(160 + w * .8, y + h, 160, y + h); g.quadraticCurveTo(160 - w * .8, y + h, 160 - w, y); g.fill(); g.lineWidth = 5; g.strokeStyle = 'rgba(255,255,255,.55)'; g.stroke(); g.save(); g.clip(); g.fillStyle = '#ff6673'; g.beginPath(); g.ellipse(160, y + h, w * .62, h * .5, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(160 - w * .7, y - 8, w * 1.4, 13); g.restore(); };
  if (m === 'calm') { blush(); eye(98, 39, 7, 3, 23); eye(222, 39, -7, 3, 23); both(() => g.arc(160, 116, 21, .25, pi - .25)); }
  if (m === 'blink') { blush(); for (const x of [98, 222]) both(() => g.arc(x, 62, 32, .3, pi - .3)); both(() => g.arc(160, 116, 21, .25, pi - .25)); }
  if (m === 'glee') { blush(); for (const x of [98, 222]) both(() => g.arc(x, 92, 32, pi + .3, -.3)); shout(112, 38, 52); }
  if (m === 'fire') { eye(98, 37, 12, -6, 20); eye(222, 37, -12, -6, 20); line(30, ink, () => { g.moveTo(48, 18); g.lineTo(132, 52); }); line(30, ink, () => { g.moveTo(272, 18); g.lineTo(188, 52); }); shout(118, 34, 46); }
  if (m === 'stuck') { eye(98, 40, 2, -10, 13); eye(222, 40, -2, -10, 13); line(13, ink, () => { g.moveTo(56, 26); g.lineTo(118, 10); g.moveTo(264, 26); g.lineTo(202, 10); }); both(() => { g.moveTo(126, 134); g.quadraticCurveTo(143, 116, 160, 132); g.quadraticCurveTo(177, 148, 194, 128); }); g.fillStyle = '#7fe0ff'; g.strokeStyle = ink; g.lineWidth = 5; g.beginPath(); g.moveTo(292, 22); g.quadraticCurveTo(318, 62, 294, 68); g.quadraticCurveTo(268, 62, 292, 22); g.fill(); g.stroke(); }
  return MOOD[m] = tex(c);
}
const NP = new THREE.PlaneGeometry(.93, .62), FP = new THREE.PlaneGeometry(.84, .525);
export function shooterMesh(c) {
  const g = new THREE.Group(), tilt = new THREE.Group(); tilt.rotation.x = .3; g.add(tilt); const flat = () => new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false });
  const hull = new THREE.Mesh(hullG, HULL), body = new THREE.Mesh(bodyG, mat(HEX[c])), gold = new THREE.Mesh(goldG, GOLD), face = new THREE.Mesh(FP, flat()), num = new THREE.Mesh(NP, flat());
  face.position.set(0, .015, .43); num.position.set(0, -.34, .47); face.renderOrder = 1; num.renderOrder = 2; tilt.add(hull, body, gold, face, num); g.userData = { tilt, body, num, face, txt: '', mood: '' };
  g.setLook = (txt, hidden, dim, mood = 'calm') => { const u = g.userData; txt = hidden ? '?' : '' + txt; if (txt !== u.txt) { num.material.map = numberTexture(txt); num.material.needsUpdate = !u.txt; u.txt = txt; } if (mood !== u.mood) { face.material.map = moodTexture(mood); face.material.needsUpdate = !u.mood; u.mood = mood; } body.material = mat(hidden ? SLATE : HEX[c], dim); num.material.opacity = dim ? .7 : 1; face.material.opacity = dim ? .72 : 1; };
  return g;
}

const rrect = (S, w, h, r) => { S.moveTo(-w / 2 + r, -h / 2); S.lineTo(w / 2 - r, -h / 2); S.absarc(w / 2 - r, -h / 2 + r, r, -Math.PI / 2, 0); S.lineTo(w / 2, h / 2 - r); S.absarc(w / 2 - r, h / 2 - r, r, 0, Math.PI / 2); S.lineTo(-w / 2 + r, h / 2); S.absarc(-w / 2 + r, h / 2 - r, r, Math.PI / 2, Math.PI); S.lineTo(-w / 2, -h / 2 + r); S.absarc(-w / 2 + r, -h / 2 + r, r, Math.PI, Math.PI * 1.5); return S; };
const ringG = (w, h, r, t, d, b) => { const S = rrect(new THREE.Shape(), w + t * 2, h + t * 2, r + t); S.holes.push(rrect(new THREE.Path(), w, h, r)); return new THREE.ExtrudeGeometry(S, { depth: d, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 4, curveSegments: 10 }); };
export function trayMesh(n, pitch) {
  const g = new THREE.Group(), w = n * pitch + pitch * .14, h = pitch * 1.08, u = pitch / 65;
  const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; };
  const slab = (w, h, r, d = 14) => new THREE.ExtrudeGeometry(rrect(new THREE.Shape(), w, h, r), { depth: d, bevelEnabled: false, curveSegments: 12 });
  const gold = lit({ color: 0xffbe2e, roughness: .2, metalness: .45, envMapIntensity: 1.9 });
  add(slab(w + 20 * u, h + 20 * u, 22 * u), new THREE.MeshBasicMaterial({ color: 0x141040, transparent: true, opacity: .35 }), 0, -9 * u, -90);
  add(slab(w + 15 * u, h + 15 * u, 21 * u), new THREE.MeshBasicMaterial({ color: dark }), 0, -1.5 * u, -85);
  g.userData.rim = add(slab(w + 4 * u, h + 4 * u, 17 * u), lit({ color: 0xc4121f, roughness: .3 }), 0, 0, -70);
  add(ringG(w, h, 16 * u, 1.6 * u, 6 * u, 2.4 * u), gold, 0, 0, -54);
  const c = document.createElement('canvas'); c.width = c.height = 64; const q = c.getContext('2d'), l = q.createLinearGradient(0, 0, 0, 64); l.addColorStop(0, '#0a2a2c'); l.addColorStop(.35, '#13484a'); l.addColorStop(1, '#23716c'); q.fillStyle = l; q.fillRect(0, 0, 64, 64); const wt = new THREE.CanvasTexture(c); wt.colorSpace = THREE.SRGBColorSpace;
  const well = new THREE.MeshBasicMaterial({ map: wt, toneMapped: false }), wg = new THREE.ShapeGeometry(rrect(new THREE.Shape(), pitch * .82, pitch * .82, 10 * u), 10), uv = wg.attributes.uv, wp = wg.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, wp.getX(i) / pitch / .82 + .5, wp.getY(i) / pitch / .82 + .5);
  const rg = ringG(pitch * .82, pitch * .82, 10 * u, 1 * u, 3 * u, 1.5 * u); for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * pitch; add(wg, well, x, 0, -50); add(rg, gold, x, 0, -50); }
  // bow and two bells hang from the lower edge
  const B = new THREE.Group(); B.position.set(0, -h / 2 - 3 * u, -20); g.add(B); g.userData.bells = []; const red = lit({ color: 0xe01624, roughness: .25 });
  const put = (geo, m, x, y, z, rz = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x * u, y * u, z * u); o.rotation.z = rz; o.scale.setScalar(u); B.add(o); return o; };
  for (const s of [-1, 1]) { const b = put(new THREE.LatheGeometry([[0, 9], [3, 9], [5, 6], [6, 0], [8.5, -5], [9, -7], [7, -7], [0, -5]].map(([a, b]) => new THREE.Vector2(a, b)).reverse(), 20), gold, s * 9, -9, 4, s * .35); b.userData.s = s; const k = new THREE.Mesh(new THREE.SphereGeometry(2.6, 12, 10), gold); k.position.y = -8; b.add(k); g.userData.bells.push(b); const o = put(new THREE.SphereGeometry(1, 16, 12), red, s * 11, 2, 9, s * .35); o.scale.set(11 * u, 6.5 * u, 5 * u); }
  put(new THREE.SphereGeometry(5.5, 16, 12), red, 0, 1, 13);
  // snow has settled along the top edge
  const L = [], rr = q => Math.abs(Math.sin(q * 91.7) * 437.5) % 1; for (let x = -w / 2 + pitch * .02, k = 0; x < w / 2; k++) { const s = pitch * (.075 + rr(k) * .075), o = new THREE.SphereGeometry(s, 16, 12); o.scale(1.6, .8 + rr(k + 9) * .55, .6); o.translate(x, h / 2 + 3 * u - s * .1, 0); L.push(strip(o)); x += s * 1.3; }
  add(mergeGeometries(L), lit({ color: 0xf4f8ff, roughness: .75, envMapIntensity: .5 }), 0, 0, -30);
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
