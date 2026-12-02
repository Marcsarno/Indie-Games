// Clean pictures of phase 2: the CVS and 7-Eleven rooms, a partner hold-up, police on foot. node show3.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 1280, height: 640 }, deviceScaleFactor: 2 }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const pump = (n, cond) => pg.evaluate(async ([n, cond]) => { const C = window.__city, f = cond ? new Function('C', 'return ' + cond) : null; for (let i = 0; i < n && !(f && f(C)); i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 4)); } C.tick(1 / 30, true); }, [n, cond]);
  await pg.evaluate(() => { const C = window.__city; C.setManual(true); try { localStorage.removeItem('gtcc-rob-arcade'); } catch (e) {} C.interact(); }); await pump(300, "C.hmode === 'foot'");
  await pg.addStyleTag({ content: '.hud, #chars, #robhint, #banner, #robbar, #copline, #padf, #pad, .ftxt { display: none !important; }' });
  const hideLabels = () => pg.evaluate(() => { for (const e of document.body.querySelectorAll('div')) if (e.children.length === 0 && /^(PUBLIX|DOWNTOWN|SEMINOLE CASINO|[A-Z ]{4,})$/.test(e.textContent.trim())) e.style.visibility = 'hidden'; });
  const cam = (x, y, dist, pitch) => pg.evaluate(([x, y, dist, pitch]) => { const C = window.__city; const set = () => { C.rig.tx = -600 + x; C.rig.tz = 600 - y; C.rig.dist = dist; C.rig.pitch = pitch; C.rig.yaw = 0; }; set(); C.tick(0, false); set(); C.tick(0, true); set(); }, [x, y, dist, pitch]);
  for (const [i, id, cx, cy, d] of [[1, 'cvs', 0, 5.6, 17], [2, '711', 0, 4.4, 13.5]]) {
    await pg.evaluate(i => { const C = window.__city; C.rob.enter(C.rob.shops[i]); }, i); await pump(400, 'C.rob.inside'); await pump(40);
    await pg.evaluate(() => { const C = window.__city, inf = C.rob.inside.K.info; C.foot.x = -600 + .4; C.foot.z = 600 - 3.2; C.foot.face = 0; }); await pump(20); await hideLabels();
    await cam(cx, cy, d, 50); await pg.screenshot({ path: __dirname + '/r61/S_' + id + '_room.png' });
    await pg.evaluate(() => { const C = window.__city, I = C.rob.inside, inf = I.K.info, bx = inf.bag[0], by = inf.bag[1], kx = inf.clerk[0], ky = inf.clerk[1], d = Math.hypot(bx - kx, by - ky) || 1; C.foot.x = -600 + bx + (bx - kx) / d * 1.3; C.foot.z = 600 - (by + (by - ky) / d * 1.3); C.foot.face = Math.atan2(-(kx - bx), (ky - by)); C.rob.setGun(true); }); await pump(110);
    await cam(cx, cy, d, 50); await pg.screenshot({ path: __dirname + '/r61/S_' + id + '_holdup.png' });
    await pg.evaluate(() => { const C = window.__city; C.rob.setGun(false); C.game.loot = 0; C.foot.x = -600; C.foot.z = 600 - 3; C.stickIn.y = 1; }); await pump(300, '!C.rob.inside'); await pg.evaluate(() => { const C = window.__city; C.stickIn.y = 0; C.cops.clear(); C.game.loot = 0; }); await pump(40);
  }
  await b.close();
})();
