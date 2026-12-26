// Cool Santa, after art/santa.jpg: seven parts on a fine grid, feet at y 0, facing +z.
// Left and right are the viewer's: armL (x < 0) holds the cocoa, armR (x > 0) has its hand on the hip.
const RED = 0xcf1016, FUR = 0xf6ebe0, SKIN = 0x7a3c1c, NOSE = 0x935029, BLACK = 0x211c1e, SHADE = 0x100e12, GLINT = 0x8d8b92,
  GOLD = 0xf2ac1c, MUG = 0xf0d3a4, COCOA = 0x4a2110, MALLOW = 0xfffaf2, MOUTH = 0x2a0d0a, TONGUE = 0xd8505a;

const part = (name, pivot, draw) => {
  const m = new Map(), key = (x, y, z) => x + ',' + y + ',' + z;
  const set = (x, y, z, c) => c < 0 ? m.delete(key(x, y, z)) : m.set(key(x, y, z), [x, y, z, c]);
  // a box; cut takes that many cubes off the upright edges (0, 1 or 2)
  const box = (x0, x1, y0, y1, z0, z1, c, cut = 0) => {
    for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) { if (Math.min(x - x0, x1 - x) + Math.min(z - z0, z1 - z) < cut) continue; for (let y = y0; y <= y1; y++) set(x, y, z, c); }
  };
  draw({ set, box });
  // only what can be seen: every part keeps its own closed skin, so nothing gapes when it turns
  const seen = (x, y, z) => { for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) if (Math.abs(a) + Math.abs(b) + Math.abs(c) < 3 && !m.has(key(x + a, y + b, z + c))) return true; };
  const cells = [...m.values()].filter(([x, y, z]) => seen(x, y, z));
  // curls: the white of beard and fur trim comes in three close tones
  for (const c of cells) if (c[3] === FUR) c[3] = [FUR, 0xe9dbcc, FUR, 0xfdf6ee, 0xf0e2d4][((c[0] * 7 + c[1] * 5 + c[2] * 3) % 5 + 5) % 5];
  return { name, pivot, cells };
};

const leg = s => ({ box }) => {
  const X = (a, b, ...r) => s < 0 ? box(-b, -a, ...r) : box(a, b, ...r);
  X(1, 5, 7, 11, -2, 2, RED, 1);          // trousers, tucked up inside the coat
  X(2, 5, 2, 5, -2, 1, BLACK);            // boot shaft
  X(2, 6, 0, 1, -2, 4, BLACK, 1);         // foot
  X(2, 5, 2, 2, 2, 3, BLACK);
  X(1, 6, 5, 6, -3, 2, FUR, 1);           // fur cuff
};

export const SANTA = { parts: [
  part('legL', [-3, 10, 0], leg(-1)),
  part('legR', [3, 10, 0], leg(1)),
  part('body', [0, 9, 0], ({ box, set }) => {
    box(-7, 7, 9, 10, -4, 4, FUR, 2);
    box(-6, 6, 11, 12, -4, 3, RED, 1);
    box(-6, 6, 13, 14, -4, 3, BLACK, 1);
    box(-6, 6, 15, 19, -4, 3, RED, 2);
    box(-5, 5, 20, 20, -3, 2, RED, 1);
    box(-3, 3, 21, 21, -2, 1, RED, 1);
    box(-1, 1, 11, 19, 3, 4, FUR);
    for (let x = -2; x <= 2; x++) for (let y = 12; y <= 15; y++) { const rim = Math.abs(x) === 2 || y === 12 || y === 15; set(x, y, 4, rim ? GOLD : BLACK); if (rim) set(x, y, 5, GOLD); }
  }),
  part('head', [0, 20, 0], ({ box, set }) => {
    box(-2, 2, 18, 21, -2, 1, SKIN);                     // neck, deep in the collar
    box(-4, 4, 21, 31, -4, 3, SKIN, 1);
    box(-5, 5, 21, 23, -1, 3, FUR, 1);                   // beard round the cheeks
    for (const s of [-1, 1]) { box(s * 5 - (s < 0 ? 0 : 1), s * 5 + (s < 0 ? 1 : 0), 21, 24, 0, 4, FUR); set(s * 5, 21, 4, -1); set(s * 3, 24, 4, FUR); }
    box(-4, 4, 21, 30, -5, -4, FUR, 1);                  // white hair at the back and sides
    for (const s of [-1, 1]) { box(s * 4, s * 4, 21, 30, -4, 2, FUR); box(s * 5, s * 5, 25, 27, -2, -1, SKIN); set(s * 5, 26, 0, SKIN); set(s * 5, 26, -1, NOSE); }
    box(-2, 2, 20, 23, 2, 3, MOUTH); set(-3, 23, 3, FUR); set(3, 23, 3, FUR);
    box(-3, 3, 24, 24, 4, 4, FUR); box(-3, 3, 24, 24, 5, 5, FUR); set(-3, 23, 5, FUR); set(3, 23, 5, FUR); set(-4, 22, 5, FUR); set(4, 22, 5, FUR);   // moustache
    set(-3, 23, 4, FUR); set(3, 23, 4, FUR);
    box(-1, 1, 25, 25, 4, 5, NOSE); set(0, 26, 4, NOSE);
    // shades with a bridge, arms and a glint
    for (const s of [-1, 1]) {
      box(s < 0 ? -4 : 1, s < 0 ? -1 : 4, 28, 28, 4, 4, BLACK); box(s < 0 ? -4 : 1, s < 0 ? -1 : 4, 27, 27, 4, 4, SHADE); box(s < 0 ? -3 : 2, s < 0 ? -2 : 3, 26, 26, 4, 4, SHADE);
      box(s * 5, s * 5, 28, 28, -2, 3, BLACK); set(s * 4, 28, 4, BLACK);
      set(s < 0 ? -2 : 3, 28, 4, GLINT); set(s < 0 ? -3 : 2, 27, 4, GLINT);
      box(s < 0 ? -3 : 2, s < 0 ? -2 : 3, 29, 29, 4, 4, FUR);        // eyebrows
    }
    set(0, 27, 4, BLACK);
    // hat: fur band, crown, tail falling to one side with a pompom
    box(-5, 5, 31, 32, -5, 4, FUR, 1); 
    for (const s of [-1, 1]) box(s * 5, s * 5, 30, 30, -4, 2, FUR);
    box(-4, 4, 30, 30, -5, -5, FUR);
    box(-4, 4, 33, 33, -4, 3, RED, 1); box(-3, 4, 34, 34, -3, 3, RED, 1); box(-2, 4, 35, 35, -2, 2, RED, 1);
    box(4, 6, 34, 34, -2, 1, RED); box(5, 7, 33, 33, -2, 1, RED); box(6, 8, 30, 32, -2, 1, RED);
    box(6, 9, 27, 29, -2, 1, FUR, 1); box(7, 8, 26, 26, -1, 0, FUR);
  }),
  part('jaw', [0, 23, 0], ({ box, set }) => {
    box(-4, 4, 20, 21, 0, 4, FUR); box(-3, 3, 19, 21, 1, 5, FUR, 1); box(-2, 2, 18, 18, 2, 5, FUR, 1); box(-1, 1, 17, 17, 4, 5, FUR);
    for (const s of [-1, 1]) { set(s * 3, 22, 4, FUR); set(s * 3, 21, 5, FUR); set(s * 2, 21, 5, FUR); }
    box(-2, 2, 22, 22, 2, 4, MOUTH); box(-1, 1, 22, 22, 3, 4, TONGUE); set(-2, 22, 4, FUR); set(2, 22, 4, FUR);
  }),
  part('armL', [-6, 18, 0], ({ box }) => {
    box(-7, -4, 16, 19, -2, 1, RED, 1);                  // shoulder
    box(-9, -6, 15, 18, -2, 1, RED); box(-11, -8, 14, 16, -2, 1, RED);
    box(-13, -10, 14, 17, -2, 2, RED, 1); box(-12, -9, 13, 13, -1, 1, RED);
    box(-14, -10, 18, 19, -2, 2, FUR, 1);                // cuff
    box(-13, -11, 20, 20, -1, 1, SKIN);
    box(-14, -12, 21, 23, -1, 2, SKIN, 1);               // fist round the handle
    box(-11, -11, 21, 21, 0, 1, MUG); box(-12, -11, 24, 24, 0, 1, MUG);
    box(-10, -7, 21, 24, -1, 3, MUG, 1);                 // mug of cocoa
    box(-9, -8, 25, 25, 0, 2, COCOA); box(-10, -7, 25, 25, 1, 1, COCOA);
    box(-9, -9, 26, 26, 2, 2, MALLOW); box(-8, -8, 26, 26, 0, 0, MALLOW); box(-10, -10, 26, 26, 1, 1, MALLOW); box(-7, -7, 26, 26, 1, 1, MALLOW);
  }),
  part('armR', [6, 18, 0], ({ box }) => {
    box(4, 7, 16, 19, -2, 1, RED, 1);
    box(6, 9, 16, 18, -2, 1, RED); box(8, 10, 15, 17, -2, 1, RED); box(9, 11, 14, 16, -2, 1, RED, 1);
    box(8, 10, 12, 14, -2, 2, FUR, 1);                   // cuff
    box(7, 8, 10, 12, -1, 2, SKIN); box(6, 7, 11, 13, 1, 2, SKIN);   // hand on the hip
  }),
] };
