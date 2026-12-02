// Round 68: picture of job 8's "boxed in" staging at the McDonald's (two patrol cars on Marc, hands up). node box68.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle&nomission', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const r = await pg.evaluate(async () => { const C = window.__city; C.setManual(true); const tick = async n => { for (let i = 0; i < n; i++) { C.tick(1 / 30, false); if (i % 3 === 0) await new Promise(r => setTimeout(r, 1)); } };
    await tick(10); C.drive.vx = C.drive.vz = 0; C.interact(); for (let i = 0; i < 300 && C.hmode !== 'foot'; i++) await tick(1);
    const s = C.rob.shops.find(q => q.id === 'mcd'); C.foot.x = s.out[0]; C.foot.z = -s.out[1]; await tick(5); C.jobs.start('getaway', true); await tick(3); C.game.loot = 480;
    C.jobs.skip(); C.jobs.skip(); C.jobs.skip(); await tick(20); C.CHARS[0].person && C.jobs; const P = C.CHARS[0].person; C.rig.tx = s.out[0]; C.rig.tz = -s.out[1] + 3; await tick(8); C.tick(1 / 30, true);
    return { step: C.jobs.cur && C.jobs.cur.t, stars: C.cops.W.stars, cops: Object.keys(C.vehs).filter(n => n.startsWith('job_cop')), loot: C.game.loot }; });
  console.log(JSON.stringify(r)); await pg.screenshot({ path: __dirname + '/r68/boxed.png' }); await b.close();
})();
