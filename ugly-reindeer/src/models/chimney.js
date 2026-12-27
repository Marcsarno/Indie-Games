// Santa, stuck: a crooked brick chimney with two fat red legs waving out of the top.
import { kit } from './kit.js';
const B = 0, T = 1, R = 2, G = 3, Y = 4, W = 5, K = 6, P = 7;
export const HEXES = { 0: 0xb5532a };
export function build() {
  const k = kit();
  // --- snowy tiled roof: a ridge running left to right, thick snow on the eaves, icicles
  k.tag('roof');
  k.box(-12, 12, 0, 1, -6, 7, T);
  for (let x = -13; x <= 13; x++) for (let z = -7; z <= 8; z++) {
    const h = 3 - Math.round(Math.abs(z) * .24), row = Math.floor((z + 12) / 3), seam = (z + 12) % 3 === 0 || (x + 30 + (row % 2) * 2) % 5 === 0;
    const drift = Math.sin(x * .55 + 1) * 1.6 + Math.sin(x * .23) * 1.2, snow = z > 6.6 + drift * .3 || z < -6 || Math.abs(x) > 11.5 + Math.sin(z * .9);
    for (let y = 1; y <= h; y++) k.set(x, y, z, snow ? W : seam ? K : R);
    if (snow && z < 8 && Math.abs(x) < 13) k.set(x, h + 1, z, W);
  }
  for (const [x, n] of [[-12, 2], [-8, 1], [-4, 2], [5, 1], [9, 2]]) k.box(x, x + n - 1, 0, 0, 8, 8, W);
  for (const x of [-12, -7, 0, 6, 11]) k.box(x, x + 1, 0, 0, -7, -7, W);

  // --- the chimney, leaning a little to the right as it goes up
  k.tag('brick');
  const lean = y => Math.round((y - 11) * .13);
  const brick = (x, y, u, side) => { const row = Math.floor(y / 3); return y % 3 === 0 || (u + 60 + (row % 2) * 3) % 6 === 0 ? T : (row * 7 + Math.floor((u + 60 + (row % 2) * 3) / 6) * 5 + side) % 9 === 0 ? R : B; };
  for (let y = 2; y <= 18; y++) { const o = lean(y); k.box(-9 + o, 9 + o, y, y, -5, 5, (x, _, z) => Math.abs(z) === 5 ? brick(x, y, x - o, 0) : brick(x, y, z + 2, 3)); }
  k.box(-10, 12, 18, 18, -6, 6, T);
  k.box(-11, 13, 19, 21, -7, 7, (x, y, z) => { const u = Math.abs(z) === 7 ? x : z + 2; return (u + 60 + (y > 21 ? 3 : 0)) % 6 === 0 ? T : B; });

  // --- lumpy snow on the crown, sagging over the edge
  k.tag('snow');
  const sag = u => 21.6 - 1.5 * Math.sin(u * .6 + .7) - .9 * Math.sin(u * 1.3);
  for (let x = -13; x <= 15; x++) for (let z = -9; z <= 9; z++) {
    const q = Math.abs((x - 1) / 12.9) ** 5 + Math.abs(z / 8.6) ** 5; if (q > 1) continue;
    const edge = Math.abs(z) > 7 || x < -11 || x > 13, top = 23 + (Math.sin(x * .7) + Math.cos(z * .8 + x * .3) > .5 ? 1 : 0) - (q > .75 ? 1 : 0);
    for (let y = edge ? Math.max(20, Math.round(sag(Math.abs(z) > 7 ? x : z))) : 21; y <= top; y++) k.set(x, y, z, W);
  }

  // --- the sack, squeezed out on the right, presents popping from its mouth
  k.tag('sack');
  k.blob(12.5, 24.5, -1, 5.4, 4.6, 4.6, G, 2.4);
  k.blob(15.5, 21.5, 1, 3.4, 3.6, 3.4, G);
  
  const gift = (x0, x1, y0, y1, z0, z1, c, r) => { const mx = x0 + x1 >> 1, mz = z0 + z1 >> 1; k.box(x0, x1, y0, y1, z0, z1, (x, y, z) => x === mx || z === mz ? r : c); k.box(mx - 2, mx - 1, y1 + 1, y1 + 1, mz, mz, r); k.box(mx + 1, mx + 2, y1 + 1, y1 + 1, mz, mz, r); };
  gift(14, 18, 25, 29, -3, 1, Y, R);
  gift(9, 13, 27, 31, -6, -2, P, W);

  // --- two fat trouser legs in a V
  const boot = (cx, cy, s, a, hole) => {
    const c = Math.cos(a), n = Math.sin(a);
    for (let x = -22; x <= 22; x++) for (let y = 25; y <= 40; y++) for (let z = -5; z <= 7; z++) {
      const dx = (x - cx) * s, dy = y - cy, u = dx * c + dy * n, v = dy * c - dx * n, w = z - 1;
      const foot = v > -3 && v <= 3.4 && Math.abs((u - 2) / 6) ** 3 + Math.abs(w / 2.95) ** 3 + (v < 0 ? Math.abs(v / 4) ** 3 : 0) <= 1, shaft = v > -4.5 && v <= 0 && Math.abs(u / 3.9) ** 3 + Math.abs(w / 2.95) ** 3 <= 1;
      const heel = v > 3 && v <= 4.4 && u < .6 && u > -4 && Math.abs(w) < 2.5;
      if (heel) k.set(x, y, z, K); else if (foot) k.set(x, y, z, v > 2.4 ? T : K); else if (shaft) k.set(x, y, z, K);
    }
    if (hole) { const tx = cx + s * (7.6 * c), ty = cy + 7.6 * n; k.blob(tx - s * 1.4, ty, 2, 2.4, 3.1, 3, T, 3); k.blob(tx + s * .8, ty + .2, 2.4, 2.7, 2.6, 2.7, P, 2.4); }
  };
  const leg = (x0, x1, y1) => { for (let q = 0; q <= 24; q++) { const t = q / 24; k.blob(x0 + (x1 - x0) * t, 21 + (y1 - 21) * t, 1, 4.4 - t * .2, 3, 3.4 - t * .2, R); } };
  k.tag('legs'); leg(-4.5, -11, 30); leg(2, 7, 30);
  k.tag('boots'); boot(-12.4, 35.6, -1, .08); boot(7.6, 35.3, 1, -.22, true);
  k.tag('legs');
  k.blob(-11.6, 31, 1, 5.4, 1.7, 3.95, W, 2.6); k.blob(7, 30.8, 1, 5.4, 1.7, 3.95, W, 2.6);
  // buckles and a shine
  k.tag('boots');
  for (const [x, y] of [[-14, 35], [5, 35]]) k.decal(x, y, ['44444', '46664', '44444'], 1);
  k.decal(-18, 37, ['55', '5 ']); k.decal(9, 36, ['55']);

  // --- the wreath and its bow
  k.tag('wreath');
  for (let x = -5; x <= 5; x++) for (let y = 3; y <= 12; y++) { const d = Math.hypot(x, y - 7.6); if (d > 1.9 && d < 5.1) { k.set(x, y, 6, G); if (d > 2.4 && d < 4.6) k.set(x, y, 7, (x * 5 + y * 3 + 90) % 11 === 0 ? Y : G); } }
  ['22     22', '222   222', '222222222', '222 2 222', '  22 22  ', '  2   2  '].forEach((r, j) => [...r].forEach((c, i) => c === '2' && k.box(i - 4, i - 4, 7 - j, 7 - j, 8, 8, i === 4 ? Y : R)));

  // --- the sign: FULL, hanging crooked
  k.tag('sign');
  const F = [['111', '1  ', '11 ', '1  ', '1  '], ['1 1', '1 1', '1 1', '1 1', '111'], ['1  ', '1  ', '1  ', '1  ', '111'], ['1  ', '1  ', '1  ', '1  ', '111']];
  for (let x = -8; x <= 8; x++) { const i = Math.min(3, Math.floor((x + 8) / 4)), dy = [1, 1, 0, 0][i], cx = (x + 7) % 4; for (let y = 0; y < 7; y++) { const ink = x > -8 && x < 8 && cx < 3 && y > 0 && y < 6 && F[Math.min(3, (x + 7) >> 2)][5 - y][cx] === '1'; k.box(x + 1, x + 1, 12 + y + (x > 0 ? 0 : 1), 12 + y + (x > 0 ? 0 : 1), 6, 7, ink ? K : W); } }

  // --- fairy lights swagged round the crown
  k.tag('lights');
  const C = [R, Y, G, P]; let q = 0;
  for (let x = -11; x <= 12; x += 5) { const c = C[q++ % 4]; k.box(x, x + 1, 19, 21, 8, 9, c); k.box(x, x + 1, 19, 20, -8, -8, C[(q + 1) % 4]); }
  for (let z = -5; z <= 5; z += 4) { k.box(-12, -12, 19, 20, z, z + 1, C[q % 4]); k.box(14, 14, 19, 20, z, z + 1, C[q++ % 4]); }

  // --- round the back: a very startled owl on a ledge
  k.tag('owl');
  k.box(-4, 4, 6, 6, -8, -6, K);
  k.blob(0, 11, -7, 4.2, 4.6, 2.6, (x, y, z) => Math.abs(x) > 2 && y < 12 ? K : y < 10 && (x + y) % 2 ? T : W, 2.6);
  for (const s of [-1, 1]) { k.box(s * 3, s * 3, 15, 16, -7, -6, W); k.box(s * 2 - 1, s * 2 + 1, 11, 13, -9, -9, Y); k.set(s * 2, 12, -9, K); k.box(s * 2, s * 2, 7, 7, -9, -8, Y); }
  k.box(0, 0, 10, 11, -10, -9, R);
  return k.finish();
}
