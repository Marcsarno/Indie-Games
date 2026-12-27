// The title screen: five picture layers that move against each other, with shots, cube debris and snow drawn between them.
const $ = i => document.getElementById(i), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const TONES = ['#c21a22', '#1f9a45', '#9c4218', '#ffbe0a', '#e2ab62', '#f7f1e8'];
const FACES = [[[1, 0, 0], [1, 2, 6, 5]], [[-1, 0, 0], [0, 4, 7, 3]], [[0, 1, 0], [3, 7, 6, 2]], [[0, -1, 0], [0, 1, 5, 4]], [[0, 0, 1], [4, 5, 6, 7]], [[0, 0, -1], [0, 3, 2, 1]]];
const PTS = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
const shadeHex = (h, k) => { const n = parseInt(h.slice(1), 16); return `rgb(${[n >> 16, n >> 8 & 255, n & 255].map(v => clamp(Math.round(v * k), 0, 255)).join()})`; };

export class Title {
  constructor(calm) {
    this.calm = calm; this.cv = $('tFx'); this.g = this.cv.getContext('2d'); this.t = 0; this.hit = 0; this.next = .7; this.wild = 0; this.on = true;
    this.shots = []; this.bits = []; this.flash = []; this.guns = [0, 1, 2, 3, 4].map(k => ({ el: $('tGift' + k), k: 0 }));
    this.snow = Array.from({ length: 70 }, (_, i) => ({ x: Math.random(), y: Math.random(), z: .3 + Math.random() ** 3 * 2.2, p: i }));
  }
  size(W, H) { const d = Math.min(devicePixelRatio || 1, 2); this.W = W; this.H = H; this.cv.width = W * d; this.cv.height = H * d; this.d = d; const dw = Math.min(W * 1.04, H * .485); this.dw = dw; this.gy = H * .755; this.cy = H * .6; }
  fire(k) {
    const g = this.guns[k], W = this.W; g.k = 1; const x = W * (.1 + k * .2), y = this.gy, tx = W / 2 + (Math.random() - .5) * this.dw * .5, ty = this.cy + (Math.random() - .6) * this.H * .13;
    this.shots.push({ x, y, tx, ty, t: 0 }); this.flash.push({ x, y, l: .13, s: W * .2 });
  }
  boom(x, y, n) { this.hit = 1; this.flash.push({ x, y, l: .16, s: this.W * .28 }); for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = this.W * (.25 + Math.random() * 1.1); this.bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - this.W * .55, s: this.W * (.007 + Math.random() ** 2 * .02), z: 1 + Math.random() * 1.6, c: TONES[Math.random() * 6 | 0], r: [Math.random() * 6, Math.random() * 6], w: [Math.random() * 9 - 4, Math.random() * 9 - 4], l: 1.5 }); } }
  cube(b) {
    const g = this.g, [a, c] = b.r, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(c), sb = Math.sin(c), rot = ([x, y, z]) => { const y1 = y * ca - z * sa, z1 = y * sa + z * ca; return [x * cb + z1 * sb, y1, z1 * cb - x * sb]; }, p = PTS.map(rot);
    for (const [n, q] of FACES) { const m = rot(n); if (m[2] <= .02) continue; const lum = .62 + .5 * clamp(-m[1] * .8 + m[2] * .35 - m[0] * .25, -.3, 1); g.beginPath(); q.forEach((i, k) => g[k ? 'lineTo' : 'moveTo'](b.x + p[i][0] * b.s, b.y + p[i][1] * b.s)); g.closePath(); g.fillStyle = g.strokeStyle = shadeHex(b.c, lum); g.lineWidth = b.s * .34; g.lineJoin = 'round'; g.stroke(); g.fill(); if (b.s > 5) { g.save(); g.globalAlpha = .22; g.clip(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(b.x + p[q[0]][0] * b.s * .5, b.y - b.s * .75, b.s * .8, b.s * .35, -.4, 0, 7); g.fill(); g.restore(); } }
  }
  glow(x, y, s, a) { const g = this.g, l = g.createRadialGradient(x, y, 0, x, y, s); l.addColorStop(0, `rgba(255,255,240,${a})`); l.addColorStop(.18, `rgba(255,232,150,${a * .9})`); l.addColorStop(.5, `rgba(255,150,40,${a * .35})`); l.addColorStop(1, 'rgba(255,120,20,0)'); g.fillStyle = l; g.fillRect(x - s, y - s, s * 2, s * 2); }
  step(dt) {
    if (!this.on) return; this.t += dt; const { t, W, H, g, d, calm } = this;
    this.next -= dt * (this.wild ? 7 : 1); if (this.next <= 0) { this.fire(Math.random() * 5 | 0); if (this.wild) this.fire(Math.random() * 5 | 0); this.next = .24 + Math.random() * .75; }
    for (let k = this.shots.length; k--;) { const s = this.shots[k]; s.t += dt / .2; if (s.t >= 1) { this.shots.splice(k, 1); this.boom(s.tx, s.ty, this.wild ? 9 : 7); } }
    this.hit = Math.max(0, this.hit - dt * 4); const h = this.hit * calm, sh = Math.sin(t * 61) * h, in1 = 1 - (1 - clamp(t / .7, 0, 1)) ** 3, z = this.wild ? 1 + this.wild ** 2 * .5 : 1; if (this.wild) this.wild += dt * .55;
    $('tBack').style.transform = `scale(${1.08 + Math.sin(t * .3) * .012 + (z - 1) * .3})`;
    $('tDeer').style.transform = `translate(-50%,${(1 - in1) * 60 - h * 1.6 + (z - 1) * 74}%) translateX(${sh * 5}px) rotate(${Math.sin(t * 2.1) * 1.3 * calm + sh * 1.4}deg) scale(${(1 + Math.sin(t * 4.2) * .008 + h * .035) * z},${(1 - Math.sin(t * 4.2) * .01 + h * .02) * z})`;
    this.guns.forEach((q, i) => { q.k = Math.max(0, q.k - dt * 5); const e = q.k ** 2, up = clamp((t - .25 - i * .08) / .35, 0, 1), y = (1 - up) ** 2 * 150 - Math.abs(Math.sin(t * 2.6 + i * 1.3)) * 3; q.el.style.transform = `translateY(${y + e * 9}%) scale(${1 + e * .12},${1 - e * .17})`; });
    const L = $('tLogo'), s = clamp((t - .35) / .5, 0, 1), ov = 1 + 2.2 * (s - 1) ** 3 + 1.2 * (s - 1) ** 2; L.style.transform = `translate(-50%,0) scale(${ov * (1 + h * .012) * (1 + (z - 1) * .12)}) rotate(${-2 + Math.sin(t * 1.3) * .9}deg)`; L.style.opacity = s > 0 ? 1 : 0;
    g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H); g.globalCompositeOperation = 'lighter';
    for (const s of this.shots) { const x = s.x + (s.tx - s.x) * s.t, y = s.y + (s.ty - s.y) * s.t, q = Math.max(0, s.t - .45), x0 = s.x + (s.tx - s.x) * q, y0 = s.y + (s.ty - s.y) * q, l = g.createLinearGradient(x0, y0, x, y); l.addColorStop(0, 'rgba(255,170,50,0)'); l.addColorStop(1, 'rgba(255,246,210,1)'); g.strokeStyle = l; g.lineWidth = W * .022; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x, y); g.stroke(); this.glow(x, y, W * .06, .9); }
    for (let k = this.flash.length; k--;) { const f = this.flash[k]; f.l -= dt; if (f.l <= 0) { this.flash.splice(k, 1); continue; } this.glow(f.x, f.y, f.s, clamp(f.l / .1, 0, 1)); }
    g.globalCompositeOperation = 'source-over';
    for (let k = this.bits.length; k--;) { const b = this.bits[k]; b.l -= dt; if (b.l <= 0 || b.y > H + 40) { this.bits.splice(k, 1); continue; } b.vy += W * 2.1 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.s = Math.min(b.s * (1 + dt * (b.z - 1) * .5), W * .034); b.r[0] += b.w[0] * dt; b.r[1] += b.w[1] * dt; this.cube(b); }
    for (const f of this.snow) { f.y += dt * (.03 + f.z * .035); if (f.y > 1.03) { f.y = -.03; f.x = Math.random(); } const x = (f.x + Math.sin(t * .6 + f.p) * .02) * W, y = f.y * H, r = f.z * 1.5; g.globalAlpha = f.z > 1.6 ? .5 : .85; g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.globalAlpha = 1;
  }
}
