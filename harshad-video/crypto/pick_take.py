# Trim a spoken style tag (if any) and score each take's expressiveness: pitch range (semitones) and loudness dynamics.
import subprocess, sys, re, numpy as np
sys.path.insert(0, "kakeibo")
import gemini_tts as g

def load(p):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", p, "-ac", "1", "-ar", "16000", "-f", "s16le", "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768

def pitch_stats(x, sr=16000):
    hop, win = 160, 640
    f0, db = [], []
    for i in range(0, len(x) - win, hop):
        fr = x[i:i + win] * np.hanning(win)
        e = np.sqrt(np.mean(fr ** 2)) + 1e-9
        db.append(20 * np.log10(e))
        if e < 0.02: continue
        ac = np.correlate(fr, fr, "full")[win - 1:]
        lo, hi = sr // 350, sr // 70
        k = lo + np.argmax(ac[lo:hi])
        if ac[k] / ac[0] > 0.45: f0.append(sr / k)
    st = 12 * np.log2(np.array(f0) / np.median(f0))
    db = np.array(db); db = db[db > np.percentile(db, 30)]
    return np.percentile(st, 95) - np.percentile(st, 5), np.std(st), np.std(db)

for p in sys.argv[1:]:
    tr = g.transcribe(p).lower()
    ss = 0.0
    if "storyteller" in tr[:120] or "story teller" in tr[:120] or tr.startswith(("say", "see")):
        out = subprocess.run(["ffmpeg", "-i", p, "-af", "silencedetect=n=-35dB:d=0.25", "-f", "null", "-"], capture_output=True, text=True).stderr
        ends = [float(v) for v in re.findall(r"silence_end: ([\d.]+)", out)]
        ss = next(e for e in ends if e > 1.5) - 0.12
    trimmed = p.replace(".mp3", "-trim.mp3")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", str(ss), "-i", p, "-c:a", "libmp3lame", "-b:a", "192k", trimmed], check=True)
    rng, sd, dyn = pitch_stats(load(trimmed))
    check = g.transcribe(trimmed)[:70]
    print(f"{p}: trim {ss:.2f}s | pitch range {rng:.1f} st, pitch sd {sd:.2f}, loudness sd {dyn:.2f} dB | starts: {check}")
