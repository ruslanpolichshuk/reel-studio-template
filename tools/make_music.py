"""Тихая фоновая музыка для рилса Saryarqa — кодом, без чужих треков.

Что делает: четыре мягких аккорда (пэд) по 6,5 секунды, всего 26 секунд.
Плавное появление и затухание, громкость по пику около -18 dBFS:
музыка тихая и не спорит с голосом.

Запуск из папки пакета:
    python tools/make_music.py
Нужен numpy (pip install numpy). Файл music.wav появится рядом с папкой tools.
Формат: 44,1 кГц, стерео, 16 бит.

Хотите другое настроение — поменяйте аккорды в CHORDS или длительности ниже
и запустите ещё раз. Seed фиксированный: каждый запуск даёт тот же файл.
"""

from pathlib import Path
import wave

import numpy as np

SR = 44100            # частота дискретизации, Гц
DURATION = 26.0       # длина, секунды
PEAK_DBFS = -18.0     # пик громкости
FADE_IN = 3.0         # плавное появление, секунды
FADE_OUT = 4.0        # плавное затухание, секунды
SEED = 7              # фиксированное «случайное» зерно

# Аккорды: D maj7 → B m7 → G maj7 → A6 (тёплые, спокойные). Ноты — номера MIDI.
CHORDS = [
    [50, 57, 61, 66, 69],   # D maj7: D3 A3 C#4 F#4 A4
    [47, 54, 57, 62, 66],   # B m7:   B2 F#3 A3 D4 F#4
    [43, 50, 54, 59, 62],   # G maj7: G2 D3 F#3 B3 D4
    [45, 52, 57, 61, 66],   # A6:     A2 E3 A3 C#4 F#4
]
CHORD_LEN = DURATION / len(CHORDS)   # 6,5 секунды на аккорд
OVERLAP = 1.2                        # аккорды плавно перетекают друг в друга


def midi_to_hz(note):
    return 440.0 * 2 ** ((note - 69) / 12)


def pad_voice(freq, n, rng):
    """Один голос пэда: основной тон и пара тихих обертонов, чуть расстроенные слева и справа."""
    t = np.arange(n) / SR
    left = np.zeros(n)
    right = np.zeros(n)
    for harmonic, level in ((1, 1.0), (2, 0.18), (3, 0.06)):
        f = freq * harmonic
        detune = 1 + rng.uniform(0.0008, 0.0018)   # лёгкая расстройка даёт «живой» звук
        phase_l = rng.uniform(0, 2 * np.pi)
        phase_r = rng.uniform(0, 2 * np.pi)
        left += level * np.sin(2 * np.pi * f / detune * t + phase_l)
        right += level * np.sin(2 * np.pi * f * detune * t + phase_r)
    # медленное «дыхание» громкости
    breath = 1 + 0.12 * np.sin(2 * np.pi * rng.uniform(0.08, 0.15) * t + rng.uniform(0, 2 * np.pi))
    return left * breath, right * breath


def envelope(n, attack, release):
    """Огибающая аккорда: мягкий вход и мягкий выход (косинусные кривые)."""
    env = np.ones(n)
    a = int(attack * SR)
    r = int(release * SR)
    env[:a] = 0.5 - 0.5 * np.cos(np.linspace(0, np.pi, a))
    env[n - r:] = 0.5 + 0.5 * np.cos(np.linspace(0, np.pi, r))
    return env


def main():
    rng = np.random.default_rng(SEED)
    total = int(DURATION * SR)
    mix = np.zeros((total, 2))

    for i, chord in enumerate(CHORDS):
        start = max(0.0, i * CHORD_LEN - OVERLAP / 2)
        end = min(DURATION, (i + 1) * CHORD_LEN + OVERLAP / 2)
        s, e = int(start * SR), int(end * SR)
        n = e - s
        env = envelope(n, attack=OVERLAP, release=OVERLAP)
        for j, note in enumerate(chord):
            left, right = pad_voice(midi_to_hz(note), n, rng)
            level = 0.9 if j == 0 else 0.6       # бас чуть громче
            pan = (j / (len(chord) - 1)) * 0.6 - 0.3  # ноты немного разведены по сторонам
            mix[s:e, 0] += level * env * left * (1 - pan)
            mix[s:e, 1] += level * env * right * (1 + pan)

    # общий вход и выход
    fade = np.ones(total)
    fi, fo = int(FADE_IN * SR), int(FADE_OUT * SR)
    fade[:fi] = np.linspace(0, 1, fi) ** 2
    fade[total - fo:] = np.linspace(1, 0, fo) ** 2
    mix *= fade[:, None]

    # приводим пик к -18 dBFS
    target = 10 ** (PEAK_DBFS / 20)
    mix *= target / np.max(np.abs(mix))

    pcm = np.round(mix * 32767).astype("<i2")
    out = Path(__file__).resolve().parent.parent / "music.wav"
    with wave.open(str(out), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    peak_db = 20 * np.log10(np.max(np.abs(pcm)) / 32768)
    print(f"Готово: {out.name}, {DURATION:.0f} с, пик {peak_db:.1f} dBFS")


if __name__ == "__main__":
    main()
