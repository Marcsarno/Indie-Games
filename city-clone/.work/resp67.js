// Round 67: where you wake up after busted / wasted on the new map, and that your car is waiting at the curb. node resp67.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade', { timeout: 120000 });
  await pg.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.startsWith('gtcc-')) localStorage.removeItem(k); localStorage.setItem('gtcc-jobs-arcade', JSON.stringify(['dave'])); }); await pg.reload();
  await pg.waitForFunction(() => window.__city && !document.getElementById('title').hidden, null, { timeout: 240000 });
  await pg.click('#t-play'); await pg.waitForTimeout(2500);
  const st = () => pg.evaluate(() => { const C = window.__city, v = C.vehs[C.CHARS[C.cur].ride]; return { hmode: C.hmode, me: [Math.round(C.foot.x), Math.round(-C.foot.z)], car: [Math.round(v.x), Math.round(-v.z), v.mode], hp: Math.round(C.game.hp), stars: C.cops.W.stars, parked51: !!C.vehs.parked51 }; });
  console.log('start', JSON.stringify(await st()));
  await pg.evaluate(() => { const C = window.__city; C.cops.crime('x', 4); C.cops.W.bust = 99; }); await pg.waitForFunction(() => window.__city.hmode === 'foot' && !document.getElementById('fade').classList.contains('on'), null, { timeout: 60000 }); await pg.waitForTimeout(1500);
  console.log('busted ->', JSON.stringify(await st()), '(Police landmark is at 570,487)'); await pg.screenshot({ path: __dirname + '/r67/busted.png' });
  await pg.evaluate(() => { window.__city.game.hp = 0; }); await pg.waitForTimeout(800); await pg.waitForFunction(() => window.__city.hmode === 'foot' && !document.getElementById('fade').classList.contains('on') && window.__city.game.hp > 50, null, { timeout: 60000 }); await pg.waitForTimeout(1500);
  console.log('wasted ->', JSON.stringify(await st()), '(City Hall is at 387,490)'); await pg.screenshot({ path: __dirname + '/r67/wasted.png' });
  await b.close();
})();
