// What the player is showing the gifts. A gift only fires at cubes that can be seen from where the player has turned the model.
// Pure logic: a small depth picture of the visible cubes is drawn from the eye, and a cube counts as seen when it is at the front of it.
import { NX, NY, NZ, pos } from './grid.js';
const N = NX * NY * NZ, X = new Float32Array(N), Y = new Float32Array(N), Z = new Float32Array(N); for (let i = 0; i < N; i++) { const p = pos(i); X[i] = p[0]; Y[i] = p[1] + .5; Z[i] = p[2]; }
const G = 72, CELL = .8, depth = new Float32Array(G * G), at = new Int32Array(N), far = new Float32Array(N), STEP = [1, -1, NX, -NX, NX * NY, -NX * NY];
export const CY = 17;

// marks in `seen` every cube visible from any of the eyes (points in the model's own space); returns how many it marked per colour
export function look(board, eyes, seen, held, slack = 1.8, only = -1) {
  const n = [0, 0, 0, 0, 0, 0, 0, 0], outer = [0, 0, 0, 0, 0, 0, 0, 0]; seen.fill(0);
  for (const [ex, ey, ez] of eyes) {
    depth.fill(1e9); let fx = -ex, fy = CY - ey, fz = -ez; const D = Math.hypot(fx, fy, fz); fx /= D; fy /= D; fz /= D;
    let rx = -fz, rz = fx; const rl = Math.hypot(rx, rz) || 1; rx /= rl; rz /= rl; const ux = -rz * fy, uy = rz * fx - rx * fz, uz = rx * fy;
    for (const i of board.exposed) {
      const dx = X[i] - ex, dy = Y[i] - ey, dz = Z[i] - ez, d = dx * fx + dy * fy + dz * fz, k = D / d / CELL, u = (dx * rx + dz * rz) * k + G / 2, v = (dx * ux + dy * uy + dz * uz) * k + G / 2;
      const a = u | 0, b = v | 0; if (a < 1 || b < 1 || a >= G - 1 || b >= G - 1) { at[i] = -1; continue; } at[i] = b * G + a; far[i] = d; if (held && held.has(i)) continue;
      const a2 = u - a > .5 ? a : a - 1, b2 = v - b > .5 ? b : b - 1; for (let q = 0; q < 4; q++) { const c = (b2 + (q >> 1)) * G + a2 + (q & 1); if (d < depth[c]) depth[c] = d; }
    }
    for (const i of board.exposed) {
      if ((only >= 0 && board.col[i] !== only) || seen[i] || (at[i] >= 0 && far[i] > depth[at[i]] + slack)) continue;
      const dx = ex - X[i], dy = ey - Y[i], dz = ez - Z[i], e = -.03 * D, o = board.out;
      if (!((dx > e && o[i + 1]) || (dx < -e && o[i - 1]) || (dy > e && o[i + NX]) || (dy < -e && o[i - NX]) || (dz > e && o[i + STEP[4]]) || (dz < -e && o[i + STEP[5]]))) continue;
      seen[i] = 1; if (!(held && held.has(i))) { n[board.col[i]]++; if (!board.inner[i]) outer[board.col[i]]++; }
    }
  }
  return { n, outer };
}

// The smallest turn that would show this colour. null when no turn can: then the gift may help itself.
const probe = new Uint8Array(N), YAWS = 14;
export function bestTurn(board, c, eyeAt, yaw, tilt, held) {
  let best = null, bs = 0; const need = board.outer[c] > 0;
  for (const t of [tilt, Math.abs(tilt) > .3 ? 0 : .7, -.3]) {
    for (let k = 0; k < YAWS; k++) {
      const dy = (k > YAWS / 2 ? k - YAWS : k) / YAWS * 6.28319, r = look(board, [eyeAt(yaw + dy, t)], probe, held, 1.8, c), n = need ? r.outer[c] || r.n[c] * .3 : r.n[c]; if (!n) continue;
      const s = Math.min(n, 12) / 12 / (1 + Math.abs(dy) * .8); if (s > bs) { bs = s; best = { to: yaw + dy, tilt: t, n }; }
    }
    if (best) return best;                                       // tipping him is only asked for when turning is not enough
  }
  return best;
}

// Pieces that hang in the air because everything that held them is gone: small ones fall. Corners count as holding on.
const group = new Int32Array(N), near = []; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++) if (a || b || c) near.push(a + b * NX + c * NX * NY);
export function loose(board, held, max = 45, keep = null) {
  group.fill(0); let g = 0, big = 0, bigN = 0; const all = [];
  for (let s = 0; s < N; s++) {
    if (board.col[s] < 0 || group[s]) continue; const list = [s]; group[s] = ++g; let ground = false, busy = false;
    for (let k = 0; k < list.length; k++) { const i = list[k]; if (Y[i] < 1) ground = true; if (held.has(i)) busy = true; for (const d of near) { const j = i + d; if (j >= 0 && j < N && board.col[j] >= 0 && !group[j]) { group[j] = g; list.push(j); } } }
    if (list.length > bigN) { bigN = list.length; big = all.length; } all.push({ list, ground, busy });
  }
  return all.filter((p, k) => k !== big && !p.ground && !p.busy && p.list.length <= max && !(keep && p.list.some(i => keep.has(i)))).map(p => p.list);
}
