// One camera-true picture of each of the ten jobs. node shots10.js [ids]
const { chromium } = require('playwright'); const fs = require('fs');
const MTN = JSON.parse(fs.readFileSync(__dirname + '/../plan/v10/layout.json')).mountain.road;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const want = process.argv.slice(2), all = ['dave', 'slush', 'repo', 'mail', 'pharm', 'ice', 'fleet', 'getaway', 'decoy', 'truck'], ids = want.length ? want : all;
  const open = async (q) => { const pg = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 }); pg.on('pageerror', e => console.log('  ERR', e.message)); await pg.goto('http://localhost:8102/?world=arcade&fresh' + q, { timeout: 120000 }); return pg; };
  for (const id of ids) {
    if (id === 'dave') {
      const pg = await open(''); await pg.waitForFunction(() => window.__city && !document.getElementById('title').hidden, null, { timeout: 240000 }); await pg.click('#t-play');
      await pg.waitForSelector('#phone .pick:not([hidden]) button', { timeout: 120000 }); await pg.waitForTimeout(1200); await pg.click('#phone .pick button:nth-child(1)');
      await pg.waitForFunction(() => window.__city.missions.stage === 'toPublix', null, { timeout: 90000 });
      await pg.evaluate(() => { const C = window.__city, v = C.drive, d = window.__DAVE; v.x = d.stall[0] - 14; v.z = d.stall[1]; v.th = -Math.PI / 2; v.vx = 6; v.vz = 0; C.input.gas = true; });
      await pg.waitForFunction(() => window.__city.missions.stage !== 'toPublix' && window.__city.missions.S.park, null, { timeout: 90000 }); await pg.evaluate(() => { window.__city.input.gas = false; });
      await pg.waitForFunction(() => window.__city.missions.stage === 'chase', null, { timeout: 120000 });
      await pg.evaluate(async () => { const C = window.__city, v = C.drive; C.setManual(true); v.x = 100; v.z = -433; v.th = -Math.PI / 2; v.vx = 12; v.vz = 0; for (let i = 0; i < 30 * 9; i++) { v.z = -433; v.th = -Math.PI / 2; v.vz = 0; v.vx = Math.min(Math.max(v.vx, 12), 17); C.game.hp = Math.max(C.game.hp, 70); C.tick(1 / 30, false); if (i % 3 === 0) await new Promise(r => setTimeout(r, 1)); } C.tick(1 / 30, true); document.getElementById('phone').style.display = 'none'; });
      await pg.screenshot({ path: __dirname + '/r63/m_dave.png' }); console.log('dave', await pg.evaluate(() => JSON.stringify({ stage: window.__city.missions.stage, cops: window.__city.cops.cops.filter(c => c.on).length }))); await pg.close(); continue;
    }
    const pg = await open('&notitle&nomission'); await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
    await pg.evaluate(() => { const C = window.__city; C.setManual(true); try { localStorage.removeItem('gtcc-rob-arcade'); } catch (e) {} for (let i = 0; i < 20; i++) C.tick(1 / 30, false); C.jobs.done.push('dave'); });
    await pg.evaluate(id => window.__city.jobs.start(id, true), id);
    // act(stopAt): do the least for each step until the job reaches step index stopAt
    const act = (stopAt) => pg.evaluate(async stopAt => { const C = window.__city, Jb = C.jobs;
      const tick = async n => { for (let i = 0; i < n; i++) { C.tick(1 / 30, false); if (i % 3 === 0) await new Promise(r => setTimeout(r, 1)); } };
      const getOut = async () => { if (C.hmode === 'driving') { C.drive.vx = C.drive.vz = 0; C.interact(); for (let i = 0; i < 200 && C.hmode !== 'foot'; i++) await tick(1); } };
      const getIn = async v => { await getOut(); const st = v.car.stand.FL.getWorldPosition(new C.THREE_.Vector3()); C.foot.x = st.x; C.foot.z = st.z; await tick(3); C.interact(); for (let i = 0; i < 300 && C.hmode !== 'driving'; i++) await tick(1); };
      const put = (x, z) => { if (C.hmode === 'driving') { C.drive.x = x; C.drive.z = z; C.drive.vx = C.drive.vz = 0; } else { C.foot.x = x; C.foot.z = z; } };
      for (let g = 0; g < 80; g++) { const J = Jb.J; if (!J || J.failed) return 'ended'; if (J.i >= stopAt) return 'ok ' + J.i + ' ' + Jb.cur.t; const s = Jb.cur, t = s.t;
        if (t === 'goto') { if (s.drive && C.hmode !== 'driving') { await tick(10); continue; } put(s.at[0], -s.at[1]); await tick(8); }
        else if (t === 'rob') { if (!C.rob.inside) { await getOut(); C.rob.enter(C.rob.shops.find(q => q.id === s.shop)); for (let i = 0; i < 400 && !C.rob.inside; i++) await tick(1); await tick(30); }
          const I = C.rob.inside, inf = I.K.info, bx = inf.bag[0], by = inf.bag[1], kx = inf.clerk[0], ky = inf.clerk[1], d = Math.hypot(bx - kx, by - ky) || 1; C.foot.x = -600 + bx + (bx - kx) / d * 1.25; C.foot.z = 600 - (by + (by - ky) / d * 1.25); C.foot.face = Math.atan2(-(kx - bx), (ky - by)); C.rob.setGun(true); await tick(300); }
        else if (t === 'leave') { C.rob.setGun(false); C.foot.x = -600; C.foot.z = 600 - 3; C.stickIn.y = 1; for (let i = 0; i < 300 && C.rob.inside; i++) await tick(1); C.stickIn.y = 0; await tick(30); }
        else if (t === 'lose') { C.cops.clear(); await tick(100); }
        else if (t === 'steal' || t === 'ride') { await getIn(t === 'steal' ? J.st.v : C.vehs[s.ride]); await tick(5); }
        else if (t === 'partner') { await getOut(); const h = C.crew.homes.aaron; C.foot.x = h.x + 2; C.foot.z = h.z + 2; await tick(20); }
        else await tick(30); }
      return 'guard'; }, stopAt);
    const hold = (fn, n = 120) => pg.evaluate(async ([fn, n]) => { const C = window.__city, f = new Function('C', 'i', fn); for (let i = 0; i < n; i++) { f(C, i); C.tick(1 / 30, false); if (i % 3 === 0) await new Promise(r => setTimeout(r, 1)); } f(C, n); C.tick(1 / 30, true); }, [fn, n]);
    const line = (x0, z0, th, sp) => `const v = C.drive, fx = -Math.sin(${th}), fz = -Math.cos(${th}); v.x = ${x0} + fx * ${sp} * i / 30; v.z = ${z0} + fz * ${sp} * i / 30; v.th = ${th}; v.vx = fx * ${sp}; v.vz = fz * ${sp}; C.game.hp = 100; C.cops.W.bust = 0;`;
    let r = '';
    if (id === 'slush') { r = await act(1); await pg.evaluate(async () => { const C = window.__city, s = C.rob.shops.find(q => q.id === '711'); C.drive.vx = C.drive.vz = 0; C.interact(); for (let i = 0; i < 300 && C.hmode !== 'foot'; i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 2)); } C.rob.enter(s); for (let i = 0; i < 400 && !C.rob.inside; i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 2)); } });
      await hold(`if (i === 40) { const I = C.rob.inside, inf = I.K.info, bx = inf.bag[0], by = inf.bag[1], kx = inf.clerk[0], ky = inf.clerk[1], d = Math.hypot(bx - kx, by - ky); C.foot.x = -600 + bx + (bx - kx) / d * 1.3; C.foot.z = 600 - (by + (by - ky) / d * 1.3); C.foot.face = Math.atan2(-(kx - bx), (ky - by)); C.rob.setGun(true); }`, 150); }
    if (id === 'repo') { r = await act(2); await hold(line(330, -63, -Math.PI / 2, 13), 150); }
    if (id === 'mail') { r = await act(1); await hold(line(250, -600, 0, 12) + ` if (i === 0) { C.jobs.J.T = 139; }`, 150); }
    if (id === 'pharm') { r = await act(2); await pg.evaluate(async () => { const C = window.__city; if (C.hmode === 'driving') { C.drive.vx = C.drive.vz = 0; C.interact(); for (let i = 0; i < 300 && C.hmode !== 'foot'; i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 2)); } } C.rob.enter(C.rob.shops.find(q => q.id === 'cvs')); for (let i = 0; i < 400 && !C.rob.inside; i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 2)); } });
      await hold(`if (i === 40) { const I = C.rob.inside, inf = I.K.info, bx = inf.bag[0], by = inf.bag[1], kx = inf.clerk[0], ky = inf.clerk[1], d = Math.hypot(bx - kx, by - ky); C.foot.x = -600 + bx + (bx - kx) / d * 1.3; C.foot.z = 600 - (by + (by - ky) / d * 1.3); C.foot.face = Math.atan2(-(kx - bx), (ky - by)); C.rob.setGun(true); }`, 160); }
    if (id === 'ice' || id === 'truck') { r = await act(0); await hold(`const R = C.jobs.J.runner, v = C.drive, fx = -Math.sin(R.th), fz = -Math.cos(R.th); if (i === 110) R.col.push(4, 0); v.x = R.x - fx * 10; v.z = R.z - fz * 10; v.th = R.th; v.vx = fx * R.sp; v.vz = fz * R.sp; C.game.hp = 100;`, 170); }
    if (id === 'fleet') { r = await act(1); await hold(line(262, -433, -Math.PI / 2, 12) + ` if (C.drive.x > 410) { } const cs = C.cops.cops.filter(c => c.on && c.state !== 'WRECKED'); if (i % 90 === 60 && cs.length) { const c = cs.sort((a, b) => Math.hypot(a.x - v.x, a.z - v.z) - Math.hypot(b.x - v.x, b.z - v.z))[0]; if (Math.hypot(c.x - v.x, c.z - v.z) < 40) C.cops.blowUp(c.x, c.z, 3); }`, 330); }
    if (id === 'getaway') { r = await act(6); await hold(`const v = C.drive, s = C.rob.shops.find(q => q.id === 'mcd'); v.x = s.ox + 1.5; v.z = s.oz + 26 - Math.min(i, 100) * .12; v.th = 0; v.vx = 0; v.vz = -3.5; C.game.hp = 100; C.cops.W.bust = 0;`, 130); }
    if (id === 'decoy') { r = await act(3); const k = 46, a = MTN[k], c = MTN[k + 3], th = Math.atan2(-(c[0] - a[0]), (c[1] - a[1])); await hold(`const v = C.drive; v.x = ${a[0]}; v.z = ${-a[1]}; v.th = ${th}; v.vx = ${-Math.sin(th) * 6}; v.vz = ${-Math.cos(th) * 6}; C.game.hp = 100; C.cops.W.bust = 0;`, 420); }
    if (id === 'slush') console.log('  dbg', await pg.evaluate(() => { const C = window.__city, I = C.rob.inside; return JSON.stringify(I ? { fill: I.fill, un: I.unaimed, ducked: !!I.ducked, aim: C.rob.aim ? (C.rob.aim.n ? C.rob.aim.n.role : 'x') : null, gun: C.rob.gun.out, foot: [C.foot.x + 600, 600 - C.foot.z, C.foot.face], npcs: I.K.npcs.map(n => n.role[0] + ':' + n.state + '@' + (n.x + 600).toFixed(1) + ',' + (600 - n.z).toFixed(1)) } : { inside: false, hmode: C.hmode }); }));
    await pg.screenshot({ path: __dirname + '/r63/m_' + id + '.png' }); console.log(id, r, await pg.evaluate(() => document.getElementById('jobchip').innerText.replace(/\n+/g, ' / ')));
    await pg.close();
  }
  await b.close();
})();
