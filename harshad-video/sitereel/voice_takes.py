# v3: voice the WHOLE narration as one take (one model, one voice), several takes; keep every take a cold (hint-free) transcription passes.
import base64, os, re, subprocess, sys
sys.path.insert(0, "kakeibo"); import gemini_tts as g
MODELS = ["gemini-3.8-flash-tts", "gemini-3.8-flash-lite-tts", "gemini-3.1-flash-tts-preview", "gemini-2.5-flash-preview-tts"]
NEED = [r"book karne", r"ruko", r"numbers dekho", r"70", r"mint\s*with\s*sid", r"38", r"rent pe", r"invest karo", r"81",
        r"plan badla", r"term insurance", r"budget m", r"bada decision", r"check karo"]
STYLE = ("### DIRECTOR'S NOTES\nCharacter: one energetic Hinglish finance creator telling a short, clear story about his friend Rohan to the viewer. One single narrator voice throughout.\n"
         "Delivery: friendly, confident storytelling, easy to follow, numbers crisp, short natural pauses between sentences. "
         "Say every word exactly as written: add no extra words and do not skip any. "
         "The website name is four clear English words: 'Mint' 'with' 'Sid' 'dot com' (with = English 'with', Sid = the name Sid). Say it a little slower and very clearly.\n\n### TRANSCRIPT\n")
def cold(path):
    d = base64.b64encode(open(path, "rb").read()).decode()
    r = g.call("gemini-3.5-flash-lite", {"contents": [{"parts": [{"inlineData": {"mimeType": "audio/mp3", "data": d}},
        {"text": "Write down exactly what is heard, phonetically, in Roman letters, word by word. Write numbers as digits. Do not correct or guess brand names; spell them exactly as they sound."}]}]})
    return r["candidates"][0]["content"]["parts"][0]["text"].strip()
env = dict(os.environ, TTS_STYLE=STYLE, TTS_TEMPO=os.environ.get("TEMPO", "1.05"))
os.makedirs("sitereel/takes", exist_ok=True)
want = int(sys.argv[1]) if len(sys.argv) > 1 else 3; got = 0; n = 0
for m in MODELS:
    for attempt in range(3):
        if got >= want: break
        n += 1; tmp = f"sitereel/takes/t{n}.mp3"
        r = subprocess.run(["python3", "kakeibo/gemini_tts.py", tmp, "sitereel/lines/p0.txt", "Algenib", m], env=env, capture_output=True, text=True, stdin=subprocess.DEVNULL)
        if r.returncode or not os.path.exists(tmp):
            print(n, m, "failed", (re.findall(r"HTTP \d+", r.stdout + r.stderr) or ["?"])[0], flush=True); break
        d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", tmp], capture_output=True, text=True).stdout)
        tr = cold(tmp); low = tr.lower().replace("-", " ")
        miss = [p for p in NEED if not re.search(p, low)]
        print(n, m, f"{d:.1f}s", "MISSING" if miss else "OK", miss, "|", tr, flush=True)
        if miss or d > 45: os.remove(tmp)
        else: got += 1
