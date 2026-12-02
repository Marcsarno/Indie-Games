const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const pump = (n, cond) => pg.evaluate(async ([n, cond]) => { const C = window.__city, f = cond ? new Function('C', 'return ' + cond) : null; for (let i = 0; i < n && !(f && f(C)); i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 4)); } C.tick(1 / 30, true); }, [n, cond]);
  await pg.evaluate(() => { const C = window.__city; C.setManual(true); const v = C.drive; v.x = 300; v.z = -340; v.th = 0; v.vx = v.vz = 0; for (let i = 0; i < 10; i++) C.tick(1 / 30, false); C.interact(); }); await pump(300, "C.hmode === 'foot'");
  await pg.evaluate(() => { const C = window.__city; C.cops.W.shots = true; C.cops.crime('shots', 8); }); await pump(900, 'C.fcops.offs.some(o => o.on)');
  for (let k = 0; k < 14; k++) { await pump(10); console.log(JSON.stringify(await pg.evaluate(() => { const C = window.__city, F = C.fcops; return { foot: [+C.foot.x.toFixed(1), +C.foot.z.toFixed(1)], hp: Math.round(C.game.hp), offs: F.offs.filter(o => o.on).map(o => [o.state, +o.x.toFixed(1), +o.z.toFixed(1), +o.t.toFixed(1)]), cops: C.cops.cops.filter(c => c.on).map(c => [c.state[0], Math.round(c.x), Math.round(c.z), +c.v.toFixed(1)]) }; }))); }
  await pg.screenshot({ path: __dirname + '/r61/fc_dbg.png' });
  await b.close();
})();
