// Timed play without graphics: where does the danger sit, who wins, how long does it take?
// node tools/balance.mjs [level 1-5 or all] [games]    node tools/balance.mjs tune <level> [tries]
// tools/balance_real.cjs plays the finished page the same way, slower but exact.
import { buildModel, Board, buildQueue, rng, COL, SLOTS, pos } from '../src/level.js';
import { LEVELS } from '../src/levels.js';
export let M = null; const RATE = 27, D = 1 / 30;
export const BOTS = { careful: { skill: 1, react: 1, max: 4 }, casual: { skill: .7, react: 1.1, max: 5 }, hasty: { skill: .35, react: .7, max: 5 }, random: { skill: 0, react: .5, max: 5 } };
export function play(cols, bot, r) {
  const b = new Board(M), by = COL.map(() => []), byIn = COL.map(() => []), n = COL.map(() => 0), rot = { a: 0 }; const add = () => { for (const i of b.fresh) { (b.inner[i] ? byIn : by)[b.col[i]].push(i); n[b.col[i]]++; } b.fresh.length = 0; }; add();
  const q = cols.map(c => c.map(s => ({ ...s }))), tray = [], stuckAt = Array(10).fill(0), marks = []; let t = 0, next = 1.5, taps = 0, dead = 0, peakLate = 0, quiet = 0;
  const pick = (c, tip, inner) => { const e = (inner ? byIn : by)[c]; let best = -1, bd = 1e9; for (let k = 0; k < 14 && e.length; k++) { const j = Math.floor(r() * e.length), i = e[j]; if (b.col[i] !== c) { e[j] = e[e.length - 1]; e.pop(); continue; } const p = pos(i), d = tip ? (p[0] - tip[0]) ** 2 + (p[1] - tip[1]) ** 2 + (p[2] - tip[2]) ** 2 : 0; if (d < bd) { bd = d; best = i; } } return best < 0 && !inner ? pick(c, tip, true) : best; };
  while (t < 400) {
    t += D; let hits = 0; const p = 1 - b.left / b.total;
    if (t >= next && tray.length < bot.max) {
      const f = [0, 1, 2, 3].filter(j => q[j].length); if (f.length) {
        const rest = q.reduce((a, c) => a + c.length, 0); let c = f[Math.floor(r() * f.length)];
        if (r() < bot.skill || rest <= 5) { const g = f.filter(j => n[q[j][0].c] > 0); if (g.length) c = g.sort((x, y) => n[q[y][0].c] - n[q[x][0].c])[0]; else if (bot.skill === 1 && tray.length >= bot.max - 1 && tray.some(s => n[s.c])) c = -1; }
        if (c >= 0) { tray.push({ ...q[c].shift(), w: .23, acc: 0 }); taps++; next = t + (rest <= 5 ? .32 : bot.react * (.6 + r() * .9)); } else next = t + .4;
      }
    }
    for (const s of tray) { if ((s.w -= D) > 0) continue; if (!n[s.c]) { continue; } s.acc = Math.min(3, s.acc + D * RATE); while (s.acc >= 1 && s.n) { const i = pick(s.c, s.tip); if (i < 0) break; s.acc--; s.n--; s.tip = pos(i); n[s.c]--; b.remove(i); add(); hits++; } }
    for (let k = tray.length; k--;) if (!tray[k].n) tray.splice(k, 1);
    if (!b.left) return { win: 1, t, taps, stuckAt, marks, peakLate, quiet };
    const stuck = tray.filter(s => s.w <= 0 && !n[s.c]).length, z = Math.min(9, Math.floor(p * 10)); if (stuck >= 3) stuckAt[z] += D; if (p > .12) peakLate = Math.max(peakLate, stuck); if (!hits) quiet += D;
    if (Math.floor(p * 10) > marks.length - 1) marks.push(t);
    dead = tray.length >= SLOTS && stuck === tray.length ? dead + D : 0; if (dead > .7) return { win: 0, t, p, taps, stuckAt, marks, peakLate, quiet };
  }
  return { win: 0, t, p: 1 - b.left / b.total, bug: 1, taps, stuckAt, marks, peakLate, quiet };
}
export const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
export function score(cols, games, seed = 1, names = Object.keys(BOTS)) { const o = {}; for (const k of names) { const a = Array.from({ length: games }, (_, i) => play(cols, BOTS[k], rng(i * 77 + seed))), w = a.filter(x => x.win), l = a.filter(x => !x.win); o[k] = { win: w.length / games, time: avg(w.map(x => x.t)), taps: avg(w.map(x => x.taps)), loseAt: l.map(x => x.p).sort((x, y) => x - y), close: w.filter(x => x.peakLate >= 4).length / Math.max(1, w.length), danger: Array.from({ length: 10 }, (_, z) => avg(a.map(x => x.stuckAt[z]))), quiet: avg(a.map(x => x.quiet)), bug: a.some(x => x.bug) }; } return o; }
export const show = (o) => { for (const k in o) { const x = o[k]; console.log(k.padEnd(8), 'win', (100 * x.win).toFixed(0).padStart(3) + '%', x.time.toFixed(0) + 's', 'taps', x.taps.toFixed(0), '| close wins', (100 * x.close).toFixed(0) + '%', '| loses at %', [.1, .5, .9].map(z => x.loseAt.length ? Math.round(100 * x.loseAt[Math.floor(z * x.loseAt.length)]) : '-').join('/'), '| danger secs per 10%', x.danger.map(v => v.toFixed(1)).join(' '), x.bug ? 'BUG' : ''); } };
// what a good level looks like: careful play always wins, casual play mostly wins the first time, careless play often loses, and nobody loses early
const GOAL = { careful: 1, casual: .92, hasty: .72, random: .45 };
export function badness(o) { let v = 0; for (const k in o) v += Math.abs(o[k].win - GOAL[k]) * { careful: 6, casual: 3, hasty: 1.2, random: .8 }[k] + (o[k].bug ? 9 : 0); const all = Object.values(o).flatMap(x => x.loseAt); v += all.reduce((s, p) => s + Math.max(0, .3 - p) * 5, 0) / Math.max(3, all.length); return v - (o.casual.close + o.hasty.close) * .3; }
if (process.argv[1].endsWith('balance.mjs')) {
  const [, , what = 'all', a, b] = process.argv;
  if (what === 'tune') {
    const L = LEVELS[a - 1]; M = buildModel(L.build, L.tissue); let best = null;
    for (let i = 0; i < +(b || 60); i++) { const r = rng(i * 31 + 5), peaks = [[.12 + r() * .2, 3 + Math.floor(r() * 8)]].map(([x, n]) => [+x.toFixed(2), n]), seed = 1 + i, o = score(buildQueue(M, seed, { peaks, tissue: L.tissue }).cols, 14, i + 1, ['casual', 'hasty', 'random']), v = badness(o); if (!best || v < best.v) best = { v, seed, peaks }; }
    console.log(L.id, JSON.stringify(best)); show(score(buildQueue(M, best.seed, { ...best, tissue: L.tissue }).cols, 60, 999));
  } else for (const L of LEVELS) if (what === 'all' || LEVELS[what - 1] === L) {
    M = buildModel(L.build, L.tissue); const { cols, list } = buildQueue(M, L.seed || 2, L), b = new Board(M), ok = COL.every((_, c) => list.filter(s => s.c === c).reduce((a, s) => a + s.n, 0) === b.count[c]);
    console.log(`\n${L.name}: ${b.total} cubes, ${list.length} gifts, ammo matches: ${ok}, colours ${b.count.join(' ')}`); show(score(cols, +(a || 60), 999));
  }
}
