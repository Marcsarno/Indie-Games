// Phase 4 (round 63): the jobs. Ten missions in order; number 1 is the Dave delivery (dave.js), 2-10 are lists of steps run by this file.
// A job = { id, name, from, text (the message that offers it), pay, as (character index it starts as), steps: [...] }.
// Step kinds (see STEPS): goto, rob, leave, lose, steal, ride, deliver, checkpoints, runner, hold, survive, wreck, partner, switch, call.
// The JOBS button (top left) opens the list; a finished job can be replayed for a quarter of the pay. Progress is kept in localStorage.
// Busted or wasted during a job fails it. Everything the jobs need from the page comes in through D.
export const JOBT = { replay: .25, ringR: 4.5, runnerLose: 260, runnerLoseT: 14, runnerMeet: 75, mailPace: 14, mailPlus: 12, blast: 4, emp: 3, runnerHurt: .7 };      // round 66: the runner can only 'get away' once you have been within runnerMeet m of it; the mail clock = real road distance / mailPace + mailPlus s; a rocket / EMP takes that many squares off a runner; ramming a runner costs your car only runnerHurt of a normal crash

export function createJobs(D) {
  const { THREE, scene, world, game, cops, rob, CHARS, groundH, banner } = D;
  const shop = id => rob.shops.find(s => s.id === id), HOME = [world.home.at[0] + world.home.dir[0] * 4.8, world.home.at[1] + world.home.dir[1] * 4.8],      /* round 67: the job ring is at the kerb in front of the house (it was on the lawn) */ MAACO = world.garage.at, LM = n => { const l = world.landmarks.find(q => q[0] === n); return [l[1], l[2]]; };
  const nodeNear = (x, y) => { let b = null, bd = 1e18; for (const n of D.graph.nodes) { const d = (n.x - x) ** 2 + (n.y - y) ** 2; if (d < bd) { bd = d; b = n; } } return [b.x, b.y]; };
  const NADJ = D.graph.nodes.map(() => []); D.graph.edges.forEach(e => { NADJ[e.a].push([e.b, e.L]); NADJ[e.b].push([e.a, e.L]); });
  const nodeIdx = (x, y) => { let b = 0, bd = 1e18; D.graph.nodes.forEach((n, i) => { const d = (n.x - x) ** 2 + (n.y - y) ** 2; if (d < bd) { bd = d; b = i; } }); return b; };
  function roadLen(a, b) {                           // metres by road from near a to near b (Blender x, y)
    const s = nodeIdx(a[0], a[1]), g = nodeIdx(b[0], b[1]), dist = new Map([[s, 0]]), open = [[0, s]]; const N = D.graph.nodes, off = Math.hypot(N[s].x - a[0], N[s].y - a[1]);
    while (open.length) { let k = 0; for (let i = 1; i < open.length; i++) if (open[i][0] < open[k][0]) k = i; const [d, u] = open.splice(k, 1)[0]; if (u === g) return d + off; if (d > (dist.get(u) ?? 1e18)) continue;
      for (const [v, L] of NADJ[u]) if (d + L < (dist.get(v) ?? 1e18)) { dist.set(v, d + L); open.push([d + L, v]); } }
    return Math.hypot(b[0] - a[0], b[1] - a[1]) * 1.4;
  }
  const KEY = 'gtcc-jobs-' + world.name; let done = []; try { if (!/[?&]fresh/.test(location.search)) done = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { /* ok */ }
  const saveDone = () => { if (D.noSave && D.noSave()) return; try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) { /* ok */ } };
  // ---------- the ten jobs ----------
  const S711 = shop('711'), SCVS = shop('cvs'), SMCD = shop('mcd'), TRASH = (() => { const t = LM('Trash Mountain'); let b = t, bd = 1e18; for (const e of D.graph.edges) for (const p of e.pts) { const d = (p[0] - t[0]) ** 2 + (p[1] - t[1]) ** 2; if (d < bd) { bd = d; b = [p[0], p[1]]; } } return b; })(), door = s => [s.door[0], s.door[1]], out = s => [s.out[0], s.out[1]], pick = s => [s.out[0] + (s.out[0] - s.door[0]) * 2.5, s.out[1] + (s.out[1] - s.door[1]) * 2.5];      // pick: where a car pulls up for someone at the door (6.5 m out from the shop front, on the tarmac)
  const JOBS = [
    { id: 'dave', n: 1, name: 'Groceries for Dave', from: 'Dave', text: 'Dave is hungry. Pick his groceries up at Publix and get them to his house.', pay: 0, dave: true },
    { id: 'slush', n: 2, name: 'Slush Fund', from: 'Chris', text: 'The 7-Eleven by my spot keeps a fat register. Walk in, pull the gun, keep it on the cashier. Then lose the cops.', pay: 800, steps: [
      { t: 'goto', at: out(S711), txt: 'Go to the 7-Eleven' }, { t: 'rob', shop: '711', txt: 'Hold up the 7-Eleven and take the bag' }, { t: 'leave', txt: 'Get out' }, { t: 'lose', txt: 'Lose the police to keep the cash', sub: 'Get well away from them until the stars stop blinking. Or respray at Maaco' }] },
    { id: 'repo', n: 3, name: 'Repo Man', from: 'Aaron', text: 'A guy at the casino owes me. His blue muscle car is in the car park. Take it to Maaco in one piece.', pay: 1500, steps: [
      { t: 'steal', name: 'job_muscle', kind: 'muscle', color: '#2a55c8', at: [226, 400, 180], txt: 'Take the blue muscle car at the casino' }, { t: 'call', fn: J => { D.setHp(100); cops.crime('job', 4); } },
      { t: 'deliver', name: 'job_muscle', at: MAACO, minHp: 45, txt: 'Drive it to Maaco. Keep it in one piece', sub: 'Car health must stay above 45%' }, { t: 'call', fn: () => { cops.clear(); } }] },
    { id: 'mail', n: 4, name: 'Special Delivery', from: 'Dave', text: 'The mailman quit and my packages are stuck. His truck is at Publix. Hit every stop before the clock runs out.', pay: 2000, steps: [
      { t: 'steal', name: 'job_mail', kind: 'mailtruck', color: '#f4f4f2', at: [226, 588, 90], txt: 'Get in the mail truck at Publix' },
      { t: 'checkpoints', name: 'job_mail', pts: [[250, 520], [330, 330], [430, 250], [620, 330], [620, 520], [520, 710], [330, 710], [250, 620]], pace: 10.5, txt: 'Hit every stop' }] },
    { id: 'pharm', n: 5, name: 'Pharmacy Run', from: 'Aaron', text: 'CVS keeps real money up front. Too big for one. Pick up me or Chris first, then hit it and get home with the bag.', pay: 3000, steps: [
      { t: 'partner', txt: 'Pick up a partner', sub: 'One of the other two. The map shows the nearest' }, { t: 'goto', at: out(SCVS), txt: 'Go to the CVS' }, { t: 'rob', shop: 'cvs', txt: 'Hold up the CVS and take the bag' }, { t: 'leave', txt: 'Get out' },
      { t: 'call', fn: () => { cops.crime('job', 8); cops.lock(true); } }, { t: 'goto', at: HOME, r: 6, txt: 'Get home with the bag', sub: 'The police will not give up' }, { t: 'call', fn: () => { cops.lock(false); cops.clear(); } }, { t: 'lose', txt: 'Home free' }],
      cps: [{ i: 4, pre: m => [{ t: 'call', fn: () => { D.putFoot(out(SCVS)[0], -out(SCVS)[1]); rob.give(m.loot || 600); } }] }] },
    { id: 'ice', n: 6, name: 'Ice Cold', from: 'Chris', text: 'The ice cream guy has been skimming. He is out on his round. Run him off the road: ram him until the truck quits.', pay: 4000, steps: [
      { t: 'runner', kind: 'icecream', color: '#f6f2ea', from: [430, 620], speed: 13, hp: 8, txt: 'Ram the ice cream truck until it stops' }] },
    { id: 'fleet', n: 7, name: 'Fleet Week', from: 'Aaron', text: 'They impounded my Tesla last month. Wreck five police cars. Slam them, shoot them, I do not care.', pay: 6000, steps: [
      { t: 'call', fn: () => { cops.crime('job', 8); } }, { t: 'wreck', n: 5, time: 240, stars: 3, txt: 'Wreck 5 police cars' }, { t: 'lose', txt: 'Now lose them', sub: 'Get well away from them until the stars stop blinking. Or respray at Maaco' }] },
    { id: 'getaway', n: 8, name: 'Getaway Driver', from: 'Aaron', two: true, text: 'Two of us this time. You hit the McDonald\'s. When it goes loud I come and get you. You will be driving as me.', pay: 8000, as: 0, keep: true, steps: [
      { t: 'goto', at: out(SMCD), txt: 'Marc: go to the McDonald\'s' }, { t: 'rob', shop: 'mcd', txt: 'Marc: hold it up and take the bag' }, { t: 'leave', txt: 'Marc: get out' },
      { t: 'call', fn: J => { cops.lock(false); cops.clear(); cops.lock(true); rob.hold(true); banner('BOXED IN'); const pk = pick(SMCD), M = CHARS[0].person, o = out(SMCD);      /* round 68: two patrol cars pin Marc at the door; nobody is after Aaron yet (the wanted level is held at nought until the pick-up) */
          [[-5.5, 1.5, .5], [5.5, 1.2, -.5]].forEach(([dx, dy, a], k) => { D.spawnCar('job_cop' + k, 'police', '#ffffff', pk[0] + dx, -(pk[1] + dy), -Math.PI / 2 + a); if (!J.cars.includes('job_cop' + k)) J.cars.push('job_cop' + k); });
          if (M.root.parent !== scene) scene.attach(M.root); M.root.position.set(o[0], groundH(o[0], -o[1]), -o[1]); M.root.visible = true; } },
      { t: 'switch', to: 1, txt: 'They have Marc boxed in. Switching to Aaron' }, { t: 'call', fn: () => { D.play(CHARS[0].person, 'handsup'); } }, { t: 'ride', ride: 'hero_tesla', txt: 'Aaron: get in the Tesla', sub: 'Nobody is looking for you yet' },
      { t: 'goto', at: pick(SMCD), r: 6, time: 75, drive: true, txt: 'Aaron: pick Marc up at the McDonald\'s', fail: 'Marc was arrested' }, { t: 'call', fn: () => { CHARS[0].person.root.visible = false; cops.lock(false); cops.crime('job', 8); cops.lock(true); banner('MARC IS IN. GO'); } },
      { t: 'goto', at: HOME, r: 6, drive: true, txt: 'Get home', sub: 'Marc and the bag are in the car. Now they want you too' }, { t: 'call', fn: () => { cops.lock(false); cops.clear(); rob.hold(false); } }, { t: 'lose', txt: 'Home free' }],
      cps: [{ i: 3, pre: m => [{ t: 'call', fn: () => { D.putFoot(out(SMCD)[0], -out(SMCD)[1]); rob.give(m.loot || 450); } }] },
        { i: 8, as: 1, pre: m => [{ t: 'call', fn: () => { const M = CHARS[0].person, o = out(SMCD); if (M.root.parent !== scene) scene.attach(M.root); M.root.position.set(o[0], groundH(o[0], -o[1]), -o[1]); M.root.visible = true; D.play(M, 'idle'); rob.hold(true); rob.give(m.loot || 450); { const pk = pick(SMCD); D.putCar(pk[0], -pk[1], -Math.PI / 2); } } }] }] },
    { id: 'decoy', n: 9, name: 'Decoy', from: 'Chris', two: true, text: 'I drag every cop in town up Trash Mountain on the bike. While they are busy, Marc cleans out the CVS. You play both of us.', pay: 12000, as: 2, keep: true, steps: [
      { t: 'ride', ride: 'hero_moto', txt: 'Chris: get on the bike' }, { t: 'call', fn: () => { cops.crime('job', 4); cops.lock(true); } },      /* round 68: was four stars and a ring 110 m off any road at the top of the hill; the bike lasted 13 s */
      { t: 'goto', at: TRASH, r: 16, drive: true, txt: 'Chris: lead them out to Trash Mountain', sub: 'One hit stops the bike. Stay ahead of them' }, { t: 'switch', to: 0, txt: 'They followed. Switching to Marc' },
      { t: 'call', fn: () => { cops.clear(); cops.force(0); } }, { t: 'rob', shop: 'cvs', time: 150, txt: 'Marc: rob the CVS before they come back', fail: 'The police came back' }, { t: 'leave', txt: 'Marc: get out' },
      { t: 'call', fn: () => { cops.lock(false); cops.crime('job', 8); cops.lock(true); banner('THEY FIGURED IT OUT'); } }, { t: 'goto', at: HOME, r: 6, txt: 'Marc: get home with the bag' }, { t: 'call', fn: () => { cops.lock(false); cops.clear(); } }, { t: 'lose', txt: 'Home free' }],
      cps: [{ i: 4, as: 0, pre: () => [] }, { i: 7, as: 0, pre: m => [{ t: 'call', fn: () => { D.putFoot(out(SCVS)[0], -out(SCVS)[1]); rob.give(m.loot || 700); } }] }] },
    { id: 'truck', n: 10, name: 'The Truck', from: 'Aaron', two: true, text: 'An armoured truck leaves the casino every day. Stop it. I cut it open while you hold them off. Chris rides the money home.', pay: 5000, as: 0, keep: true, steps: [
      { t: 'runner', kind: 'boxtruck', color: '#3a3f47', from: [250, 430], speed: 11.5, hp: 14, armoured: true, txt: 'Stop the armoured truck', sub: 'Ram it. Slam, rockets and EMP hit harder' },
      { t: 'call', fn: J => { cops.crime('job', 8); cops.lock(true); const R = J.runner, A = CHARS[1].person, bx = R.x + Math.sin(R.th) * 5.2, bz = R.z + Math.cos(R.th) * 5.2; if (A.root.parent !== scene) scene.attach(A.root); A.root.visible = true; A.root.position.set(bx, groundH(bx, bz), bz); A.root.rotation.set(0, R.th, 0); D.play(A, 'bagfill'); } },
      { t: 'hold', onRunner: true, r: 18, secs: 20, txt: 'Hold them off while Aaron cuts it open', sub: 'Stay near the truck and keep moving. Stopped = arrested' },
      { t: 'call', fn: J => { cops.lock(false); cops.clear(); cops.crime('job', 4); cops.lock(true); rob.give(25000); banner('+$25,000'); const R = J.runner;      /* round 68: two stars for the bike ride home (it was four) */ D.placeRide(2, R.x + Math.cos(R.th) * 3.4, R.z - Math.sin(R.th) * 3.4, R.th); const C = CHARS[2].person, cx = R.x + Math.cos(R.th) * 4.8, cz = R.z - Math.sin(R.th) * 4.8; if (C.root.parent !== scene) scene.attach(C.root); C.root.visible = true; C.root.position.set(cx, groundH(cx, cz), cz); C.root.rotation.set(0, R.th, 0); D.play(C, 'idle'); D.play(CHARS[1].person, 'idle'); } },
      { t: 'switch', to: 2, txt: 'The money goes on the bike. Switching to Chris' }, { t: 'ride', ride: 'hero_moto', txt: 'Chris: get on the bike' },
      { t: 'goto', at: HOME, r: 6, drive: true, txt: 'Chris: ride the money home', sub: '$25,000 in the bag' }, { t: 'call', fn: () => { cops.lock(false); cops.clear(); } }, { t: 'lose', txt: 'Home free' }],
      cps: [{ i: 1, pre: m => [{ t: 'call', fn: J => { const R = restoreRunner(J, m, J.base.steps[0]); D.putCar(R.x + Math.sin(R.th) * 9, R.z + Math.cos(R.th) * 9, R.th); } }] },
        { i: 3, pre: m => [{ t: 'call', fn: J => { const R = restoreRunner(J, m, J.base.steps[0]); D.putCar(R.x + Math.sin(R.th) * 9, R.z + Math.cos(R.th) * 9, R.th); } }] }] }];
  // ---------- screen ----------
  const css = document.createElement('style'); css.textContent = `
#b-jobs { position: fixed; z-index: 3; left: calc(max(16px, env(safe-area-inset-left, 0px)) + 56px); top: calc(12px + env(safe-area-inset-top, 0px)); height: 46px; padding: 0 14px; border-radius: 10px; border: 2px solid #ffd23f; background: rgba(10, 14, 22, .8); color: #ffd23f; font: 700 15px/1 var(--display, system-ui); letter-spacing: .1em; }
#b-jobs[hidden] { display: none; } #b-jobs.new { background: #ffd23f; color: #111; }
#jobchip { position: fixed; z-index: 4; left: 50%; transform: translateX(-50%); top: calc(60px + env(safe-area-inset-top, 0px)); max-width: min(46vw, 420px); padding: 7px 14px 8px; border-radius: 12px; background: rgba(8, 11, 16, .82); color: #fff; text-align: center; pointer-events: none; font: 600 15px/1.2 var(--display, system-ui); letter-spacing: .03em; }
#jobchip[hidden] { display: none; } #jobchip b { display: block; font: 700 11px/1.3 var(--display, system-ui); letter-spacing: .14em; color: #ffd23f; text-transform: uppercase; } #jobchip em { display: block; font: 500 12px/1.25 var(--display, system-ui); font-style: normal; color: #c9ccd1; } #jobchip i { font-style: normal; color: #8dff8d; font-variant-numeric: tabular-nums; margin-left: 8px; } #jobchip i.low { color: #ff6a55; }
@media (orientation: portrait) { #jobchip { top: calc(108px + env(safe-area-inset-top, 0px)); left: max(16px, env(safe-area-inset-left, 0px)); transform: none; box-sizing: border-box; max-width: calc(100% - 152px); text-align: left; padding: 6px 10px 7px; border-radius: 8px; font-size: 13px; line-height: 1.25; } #jobchip b { font-size: 10.5px; letter-spacing: .12em; } #jobchip em { font-size: 11.5px; margin-top: 2px; } #jobchip i { margin-left: 6px; }
  #b-jobs { padding: 0 9px; font-size: 14px; letter-spacing: .06em; } }      /* round 73: on an upright phone the job box sits left of the map (it used to lie across it), same place and look as the Dave mission's */
#jobs { position: fixed; inset: 0; z-index: 41; display: flex; flex-direction: column; background: rgba(8, 11, 16, .94); color: #f2efe6; font: 500 16px/1.25 var(--display, system-ui); padding: max(10px, env(safe-area-inset-top, 0px)) max(14px, env(safe-area-inset-right, 0px)) max(10px, env(safe-area-inset-bottom, 0px)) max(14px, env(safe-area-inset-left, 0px)); }
#jobs[hidden] { display: none; } #jobs .jh { display: flex; align-items: center; } #jobs h2 { flex: 1; margin: 0; font: 700 26px/1 var(--display, system-ui); letter-spacing: .08em; }
#jobs .jx { width: 46px; height: 46px; border-radius: 50%; border: 2px solid #f2efe6; background: none; color: #f2efe6; font: 700 20px/1 system-ui; }
#jobs .jl { flex: 1; overflow-y: auto; margin-top: 10px; display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 8px; align-content: start; }
#jobs .jr { display: flex; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 12px; background: #171c24; border: 1px solid #2a313b; } #jobs .jr.lock { opacity: .45; } #jobs .jr .jn { width: 34px; height: 34px; border-radius: 50%; background: #2a313b; display: grid; place-items: center; font: 700 16px/1 var(--display, system-ui); } #jobs .jr.done .jn { background: #58d36b; color: #08210d; }
#jobs .jr .ji { flex: 1; min-width: 0; } #jobs .jr .ji b { display: block; font: 700 17px/1.15 var(--display, system-ui); } #jobs .jr .ji span { display: block; font-size: 13px; color: #a9b0ba; }
#jobs .jb, #jobcard button { min-width: 92px; min-height: 46px; padding: 0 14px; border-radius: 10px; border: 0; background: #ffd23f; color: #111; font: 700 16px/1 var(--display, system-ui); letter-spacing: .04em; } #jobs .jb.re { background: none; border: 2px solid #58d36b; color: #58d36b; }
#jobcard { position: fixed; inset: 0; z-index: 42; display: grid; place-items: center; background: rgba(8, 11, 16, .78); } #jobcard[hidden] { display: none; }
#jobcard .c { width: min(86vw, 460px); padding: 18px 20px; border-radius: 16px; background: #171c24; border: 1px solid #2a313b; color: #f2efe6; font: 500 16px/1.35 var(--display, system-ui); display: grid; gap: 10px; }
#jobcard small { font: 700 12px/1 var(--display, system-ui); letter-spacing: .16em; color: #ffd23f; text-transform: uppercase; } #jobcard h3 { margin: 0; font: 700 28px/1.05 var(--display, system-ui); letter-spacing: .05em; } #jobcard h3.bad { color: #ff5a4a; } #jobcard h3.good { color: #8dff8d; }
#jobcard p { margin: 0; color: #d7dae0; } #jobcard .pay { color: #8dff8d; font-weight: 700; } #jobcard .row { display: flex; gap: 10px; justify-content: flex-end; } #jobcard button.alt { background: none; border: 2px solid #5a626e; color: #c9ccd1; }`; document.head.appendChild(css);
  const mkEl = (tag, id, html, hidden = true) => { const e = document.createElement(tag); e.id = id; e.innerHTML = html; e.hidden = hidden; document.body.appendChild(e); return e; };
  const btn = mkEl('button', 'b-jobs', 'Jobs', false), chip = mkEl('div', 'jobchip', ''), list = mkEl('div', 'jobs', '<div class="jh"><h2>JOBS</h2><button class="jx" aria-label="Close">✕</button></div><div class="jl"></div>'), card = mkEl('div', 'jobcard', '<div class="c"></div>');
  const money = v => '$' + Math.round(v).toLocaleString('en-US'), clock = t => Math.floor(Math.max(0, t) / 60) + ':' + String(Math.floor(Math.max(0, t) % 60)).padStart(2, '0');
  // ---------- markers ----------
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1.8, 28, 1, true), new THREE.MeshBasicMaterial({ color: '#ffd23f', transparent: true, opacity: .34, side: THREE.DoubleSide, depthWrite: false, fog: false })); ring.visible = false; ring.raycast = () => {}; scene.add(ring);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, 60, 10, 1, true), new THREE.MeshBasicMaterial({ color: '#ffd23f', transparent: true, opacity: .16, side: THREE.DoubleSide, depthWrite: false, fog: false })); beam.visible = false; beam.raycast = () => {}; scene.add(beam);
  function mark(at, r) { if (!at) { ring.visible = beam.visible = false; return; } const x = at[0], z = -at[1], y = groundH(x, z); ring.visible = beam.visible = true; ring.position.set(x, y + .9, z); ring.scale.set(r, 1, r); beam.position.set(x, y + 30, z); }
  // ---------- the runner: a vehicle that drives the streets and has to be rammed to a stop ----------
  function makeRunner(s) {
    const car = D.makeCar(s.kind, s.color); if (car.driver) car.driver.visible = true; let best = 0, bd = 1e18; D.graph.edges.forEach((e, i) => { const m = e.pts[Math.floor(e.pts.length / 2)], d = (m[0] - s.from[0]) ** 2 + (m[1] - s.from[1]) ** 2; if (d < bd) { bd = d; best = i; } });
    const R = { car, s, path: D.roamPath(best, 1), u: 0, sp: 0, hp: s.hp, max: s.hp, x: 0, z: 0, th: 0, kx: 0, kz: 0, cool: 0, far: 0, stopped: false };
    R.col = { poly: [], cx: 1e5, cz: 1e5, r: Math.hypot(car.dims[0], car.dims[1]) / 2 + .2, vx: 0, vz: 0, mass: 320 * car.dims[0] * car.dims[1] * (s.armoured ? 2.2 : 1), ai: true, runner: true, hurtK: JOBT.runnerHurt, push: (dx, dz) => { const m = Math.hypot(dx, dz); R.kx += dx * .2; R.kz += dz * .2; if (m > 1.2 && R.cool <= 0 && !R.stopped) { const n = m > 9 ? 2 : 1; R.hp -= n; R.cool = .9; R.sp *= .55; D.floatText('-' + n, R.x, 2.6, R.z, '#ffd23f'); D.shake(.25); } } };
    D.colliders.push(R.col); const p = D.roamAt(R.path, 0); R.x = p[0]; R.z = p[1]; R.th = Math.atan2(-p[2], -p[3]); return R;
  }
  function runnerStep(R, dt, P) {
    R.cool = Math.max(0, R.cool - dt); const d = Math.hypot(P.x - R.x, P.z - R.z);
    if (R.hp <= 0 && !R.stopped) { R.stopped = true; D.puff(R.x, 1.2, R.z); banner('STOPPED'); }
    const want = R.stopped ? 0 : R.s.speed * (!R.met ? .55 : d < 30 ? 1.12 : d > 90 ? .7 : 1);      /* until you have caught up with it once it is only pottering along its round */ R.sp += Math.max(-10 * dt, Math.min(5 * dt, want - R.sp)); R.u += R.sp * dt;
    if (R.u >= R.path.L) { const over = R.u - R.path.L, opts = D.RADJ[R.path.end].filter(([i]) => i !== R.path.i), [i, dir] = opts.length ? opts[Math.floor(Math.random() * opts.length)] : [R.path.i, -1]; R.path = D.roamPath(i, dir); R.u = over; }
    const kd = Math.exp(-3 * dt); R.kx *= kd; R.kz *= kd; const [x, z, tx, tz] = D.roamAt(R.path, R.u), th = Math.atan2(-tx, -tz); let da = th - R.th; da = Math.atan2(Math.sin(da), Math.cos(da)); R.th += da * (1 - Math.exp(-6 * dt));
    const nx = x + R.kx, nz = z + R.kz; R.col.vx = (nx - R.x) / Math.max(dt, 1e-3); R.col.vz = (nz - R.z) / Math.max(dt, 1e-3); R.x = nx; R.z = nz; D.placeOnGround(R.car.group, R.x, R.z, R.th); R.car.group.visible = true;
    R.col.poly = D.carPoly(R.x, R.z, R.th, R.car.dims); R.col.cx = R.x; R.col.cz = R.z; if (d < JOBT.runnerMeet) R.met = true; R.far = R.met && d > JOBT.runnerLose ? R.far + dt : 0;
  }
  function blast(x, z, r, n) {                       // round 66: a rocket or the EMP near the runner (index.html calls this), so the job card's "rockets and EMP hit harder" is true
    const R = J && !J.failed && J.runner; if (!R || R.stopped || Math.hypot(R.x - x, R.z - z) > r) return false; R.hp -= n; R.cool = .9; R.sp *= .3; R.met = true; D.floatText('-' + n, R.x, 2.8, R.z, '#ffd23f'); D.shake(.3); return true;
  }
  function restoreRunner(J_, m, s) { const R = J_.runner = makeRunner(s); if (m && m.run) { R.path = m.run.path; R.u = m.run.u; } R.hp = 0; R.stopped = true; R.sp = 0; R.met = true; runnerStep(R, 0, D.ppos()); return R; }
  function killRunner(R) { if (!R) return; const i = D.colliders.indexOf(R.col); if (i >= 0) D.colliders.splice(i, 1); scene.remove(R.car.group); }
  // ---------- running a job ----------
  let auto = false;                                 // round 70: bring the next job's card up as soon as the game is free
  let J = null;                                     // { job, i, t (step time), T (countdown or null), st (per-step state), runner, cars: [names], failed }
  const cur = () => (J ? J.job.steps[J.i] : null);
  function say(txt, sub, extra) { chip.hidden = !txt; document.body.classList.toggle('jobon', !!txt); if (txt) chip.innerHTML = `<b>${J.job.n}. ${J.job.name}</b>${txt}${extra || ''}${sub ? `<em>${sub}</em>` : ''}`; }
  function enter() {
    const s = cur(); if (!s) return pass(); J.t = 0; J.st = {}; J.T = s.time || null; J.said = '';
    { const c = (J.base.cps || []).find(c => J.base.steps[c.i] === s); if (c) { J.cp = c; J.memo = { loot: game.loot, run: J.runner ? { path: J.runner.path, u: J.runner.u } : null }; } }
    if (s.t === 'call') { s.fn(J); J.i++; return enter(); }
    if (s.t === 'rob') { const sh = shop(s.shop); sh.robbedAt = -1e9; }
    if (s.t === 'steal') { const v = D.spawnCar(s.name, s.kind, s.color, s.at[0], -s.at[1], (s.at[2] || 0) * Math.PI / 180); if (!J.cars.includes(s.name)) J.cars.push(s.name); J.st.v = v; }
    if (s.t === 'checkpoints') { J.st.k = 0; J.st.pts = s.pts.map(p => nodeNear(p[0], p[1])); let L = 0, a = [D.ppos().x, -D.ppos().z]; for (const p of J.st.pts) { L += roadLen(a, p); a = p; } J.T = Math.round(L / JOBT.mailPace + JOBT.mailPlus); }
    if (s.t === 'runner') { J.runner = makeRunner(s); }
    if (s.t === 'wreck') { J.st.w0 = D.wrecks(); }
    if (s.t === 'switch') { J.st.sent = false; }
    if (s.t === 'lose' && cops.W.stars === 0 && game.loot <= 0) { J.i++; return enter(); }
  }
  function target() {                               // where the minimap route points (Blender x, y)
    const s = cur(); if (!s || J.failed) return null;
    if (s.t === 'goto' || s.t === 'deliver') return [s.at[0], s.at[1]]; if (s.t === 'rob') return door(shop(s.shop)); if (s.t === 'checkpoints') return J.st.pts[J.st.k];
    if (s.t === 'steal' && J.st.v) return [J.st.v.x, -J.st.v.z]; if (s.t === 'ride') { const v = D.veh(s.ride); return v ? [v.x, -v.z] : null; } if ((s.t === 'runner' || (s.t === 'hold' && s.onRunner)) && J.runner) return [J.runner.x, -J.runner.z];
    if (s.t === 'partner') { const P = D.ppos(); let b = null, bd = 1e18; for (const h of world.crew) { if (h.id === CHARS[D.cur()].id) continue; const d = (h.at[0] - P.x) ** 2 + (h.at[1] + P.z) ** 2; if (d < bd) { bd = d; b = h; } } return b ? [b.at[0], b.at[1]] : null; }
    return null;
  }
  function step(dt) {
    if (!done.includes('dave') && D.daveDone()) { done.push('dave'); saveDone(); auto = true; }
    if (auto && !J && !D.busy() && card.hidden && list.hidden && !document.querySelector('#mres:not([hidden])')) { auto = false; const n = next(); if (n && !n.dave && unlocked(n)) start(n.id); }      /* round 70 (user: "the missions should be automatic progression") */
    btn.hidden = !!J || D.busy() || !D.onMap(); btn.classList.toggle('new', !J && !!next() && !done.includes(next().id));
    if (!J || J.failed) { if (!J) { ring.visible = beam.visible = false; } return; }
    const s = cur(), P = D.ppos(); J.t += dt; if (J.runner) runnerStep(J.runner, dt, P);
    if (D.respawning()) return fail(D.lastDeath() === 'busted' ? 'Busted' : 'Wasted');
    if (J.T != null) { J.T -= dt; if (J.T <= 0) return fail(s.fail || 'Out of time'); }
    const tg = target(), near = (at, r) => Math.hypot(P.x - at[0], P.z + at[1]) < r, clockTxt = J.T != null ? `<i class="${J.T < 15 ? 'low' : ''}">${clock(J.T)}</i>` : '';
    let extra = clockTxt, done_ = false;
    if (s.t === 'goto') { mark(s.at, s.r || JOBT.ringR); done_ = near(s.at, (s.r || JOBT.ringR) + .5) && (!s.drive || P.driving); }
    else if (s.t === 'rob') { mark(null); const I = rob.inside; done_ = !!(I && I.shop.id === s.shop && I.took > 0); if (I && I.shop.id === s.shop && I.alarm && !I.took && I.ducked) return fail('The cashier hit the alarm'); }
    else if (s.t === 'leave') { mark(null); done_ = !rob.inside; }
    else if (s.t === 'lose') { mark(null); done_ = cops.W.stars === 0 && game.loot <= 0 && J.t > .5; if (s.needLoot && game.loot <= 0 && cops.W.stars > 0) return fail('You lost the bag'); }
    else if (s.t === 'steal') { mark([J.st.v.x, -J.st.v.z], 3.2); done_ = P.veh === J.st.v; }
    else if (s.t === 'ride') { const v = D.veh(s.ride); mark(v ? [v.x, -v.z] : null, 3); done_ = !!v && P.veh === v; }
    else if (s.t === 'deliver') { const v = D.veh(s.name); mark(s.at, 5); if (!v) return fail('The car is gone'); if (P.veh !== v) extra += '<em>Get back in the car</em>'; else { if (s.minHp && game.hp < s.minHp) return fail('The car is wrecked'); extra += `<i>${Math.round(game.hp)}%</i>`; done_ = near(s.at, 5.5) && P.speed < 6; } }
    else if (s.t === 'checkpoints') { const p = J.st.pts[J.st.k]; mark(p, 7); extra = `<i>${J.st.k}/${J.st.pts.length}</i>` + clockTxt; if (near(p, 9) && P.veh === D.veh(s.name)) { J.st.k++; D.sound('cash'); if (J.st.k >= J.st.pts.length) done_ = true; } else if (P.veh !== D.veh(s.name)) extra += '<em>Get back in the truck</em>'; }
    else if (s.t === 'runner') { const R = J.runner; mark([R.x, -R.z], 4); extra = `<i>${'■'.repeat(Math.max(0, R.hp))}${'□'.repeat(R.max - Math.max(0, R.hp))}</i>`; if (R.far > JOBT.runnerLoseT) return fail('It got away'); done_ = R.stopped && R.sp < .5; }
    else if (s.t === 'hold') { const at = s.onRunner ? [J.runner.x, -J.runner.z] : s.at; mark(at, s.r); const ins = near(at, s.r); J.st.h = (J.st.h || 0) + (ins ? dt : 0); extra = `<i>${Math.ceil(Math.max(0, s.secs - J.st.h))} s</i>` + (ins ? '' : '<em>Get back to the truck</em>'); if (!ins) { J.st.away = (J.st.away || 0) + dt; if (J.st.away > 12) return fail('You left him behind'); } else J.st.away = 0; done_ = J.st.h >= s.secs; }
    else if (s.t === 'wreck') { mark(null); const n = D.wrecks() - J.st.w0; extra = `<i>${Math.min(n, s.n)}/${s.n}</i>` + clockTxt; if (cops.W.stars < s.stars) cops.crime('job', 4); done_ = n >= s.n; }
    else if (s.t === 'survive') { mark(null); if (cops.W.stars < s.stars) cops.crime('job', 4); done_ = J.t >= s.secs; extra = `<i>${Math.ceil(s.secs - J.t)} s</i>`; }
    else if (s.t === 'partner') { mark(tg, 3); done_ = !!(D.crew() && D.crew().mate); }
    else if (s.t === 'switch') { mark(null); if (D.cur() !== s.to && J.t > 1.4 && !D.switching() && !rob.inside) D.switchTo(s.to); done_ = D.cur() === s.to && !D.switching(); }
    const key = s.txt + '|' + extra; if (key !== J.said) { J.said = key; say(s.txt, s.sub, extra); }
    if (done_) { J.i++; enter(); }
  }
  function cleanup() { if (!J) return; rob.hold(false); killRunner(J.runner); J.runner = null; for (const n of J.cars) D.removeCar(n); cops.lock(false); if (cops.force) cops.force(0); mark(null); chip.hidden = true; document.body.classList.remove('jobon'); }
  function showCard(html, buttons) { const c = card.firstChild; c.innerHTML = html + '<div class="row"></div>'; const row = c.querySelector('.row'); for (const [label, cls, fn] of buttons) { const b = document.createElement('button'); b.textContent = label; if (cls) b.className = cls; b.addEventListener('click', () => { card.hidden = true; D.pause(false); fn(); }); row.appendChild(b); } card.hidden = false; D.pause(true); }
  function fail(why) { if (!J || J.failed) return; J.failed = true; const job = J.base, cp = J.cp ? Object.assign({}, J.cp, { memo: J.memo }) : null; cleanup(); cops.clear(); if (J.job.keep) D.crewHome();
    const go = () => showCard(`<small>Job ${job.n}</small><h3 class="bad">MISSION FAILED</h3><p>${why}.</p>`, [['Quit', 'alt', () => { J = null; }], [cp ? 'Retry from checkpoint' : 'Retry', '', () => { J = null; start(job.id, true, cp); }]]);
    if (D.respawning()) { const iv = setInterval(() => { if (!D.respawning()) { clearInterval(iv); go(); } }, 200); } else go(); }
  function pass() { const job = J.job, first = !done.includes(job.id), pay = Math.round(job.pay * (first ? 1 : JOBT.replay)); cleanup(); if (job.keep) D.crewHome(); J = null; if (first) { done.push(job.id); saveDone(); } game.money += pay; D.sound('cash'); D.save();
    const nx = next(); showCard(`<small>Job ${job.n}</small><h3 class="good">MISSION PASSED</h3><p class="pay">+${money(pay)}${first ? '' : ' (replay)'}</p>${first && nx && nx.n === job.n + 1 ? `<p>Next job: <b>${nx.name}</b></p>` : job.n === 10 && first ? '<p>That was the last one. The city is yours.</p>' : ''}`, [[first && nx && nx.n === job.n + 1 ? 'Next' : 'OK', '', () => { if (first) auto = true; }]]); }
  const daveDone = () => done.includes('dave') || D.daveDone();
  function next() { for (const j of JOBS) if (!(j.dave ? daveDone() : done.includes(j.id))) return j; return null; }
  const unlocked = j => j.n === 1 || JOBS.slice(0, j.n - 1).every(q => (q.dave ? daveDone() : done.includes(q.id)));
  function start(id, quiet, cp) {                 // cp: retry from a checkpoint = its set-up steps, then the job from step cp.i on
    const job = JOBS.find(j => j.id === id); if (!job || J || D.busy()) return false; if (job.dave) { list.hidden = true; D.pause(false); D.startDave(); return true; }
    const go = () => { J = { job, base: job, i: 0, t: 0, T: null, st: {}, runner: null, cars: [], failed: false, said: '', cp: null, memo: null }; cops.clear(); let steps = job.steps, as = job.as; if (cp) { steps = cp.pre(cp.memo || {}).concat(job.steps.slice(cp.i)); as = cp.as ?? job.as; J.cp = cp; J.memo = cp.memo; }
      if (as != null && D.cur() !== as) steps = [{ t: 'switch', to: as, txt: (cp ? 'Back to ' : 'This one starts as ') + CHARS[as].name }].concat(steps); if (steps !== job.steps) J.job = Object.assign({}, job, { steps }); if (!job.keep && job.id !== 'pharm' && D.crew() && D.crew().with) D.crew().dismiss(); enter(); banner(job.name.toUpperCase()); };
    const from = job.from === CHARS[D.cur()].name ? CHARS.find(c => c.name !== job.from).name : job.from;
    if (quiet) go(); else showCard(`<small>Job ${job.n} · from ${from}${job.two ? ' · two characters' : ''}</small><h3>${job.name}</h3><p>${job.text}</p><p class="pay">Pays ${money(done.includes(job.id) ? job.pay * JOBT.replay : job.pay)}${job.id === 'truck' ? ' + $25,000 in the truck' : ''}</p>`, [['Later', 'alt', () => {}], ['Start', '', go]]);
    return true;
  }
  function openList() { if (J || D.busy()) return; if (daveDone() && !done.includes('dave')) { done.push('dave'); saveDone(); } const L = list.querySelector('.jl'); L.textContent = '';
    for (const j of JOBS) { const dn = j.dave ? daveDone() : done.includes(j.id), ok = unlocked(j), r = document.createElement('div'); r.className = 'jr' + (dn ? ' done' : '') + (ok ? '' : ' lock');
      r.innerHTML = `<div class="jn">${dn ? '✓' : j.n}</div><div class="ji"><b></b><span></span></div>`; r.querySelector('b').textContent = j.name; r.querySelector('span').textContent = ok ? `${j.from}${j.two ? ' · two characters' : ''}${j.pay ? ' · ' + money(dn ? j.pay * JOBT.replay : j.pay) : ''}` : 'Finish job ' + (j.n - 1) + ' first';
      if (ok) { const b = document.createElement('button'); b.className = 'jb' + (dn ? ' re' : ''); b.textContent = dn ? 'Replay' : 'Start'; b.addEventListener('click', () => { list.hidden = true; D.pause(false); start(j.id); }); r.appendChild(b); } L.appendChild(r); }
    list.hidden = false; btn.hidden = true; D.pause(true); }
  btn.addEventListener('pointerdown', e => { e.preventDefault(); openList(); }); list.querySelector('.jx').addEventListener('click', () => { list.hidden = true; D.pause(false); });
  function quit() { if (!J) return; cleanup(); cops.clear(); if (J.job.keep) D.crewHome(); J = null; }
  return { step, target, start, quit, openList, blast, JOBT, JOBS, done, get active() { return !!J && !J.failed; }, get keep() { return !!J && !!J.job.keep; }, get J() { return J; }, get cur() { return cur(); }, next, skip() { if (J) { J.i++; enter(); } } };
}
