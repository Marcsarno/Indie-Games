// Bundles everything into one file that also works offline: dist/index.html
import {build} from 'esbuild';import fs from 'fs';
const F='.work/fonts.css';fs.mkdirSync('.work',{recursive:true});fs.mkdirSync('dist',{recursive:true});
if(!fs.existsSync(F)){const ua={headers:{'User-Agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0 Safari/537.36'}};let css=await(await fetch('https://fonts.googleapis.com/css2?family=Nunito:wght@800&family=Titan+One&display=swap',ua)).text();
 css=css.split('/* ').filter(b=>b.startsWith('latin */')).map(b=>b.slice(8)).join('\n');for(const u of new Set(css.match(/https:[^)]+/g)))css=css.replaceAll(u,'data:font/woff2;base64,'+Buffer.from(await(await fetch(u)).arrayBuffer()).toString('base64'));fs.writeFileSync(F,css)}
// STUBS=<folder> stands in for modules that do not exist yet
const stub={name:'stub',setup(b){b.onResolve({filter:/(santa|audio)\.js$/},a=>{const f=new URL('../src/'+a.path.slice(2),import.meta.url).pathname;if(!fs.existsSync(f)&&process.env.STUBS)return{path:process.env.STUBS+a.path.slice(1)}})}};
const r=await build({plugins:[stub],entryPoints:['src/main.js'],bundle:true,format:'iife',write:false,minify:true,target:'es2022',legalComments:'none'});
const v={};for(const f of fs.readdirSync('voice'))v[f.replace('.mp3','')]=fs.readFileSync('voice/'+f).toString('base64');
const put=(s,k,t)=>s.split(k).join(t);let h=fs.readFileSync('src/page.html','utf8');h=put(h,'/*FONTS*/',fs.readFileSync(F,'utf8'));const img=(f,t)=>`data:image/${t};base64,`+fs.readFileSync('img/'+f).toString('base64');h=h.replace(/\/\*IM_([\w.]+)\*\//g,(_,f)=>img(f,f.endsWith('jpg')?'jpeg':'webp'));for(const k of ['cake','hook','cookie'])h=put(h,`/*IC_${k}*/`,img(`ic_${k}.webp`,'webp'));h=put(h,'/*IMGS*/','window.IMGS='+JSON.stringify({bg_tall:img('bg_tall.jpg','jpeg')}));h=put(h,'/*VOICES*/','window.VOICES='+JSON.stringify(v));h=put(h,'/*GAME*/',r.outputFiles[0].text.replaceAll('</script','<\\/script'));
fs.writeFileSync('dist/index.html',h);console.log('dist/index.html',(h.length/1e6).toFixed(2)+' MB');
