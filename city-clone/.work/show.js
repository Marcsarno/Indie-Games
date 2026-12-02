// Show-off shots: the interior without the HUD, and the people close up (calm / hold-up). node show.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 1280, height: 640 }, deviceScaleFactor: 2 }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  await pg.evaluate(async () => { const C = window.__city; C.setManual(true); C.interact(); for (let i = 0; i < 300 && C.hmode !== 'foot'; i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 4)); } C.rob.enter(C.rob.shops[0]); for (let i = 0; i < 400 && !C.rob.inside; i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 5)); } for (let i = 0; i < 40; i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 5)); } });
  await pg.addStyleTag({ content: '.hud, #chars, #robhint, #banner, #robbar, #copline, #padf, #pad { display: none !important; }' });
  const cam = (x, y, dist, pitch, yaw = 0) => pg.evaluate(([x, y, dist, pitch, yaw]) => { const C = window.__city; const set = () => { C.rig.tx = -600 + x; C.rig.tz = 600 - y; C.rig.dist = dist; C.rig.pitch = pitch; C.rig.yaw = yaw; }; set(); C.tick(0, false); set(); C.tick(0, true); set(); }, [x, y, dist, pitch, yaw]);
  const shot = n => pg.screenshot({ path: __dirname + '/r61/' + n + '.png' });
  // 1) the room as you play it, and two lower looks
  await pg.evaluate(() => { const C = window.__city; C.foot.x = -600; C.foot.z = 600 - 4; C.foot.face = 0; for (let i = 0; i < 20; i++) C.tick(1 / 30, false); });
  await cam(0, 5.2, 15.5, 50); await shot('S1_room');
  await cam(-1.5, 8.6, 8.5, 26); await shot('S2_counter');
  await cam(-4.4, 3.4, 7.5, 30, .5); await shot('S3_dining');
  // 2) people in a row, facing the camera
  const row = (clips, hold) => pg.evaluate(([clips, hold]) => { const C = window.__city, I = C.rob.inside, N = I.K.npcs, P = C.pilotP; C.scene.traverse(o => { if (o.material && o.material.opacity === .3 && o.geometry && o.geometry.type === 'CylinderGeometry') o.visible = false; });
    N.forEach((n, i) => { const x = -3.3 + i * 1.3; n.p.root.position.set(-600 + x, 0, 600 - 6.7); n.x = -600 + x; n.z = 593.3; n.p.root.rotation.set(0, Math.PI, 0); n.state = 'x'; for (const k in n.p.act) n.p.act[k].stop(); const a = n.p.act[clips[i]]; a.reset(); a.setLoop(clips[i] === 'fall' ? 2200 : 2201, Infinity); a.clampWhenFinished = true; a.play(); n.p.cur = a; if (n.p.parts.char_phone) n.p.parts.char_phone.visible = clips[i] === 'phone'; });
    C.rob.setGun(hold); C.game.loot = hold ? 400 : 0; C.rob.setGun(!hold); C.rob.setGun(hold);
    for (let i = 0; i < 40; i++) { C.foot.x = -600 + 3.2; C.foot.z = 593.3; C.foot.vx = C.foot.vz = 0; C.foot.face = Math.PI; N.forEach(n => { n.state = 'x'; }); C.game.loot = hold ? 400 : 0; C.tick(1 / 30, false); }
    P.root.rotation.y = Math.PI; }, [clips, hold]);
  await row(['idle', 'idle', 'idle', 'walk', 'idle'], false); await cam(0, 6.7, 5.6, 12); await shot('S4_people_calm');
  await row(['handsup', 'cower', 'phone', 'fall', 'cower'], true); await cam(0, 6.7, 5.6, 12); await shot('S5_people_holdup');
  await row(['bagfill', 'cower', 'handsup', 'phone', 'idle'], true); await cam(-2.6, 6.7, 3.2, 10); await shot('S6_staff_close'); await cam(2.6, 6.7, 3.2, 10); await shot('S7_robber_close');
  await b.close();
})();
