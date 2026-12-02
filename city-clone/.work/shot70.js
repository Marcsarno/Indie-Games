// Round 69: close pictures of the three hero rides with the play camera (rear three-quarter and side). node hero69.js <outPrefix>
const { chromium } = require('playwright');
(async () => {
  const pre = process.argv[2] || 'before';
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 760, height: 430 }, deviceScaleFactor: 1 }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade', { timeout: 120000 });
  await pg.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.startsWith('gtcc-')) localStorage.removeItem(k); localStorage.setItem('gtcc-jobs-arcade', JSON.stringify(['dave'])); }); await pg.reload();
  await pg.waitForFunction(() => window.__city && !document.getElementById('title').hidden, null, { timeout: 240000 });
  await pg.click('#t-play'); await pg.waitForTimeout(2500);
  await pg.addStyleTag({ content: 'body > *:not(canvas) { display: none !important; } canvas { position: fixed; inset: 0; }' });
  for (const k of (process.env.KINDS || 'jeep,tesla,moto').split(',')) {
    await pg.evaluate(k => window.__city.swapRide(k, k === 'jeep' ? '#ffffff' : k === 'tesla' ? '#ffffff' : '#ffffff'), k); await pg.waitForTimeout(700);
    for (const [view, yaw, pitch, dist, up] of [['rear', .28, 22, 7.5, .9], ['front', Math.PI - .6, 11, 8.5, .9]]) {
      await pg.evaluate(async ([yaw, pitch, dist, up]) => { const C = window.__city, v = C.drive; C.setManual(true); v.x = 250; v.z = -470; v.th = 0; v.vx = v.vz = v.w = 0; for (let i = 0; i < 12; i++) { v.x = 250; v.z = -470; v.th = 0; v.vx = v.vz = 0; C.tick(1 / 30, false); }
        const cam = C.camera, p = pitch * Math.PI / 180; cam.position.set(v.x + Math.sin(yaw) * Math.cos(p) * dist, up + Math.sin(p) * dist, v.z + Math.cos(yaw) * Math.cos(p) * dist); cam.lookAt(v.x, up, v.z); cam.updateMatrixWorld(true); C.renderer.render(C.scene, cam); }, [yaw, pitch, dist, up]);
      await pg.screenshot({ path: __dirname + '/' + (process.env.DIR || 'r69') + '/' + pre + '_' + k + '_' + view + '.png' }); await pg.evaluate(() => window.__city.setManual(false));
    }
  }
  await b.close();
})();
