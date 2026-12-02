const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const pump = (n, cond) => pg.evaluate(async ([n, cond]) => { const C = window.__city, f = cond ? new Function('C', 'return ' + cond) : null; let i = 0; for (; i < n && !(f && f(C)); i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 2)); } return i; }, [n, cond]);
  await pg.evaluate(() => { const C = window.__city; C.setManual(true); const s = C.rob.shops[0], v = C.drive; v.x = s.ox + 6; v.z = s.oz + 4; v.th = 0; v.vx = v.vz = 0; for (let i = 0; i < 10; i++) C.tick(1 / 30, false); C.interact(); }); await pump(300, "C.hmode === 'foot'");
  await pg.evaluate(() => { const C = window.__city; C.cops.crime('robbery', 4); });
  for (let k = 0; k < 14; k++) { await pump(90); console.log(JSON.stringify(await pg.evaluate(() => { const C = window.__city; return { foot: [Math.round(C.foot.x), Math.round(C.foot.z)], stars: C.cops.W.stars, unseen: +C.cops.W.unseen.toFixed(0), cops: C.cops.cops.filter(c => c.on).map(c => [c.state[0], c.role || '', Math.round(c.x), Math.round(c.z), +c.v.toFixed(0), c.path ? c.path.length || 'p' : 0, +(c.stuck || 0).toFixed(1)]) }; }))); }
  await b.close();
})();
