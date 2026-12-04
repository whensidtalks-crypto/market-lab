# Gemini TTS -> mp3. usage: python3 gemini_tts.py <voice> <out.mp3> <textfile> [model]
import base64, json, subprocess, sys, urllib.request
voice, out, tf = sys.argv[1:4]
model = sys.argv[4] if len(sys.argv) > 4 else "gemini-3.8-flash-tts"
text = open(tf, encoding="utf-8").read()
style = "Say in an energetic, warm Hinglish storytelling tone: "
body = {"contents": [{"parts": [{"text": style + text}]}],
        "generationConfig": {"responseModalities": ["AUDIO"],
                             "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}}}
req = urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
                             data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
try:
    r = json.load(urllib.request.urlopen(req, timeout=300))
except urllib.error.HTTPError as e:
    print("HTTP", e.code, e.read().decode()[:600]); sys.exit(1)
pcm = base64.b64decode(r["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", "-",
                "-af", "loudnorm=I=-16:TP=-1.5", "-b:a", "192k", out], input=pcm, check=True)
print("ok", out)
