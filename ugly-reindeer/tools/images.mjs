// Makes the backdrops and booster icons with the OpenAI image generator. node tools/images.mjs [name ...]
import fs from 'fs';
const V='High-end 3D render, toy-like world built from glossy slightly bevelled plastic cubes, soft global illumination, premium mobile game key art quality. ';
const BG=V+'Background plate only, NO characters, no animals, no text, no logos. A cosy snowy village at blue-hour dusk: small cube-built cottages with warm glowing windows and snow-laden roofs, cube fir trees with tiny coloured fairy lights, strings of bulbs, distant soft purple hills, deep blue sky fading to a warm peach glow at the horizon, gentle stars and one big soft moon. Shallow depth of field so that the village is softly blurred. The CENTRE is calm and uncluttered, a wide empty clearing of smooth pale periwinkle-blue snow. ';
const IC=V+'Single game icon object, centred, chunky, slight top-down three-quarter view, bright rim light, fully isolated on a transparent background, no ground, no shadow, no text. ';
const P={
 bg_tall:['1024x1536','opaque',BG+'Portrait composition: sky in the top 25 percent, the horizon and the village in a band between 25 and 42 percent from the top, and the whole lower 58 percent is smooth, almost featureless snow with a very soft vignette, seen from slightly above.'],
 bg_wide:['1536x1024','opaque',BG+'Landscape composition: sky in the top 28 percent, the horizon and the village in a band between 28 and 50 percent from the top with bigger cottages and trees at the far left and far right, and the lower half is smooth, almost featureless snow, seen from slightly above.'],
 ic_cake:['1024x1024','transparent',IC+'Object: a heavy brick of fruitcake with white icing on top, red cherries, green and yellow candied fruit, comically dense, with a tiny lit fuse sticking out of the top like a cartoon bomb.'],
 ic_hook:['1024x1024','transparent',IC+'Object: a thick red and white striped candy cane shaped like a grappling hook, with a small gold ribbon bow.'],
 ic_cookie:['1024x1024','transparent',IC+'Object: a round chocolate chip cookie with a bite taken out, and a small shiny green plus sign badge at its lower right.']};
const want=process.argv.slice(2);fs.mkdirSync('art/raw',{recursive:true});
await Promise.all(Object.entries(P).filter(([k])=>!want.length||want.includes(k)).map(async([k,[size,background,prompt]])=>{
 const r=await fetch('https://api.openai.com/v1/images/generations',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer sk-dummy'},body:JSON.stringify({model:'gpt-image-2.6-sunburst',prompt,size,background,quality:'high',output_format:'png'})});
 const j=await r.json();if(!j.data)return console.log(k,JSON.stringify(j).slice(0,300));fs.writeFileSync(`art/raw/${k}.png`,Buffer.from(j.data[0].b64_json,'base64'));console.log(k,'ok')}));
