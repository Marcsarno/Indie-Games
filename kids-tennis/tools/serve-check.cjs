// Plays serves and logs how points end, to check service boxes and faults.
// Usage: node tools/serve-check.cjs [query] [seconds] [shotDir]
const drv = require('./drv.cjs');
(async () => {
  const q = process.argv[2] || 'debug=1&move=auto&seed=3&assist=0.3';
  const secs = +(process.argv[3] || 90);
  const shots = process.argv[4];
  const d = await drv.open(q);
  await d.tap(d.W / 2, d.H / 2);          // start the match from the title
  let last = '', n = 0;
  const t0 = Date.now();
  while (Date.now() - t0 < secs * 1000) {
    const s = await d.st();
    if (s.last_point && s.last_point !== last) { last = s.last_point; console.log(s.points, last); if (shots && /FAULT/.test(last)) { await d.wait(60); await d.shot(`${shots}/fault${n++}.png`); } }
    if (s.state === 'SERVE' && s.server === 0 && s.state_t > 0.45) {
      await d.tap(d.W / 2, d.H * 0.6); await d.wait(120);
      if (shots && n < 2) await d.shot(`${shots}/serve${n++}.png`);
      await d.swipe((Math.random() - 0.5) * 140, -120, d.W / 2, d.H * 0.6);
    } else if (s.state === 'RALLY' && s.coming && !s.pending) await d.swipe((Math.random() - 0.5) * 120, -150);
    await d.wait(60);
  }
  console.log('errors', d.errors.slice(0, 5));
  await d.browser.close();
})();
