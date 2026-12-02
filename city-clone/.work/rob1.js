// Phase 2 test: walk into the McDonald's, hold it up, take the bag, walk out. node rob1.js [shoot]
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const land = process.env.LAND === '1', pg = await b.newPage({ viewport: land ? { width: 844, height: 390 } : { width: 390, height: 844 } });
  pg.on('pageerror', e => console.log('ERR', e.message)); pg.on('console', m => { if (m.type() === 'error') console.log('CON', m.text().slice(0, 200)); });
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const shot = n => pg.screenshot({ path: __dirname + '/r61/' + n + '.png' });
  const run = (secs, fn) => pg.evaluate(([secs, fn]) => { const C = window.__city; const f = fn ? new Function('C', fn) : null; for (let i = 0; i < secs * 30; i++) { if (f) f(C); C.tick(1 / 30, false); } C.tick(1 / 30, true); }, [secs, fn]);
  const st = () => pg.evaluate(() => { const C = window.__city, R = C.rob, I = R.inside; return { hmode: C.hmode, foot: [+C.foot.x.toFixed(1), +C.foot.z.toFixed(1)], inside: !!I, gun: R.gun.out, loot: C.game.loot, money: C.game.money, stars: C.cops.W.stars, fill: I ? +I.fill.toFixed(2) : null, alarm: I ? I.alarm : null, npcs: I ? I.K.npcs.map(n => n.state).join(',') : '', hint: document.getElementById('robhint').textContent, calls: C.renderer.info.render.calls }; });
  // get out of the car next to the shop door (teleport), on foot
  await pg.evaluate(() => { const C = window.__city; C.setManual(true); const s = C.rob.shops[0], v = C.drive; v.x = s.ox + 6; v.z = s.oz + 4; v.th = 0; v.vx = v.vz = 0; for (let i = 0; i < 10; i++) C.tick(1 / 30, false); C.interact(); });
  await pg.evaluate(async () => { const C = window.__city; for (let i = 0; i < 200 && C.hmode !== 'foot'; i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 5)); } });
  await pg.evaluate(() => { const C = window.__city, s = C.rob.shops[0]; C.foot.x = s.ox; C.foot.z = s.oz + 2; });
  await run(.5); await shot('1_outside'); console.log('outside', JSON.stringify(await st()));
  // walk north into the marker
  await pg.evaluate(async () => { const C = window.__city; C.stickIn.y = -1; for (let i = 0; i < 400 && !C.rob.inside; i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 5)); } C.stickIn.y = 0; });
  await pg.evaluate(async () => { const C = window.__city; for (let i = 0; i < 60; i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 5)); } C.tick(1 / 30, true); });
  await shot('2_inside'); console.log('inside', JSON.stringify(await st()));
  // walk up toward the counter, draw the gun
  await run(2.2, 'C.stickIn.y = -1; C.stickIn.x = .12;'); await pg.evaluate(() => { const C = window.__city; C.stickIn.y = 0; C.stickIn.x = 0; C.rob.toggleGun(); }); await run(1.2); await shot('3_gun'); console.log('gun', JSON.stringify(await st()));
  if (process.argv[2] === 'shoot') { await pg.evaluate(() => window.__city.startPunch()); await run(.15); await shot('4_shot'); await run(1.5); await shot('5_down'); console.log('shot', JSON.stringify(await st())); }
  else {
    await run(4); await shot('4_filling'); console.log('filling', JSON.stringify(await st()));
    await run(4.5); await shot('5_bag'); console.log('bag', JSON.stringify(await st()));
    await run(1.6, 'C.stickIn.y = -1;'); await pg.evaluate(() => { window.__city.stickIn.y = 0; }); await run(.3); await shot('6_took'); console.log('took', JSON.stringify(await st()));
    // rob a customer on the way out, then leave
    await run(1.2, 'C.stickIn.y = 1;'); await pg.evaluate(() => { window.__city.stickIn.y = 0; }); await run(.4); console.log('cust', JSON.stringify(await st()));
  }
  await pg.evaluate(async () => { const C = window.__city, I = C.rob.inside; if (!I) return; C.foot.x = -600; C.foot.z = 600 - 3; C.stickIn.y = 1; for (let i = 0; i < 400 && C.rob.inside; i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 5)); } C.stickIn.y = 0; for (let i = 0; i < 60; i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 5)); } C.tick(1 / 30, true); });
  await shot('7_out'); console.log('out', JSON.stringify(await st()));
  await run(6); await shot('8_later'); console.log('later', JSON.stringify(await st()));
  await b.close();
})();
