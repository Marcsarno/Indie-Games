// Round 69: the radio with no song files yet (nothing breaks, files marked missing), and with a stand-in file (plays while driving, stops on foot). node radio69.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  const stand = path.join(__dirname, '../viewer/music/aaron.mp3'), made = !fs.existsSync(stand); if (made) fs.copyFileSync(path.join(__dirname, '../viewer/sfx/cop_pull1.mp3'), stand);      // a stand-in so one file exists
  await pg.goto('http://localhost:8102/?world=arcade', { timeout: 120000 });
  await pg.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.startsWith('gtcc-')) localStorage.removeItem(k); localStorage.setItem('gtcc-jobs-arcade', JSON.stringify(['dave'])); }); await pg.reload();
  await pg.waitForFunction(() => window.__city && !document.getElementById('title').hidden, null, { timeout: 240000 });
  await pg.click('#t-play'); await pg.waitForTimeout(2500); await pg.mouse.click(420, 200); await pg.keyboard.down('ArrowUp'); await pg.waitForTimeout(6000);
  const st = () => pg.evaluate(() => { const R = window.__radio; return { made: !!R.el, i: R.i, have: R.have, paused: R.el && R.el.paused, want: R.want, src: R.el && (R.el.getAttribute('src') || '') }; });
  console.log('driving:', JSON.stringify(await st())); await pg.keyboard.up('ArrowUp'); await pg.waitForTimeout(2500);
  await pg.evaluate(() => { const C = window.__city; C.drive.vx = C.drive.vz = 0; C.interact(); }); await pg.waitForFunction(() => window.__city.hmode === 'foot', null, { timeout: 30000 }); await pg.waitForTimeout(500);
  console.log('on foot:', JSON.stringify(await st()));
  if (made) fs.unlinkSync(stand); await b.close();
})();
