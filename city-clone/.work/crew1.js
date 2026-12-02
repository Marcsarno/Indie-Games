// Phase 2 partner test: pick up Aaron at his hangout, rob the McDonald's together, bank, he goes home. node crew1.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const pump = (n, cond) => pg.evaluate(async ([n, cond]) => { const C = window.__city, f = cond ? new Function('C', 'return ' + cond) : null; for (let i = 0; i < n && !(f && f(C)); i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 4)); } C.tick(1 / 30, true); }, [n, cond]);
  const st = () => pg.evaluate(() => { const C = window.__city, K = C.crew, R = C.rob, m = K.with; return { hmode: C.hmode, mate: m ? m.name : null, mvis: m ? m.person.root.visible : null, mpos: m ? [Math.round(K.M.x), Math.round(K.M.z)] : null, home: C.CHARS.map(c => !!c.atHome).join(','), ppos: C.drive && C.hmode === 'driving' ? [Math.round(C.drive.x), Math.round(C.drive.z)] : [Math.round(C.foot.x), Math.round(C.foot.z)], loot: C.game.loot, money: C.game.money, stars: C.cops.W.stars, inside: !!R.inside, hint: document.getElementById('robhint').textContent, mission: C.missions ? C.missions.stage : null }; });
  await pg.evaluate(() => { const C = window.__city; C.setManual(true); try { localStorage.removeItem('gtcc-rob-arcade'); } catch (e) {} }); await pump(20); console.log('start', JSON.stringify(await st()));
  await pg.evaluate(() => { const C = window.__city, h = C.crew.homes.aaron, v = C.drive; C.rig.yaw = 0; v.x = h.x + 3; v.z = h.z + 6; v.th = 0; v.vx = v.vz = 0; }); await pump(4);
  await pg.screenshot({ path: __dirname + '/r61/crew_1_meet.png' }); console.log('before join', JSON.stringify(await st()));
  await pg.evaluate(() => { const C = window.__city, h = C.crew.homes.aaron, v = C.drive; v.x = h.x + 2.5; v.z = h.z + 2.5; }); await pump(20); console.log('joined', JSON.stringify(await st()));
  await pg.evaluate(() => { const C = window.__city, s = C.rob.shops[0], v = C.drive; v.x = s.ox + 6; v.z = s.oz + 5; v.th = 0; v.vx = v.vz = 0; for (let i = 0; i < 10; i++) C.tick(1 / 30, false); C.interact(); }); await pump(300, "C.hmode === 'foot'"); await pump(40);
  await pg.screenshot({ path: __dirname + '/r61/crew_2_onfoot.png' }); console.log('on foot', JSON.stringify(await st()));
  await pg.evaluate(() => { const C = window.__city, s = C.rob.shops[0]; C.foot.x = s.ox; C.foot.z = s.oz + .5; C.stickIn.y = -1; }); await pump(300, 'C.rob.inside'); await pg.evaluate(() => { window.__city.stickIn.y = 0; }); await pump(60);
  await pg.evaluate(() => { const C = window.__city; C.foot.x = -599; C.foot.z = 592.6; C.rob.toggleGun(); }); await pump(150); await pg.screenshot({ path: __dirname + '/r61/crew_3_holdup.png' }); console.log('holdup', JSON.stringify(await st()));
  await pump(300, 'C.rob.inside.took > 0'); console.log('took', JSON.stringify(await st()), await pg.evaluate(() => JSON.stringify({ took: window.__city.rob.inside.took, gave: window.__city.rob.inside.K.npcs.map(n => n.gave ? 1 : 0).join('') })));
  await pg.evaluate(() => { const C = window.__city; C.foot.x = -600; C.foot.z = 597; C.stickIn.y = 1; }); await pump(300, '!C.rob.inside'); await pg.evaluate(() => { window.__city.stickIn.y = 0; }); await pump(60); await pg.screenshot({ path: __dirname + '/r61/crew_4_out.png' }); console.log('out', JSON.stringify(await st()));
  await pg.evaluate(() => window.__city.cops.clear()); await pump(110); console.log('banked', JSON.stringify(await st())); await pump(160); console.log('home', JSON.stringify(await st()));
  await b.close();
})();
