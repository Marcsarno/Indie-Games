// Phase 2: a partner for a robbery. In worlds that list hangouts (world.crew) the characters you are not playing wait at theirs, next to their ride.
// Walk or pull up beside one (no wanted level, no mission running) and he joins: he rides with you, follows you on foot, and in a hold-up he covers
// the room (rob.js: the cashier is slower to hit the alarm, the customers hand their cash to him, the register pays more). When the takings are
// banked he takes his cut and heads home. Busted, wasted or switching character sends him home at once.
export const CREWT = { joinR: 4.5, cut: .35, takeK: 1.6, speed: 5.6, patienceK: 3, alarmPlus: 15, wallet: 1.6, cover: [-.9, 2.2] };

export function createCrew(D) {
  const { THREE, scene, world, CHARS, foot, play, banner, say, groundH, pushCircle } = D;
  const homes = {}; for (const h of world.crew) homes[h.id] = { x: h.at[0], z: -h.at[1], face: (h.at[2] || 0) * Math.PI / 180, ride: h.ride ? [h.ride[0], -h.ride[1], (h.ride[2] || 0) * Math.PI / 180] : null };
  const ringG = new THREE.CylinderGeometry(1.0, 1.0, 1.4, 20, 1, true);
  for (const C of CHARS) { if (!homes[C.id]) continue; const h = homes[C.id]; C.mark = new THREE.Mesh(ringG, new THREE.MeshBasicMaterial({ color: C.dot, transparent: true, opacity: .32, side: THREE.DoubleSide, depthWrite: false, fog: false })); C.mark.position.set(h.x, groundH(h.x, h.z) + .7, h.z); C.mark.visible = false; C.mark.raycast = () => {}; scene.add(C.mark); }
  let mate = null, lastCur = -1, wasActive = null, wasIn = null, wasDrive = false, bye = 0, armed = false;
  const M = { x: 0, z: 0, face: 0, sp: 0 };
  const gear = (C, v) => { const p = C.person.parts; if (!p) return; for (const k of ['char_gun', 'char_mask']) if (p[k]) p[k].visible = v; };
  function sendHome(C) {
    const h = homes[C.id]; if (!h || !C.person) return; if (h.ride) D.placeRide(CHARS.indexOf(C), h.ride[0], h.ride[1], h.ride[2]);
    const P = C.person; if (P.root.parent !== scene) scene.attach(P.root); P.root.rotation.set(0, h.face, 0); P.root.position.set(h.x, groundH(h.x, h.z), h.z); P.root.visible = true; play(P, 'idle'); C.atHome = true; gear(C, false);
  }
  function join(C) { mate = C; C.atHome = false; bye = 0; const p = C.person.root.position; M.x = p.x; M.z = p.z; M.face = C.person.root.rotation.y; M.sp = 0; wasIn = D.inside(); wasDrive = false; banner(C.name.toUpperCase() + ' IS IN'); say(`${C.name} covers the room for ${Math.round(CREWT.cut * 100)}% of the take`, 4.5); }
  function dismiss() { if (!mate) return; const C = mate; mate = null; bye = 0; sendHome(C); }
  function paid(cut) { if (!mate) return; bye = 4; say(`${mate.name}: "Nice. Come find me for the next one."`, 4); }
  function step(dt) {
    const cur = D.cur(), active = D.missionActive(), pp = D.ppos();
    if (cur !== lastCur) { if (mate === CHARS[cur]) { gear(mate, false); mate = null; } if (lastCur >= 0 && !active && !(D.keep && D.keep())) { if (mate) dismiss(); sendHome(CHARS[lastCur]); } CHARS[cur].atHome = false; lastCur = cur; }
    if (active !== wasActive) { wasActive = active; if (active) { if (mate) dismiss(); } else for (const C of CHARS) if (C !== CHARS[cur] && C !== mate) sendHome(C); }
    for (const C of CHARS) if (C.mark) C.mark.visible = !!C.atHome && !mate && !active && C !== CHARS[cur] && Math.hypot(C.mark.position.x - pp.x, C.mark.position.z - pp.z) < 90;
    if (!mate) { if (!active && !D.switching() && D.stars() === 0 && !D.inside() && pp.speed < 2) for (const C of CHARS) if (C.atHome && C !== CHARS[cur] && Math.hypot(homes[C.id].x - pp.x, homes[C.id].z - pp.z) < CREWT.joinR) { join(C); break; } return; }
    const P = mate.person, ins = D.inside();
    if (bye > 0) { bye -= dt; if (bye <= 0) { dismiss(); return; } }
    if (pp.driving) { if (P.root.visible) P.root.visible = false; wasDrive = true; return; }                      // he rides with you
    const fx = -Math.sin(foot.face), fz = -Math.cos(foot.face);
    if (wasDrive) { wasDrive = false; M.x = pp.x + fz * 1.5 - fx * 1.2; M.z = pp.z - fx * 1.5 - fz * 1.2; M.sp = 0; }      // out of the car beside you
    if (ins !== wasIn) { wasIn = ins; M.x = pp.x + 1.0; M.z = pp.z + .5; M.sp = 0; }                               // through the door with you
    P.root.visible = true;
    const hold = ins && ins.holdup; let tx, tz;
    if (bye > 0) { tx = M.x + (M.x - pp.x); tz = M.z + (M.z - pp.z); if (Math.hypot(tx - M.x, tz - M.z) < 1) { tx = M.x + 5; tz = M.z; } }       // heading off
    else if (hold) [tx, tz] = D.cover(CREWT.cover); else { tx = pp.x - fx * 1.3 + fz * .9; tz = pp.z - fz * 1.3 - fx * .9; }
    let dx = tx - M.x, dz = tz - M.z, d = Math.hypot(dx, dz); if (d > 28 && !bye) { M.x = tx; M.z = tz; d = 0; }
    const want = bye > 0 ? 4.5 : d > .4 ? Math.min(CREWT.speed, d * 2.4) : 0; M.sp += (want - M.sp) * (1 - Math.exp(-8 * dt));
    if (d > .05) { M.x += dx / d * M.sp * dt; M.z += dz / d * M.sp * dt; }
    const q = ins ? D.pushIn(M.x, M.z, .32) : pushCircle(M.x, M.z, .35); M.x = q[0]; M.z = q[1];
    const gun = D.gunOut() && !bye; if (gun !== armed) { armed = gun; gear(mate, gun); }
    let tf = M.face; if (M.sp > .5 && d > .05) tf = Math.atan2(-dx, -dz); else if (hold) { let best = null, bd = 1e9; for (const n of ins.K.npcs) { if (n.role === 'clerk' || n.state === 'down') continue; const dd = Math.hypot(n.x - M.x, n.z - M.z); if (dd < bd) { bd = dd; best = n; } } if (best) tf = Math.atan2(-(best.x - M.x), -(best.z - M.z)); } else tf = foot.face;
    let df = tf - M.face; df = Math.atan2(Math.sin(df), Math.cos(df)); M.face += df * (1 - Math.exp(-10 * dt));
    play(P, M.sp < .3 ? (gun ? 'aim' : 'idle') : M.sp < 3 ? 'walk' : 'run', { timeScale: M.sp < .3 ? 1 : M.sp < 3 ? Math.max(.6, M.sp / 1.4) : Math.max(.7, M.sp / 4.2) });
    P.root.position.set(M.x, ins ? 0 : groundH(M.x, M.z), M.z); P.root.rotation.set(0, M.face, 0);
  }
  return { placeRide: (ci, x, z, th) => D.placeRide(ci, x, z, th), step, paid, dismiss, sendHome, homes, M, get mate() { return mate && bye <= 0 ? mate : null; }, get with() { return mate; }, CREWT };
}
