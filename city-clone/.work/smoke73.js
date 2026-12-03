// Round 73: damage smoke on the player's Jeep at 45 % and 15 % health, stopped, low camera. node smoke73.js <tag>
const { chromium } = require('playwright');
(async () => {
  const tag = process.argv[2] || 'before';
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 393, height: 760 }, hasTouch: true, isMobile: true }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle&nomission', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  for (const hp of [45, 15]) { await pg.evaluate(async hp => { const C = window.__city; C.setManual(true); const v = C.drive; v.x = 250; v.z = -470; v.th = 0; v.vx = v.vz = 0; for (let i = 0; i < 150; i++) { C.game.hp = hp; v.x = 250; v.z = -470; v.th = 0; v.vx = v.vz = 0; C.rig.yaw = 0; C.tick(1 / 30, false); if (i % 10 === 0) await new Promise(r => setTimeout(r, 0)); } C.tick(1 / 30, true); }, hp); await pg.screenshot({ path: `${__dirname}/r73/${tag}_smoke_${hp}.png` }); }
  await b.close();
})();
