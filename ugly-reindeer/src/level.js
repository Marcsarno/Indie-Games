// Board rules and the queue of shooters. Pure logic, no three.js, so tools/sim.mjs can test it.
import { COL, NX, NY, NZ, pos } from './grid.js';
export * from './grid.js';
import { buildModel as sculpt } from './reindeer.js';
import { id } from './grid.js';
export const SLOTS = 5, COLUMNS = 4;
const STEP = [1, -1, NX, -NX, NX * NY, -NX * NY];

// The room inside gets a layer of pink tissue paper, so whoever is in there stays hidden for longer.
export function buildModel() {
  const m = sculpt(), room = new Set([id(0, 8, 0)]), st = [...room];
  while (st.length) { const a = st.pop(); for (const d of STEP) { const b = a + d; if (m.col[b] < 0 && !room.has(b)) { room.add(b); st.push(b); } } if (room.size > 6000) throw new Error('the room leaks'); }
  for (const i of room) if (pos(i)[1] > 1 && STEP.some(d => !room.has(i + d))) { m.col[i] = 7; m.part[i] = 'tissue'; }
  return m;
}

export function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// Which cubes can be hit: only those touching air that is connected to the outside.
export class Board {
  constructor(model) {
    this.col = Int8Array.from(model.col); this.out = new Uint8Array(this.col.length); this.exposed = new Set(); this.left = 0; this.count = COL.map(() => 0);
    for (const c of this.col) if (c >= 0) { this.left++; this.count[c]++; }
    this.total = this.left; this.fresh = []; this.flood(0);
  }
  flood(i) {
    const st = [i]; this.out[i] = 1;
    while (st.length) {
      const a = st.pop(), x = a % NX, y = Math.floor(a / NX) % NY, z = Math.floor(a / NX / NY);
      for (let k = 0; k < 6; k++) {
        if ((k === 0 && x === NX - 1) || (k === 1 && x === 0) || (k === 2 && y === NY - 1) || (k === 3 && y === 0) || (k === 4 && z === NZ - 1) || (k === 5 && z === 0)) continue;
        const b = a + STEP[k];
        if (this.col[b] >= 0) { if (!this.exposed.has(b)) { this.exposed.add(b); this.fresh.push(b); } }
        else if (!this.out[b]) { this.out[b] = 1; st.push(b); }
      }
    }
  }
  remove(i) { const c = this.col[i]; if (c < 0) return; this.col[i] = -1; this.exposed.delete(i); this.left--; this.count[c]--; this.flood(i); }
  open(c, held) { for (const i of this.exposed) if (this.col[i] === c && !(held && held.has(i))) return true; return false; }
}

// Take the reindeer apart on paper. The order it comes apart in is a winning order, so the level can always be won.
export function buildQueue(model, seed, bait = 8) {
  const r = rng(seed), b = new Board(model), list = []; let last = -1;
  while (b.left) {
    const n = COL.map(() => 0); for (const i of b.exposed) n[b.col[i]]++;
    let best = -1, bs = -1;
    for (let c = 0; c < 8; c++) if (n[c]) { const s = Math.min(n[c], 80) * (.4 + r()) * (c === last ? .25 : 1) * (n[c] === b.count[c] && n[c] < 25 ? 3 : 1); if (s > bs) { bs = s; best = c; } }
    let want = Math.min(b.count[best], 40 + 10 * Math.floor(r() * 6)); if (b.count[best] - want < 15) want = b.count[best]; if (want > 99) want = 50;
    let got = 0, tip = null;
    while (got < want) {
      let pick = -1, pd = 1e9;
      for (const i of b.exposed) if (b.col[i] === best) { if (!tip) { pick = i; break; } const p = pos(i), d = (p[0] - tip[0]) ** 2 + (p[1] - tip[1]) ** 2 + (p[2] - tip[2]) ** 2; if (d < pd) { pd = d; pick = i; } }
      if (pick < 0) break; tip = pos(pick); b.remove(pick); got++;
    }
    list.push({ c: best, n: got }); last = best;
  }
  // Bait: gifts for the inner layers come far too early. Grab them carelessly and the tray jams.
  const late = list.filter((q, k) => k > 6 && (q.c === 7 || q.c === 4)).slice(0, bait); for (const q of late) list.splice(list.indexOf(q), 1);
  const cols = Array.from({ length: COLUMNS }, () => []);
  list.forEach((s, k) => { let m = k % COLUMNS; if (r() < .3) m = Math.floor(r() * COLUMNS); const short = cols.reduce((a, q, j) => q.length < cols[a].length ? j : a, 0); if (cols[m].length > cols[short].length + 1) m = short; cols[m].push(s); });
  late.forEach((q, k) => { const c = cols[(k + seed) % COLUMNS]; c.splice(Math.min(c.length, Math.floor(k / 2.2 + r() * 1.6)), 0, q); list.push(q); });
  // a few mystery parcels, never right at the start
  cols.forEach((q, j) => q.forEach((s, k) => { if (k > 3 && r() < .1) s.hidden = true; }));
  return { cols, list };
}
