// Round 73: the walk and run cycles as strips, shot in the game (side view, front view). node walk73.js <tag>  -> r73/walk_<tag>.png
const { chromium } = require('playwright'), fs = require('fs');
(async () => {
  const tag = process.argv[2] || 'before';
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 200, height: 280 }, deviceScaleFactor: 1 }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle&nomission', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  await pg.addStyleTag({ content: 'body > *:not(canvas) { display: none !important; }' });
  await pg.evaluate(() => { const C = window.__city; C.setManual(true); for (let i = 0; i < 5; i++) C.tick(1 / 30, false); });
  const tiles = [];
  for (const [clip, view] of [['walk', 'side'], ['walk', 'front'], ['run', 'side']]) for (let i = 0; i < 8; i++) {
    const info = await pg.evaluate(([clip, view, i]) => { const C = window.__city, P = C.CHARS[2].person, r = P.root; r.visible = true; r.position.set(250, 0, -470); r.rotation.set(0, view === 'side' ? Math.PI / 2 : Math.PI, 0);
      for (const k in P.act) P.act[k].stop(); const a = P.act[clip]; a.reset(); a.play(); a.paused = true; a.time = a.getClip().duration * i / 8; P.mixer.update(0); r.updateMatrixWorld(true);
      const cam = C.camera, fov0 = cam.fov, asp0 = cam.aspect; cam.fov = 14; cam.aspect = 200 / 280; cam.updateProjectionMatrix(); cam.position.set(250, 1.0, -470 - 9); cam.lookAt(250, .92, -470); cam.updateMatrixWorld(true);
      for (const c of C.scene.children) if (c.isSprite) c.visible = false; C.renderer.render(C.scene, cam); cam.fov = fov0; cam.aspect = asp0; cam.updateProjectionMatrix(); return a.getClip().duration; }, [clip, view, i]);
    const p = `${__dirname}/r73/_w_${clip}_${view}_${i}.png`; await pg.screenshot({ path: p }); tiles.push(p); if (i === 0) console.log(clip, view, 'duration', info); }
  fs.writeFileSync(`${__dirname}/r73/_tiles_${tag}.json`, JSON.stringify(tiles)); await b.close();
})();
