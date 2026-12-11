# Voice the Uncle/Rohan dialogue in ONE Gemini multi-speaker TTS call (consistent voices, fewer requests).
# usage: python3 reelpolicy/tts_dialog.py <out.mp3> [model]
import base64, json, subprocess, sys
sys.path.insert(0, "kakeibo"); sys.path.insert(0, "reelpolicy")
import gemini_tts as g
from script import DIALOG
out = sys.argv[1]
model = sys.argv[2] if len(sys.argv) > 2 else "gemini-3.8-flash-lite-tts"
NAME = {"U": "Uncle", "R": "Rohan"}
turns = "\n".join(f"{NAME[s]}: {d.replace('_', ' ')}" for s, d, _ in DIALOG if s in NAME)
prompt = ("### DIRECTOR'S NOTES\nA funny living-room argument for an Instagram reel. Uncle: warm, pushy, middle-aged Indian uncle, "
          "a bit dramatic. Rohan: smart, confident 30-year-old, friendly but sharp. Natural conversational Hinglish, CLEAR, "
          "well-articulated, medium pace, short natural pauses between turns.\n\n### TRANSCRIPT\n" + turns)
body = {"contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"multiSpeakerVoiceConfig": {"speakerVoiceConfigs": [
            {"speaker": "Uncle", "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": "Charon"}}},
            {"speaker": "Rohan", "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": "Puck"}}}]}}}}
r = g.call(model, body)
pcm = base64.b64decode(r["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", "-",
                "-af", g.MASTER.replace("atempo=1.07", "atempo=1.0"), "-ar", "48000", "-b:a", "192k", out], input=pcm, check=True)
print("ok", out)
