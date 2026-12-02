// Round 71: showcase of the damage on real parts, own camera, no HUD. node dmgshot71.js [kind]
const { chromium } = require('playwright');
(async () => {
  const kind = process.argv[2] || 'jeep';
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 560, height: 380 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade', { timeout: 120000 });
  await pg.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.startsWith('gtcc-')) localStorage.removeItem(k); localStorage.setItem('gtcc-jobs-arcade', JSON.stringify(['dave'])); }); await pg.reload();
  await pg.waitForFunction(() => window.__city && !document.getElementById('title').hidden, null, { timeout: 240000 });
  await pg.click('#t-play'); await pg.waitForTimeout(2500); await pg.addStyleTag({ content: 'body > *:not(canvas) { display: none !important; } canvas { position: fixed; inset: 0; }' });
  if (kind !== 'jeep') { await pg.evaluate(k => window.__city.swapRide(k), kind); await pg.waitForTimeout(700); }
  const steps = [['0_clean', null, 0, 'front'], ['1_front1', 'F', 8, 'front'], ['2_front2', 'F', 8, 'front'], ['3_front3', 'F', 8, 'front'], ['4_rear2', 'R', 14, 'rear'], ['5_side', 'L', 14, 'sideL'], ['6_brake', null, 0, 'rear2']];
  for (const [name, z, sp, view] of steps) {
    await pg.evaluate(async ([z, sp, view]) => { const C = window.__city, v = C.drive; C.setManual(true); const f = [0, -1], r = [1, 0];
      for (let i = 0; i < 14; i++) { v.x = 250; v.z = -470; v.th = 0; v.vx = v.vz = 0; for (const k in C.input) C.input[k] = view === 'rear2'; if (view !== 'rear2') C.input.left = true; C.game.hp = 100; C.tick(1 / 30, false); }
      if (z) { const d = { F: [0, -2.4], R: [0, 2.4], L: [-1, 0], Rt: [1, 0] }[z]; window.__zone(v, v.x + d[0], v.z + d[1], sp); for (let i = 0; i < 40; i++) { v.x = 250; v.z = -470; v.vx = v.vz = 0; C.game.hp = 100; C.tick(1 / 30, false); } }
      const V = { front: [Math.PI - .7, 14, 7.6], rear: [.55, 16, 7.8], sideL: [-1.25, 10, 7.6], rear2: [.3, 14, 7.6] }[view], cam = C.camera, p = V[1] * Math.PI / 180; cam.position.set(v.x + Math.sin(V[0]) * Math.cos(p) * V[2], .8 + Math.sin(p) * V[2], v.z + Math.cos(V[0]) * Math.cos(p) * V[2]); cam.lookAt(v.x, .75, v.z); cam.updateMatrixWorld(true); C.renderer.render(C.scene, cam); }, [z, sp, view]);
    await pg.screenshot({ path: __dirname + '/r71/s_' + kind + '_' + name + '.png' });
  }
  await b.close();
})();
