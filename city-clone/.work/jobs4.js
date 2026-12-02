const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle&nomission', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const pump = (n, cond) => pg.evaluate(async ([n, cond]) => { const C = window.__city, f = cond ? new Function('C', 'return ' + cond) : null; let i = 0; for (; i < n && !(f && f(C)); i++) { C.tick(1 / 30, false); if (i % 3 === 0) await new Promise(r => setTimeout(r, 1)); } C.tick(1 / 30, true); return i; }, [n, cond]);
  await pg.evaluate(() => { const C = window.__city; C.setManual(true); }); await pump(20);
  // The Truck: chase picture, then the hold with Aaron at the back doors
  await pg.evaluate(() => window.__city.jobs.start('truck', true)); await pump(90);
  await pg.evaluate(async () => { const C = window.__city, R = C.jobs.J.runner, v = C.drive; for (let i = 0; i < 150; i++) { const fx = -Math.sin(R.th), fz = -Math.cos(R.th); v.x = R.x - fx * 11; v.z = R.z - fz * 11; v.th = R.th; v.vx = fx * R.sp; v.vz = fz * R.sp; C.tick(1 / 30, false); } C.tick(1 / 30, true); });
  await pg.screenshot({ path: __dirname + '/r63/p_truck_chase.png' });
  await pg.evaluate(async () => { const C = window.__city, R = C.jobs.J.runner; R.hp = 0; for (let i = 0; i < 60; i++) C.tick(1 / 30, false); const v = C.drive; for (let i = 0; i < 120; i++) { v.x = R.x + Math.sin(R.th) * 9 + Math.cos(R.th) * 5; v.z = R.z + Math.cos(R.th) * 9 - Math.sin(R.th) * 5; v.th = R.th; v.vx = v.vz = 0; C.game.hp = 100; C.cops.W.bust = 0; C.tick(1 / 30, false); } C.tick(1 / 30, true); });
  await pg.screenshot({ path: __dirname + '/r63/p_truck_hold.png' }); console.log(await pg.evaluate(() => document.getElementById('jobchip').innerText.replace(/\n+/g, ' / ')));
  await pg.evaluate(() => { const C = window.__city; C.jobs.J.st.h = 99; }); await pump(4); await pump(300, 'C.cur === 2 && C.hmode === "foot"'); await pump(40);
  await pg.screenshot({ path: __dirname + '/r63/p_truck_chris.png' }); console.log(await pg.evaluate(() => document.getElementById('jobchip').innerText.replace(/\n+/g, ' / ')));
  await b.close();
})();
