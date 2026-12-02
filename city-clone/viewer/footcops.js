// Phase 2: police on foot. When you are wanted and on foot, an officer steps out of any patrol car that has stopped near you (patrol cars cannot
// follow you through hedges and parked cars) and runs you down: an officer at arm's length for about a second is an arrest (BUSTED).
// They only draw and shoot when YOU have shot someone and the wanted level is 3 stars or more (cops.W.shots, set by rob.js on any shot that hits
// a person): then they stop at pistol range, aim and fire, and there is no arrest.
// A hit costs health (the car's while you sit in one), a miss shows as a tracer past you. You can shoot officers down (they stay down a while and it
// raises the heat), and a partner fires back for you. Inside a shop they hold the door and wait. Nobody dies: downed officers get back up later.
export const FC = { n: 4, outR: 34, grab: 1.2, grabR: 1.5, chase: 4.3, range: 12, aim: [1.3, 2.2], hit: .45, hitCar: .25, dmg: [7, 11], run: 4.8, downT: 14, mateT: 2.4, mateHit: .5 };

export function createFootCops(D) {
  const { THREE, scene, makePerson, play, groundH, pushCircle, cops, floatText, sound } = D;
  const offs = [];
  const thin = B => { if (B.thin === undefined) { const q = B.poly; B.thin = q.length === 4 && Math.min(Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]), Math.hypot(q[2][0] - q[1][0], q[2][1] - q[1][1])) < 1.6; } return B.thin; };      // hedges, fences, low walls: an officer on foot goes over them (a patrol car cannot)
  const tr = []; for (let i = 0; i < 5; i++) { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineBasicMaterial({ color: '#ffe9a0', fog: false })); l.visible = false; l.frustumCulled = false; l.raycast = () => {}; scene.add(l); tr.push({ l, t: 0 }); }
  let trN = 0, mateT = FC.mateT, grabT = 0, lethalWas = null;
  function tracer(x0, y0, z0, x1, y1, z1) { const t = tr[trN++ % tr.length], p = t.l.geometry.attributes.position; p.setXYZ(0, x0, y0, z0); p.setXYZ(1, x1, y1, z1); p.needsUpdate = true; t.l.visible = true; t.t = .07; }
  function ensure() { while (offs.length < FC.n) { const p = makePerson({ jacket: '#1d2f5a', cap: '#14203f', kit: ['char_cap', 'char_badge', 'char_gun'] }); p.root.visible = false; offs.push({ p, on: false, state: 'off', x: 0, z: 0, face: 0, t: 0, st: 0, car: null, k: offs.length }); } }
  function deploy(o, c) { const rx = Math.cos(c.th), rz = -Math.sin(c.th), sd = o.k % 2 ? 1 : -1; let [x, z] = pushCircle(c.x + rx * 1.7 * sd, c.z + rz * 1.7 * sd, .35); Object.assign(o, { on: true, state: 'run', x, z, face: c.th, t: FC.aim[0] + Math.random(), st: 0, car: c }); c.officer = o; o.p.root.visible = true; o.p.act.fall.stop(); for (const m of o.p.mats) m.emissive.setScalar(0); play(o.p, 'run'); }
  function stow(o) { o.on = false; o.state = 'off'; o.p.root.visible = false; if (o.car) { o.car.officer = null; o.car = null; } }
  function down(o, dx, dz) { if (!o.on || o.state === 'down') return; o.state = 'down'; o.st = 0; o.p.root.rotation.y = Math.atan2(dx, dz); play(o.p, 'fall', { once: true, fade: .03 }); for (const m of o.p.mats) m.emissive.setScalar(.7); o.flash = .07; if (D.blood) D.blood(o.x, groundH(o.x, o.z), o.z, dx, dz); cops.crime('officer', 5); }
  function step(dt) {
    for (const t of tr) if (t.t > 0) { t.t -= dt; if (t.t <= 0) t.l.visible = false; }
    if (cops.W.shots && cops.W.stars === 0) cops.W.shots = false;                                       // the heat is gone: back to arrests only
    const P = D.pp(), lethal = !!cops.W.shots && cops.W.stars >= 3, act = cops.W.stars >= 1 && !D.respawning() && !cops.W.lock && (lethal || !P.driving);      // an arrest needs you on foot
    if (!act) grabT = 0;
    if (!act) { for (const o of offs) if (o.on) { o.st += dt; if (o.state !== 'leave') { o.state = 'leave'; o.st = 0; if (cops.W.stars === 0 || D.respawning()) { stow(o); continue; } play(o.p, 'run'); } if (o.st > 5) stow(o); else { const c = o.car; if (c && c.on) { const dx = c.x - o.x, dz = c.z - o.z, d = Math.hypot(dx, dz); if (d < 2.2) { stow(o); continue; } o.x += dx / d * FC.run * dt; o.z += dz / d * FC.run * dt; o.face = Math.atan2(-dx, -dz); } o.p.root.position.set(o.x, groundH(o.x, o.z), o.z); o.p.root.rotation.y = o.face; } } return; }
    ensure(); if (lethal !== lethalWas) { lethalWas = lethal; for (const o of offs) if (o.p.parts.char_gun) o.p.parts.char_gun.visible = lethal; }
    let grabbing = false;
    // officers get out of patrol cars that have stopped (or nearly) close to you
    for (const c of cops.cops) { if (!c.on || c.state === 'WRECKED' || c.officer) continue; const d = Math.hypot(c.x - P.x, c.z - P.z); if (d > FC.outR || (Math.abs(c.v) > 4 && d > 13)) continue; const o = offs.find(o => !o.on); if (!o) break; deploy(o, c); }
    const mate = D.mate ? D.mate() : null; mateT -= dt;
    for (const o of offs) { if (!o.on) continue; o.st += dt; if (o.flash > 0) { o.flash -= dt; if (o.flash <= 0) for (const m of o.p.mats) m.emissive.setScalar(0); }
      if (o.state === 'down') { if (o.st > FC.downT) { o.state = 'up'; o.st = 0; play(o.p, 'getup', { once: true, fade: .05 }); o.t = 2.5; } continue; }
      if (o.state === 'up') { if (o.st < 1.2) continue; }
      if (o.car && (!o.car.on || o.car.state === 'WRECKED')) o.car = null;
      let tx = P.x, tz = P.z, hold = lethal ? FC.range * .75 : FC.grabR * .7; if (P.inside) { const a = o.k * 1.1 - 1.6; tx = P.x + Math.sin(a) * 1.5; tz = P.z + Math.cos(a) * 1.5; hold = 6; }      // they ring the door
      const dx = tx - o.x, dz = tz - o.z, d = Math.hypot(dx, dz) || 1; if (d > 70) { stow(o); continue; }
      o.pt = (o.pt || 0) + dt; if (o.pt > 1) { o.stuck = Math.hypot(o.x - (o.px === undefined ? 1e9 : o.px), o.z - o.pz) < .5; o.px = o.x; o.pz = o.z; o.pt = 0; }      // blocked (his own car, a wall): shoot from where he stands
      if (d > hold && !(lethal && o.stuck && d < FC.range * 1.5)) { const sp = lethal ? FC.run : FC.chase, wx = o.x + dx / d * sp * dt, wz = o.z + dz / d * sp * dt; let q = pushCircle(wx, wz, .35, thin);
        const nx = q[0] - wx, nz = q[1] - wz, nl = Math.hypot(nx, nz);
        if (nl > sp * dt * .35) {                     // a wall in the way: run along it (the same way round until clear), so they come round buildings
          if (!o.side || (o.slideT || 0) <= 0) o.side = (-nz * dx + nx * dz) >= 0 ? 1 : -1; o.slideT = .8;
          q = pushCircle(o.x - nz / nl * o.side * sp * dt, o.z + nx / nl * o.side * sp * dt, .35, thin);
        } else o.slideT = Math.max(0, (o.slideT || 0) - dt);
        o.x = q[0]; o.z = q[1]; if (o.state !== 'run') { o.state = 'run'; play(o.p, 'run'); } o.t = Math.max(o.t, .7); }
      else if (!lethal) { if (o.state !== 'grab') { o.state = 'grab'; play(o.p, 'idle', { fade: .1 }); } if (!P.inside && d < FC.grabR) grabbing = true; }
      else { if (o.state !== 'aim') { o.state = 'aim'; play(o.p, 'aim', { fade: .1 }); }
        if (!P.inside) { o.t -= dt; if (o.t <= 0) { o.t = FC.aim[0] + Math.random() * (FC.aim[1] - FC.aim[0]); sound('shot');
          const ux = dx / d, uz = dz / d, y0 = groundH(o.x, o.z) + 1.3, hit = Math.random() < (P.driving ? FC.hitCar : FC.hit * (P.speed > 3 ? .6 : 1) * (d < 6 ? 1.25 : 1));
          if (hit) { const n = Math.round(FC.dmg[0] + Math.random() * (FC.dmg[1] - FC.dmg[0])); tracer(o.x + ux * .7, y0, o.z + uz * .7, P.x, y0 - .2, P.z); D.hurt(n, ux, uz); if (!P.driving) { floatText('-' + n, P.x, 2.1, P.z, '#ff4a35'); if (D.blood) D.blood(P.x, groundH(P.x, P.z), P.z, ux, uz); } D.flash(); }
          else { const sx = (Math.random() - .5) * 2.4; tracer(o.x + ux * .7, y0, o.z + uz * .7, P.x + ux * 9 - uz * sx, y0 - .4, P.z + uz * 9 + ux * sx); } } } }
      o.face = Math.atan2(-dx, -dz); o.p.root.position.set(o.x, groundH(o.x, o.z), o.z); o.p.root.rotation.y = o.face;
    }
    if (!lethal) { if (grabbing) { if (grabT === 0) D.caption('Hands where I can see them!'); grabT += dt; if (grabT > FC.grab) { grabT = 0; for (const o of offs) if (o.on) stow(o); D.busted(); return; } } else grabT = Math.max(0, grabT - dt * .5); }
    if (lethal && mate && mateT <= 0 && !P.inside && !P.driving) { mateT = FC.mateT; const M = D.matePos(); let best = null, bd = 14; for (const o of offs) if (o.on && o.state !== 'down') { const dd = Math.hypot(o.x - M.x, o.z - M.z); if (dd < bd) { bd = dd; best = o; } }      // your partner fires back
      if (best) { const ux = (best.x - M.x) / bd, uz = (best.z - M.z) / bd; tracer(M.x + ux * .7, groundH(M.x, M.z) + 1.3, M.z + uz * .7, best.x, groundH(best.x, best.z) + 1.1, best.z); sound('shot'); if (Math.random() < FC.mateHit) down(best, ux, uz); } }
  }
  const list = () => offs.filter(o => o.on && o.state !== 'down' && o.state !== 'leave');
  return { step, down, list, offs, FC, clear() { for (const o of offs) if (o.on) stow(o); } };
}
