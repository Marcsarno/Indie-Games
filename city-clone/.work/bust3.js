const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const pump = (n, cond) => pg.evaluate(async ([n, cond]) => { const C = window.__city, f = cond ? new Function('C', 'return ' + cond) : null; let i = 0; for (; i < n && !(f && f(C)); i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 2)); } return i; }, [n, cond]);
  await pg.evaluate(() => { const C = window.__city; C.setManual(true); const s = C.rob.shops[0], v = C.drive; v.x = s.ox + 6; v.z = s.oz + 4; v.th = 0; v.vx = v.vz = 0; for (let i = 0; i < 10; i++) C.tick(1 / 30, false); C.interact(); }); await pump(300, "C.hmode === 'foot'");
  await pg.evaluate(() => { const C = window.__city; C.cops.crime('robbery', 4); });
  await pump(1200, "C.fcops.offs.some(o => o.on)"); await pump(240);
  console.log(JSON.stringify(await pg.evaluate(() => { const C = window.__city, o = C.fcops.offs.find(o => o.on); const near = C.colliders.filter(B => B.poly.length && Math.hypot(B.cx - o.x, B.cz - o.z) < B.r + 2).map(B => ({ n: B.poly.length, c: [Math.round(B.cx), Math.round(B.cz)], r: +B.r.toFixed(1), thin: B.thin, soft: !!B.soft, ai: !!B.ai, keys: Object.keys(B).filter(k => !['poly', 'cx', 'cz', 'r'].includes(k)).join('|'), p0: B.poly.slice(0, 4).map(p => p.map(Math.round)) })); return { foot: [C.foot.x, C.foot.z].map(Math.round), o: [o.x, o.z, o.state].map(v => typeof v === 'number' ? +v.toFixed(1) : v), near }; })).slice(0, 1800));
  await b.close();
})();
