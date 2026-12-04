// Two fingers at once (real touch events): one holds the joystick, the other tosses and
// swipes.  node tools/two-finger.cjs
const { open } = require('./drv.cjs');
(async () => {
  const d = await open('debug=1&seed=5&move=stick', { touch: true });
  const { page, W, H } = d;
  const cdp = await page.context().newCDPSession(page);
  const T = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(p => ({ x: p[0], y: p[1], id: p[2] })) });
  await T('touchStart', [[W / 2, H / 2, 9]]); await T('touchEnd', []); await d.wait(900);
  let s = await d.st(); console.log('started:', s.state, 'server', s.server);
  const k = W / s.view[0]; const c = [s.stick_px[0] * k, s.stick_px[1] * k];
  // finger 0 takes the stick and pushes right; finger 1 tosses and serves
  await T('touchStart', [[c[0], c[1], 0]]); await T('touchMove', [[c[0] + 40, c[1], 0]]); await d.wait(200);
  s = await d.st(); console.log('stick held in SERVE: state', s.state, '(must still be SERVE: the stick touch is not a toss)');
  await T('touchStart', [[c[0] + 40, c[1], 0], [W * 0.6, H * 0.55, 1]]); await T('touchEnd', [[W * 0.6, H * 0.55, 1]]); await d.wait(350);
  s = await d.st(); console.log('second finger tapped: state', s.state);
  await T('touchStart', [[c[0] + 40, c[1], 0], [W * 0.6, H * 0.6, 1]]); s = await d.st(); console.log('  2nd down: swipe_id', s.swipe_id, 'toss_t', s.toss_t.toFixed(2), s.state);
  for (let i = 1; i <= 4; i++) await T('touchMove', [[c[0] + 40, c[1], 0], [W * 0.6, H * 0.6 - 30 * i, 1]]);
  await T('touchEnd', [[W * 0.6, H * 0.6 - 120, 1]]); await d.wait(60); s = await d.st(); console.log('  2nd up: swipe_id', s.swipe_id, 'pending', s.pending, 'toss_t', s.toss_t.toFixed(2), s.state); await d.wait(500);
  s = await d.st(); console.log('second finger swiped: state', s.state, 'last_hitter', s.last_hitter, 'rally', s.rally);
  const x0 = s.me_px[0]; await d.wait(700); s = await d.st();
  console.log('stick still held during the rally: player moved right by', Math.round(s.me_px[0] - x0), 'px');
  await T('touchEnd', [[c[0] + 40, c[1], 0]]); await d.wait(200); const x1 = (await d.st()).me_px[0]; await d.wait(400);
  console.log('stick released: player moved', Math.round((await d.st()).me_px[0] - x1), 'px more');
  console.log('errors:', d.errors.length ? d.errors : 'none');
  await d.browser.close();
})();
