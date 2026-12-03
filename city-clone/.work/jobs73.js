// Round 73: how the jobs present themselves on a portrait phone (list, card, chip while driving, banners, pass card). node jobs73.js <tag>  -> r73/<tag>_j*.png
const { chromium } = require('playwright');
(async () => {
  const tag = process.argv[2] || 'before';
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 393, height: 760 }, hasTouch: true, isMobile: true }); pg.on('pageerror', e => console.log('ERR', e.message));
  const shot = async n => { await pg.waitForTimeout(350); await pg.screenshot({ path: `${__dirname}/r73/${tag}_j${n}.png` }); console.log('shot', n, (await pg.evaluate(() => document.getElementById('jobchip').innerText)).replace(/\n/g, ' / ')); };
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle&nomission', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  await pg.waitForTimeout(1500); await shot('1_roam');
  await pg.evaluate(() => { window.__city.jobs.openList(); }); await shot('2_list');
  await pg.evaluate(() => { document.querySelector('#jobs .jx').click(); window.__city.jobs.start('slush'); }); await shot('3_card');
  await pg.evaluate(() => { const bt = [...document.querySelectorAll('#jobcard button')].find(q => /start/i.test(q.textContent)); if (bt) bt.click(); }); await pg.waitForTimeout(900); await shot('4_goto');
  const ok = () => pg.evaluate(() => { const C = window.__city; for (const q of document.querySelectorAll('#jobcard button')) if (/ok|later|quit|give/i.test(q.textContent)) { q.click(); break; } if (C.jobs.J) C.jobs.quit(); C.cops.lock(false); C.cops.clear(); document.getElementById('jobcard').hidden = true; });
  await pg.evaluate(() => { const C = window.__city; C.game.loot = 500; C.cops.crime('job', 5); C.jobs.skip(); C.jobs.skip(); C.jobs.skip(); }); await pg.waitForTimeout(1500); await shot('5_lose');
  await ok(); await pg.evaluate(() => { window.__city.game.loot = 0; window.__city.jobs.start('mail', true); }); await pg.waitForTimeout(1500); await shot('6_mail');
  await ok(); await pg.evaluate(() => { const C = window.__city; C.jobs.start('truck', true); C.jobs.skip(); C.jobs.skip(); }); await pg.waitForTimeout(1500); await shot('7_truck');
  await ok(); await pg.evaluate(() => { const C = window.__city; C.jobs.start('getaway', true); for (let i = 0; i < 5; i++) C.jobs.skip(); }); await pg.waitForTimeout(1500); await shot('8_getaway');
  await ok(); await pg.evaluate(() => { const C = window.__city; C.jobs.start('fleet', true); }); await pg.waitForTimeout(1500); await shot('9_fleet');
  await b.close();
})();
