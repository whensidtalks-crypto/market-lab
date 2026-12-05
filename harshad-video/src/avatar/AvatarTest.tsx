/* Test reel: Sid's avatar lip-syncing the first 12 s of the Tughlaq voiceover (9:16). */
import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, Composition, staticFile } from "remotion";
import { P } from "../sip/fx";
import { LipSync, SidAvatar } from "./SidAvatar";
import sync from "./test-lipsync.json";

const AvatarTest: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <SidAvatar sync={sync as LipSync} bg="studio" outfit="black" />
    <div style={{ position: "absolute", top: 60, left: 50, display: "flex", alignItems: "center", gap: 14, padding: "10px 26px 10px 10px", borderRadius: 999, background: "rgba(10,14,30,0.6)", border: "2px solid #ffffff22" }}>
      <div style={{ width: 52, height: 52, borderRadius: 26, background: P.gold, color: P.ink, fontFamily: "Anton", fontSize: 34, display: "flex", alignItems: "center", justifyContent: "center" }}>₹</div>
      <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 34, color: "#fff" }}>@mintwithsid</div>
    </div>
    <Audio src={staticFile("avatar/test.mp3")} />
  </AbsoluteFill>
);
export const AvatarTestComposition = () => <Composition id="AvatarTest" component={AvatarTest} durationInFrames={360} fps={30} width={1080} height={1920} />;
