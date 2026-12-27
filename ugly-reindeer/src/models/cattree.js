// A wrecked Christmas tree with an enormous smug ginger cat bursting out of the top.
import { kit } from './kit.js';
export const HEXES = { 1: 0xf58420 };
const B = 0, O = 1, R = 2, G = 3, Y = 4, W = 5, K = 6, P = 7;
export function build() {
  const k = kit();
  // --- pot
  k.tag('pot');
  k.lathe(0, 3, y => y > 1 ? 10 : 8.6, y => y > 1 ? 6.6 : 5.6, () => 0, 5, () => B);
  // --- stepped tiers, leaning to the right as they go up; the lowest rows of each tier are ragged teeth
  const tier = (y0, y1, cx, cz, ax, az, bx, bz, teeth, snow) => {
    for (let y = y0; y <= y1; y++) {
      const t = Math.floor((y - y0) / 2) * 2 / (y1 - y0), a = ax + (bx - ax) * t, b = az + (bz - az) * t;
      for (let x = -21; x <= 21; x++) for (let z = -12; z <= 14; z++) {
        const u = (x - cx) / a, v = (z - cz) / b, q = Math.abs(u) ** 2.4 + Math.abs(v) ** 2.4;
        if (q > 1) continue;
        const s = Math.sin(Math.atan2(v, u) * teeth + y0);
        if (y < y0 + 2 && q > .62 && s < (y === y0 ? .35 : -.45)) continue;
        k.set(x, y, z, snow && y === y0 + 2 + (s > .2 ? 0 : 1) && q > .8 && s > -.1 && s < .75 ? W : G);
      }
    }
  };
  k.tag('tree');
  tier(3, 11, 0, 0, 15.6, 8.4, 11, 6.6, 9, true);
  tier(10, 18, 1, 0, 13, 7.6, 9.6, 6.4, 8, true);
  tier(18, 26, 2, -2, 10.5, 5.4, 7, 4, 7, true);
  tier(25, 36, 4, -3, 6.5, 3, 2, 1.6, 5, true);
  // --- garland sagging round the tiers
  k.tag('garland');
  const wrap = (y0, sag, turns, ph) => {
    const hits = [];
    for (let a = 0; a < 1080; a++) { const t = a / 1080 * Math.PI * 2, y = Math.round(y0 + Math.sin(t * turns + ph) * sag); for (let r = 24; r > 4; r -= .25) { const x = Math.round(Math.cos(t) * r), z = Math.round(Math.sin(t) * r); if (k.at(x, y, z) >= 0) { hits.push([x, y, z, Math.floor(a / 45) % 2 ? Y : W]); break; } } }
    for (const [x, y, z, c] of hits) for (const d of [0, 1]) if (k.at(x, y + d, z) >= 0) k.set(x, y + d, z, c);
  };
  wrap(7, 1.4, 3, .5); wrap(14, 1.2, 3, 2); wrap(22, 1, 2, 1);
  // --- the cat's round behind out of the back, tail from it round the left side
  k.tag('cat');
  k.blob(1, 14.5, -5, 6.8, 6, 5.6, (x, y) => y === 17 || y === 13 ? B : O, 2.2);
  
  for (const s of [-1, 1]) { k.blob(1 + s * 6, 8.5, -7, 2.4, 2.4, 2.8, W, 2.5); k.box(1 + s * 6 - 1, 1 + s * 6 + 1, 8, 9, -9, -9, P); }
  k.tag('tail');
  const T = [[-1, 17, -8], [-8, 14, -8], [-14, 9, -6], [-18, 7, -2], [-18.6, 9, 4], [-18, 14, 6], [-17, 18, 5], [-14.5, 20, 5]];
  for (let i = 0; i < T.length - 1; i++) for (let q = 0; q < 1; q += .1) { const p = T[i].map((v, j) => v + (T[i + 1][j] - v) * q), n = i + q; k.blob(p[0], p[1], p[2], 2, 2, 2, n > 6 ? W : Math.floor(n * 2.2) % 2 ? B : O); }
  // --- body and enormous head
  k.tag('cat');
  k.blob(0, 17, 2.5, 9.4, 5.5, 6.4, (x, y, z) => z > 7 && Math.abs(x) < 6 ? W : O, 2.2);
  for (const s of [-1, 1]) {                                            // ears
    for (let y = 30; y <= 38; y++) { const h = (38 - y) * .5 + .6, c = s * (9.6 + (y - 30) * .22); for (let x = -17; x <= 17; x++) if (Math.abs(x - c) <= h) for (let z = 2; z <= 4; z++) k.set(x, y, z, z === 4 && y < 37 && Math.abs(x - c) <= h - 1.3 ? P : O); }
  }
  k.blob(0, 25, 3.8, 14.2, 8.8, 6, (x, y, z) => {
    if (z > 2 && y > 28 && (Math.abs(x) < 1.5 || Math.abs(Math.abs(x) - 4) < 1)) return B;
    if (Math.abs(x) > 11 && (y === 24 || y === 27)) return B;
    if (z < 0 && y % 4 === 0) return B;
    return O;
  }, 2.3);
  // muzzle
  for (const s of [-1, 1]) k.blob(s * 4, 21, 8, 5.6, 3.9, 4.2, W, 2.2);
  k.blob(0, 17.6, 7.5, 5, 2.4, 3.4, W, 2.4);
  k.tag('mouth');
  k.decal(-8, 22, [
    '              666',
    '66           6666',
    '666         666  ',
    ' 66666666666666  ',
    '  666666666666   ',
    '    77777666     ']);
  k.decal(2, 19, ['55', '55', '55'], 1);
  k.tag('nose'); k.decal(-2, 25, ['77777', ' 777 '], 1);
  k.tag('eyes');
  for (const x of [-10, 3]) {
    k.decal(x, 27, ['44466444', '44466444', ' 446644 ']);
    k.decal(x, 30, [' 111111 ', '11111111', '66666666'], 1);
  }
  k.tag('whiskers');
  for (const s of [-1, 1]) for (const [y, d] of [[24, .3], [21, -.1]]) for (let x = 10; x <= 19; x++) { const v = Math.round(y + (x - 11) * d); k.set(s * x, v, 8, W, true); k.set(s * x, Math.round(y + (x - 12) * d), 7, W, true); }
  // --- crooked star
  k.tag('star');
  const cx = 1.5, cy = 34.6, pts = []; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - .22, q = i % 2 ? 2.9 : 6.6; pts.push([cx + Math.sin(a) * q, cy + Math.cos(a) * q]); }
  const inside = (x, y) => { let c = false; for (let i = 0, j = 9; i < 10; j = i++) { const [a, b] = pts[i], [d, e] = pts[j]; if ((b > y) !== (e > y) && x < (d - a) * (y - b) / (e - b) + a) c = !c; } return c; };
  for (let x = -7; x <= 10; x++) for (let y = 27; y <= 40; y++) if (inside(x, y)) k.box(x, x, y, y, 7, Math.hypot(x - cx, y - cy) < 2.4 ? 9 : 8, Y);
  // --- ornaments
  k.tag('balls');
  for (const [x, y, z, r, c] of [[-3, 6, 9, 2.6, P], [6, 5.5, 9, 2.6, R], [4, 12, 8.6, 2, Y], [-12, 5, 4, 2, Y], [1, 24, -7, 2, P], [6, 29, -6, 2, R]]) { k.blob(x, y, z, r, r, r, c); k.set(Math.round(x), Math.round(y + r), Math.round(z), W); }
  // --- paws: left one flopped over a tier, right one holding a cracked ornament
  k.tag('paws');
  for (let q = 0; q <= 1; q += .1) k.blob(-7 - q * 2.5, 17 - q * 5, 6 + q * 3, 2.8, 2.8, 2.6, Math.floor(q * 5) % 2 ? B : O);
  k.blob(-9.5, 10.5, 9.6, 3.6, 2.9, 2.8, W, 2.6);
  k.box(-11, -11, 8, 9, 12, 12, K); k.box(-8, -8, 8, 9, 12, 12, K);
  for (let q = 0; q <= 1; q += .1) k.blob(7 + q * 7, 15 - q * 5, 6 + q * 2, 2.7, 2.7, 2.6, Math.floor(q * 5) % 2 ? B : O);
  k.tag('balls');
  k.blob(16, 14, 9.5, 4.2, 4.2, 3.2, R); k.box(15, 17, 18, 19, 9, 10, Y);
  k.decal(14, 17, ['  6  ', ' 66  ', '  66 ', '   66', '  66 ']);
  k.tag('paws');
  k.blob(15.5, 9.6, 9.5, 4.2, 2.2, 3, W, 2.6);
  for (const x of [12, 15, 18]) k.box(x, x + 1, 9, 11, 12, 12, W);
  return k.finish([2, 5]);
}
