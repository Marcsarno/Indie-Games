// New traffic mix: run a minute, list the kinds on the road, look for errors, take two street pictures. node traf.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=' + (process.argv[2] || 'arcade') + '&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const r = await pg.evaluate(async (process_n) => { const C = window.__city; C.setManual(true); for (let i = 0; i < (+process_n || 1500); i++) { C.tick(1 / 30, false); if (i % 10 === 0) await new Promise(r => setTimeout(r, 0)); } C.tick(1 / 30, true);
    const on = C.ai.cars.filter(c => c.on); return { n: C.ai.cars.length, on: on.length, kinds: on.map(c => c.car.kind).join(' '), stuck: on.filter(c => c.v < .2).length, calls: C.renderer.info.render.calls }; }, +(process.argv[3] || 1500));
  console.log(JSON.stringify(r)); await pg.screenshot({ path: __dirname + '/r62/traffic_' + (process.argv[2] || 'arcade') + '.png' });
  await b.close();
})();
