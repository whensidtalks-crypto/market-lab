# Voice each narration part, then accept it only if a cold (hint-free) transcription hears every key phrase.
import base64, os, re, subprocess, sys
sys.path.insert(0, "kakeibo"); import gemini_tts as g
MODELS = ["gemini-3.8-flash-tts", "gemini-3.8-flash-lite-tts", "gemini-3.1-flash-tts-preview", "gemini-2.5-flash-preview-tts", "gemini-2.5-pro-preview-tts"]
NEED = {0: [r"book karne hi", r"rok liya"], 1: [r"mint\s*with\s*sid", r"reh\s*ke", r"invest karo"], 2: [r"plan badla", r"apni shart", r"mint\s*with\s*sid", r"free"]}
STYLE = ("### DIRECTOR'S NOTES\nCharacter: an energetic Hinglish finance creator telling a quick, fun story about his friend Rohan.\n"
         "Delivery: lively storytelling with suspense, numbers crisp. Say every word, do not skip any. "
         "The website name is four clear English words: 'Mint' 'with' 'Sid' 'dot com' (with = English 'with', Sid = the name Sid). Say it a little slower and very clearly.\n\n### TRANSCRIPT\n")
def cold(path):
    d = base64.b64encode(open(path, "rb").read()).decode()
    r = g.call("gemini-3.5-flash-lite", {"contents": [{"parts": [{"inlineData": {"mimeType": "audio/mp3", "data": d}},
        {"text": "Write down exactly what is heard, phonetically, in Roman letters, word by word. Do not correct or guess brand names; spell them exactly as they sound."}]}]})
    return r["candidates"][0]["content"]["parts"][0]["text"].strip()
env = dict(os.environ, TTS_STYLE=STYLE, TTS_TEMPO="1.08")
for k in [int(x) for x in sys.argv[1:]]:
    out = f"sitereel/lines/p{k}.mp3"; ok = False
    for m in MODELS:
        for attempt in range(2):
            tmp = f"sitereel/lines/try{k}.mp3"
            r = subprocess.run(["python3", "kakeibo/gemini_tts.py", tmp, f"sitereel/lines/p{k}.txt", "Algenib", m], env=env, capture_output=True, text=True, stdin=subprocess.DEVNULL)
            if r.returncode or not os.path.exists(tmp):
                print(k, m, "failed", (re.findall(r"HTTP \d+", r.stdout + r.stderr) or ["?"])[0]); break
            tr = cold(tmp); low = tr.lower().replace("-", " ")
            miss = [p for p in NEED[k] if not re.search(p, low)]
            print(k, m, attempt, "MISSING" if miss else "OK", miss, "|", tr[:220])
            if not miss: os.replace(tmp, out); ok = True; break
            os.remove(tmp)
        if ok: break
    if not ok: print("p", k, "no take passed")
