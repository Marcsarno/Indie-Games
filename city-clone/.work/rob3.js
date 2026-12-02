// Phase 2 aftermath: bank the bag when the stars clear; busted loses it; the shop is shut afterwards; shooting in the street. node rob3.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const pump = (n, cond) => pg.evaluate(async ([n, cond]) => { const C = window.__city, f = cond ? new Function('C', 'return ' + cond) : null; for (let i = 0; i < n && !(f && f(C)); i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 4)); } C.tick(1 / 30, true); }, [n, cond]);
  const st = () => pg.evaluate(() => { const C = window.__city, R = C.rob; return { hmode: C.hmode, inside: !!R.inside, gun: R.gun.out, loot: C.game.loot, money: C.game.money, stars: C.cops.W.stars, cops: C.cops.cops.filter(c => c.on).length, hint: document.getElementById('robhint').textContent, banner: document.getElementById('banner').textContent, foot: [Math.round(C.foot.x), Math.round(C.foot.z)] }; });
  await pg.evaluate(() => { const C = window.__city; C.setManual(true); const s = C.rob.shops[0], v = C.drive; v.x = s.ox + 6; v.z = s.oz + 4; v.th = 0; v.vx = v.vz = 0; for (let i = 0; i < 10; i++) C.tick(1 / 30, false); C.interact(); });
  await pump(300, "C.hmode === 'foot'");
  await pg.evaluate(() => { const C = window.__city; C.rob.enter(C.rob.shops[0]); }); await pump(400, 'C.rob.inside'); await pump(40);
  await pg.evaluate(() => { const C = window.__city; C.foot.x = -599; C.foot.z = 592.5; C.rob.toggleGun(); }); await pump(300, 'C.game.loot > 200'); console.log('took', JSON.stringify(await st()));
  await pg.evaluate(() => { const C = window.__city; C.foot.x = -600; C.foot.z = 597.5; C.stickIn.y = 1; }); await pump(300, '!C.rob.inside'); await pg.evaluate(() => { window.__city.stickIn.y = 0; }); await pump(60); console.log('out', JSON.stringify(await st()));
  await pg.screenshot({ path: __dirname + '/r61/9_out_land.png' });
  // 1) the shop is shut now
  await pg.evaluate(() => { const C = window.__city, s = C.rob.shops[0]; C.foot.x = s.x; C.foot.z = s.z; }); await pump(20); console.log('door again', JSON.stringify(await st()));
  // 2) shoot a pedestrian in the street
  const w = await pg.evaluate(() => { const C = window.__city; const w = C.walkers.find(w => w.on !== false && w.state === 'walk'); if (!w) return null; C.foot.x = w.root.position.x + 4; C.foot.z = w.root.position.z; C.foot.face = Math.PI / 2; return [w.root.position.x, w.root.position.z]; });
  await pump(15); await pg.evaluate(() => window.__city.startPunch()); await pump(20); await pg.screenshot({ path: __dirname + '/r61/10_street.png' }); console.log('street shot', JSON.stringify(w), JSON.stringify(await st()), await pg.evaluate(() => window.__city.walkers.filter(w => w.state === 'down').length + ' down'));
  // 3) the stars clear -> the bag is banked
  await pg.evaluate(() => { const C = window.__city; C.cops.clear(); }); await pump(120); console.log('banked', JSON.stringify(await st()));
  // 4) busted with a bag: gone
  await pg.evaluate(() => { const C = window.__city; C.game.loot = 300; C.cops.crime('robbery', 4); }); await pump(900, 'C.game.loot === 0'); console.log('busted', JSON.stringify(await st()));
  await b.close();
})();
