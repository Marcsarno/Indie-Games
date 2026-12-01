import wave, sys, json
from piper import PiperVoice
try: from piper import SynthesisConfig
except Exception: SynthesisConfig = None
LINES = {   # id: (voice, text)
 'pull1': ('joe', 'Police! Pull over!'), 'pull2': ('bryce', 'Pull over! Now!'), 'pull3': ('joe', 'Driver! Stop the vehicle!'), 'pull4': ('bryce', 'This is the police! Pull over to the side of the road!'),
 'pull5': ('joe', 'Last warning! Pull over!'), 'pull6': ('bryce', 'Stop the car! Right now!'),
 'taunt1': ('joe', 'You are not getting away!'), 'taunt2': ('bryce', 'Give it up!'), 'taunt3': ('joe', 'Pull over and surrender the groceries!'), 'taunt4': ('bryce', 'Step away from the rotisserie chicken!'),
 'pit1': ('bryce', 'Going for the pit!'), 'pit2': ('joe', 'Box him in!'), 'block1': ('joe', 'Road block ahead! Stop the car!'),
 'bust1': ('joe', 'Hands where I can see them!'), 'bust2': ('bryce', 'Get out of the car! You are under arrest!'),
 'radio1': ('bryce', 'All units. Suspect is heading for Dave\'s house.'), 'radio2': ('joe', 'Unit down! We need backup!'), 'radio3': ('bryce', 'We lost him. All units, fall back.'), 'radio4': ('joe', 'Suspect in sight. Moving in.'), 'radio5': ('bryce', 'Dispatch, he just jumped the canal!') }
V = {}
for k, (v, text) in LINES.items():
    if v not in V: V[v] = PiperVoice.load(f'voices/en_US-{v}-medium.onnx')
    with wave.open(f'tts/{k}.wav', 'wb') as w:
        if hasattr(V[v], 'synthesize_wav'): V[v].synthesize_wav(text, w, syn_config=SynthesisConfig(length_scale=.9, noise_scale=.7, noise_w_scale=.6) if SynthesisConfig else None)
        else: V[v].synthesize(text, w, length_scale=.9)
    print(k, v, text)
json.dump({k: dict(voice=v, text=t) for k, (v, t) in LINES.items()}, open('tts/lines.json', 'w'), indent=1)
