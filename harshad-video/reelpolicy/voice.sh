#!/bin/bash
# Voice every line in its speaker's voice, fast quick-fire delivery. Tries TTS models in order (free-tier daily quotas).
cd "$(dirname "$0")/.."
export TTS_TEMPO=${TTS_TEMPO:-1.12}
MODELS="${MODELS:-gemini-3.8-flash-tts gemini-3.8-flash-lite-tts gemini-3.1-flash-tts-preview gemini-2.5-flash-preview-tts gemini-2.5-pro-preview-tts}"
python3 -c "
import sys;sys.path.insert(0,'reelpolicy');from script import DIALOG,SPK
for i,(s,_,_) in enumerate(DIALOG): print(i, SPK[s][0], SPK[s][1].replace(' ','~'))" | while read i v st; do
  ( st=${st//\~/ }
    export TTS_STYLE=$'### DIRECTOR\'S NOTES\nCharacter: '"$st"$'.\nDelivery: fast, snappy, quick-fire argument in Hinglish. High energy, no pauses between sentences, but every word and number crisp and clear.\n\n### TRANSCRIPT\n'
    f=$(printf "%02d" $i)
    for m in $MODELS; do [ -s reelpolicy/lines/l$f.mp3 ] && break
      python3 kakeibo/gemini_tts.py reelpolicy/lines/l$f.mp3 reelpolicy/lines/l$f.txt $v $m < /dev/null > reelpolicy/lines/l$f.log 2>&1 && break
      echo "l$f $m failed: $(grep -o 'HTTP [0-9]*' reelpolicy/lines/l$f.log | head -1)"; done
    [ -s reelpolicy/lines/l$f.mp3 ] && echo "l$f ok ($m) $(grep '^check:' reelpolicy/lines/l$f.log | cut -c1-110)" ) &
  while [ $(jobs -r | wc -l) -ge 3 ]; do sleep 1; done
done
wait
