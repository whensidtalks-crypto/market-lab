# Word timings for a TTS voiceover without ASR: synthesize the script word-by-word with espeak-ng (exact reference
# word boundaries), then DTW the reference against the real voice on normalized MFCC + loudness, and map boundaries.
# usage: python3 buffett/dtw_align.py public/buffett/voiceover.mp3 src/buffett/captions.json buffett
import json, re, subprocess, sys, tempfile, os
import numpy as np, librosa
audio, out, sdir = sys.argv[1], sys.argv[2], sys.argv[3]
sys.path.insert(0, sdir)
from script import LINES
SR, HOP = 16000, 160  # 10 ms frames
tmp = tempfile.mkdtemp()

def say(text, speed=165):
    p = os.path.join(tmp, "w.wav")
    subprocess.run(["espeak-ng", "-v", "hi", "-s", str(speed), "-w", p, text], check=True)
    y, _ = librosa.load(p, sr=SR)
    y, _ = librosa.effects.trim(y, top_db=35)
    return y

toks, ref, bounds, t = [], [], [], 0.0
for d, r in LINES:
    dt = [x for x in d.split() if not x.startswith("[")]
    for dv, rom in zip(dt, r.split()):
        y = say(re.sub(r"[।.,!?…]+", "", dv.replace("_", " ")).replace("...", ""))
        gap = 0.32 if rom[-1] in ".!?" else 0.18 if rom[-1] in "," or dv.endswith("...") else 0.04
        bounds.append((t, t + len(y) / SR)); toks.append(rom)
        ref.append(y); ref.append(np.zeros(int(gap * SR))); t += len(y) / SR + gap
ref = np.concatenate(ref)
real, _ = librosa.load(audio, sr=SR)

def feats(y):
    m = librosa.feature.mfcc(y=y, sr=SR, n_mfcc=20, hop_length=HOP, n_fft=400)[1:]
    m = (m - m.mean(1, keepdims=True)) / (m.std(1, keepdims=True) + 1e-6)
    e = librosa.feature.rms(y=y, hop_length=HOP, frame_length=400)[0]
    e = librosa.amplitude_to_db(e, ref=np.max)
    vad = (e > -38).astype(float) * 2 - 1
    return np.vstack([m, np.tile(vad * 2.5, (3, 1))])
# phrase spans anchored on real pauses (from the pause-based aligner), DTW only inside each span
H = json.load(open(sys.argv[4]))
assert len(H) == len(toks)
spans, st = [], 0
for k in range(1, len(H) + 1):
    if k == len(H) or H[k]["s"] - H[k - 1]["e"] > 0.18:
        spans.append((st, k)); st = k
e = librosa.amplitude_to_db(librosa.feature.rms(y=real, hop_length=HOP, frame_length=400)[0], ref=np.max)
words = []
for a, b in spans:
    r0, r1 = bounds[a][0], bounds[b - 1][1]
    y0, y1 = H[a]["s"], H[b - 1]["e"]
    if b - a == 1:
        ts = [(y0, y1)]
    else:
        A = feats(ref[int(r0 * SR):int(r1 * SR)]); B = feats(real[int(y0 * SR):int(y1 * SR)])
        _, wp = librosa.sequence.dtw(X=A, Y=B, metric="euclidean")
        wp = wp[::-1]
        m = lambda tr: y0 + float(np.interp((tr - r0) * SR / HOP, wp[:, 0], wp[:, 1])) * HOP / SR
        ts = [(m(bounds[k][0]), m(bounds[k][1])) for k in range(a, b)]
        ts[0] = (y0, ts[0][1]); ts[-1] = (ts[-1][0], y1)
    for k, (s0, s1) in zip(range(a, b), ts):
        rom = toks[k]
        words.append({"w": rom.replace("_", " "), "s": round(s0, 3), "e": round(max(s1, s0 + 0.08), 3), "end": rom[-1] in ".!?", "comma": rom[-1] in ",:"})
for k in range(1, len(words)):
    words[k]["s"] = max(words[k]["s"], words[k - 1]["s"] + 0.07)
    words[k - 1]["e"] = min(words[k - 1]["e"], max(words[k]["s"], words[k - 1]["s"] + 0.07))
# final pass: snap starts to the nearest loudness dip (gap between words) within 150 ms
from scipy.signal import find_peaks
pk, _ = find_peaks(-e, prominence=8, distance=8)
dips = pk * HOP / SR
for k, w in enumerate(words):
    d = dips[np.argmin(np.abs(dips - w["s"]))]
    lo = words[k - 1]["s"] + 0.07 if k else 0
    if abs(d - w["s"]) < 0.15 and d >= lo:
        w["s"] = round(float(d), 3)
for k in range(1, len(words)):
    words[k - 1]["e"] = round(min(words[k - 1]["e"], words[k]["s"]) if words[k]["s"] > words[k - 1]["s"] + 0.07 else words[k - 1]["s"] + 0.07, 3)
for k in range(1, len(words)):  # keep order with a minimum 0.1 s per word
    if words[k]["s"] < words[k - 1]["s"] + 0.1:
        words[k]["s"] = round(words[k - 1]["s"] + 0.1, 3)
for k in range(1, len(words)):
    words[k - 1]["e"] = min(words[k - 1]["e"], words[k]["s"]) if words[k - 1]["e"] > words[k]["s"] else words[k - 1]["e"]
for w in words:
    w["e"] = round(max(w["e"], w["s"] + 0.08), 3)
json.dump(words, open(out, "w"), ensure_ascii=False, indent=0)
print(" | ".join(f"{w['w']} {w['s']:.2f}" for w in words))
