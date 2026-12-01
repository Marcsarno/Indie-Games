const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 390, height: 844 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && !document.getElementById('title').hidden, null, { timeout: 240000 });
  await pg.click('#t-play'); await pg.waitForFunction(() => window.__city.missions.stage === 'chase', null, { timeout: 120000 });
  const st = () => pg.evaluate(() => { const C = window.__city, M = C.missions; return { stage: M.stage, failed: M.S.failed, hp: Math.round(C.game.hp), pos: [Math.round(C.drive ? C.drive.x : 0), Math.round(C.drive ? -C.drive.z : 0)], cops: C.cops.cops.filter(c => c.on).length, lad: C.cops.W.stage, t: +M.S.t.toFixed(1), stars: C.cops.W.stars, hmode: C.hmode, failCard: !document.getElementById('mfail').hidden }; });
  console.log('start', JSON.stringify(await st()));
  await pg.evaluate(() => { window.__city.game.hp = 0; }); await pg.waitForFunction(() => !document.getElementById('mfail').hidden, null, { timeout: 60000 }); console.log('failed', JSON.stringify(await st()), await pg.evaluate(() => document.getElementById('mfail').innerText.replace(/\n/g, ' | ')));
  await pg.screenshot({ path: __dirname + '/r60/fail.png' });
  await pg.click('#mf-retry'); await pg.waitForTimeout(2500); console.log('retry', JSON.stringify(await st()));
  // drive past the half-way checkpoint by teleport + speed, then fail again and retry from it
  await pg.evaluate(() => { const C = window.__city, v = C.drive; v.x = 560; v.z = -346; v.th = -Math.PI / 2; v.vx = 15; v.vz = 0; C.input.gas = true; }); await pg.waitForTimeout(4000); console.log('moved', JSON.stringify(await st()));
  await pg.evaluate(() => { window.__city.game.hp = 0; }); await pg.waitForFunction(() => !document.getElementById('mfail').hidden, null, { timeout: 60000 }); console.log('failed2', await pg.evaluate(() => document.getElementById('mfail').innerText.replace(/\n/g, ' | ')));
  await pg.click('#mf-retry'); await pg.waitForTimeout(2500); console.log('retry2', JSON.stringify(await st()));
  await b.close();
})();
