const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const [w, h, n] of [[844, 390, 'a'], [932, 430, 'b'], [740, 360, 'c']]) {
    const pg = await b.newPage({ viewport: { width: w, height: h } }); pg.on('pageerror', e => console.log('ERR', e.message));
    await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
    await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
    await pg.evaluate(() => { const C = window.__city; C.setManual(true); for (let i = 0; i < 20; i++) C.tick(1 / 30, false); document.getElementById('b-slam').hidden = false; C.tick(1 / 30, true); });
    await pg.screenshot({ path: __dirname + '/r61/land_' + n + '.png' });
    console.log(n, JSON.stringify(await pg.evaluate(() => ['b-slam', 'b-door', 'b-gas', 'b-brake', 'minibox', 'corner'].map(id => { const r = document.getElementById(id).getBoundingClientRect(); return id + ':' + [r.left, r.top, r.right, r.bottom].map(Math.round).join(','); }))));
    await pg.close();
  }
  await b.close();
})();
