# Word timestamps for the voiceover via faster-whisper (Hindi), saved for forced mapping onto the script.
import json, sys
from faster_whisper import WhisperModel
audio, out, model = sys.argv[1], sys.argv[2], (sys.argv[3] if len(sys.argv) > 3 else "medium")
prompt = open("buffett/tts.txt").read()
m = WhisperModel(model, device="cpu", compute_type="int8")
segs, _ = m.transcribe(audio, language="hi", word_timestamps=True, initial_prompt=prompt, beam_size=5, vad_filter=False)
words = [{"w": w.word.strip(), "s": round(w.start, 3), "e": round(w.end, 3)} for s in segs for w in s.words]
json.dump(words, open(out, "w"), ensure_ascii=False, indent=0)
print(len(words), "words"); print(" ".join(f"{w['w']}@{w['s']:.2f}" for w in words))
