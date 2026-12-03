import { makeLightbar } from './lightbar.js';
// Police + wanted level (hand-off 2 design, Chinatown Wars rule): crimes raise the stars, police cars drive the road graph to you and chase/ram,
// and WRECKING police cars is how you lose stars (K wrecks per star). Out of sight long enough also drops a star. Busted when a cop pins you.
// States per cop: CHASE (graph route, then direct pursuit), RAM (2+ stars, full speed into you), BLOCK (parked roadblock, 3+ stars), WRECKED, LEAVE.
export const POL = { maxCops: [0, 1, 2, 4, 5], speed: [0, 17, 20, 23, 25], wreckNeed: [0, 1, 2, 4, 6], heatFor: [0, 1, 4, 8, 13], seeR: 60, loseT: [0, 8, 11, 14, 17], searchK: .75, respond: 5, bustTime: 3.5, probation: 6, pool: 7 };

export function createPolice(G, deps) {
  const { inWater, THREE, makeCar, carPoly, colliders, placeOnGround, scene, camera, pushCircle, audio, onStars, onBusted, onWreck, ram, playerMass } = deps, VK = deps.speedK || 1;   // speedK: the new map's cars are 15 % faster, so are its cops
  // ---------- road graph for routing (node centres + edge polylines) ----------
  const N = G.nodes.map(n => ({ x: n.x, z: -n.y, adj: [] }));
  G.edges.forEach((e, ei) => { const P = e.pts.map(p => [p[0], -p[1]]); let L = 0; for (let k = 1; k < P.length; k++) L += Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]); N[e.a].adj.push({ n: e.b, P, L, ei }); N[e.b].adj.push({ n: e.a, P: P.slice().reverse(), L, ei }); });
  let SHUT = null, CLOSED = null;
  const E2 = G.edges.map((e, k) => ({ a: e.a, b: e.b, k, P: e.pts.map(p => [p[0], -p[1]]) }));
  // round 50: spawn points every ~10 m along every street, not just at junctions (the new map has few junctions: cops could not appear for long stretches)
  const SPTS = []; for (const e of E2) for (let j = 0; j < e.P.length - 1; j++) { const a = e.P[j], b = e.P[j + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 10));
    for (let i = 0; i < n; i++) SPTS.push({ x: a[0] + (b[0] - a[0]) * i / n, z: a[1] + (b[1] - a[1]) * i / n, dx: (b[0] - a[0]) / (L || 1), dz: (b[1] - a[1]) / (L || 1) }); }
  function startOn(x, z) {                         // the street point nearest (x, z): both ways along it to its end nodes, so a cop mid-street does not drive to the far junction first
    let be = null, bj = 0, bd = 1e18; for (const e of E2) for (let j = 0; j < e.P.length; j++) { const d = (e.P[j][0] - x) ** 2 + (e.P[j][1] - z) ** 2; if (d < bd) { bd = d; be = e; bj = j; } }
    if (!be || bd > 400) return null; const len = (A) => { let L = 0; for (let k = 1; k < A.length; k++) L += Math.hypot(A[k][0] - A[k - 1][0], A[k][1] - A[k - 1][1]); return L; };
    const toA = be.P.slice(0, bj + 1).reverse(), toB = be.P.slice(bj), out = [{ n: be.a, pre: toA, L: len(toA) }, { n: be.b, pre: toB, L: len(toB) }]; out.e = be; out.j = bj; return out;
  }
  function routeTo(x, z, px, pz) {                 // to the road point nearest (px, pz), entering its street from an open end (roadblocks)
    let be = null, bj = 0, bd = 1e18; for (const e of E2) for (let j = 0; j < e.P.length; j++) { const d = (e.P[j][0] - px) ** 2 + (e.P[j][1] - pz) ** 2; if (d < bd) { bd = d; be = e; bj = j; } }
    const st = startOn(x, z) || [{ n: nearestNode(x, z), pre: [], L: 0 }]; if (!be) return route(st[0].n, nearestNode(px, pz));
    if (st.e === be && !(CLOSED && CLOSED.has(be.k))) return st.j <= bj ? be.P.slice(st.j, bj + 1) : be.P.slice(bj, st.j + 1).reverse();      // phase 2: already on that street: straight along it (it used to go out to a junction and back, and circled there for ever when you stood far off the road)
    let best = null;
    for (const o of st) { route(o.n, -1); const la = o.L + dist[be.a] + bj * 10 + (CLOSED && CLOSED.get(be.k) === be.a ? 1e4 : 0), lb = o.L + dist[be.b] + (be.P.length - bj) * 10 + (CLOSED && CLOSED.get(be.k) === be.b ? 1e4 : 0);
      if (!best || la < best.c) best = { c: la, o, end: 'a' }; if (lb < best.c) best = { c: lb, o, end: 'b' }; }
    const R = route(best.o.n, be[best.end]), tail = best.end === 'a' ? be.P.slice(0, bj + 1) : be.P.slice(bj).reverse();
    return best.o.pre.concat(R, tail);
  }                                  // edges closed by mission roadblocks (a live Set from dave.js): routes avoid them
  function nearestNode(x, z) { let b = 0, bd = 1e18; for (let i = 0; i < N.length; i++) { const d = (N[i].x - x) ** 2 + (N[i].z - z) ** 2; if (d < bd) { bd = d; b = i; } } return b; }
  const dist = new Float64Array(N.length), prev = new Int32Array(N.length), prevE = new Array(N.length), done = new Uint8Array(N.length);
  function route(a, b) {                            // Dijkstra on <100 nodes: polyline from node a to node b
    dist.fill(1e18); prev.fill(-1); done.fill(0); dist[a] = 0;
    for (;;) { let u = -1, ud = 1e18; for (let i = 0; i < N.length; i++) if (!done[i] && dist[i] < ud) { ud = dist[i]; u = i; } if (u < 0 || u === b) break; done[u] = 1;
      for (const ed of N[u].adj) { const nd = ud + ed.L + (SHUT && SHUT.has(ed.ei) ? 1e4 : 0); if (nd < dist[ed.n]) { dist[ed.n] = nd; prev[ed.n] = u; prevE[ed.n] = ed; } } }
    const pts = []; let v = b; const chain = []; while (v !== a && prev[v] >= 0) { chain.push(prevE[v]); v = prev[v]; }
    for (let k = chain.length - 1; k >= 0; k--) for (const p of chain[k].P) pts.push(p);
    return pts;
  }
  // ---------- pool ----------
  const cops = [];
  for (let i = 0; i < POL.pool; i++) {
    const car = makeCar('police', '#f4f4f4'); car.group.visible = false;
    const bar = makeLightbar(THREE, car);       // round 36: strobe bar + glow + light on the road
    const col = { poly: [[1e5, 1e5], [1e5 + 1, 1e5], [1e5, 1e5 + 1], [1e5, 1e5 + 2]], cx: 1e5, cz: 1e5, r: 3, vx: 0, vz: 0 }; colliders.push(col);
    const c = { id: i, car, g: car.group, dims: car.dims, col, bar, on: false, state: 'CHASE', x: 0, z: 0, th: 0, v: 0, dmg: 0, path: null, pi: 0, repath: 0, off: 0, stuck: 0 };
    col.mass = 320 * car.dims[0] * car.dims[1] * 1.1; col.push = (dx, dz, dw) => { c.x += dx * .12; c.z += dz * .12; c.th += dw * .25; c.v *= .5; };
    col.onHit = v => {                       // your car and this cop touched at v m/s. Round 59: damage goes by who drove into whom: you ramming a cop hurts it in full, a cop running into
      if (!c.on || c.state === 'WRECKED') return;                       // you (ram, PIT, a shove from behind) or brake-checking you takes little: you wreck cops by hitting them, they do not wreck themselves on you
      let share = 1; if (lastP) { const nx = c.x - lastP.x, nz = c.z - lastP.z, d = Math.hypot(nx, nz) || 1, vp = (lastP.vx * nx + lastP.vz * nz) / d, vc = (Math.sin(c.th) * c.v * nx + Math.cos(c.th) * c.v * nz) / d; share = vp <= 0 ? 0 : vc <= 0 ? 1 : vp / (vp + vc); }
      const now = performance.now(); if (now < (c.hitCd || 0)) return; c.hitCd = now + 350;       // one hit per contact (a cop leaning on you used to be 'hit' 120 times a second and wrecked itself in a blink)
      c.dmg += v * .075 * Math.max(.15, share) * (c.brakeT > 0 || c.pit > 0 ? .3 : 1); c.v *= .4; if (c.dmg >= 1) wreck(c); };
    cops.push(c);
  }
  // ---------- wanted state ----------
  const W = { stars: 0, heat: 0, wrecked: 0, probation: 0, unseen: 0, losing: false, lose: 0, resp: 0, bust: 0, flash: 0, lock: false, force: 0, goal: null, stage: null };     // lock/force: a scripted chase (the Dave mission) sets the cop count and stars, nothing the player does changes them
  function setStars(s) { s = Math.max(0, Math.min(4, s)); if (s !== W.stars) { W.stars = s; W.wrecked = 0; if (onStars) onStars(W); } }
  function crime(kind, amt = 1) {                   // called by the game: 'assault', 'knockdown', 'runover', 'carcrash'
    if (W.lock) return; if (W.probation > 0) W.probation = 0;
    W.heat += amt; let s = 0; for (let k = 1; k <= 4; k++) if (W.heat >= POL.heatFor[k]) s = k; if (s > W.stars) setStars(s); W.unseen = 0; W.losing = false; W.lose = 0; W.resp = POL.respond; if (onStars) onStars(W);
  }
  function wreck(c) {
    c.state = 'WRECKED'; c.v = 0; c.atk = false; c.role = null; c.car.setDamage(1); c.bar.show(false); if (onWreck) onWreck(c); say('down');
    if (W.stars > 0 && !W.lock) { W.wrecked++; if (W.wrecked >= POL.wreckNeed[W.stars]) { setStars(W.stars - 1); W.heat = POL.heatFor[W.stars]; W.probation = POL.probation; } if (onStars) onStars(W); }
  }
  function clear() { W.stage = null; setStars(0); W.heat = 0; W.probation = 0; W.unseen = 0; W.losing = false; W.lose = 0; W.resp = 0; W.bust = 0; for (const c of cops) if (c.on) despawn(c); if (onStars) onStars(W); }
  // ---------- spawn ----------
  const frustum = new THREE.Frustum(), pm = new THREE.Matrix4(), sph = new THREE.Sphere(new THREE.Vector3(), 5);
  const onScreen = (x, z) => { sph.center.set(x, 1, z); return frustum.intersectsSphere(sph) && !(camera.userData.popR && camera.position.distanceTo(sph.center) > camera.userData.popR); };      /* round 65: far off in the haze does not count as on screen (low driving camera) */
  function spawn(c, P, block) {                    // on a road node 45-85 m away, off-screen, preferably ahead of the player's travel
    const sp = Math.hypot(P.vx, P.vz), ux = sp > 2 ? P.vx / sp : 0, uz = sp > 2 ? P.vz / sp : 0; let best = -1, bs = -1e9;
    for (let i = 0; i < SPTS.length; i++) { const dx = SPTS[i].x - P.x, dz = SPTS[i].z - P.z, d = Math.hypot(dx, dz); if (d < 45 || d > (camera.userData.popR ? 130 : 85) || onScreen(SPTS[i].x, SPTS[i].z)) continue;
      let sc = (dx * ux + dz * uz) / d * (P.auto ? -2 : block ? 3 : W.force > 0 ? 1 : .35) * (W.stage != null && W.stage <= 2 && !block ? -2 : 1) + Math.random() * .6; if (W.force > 0 && W.goal && !(W.stage != null && W.stage <= 2)) { const gx = W.goal[0] - P.x, gz = W.goal[1] - P.z, gl = Math.hypot(gx, gz) || 1; sc += (dx * gx + dz * gz) / (d * gl) * 1.2; } if (sc > bs) { bs = sc; best = i; } }
    if (best < 0) return false;
    const n = SPTS[best]; c.x = n.x; c.z = n.z; c.th = Math.atan2(-(P.x - n.x), -(P.z - n.z)); c.v = block ? 0 : 6; c.dmg = 0; c.on = true; c.g.visible = true; c.car.setDamage(0); if (deps.fixParts) deps.fixParts(c.car); c.bar.show(true);
    c.state = block ? 'BLOCK' : 'CHASE'; c.blocking = false; c.path = null; c.repath = 0; c.off = 0; c.stuck = 0; c.role = null; c.cut = false; c.atk = false; c.cool = 0; c.pit = 0; c.brakeT = 0; c.th0 = c.v0 = undefined; c.slipV = c.rollV = c.dipV = 0; c.fly = null; c.rollEnd = 0; c.rollNow = 0;
    if (block) c.th = Math.atan2(-n.dx, -n.dz) + Math.PI / 2;    // parked across the road
    return true;
  }
  function despawn(c) { c.on = false; c.atk = false; c.role = null; c.g.visible = false; c.col.cx = c.col.cz = 1e5; for (const p of c.col.poly) { p[0] = 1e5; p[1] = 1e5; } c.col.vx = c.col.vz = 0; }
  // ---------- sound (round 59): a real siren (wail far off, yelp close in), megaphone lines from the nearest cop, radio chatter ----------
  // sfx/siren_*.wav: loops cut from "Whelen.ogg" (Wikimedia Commons, CC0). sfx/cop_*.mp3: lines made with the open-source Piper speech engine (voices "joe" = CC0 data,
  // "bryce" = public-domain data), megaphone / radio effect baked in. See sfx/CREDITS.md. Until the files are decoded (or if they fail) the old two-tone beep plays.
  const VO = { pull: ['pull1', 'pull2', 'pull3', 'pull4', 'pull6'], warn: ['pull5'], taunt: ['taunt1', 'taunt2'], goods: ['taunt3', 'taunt4'], pit: ['pit1'], box: ['pit2'], block: ['block1'], bust: ['bust1', 'bust2'],
    spot: ['radio4', 'radio6', 'radio7'], down: ['radio2', 'radio11', 'radio12'], lost: ['radio3', 'radio13', 'radio14'], goal: ['radio1', 'radio8'], jump: ['radio5'], up: ['radio9', 'radio10'] };      /* round 73 (user: "how would they know" you are going to Dave's): radio lines are generic pursuit traffic; text and voices in .work/r73/tts.py */
  const TXT = { pull1: 'Police! Pull over!', pull2: 'Pull over! Now!', pull3: 'Driver! Stop the vehicle!', pull4: 'This is the police! Pull over to the side of the road!', pull5: 'Last warning! Pull over!', pull6: 'Stop the car! Right now!',
    taunt1: 'You are not getting away!', taunt2: 'Give it up!', taunt3: 'Pull over and surrender the groceries!', taunt4: 'Step away from the rotisserie chicken!', pit1: 'Going for the PIT!', pit2: 'Box him in!', block1: 'Roadblock ahead! Stop the car!',
    bust1: 'Hands where I can see them!', bust2: 'Get out of the car! You are under arrest!', radio1: 'All units, pursuit in progress. Respond code three.', radio2: 'Unit down! We need backup!', radio3: 'We lost him. All units, fall back.', radio4: 'Suspect in sight. Moving in.', radio5: 'Dispatch, he just went airborne!',
    radio6: 'Dispatch, vehicle failing to yield. Initiating pursuit.', radio7: 'Dispatch, show me in pursuit. Requesting backup.', radio8: 'All units be advised, suspect vehicle is fleeing at high speed.', radio9: 'Dispatch, requesting additional units.', radio10: 'All available units, join the pursuit.',
    radio11: 'Dispatch, my vehicle is disabled. I am out of the pursuit.', radio12: 'Officer needs assistance. Send another unit.', radio13: 'Dispatch, we have lost visual on the suspect.', radio14: 'Negative contact. Terminating pursuit.' };
  const SFX = { buf: {}, started: false, wail: null, yelp: null, sayT: 3, radioT: 0, last: '', chase: 0 };
  function loadSfx(A) {
    if (SFX.started) return; SFX.started = true; const base = deps.sfx || 'sfx/', names = ['siren_wail.wav', 'siren_yelp.wav']; for (const k in VO) for (const n of VO[k]) names.push('cop_' + n + '.mp3');
    for (const f of names) fetch(base + f).then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(b => A.ctx.decodeAudioData(b, buf => { SFX.buf[f.replace(/\.\w+$/, '')] = buf; }, () => {})).catch(() => {});
  }
  let siren = null;
  function sirenOn(on, near, pan, closing) {
    const A = audio(); if (!A) return; loadSfx(A); const t = A.ctx.currentTime;
    if (SFX.buf.siren_wail && SFX.buf.siren_yelp) {
      if (!SFX.wail) { if (siren) siren.g.gain.setTargetAtTime(0, t, .05);
        const lp = A.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2000; const pn = A.ctx.createStereoPanner ? A.ctx.createStereoPanner() : null; lp.connect(pn || A.master); if (pn) pn.connect(A.master);
        const mk = k => { const src = A.ctx.createBufferSource(); src.buffer = SFX.buf[k]; src.loop = true; const g = A.ctx.createGain(); g.gain.value = 0; src.connect(g); g.connect(lp); src.start(); return { src, g }; };
        SFX.wail = mk('siren_wail'); SFX.yelp = mk('siren_yelp'); SFX.lp = lp; SFX.pn = pn; }
      const close = near > .68, vol = on ? .05 + .2 * near * near : 0;                               // inside ~38 m the cops switch to the fast yelp
      SFX.wail.g.gain.setTargetAtTime(close ? vol * .25 : vol, t, .25); SFX.yelp.g.gain.setTargetAtTime(close ? vol : 0, t, .25);
      SFX.lp.frequency.setTargetAtTime(700 + 5200 * near * near, t, .2); if (SFX.pn) SFX.pn.pan.setTargetAtTime(Math.max(-.8, Math.min(.8, pan || 0)), t, .15);
      const rate = 1 + Math.max(-.05, Math.min(.05, (closing || 0) / 340)); SFX.wail.src.playbackRate.setTargetAtTime(rate, t, .3); SFX.yelp.src.playbackRate.setTargetAtTime(rate, t, .3);       // a touch of doppler
      return;
    }
    if (!siren) { const o = A.ctx.createOscillator(); o.type = 'square'; const f = A.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1400; const g = A.ctx.createGain(); g.gain.value = 0; o.connect(f); f.connect(g); g.connect(A.master); o.start(); siren = { o, g }; }
    siren.g.gain.setTargetAtTime(on ? .035 * near : 0, t, .2); siren.o.frequency.setTargetAtTime(on ? (Math.sin(t * 5.5) > 0 ? 960 : 720) : 600, t, .03);
  }
  function say(kind, vol = 1, pan = 0, force = false) {      // one line at a time; megaphone lines keep 5-9 s apart, radio lines 10 s
    if (lastP && lastP.onFoot && ['pull', 'warn', 'pit', 'box', 'block', 'taunt', 'goods'].includes(kind)) { if (!VO.foot) { VO.foot = ['bust1']; } kind = 'foot'; }      // phase 2: you are on foot, so no "stop the vehicle" lines
    const A = audio(); if (!A) return false; const radio = kind === 'spot' || kind === 'down' || kind === 'lost' || kind === 'goal' || kind === 'jump' || kind === 'up';
    if (!force && (SFX.sayT > 0 || (radio && SFX.radioT > 0))) return false;
    const list = (VO[kind] || []).filter(n => SFX.buf['cop_' + n] && n !== SFX.last); if (!list.length) return false; const n = list[Math.floor(Math.random() * list.length)], buf = SFX.buf['cop_' + n];
    const src = A.ctx.createBufferSource(); src.buffer = buf; const g = A.ctx.createGain(); g.gain.value = (radio ? .55 : .95) * vol; const pn = A.ctx.createStereoPanner ? A.ctx.createStereoPanner() : null;
    src.connect(g); if (pn) { pn.pan.value = Math.max(-.7, Math.min(.7, pan)); g.connect(pn); pn.connect(A.master); } else g.connect(A.master); src.start();
    SFX.last = n; SFX.sayT = buf.duration + (radio ? 1.5 : 4 + Math.random() * 4); if (radio) SFX.radioT = buf.duration + 10; if (deps.onLine) deps.onLine(kind, n, TXT[n], radio); return true;
  }
  // ---------- following a road route: nearest point first, then a look-ahead point that grows with speed, and how sharp the road bends further on ----------
  function closestOn(path, x, z) { let b = 0, bd = 1e18; for (let i = 0; i < Math.min(path.length, 60); i++) { const d = (path[i][0] - x) ** 2 + (path[i][1] - z) ** 2; if (d < bd) { bd = d; b = i; } } return b; }
  function follow(c) {
    const P = c.path; if (!P || !P.length) return null; const d2 = i => (P[i][0] - c.x) ** 2 + (P[i][1] - c.z) ** 2;
    while (c.pi < P.length - 1 && d2(c.pi + 1) <= d2(c.pi) + 1) c.pi++;
    const at = (look) => { let acc = 0, px = c.x, pz = c.z; for (let j = c.pi; j < P.length; j++) { acc += Math.hypot(P[j][0] - px, P[j][1] - pz); px = P[j][0]; pz = P[j][1]; if (acc >= look) return P[j]; } return P[P.length - 1]; };
    const t = at(5 + c.v * .4), far = at(16 + c.v * 1.1), wa = Math.atan2(-(far[0] - c.x), -(far[1] - c.z)); let bend = wa - c.th; bend = Math.abs(Math.atan2(Math.sin(bend), Math.cos(bend)));
    return [t[0], t[1], bend];
  }
  // ---------- the scripted chase (Dave): odd cops cut you off, even cops pursue where you will be ----------
  function aimPoint(c, P, d) {                    // where to route: pursuers lead you by up to 2.5 s; cutters go 50-70 m ahead of you on your way to the goal
    const sp = Math.hypot(P.vx, P.vz);
    if (!c.cut) { const t = Math.min(2.5, d / Math.max(c.v, 12)); return [P.x + P.vx * t, P.z + P.vz * t]; }
    if (W.goal) {                                  // the first junction on your way to the goal that this cop can reach before you (by any street): go and wait there
      const pn = nearestNode(P.x, P.z), gn = nearestNode(W.goal[0], W.goal[1]); route(pn, gn);
      const chain = []; let v = gn; while (v !== pn && prev[v] >= 0) { chain.push(v); v = prev[v]; } chain.reverse(); const pd = chain.map(n => dist[n]), p0 = Math.hypot(N[pn].x - P.x, N[pn].z - P.z);
      route(nearestNode(c.x, c.z), -1); const vc = POL.speed[Math.max(1, W.stars)] * 1.25 * VK * .7, vp = Math.max(sp, 10);
      for (let k = 0; k < chain.length; k++) { const n = chain[k], along = pd[k] + p0; if (along < 30) continue; if (along > 260) break; if (dist[n] / vc < along / vp - .4) { c.inode = n; return [N[n].x, N[n].z]; } }
    }
    c.inode = null; const ahead = 55 + (c.id % 3) * 12;
    if (W.goal) {                                  // a point that far along your road route to the goal (that is where you will be)
      const R = route(nearestNode(P.x, P.z), nearestNode(W.goal[0], W.goal[1])); let acc = 0, px = P.x, pz = P.z;
      for (const q of R) { acc += Math.hypot(q[0] - px, q[1] - pz); px = q[0]; pz = q[1]; if (acc >= ahead) return q; }
      if (R.length) return R[R.length - 1];
    }
    const ux = sp > 3 ? P.vx / sp : 0, uz = sp > 3 ? P.vz / sp : 0; return [P.x + ux * ahead, P.z + uz * ahead];
  }
  // round 59: who does what is decided by where each cop is (it used to be fixed by its number, so the roles were often empty): the nearest one behind you rams, the next
  // rides your back corner and PITs, one gets in front and brake-checks, the rest box you in beside you. Cops still far off: every other one cuts you off at a junction ahead.
  // Only `tokens` cops may strike at once; after a hit that cop backs off for a moment (W.grace, c.cool) so you can recover: hits come in a rhythm, not as a pile-on.
  function assign(P) {
    const th = P.th || 0, fx = -Math.sin(th), fz = -Math.cos(th), near = [], far = [];
    for (const c of cops) { if (!c.on || c.state !== 'CHASE' || c.blocking) { c.role = null; continue; } const ox = c.x - P.x, oz = c.z - P.z, d = Math.hypot(ox, oz); c.lon = ox * fx + oz * fz; (d < 42 ? near : far).push([d, c]); }
    near.sort((a, b) => a[0] - b[0]); far.sort((a, b) => a[0] - b[0]);
    if (W.stage != null && W.stage <= 3) {          // the pull-over ladder (phase 1): 1 = follow you, lights on; 2 = the nearest pulls alongside for a last warning; 3 = that one goes for the PIT, the rest still hold back
      // phase 1b (user: "cops getting very close without ramming for the first pull over"): 1 = one on your bumper, one right beside your door; 2 = one each side, squeezing; 3 = the nearest PITs
      near.forEach(([, c], k) => { const r = W.stage === 3 ? (k === 0 ? 'pit' : k === 1 ? 'escort' : 'tail') : W.stage === 2 ? (k < 2 ? 'escort' : 'tail') : (k === 1 ? 'escort' : 'tail'); if (r !== c.role) { c.role = r; c.side = 0; } c.cut = false; });
      for (const [, c] of far) { c.role = null; c.cut = false; } return;
    }
    const free = new Set(['ram', 'pit', 'front']);
    for (const [, c] of near) if ((c.pit > 0 && c.role === 'pit') || (c.brakeT > 0 && c.role === 'front')) free.delete(c.role);       // mid-move: keeps its job
    for (const [, c] of near) {
      if ((c.pit > 0 && c.role === 'pit') || (c.brakeT > 0 && c.role === 'front')) continue; c.cut = false;
      const pick = c.lon > 5 && free.has('front') ? 'front' : free.has('ram') && c.lon < 3 ? 'ram' : free.has('pit') ? 'pit' : free.has('front') ? 'front' : free.has('ram') ? 'ram' : 'flank';
      if (pick !== c.role) { c.role = pick; c.side = 0; } free.delete(pick);
    }
    far.forEach(([, c], k) => { c.role = null; c.cut = k % 2 === 1; });        // the nearest of the far ones keeps chasing from behind, the next one goes round to cut you off, and so on
  }
  function token(c, d) {                          // may this cop strike now?
    if (c.cool > 0 || W.grace > 0 || d > 40 || (W.stage != null && W.stage < 3)) { c.atk = false; return false; } if (c.atk) return true;
    let n = 0; for (const o of cops) if (o.on && o.atk && o.state === 'CHASE') n++; if (n < (W.stars >= 3 || W.force >= 3 ? 2 : 1)) c.atk = true; return c.atk;
  }
  function pack(c, P, d) {                        // close in (< 34 m), by role
    const role = c.role, th = P.th || 0, fx = -Math.sin(th), fz = -Math.cos(th), rx = Math.cos(th), rz = -Math.sin(th), sp = Math.hypot(P.vx, P.vz);
    const ox = c.x - P.x, oz = c.z - P.z, lon = ox * fx + oz * fz, lat = ox * rx + oz * rz, go = token(c, d);
    if (role === 'tail') return [P.x - fx * 5.6 + P.vx * .3, P.z - fz * 5.6 + P.vz * .3, sp + Math.max(-8, Math.min(9, (-5.6 - lon) * 1.6))];      // "pull over": sits behind you, lights and siren, no contact
    if (role === 'ram') {
      if (go) return [P.x - fx * 1.5 + P.vx * .25, P.z - fz * 1.5 + P.vz * .25, null];
      return [P.x - fx * 8 + P.vx * .3, P.z - fz * 8 + P.vz * .3, sp + Math.max(-7, Math.min(7, (-8 - lon) * 1.1))];        // waiting its turn: sits on your tail
    }
    if (role === 'pit' || role === 'flank' || role === 'escort') {
      if (!c.side) c.side = lat >= 0 ? 1 : -1;
      if (role !== 'pit') { for (const o of cops) if (o !== c && o.on && o.side === c.side && (o.role === 'pit' || (o.role === role && o.id < c.id))) { c.side = -c.side; break; } }       // one each side: not where the PIT car is, not where the other escort is
      if (c.pit > 0) return [P.x + P.vx * .12, P.z + P.vz * .12, sp + 6];                               // steer into you
      const back = role === 'pit' ? 1.4 : role === 'escort' ? .2 : -.6, out = role === 'pit' ? 2.9 : role === 'escort' ? (W.stage === 1 ? 2.75 : 2.5) : 3.6;      // escorts: door to door
      const gx = P.x + rx * c.side * out - fx * back + P.vx * .3, gz = P.z + rz * c.side * out - fz * back + P.vz * .3, gd = Math.hypot(gx - c.x, gz - c.z);
      if (role === 'pit' && go && Math.abs(lat) > 1.6 && Math.abs(lat) < 4.2 && lon > -3.8 && lon < .8 && sp > 6) { c.pit = .7; say('pit', .9); }        // alongside your back corner: go
      return [gx, gz, sp + Math.max(-6, Math.min(9, gd * 1.4))];
    }
    if (role === 'front') {
      if (c.brakeT > 0) return [P.x + fx * 30, P.z + fz * 30, Math.max(0, sp - 12)];                     // in front of you: stand on the brakes
      if (go && lon > 5 && lon < 16 && Math.abs(lat) < 2.2) { c.brakeT = 1.6; c.cool = 3.5; c.atk = false; }
      return [P.x + fx * 11 + P.vx * .4, P.z + fz * 11 + P.vz * .4, sp + 8];
    }
    return null;
  }
  function block(c, P, d, dt) {                   // a cutter that got in front of you: park across your path (the lane you are coming down) until you are past
    const sp = Math.hypot(P.vx, P.vz), ux = sp > 2 ? P.vx / sp : 0, uz = sp > 2 ? P.vz / sp : 0, ahead = (c.x - P.x) * ux + (c.z - P.z) * uz, side = Math.abs((c.x - P.x) * uz - (c.z - P.z) * ux);
    if (c.blocking) { c.holdT = (c.holdT || 0) + dt; if (ahead < -4 || d > 160 || c.holdT > 10) { c.blocking = false; c.inode = null; c.path = null; return false; } return true; }
    if (c.inode != null && Math.hypot(N[c.inode].x - c.x, N[c.inode].z - c.z) < 8) {     // made it to the junction first: park across the road you are coming down
      const ix = N[c.inode].x - P.x, iz = N[c.inode].z - P.z, il = Math.hypot(ix, iz) || 1; c.bx = N[c.inode].x; c.bz = N[c.inode].z; c.bth = Math.atan2(-iz / il, ix / il); c.blocking = true; c.holdT = 0; say('block'); return true;
    }
    if (sp > 6 && ahead > 12 && ahead < 45 && side < 9) {
      c.bx = P.x + ux * ahead; c.bz = P.z + uz * ahead; c.blocking = true; c.holdT = 0; c.bth = Math.atan2(-uz, ux);   // stop on your line, turned across it
      return true;
    }
    return false;
  }
  function hitYou(c, P, d, fx, fz) {             // a cop running into your car: momentum into you (and spin from where it lands: a hit on your back corner spins you, a PIT)
    const now = performance.now(); if (P.air || (c.ramT || 0) > now || d > (c.dims[0] + P.L) / 2 + .5 || (W.stage != null && W.stage < 3)) return;
    const nx = (P.x - c.x) / (d || 1), nz = (P.z - c.z) / (d || 1), vc = (fx * c.v - P.vx) * nx + (fz * c.v - P.vz) * nz; if (vc < 2.5) return;
    const mc = c.col.mass || 2500, mp = playerMass ? playerMass() : 2500, J = vc * 1.25 * mc * mp / (mc + mp), dvp = J / mp;
    const rx = (c.x - P.x) * .5, rz = (c.z - P.z) * .5, I = mp * ((P.L || 4.5) ** 2 + (P.W || 1.9) ** 2) / 12;
    let dw = (rz * nx * J - rx * nz * J) / I * (c.pit > 0 ? 2.2 : 1);           // torque about your centre (the PIT turns it up)
    dw = Math.max(-4.5, Math.min(4.5, dw)); if (ram) ram(nx * dvp, nz * dvp, dw, Math.min(14, dvp * 1.6));
    c.v = Math.max(0, c.v - J / mc); c.ramT = now + 450; c.pit = 0; c.cool = 2.2 + Math.random(); c.atk = false; W.grace = Math.min(1.6, .5 + dvp * .12);      // round 59: that cop backs off, nobody else strikes for a moment
  }
  function shove(c, nx, nz, fx, fz) {             // a cop at speed knocks traffic out of its way: sideways (away from its nose) and a little forward
    const rx = -fz, rz = fx, reach = c.dims[0] / 2 + 2.6, now = performance.now();
    for (const B of colliders) {
      if (!B.ai || !B.push || Math.abs(B.cx - nx) > 6 || Math.abs(B.cz - nz) > 6) continue; const ox = B.cx - nx, oz = B.cz - nz;
      if (Math.hypot(ox, oz) > reach || ox * fx + oz * fz < -1 || (B.shoveT || 0) > now) continue;
      const side = Math.sign(ox * rx + oz * rz) || 1, k = Math.min(30, Math.max(5, c.v)) * .35;
      B.push((fx * .4 + rx * side) * k, (fz * .4 + rz * side) * k, side * .8); B.shoveT = now + 350; c.v *= .9;
    }
  }
  // ---------- step ----------
  let spawnT = 0, blockT = 0, flashT = 0, assignT = 0, hadStars = 0, airT = 0; var lastP = null;
  function step(dt, P) {                            // P: player {x, z, vx, vz, th, L, W, foot}
    lastP = P;
    pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); frustum.setFromProjectionMatrix(pm); const cme = camera.matrixWorld.elements, camR = [cme[0], cme[2]];      // the camera's right (x, z), for stereo
    if (W.probation > 0) W.probation -= dt;
    const smart = (W.force > 0 || W.stars >= 2) && !P.auto, psp = Math.hypot(P.vx, P.vz);      /* round 72: on autodrive (P.auto) the police only follow: no tactics, no ramming, no roadblocks, no arrest */        // round 59: the mission's tactics (lead, cut off, pack roles, shove traffic) in free roam too from 2 stars
    W.grace = Math.max(0, (W.grace || 0) - dt); SFX.sayT -= dt; SFX.radioT -= dt; assignT -= dt; if (assignT <= 0) { assignT = .5; assign(P); }
    if (W.stars > 0 && !hadStars) { SFX.chase = 0; say(W.goal ? 'goal' : 'spot'); } else if (W.stars > hadStars && hadStars > 0) say('up'); if (!W.stars && hadStars && !W.bustedNow) say('lost', 1, 0, true); hadStars = W.stars; W.bustedNow = false;
    if (W.stars > 0) { SFX.chase += dt; if (P.air) { airT += dt; if (airT > .5 && airT - dt <= .5) say('jump'); } else airT = 0; }
    flashT += dt; const ph = Math.floor(flashT * 6) % 2;
    // spawn / despawn
    spawnT -= dt; blockT -= dt;
    const want = W.force > 0 ? W.force : W.probation > 0 ? 0 : POL.maxCops[W.stars];
    W.resp = Math.max(0, W.resp - dt); const scripted = W.force > 0 || W.lock, hunt = scripted || W.unseen < 1 || W.resp > 0, search = !scripted && W.unseen > 2;      /* round 64: out of sight (no car within seeR) = no new cars near you, and the ones left search at a slower pace */
    let active = 0; for (const c of cops) if (c.on && c.state !== 'WRECKED' && c.state !== 'LEAVE') active++;
    if (spawnT <= 0) {
      spawnT = 1.2;
      if (active < want && hunt) { const c = cops.find(c => !c.on); if (c) spawn(c, P, false); }
      if (W.stars >= 3 && blockT <= 0 && W.probation <= 0 && !P.auto && (scripted || W.unseen < 1) && (W.stage == null || W.stage >= 4)) { blockT = 22; let k = 0; for (const c of cops) if (!c.on && k < 2 && spawn(c, P, true)) { k++; if (k === 2) { const a = cops.find(o => o.on && o.state === 'BLOCK' && o !== c); if (a) { c.x = a.x + Math.cos(a.th) * 4.6; c.z = a.z - Math.sin(a.th) * 4.6; c.th = a.th; } } } }
      for (const c of cops) {
        if (!c.on) continue; const d = Math.hypot(c.x - P.x, c.z - P.z), vis = onScreen(c.x, c.z); c.off = vis ? 0 : c.off + 1.2;
        if ((c.state === 'WRECKED' || c.state === 'LEAVE' || c.state === 'BLOCK' || W.stars === 0) && !vis && c.off > 2 && d > 40) despawn(c);
        else if (active > want && c.state === 'CHASE' && W.probation > 0) c.state = 'LEAVE';
        else if (c.state === 'CHASE' && !vis && d > (W.force > 0 ? 110 : 170)) despawn(c);        // scripted chase: a cop left far behind comes back ahead of you (respawned next round)
      }
    }
    let nearest = 1e9, seen = false, pinning = false;
    for (const c of cops) {
      if (!c.on) continue;
      const dx = P.x - c.x, dz = P.z - c.z, d = Math.hypot(dx, dz); if (c.state !== 'WRECKED') { nearest = Math.min(nearest, d); if (d < POL.seeR) seen = true; }
      if (c.state === 'WRECKED' && c.fly) {            // slammed (phase 1): thrown sideways, spinning, rolls onto its roof
        const F = c.fly; F.t += dt; const k = Math.exp(-2.2 * dt); F.vx *= k; F.vz *= k; const q = pushCircle(c.x + F.vx * dt, c.z + F.vz * dt, 1.5, B => B === c.col || B.water || B.ai); if (Math.abs(q[0] - c.x - F.vx * dt) + Math.abs(q[1] - c.z - F.vz * dt) > .05) { F.vx *= -.3; F.vz *= -.3; }
        c.x = q[0]; c.z = q[1]; c.th += F.w * dt; F.w *= Math.exp(-1.6 * dt); F.roll = Math.min(Math.PI, F.roll + F.rw * dt); if (F.t > 2.2 && F.roll >= Math.PI) { c.rollEnd = Math.PI * F.side; c.fly = null; } else c.rollNow = F.roll * F.side;
        c.v = 0;
      }
      else if (c.state === 'WRECKED' || c.state === 'BLOCK') { c.v = 0; }
      else {
        // target: the player directly when close, else the next point on a road route
        let pk = null, vto = null; c.pit = Math.max(0, (c.pit || 0) - dt); c.brakeT = Math.max(0, (c.brakeT || 0) - dt); c.cool = Math.max(0, (c.cool || 0) - dt); if (c.atk && (d > 44 || !c.role || c.state !== 'CHASE')) c.atk = false;
        let corner = 0, tx = P.x + P.vx * Math.min(1.2, d / 25), tz = P.z + P.vz * Math.min(1.2, d / 25);
        if (c.state === 'LEAVE') { tx = c.x - dx; tz = c.z - dz; }
        else if (smart && c.cut && c.state === 'CHASE' && block(c, P, d, dt)) { tx = c.bx; tz = c.bz; }
        else if (smart && d < 34 && c.state === 'CHASE' && c.role && P.th !== undefined && (pk = pack(c, P, d))) { tx = pk[0]; tz = pk[1]; vto = pk[2]; }
        else if (d > 22) {
          c.repath -= dt;
          if (!c.path || c.repath <= 0) { const A = smart ? aimPoint(c, P, d) : [P.x, P.z]; c.path = routeTo(c.x, c.z, A[0], A[1]); c.pi = closestOn(c.path, c.x, c.z); c.repath = 1.2; }
          const E = c.path && c.path.length ? c.path[c.path.length - 1] : null;
          if (!(E && d < 90 && Math.hypot(E[0] - c.x, E[1] - c.z) < 14)) { const f = follow(c); if (f) { tx = f[0]; tz = f[1]; corner = f[2]; } }      // phase 2: at the road point nearest you and you are still far off (a parking lot, a lawn): leave the road and come straight at you
        }
        let want_ = Math.atan2(-(tx - c.x), -(tz - c.z)); if (c.blocking && Math.hypot(c.bx - c.x, c.bz - c.z) < 4) want_ = c.bth; let da = want_ - c.th; da = Math.atan2(Math.sin(da), Math.cos(da));
        if (c.rev > 0) {                          // backing off a wall like a driver: reverse, the nose swinging toward where it wants to go
          c.rev -= dt; c.v += Math.max(-14 * dt, Math.min(14 * dt, -7 - c.v)); c.th += Math.sign(da) * 1.3 * dt;
        } else {
        const turn = Math.min(3.2, 20 / Math.max(c.v, 4)) * Math.min(1, .3 + c.v / 6);   /* every cop drives like the mission's (round 59): as hard as ~20 m/s2 of grip allows, slowing for the bend ahead */ c.th += Math.max(-turn * dt, Math.min(turn * dt, da));    // scripted chase: turns as hard as ~20 m/s2 of grip allows
        if (c.blocking) { c.v += Math.max(-14 * dt, Math.min(9 * dt, (Math.hypot(c.bx - c.x, c.bz - c.z) > 2 ? 8 : 0) - c.v)); }
        // top speed: the mission's cops are faster than your car; free-roam cops are a little slower than you flat out (they win in corners and traffic), and every cop
        // left behind gets a catch-up boost that fades as it closes in (up to +35 % beyond 110 m)
        const ram = W.stars >= 2 && d < 30, catchUp = 1 + .35 * Math.max(0, Math.min(1, (d - 50) / 60)), vmax = POL.speed[Math.max(1, W.stars)] * (W.force ? 1.25 * VK : VK) * (search ? POL.searchK : catchUp);
        let vt = vto != null ? Math.min(vto, POL.speed[4] * 1.25 * VK) : vmax * (1 - .7 * Math.min(1, Math.max(corner, Math.abs(da) * .8) / 1.4)); if (c.blocking) vt = Math.hypot(c.bx - c.x, c.bz - c.z) > 2 ? 9 : 0; if (!ram && d < 9 && c.state !== 'LEAVE') vt = Math.min(vt, psp + 1); if (P.auto && d < 20 && c.state !== 'LEAVE') vt = Math.min(vt, Math.max(0, psp - 1.5) * Math.min(1, (d - 9) / 8 + .2)); if (P.flee && c.state !== 'LEAVE') vt = d < 15 ? (psp < 5 ? -5 : 0) : Math.min(vt, Math.max(8, psp * .72));      /* round 72: the autodrive is running from them: the ones around it back off to let it out, and none can keep up with it */     // 1 star: tail you; 2+: ram
        if (smart && !c.atk && d < 16 && psp < 9 && !c.blocking && c.state === 'CHASE') vt = Math.min(vt, psp + 5);      // you are crawling (just crashed): no free hits from cops whose turn it is not
        for (const o of cops) {                       // room for each other: do not run into the back of another cop, and steer a little apart
          if (o === c || !o.on || o.state === 'WRECKED') continue; const ox = o.x - c.x, oz = o.z - c.z, od = Math.hypot(ox, oz); if (od > 9 || od < .01) continue;
          const fwd = ox * -Math.sin(c.th) + oz * -Math.cos(c.th), sid = ox * Math.cos(c.th) - oz * Math.sin(c.th);
          if (fwd > 0 && fwd < 8 && Math.abs(sid) < 2.1 && o.state !== 'BLOCK') vt = Math.min(vt, Math.max(0, o.v - 1));
          if (od < 5 && !(c.rev > 0)) c.th -= Math.sign(sid || (c.id - o.id)) * .5 * dt * (1 - od / 5);
        }
        c.v += Math.max(-14 * dt, Math.min(9 * dt, vt - c.v));
        }
        const fx = -Math.sin(c.th), fz = -Math.cos(c.th); let nx = c.x + fx * c.v * dt, nz = c.z + fz * c.v * dt;
        if ((W.force > 0 || W.stars >= 2) && P.th !== undefined && !P.auto) hitYou(c, P, d, fx, fz);                // ramming: checked before the push-out below, which would stop the cop at your bumper
        const plough = smart; if (plough && c.v > 2) shove(c, nx, nz, fx, fz);
        const q = pushCircle(nx, nz, 1.5, B => B === c.col || B.water || (plough && B.ai)); if (inWater && inWater(nx, nz)) c.v = Math.min(c.v, 6.5);      /* water: they wade in after you at a crawl; scripted chase: traffic does not stop a cop, it gets shoved aside */
        if (Math.abs(q[0] - nx) + Math.abs(q[1] - nz) > .03) { c.v *= .85; c.stuck += dt; } else c.stuck = Math.max(0, c.stuck - dt);      // (round 61: this line had been swallowed by the comment above, so a wedged cop never backed off)
        if (c.stuck > (plough ? .6 : 1.5)) { if (plough) c.rev = 1.1; else c.th += Math.PI * .6; c.stuck = 0; c.path = null; }     // wedged on a wall: back off (scripted chase: reverse out), else turn away
        c.x = q[0]; c.z = q[1];
        if (d < (c.dims[0] + P.L) / 2 + .6) { if (!W.force && W.stars < 2) c.v = Math.min(c.v, 2); if (Math.hypot(P.vx, P.vz) < 1 && d < (c.dims[0] + P.L) / 2 + .3) pinning = true; }
        if (W.stage != null && W.stage >= 1 && W.stage <= 2 && psp < 1.5 && d < 16 && c.state === 'CHASE') pinning = true;
        if (!W.force && !W.lock && !P.onFoot && psp < 1 && d < 9 && Math.abs(c.v) < 2.5 && c.state === 'CHASE') pinning = true;      // round 64: stopped in your car with a police car pulled up beside you = an arrest (it used to need bumper contact, so you could sit there for ever)       // you pulled over: that is an arrest
      }
      // round 59: the car body shows what it is doing: the tail steps out in hard turns, it leans away from the turn and dips under braking (the collider keeps the true heading)
      { const wv = c.state === 'WRECKED' || c.state === 'BLOCK' ? 0 : ((c.th - (c.th0 === undefined ? c.th : c.th0) + Math.PI) % (2 * Math.PI) - Math.PI) / dt, lat = wv * c.v; c.th0 = c.th;
        c.slipV = (c.slipV || 0) + (Math.max(-.3, Math.min(.3, lat * .011)) - (c.slipV || 0)) * (1 - Math.exp(-5 * dt)); c.rollV = (c.rollV || 0) + (Math.max(-.07, Math.min(.07, -lat * .0035)) - (c.rollV || 0)) * (1 - Math.exp(-7 * dt));
        const acc = (c.v - (c.v0 === undefined ? c.v : c.v0)) / dt; c.v0 = c.v; c.dipV = (c.dipV || 0) + (Math.max(-.045, Math.min(.03, acc * .003)) - (c.dipV || 0)) * (1 - Math.exp(-6 * dt)); }
      placeOnGround(c.g, c.x, c.z, c.th + (c.slipV || 0)); c.g.rotation.z += c.rollV || 0; c.g.rotation.x += c.dipV || 0;
      if (c.state === 'WRECKED' && (c.fly || c.rollEnd)) { const r = c.fly ? c.rollNow : c.rollEnd, H = 1.45; c.g.rotation.z += r; c.g.position.y += Math.abs(Math.sin(r)) * c.dims[1] * .5 + (1 - Math.cos(r)) * H * .5 + (c.fly ? Math.max(0, Math.sin(Math.min(1, c.fly.t / .7) * Math.PI)) * 1.1 : 0); }
      const Q = carPoly(c.x, c.z, c.th, c.dims); for (let k = 0; k < 4; k++) { c.col.poly[k][0] = Q[k][0]; c.col.poly[k][1] = Q[k][1]; }
      c.col.cx = c.x; c.col.cz = c.z; c.col.r = Math.hypot(c.dims[0], c.dims[1]) / 2 + .2; c.col.vx = -Math.sin(c.th) * c.v; c.col.vz = -Math.cos(c.th) * c.v;
    }
    // losing them / getting busted
    if (P.inside) { pinning = false; seen = seen || nearest < 120; } if (P.auto) pinning = false;
    if (W.shots && P.onFoot) pinning = false;                             // phase 2: you shot someone, so on foot they shoot back instead of arresting you (footcops.js)      // phase 2: you are inside a shop, they wait outside (no arrest through the wall)
    if (W.stars > 0) {
      W.unseen = seen || W.lock ? 0 : W.unseen + dt; const need = POL.loseT[W.stars], was = W.losing; W.losing = W.unseen > .7; W.lose = Math.min(1, W.unseen / need); if (W.losing !== was && onStars) onStars(W);
      if (W.unseen > need) { W.unseen = 0; W.losing = false; W.lose = 0; W.heat = 0; setStars(0); if (onStars) onStars(W); }                 /* round 64, like GTA: far enough from every police car for long enough and the whole wanted level goes (the stars blink while it counts) */
      W.bust = pinning ? W.bust + dt : Math.max(0, W.bust - dt * 2); if (W.bust > POL.bustTime) { W.bust = 0; W.bustedNow = true; say('bust', 1, 0, true); if (onBusted) onBusted(); clear(); }
    }
    { let nc = null; for (const c of cops) if (c.on && c.state !== 'WRECKED' && (!nc || Math.hypot(c.x - P.x, c.z - P.z) < Math.hypot(nc.x - P.x, nc.z - P.z))) nc = c;
      let pan = 0, closing = 0; if (nc) { const ox = nc.x - P.x, oz = nc.z - P.z, d = Math.hypot(ox, oz) || 1; pan = (ox * camR[0] + oz * camR[1]) / Math.max(d, 12); closing = -((-Math.sin(nc.th) * nc.v - P.vx) * ox + (-Math.cos(nc.th) * nc.v - P.vz) * oz) / d; }
      sirenOn(W.stars > 0 && nearest < 120, Math.max(.15, 1 - nearest / 120), pan, closing);
      if (W.stars > 0 && nc && nc.state === 'CHASE' && nearest < 48 && SFX.sayT <= 0) say(W.stage === 2 ? 'warn' : W.stage === 1 ? 'pull' : W.goal && SFX.chase > 20 && Math.random() < .3 ? 'goods' : SFX.chase > 14 && Math.random() < .4 ? 'taunt' : 'pull', Math.max(.35, 1 - nearest / 60), pan); }
  }
  function ladder(n) { if (n === W.stage) return; const up = n != null && (W.stage == null || n > W.stage); W.stage = n; assignT = 0; if (up && n === 2) say('warn', 1, 0, true); else if (up && n === 4) say('box', 1, 0, true); }
  // SLAM (phase 1): the cop beside you. Returns the cop a slam would hit (within `reach` m to the side and `lon` m fore / aft), nearest first, with which side it is on
  function beside(P, reach = 5.2, lonMax = 4.4) {
    const th = P.th || 0, fx = -Math.sin(th), fz = -Math.cos(th), rx = Math.cos(th), rz = -Math.sin(th); let best = null;
    for (const c of cops) { if (!c.on || c.state === 'WRECKED') continue; const ox = c.x - P.x, oz = c.z - P.z, lon = ox * fx + oz * fz, lat = ox * rx + oz * rz; if (Math.abs(lon) > lonMax || Math.abs(lat) < 1.0 || Math.abs(lat) > reach) continue; if (!best || Math.abs(lat) < Math.abs(best.lat)) best = { c, lat, side: lat > 0 ? 1 : -1 }; }
    return best;
  }
  function slam(c, P, side) {                     // totalled: wrecked on the spot and thrown off to that side, spinning, onto its roof
    if (!c.on || c.state === 'WRECKED') return false; const th = P.th || 0, rx = Math.cos(th), rz = -Math.sin(th), sp = Math.hypot(P.vx, P.vz);
    wreck(c); c.fly = { t: 0, vx: rx * side * (11 + sp * .15) + P.vx * .75, vz: rz * side * (11 + sp * .15) + P.vz * .75, w: side * (5 + Math.random() * 3), roll: 0, rw: 4.6, side }; c.rollEnd = 0; W.grace = 1.5;
    if (W.stage != null && W.stage < 3) ladder(3);      // you just wrecked a police car: the polite part is over
    return true;
  }
  function force(n) { W.force = n; if (n > 0) setStars(Math.min(4, Math.max(2, n))); spawnT = Math.min(spawnT, .2); if (onStars) onStars(W); }
  function lock(on) { W.lock = on; }
  function goal(x, z) { W.goal = x == null ? null : [x, z]; }
  function shut(set, closed) { SHUT = set; CLOSED = closed || null; }
  function blowUp(x, z, r) {                      // a rocket blast: every cop car inside r is wrecked (and thrown a little)
    let n = 0; for (const c of cops) { if (!c.on || c.state === 'WRECKED') continue; const d = Math.hypot(c.x - x, c.z - z); if (d > r) continue; const k = (r - d) / r; c.x += (c.x - x) / (d || 1) * k * 2.5; c.z += (c.z - z) / (d || 1) * k * 2.5; c.th += (Math.random() - .5) * 2 * k; wreck(c); n++; }
    return n;
  }
  return { cops, step, crime, clear, force, lock, goal, shut, blowUp, W, POL, say, SFX, ladder, beside, slam };
}
