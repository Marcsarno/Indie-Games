const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 390, height: 844 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=' + (process.argv[2] || 'arcade') + '&fresh', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && !document.getElementById('title').hidden, null, { timeout: 240000 }); await pg.screenshot({ path: __dirname + '/r60/title.png' });
  await pg.click('#t-play'); await pg.waitForFunction(() => window.__city.missions.stage === 'curbside', null, { timeout: 60000 });
  for (const [n, ms] of [['open1', 3500], ['open2', 9000]]) { await pg.waitForTimeout(ms); await pg.screenshot({ path: __dirname + '/r60/' + n + '.png' }); }
  await pg.waitForFunction(() => window.__city.missions.stage === 'chase', null, { timeout: 90000 }); await pg.waitForTimeout(2500); await pg.screenshot({ path: __dirname + '/r60/open3.png' });
  console.log(JSON.stringify(await pg.evaluate(() => { const C = window.__city; return { stage: C.missions.stage, cops: C.cops.cops.filter(c => c.on).length, stars: C.cops.W.stars, th: C.drive.th.toFixed(2), hp: C.game.hp }; })));
  await b.close();
})();
