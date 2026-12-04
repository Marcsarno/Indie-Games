"""Makes the two background music loops (original tunes, synthesised here).

    python3 tools/make_music.py      # writes project/audio/music_title.ogg and music_match.ogg

Each loop is a whole number of bars, and every note's tail that runs past the end is
added back at the start, so the loop has no seam. Needs numpy and ffmpeg.
"""
import os
import subprocess
import sys
import tempfile
import wave

import numpy as np

RATE = 32000
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "project", "audio")

NOTE = {n: i for i, n in enumerate(["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"])}


def hz(name):
    """'C4' -> 261.6 Hz."""
    return 440.0 * 2 ** ((NOTE[name[:-1]] + 12 * (int(name[-1]) + 1) - 69) / 12)


def env(n, attack, decay):
    t = np.arange(n) / RATE
    a = np.clip(t / max(attack, 1e-4), 0, 1)
    return a * np.exp(-t / decay)


def voice(kind, f, dur):
    n = int(dur * RATE)
    t = np.arange(n) / RATE
    if kind == "lead":      # soft square: a few odd harmonics, a little vibrato
        ph = 2 * np.pi * f * t + 0.004 * np.sin(2 * np.pi * 5.5 * t) * f
        s = np.sin(ph) + np.sin(3 * ph) / 4 + np.sin(5 * ph) / 9
        return s * env(n, 0.01, dur * 0.9) * 0.22
    if kind == "bell":      # marimba-like pluck
        s = np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 30)
        return s * env(n, 0.002, 0.22) * 0.2
    if kind == "bass":      # round triangle
        s = 2 / np.pi * np.arcsin(np.sin(2 * np.pi * f * t))
        return s * env(n, 0.005, dur * 0.8) * 0.32
    if kind == "kick":
        fr = 55 + 90 * np.exp(-t * 35)
        s = np.sin(2 * np.pi * np.cumsum(fr) / RATE)
        return s * env(n, 0.001, 0.12) * 0.5
    if kind == "hat":
        rng = np.random.default_rng(int(f))
        s = rng.uniform(-1, 1, n)
        s = np.diff(s, prepend=0)            # brighter
        return s * env(n, 0.001, 0.025) * 0.10
    raise ValueError(kind)


def render(bpm, bars, parts):
    beat = 60.0 / bpm
    total = int(round(bars * 4 * beat * RATE))
    out = np.zeros(total)
    for kind, events in parts:
        for at, name, dur in events:
            f = hz(name) if name[-1].isdigit() else float(at * 1000)
            s = voice(kind, f, dur * beat)
            i = int(round(at * beat * RATE))
            end = i + len(s)
            if end <= total:
                out[i:end] += s
            else:   # wrap the tail to the start: a seamless loop
                cut = total - i
                out[i:] += s[:cut]
                out[:len(s) - cut] += s[cut:]
    return out


CHORDS = [  # one per bar: root for the bass, three notes for the pluck
    ("C2", ["C4", "E4", "G4"]), ("A1", ["A3", "C4", "E4"]), ("F1", ["F3", "A3", "C4"]), ("G1", ["G3", "B3", "D4"]),
    ("C2", ["C4", "E4", "G4"]), ("E1", ["G#3", "B3", "E4"]), ("F1", ["F3", "A3", "C4"]), ("G1", ["G3", "B3", "D4"]),
]

# Melody (beat, note, beats) over the eight bars; a bouncy hook, then an answer.
TITLE_TUNE = [
    (0, "E5", 0.5), (0.5, "G5", 0.5), (1, "C6", 1), (2, "G5", 0.5), (2.5, "E5", 0.5), (3, "G5", 1),
    (4, "A5", 0.5), (4.5, "G5", 0.5), (5, "E5", 1), (6, "C5", 0.5), (6.5, "E5", 0.5), (7, "A5", 1),
    (8, "F5", 0.5), (8.5, "A5", 0.5), (9, "C6", 1), (10, "A5", 0.5), (10.5, "F5", 0.5), (11, "A5", 1),
    (12, "G5", 1.5), (13.5, "F5", 0.5), (14, "D5", 1), (15, "B4", 1),
    (16, "E5", 0.5), (16.5, "G5", 0.5), (17, "C6", 1), (18, "D6", 0.5), (18.5, "C6", 0.5), (19, "G5", 1),
    (20, "G#5", 0.5), (20.5, "B5", 0.5), (21, "E6", 1), (22, "D6", 0.5), (22.5, "B5", 0.5), (23, "G#5", 1),
    (24, "A5", 0.5), (24.5, "C6", 0.5), (25, "F6", 1), (26, "E6", 0.5), (26.5, "C6", 0.5), (27, "A5", 1),
    (28, "G5", 0.5), (28.5, "A5", 0.5), (29, "B5", 0.5), (29.5, "D6", 0.5), (30, "C6", 2),
]


def parts(melody, busy):
    bass, pluck, kick, hat = [], [], [], []
    for b, (root, tri) in enumerate(CHORDS):
        o = b * 4
        bass += [(o, root, 1.5), (o + 1.5, root, 0.5), (o + 2, root[:-1] + str(int(root[-1]) + 1), 1),
                 (o + 3, root, 1)]
        steps = 8 if busy else 4
        for k in range(steps):
            pluck.append((o + k * 4 / steps, tri[[0, 1, 2, 1][k % 4]], 0.5))
        kick += [(o, "k", 0.5), (o + 2, "k", 0.5)] if busy else [(o, "k", 0.5)]
        hat += [(o + 0.5 + k, "h", 0.25) for k in range(4)]
    out = [("bass", bass), ("bell", pluck), ("kick", kick), ("hat", hat)]
    if melody:
        out.append(("lead", melody))
    return out


def write(name, samples):
    samples = samples / max(1e-6, np.max(np.abs(samples))) * 0.8
    pcm = (samples * 32767).astype("<i2").tobytes()
    os.makedirs(OUT, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        wav = os.path.join(tmp, name + ".wav")
        with wave.open(wav, "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(RATE)
            w.writeframes(pcm)
        ogg = os.path.join(OUT, name + ".ogg")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-c:a", "libvorbis", "-q:a", "2", ogg], check=True)
    print(name, "%.1f s" % (len(samples) / RATE), os.path.getsize(ogg) // 1024, "KB")


def main():
    write("music_title", render(112, 8, parts(TITLE_TUNE, True)))
    # In a match: the same chords, slower and without the tune, so it stays in the back.
    write("music_match", render(100, 8, parts([], False)))


if __name__ == "__main__":
    sys.exit(main())
