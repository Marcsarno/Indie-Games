// Plays the finished page the way people do with the turning rule: node tools/spinbots.cjs [page]
// turner: follows the arrows after a moment. lazy: hardly ever turns and leans on the help.
const {chromium}=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright'),page='file://'+require('path').resolve(process.argv[2]||__dirname+'/../dist/index.html');
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}),jobs=[];for(const k of['turner','lazy'])for(let l=0;l<5;l++)jobs.push([k,l]);const out=[];
await Promise.all(Array.from({length:4},async()=>{const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>out.push('ERR '+e.message));await p.goto(page);await p.waitForFunction(()=>!document.getElementById('go').disabled,null,{timeout:90000});
await p.evaluate(()=>{window.__skip=true;const th=document.getElementById('thanks');document.getElementById('go').click();for(let i=0;i<200&&window.__g().state==='title';i++)window.__tick(1/30);if(window.__g().state==='thanks'){const n=performance.now;performance.now=()=>n.call(performance)+9e3;th.click();performance.now=n}});
while(jobs.length){const [k,l]=jobs.shift();const r=await p.evaluate(({k,l})=>{window.__lev(l);const g=()=>window.__g(),D=1/30;let t=0,quiet=0,cq=0,maxQ=0,turnT=0,seenW=0,last=-1,lost=0,next=1.6;
 for(;t<400;){const s=g();if(s.state==='finale')break;if(s.state==='lost'){lost++;document.getElementById('bribe').click()}
  if(t>next&&s.tray.length<4){const o=window.__open(),f=[0,1,2,3].filter(j=>s.queue[j].length&&(s.tray.length<3||o[s.queue[j][0][0]]>0));if(f.length){const good=f.filter(j=>o[s.queue[j][0][0]]>0);window.__tapc((good.length?good:f)[Math.floor(Math.random()*(good.length||f.length))]);next=t+.9+Math.random()*.7}}
  const w=window.__want();if(w){seenW+=D;if(k==='turner'&&seenW>.45){window.__turn(Math.max(-.12,Math.min(.12,w.dy)));window.__tilt(w.tilt);turnT+=D}}else seenW=0;
  window.__tick(D);t+=D;const n=g().left;if(n===last){quiet+=D;cq+=D;maxQ=Math.max(maxQ,cq)}else cq=0;last=n}
 return{t:Math.round(t),state:g().state,left:g().left,lost,quiet:Math.round(quiet),maxQ:+maxQ.toFixed(1),turning:Math.round(turnT)}},{k,l});out.push(`${k} L${l+1} ${JSON.stringify(r)}`)}}));console.log(out.sort().join('\n'));await b.close()})()
