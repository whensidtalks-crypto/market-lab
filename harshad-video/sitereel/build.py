# Stitch the 3 narration parts into public/sitereel/voiceover.mp3 and write a heuristic word timing for DTW alignment.
import json, re, subprocess, sys
sys.path.insert(0, "sitereel")
from script import PARTS
SR = 48000
def run(a): return subprocess.run(a, capture_output=True, check=True)
def dur(f): return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True).stdout)
TRIM = "silenceremove=start_periods=1:start_threshold=-40dB:start_silence=0.04,areverse,silenceremove=start_periods=1:start_threshold=-40dB:start_silence=0.08,areverse"
tmp = "sitereel/tmp"; subprocess.run(["mkdir", "-p", tmp])
t, starts, files, words = 0.2, [], [], []
for k, part in enumerate(PARTS):
    f = f"{tmp}/p{k}.wav"
    run(["ffmpeg", "-y", "-i", f"sitereel/lines/p{k}.mp3", "-af", TRIM + ",loudnorm=I=-16:TP=-2", "-ar", str(SR), "-ac", "1", f])
    d = dur(f); starts.append(t); files.append(f)
    toks = [x for _, r in part for x in r.split()]
    wt = [len(re.sub(r"\W", "", x)) + 2 for x in toks]; tot = sum(wt); c = t
    for x, w_ in zip(toks, wt):
        dd = d * w_ / tot
        words.append({"w": x.replace("_", " "), "s": round(c, 3), "e": round(c + dd, 3), "end": x[-1] in ".!?", "comma": x[-1] in ",:"}); c += dd
    t += d + 0.35
args, flt = [], []
for k, f in enumerate(files):
    args += ["-i", f]; ms = int(starts[k] * 1000); flt.append(f"[{k}]adelay={ms}|{ms}[a{k}]")
flt.append("".join(f"[a{k}]" for k in range(len(files))) + f"amix=inputs={len(files)}:normalize=0,apad=pad_dur=1.5,loudnorm=I=-15:TP=-2[o]")
run(["ffmpeg", "-y", *args, "-filter_complex", ";".join(flt), "-map", "[o]", "-ar", str(SR), "-b:a", "192k", "public/sitereel/voiceover.mp3"])
json.dump(words, open("sitereel/captions_heuristic.json", "w"), indent=0)
print("total", round(t - 0.35, 2), "s;", len(words), "words")
