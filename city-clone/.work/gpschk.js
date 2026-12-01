const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 390, height: 844 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  console.log(JSON.stringify(await pg.evaluate(() => { const C = window.__city, d = window.__DAVE, out = {};
    const len = P => { let L = 0; for (let i = 1; i < P.length; i++) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return Math.round(L); };
    const R = (a, b) => { const r = C.gps(a[0], a[1], b[0], b[1]); const P = r && (r.pts || r); return P && P.length ? [P.length, len(P)] : null; };
    out.publixToDave = R([d.stall[0], -d.stall[1]], [d.house[0], -d.house[1]]);
    out.starts = C.world.dave.starts.map(s => R([s[0], -s[1]], [d.stall[0], -d.stall[1]]));
    out.mtn = R([430, 380], [880, 745]); out.wyn = R([150, 150], [887, 480]); return out; })));
  await b.close();
})();
