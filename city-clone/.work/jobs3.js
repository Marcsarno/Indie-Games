// Phase 4: busted during a job = fail card, then Retry restarts it. Also: Dave done -> no intro on load. node jobs3.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade', { timeout: 120000 });
  await pg.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.startsWith('gtcc-')) localStorage.removeItem(k); localStorage.setItem('gtcc-jobs-arcade', JSON.stringify(['dave'])); }); await pg.reload();
  await pg.waitForFunction(() => window.__city && !document.getElementById('title').hidden, null, { timeout: 240000 });
  await pg.click('#t-play'); await pg.waitForTimeout(2500);
  console.log('after Play with Dave done:', JSON.stringify(await pg.evaluate(() => { const C = window.__city; return { stage: C.missions.stage, active: C.missions.active, jobsBtn: !document.getElementById('b-jobs').hidden, hmode: C.hmode }; })));
  await pg.evaluate(() => { const C = window.__city; C.jobs.start('slush', true); }); await pg.waitForTimeout(800);
  await pg.evaluate(() => { const C = window.__city; C.cops.crime('x', 4); C.game.loot = 100; }); await pg.waitForTimeout(300);
  await pg.evaluate(() => { const b = document.createElement('script'); b.type = 'module'; window.__bust = true; }); 
  // force the arrest through the same door the police use
  await pg.evaluate(() => { const C = window.__city; C.cops.W.bust = 99; });
  await pg.waitForFunction(() => !document.getElementById('jobcard').hidden, null, { timeout: 60000 }).catch(() => console.log('no card after bust'));
  console.log('card:', await pg.evaluate(() => document.getElementById('jobcard').innerText.replace(/\n+/g, ' | ')), JSON.stringify(await pg.evaluate(() => { const C = window.__city; return { loot: C.game.loot, stars: C.cops.W.stars, hmode: C.hmode }; })));
  await pg.locator('#jobcard button', { hasText: 'Retry' }).click(); await pg.waitForTimeout(1500);
  console.log('after retry:', JSON.stringify(await pg.evaluate(() => { const C = window.__city, J = C.jobs.J; return { on: !!J, i: J && J.i, chip: document.getElementById('jobchip').innerText.replace(/\n+/g, ' / ') }; })));
  await b.close();
})();
