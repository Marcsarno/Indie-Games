// Top-down shot of every junction in graph.json: node junc.js <world> [span] [only: comma list of node indices] -> junc/<i>.png
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const W = process.argv[2], span = +(process.argv[3] || 46), only = process.argv[4] ? process.argv[4].split(',').map(Number) : null;
  const G = JSON.parse(fs.readFileSync(__dirname + '/../viewer/worlds/' + W + '/graph.json')); fs.mkdirSync(__dirname + '/junc', { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 380, height: 380 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=' + W + '&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  await pg.addStyleTag({ content: 'body > *:not(canvas) { display: none !important; } canvas { position: fixed; inset: 0; }' });
  await pg.evaluate(() => { const C = window.__city; C.setManual(true); C.tick(1 / 30, false); C.resize && C.resize();
  });
  for (const [i, n] of G.nodes.entries()) { if (only && !only.includes(i)) continue;
    await pg.evaluate(([cx, cy, span]) => { const C = window.__city;
      C.scene.traverse(o => { if (o.isMesh || o.isInstancedMesh) { o.visible = true; o.frustumCulled = false; } }); C.scene.fog = null;
      const cam = C.camera, f = cam.fov * Math.PI / 360, h = span / 2 / Math.tan(f); cam.aspect = 1; cam.near = 5; cam.far = h + 400; cam.updateProjectionMatrix();
      cam.up.set(0, 0, -1); cam.position.set(cx, h, -cy); cam.lookAt(cx, 0, -cy); cam.updateMatrixWorld(true); C.renderer.render(C.scene, cam); }, [n.x, n.y, span]);
    await pg.screenshot({ path: __dirname + '/junc/' + i + '.png' });
  }
  await b.close(); console.log('done', G.nodes.length);
})();
