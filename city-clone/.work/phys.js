// Handling numbers on open ground (x 3000): node phys.js [world]   (BASE=https://... for the live build)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 390, height: 844 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto((process.env.BASE || 'http://localhost:8102') + '/?world=' + (process.argv[2] || 'arcade') + '&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const out = await pg.evaluate(() => { const C = window.__city, v = C.drive, I = C.input, H = 1 / 120, R = {}; C.setManual(true);
    const reset = (sp) => { v.x = 3000; v.z = 0; v.th = 0; v.vx = 0; v.vz = -sp; v.w = 0; v.steer = 0; v.slide = false; v.boostT = 0; v.dcharge = 0; v.air = 0; for (const k in I) I[k] = false; };
    const sp = () => Math.hypot(v.vx, v.vz), run = (t, f) => { for (let k = 0; k < t / H; k++) { if (f && f(k * H) === false) return k * H; C.step(H); } return t; };
    reset(0); I.gas = true; R.t100 = +run(12, () => sp() < 27.78).toFixed(2); run(8); R.topKmh = Math.round(sp() * 3.6);
    reset(27.78); I.brake = true; const z0 = v.z; run(6, () => sp() > .3); R.brake100m = +Math.abs(v.z - z0).toFixed(1);
    R.corner = {};
    for (const s0 of [12, 18, 24, 30]) { reset(s0); I.gas = true; I.left = true; const x0 = v.x, z1 = v.z; let slid = false; const t = run(8, () => { if (v.slide) slid = true; return Math.abs(v.th) < Math.PI / 2; });
      R.corner[Math.round(s0 * 3.6) + 'kmh'] = { t90: +t.toFixed(2), exitKmh: Math.round(sp() * 3.6), radius: +Math.max(Math.abs(v.x - x0), Math.abs(v.z - z1)).toFixed(1), slid }; }
    reset(18); I.left = true; { const x0 = v.x, z1 = v.z; const t = run(8, () => Math.abs(v.th) < Math.PI / 2); R.liftCorner65 = { t90: +t.toFixed(2), exitKmh: Math.round(sp() * 3.6), radius: +Math.max(Math.abs(v.x - x0), Math.abs(v.z - z1)).toFixed(1) }; }
    reset(20); I.gas = true; I.left = true; { let wmax = 0; run(2.5, () => { wmax = Math.max(wmax, Math.abs(v.w)); }); reset(20); I.gas = true; I.left = true; R.turnIn = +run(2, () => Math.abs(v.w) < wmax * .8).toFixed(2); }
    // slalom: full left 0.5 s, then full right: time until the yaw rate has changed sign and reached half of its steady value
    reset(20); I.gas = true; I.left = true; run(.6); const w0 = v.w; I.left = false; I.right = true; R.flip = +run(3, () => !(Math.sign(v.w) !== Math.sign(w0) && Math.abs(v.w) > Math.abs(w0) * .5)).toFixed(2);
    // drift: hold Drift + left for 1 s at 105 km/h
    reset(29); I.gas = true; I.left = true; I.hand = true; run(1); R.drift1s = { deg: Math.round(Math.abs(v.th) * 180 / Math.PI), kmh: Math.round(sp() * 3.6) };
    return R; });
  console.log(JSON.stringify(out));
  await b.close();
})();
