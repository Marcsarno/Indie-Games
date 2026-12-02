// overhead of a spot in real play state (no forced visibility). node top65.js name cx cy span
const { chromium } = require('playwright');
(async () => {
  const [name, cx, cy, span] = [process.argv[2], +process.argv[3], +process.argv[4], +process.argv[5]];
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 640, height: 640 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  await pg.addStyleTag({ content: 'body > *:not(canvas) { display: none !important; } canvas { position: fixed; inset: 0; }' });
  await pg.evaluate(([cx, cy, span]) => { const C = window.__city; C.setManual(true); C.rig.tx = cx; C.rig.tz = -cy; C.tick(1 / 30, false); C.scene.fog = null; const cam = C.camera, f = cam.fov * Math.PI / 360, h = span / 2 / Math.tan(f); cam.near = 5; cam.far = h + 400; cam.aspect = 1; cam.updateProjectionMatrix(); cam.up.set(0, 0, -1); cam.position.set(cx, h, -cy); cam.lookAt(cx, 0, -cy); cam.updateMatrixWorld(true); C.renderer.render(C.scene, cam); }, [cx, cy, span]);
  await pg.screenshot({ path: __dirname + '/r65/' + name + '.png' }); await b.close();
})();
