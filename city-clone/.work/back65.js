// Round 65: the car leaving the Publix stall by itself. Records its pose every frame and draws it over the overhead picture. node back65.js
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && !document.getElementById('title').hidden, null, { timeout: 240000 });
  await pg.click('#t-play');
  await pg.waitForSelector('#phone .pick:not([hidden]) button', { timeout: 90000 }); await pg.click('#phone .pick button:nth-child(1)');
  await pg.waitForFunction(() => window.__city.missions.stage === 'toPublix', null, { timeout: 90000 }); await pg.waitForTimeout(1200);
  await pg.evaluate(() => { const C = window.__city, v = C.drive, d = window.__DAVE; window.__rec = []; C.setFrameHook(() => { const v = C.drive, M = C.missions; if (v && M.stage === 'backout') window.__rec.push([+v.x.toFixed(2), +(-v.z).toFixed(2), +v.th.toFixed(3), +Math.hypot(v.vx, v.vz).toFixed(1)]); }); v.x = d.stall[0] - 3; v.z = d.stall[1]; v.th = d.stall[2]; v.vx = v.vz = v.w = 0; });
  await pg.waitForFunction(() => window.__city.missions.stage === 'backout', null, { timeout: 120000 }); await pg.waitForTimeout(1600); await pg.screenshot({ path: __dirname + '/r65/back_mid.png' });
  await pg.waitForFunction(() => window.__city.missions.stage === 'chase', null, { timeout: 120000 }); await pg.waitForTimeout(300); await pg.screenshot({ path: __dirname + '/r65/back_end.png' });
  const rec = await pg.evaluate(() => window.__rec); fs.writeFileSync(__dirname + '/r65/back.json', JSON.stringify(rec)); console.log('frames', rec.length, 'first', rec[0], 'last', rec[rec.length - 1]);
  await b.close();
})();
