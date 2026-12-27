import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { HEX, NX, NY, NZ, id, pos, SLOTS, COLUMNS, buildModel, buildQueue, Board, rng } from './level.js';
import { pillow, shooterMesh, moodTexture, trayMesh, fruitcake, santaMesh, cubeMat, lit } from './meshes.js';
import { SANTA } from './santa.js';
import { Sound } from './audio.js';
import { LINES } from './lines.js';
import { LEVELS } from './levels.js';
import { Title } from './title.js';
import { look, bestTurn, loose } from './sight.js';
import { makeSmash, rippleMat } from './smash.js';

const $ = i => document.getElementById(i), V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t, ease = t => 1 - (1 - t) ** 3;
const back = t => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2, damp = (a, b, k, dt) => mix(b, a, Math.exp(-k * dt));
const query = new URLSearchParams(location.search), RATE = 30, FLY = .2;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches ? .25 : 1;
const sound = new Sound(), buzz = n => { try { navigator.vibrate?.(n); } catch { } };

// ---------------------------------------------------------------- stage
const R = new THREE.WebGLRenderer({ canvas: $('c'), antialias: true, powerPreference: 'high-performance' });
R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.autoClear = false;
const world = new THREE.Scene(), hud = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, 1, 900), ortho = new THREE.OrthographicCamera(0, 1, 1, 0, -500, 500);
const env = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), .04).texture; world.environment = hud.environment = env; world.environmentIntensity = .34; hud.environmentIntensity = .42;
// the village is a picture; the snow in front of it only catches shadows
const pics = window.IMGS || {}, backs = {}, backM = new THREE.MeshBasicMaterial({ toneMapped: false, depthTest: false, depthWrite: false }), backS = new THREE.Scene(), backQ = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), backM); backS.add(backQ);
const loadPics = () => Promise.all(['bg_tall'].map(async k => { const im = new Image(); im.src = pics[k]; await im.decode(); const t = new THREE.Texture(im); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; backs[k] = t; }));
function placeBack(shift) {
  const k = 'bg_tall', t = backs[k]; if (!t) return; if (backM.map !== t) { const first = !backM.map; backM.map = t; if (first) backM.needsUpdate = true; }
  const ar = t.image.width / t.image.height, snowAt = .372, want = .385 * H, z = 1.05 + (zoom - 1) * .3; let h = Math.max(H, W / ar) * z, top = clamp(want - snowAt * h, H - h, 0); backQ.scale.set(h * ar, h, 1); backQ.position.set(W / 2 + shift * Math.min(1, (h * ar - W) / 2 / 14) * 14, H - top - h / 2, 0);
}
const sun = new THREE.DirectionalLight(0xfff1e2, 2.5); sun.position.set(-26, 58, 46); sun.target.position.set(0, 16, 0); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -30, near: 10, far: 150 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .06; sun.shadow.radius = 5;
const rimL = new THREE.DirectionalLight(0xff9a5a, 3); rimL.position.set(40, 22, -40); world.add(sun, sun.target, rimL, new THREE.HemisphereLight(0xb9ccff, 0x8f86d8, 1.15));
const hsun = new THREE.DirectionalLight(0xfff3e0, 2); hsun.position.set(-200, 400, 500); hud.add(hsun, new THREE.HemisphereLight(0xe8f0ff, 0x8a7fb0, 1.05));
const cube = pillow(1, .085), big = pillow(1, .1);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ color: 0x2a2a72, opacity: .42 })); ground.receiveShadow = true; world.add(ground);
const contact = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), l = g.createRadialGradient(64, 64, 6, 64, 64, 64); l.addColorStop(0, 'rgba(28,24,84,.85)'); l.addColorStop(.55, 'rgba(28,24,84,.5)'); l.addColorStop(1, 'rgba(28,24,84,0)'); g.fillStyle = l; g.fillRect(0, 0, 128, 128); const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, toneMapped: false })); m.position.y = .02; world.add(m); return m; })();
const FLAKES = 230, snow = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.MeshBasicMaterial({ map: (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), l = g.createRadialGradient(32, 32, 0, 32, 32, 32); l.addColorStop(0, '#fff'); l.addColorStop(.35, 'rgba(255,255,255,.85)'); l.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = l; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })(), transparent: true, opacity: .9, depthWrite: false }), FLAKES), flakes = []; snow.frustumCulled = false; world.add(snow);
{ const r = rng(9); for (let i = 0; i < FLAKES; i++) flakes.push({ x: r() * 130 - 65, y: r() * 80, z: r() * 125 - 85, s: .22 + r() ** 4 * 1.5, v: 2 + r() * 3, p: r() * 6 }); }

// ---------------------------------------------------------------- the reindeer
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E3 = new THREE.Euler(), A = V(0, 0, 0), Bv = V(0, 0, 0), S3 = V(1, 1, 1), K = new THREE.Color();
let lev = 0, L = LEVELS[0], model = null; const models = [], CY = 17, MAX = 4800, HEX0 = [...HEX], P = k => L.id + '_' + k, rig = new THREE.Group(), skin = new THREE.Group(), tip = new THREE.Group(); rig.add(skin); tip.add(rig); world.add(tip);
const colorOf = i => { const n = ((i * 7919) % 97) / 97 - .5; return K.set(HEX[model.col[i]]).multiplyScalar(1 + n * .1); };
let board, mesh, at, where, shown;
const skinGeo = cube.clone(), aoA = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4), aoB = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4); aoA.setUsage(THREE.DynamicDrawUsage); aoB.setUsage(THREE.DynamicDrawUsage); skinGeo.setAttribute('aoA', aoA); skinGeo.setAttribute('aoB', aoB);
const isOpen = i => board.out[i], NK = 125, wide = []; for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) for (let c = -3; c <= 3; c++) if (Math.hypot(a, b, c) <= 3.2 && Math.hypot(a, b, c) > 1.8) wide.push([a, b, c]);
function shade(k) {                                              // corner darkness from the open cells that touch each corner, plus a wider look around
  const i = at[k], [x, y, z] = pos(i); let w = 0; for (const [a, b, c] of wide) { const Y = y + b; if (Y < 0) continue; if (Y >= NY || Math.abs(x + a) > 23 || z + c < -14 || z + c > 17 || isOpen(id(x + a, Y, z + c))) w++; } const far = clamp(.1 + w / wide.length * 2.1, .16, 1);
  for (let q = 0; q < 8; q++) { const sx = q & 1 ? 1 : -1, sy = q & 2 ? NX : -NX, sz = q & 4 ? NX * NY : -NX * NY; let o = 0; if (y === 0 && sy < 0) o = 2; else o = isOpen(i + sx) + isOpen(i + sy) + isOpen(i + sz) + isOpen(i + sx + sy) + isOpen(i + sx + sz) + isOpen(i + sy + sz) + isOpen(i + sx + sy + sz); (q < 4 ? aoA : aoB).array[k * 4 + (q & 3)] = far * (o >= 4 ? 1 : .25 + o * .19); }
}
let scan = 0; const reshade = n => { for (let q = 0; q < n && shown; q++) { scan = (scan + 1) % shown; shade(scan); } aoA.needsUpdate = aoB.needsUpdate = true; };
mesh = new THREE.InstancedMesh(skinGeo, rippleMat(cubeMat({ roughness: .27, envMapIntensity: 1.15 }, true)), MAX); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; skin.add(mesh);
const put = i => { const [x, y, z] = pos(i); mesh.setMatrixAt(shown, M.makeTranslation(x, y + .5, z)); mesh.setColorAt(shown, board.exposed.has(i) ? colorOf(i) : K.set(0x0a0604)); at[shown] = i; shade(shown); where.set(i, shown++); };
const drop = i => { const k = where.get(i); if (k === undefined) return; where.delete(i); const l = --shown; if (k !== l) { mesh.getMatrixAt(l, M); mesh.setMatrixAt(k, M); mesh.getColorAt(l, K); mesh.setColorAt(k, K); at[k] = at[l]; for (const q of [aoA, aoB]) q.array.copyWithin(k * 4, l * 4, l * 4 + 4); where.set(at[k], k); } mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true; };
const showFresh = () => { for (const i of board.fresh) if (board.col[i] >= 0) { const k = where.get(i); if (k === undefined) put(i); else { mesh.setColorAt(k, colorOf(i)); shade(k); } } board.fresh.length = 0; mesh.count = shown; mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true; };
const santa = santaMesh(big, SANTA), sp = santa.userData.parts, SMALL = .37; santa.scale.setScalar(SMALL); rig.add(santa);
const partTotal = {}, partLeft = {};

// ---------------------------------------------------------------- flying bits
const radial = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), l = g.createRadialGradient(32, 32, 0, 32, 32, 32); l.addColorStop(0, 'rgba(255,255,255,1)'); l.addColorStop(.25, 'rgba(255,240,200,.85)'); l.addColorStop(1, 'rgba(255,220,160,0)'); g.fillStyle = l; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
const star = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.translate(64, 64); const l = g.createRadialGradient(0, 0, 0, 0, 0, 40); l.addColorStop(0, 'rgba(255,255,240,1)'); l.addColorStop(.3, 'rgba(255,214,110,.85)'); l.addColorStop(1, 'rgba(255,130,20,0)'); g.fillStyle = l; g.fillRect(-64, -64, 128, 128); for (let k = 0; k < 8; k++) { const n = k % 2 ? 34 : 62; g.rotate(Math.PI / 4); const m = g.createLinearGradient(0, 0, n, 0); m.addColorStop(0, 'rgba(255,255,235,.95)'); m.addColorStop(1, 'rgba(255,190,70,0)'); g.fillStyle = m; g.beginPath(); g.moveTo(0, -6); g.lineTo(n, 0); g.lineTo(0, 6); g.fill(); } return new THREE.CanvasTexture(c); })();
const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: radial, color: 0xff2a1a, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false })); skin.add(glow);
function setLevel(n) {
  lev = n; L = LEVELS[n]; HEX.forEach((_, i) => { HEX[i] = L.hex[i] ?? HEX0[i]; }); model = models[n] ??= buildModel(L.build, L.tissue);
  for (const k in partTotal) { delete partTotal[k]; delete partLeft[k]; } let g = 0, zm = -99; glow.position.set(0, 0, 0);
  for (const k in model.part) { const t = model.part[k]; partTotal[t] = (partTotal[t] || 0) + 1; if (t === 'nose') { const p = pos(+k); glow.position.x += p[0]; glow.position.y += p[1] + .5; zm = Math.max(zm, p[2]); g++; } } glow.position.divideScalar(g || 1); glow.position.z = zm + 1.2;
  $('mName').textContent = L.meter; $('mPic').src = $('f' + n).src; $('lostPic').src = pics['smug_' + L.pic]; $('lost').querySelector('h2').textContent = L.lost[0]; $('lost').querySelector('p').textContent = L.lost[1]; $('end').querySelector('h2').textContent = L.out[0]; $('end').querySelector('p').textContent = L.out[1];
  $('bribe').textContent = n ? 'Bribe with a cookie' : 'Bribe him with a cookie'; $('again').textContent = n < LEVELS.length - 1 ? 'Next victim' : 'Do it all again';
}
const smash = makeSmash({ world, rig, cam, cube, mat: cubeMat({ roughness: .3 }), star, glow: radial, sound, calm }), spawn = (p, v, s, hex, life) => smash.piece(p, v, s, hex, life), flash = (p, s, l) => smash.flash(p, s, l);
smash.onLand = () => { shake = Math.min(shake + .3, .7); kick.sv -= 1.2; };
// shots: a bright round head with a soft tail, drawn over everything in screen space
const streakT = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 32; const g = c.getContext('2d'), l = g.createLinearGradient(0, 0, 112, 0); l.addColorStop(0, 'rgba(255,150,30,0)'); l.addColorStop(.6, 'rgba(255,196,70,.75)'); l.addColorStop(1, 'rgba(255,246,205,.95)'); g.fillStyle = l; g.beginPath(); g.moveTo(0, 16); g.lineTo(112, 4); g.lineTo(112, 28); g.fill(); g.shadowColor = 'rgba(255,150,20,.95)'; g.shadowBlur = 9; g.fillStyle = '#fff'; g.beginPath(); g.arc(111, 16, 12, 0, 7); g.fill(); return new THREE.CanvasTexture(c); })();
const SH = 90, streaks = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).translate(-.38, 0, 0), new THREE.MeshBasicMaterial({ map: streakT, transparent: true, depthTest: false, depthWrite: false, toneMapped: false }), SH); streaks.frustumCulled = false; streaks.renderOrder = 50; hud.add(streaks);
const muzz = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: star, transparent: true, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, toneMapped: false }), 24); muzz.frustumCulled = false; muzz.renderOrder = 51; hud.add(muzz);

// ---------------------------------------------------------------- state
let W = 1, H = 1, X0 = 0, pitch = 60, trayY = 0, rowY = 0, upp = .1, state = 'title', T = 0, speed = 1, hitstop = 0, shake = 0;
let cols = [], tray = [], slots = SLOTS, trayG = null, shots = [], held = new Set(), streak = 0, streakT0 = 0, taps = 0, mode = '', cakes = 2, hooks = 2, cookies = 1, stuckT = 0, idleT = 0, removed = 0, startT = 0, breached = false, fly = null, lost = 0, rush = false, rushT = 0;
let yaw = -.12, spin = 0, tilt = 0, tiltGoal = 0, intro = 0, want = null, wantAt = 0, turned = 0, looseAt = 0, looseLeft = 0, comboN = 0, comboPop = 0, stopAt = 0, floats = null, dragging = null, dragHold = 0, hudOut = 1, hudGoal = 1, zoom = 1, zoomGoal = 1;
const title = new Title(calm); let titleT = -1, drawn = 0;
const jump = { y: 0, v: 0 }, hurt = new Set(); let enter = 9, metre = 0;   // little hops when something important goes, and the drop from the sky at the start
const kick = { x: 0, v: 0, s: 0, sv: 0 };                         // springs: sideways wobble and squash
const said = new Set(), fin = { t: -1, step: 0 };
window.__auto = f => { if (!f.length) return; const g = f.filter(j => board.open(active(j).c, held)); tapColumn((g.length ? g : f)[Math.floor(Math.random() * (g.length || f.length))]); };
window.__cut = p => { while (board.left > board.total * (1 - p)) { const n = [...board.exposed].filter(i => !held.has(i)).slice(0, 40); if (!n.length) break; for (const i of n) { const c = board.col[i]; hit(i, 0); absorb(c, 1); } } };
window.__shout = shout; window.__turn = d => { yaw += d; spin = 0; dragHold = T + 1.4; intro = 0; turned += Math.abs(d); }; window.__want = () => want && { dy: want.to - yaw, tilt: want.tilt, n: want.n }; window.__pose = () => ({ yaw, tilt, spin }); window.__zero = () => { T = 1000; }; window.__fell = () => smash.fell || 0; window.__from = () => smash.from || 0; window.__tilt = v => { tiltGoal = v; }; window.__see = () => { const n = COL0(); sight(); for (const i of board.exposed) if (seen[i] && !held.has(i)) n[board.col[i]]++; return n; }; window.__pink = () => { for (const q of cols) for (const s of q) if (s.c === 7 && free()) { launch(s); return; } };
window.__open = () => { const n = COL0(); for (const i of board.exposed) if (!held.has(i)) n[board.col[i]]++; return n; }; window.__tapc = tapColumn;
window.__lev = n => { setLevel(n); begin(); }; window.__g = () => ({ lev, breached, state, left: board.left, total: board.total, tray: tray.map(s => [s.c, s.n]), queue: cols.map(q => q.map(s => [s.c, s.n])), fps, shots: shots.length, W, H, pitch, trayY, rowY, calls: R.info.render.calls, tri: R.info.render.triangles });

function layout() {
  H = innerHeight; W = Math.min(innerWidth, Math.round(H * .62)); X0 = Math.round((innerWidth - W) / 2); $('stage').style.cssText = `left:${X0}px;width:${W}px`; R.setPixelRatio(Math.min(devicePixelRatio || 1, frame.low ? 1.4 : 2)); R.setSize(W, H, false);
  const w = W; pitch = Math.min(w / 5.55, H * .077); trayY = H * .408; rowY = trayY - pitch * 1.37;
  title.size(W, H); ortho.right = W; ortho.top = H; ortho.updateProjectionMatrix(); cam.aspect = W / H;
  upp = Math.max(45.5 / (H * .455), 45 / Math.min(W * .97, H * .8)); makeTray();
}
const slotX = i => W / 2 + (i - (slots - 1) / 2) * trayPitch(), trayPitch = () => Math.min(pitch, Math.min(W, H * .7) * .94 / slots);
const colX = j => W / 2 + (j - (COLUMNS - 1) / 2) * pitch * 1.24;
function makeTray() { if (trayG) hud.remove(trayG); trayG = trayMesh(slots, trayPitch()); hud.add(trayG); }

// ---------------------------------------------------------------- talking
const talk = { q: [], until: 0, who: '', gap: 0 }, bubble = $('bubble');
const santaSays = k => k[0] === 's' || !!L.santa || /_(peek|out|end)$/.test(k);
function say(k, { once = true, urgent = false } = {}) { if (!LINES[k]) return; if (once && said.has(k)) return; said.add(k); if (urgent) { talk.q = [k]; talk.until = Math.min(talk.until, T); talk.gap = 0; } else if (talk.q.length < 2) talk.q.push(k); }
function chatter() { for (const k of L.small) { if (!said.has(k) && (k[0] !== 's' || breached)) { say(k); return; } } talk.gap = T + 4; }
// big words across the screen, with the arcade announcer when nobody else is talking
let shoutAt = -99; const SHOUTS = [['a_naughty', 'NAUGHTY!'], ['a_merry', 'MERRY MESS!'], ['a_sleigh', 'YOU SLEIGHED IT!'], ['a_jingle', 'JINGLE ALL THE SLAY!']]; let shoutN = 0;
function shout(k, text, loud) { shoutAt = T; const e = $('shout'); e.textContent = text; e.className = ''; void e.offsetWidth; e.className = 'on'; if (!talk.who || loud) { if (loud && talk.who) { talk.who = ''; bubble.className = ''; } talk.gap = T + sound.say(k) + .3; } }
function talkStep() {
  if (T < talk.until + (talk.who ? .25 : 0)) return;
  if (talk.who) { talk.who = ''; bubble.className = bubble.className.replace(' on', ''); talk.gap = T + 1.1; return; }
  if (T < talk.gap) return; if (!talk.q.length) { if (state === 'play' && taps && T > talk.gap + 5) chatter(); return; }
  const k = talk.q.shift(), len = sound.say(k) || 1 + LINES[k].length * .06; talk.who = santaSays(k) && (breached || !L.santa) ? 's' : 'r'; talk.until = T + Math.max(1.5, len + .25); bubble.textContent = LINES[k]; bubble.className = (santaSays(k) ? 'santa' : 'deer') + ' on';
}

// ---------------------------------------------------------------- shooters
function newShooter(s, j, k) { const g = shooterMesh(s.c), o = { ...s, g, x: colX(j), y: -pitch * (k + 1), tx: 0, ty: 0, sq: 0, sv: 0, rot: 0, trot: 0, hop: null, acc: 0, wait: 0, wob: Math.random() * 9 }; hud.add(g); return o; }
function reset() {
  for (const q of cols) for (const s of q) hud.remove(s.g); for (const s of tray) hud.remove(s.g);
  board = new Board(model); at = []; where = new Map(); shown = 0; for (let i = 0; i < board.col.length; i++) if (board.col[i] >= 0) put(i); showFresh(); reshade(shown); floats = new Set(loose(board, held, 9999).flat());
  const { cols: qc } = buildQueue(model, +(query.get('seed') || 0) || L.seed || 2, L); cols = qc.map((q, j) => q.map((s, k) => newShooter(s, j, k)));
  tray = []; slots = SLOTS; shots = []; held.clear(); streak = 0; taps = 0; setMode(''); cakes = 2; hooks = 2; cookies = 1; stuckT = 0; idleT = 0; removed = 0; breached = false; fly = null; said.clear(); fin.t = -1; fin.step = 0; lost = 0; rush = false; speed = 1; want = null; tiltGoal = 0; turned = 0; looseAt = 0; looseLeft = 0; streak = 0; comboN = 0; $('combo').className = ''; arrows();
  Object.assign(partLeft, partTotal); talk.q = []; talk.until = 0; bubble.className = ''; skin.visible = true; santa.visible = false; santa.scale.setScalar(SMALL); santa.position.set(0, 2, 0); santa.rotation.set(0, 0, 0); for (const g of crew) world.remove(g); crew.length = 0;
  zoomGoal = 1; makeTray(); badges();
}
const active = j => cols[j][0], free = () => tray.length < slots;
function launch(s) {
  if (!free()) { sound.bad(); for (const t of tray) t.sv += 3; trayG.userData.jolt = 1; buzz(20); return false; }
  for (const q of cols) { const k = q.indexOf(s); if (k >= 0) q.splice(k, 1); }
  s.hidden = false; tray.push(s); s.hop = { t: 0, x: s.x, y: s.y, d: .23 }; s.wait = 0; sound.hop(); buzz(8); taps++; idleT = 0; if (taps === 1) { $('hint').className = ''; say(plays > 1 && !lev ? 'r_again' : P('intro')); }
  return true;
}
function tapColumn(j) { const s = active(j); if (s) launch(s); }
function setMode(m) { mode = m; $('hint').textContent = m === 'cake' ? 'Tap him where it hurts' : m === 'hook' ? 'Tap any gift to hook it' : 'Tap a gift to load it'; $('hint').className = m || (state === 'play' && !taps) ? 'on' : ''; for (const k of ['cake', 'hook']) $(k).classList.toggle('live', m === k); }
function badges() { for (const [k, n] of [['cake', cakes], ['hook', hooks], ['cookie', cookies]]) { $(k).disabled = !n; $(k).querySelector('b').textContent = n; } }

// ---------------------------------------------------------------- aiming: nearest matching cube that faces us and is not behind another
const dirs = [V(1, 0, 0), V(-1, 0, 0), V(0, 1, 0), V(0, -1, 0), V(0, 0, 1), V(0, 0, -1)], step6 = [1, -1, NX, -NX, NX * NY, -NX * NY], dot6 = [0, 0, 0, 0, 0, 0], eye = V(0, 0, 0);
// Only cubes the player is showing can be hit. The eye may also lean a little to each side, so the edge of what you see counts too.
const seen = new Uint8Array(NX * NY * NZ), LEAN = .25;
function eyeAt(y, t) { const oy = cam.position.y - tip.position.y, oz = cam.position.z, c = Math.cos(t), s = Math.sin(t), Y = oy * c + oz * s, Z = oz * c - oy * s; return [-Z * Math.sin(y), Y + CY - rig.userData.y, Z * Math.cos(y)]; }
function sight() { rig.userData.y = jump.y; look(board, [eyeAt(yaw, tilt), eyeAt(yaw - LEAN, tilt), eyeAt(yaw + LEAN, tilt), eyeAt(yaw, tilt + LEAN * .8)], seen, held); }
function aimPrep() { tip.updateMatrixWorld(true); eye.copy(cam.position); rig.worldToLocal(eye); if (tray.some(s => !s.hop)) sight(); }
const cand = [];
function aim(s, any) {
  const t = s.tip; let best = -1, bs = 1e9; const outer = board.outer[s.c] > 0;
  for (const i of board.exposed) {
    if (board.col[i] !== s.c || held.has(i) || (!any && !seen[i])) continue; if (outer && board.inner[i] && s.wait < .35) continue;
    const [x, y, z] = pos(i); A.set(eye.x - x, eye.y - y, eye.z - z).normalize(); let f = -1; for (let k = 0; k < 6; k++) if (board.out[i + step6[k]]) { const d = dirs[k].dot(A); if (d > f) f = d; }
    const v = (t ? Math.hypot(x - t[0], y - t[1], z - t[2]) : y * .12) - f * 1.6 + Math.random() * .9; if (v < bs) { bs = v; best = i; }
  }
  return best;
}
const project = (i, out) => { const [x, y, z] = pos(i); out.set(x, y + .5, z); rig.localToWorld(out); return out; };
const toHud = v => { v.project(cam); return [(v.x + 1) / 2 * W, (v.y + 1) / 2 * H]; };

// takes a cube off the board and out of the picture
function take(i) {
  board.remove(i); drop(i); showFresh(); removed++; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let d = -1; d <= 1; d++) { const k = where.get(i + a + b * NX + d * NX * NY); if (k !== undefined) shade(k); }
  const tag = model.part[i]; partLeft[tag]--; tell(tag);
}
function hit(i, power = 1, big = false) {
  const c = board.col[i]; if (c < 0) return; project(i, Bv); const p = Bv.clone(), out = p.clone().sub(A.set(0, CY, 0)).setY((p.y - CY) * .4).normalize(), [x, y, z] = pos(i);
  if (T - streakT0 > 1.3) streak = 0; streakT0 = T; streak++; const heat = Math.min(1, streak / 250);
  smash.shatter(p, out, [x, y + .5, z], HEX[c], power, big); take(i);
  if (state === 'play' && T - shoutAt > 11 && [80, 170, 280, 400].includes(streak)) shout(...SHOUTS[shoutN++ % 4]);
  comboPop = Math.min(1.25, comboPop + (big ? .8 : .3)); metre = Math.min(1, metre + .12); const pan = clamp(p.x / 18, -1, 1); sound.pop(streak, pan); sound.crunch(pan, big);
  kick.v += -clamp(p.x / 9, -1, 1) * (big ? 2.6 : .55) + (Math.random() - .5) * .4; kick.sv -= big ? 2.4 : .3; zoom = Math.min(zoom + (big ? .012 : .0022), 1.07); shake = Math.min(shake + (big ? .34 : .04 + heat * .02), big ? .75 : .42);
  if (big) { sound.boom(pan); buzz(26); if (T > stopAt) { hitstop = .04; stopAt = T + .5; } } else if (T > (frame.bz || 0)) { frame.bz = T + .09; buzz(5); }
}
// what nothing holds up any more comes down
function letFall() {
  if (T < looseAt || board.left === looseLeft || rush && board.left < 20) return; looseAt = T + .3; looseLeft = board.left;
  for (const list of loose(board, held, 80, floats)) { const gone = COL0(); smash.chunk(list.map(i => ({ p: project(i, V(0, 0, 0)), hex: HEX[board.col[i]] }))); for (const i of list) { gone[board.col[i]]++; take(i); } gone.forEach((k, c) => k && absorb(c, k)); sound.crack(); streak += list.length; streakT0 = T; comboPop = 1.2; looseLeft = board.left; }
}
// landing: a ring of snow and a good squash
function thud(k) { sound.step(); shake = Math.max(shake, .9 * k); kick.sv -= 9 * k; buzz(30); for (let i = 0; i < 46 * k; i++) { const a = i / 46 / k * 6.283, r = 11 + Math.random() * 5; spawn(V(Math.cos(a) * r, .6, Math.sin(a) * r * .8), V(Math.cos(a) * (12 + Math.random() * 14), 6 + Math.random() * 15, Math.sin(a) * (10 + Math.random() * 10)), .5 + Math.random() * .7, 0xf4f6ff, .6 + Math.random() * .5); } }
const burst = (n, y) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, u = 8 + Math.random() * 20; spawn(V(Math.cos(a) * 3, y + Math.random() * 8, Math.sin(a) * 3 + 4), V(Math.cos(a) * u, 12 + Math.random() * 26, Math.sin(a) * u * .6 + 6), .5 + Math.random() * .6, HEX0[[2, 3, 4, 5, 7][i % 5]], 1.1 + Math.random() * .9); } };
const gone = k => partTotal[k] ? 1 - partLeft[k] / partTotal[k] : 0;
function tell(tag) {
  const p = removed / board.total; if (removed === 14) say(P('first'));
  const tl = L.tells[tag]; if (tl && gone(tag) > tl[0] && !hurt.has(tag)) { hurt.add(tag); say(tl[1]); jump.v = 15; kick.v += Math.random() < .5 ? 6 : -6; zoom += .035; } if (tag === 'bell') { if (!said.has('bell')) { said.add('bell'); sound.clang(); } say('r_brain'); }
  if (tag === 'lining' && gone('lining') > .04 && !breached && !lev) say('r_inside');
  if (p > .5) say(P('half')); if (breached && p > .8 && !L.santa) say('s_breeze'); if (p > .95) say(P('last'));
  if (!breached && board.out[id(0, 9, 0)]) { breached = true; santa.visible = true; sound.breach(); say(lev ? P('peek') : 's_peek', { urgent: true }); hitstop = .1; }
  sound.progress(p); $('ugly').style.width = 100 * (1 - p) + '%'; $('pct').textContent = Math.ceil(100 * (1 - p)) + '%';
}
function absorb(c, k) {                                          // keep ammo equal to the cubes that are left
  const deep = []; for (const q of cols) q.forEach((s, d) => { if (s.c === c) deep.push([d, s, q]); }); deep.sort((a, b) => b[0] - a[0]);
  for (const s of tray) if (s.c === c) deep.push([0, s, tray]);
  for (const [, s, q] of deep) { const n = Math.min(k, s.n); s.n -= n; k -= n; if (!s.n && q !== tray) { q.splice(q.indexOf(s), 1); poofAt(s); hud.remove(s.g); } if (!k) return; }
}
const puffs = []; function poofAt(s) { for (let k = 0; k < 9; k++) { const a = k / 9 * 6.283; puffs.push({ x: s.x, y: s.y, vx: Math.cos(a) * pitch * 4, vy: Math.sin(a) * pitch * 4 + pitch, l: .4, hex: k % 2 ? HEX[s.c] : 0xffffff }); } }
const puffM = new THREE.InstancedMesh(cube, cubeMat({ roughness: .3 }), 140); puffM.frustumCulled = false; hud.add(puffM); for (let i = 0; i < 140; i++) puffM.setColorAt(i, K.set(0xffffff));

// ---------------------------------------------------------------- fruitcake
const cakeG = fruitcake(big); cakeG.visible = false; world.add(cakeG);
function throwCake(cell) { cakes--; badges(); setMode(''); fly = { t: 0, cell }; cakeG.visible = true; sound.hook(); say(P('cake'), { urgent: true }); idleT = 0; }
function cakeHit(cell) {
  const [x, y, z] = pos(cell), eaten = COL0(); let n = 0; for (let i = 0; i < board.col.length; i++) if (board.col[i] >= 0 && !held.has(i)) { const [a, b, c] = pos(i), d = Math.hypot(a - x, b - y, c - z); if (d < 4.7 + ((i * 31) % 7) * .1) { eaten[board.col[i]]++; n++; hit(i, n < 60 ? 1 : .25, n % 24 === 1); } }
  eaten.forEach((k, c) => k && absorb(c, k)); sound.cake(); shout('a_holy', 'HO HO HOLY COW!', true); hitstop = .09; shake = 1.5; kick.v += 5; kick.sv -= 9; buzz([30, 30, 60]); project(cell, Bv); flash(Bv, 30, .26); smash.ring(Bv, 4, 46, .5, 0xffe2a0); smash.ring(Bv, 2, 30, .36, 0xffffff);
}
const COL0 = () => [0, 0, 0, 0, 0, 0, 0, 0];

// ---------------------------------------------------------------- losing, bribing, winning
function lose() { state = 'lost'; lost++; sound.scene('tense'); sound.lose(); say(P('win'), { once: false, urgent: true }); $('lost').className = 'panel on'; buzz([60, 60, 120]); }
function bribe() {                                               // the stuck gifts go back, useful ones come to the front
  $('lost').className = 'panel'; const back = tray.splice(0); back.forEach((s, k) => { cols[k % COLUMNS].unshift(s); s.acc = 0; });
  const all = cols.flat(), open = all.filter(s => board.open(s.c)), rest = all.filter(s => !open.includes(s)); cols = Array.from({ length: COLUMNS }, () => []); [...open, ...rest].forEach((s, k) => { s.hidden = false; cols[k % COLUMNS].push(s); }); hooks++; badges(); state = 'play'; sound.scene('play'); sound.select(); stuckT = 0; say(P('bribe'), { urgent: true });
}
const crew = [];
function finale(dt) {
  fin.t += dt; const t = fin.t, on = (k, at, f) => { if (fin.step === k && t > at) { fin.step++; f(); } };
  on(0, 0, () => { sound.scene('stop'); sound.scratch(); hudGoal = 1; speed = 1; });
  on(1, 1.5, () => { say(lev ? P('out') : 's_out', { urgent: true }); });
  on(2, 2.1, () => { sound.step(); burst(50, 6); fin.g = 1; fin.gt = t; });
  on(3, 3.3, () => { sound.step(); thud(1); burst(90, 12); fin.g = 2; fin.gt = t; });
  on(4, lev ? 8 : 9, () => { if (!lev) say('s_zip', { urgent: true }); });
  on(5, lev ? 9 : 12.2, () => { sound.scene('finale'); sound.tada(); $('end').className = 'on'; party(); });
  on(6, lev ? 11 : 16, () => { say(lev ? P('end') : 's_end', { urgent: true }); });
  on(7, lev ? 12.5 : 18, () => { $('again').className = 'btn on'; });
  const sizes = [SMALL, .66, .98], g = fin.g || 0, a = g ? sizes[g - 1] : SMALL, k = g ? back(clamp((t - fin.gt) / .55, 0, 1)) : 1; santa.scale.setScalar(mix(a, sizes[g], k));
  if (fin.step >= 6) { zoomGoal = 1.12; for (let n = 0; n < 2; n++) if (Math.random() < .55) spawn(V(Math.random() * 44 - 22, 44, Math.random() * 20 - 8), V(0, -4, 0), .4 + Math.random() * .5, HEX[[2, 3, 4, 5, 7][Math.floor(Math.random() * 5)]], 2.4); } else zoomGoal = .92;
}
function party() { for (let i = 0; i < 6; i++) { const g = shooterMesh([2, 3, 4, 7, 5, 1][i]); g.setLook('HO', false, false, 'glee'); g.userData.tilt.rotation.x = .1; const s = i < 3 ? -1 : 1, k = i % 3; g.userData.home = V(s * (11 + k * 1.2 - (k === 1 ? 3 : 0)), 0, 8 - k * 7 + (k === 1 ? 14 : 0)); g.scale.setScalar(6); g.traverse(o => { if (o.isMesh && !o.material.transparent) o.castShadow = true; }); crew.push(g); world.add(g); } }

// ---------------------------------------------------------------- input
const ray = new THREE.Raycaster(), pt = new THREE.Vector2();
function hitShooter(x, y) { let best = null, bd = pitch * .62; cols.forEach((q, j) => q.slice(0, 3).forEach((s, k) => { const d = Math.max(Math.abs(s.x - x) * .92, Math.abs(s.y - y)); if (d < bd) { bd = d; best = { s, j, k }; } })); return best; }
$('c').addEventListener('pointerdown', e => {
  const x = e.clientX - X0, y = H - e.clientY; if (state !== 'play') { dragging = { x: e.clientX, y: e.clientY, id: e.pointerId, m: 0, h: 0, u: 0, t: performance.now() }; return; }
  if (y < trayY + pitch * .7) { const h = hitShooter(x, y); if (!h) return; if (mode === 'hook') { if (free()) { hooks--; badges(); setMode(''); sound.hook(); say(P('hook')); launch(h.s); } else launch(h.s); } else tapColumn(h.j); return; }
  dragging = { x: e.clientX, y: e.clientY, id: e.pointerId, m: 0, h: 0, u: 0, t: performance.now() }; spin = 0; intro = 0; try { $('c').setPointerCapture(e.pointerId); } catch { }
});
// one swipe across the screen is one full turn; up and down tips him; let go while moving and he keeps spinning
addEventListener('pointermove', e => {
  if (!dragging || e.pointerId !== dragging.id) return; const d = e.clientX - dragging.x, v = e.clientY - dragging.y, now = performance.now(), dt = clamp((now - dragging.t) / 1000, .004, .1), g = dragging; g.x = e.clientX; g.y = e.clientY; g.t = now; g.m += Math.abs(d) + Math.abs(v); g.h += Math.abs(d); g.u += Math.abs(v);
  const a = d / W * 6.28319; yaw += a; turned += Math.abs(a); spin = mix(spin, clamp(a / dt, -16, 16), .4); dragHold = T + 1.4; if (state === 'play' && g.u > 14) tiltGoal = clamp(tiltGoal + v / H * 2.6 * (g.u > g.h * .8 ? 1 : .2), -.35, .95);
});
addEventListener('pointerup', e => { if (!dragging) return; const d = dragging; dragging = null; if (performance.now() - d.t > 90) spin = 0; if (Math.abs(tiltGoal) < .14) tiltGoal = 0; if (Math.abs(spin) > 9 && state === 'play' && taps) say(P('spin')); if (mode === 'cake' && d.m < 10 && state === 'play') { pt.set((e.clientX - X0) / W * 2 - 1, 1 - e.clientY / H * 2); ray.setFromCamera(pt, cam); const h = ray.intersectObject(mesh)[0]; if (h) throwCake(at[h.instanceId]); } });
addEventListener('keydown', e => { if (e.repeat) return; const n = +e.key; if (state === 'play' && /^Arrow/.test(e.key)) { const k = e.key.slice(5); if (k === 'Left' || k === 'Right') { spin = k === 'Left' ? -5 : 5; dragHold = T + 1.4; intro = 0; turned += 1; } else tiltGoal = clamp(tiltGoal + (k === 'Up' ? -.3 : .3), -.35, .95); e.preventDefault(); return; } if (state === 'play' && n >= 1 && n <= COLUMNS) tapColumn(n - 1); });
$('cake').onclick = () => { if (state !== 'play' || fly) return; sound.select(); setMode(mode === 'cake' ? '' : 'cake'); };
$('hook').onclick = () => { if (state !== 'play') return; sound.select(); setMode(mode === 'hook' ? '' : 'hook'); };
$('cookie').onclick = () => { if (state !== 'play' || !cookies) return; cookies--; slots++; badges(); makeTray(); trayG.userData.jolt = 1; sound.tada(); };
$('bribe').onclick = bribe; $('retry').onclick = () => { $('lost').className = 'panel'; begin(); };
$('again').onclick = () => { $('again').className = 'btn'; $('end').className = ''; const w = $('white'); w.className = ''; void w.offsetWidth; w.className = 'on'; setLevel((lev + 1) % LEVELS.length); setTimeout(() => { w.className = ''; }, 90); begin(); };
LEVELS.forEach((_, n) => { $('p' + n).onclick = () => { if (titleT >= 0 || $('go').disabled) return; setLevel(n); $('go').onclick(); }; });
$('mute').onclick = () => { const m = $('mute').classList.toggle('off'); sound.mute(m); $('mute').setAttribute('aria-pressed', m); };
$('go').onclick = () => { if (titleT >= 0) return; sound.unlock(); sound.say(lev ? 'a_' + L.id : 'a_title'); titleT = 0; title.wild = .02; $('go').classList.add('hit'); };
let plays = 0;
function begin() { plays++; reset(); state = 'play'; hudGoal = 0; hudOut = 1; startT = T; enter = 0; jump.y = 62; hurt.clear(); yaw = -.25; spin = 0; tilt = tiltGoal = 0; intro = 1; sound.scene('play'); sound.progress(0); $('top').className = 'on'; $('boost').className = 'on'; $('ugly').style.width = '100%'; $('pct').textContent = '100%'; setTimeout(() => setMode(''), 500); if (plays > 1 || lev) { const e = $('card'); e.querySelector('b').textContent = `Level ${lev + 1} of ${LEVELS.length}`; e.querySelector('span').textContent = L.name; e.className = ''; void e.offsetWidth; e.className = 'on'; if (plays > 1) talk.gap = T + sound.say(lev ? 'a_' + L.id : 'a_title') + .3; } }

// ---------------------------------------------------------------- frame
let fps = 60;
function shooterStep(s, dt, dim, hid) {
  const g = s.g; if (s.hop) { s.hop.t += dt / s.hop.d; const k = Math.min(s.hop.t, 1); s.x = mix(s.hop.x, s.tx, ease(k)); s.y = mix(s.hop.y, s.ty, ease(k)) + Math.sin(k * Math.PI) * pitch * .55; g.userData.tilt.rotation.z = (1 - k) * -.5; if (k >= 1) { s.hop = null; s.sv = -9; sound.land(); } }
  else { s.x = damp(s.x, s.tx, 16, dt); s.y = damp(s.y, s.ty, 16, dt); g.userData.tilt.rotation.z = damp(g.userData.tilt.rotation.z, s.trot, 14, dt); }
  s.sv += (-s.sq * 320 - s.sv * 15) * dt; s.sq = clamp(s.sq + s.sv * dt, -.32, .32); const b = Math.sin(T * 2.6 + s.wob) * .012, z = pitch * (dim ? .86 : .94);
  g.position.set(s.x, s.y - hudOut * H * .55, s.hop ? 60 : dim ? -75 * (s.row || 1) : 0); g.scale.set(z * (1 - s.sq * .6), z * (1 + s.sq + b), z); g.setLook(s.n, hid, dim, s.hop ? 'glee' : s.mz > 0 ? 'fire' : !dim && tray.includes(s) && !s.open ? 'stuck' : (T * .9 + s.wob) % 3.4 < .13 ? 'blink' : 'calm'); g.visible = s.y > -pitch;
}
function fire(s, dt) {
  if (s.hop || !s.n) return; const any = board.open(s.c, held); s.open = any; if (!any) { s.trot = Math.sin(T * 3 + s.wob) * .05; s.wait = 0; s.blind = false; return; }
  s.acc = Math.min(s.acc + dt * RATE, 3);
  while (s.acc >= 1 && s.n) {
    // nothing of its colour in view: wait to be shown some, unless no turn would ever show it
    let i = aim(s, false); if (i < 0 && (T < (s.lost || 0) || (rush && s.wait > .4))) i = aim(s, true);
    if (i < 0) { s.wait += dt; s.acc = 1; s.blind = s.wait > .3; if (s.blind) s.trot = damp(s.trot, want ? -Math.sign(want.to - yaw) * (.24 + Math.sin(T * 7 + s.wob) * .1) : 0, 10, dt); return; }
    window.__audit?.(i, seen[i], T < (s.lost || 0) || rush); s.wait = 0; s.blind = false; s.acc--; s.n--; held.add(i); s.tip = pos(i); project(i, A); const [hx, hy] = toHud(A), a = clamp(-Math.atan2(hx - s.x, hy - s.y), -.55, .55); s.trot = a; s.sv -= 2.3; if (s.sq < -.1) s.sv *= .5;
    shots.push({ i, big: !s.n, x: s.x - Math.sin(a) * pitch * .62, y: s.y + Math.cos(a) * pitch * .62, t: 0, k: (Math.random() - .5) * 26 }); sound.shot(); s.mz = 1.6; idleT = 0;
  }
}
// which way to turn for the gifts that see nothing: arrows at the sides, and after a while he turns by himself
const TINT = c => HEX[c] < 0x404040 || HEX[c] >> 16 < 0x50 && (HEX[c] >> 8 & 255) < 0x50 ? '#7a5a4a' : '#' + K.set(HEX[c]).getHexString();
function arrows() { const on = want && !rush, dy = on ? want.to - yaw : 0, side = Math.abs(dy) > .2 ? Math.sign(dy) : 0, up = on && !side && Math.abs(want.tilt - tilt) > .2; for (const [k, v] of [['turnR', side > 0], ['turnL', side < 0], ['turnD', up]]) { const e = $(k); if (v) e.style.setProperty('--c', TINT(want.c)); const c = v ? 'on' : ''; if (e.className !== c) e.className = c; } }
function guide() {
  const blind = tray.filter(s => s.blind && !s.hop && s.open); if (!blind.length) { if (want) { want = null; arrows(); } return; }
  const s = blind.sort((a, b) => b.wait - a.wait)[0], there = want && want.c === s.c && Math.abs(want.to - yaw) < .09 && Math.abs(want.tilt - tilt) < .09; if (want) want.wait = s.wait;
  // a target is kept until it is reached; if the gift still sees nothing there, or has waited very long, it helps itself for a moment
  if ((there && s.wait > .8) || s.wait > 9) { s.lost = T + 1.2; want = null; wantAt = T + .5; arrows(); return; }
  if (T < wantAt || (want && want.c === s.c && T < want.until)) { arrows(); return; } wantAt = T + .4; const b = bestTurn(board, s.c, eyeAt, yaw, tilt, held); if (!b) { s.lost = T + 1.2; want = null; } else want = { ...b, c: s.c, wait: s.wait, until: T + 4 }; arrows();
  if (want && s.wait > .5 && !said.has('_show')) { said.add('_show'); $('hint').textContent = 'Swipe to show it some cubes!'; $('hint').className = 'on'; frame.hintOff = T + 3.2; }
}
function frame(now) {
  requestAnimationFrame(frame); let dt = Math.min((now - (frame.p || now)) / 1000, .05); frame.p = now; if (dt > 0) fps = mix(fps, 1 / dt, .05); if (state === 'play' && T - startT > 5 && fps < 40 && !frame.low) { frame.low = true; R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.4)); R.setSize(W, H, false); sun.shadow.mapSize.set(1024, 1024); sun.shadow.map?.dispose(); sun.shadow.map = null; } if (frame.warp) dt = .05; tick(dt);
}
function tick(real) {
  if (state === 'thanks') return;
  if (state === 'title') { title.step(real); if (titleT >= 0) { titleT += real; if (titleT > 1.75 && titleT < 9) { titleT = 9; $('white').className = 'on'; } if (titleT > 9.16) { titleT = -1; title.on = false; $('title').className = 'gone'; $('white').className = ''; const go = () => { begin(); talk.gap = T + 2.4; }, th = $('thanks'); if (th && !plays) { state = 'thanks'; th.className = 'on'; sound.tada(); sound.say('a_thanks'); let done = false; const next = () => { if (done || state !== 'thanks') return; done = true; th.className = ''; go(); }; const t0 = performance.now(); th.onclick = () => performance.now() - t0 > 700 && next(); setTimeout(next, 6500); } else go(); } } if (drawn > 2) return; drawn++; }
  T += real; let dt = real * speed; if (hitstop > 0) { hitstop -= real; dt = 0; }
  // camera
  hudOut = damp(hudOut, hudGoal, 5, real); zoom = damp(zoom, zoomGoal, 3, real); const base = mix(.69, .5, hudOut), d = upp * mix(1, .82, state === 'title' ? 0 : hudOut) * H / (2 * Math.tan(cam.fov * Math.PI / 360)) / zoom, pit = .15;
  shake = Math.max(0, shake - real * 2.6 * (shake + .12)); const sx = (Math.random() - .5) * shake * 1.3 * calm, sy = (Math.random() - .5) * shake * 1.3 * calm; const ty = 19.4;
  cam.position.set(sx, ty + Math.sin(pit) * d + sy, Math.cos(pit) * d); cam.lookAt(sx, ty + sy, 0); cam.setViewOffset(W, H, 0, H * (base - .5), W, H); cam.updateMatrixWorld();
  // turning
  if (state === 'finale' || state === 'title') { const goal = Math.round(yaw / 6.28319) * 6.28319 + (state === 'title' ? Math.sin(T * .5) * .55 : 0); if (!dragging) yaw = damp(yaw, goal, state === 'title' ? 2 : 4, real); }
  else if (intro > 0) { const k = ease(1 - intro); if (enter >= .5) intro = Math.max(0, intro - real / 1.5); yaw = -.25 + (1 - k) * 6.28319; if (taps && intro < .5) intro = 0; }
  else if (!dragging) {                                          // rests where you leave it; helps only when a gift has waited a good while
    const help = want && T > dragHold && tray.every(s => s.hop || s.blind || !s.open) && want.wait > 2.2; if (help) { spin = damp(spin, clamp((want.to - yaw) * 3, -1.3, 1.3), 6, dt); if (Math.abs(want.to - yaw) < .25) tiltGoal = want.tilt; } else spin = rush || state === 'lost' ? damp(spin, 2.4, 3, dt) : damp(spin, 0, 2.6, dt); yaw += spin * dt; }
  if (state !== 'play' && state !== 'lost') tiltGoal = 0; tilt = damp(tilt, tiltGoal, 14, real); { const a = Math.abs(Math.sin(tilt)); tip.rotation.x = tilt; tip.position.y = CY + a * 9; tip.scale.setScalar(1 - a * .14); }
  const talking = talk.who === 'r' ? sound.level() : 0; kick.v += (-kick.x * 90 - kick.v * 7) * dt; kick.x += kick.v * dt; kick.sv += (-kick.s * 160 - kick.sv * 9) * dt; kick.s = clamp(kick.s + kick.sv * dt, -.12, .12);
  // arrives from the sky, hops when it hurts, laughs when you lose, and has its own way of standing there
  if (enter < .5) { enter += real; const t = Math.min(enter / .5, 1); jump.y = (1 - t * t) * 62; jump.v = 0; if (t >= 1) { jump.y = 0; thud(1); } }
  else if (jump.y > 0 || jump.v > 0) { jump.y += jump.v * dt; jump.v -= 95 * dt; if (jump.y <= 0) { jump.y = 0; jump.v = 0; kick.sv -= 2.2; } }
  if (state === 'lost') { if (jump.y <= 0) { jump.y = .01; jump.v = 13; } kick.x = mix(kick.x, Math.sin(T * 7) * 1.6, .2); }
  rig.position.y = jump.y - CY; metre = damp(metre, 0, 9, real); $('mPic').style.transform = `scale(${(1 + metre * .22).toFixed(3)}) rotate(${(Math.sin(T * 30) * metre * 9).toFixed(1)}deg)`;
  const own = state !== 'play' || !skin.visible ? 0 : L.move === 'sway' ? Math.sin(T * 1.3) * .035 : L.move === 'smug' ? Math.sin(T * .9) * .022 : L.move === 'stuck' ? (T % 3.1 < .4 ? Math.sin(T * 42) * .016 : 0) : L.move === 'grump' ? Math.sin(T * 9) * .006 : Math.sin(T * 2.2) * .008;
  rig.rotation.set(0, yaw, own * calm + kick.x * .035 * calm + (talk.who === 'r' ? Math.sin(T * 17) * talking * .03 : 0)); skin.scale.set(1 - kick.s * .4, 1 + kick.s + talking * .05 + Math.sin(T * 2) * (L.move === 'grump' ? .012 : .005), 1 - kick.s * .4);
  if (state === 'play' || state === 'lost') {
    cols.forEach((q, j) => q.forEach((s, k) => { s.tx = colX(j); s.row = k; s.ty = rowY - k * pitch * 1.07; if (k > 2) { s.g.visible = false; s.x = s.tx; s.y = s.ty; return; } if (k === 0 && s.hidden) { s.hidden = false; s.sv = 7; sound.select(); } shooterStep(s, real, k > 0, s.hidden); }));
    tray.forEach((s, i) => { s.tx = slotX(i) + (frame.tense && !s.open && !s.hop ? Math.sin(T * 34 + i * 2) * pitch * .018 : 0); s.ty = trayY; });
    if (state === 'play' && T - startT > 1.6 && (!taps || idleT > 3.5) && free() && T > (frame.nudge || 0)) { frame.nudge = T + 1.1; let b = -1, m = 0; for (let j = 0; j < COLUMNS; j++) { const s = active(j); if (!s) continue; let n = 0; for (const i of board.exposed) if (board.col[i] === s.c) n++; if (n > m) { m = n; b = j; } } if (b >= 0) { active(b).sv = 6.5; active(b).y += pitch * .2; } }
  }
  if (state === 'play') {
    aimPrep(); for (const s of tray) fire(s, dt); guide(); letFall(); if (frame.hintOff && T > frame.hintOff) { frame.hintOff = 0; $('hint').className = mode; setMode(mode); }
    for (let k = tray.length; k--;) if (!tray[k].n && !tray[k].hop) { const s = tray[k]; tray.splice(k, 1); hud.remove(s.g); poofAt(s); sound.empty(); buzz(12); }
    if (fly) { fly.t += dt / .5; project(fly.cell, Bv); const t = Math.min(fly.t, 1); A.set(9, -14, 46); cakeG.position.lerpVectors(A, Bv, t); cakeG.position.y += Math.sin(t * Math.PI) * 9; cakeG.rotation.set(t * 11, t * 5, t * 3); cakeG.scale.setScalar(mix(1.7, 1.25, t)); if (t >= 1) { const c = fly.cell; fly = null; cakeG.visible = false; cakeHit(c); } }
    const dead = !shots.length && !fly && tray.length >= slots && tray.every(s => !s.hop && !board.open(s.c)); stuckT = dead ? stuckT + real : 0; if (stuckT > .7) lose();
    idleT += real; if (idleT > 11 && taps) { idleT = 0; say(P('idle')); }
    const tense = tray.length >= slots - 1 && tray.filter(s => !s.open && !s.hop).length >= slots - 2; if (tense !== frame.tense) { frame.tense = tense; sound.scene(tense ? 'tense' : 'play'); if (tense) say(P('tense')); }
    const rest = cols.reduce((a, q) => a + q.length, 0); if (!rush && rest && rest <= 5 && taps > 6 && !tense) { rush = true; rushT = T + 1.1; shout('a_rush', 'FULL SLEIGH AHEAD!', true); }
    if (rush && rest && T > rushT && free() && mode !== 'hook') { const f = [0, 1, 2, 3].filter(active), g = f.find(j => board.open(active(j).c, held)); launch(active(g ?? f[0])); rushT = T + .32; }
    if (board.left <= 4) { speed = .28; zoomGoal = 1.1; }
    trayG.userData.rim.material.emissive.setHex(0xff2010); trayG.userData.rim.material.emissiveIntensity = tense ? .35 + .35 * Math.sin(T * 9) : 0;
    if (!board.left && !shots.length) { state = 'finale'; fin.t = 0; fin.step = 0; fin.g = 0; talk.q = talk.q.filter(k => k !== P('last')); skin.visible = false; santa.visible = true; $('boost').className = ''; $('top').className = ''; }
  }
  if (state === 'finale') finale(real);
  for (const s of tray) shooterStep(s, real, false, false);
  // shots
  let n = 0; for (let k = shots.length; k--;) {
    const b = shots[k]; b.t += dt / FLY; project(b.i, A); const [x, y] = toHud(A), t = Math.min(b.t, 1), px = mix(b.x, x, t) + Math.sin(t * Math.PI) * b.k, py = mix(b.y, y, t); if (b.t >= 1) { shots.splice(k, 1); held.delete(b.i); hit(b.i, 1, b.big); continue; }
    if (n < SH) { const a = Math.atan2(y - b.y, x - b.x + Math.cos(t * Math.PI) * b.k * 2), l = pitch * mix(1.15, .8, t); E3.set(0, 0, a); M.compose(A.set(px, py, 100), Q.setFromEuler(E3), S3.set(l, pitch * mix(.3, .2, t), 1)); streaks.setMatrixAt(n++, M); }
  } streaks.count = n; streaks.instanceMatrix.needsUpdate = true;
  n = 0; for (const s of tray) { s.mz = Math.max(0, (s.mz || 0) - real * 9); if (s.mz > 0 && n < 24) { const a = s.g.userData.tilt.rotation.z, q = pitch * (.35 + Math.min(1, s.mz) * .75); E3.set(0, 0, T * 40 + n); muzz.setMatrixAt(n++, M.compose(A.set(s.x - Math.sin(a) * pitch * .68, s.y + Math.cos(a) * pitch * .68, 110), Q.setFromEuler(E3), S3.set(q, q, 1))); } } muzz.count = n; muzz.instanceMatrix.needsUpdate = true;
  // pieces, sparks and the running count
  smash.low = !!frame.low; smash.step(dt, real);
  { const e = $('combo'), alive = streak >= 20 && T - streakT0 < 1.3 && (state === 'play'); comboPop = damp(comboPop, 0, 11, real); if (alive) { if (comboN !== streak) { comboN = streak; e.firstChild.textContent = streak; e.style.setProperty('--h', streak < 100 ? '#fff' : streak < 250 ? '#ffd23c' : streak < 450 ? '#ff9a2e' : '#ff5fa8'); } e.style.setProperty('--z', (1 + comboPop * .34 + Math.min(.3, streak / 1500)).toFixed(3)); } if (e.className !== (alive ? 'on' : '')) e.className = alive ? 'on' : ''; }
  let m = 0; for (let k = puffs.length; k--;) { const p = puffs[k]; p.l -= real; if (p.l <= 0) { puffs.splice(k, 1); continue; } p.vy -= pitch * 14 * real; p.x += p.vx * real; p.y += p.vy * real; if (m < 140) { const s = pitch * .2 * Math.min(1, p.l * 4); E3.set(p.l * 9, p.l * 7, 0); puffM.setMatrixAt(m, M.compose(A.set(p.x, p.y, 120), Q.setFromEuler(E3), S3.set(s, s, s))); puffM.setColorAt(m++, K.set(p.hex)); } } puffM.count = m; puffM.instanceMatrix.needsUpdate = true; puffM.instanceColor.needsUpdate = true;
  for (let i = 0; i < FLAKES; i++) { const f = flakes[i]; f.y -= f.v * real; if (f.y < 0) f.y = 78; snow.setMatrixAt(i, M.makeScale(f.s, f.s, f.s).setPosition(f.x + Math.sin(T * .7 + f.p) * 2, f.y, f.z)); } snow.instanceMatrix.needsUpdate = true;
  // tray
  const j = trayG.userData.jolt = Math.max(0, (trayG.userData.jolt || 0) - real * 2.5); for (const b of trayG.userData.bells) b.rotation.z = b.userData.s * .35 + Math.sin(T * 5 + b.userData.s) * (.08 + (tray.some(s => s.mz > 0) ? .16 : 0) + j * .5); trayG.position.set(W / 2 + Math.sin(T * 60) * j * 7, trayY - pitch * .02 - hudOut * H * .55, -100);
  santaStep(real); talkStep();
  { const on = 1 - gone('nose') * 1.6, b = .55 + .45 * Math.sin(T * 5); glow.visible = !lev && on > 0 && skin.visible; glow.material.opacity = on * b * .5; glow.scale.setScalar(13 + b * 3); }
  { const f = skin.visible ? Math.sqrt(board.left / board.total) : 0, q = Math.max(f * 44, santa.visible ? santa.scale.x * 34 : 0); const hi = 1 - Math.min(.6, jump.y * .012); contact.scale.set(q * hi, 1, q * .82 * hi); contact.material.opacity = .75; }
  if (state !== 'title') reshade(60);
  if (window.__skip) return;
  placeBack(-Math.sin(yaw) * .8 - shake * (Math.random() - .5)); R.clear(); R.render(backS, ortho); R.clearDepth(); R.render(world, cam); R.clearDepth(); R.render(hud, ortho);
}
function santaStep(dt) {
  if (!santa.visible) return; const talk01 = talk.who === 's' ? sound.level() : 0, dance = state === 'finale' && fin.step > 5, b = dance ? sound.beat() : T * .6, P = Math.PI, w = dance ? 1 : .18;
  const hop = Math.abs(Math.sin(P * b)), sway = Math.sin(P * b), spinT = dance && Math.floor(b / 8) % 2 === 1 && b % 8 < 2 ? ease((b % 8) / 2) * 2 * P : 0;
  santa.rotation.y = spinT; santa.position.y = (state === 'finale' ? 0 : 2) + (dance ? hop * 1.1 : 0); santa.rotation.z = sway * .07 * w;
  const r = (n, x, y, z) => { const p = sp[n]; if (p) p.rotation.set(x, y, z); };
  r('body', 0, sway * .16 * w, 0); r('head', -talk01 * .12, Math.sin(P * b / 2) * .22 * w, -sway * .1 * w); r('armL', dance ? -hop * .28 : 0, 0, sway * .22 * w - talk01 * .1); r('armR', dance ? hop * .3 : 0, 0, -sway * .2 * w); r('legL', dance ? Math.max(0, sway) * -.3 : 0, 0, 0); r('legR', dance ? Math.max(0, -sway) * -.3 : 0, 0, 0);
  r('jaw', Math.min(.4, talk01 * .75), 0, 0);
  crew.forEach((g, i) => { const h = g.userData.home, q = Math.abs(Math.sin(P * (b + i * .5 % 1))); g.position.set(h.x, 3.1 + q * 2.6, h.z); g.scale.set(6 * (1.06 - q * .1), 6 * (.94 + q * .14), 6); g.rotation.set(0, -Math.sign(h.x) * .25, Math.sin(P * b + i) * .16); });
}

// ---------------------------------------------------------------- go
addEventListener('resize', layout);
(async () => {
  try { $('behind').style.backgroundImage = `url(${pics.bg_tall})`; await loadPics(); await Promise.all([document.fonts.load('40px "Titan One"'), document.fonts.load('800 20px "Nunito"')]); } catch { }
  setLevel(clamp((+query.get('level') || 1) - 1, 0, LEVELS.length - 1)); layout(); reset(); requestAnimationFrame(frame); window.__tick = tick; window.__warp = v => { frame.warp = v; }; window.__sound = sound; window.__title = title;
  try { await sound.prepare(window.VOICES || {}); } catch (e) { console.warn('sound', e); }
  $('go').disabled = false; $('go').textContent = 'Attack!'; for (const m of ['calm', 'blink', 'glee', 'fire', 'stuck']) R.initTexture(moodTexture(m));
})();
