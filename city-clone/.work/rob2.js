// Phase 2 close-ups (landscape phone): node rob2.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 });
  pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const shot = n => pg.screenshot({ path: __dirname + '/r61/' + n + '.png' });
  const run = (secs, fn) => pg.evaluate(([secs, fn]) => { const C = window.__city; const f = fn ? new Function('C', fn) : null; for (let i = 0; i < secs * 30; i++) { if (f) f(C); C.tick(1 / 30, false); } C.tick(1 / 30, true); }, [secs, fn]);
  await pg.evaluate(() => { const C = window.__city; C.setManual(true); const s = C.rob.shops[0], v = C.drive; v.x = s.ox + 6; v.z = s.oz + 4; v.th = 0; v.vx = v.vz = 0; for (let i = 0; i < 10; i++) C.tick(1 / 30, false); C.interact(); });
  await pg.evaluate(async () => { const C = window.__city; for (let i = 0; i < 200 && C.hmode !== 'foot'; i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 5)); } const s = C.rob.shops[0]; C.foot.x = s.ox; C.foot.z = s.oz + 1; });
  await run(.6); await shot('L1_outside');
  await pg.evaluate(async () => { const C = window.__city; C.stickIn.y = -1; for (let i = 0; i < 400 && !C.rob.inside; i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 5)); } C.stickIn.y = 0; for (let i = 0; i < 80; i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 5)); } C.tick(1 / 30, true); });
  await run(1.0, 'C.stickIn.y = -1;'); await pg.evaluate(() => { window.__city.stickIn.y = 0; }); await run(.4); await shot('L2_inside');
  await run(1.3, 'C.stickIn.y = -1; C.stickIn.x = .1;'); await pg.evaluate(() => { const C = window.__city; C.stickIn.y = 0; C.stickIn.x = 0; C.rob.toggleGun(); }); await run(3.5); await shot('L3_holdup');
  // close-up camera for a look at the people
  await pg.evaluate(() => { const C = window.__city; C.rig.dist = 7.5; C.rig.pitch = 30; }); await run(.3); await shot('L4_close');
  await pg.evaluate(() => { const C = window.__city; C.rig.dist = 14; C.rig.pitch = 52; }); await run(5); await shot('L5_bag');
  if (process.argv[2] === 'shoot') { await pg.evaluate(() => { const C = window.__city; C.foot.face = Math.PI * .8; }); await run(.3); await pg.evaluate(() => window.__city.startPunch()); await run(.1); await shot('L6_shot'); await run(1.6); await shot('L7_down'); console.log(JSON.stringify(await pg.evaluate(() => { const C = window.__city, I = C.rob.inside; return { stars: C.cops.W.stars, npcs: I.K.npcs.map(n => n.state).join(',') }; }))); }
  await b.close();
})();
