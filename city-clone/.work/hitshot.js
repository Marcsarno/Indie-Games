const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 390, height: 844 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const names = [];
  for (const [hp0, hp1] of [[100, 91], [72, 55], [45, 33], [22, 12]]) {
    await pg.evaluate(async ([hp0, hp1]) => { const C = window.__city, v = C.drive; C.setManual(true); v.x = 150; v.z = -150; v.th = -Math.PI / 2; for (const k in C.input) C.input[k] = false; C.input.gas = true;
      C.game.hp = hp0; for (let f = 0; f < 40; f++) { C.game.hp = hp0; C.tick(1 / 30, false); } C.game.hp = hp1; for (let f = 0; f < 16; f++) { C.game.hp = hp1; C.tick(1 / 30, f > 13); } }, [hp0, hp1]);
    await pg.screenshot({ path: __dirname + '/r60/hit' + hp1 + '.png' }); names.push('hit' + hp1);
  }
  await b.close();
})();
