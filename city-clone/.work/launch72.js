// Round 72: the Jeep's roof launcher unfolding (five frames), then a rocket fired; also Tesla EMP and bike jump available from a fresh game. node launch72.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 520, height: 400 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade', { timeout: 120000 });
  await pg.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.startsWith('gtcc-')) localStorage.removeItem(k); localStorage.setItem('gtcc-jobs-arcade', JSON.stringify(['dave'])); }); await pg.reload();
  await pg.waitForFunction(() => window.__city && !document.getElementById('title').hidden, null, { timeout: 240000 });
  await pg.click('#t-play'); await pg.waitForTimeout(2500); await pg.addStyleTag({ content: 'body > *:not(canvas) { display: none !important; } canvas { position: fixed; inset: 0; }' });
  const frame = (n, first) => pg.evaluate(async ([n, first]) => { const C = window.__city, v = C.drive; C.setManual(true); if (first) { C.cops.crime('x', 4); C.cops.lock(true); }
    for (let i = 0; i < n; i++) { v.x = 250; v.z = -470; v.th = 0; v.vx = v.vz = 0; for (const k in C.input) C.input[k] = false; for (const c of C.cops.cops) if (c.on) { c.x = 250; c.z = -410; c.v = 0; } C.tick(1 / 30, false); }
    const cam = C.camera, yaw = .75, p = .5, d = 6.4; cam.position.set(v.x + Math.sin(yaw) * Math.cos(p) * d, 1.5 + Math.sin(p) * d, v.z + Math.cos(yaw) * Math.cos(p) * d); cam.lookAt(v.x, 1.7, v.z + .5); cam.updateMatrixWorld(true); C.renderer.render(C.scene, cam);
    return { act: (C.actionPick() || {}).k, stars: C.cops.W.stars }; }, [n, first]);
  for (const [name, n, first] of [['0', 1, true], ['1', 9, false], ['2', 9, false], ['3', 10, false], ['4', 9, false], ['5', 14, false]]) { const r = await frame(n, first); await pg.screenshot({ path: __dirname + '/r72/roof_' + name + '.png' }); console.log('frame', name, JSON.stringify(r)); }
  for (const k of ['tesla', 'moto']) { await pg.evaluate(k => { const C = window.__city; C.setManual(false); C.swapRide(k); }, k); await pg.waitForTimeout(800);
    console.log(k, JSON.stringify(await pg.evaluate(() => { const C = window.__city, v = C.drive; C.setManual(true); for (let i = 0; i < 30; i++) { v.vx = 0; v.vz = -12; for (const c of C.cops.cops) if (c.on) { c.x = v.x + 5; c.z = v.z - 6; } C.tick(1 / 30, false); } return { kind: v.car.kind, action: (C.actionPick() || {}).k, jumpBtn: !document.getElementById('b-jump').hidden }; }))); }
  await b.close();
})();
