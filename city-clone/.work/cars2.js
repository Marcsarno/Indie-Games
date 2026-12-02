const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  for (const [k, c] of [['vortex', '#f2c21c'], ['stingray', '#e2231a']]) {
    await pg.evaluate(([k, c]) => { const C = window.__city, v = C.drive; C.setManual(true); C.swapRide(k, c); Object.assign(C.GARX, { rockets: true }); for (let i = 0; i < 260; i++) { v.x = 90 + i * .4; v.z = -433; v.th = -Math.PI / 2; v.vx = 12; v.vz = 0; C.tick(1 / 30, false); } C.tick(1 / 30, true); }, [k, c]);
    await pg.screenshot({ path: __dirname + '/r62/drive_' + k + '.png' });
  }
  await b.close();
})();
