// Glancing wall hits: drive at the Publix front wall (y 656) at a shallow angle and log the speed kept. node glance.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 390, height: 844 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto((process.env.BASE || 'http://localhost:8102') + '/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  console.log(JSON.stringify(await pg.evaluate(() => { const C = window.__city, v = C.drive, I = C.input, H = 1 / 120, R = {}; C.setManual(true);
    for (const deg of [8, 15, 25, 40, 70]) { const a = deg * Math.PI / 180, s0 = 24; v.x = 118; v.z = -(656 - 4 - 14 * Math.tan(a)); v.th = -Math.PI / 2 + a; v.vx = s0 * Math.cos(a); v.vz = -s0 * Math.sin(a); v.w = 0; v.steer = 0; v.slide = false; v.boostT = 0; for (const k in I) I[k] = false; I.gas = true;
      let minS = 99, hit = false; for (let k = 0; k < 1.6 / H; k++) { C.step(H); if (v.inContact) hit = true; if (hit) minS = Math.min(minS, Math.hypot(v.vx, v.vz)); }
      R[deg + 'deg'] = { hit, minKmh: Math.round(minS * 3.6), afterKmh: Math.round(Math.hypot(v.vx, v.vz) * 3.6), headingOff: Math.round((v.th + Math.PI / 2) * 180 / Math.PI) }; }
    return R; })));
  await b.close();
})();
