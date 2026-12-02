// Round 72: a picture of the Tesla on autodrive, 3 stars, 18 s into "Get home with the bag". Writes r72/auto_shot.png
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 393, height: 760 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle&nomission', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const r = await pg.evaluate(async () => { const C = window.__city, A = window.__auto; C.setManual(true); const tick = async n => { for (let i = 0; i < n; i++) { C.tick(1 / 30, false); if (i % 15 === 0) await new Promise(r => setTimeout(r, 0)); } };
    await tick(10); C.swapRide('tesla'); await tick(20); const v = C.drive; C.jobs.start('pharm', true); await tick(5); for (let k = 0; k < 4; k++) C.jobs.skip(); await tick(5); const s = C.rob.shops.find(q => q.id === 'cvs'); v.x = s.out[0] - 14; v.z = -s.out[1] + 10; v.vx = v.vz = 0; await tick(5); A.on(); await tick(30 * 18); C.tick(1 / 30, true);
    return { auto: A.AUTO.on, stars: C.cops.W.stars, kmh: Math.round(Math.hypot(v.vx, v.vz) * 3.6), cops: C.cops.cops.filter(c => c.on).length }; });
  console.log(JSON.stringify(r)); await pg.screenshot({ path: __dirname + '/r72/auto_shot.png' }); await b.close();
})();
