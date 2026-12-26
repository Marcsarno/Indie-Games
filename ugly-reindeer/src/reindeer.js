// The ugly reindeer, cube by cube, after art/reindeer.jpg. x to the viewer's right, y up, z towards the viewer.
// First everything is painted as solid shapes (later shapes win), then only the outer skin is kept,
// one cube thick, and the candy box and the bell are put inside.
import { NX, NY, NZ, OX, OZ, id, pos } from './grid.js';
const B = 0, T = 1, R = 2, G = 3, Y = 4, W = 5, K = 6, P = 7;

// profile lookup: [[y, value], ...] with straight lines between
const prof = pts => y => {
  if (y <= pts[0][0]) return pts[0][1];
  for (let k = 1; k < pts.length; k++) if (y <= pts[k][0]) { const [a, u] = pts[k - 1], [b, v] = pts[k]; return u + (v - u) * (y - a) / (b - a); }
  return pts[pts.length - 1][1];
};
const inPoly = (pts, x, y) => {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [a, b] = pts[i], [d, e] = pts[j]; if ((b > y) !== (e > y) && x < (d - a) * (y - b) / (e - b) + a) c = !c; }
  return c;
};
// a knitted wave two rows high: is there green at step u of row 0 or 1?
const wave = (u, row) => row === (u + 1 >> 1 & 1);

export function buildModel() {
  const N = NX * NY * NZ, S = new Int8Array(N).fill(-1), tags = new Array(N), extra = new Set();
  let tag = 'body';
  const ok = (x, y, z) => y >= 0 && y < NY - 1 && Math.abs(x) < OX - 1 && z > -OZ && z < NZ - OZ - 1;
  const set = (x, y, z, c) => { if (!ok(x, y, z) || c === undefined) return; const i = id(x, y, z); S[i] = c; tags[i] = tag; };
  const box = (x0, x1, y0, y1, z0, z1, c) => { for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) set(x, y, z, typeof c === 'function' ? c(x, y, z) : c); };
  const blob = (cx, cy, cz, rx, ry, rz, c, p = 2) => {
    for (let x = Math.floor(cx - rx); x <= cx + rx; x++) for (let y = Math.max(0, Math.floor(cy - ry)); y <= cy + ry; y++) for (let z = Math.floor(cz - rz); z <= cz + rz; z++)
      if (Math.abs((x - cx) / rx) ** p + Math.abs((y - cy) / ry) ** p + Math.abs((z - cz) / rz) ** p <= 1) set(x, y, z, typeof c === 'function' ? c(x, y, z) : c);
  };
  // stack of rounded slices
  const lathe = (y0, y1, rx, rz, cz, p, c) => { for (let y = y0; y <= y1; y++) { const a = rx(y), b = rz(y), o = cz(y); for (let x = -22; x <= 22; x++) for (let z = -13; z <= 16; z++) if (Math.abs(x / a) ** p + Math.abs((z - o) / b) ** p <= 1) set(x, y, z, c(x, y, z, a, b, o)); } };

  // --- pear shaped body, sweater on top
  // steps along the wool, counted round from the middle of the chest, so the zigzag closes on itself
  const arc = []; { let px = 0, pz = 7.2, a = 0; for (let k = 0; k <= 600; k++) { const t = k / 600 * Math.PI, sx = Math.sin(t), cz = Math.cos(t), q = (Math.abs(sx / 11) ** 2.2 + Math.abs(cz / 7.2) ** 2.2) ** (-1 / 2.2), x = sx * q, z = cz * q; a += Math.hypot(x - px, z - pz); px = x; pz = z; arc.push(a); } }
  const wool = (x, z) => Math.round(arc[Math.round(Math.atan2(Math.abs(x), z) / Math.PI * 600)] / arc[600] * 28);
  const knit = (x, y, z, u) => {
    const hem = 8 + (Math.abs(x) > 10 ? 2 : Math.abs(x) > 8 ? 1 : 0);
    if (y < hem) return -1;
    if (y < hem + 2) return G;
    if (wave(u, y - 12)) return G;
    return R;
  };
  lathe(0, 18, prof([[0, 11.8], [1, 12.2], [3, 12.5], [5, 12.4], [7, 11.9], [9, 11.4], [11, 10.8], [13, 10.2], [15, 9.4], [17, 8.6], [18, 7.8]]),
    prof([[0, 6], [2, 6.8], [5, 7.1], [8, 7], [12, 7], [18, 6.6]]), () => 0, 2, (x, y, z, a, b) => {
      const c = knit(x, y, z, wool(x, z));
      if (c >= 0) { tag = 'sweater'; return c; }
      tag = 'body'; return z > 0 && Math.abs(x) <= (y < 1 ? 2 : y < 3 ? 3 : 4) ? T : B;
    });
  // cream belly pushing out from under the hem
  tag = 'body';
  blob(0, 5, 3.6, 5.2, 5.9, 6.2, (x, y) => y < 8 ? T : undefined, 2.1);

  // --- legs flopped out to the sides, hooves up front
  for (const s of [-1, 1]) {
    for (let k = 0; k <= 8; k++) blob(s * (9.5 + k * .28), 2.6, 2 + k * .9, 3.4, 4.2 - k * .2, 2.8, B);
    blob(s * 13.4, 1.9, 10.2, 2.6, 2.7, 2.6, K, 3);
    
  }
  // --- sleeves hanging in front, cuffs, arms, cloven front hooves
  for (const s of [-1, 1]) {
    const path = prof([[5, 7.2], [9, 8.6], [13, 9.2], [17, 7.4]]), pz = prof([[6, 8.6], [9, 7.6], [13, 4.8], [17, 1.6]]), pr = prof([[5, 2.7], [9, 3.05], [13, 3.2], [15, 2.9], [17, 2.2]]);
    tag = 'sweater';
    for (let y = 5; y <= 17; y++) for (let x = 0; x <= 15; x++) for (let z = -3; z <= 14; z++) {
      const cx = path(y), cz = pz(y), r = pr(y) + (y < 7 ? .4 : 0), low = 6 - (x > 7 ? 1 : 0);
      if (y < low || ((x - cx) / r) ** 2 + ((z - cz) / r) ** 2 > 1) continue;
      const u = z > cz - 1 ? Math.round(x - 9) : z;
      set(s * x, y, z, y < low + 2 ? G : wave(u, y - 12) || y === 9 || (y === 10 && u % 4 === 0) ? G : R);
    }
    tag = 'body';
    blob(s * 6.6, 4.5, 8.7, 2.3, 3.6, 2.3, (x, y) => y < 7 ? B : undefined, 4);
    const x0 = s < 0 ? -9 : 5;
    box(x0, x0 + 4, 0, 2, 7, 11, (x, y, z) => (z === 7 || z === 11) && (x === x0 || x === x0 + 4) ? undefined : K);
    for (let y = 0; y < 2; y++) set(x0 + 2, y, 11, -1);
  }

  // --- head: narrow at the crown, fat in the cheeks
  tag = 'body';
  lathe(16, 33, prof([[16, 7.6], [21, 7.7], [24, 7.6], [27, 7.2], [30, 6.3], [32, 5.2], [33, 3.6]]),
    prof([[16, 6.4], [19, 6.6], [23, 6.6], [27, 6.2], [30, 5.3], [32, 4.1], [33, 3]]), () => 0, 2.1, () => B);
  // --- cream muzzle
  blob(0, 20.8, 3.8, 7.6, 5.3, 6.4, (x, y, z) => z > 3 ? T : B, 2.3);

  // --- roll neck, dipping at the front
  tag = 'sweater';
  for (let y = 14; y <= 19; y++) for (let x = -12; x <= 12; x++) for (let z = -11; z <= 13; z++) {
    const m = 17.2 - z * .17, q = Math.abs(x / 8.8) ** 2.1 + Math.abs((z - .6) / 8) ** 2.1;
    if (Math.abs(y - m) <= 1.55 && q <= 1 - Math.abs(y - m) * .07) { if (z > 6 && y > 16) continue; set(x, y, z, G); }
  }

  // nothing of the candy box may show at the neck
  for (let y = 11; y <= 17; y++) for (let x = -8; x <= 8; x++) for (let z = -5; z <= 5; z++) if (Math.abs(x) + Math.abs(z) < 12 && (Math.abs(x) < 8 || Math.abs(z) < 4) && S[id(x, y, z)] < 0) set(x, y, z, y < 16 ? R : G);

  // --- the mouth: a cave cut into the muzzle, two proud front teeth and a tongue
  tag = 'teeth';
  const rows = { 23: [[-6, -5], [5, 6]], 22: [[-6, 6]], 21: [[-5, 5]], 20: [[-5, 5]], 19: [[-4, 4]], 18: [[-3, 3]] };
  const cave = new Set(), front = (x, y) => { for (let z = NZ - OZ - 2; z > -OZ; z--) if (S[id(x, y, z)] >= 0) return z; return 0; };
  const lips = {};
  for (const y in rows) for (const [a, b] of rows[y]) for (let x = a; x <= b; x++) {
    const f = lips[x + ',' + y] = front(x, +y);
    for (let z = Math.min(f, 7); z <= f; z++) cave.add(id(x, +y, z));
  }
  for (const i of cave) S[i] = -1;
  for (const i of cave) { const [x, y, z] = pos(i); for (const [a, b, c] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, -1]]) { const j = id(x + a, y + b, z + c); if (S[j] >= 0 && (S[j + NX * NY] >= 0 || cave.has(j + NX * NY))) { S[j] = K; tags[j] = 'teeth'; } } }
  const tz = 9;
  // the dark behind the grin is solid, no slits in the corners
  for (const i of cave) for (const d of [1, -1, NX, -NX]) for (const e of [NX * NY, d === 1 || d === -1 ? NX : 0, d === 1 || d === -1 ? -NX : 0]) if (e) { const j = i + d - (e === NX * NY ? e : -e); if (S[j] >= 0) extra.add(j); if (S[j] >= 0 && (S[j + NX * NY] >= 0 || cave.has(j + NX * NY))) { S[j] = K; tags[j] = 'teeth'; } }
  for (let x = -3; x <= 3; x++) { for (let z = 7; z <= tz; z++) set(x, 18, z, P); if (Math.abs(x) < 3) for (let z = 6; z <= 8; z++) set(x, 19, z, P); }
  for (const x of [-2, -1, 1, 2]) for (let y = 20; y <= 22; y++) { set(x, y, tz, W); extra.add(id(x, y, tz)); }

  // --- eyes: one enormous, one not, both looking at the nose
  tag = 'eyes';
  blob(-3.5, 29.2, 4.8, 3.6, 3.6, 3.5, (x, y) => (x === -2 || x === -1) && (y === 29 || y === 30) ? K : W, 2.1);
  blob(4.5, 28.9, 4.8, 2.35, 2.35, 3, (x, y) => (x === 3 || x === 4) && (y === 28 || y === 29) ? K : W, 2.3);
  // --- the nose
  tag = 'nose';
  blob(0, 24.9, 9.2, 3.7, 2.5, 3.1, R, 2.2);

  // --- droopy ears, pink inside
  tag = 'ears';
  const ear = [[6, 31.2], [8.5, 30.6], [11, 28.9], [13.5, 26.2], [13.8, 22.6], [13, 21.4], [10.6, 21.4], [8.6, 24.2], [6, 26.6]];
  const inner = [[7.4, 29.2], [9.5, 28.9], [12, 26.4], [12.7, 23.6], [12.6, 22.4], [11, 22.4], [9.6, 24.6], [7.4, 26.6]];
  for (const s of [-1, 1]) for (let x = 6; x <= 15; x++) for (let y = 20; y <= 32; y++) if (inPoly(ear, x, y)) {
    if (S[id(s * x, y, 0)] < 0 && (x < 8 || inPoly(inner, x, y))) set(s * x, y, 0, B);
    if (S[id(s * x, y, 1)] < 0) set(s * x, y, 1, inPoly(inner, x, y) ? P : B);
  }

  // --- one proud antler
  tag = 'antler';
  for (const [x0, x1, y0, y1] of [[-5, -3, 32, 33], [-7, -3, 33, 33], [-7, -2, 34, 34], [-2, -1, 34, 35], [-11, -5, 35, 35], [-14, -6, 36, 36], [-15, -13, 37, 37], [-15, -14, 38, 39], [-11, -10, 37, 40], [-7, -6, 37, 39], [-5, -4, 38, 38], [-4, -3, 39, 40]]) box(x0, x1, y0, y1, y0 > 36 || y1 > 36 || x0 === -2 ? 0 : -1, 0, T);
  // --- one antler that met a door frame
  for (const [x0, x1, y0, y1] of [[4, 6, 31, 32], [5, 8, 33, 33], [6, 10, 34, 34], [9, 11, 35, 35], [10, 12, 36, 36], [11, 12, 37, 37]]) box(x0, x1, y0, y1, -1, 0, T);
  set(11, 38, 0, T); set(12, 38, -1, T); set(12, 39, -1, T);
  // --- fairy lights he is caught in: one unbroken wire, each bulb touching it
  for (const [x, y] of [[6, 34], [7, 33], [8, 32], [9, 32], [10, 31], [11, 30], [12, 29], [13, 28], [14, 27], [14, 26], [14, 25],
    [8, 34], [9, 35], [10, 36], [11, 36], [12, 36], [12, 35], [12, 34], [12, 33]]) set(x, y, 1, G);
  for (const [x, y, c] of [[8, 30, Y], [15, 27, R], [14, 23, G], [8, 36, R], [13, 36, Y], [12, 31, G]]) box(x, x + 1, y, y + 1, 1, 2, c);

  // --- back: stub of a tail
  tag = 'body';
  blob(0, 4.4, -8.6, 1.7, 1.7, 2, (x, y, z) => z <= -10 || y < 4 ? T : B, 3);

  // --- the tree that slid sideways in the wash, one cube proud of the wool
  tag = 'sweater';
  for (const [x, y] of [[-1, 8], [-1, 9], [0, 9], [1, 9], [2, 9], [3, 8], [-4, 10], [-3, 10], [-2, 10], [-1, 10], [0, 10], [1, 10], [2, 10], [-2, 11], [-1, 11], [0, 11], [1, 11], [-2, 12], [-1, 12], [0, 12], [1, 12], [2, 12], [0, 13], [1, 13], [0, 14], [1, 14], [2, 14], [1, 15]]) { const z = Math.max(8, front(x, y) + 1); set(x, y, z, Y); extra.add(id(x, y, z)); }

  // === keep the skin only
  const col = new Int8Array(N).fill(-1), part = {}, D = [1, -1, NX, -NX, NX * NY, -NX * NY];
  for (let i = 0; i < N; i++) if (S[i] >= 0) {
    const y = pos(i)[1];
    if (y === 0 || extra.has(i) || D.some(d => S[i + d] < 0)) { col[i] = S[i]; part[i] = tags[i]; }
  }
  // the model sits on the ground: what no air can reach (the sole) is not needed
  const air = new Uint8Array(N), st = [0]; air[0] = 1;
  while (st.length) { const i = st.pop(), [x, y, z] = pos(i); for (const [a, b, c] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) { const X = x + a + OX, V = y + b, Z = z + c + OZ; if (X < 0 || V < 0 || Z < 0 || X >= NX || V >= NY || Z >= NZ) continue; const j = X + NX * (V + NY * Z); if (air[j]) continue; air[j] = 1; if (col[j] < 0) st.push(j); } }
  for (let i = 0; i < N; i++) if (!air[i] && col[i] >= 0) { col[i] = -1; delete part[i]; }
  const put = (x, y, z, c, t) => { const i = id(x, y, z); col[i] = c; part[i] = t; };
  // --- the zipper, straight down the back
  for (let y = 7; y <= 28; y++) for (let x = -1; x <= 1; x++) for (let z = -13; z < -5; z++) if (col[id(x, y, z)] >= 0) put(x, y, z, x ? K : y & 1 ? Y : W, 'zipper');
  const back = y => { for (let z = -13; z < 0; z++) if (col[id(0, y, z)] >= 0) return z; };
  { const z = back(25) - 1; for (const [x, y] of [[0, 26], [0, 25], [-1, 24], [1, 24], [-1, 23], [0, 23], [1, 23]]) put(x, y, z, Y, 'zipper'); }

  // --- candy box in the body: somebody is standing in there. Its edges are left open by one cube (the sides still
  // meet, so it is closed), which gives it soft corners and saves 150 cubes
  for (let x = -7; x <= 7; x++) for (let y = 0; y <= 17; y++) for (let z = -4; z <= 4; z++)
    if ((Math.abs(x) === 7) + (y === 0 || y === 17) + (Math.abs(z) === 4) === 1) put(x, y, z, ((x + y + z + 60) % 6) < 3 ? R : W, 'lining');
  // --- the lonely jingle bell where a brain should be
  for (let x = -1; x <= 1; x++) for (let z = -2; z <= 0; z++) { const e = Math.abs(x) + Math.abs(z + 1); for (let y = 23; y <= 25; y++) put(x, y, z, Y, 'bell'); if (e < 2) put(x, 26, z, Y, 'bell'); if (!e) { put(x, 22, z, K, 'bell'); put(x, 27, z, Y, 'bell'); } }
  return { col, part };
}
