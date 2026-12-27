// Records the two characters with OpenAI text to speech. node tools/voices.mjs [id ...]
import fs from 'fs'; import {execFileSync} from 'child_process';
const G='A goofy cartoon reindeer: nasal, whiny, dramatic, vain, a little congested, fast comic timing. Animated-film side character.';
const T=G+' He has just lost his front teeth, so he lisps heavily and is outraged about it.';
const S='A cool, warm, deep-voiced Santa Claus, smooth like a late-night radio host, relaxed and amused, dry comic timing. Natural, not a caricature.';
const A='An over-the-top monster truck rally and arcade game announcer: huge, gravelly, ecstatic, echoing, comically serious about something very silly.';
const M=S+' Calling out from inside a box, slightly strained, still polite.';
const L={
 a_title:['ash',A,"UGLY! CHRISTMAS! CUBE! ATTAAAAACK!"],
 a_merry:['ash',A,"MERRY MESS!"],
 a_naughty:['ash',A,"NAUGHTY!"],
 a_sleigh:['ash',A+' Every single word crisp and separate, very clear diction.',"You SLEIGHED it!"],
 a_holy:['ash',A,"HO! HO! HOLY COW!"],
 a_jingle:['ash',A,"JINGLE ALL THE SLAY!"],
 a_rush:['ash',A+' Every single word crisp and separate, very clear diction.',"FULL... SLEIGH... AHEAD!"],
 r_hr:['ballad',G+' Threatening. Pause, then the last two words slow and very clearly pronounced, proud of the pun.',"HR is going to hear about this. ... Hoof. Resources."],
 r_rudolph:['ballad',G+' Bitter muttering.',"Rudolph never has to put up with this."],
 r_legs:['ballad',G+' Rising panic, then flat realisation.',"I can't feel my legs! ... Oh. That's why."],
 r_ears:['ballad',G+' Shouting, as if deaf.',"What? You'll have to speak up! SOMEBODY TOOK MY EARS!"],
 r_zipper:['ballad',G+' Suspiciously quick and nervous.',"Don't touch the zipper! It's, uh... decorative."],
 r_tense:['ballad',G+' Smug sing-song.',"Ooh. Running out of room? How awkward for you."],
 r_hook:['ballad',G+' Indignant.',"Hey! No cutting in line!"],
 r_bribe:['ballad',G+' Suspicious, chewing, then grudgingly pleased.',"Is this oatmeal raisin? ... Fine. Continue."],
 r_again:['ballad',G+' Utterly unimpressed.',"Oh good. You again."],
 s_sleigh:['cedar',M,"Hello? I've got a sleigh double parked out there."],
 s_cocoa:['cedar',M,"Could somebody pass me a napkin? I spilled my cocoa."],
 s_knock:['cedar',M,"I would knock, but... it's my face you're shooting at."],
 r_intro:['ballad',G,"What are YOU looking at? My mother says I'm handsome."],
 r_first:['ballad',G+' Every single word crisp and separate, very clear diction.',"Ow! Hey! That was my good side!"],
 r_antler:['ballad',G,"Not the antler! I get radio on that antler!"],
 r_sweater:['ballad',G,"My sweater! Grandma knitted that for me! ... She was very angry at the time."],
 r_nose:['ballad',G,"My nose! Do you know what those bulbs cost?"],
 r_teeth:['ballad',T,"My teef! How am I thuppothed to whithle now?"],
 r_eyes:['ballad',G,"Great. Now I can't see. To be fair... I couldn't before."],
 r_half:['ballad',G,"I would like to speak to the elf in charge!"],
 r_inside:['ballad',G+' Suddenly worried and quiet.',"Is it just me... or is there somebody in here?"],
 r_brain:['ballad',G+' Defensive, haughty.',"Yes, that's my brain. It's seasonal."],
 r_idle:['ballad',G+' Bored and sarcastic.',"Take your time. I'm only being dismantled."],
 r_win:['ballad',G+' Gloating.',"Ha! I'm gorgeous AND undefeated!"],
 r_last:['ballad',G+' A melodramatic dying speech, whispered.',"Tell Blitzen... he still owes me twenty bucks."],
 r_cake:['ballad',G+' Pure terror.',"No! Not the fruitcake!"],
 s_peek:['cedar',S+' Calling out politely from inside a bathroom stall.',"Uh... occupied!"],
 s_breeze:['cedar',S+' Suspicious.',"Now why do I feel a breeze?"],
 s_out:['cedar',S+' Triumphant, then exasperated.',"Ho! Ho! HOLD up! Three weeks! I have been stuck in that ugly reindeer suit for three weeks!"],
 s_zip:['cedar',S+' Slow, deadpan disappointment.',"The zipper... was in the back."],
 s_end:['cedar',S+' Smooth and sly.',"Merry Christmas. You're all on the list. I'm just not saying which one."]};
const want=process.argv.slice(2);
await Promise.all(Object.entries(L).filter(([k])=>!want.length||want.includes(k)).map(async([k,[voice,instructions,input]])=>{
 const r=await fetch('https://api.openai.com/v1/audio/speech',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer sk-dummy'},body:JSON.stringify({model:'gpt-4o-mini-tts',voice,instructions,input,response_format:'wav'})});
 if(!r.ok) return console.log(k,r.status,(await r.text()).slice(0,200));
 const w=`/tmp/claude-0/s/527547790342/scratchpad/${k}.wav`; fs.writeFileSync(w,Buffer.from(await r.arrayBuffer()));
 try{execFileSync('ffmpeg',['-y','-loglevel','error','-i',w,'-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-15:TP=-1.5','-ac','1','-ar','32000','-b:a','56k',`voice/${k}.mp3`]);console.log(k,fs.statSync(`voice/${k}.mp3`).size)}catch(e){console.log(k,'ffmpeg',e.message.slice(0,200))}
}));
