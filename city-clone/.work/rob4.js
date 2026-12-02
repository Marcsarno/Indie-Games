// Every shop: is the door reachable on foot, does the hold-up complete? Landscape pictures. node rob4.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const pump = (n, cond) => pg.evaluate(async ([n, cond]) => { const C = window.__city, f = cond ? new Function('C', 'return ' + cond) : null; for (let i = 0; i < n && !(f && f(C)); i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 4)); } C.tick(1 / 30, true); }, [n, cond]);
  await pg.evaluate(() => { const C = window.__city; C.setManual(true); try { localStorage.removeItem('gtcc-rob-arcade'); } catch (e) {} C.interact(); }); await pump(300, "C.hmode === 'foot'");
  const n = await pg.evaluate(() => window.__city.rob.shops.length);
  for (let i = 0; i < n; i++) {
    const id = await pg.evaluate(i => { const C = window.__city, s = C.rob.shops[i]; s.robbedAt = -1e9; const dx = s.ox - s.x, dz = s.oz - s.z, d = Math.hypot(dx, dz); C.foot.x = s.ox + dx / d * 1.5; C.foot.z = s.oz + dz / d * 1.5; C.foot.vx = C.foot.vz = 0; C.cops.clear(); C.game.loot = 0; C.rob.setGun(false); C.rig.tx = C.foot.x; C.rig.tz = C.foot.z; C.stickIn.x = -dx / d; C.stickIn.y = -dz / d; return s.id; }, i);
    await pg.evaluate(() => { const C = window.__city, sx = C.stickIn.x, sy = C.stickIn.y; C.stickIn.x = C.stickIn.y = 0; for (let k = 0; k < 30; k++) C.tick(1 / 30, false); C.tick(1 / 30, true); C.stickIn.x = sx; C.stickIn.y = sy; });
    await pg.screenshot({ path: __dirname + '/r61/shop_' + id + '_out.png' });
    await pump(300, 'C.rob.inside'); const ok = await pg.evaluate(() => { const C = window.__city; C.stickIn.x = C.stickIn.y = 0; return !!C.rob.inside; }); if (!ok) { console.log(id, 'DOOR NOT REACHED', JSON.stringify(await pg.evaluate(() => [window.__city.foot.x, window.__city.foot.z]))); continue; }
    await pump(50); await pg.evaluate(() => { const C = window.__city; C.foot.z -= 2.5; }); await pump(20); await pg.screenshot({ path: __dirname + '/r61/shop_' + id + '_in.png' });
    await pg.evaluate(() => { const C = window.__city, I = C.rob.inside, inf = I.K.info, bx = inf.bag[0], by = inf.bag[1], cx = inf.clerk[0], cy = inf.clerk[1], d = Math.hypot(bx - cx, by - cy) || 1; C.foot.x = -600 + bx + (bx - cx) / d * 1.25; C.foot.z = 600 - (by + (by - cy) / d * 1.25); C.foot.face = Math.atan2(-(cx - bx), (cy - by)); C.rob.toggleGun(); });
    await pump(120); await pg.screenshot({ path: __dirname + '/r61/shop_' + id + '_holdup.png' }); await pump(260, 'C.game.loot > 150');
    console.log(id, JSON.stringify(await pg.evaluate(() => { const C = window.__city, I = C.rob.inside; return { loot: C.game.loot, fill: +I.fill.toFixed(2), npcs: I.K.npcs.map(n => n.role[0] + ':' + n.state).join(','), foot: [+(C.foot.x + 600).toFixed(1), +(600 - C.foot.z).toFixed(1)], alarm: I.alarm }; })));
    await pg.evaluate(() => { const C = window.__city; C.foot.x = -600; C.foot.z = 600 - 3; C.stickIn.y = 1; }); await pump(300, '!C.rob.inside'); await pg.evaluate(() => { window.__city.stickIn.y = 0; }); await pump(40);
    console.log(id, 'out', JSON.stringify(await pg.evaluate(() => { const C = window.__city; return { inside: !!C.rob.inside, stars: C.cops.W.stars, foot: [Math.round(C.foot.x), Math.round(C.foot.z)] }; })));
  }
  await b.close();
})();
