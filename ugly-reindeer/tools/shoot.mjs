// Plays the built game in a browser and takes pictures. node tools/shoot.mjs [phone|laptop] [fast]
import {createRequire} from 'module';import {execSync} from 'child_process';import path from 'path';
const req=createRequire(execSync('npm root -g').toString().trim()+'/');const {chromium,devices}=req('playwright');
const kind=process.argv[2]||'phone',out=process.env.OUT||'.work/shots';execSync(`mkdir -p ${out}`);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage(kind==='phone'?{viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true}:{viewport:{width:1280,height:720},deviceScaleFactor:1});
p.on('console',m=>{if(['error','warning'].includes(m.type())&&!/GPU stall|GL Driver/.test(m.text()))console.log(m.type(),m.text().slice(0,300))});p.on('pageerror',e=>console.log('PAGEERROR',e.message,(e.stack||'').slice(0,500)));
await p.goto('file://'+path.resolve('dist/index.html'));await p.waitForFunction(()=>!document.getElementById('go').disabled,null,{timeout:40000});
const cutName=process.env.CUT?'-c'+process.env.CUT:'';const snap=n=>p.screenshot({path:`${out}/${kind}${cutName}-${n}.png`});await p.evaluate(()=>{for(let i=0;i<45;i++)window.__title.step(1/30)});await snap('0title');await p.evaluate(()=>{document.getElementById('go').click();window.__skip=true;for(let i=0;i<90&&window.__g().state==='title';i++)window.__tick(1/30);window.__skip=false});
const run=(n)=>p.evaluate(async n=>{for(let i=0;i<n;i++){window.__skip=i<n-1;window.__tick(1/30)}window.__skip=false},n);
const st=()=>p.evaluate(()=>window.__g());
await run(30);await snap('1start');console.log(JSON.stringify({...(await st()),queue:0}));
const cut=+(process.env.CUT||0);if(cut)await p.evaluate(c=>window.__cut(c),cut);
if(process.env.CAKE){await p.evaluate(()=>window.__auto([0,1,2,3]));await run(12);await p.evaluate(()=>document.getElementById('cake').click());await p.mouse.click(195,300);await run(17);await p.waitForTimeout(400);await snap('cake');await p.evaluate(()=>window.__cut(.6));for(let i=0;i<5;i++){await p.evaluate(()=>window.__auto([0,1,2,3]));await run(16)}await snap('mid');await b.close();process.exit()}
if(process.env.LOSE){for(let k=0;k<14;k++){await p.evaluate(()=>window.__pink());await run(8);if((await st()).state==='lost')break}await p.waitForTimeout(500);console.log('lose test',(await st()).state,JSON.stringify((await st()).tray));await run(20);await snap('lost');if((await st()).state==='lost'){await p.click('#bribe');await run(20);await snap('bribed');console.log('after bribe',(await st()).state)}await b.close();process.exit()}
if(process.env.COST){const c=await p.evaluate(()=>{const f=()=>window.__auto(window.__g().queue.map((q,i)=>q.length?i:-1).filter(i=>i>=0));let w=0,t=performance.now();window.__skip=true;for(let i=0;i<240;i++){if(i%20===0)f();const a=performance.now();window.__tick(1/60);w=Math.max(w,performance.now()-a)}window.__skip=false;return{avg:(performance.now()-t)/240,worst:w,left:window.__g().left}});console.log('logic ms per frame',JSON.stringify(c));await b.close();process.exit()}
let shot=cut>.9?Object.fromEntries([6,15,25,45,60,75,90,97].map(k=>[k,1])):{},steps=0,t0=Date.now();
while(steps++<900&&Date.now()-t0<(+process.env.LIMIT||80000)){const s=await st();if(s.state!=='play'){console.log('state',s.state,'left',s.left,'after',steps);break}
 const pct=Math.round(100*(1-s.left/s.total));for(const k of [6,15,25,45,60,75,90,97])if(pct>=k&&!shot[k]){shot[k]=1;await snap('p'+k)}
 if(s.tray.length<4||steps%9===0)await p.evaluate(()=>{const g=window.__g(),f=g.queue.map((q,i)=>q.length?i:-1).filter(i=>i>=0);window.__auto(f)});
 await run(10)}
const e=await st();console.log('end',cutName,JSON.stringify({...e,queue:e.queue.flat().length}));
if((await st()).state==='finale'){for(const [n,k] of [[50,'f1'],[80,'f2'],[170,'f3'],[95,'f4'],[190,'f5'],[185,'f6']]){await run(n);await snap(k)}}
await b.close();
