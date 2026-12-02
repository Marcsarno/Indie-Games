// Phase 2 (round 61): walk-in shops, the gun, hold-ups.
// A shop interior is a small room model parked far outside the map (at IN0); walking into a shop's door marker fades out and puts you in it,
// walking back onto the door mat puts you outside again. While you are inside, the rest of the game (police, traffic, the minimap) is told you are
// standing at the shop's door (out), so the street carries on and the police pull up outside.
// The gun: one button draws it (a bandana goes on), the big button shoots whoever the red ring is under. Shooting knocks people down with a little
// blood, nobody dies, and somebody phones the police at once (3 stars). Pointing it instead is a hold-up: customers drop to the floor and hand over
// their cash when you step up to them, the cashier fills a bag for as long as the gun stays on them. The bag is "hot" money: it only becomes yours
// when you have lost the police; busted or wasted and it is gone. A shop that was robbed stays shut for a few minutes.
export const ROB = { fillT: 7, alarmT: 20, patience: 3.5, cool: .42, range: 13, reopen: 240, bank: 2.5, starsRob: 4, starsShot: 8, doorR: 1.25 };
const IN0 = [-600, 600];                          // three (x, z) of the interiors' origin (the middle of the door sill)

export function createRob(D) {
  const { THREE, scene, world, loadGlb, makePerson, play, foot, game, rig, banner, hint, floatText, shake, sound, camera } = D;
  const L2W = (x, y) => [IN0[0] + x, IN0[1] - y], face = (dx, dz) => Math.atan2(-dx, -dz);
  const shops = (world.shops || []).map(s => Object.assign({ x: s.door[0], z: -s.door[1], ox: s.out[0], oz: -s.out[1], robbedAt: -1e9 }, s));
  const KEY = 'gtcc-rob-' + world.name; try { const sv = JSON.parse(localStorage.getItem(KEY) || '{}'); for (const s of shops) if (sv[s.id]) s.robbedAt = sv[s.id]; } catch (e) { /* ok */ }
  const saveShops = () => { try { const o = {}; for (const s of shops) o[s.id] = s.robbedAt; localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* ok */ } };
  const isOpen = s => Date.now() / 1000 - s.robbedAt > ROB.reopen;
  // ---------- door markers ----------
  const ringG = new THREE.CylinderGeometry(1.1, 1.1, 1.5, 22, 1, true), mkMat = c => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .3, side: THREE.DoubleSide, depthWrite: false, fog: false });
  for (const s of shops) { s.mark = new THREE.Mesh(ringG, mkMat('#ffd23f')); s.mark.position.set(s.x, D.groundH(s.x, s.z) + .75, s.z); s.mark.raycast = () => {}; scene.add(s.mark); }
  const exitMark = new THREE.Mesh(ringG, mkMat('#6dff8a')); exitMark.visible = false; exitMark.raycast = () => {}; scene.add(exitMark);
  // ---------- effects: aim ring, tracer, muzzle flash, blood ----------
  const aimRing = new THREE.Mesh(new THREE.RingGeometry(.42, .56, 24), new THREE.MeshBasicMaterial({ color: '#ff3b2a', transparent: true, opacity: .95, depthWrite: false, fog: false, side: THREE.DoubleSide })); aimRing.rotation.x = -Math.PI / 2; aimRing.visible = false; aimRing.raycast = () => {}; scene.add(aimRing);
  const tracer = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineBasicMaterial({ color: '#ffe9a0', fog: false })); tracer.visible = false; tracer.frustumCulled = false; tracer.raycast = () => {}; scene.add(tracer);
  const flash = new THREE.Mesh(new THREE.SphereGeometry(.16, 8, 6), new THREE.MeshBasicMaterial({ color: '#fff2b0', fog: false })); flash.visible = false; flash.raycast = () => {}; scene.add(flash);
  let fxT = 0;
  const bloodM = new THREE.MeshBasicMaterial({ color: '#7d0f0f', depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -2 }), bloodG = new THREE.CircleGeometry(.3, 14), dropG = new THREE.BoxGeometry(.07, .07, .07);
  const pools = [], drops = []; let poolN = 0;
  for (let i = 0; i < 10; i++) { const m = new THREE.Mesh(bloodG, bloodM); m.rotation.x = -Math.PI / 2; m.visible = false; m.raycast = () => {}; scene.add(m); pools.push({ m, t: 9 }); }
  for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(dropG, bloodM); m.visible = false; m.raycast = () => {}; scene.add(m); drops.push({ m, t: 9, v: [0, 0, 0] }); }
  function blood(x, y, z, dx, dz) {
    const p = pools[poolN++ % pools.length]; p.m.position.set(x + dx * .5, y + .03, z + dz * .5); p.m.scale.setScalar(.15); p.m.visible = true; p.t = 0;
    let n = 0; for (const d of drops) { if (d.t < .5 || n >= 5) continue; n++; d.t = 0; d.m.visible = true; d.m.position.set(x, y + 1.1, z); d.v = [dx * 2.5 + (Math.random() - .5) * 2.2, 1 + Math.random() * 2, dz * 2.5 + (Math.random() - .5) * 2.2]; }
  }
  // ---------- state ----------
  const gun = { out: false, cool: 0 }, kinds = {};
  let inn = null, busy = false, lastPilot = null, aim = null, bankT = 0, hadStars = false, hintT = 0; let holdBank = false;      // round 68: a job can hold the bag back (no banking while the story has the police busy elsewhere)
  game.loot = game.loot || 0;
  const mate = () => (D.mate ? D.mate() : null), pilot = () => D.pilot(), stars = () => (D.cops ? D.cops.W.stars : 0), locked = () => !!(D.cops && D.cops.W.lock) || (D.busy && D.busy());
  function parts(P) { if (!P.parts) return; const on = (k, v) => { if (P.parts[k]) P.parts[k].visible = v; }; on('char_gun', gun.out && P === pilot()); on('char_mask', gun.out && P === pilot()); on('char_bag', game.loot > 0 && P === pilot()); on('char_bagcash', game.loot > 0 && P === pilot()); }
  function setGun(v) { if (v === gun.out) return; gun.out = v; parts(pilot()); D.onGun(v); if (v && inn && !inn.holdup) startHoldup(); if (!v) aimRing.visible = false; }
  function toggleGun() { if (D.hmode() !== 'foot' || busy) return; setGun(!gun.out); }
  // ---------- interiors ----------
  async function kind(k) {
    if (kinds[k]) return kinds[k];
    const [g, info] = await Promise.all([loadGlb(`interior_${k}.glb`), fetch(D.asset(`interior_${k}.json`)).then(r => r.json())]);
    const root = g.scene; root.position.set(IN0[0], 0, IN0[1]); root.traverse(o => { if (o.isMesh) { o.receiveShadow = true; o.castShadow = false; o.raycast = () => {}; } }); root.visible = false; scene.add(root);
    const mk = (role, i, look) => { const p = makePerson(look || { kit: i % 2 ? ['char_hair2'] : [] }); p.root.visible = false; return { p, role, i }; };
    const npcs = [mk('clerk', 0, info.look), ...info.customers.map((c, i) => mk('cust', i)), ...(info.staff || []).map((c, i) => mk('staff', i, c[3]))];      // staff: other workers (the pharmacist), they just get down
    return (kinds[k] = { root, info, npcs });
  }
  function setState(n, st) { if (n.state === st) return; n.state = st; n.st = 0; const clip = { idle: 'idle', hands: 'handsup', cower: 'cower', bag: 'bagfill', phone: 'phone' }[st]; if (clip) play(n.p, clip, { fade: .12 }); }
  function resetNpcs(K, shop) {
    K.npcs.forEach(n => { const s = n.role === 'clerk' ? K.info.clerk : n.role === 'staff' ? K.info.staff[n.i] : K.info.customers[n.i], [x, z] = L2W(s[0], s[1]);
      Object.assign(n, { x, z, state: '', st: 0, react: .25 + Math.random() * .55, gave: false, cash: 15 + Math.floor(Math.random() * 45) }); n.p.root.position.set(x, 0, z); n.p.root.rotation.y = s[2] * Math.PI / 180; n.p.root.visible = true; n.p.act.fall.stop(); n.flash = 0; for (const m of n.p.mats) m.emissive.setScalar(0); setState(n, 'idle'); });
  }
  async function enter(shop) {
    if (busy || inn) return; busy = true; D.setBusy(true); D.fade(true); await D.wait(.4);
    let K; try { K = await kind(shop.kind); } catch (e) { D.fade(false); D.setBusy(false); busy = false; banner('CLOSED'); return; }
    resetNpcs(K, shop); K.root.visible = true;
    const [ix, iz] = L2W(K.info.inside[0], K.info.inside[1]); foot.x = ix; foot.z = iz; foot.vx = foot.vz = foot.lx = foot.lz = 0; foot.face = 0;
    inn = { shop, K, out: { x: shop.ox, z: shop.oz }, t: 0, holdup: false, fill: 0, unaimed: 0, alarm: false, alarmT: 0, bag: null, took: 0, left: false, cam: { pitch: rig.pitch, dist: rig.dist }, armed: false };
    const [dx, dz] = L2W(K.info.door[0], K.info.door[1]); exitMark.position.set(dx, .75, dz); exitMark.visible = true;
    rig.pitch = K.info.cam.pitch; rig.dist = K.info.cam.dist * (innerWidth > innerHeight ? .82 : 1); rig.tx = ix; rig.tz = iz - 3; D.snapCam();
    inn.sky = [scene.background.getHex(), scene.fog ? scene.fog.color.getHex() : 0]; scene.background.setHex(0x08080b); if (scene.fog) scene.fog.color.setHex(0x08080b);      // nothing but dark outside the room
    D.fade(false); D.setBusy(false); busy = false; banner(shop.name.toUpperCase()); say(gun.out ? null : 'Tap GUN to hold the place up', 4); if (gun.out) startHoldup();
  }
  async function leave() {
    if (busy || !inn) return; busy = true; D.setBusy(true); D.fade(true); await D.wait(.4);
    const I = inn, s = I.shop; I.K.root.visible = false; for (const n of I.K.npcs) n.p.root.visible = false; exitMark.visible = false; aimRing.visible = false; if (I.bag) { scene.remove(I.bag); I.bag = null; }
    for (const p of pools) p.m.visible = false; $bar(false);
    scene.background.setHex(I.sky[0]); if (scene.fog) scene.fog.color.setHex(I.sky[1]); rig.pitch = I.cam.pitch; rig.dist = I.cam.dist; foot.x = s.ox; foot.z = s.oz; foot.vx = foot.vz = foot.lx = foot.lz = 0; foot.face = face(s.ox - s.x, s.oz - s.z); rig.tx = foot.x; rig.tz = foot.z; D.snapCam();
    inn = null; if (I.holdup) { s.robbedAt = Date.now() / 1000; saveShops(); if (!I.alarm) tripAlarm(I, true); }
    D.fade(false); D.setBusy(false); busy = false; if (game.loot > 0) say('Lose the police to keep the cash', 5);
  }
  // ---------- the hold-up ----------
  function say(t, secs = 3) { hintT = t ? secs : 0; hint(t || ''); }
  function $bar(v, k) { D.bar(v, k); }
  function startHoldup() { const I = inn; if (!I || I.holdup) return; I.holdup = true; I.alarmT = 0; say('Keep the gun on the cashier', 4); sound('scream'); }
  function tripAlarm(I, quiet) { if (I.alarm) return; I.alarm = true; if (!quiet) { banner('SILENT ALARM'); sound('alarm'); } if (D.cops) D.cops.crime('robbery', ROB.starsRob); }
  function dropBag(I, frac) {
    if (I.bag || I.took) return; const [lo, hi] = I.shop.take || [300, 600]; I.amount = Math.round((lo + Math.random() * (hi - lo)) * frac * (mate() ? D.CREWT.takeK : 1) / 5) * 5; if (I.amount <= 0) return;
    const g = new THREE.Group(), b = new THREE.Mesh(new THREE.BoxGeometry(.5, .34, .36), new THREE.MeshLambertMaterial({ color: '#6b5a3a' })), c = new THREE.Mesh(new THREE.BoxGeometry(.34, .06, .22), new THREE.MeshLambertMaterial({ color: '#4f9a4a' })); c.position.y = .19; g.add(b, c);
    const [x, z] = L2W(I.K.info.bag[0], I.K.info.bag[1]); g.position.set(x, 1.24, z); g.traverse(o => { o.raycast = () => {}; }); scene.add(g); I.bag = g; say('Grab the bag!', 6); sound('cash');
  }
  function give(v, x, z) { game.loot += v; floatText('+$' + v, x, 1.9, z, '#8dff8d'); sound('cash'); parts(pilot()); }
  function knock(n, dx, dz) {                       // an interior person is shot: down they go, a little blood, they stay down
    n.state = 'down'; n.st = 0; n.p.root.rotation.y = Math.atan2(dx, dz); play(n.p, 'fall', { once: true, fade: .03 }); blood(n.x, 0, n.z, dx, dz); for (const m of n.p.mats) m.emissive.setScalar(.7); n.flash = .07;
  }
  function witness(I) {                             // somebody who can still stand phones it in
    const c = I.K.npcs.filter(n => n.role === 'cust' && n.state !== 'down'); if (c.length) { const n = c[Math.floor(Math.random() * c.length)]; setState(n, 'phone'); floatText('911!', n.x, 2.1, n.z, '#ffe14a'); }
    D.caption('Someone is calling 911!', true); I.alarm = true; if (D.cops) { D.cops.crime('shots', ROB.starsShot); D.cops.W.shots = true; }
  }
  // ---------- aiming and shooting ----------
  function candidates() {
    if (inn) return inn.K.npcs.filter(n => n.state !== 'down').map(n => ({ n, x: n.x, z: n.z }));
    const L = D.walkers().filter(w => w.on !== false && w.root.visible && (w.state === 'walk' || w.state === 'flee' || w.state === 'freeze' || w.state === 'hit')).map(w => ({ w, x: w.root.position.x, z: w.root.position.z }));
    if (D.officers) for (const o of D.officers()) L.push({ o, x: o.x, z: o.z, k: .6 });      // police on foot come first
    return L;
  }
  function pickAim() {
    const fx = -Math.sin(foot.face), fz = -Math.cos(foot.face); let best = null, bs = 1e9;
    for (const c of candidates()) { const dx = c.x - foot.x, dz = c.z - foot.z, d = Math.hypot(dx, dz); if (d > ROB.range || d < .2) continue; const dot = (dx * fx + dz * fz) / d; if (dot < .25) continue;
      let s = d * (1.6 - dot); if (c.n && c.n.role === 'clerk' && inn && !inn.took) s *= .45; if (c.k) s *= c.k; if (aim && (aim.n || aim.w || aim.o) === (c.n || c.w || c.o)) s *= .8; if (s < bs) { bs = s; best = c; } }
    return best;
  }
  function shoot() {
    if (!gun.out || gun.cool > 0 || D.hmode() !== 'foot' || busy) return; gun.cool = ROB.cool; const t = pickAim(), P = pilot();
    let tx, tz; if (t) { tx = t.x; tz = t.z; foot.face = face(tx - foot.x, tz - foot.z); } else { tx = foot.x - Math.sin(foot.face) * ROB.range; tz = foot.z - Math.cos(foot.face) * ROB.range; }
    const d = Math.hypot(tx - foot.x, tz - foot.z) || 1, ux = (tx - foot.x) / d, uz = (tz - foot.z) / d, y0 = P.root.position.y + 1.28, mx = foot.x + ux * .75, mz = foot.z + uz * .75;
    D.gunAnim(); shake(.3); sound('shot'); const pa = tracer.geometry.attributes.position; pa.setXYZ(0, mx, y0, mz); pa.setXYZ(1, tx, t ? 1.15 : y0, tz); pa.needsUpdate = true; tracer.visible = true; flash.position.set(mx, y0, mz); flash.visible = true; fxT = .07;
    if (t && t.n) { const I = inn, wasClerk = t.n.role === 'clerk'; knock(t.n, ux, uz); if (!I.holdup) I.holdup = true; for (const n of I.K.npcs) if (n.state === 'idle' || n.state === 'bag' || n.state === 'hands') setState(n, 'cower'); if (wasClerk) { if (I.fill > .15) dropBag(I, I.fill); else if (!I.took) say('Nobody left to open the register', 4); $bar(false); } witness(I); }
    else if (t && t.w) { D.shootWalker(t.w, ux, uz); blood(t.x, D.groundH(t.x, t.z), t.z, ux, uz); if (D.cops) { D.cops.crime('shots', ROB.starsShot); D.cops.W.shots = true; } }
    else if (t && t.o) { D.shootOfficer(t.o, ux, uz); if (D.cops) { D.cops.W.shots = true; D.cops.crime('shots', ROB.starsShot); } }
    else if (inn) { const I = inn; if (!I.holdup) startHoldup(); }
  }
  // ---------- step ----------
  function push(x, z, r) {                          // keep a walker inside the room and out of the furniture (axis-aligned boxes, interior metres)
    if (!inn) return [x, z]; const info = inn.K.info, hx = info.size[0] / 2, D_ = info.size[1]; let lx = x - IN0[0], ly = IN0[1] - z;
    for (let it = 0; it < 2; it++) for (const [x0, x1, y0, y1] of info.blocks) { const cx = Math.max(x0, Math.min(x1, lx)), cy = Math.max(y0, Math.min(y1, ly)), dx = lx - cx, dy = ly - cy, d = Math.hypot(dx, dy);
      if (d >= r) continue; if (d > 1e-4) { lx = cx + dx / d * r; ly = cy + dy / d * r; } else { const px = Math.min(lx - x0, x1 - lx), py = Math.min(ly - y0, y1 - ly); if (px < py) lx = lx - x0 < x1 - lx ? x0 - r : x1 + r; else ly = ly - y0 < y1 - ly ? y0 - r : y1 + r; } }
    for (const n of inn.K.npcs) { if (n.state === 'down') continue; const dx = lx - (n.x - IN0[0]), dy = ly - (IN0[1] - n.z), d = Math.hypot(dx, dy); if (d < r + .3 && d > 1e-4) { lx += dx / d * (r + .3 - d); ly += dy / d * (r + .3 - d); } }      // people are solid
    lx = Math.max(-hx + r, Math.min(hx - r, lx)); ly = Math.max(Math.abs(lx) < 1.1 ? -.2 : r, Math.min(D_ - r, ly)); return [IN0[0] + lx, IN0[1] - ly];
  }
  function step(dt) {
    const P = pilot(); if (P !== lastPilot) { if (lastPilot) { gun.out = false; D.onGun(false); for (const k of ['char_gun', 'char_mask', 'char_bag', 'char_bagcash']) if (lastPilot.parts && lastPilot.parts[k]) lastPilot.parts[k].visible = false; } lastPilot = P; parts(P); }
    gun.cool = Math.max(0, gun.cool - dt); if (fxT > 0) { fxT -= dt; if (fxT <= 0) { tracer.visible = false; flash.visible = false; } }
    if (hintT > 0) { hintT -= dt; if (hintT <= 0) hint(''); }
    for (const p of pools) if (p.m.visible && p.t < 1.2) { p.t += dt; p.m.scale.setScalar(.15 + .85 * Math.min(1, p.t / 1.2)); }
    for (const d of drops) if (d.m.visible) { d.t += dt; d.v[1] -= 9.8 * dt; d.m.position.x += d.v[0] * dt; d.m.position.y += d.v[1] * dt; d.m.position.z += d.v[2] * dt; if (d.t > .5 || d.m.position.y < .03) d.m.visible = false; }
    const onFoot = D.hmode() === 'foot'; if (!onFoot && gun.out) setGun(false);
    // the gun's aim: a red ring under whoever a shot would hit; standing still you turn to them
    aim = gun.out && onFoot ? pickAim() : null; aimRing.visible = !!aim; if (aim) { aimRing.position.set(aim.x, (inn ? 0 : D.groundH(aim.x, aim.z)) + .05, aim.z); aimRing.scale.setScalar(1 + .08 * Math.sin(performance.now() / 90)); if (Math.hypot(foot.vx, foot.vz) < .3) { let d = face(aim.x - foot.x, aim.z - foot.z) - foot.face; d = Math.atan2(Math.sin(d), Math.cos(d)); foot.face += d * (1 - Math.exp(-10 * dt)); } }
    // doors
    const now = Date.now() / 1000;
    for (const s of shops) { const open = isOpen(s), d = Math.hypot(s.x - rig.tx, s.z - rig.tz); s.mark.visible = !inn && d < 90; if (s.open !== open) { s.open = open; s.mark.material.color.set(open ? '#ffd23f' : '#ff4a3a'); }
      if (!inn && !busy && onFoot && Math.hypot(foot.x - s.x, foot.z - s.z) < ROB.doorR) { if (!open) { if (!s.told || now - s.told > 4) { s.told = now; banner('CLOSED'); say('They were just robbed. Come back later.', 3); } } else if (locked()) { if (!s.told || now - s.told > 4) { s.told = now; say('Not now', 2); } } else enter(s); } }
    // hot money: yours once the police are off you
    if (game.loot > 0 && !inn && !holdBank) { if (stars() > 0) { hadStars = true; bankT = 0; } else { bankT += dt; if (bankT > ROB.bank) { const v = game.loot, m = mate(), cut = m ? Math.round(v * D.CREWT.cut) : 0; game.loot = 0; game.money += v - cut; parts(P); banner(hadStars ? 'CLEAN GETAWAY' : 'CASH BANKED'); floatText('+$' + (v - cut), foot.x, 2.2, foot.z, '#8dff8d'); if (m) { floatText(m.name + ' -$' + cut, foot.x, 1.5, foot.z, '#ffd27f'); D.paid(cut); } sound('cash'); hadStars = false; D.save && D.save(); } } }
    if (!inn) return;
    const I = inn, info = I.K.info; I.t += dt;
    const ly = IN0[1] - foot.z, lx = foot.x - IN0[0]; if (ly > 2.4) I.armed = true; if (I.armed && !busy && ly < info.door[1] + .25 && Math.abs(lx) < 1.15) { leave(); return; }
    const clerk = I.K.npcs[0], aimed = gun.out && aim && aim.n === clerk && clerk.state !== 'down';
    const M_ = mate(); if (I.holdup && !I.alarm) { I.alarmT += dt; if (I.alarmT > ROB.alarmT + (M_ ? D.CREWT.alarmPlus : 0)) tripAlarm(I); }
    if (M_ && I.holdup) { I.wT = (I.wT === undefined ? 2 : I.wT) - dt; if (I.wT <= 0) { I.wT = D.CREWT.wallet; const n = I.K.npcs.find(n => n.role === 'cust' && n.state === 'cower' && !n.gave && n.st > .8); if (n) { n.gave = true; give(n.cash, n.x, n.z); } } }      // your partner works the room
    if (I.holdup && clerk.state !== 'down' && !I.bag && !I.took && !I.ducked) {
      if (aimed) { I.unaimed = 0; if (clerk.state !== 'bag' && clerk.st > .5) setState(clerk, 'bag'); if (clerk.state === 'bag') { I.fill = Math.min(1, I.fill + dt / ROB.fillT); if (I.fill >= 1) { setState(clerk, 'hands'); dropBag(I, 1); } } }
      else { if (clerk.state === 'bag') setState(clerk, 'hands'); I.unaimed += dt; if (I.unaimed > 1 && hintT <= 0) say('Point the gun at the cashier!', 1.2); if (I.unaimed > ROB.patience * (M_ ? D.CREWT.patienceK : 1)) { I.ducked = true; setState(clerk, 'cower'); tripAlarm(I); say('The cashier hit the alarm. Get out!', 4); } }
      $bar(true, I.fill);
    } else $bar(false);
    for (const n of I.K.npcs) { n.st += dt; if (n.flash > 0) { n.flash -= dt; if (n.flash <= 0) for (const m of n.p.mats) m.emissive.setScalar(0); }
      if (n.state === 'idle' && I.holdup) { n.react -= dt; if (n.react <= 0) setState(n, n.role === 'clerk' ? 'hands' : 'cower'); }
      if (n.state === 'cower' && n.role === 'cust' && !n.gave && gun.out && n.st > .8 && Math.hypot(n.x - foot.x, n.z - foot.z) < 1.7) { n.gave = true; give(n.cash, n.x, n.z); }
      if (n.state === 'hands' || n.state === 'phone') { let d = face(foot.x - n.x, foot.z - n.z) - n.p.root.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); n.p.root.rotation.y += d * (1 - Math.exp(-5 * dt)); } }
    if (D.cops && stars() > 0) { I.megT = (I.megT || 3) - dt; if (I.megT <= 0) { let near = 1e9; for (const c of D.cops.cops) if (c.on && c.state !== 'WRECKED') near = Math.min(near, Math.hypot(c.x - I.out.x, c.z - I.out.z)); if (near < 45) { D.caption(['Come out with your hands up!', 'We have the building surrounded!', 'Drop the bag and come out!'][Math.floor(Math.random() * 3)], false); I.megT = 7; } else I.megT = 1; } }
    if (I.bag) { I.bag.rotation.y += dt * 1.5; if (Math.hypot(I.bag.position.x - foot.x, I.bag.position.z - foot.z) < 1.45) { scene.remove(I.bag); I.bag = null; I.took = I.amount; give(I.amount, foot.x, foot.z); banner('+$' + I.amount); say('Get out! Lose the police to keep it', 5); } }
  }
  function lost() { if (game.loot > 0) { game.loot = 0; parts(pilot()); } hadStars = false; if (gun.out) setGun(false); if (D.dismissCrew) D.dismissCrew(); }      // busted / wasted: the bag is gone
  const cover = c => L2W(c[0], c[1]);
  return { hold: v => { holdBank = !!v; bankT = 0; }, give: v => { game.loot += v; parts(pilot()); }, blood, say, cover, step, push, shoot, toggleGun, setGun, lost, shops, gun, enter, leave, get inside() { return inn; }, get out() { return inn ? inn.out : null; }, get aim() { return aim; }, get busy() { return busy; }, ROB };
}
