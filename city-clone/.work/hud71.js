// Round 71: portrait phone picture of the new small health bar at the bottom, wheels steered, brake lights on. node hud71.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 393, height: 720 }, deviceScaleFactor: 2 }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade', { timeout: 120000 });
  await pg.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.startsWith('gtcc-')) localStorage.removeItem(k); localStorage.setItem('gtcc-jobs-arcade', JSON.stringify(['dave'])); }); await pg.reload();
  await pg.waitForFunction(() => window.__city && !document.getElementById('title').hidden, null, { timeout: 240000 });
  await pg.click('#t-play'); await pg.waitForTimeout(2500);
  await pg.evaluate(async () => { const C = window.__city, v = C.drive; C.setManual(true); v.x = 250; v.z = -430; v.th = 0; v.vx = 0; v.vz = -16; C.rig.yaw = 0; C.game.hp = 100;
    for (let f = 0; f < 70; f++) { for (const k in C.input) C.input[k] = false; C.input.gas = f < 55; C.input.brake = f >= 55; C.input.left = f >= 55; C.game.hp = 58; C.tick(1 / 30, false); if (f % 10 === 0) await new Promise(r => setTimeout(r, 0)); } C.tick(1 / 30, true); });
  await pg.screenshot({ path: __dirname + '/r71/hud_portrait.png' }); await b.close();
})();
