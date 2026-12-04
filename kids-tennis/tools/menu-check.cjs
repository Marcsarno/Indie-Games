// First visit: the controls menu, every control in it, pause and quit in a match, and
// that the choices are still there after a reload.  node tools/menu-check.cjs <outDir>
const { open } = require('./drv.cjs');
(async () => {
  const out = process.argv[2]; require('fs').mkdirSync(out, { recursive: true });
  const d = await open('debug=1&seed=5', { dsf: +(process.env.DSF || 1) });
  await d.shot(`${out}/01_title.png`);
  await d.tap(d.W / 2, d.H / 2); await d.wait(400);
  let s = await d.st(); console.log('first tap: menu', s.menu, 'state', s.state, 'move', s.move);
  await d.shot(`${out}/02_first_menu.png`);
  await d.opt('move_tap'); await d.shot(`${out}/03_tap.png`);
  await d.opt('move_stick'); await d.opt('side_r'); await d.shot(`${out}/04_stick_right.png`);
  await d.opt('sound_off'); await d.opt('reset'); await d.shot(`${out}/05_reset_armed.png`);
  await d.opt('sound_on');
  await d.opt('done'); await d.wait(1200);
  s = await d.st(); console.log('after done: menu', s.menu, 'state', s.state, 'move', s.move, 'p2', s.p2, 'level', s.level);
  await d.shot(`${out}/06_match_stick.png`);
  const view = s.view; await d.tapC([view[0] - 66, 74]); await d.wait(400);
  s = await d.st(); console.log('pause: menu', s.menu, 'paused', s.paused, 'state', s.state);
  const t1 = s.state_t; await d.wait(700); s = await d.st(); console.log('state_t frozen:', t1 === s.state_t);
  await d.shot(`${out}/07_pause_menu.png`);
  await d.opt('move_tap'); await d.opt('done'); await d.wait(300);
  s = await d.st(); console.log('resumed: paused', s.paused, 'move', s.move);
  await d.tapC([view[0] - 66, 74]); await d.wait(300); await d.opt('quit'); await d.wait(600);
  s = await d.st(); console.log('quit: state', s.state, 'paused', s.paused);
  await d.shot(`${out}/08_title_after.png`);
  const saved = await d.page.evaluate(() => localStorage.getItem('kids-tennis-v1'));
  console.log('saved:', saved);
  // reload: the settings come back and the first-run menu does not
  await d.page.reload(); await d.page.waitForFunction(() => window.TENNIS, null, { timeout: 120000 }); await d.wait(1500);
  await d.tap(d.W / 2, d.H / 2); await d.wait(900);
  s = await d.st(); console.log('after reload + tap: menu', s.menu, 'state', s.state, 'move', s.move);
  console.log('errors:', d.errors.length ? d.errors.slice(0, 5) : 'none');
  await d.browser.close();
})();
