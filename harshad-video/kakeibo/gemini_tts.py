# Free voiceover with Gemini TTS (voice: Charon), mastered for crispness and self-checked.
# usage: python3 kakeibo/gemini_tts.py <out.mp3> <textfile> [voice] [model]
# Needs the Gemini API key saved as a network secret (header x-goog-api-key) for generativelanguage.googleapis.com.
import base64, json, subprocess, sys, urllib.request

API = "https://generativelanguage.googleapis.com/v1beta/models/"
import os
TEMPO = os.environ.get("TTS_TEMPO", "1.07")  # 1.0 keeps the model's own pace (clearest)
MASTER = ("aresample=48000:resampler=soxr,highpass=f=80,equalizer=f=250:t=q:w=1.2:g=-3,"
          "equalizer=f=3500:t=q:w=1.0:g=3.5,highshelf=f=8000:g=3,"
          f"acompressor=threshold=-20dB:ratio=3:attack=5:release=80:makeup=2,atempo={TEMPO},loudnorm=I=-16:TP=-1.5")
SYS = os.environ.get("TTS_SYS") == "1"
STYLE = os.environ.get("TTS_STYLE", "Say in an energetic, warm Hinglish storytelling tone: ")

def call(model, body):
    req = urllib.request.Request(API + model + ":generateContent", data=json.dumps(body).encode(),
                                 headers={"Content-Type": "application/json"})
    try:
        return json.load(urllib.request.urlopen(req, timeout=300))
    except urllib.error.HTTPError as e:
        sys.exit(f"HTTP {e.code}: {e.read().decode()[:500]}")

def transcribe(path):
    b = base64.b64encode(open(path, "rb").read()).decode()
    r = call("gemini-3.5-flash-lite", {"contents": [{"parts": [{"inlineData": {"mimeType": "audio/mp3", "data": b}},
             {"text": "Transcribe this audio exactly, in Roman script. Output only the transcript."}]}]})
    return r["candidates"][0]["content"]["parts"][0]["text"]

def lead_silence_end(path):
    out = subprocess.run(["ffmpeg", "-i", path, "-af", "silencedetect=n=-35dB:d=0.3", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    ends = [float(l.split("silence_end: ")[1].split()[0]) for l in out.splitlines() if "silence_end" in l]
    return ends[0] if ends else 0.0

if __name__ == "__main__":
    out, tf = sys.argv[1:3]
    voice = sys.argv[3] if len(sys.argv) > 3 else "Charon"
    model = sys.argv[4] if len(sys.argv) > 4 else "gemini-3.8-flash-tts"
    text = open(tf, encoding="utf-8").read().strip()
    raw = out + ".raw.mp3"
    head = out + ".head.mp3"
    LEAK = ("say in", "say ", "see in", "tone", "energetic", "punchy", "storytelling", "story telling", "hinglish", "director", "transcript", "viral", "style")
    ss = 0.0
    for attempt in range(4):
        body = {"contents": [{"parts": [{"text": text if SYS else STYLE + text}]}]}
        if SYS:  # style as a system instruction, so it is never read out
            body["systemInstruction"] = {"parts": [{"text": STYLE}]}
        r = call(model, {**body,
                         "generationConfig": {"responseModalities": ["AUDIO"],
                                              "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}}})
        pcm = base64.b64decode(r["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", "-",
                        "-b:a", "192k", raw], input=pcm, check=True)
        # some voices speak the style tag aloud. A whole-file transcript can skip it, so check only the first seconds.
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-t", "7", "-i", raw, head], check=True)
        tr = transcribe(head).lower() + " | " + transcribe(raw).lower()[:140]
        print(f"head[{attempt}]:", tr[:120])
        if not any(k in tr for k in LEAK):
            break
        print("style tag was spoken, regenerating")
    else:
        sys.exit("style tag kept leaking; not saving")
    subprocess.run(["rm", "-f", head])
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", f"{ss}", "-i", raw, "-af", MASTER,
                    "-ar", "48000", "-b:a", "192k", out], check=True)
    subprocess.run(["rm", "-f", raw])
    print("ok", out)
    print("check:", transcribe(out)[:300])
