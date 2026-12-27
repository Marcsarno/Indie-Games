// A blissed-out surfer snowman in a hot tub that is slowly killing him.
import { kit, prof } from './kit.js';
const B = 0, T = 1, R = 2, G = 3, O = 4, W = 5, K = 6, A = 7;
export const HEXES = { 4: 0xff8a14, 7: 0x35b6ee };
export function build() {
  const k = kit(), one = () => 1;
  // a fat tube along a list of [x, y, z, r]
  const tube = (pts, c) => { for (let i = 1; i < pts.length; i++) for (let t = 0; t <= 1; t += .1) { const p = pts[i - 1].map((v, j) => v + (pts[i][j] - v) * t); k.blob(p[0], p[1], p[2], p[3], p[3], p[3], c); } };

  // --- the tub: staves, two hoops, a fat rim
  k.tag('tub');
  const tr = y => 11.6 + y * .34, tz = y => 7.6 + y * .28;
  k.lathe(0, 10, y => tr(y) + (y === 1 ? .8 : 0), y => tz(y) + (y === 1 ? .8 : 0), one, 2.2, (x, y) => y === 1 ? T : B);
  // the warning nobody read
  ['0000000000000', '0505055505550', '0505050500500', '0555050500500', '0505050500500', '0505055500500', '0000000000000'].forEach((row, j) => [...row].forEach((c, i) => { const x = i - 11, z = k.front(x, 9) + 1; for (let q = z - 4; q <= z; q++) k.set(x, 8 - j, q, c === '5' ? W : R); }));
  // everything from the rim up is drawn two cubes high and lowered
  const { set, at, front } = k;
  k.set = (x, y, z, c, keep) => set(x, y - 2, z, c, keep); k.at = (x, y, z) => at(x, y - 2, z); k.front = (x, y) => front(x, y - 2);
  k.lathe(12, 13, () => 15.8, () => 11.4, one, 2.2, T);
  k.tag('water');
  k.lathe(13, 13, () => 13.8, () => 9.4, one, 2.2, (x, y, z) => (x * 7 + z * 11 + 200) % 13 === 0 ? W : A);
  // foam at the rim, and hot water slopping over it
  for (const [x, z, r] of [[12, -6, 2.6], [9, 8, 2.2], [4, 10, 1.8], [-4, 10, 1.8]]) k.blob(x, 14, z, r, r * .8, r, W);
  for (const [x, w, y] of [[4, 3, 9], [9, 2, 5]]) for (let i = x; i < x + w; i++) for (let v = y + (i === x ? 1 : 0); v <= 14; v++) k.set(i, v, (v > 11 ? 13 : 12) - (i > 8 ? 1 : 0), v === 14 ? W : A, true);
  // --- melting body and its puddle
  k.tag('body');
  k.blob(0, 13, .8, 11.6, 2.4, 8.8, W, 2.3);
  k.lathe(12, 19, prof([[12, 10.6], [15, 10.4], [19, 10]]), prof([[12, 8], [19, 7.2]]), () => .4, 2.5, W);
  // --- head: sagging to one side
  const rx = prof([[17, 9.2], [20, 10.1], [23, 10.2], [26, 9.6], [29, 8.4], [32, 6.6], [34, 3.6]]), rz = prof([[17, 7.4], [21, 8.2], [25, 8], [29, 7], [32, 5.6], [34, 3]]);
  for (let y = 17; y <= 34; y++) { const cx = -(y - 17) * .09; for (let x = -13; x <= 13; x++) for (let z = -10; z <= 12; z++) if (Math.abs((x - cx) / rx(y)) ** 2.15 + Math.abs((z - .4) / rz(y)) ** 2.15 <= 1) k.set(x, y, z, W); }

  k.box(-8, 8, 14, 20, -5, 5, W);

  // --- scarf with a tail over the back
  k.tag('scarf');
  k.lathe(14, 16, () => 11, () => 8.7, () => .5, 2.4, (x, y) => (Math.abs(x) + 30) % 6 < 2 && y !== 16 && Math.abs(x) > 3 ? G : R);
  // drips running over it
  k.tag('body');
  for (const [x, a, b] of [[-8, 14, 19], [-7, 16, 19], [6, 15, 18], [7, 13, 18], [-3, 25, 25]]) for (let y = a; y <= b; y++) { const z = k.front(x, y); if (z !== null) k.set(x, y, z + 1, W, true); }
  for (const [x, a] of [[-6, 14], [-1, 15], [5, 13]]) for (let y = a; y <= 18; y++) for (let z = -13; z < 0; z++) if (k.at(x, y, z) >= 0) { k.set(x, y, z - 1, W, true); break; }

  // --- the grin
  k.tag('mouth');
  k.decal(-9, 22, ['66            66', ' 66666666666666 ', ' 65555555555556 ', '  666666666666  ', '   6622226666   ', '     2222       ']);
  // --- shades
  k.tag('shades');
  k.decal(-10, 29, ['666666666666666666', '6655666  6655666  '.replace(/  $/, '66'), '6556666  6556666 6'.replace(/ 6$/, '66'), '6666666  666666666', ' 66666    666666  '], 1);
  for (const s of [-1, 1]) for (let z = -5; z <= 5; z++) for (let x = 12; x > 5; x--) if (k.at(s * x, 29, z) >= 0) { k.box(Math.min(s * (x + 1), s * x), Math.max(s * (x + 1), s * x), 28, 28, z, z, K); break; }
  // --- carrot that has given up
  k.tag('nose');
  tube([[-1, 26, 8, 2], [-.5, 26.2, 11, 2], [1, 25.4, 13.4, 1.8], [3, 23.4, 14.2, 1.5], [4.4, 21, 14.2, 1.2], [5, 19, 14, .8]], O);

  // --- tiny top hat sliding off
  k.tag('hat');
  for (let x = -1; x <= 13; x++) for (let z = -6; z <= 6; z++) for (let j = 0; j <= 6; j++) {
    const cx = 5.2 + j * .35, r = j < 1 ? 5 : 3.3, y = 32 + j - Math.round((x - 5) * .35);
    if (((x - cx) / r) ** 2 + (z / r) ** 2 <= 1) k.set(x, y, z, j === 1 || j === 2 ? R : K);
  }

  // --- arms over the rim
  k.tag('body');
  tube([[-9, 16, 0, 2.6], [-14, 16.4, 1, 2.5], [-17.4, 14.6, 2, 2.2], [-18.2, 11, 2.6, 1.9], [-18.2, 10, 3, 2.1]], W);
  for (const z of [1, 3, 5]) k.box(-19, -18, 7 + (z === 3 ? -1 : 0), 8, z, z, W);
  tube([[9, 16, 0, 2.6], [14, 16, 2, 2.5], [17, 16, 5, 2.5]], W);
  // --- coconut cocktail
  k.tag('drink');
  k.blob(16, 20.5, 6, 3.6, 3.6, 3.6, (x, y) => y > 22 ? undefined : y === 22 ? W : B, 2.2);
  k.blob(16, 22, 6, 2.6, .6, 2.6, A);
  k.box(17, 17, 22, 29, 5, 5, T);
  for (let j = 0; j < 4; j++) for (let x = -5; x <= 5; x++) for (let z = -5; z <= 5; z++) if (Math.hypot(x, z) <= 4.6 - j * 1.25) k.set(16 + x, 27 + j, 5 + z, Math.floor((Math.atan2(z, x) + Math.PI + .39) / (Math.PI / 4)) % 2 ? G : R);
  for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) if (Math.hypot(x, y) < 2.6) k.set(13 + x, 23 + y, 8, x === 0 && y === 0 ? W : O, true);
  k.tag('body');
  for (const y of [17, 19]) k.box(14, 18, y, y, 9, 10, W);

  // --- the duck, supervising from the rim
  k.tag('duck');
  k.blob(-13, 16, 8, 3.4, 2.4, 3, O, 2.4); k.box(-17, -16, 17, 18, 7, 9, O);
  k.blob(-12, 20, 9.4, 2.7, 2.6, 2.6, O, 2.4);
  k.box(-12, -10, 19, 19, 12, 13, R);
  k.set(-13, 21, 11, K, true); k.set(-10, 21, 11, K, true);

  // --- towel over the back
  k.tag('towel');
  for (let x = -4; x <= 4; x++) { let e = 0; for (let y = 14; y >= 5; y--) { for (let z = -13; z < 0; z++) if (k.at(x, y, z) >= 0 && y < 14) { e = Math.min(e, z - 1); break; } if (y < 14) k.set(x, y, Math.max(-12, e), y === 7 || y === 9 ? W : G, true); } k.box(x, x, 14, 14, -12, -9, G); }
  return k.finish([2, 5]);
}
