// Plays the level many times without graphics. node tools/sim.mjs [seeds]
import {buildModel,Board,buildQueue,rng,COL,SLOTS,pos} from '../src/level.js';
const m=buildModel(),b0=new Board(m);console.log('cubes',b0.total,Object.fromEntries(COL.map((c,i)=>[c,b0.count[i]])),'showing',b0.exposed.size);
function play(cols,skill,r){const b=new Board(m),q=cols.map(c=>c.map(s=>({...s}))),slots=[];let peak=0;
 for(;;){let moved=false;
  for(let k=0;k<slots.length;k++){const s=slots[k];while(s.n){const e=[];for(const i of b.exposed)if(b.col[i]===s.c)e.push(i);if(!e.length)break;const a=[];for(let q=Math.min(s.n,8,e.length);q--;){const j=Math.floor(r()*e.length);a.push(e[j]);e[j]=e[e.length-1];e.pop()}for(const i of a){b.remove(i);s.n--}moved=true}}
  for(let k=slots.length;k--;)if(!slots[k].n)slots.splice(k,1);
  if(!b.left)return{win:1,peak};if(moved)continue;
  if(slots.length>=SLOTS)return{win:0,left:b.left};
  const f=q.map((c,i)=>c.length?i:-1).filter(i=>i>=0);if(!f.length)return{win:0,left:b.left,bug:1};
  let pick=f[Math.floor(r()*f.length)];if(r()<skill){const g=f.filter(i=>b.open(q[i][0].c));if(g.length)pick=g[Math.floor(r()*g.length)]}
  slots.push(q[pick].shift());peak=Math.max(peak,slots.length)}}
const seeds=(process.argv[2]||'1,2,3,4,5,6').split(',').map(Number);
for(const s of seeds){const{cols,list}=buildQueue(m,s,+(process.argv[3]||8));const sum=COL.map((_,c)=>list.filter(x=>x.c===c).reduce((a,x)=>a+x.n,0));
 const ok=sum.every((v,i)=>v===b0.count[i]);const res={};for(const [n,k] of [['careful',1],['casual',.7],['random',0]]){let w=0,bug=0;for(let i=0;i<40;i++){const o=play(cols,k,rng(i*77+s));w+=o.win;bug+=o.bug||0}res[n]=w/40+(bug?' BUG'+bug:'')}
 console.log('seed',s,'shooters',list.length,'ammo ok',ok,'win rate',JSON.stringify(res))}
