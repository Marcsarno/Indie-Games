// Round 66: jobs1.js plus forced busts and Retry from checkpoint. FAIL='pharm=Get home;truck=Hold them off|ride the money home' node jobs66.js pharm truck
// Phase 4: play each job through with a robot that does the minimum for every step (teleports, but real triggers). node jobs1.js [id ...]
const { chromium } = require('playwright');
const FAILS = {}; for (const p of (process.env.FAIL || '').split(';')) { const [k, v] = p.split('='); if (v) FAILS[k] = v.split('|'); }
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ids = process.argv.slice(2).length ? process.argv.slice(2) : ['slush', 'repo', 'mail', 'pharm', 'ice', 'fleet', 'getaway', 'decoy', 'truck'];
  for (const id of ids) {
    const pg = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 1 }); pg.on('pageerror', e => console.log('  ERR', e.message));
    await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle&nomission', { timeout: 120000 });
    await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
    const pump = (n, cond) => pg.evaluate(async ([n, cond]) => { const C = window.__city, f = cond ? new Function('C', 'return ' + cond) : null; let i = 0; for (; i < n && !(f && f(C)); i++) { C.tick(1 / 30, false); if (i % 3 === 0) await new Promise(r => setTimeout(r, 1)); } C.tick(1 / 30, true); return i; }, [n, cond]);
    await pg.evaluate(() => { const C = window.__city; C.setManual(true); try { localStorage.removeItem('gtcc-rob-arcade'); } catch (e) {} }); await pump(20);
    if (process.env.AS) { await pg.evaluate(a => { window.__city.switchTo(+a); }, process.env.AS); await pump(400, 'C.cur === ' + (+process.env.AS) + ' && !C.SW.on'); console.log('playing as', await pg.evaluate(() => window.__city.CHARS[window.__city.cur].name)); }
    const ok = await pg.evaluate(id => window.__city.jobs.start(id, true), id); console.log(id, 'started', ok); let last = '', guard = 0, t0 = Date.now(), shots = 0;
    for (;;) {
      const st = await pg.evaluate(() => { const C = window.__city, Jb = C.jobs, J = Jb.J, s = Jb.cur; return { on: !!J, failed: J ? J.failed : null, i: J ? J.i : -1, t: s ? s.t : null, txt: s ? s.txt : null, card: document.getElementById('jobcard').hidden ? null : document.getElementById('jobcard').innerText.replace(/\n+/g, ' | '), hmode: C.hmode, cur: C.cur, stars: C.cops.W.stars, loot: C.game.loot, money: C.game.money, inside: !!C.rob.inside, chip: document.getElementById('jobchip').innerText.replace(/\n+/g, ' / ') }; });
      if (FAILS[id] && FAILS[id].length && st.txt && st.txt.includes(FAILS[id][0]) && !st.card) {          // round 66: force a bust here, then Retry from the checkpoint
        const why = FAILS[id].shift(); console.log('  >> forcing a bust at "' + st.txt + '"'); await pg.evaluate(() => { const C = window.__city; if (C.rob.inside) return; if (!C.cops.W.stars) C.cops.crime('x', 4); C.cops.W.bust = 99; });
        for (let k = 0; k < 60; k++) { await pump(20); await pg.waitForTimeout(120); if (await pg.evaluate(() => !document.getElementById('jobcard').hidden)) break; }
        console.log('  FAIL CARD:', await pg.evaluate(() => document.getElementById('jobcard').innerText.replace(/\n+/g, ' | ')));
        await pg.locator('#jobcard button', { hasText: 'Retry' }).click(); await pump(40);
        console.log('  after retry:', JSON.stringify(await pg.evaluate(() => { const C = window.__city, Jb = C.jobs, s = Jb.cur; return { on: !!Jb.J, step: s && s.t + ' / ' + (s.txt || ''), cur: C.cur, hmode: C.hmode, loot: C.game.loot, stars: C.cops.W.stars, at: C.hmode === 'foot' ? [Math.round(C.foot.x), Math.round(-C.foot.z)] : C.drive ? [Math.round(C.drive.x), Math.round(-C.drive.z)] : null }; }))); last = ''; guard = 0; continue; }
      if (st.card) { console.log('  CARD:', st.card, '| money', st.money, 'loot', st.loot); await pg.screenshot({ path: __dirname + '/r63/' + id + '_card.png' }); break; }
      if (!st.on) { console.log('  ended without a card', JSON.stringify(st)); break; }
      const key = st.i + ':' + st.t; if (key !== last) { last = key; guard = 0; console.log('  step', st.i, st.t, '|', st.chip, '| hmode', st.hmode, 'cur', st.cur, 'stars', st.stars); if (shots++ < 12) await pg.screenshot({ path: __dirname + '/r63/' + id + '_' + st.i + '.png' }); }
      if (++guard > 60) { console.log('  STUCK', JSON.stringify(st)); await pg.screenshot({ path: __dirname + '/r63/' + id + '_stuck.png' }); break; }
      // ---- do the least that finishes this step ----
      await pg.evaluate(async t => { const C = window.__city, Jb = C.jobs, J = Jb.J, s = Jb.cur, tg = Jb.target(); const driving = C.hmode === 'driving' && C.drive;
        const tick = async n => { for (let i = 0; i < n; i++) { C.tick(1 / 30, false); if (i % 3 === 0) await new Promise(r => setTimeout(r, 1)); } };
        const getOut = async () => { if (C.hmode === 'driving') { C.drive.vx = C.drive.vz = 0; C.interact(); for (let i = 0; i < 200 && C.hmode !== 'foot'; i++) await tick(1); } };
        const getIn = async v => { await getOut(); const st = v.car.stand.FL.getWorldPosition(new C.THREE_.Vector3()); C.foot.x = st.x; C.foot.z = st.z; await tick(3); C.interact(); for (let i = 0; i < 300 && C.hmode !== 'driving'; i++) await tick(1); };
        const put = (x, z) => { if (C.hmode === 'driving') { C.drive.x = x; C.drive.z = z; C.drive.vx = C.drive.vz = 0; } else { C.foot.x = x; C.foot.z = z; } };
        if (t === 'goto') { if (s.drive && C.hmode !== 'driving') { await tick(10); return; } put(s.at[0], -s.at[1]); await tick(8); }
        else if (t === 'rob') { if (!C.rob.inside) { await getOut(); const sh = C.rob.shops.find(q => q.id === s.shop); C.rob.enter(sh); for (let i = 0; i < 400 && !C.rob.inside; i++) await tick(1); await tick(30); }
          const I = C.rob.inside, inf = I.K.info, bx = inf.bag[0], by = inf.bag[1], kx = inf.clerk[0], ky = inf.clerk[1], d = Math.hypot(bx - kx, by - ky) || 1; C.foot.x = -600 + bx + (bx - kx) / d * 1.25; C.foot.z = 600 - (by + (by - ky) / d * 1.25); C.foot.face = Math.atan2(-(kx - bx), (ky - by)); C.rob.setGun(true); await tick(300); }
        else if (t === 'leave') { C.rob.setGun(false); C.foot.x = -600; C.foot.z = 600 - 3; C.stickIn.y = 1; for (let i = 0; i < 300 && C.rob.inside; i++) await tick(1); C.stickIn.y = 0; await tick(30); }
        else if (t === 'lose') { C.cops.clear(); await tick(100); }
        else if (t === 'steal' || t === 'ride') { const v = t === 'steal' ? J.st.v : C.vehs[s.ride]; await getIn(v); await tick(5); }
        else if (t === 'deliver') { put(s.at[0], -s.at[1]); await tick(8); }
        else if (t === 'checkpoints') { const p = J.st.pts[J.st.k]; put(p[0], -p[1]); await tick(6); }
        else if (t === 'runner') { const R = J.runner; if (!R) return; put(R.x - 14, R.z); R.col.push(6, 0); await tick(34); }
        else if (t === 'hold') { const R = J.runner; if (!R) return; for (let k = 0; k < 20 && Jb.J && !Jb.J.failed && Jb.cur && Jb.cur.t === 'hold'; k++) { const a = k * 1.3; put(R.x + Math.cos(a) * 8, R.z + Math.sin(a) * 8); if (C.drive) { C.drive.vx = 5; } C.game.hp = 100; await tick(12); } }
        else if (t === 'wreck') { C.game.hp = 100; for (const c of C.cops.cops) if (c.on && c.state !== 'WRECKED') { C.cops.blowUp(c.x, c.z, 3); break; } await tick(60); }
        else if (t === 'partner') { await getOut(); const h = tg ? { x: tg[0], z: -tg[1] } : C.crew.homes.aaron; C.foot.x = h.x + 2; C.foot.z = h.z + 2; await tick(20); }
        else await tick(30);
      }, st.t);
    }
    console.log('  wall', ((Date.now() - t0) / 1000).toFixed(0), 's'); await pg.close();
  }
  await b.close();
})();
