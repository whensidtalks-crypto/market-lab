# Offline lip-sync for the Sid avatar: voiceover -> per-frame mouth/head data (JSON).
# Same analysis as the avatar studio artifact (RMS level, spectral centroid -> round/wide, sibilance),
# precomputed so Remotion renders are deterministic.
# usage: python3 avatar/lipsync.py <audio> <out.json> [fps=30] [sens=1.0]
import json, subprocess, sys
import numpy as np

src, out = sys.argv[1], sys.argv[2]
FPS = int(sys.argv[3]) if len(sys.argv) > 3 else 30
SENS = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
SR = 24000
pcm = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", src, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
x = np.frombuffer(pcm, dtype=np.float32)
N = 2048
hop = SR / FPS
frames = int(len(x) / hop) + 1
freqs = np.fft.rfftfreq(N, 1 / SR)
band = (freqs >= 80) & (freqs <= 9000)
mid = (freqs >= 250) & (freqs <= 5000)
hi = freqs > 4500
win = np.hanning(N)
clamp = lambda v, a, b: max(a, min(b, v))
k = lambda a: 1 - (1 - a) ** (60 / FPS)
M = dict(open=0.0, round=0.0, wide=0.0, sib=0.0)
talk = slow = nod = brow = 0.0
last_emph = -9.0
c_mean = 1300.0
res = {key: [] for key in ["open", "round", "wide", "sib", "talk", "nod", "brow", "lvl", "phrase", "pause"]}
phrase, quiet, pause = 0, 0, 0.0
# pass 1: per-frame loudness, then map this file's own speech range (15th..97th pct) to 0..1,
# so loud mastered voiceovers don't pin the mouth wide open.
dbs = []
for i in range(frames):
    c = int(i * hop); seg = x[max(0, c - N // 2): c + N // 2]
    dbs.append(20 * np.log10(float(np.sqrt(np.mean(seg ** 2))) + 1e-7) if len(seg) else -140)
dbs = np.array(dbs); sp = dbs[dbs > -50]
LO, HI = (np.percentile(sp, 15), np.percentile(sp, 97)) if len(sp) > 10 else (-48, -22)
print("speech dB range", round(float(LO), 1), round(float(HI), 1))
for i in range(frames):
    c = int(i * hop)
    seg = x[max(0, c - N // 2): c + N // 2]
    if len(seg) < N: seg = np.pad(seg, (0, N - len(seg)))
    rms = float(np.sqrt(np.mean(seg ** 2)))
    p = np.abs(np.fft.rfft(seg * win)) ** 2
    tot = p[band].sum(); den = p[mid].sum()
    cent = float((p[mid] * freqs[mid]).sum() / den) if den > 0 else c_mean
    sr = float(p[band & hi].sum() / tot) if tot > 0 else 0
    lvl = clamp((20 * np.log10(rms + 1e-7) - LO) / (HI - LO) * SENS, 0, 1)
    if lvl > 0.2: c_mean += (cent - c_mean) * 0.02
    sib = clamp((sr - 0.1) * 4, 0, 1) * (1 if lvl > 0.05 else 0)
    T = dict(open=lvl ** 0.9 * (1 - 0.5 * sib), round=clamp((c_mean - cent) / 350, 0, 1), wide=clamp((cent - c_mean) / 450, 0, 1), sib=sib)
    for key in M:
        M[key] += (T[key] - M[key]) * k(0.6 if T[key] > M[key] else 0.32)
    talk += (lvl - talk) * k(0.08); slow += (lvl - slow) * k(0.02)
    t = i / FPS
    if lvl - slow > 0.35 and t - last_emph > 0.7: last_emph = t; nod = 1.0
    nod *= 0.9 ** (60 / FPS)
    brow += ((9 if t - last_emph < 0.4 else 0) + talk * 3 - brow) * k(0.15)
    # phrases: a new one starts when speech resumes after >= 0.2 s of quiet
    if lvl < 0.06: quiet += 1
    else:
        if quiet >= 0.2 * FPS: phrase += 1
        quiet = 0
    pause += ((1.0 if quiet >= 0.15 * FPS else 0.0) - pause) * k(0.12)
    res["phrase"].append(phrase); res["pause"].append(round(pause, 3))
    for key in M: res[key].append(round(M[key], 3))
    res["talk"].append(round(talk, 3)); res["nod"].append(round(nod, 3)); res["brow"].append(round(brow, 2)); res["lvl"].append(round(lvl, 3))
json.dump({"fps": FPS, **res}, open(out, "w"))
print("frames", frames, "mean open", round(float(np.mean(res["open"])), 3))
