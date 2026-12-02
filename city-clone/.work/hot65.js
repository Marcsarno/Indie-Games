// Round 65: walk up to a scenery car in a car park (it becomes a real car), get in, hot-wire it with two "thumbs", drive off. Also: Get out cancels, slow = alarm. node hot65.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true }); const pg = await ctx.newPage(); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade', { timeout: 120000 });
  await pg.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.startsWith('gtcc-')) localStorage.removeItem(k); localStorage.setItem('gtcc-jobs-arcade', JSON.stringify(['dave'])); }); await pg.reload();
  await pg.waitForFunction(() => window.__city && !document.getElementById('title').hidden, null, { timeout: 240000 });
  await pg.click('#t-play'); await pg.waitForTimeout(2500);
  console.log('scenery cars found:', await pg.evaluate(() => { const C = window.__city; return [C.LOTCARS.length, C.LOTCARS.filter(L => L.col).length + ' with a collider', C.LOTCARS.filter(L => L.m).length + ' in merged meshes']; }));
  await pg.evaluate(() => { window.__city.interact(); }); await pg.waitForFunction(() => window.__city.hmode === 'foot', null, { timeout: 20000 });
  // walk to a scenery car near the McDonald's
  const L = await pg.evaluate(() => { const C = window.__city; let b = null, bd = 1e9; for (const L of C.LOTCARS) { const d = Math.hypot(L.x - 380, L.z + 290); if (d < bd) { bd = d; b = L; } } C.foot.x = b.x + Math.cos(b.th) * 9; C.foot.z = b.z - Math.sin(b.th) * 9; return { i: b.i, x: b.x, z: b.z, th: b.th, kind: b.kind, color: b.color }; });
  await pg.waitForTimeout(1500); await pg.screenshot({ path: __dirname + '/r65/h1_lot.png' });
  console.log('target', JSON.stringify(L), 'live real cars', await pg.evaluate(() => [...window.__city.LOT.live.values()].map(v => v.name + ':' + v.car.kind).join(' ')));
  await pg.evaluate(L => { const C = window.__city; C.foot.x = L.x + Math.cos(L.th) * 2.2; C.foot.z = L.z - Math.sin(L.th) * 2.2; }, L); await pg.waitForTimeout(700);
  console.log('door', await pg.evaluate(() => { const d = window.__city.nearestDoor(); return d && d.name + '/' + d.tag; }));
  await pg.evaluate(() => { window.__city.interact(); }); await pg.waitForSelector('#hotwire:not([hidden])', { timeout: 20000 }); await pg.waitForTimeout(400); await pg.screenshot({ path: __dirname + '/r65/h2_hotwire.png' });
  // cancel once
  await pg.click('#hotwire .hw-x'); await pg.waitForFunction(() => window.__city.hmode === 'foot', null, { timeout: 20000 }); console.log('after Get out:', await pg.evaluate(() => window.__city.hmode));
  await pg.waitForTimeout(500); await pg.evaluate(() => { window.__city.interact(); }); await pg.waitForSelector('#hotwire:not([hidden])', { timeout: 20000 });
  // two thumbs: drag each to its target
  const tg = await pg.evaluate(() => window.__city.hotwire.S.map(q => ({ a: q.a, tgt: q.tgt }))), sens = await pg.evaluate(() => window.__city.hotwire.HOT.sens);
  const cdp = await ctx.newCDPSession(pg), y0 = 195, pts = [{ x: 120, id: 1 }, { x: 720, id: 2 }];
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: pts.map(p => ({ x: p.x, y: y0, id: p.id })) });
  for (let s = 1; s <= 10; s++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: pts.map((p, k) => ({ x: p.x, y: y0 + (tg[k].tgt - tg[k].a) / sens * s / 10, id: p.id })) }); await pg.waitForTimeout(40); }
  await pg.waitForTimeout(350); await pg.screenshot({ path: __dirname + '/r65/h3_filling.png' });
  await pg.waitForFunction(() => window.__city.hmode === 'driving', null, { timeout: 20000 }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  console.log('started:', JSON.stringify(await pg.evaluate(() => { const C = window.__city; return { hmode: C.hmode, car: C.drive.name, kind: C.drive.car.kind, hot: C.drive.hot, stars: C.cops.W.stars }; })));
  await pg.waitForTimeout(1500); await pg.screenshot({ path: __dirname + '/r65/h4_drive.png' });
  // slow hot-wire on another car = alarm
  await pg.evaluate(() => { window.__city.interact(); }); await pg.waitForFunction(() => window.__city.hmode === 'foot', null, { timeout: 20000 });
  const n2 = await pg.evaluate(() => { const C = window.__city, me = C.drive; const v = [...C.LOT.live.values()].find(v => !v.hot); if (!v) return null; C.foot.x = v.x + Math.cos(v.th) * 2.2; C.foot.z = v.z - Math.sin(v.th) * 2.2; return v.name; });
  if (n2) { await pg.waitForTimeout(700); await pg.evaluate(() => { window.__city.interact(); }); await pg.waitForSelector('#hotwire:not([hidden])', { timeout: 20000 }); await pg.evaluate(() => window.__city.hotwire.step(7.5)); await pg.waitForTimeout(600);
    console.log('slow on', n2, JSON.stringify(await pg.evaluate(() => ({ title: document.querySelector('#hotwire .hw-t').firstChild.textContent, stars: window.__city.cops.W.stars })))); await pg.screenshot({ path: __dirname + '/r65/h5_alarm.png' }); }
  // walk away: untouched real cars go back to scenery
  await pg.evaluate(() => { const C = window.__city; C.hotwire.cancel(); }); await pg.waitForFunction(() => window.__city.hmode === 'foot', null, { timeout: 20000 });
  const before = await pg.evaluate(() => window.__city.LOT.live.size); await pg.evaluate(() => { const C = window.__city; C.foot.x += 80; }); await pg.waitForTimeout(1500);
  console.log('real lot cars near:', before, '-> after walking 80 m away:', await pg.evaluate(() => window.__city.LOT.live.size), 'taken for good:', await pg.evaluate(() => window.__city.LOTCARS.filter(L => L.gone).length));
  await b.close();
})();
