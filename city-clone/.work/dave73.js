// Round 73: the Dave mission's texts and messages on a portrait phone, in real time. node dave73.js <tag>   -> r73/<tag>_*.png
const { chromium } = require('playwright');
(async () => {
  const tag = process.argv[2] || 'before';
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 393, height: 760 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true }); pg.on('pageerror', e => console.log('ERR', e.message));
  const shot = async n => { await pg.screenshot({ path: `${__dirname}/r73/${tag}_${n}.png` }); console.log('shot', n, await pg.evaluate(() => window.__city.missions.stage)); };
  await pg.goto('http://localhost:8102/?world=arcade&fresh', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && !document.getElementById('title').hidden, null, { timeout: 240000 });
  await pg.tap('#t-play'); await pg.waitForTimeout(4200); await shot('1_intro');
  await pg.waitForSelector('#phone .pick:not([hidden]) button', { timeout: 90000 }); await pg.waitForTimeout(1100); await shot('2_pick'); await pg.tap('#phone .pick button:nth-child(1)');
  await pg.waitForTimeout(1900); await shot('3_reply');
  await pg.waitForFunction(() => window.__city.missions.stage === 'toPublix', null, { timeout: 90000 }); await pg.waitForTimeout(600); await shot('4_toPublix');
  await pg.evaluate(() => { const C = window.__city, v = C.drive, d = window.__DAVE; v.x = d.stall[0] - 3; v.z = d.stall[1]; v.th = d.stall[2]; v.vx = v.vz = v.w = 0; });
  await pg.waitForTimeout(2500); await shot('5_curbside');
  await pg.waitForFunction(() => window.__city.missions.stage === 'chase', null, { timeout: 120000 }); await pg.waitForTimeout(500); await shot('6_chase0');
  await pg.evaluate(() => { window.__city.input.gas = true; }); await pg.waitForTimeout(1600); await shot('7_twist1'); await pg.waitForTimeout(1500); await shot('8_twist2'); await pg.waitForTimeout(2500); await shot('9_after');
  for (let i = 0; i < 40; i++) { await pg.waitForTimeout(500); if (await pg.evaluate(() => document.getElementById('banner').classList.contains('show'))) { await shot('10_banner'); break; } }
  for (let i = 0; i < 60; i++) { await pg.evaluate(() => { const v = window.__city.drive, d = window.__DAVE; if (v) { v.x = d.house[0]; v.z = d.house[1]; v.vx = v.vz = 0; } }); await pg.waitForTimeout(250); if ((await pg.evaluate(() => window.__city.missions.stage)) !== 'chase') break; }
  await pg.waitForTimeout(2500); await shot('11_win1'); await pg.waitForTimeout(3500); await shot('12_win2');
  await pg.waitForSelector('#mres:not([hidden])', { timeout: 120000 }); await pg.waitForTimeout(700); await shot('13_card');
  await b.close();
})();
