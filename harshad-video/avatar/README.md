# Sid's avatar (@mintwithsid presenter)

This is a port of the "Talking Avatar Studio" artifact (https://claude.ai/artifact/VySpCMv2a89HVFAmbAPJoa) to Remotion. It uses the same artwork: spiky hair, beard, round glasses and a round-neck tee.

## Use it in a video
1. Make the lip-sync data from any voiceover:
   `python3 avatar/lipsync.py public/<video>/voiceover.mp3 src/<video>/lipsync.json`
2. Drop it into a scene:
   ```tsx
   import { SidAvatar, LipSync } from "../avatar/SidAvatar";
   import sync from "./lipsync.json";
   <SidAvatar sync={sync as LipSync} offset={0} outfit="navy" bg="none" width={520} />
   ```

## Props
- **sync:** frames of mouth and head data. Leave it out for an idle avatar that only blinks and breathes.
- **offset:** the frame where `sync[0]` starts, relative to the current Sequence. Use it when the clip starts mid-voiceover.
- **outfit:** `black` | `white` | `navy` | `olive` | `maroon`.
- **bg:** `none` (transparent, so it can sit over any scene) | `studio` | `cafe` | `navy` | `green`.
- **smile, motion:** same as the artifact's sliders.
- **width:** rendered width. The height is width × 16/9, and the artwork space is 1080×1920.
- **id:** must be unique if two avatars are on screen at once.

## How the motion is computed
- Lip sync uses each file's own loudness range (15th–97th percentile of speech), so loud mastered voiceovers still get closed, half-open and open mouth shapes.
- Vowel shape (round or wide) comes from the spectral centroid, and the "s/sh" shape comes from high-frequency energy.
- Blinks, nods and brow raises are deterministic, so every render is identical.

Test reel: the `AvatarTest` composition (`out/avatar-test.mp4`).

## Expressions (automatic)
- **New expression per phrase:** each spoken phrase (speech after a pause of at least 0.2 s) gets an expression, blended in over about 0.3 s. The options are `neutral`, `raise`, `skeptic` (one brow up), `concern`, `serious` (frown, mouth corners down), `bright` (big smile with eye squint) and `excited`.
- **Eyes:**
  - Small glances happen about once a second.
  - At some phrase starts there's a "thinking" look up and to the side, then back to camera.
  - Eyes widen on emphasis and squint when smiling.
  - Upper lids droop a little when relaxed.
- **Brows:** each brow moves on its own (raise, frown, worried, one-brow skeptical), and both lift on stressed syllables.
- **Pauses:** the face relaxes into a friendly smile and looks back at the camera.
- **Overrides:**
  - Force one expression: `expr="serious"`.
  - Script expressions per phrase: `expr={(phrase, t) => (t > 30 ? "bright" : undefined)}`. Return `undefined` to keep the automatic choice.
- **Preview:** the `AvatarExpressions` still shows every expression.
