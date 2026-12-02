// Phase 3 garage test: drive into the ring, buy upgrades, respray, buy a car, go home and sleep. node gar1.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 }); pg.on('pageerror', e => console.log('ERR', e.message)); pg.on('console', m => { if (m.type() === 'error') console.log('CON', m.text().slice(0, 160)); });
  await pg.goto('http://localhost:8102/?world=arcade&notitle', { timeout: 120000 });
  await pg.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.startsWith('gtcc-')) localStorage.removeItem(k); }); await pg.reload();
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const pump = (n, cond) => pg.evaluate(async ([n, cond]) => { const C = window.__city, f = cond ? new Function('C', 'return ' + cond) : null; for (let i = 0; i < n && !(f && f(C)); i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 4)); } C.tick(1 / 30, true); }, [n, cond]);
  const st = () => pg.evaluate(() => { const C = window.__city, G = C.garage; return { open: G.isOpen, money: C.game.money, hp: Math.round(C.game.hp), kind: C.drive ? C.drive.car.kind : null, up: G.G.up, owned: G.G.owned.join(','), car: G.G.car, color: G.G.color, GARX: C.GARX, stars: C.cops.W.stars }; });
  await pg.evaluate(() => { const C = window.__city; C.setManual(true); C.game.money = 60000; C.game.hp = 64; const g = C.garage.spots[0], v = C.drive; C.rig.yaw = 0; for (let i = 0; i < 60; i++) { v.x = g.x; v.z = g.z + 12; v.th = 0; v.vx = v.vz = 0; C.tick(1 / 30, false); } C.tick(1 / 30, true); });
  await pg.screenshot({ path: __dirname + '/r62/g1_outside.png' });
  await pg.evaluate(() => { const C = window.__city, g = C.garage.spots[0], v = C.drive; v.x = g.x; v.z = g.z + 1; }); await pump(10, 'C.garage.isOpen'); console.log('opened', JSON.stringify(await st()));
  await pg.screenshot({ path: __dirname + '/r62/g2_repair.png' });
  const tap = async (tab, text) => { if (tab) await pg.click(`#garage .gt button[data-t=${tab}]`); if (text) { const r = pg.locator('#garage .gr', { hasText: text }).first(); await r.locator('button').click(); } };
  await tap('fix', 'Repair'); console.log('repaired', JSON.stringify((await st()).hp));
  await tap('up'); await pg.screenshot({ path: __dirname + '/r62/g3_upgrades.png' });
  for (const u of ['Engine', 'Engine', 'Armor', 'Tires', 'Slam', 'Rockets', 'EMP', 'Jump']) await tap(null, u);
  console.log('upgrades', JSON.stringify(await st()));
  await pg.click('#garage .gt button[data-t=paint]'); await pg.screenshot({ path: __dirname + '/r62/g4_paint.png' }); await pg.locator('#garage .sw button').nth(2).click();
  await tap('cars'); await pg.screenshot({ path: __dirname + '/r62/g5_cars.png' }); await tap(null, 'Vortex'); console.log('bought', JSON.stringify(await st()));
  await pg.click('#garage .gx'); await pump(30); await pg.screenshot({ path: __dirname + '/r62/g6_vortex.png' }); console.log('closed', JSON.stringify(await st()));
  // top speed with the supercar + engine II
  const v1 = await pg.evaluate(() => { const C = window.__city, v = C.drive; v.x = 60; v.z = -62; v.th = -Math.PI / 2; v.vx = v.vz = 0; C.input.gas = true; let top = 0; for (let i = 0; i < 30 * 22; i++) { C.tick(1 / 30, false); top = Math.max(top, Math.hypot(v.vx, v.vz)); if (v.x > 700) break; } C.input.gas = false; return +(top * 3.6).toFixed(0); }); console.log('vortex top km/h', v1);
  // action button with police around
  await pg.evaluate(() => { const C = window.__city; C.cops.crime('x', 13); C.cops.lock(true); });      // locked: since round 64a a car that just sits beside the police is arrested, and this test sits still await pump(900, '(C.actionPick() && C.actionPick().k !== "slam") || C.hmode !== "driving"'); console.log('action', JSON.stringify(await pg.evaluate(() => { const C = window.__city, a = C.actionPick(); return [a && a.k, document.getElementById('b-slam').textContent]; })));
  await pg.screenshot({ path: __dirname + '/r62/g7_action.png' }); console.log('after action', JSON.stringify(await pg.evaluate(() => { const C = window.__city; C.doAction(); for (let i = 0; i < 20; i++) C.tick(1 / 30, false); const r = { stars: C.cops.W.stars, cops: C.cops.cops.filter(c => c.on).map(c => c.state[0]).join(''), banner: document.getElementById('banner').textContent, hmode: C.hmode }; C.cops.clear(); return r; })));
  // home
  await pg.evaluate(() => { const C = window.__city; C.cops.lock(false); C.cops.clear(); C.game.hp = 50; const h = C.garage.spots[1], v = C.drive; C.rig.yaw = 0; for (let i = 0; i < 60; i++) { v.x = h.x - 9; v.z = h.z; v.th = Math.PI / 2; v.vx = v.vz = 0; C.tick(1 / 30, false); } C.tick(1 / 30, true); }); await pg.screenshot({ path: __dirname + '/r62/g8_home.png' });
  await pg.evaluate(() => { const C = window.__city, h = C.garage.spots[1], v = C.drive; v.x = h.x; v.z = h.z; v.vx = v.vz = 0; }); await pump(10, 'C.garage.isOpen'); await pg.click('#garage .gt button[data-t=mine]'); await pg.screenshot({ path: __dirname + '/r62/g9_mycars.png' });
  await tap('mine', 'Jeep'); console.log('took jeep', JSON.stringify(await st())); await tap('rest', 'Sleep'); await pump(10); console.log('slept', JSON.stringify(await st()));
  // reload: everything kept
  await pg.reload(); await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 }); console.log('reloaded', JSON.stringify(await st()));
  await b.close();
})();
