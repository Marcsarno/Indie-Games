// Plays the finished page with human-like bots. BOTS=careful,casual PAGES=2 node tools/balance_real.cjs <games> [file] '?level=2'
const {chromium}=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const N=+process.argv[2]||6,file=process.argv[3]||require('path').resolve(__dirname,'../dist/index.html'),Q=process.argv[4]||'';
const bots0={careful:{skill:1,react:1.0,max:4},casual:{skill:.7,react:1.1,max:5},hasty:{skill:.35,react:.7,max:5},random:{skill:0,react:.5,max:5}};
const bots=Object.fromEntries(Object.entries(bots0).filter(([k])=>!process.env.BOTS||process.env.BOTS.includes(k)));(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const jobs=[];for(const k in bots)for(let i=0;i<N;i++)jobs.push([k,i]);const out={};
await Promise.all(Array(+process.env.PAGES||4).fill(0).map(async()=>{const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+file+Q);await p.waitForFunction(()=>!document.getElementById('go').disabled,null,{timeout:60000});
while(jobs.length){const [k]=jobs.shift();const r=await p.evaluate(({skill,react,max})=>{window.__skip=true;const D=1/30,g=()=>window.__g(),run=()=>window.__tick(D);
 if(g().state==='title'){document.getElementById('go').click();for(let i=0;i<120&&g().state==='title';i++)run()}else if(g().state==='lost')document.getElementById('retry').click();else{const n=g().lev;document.getElementById('again').click();window.__lev(n)}
 for(let i=0;i<20;i++)run();let t=0,next=1.5,taps=0,occ=[0,0,0,0,0,0,0],quiet=0,maxQ=0,cq=0,tense=0,peakStuck=0,hist=[],lastLeft=0,br=0,blind=0;
 for(;t<420;){let s=g();if(s.state!=='play')break;
  if(t>=next&&s.tray.length<max){const open=window.__open();const f=s.queue.map((q,i)=>q.length?i:-1).filter(i=>i>=0);if(f.length){let c=f[Math.floor(Math.random()*f.length)];if(Math.random()<skill){const good=f.filter(i=>open[s.queue[i][0][0]]>0);if(good.length)c=good.sort((a,b)=>open[s.queue[b][0][0]]-open[s.queue[a][0][0]])[0];else if(skill===1&&s.tray.length>=max-1&&s.tray.some(x=>open[x[0]]>0))c=-1}
    if(c>=0){window.__tapc(c);taps++;next=t+react*(.6+Math.random()*.9)}else next=t+.4}}
  const w=window.__want();if(w){blind+=D;if(blind>.5){window.__turn(Math.max(-.12,Math.min(.12,w.dy)));window.__tilt(w.tilt)}}else blind=0;
  run();t+=D;const n=g();if(n.breached&&!br)br=1-n.left/n.total;occ[Math.min(6,n.tray.length)]+=D;const o=window.__open();const st=n.tray.filter(x=>!(o[x[0]]>0)).length;peakStuck=Math.max(peakStuck,st);if(st>=4)tense+=D;
  if(n.left===lastLeft){cq+=D;quiet+=D;maxQ=Math.max(maxQ,cq)}else cq=0;lastLeft=n.left;if(Math.floor(t/15)!==Math.floor((t-D)/15))hist.push(Math.round(100*(1-n.left/n.total)))}
 const e=g();return{win:e.state==='finale'?1:0,t,left:e.left/e.total,taps,occ:occ.map(x=>x/t),quiet,maxQ,tense,peakStuck,hist,br}},bots[k]);(out[k]??=[]).push(r)}}));
const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
for(const k in out){const a=out[k],w=a.filter(x=>x.win),l=a.filter(x=>!x.win);console.log(k,'win',w.length+'/'+a.length,'| win time',w.length?avg(w.map(x=>x.t)).toFixed(0)+'s taps '+avg(w.map(x=>x.taps)).toFixed(0):'-','| lose at',l.map(x=>x.t.toFixed(0)+'s/'+Math.round(100*(1-x.left))+'%').join(' '),'| no-hit secs',avg(a.map(x=>x.quiet)).toFixed(0),'longest',avg(a.map(x=>x.maxQ)).toFixed(1),'| 4+stuck secs',avg(a.map(x=>x.tense)).toFixed(0),'| close wins',w.filter(x=>x.peakStuck>=4).length,'| santa at',Math.round(100*avg(a.map(x=>x.br)))+'% | tray full',avg(a.map(x=>x.occ[5]+x.occ[6])).toFixed(2));}
await b.close()})()
