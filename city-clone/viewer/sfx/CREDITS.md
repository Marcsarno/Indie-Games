# Sound credits (viewer/sfx)

- `siren_wail.wav`, `siren_yelp.wav`: cut from **"Whelen.ogg"** by Heggyhomolit, Wikimedia Commons
  (https://commons.wikimedia.org/wiki/File:Whelen.ogg), licence **CC0** (public domain dedication).
  Wail = 0.10-4.975 s of the file, yelp = six cycles from 5.012 s; loop points crossfaded, 32 kHz mono.
- `cop_*.mp3`: police megaphone / radio lines generated with **Piper** (open-source speech engine, MIT licence,
  https://github.com/OHF-Voice/piper1-gpl / rhasspy/piper-voices). Voices: `en_US-joe-medium` (training data licence CC0)
  and `en_US-bryce-medium` (training data: public domain). Megaphone / radio effect added with ffmpeg.
  The lines and which voice says which are in `city-clone/.work/r59/lines.json`.
  Round 73: the radio lines were rewritten as generic pursuit traffic (`cop_radio1`, `5` to `14`); text, voices and the ffmpeg effect are in `city-clone/.work/r73/tts.py` and `tts.sh`.

- `engine_car.wav`: **"Car Engine Loop 96kHz, 4s"** posted by qubodup on OpenGameArt.org
  (https://opengameart.org/content/car-engine-loop-96khz-4s), a recorded car engine processed into a 4 s loop for the game Trigger.
  Licence **CC BY 3.0** (also offered under GPL 2.0 / 3.0). Changes: `engine-loop-1-normalized.wav` mixed to mono and resampled to 32 kHz.
  The game changes its playback speed with the revs. Credit is also shown in the pause menu.
- `engine_race.wav`: `loop_4_0.wav` from **"racing car engine sound loops"** by domasx2 on OpenGameArt.org
  (https://opengameart.org/content/racing-car-engine-sound-loops), licence **CC0**. Resampled to 32 kHz. Used for the motorcycle and the two supercars.
- The Tesla and the golf cart are electric: their whine is synthesized in the browser (no file).

No recorded human "pull over" clips are used: the pronunciation clips on Wikimedia Commons (CC BY-SA) could not be downloaded
(the file server rate-limited automated requests).
