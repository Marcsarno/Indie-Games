// Round 65: can you get into parked cars? Stands next to several and presses Enter. node park65.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade', { timeout: 120000 });
  await pg.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.startsWith('gtcc-')) localStorage.removeItem(k); localStorage.setItem('gtcc-jobs-arcade', JSON.stringify(['dave'])); }); await pg.reload();
  await pg.waitForFunction(() => window.__city && !document.getElementById('title').hidden, null, { timeout: 240000 });
  await pg.click('#t-play'); await pg.waitForTimeout(2500);
  await pg.evaluate(() => window.__city.interact()); await pg.waitForFunction(() => window.__city.hmode === 'foot', null, { timeout: 20000 });
  const names = await pg.evaluate(() => Object.keys(window.__city.vehs).filter(n => n.startsWith('parked')));
  console.log('parked cars that are real vehicles:', names.length);
  for (const n of [names[3], names[20], names[51]]) {
    const r = await pg.evaluate(async n => { const C = window.__city, v = C.vehs[n]; C.foot.x = v.x + Math.cos(v.th) * 2.2; C.foot.z = v.z - Math.sin(v.th) * 2.2; await new Promise(r => setTimeout(r, 700)); const d = C.nearestDoor();
      return { n, kind: v.car.kind, at: [Math.round(v.x), Math.round(-v.z)], door: d && d.name + '/' + d.tag, btnDim: document.getElementById('b-enter').classList.contains('dim'), btnText: document.getElementById('b-enter').innerText }; }, n);
    console.log(JSON.stringify(r));
  }
  await pg.screenshot({ path: __dirname + '/r65/park_near.png' });
  await pg.evaluate(() => window.__city.interact()); await pg.waitForTimeout(5000);
  console.log('after Enter:', JSON.stringify(await pg.evaluate(() => { const C = window.__city; return { hmode: C.hmode, car: C.drive && C.drive.name, hot: !document.getElementById('hotwire') || document.getElementById('hotwire').hidden }; })));
  await pg.screenshot({ path: __dirname + '/r65/park_in.png' });
  await b.close();
})();
