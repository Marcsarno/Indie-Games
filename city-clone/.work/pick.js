const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  for (const [w, h, n] of [[844, 390, 'a'], [740, 360, 'c']]) {
    const pg = await b.newPage({ viewport: { width: w, height: h } }); pg.on('pageerror', e => console.log('ERR', e.message));
    await pg.goto('http://localhost:8102/?world=arcade&fresh', { timeout: 120000 });
    await pg.waitForFunction(() => window.__city && !document.getElementById('title').hidden, null, { timeout: 240000 }); await pg.click('#t-play');
    await pg.waitForSelector('#phone .pick:not([hidden]) button', { timeout: 120000 }); await pg.waitForTimeout(1500);
    await pg.screenshot({ path: __dirname + '/r63/pick_' + n + '.png' });
    console.log(n, JSON.stringify(await pg.evaluate(() => { const q = s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round); }; return { vh: innerHeight, phone: q('#phone'), pick: q('#phone .pick'), btns: [...document.querySelectorAll('#phone .pick button')].map(b => { const r = b.getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom)]; }) }; })));
    await pg.close();
  }
  await b.close();
})();
