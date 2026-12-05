# Caption timing for a Gemini voiceover (no word timestamps): detect pauses, map phrases onto speech spans
# by dynamic programming (expected duration ~ Devanagari char count), then spread words by length.
# usage: python3 tughlaq/align_gemini.py public/tughlaq/voiceover.mp3 -> src/tughlaq/captions.json
import json, re, subprocess, sys
sys.path.insert(0, sys.argv[3] if len(sys.argv) > 3 else "tughlaq")
from script import LINES

audio = sys.argv[1] if len(sys.argv) > 1 else "public/tughlaq/voiceover.mp3"
out = subprocess.run(["ffmpeg", "-i", audio, "-af", "silencedetect=n=-36dB:d=0.11", "-f", "null", "-"], capture_output=True, text=True).stderr
ss = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", out)]
se = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", out)]
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", audio], capture_output=True, text=True).stdout)
# speech segments
segs, cur = [], 0.0
for a, b in zip(ss, se + [dur] * (len(ss) - len(se))):
    if a - cur > 0.05: segs.append((cur, a))
    cur = b
if dur - cur > 0.05: segs.append((cur, dur))
print("speech segments", len(segs))

toks = []  # (roman, weight, kind)  kind: 2 sentence end, 1 comma, 0 none
for d, r in LINES:
    dt = [t for t in d.split() if not t.startswith("[")]
    for dv, rom in zip(dt, r.split()):
        w = len(re.sub(r"[^\w]", "", dv.replace("_", ""))) + 1.5 * len(dv.split("_"))
        kind = 2 if rom[-1] in ".!?" else 1 if rom[-1] in ",:" else 0
        toks.append([rom, w, kind])
phr, cur = [], []
for t in toks:
    cur.append(t)
    if t[2]: phr.append(cur); cur = []
if cur: phr.append(cur)
pw = [sum(t[1] for t in p) for p in phr]
speech = sum(b - a for a, b in segs)
rate = speech / sum(pw)
print("phrases", len(phr), "rate s/unit", round(rate, 4))

N, M = len(phr), len(segs)
INF = 1e18
dp = [[INF] * (M + 1) for _ in range(N + 1)]
bk = [[None] * (M + 1) for _ in range(N + 1)]
dp[0][0] = 0
for i in range(N):
    for j in range(M):
        if dp[i][j] >= INF: continue
        for k in range(i + 1, min(N, i + 4) + 1):          # phrases i..k-1
            exp = sum(pw[i:k]) * rate
            pen = sum(8 if phr[q][-1][2] == 2 else 1.5 for q in range(i, k - 1))  # skipped pause
            for m in range(j + 1, min(M, j + 7) + 1):      # segments j..m-1
                act = sum(b - a for a, b in segs[j:m])
                c = dp[i][j] + (act - exp) ** 2 / max(exp, 0.3) * 10 + pen + 0.6 * (m - j - 1)
                if c < dp[i][m] if False else c < dp[k][m]:
                    dp[k][m] = c; bk[k][m] = (i, j)
assert dp[N][M] < INF, "alignment failed"
groups, k, m = [], N, M
while k:
    i, j = bk[k][m]; groups.append((i, k, j, m)); k, m = i, j
groups.reverse()

res = []
for i, k, j, m in groups:
    ws = [t for p in phr[i:k] for t in p]
    sub = segs[j:m]
    total = sum(b - a for a, b in sub)
    W = sum(t[1] for t in ws)
    def at(x):  # x in [0,1] of speech time inside this group -> absolute seconds
        rem = x * total
        for a, b in sub:
            if rem <= b - a + 1e-9: return a + rem
            rem -= b - a
        return sub[-1][1]
    acc = 0
    for t in ws:
        s = at(acc / W); acc += t[1]; e = at(acc / W)
        res.append({"w": t[0].replace("_", " "), "s": round(s, 3), "e": round(e, 3), "end": t[0][-1] in ".!?", "comma": t[0][-1] in ",:"})
json.dump(res, open(sys.argv[2] if len(sys.argv) > 2 else "src/tughlaq/captions.json", "w"), ensure_ascii=False)
print("words", len(res), "last", res[-1])
# sentence report
line, s0 = "", None
for w in res:
    s0 = w["s"] if s0 is None else s0; line += w["w"] + " "
    if w["end"]: print(f"{s0:7.2f}-{w['e']:7.2f} {line}"); line, s0 = "", None
