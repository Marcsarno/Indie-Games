// Mission 1 with a robot driver: Start -> opening -> follows the GPS route to Dave's. Logs the ladder, cops, hits, health. node run1.js [topSpeed m/s] [slam 0/1]
const { chromium } = require('playwright');
(async () => {
  const vcap = +(process.argv[2] || 22), useSlam = process.argv[3] === '1';
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const pg = await b.newPage({ viewport: { width: 390, height: 844 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && !document.getElementById('title').hidden, null, { timeout: 240000 });
  await pg.click('#t-play'); const t0 = Date.now();
  await pg.waitForSelector('#phone .pick:not([hidden]) button', { timeout: 120000 }); await pg.waitForTimeout(1200); await pg.click('#phone .pick button:nth-child(1)');
  await pg.waitForFunction(() => window.__city.missions.stage === 'toPublix', null, { timeout: 90000 }); console.log('driving to Publix after', ((Date.now() - t0) / 1000).toFixed(1), 's');
  await pg.evaluate(() => { const C = window.__city, v = C.drive, d = window.__DAVE; v.x = d.stall[0] - 14; v.z = d.stall[1]; v.th = -Math.PI / 2; v.vx = 6; v.vz = 0; C.input.gas = true; });
  await pg.waitForFunction(() => window.__city.missions.stage !== 'toPublix' && window.__city.missions.S.park, null, { timeout: 90000 }); await pg.evaluate(() => { window.__city.input.gas = false; }); await pg.waitForTimeout(2500); await pg.screenshot({ path: __dirname + '/r60/open1.png' });
  await pg.waitForFunction(() => window.__city.missions.stage === 'chase', null, { timeout: 120000 }); console.log('control after', ((Date.now() - t0) / 1000).toFixed(1), 's'); await pg.screenshot({ path: __dirname + '/r60/open3.png' });
  const out = await pg.evaluate(async ([vcap, useSlam]) => { const C = window.__city, M = C.missions, K = C.cops, D = window.__DAVE, log = []; C.setManual(true);
    let route = null, rt = 0, hits = 0, lastRam = {}, slams = 0, firstCop = null, lad = -1, minHp = 100, shot = [];
    const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
    for (let f = 0; f < 200 * 30; f++) { const v = C.drive, t = f / 30; if (!v) break;
      if (!route || rt-- <= 0) { const r = C.gps(v.x, -v.z, D.house[0], -D.house[1]); route = (r && (r.pts || r)) || route; rt = 20; }
      // pure pursuit on the GPS line (plan coords: y = -z)
      let bi = 0, bd = 1e9; for (let i = 0; i < route.length; i++) { const d = Math.hypot(route[i][0] - v.x, route[i][1] + v.z); if (d < bd) { bd = d; bi = i; } }
      const sp = Math.hypot(v.vx, v.vz); let acc = 0, tp = route[route.length - 1], far = tp; for (let i = bi + 1; i < route.length; i++) { acc += Math.hypot(route[i][0] - route[i - 1][0], route[i][1] - route[i - 1][1]); if (acc >= 7 + sp * .45 && tp === route[route.length - 1]) tp = route[i]; if (acc >= 18 + sp * 1.1) { far = route[i]; break; } }
      const ang = p => wrap(Math.atan2(-(p[0] - v.x), -(-p[1] - v.z)) - v.th), e = ang(tp), bend = Math.abs(ang(far));
      for (const k in C.input) C.input[k] = false; C.input.left = e > .05; C.input.right = e < -.05;
      const want = vcap * (1 - .62 * Math.min(1, bend / 1.2)); C.input.gas = sp < want; C.input.brake = sp > want + 4;
      if (useSlam && K.beside && C.slam) { const s = K.beside({ x: v.x, z: v.z, th: v.th }); if (s && C.slam()) slams++; }
      C.tick(1 / 30, false);
      for (const c of K.cops) if (c.on && (c.ramT || 0) !== (lastRam[c.id] || 0)) { hits++; lastRam[c.id] = c.ramT; }
      if (C.game.hp < (C._hp0 ?? 100) - .5) { const near = K.cops.filter(c => c.on).map(c => (c.role || c.state[0]) + ':' + Math.hypot(c.x - v.x, c.z - v.z).toFixed(1)).join(','); log.push(`   -${((C._hp0 ?? 100) - C.game.hp).toFixed(0)} hp at t=${t.toFixed(1)} (${Math.round(v.x)},${Math.round(-v.z)}) ${Math.round(sp * 3.6)} km/h contact=${!!v.inContact} hardest=${(v.hardest || 0).toFixed(0)} cops ${near}`); } C._hp0 = C.game.hp;
      if (firstCop == null && K.cops.some(c => c.on)) firstCop = t; minHp = Math.min(minHp, C.game.hp);
      if (K.W.stage !== lad) { lad = K.W.stage; log.push(`t=${t.toFixed(1)} ladder ${lad} cops ${K.cops.filter(c => c.on && c.state !== 'WRECKED').length} hp ${Math.round(C.game.hp)} dist ${Math.round(Math.hypot(v.x - D.house[0], v.z - D.house[1]))} m`); }
      if (f % 150 === 0) log.push(`t=${t.toFixed(0)} ${Math.round(v.x)},${Math.round(-v.z)} ${Math.round(sp * 3.6)} km/h hp ${Math.round(C.game.hp)} stage ${M.stage} | ` + K.cops.filter(c => c.on).map(c => c.state[0] + '/' + (c.role || (c.cut ? 'cut' : '-')) + ' ' + Math.round(Math.hypot(c.x - v.x, c.z - v.z)) + 'm').join(' '));
      if (M.stage !== 'chase' || M.S.failed) { log.push(`END t=${t.toFixed(1)} stage ${M.stage} failed ${M.S.failed} hp ${Math.round(C.game.hp)}`); break; }
      if (f % 30 === 0) await new Promise(r => setTimeout(r, 0)); }
    return { log, hits, slams, firstCop, minHp: Math.round(minHp) }; }, [vcap, useSlam]);
  console.log(out.log.join('\n')); console.log(JSON.stringify({ hits: out.hits, slams: out.slams, firstCopAt: out.firstCop, minHp: out.minHp }));
  await pg.screenshot({ path: __dirname + '/r60/end.png' }); await b.close();
})();
