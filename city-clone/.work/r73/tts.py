# Round 73: the police radio lines, generic (nobody on the radio knows where you are going). Run from a folder that has voices/en_US-{joe,bryce}-medium.onnx:
#   python3 tts.py <out dir for wav>    then the ffmpeg radio effect in r73/tts.sh
import wave, sys, json, os
from piper import PiperVoice
try: from piper import SynthesisConfig
except Exception: SynthesisConfig = None
LINES = {   # id: (voice, text, when it is said)
 'radio1': ('bryce', 'All units, pursuit in progress. Respond code three.', 'goal'),
 'radio5': ('bryce', 'Dispatch, he just went airborne!', 'jump'),
 'radio6': ('joe', 'Dispatch, vehicle failing to yield. Initiating pursuit.', 'spot'),
 'radio7': ('bryce', 'Dispatch, show me in pursuit. Requesting backup.', 'spot'),
 'radio8': ('joe', 'All units be advised, suspect vehicle is fleeing at high speed.', 'goal'),
 'radio9': ('bryce', 'Dispatch, requesting additional units.', 'up'),
 'radio10': ('joe', 'All available units, join the pursuit.', 'up'),
 'radio11': ('bryce', 'Dispatch, my vehicle is disabled. I am out of the pursuit.', 'down'),
 'radio12': ('joe', 'Officer needs assistance. Send another unit.', 'down'),
 'radio13': ('joe', 'Dispatch, we have lost visual on the suspect.', 'lost'),
 'radio14': ('bryce', 'Negative contact. Terminating pursuit.', 'lost') }
out = sys.argv[1] if len(sys.argv) > 1 else 'tts73'; os.makedirs(out, exist_ok=True); V = {}
for k, (v, text, when) in LINES.items():
    if v not in V: V[v] = PiperVoice.load(f'voices/en_US-{v}-medium.onnx')
    with wave.open(f'{out}/{k}.wav', 'wb') as w:
        if hasattr(V[v], 'synthesize_wav'): V[v].synthesize_wav(text, w, syn_config=SynthesisConfig(length_scale=.9, noise_scale=.7, noise_w_scale=.6) if SynthesisConfig else None)
        else: V[v].synthesize(text, w, length_scale=.9)
    print(k, v, when, text)
json.dump({k: dict(voice=v, text=t, when=w) for k, (v, t, w) in LINES.items()}, open(f'{out}/lines.json', 'w'), indent=1)
