// Round 65: the Dave mission end to end on a sideways phone: stall, self back-out, chase start, delivery, forced pick of the next character. node dave65.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  const st = () => pg.evaluate(() => { const C = window.__city, M = C.missions; return { stage: M.stage, active: M.active, cur: C.cur, hmode: C.hmode, stars: C.cops.W.stars, at: C.hmode === 'foot' ? [Math.round(C.foot.x), Math.round(-C.foot.z)] : C.drive ? [Math.round(C.drive.x), Math.round(-C.drive.z)] : null }; });
  await pg.goto('http://localhost:8102/?world=arcade&fresh', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && !document.getElementById('title').hidden, null, { timeout: 240000 });
  await pg.click('#t-play');
  await pg.waitForSelector('#phone .pick:not([hidden]) button', { timeout: 90000 }); await pg.click('#phone .pick button:nth-child(1)');
  await pg.waitForFunction(() => window.__city.missions.stage === 'toPublix', null, { timeout: 90000 }); await pg.waitForTimeout(1200);
  await pg.evaluate(() => { const C = window.__city, v = C.drive, d = window.__DAVE; v.x = d.stall[0] - 3; v.z = d.stall[1]; v.th = d.stall[2]; v.vx = v.vz = v.w = 0; });
  await pg.waitForFunction(() => window.__city.missions.stage === 'chase', null, { timeout: 120000 }); await pg.waitForTimeout(1500); console.log('chase', JSON.stringify(await st())); await pg.screenshot({ path: __dirname + '/r65/d1_chase.png' });
  for (let i = 0; i < 60; i++) { await pg.evaluate(() => { const v = window.__city.drive, d = window.__DAVE; if (v) { v.x = d.house[0]; v.z = d.house[1]; v.vx = v.vz = 0; } }); await pg.waitForTimeout(250); if ((await st()).stage !== 'chase') break; }
  console.log('at Dave', JSON.stringify(await st()));
  await pg.waitForSelector('#mres:not([hidden]) .who button', { timeout: 120000 }); await pg.waitForTimeout(600); await pg.screenshot({ path: __dirname + '/r65/d2_pick.png' });
  console.log('card:', (await pg.evaluate(() => document.getElementById('mres').innerText)).replace(/\n+/g, ' | '));
  await pg.click('#mres .who button:nth-child(1)');
  await pg.waitForFunction(() => window.__city.cur === 1 && !window.__city.SW.on, null, { timeout: 60000 }); await pg.waitForTimeout(1500); console.log('after pick', JSON.stringify(await st()), 'jobs button', await pg.evaluate(() => !document.getElementById('b-jobs').hidden), 'marc at', JSON.stringify(await pg.evaluate(() => { const p = window.__city.CHARS[0].person.root.position; return [Math.round(p.x), Math.round(-p.z)]; })));
  await pg.screenshot({ path: __dirname + '/r65/d3_aaron.png' });
  await pg.waitForSelector('#jobcard:not([hidden])', { timeout: 30000 }).catch(() => console.log('NO automatic job card')); console.log('auto card:', (await pg.evaluate(() => document.getElementById('jobcard').innerText)).replace(/\n+/g, ' | ').slice(0, 160));
  await pg.locator('#jobcard button', { hasText: 'Start' }).click(); await pg.waitForTimeout(2500); console.log('after Start:', JSON.stringify(await st()), '| chip:', (await pg.evaluate(() => document.getElementById('jobchip').innerText)).replace(/\n+/g, ' / ')); await pg.screenshot({ path: __dirname + '/r70/auto_job2.png' });
  await b.close();
})();
