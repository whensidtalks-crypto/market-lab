#!/bin/bash
# Voice the 3 narration parts in Sid's Algenib voice (fast story delivery). Tries TTS models in order (free-tier quotas).
cd "$(dirname "$0")/.."
export TTS_TEMPO=${TTS_TEMPO:-1.1}
export TTS_STYLE=$'### DIRECTOR\'S NOTES\nCharacter: an energetic Hinglish finance creator telling a quick, fun story about his friend Rohan.\nDelivery: fast and lively storytelling, like a viral reel; smile in the voice; numbers crisp and clear; punchy dramatic beat before each reveal, suspense in the first line.\n\n### TRANSCRIPT\n'
MODELS="${MODELS:-gemini-3.8-flash-tts gemini-3.8-flash-lite-tts gemini-3.1-flash-tts-preview gemini-2.5-flash-preview-tts gemini-2.5-pro-preview-tts}"
for k in 0 1 2; do
  for m in $MODELS; do [ -s sitereel/lines/p$k.mp3 ] && break
    python3 kakeibo/gemini_tts.py sitereel/lines/p$k.mp3 sitereel/lines/p$k.txt Algenib $m < /dev/null > sitereel/lines/p$k.log 2>&1 && { echo "p$k ok ($m) $(grep '^check:' sitereel/lines/p$k.log | cut -c1-200)"; break; }
    echo "p$k $m failed: $(grep -o 'HTTP [0-9]*' sitereel/lines/p$k.log | head -1)"; done
done
