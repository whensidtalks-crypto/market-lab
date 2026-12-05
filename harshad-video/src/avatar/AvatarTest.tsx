/* Test reel: Sid's avatar lip-syncing the first 12 s of the Tughlaq voiceover (9:16). */
import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, Composition, staticFile, Still } from "remotion";
import { P } from "../sip/fx";
import { EXPR, ExprName, LipSync, SidAvatar } from "./SidAvatar";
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

/* sheet of every expression, cropped to the face */
const ExprSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#0e1013", display: "flex", flexDirection: "row", flexWrap: "wrap", alignContent: "center", justifyContent: "center", gap: 20 }}>
    {(Object.keys(EXPR) as ExprName[]).map((e, k) => (
      <div key={e} style={{ width: 340, height: 420, overflow: "hidden", borderRadius: 24, position: "relative", background: "#1d2e32" }}>
        <div style={{ position: "absolute", left: -100, top: -202 }}>
          <SidAvatar expr={e} id={`x${k}`} width={540} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 10, textAlign: "center", fontFamily: "Inter", fontWeight: 900, fontSize: 30, color: "#fff", textShadow: "0 2px 8px #000" }}>{e.toUpperCase()}</div>
      </div>
    ))}
  </AbsoluteFill>
);
export const ExprSheetStill = () => <Still id="AvatarExpressions" component={ExprSheet} width={1920} height={1080} />;
