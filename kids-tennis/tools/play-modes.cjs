// Plays ladder matches in the move mode named in the query (move=auto|tap|stick).
//   node tools/play-modes.cjs <outDir> "debug=1&seed=3&move=tap" [matches]
// Tap mode taps the standing spot (TAPLAND=1: the landing ring instead); stick mode
// drags the joystick towards it. Env: SECS (time limit), URL.
const { open } = require('./drv.cjs');
const fs = require('fs');
(async () => {
  const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
  const query = process.argv[3]; const want = +(process.argv[4] || 1);
  const d = await open(query);
  const { page, W, H } = d;
  let s = await d.st(); const mode = s.move;
  await d.shot(`${out}/00_title.png`);
  await d.tap(W / 2, H / 2); await d.wait(700);
  let last = '', hits = 0, done = 0, n = 1, lastTap = 0, held = false, shots = 0;
  const log = [];
  const t0 = Date.now();
  const stickTo = async (s) => {   // drag the stick towards the standing spot
    const k = W / s.view[0];
    const c = [s.stick_px[0] * k, s.stick_px[1] * k];
    const dx = s.stand_px[0] - s.me_px[0], dy = s.stand_px[1] - s.me_px[1];
    const len = Math.hypot(dx, dy) || 1;
    if (!held) { await page.mouse.move(c[0], c[1]); await page.mouse.down(); held = true; }
    const r = len < 25 ? 0 : 40;
    await page.mouse.move(c[0] + dx / len * r, c[1] + dy / len * r);
  };
  while (Date.now() - t0 < +(process.env.SECS || 240) * 1000) {
    s = await d.st();
    if (s.state !== last) {
      last = s.state;
      if (s.state === 'POINT_END') { log.push(s.last_point); if (held) { await page.mouse.up(); held = false; } }
      if (s.state === 'MATCH_END') {
        await d.wait(1500); s = await d.st();
        console.log(`match ${done + 1}: ${s.p1} vs ${s.p2} level ${s.level.toFixed(2)} points ${s.points} -> rung ${s.rung} stars ${s.stars}`);
        await d.shot(`${out}/${String(n++).padStart(2, '0')}_end.png`);
        if (++done >= want) break;
        await d.tap(W / 2, H * 0.6); await d.wait(900);
        await d.shot(`${out}/${String(n++).padStart(2, '0')}_next.png`);
        continue;
      }
    }
    if (s.state === 'SERVE' && s.server === 0 && s.state_t > 0.45) { await d.tap(W / 2, H * 0.6); await d.wait(120); await d.swipe(0, -120, W / 2, H * 0.6); }
    else if (s.state === 'RALLY') {
      if (s.coming && mode === 'tap' && !s.in_reach && Date.now() - lastTap > 500) {
        lastTap = Date.now();
        const target = process.env.TAPLAND && s.land_px.length ? s.land_px : s.stand_px;
        await d.tapC(target);
        if (shots < 2) { await d.wait(120); await d.shot(`${out}/${String(n++).padStart(2, '0')}_tapmove.png`); shots++; }
      } else if (s.coming && mode === 'stick' && !s.pending) {
        if (!s.in_reach || !s.can_hit) { await stickTo(s); if (shots < 2 && held) { shots++; await d.shot(`${out}/${String(n++).padStart(2, '0')}_stick.png`); } }
      }
      if (s.can_hit && !s.pending && (mode === 'auto' || s.in_reach)) {
        if (held) { await page.mouse.up(); held = false; }
        await d.swipe([-60, 0, 60, -30, 30][hits++ % 5], -130, W / 2, H * 0.6);
      }
    }
    await d.wait(20);
  }
  console.log(log.slice(-12).join('\n'));
  console.log('errors:', d.errors.length ? d.errors.slice(0, 5) : 'none');
  await d.browser.close();
})();
