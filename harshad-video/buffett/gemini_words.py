# Ask Gemini for word-level timestamps of the voiceover (for cross-checking caption timing).
import base64, json, sys, urllib.request
API = "https://generativelanguage.googleapis.com/v1beta/models/"
audio, words_txt, model = sys.argv[1], sys.argv[2], (sys.argv[3] if len(sys.argv) > 3 else "gemini-2.5-flash")
b64 = base64.b64encode(open(audio, "rb").read()).decode()
prompt = ("This audio reads the following Hinglish script word by word. For EVERY token in the token list, in order, give the "
          "time in seconds (3 decimals) when that token starts being spoken. Return only JSON: a list of [token, start].\nTokens:\n" + open(words_txt).read())
body = {"contents": [{"parts": [{"inline_data": {"mime_type": "audio/mp3", "data": b64}}, {"text": prompt}]}],
        "generationConfig": {"responseMimeType": "application/json", "temperature": 0}}
req = urllib.request.Request(API + model + ":generateContent", data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
r = json.load(urllib.request.urlopen(req, timeout=300))
txt = r["candidates"][0]["content"]["parts"][0]["text"]
open(sys.argv[4], "w").write(txt); print(txt[:3000])
