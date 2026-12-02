// Round 72: the Tesla's autodrive on real mission legs, with police on it. node auto72.js <case>   cases: slush (go to the 7-Eleven), home (3 locked stars home from the CVS), dave (Publix stall then Dave's house in the chase)
const { chromium } = require('playwright');
(async () => {
  const kase = process.argv[2] || 'slush';
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 393, height: 720 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle&nomission', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const out = await pg.evaluate(async kase => { const C = window.__city, A = window.__auto, log = []; C.setManual(true); const tick = async n => { for (let i = 0; i < n; i++) { C.tick(1 / 30, false); if (i % 15 === 0) await new Promise(r => setTimeout(r, 0)); } };
    await tick(10); C.swapRide('tesla'); await tick(20); const v = C.drive; C.game.hp = 100;
    if (kase === 'slush') { C.jobs.start('slush', true); await tick(5); }
    if (kase === 'home') { C.jobs.start('pharm', true); await tick(5); for (let k = 0; k < 4; k++) C.jobs.skip(); await tick(5); const s = C.rob.shops.find(q => q.id === 'cvs'); v.x = s.out[0] - 14; v.z = -s.out[1] + 10; v.vx = v.vz = 0; await tick(5); }
    if (kase === 'flee') { C.cops.crime('job', 8); await tick(30 * 6); }
    const step0 = C.jobs.cur && (C.jobs.cur.t + ' / ' + C.jobs.cur.txt), tg = C.jobs.target(); A.on(); let t = 0, minHp = 100, maxSp = 0, near = 1e9, hits0 = v.hits || 0, end = 'timeout';
    for (let f = 0; f < 30 * 240; f++) { C.tick(1 / 30, false); t = f / 30; const sp = Math.hypot(v.vx, v.vz); maxSp = Math.max(maxSp, sp); minHp = Math.min(minHp, C.game.hp); for (const c of C.cops.cops) if (c.on && c.state !== 'WRECKED') near = Math.min(near, Math.hypot(c.x - v.x, c.z - v.z));
      if (f % 300 === 0) log.push(`t=${t} at ${Math.round(v.x)},${Math.round(-v.z)} ${Math.round(sp * 3.6)} km/h hp ${Math.round(C.game.hp)} stars ${C.cops.W.stars} cops ${C.cops.cops.filter(c => c.on).length} auto ${A.AUTO.on} step ${C.jobs.cur ? C.jobs.cur.t : '-'}`);
      if (!C.drive || document.getElementById('fade').classList.contains('on')) { end = 'BUSTED/WASTED'; break; } if (!A.AUTO.on) { end = 'autodrive ended'; break; } if (kase !== 'flee' && (!C.jobs.J || C.jobs.J.failed)) { end = 'job ended'; break; }
      if (f % 30 === 0) await new Promise(r => setTimeout(r, 0)); }
    return { log, step0, target: tg && tg.map(Math.round), end, secs: Math.round(t), stepNow: C.jobs.cur ? C.jobs.cur.t + ' / ' + C.jobs.cur.txt : (C.jobs.J ? 'none' : 'no job'), hp: Math.round(minHp), topKmh: Math.round(maxSp * 3.6), crashes: (v.hits || 0) - hits0, hardestKmh: Math.round((v.hardest || 0) * 3.6), nearestCop: near > 1e8 ? null : +near.toFixed(1), stars: C.cops.W.stars, distToTarget: tg ? Math.round(Math.hypot(tg[0] - v.x, -tg[1] - v.z)) : null }; }, kase);
  console.log(out.log.join('\n')); delete out.log; console.log(kase, JSON.stringify(out));
  await pg.evaluate(() => window.__city.tick(1 / 30, true)); await pg.screenshot({ path: __dirname + '/r72/auto_' + kase + '.png' }); await b.close();
})();
