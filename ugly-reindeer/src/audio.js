// All music and sound effects, synthesised in code. No samples.
// Music: "The Costume Itches", an original strut in F, 116 bpm, swung, 24 bars (A 8, A' 8, B 8).
// Sustained instruments render in parallel OfflineAudioContexts; plucked and struck ones are
// computed as single notes and mixed into the loop. Every stem wraps its own tail, so it loops
// without a seam. Stems are dry and mono; panning, room and compression happen live.

const BEAT = 155 / 300;              // 116.13 bpm: a whole number of samples at 44.1 and 48 kHz
const BARS = 24, BEATS = BARS * 4, LOOP = BEATS * BEAT;
const SWING = 0.64;                  // where the off-beat eighth falls
const sw = b => { const i = Math.floor(b), f = b - i; return i + (f < .5 ? f * 2 * SWING : SWING + (f - .5) * 2 * (1 - SWING)); };
const T = b => sw(b) * BEAT;
const hz = m => 440 * 2 ** ((m - 69) / 12);
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const rng = s => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// ------------------------------------------------------------------ the tune

// chord: [voicing for the off-beats, bass root, bass fifth, scale for the pops]
const CH = {
  F:  [[57, 60, 62], 41, 36, [0, 2, 5, 7, 9]],
  Db: [[59, 61, 65], 37, 44, [1, 5, 8, 11]],
  D7: [[57, 60, 66], 38, 45, [0, 2, 6, 9]],
  Gm: [[58, 62, 65], 43, 38, [0, 2, 5, 7, 10]],
  Bbm:[[55, 58, 61], 46, 41, [1, 5, 7, 10]],
  G7: [[59, 62, 65], 43, 38, [2, 5, 7, 9, 11]],
  C7: [[58, 60, 64], 36, 43, [0, 2, 4, 7, 10]],
  Dm: [[57, 62, 65], 38, 45, [0, 2, 5, 9]],
  A7: [[57, 61, 67], 45, 40, [1, 4, 7, 9]],
  F7: [[57, 60, 63], 41, 36, [0, 3, 5, 9]],
  Bb: [[58, 62, 65], 46, 41, [0, 2, 5, 7, 10]],
};
// one entry per half bar
const FORM = [
  'F F Db Db F F D7 D7 Gm Gm Bbm Bbm F D7 G7 C7',
  'F F Db Db F F D7 D7 Gm Gm Bbm Bbm G7 C7 F F',
  'Dm Dm A7 A7 Dm Dm F7 F7 Bb Bb Bbm Bbm G7 G7 C7 C7',
].join(' ').split(' ');
const chordAt = b => CH[FORM[Math.floor((((b % BEATS) + BEATS) % BEATS) / 2)]];

// [beat, length, midi note, scoop in semitones, fall in semitones]
const tuneA = [
  [0, .8, 74, -2], [1, .4, 68], [1.5, .5, 69], [2, 1.4, 72, -1], [3.5, .4, 69],
  [4, .8, 73, -2], [5, .4, 67], [5.5, .5, 68], [6, 1.4, 71, -1], [7.5, .4, 68],
  [8, .8, 74, -2], [9, .4, 68], [9.5, .5, 69], [10, .45, 72], [10.5, .45, 74], [11, .8, 77],
  [12, 1.4, 78, -3], [13.5, .4, 75], [14, 1.7, 72, 0, -4],
  [16, .8, 74, -1], [17, .4, 70], [17.5, .45, 74], [18, 1.4, 77, -2], [19.5, .4, 76],
  [20, .8, 77], [21, .45, 73], [21.5, .45, 70], [22, 1.6, 67, -1, -2],
  [24, .45, 69], [24.5, .45, 72], [25, .8, 77, -2], [26, .45, 75], [26.5, .45, 74], [27, .8, 72],
  [28, 1.4, 71, -2], [29.5, .45, 74], [30, .45, 70], [30.5, .45, 67], [31, .8, 64, 0, -3],
];
const tuneA2 = [
  ...tuneA.filter(n => n[0] < 24 && !(n[0] >= 8 && n[0] < 12)),
  [8, .8, 74, -2], [9, .4, 68], [9.5, .45, 69], [10, .3, 72], [10.25, .3, 74], [10.5, .45, 72], [11, .8, 77, -2],
  [24, .45, 71], [24.5, .45, 74], [25, .8, 77, -2], [26, .45, 76], [26.5, .45, 73], [27, .8, 70],
  [28, .7, 69, -1], [29, .5, 77, -5], [31, .4, 69], [31.5, .45, 73],
].sort((a, b) => a[0] - b[0]).map(n => [n[0] + 32, ...n.slice(1)]);
const tuneB = [
  [0, 1.9, 74, -2], [2, .45, 77], [2.5, .45, 80], [3, .9, 81, -1],
  [4, 2.8, 79, -1], [7, .45, 76], [7.5, .45, 73],
  [8, .9, 74], [9, .9, 69], [10, .45, 74], [10.5, .45, 76], [11, .9, 77, -1],
  [12, 1.4, 81], [13.5, .45, 79], [14, 1.8, 75, -1, -3],
  [16, .7, 74, -2], [17.5, .45, 73], [18, .45, 74], [18.5, .45, 77], [19, .9, 82, -5],
  [20, 1.4, 82], [21.5, .45, 79], [22, 1.8, 73, -1, -2],
  [24, .45, 74], [24.5, .45, 71], [25, .45, 74], [25.5, .45, 77], [26, .9, 81, -1], [27, .9, 79],
  [28, .45, 78], [28.5, .45, 79], [29, .8, 76, 0, -2], [30, .45, 73], [30.5, .45, 72], [31, .4, 71], [31.5, .4, 73],
].map(n => [n[0] + 64, ...n.slice(1)]);
export const TUNE = [...tuneA, ...tuneA2, ...tuneB];

// glockenspiel: answers in the gaps of the tune
const glockA = [[3, 84], [3.5, 86], [7, 83], [7.5, 85], [14.5, 87], [15, 84], [15.5, 90], [19, 86], [22.5, 85], [23, 89], [23.5, 91], [29, 86]];
const GLOCK = [
  ...glockA, ...glockA.filter(n => n[0] < 24).map(n => [n[0] + 32, n[1]]), [61.5, 84], [62, 86], [62.25, 89], [62.5, 93],
  ...[[1, 86], [1.5, 89], [5, 85], [5.5, 88], [6, 91], [6.5, 88], [13, 87], [15, 84], [15.5, 87], [17, 86], [22.5, 85], [23, 82], [23.5, 79], [29.5, 88], [30, 91], [30.5, 94], [31, 96]].map(n => [n[0] + 64, n[1]]),
];
// clarinet counter-melody, one line of guide tones with little runs
const COUNTER = [
  [0, 1.8, 60], [2, 1.8, 62], [4, 1.8, 59], [6, 1.8, 61], [8, 1.8, 60], [10, 1.8, 57], [12, 1.8, 60], [14, .9, 63], [15, .9, 62],
  [16, 1.8, 58], [18, 1.8, 57], [20, 1.8, 61], [22, 1.8, 58], [24, 1.8, 60], [26, 1.8, 60], [28, 1.8, 59], [30, .9, 58], [31, .45, 55], [31.5, .45, 58],
  [32, 1.8, 60], [34, 1.8, 62], [36, 1.8, 59], [38, 1.8, 61], [40, 1.8, 60], [42, 1.8, 57], [44, 1.8, 60], [46, .9, 63], [47, .9, 62],
  [48, 1.8, 58], [50, 1.8, 57], [52, 1.8, 61], [54, 1.8, 58], [56, 1.8, 59], [58, 1.8, 58], [60, .9, 57], [61, .5, 65], [62, .45, 64], [62.5, .45, 62], [63, .45, 61], [63.5, .45, 60],
  [64, 3.5, 57], [68, 3.5, 55], [72, 1.9, 57], [74, 1.9, 62], [76, 1.9, 63], [78, 1.9, 60], [80, 1.9, 58], [82, 1.9, 62], [84, 1.9, 61], [86, 1.9, 67],
  [88, 1.9, 65], [90, 1.9, 62], [92, 1.9, 64], [94, .45, 58], [94.5, .45, 60], [95, .45, 59], [95.5, .45, 61],
];

// ------------------------------------------------------------------ note makers in plain JS

function svf(x, sr, fc, q, mode = 'lp') {           // fc: number or function of seconds
  let a = 0, b = 0; const f = typeof fc === 'function' ? fc : null; let g = 0, k = 1 / q, d = 0;
  const set = v => { g = Math.tan(Math.PI * Math.min(v, sr * .45) / sr); d = 1 / (1 + g * (g + k)); };
  if (!f) set(fc);
  for (let i = 0; i < x.length; i++) {
    if (f && !(i & 15)) set(f(i / sr));
    const v3 = x[i] - b, v1 = d * (a + g * v3), v2 = b + g * v1;
    a = 2 * v1 - a; b = 2 * v2 - b;
    x[i] = mode === 'lp' ? v2 : mode === 'bp' ? v1 * k : x[i] - k * v1 - v2;
  }
  return x;
}
const make = (sr, dur, fn) => { const n = Math.ceil(dur * sr), o = new Float32Array(n); for (let i = 0; i < n; i++) o[i] = fn(i / sr, i); return o; };
const noise = (sr, dur, r) => make(sr, dur, () => r() * 2 - 1);
const env = (x, sr, att, dec, fade = .005) => {      // attack, exponential decay, clean end
  const n = x.length, fn = Math.max(1, fade * sr);
  for (let i = 0; i < n; i++) x[i] *= Math.min(1, i / (att * sr + 1)) * Math.exp(-Math.max(0, i / sr - att) / dec) * Math.min(1, (n - 1 - i) / fn);
  return x;
};
const add = (o, x, sr, at = 0, g = 1) => { const s = Math.round(at * sr); for (let i = 0, n = Math.min(x.length, o.length - s); i < n; i++) o[s + i] += x[i] * g; return o; };
const norm = (x, peak = 1) => { let m = 0; for (const v of x) m = Math.max(m, Math.abs(v)); if (m) for (let i = 0; i < x.length; i++) x[i] *= peak / m; return x; };
const drive = (x, k) => { const c = Math.tanh(k); for (let i = 0; i < x.length; i++) x[i] = Math.tanh(x[i] * k) / c; return x; };
const sine = (sr, dur, f, dec, att = .001) => {
  if (typeof f !== 'function') {
    const n = Math.ceil(dur * sr), o = new Float32Array(n), w = 2 * Math.PI * f / sr, d = Math.exp(-1 / (dec * sr)), a = 2 * d * Math.cos(w), b = d * d, A = att * sr + 1, fn = .005 * sr; let y1 = 0, y0 = Math.sin(w) * d;
    for (let i = 1; i < n; i++) { o[i] = y0 * Math.min(1, i / A) * Math.min(1, (n - 1 - i) / fn); const y = a * y0 - b * y1; y1 = y0; y0 = y; }
    return o;
  }
  let p = 0; return env(make(sr, dur, t => Math.sin(p += 2 * Math.PI * f(t) / sr)), sr, att, dec);
};

// a plucked string (Karplus-Strong): real decay and brightness for almost no work
function pluck(sr, f, dur, { soft = .5, ring = .6, bright = 6000, pick = .18 }, r) {
  const D = sr / f - soft, N = Math.ceil(D) + 2, buf = new Float32Array(N), n = Math.ceil(dur * sr), o = new Float32Array(n);
  const ex = svf(noise(sr, D / sr, r), sr, bright, .7), P = Math.round(D * pick), g = 10 ** (-3 / (f * ring));
  let w = 0, prev = 0; const di = Math.floor(D), fr = D - di;
  for (let i = 0; i < n; i++) {
    const a = buf[(w - di + N) % N], b = buf[(w - di - 1 + 2 * N) % N], v = a + (b - a) * fr;
    const lp = (v * (1 - soft) + prev * soft) * g; prev = v;
    const e = i < ex.length ? ex[i] - (i >= P ? ex[i - P] : 0) : 0;
    o[i] = buf[w] = lp + e; w = (w + 1) % N;
  }
  return norm(env(o, sr, .0005, 9, .02));
}
function bell(sr, f, dur, parts) { const o = new Float32Array(Math.ceil(dur * sr)); for (const [m, g, d] of parts) if (f * m < sr * .45) add(o, sine(sr, Math.min(dur, d * 7), f * m, d), sr, 0, g); return o; }
const GLK = [[1, 1, .38], [2.756, .3, .13], [5.404, .13, .05], [1.003, .25, .5]];
// a horn note: band-limited saw through a moving low-pass
function horn(sr, dur, f, cut, amp, q = 1.4) {
  let p = 0; const o = make(sr, dur, t => {
    const d = f(t) / sr; p += d; if (p >= 1) p--;
    let v = 2 * p - 1; if (p < d) { const x = p / d; v -= x + x - x * x - 1; } else if (p > 1 - d) { const x = (p - 1) / d; v -= x * x + x + x + 1; }
    return v;
  });
  svf(o, sr, cut, q); for (let i = 0; i < o.length; i++) o[i] *= amp(i / sr) * Math.min(1, (o.length - 1 - i) / (sr * .01)); return o;
}

// ------------------------------------------------------------------ drums and bells

function kit(sr) {
  const r = rng(7), N = (d, f, q, m, dec, att) => env(svf(noise(sr, d, r), sr, f, q, m), sr, att ?? .0008, dec);
  const k = {};
  k.kick = norm(add(add(sine(sr, .3, t => 47 + 90 * Math.exp(-t / .022), .085), sine(sr, .12, t => 95 + 160 * Math.exp(-t / .018), .035), sr, 0, .5), N(.012, 3000, .7, 'bp', .003), sr, 0, .5));
  k.bigkick = norm(drive(add(k.kick.slice(), sine(sr, .3, t => 52 + 130 * Math.exp(-t / .016), .11), sr), 1.8));
  k.brush = norm(N(.2, 3200, .6, 'bp', .05, .012));
  k.swish = norm(N(.42, 4200, .5, 'bp', .12, .1));
  k.hat = norm(N(.07, 7500, .8, 'hp', .014));
  k.open = norm(N(.26, 7000, .8, 'hp', .07));
  k.snare = norm(add(add(N(.24, 2400, .5, 'bp', .06), sine(sr, .16, t => 185 + 90 * Math.exp(-t / .012), .04), sr, 0, .55), N(.1, 6000, .7, 'hp', .03), sr, 0, .35));
  k.clap = new Float32Array(Math.ceil(.3 * sr));
  for (const [at, g] of [[0, .6], [.011, .7], [.023, 1]]) add(k.clap, N(at > .02 ? .24 : .02, 1500, 1.1, 'bp', at > .02 ? .055 : .006), sr, at, g); norm(k.clap);
  k.wood = norm(add(sine(sr, .09, 880, .016), sine(sr, .05, 2310, .006), sr, 0, .4));
  k.wood2 = norm(add(sine(sr, .09, 660, .018), sine(sr, .05, 1730, .006), sr, 0, .4));
  k.tick = norm(add(add(sine(sr, .05, 2350, .007), sine(sr, .04, 4100, .004), sr, 0, .5), N(.01, 6000, .7, 'hp', .002), sr, 0, .5));
  k.tock = norm(add(add(sine(sr, .06, 1580, .010), sine(sr, .04, 3050, .005), sr, 0, .45), N(.01, 4000, .7, 'hp', .002), sr, 0, .4));
  k.crash = norm(add(N(1.6, 5200, .5, 'hp', .38, .002), N(1.0, 3300, 2, 'bp', .2), sr, 0, .4));
  // sleigh bells: a handful of small jingles that never strike at quite the same moment
  k.jing = [0, 1, 2].map(() => {
    const o = new Float32Array(Math.ceil(.32 * sr));
    for (let i = 0; i < 26; i++) { const f = 2600 + 6200 * r() ** 1.3; add(o, sine(sr, .24, f, .018 + .05 * r()), sr, r() ** 2 * .035, (.25 + r()) * 2600 / f); }
    return norm(add(o, N(.06, 7000, .7, 'hp', .02), sr, 0, .5));
  });
  k.tamb = norm(add(k.jing[1].slice(), N(.12, 8000, .7, 'hp', .03), sr, 0, .6));
  return k;
}

// a loop buffer that notes are dropped into; whatever rings past the end wraps to the start
class Tape {
  constructor(sr, beats) { this.sr = sr; this.n = Math.round(beats * BEAT * sr); this.d = new Float32Array(this.n); this.r = rng(beats * 31 + 5); }
  hit(x, beat, g = 1, loose = .004) {
    let p = Math.round((T(beat) + (this.r() - .5) * loose) * this.sr); g *= .92 + .16 * this.r();
    p = ((p % this.n) + this.n) % this.n;
    for (let i = 0, n = x.length, d = this.d, N = this.n; i < n; i++) { d[p] += x[i] * g; if (++p === N) p = 0; }
  }
}
const memo = fn => { const m = new Map(); return k => m.get(k) || (m.set(k, fn(k)), m.get(k)); };

const struck = {
  drums(sr, k) {
    const t = new Tape(sr, 32);
    for (let b = 0; b < 32; b++) {
      const e = b % 4;
      if (e === 0 || e === 2) t.hit(k.kick, b, e ? .62 : .75);
      if (e === 1 || e === 3) { t.hit(k.brush, b, .5); t.hit(k.snare, b, .13); }
      t.hit(k.swish, b, e % 2 ? .10 : .17, .01);
      t.hit(k.hat, b, .12); t.hit(k.hat, b + .5, e % 2 ? .22 : .15);
      if (b % 8 === 7) t.hit(k.brush, b + .5, .3);
    }
    for (const [b, g] of [[30, .3], [30.25, .16], [30.5, .3], [31, .42], [31.25, .22], [31.5, .5]]) t.hit(k.snare, b, g * .7);
    return t.d;
  },
  bells(sr, k) {
    const t = new Tape(sr, 16);
    for (let b = 0; b < 16; b++) { t.hit(k.jing[b % 3], b, b % 2 ? .62 : .42, .008); t.hit(k.jing[(b + 1) % 3], b + .5, .24, .01); }
    return t.d;
  },
  wood(sr, k) {
    const t = new Tape(sr, 16);
    for (let bar = 0; bar < 4; bar++) for (const [b, w, g] of bar === 3 ? [[0, 0, .5], [.5, 0, .3], [1, 1, .5], [2, 0, .4], [2.25, 0, .3], [2.5, 1, .45], [3, 1, .6], [3.5, 0, .5]] : [[0, 0, .5], [1.5, 0, .4], [2, 1, .5], [3, 0, .3], [3.5, 1, .45]]) t.hit(w ? k.wood2 : k.wood, bar * 4 + b, g);
    for (let b = 1; b < 16; b += 2) t.hit(k.tamb, b, .22);
    return t.d;
  },
  glock(sr) {
    const t = new Tape(sr, BEATS), nt = memo(m => bell(sr, hz(m), 1.6, GLK));
    for (const [b, m] of GLOCK) t.hit(nt(m), b, .34);
    return t.d;
  },
  // the tune again on a toy marimba, so that the kazoo can sit out every other time round
  toy(sr) {
    const t = new Tape(sr, BEATS), nt = memo(m => add(pluck(sr, hz(m), .5, { soft: .5, ring: .5, bright: 3500 }, rng(m)), bell(sr, hz(m), .5, [[1, 1, .09], [3.98, .25, .025]]), sr, 0, .8));
    for (const [b, d, m] of TUNE) { t.hit(nt(m), b, .36); if (d > 1.2) t.hit(nt(m), b + 1, .2); }
    return t.d;
  },
  strum(sr) {                                        // ukulele chops on the off-beats
    const t = new Tape(sr, BEATS), nt = memo(m => pluck(sr, hz(m), .3, { soft: .42, ring: .28, bright: 5200, pick: .3 }, rng(m)));
    for (let b = 1; b < BEATS; b += 2) {
      const v = chordAt(b)[0]; if (b === 61) continue;
      v.forEach((m, i) => t.hit(nt(m + 12), b + i * .018, .15));
      if (b % 8 === 3) v.forEach((m, i) => t.hit(nt(m + 12), b + .5 + (2 - i) * .018, .09));
    }
    return t.d;
  },
  tense(sr, k) {                                     // 8 bars: tiptoe strings, clock, heartbeat
    const t = new Tape(sr, 32), nt = memo(m => pluck(sr, hz(m), .5, { soft: .5, ring: .42, bright: 3800, pick: .25 }, rng(m)));
    const s = [[0, 50], [1, 56], [1.5, 57], [2, 60], [3.5, 57], [4, 49], [5, 55], [5.5, 56], [6, 59], [7.5, 56], [8, 50], [9, 56], [9.5, 57], [10, 60], [11, 65], [12, 66], [13.5, 63], [14, 60],
      [16, 55], [17, 58], [18, 56], [19, 59], [20, 57], [21, 60], [22, 58], [23, 61], [24, 59], [24.5, 62], [25, 65], [26, 60], [26.5, 63], [27, 66], [28, 61], [28.5, 64], [29, 67], [30, 70], [30.5, 67], [31, 64]];
    for (const [b, m] of s) { t.hit(nt(m), b, .5); t.hit(nt(m + 12), b, .26, .012); }
    for (let b = 0; b < 32; b++) { t.hit(b % 2 ? k.tock : k.tick, b, .3, 0); if (b >= 16) t.hit(k.tick, b + .5, .12, 0); }
    for (let b = 0; b < 32; b += 4) { t.hit(k.kick, b, .5); t.hit(k.kick, b + .5, .32); }
    return t.d;
  },
  party(sr, k) {                                     // finale drums
    const t = new Tape(sr, 32);
    for (let b = 0; b < 32; b++) {
      const e = b % 4;
      t.hit(k.bigkick, b, e % 2 ? .42 : .6, 0); if (e === 2) t.hit(k.bigkick, b + .75, .3);
      if (e % 2) { t.hit(k.snare, b, .5); t.hit(k.clap, b, .62, .006); }
      t.hit(k.hat, b, .2); t.hit(k.hat, b + .25, .1); t.hit(k.open, b + .5, .24); t.hit(k.hat, b + .75, .13);
      t.hit(k.tamb, b + .5, .2); if (e === 3) t.hit(k.snare, b + .75, .14);
    }
    t.hit(k.crash, 0, .3, 0);
    for (const [b, g] of [[30, .3], [30.25, .25], [30.5, .4], [30.75, .3], [31.25, .35], [31.5, .5], [31.75, .55]]) { t.hit(k.snare, b, g); t.hit(k.clap, b, g * .5); }
    return t.d;
  },
  slap(sr) {
    const t = new Tape(sr, BEATS), r = rng(3), th = env(svf(noise(sr, .02, r), sr, 1800, 1, 'bp'), sr, .0005, .004);
    const thumb = memo(m => norm(drive(add(add(pluck(sr, hz(m), .5, { soft: .35, ring: 1.6, bright: 2600, pick: .12 }, rng(m)), sine(sr, .4, hz(m), .2, .002), sr, 0, .7), th, sr, 0, 1.2), 1.6)));
    const popn = memo(m => norm(drive(add(pluck(sr, hz(m), .3, { soft: .12, ring: .7, bright: 7000, pick: .06 }, rng(m + 9)), th, sr, 0, 2), 1.5)));
    const cut = (x, d) => env(x.slice(0, Math.ceil(d * sr)), sr, .0005, 9, .012);
    for (let h = 0; h < BEATS / 2; h++) {
      const c = CH[FORM[h]], n = CH[FORM[(h + 1) % FORM.length]], b = h * 2, R = c[1], O = R + 12;
      if (h === 31) { t.hit(cut(thumb(R), .2), b, .6); continue; }
      t.hit(cut(thumb(R), .3), b, .66, 0); t.hit(cut(popn(O), .11), b + .5, .4); t.hit(cut(thumb(R), .1), b + .75, .4);
      if (h % 2) { t.hit(cut(thumb(c[2] + (c[2] < R ? 12 : 0)), .18), b + 1, .5); t.hit(cut(popn(O), .1), b + 1.25, .3); t.hit(cut(thumb(n[1] + (n[1] > R ? -1 : 1)), .15), b + 1.5, .5); }
      else { t.hit(cut(popn(O - 2 + (c[3].includes((O - 2) % 12) ? 0 : 2)), .1), b + 1, .36); t.hit(cut(thumb(R), .16), b + 1.5, .5); }
    }
    return t.d;
  },
  clav(sr) {
    const t = new Tape(sr, BEATS), nt = memo(m => svf(pluck(sr, hz(m), .2, { soft: .1, ring: .5, bright: 9000, pick: .1 }, rng(m)), sr, s => 900 + 2600 * Math.exp(-s / .05), 1.6));
    const sh = memo(m => env(nt(m).slice(0, Math.ceil(.055 * sr)), sr, .0005, 1, .01));
    for (let b = 0; b < BEATS; b += 2) {
      if (b === 62) continue; const v = chordAt(b)[0];
      for (const [p, i, g, l] of [[0, 0, .24, 1], [.25, 2, .12, 0], [.5, 1, .3, 1], [.75, 2, .22, 0], [1.25, 0, .2, 0], [1.5, 1, .32, 1], [1.75, 2, .16, 0]]) { t.hit((l ? nt : sh)(v[i]), b + p, g); if (l) t.hit(nt(v[(i + 2) % 3]), b + p, g * .7); }
    }
    return t.d;
  },
};

// ------------------------------------------------------------------ sustained instruments

const OAC = () => globalThis.OfflineAudioContext || globalThis.webkitOfflineAudioContext;
const shaper = (c, k, bias = 0) => { const w = c.createWaveShaper(), n = 1024, a = new Float32Array(n), z = Math.tanh(bias * k); for (let i = 0; i < n; i++) a[i] = Math.tanh((i / (n - 1) * 2 - 1 + bias) * k) - z; w.curve = a; return w; };
const filt = (c, type, f, q = .7, g = 0) => { const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.gain.value = g; return b; };
const gain = (c, v) => { const g = c.createGain(); g.gain.value = v; return g; };
const chain = (...n) => { for (let i = 1; i < n.length; i++) n[i - 1].connect(n[i]); return n[n.length - 1]; };

// one player: oscillators that run for the whole loop, steered note by note, so slides come free
function player(c, notes, out, { waves, vib = 0, rate = 5.6, glide = .05, att = .012, rel = .025, vol = 1, amp }) {
  const g = gain(c, 0), osc = waves.map(([type, cents, v]) => { const o = c.createOscillator(), a = gain(c, v); o.type = type; o.detune.value = cents; o.frequency.value = 200; chain(o, a, g); o.start(); return o; });
  if (vib) { const l = c.createOscillator(), d = gain(c, 0); l.frequency.value = rate; l.connect(d); osc.forEach(o => d.connect(o.detune)); l.start();
    for (const [b, d1] of notes) { const t = T(b); d.gain.setTargetAtTime(d1 > 1 ? vib * .15 : vib * .3, t, .01); if (d1 > 1) d.gain.setTargetAtTime(vib, t + .16, .12); } }
  for (const [b, d, m, scoop = 0, fall = 0] of notes) {
    const t = T(b), e = T(b + d), f = hz(m);
    for (const o of osc) {
      o.frequency.setValueAtTime(f * 2 ** ((scoop || -.35) / 12), t); o.frequency.exponentialRampToValueAtTime(f, t + (scoop ? glide * (1 + Math.abs(scoop) * .25) : glide * .5));
      if (fall) { o.frequency.setValueAtTime(f, e - .13); o.frequency.exponentialRampToValueAtTime(f * 2 ** (fall / 12), e + .04); }
    }
    const v = vol * (amp ? amp(b, d) : 1);
    g.gain.setTargetAtTime(v, t, att); g.gain.setTargetAtTime(v * .78, t + .09, .1); g.gain.setTargetAtTime(0, Math.max(t + .05, e - rel), rel);
  }
  g.connect(out); return g;
}
const sustained = {
  lead: [1, c => {
    const kz = gain(c, 1), tp = gain(c, 1);
    // kazoo: buzzing membrane, nasal formants
    chain(kz, shaper(c, 2.6, .25), filt(c, 'highpass', 330), filt(c, 'peaking', 980, 1.6, 9), filt(c, 'peaking', 2700, 2.2, 7), filt(c, 'lowpass', 5200, .6), gain(c, .17), c.destination);
    player(c, TUNE.filter(n => n[0] < 64), kz, { waves: [['sawtooth', 0, .34], ['square', 7, .16]], vib: 34, rate: 5.9, glide: .055 });
    // muted trumpet with a hand over the bell: the filter opens on every long note
    const wah = filt(c, 'bandpass', 1300, 1.1), top = filt(c, 'peaking', 2500, 2, 8);
    const B = TUNE.filter(n => n[0] >= 64);
    for (const [b, d] of B) { const t = T(b); wah.frequency.setTargetAtTime(d > 1 ? 750 : 1300, t, .008); wah.frequency.setTargetAtTime(d > 1 ? 1900 : 1500, t + .05, d > 1 ? .12 : .04); }
    chain(tp, shaper(c, 1.6, .1), wah, top, filt(c, 'highpass', 300), filt(c, 'lowpass', 6500), gain(c, .43), c.destination);
    player(c, B, tp, { waves: [['sawtooth', 0, .5]], vib: 26, rate: 5.3, glide: .06, att: .018, rel: .035 });
  }],
  bass: [.5, c => {                                  // tuba, with a little valve puff
    const n = [];
    for (let b = 0; b < BEATS; b += 2) {
      const ch = chordAt(b), same = FORM[b / 2 - 1] === FORM[b / 2] && b % 4 === 2;
      if (b === 62) { n.push([62, .4, 41], [63, .45, 40], [63.5, .45, 39]); continue; }
      n.push([b, .95, same ? ch[2] : ch[1], -.8]);
      if (b % 8 === 6) { const nx = chordAt(b + 2)[1]; n.push([b + 1, .45, nx + 2 - (nx > 44 ? 4 : 0)], [b + 1.5, .45, nx + (nx > 44 ? -1 : 1)]); }
    }
    const lp = filt(c, 'lowpass', 500, 1.2);
    for (const [b, d] of n) { const t = T(b); lp.frequency.setTargetAtTime(1500, t, .012); lp.frequency.setTargetAtTime(560, t + .05, .09); }
    chain(lp, shaper(c, 3.2, .2), filt(c, 'highpass', 62, .6), filt(c, 'lowshelf', 130, .7, -5), filt(c, 'peaking', 430, .8, 8), filt(c, 'lowpass', 2200), gain(c, .4), c.destination);
    player(c, n, lp, { waves: [['sawtooth', 0, .42], ['triangle', 0, .5]], glide: .035, att: .014, rel: .05 });
  }],
  pah: [.5, c => {                                   // wheezy accordion
    const out = gain(c, .13), lp = filt(c, 'lowpass', 2600, .8); chain(lp, filt(c, 'highpass', 260), filt(c, 'peaking', 1100, 1, 4), out, c.destination);
    for (let i = 0; i < 3; i++) {
      const n = []; for (let b = 1; b < BEATS; b += 2) { const m = chordAt(b)[0][i]; if (b === 61) n.push([60, .4, m], [61, .3, m]); else { n.push([b, .42, m]); if (b % 8 === 7) n.push([b + .5, .3, m]); } }
      player(c, n, lp, { waves: [['sawtooth', -9, .5], ['sawtooth', 9, .5]], glide: .02, att: .01, rel: .03 });
    }
  }],
  counter: [.5, c => {
    const lp = filt(c, 'lowpass', 1900, .8); chain(lp, filt(c, 'highpass', 150), gain(c, .3), c.destination);
    player(c, COUNTER, lp, { waves: [['square', 0, .36], ['triangle', 3, .3]], vib: 14, rate: 5, glide: .04, att: .035, rel: .05 });
  }],
  brass: [.5, c => {                                  // stabs in the gaps, and a harmony under the tune
    const hits = []; // [beat, length]
    for (let bar = 0; bar < BARS; bar++) { const b = bar * 4; if (bar === 15) hits.push([b, .4], [b + 1, .5]); else if (bar === 23) hits.push([b, .4], [b + .5, .4], [b + 1, .4], [b + 2.5, .35], [b + 3, .8]); else if (bar % 4 === 3) hits.push([b + 2.5, .3], [b + 3, .3], [b + 3.5, .4]); else if (bar % 2) hits.push([b + 1.5, .35], [b + 3, .7]); else hits.push([b + 1.5, .3], [b + 2.5, .3]); }
    const lp = filt(c, 'lowpass', 900, 1.3);
    for (const [b, d] of hits) { const t = T(b); lp.frequency.setTargetAtTime(d > .6 ? 3400 : 4600, t, .02); lp.frequency.setTargetAtTime(1100, t + .09, .09); }
    chain(lp, shaper(c, 1.4, .06), filt(c, 'peaking', 1500, .9, 4), filt(c, 'highpass', 190), gain(c, .4), c.destination);
    for (let i = 0; i < 4; i++) player(c, hits.map(([b, d]) => { const v = chordAt(b)[0]; return [b, d, i < 3 ? v[i] + 12 : v[1], -1, d > .6 ? -3 : 0]; }), lp, { waves: [['sawtooth', -6 + i * 2, .2], ['sawtooth', 7 - i * 2, .2]], glide: .03, att: .014, rel: .03, vib: 12 });
  }],
};
async function renderSustained(sr, [scale, build]) {
  const rate = Math.round(sr * scale), n = Math.round(LOOP * rate), tail = Math.round(.6 * rate);
  const c = new (OAC())(1, n + tail, rate); build(c);
  const b = await new Promise((ok, no) => { c.oncomplete = e => ok(e.renderedBuffer); const p = c.startRendering(); p && p.then && p.then(ok, no); });
  const x = b.getChannelData(0), d = x.slice(0, n); for (let i = 0; i < tail; i++) d[i] += x[n + i];
  return [d, rate];
}

// ------------------------------------------------------------------ effects

async function effects(sr, k, wait) {
  const r = rng(21), F = {}, blank = d => new Float32Array(Math.ceil(d * sr));
  const N = (d, f, q, m, dec, att) => env(svf(noise(sr, d, r), sr, f, q, m), sr, att ?? .0008, dec);
  const G = (m, d = 1.2) => bell(sr, hz(m), d, GLK);
  const FB = 698.46;
  // four takes of one plastic-brick pop, tuned to F5 and re-pitched on playback
  F.pops = [0, 1, 2, 3].map(i => {
    const o = blank(.075);
    add(o, sine(sr, .07, t => FB * (1 - (.42 + i * .04) * Math.exp(-t / .0035)), .0135 + i * .001, .0012), sr, 0, .9);
    add(o, sine(sr, .03, FB * (2.02 + i * .05), .005), sr, 0, .22);
    add(o, sine(sr, .05, FB * .5, .010, .002), sr, 0, .3);
    add(o, N(.006, 3600 + i * 350, .8, 'bp', .0012), sr, 0, .5);
    return norm(o, .8);
  });
  // the brittle half of a break: a snap, a scatter of splinters and a short knock underneath
  F.crunch = [0, 1, 2, 3].map(i => {
    const o = blank(.16); add(o, N(.012, 2600 + i * 500, .7, 'bp', .0028), sr, 0, 1); add(o, N(.1, t => 5200 - 26000 * t + i * 300, 1.1, 'bp', .02, .002), sr, .004, .5); add(o, sine(sr, .07, t => 118 + i * 9 + 170 * Math.exp(-t / .006), .018, .001), sr, 0, .95);
    for (let k = 0; k < 5; k++) add(o, N(.012, 3000 + r() * 4200, 2.4, 'bp', .0018), sr, .018 + r() * .09, .5 * (1 - k * .13)); return norm(drive(o, 1.3), .8);
  });
  F.boom = blank(.6); add(F.boom, sine(sr, .5, t => 46 + 130 * Math.exp(-t / .028), .11, .001), sr); add(F.boom, N(.03, 1500, .7, 'bp', .007), sr, 0, 1); add(F.boom, N(.4, t => 500 + 3600 * Math.exp(-t / .05), .7, 'lp', .07, .002), sr, 0, .8); for (let k = 0; k < 9; k++) add(F.boom, N(.014, 2500 + r() * 4500, 2.2, 'bp', .002), sr, .03 + r() * .25, .4); norm(drive(F.boom, 1.6), .85);
  F.crack = blank(.5); for (let k = 0; k < 7; k++) add(F.crack, N(.03, 900 + r() * 1800, 1.4, 'bp', .005), sr, k * .026 + r() * .015, .9); add(F.crack, sine(sr, .4, t => 420 - 640 * t, .16, .02), sr, .12, .2); norm(F.crack, .7);
  F.tick = norm(add(sine(sr, .05, t => 1500 + 700 * Math.exp(-t / .004), .007, .0008), N(.008, 4200, 1.5, 'bp', .0014), sr, 0, .5), .5);
  F.shot = norm(N(.06, t => 900 + 1500 * Math.exp(-t / .015), 1.2, 'bp', .014, .003), .6);
  F.hop = norm(add(sine(sr, .16, t => 230 + 420 * (t / .16) ** .7, .06, .004), sine(sr, .1, t => 460 + 840 * (t / .16) ** .7, .025, .004), sr, 0, .25), .6);
  F.land = norm(add(add(sine(sr, .16, t => 82 + 130 * Math.exp(-t / .014), .038), N(.07, 900, .8, 'bp', .016), sr, 0, .6), k.wood2, sr, .004, .22), .75);
  await wait();
  F.empty = blank(.9); add(F.empty, sine(sr, .09, t => 300 + 900 * Math.min(1, t / .03), .025, .002), sr, 0, .7); add(F.empty, N(.02, 2200, .8, 'bp', .004), sr, 0, .5);
  [77, 81, 84].forEach((m, i) => add(F.empty, G(m, .8), sr, .055 + i * .055, .28)); norm(F.empty, .7);
  F.bad = blank(.42); [[0, 196], [.15, 155]].forEach(([at, f]) => add(F.bad, horn(sr, at ? .24 : .11, t => f * (1 + .012 * Math.sin(t * 190)), 900, t => Math.min(1, t / .006)), sr, at, .5)); norm(drive(F.bad, 1.3), .5);
  F.select = norm(add(k.wood.slice(), G(89, .3), sr, .012, .3).slice(0), .5);
  F.select = norm(add(add(blank(.4), k.wood, sr), G(89, .35), sr, .012, .35), .55);
  F.hook = blank(.7); add(F.hook, N(.13, t => 700 + 3800 * (t / .13), 1.5, 'bp', .06, .05), sr, 0, .5);
  add(F.hook, bell(sr, 1210, .5, [[1, 1, .06], [1.51, .8, .09], [2.33, .6, .05], [3.9, .4, .03]]), sr, .12, .5); add(F.hook, k.wood2, sr, .12, .4); norm(F.hook, .65);
  F.cake = blank(.4); add(F.cake, sine(sr, .34, t => 58 + 120 * Math.exp(-t / .02), .075), sr); add(F.cake, sine(sr, .2, t => 116 + 170 * Math.exp(-t / .02), .045), sr, 0, .7);
  add(F.cake, bell(sr, 415, .25, [[1, 1, .025], [1.62, .7, .02], [2.71, .5, .012]]), sr, 0, .5); add(F.cake, N(.09, 1300, .8, 'bp', .02), sr, 0, .7); norm(drive(F.cake, 1.7), .85);
  await wait();
  F.clang = blank(2.6); add(F.clang, bell(sr, hz(77), 2.5, [[.5, .5, .8], [1, 1, .7], [1.19, .6, .5], [1.5, .45, .45], [2, .6, .35], [2.51, .3, .25], [3.01, .2, .18], [4.17, .14, .1]]), sr);
  add(F.clang, N(.03, 3200, .8, 'bp', .006), sr, 0, .8); for (let i = 0; i < 5; i++) add(F.clang, k.jing[i % 3], sr, .12 + i * .09, .32 * .75 ** i); norm(F.clang, .8);
  await wait();
  F.breach = blank(1.9); { // cloth tearing, then a curious little shimmer
    const rip = noise(sr, .42, r); let g = 0; for (let i = 0; i < rip.length; i++) { if (r() < .012) g = .4 + r(); g *= .994; rip[i] *= g; } svf(rip, sr, t => 1400 + 4200 * t / .42, 1, 'bp'); add(F.breach, env(rip, sr, .004, .35, .04), sr, 0, 2.2);
    [65, 69, 73, 77, 81, 85, 89].forEach((m, i) => add(F.breach, G(m + 12, .9), sr, .4 + i * .055, .16 + i * .012)); add(F.breach, sine(sr, .3, t => 60 + 70 * Math.exp(-t / .03), .08), sr, .36, .7); } norm(F.breach, .7);
  await wait();
  F.scratch = blank(.75); { // a record pushed back and forth, then the needle skids off
    let p = 0; const v = t => t < .5 ? Math.sin(t * 2 * Math.PI * 5.2) * (1 - t * .5) : 1.5 - (t - .5) * 5; const s = make(sr, .75, t => { p += Math.abs(v(t)) * 640 / sr; const q = p % 1; return (q * 2 - 1) * .5 + (r() * 2 - 1) * .8; });
    svf(s, sr, t => 350 + 3300 * Math.abs(v(t)), 2.2, 'bp'); for (let i = 0; i < s.length; i++) { const t = i / sr; s[i] *= Math.min(1, Math.abs(v(t)) * 1.6) * Math.min(1, (.75 - t) / .12) * Math.min(1, t / .003); } add(F.scratch, s, sr); add(F.scratch, sine(sr, .1, t => 80 + 100 * Math.exp(-t / .01), .03), sr, .5, .4); } norm(drive(F.scratch, 1.4), .75);
  await wait();
  { // sad trombone: three steps down and a long wobbling one
    const o = blank(2.9), seq = [[0, .34, 58], [.4, .34, 57], [.8, .34, 56], [1.2, 1.45, 55]];
    for (const [at, d, m] of seq) { const L = d > 1; add(o, horn(sr, d, t => hz(m - 1.2 * Math.exp(-t / .03) - (L ? Math.max(0, t - .75) * 2.2 : 0) + (L ? .55 : .1) * Math.sin(t * 2 * Math.PI * 5.4) * Math.min(1, t / .3)), t => L ? 750 + 650 * Math.sin(t * 2 * Math.PI * 5.4 - 1) * Math.min(1, t / .3) : 500 + 1500 * Math.sin(Math.min(1, t / .26) * Math.PI), t => Math.min(1, t / .025) * (L ? Math.exp(-Math.max(0, t - .5) / .6) : 1)), sr, at, .7); }
    add(o, k.kick, sr, 2.62, .6); add(o, k.crash.slice(0, Math.floor(.25 * sr)).map((v, i) => v * Math.exp(-i / sr / .05)), sr, 2.62, .5); F.lose = norm(drive(o, 1.3), .8); }
  await wait();
  { const o = blank(2.2), ch = [53, 60, 65, 69, 72, 77];
    for (const [at, d] of [[0, .13], [.2, 1.1]]) ch.forEach((m, i) => add(o, horn(sr, d, t => hz(m - .8 * Math.exp(-t / .02) + (d > 1 ? .12 : 0) * Math.sin(t * 34 + i)) * (1 + (i % 2 ? .002 : -.002)), t => 900 + 3600 * Math.min(1, t / .03) * Math.exp(-t / .5), t => Math.min(1, t / .012) * (d > 1 ? Math.exp(-Math.max(0, t - .35) / .4) : 1), 1), sr, at, .22));
    add(o, k.crash, sr, .2, .45); add(o, k.bigkick, sr, .2, .5); add(o, k.snare, sr, 0, .4); add(o, k.snare, sr, .2, .4); [77, 81, 84, 89].forEach((m, i) => add(o, G(m, 1.2), sr, .24 + i * .045, .2)); F.tada = norm(o, .85); }
  await wait();
  F.poof = blank(1.0); add(F.poof, N(.5, t => 380 + 2400 * Math.exp(-t / .07), .7, 'lp', .11, .008), sr, 0, 1.6); add(F.poof, sine(sr, .2, t => 65 + 90 * Math.exp(-t / .03), .05), sr, 0, .5); [89, 96, 93, 101].forEach((m, i) => add(F.poof, G(m, .5), sr, .08 + i * .05, .1)); norm(F.poof, .7);
  // Santa grows: a rubbery swell with a tuba underneath
  F.step = blank(.6); add(F.step, horn(sr, .34, t => 87.3 * (1 + .5 * Math.min(1, t / .16)) * (1 + .03 * Math.sin(t * 90) * Math.exp(-t / .1)), t => 380 + 1500 * Math.min(1, t / .16), t => Math.min(1, t / .01) * Math.exp(-t / .16), 2), sr, 0, .6); add(F.step, sine(sr, .3, t => 260 + 440 * Math.min(1, t / .16) + 26 * Math.sin(t * 100), .1, .01), sr, 0, .35); add(F.step, G(84, .5), sr, .15, .3); norm(F.step, .75);
  return F;
}

// ------------------------------------------------------------------ the mixing desk

// stem: [pan, room send]
const STEMS = {
  bass: [0, .08], pah: [.28, .22], strum: [-.3, .2], drums: [.04, .14], bells: [.38, .22], wood: [-.42, .25], lead: [-.06, .24], toy: [-.1, .3],
  glock: [-.36, .4], counter: [.32, .3], tense: [-.05, .45], party: [0, .1], slap: [0, .05], clav: [-.4, .16], brass: [.3, .26],
};
const HALF = ['toy', 'slap', 'clav'];               // rendered at half rate: nothing much above 8 kHz
const FINALE = ['party', 'slap', 'clav', 'brass'];
const MIX = {                                        // [level] or [level, progress at which it enters]
  title:  { bass: [1], pah: [.9], strum: [1.6], drums: [.6], bells: [.8], lead: [.95], glock: [.4] },
  play:   { bass: [1], pah: [.95], strum: [1.8, .05], drums: [.95], bells: [.65], lead: [.95], glock: [.4, .1], wood: [.8, .4], counter: [.6, .6] },
  tense:  { tense: [1.5], bells: [.2] },
  finale: { party: [1.35], slap: [.92], clav: [2.15], brass: [1.02], lead: [1.6], glock: [.55], bells: [1.05], pah: [.65] },
  stop:   {},
};
const VOICE = .9;

export class Sound {
  constructor(opt = {}) {
    const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
    this.ctx = opt.ctx || (AC ? new AC({ latencyHint: 'interactive' }) : null);
    this.name = null; this.p = 0; this.ready = false; this.live = {}; this.t0 = 0; this.voices = {}; this.muted = false; this.steps = 0; this.lastPop = 0; this.heat = 0; this.heatAt = 0; this.lastPlay = {}; this.active = 0;
    if (!this.ctx) return;
    const c = this.ctx;
    this.master = gain(c, 1);
    const comp = (thr, ratio, knee, att, rel) => { const d = c.createDynamicsCompressor(); d.threshold.value = thr; d.ratio.value = ratio; d.knee.value = knee; d.attack.value = att; d.release.value = rel; return d; };
    // glue on the band, then a limiter and a soft ceiling over everything
    this.sum = gain(c, 1);
    const ceil = c.createWaveShaper(), cv = new Float32Array(4097); for (let i = 0; i < 4097; i++) { const x = i / 2048 - 1, a = Math.abs(x); cv[i] = Math.sign(x) * (a < .7 ? a : .7 + .25 * Math.tanh((a - .7) / .25)); } ceil.curve = cv;
    chain(this.sum, comp(-5, 16, 3, .002, .09), gain(c, .8), ceil, this.master, c.destination);
    this.duckM = gain(c, 1); this.duckS = gain(c, 1); this.music = gain(c, .26); this.fx = gain(c, .8);
    chain(this.music, comp(-16, 2.2, 10, .02, .2), this.duckM, this.sum); chain(this.fx, this.duckS, this.sum);
    this.room = c.createConvolver(); this.room.normalize = false; this.room.buffer = this.roomIR(c); chain(this.room, filt(c, 'highpass', 220), gain(c, .8), this.sum);
    this.roomM = gain(c, 1); this.roomS = gain(c, .16); this.roomM.connect(this.room); chain(this.duckS, this.roomS, this.room);
    this.voiceBus = gain(c, VOICE); this.an = c.createAnalyser(); this.an.fftSize = 1024; this.scope = new Float32Array(1024); this.voiceBus.connect(this.sum); this.voiceBus.connect(this.an);
    if (typeof document !== 'undefined' && !opt.ctx) document.addEventListener('visibilitychange', () => { if (this.unlocked) document.hidden ? c.suspend() : c.resume(); });
  }

  roomIR(c) {
    const sr = c.sampleRate, n = Math.ceil(.85 * sr), b = c.createBuffer(2, n, sr);
    for (let ch = 0; ch < 2; ch++) {
      const r = rng(90 + ch), d = b.getChannelData(ch); let lp = 0, e = 0;
      for (let i = 0; i < n; i++) { const t = i / sr; lp += (r() * 2 - 1 - lp) * (.12 + .55 * Math.exp(-t / .12)); d[i] = t < .009 ? 0 : lp * Math.exp(-t / .16) * Math.min(1, (n - i) / (.1 * sr)); }
      for (const [t, g] of ch ? [[.013, .5], [.029, .35], [.047, .22]] : [[.010, .5], [.023, .38], [.041, .25]]) d[Math.round(t * sr)] += g * 6;
      for (let i = 0; i < n; i++) e += d[i] * d[i]; e = 1 / Math.sqrt(e); for (let i = 0; i < n; i++) d[i] *= e;
    }
    return b;
  }

  async prepare(voices = {}) {
    const c = this.ctx; if (!c) return;
    const sr = c.sampleRate, buf = {}, wait = () => new Promise(r => setTimeout(r));
    const store = (name, d, rate) => { const b = c.createBuffer(1, d.length, rate); b.getChannelData(0).set(d); buf[name] = b; };
    const jobs = Object.entries(sustained).map(async ([n, s]) => { try { store(n, ...await renderSustained(sr, s)); } catch (e) { console.warn('stem', n, e); } });
    const v = Object.entries(voices || {}).map(async ([id, s]) => { try {
      const raw = atob(String(s).replace(/^data:[^,]*,/, '')), u = new Uint8Array(raw.length); for (let i = 0; i < raw.length; i++) u[i] = raw.charCodeAt(i);
      const b = await new Promise((ok, no) => { const p = c.decodeAudioData(u.buffer, ok, no); p && p.catch && p.catch(no); });
      // even out the takes by the loudness of their spoken parts
      const d = b.getChannelData(0), w = []; for (let i = 0; i + 960 < d.length; i += 960) { let e = 0; for (let j = 0; j < 960; j += 4) e += d[i + j] ** 2; w.push(e / 240); }
      w.sort((x, y) => y - x); const m = w.slice(0, Math.max(1, w.length >> 1)), rms = Math.sqrt(m.reduce((x, y) => x + y, 0) / m.length) || .1;
      this.voices[id] = { b, g: clamp(.2 / rms, .5, 1.8) };
    } catch (e) { console.warn('voice', id, e); } });
    await wait();
    const k = kit(sr); await wait(); const F = await effects(sr, k, wait); await wait();
    this.F = {}; for (const n in F) this.F[n] = (Array.isArray(F[n]) ? F[n] : [F[n]]).map(d => { const b = c.createBuffer(1, d.length, sr); b.getChannelData(0).set(d); return b; });
    for (const n in struck) { const rate = HALF.includes(n) ? sr / 2 : sr; store(n, struck[n](rate, k), rate); await wait(); }
    await Promise.all([...jobs, ...v]);
    this.buf = buf; this.ready = true;
    if (this.name && this.name !== 'stop') { const n = this.name; this.name = null; this.scene(n); }
  }

  unlock() {
    const c = this.ctx; if (!c) return; this.unlocked = true;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* not there */ }
    if (c.state !== 'running') { const p = c.resume(); p && p.catch && p.catch(() => {}); }
    const s = c.createBufferSource(); s.buffer = c.createBuffer(1, 1, c.sampleRate); s.connect(c.destination); s.start();
  }

  // ---- music
  startStem(n, at) {
    const c = this.ctx, [pan, send] = STEMS[n]; if (!this.buf[n] || this.live[n]) return;
    const s = c.createBufferSource(), g = gain(c, 0), p = this.pan(pan); s.buffer = this.buf[n]; s.loop = true; chain(s, g, p, this.music); chain(g, gain(c, send), this.roomM); s.start(at);
    this.live[n] = { s, g, v: 0 };
  }
  killStem(n, at) { const l = this.live[n]; if (!l) return; delete this.live[n]; l.g.gain.cancelScheduledValues(at); l.g.gain.setTargetAtTime(0, at, .03); l.s.stop(at + .4); l.s.onended = () => { l.s.disconnect(); l.g.disconnect(); }; }
  pan(v) { const c = this.ctx; if (!c.createStereoPanner) return gain(c, 1); const p = c.createStereoPanner(); p.pan.value = clamp(v, -1, 1); return p; }

  scene(name) {
    if (!MIX[name]) return; const c = this.ctx, was = this.name; this.name = name; if (!c || !this.ready || was === name) return;
    const now = c.currentTime;
    if (name === 'stop') { this.froze = this.beat(was); for (const n in this.live) { const l = this.live[n]; l.g.gain.cancelScheduledValues(now); l.g.gain.setTargetAtTime(0, now, .006); l.s.stop(now + .08); } this.live = {}; return; }
    if (name === 'play' && was !== 'tense') this.steps = 0;
    const running = Object.keys(this.live).length > 0;
    let at = now + .03;
    if (running) { const q = was === 'tense' && name === 'play' ? 2 : 1; at = this.t0 + Math.ceil((now + .02 - this.t0) / BEAT / q) * BEAT * q; }
    if (!running || name === 'finale' || was === 'finale') {      // from the top
      for (const n in this.live) this.killStem(n, at); this.t0 = at; this.leadTurn = 0;
      for (const n in STEMS) if (name === 'finale' ? MIX.finale[n] : !FINALE.includes(n)) this.startStem(n, at);
    }
    this.level_(at, running ? .05 : .004);
    if (!this.timer && typeof setInterval !== 'undefined' && !(OAC() && c instanceof OAC())) this.timer = setInterval(() => this.turn(), 400);
  }
  level_(at, tc) {
    const m = MIX[this.name], tune = this.name === 'play' && this.leadTurn % 2 ? 'toy' : 'lead';
    for (const n in this.live) {
      let e = m[n]; if (n === 'toy') e = tune === 'toy' ? [1.15] : null; if (n === 'lead' && tune !== 'lead') e = null;
      const v = !e ? 0 : e[1] === undefined ? e[0] : e[0] * clamp((this.p - e[1]) / .08, 0, 1), l = this.live[n];
      if (Math.abs(v - l.v) < .004) continue; l.v = v; l.g.gain.cancelScheduledValues(this.ctx.currentTime); l.g.gain.setTargetAtTime(v, at, tc);
    }
  }
  // every second time round, the toy marimba takes the tune and the kazoo gets its breath back
  turn() { if (this.ctx.state !== 'running' || !this.live.lead) return; const n = Math.floor((this.ctx.currentTime + .4 - this.t0) / LOOP); if (n > this.leadTurn) { this.leadTurn = n; this.level_(Math.max(this.ctx.currentTime, this.t0 + n * LOOP - .03), .02); } }
  progress(p) { this.p = clamp(+p || 0, 0, 1); if (this.ready && this.name && this.name !== 'stop') this.level_(this.ctx.currentTime, .5); }

  beat(name = this.name) {
    const c = this.ctx; if (name === 'stop') return this.froze || 0;
    if (!c || !this.ready || !name || (c.state !== 'running' && !this.unlocked)) return (performance.now() / 1000 / BEAT) % BEATS;
    return Math.max(0, (c.currentTime - (c.outputLatency || c.baseLatency || 0) - this.t0) / BEAT) % BEATS;
  }

  // ---- voice
  say(id) {
    const v = this.voices[id], c = this.ctx; if (!v || !c) return 0; this.shush(.03);
    if (!this.unlocked && c.state !== 'running') return v.b.duration;
    const s = c.createBufferSource(), g = gain(c, v.g), t = c.currentTime; s.buffer = v.b; chain(s, g, this.voiceBus); s.start(t + .02); this.talk = { s, g };
    for (const [d, x] of [[this.duckM, .34], [this.duckS, .42], [this.roomM, .34]]) { d.gain.cancelScheduledValues(t); d.gain.setTargetAtTime(x, t, .05); d.gain.setTargetAtTime(1, t + v.b.duration - .05, .22); }
    s.onended = () => { if (this.talk && this.talk.s === s) this.talk = null; }; return v.b.duration;
  }
  shush(tc = .03) {
    if (!this.talk) return; const t = this.ctx.currentTime, { s, g } = this.talk; this.talk = null; g.gain.setTargetAtTime(0, t, tc / 2); try { s.stop(t + tc * 4); } catch { /* over */ }
    for (const d of [this.duckM, this.duckS, this.roomM]) { d.gain.cancelScheduledValues(t); d.gain.setTargetAtTime(1, t, .15); }
  }
  level() {
    if (!this.talk) return 0; this.an.getFloatTimeDomainData(this.scope); let e = 0; for (const x of this.scope) e += x * x;
    return clamp(Math.sqrt(e / 1024) * 3.6 - .04, 0, 1);
  }
  mute(b) { this.muted = !!b; if (this.ctx) this.master.gain.setTargetAtTime(b ? 0 : 1, this.ctx.currentTime, .02); }

  // ---- effects
  play(name, { g = 1, rate = 1, pan = 0, at = 0, gap = .03, i = 0 } = {}) {
    const c = this.ctx; if (!c || !this.F || (!this.unlocked && c.state !== 'running')) return;
    const now = c.currentTime; if (name !== 'pops' && name !== 'crunch') { if (now - (this.lastPlay[name] ?? -9) < gap) return; this.lastPlay[name] = now; }
    const s = c.createBufferSource(), a = gain(c, g); s.buffer = this.F[name][i]; s.playbackRate.value = rate; chain(s, a, this.pan(pan), this.fx); s.start(Math.max(now, at)); this.active++; s.onended = () => { this.active--; s.disconnect(); a.disconnect(); };
  }
  pop(streak = 0, pan = 0) {
    const c = this.ctx; if (!c || !this.F) return; const now = c.currentTime, gap = .0165;
    this.heat = this.heat * Math.exp(-(now - this.heatAt) / .25) + 1; this.heatAt = now;
    // hits of one frame are spread out instead of stacked; a backlog is dropped
    const at = Math.max(now, this.lastPop + gap * (.85 + Math.random() * .4)); if (at > now + .05) return; this.lastPop = at;
    const sc = this.name === 'stop' || !this.live.lead ? CH.F[3] : chordAt((at - this.t0) / BEAT)[3], n = sc.length;
    // climb the scale of the present chord, then roll about at the top
    let d = Math.floor(streak / 4) + [0, 2, 1, 3][streak & 3]; const top = 2 * n + 1; if (d > top) d = top - Math.abs((d % (2 * n)) - n);
    const m = 72 + 12 * Math.floor(d / n) + sc[d % n], loud = 1 / Math.sqrt(1 + this.heat * .16);
    this.play('pops', { i: (Math.random() * 4) | 0, rate: hz(m) / 698.46 * (1 + (Math.random() - .5) * .008), g: 1.35 * loud * (streak % 4 ? .7 + Math.random() * .2 : 1) * (m > 88 ? .72 : 1), pan: pan * .7 + (Math.random() - .5) * .25, at });
  }
  crunch(pan = 0, big = false) { const c = this.ctx; if (!c || !this.F) return; const now = c.currentTime; if (!big && now - (this.crAt || 0) < .036) return; this.crAt = now; this.play('crunch', { i: (Math.random() * 4) | 0, rate: big ? .7 : .86 + Math.random() * .34, g: (big ? .8 : .5) / Math.sqrt(1 + this.heat * .07), pan: pan * .7 }); }
  boom(pan = 0) { this.play('boom', { g: .62, rate: .92 + Math.random() * .16, pan: pan * .4, gap: .12 }); }
  crack() { this.play('crack', { g: .7, rate: .9 + Math.random() * .2, gap: .15 }); }
  crash() { this.play('boom', { g: .5, rate: 1.15 + Math.random() * .25, gap: .07 }); }
  tick(k = 1, pan = 0) { this.play('tick', { g: .13 * k, rate: .7 + Math.random() * .9, pan: Math.max(-1, Math.min(1, pan)), gap: .03 }); }
  shot() { this.play('shot', { g: .11, rate: .9 + Math.random() * .25, pan: (Math.random() - .5) * .3, gap: .045 }); }
  hop() { this.play('hop', { g: .65, rate: .94 + Math.random() * .12 }); }
  land() { this.play('land', { g: .8, rate: .94 + Math.random() * .12 }); }
  empty() { this.play('empty', { g: .65 }); }
  bad() { this.play('bad', { g: .55, gap: .2 }); }
  select() { this.play('select', { g: .7 }); }
  hook() { this.play('hook', { g: .85 }); }
  cake() { this.play('cake', { g: .7, rate: .92 + Math.random() * .16, gap: .06 }); }
  clang() { this.play('clang', { g: .75, gap: .1 }); }
  breach() { this.play('breach', { g: .8, gap: .3 }); }
  scratch() { this.play('scratch', { g: .7, gap: .3 }); }
  lose() { this.play('lose', { g: .6, gap: .5 }); }
  tada() { this.play('tada', { g: .85, gap: .3 }); }
  poof() { this.play('poof', { g: .8, gap: .08 }); }
  step() { const m = [0, 2, 4, 7, 9, 12, 14, 16][Math.min(7, this.steps++)]; this.play('step', { g: .75, rate: 2 ** (m / 12), gap: .08 }); }
}
