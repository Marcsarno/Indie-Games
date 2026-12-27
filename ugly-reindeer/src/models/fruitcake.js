// The Fruitcake From 1987: grumpy old loaf with dentures, a monocle and a burnt-out candle.
import { kit, prof } from './kit.js';
const B = 0, T = 1, R = 2, G = 3, Y = 4, W = 5, K = 6, P = 7;
export const HEXES = {};
export function build() {
  const k = kit(), zero = () => 0, front = (x, y) => k.front(x, y) ?? 0;
  const RX = prof([[2, 12.6], [5, 13.2], [12, 13.3], [20, 12.8], [24, 11.6], [26, 9.4]]), RZ = prof([[2, 6.7], [5, 7.1], [12, 7.2], [20, 6.9], [24, 6.2], [26, 4.4]]);
  const rim = (a, y) => { const p = 2.3, c = Math.sin(a), s = Math.cos(a), q = (Math.abs(c / RX(y)) ** p + Math.abs(s / RZ(y)) ** p) ** (-1 / p); return [c * q, s * q]; };   // a = 0 is the front, + goes to the viewer's right
  // --- paper doily, scalloped edge
  k.tag('body');
  for (let y = 0; y < 2; y++) for (let x = -20; x <= 20; x++) for (let z = -12; z <= 13; z++) {
    const a = Math.atan2(x / 17.4, z / 9.4), q = Math.hypot(x / 17.4, z / 9.4), lobe = Math.cos(a * 14);
    if (q <= (y ? .95 + .06 * lobe : .8)) k.set(x, y, z, y && q > .86 && lobe > -.1 ? W : T);
  }
  // --- the loaf, nutty here and there
  k.lathe(2, 24, RX, RZ, zero, 2.3, (x, y, z) => (x * 7 + y * 13 + z * 5 + 400) % 23 === 0 ? T : B);
  // --- icing cap with uneven drips: [angle, half width, lowest y]
  k.tag('icing');
  const drips = [[-.95, .2, 13], [-1.45, .16, 18], [1.02, .17, 17], [1.5, .2, 11], [2.05, .17, 17], [-2.0, .2, 12], [-2.55, .15, 18], [2.6, .17, 13]];
  k.lathe(11, 26, y => RX(y) + .9, y => RZ(y) + .9, zero, 2.3, (x, y, z, a, b) => {
    if (y >= 24) return W;
    const t = Math.atan2(x / a, z / b);
    for (const [d, w, low] of drips) if (Math.abs(t - d) < w && y >= low && Math.abs(x / a) ** 2.3 + Math.abs(z / b) ** 2.3 > .72) return W;
  });
  // --- candied fruit sticking out all round: [angle, y, radius, colour]
  k.tag('fruit');
  for (const [a, y, r, c] of [[-1.12, 8, 2.5, R], [-.88, 4, 2.1, G], [-1.5, 4.5, 2.2, Y], [-1.6, 13, 2.4, G], [-.72, 11.5, 1.7, Y], [.86, 3.6, 2, Y], [1.25, 19.5, 2, G], 
    [1.75, 5, 2.4, R], [1.95, 12, 2.3, Y], [2.3, 7, 2.4, G], [2.3, 19, 1.9, R], [2.75, 4.5, 2.1, Y], [-1.95, 7, 2.4, Y], [-2.4, 5, 2.4, G], [-2.75, 9.5, 2, Y], [-1.75, 20, 1.9, R]]) { const [x, z] = rim(a, y); k.blob(x, y, z, r, r, r, c, 2.6); }

  // --- the back: a slice somebody cut in 1987 and regretted
  k.tag('body');
  for (let y = 2; y <= 22; y++) for (let x = -7; x <= 7; x++) for (let z = -12; z <= -6; z++) k.set(x, y, z, z < -6 ? -1 : Math.abs(x) === 7 ? T : y > 11 ? K : y === 11 ? W : [T, R, T, T, G, T, Y, T, T][((x + 7 >> 1) * 5 + (y >> 1) * 7) % 9]);
  // cobweb strung across the hole
  k.tag('icing');
  for (let y = 12; y <= 22; y++) for (let x = -6; x <= 6; x++) { const u = x + 6, v = 22 - y; if (u === 0 || v === 0 || u === v || [4, 8, 12].includes(u + v)) k.set(x, y, -7, W); }

  // --- the mouth: a frowning cave, false teeth with a gap
  k.tag('teeth');
  const M = { 11: [-4, 4], 10: [-6, 6], 9: [-7, 7], 8: [-8, 8], 7: [-8, 8], 6: [-9, 9], 5: [-9, 9], 4: [-9, 9], 3: [-8, 8] }, F = {};
  const gone = (x, y) => y < 5 && Math.abs(x) < 6 - (4 - y) * 1 && y < 3;
  for (const y in M) for (let x = M[y][0]; x <= M[y][1]; x++) if (!gone(x, +y)) F[x + ',' + y] = front(x, +y);
  for (const s in F) { const [x, y] = s.split(',').map(Number), f = F[s]; for (let z = 6; z <= f; z++) k.set(x, y, z, -1); for (let z = 3; z <= 5; z++) k.set(x, y, z, K); }
  const top = x => Math.abs(x) <= 4 ? 11 : Math.abs(x) <= 6 ? 10 : Math.abs(x) <= 7 ? 9 : 8;
  for (let x = -7; x <= 7; x++) { const f = F[x + ',' + 8]; for (let q = 0; q <= 2; q++) { k.set(x, top(x), f - q + 1, P); if (x !== 1 && x !== 2) for (let j = 1; j <= 3; j++) k.set(x, top(x) - j, f - q + 1, W); } }
  for (let x = -6; x <= 6; x++) { const f = F[x + ',4']; if (![-5, -4, 0, 4].includes(x)) for (let q = 0; q <= 2; q++) for (let y = 3; y <= 4; y++) k.set(x, y, f - q, W); }

  // --- eyes: one bulging, one squinting behind the monocle
  k.tag('eyes');
  k.decal(-9, 19, [' 55555 ', '5555555', '5556655', '5556655', '5555555', ' 55555 '], 1);
  k.decal(2, 20, ['  44444  ', ' 4000004 ', '400000004', '455555554', '455665554', '455665554', '400000004', ' 4000004 ', '  44444  '], 1);
  k.decal(2, 20, ['  44444  ', ' 4     4 ', '4       4', '4       4', '4       4', '4       4', '4       4', ' 4     4 ', '  44444  '], 1);
  // --- cherry nose
  k.tag('fruit'); k.blob(0, 13.5, 9.2, 2.3, 2.3, 2.6, R, 2.4);
  // --- eyebrows, bristling
  k.tag('eyes');
  for (const s of [-1, 1]) for (let x = 1; x <= 11; x++) { const m = 17.4 + x * .3, f = front(s * x, 18), e = Math.round(m) - 1; if (x > 1 && x < 10) k.set(s * x, e, front(s * x, e), K); for (let y = Math.round(m); y <= Math.round(m) + 2 + (x % 4 === 0); y++) for (let q = 0; q <= 2; q++) k.set(s * x, y, Math.min(f, 9) + q, W); }

  // --- cherry pile, holly, dead candle
  k.tag('cherry');
  for (const s of [-1, 1]) for (let i = 0; i <= 8; i++) { const w = [1, 2, 2, 1, 2, 2, 1, 1, 0][i]; for (let q = -w; q <= w; q++) for (let h = 0; h < 2; h++) k.set(s * (3 + i), 27 + h + (i > 3) + (i > 6), 3 + q, G); }
  k.blob(-3.5, 28, 1.5, 3.1, 3.1, 3, R, 2.3); k.blob(3.5, 28, 1.8, 3.1, 3.1, 3, R, 2.3); k.blob(0, 28.5, -1.6, 2.8, 2.8, 2.6, R, 2.3); k.blob(0, 30, 1.4, 3, 3, 3, R, 2.3);
  k.decal(-5, 30, ['5']); k.decal(-1, 32, ['5']); k.decal(3, 30, ['5']);
  const lean = [0, 0, 0, 1, 2, 3];
  for (let i = 0; i < 6; i++) k.box(-1 + lean[i], 1 + lean[i], 32 + i, 32 + i, -2, 0, (x, y, z) => (x + y + 40) % 3 ? Y : W);
  k.box(4, 4, 36, 38, -1, -1, K); k.set(5, 38, -1, K); k.set(5, 37, -1, K);
  k.set(3, 38, -1, K); 

  // --- gift tag on a red string
  k.tag('label');
  for (let y = 13; y <= 23; y++) { const x = 12 + Math.round((23 - y) * .4); k.box(x, x + 1, y, y, 4, 5, R); }
  k.box(11, 19, 4, 12, 5, 6, T); for (const x of [11, 19]) k.box(x, x, 12, 12, 5, 6, -1); k.box(14, 16, 13, 13, 5, 6, T);
  ['666 666', '6 6   6', '666  6 ', '6 6  6 ', '666  6 '].forEach((r, j) => [...r].forEach((c, i) => c === '6' && k.set(12 + i, 10 - j, 6, K)));
  return k.finish([R, W]);
}
