// Read-only measurements for the mission audit. node audit.js <exp> [args]
const { chromium } = require('playwright');
const exp = process.argv[2], A = process.argv.slice(3);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade', { timeout: 120000 });
  await pg.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.startsWith('gtcc-')) localStorage.removeItem(k); localStorage.setItem('gtcc-jobs-arcade', JSON.stringify(['dave'])); }); await pg.reload();
  await pg.waitForFunction(() => window.__city && !document.getElementById('title').hidden, null, { timeout: 240000 });
  await pg.click('#t-play'); await pg.waitForTimeout(2500); await pg.evaluate(async () => { window.G = await (await fetch('worlds/arcade/graph.json')).json(); }); await pg.evaluate(([v, g, w]) => { window.VCAP = v; window.GOD = g; window.WAIT = w; }, [process.env.VCAP || 24, !!process.env.GOD, process.env.WAIT || 0]); if (process.env.KIND) { await pg.evaluate(k => window.__city.swapRide(k), process.env.KIND); await pg.waitForTimeout(1500); }
  await pg.evaluate(() => {
    const C = window.__city, wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
    window.mkAP = () => { let route = null, rt = 0, last = null; return (tx, ty, vcap) => { const v = C.drive; if (!v) return;
      if (!route || rt-- <= 0 || !last || last[0] !== tx || last[1] !== ty) { const r = C.gps(v.x, -v.z, tx, ty, v.th); route = (r && (r.pts || r)) || route; rt = 20; last = [tx, ty]; }
      const sp = Math.hypot(v.vx, v.vz), dT = Math.hypot(tx - v.x, ty + v.z); let tp = [tx, ty], far = tp;
      if (route && route.length > 1) { let bi = 0, bd = 1e9; for (let i = 0; i < route.length; i++) { const d = Math.hypot(route[i][0] - v.x, route[i][1] + v.z); if (d < bd) { bd = d; bi = i; } }
        const endD = Math.hypot(route[route.length - 1][0] - v.x, route[route.length - 1][1] + v.z);
        if (endD > 10) { let acc = 0, end = route[route.length - 1]; tp = far = end; let got = false; for (let i = bi + 1; i < route.length; i++) { acc += Math.hypot(route[i][0] - route[i - 1][0], route[i][1] - route[i - 1][1]); if (acc >= 7 + sp * .45 && !got) { tp = route[i]; got = true; } if (acc >= 18 + sp * 1.1) { far = route[i]; break; } } } }
      const ang = p => wrap(Math.atan2(-(p[0] - v.x), -(-p[1] - v.z)) - v.th), e = ang(tp), bend = Math.abs(ang(far));
      for (const k in C.input) C.input[k] = false; C.input.left = e > .05; C.input.right = e < -.05;
      const want = Math.min(vcap, dT < 30 ? 7 : 99) * (1 - .62 * Math.min(1, bend / 1.2)); C.input.gas = sp < want; C.input.brake = sp > want + 4; }; };
    window.put = (x, y, th) => { const v = C.drive; v.x = x; v.z = -y; v.th = th || 0; v.vx = v.vz = 0; v.w = 0; };
    window.onRoad = (x, y, tx, ty) => { let b = null, bd = 1e9; for (const e of window.G.edges) for (let i = 0; i < e.pts.length - 1; i++) { const p = e.pts[i], d = Math.hypot(p[0] - x, p[1] - y); if (d < bd) { bd = d; const q = e.pts[i + 1]; b = Math.hypot(q[0] - tx, q[1] - ty) < Math.hypot(p[0] - tx, p[1] - ty) ? [p, q] : [q, p]; } } return b; };
    window.dead = () => document.getElementById('fade').classList.contains('on');
  });
  const hm = await pg.evaluate(() => window.__city.hmode); if (hm !== 'driving') console.log('start mode', hm);
  let out;
  if (exp === 'lose') {            // A: can you shake them by driving? node audit.js lose <stars> <secs> <kind>
    out = await pg.evaluate(async ([stars, secs, kind]) => { const C = window.__city, K = C.cops, log = [], ap = mkAP(); C.setManual(true); 
      for (let i = 0; i < 5; i++) C.tick(1 / 30, false);
      const [p0, p1] = onRoad(574.6, 384.8, 900, 200); put(p0[0], p0[1], Math.atan2(-(p1[0] - p0[0]), (p1[1] - p0[1]))); C.game.hp = 100; K.clear(); K.crime('test', [0, 1, 4, 8, 13][stars]); const wait0 = +(window.WAIT || 0); for (let f = 0; f < wait0 * 30; f++) { for (const k in C.input) C.input[k] = false; C.tick(1 / 30, false); if (f % 30 === 0) await new Promise(r => setTimeout(r, 0)); }
      const vcap = +(window.VCAP || 24), god = !!window.GOD, wr = () => C.cops.cops.filter(c => c.state === 'WRECKED').length, drops = []; let bustT = -9, lastS = K.W.stars, w1 = wr(); const deg = {}; for (const e of window.G.edges) { deg[e.a] = (deg[e.a] || 0) + 1; deg[e.b] = (deg[e.b] || 0) + 1; } const tour = [[760, 210], [760, 830], [250, 830], [250, 210], [520, 520]].map(p => { let b = null, bd = 1e9; for (const [i, n] of window.G.nodes.entries()) { if (n.dead || (deg[i] || 0) < 3) continue; const d = Math.hypot(n.x - p[0], n.y - p[1]); if (d < bd) { bd = d; b = [n.x, n.y]; } } return b; }); let ti = 0, maxU = 0, maxSp = 0, far = 0, wrecks0 = C.cops.cops.filter(c => c.state === 'WRECKED').length, end = 'still wanted';
      for (let f = 0; f < secs * 30; f++) { const v = C.drive, t = f / 30; if (!v || dead()) { end = 'BUSTED/WASTED at ' + t.toFixed(0) + ' s'; break; }
        if (Math.hypot(tour[ti][0] - v.x, tour[ti][1] + v.z) < 28) ti = (ti + 1) % tour.length; ap(tour[ti][0], tour[ti][1], vcap); C.tick(1 / 30, false);
        const on = K.cops.filter(c => c.on && c.state !== 'WRECKED'), near = Math.min(999, ...on.map(c => Math.hypot(c.x - v.x, c.z - v.z))); maxU = Math.max(maxU, K.W.unseen); maxSp = Math.max(maxSp, Math.hypot(v.vx, v.vz)); far = Math.max(far, near === 999 ? 0 : near);
        if (f % 450 === 0) log.push(`t=${t} stars ${K.W.stars} at ${Math.round(v.x)},${Math.round(-v.z)} ${Math.round(Math.hypot(v.vx, v.vz) * 3.6)} km/h hp ${Math.round(C.game.hp)} cops ${on.length} nearest ${Math.round(near)} m unseen ${K.W.unseen.toFixed(1)} s`);
        if (god) C.game.hp = 100; if (K.W.bust > 2.5) bustT = t; if (K.W.stars < lastS) { drops.push(`${lastS}->${K.W.stars} at ${t.toFixed(0)} s (${t - bustT < 2 ? 'BUSTED' : wr() > w1 ? 'wrecked a cop' : 'out of sight'})`); if (t - bustT < 2) { end = 'BUSTED at ' + t.toFixed(0) + ' s'; break; } } lastS = K.W.stars; w1 = wr(); if (K.W.stars === 0) { end = 'LOST THEM at ' + t.toFixed(0) + ' s'; break; }
        if (f % 30 === 0) await new Promise(r => setTimeout(r, 0)); }
      return { log, end, drops, starsEnd: K.W.stars, longestUnseen: +maxU.toFixed(1), topKmh: Math.round(maxSp * 3.6), hp: Math.round(C.game.hp), copsWrecked: C.cops.cops.filter(c => c.state === 'WRECKED').length - wrecks0 }; }, [+A[0] || 2, +A[1] || 150, A[2] || '']);
  } else if (exp === 'mail') {     // C: can the mail course be driven inside its clock?  node audit.js mail <vcap>
    out = await pg.evaluate(async ([vcap]) => { const C = window.__city, log = [], ap = mkAP(); C.setManual(true);  for (let i = 0; i < 5; i++) C.tick(1 / 30, false);
      const nodes = [[250, 520], [330, 330], [430, 250], [620, 346], [620, 520], [520, 651], [348, 710], [250, 620]]; const [p0, p1] = onRoad(228, 588, 250, 520); put(p0[0], p0[1], Math.atan2(-(p1[0] - p0[0]), (p1[1] - p0[1])));
      let k = 0, maxSp = 0, t = 0; const hp0 = C.game.hp = 100;
      for (let f = 0; f < 400 * 30 && k < nodes.length; f++) { const v = C.drive; t = f / 30; if (!v) { log.push('WASTED at ' + t.toFixed(0) + ' s'); break; } const n = nodes[k]; if (f % 300 === 0) log.push(`[t=${t} hp ${Math.round(C.game.hp)} ${Math.round(Math.hypot(v.vx, v.vz) * 3.6)} km/h]`); ap(n[0], n[1], vcap); if (Math.hypot(n[0] - v.x, n[1] + v.z) < 30) C.input.gas = Math.hypot(v.vx, v.vz) < vcap, C.input.brake = false; C.tick(1 / 30, false); maxSp = Math.max(maxSp, Math.hypot(v.vx, v.vz));
        if (Math.hypot(n[0] - v.x, n[1] + v.z) < 9) { k++; log.push(`stop ${k} at ${t.toFixed(0)} s`); } if (f % 30 === 0) await new Promise(r => setTimeout(r, 0)); }
      return { log: [log.join(', ')], stops: k, time: Math.round(t), clock: 166, topKmh: Math.round(maxSp * 3.6), hpLost: Math.round(hp0 - C.game.hp) }; }, [+A[0] || 60]);
  } else if (exp === 'runner') {   // D: ramming a runner.  node audit.js runner <ice|truck> <kind>
    out = await pg.evaluate(async ([id, kind]) => { const C = window.__city, log = [], ap = mkAP();  C.jobs.start(id, true); await new Promise(r => setTimeout(r, 600)); C.setManual(true); for (let i = 0; i < 5; i++) C.tick(1 / 30, false);
      const J = C.jobs.J, R = J.runner; if (!R) return { log: ['no runner, step ' + JSON.stringify(C.jobs.cur && C.jobs.cur.t)] }; C.game.hp = 100; let hp = R.hp, lastHp = 100, t = 0, startD = Math.hypot(R.x - C.drive.x, R.z - C.drive.z), firstHit = null, end = 'not stopped';
      for (let f = 0; f < 300 * 30; f++) { const v = C.drive; t = f / 30; if (v) window.LP = [Math.round(v.x), Math.round(-v.z), Math.round(Math.hypot(v.vx, v.vz) * 3.6)]; if (f % 150 === 0 && v) log.push(`t=${t} me ${window.LP} truck ${Math.round(R.x)},${Math.round(-R.z)} d ${Math.round(Math.hypot(R.x - v.x, R.z - v.z))} hp ${Math.round(C.game.hp)}`); if (!v || dead()) { end = 'drive lost at ' + t.toFixed(0) + ' s: mode ' + C.hmode + ' fade ' + dead() + ' last ' + window.LP + ' banner ' + (document.getElementById('banner') || {}).innerText; break; } if (!C.jobs.J || C.jobs.J.failed) { end = 'job failed at ' + t.toFixed(0); break; }
        const d = Math.hypot(R.x - v.x, R.z - v.z); ap(R.x, -R.z, 60); if (d < 30) { C.input.gas = true; C.input.brake = false; } C.tick(1 / 30, false);
        if (R.hp !== hp) { if (firstHit == null) firstHit = t; log.push(`t=${t.toFixed(0)} truck ${R.hp}/${R.max}  my car ${Math.round(C.game.hp)}% (-${Math.round(lastHp - C.game.hp)})`); hp = R.hp; lastHp = C.game.hp; }
        if (R.stopped) { end = 'STOPPED at ' + t.toFixed(0) + ' s'; break; } if (f % 30 === 0) await new Promise(r => setTimeout(r, 0)); }
      return { log, end, startDist: Math.round(startD), firstHit, myCar: Math.round(C.game.hp), truck: R.hp + '/' + R.max, step: C.jobs.cur && C.jobs.cur.t, stars: C.cops.W.stars }; }, [A[0] || 'ice', A[1] || '']);
  } else if (exp === 'home') {     // E: a locked-stars run home.  node audit.js home <fromX> <fromY> <heat> <kind>
    out = await pg.evaluate(async ([fx, fy, heat, kind]) => { const C = window.__city, K = C.cops, log = [], ap = mkAP(); C.setManual(true);  for (let i = 0; i < 5; i++) C.tick(1 / 30, false);
      const H = C.world.home.at, [p0, p1] = onRoad(fx, fy, H[0], H[1]); put(p0[0], p0[1], Math.atan2(-(p1[0] - p0[0]), (p1[1] - p0[1]))); C.game.hp = 100; K.clear(); K.crime('job', heat); K.lock(true);
      let end = 'did not arrive', t = 0, minD = 1e9;
      for (let f = 0; f < 150 * 30; f++) { const v = C.drive; t = f / 30; if (!v || dead()) { end = 'BUSTED/WASTED at ' + t.toFixed(0) + ' s'; break; } const d = Math.hypot(H[0] - v.x, H[1] + v.z); minD = Math.min(minD, d); ap(H[0], H[1], 60); C.tick(1 / 30, false);
        if (f % 300 === 0) log.push(`t=${t} at ${Math.round(v.x)},${Math.round(-v.z)} ${Math.round(Math.hypot(v.vx, v.vz) * 3.6)} km/h hp ${Math.round(C.game.hp)} stars ${K.W.stars} cops ${K.cops.filter(c => c.on && c.state !== 'WRECKED').length} home ${Math.round(d)} m`);
        if (d < 6.5) { end = 'HOME at ' + t.toFixed(0) + ' s'; break; } if (f % 30 === 0) await new Promise(r => setTimeout(r, 0)); }
      return { log, end, hp: Math.round(C.game.hp), closest: Math.round(minD) }; }, [+A[0], +A[1], +A[2] || 8, A[3] || '']);
  } else if (exp === 'respawn') {  // F: where do you wake up after busted / wasted?
    out = await pg.evaluate(async () => { const C = window.__city, res = {}; C.cops.crime('x', 4); C.cops.W.bust = 99; await new Promise(r => setTimeout(r, 6000)); res.busted = [Math.round(C.foot.x), Math.round(-C.foot.z), C.hmode]; return res; });
    await pg.waitForTimeout(800); await pg.screenshot({ path: __dirname + '/r64/respawn_busted.png' });
  }
  if (out && out.log) { console.log(out.log.join('\n')); delete out.log; } console.log(exp, A.join(' '), JSON.stringify(out));
  await b.close();
})();
