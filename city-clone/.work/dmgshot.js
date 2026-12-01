const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 390, height: 844 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  for (const hp of [100, 70, 50, 30, 10]) {
    await pg.evaluate(async (hp) => { const C = window.__city, v = C.drive; C.setManual(true); v.x = 112; v.z = -568; v.th = -Math.PI / 2 + .5; v.vx = v.vz = 0; C.game.hp = hp; C.rig.dist = 11; C.rig.pitch = 30;
      for (let f = 0; f < 50; f++) { C.game.hp = hp; v.vx = v.vz = 0; C.tick(1 / 30, false); } C.rig.dist = 8.5; C.rig.pitch = 30; C.rig.tx = v.x; C.rig.tz = v.z; C.rig.yaw = v.th + 2.5; const cam = C.camera, r = 8.5, p = .5, yw = v.th + 2.5; cam.position.set(v.x + Math.sin(yw) * r * Math.cos(p), r * Math.sin(p) + .6, v.z + Math.cos(yw) * r * Math.cos(p)); cam.lookAt(v.x, .8, v.z); cam.updateMatrixWorld(true); C.scene.traverse(o => { if (o.isMesh || o.isInstancedMesh) o.frustumCulled = false; }); C.renderer.render(C.scene, cam); }, hp);
    await pg.screenshot({ path: __dirname + '/r60/dmg' + hp + '.png' });
  }
  // slam: 3 stars, cruise until a cop is beside, slam, shoot the frames after
  const r = await pg.evaluate(async () => { const C = window.__city, v = C.drive, K = C.cops; C.game.hp = 100; C.rig.dist = 38; C.rig.pitch = 45; v.x = 70; v.z = -60; v.th = -Math.PI / 2; v.vx = 15; v.vz = 0; K.crime('t', 8);
    for (let f = 0; f < 1500; f++) { for (const k in C.input) C.input[k] = false; C.input.gas = Math.hypot(v.vx, v.vz) < 16; C.tick(1 / 30, false); const s = C.slamPick(); if (s && s.cop) { C.tick(1 / 30, true); return { f, ok: true }; } if (f % 30 === 0) await new Promise(r => setTimeout(r, 0)); } return { ok: false }; });
  console.log('cop beside', JSON.stringify(r)); await pg.screenshot({ path: __dirname + '/r60/slam0.png' });
  if (r.ok) { const ok = await pg.evaluate(() => window.__city.slam()); console.log('slam', ok);
    for (const [n, fr] of [[1, 3], [2, 6], [3, 14]]) { await pg.evaluate(async (fr) => { const C = window.__city; for (let f = 0; f < fr; f++) C.tick(1 / 30 * .25, f === fr - 1); }, fr); await pg.screenshot({ path: __dirname + '/r60/slam' + n + '.png' }); }
    console.log(JSON.stringify(await pg.evaluate(() => { const K = window.__city.cops; return { wrecked: K.cops.filter(c => c.state === 'WRECKED').length, hp: Math.round(window.__city.game.hp), money: window.__city.game.money }; }))); }
  await b.close();
})();
