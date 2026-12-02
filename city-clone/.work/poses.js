// Pose sheet: every robbery clip + the kit parts, close up. node poses.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 1200, height: 500 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  await pg.evaluate(async () => { const C = window.__city; C.setManual(true); C.interact(); for (let i = 0; i < 300 && C.hmode !== 'foot'; i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 4)); } C.rob.enter(C.rob.shops[0]); for (let i = 0; i < 400 && !C.rob.inside; i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 5)); } for (let i = 0; i < 40; i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 5)); } });
  await pg.evaluate(() => { const C = window.__city, I = C.rob.inside, N = I.K.npcs; document.querySelectorAll('.hud, #chars, #robhint, #banner').forEach(e => e.style.display = 'none');
    const st = ['bagfill', 'handsup', 'cower', 'phone', 'idle']; N.forEach((n, i) => { n.p.root.position.set(-600 - 3 + i * 1.5, 0, 600 - 4); n.x = -603 + i * 1.5; n.z = 596; n.p.root.rotation.y = Math.PI; n.state = 'x'; const a = n.p.act[st[i]]; for (const k in n.p.act) n.p.act[k].stop(); a.reset().play(); n.p.cur = a; });
    C.foot.x = -600 + 4.6; C.foot.z = 596; C.foot.face = Math.PI; C.rob.setGun(true); C.game.loot = 100; C.rig.yaw = 0;
    for (let i = 0; i < 30; i++) { C.foot.x = -595.4; C.foot.z = 596; C.foot.face = Math.PI; C.game.loot = 100; N.forEach(n => { n.state = 'x'; }); C.tick(1 / 30, false); }
    C.rig.tx = -599.3; C.rig.tz = 596; C.rig.dist = 7; C.rig.pitch = 16; C.tick(0, true); C.rig.tx = -599.3; C.rig.tz = 596; C.rig.dist = 7; C.rig.pitch = 16; C.renderer.render(C.scene, C.camera); });
  await pg.screenshot({ path: __dirname + '/r61/poses.png' });
  await b.close();
})();
