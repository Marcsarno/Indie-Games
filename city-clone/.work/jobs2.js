// Phase 4 pictures + real checks: the Jobs list, an intro card, the objective strip, really ramming the runner, a fail and retry. node jobs2.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&notitle&nomission', { timeout: 120000 });
  await pg.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.startsWith('gtcc-')) localStorage.removeItem(k); localStorage.setItem('gtcc-jobs-arcade', JSON.stringify(['dave', 'slush', 'repo'])); }); await pg.reload();
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const pump = (n, cond) => pg.evaluate(async ([n, cond]) => { const C = window.__city, f = cond ? new Function('C', 'return ' + cond) : null; let i = 0; for (; i < n && !(f && f(C)); i++) { C.tick(1 / 30, false); if (i % 3 === 0) await new Promise(r => setTimeout(r, 1)); } C.tick(1 / 30, true); return i; }, [n, cond]);
  const shot = n => pg.screenshot({ path: __dirname + '/r63/' + n + '.png' });
  await pg.evaluate(() => window.__city.setManual(true)); await pump(30); await shot('u1_button');
  await pg.evaluate(() => window.__city.jobs.openList()); await shot('u2_list');
  await pg.locator('#jobs .jr', { hasText: 'Ice Cold' }).locator('button').click().catch(() => {}); 
  await pg.locator('#jobs .jr', { hasText: 'Special Delivery' }).locator('button').click(); await shot('u3_intro'); await pg.locator('#jobcard button', { hasText: 'Start' }).click(); await pump(40); await shot('u4_objective');
  console.log('mail truck spot', JSON.stringify(await pg.evaluate(() => { const C = window.__city, v = C.vehs.job_mail; return [v.x, v.z, C.jobs.target()]; })));
  // fail by timer, then retry
  await pg.evaluate(() => { const C = window.__city, J = C.jobs.J; C.jobs.skip(); }); await pump(10); await pg.evaluate(() => { window.__city.jobs.J.T = .3; }); await pump(30); await shot('u5_failed');
  console.log('fail card:', await pg.evaluate(() => document.getElementById('jobcard').innerText.replace(/\n+/g, ' | ')));
  await pg.locator('#jobcard button', { hasText: 'Quit' }).click(); await pump(10);
  // the runner for real: start Ice Cold quietly, drive into the truck from behind
  await pg.evaluate(() => { const C = window.__city; C.jobs.done.push('mail', 'pharm'); C.jobs.start('ice', true); }); await pump(60);
  const r = await pg.evaluate(async () => { const C = window.__city, R = C.jobs.J.runner, v = C.drive, log = []; let hp0 = R.hp;
    for (let k = 0; k < 14 && R.hp > 0; k++) { const fx = -Math.sin(R.th), fz = -Math.cos(R.th); v.x = R.x - fx * 9; v.z = R.z - fz * 9; v.th = R.th; v.vx = fx * 24; v.vz = fz * 24; C.game.hp = 100;
      for (let i = 0; i < 45; i++) { C.input.gas = true; C.tick(1 / 30, false); if (i % 3 === 0) await new Promise(r => setTimeout(r, 1)); } log.push([k, R.hp, +R.sp.toFixed(1), Math.round(Math.hypot(v.x - R.x, v.z - R.z))]); }
    C.input.gas = false; C.tick(1 / 30, true); return { hp0, log, stopped: R.stopped, pos: [Math.round(R.x), Math.round(R.z)] }; });
  console.log('ram test', JSON.stringify(r)); await shot('u6_runner'); await pump(60); console.log('after:', await pg.evaluate(() => document.getElementById('jobcard').hidden ? 'no card' : document.getElementById('jobcard').innerText.replace(/\n+/g, ' | ')));
  await shot('u7_passed');
  await b.close();
})();
