// Checks that the timing meter tells the truth (her request: "make sure the prompt
// matches when you should do it"). Swipes with real touch events, as a phone sends them,
// at chosen points on the meter, and for each swipe compares:
//   shown: the meter's word on screen in the frame the finger began to move ("run"
//          while it says RUN!, "gone" once the ball has gone by and the bar with it),
//   said:  what the meter said about the swipe afterwards,
//   hit:   the hit the game made (perfect / good / an OK hit / none).
// The test's own input lag is measured and aimed ahead of. Run with the server up:
//   node tools/timing-check.cjs [query] [swipes] [shotDir]
// Exits 1 if any swipe disagrees.
const { chromium } = require('playwright');
const query = process.argv[2] || 'debug=1&seed=5&practice=1&speed=0.3';
const want = +(process.argv[3] || 24);
const shotDir = process.argv[4] || '';
const speed = +((query.match(/speed=([\d.]+)/) || [0, 1])[1]);
(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto('http://localhost:8060/?' + query);
  await page.waitForFunction(() => window.TENNIS, null, { timeout: 120000 }); await page.waitForTimeout(1500);
  const cdp = await ctx.newCDPSession(page);
  const st = () => page.evaluate(() => window.TENNIS);
  const send = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  // A quick swipe: the finger starts moving at once. `side` 1 is a forehand (up and to
  // the right, 60 degrees from up), -1 a backhand, 0 straight up (a slam, or the serve).
  const swipe = async (side = 0) => {
    const dx = side * 52, dy = side ? -30 : -60;
    await send('touchStart', 195, 650); await send('touchMove', 195 + dx, 650 + dy);
    await send('touchMove', 195 + 2 * dx, 650 + 2 * dy); await send('touchEnd');
  };
  const tap = async () => { await send('touchStart', 195, 600); await send('touchEnd'); };
  await tap(); await page.waitForTimeout(800);
  // Where on the meter to aim (seconds from the ideal moment), from the zone sizes.
  const targets = [
    ['perfect', m => 0], ['good, early', m => -(m.p + m.g) / 2], ['ok, early', m => -(m.g + m.e) / 2],
    ['too early', m => -m.e - 0.2], ['good, late', m => (m.p + m.g) / 2], ['ok, late', m => (m.g + m.l) / 2],
    ['edge, early', m => -m.e + 0.03], ['edge, perfect', m => -m.p + 0.01], ['too late', m => m.l + 0.1],
    ['wrong way', m => 0, true],
  ];
  const Q = ['ok', 'good', 'perfect'];
  // What each meter word promises.
  const promise = { perfect: 'perfect', good: 'good', early: 'ok', late: 'ok', 'too early': 'none', 'too late': 'none', 'run first': 'none',
    'wrong way': 'ok' };
  const rows = []; let k = 0, lag = 0.07, lags = [], lastN = 0, busy = false; const t0 = Date.now();
  while (rows.length < want && Date.now() - t0 < 900000) {
    const s = await st();
    if (s.state === 'INTRO') await tap();
    if (s.state === 'SERVE' && s.server === 0 && s.state_t > 0.5) await tap();
    const m = s.meter;
    if (m && m.dt !== undefined && !m.swung) {
      const [name, f, flip] = targets[k % targets.length];
      const aim = m.serve ? 0 : f(m);
      if (m.dt >= aim - lag && m.dt < aim - lag + 0.05) {
        const sent = m.dt, shot0 = JSON.stringify(s.shot);
        // The way the meter's arrow points (either way when it shows both).
        const side = m.serve ? 0 : (m.side || 1) * (flip && !m.either ? -1 : 1);
        await swipe(side);
        // Wait for the result, then for the hit (an early swing waits for the ball).
        let r = null, after = null; const w0 = Date.now();
        while (Date.now() - w0 < 2500 / Math.max(speed, 0.2)) {
          after = await st();
          if (after.meter_res && after.meter_res.n > lastN) r = after.meter_res;
          if (r && (!after.pending || after.state !== 'RALLY') && (JSON.stringify(after.shot) !== shot0 || r.label.startsWith('too') || r.label === 'run first' || r.serve)) break;
          await page.waitForTimeout(30);
        }
        if (!r) { console.log('no result for a swipe at', sent); k++; continue; }
        lastN = r.n;
        const changed = JSON.stringify(after.shot) !== shot0;
        const hit = r.serve ? 'serve' : changed ? Q[after.shot.q] : 'none';
        lags.push(r.dt - sent); if (lags.length > 6) lags.shift();
        lag = lags.reduce((a, x) => a + x, 0) / lags.length;
        // A swipe begun just before the window that ends inside it counts as an early hit.
        const lenient = r.shown === 'too early' && r.label === 'early';
        // RUN! went off in the moment between when the swipe counts from (the phone's
        // input lag, Game.input_lag, before the game heard it) and when the game heard it,
        // and she was in reach by then: it counts, as it should for a child.
        const runLenient = r.shown === 'run' && ['early', 'good', 'perfect', 'late'].includes(r.label);
        // A swipe the wrong way on purpose (inside the window) must say WRONG WAY!, whatever the timing.
        const flipped = flip && !m.either && !m.serve;
        const shownOk = flipped ? (r.label === 'wrong way' && ['early', 'good', 'perfect', 'late', 'run'].includes(r.shown)) || r.shown === r.label
          : r.shown === r.label || lenient || runLenient || (r.shown === 'run' && r.label === 'run first') ||
          (r.shown === 'gone' && r.label === 'too late');
        const hitOk = r.serve || promise[r.label] === hit;
        rows.push({ name: m.serve ? 'serve' : name, shown: r.shown, said: r.label, hit, shownOk, hitOk });
        console.log((m.serve ? 'serve' : name).padEnd(14), 'aim', aim.toFixed(3).padStart(7), 'counted', r.dt.toFixed(3).padStart(7),
          '| shown', String(r.shown).padEnd(9), '| said', String(r.label).padEnd(9), '| hit', hit.padEnd(7),
          shownOk && hitOk ? 'OK' : 'MISMATCH', lenient ? '(begun just before the window: counted as early)' :
          runLenient ? '(RUN! ended as the swipe began: counted)' : '');
        if (shotDir && rows.length <= 8) await page.screenshot({ path: `${shotDir}/meter_${rows.length}.png` });
        if (!m.serve) k++;
      }
    }
    await page.waitForTimeout(5);
  }
  const bad = rows.filter(r => !r.shownOk || !r.hitOk);
  const seen = new Set(rows.map(r => r.said));
  console.log(`\n${rows.length} swipes, ${rows.length - bad.length} agree, ${bad.length} disagree. Words seen: ${[...seen].join(', ')}`);
  console.log('test input lag (sim s):', lag.toFixed(3), 'errors', errs);
  await b.close();
  process.exit(bad.length ? 1 : 0);
})();
