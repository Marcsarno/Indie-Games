// Police on foot pictures: the arrest chase, then the shoot-out. node show4.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const pump = (n, cond) => pg.evaluate(async ([n, cond]) => { const C = window.__city, f = cond ? new Function('C', 'return ' + cond) : null; let i = 0; for (; i < n && !(f && f(C)); i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 3)); } C.tick(1 / 30, true); return i; }, [n, cond]);
  await pg.evaluate(() => { const C = window.__city; C.setManual(true); const s = C.rob.shops[0], v = C.drive; v.x = s.ox + 7; v.z = s.oz + 9; v.th = 0; v.vx = v.vz = 0; for (let i = 0; i < 10; i++) C.tick(1 / 30, false); C.interact(); }); await pump(300, "C.hmode === 'foot'");
  await pg.evaluate(() => { const C = window.__city, s = C.rob.shops[0]; s.robbedAt = Date.now() / 1000; C.foot.x = s.ox - 4; C.foot.z = s.oz + 6; C.game.loot = 480; C.cops.crime('robbery', 4); });
  await pump(1500, "C.fcops.offs.some(o => o.on && Math.hypot(o.x - C.foot.x, o.z - C.foot.z) < 7)"); await pg.screenshot({ path: __dirname + '/r61/F1_arrest.png' });
  console.log('arrest shot', JSON.stringify(await pg.evaluate(() => window.__city.fcops.offs.map(o => o.on ? o.state : '-'))));
  await pg.evaluate(() => { const C = window.__city; C.cops.clear(); C.game.hp = 100; C.game.loot = 480; }); await pump(30);
  await pg.evaluate(() => { const C = window.__city; C.rob.setGun(true); C.cops.W.shots = true; C.cops.crime('shots', 8); });
  await pump(1500, "C.fcops.offs.filter(o => o.on && o.state === 'aim').length >= 2"); 
  for (let k = 0; k < 40; k++) { await pump(2); if (await pg.evaluate(() => { let n = 0; window.__city.scene.traverse(o => { if (o.isLine && o.visible) n++; }); return n > 0; })) break; }
  await pg.screenshot({ path: __dirname + '/r61/F2_shootout.png' }); console.log('shoot shot', JSON.stringify(await pg.evaluate(() => [window.__city.fcops.offs.map(o => o.on ? o.state : '-'), Math.round(window.__city.game.hp)])));
  await b.close();
})();
