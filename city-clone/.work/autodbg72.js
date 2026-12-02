// Round 72 debug: the Tesla's autodrive near the 7-Eleven; dumps colliders, the route, the searched path and the car's track to r72/autodbg.json
const { chromium } = require('playwright'), fs = require('fs');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 393, height: 720 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle&nomission', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const sx = +(process.argv[2] || 574), sy = +(process.argv[3] || 350), secs = +(process.argv[4] || 60);
  const out = await pg.evaluate(async ([sx, sy, secs]) => { const C = window.__city, A = window.__auto; C.setManual(true); const tick = async n => { for (let i = 0; i < n; i++) { C.tick(1 / 30, false); if (i % 15 === 0) await new Promise(r => setTimeout(r, 0)); } };
    await tick(10); C.swapRide('tesla'); await tick(20); const v = C.drive; C.jobs.start('slush', true); await tick(5); const tg = C.jobs.target(); v.x = sx; v.z = -sy; v.vx = v.vz = 0; await tick(5); A.AUTO.debug = true; A.on();
    const track = [], log = [];
    for (let f = 0; f < 30 * secs; f++) { C.tick(1 / 30, false); if (f % 6 === 0) track.push([+v.x.toFixed(1), +v.z.toFixed(1)]); if (f % 30 === 0) log.push(`t=${f / 30} ${v.x.toFixed(0)},${(-v.z).toFixed(0)} th ${v.th.toFixed(2)} sp ${Math.hypot(v.vx, v.vz).toFixed(1)} ` + JSON.stringify(A.AUTO.dbg)); if (!A.AUTO.on) { log.push('ended'); break; } if (f % 30 === 0) await new Promise(r => setTimeout(r, 0)); }
    const cols = []; for (const B of A.nearCols(tg[0], -tg[1], 70)) if (B.poly && B.poly.length) cols.push({ p: B.poly.map(q => [+q[0].toFixed(1), +q[1].toFixed(1)]), ai: !!B.ai, soft: !!B.soft, tree: !!B.tree, big: !!B.big });
    return { tg, track, log, cols, route: A.AUTO.route, local: A.AUTO.local, hasNear: true };
  }, [sx, sy, secs]);
  console.log(out.log.join('\n')); console.log('cols', out.cols.length, 'hasNear', out.hasNear, 'tg', out.tg); fs.writeFileSync(__dirname + '/r72/autodbg.json', JSON.stringify(out)); await b.close();
})();
