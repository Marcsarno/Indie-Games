// Free-roam chase test: N stars, the player holds the gas along a street; logs cops, roles, hits, lines. node cop.js [world] [stars] [seconds]
const { chromium } = require('playwright');
(async () => {
  const W = process.argv[2] || 'arcade', stars = +(process.argv[3] || 3), secs = +(process.argv[4] || 30), cap = +(process.argv[5] || 99);
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const pg = await b.newPage({ viewport: { width: 390, height: 844 } }); pg.on('pageerror', e => console.log('ERR', e.message)); pg.on('console', m => { if (m.type() === 'error') console.log('CON', m.text().slice(0, 200)); });
  await pg.goto((process.env.BASE || 'http://localhost:8102') + '/?world=' + W + '&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  await pg.mouse.click(195, 300); await pg.keyboard.press('ArrowUp'); await pg.waitForTimeout(300);
  const out = await pg.evaluate(async ([stars, secs, cap]) => { const C = window.__city, v = C.drive, K = C.cops; C.setManual(true); const log = [];
    v.x = 70; v.z = -60; v.th = -Math.PI / 2; v.vx = 15; v.vz = 0; for (const k in C.input) C.input[k] = false; C.input.gas = true;
    K.crime('test', [0, 1, 4, 8, 13][stars]); let hits = 0, lastRam = {}, lines = [], last = '', stuckN = 0;
    for (let f = 0; f < secs * 30; f++) { C.input.gas = Math.hypot(v.vx, v.vz) < cap; C.tick(1 / 30, false);
      for (const c of K.cops) { if (c.on && c.state === 'WRECKED' && !c._w) { c._w = 1; log.push('  WRECK cop ' + c.id + ' was ' + c._r + ' d=' + Math.hypot(c.x - v.x, c.z - v.z).toFixed(1) + ' lon=' + (c.lon || 0).toFixed(1) + ' t=' + (f / 30).toFixed(1) + ' youKmh=' + Math.round(Math.hypot(v.vx, v.vz) * 3.6)); } if (c.state !== 'WRECKED') { c._w = 0; c._r = (c.role || (c.cut ? 'cut' : 'chase')) + (c.brakeT > 0 ? '+braking' : '') + (c.pit > 0 ? '+pitting' : '') + ' v=' + Math.round(c.v * 3.6); }
      if (c.on && (c.ramT || 0) !== (lastRam[c.id] || 0)) { hits++; lastRam[c.id] = c.ramT; log.push('  hit by cop ' + c.id + ' (' + c.role + ') at t=' + (f / 30).toFixed(1)); } if (c.rev > 1.05) stuckN++; }
      if (K.SFX && K.SFX.last !== last) { last = K.SFX.last; lines.push((f / 30).toFixed(1) + ':' + last); }
      if (f % 90 === 0) log.push('t=' + (f / 30) + ' stars ' + K.W.stars + ' you ' + Math.round(v.x) + ',' + Math.round(-v.z) + ' ' + Math.round(Math.hypot(v.vx, v.vz) * 3.6) + ' km/h | ' + K.cops.filter(c => c.on).map(c => c.id + ':' + c.state[0] + (c.role ? '/' + c.role : c.cut ? '/cut' : '') + (c.atk ? '*' : '') + ' ' + Math.round(Math.hypot(c.x - v.x, c.z - v.z)) + 'm ' + Math.round(c.v * 3.6)).join('  '));
      if (f % 30 === 0) await new Promise(r => setTimeout(r, 0));
    }
    return { log, hits, lines, reverses: stuckN, bufs: K.SFX ? Object.keys(K.SFX.buf).length : -1, audio: !!(K.SFX && K.SFX.wail), wrecks: K.cops.filter(c => c.state === 'WRECKED').length, stars: K.W.stars }; }, [stars, secs, cap]);
  console.log(out.log.join('\n')); console.log(JSON.stringify({ hits: out.hits, lines: out.lines, reverses: out.reverses, bufs: out.bufs, sirenSamples: out.audio, wrecksNow: out.wrecks, stars: out.stars }));
  await b.close();
})();
