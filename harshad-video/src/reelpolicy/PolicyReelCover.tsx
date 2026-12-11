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
      <div style={{ position: "absolute", left: 255 - 260, top: 1230, width: 520, height: 1080 }}><svg viewBox="0 0 400 830" width={520} height={1080} style={{ overflow: "visible" }}><foreignObject x={0} y={0} width={400} height={830} style={{ overflow: "visible" }}><Character who="U" moodO="shock" talkO={false} /></foreignObject></svg></div>
      <div style={{ position: "absolute", left: 830 - 260, top: 1230, width: 520, height: 1080 }}><svg viewBox="0 0 400 830" width={520} height={1080} style={{ overflow: "visible" }}><foreignObject x={0} y={0} width={400} height={830} style={{ overflow: "visible" }}><Character who="R" moodO="smug" talkO /></foreignObject></svg></div>
    </Freeze>
    {/* sunburst behind the headline */}
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #fff3d6 0%, #fff3d6 55%, #fff3d600 64%)" }} />
    <AbsoluteFill style={{ background: `repeating-conic-gradient(from 0deg at 540px 800px, #ffd25a55 0deg 9deg, transparent 9deg 18deg)`, WebkitMaskImage: "linear-gradient(180deg, #000 55%, transparent 66%)" }} />

    {/* brand */}
    <div style={{ position: "absolute", top: 300, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 26px 8px 8px", borderRadius: 999, background: "#fff", border: `5px solid ${C.ink}`, boxShadow: `0 7px 0 ${C.ink}` }}>
        <div style={{ width: 52, height: 52, borderRadius: 26, background: C.orange, border: `4px solid ${C.ink}`, color: "#fff", fontFamily: "Anton", fontSize: 30, display: "flex", alignItems: "center", justifyContent: "center" }}>₹</div>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 36, color: C.ink }}>@mintwithsid</div>
      </div>
    </div>

    {/* headline */}
    <div style={{ position: "absolute", top: 395, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 40, color: "#fff", background: C.ink, padding: "10px 28px", borderRadius: 16, marginBottom: 10 }}>
        SAME <span style={{ color: C.gold }}>₹50,000/SAAL</span> · 20 SAAL
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <Line c={C.grey} size={150}>LIC</Line>
        <div style={{ fontFamily: "Anton", fontSize: 70, color: "#fff", background: C.red, width: 120, height: 120, borderRadius: 60, border: `7px solid ${C.ink}`, display: "flex", alignItems: "center", justifyContent: "center", rotate: "-8deg" }}>VS</div>
        <Line c={C.green} size={150}>TERM+SIP</Line>
      </div>
    </div>

    {/* the two results */}
    {([["LIC POLICY", "₹20 L", "₹10 L", C.grey, 60, -3], ["TERM + SIP", "₹33 L", "₹1 CR", C.green, 560, 3]] as const).map(([l, m, cov, c, x, r]) => (
      <div key={l} style={{ position: "absolute", left: x, top: 640, width: 460, rotate: `${r}deg`, background: "#fff", border: `7px solid ${C.ink}`, borderRadius: 30, boxShadow: `0 12px 0 ${C.ink}`, overflow: "hidden", textAlign: "center" }}>
        <div style={{ background: c, color: "#fff", fontFamily: "Anton", fontSize: 52, padding: "6px 0", borderBottom: `7px solid ${C.ink}` }}>{l}</div>
        <div style={{ fontFamily: "Anton", fontSize: 130, color: c === C.green ? C.green : C.ink, lineHeight: 1.1 }}>{m}{c === C.green ? "*" : ""}</div>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 40, color: C.ink, paddingBottom: 14 }}>🛡 BIMA: <span style={{ color: c === C.green ? C.green : C.red }}>{cov}</span></div>
      </div>
    ))}

    {/* the big number */}
    <div style={{ position: "absolute", top: 985, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ rotate: "-3deg", background: C.red, border: `8px solid ${C.ink}`, borderRadius: 26, boxShadow: `0 14px 0 ${C.ink}`, padding: "0 34px", fontFamily: "Anton", fontSize: 106, color: "#fff", whiteSpace: "nowrap", lineHeight: 1.15 }}>
        ₹13 LAKH KA FARAK! 😱
      </div>
    </div>
    <div style={{ position: "absolute", top: 1140, right: 70, fontFamily: "Inter", fontWeight: 800, fontSize: 22, color: "#0f1b3d99" }}>*SIP at an assumed 12%. Illustration.</div>
  </AbsoluteFill>
);

export const PolicyReelCoverComposition = () => <Composition id="PolicyReelCover" component={PolicyReelCover} durationInFrames={1} fps={30} width={1080} height={1920} />;
