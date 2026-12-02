// People close-ups with a hand-placed camera. node show2.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 1000, height: 640 }, deviceScaleFactor: 2 }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  await pg.evaluate(async () => { const C = window.__city; C.setManual(true); C.interact(); for (let i = 0; i < 300 && C.hmode !== 'foot'; i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 4)); } C.rob.enter(C.rob.shops[0]); for (let i = 0; i < 400 && !C.rob.inside; i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 5)); } for (let i = 0; i < 40; i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 5)); } });
  await pg.addStyleTag({ content: '.hud, #chars, #robhint, #banner, #robbar, #copline, #padf, #pad, #place, .ftxt, [id^=place] { display: none !important; }' });
  await pg.evaluate(() => { for (const e of document.body.querySelectorAll('div')) if (/PUBLIX|DOWNTOWN/.test(e.textContent) && e.children.length === 0) e.style.display = 'none'; const C = window.__city; C.scene.traverse(o => { if (o.material && o.material.opacity === .3 && o.geometry && o.geometry.type === 'CylinderGeometry') o.scale.setScalar(.001); }); });
  // who: [[npcIndex | 'P', x, y, faceDeg, clip]], gear = gun out, cam = [x, y, h], look = [x, y, h]
  const scene = (name, who, gear, cam, look, pre) => pg.evaluate(([who, gear, cam, look, pre]) => { const C = window.__city, I = C.rob.inside, N = I.K.npcs, P = C.pilotP, W = (x, y) => [-600 + x, 600 - y];
    N.forEach(n => { n.p.root.visible = false; n.x = -600 + 7.5; n.z = 600 - 11.5; n.state = 'x'; });
    let pp = null;
    for (const [id, x, y, deg, clip] of who) { const [wx, wz] = W(x, y); if (id === 'P') { pp = [wx, wz, deg * Math.PI / 180]; continue; } const n = N[id]; n.p.root.visible = true; n.p.root.position.set(wx, 0, wz); n.p.root.rotation.set(0, deg * Math.PI / 180, 0); n.x = wx; n.z = wz; n.state = clip === 'live' ? 'idle' : 'x'; if (clip !== 'live') { for (const k in n.p.act) n.p.act[k].stop(); const a = n.p.act[clip]; a.reset(); a.setLoop(2201, Infinity); a.play(); n.p.cur = a; } if (n.p.parts.char_phone) n.p.parts.char_phone.visible = clip === 'phone'; }
    C.rob.setGun(gear); C.game.loot = gear ? 400 : 0; if (gear) { C.rob.setGun(false); C.rob.setGun(true); }
    if (!pp) pp = [-600 - 7, 600 - 11, 0];
    for (let i = 0; i < 30; i++) { C.foot.x = pp[0]; C.foot.z = pp[1]; C.foot.vx = C.foot.vz = 0; C.foot.face = pp[2]; I.holdup = false; I.alarm = true; C.game.loot = gear ? 400 : 0; for (const n of N) if (n.state === 'x') n.st = 0; C.tick(1 / 30, false); }
    if (pre === 'shoot') { C.foot.face = pp[2]; C.startPunch(); for (let i = 0; i < 40; i++) { C.foot.x = pp[0]; C.foot.z = pp[1]; C.foot.vx = C.foot.vz = 0; C.tick(1 / 30, false); } }
    P.root.rotation.y = C.foot.face; P.root.visible = who.some(w => w[0] === 'P');
    const [cx, cz] = W(cam[0], cam[1]), [lx, lz] = W(look[0], look[1]); C.camera.position.set(cx, cam[2], cz); C.camera.lookAt(lx, look[2], lz); C.camera.updateMatrixWorld(); C.renderer.render(C.scene, C.camera); }, [who, gear, cam, look, pre]).then(() => pg.screenshot({ path: __dirname + '/r61/' + name + '.png' }));
  await scene('P1_everyday', [[0, -.9, 7.2, 180, 'idle'], [1, .2, 7.2, 180, 'idle'], [2, 1.3, 7.2, 180, 'walk']], false, [.2, 4.5, 1.35], [.2, 7.2, .95]);
  await scene('P2_holdup', [[0, -.9, 7.2, 180, 'handsup'], [1, .2, 7.2, 180, 'cower'], [3, 1.3, 7.2, 180, 'phone']], false, [.2, 4.5, 1.35], [.2, 7.2, .95]);
  await scene('P3_staff', [[0, -.5, 7.2, 180, 'bagfill'], [4, .9, 7.2, 180, 'idle']], false, [.2, 5.1, 1.4], [.2, 7.2, 1.05]);
  await scene('P4_player', [['P', .2, 7.2, 180, '']], false, [.2, 5.0, 1.4], [.2, 7.2, 1.0]);
  await scene('P5_robber', [['P', .2, 7.2, 160, '']], true, [-1.5, 5.3, 1.45], [.1, 7.2, 1.05]);
  await scene('P6_shot', [['P', 1.9, 6.9, 90, ''], [2, -.6, 6.9, 270, 'live']], true, [.5, 3.9, 1.7], [.4, 6.9, .7], 'shoot');
  await b.close();
})();
