// Round 64: picture of the "losing them" state (stars blink, green bar fills). node lose64.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade', { timeout: 120000 });
  await pg.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.startsWith('gtcc-')) localStorage.removeItem(k); localStorage.setItem('gtcc-jobs-arcade', JSON.stringify(['dave'])); }); await pg.reload();
  await pg.waitForFunction(() => window.__city && !document.getElementById('title').hidden, null, { timeout: 240000 });
  await pg.click('#t-play'); await pg.waitForTimeout(2500);
  const r = await pg.evaluate(async () => { const C = window.__city, K = C.cops, v = C.drive; C.setManual(true); v.x = 250; v.z = -560; v.th = 0; v.vx = v.vz = 0; K.crime('x', 4); K.W.resp = 0;
    for (let f = 0; f < 30 * 6.5; f++) { for (const k in C.input) C.input[k] = false; for (const c of K.cops) if (c.on) c.x = v.x + 300; C.tick(1 / 30, false); if (f % 30 === 0) await new Promise(r => setTimeout(r, 0)); } K.W.unseen = 6.5; for (const c of K.cops) if (c.on) c.x = v.x + 300; C.tick(1 / 30, true);
    return { stars: K.W.stars, unseen: +K.W.unseen.toFixed(1), losing: K.W.losing, lose: +K.W.lose.toFixed(2), bar: !document.getElementById('losebar').hidden, flash: document.getElementById('stars').classList.contains('flash') }; });
  console.log(JSON.stringify(r)); await pg.screenshot({ path: __dirname + '/r64/losing.png' });
  const r2 = await pg.evaluate(async () => { const C = window.__city, K = C.cops; for (let f = 0; f < 30 * 6; f++) { for (const c of K.cops) if (c.on) c.x = C.drive.x + 300; C.tick(1 / 30, false); if (K.W.stars !== (window.__ls ?? 2)) { (window.__lg = window.__lg || []).push((f / 30).toFixed(1) + 's stars ' + K.W.stars + ' heat ' + K.W.heat); window.__ls = K.W.stars; } if (f % 30 === 0) await new Promise(r => setTimeout(r, 0)); } C.tick(1 / 30, true); return { stars: K.W.stars, bar: !document.getElementById('losebar').hidden, log: window.__lg, speed: Math.hypot(C.drive.vx, C.drive.vz).toFixed(1) }; });
  console.log('after the timer:', JSON.stringify(r2));
  await b.close();
})();
