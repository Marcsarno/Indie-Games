"""Makes the game's sound effects from scratch: no recordings, every sound is built here
from sine waves, noise and filters, so the set is original and can be remade at will.

    python3 tools/make_sfx.py [outdir]     # default: project/audio/sfx

Short sounds are 16-bit mono WAV (cheap to play several at once); the long ones (crowd,
fanfare, drum roll) are Ogg Vorbis. A name with variants is written as name_1, name_2 ...
and the game picks one at random, with a small random pitch change, so a rally never
sounds like a machine. The levels printed at the end are what `autoload/sfx.gd` mixes.
Needs numpy and ffmpeg.
"""
import os
import subprocess
import sys
import tempfile
import wave

import numpy as np

SR = 44100
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "..", "project", "audio", "sfx")
R = np.random.default_rng(2026)


# ---------------------------------------------------------------- building blocks

def T(d):
    return np.arange(int(round(d * SR))) / SR


def noise(d):
    return R.standard_normal(int(round(d * SR)))


def fall(d):
    """A tiny burst of noise that fades out (a grain of sand, a bit of rattle)."""
    x = noise(d)
    return x * np.linspace(1, 0, len(x))


def mode(f, tau, d, a=1.0, ph=0.0):
    """One ringing partial: a sine at f Hz dying away with time constant tau."""
    t = T(d)
    return a * np.sin(2 * np.pi * f * t + ph) * np.exp(-t / tau)


def add(*parts):
    """Mixes (signal, start in seconds) pairs into one signal."""
    n = max(int(round(s * SR)) + len(x) for x, s in parts)
    out = np.zeros(n)
    for x, s in parts:
        i = int(round(s * SR))
        out[i:i + len(x)] += x
    return out


def spectral(x, fn):
    """Filters x by the gain curve fn(frequency) (zero-phase, via the FFT)."""
    n = len(x)
    N = 1 << max(0, (2 * n - 1).bit_length())
    f = np.maximum(np.fft.rfftfreq(N, 1 / SR), 1.0)
    return np.fft.irfft(np.fft.rfft(x, N) * fn(f), N)[:n]


def lp(fc, order=2):
    return lambda f: 1 / np.sqrt(1 + (f / fc) ** (2 * order))


def hp(fc, order=2):
    return lambda f: 1 / np.sqrt(1 + (fc / f) ** (2 * order))


def bp(fc, octaves):
    """A band-pass bell octaves wide (at half height) around fc."""
    s = octaves / 2.355
    return lambda f: np.exp(-0.5 * (np.log2(f / fc) / s) ** 2)


def both(a, b):
    return lambda f: a(f) * b(f)


def sweep_bp(x, fc_at, octaves, frame=1024):
    """A band-pass whose centre moves with time: fc_at(t) in Hz."""
    hop = frame // 4
    win = np.hanning(frame)
    n = len(x)
    pad = np.concatenate([np.zeros(frame), x, np.zeros(frame)])
    out = np.zeros(len(pad))
    norm = np.zeros(len(pad))
    f = np.maximum(np.fft.rfftfreq(frame, 1 / SR), 1.0)
    for i in range(0, len(pad) - frame, hop):
        t = max(0.0, (i + frame / 2 - frame) / SR)
        S = np.fft.rfft(pad[i:i + frame] * win) * bp(fc_at(t), octaves)(f)
        out[i:i + frame] += np.fft.irfft(S, frame) * win
        norm[i:i + frame] += win ** 2
    return (out / np.maximum(norm, 1e-3))[frame:frame + n]


def conv(x, h):
    n = len(x) + len(h) - 1
    N = 1 << (n - 1).bit_length()
    return np.fft.irfft(np.fft.rfft(x, N) * np.fft.rfft(h, N), N)[:n]


def ramp(d, a, r):
    """Envelope: up over a seconds, held, down over the last r seconds."""
    t = T(d)
    return np.clip(np.minimum(t / max(a, 1e-4), (d - t) / max(r, 1e-4)), 0, 1)


def reverb(x, rt=0.9, wet=0.12, tone=3500, pre=0.014):
    """A stadium (or a smaller space): a noise tail that dies away in rt seconds."""
    n = int(rt * 1.1 * SR)
    t = np.arange(n) / SR
    ir = R.standard_normal(n) * np.exp(-6.9 * t / rt)
    ir = spectral(ir, lp(tone, 1))
    ir[:int(pre * SR)] = 0.0
    ir /= np.sqrt(np.sum(ir ** 2))
    w = conv(x, ir)
    out = np.zeros(len(w))
    out[:len(x)] += x
    return out + wet * w


def click(d=0.0018, fc=2000, a=1.0):
    x = noise(d) * np.linspace(1, 0, int(round(d * SR))) ** 2
    return spectral(x, hp(fc)) * a


def tone_track(f):
    """Phase of a tone whose frequency follows the array f (one value a sample)."""
    return 2 * np.pi * np.cumsum(f) / SR


# ------------------------------------------------------------------ instruments

def bell(f, tau=0.4, a=1.0, d=None):
    """A small glassy chime: a few slightly stretched partials."""
    d = d or tau * 4
    out = np.zeros(int(round(d * SR)))
    for i, (r, g) in enumerate([(1.0, 1.0), (2.01, 0.45), (3.02, 0.22), (4.23, 0.14), (5.41, 0.08)]):
        if f * r < SR / 2 - 500:
            out += mode(f * r, tau / (1 + 0.7 * i), d, g)
    return add((out * a, 0), (click(0.001, 3000, 0.15 * a), 0))


def marimba(f, tau=0.35, a=1.0):
    d = tau * 4
    x = mode(f, tau, d) + mode(f * 3.93, tau * 0.28, d, 0.35) + mode(f * 9.2, tau * 0.08, d, 0.1)
    return add((x, 0), (click(0.0012, 1500, 0.25), 0)) * a


def brass(f, d, a=1.0):
    """A bright cartoon trumpet: harmonics that open up on the attack, a little vibrato."""
    t = T(d)
    bright = 0.3 + 0.55 * np.minimum(t / 0.04, 1) - 0.15 * np.minimum(t / 0.5, 1)
    vib = 1 + 0.007 * np.sin(2 * np.pi * 5.6 * t) * np.clip((t - 0.18) / 0.25, 0, 1)
    ph = tone_track(f * vib)
    x = np.zeros(len(t))
    for k in range(1, 13):
        if f * k < 9000:
            x += bright ** (k - 1) / k * np.sin(k * ph)
    return x * ramp(d, 0.018, min(0.08, d * 0.4)) * a


def pluck(f, a=1.0):
    d = 0.9
    return add(((mode(f, 0.35, d) + mode(2 * f, 0.2, d, 0.4) + mode(3 * f, 0.12, d, 0.2)) * a, 0), (click(0.001, 2500, 0.1 * a), 0))


def sparkle(d=0.5, n=9, a=1.0, lo=0):
    notes = [2093, 2349, 2637, 3136, 3520, 4186][lo:]
    parts = []
    for i in range(n):
        f = notes[R.integers(len(notes))] * R.uniform(0.997, 1.003)
        parts.append((bell(f, 0.09, R.uniform(0.35, 1.0)), R.uniform(0, d * 0.7)))
    return add(*parts) * a


def whoosh(d, f0, f1, f2, octaves=0.9, peak=0.6):
    """Air: noise through a band that rises from f0 to f1 (at peak) and falls to f2."""
    def fc(t):
        k = t / d
        if k < peak:
            return f0 + (f1 - f0) * k / peak
        return f1 + (f2 - f1) * (k - peak) / (1 - peak)
    t = T(d)
    k = t / d
    e = np.where(k < peak, (k / peak) ** 2, np.cos(np.pi / 2 * np.clip((k - peak) / (1 - peak), 0, 1)) ** 1.5)
    return sweep_bp(noise(d), fc, octaves) * e


def boom(f0, f1, d, tau):
    t = T(d)
    f = f1 + (f0 - f1) * np.exp(-t / (d * 0.25))
    return np.sin(tone_track(f)) * np.exp(-t / tau) * np.minimum(t / 0.002, 1)


# ---------------------------------------------------------------- tennis sounds

def pock(j=1.0, bright=1.0, body=1.0, ping=1.0):
    """The ball off the strings: a hollow knock with a short string ping."""
    d = 0.2
    x = (mode(470 * j, 0.018, d) + mode(1150 * j, 0.010, d, 0.75 * bright, 0.3)
         + mode(2420 * j, 0.006, d, 0.5 * bright, 1.1) + mode(3650 * j, 0.0035, d, 0.35 * bright, 2.0)
         + mode(760 * j, 0.055, d, 0.2 * ping) + mode(118 * j, 0.024, d, 0.9 * body))
    return add((x, 0), (click(0.0018, 2500, 1.1 * bright), 0))


def tok(j=1.0):
    """The ball on a hard court."""
    d = 0.14
    x = (mode(205 * j, 0.02, d) + mode(560 * j, 0.012, d, 0.55, 0.4)
         + mode(1350 * j, 0.006, d, 0.35, 1.0) + mode(2600 * j, 0.003, d, 0.2, 2.0))
    return add((x, 0), (click(0.0012, 1500, 0.5), 0))


def pff(j=1.0):
    """The ball into sand: a soft puff and a few grains."""
    d = 0.18
    t = T(d)
    puff = spectral(noise(d) * np.minimum(t / 0.004, 1) * np.exp(-t / 0.035), both(lp(900 * j), hp(120, 1)))
    grains = [(spectral(fall(0.002), bp(R.uniform(2500, 5000), 1.0)) * R.uniform(0.1, 0.3),
               R.uniform(0.004, 0.07)) for _ in range(9)]
    return add((puff * 1.6, 0), (mode(88 * j, 0.03, d, 0.8), 0), *grains)


def squeak(f0, d, wob):
    """A sneaker on the hard court."""
    t = T(d)
    f = f0 * (1 + 0.12 * t / d) + 90 * np.sin(2 * np.pi * wob * t) + 40 * np.sin(2 * np.pi * wob * 2.3 * t)
    ph = tone_track(f)
    e = np.minimum(t / 0.006, 1) * np.clip((d - t) / 0.03, 0, 1) * (0.75 + 0.25 * np.sin(2 * np.pi * 63 * t))
    x = (np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.18 * np.sin(3 * ph)) * e
    return x + spectral(noise(d) * e, bp(f0 * 1.5, 1.0)) * 0.25


def sand_step():
    d = 0.12
    grains = []
    for _ in range(26):
        g = spectral(fall(0.0016), bp(R.uniform(2500, 6500), 1.0))
        grains.append((g * R.uniform(0.2, 1.0), R.exponential(0.022)))
    t = T(d)
    thud = spectral(noise(d) * np.exp(-t / 0.02), lp(500)) * 0.8 + mode(130, 0.02, d, 0.5)
    return add((thud, 0), *[(g, min(s, 0.09)) for g, s in grains])


# ----------------------------------------------------------------------- crowd

VOWELS = {  # formants of an adult voice: (Hz, bandwidth Hz, gain); children sit ~20% higher
    "a": [(800, 80, 1.0), (1200, 90, 0.6), (2500, 120, 0.25), (3500, 150, 0.12)],
    "e": [(500, 70, 1.0), (1800, 100, 0.5), (2500, 120, 0.3), (3500, 150, 0.12)],
    "i": [(300, 60, 1.0), (2300, 100, 0.4), (3000, 120, 0.3), (3600, 150, 0.12)],
    "o": [(500, 70, 1.0), (900, 80, 0.6), (2500, 120, 0.15), (3500, 150, 0.08)],
    "u": [(320, 60, 1.0), (800, 80, 0.35), (2300, 120, 0.1), (3300, 150, 0.06)],
    "aw": [(600, 80, 1.0), (950, 90, 0.6), (2600, 120, 0.15), (3400, 150, 0.08)],
}


def vowel_ir(v, scale=1.0):
    t = T(0.05)
    h = sum(g * np.exp(-np.pi * bw * scale * t) * np.sin(2 * np.pi * F * scale * t) for F, bw, g in VOWELS[v])
    return h / np.max(np.abs(h))


def voice_source(f):
    """A buzzy vocal source following the pitch track f, with some breath."""
    ph = np.cumsum(f) / SR
    saw = 2 * (ph % 1.0) - 1
    return spectral(saw, lp(4500, 2)) + noise(len(f) / SR) * 0.22


def wander(n, depth=0.02, speed=3.0):
    """A slow random pitch drift (a ratio around 1)."""
    k = max(2, int(n / SR * speed) + 2)
    pts = R.uniform(-depth, depth, k)
    return 1 + np.interp(np.arange(n), np.linspace(0, n, k), pts)


def crowd_voices(d, n, vowels, shape, spread=0.25, hold=(0.5, 1.4), rel=(0.3, 0.6), kids=0.45):
    """n voices together. shape(t, d) gives a pitch ratio over time for one voice (array)."""
    groups = {}
    N = int(round(d * SR))
    for _ in range(n):
        kid = R.random() < kids
        base = R.uniform(240, 360) if kid else (R.uniform(100, 145) if R.random() < 0.5 else R.uniform(175, 235))
        start = R.uniform(0, spread)
        length = min(d - start, R.uniform(*hold) + R.uniform(*rel))
        if length <= 0.1:
            continue
        t = T(length)
        m = len(t)
        f = base * shape(t, length) * wander(m, 0.015, 4.0)
        src = voice_source(f)
        e = ramp(length, R.uniform(0.05, 0.15), R.uniform(*rel)) * R.uniform(0.5, 1.0)
        key = (vowels[R.integers(len(vowels))], kid)
        x = np.zeros(N)
        i = int(start * SR)
        x[i:i + m] = (src * e)[:N - i]
        groups[key] = groups.get(key, 0) + x
    out = np.zeros(N + int(0.05 * SR) - 1)
    for (v, kid), x in groups.items():
        out += conv(x, vowel_ir(v, 1.2 if kid else 1.0))
    return spectral(out[:N], both(lp(4200, 2), hp(90, 1)))


CLAPS = None


def clap_bank():
    global CLAPS
    if CLAPS is None:
        CLAPS = []
        for _ in range(40):
            d = 0.035
            t = T(d)
            x = noise(d) * np.minimum(t / 0.0005, 1) * np.exp(-t / R.uniform(0.004, 0.009))
            CLAPS.append(spectral(x, bp(R.uniform(900, 2300), 1.6)))
    return CLAPS


def applause(d, clappers=40, env=None):
    bank = clap_bank()
    N = int(round(d * SR))
    out = np.zeros(N + SR)
    for _ in range(clappers):
        rate = R.uniform(3.2, 5.5)
        amp = R.uniform(0.3, 1.0)
        t = R.uniform(0, 1 / rate)
        while t < d:
            c = bank[R.integers(len(bank))]
            i = int(t * SR)
            out[i:i + len(c)] += c * amp * R.uniform(0.7, 1.0)
            t += (1 / rate) * R.uniform(0.9, 1.1)
    out = out[:N]
    return out * (env if env is not None else 1.0)


def whistle(d, f0=2200, up=1.35):
    t = T(d)
    f = f0 * (1 + (up - 1) * np.sin(np.pi * np.minimum(t / (d * 0.6), 1) / 2)) * (1 + 0.01 * np.sin(2 * np.pi * 7 * t))
    ph = tone_track(f)
    return (np.sin(ph) + 0.12 * np.sin(2 * ph)) * ramp(d, 0.04, d * 0.35) + noise(d) * 0.04 * ramp(d, 0.04, d * 0.35)


def cheer(d, voices, claps, whistles, level):
    def shape(t, L):
        rise = np.minimum(t / 0.25, 1)
        return (1 + R.uniform(0.08, 0.25) * rise) * (1 - R.uniform(0.05, 0.15) * t / L)

    x = crowd_voices(d, voices, ["a", "a", "e", "o", "aw"], shape, spread=0.2, hold=(0.4, d * 0.55), rel=(0.3, 0.7))

    def woo(t, L):  # a few "woo!"s
        return 1.3 + 0.7 * np.sin(np.pi * np.minimum(t / (L * 0.5), 1) / 2) - 0.3 * t / L

    x = x + 0.7 * crowd_voices(d, max(2, voices // 6), ["u", "o"], woo, spread=0.4, hold=(0.3, 0.6), rel=(0.2, 0.4), kids=0.6)
    e = ramp(d, 0.25, d * 0.5)
    parts = [(x, 0), (applause(d, claps, e) * 0.5, 0)]
    for i in range(whistles):
        parts.append((whistle(R.uniform(0.45, 0.7), R.uniform(2000, 2800)) * 0.18, R.uniform(0.1, d * 0.4)))
    y = add(*parts)
    return reverb(y, 1.5, 0.35, 3000) * level


# ----------------------------------------------------------------------- saving

LEVELS = []


def save(name, x, peak_db=-1.0, ogg=False):
    x = np.asarray(x, dtype=float)
    # Trim the silent tail, fade the last 4 ms.
    a = np.abs(x)
    lim = np.max(a) * 10 ** (-48 / 20)
    idx = np.nonzero(a > lim)[0]
    if len(idx):
        x = x[:idx[-1] + 1]
    f = min(len(x), int(0.004 * SR))
    x[-f:] *= np.linspace(1, 0, f)
    x = x / max(np.max(np.abs(x)), 1e-9) * 10 ** (peak_db / 20)
    pcm = (np.clip(x, -1, 1) * 32767).astype(np.int16)
    os.makedirs(OUT, exist_ok=True)
    win = int(0.1 * SR)
    loud = max(np.sqrt(np.mean(x[i:i + win] ** 2)) for i in range(0, max(1, len(x) - win + 1), win // 4))
    LEVELS.append((name, len(x) / SR, peak_db, 20 * np.log10(max(loud, 1e-9)), "ogg" if (ogg or len(x) / SR > 0.7) else "wav"))
    # Short knocks stay WAV (no decoding when many play at once); longer sounds are Ogg.
    ogg = ogg or len(x) / SR > 0.7
    path = os.path.join(OUT, name + (".ogg" if ogg else ".wav"))
    with tempfile.TemporaryDirectory() as tmp:
        wav = os.path.join(tmp, "x.wav") if ogg else path
        with wave.open(wav, "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(SR)
            w.writeframes(pcm.tobytes())
        if ogg:
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-c:a", "libvorbis", "-q:a", "4", path], check=True)


def loop_seam(x, fade):
    """Makes x loop without a seam: its last `fade` seconds are faded into its start."""
    F = int(fade * SR)
    body = x[:-F].copy()
    k = np.linspace(0, 1, F)
    body[:F] = body[:F] * np.sqrt(k) + x[-F:] * np.sqrt(1 - k)
    return body


# ------------------------------------------------------------------------- the set

def make_all():
    room = dict(rt=0.9, wet=0.10, tone=3500)

    # Rackets. Hers: three slightly different knocks; a perfect one rings with a chime.
    for i, j in enumerate([1.0, 0.955, 1.045]):
        save(f"hit_{i + 1}", reverb(pock(j), **room))
    save("hit_perfect", reverb(add((pock(1.03, 1.5, 1.1, 1.6), 0), (bell(1568, 0.3, 0.22), 0.02),
                                   (bell(2349, 0.24, 0.16), 0.07)), 1.0, 0.14, 4000))
    # The CPU's, across the court: duller and further away.
    for i, j in enumerate([0.98, 1.03]):
        save(f"hit_far_{i + 1}", reverb(spectral(pock(j, 0.7), lp(2400)), 1.0, 0.22, 3000), -4.0)
    # Her slam (swipe up): a crack, a thump and the air behind it.
    t = T(0.012)
    crack = spectral(noise(0.012) * np.exp(-t / 0.003), hp(1500)) * 0.8
    save("slam", reverb(add((pock(0.93, 1.3, 1.8, 1.2), 0), (crack, 0), (boom(95, 55, 0.25, 0.06) * 0.7, 0),
                            (whoosh(0.3, 2400, 2400, 500, 1.0, 0.05) * 0.3, 0.015)), 1.0, 0.14))
    # The super shot: a boom, a crack, a rush of air and sparkles.
    save("super_hit", reverb(add((boom(120, 38, 0.7, 0.2), 0), (pock(0.9, 1.6, 2.0, 1.5), 0), (crack * 1.4, 0),
                                 (whoosh(0.5, 3000, 3000, 400, 1.2, 0.05) * 0.45, 0.01),
                                 (sparkle(0.6, 10, 0.35), 0.05)), 1.4, 0.25, 3000))

    # Bounces: a knock on the hard court, a puff on the sand.
    for i, j in enumerate([1.0, 1.07]):
        save(f"bounce_{i + 1}", reverb(tok(j), 0.9, 0.12, 3000), -5.0)
    for i, j in enumerate([1.0, 0.92]):
        save(f"bounce_sand_{i + 1}", reverb(pff(j), 0.35, 0.04, 3000), -6.0)

    # Into the net: a soft thump and the mesh rattling.
    d = 0.45
    t = T(d)
    slaps, at = [], 0.0
    for k in range(9):
        at += R.uniform(0.012, 0.04)
        s = spectral(noise(0.008) * np.exp(-T(0.008) / 0.003), bp(R.uniform(800, 1500), 1.5))
        slaps.append((s * 0.9 * np.exp(-at / 0.1), at))
    mesh = spectral(noise(d) * np.exp(-t / 0.09), bp(700, 1.6)) * 0.5
    save("net", reverb(add((mode(92, 0.06, d) + mode(185, 0.04, d, 0.5), 0), (mesh, 0), *slaps), 0.9, 0.1), -3.0)

    # Air: her racket swing (peaks as it meets the ball), a sideways run.
    save("swing_1", whoosh(0.24, 450, 1600, 700, 0.9, 0.65), -6.0)
    save("swing_2", whoosh(0.26, 380, 1400, 600, 0.9, 0.7), -6.0)
    save("dash", whoosh(0.2, 300, 850, 400, 1.0, 0.4), -7.0)
    # Shoes: squeaks on the hard court, a crunch on the sand.
    for i, (f0, d, w) in enumerate([(2350, 0.1, 47), (2700, 0.085, 55), (2500, 0.12, 39)]):
        save(f"squeak_{i + 1}", reverb(squeak(f0, d, w), 0.8, 0.1), -8.0)
    for i in range(2):
        save(f"step_sand_{i + 1}", sand_step(), -8.0)
    # The serve toss: a little whoosh up from the hand.
    save("toss", add((mode(320, 0.01, 0.05) * 0.6, 0), (whoosh(0.16, 700, 1800, 2200, 0.8, 0.5) * 0.6, 0.01)), -8.0)

    # Calls and points.
    save("fault", reverb(add((marimba(784, 0.2) * 0.9, 0), (marimba(587, 0.25), 0.14)), 0.8, 0.12), -4.0)
    save("point_win", reverb(add(*[(bell(f, 0.45), k * 0.06) for k, f in enumerate([1047, 1319, 1568, 2093])],
                                 (sparkle(0.5, 7, 0.4), 0.2)), 1.0, 0.2, 4000), -3.0)
    save("point_lose", reverb(add((marimba(659, 0.3) * 0.8, 0), (marimba(523, 0.4) * 0.7, 0.16)), 0.9, 0.15), -6.0)
    # Match point: a drum roll that builds, then a cymbal.
    parts, at = [], 0.0
    while at < 1.15:
        k = at / 1.15
        dd = 0.12
        tt = T(dd)
        sn = spectral(noise(dd) * np.exp(-tt / 0.035), both(hp(1500, 1), lp(8000, 1))) + mode(185, 0.03, dd, 0.6)
        parts.append((sn * (0.25 + 0.75 * k) * R.uniform(0.85, 1.0), at))
        at += 1 / (12 + 12 * k)
    tt = T(1.2)
    cym = spectral(noise(1.2) * np.exp(-tt / 0.45), hp(4000, 1)) * 0.45
    hit = add((spectral(noise(0.15) * np.exp(-T(0.15) / 0.05), hp(1200, 1)) * 1.2, 0), (mode(150, 0.08, 0.3, 0.9), 0))
    save("drumroll", reverb(add(*parts, (hit, 1.2), (cym, 1.2), (boom(90, 50, 0.4, 0.12) * 0.8, 1.2)), 1.2, 0.18), -2.0, ogg=True)

    # The end of a match: a trumpet fanfare for a win, a soft "aww" tune for a loss.
    notes = [(392, 0.00, 0.11), (523, 0.13, 0.11), (659, 0.26, 0.11), (784, 0.39, 0.34), (659, 0.80, 0.11)]
    parts = [(brass(f, d, 0.8), s) for f, s, d in notes]
    for f in [523, 659, 784, 1047]:
        parts.append((brass(f, 1.15, 0.55 if f != 1047 else 0.75), 0.95))
    parts += [(boom(130, 65, 0.5, 0.15) * 0.8, 0.0), (boom(130, 65, 0.6, 0.2) * 0.9, 0.95),
              (spectral(noise(1.3) * np.exp(-T(1.3) / 0.5), hp(5000, 1)) * 0.25, 0.95), (sparkle(0.8, 10, 0.4), 1.0)]
    save("fanfare", reverb(add(*parts), 1.3, 0.2, 4000), -2.0, ogg=True)
    save("lose_sting", reverb(add((marimba(784, 0.45) * 0.8, 0), (marimba(659, 0.45) * 0.7, 0.22),
                                  (marimba(523, 0.6) * 0.65, 0.44), (bell(659, 0.6, 0.25), 0.9),
                                  (bell(784, 0.6, 0.2), 0.9)), 1.2, 0.2), -4.0, ogg=True)

    # Menus and screens.
    save("ui_tick", add((mode(1900, 0.006, 0.05) + mode(3800, 0.003, 0.05, 0.4), 0), (click(0.001, 3000, 0.3), 0)), -10.0)
    t = T(0.12)
    f = 260 + 260 * np.exp(-t / 0.02)
    save("ui_tap", np.sin(tone_track(f)) * np.exp(-t / 0.03) * np.minimum(t / 0.002, 1), -8.0)
    f = 280 + 540 * (1 - np.exp(-t / 0.02))
    save("ui_pop", add((np.sin(tone_track(f)) * np.exp(-t / 0.03) * np.minimum(t / 0.002, 1), 0), (bell(1568, 0.1, 0.2), 0.03)), -7.0)
    save("start", reverb(add((whoosh(0.3, 400, 2500, 2500, 1.0, 0.9) * 0.45, 0), (bell(1047, 0.4), 0.2),
                             (bell(1568, 0.5), 0.28)), 1.0, 0.18), -4.0)
    save("locked", add((marimba(220, 0.12), 0), (marimba(220, 0.12) * 0.8, 0.13)), -6.0)
    save("sparkle", reverb(sparkle(0.5, 9, 1.0), 1.0, 0.2, 5000), -6.0)
    for i, f in enumerate([1319, 1568, 2093]):
        save(f"star_{i + 1}", reverb(add((bell(f, 0.5), 0), (sparkle(0.3, 4, 0.3, 2), 0.04)), 1.0, 0.2, 5000), -4.0 + i)
    save("rank_up", reverb(add(*[(bell(f, 0.5), k * 0.045) for k, f in enumerate([1047, 1319, 1568, 2093, 2637])],
                               (sparkle(0.8, 12, 0.5), 0.2)), 1.2, 0.25, 4500), -3.0)
    # A riser for the rankings climb and the super shot's slow motion.
    d = 1.0
    t = T(d)
    rise = sweep_bp(noise(d), lambda tt: 300 + 2700 * (tt / d) ** 1.5, 0.8) * (t / d) ** 1.5
    tone = np.sin(tone_track(220 + 660 * (t / d) ** 2)) * (0.6 + 0.4 * np.sin(2 * np.pi * (8 + 12 * t / d) * t)) * (t / d) * 0.25
    save("climb", rise + tone, -6.0)
    tone = np.sin(tone_track(140 + 760 * (t / d) ** 2)) * (0.6 + 0.4 * np.sin(2 * np.pi * (6 + 18 * t / d) * t)) * (t / d) * 0.35
    rise = sweep_bp(noise(d), lambda tt: 200 + 3800 * (tt / d) ** 1.7, 0.7) * (t / d) ** 1.4
    save("super_rise", rise + tone, -4.0)
    # The super meter full: a harp run and a shimmer.
    run = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760, 2093]
    save("super_ready", reverb(add(*[(pluck(f, 0.7), k * 0.032) for k, f in enumerate(run)], (sparkle(0.5, 8, 0.4), 0.3)),
                               1.3, 0.3, 4500), -3.0)
    # The opponent card: a whoosh in, a slam with a metal shing, then sparkles.
    save("card_whoosh", whoosh(0.32, 250, 2200, 900, 1.0, 0.75), -4.0)
    shing = sum(mode(f, R.uniform(0.25, 0.5), 1.0, a) for f, a in [(2400, 0.4), (3170, 0.3), (4410, 0.25), (5230, 0.2), (6100, 0.15)])
    save("card_slam", reverb(add((boom(110, 45, 0.5, 0.12), 0), (crack, 0), (shing * 0.5, 0.005)), 1.2, 0.25), -2.0)

    # The crowd.
    save("cheer_big", cheer(2.6, 40, 30, 2, 1.0), -2.0, ogg=True)
    save("cheer_small", cheer(1.5, 18, 14, 0, 1.0), -4.0, ogg=True)
    save("ooh", reverb(crowd_voices(1.4, 30, ["u", "o"], lambda t, L: 1 + 0.35 * np.sin(np.pi * np.minimum(t / (L * 0.7), 1)) - 0.12 * t / L,
                                    spread=0.15, hold=(0.6, 0.9), rel=(0.3, 0.5)), 1.5, 0.35, 3000), -4.0, ogg=True)
    save("aww", reverb(crowd_voices(1.3, 26, ["aw", "a", "o"], lambda t, L: 1.3 - 0.45 * np.minimum(t / L, 1) ** 0.8,
                                    spread=0.12, hold=(0.4, 0.7), rel=(0.3, 0.5)), 1.5, 0.35, 3000), -6.0, ogg=True)
    d = 3.6
    save("applause", reverb(applause(d, 50, ramp(d, 0.3, 1.4)) + 0.3 * crowd_voices(d, 10, ["u", "o", "a"],
                            lambda t, L: 1.4 + 0.4 * np.minimum(t / 0.3, 1), spread=1.5, hold=(0.3, 0.6), rel=(0.2, 0.4), kids=0.6),
                            1.5, 0.3, 3000), -3.0, ogg=True)
    # The murmur of a full stadium between points: talk, a few claps; loops without a seam.
    d = 13.5
    N = int(d * SR)
    groups = {}
    for _ in range(56):
        kid = R.random() < 0.4
        base = R.uniform(240, 340) if kid else R.uniform(100, 230)
        f = np.full(N, base)
        syls = []
        tt = R.uniform(0, 0.5)
        while tt < d:
            syl = R.uniform(0.1, 0.28)
            i0, i1 = int(tt * SR), min(N, int((tt + syl) * SR))
            syls.append((i0, i1, ["a", "e", "i", "o", "u", "aw"][R.integers(6)], R.uniform(0.5, 1.0)))
            f[i0:i1] = base * R.uniform(0.9, 1.12)
            tt += syl + (R.uniform(0.0, 0.12) if R.random() < 0.85 else R.uniform(0.3, 1.2))
        src = voice_source(f * wander(N, 0.02, 2.0))
        for i0, i1, v, amp in syls:
            g = groups.setdefault((v, kid), np.zeros(N))
            g[i0:i1] += src[i0:i1] * ramp((i1 - i0) / SR, 0.02, 0.04)[:i1 - i0] * amp
    talk = np.zeros(N + int(0.05 * SR) - 1)
    for (v, kid), x in groups.items():
        talk += conv(x, vowel_ir(v, 1.2 if kid else 1.0))
    talk = spectral(talk[:N], both(lp(3200, 2), hp(110, 1)))
    rumble = spectral(noise(d), both(lp(300, 1), hp(40, 1)))
    rumble *= 0.3 * np.std(talk) / np.std(rumble)
    bed = reverb(talk + rumble + applause(d, 3) * 0.08, 1.6, 0.55, 2500)
    save("crowd_loop", loop_seam(bed[:N], 1.5), -12.0, ogg=True)


if __name__ == "__main__":
    make_all()
    print(f"{'name':16} {'secs':>5} {'peak dB':>8} {'loudest 0.1 s dB':>17}  file")
    for name, secs, peak, loud, ext in LEVELS:
        print(f"{name:16} {secs:5.2f} {peak:8.1f} {loud:17.1f}  {ext}")
    print(f"{len(LEVELS)} sounds in {os.path.normpath(OUT)}")
