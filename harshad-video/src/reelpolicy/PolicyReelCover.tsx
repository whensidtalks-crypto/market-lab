/* Reel cover (1080x1920 still). Key text and faces sit inside the centre 1080x1350 that the Instagram grid shows. */
import React from "react";
import { AbsoluteFill, Composition, Freeze } from "remotion";
import { C, Sticker } from "../policy/PolicyStory";
import { Character, Room } from "./PolicyReel";

const Line: React.FC<{ c: string; size: number; children: React.ReactNode; rot?: number; style?: React.CSSProperties }> = ({ c, size, children, rot = 0, style }) => (
  <div style={{ fontFamily: "Anton", fontSize: size, lineHeight: 1.0, whiteSpace: "nowrap", rotate: `${rot}deg`, ...Sticker(c, 12, C.ink, 5), ...style }}>{children}</div>
);

export const PolicyReelCover: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff8ee", overflow: "hidden" }}>
    <Freeze frame={78}>
      <Room />
      {/* both characters, big, faces just under the headline */}
      <div style={{ position: "absolute", left: 255 - 260, top: 1150, width: 520, height: 1080 }}><svg viewBox="0 0 400 830" width={520} height={1080} style={{ overflow: "visible" }}><foreignObject x={0} y={0} width={400} height={830} style={{ overflow: "visible" }}><Character who="U" moodO="shock" talkO={false} /></foreignObject></svg></div>
      <div style={{ position: "absolute", left: 830 - 260, top: 1150, width: 520, height: 1080 }}><svg viewBox="0 0 400 830" width={520} height={1080} style={{ overflow: "visible" }}><foreignObject x={0} y={0} width={400} height={830} style={{ overflow: "visible" }}><Character who="R" moodO="smug" talkO /></foreignObject></svg></div>
    </Freeze>
    {/* sunburst behind the headline */}
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #fff3d6 0%, #fff3d6 50%, #fff3d600 60%)" }} />
    <AbsoluteFill style={{ background: `repeating-conic-gradient(from 0deg at 540px 640px, #ffd25a55 0deg 9deg, transparent 9deg 18deg)`, WebkitMaskImage: "linear-gradient(180deg, #000 50%, transparent 62%)" }} />

    {/* brand */}
    <div style={{ position: "absolute", top: 300, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 26px 8px 8px", borderRadius: 999, background: "#fff", border: `5px solid ${C.ink}`, boxShadow: `0 7px 0 ${C.ink}` }}>
        <div style={{ width: 52, height: 52, borderRadius: 26, background: C.orange, border: `4px solid ${C.ink}`, color: "#fff", fontFamily: "Anton", fontSize: 30, display: "flex", alignItems: "center", justifyContent: "center" }}>₹</div>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 36, color: C.ink }}>@mintwithsid</div>
      </div>
    </div>

    {/* headline */}
    <div style={{ position: "absolute", top: 410, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 44, color: "#fff", background: C.ink, padding: "10px 30px", borderRadius: 18, rotate: "-2deg", marginBottom: 18 }}>
        "20 SAAL MEIN PAISA <span style={{ color: C.gold }}>DOUBLE</span>!" 🤑
      </div>
      <Line c={C.blue} size={150} rot={-2}>LIC POLICY NE</Line>
      <Line c={C.red} size={250} rot={-2} style={{ marginTop: -6 }}>₹13 LAKH</Line>
      <Line c="#fff" size={150} rot={-2} style={{ marginTop: -4 }}>KHA LIYE?! 😱</Line>
    </div>

    {/* punch stamp */}
    <div style={{ position: "absolute", left: 560, top: 1500, rotate: "7deg", fontFamily: "Anton", fontSize: 76, color: C.ink, background: C.gold, padding: "4px 26px", borderRadius: 18, border: `6px solid ${C.ink}`, boxShadow: `0 10px 0 ${C.ink}`, whiteSpace: "nowrap" }}>SIRF 6%?! 😂</div>
  </AbsoluteFill>
);

export const PolicyReelCoverComposition = () => <Composition id="PolicyReelCover" component={PolicyReelCover} durationInFrames={1} fps={30} width={1080} height={1920} />;
