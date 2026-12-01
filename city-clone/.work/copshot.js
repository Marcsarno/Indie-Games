const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const pg = await b.newPage({ viewport: { width: 390, height: 844 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  await pg.mouse.click(195, 300); await pg.keyboard.press('ArrowUp'); await pg.waitForTimeout(300);
  for (const [name, frames] of [['c1', 110], ['c2', 330], ['c3', 200]]) {
    await pg.evaluate(async (frames) => { const C = window.__city, v = C.drive, K = C.cops; C.setManual(true); if (!K.W.stars) { v.x = 70; v.z = -60; v.th = -Math.PI / 2; v.vx = 15; v.vz = 0; for (const k in C.input) C.input[k] = false; K.crime('t', 13); }
      for (let f = 0; f < frames; f++) { C.input.gas = Math.hypot(v.vx, v.vz) < 21; C.tick(1 / 30, f > frames - 4); if (f % 30 === 0) await new Promise(r => setTimeout(r, 0)); } }, frames);
    await pg.screenshot({ path: __dirname + '/r59/' + name + '.png' });
  }
  await b.close();
})();
