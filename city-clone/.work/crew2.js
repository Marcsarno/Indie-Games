const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  for (const id of ['aaron', 'chris']) {
    await pg.evaluate(id => { const C = window.__city, h = C.crew.homes[id], v = C.drive; C.setManual(true); for (let i = 0; i < 90; i++) { v.x = h.x + 1; v.z = h.z + 9; v.th = 0; v.vx = v.vz = 0; C.rig.yaw = 0; C.tick(1 / 30, false); } C.tick(1 / 30, true); }, id);
    await pg.screenshot({ path: __dirname + '/r61/meet_' + id + '.png' });
  }
  await b.close();
})();
