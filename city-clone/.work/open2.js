const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 390, height: 844 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && !document.getElementById('title').hidden, null, { timeout: 240000 });
  await pg.click('#t-play'); await pg.waitForFunction(() => window.__city.missions.stage === 'curbside', null, { timeout: 60000 });
  for (let i = 0; i < 6; i++) { await pg.waitForTimeout(2200); await pg.screenshot({ path: __dirname + '/r60/o' + i + '.png' }); console.log(i, JSON.stringify(await pg.evaluate(() => { const C = window.__city; return { st: C.missions.stage, cam: C.camera.position.toArray().map(v => +v.toFixed(1)), fade: document.getElementById('fade').className, title: document.getElementById('title').hidden, rig: [C.rig.dist.toFixed(1), C.rig.pitch.toFixed(0)] }; }))); }
  await b.close();
})();
