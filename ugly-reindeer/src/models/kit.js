// Shared sculpting kit: paint solid shapes (later ones win), then finish() keeps a one-cube skin and builds Santa's box inside.
import { NX, NY, NZ, OX, OZ, id, pos } from '../grid.js';
export { NX, NY, NZ, OX, OZ, id, pos };
export const prof = pts => y => { if (y <= pts[0][0]) return pts[0][1]; for (let k = 1; k < pts.length; k++) if (y <= pts[k][0]) { const [a, u] = pts[k - 1], [b, v] = pts[k]; return u + (v - u) * (y - a) / (b - a); } return pts[pts.length - 1][1]; };
export function kit() {
  const N = NX * NY * NZ, S = new Int8Array(N).fill(-1), tags = new Array(N), extra = new Set(); let tag = 'body';
  const ok = (x, y, z) => y >= 0 && y < NY - 1 && Math.abs(x) < OX - 1 && z > -OZ && z < NZ - OZ - 1;
  const k = {
    tag: t => { tag = t; },
    at: (x, y, z) => ok(x, y, z) ? S[id(x, y, z)] : -1,
    set: (x, y, z, c, keep) => { if (!ok(x, y, z) || c === undefined) return; const i = id(x, y, z); S[i] = c; tags[i] = tag; if (keep) extra.add(i); },   // c = -1 carves a hole
    box: (x0, x1, y0, y1, z0, z1, c) => { for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) k.set(x, y, z, typeof c === 'function' ? c(x, y, z) : c); },
    // rounded blob; p = 2 is an ellipsoid, 4+ is boxier. c may be a function (x,y,z) => colour, or undefined to skip
    blob: (cx, cy, cz, rx, ry, rz, c, p = 2) => { for (let x = Math.floor(cx - rx); x <= cx + rx; x++) for (let y = Math.max(0, Math.floor(cy - ry)); y <= cy + ry; y++) for (let z = Math.floor(cz - rz); z <= cz + rz; z++) if (Math.abs((x - cx) / rx) ** p + Math.abs((y - cy) / ry) ** p + Math.abs((z - cz) / rz) ** p <= 1) k.set(x, y, z, typeof c === 'function' ? c(x, y, z) : c); },
    // stack of rounded slices around the y axis: rx(y), rz(y) radii, cz(y) slice centre
    lathe: (y0, y1, rx, rz, cz, p, c) => { for (let y = y0; y <= y1; y++) { const a = rx(y), b = rz(y), o = cz(y); for (let x = -22; x <= 22; x++) for (let z = -13; z <= 16; z++) if (Math.abs(x / a) ** p + Math.abs((z - o) / b) ** p <= 1) k.set(x, y, z, typeof c === 'function' ? c(x, y, z, a, b, o) : c); } },
    front: (x, y) => { for (let z = NZ - OZ - 2; z > -OZ; z--) if (S[id(x, y, z)] >= 0) return z; return null; },                                       // frontmost cube at x, y
    // paint a picture on the front: rows top to bottom, ' ' = skip, digits = colours; lift > 0 makes it stick out
    decal: (x0, yTop, rows, lift = 0) => rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch === ' ') return; const x = x0 + i, y = yTop - j, z = k.front(x, y); if (z === null) return; if (!lift) k.set(x, y, z, +ch); for (let q = 1; q <= lift; q++) k.set(x, y, z + q, +ch, true); })),
    finish: ([a, b] = [2, 5]) => {
      // Santa's box is x -7..7, y 0..17, z -4..4: everything around it must be solid, so fill it first
      for (let x = -8; x <= 8; x++) for (let y = 0; y <= 18; y++) for (let z = -5; z <= 5; z++) if (S[id(x, y, z)] < 0) { S[id(x, y, z)] = 0; tags[id(x, y, z)] = 'body'; }
      const col = new Int8Array(N).fill(-1), part = {}, D = [1, -1, NX, -NX, NX * NY, -NX * NY];
      for (let i = 0; i < N; i++) if (S[i] >= 0 && (pos(i)[1] === 0 || extra.has(i) || D.some(d => S[i + d] < 0))) { col[i] = S[i]; part[i] = tags[i]; }
      const air = new Uint8Array(N), st = [0]; air[0] = 1;
      while (st.length) { const i = st.pop(), [x, y, z] = pos(i); for (const [a, b, c] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) { const X = x + a + OX, V = y + b, Z = z + c + OZ; if (X < 0 || V < 0 || Z < 0 || X >= NX || V >= NY || Z >= NZ) continue; const j = X + NX * (V + NY * Z); if (air[j]) continue; air[j] = 1; if (col[j] < 0) st.push(j); } }
      for (let i = 0; i < N; i++) if (!air[i] && col[i] >= 0) { col[i] = -1; delete part[i]; }
      for (let x = -7; x <= 7; x++) for (let y = 0; y <= 17; y++) for (let z = -4; z <= 4; z++) if ((Math.abs(x) === 7) + (y === 0 || y === 17) + (Math.abs(z) === 4) === 1) { const i = id(x, y, z); col[i] = ((x + y + z + 60) % 6) < 3 ? a : b; part[i] = 'lining'; }
      return { col, part };
    }
  };
  return k;
}
