// Round 69: the new Jeep and Tesla with their doors open (shut lines, dark openings), play camera. node doors69.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 760, height: 430 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade', { timeout: 120000 });
  await pg.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.startsWith('gtcc-')) localStorage.removeItem(k); localStorage.setItem('gtcc-jobs-arcade', JSON.stringify(['dave'])); }); await pg.reload();
  await pg.waitForFunction(() => window.__city && !document.getElementById('title').hidden, null, { timeout: 240000 });
  await pg.click('#t-play'); await pg.waitForTimeout(2500); await pg.addStyleTag({ content: 'body > *:not(canvas) { display: none !important; } canvas { position: fixed; inset: 0; }' });
  for (const k of ['jeep', 'tesla']) {
    await pg.evaluate(k => window.__city.swapRide(k), k); await pg.waitForTimeout(700);
    console.log(k, JSON.stringify(await pg.evaluate(() => { const c = window.__city.drive.car; return { doors: Object.keys(c.doors), seats: Object.keys(c.seat), stands: Object.keys(c.stand), paint: c.paint.length, dims: c.dims }; })));
    await pg.evaluate(async () => { const C = window.__city, v = C.drive; C.setManual(true); v.car.setAll(true); for (let i = 0; i < 40; i++) { v.x = 250; v.z = -470; v.th = 0; v.vx = v.vz = 0; C.tick(1 / 30, false); }
      const cam = C.camera, yaw = .9, p = .32, dist = 7.5; cam.position.set(v.x + Math.sin(yaw) * Math.cos(p) * dist, .9 + Math.sin(p) * dist, v.z + Math.cos(yaw) * Math.cos(p) * dist); cam.lookAt(v.x, .8, v.z); cam.updateMatrixWorld(true); C.renderer.render(C.scene, cam); });
    await pg.screenshot({ path: __dirname + '/r69/doors_' + k + '.png' }); await pg.evaluate(() => { const C = window.__city; C.drive.car.setAll(false); C.setManual(false); }); await pg.waitForTimeout(500);
  }
  await b.close();
})();
