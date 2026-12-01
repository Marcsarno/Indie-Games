const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 390, height: 844 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const out = await pg.evaluate(async () => { const C = window.__city, v = C.drive, K = C.cops; C.setManual(true); const log = [];
    v.x = 70; v.z = -60; v.th = -Math.PI / 2; v.vx = 15; v.vz = 0; for (const k in C.input) C.input[k] = false;
    K.crime('test', 13);
    for (let f = 0; f < 14 * 30; f++) { C.input.gas = Math.hypot(v.vx, v.vz) < 25; C.tick(1 / 30, false);
      if (f % 20 === 0) { const c = K.cops.find(c => c.on && c.state === 'CHASE'); if (c) { const P = c.path || [], q = P[c.pi] || [0, 0], e = P[P.length - 1] || [0, 0]; log.push(`t=${(f / 30).toFixed(1)} cop${c.id} at ${c.x.toFixed(0)},${(-c.z).toFixed(0)} th=${(c.th * 57.3).toFixed(0)} v=${(c.v * 3.6).toFixed(0)} role=${c.role} cut=${c.cut} path n=${P.length} pi=${c.pi} next=${q[0].toFixed(0)},${(-q[1]).toFixed(0)} end=${e[0].toFixed(0)},${(-e[1]).toFixed(0)} you=${v.x.toFixed(0)},${(-v.z).toFixed(0)} stuck=${c.stuck.toFixed(2)} rev=${(c.rev || 0).toFixed(1)} blocking=${c.blocking}`); } }
      if (f % 30 === 0) await new Promise(r => setTimeout(r, 0)); }
    return log; });
  console.log(out.join('\n')); await b.close();
})();
