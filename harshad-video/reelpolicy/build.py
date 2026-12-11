# Stitch the reel voice track: U/R dialogue lines + Sid's closing cut from the long-form voiceover.
# Writes public/reelpolicy/voiceover.mp3, src/reelpolicy/lines.json (speaker spans) and a heuristic word timing.
import json, re, subprocess, sys
sys.path.insert(0, "reelpolicy")
from script import DIALOG
SR = 48000
def run(a): return subprocess.run(a, capture_output=True, check=True)
def dur(f): return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True).stdout)
TRIM = "silenceremove=start_periods=1:start_threshold=-40dB:start_silence=0.04,areverse,silenceremove=start_periods=1:start_threshold=-40dB:start_silence=0.08,areverse"
parts, spans, t = [], [], 0.25
tmp = "reelpolicy/tmp"; subprocess.run(["mkdir", "-p", tmp])
# Sid closing from the long-form (words 241.. of its captions)
lf = json.load(open("src/policy/captions.json"))
s0 = lf[241]["s"] - 0.12; s1 = lf[-1]["e"] + 0.25
run(["ffmpeg", "-y", "-ss", f"{s0}", "-to", f"{s1}", "-i", "public/policy/voiceover.mp3", "-ar", str(SR), "-ac", "1", f"{tmp}/sid.wav"])
prev = None
for i, (spk, d, r) in enumerate(DIALOG):
    if spk == "S":
        if prev == "S": continue
        f = f"{tmp}/sid.wav"; gap = 0.45
    else:
        f = f"{tmp}/l{i:02d}.wav"
        run(["ffmpeg", "-y", "-i", f"reelpolicy/lines/l{i:02d}.mp3", "-af", TRIM + ",loudnorm=I=-16:TP=-2", "-ar", str(SR), "-ac", "1", f])
        gap = 0.0 if i == 0 else (0.14 if spk == prev else 0.22)
    t += gap
    parts.append((f, gap))
    d_ = dur(f)
    spans.append({"spk": spk, "line": i, "s": round(t, 3), "e": round(t + d_, 3)})
    t += d_; prev = spk
# assemble
args, flt = [], []
for k, (f, gap) in enumerate(parts):
    args += ["-i", f]
    flt.append(f"[{k}]adelay={int((spans[k]['s']) * 1000)}|{int((spans[k]['s']) * 1000)}[a{k}]")
mix = "".join(f"[a{k}]" for k in range(len(parts)))
flt.append(f"{mix}amix=inputs={len(parts)}:normalize=0,apad=pad_dur=1.2,loudnorm=I=-15:TP=-2[o]")
run(["ffmpeg", "-y", *args, "-filter_complex", ";".join(flt), "-map", "[o]", "-ar", str(SR), "-b:a", "192k", "public/reelpolicy/voiceover.mp3"])
json.dump(spans, open("src/reelpolicy/lines.json", "w"), indent=1)
# heuristic word timing: spread each U/R line's words by length inside its span; Sid words from the long-form captions
words = []
for sp in spans:
    if sp["spk"] == "S":
        for w in lf[241:]:
            words.append({"w": w["w"], "s": round(w["s"] - s0 + sp["s"], 3), "e": round(w["e"] - s0 + sp["s"], 3), "end": w["end"], "comma": w["comma"]})
        continue
    toks = DIALOG[sp["line"]][2].split()
    wt = [len(re.sub(r"\W", "", x)) + 2 for x in toks]
    tot = sum(wt); c = sp["s"]
    for x, w_ in zip(toks, wt):
        dd = (sp["e"] - sp["s"]) * w_ / tot
        words.append({"w": x.replace("_", " "), "s": round(c, 3), "e": round(c + dd, 3), "end": x[-1] in ".!?", "comma": x[-1] in ",:"})
        c += dd
json.dump(words, open("reelpolicy/captions_heuristic.json", "w"), indent=0)
print("total", round(t, 2), "s;", len(words), "words;", len(spans), "spans")
