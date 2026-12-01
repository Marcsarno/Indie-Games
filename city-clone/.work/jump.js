// Arcade map: take each ramp at full throttle and log the flight; drive up the mountain road; node jump.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 390, height: 844 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const ramps = await pg.evaluate(() => window.__city.world.ramps);
  for (const [i, r] of ramps.entries()) {
    const out = await pg.evaluate(([x, y, h]) => { const C = window.__city, v = C.drive; C.setManual(true); const a = h * Math.PI / 180, dx = Math.cos(a), dy = Math.sin(a);
      const th = Math.atan2(-dx, dy);   // page: forward = (-sin th, -cos th) in (x, z), z = -y
      v.x = x - dx * 55; v.z = -(y - dy * 55); v.th = th; v.vx = dx * 20; v.vz = -dy * 20; v.w = 0; v.air = 0; for (const k in C.input) C.input[k] = false; C.input.gas = true;
      let air = 0, wet = 0, maxAir = 0, x0 = null, x1 = null, hits0 = v.hits || 0; const log = [];
      for (let k = 0; k < 150; k++) { C.tick(1 / 30, false); if (v.air > 0) { air++; if (!x0) x0 = [v.x, -v.z]; x1 = [v.x, -v.z]; } if (v.wetT > 0) wet++; }
      C.input.gas = false; const sp = Math.hypot(v.vx, v.vz) * 3.6;
      return { airFrames: air, from: x0 && x0.map(Math.round), to: x1 && x1.map(Math.round), wetFrames: wet, end: [Math.round(v.x), Math.round(-v.z)], kmh: Math.round(sp), hits: (v.hits || 0) - hits0 }; }, r);
    console.log('ramp', i, JSON.stringify(r), JSON.stringify(out));
  }
  // mountain: follow the dirt road from its foot to the summit
  const mt = await pg.evaluate(() => { const C = window.__city, v = C.drive, H = C.world.heights; const out = [];
    for (const [x, y] of [[880, 745], [850, 745], [820, 700], [880, 680]]) { v.x = x; v.z = -y; v.vx = v.vz = 0; C.tick(1 / 30, false); out.push([x, y, +v.car.group.position.y.toFixed(2)]); } return { n: H && (H.length || 1), out }; });
  console.log('mountain', JSON.stringify(mt));
  console.log('ai', await pg.evaluate(() => { const C = window.__city; return [C.ai ? Object.keys(C.ai).slice(0, 12) : null, C.allCars.length, C.ppl ? (C.ppl.length || Object.keys(C.ppl).length) : null]; }));
  await b.close();
})();
