// Phase 2 police on foot: shoot a pedestrian -> 3 stars -> officers get out and shoot; shoot one down; no officers without a shot. node fc1.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const pump = (n, cond) => pg.evaluate(async ([n, cond]) => { const C = window.__city, f = cond ? new Function('C', 'return ' + cond) : null; for (let i = 0; i < n && !(f && f(C)); i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 4)); } C.tick(1 / 30, true); }, [n, cond]);
  const st = () => pg.evaluate(() => { const C = window.__city, F = C.fcops; return { hmode: C.hmode, hp: Math.round(C.game.hp), stars: C.cops.W.stars, shots: !!C.cops.W.shots, cops: C.cops.cops.filter(c => c.on).map(c => c.state[0] + Math.round(Math.hypot(c.x - C.foot.x, c.z - C.foot.z))).join(' '), offs: F.offs.map(o => o.on ? o.state + Math.round(Math.hypot(o.x - C.foot.x, o.z - C.foot.z)) : '-').join(' ') }; });
  await pg.evaluate(() => { const C = window.__city; C.setManual(true); const v = C.drive; v.x = 300; v.z = -340; v.th = 0; v.vx = v.vz = 0; for (let i = 0; i < 10; i++) C.tick(1 / 30, false); C.interact(); }); await pump(300, "C.hmode === 'foot'");
  // a robbery-level wanted level with NO shot: officers must stay in their cars
  await pg.evaluate(() => { const C = window.__city; C.cops.crime('robbery', 8); }); await pump(700, 'C.cops.cops.some(c => c.on && Math.hypot(c.x - C.foot.x, c.z - C.foot.z) < 14)'); await pump(60); console.log('no shot', JSON.stringify(await st()));
  await pg.evaluate(() => { const C = window.__city; C.cops.clear(); C.game.hp = 100; }); await pump(30);
  // now shoot someone
  await pg.evaluate(() => { const C = window.__city; C.rob.toggleGun(); const w = C.walkers.find(w => w.on !== false && w.state === 'walk' && w.root.visible); if (w) { C.foot.x = w.root.position.x + 4; C.foot.z = w.root.position.z; C.foot.face = Math.PI / 2; } }); await pump(10); await pg.evaluate(() => window.__city.startPunch()); await pump(20); console.log('shot', JSON.stringify(await st()));
  await pump(900, 'C.fcops.offs.some(o => o.on)'); console.log('deployed', JSON.stringify(await st()));
  await pump(120, "C.fcops.offs.some(o => o.on && o.state === 'aim')"); await pump(25); await pg.screenshot({ path: __dirname + '/r61/fc_1.png' }); console.log('aiming', JSON.stringify(await st()));
  await pump(150); await pg.screenshot({ path: __dirname + '/r61/fc_2.png' }); console.log('after 5 s', JSON.stringify(await st()));
  // shoot back
  await pg.evaluate(() => { const C = window.__city, o = C.fcops.offs.find(o => o.on && o.state !== 'down'); if (o) C.foot.face = Math.atan2(-(o.x - C.foot.x), -(o.z - C.foot.z)); C.game.hp = 100; }); await pump(3); await pg.evaluate(() => window.__city.startPunch()); await pump(30); await pg.screenshot({ path: __dirname + '/r61/fc_3.png' }); console.log('shot back', JSON.stringify(await st()));
  await pg.evaluate(() => { const C = window.__city; C.game.hp = 100; }); await pump(1500, 'C.game.hp <= 1 || C.cops.W.stars === 0'); await pump(120); console.log('end', JSON.stringify(await st()), await pg.evaluate(() => document.getElementById('banner').textContent));
  await b.close();
})();
