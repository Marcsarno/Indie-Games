// Round 69: the recorded engine loops load and follow the car (rate and level), per vehicle. node eng69.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade', { timeout: 120000 });
  await pg.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.startsWith('gtcc-')) localStorage.removeItem(k); localStorage.setItem('gtcc-jobs-arcade', JSON.stringify(['dave'])); }); await pg.reload();
  await pg.waitForFunction(() => window.__city && !document.getElementById('title').hidden, null, { timeout: 240000 });
  await pg.click('#t-play'); await pg.waitForTimeout(2500); await pg.mouse.click(420, 200); await pg.keyboard.down('ArrowUp'); await pg.waitForTimeout(4000);
  const snap = () => pg.evaluate(() => { const A = window.__audio && window.__audio(); if (!A) return 'no audio'; const o = { state: A.ctx.state, kmh: Math.round(Math.hypot(window.__city.drive.vx, window.__city.drive.vz) * 3.6), kind: window.__city.drive.car.kind, synth: +A.eg.gain.value.toFixed(3) }; for (const n in A.smp) o[n] = [+A.smp[n].g.gain.value.toFixed(3), +A.smp[n].s.playbackRate.value.toFixed(2)]; return o; });
  console.log('jeep, gas held 4 s:', JSON.stringify(await snap())); await pg.keyboard.up('ArrowUp'); await pg.waitForTimeout(2500); console.log('jeep, coasting:', JSON.stringify(await snap()));
  for (const k of ['tesla', 'moto', 'schoolbus']) { await pg.evaluate(k => window.__city.swapRide(k), k); await pg.waitForTimeout(600); await pg.keyboard.down('ArrowUp'); await pg.waitForTimeout(3000); console.log(k + ', gas:', JSON.stringify(await snap())); await pg.keyboard.up('ArrowUp'); await pg.waitForTimeout(800); }
  await b.close();
})();
