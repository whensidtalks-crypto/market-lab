#!/bin/bash
# voice every dialogue line with its speaker's voice (3 at a time), retrying on API errors
cd "$(dirname "$0")/.."
export TTS_TEMPO=1.0
python3 -c "
import sys;sys.path.insert(0,'reelpolicy');from script import DIALOG,SPK
for i,(s,_,_) in enumerate(DIALOG): print(i, SPK[s][0], SPK[s][1].replace(' ','~'))" | while read i v st; do [ "$v" = "Algenib" ] && continue;
  ( st=${st//\~/ }
    export TTS_STYLE=$'### DIRECTOR\'S NOTES\nCharacter: '"$st"$'.\nDelivery: natural conversational Hinglish, CLEAR and well-articulated, medium pace, numbers crisp.\n\n### TRANSCRIPT\n'
    f=$(printf "%02d" $i)
    for n in 1 2 3 4; do [ -s reelpolicy/lines/l$f.mp3 ] && break; python3 kakeibo/gemini_tts.py reelpolicy/lines/l$f.mp3 reelpolicy/lines/l$f.txt $v gemini-3.8-flash-lite-tts < /dev/null > reelpolicy/lines/l$f.log 2>&1 && break; sleep 20; done ) &
  while [ $(jobs -r | wc -l) -ge 3 ]; do sleep 1; done
done
wait
