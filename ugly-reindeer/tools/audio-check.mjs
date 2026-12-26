// Renders src/audio.js in Chromium to WAV files for measuring and previews.
// node tools/audio-check.mjs <output folder>
import { createServer } from 'http'; import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'fs';
import { createRequire } from 'module'; const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright');
const root = new URL('..', import.meta.url).pathname, out = process.argv[2]; mkdirSync(out, { recursive: true });
const srv = createServer((q, r) => { if (q.url === '/') { r.setHeader('content-type', 'text/html'); return r.end('<!doctype html><title>t</title>'); } try { r.setHeader('content-type', 'text/javascript'); r.end(readFileSync(root + q.url.slice(1))); } catch { r.statusCode = 404; r.end(); } }).listen(0);
const voices = Object.fromEntries(readdirSync(root + 'voice').map(f => [f.replace('.mp3', ''), readFileSync(root + 'voice/' + f).toString('base64')]));
const br = await chromium.launch(), pg = await br.newPage(); pg.on('console', m => console.log('  page:', m.text())); pg.on('pageerror', e => console.log('  ERROR', e.message));
await pg.goto(`http://localhost:${srv.address().port}/`);
const save = (n, b64) => writeFileSync(`${out}/${n}`, Buffer.from(b64, 'base64'));
await pg.evaluate(async voices => {
  window.V = voices; window.M = await import('/src/audio.js');
  window.b64 = async f => { const u = new Uint8Array(f.buffer); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); };
  // script: [[seconds, fn(sound)], ...]; returns interleaved stereo floats
  window.run = async (sec, script) => {
    const c = new OfflineAudioContext(2, Math.round(sec * 48000), 48000), s = new M.Sound({ ctx: c }); await s.prepare(V); s.unlocked = true;
    for (const [t, f] of script) t === 0 ? f(s) : c.suspend(t).then(() => { try { f(s); } catch (e) { console.log('script', e.stack); } c.resume(); });
    const t0 = performance.now(), b = await c.startRendering(); window.cost = performance.now() - t0; const L = b.getChannelData(0), R = b.getChannelData(1), o = new Float32Array(L.length * 2); for (let i = 0; i < L.length; i++) { o[2 * i] = L[i]; o[2 * i + 1] = R[i]; } window.last = s; return b64(o);
  };
}, voices);
// real context: how long prepare takes, everything callable before and after unlock
console.log('prepare', await pg.evaluate(async () => {
  const s = new M.Sound(), all = () => { for (const f of ['shot', 'hop', 'land', 'empty', 'bad', 'select', 'hook', 'cake', 'clang', 'breach', 'scratch', 'lose', 'tada', 'poof', 'step', 'shush']) s[f](); s.pop(3, .2); s.progress(.5); s.mute(false); s.beat(); s.level(); s.say('none'); };
  all(); s.scene('title'); let worst = 0, l = performance.now(); const iv = setInterval(() => { const n = performance.now(); worst = Math.max(worst, n - l); l = n; }, 4);
  const t = performance.now(); await s.prepare(V); const ms = performance.now() - t; clearInterval(iv);
  const st = s.ctx.state; s.unlock(); all(); await new Promise(r => setTimeout(r, 400)); const b1 = s.beat(), w = performance.now(); await new Promise(r => setTimeout(r, 1000)); const b2 = s.beat();
  const len = s.say('r_intro'); await new Promise(r => setTimeout(r, 900)); const lv = []; for (let i = 0; i < 12; i++) { lv.push(+s.level().toFixed(2)); await new Promise(r => setTimeout(r, 60)); }
  s.shush(); s.scene('play'); for (const n of ['tense', 'play', 'stop', 'finale', 'title']) { s.scene(n); await new Promise(r => setTimeout(r, 60)); }
  let mem = 0; for (const n in s.buf) mem += s.buf[n].length * 4; const r = { ms: Math.round(ms), longestBlockMs: Math.round(worst), before: st, after: s.ctx.state, bpm: (b2 - b1) / (performance.now() - w) * 6e4 * 0 + (b2 - b1) * 60, len, lv: lv.join(' '), musicMB: +(mem / 1e6).toFixed(1), sr: s.ctx.sampleRate }; await s.ctx.close(); return JSON.stringify(r);
}));
save('tune.json', Buffer.from(await pg.evaluate(() => JSON.stringify(M.TUNE))).toString('base64'));
for (const [n, sc] of Object.entries({
  title: `run(54,[[0,s=>s.scene('title')]])`,
  play: `run(104,[[0,s=>{s.scene('play');s.progress(0)}],[8,s=>s.progress(.2)],[18,s=>s.progress(.4)],[28,s=>s.progress(.65)],[38,s=>s.progress(.9)],[49.3,s=>s.turn()],[49.5,s=>s.turn()]])`,
  tense: `run(20,[[0,s=>s.scene('tense')]])`,
  finale: `run(52,[[0,s=>s.scene('finale')]])`,
  switches: `run(20,[[0,s=>{s.scene('play');s.progress(1)}],[4.1,s=>s.scene('tense')],[8.3,s=>s.scene('play')],[12,s=>{s.scene('stop');s.scratch()}],[14,s=>{s.scene('finale');s.tada()}]])`,
  duck: `run(16,[[0,s=>{s.scene('play');s.progress(1)}],[4,s=>s.say('r_intro')],[10,s=>s.say('s_out')]])`,
  ducked: `run(16,[[0,s=>{s.voiceBus.gain.value=0;s.scene('play');s.progress(1)}],[4,s=>s.say('r_intro')],[10,s=>s.say('s_out')]])`,
  duckfinale: `run(12,[[0,s=>{s.scene('finale')}],[3,s=>s.say('s_out')]])`,
  pops: `run(4,Array.from({length:180},(_,i)=>[.1+i/60,s=>{const k=(i*5/3|0),e=((i+1)*5/3|0);for(let j=k;j<e;j++)s.pop(j,Math.sin(j))}]))`,
  popsplay: `run(8,[[0,s=>{s.scene('play');s.progress(.7)}],...Array.from({length:240},(_,i)=>[2+i/60,s=>{const k=(i*5/3|0),e=((i+1)*5/3|0);for(let j=k;j<e;j++)s.pop(j,Math.sin(j));if(i%6==0)s.shot();if(i%40==0)s.empty();if(i%30==0)s.cake()}])])`,
  slowpops: `run(4,Array.from({length:30},(_,i)=>[.1+i*.11,s=>s.pop(i,0)]))`,
})) { save(n + '.f32', await pg.evaluate(sc)); console.log(n, 'render ms', await pg.evaluate('Math.round(cost)')); }
const reel = ['hop', 'land', 'shot', 'shot', 'select', 'empty', 'bad', 'hook', 'cake', 'cake', 'clang', 'breach', 'poof', 'step', 'step', 'step', 'step', 'step', 'scratch', 'lose', 'tada'], gap = { clang: 2.2, breach: 1.8, lose: 3.1, tada: 2, step: .5, shot: .3, hop: .5 };
let t = 4, times = []; const ev = reel.map(n => { const e = `[${t.toFixed(2)},s=>s.${n}()]`; times.push([n, t]); t += gap[n] || .9; return e; });
save('sfx.f32', await pg.evaluate(`run(${(t + .5).toFixed(2)},[...Array.from({length:24},(_,i)=>[.1+i*.09,s=>s.pop(i,0)]),...Array.from({length:60},(_,i)=>[2.4+i/60,s=>{s.pop(i*2,.4);s.pop(i*2+1,-.4)}]),${ev}])`)); writeFileSync(out + '/sfx.json', JSON.stringify(times));
// raw stems
for (const n of await pg.evaluate('Object.keys(last.buf)')) save('stem_' + n + '.f32', await pg.evaluate(`b64(last.buf['${n}'].getChannelData(0))`));
writeFileSync(out + '/stems.json', await pg.evaluate('JSON.stringify(Object.fromEntries(Object.entries(last.buf).map(([n,b])=>[n,b.sampleRate])))'));
await br.close(); srv.close();
