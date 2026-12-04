# words.txt: "<tts word> <start> <end>" per line -> src/tughlaq/captions.json
import json, sys
sys.path.insert(0, "tughlaq")
from script import LINES
tw = []
for l in open("tughlaq/dl/words.txt", encoding="utf-8"):
    p = l.split()
    if len(p) >= 3 and not p[0].startswith("["):
        tw.append((p[0], float(p[-2]), float(p[-1])))
out, i = [], 0
for d, r in LINES:
    dt = [t for t in d.split() if not t.startswith("[")]
    for tok, rom in zip(dt, r.split()):
        n = len(tok.split("_"))
        seg = tw[i:i + n]; i += n
        out.append({"w": rom.replace("_", " "), "s": seg[0][1], "e": seg[-1][2],
                    "end": rom[-1] in ".!?", "comma": rom[-1] in ",:"})
print("tts words", len(tw), "used", i, "last", out[-1])
json.dump(out, open("src/tughlaq/captions.json", "w"), ensure_ascii=False)
