// Wins `wins` matches, then loses on purpose; prints who was played at what level.
//   node tools/ladder-check.cjs <outDir> "debug=1&seed=21&points=2" [wins]
const { open } = require('./drv.cjs');
const fs = require('fs');
(async () => {
  const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
  const wins = +(process.argv[4] || 2);
  const d = await open(process.argv[3]); const { W, H } = d;
  await d.tap(W / 2, H / 2); await d.wait(700);
  if ((await d.st()).menu) { console.log('first-run menu shown'); await d.opt('done'); await d.wait(700); }
  let last = '', hits = 0, done = 0; const t0 = Date.now();
  while (Date.now() - t0 < 100000) {
    const s = await d.st(); const lose = done >= wins;
    if (s.state !== last) {
      last = s.state;
      if (s.state === 'SERVE' && s.state_t < 0.3 && s.points[0] + s.points[1] === 0) console.log(`  start: vs ${s.p2}, level ${s.level.toFixed(2)}, rung ${s.rung}`);
      if (s.state === 'MATCH_END') {
        await d.wait(1600); const e = await d.st();
        console.log(`match ${done + 1}: ${e.p1} vs ${e.p2} at level ${e.level.toFixed(2)}: ${e.points.join('-')} -> rung ${e.rung}, stars ${e.stars}`);
        await d.shot(`${out}/end${done}.png`);
        if (++done > wins + 1) break;
        if (done === wins + 1) { await d.tapC([e.view[0] / 2, e.view[1] * 0.83]); await d.wait(900); await d.shot(`${out}/title_after.png`); const t = await d.st(); console.log('MENU button ->', t.state); await d.tap(W / 2, H / 2); await d.wait(700); }
        else { await d.tap(W / 2, H * 0.6); await d.wait(1100); await d.shot(`${out}/start${done}.png`); }
        continue;
      }
    }
    if (s.state === 'SERVE' && s.server === 0 && s.state_t > 0.45) { await d.tap(W / 2, H * 0.6); await d.wait(380); await d.swipe(0, -120, W / 2, H * 0.6); }
    else if (s.state === 'RALLY' && s.can_hit && !s.pending && !lose) await d.swipe([-60, 0, 60, -30, 30][hits++ % 5], -130, W / 2, H * 0.6);
    await d.wait(20);
  }
  console.log('saved:', await d.page.evaluate(() => localStorage.getItem('kids-tennis-v1')));
  console.log('errors:', d.errors.length ? d.errors.slice(0, 5) : 'none');
  await d.browser.close();
})();
