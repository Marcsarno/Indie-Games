// Round 72: the one-mesh car shadow against the old per-piece shadow, same frame. Writes r72/shadow_before.png and r72/shadow_after.png
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 393, height: 760 }, deviceScaleFactor: 2 }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle&nomission', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  await pg.evaluate(async () => { const C = window.__city; C.setManual(true); for (let i = 0; i < 40; i++) { C.tick(1 / 30, false); if (i % 10 === 0) await new Promise(r => setTimeout(r, 0)); } C.swapRide('jeep'); for (let i = 0; i < 90; i++) { C.tick(1 / 30, false); if (i % 10 === 0) await new Promise(r => setTimeout(r, 0)); } C.tick(1 / 30, true); });
  await pg.screenshot({ path: __dirname + '/r72/shadow_after.png' });
  const n = await pg.evaluate(() => { const C = window.__city; let n = 0; C.scene.traverse(o => { if (o.name === 'shadow_proxy') { n++; o.userData.was = o.visible; const on = o.visible; o.visible = false; o.parent.traverse(q => { if (q.isMesh && q !== o && !/dent/i.test(q.name)) q.castShadow = on; }); } }); C.tick(0, true); return n; });
  await pg.screenshot({ path: __dirname + '/r72/shadow_before.png' }); console.log('proxies', n); await b.close();
})();
