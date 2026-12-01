// Top-down shots: node top.js world '[["name", cx, cy, span(m)], ...]' [w h]   (plan coords; north up)
const { chromium } = require('playwright');
(async () => {
  const W = +(process.argv[4] || 1000), H = +(process.argv[5] || 1000);
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: W, height: H } });
  pg.on('pageerror', e => console.log('ERR', e.message)); pg.on('console', m => { if (m.type() === 'error') console.log('CON', m.text().slice(0, 300)); });
  const t0 = Date.now();
  await pg.goto('http://localhost:' + (process.env.PORT || 8102) + '/?world=' + process.argv[2] + '&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  console.log('loaded in', (Date.now() - t0) / 1000, 's');
  await pg.addStyleTag({ content: 'body > *:not(canvas) { display: none !important; } canvas { position: fixed; inset: 0; }' });
  for (const [name, cx, cy, span] of JSON.parse(process.argv[3])) {
    await pg.evaluate(([cx, cy, span]) => { const C = window.__city; C.setManual(true); C.tick(1 / 30, false);
      C.scene.traverse(o => { if (o.isMesh || o.isInstancedMesh) { o.visible = true; o.frustumCulled = false; } }); C.scene.fog = null;
      const cam = C.camera, f = cam.fov * Math.PI / 360, h = span / 2 / Math.tan(f); cam.near = 5; cam.far = h + 400; cam.updateProjectionMatrix();
      cam.up.set(0, 0, -1); cam.position.set(cx, h, -cy); cam.lookAt(cx, 0, -cy); cam.updateMatrixWorld(true); C.renderer.render(C.scene, cam); }, [cx, cy, span]);
    await pg.screenshot({ path: __dirname + '/' + name + '.png' });
  }
  await b.close();
})();
