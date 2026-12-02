const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const [w, h, n] of [[844, 390, 'land'], [390, 844, 'port']]) {
    const pg = await b.newPage({ viewport: { width: w, height: h } }); pg.on('pageerror', e => console.log('ERR', e.message));
    await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle&nomission', { timeout: 120000 });
    await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
    const r = await pg.evaluate(async () => { const C = window.__city, v = C.drive; C.setManual(true); v.x = 100; v.z = -433; v.th = -Math.PI / 2; v.vx = 0; v.vz = 0; C.input.gas = true; for (let i = 0; i < 30 * 9; i++) { C.tick(1 / 30, false); if (i % 3 === 0) await new Promise(r => setTimeout(r, 1)); } C.tick(1 / 30, true);
      const p = new C.THREE_.Vector3(v.x, .8, v.z).project(C.camera); return { kmh: Math.round(Math.hypot(v.vx, v.vz) * 3.6), carScreenY: +((1 - p.y) / 2).toFixed(3), carScreenX: +((p.x + 1) / 2).toFixed(3) }; });
    console.log(n, JSON.stringify(r)); await pg.screenshot({ path: __dirname + '/r63/carpos_' + n + '.png' }); await pg.close();
  }
  await b.close();
})();
