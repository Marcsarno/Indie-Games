// Round 65: driving camera candidates. node cam65.js '[["name", pitch, dist], ...]'   (pitch as rig.pitch; the new map takes 7 off)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade', { timeout: 120000 });
  await pg.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.startsWith('gtcc-')) localStorage.removeItem(k); localStorage.setItem('gtcc-jobs-arcade', JSON.stringify(['dave'])); }); await pg.reload();
  await pg.waitForFunction(() => window.__city && !document.getElementById('title').hidden, null, { timeout: 240000 });
  await pg.click('#t-play'); await pg.waitForTimeout(2500); if (process.env.SPD) await pg.evaluate(s => { window.SPD = +s; window.FR = 45; }, process.env.SPD);
  for (const [name, pitch, dist, x, y, th] of JSON.parse(process.argv[2])) {
    const info = await pg.evaluate(async ([pitch, dist, x, y, th]) => { const C = window.__city, v = C.drive; C.setManual(true); if (pitch) { C.rig.pitch = pitch; C.rig.dist = dist; }
      v.x = x; v.z = -y; v.th = th; v.vx = -Math.sin(th) * (window.SPD ?? 14); v.vz = -Math.cos(th) * (window.SPD ?? 14); C.rig.yaw = th;
      for (let f = 0; f < (window.FR ?? 60); f++) { for (const k in C.input) C.input[k] = false; C.input.gas = window.SPD !== 0; C.tick(1 / 30, false); if (f % 20 === 0) await new Promise(r => setTimeout(r, 0)); } C.tick(1 / 30, true);
      const r = C.renderer.info.render; return [r.calls, r.triangles]; }, [pitch, dist, x, y, th]);
    await pg.screenshot({ path: __dirname + '/r65/' + name + '.png' }); console.log(name, 'calls/tris', info.join(' '));
  }
  await b.close();
})();
