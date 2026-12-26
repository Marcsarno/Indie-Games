// Renders a sculpture from four sides next to the picture it is based on.
// node tools/preview.mjs reindeer|santa out.png [talk|closeup]
import http from 'http'; import fs from 'fs'; import path from 'path'; import { createRequire } from 'module'; import { execSync } from 'child_process';
let pw; try { pw = createRequire(import.meta.url)('playwright'); } catch { pw = createRequire(execSync('npm root -g').toString().trim() + '/')('playwright'); }
const root = path.resolve(import.meta.dirname, '..'), [who = 'reindeer', out = '/tmp/preview.png', mode = ''] = process.argv.slice(2);
const html = `<!doctype html><body style="margin:0;background:#000;display:flex"><img src="/art/${who}.jpg" style="height:800px"><script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js"}}</script><script type="module">
import * as T from 'three'; import {RoundedBoxGeometry} from '/node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js'; import {RoomEnvironment} from '/node_modules/three/examples/jsm/environments/RoomEnvironment.js';
const who='${who}',mode='${mode}',S=800,V=mode==='closeup'?1:4;
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(S*V,S);document.body.append(r.domElement);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=.8;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.setScissorTest(true);
const s=new T.Scene();s.background=new T.Color(who==='santa'?0x8c1218:0x06301c);s.environment=new T.PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture;s.environmentIntensity=.45;
const g=new RoundedBoxGeometry(.98,.98,.98,2,.13),m=new T.MeshPhysicalMaterial({roughness:.32,clearcoat:.5,clearcoatRoughness:.25});
const cubes=(list,to)=>{const q=new T.InstancedMesh(g,m,list.length),M=new T.Matrix4(),c=new T.Color();list.forEach(([x,y,z,h],i)=>{q.setMatrixAt(i,M.makeTranslation(x,y+.5,z));q.setColorAt(i,c.setHex(h))});q.castShadow=q.receiveShadow=true;to.add(q)};
const root=new T.Group();s.add(root);
if(who==='reindeer'){const {buildModel,Board}=await import('/src/level.js'),{pos,HEX}=await import('/src/grid.js');if(mode!=='pal')HEX.splice(0,8,0x9c4218,0xe2ab62,0xd80f16,0x0f8a35,0xffbe0a,0xf7f1e8,0x2c1712,0xe8687a);const a=[],mod=buildModel(),bd=new Board(mod);mod.col.forEach((c,i)=>c>=0&&a.push([...pos(i),bd.exposed.has(i)?HEX[c]:0x0a0604]));cubes(a,root)}
else{const {SANTA}=await import('/src/santa.js');const A={jaw:[.35,0,0],head:[0,.25,.12],armL:[0,0,-.35],armR:[0,0,.35],legL:[-.35,0,0],legR:[.35,0,0]};for(const p of SANTA.parts){const G=new T.Group();G.position.set(...p.pivot);const list=p.cells.map(([x,y,z,h])=>[x-p.pivot[0],y-p.pivot[1]-.0,z-p.pivot[2],h]);cubes(list,G);if(mode==='talk'&&A[p.name])G.rotation.set(...A[p.name]);root.add(G);if(p.name==='jaw')root.userData.jaw=G;if(p.name==='head')root.userData.head=G}
 const {jaw,head}=root.userData;if(jaw&&head){root.updateMatrixWorld();const j=jaw.rotation.x;jaw.rotation.set(0,0,0);jaw.position.sub(head.position);head.add(jaw);jaw.rotation.x=j}}
const l=new T.DirectionalLight(0xfff2e0,2.6);l.castShadow=true;l.shadow.mapSize.set(2048,2048);Object.assign(l.shadow.camera,{left:-32,right:32,top:32,bottom:-32,far:200});l.shadow.normalBias=.06;s.add(l,l.target,new T.HemisphereLight(0xffffff,0x553322,.7));
const f=new T.Mesh(new T.PlaneGeometry(3000,3000),new T.ShadowMaterial({opacity:.4}));f.rotation.x=-Math.PI/2;f.receiveShadow=true;s.add(f);
const H=who==='santa'?35:41,cy=H/2,cam=new T.PerspectiveCamera(20,1,1,500);
[0,.65,Math.PI/2,Math.PI*.92].slice(0,V).forEach((a,i)=>{const d=H*3.15;const t=mode==='closeup'?H*.6:cy,D=mode==='closeup'?d*.62:d;cam.position.set(Math.sin(a)*D,t+D*.05,Math.cos(a)*D);cam.lookAt(0,t,0);l.position.set(Math.sin(a-.5)*60,75,Math.cos(a-.5)*60);r.setViewport(i*S,0,S,S);r.setScissor(i*S,0,S,S);r.render(s,cam)});document.title='done'</script>`;
const type = { '.js': 'text/javascript', '.jpg': 'image/jpeg' };
const srv = http.createServer((q, a) => { const u = q.url.split('?')[0]; if (u === '/') return a.end(html); const f = path.join(root, u); if (!f.startsWith(root) || !fs.existsSync(f)) { a.statusCode = 404; return a.end(); } a.setHeader('content-type', type[path.extname(f)] || 'text/plain'); a.end(fs.readFileSync(f)); }).listen(0);
const b = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: mode === 'closeup' ? 1600 : 4000, height: 800 } });
p.on('console', m => m.type() === 'error' && console.log(m.text())); p.on('pageerror', e => console.log(String(e)));
await p.goto(`http://localhost:${srv.address().port}/`); await p.waitForFunction(() => document.title === 'done', null, { timeout: 90000 }); await p.screenshot({ path: out }); await b.close(); srv.close();
