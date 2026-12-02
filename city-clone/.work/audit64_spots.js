// Overhead pictures of mission spots with their rings drawn in. node spots.js
const { chromium } = require('playwright');
const SPOTS = [
  ['s_711', 575, 385, 46, [[574.6, 384.8, 4.5]]], ['s_home', 184, 471, 70, [[184.3, 471, 6]]], ['s_trash', 880, 745, 300, [[880, 745, 38]]],
  ['s_publix', 226, 595, 46, [[228, 588, 3], [221, 603, 1]]], ['s_casino', 222, 400, 46, [[226, 400, 3.2], [209, 398, 1]]], ['s_mcd', 380, 290, 60, [[380, 294.8, 7]]],
  ['s_cvs', 455, 309, 60, [[457.6, 309, 4.5]]], ['s_maaco', 475, 100, 90, [[475, 101.5, 5]]], ['s_respawn', 125, 60, 160, [[103, 54.4, 3], [146, 54.4, 3]]]];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 640, height: 640 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  await pg.addStyleTag({ content: 'body > *:not(canvas) { display: none !important; } canvas { position: fixed; inset: 0; }' });
  await pg.evaluate(() => { const C = window.__city; C.setManual(true); C.spawnCar('job_muscle', 'muscle', '#2a55c8', 226, -400, Math.PI); C.spawnCar('job_mail', 'mailtruck', '#f4f4f2', 228, -588, Math.PI / 2); for (let i = 0; i < 4; i++) C.tick(1 / 30, false); });
  for (const [name, cx, cy, span, marks] of SPOTS) {
    await pg.evaluate(([cx, cy, span, marks]) => { const C = window.__city, T = C.THREE_; C.tick(1 / 30, false);
      C.scene.traverse(o => { if (o.isMesh || o.isInstancedMesh) { o.visible = true; o.frustumCulled = false; } }); C.scene.fog = null;
      if (window.__mk) for (const m of window.__mk) C.scene.remove(m); window.__mk = [];
      for (const [x, y, r] of marks) { const m = new T.Mesh(new T.RingGeometry(Math.max(.2, r - Math.max(.35, span * .006)), r, 48), new T.MeshBasicMaterial({ color: '#ffe100', side: T.DoubleSide, depthTest: false, fog: false })); m.rotation.x = -Math.PI / 2; m.position.set(x, 30, -y); m.renderOrder = 999; C.scene.add(m); window.__mk.push(m); }
      const cam = C.camera, f = cam.fov * Math.PI / 360, h = span / 2 / Math.tan(f); cam.near = 5; cam.far = h + 400; cam.aspect = 1; cam.updateProjectionMatrix();
      cam.up.set(0, 0, -1); cam.position.set(cx, h, -cy); cam.lookAt(cx, 0, -cy); cam.updateMatrixWorld(true); C.renderer.render(C.scene, cam); }, [cx, cy, span, marks]);
    await pg.screenshot({ path: __dirname + '/r64/' + name + '.png' });
  }
  await b.close();
})();
