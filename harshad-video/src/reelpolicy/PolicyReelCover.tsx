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
      <div style={{ position: "absolute", left: 255 - 260, top: 1150, width: 520, height: 1080 }}><svg viewBox="0 0 400 830" width={520} height={1080} style={{ overflow: "visible" }}><foreignObject x={0} y={0} width={400} height={830} style={{ overflow: "visible" }}><Character who="U" moodO="happy" talkO={false} /></foreignObject></svg></div>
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

    {/* headline: the setup... */}
    <div style={{ position: "absolute", top: 405, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 46, color: "#fff", background: C.ink, padding: "12px 30px", borderRadius: 18, rotate: "-2deg", marginBottom: 22, textAlign: "center", lineHeight: 1.2 }}>
        UNCLE MUJHE <span style={{ color: C.gold }}>LIC BECHNE</span> AAYE THE...
      </div>
      {/* ...and the twist */}
      <Line c="#fff" size={130} rot={-2}>...AUR KHUD</Line>
      <Line c={C.green} size={215} rot={-2} style={{ marginTop: -4 }}>TERM PLAN</Line>
      <Line c={C.orange} size={140} rot={-2} style={{ marginTop: -2 }}>LE GAYE! 😂</Line>
    </div>

    {/* the form uncle walked away with */}
    <div style={{ position: "absolute", left: 150, top: 1430, rotate: "-9deg", width: 250, background: "#fff", border: `6px solid ${C.ink}`, borderRadius: 16, boxShadow: `0 10px 0 ${C.ink}`, padding: "16px 20px", boxSizing: "border-box" }}>
      <div style={{ fontFamily: "Anton", fontSize: 44, color: C.green, lineHeight: 1 }}>TERM PLAN</div>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 22, color: C.ink, margin: "6px 0 8px" }}>₹1 CRORE COVER</div>
      {["Naam: Uncle 😅", "Sign: ✍️"].map((x) => <div key={x} style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 22, color: C.ink, borderBottom: "3px dashed #0f1b3d44", padding: "6px 0" }}>{x}</div>)}
    </div>

    {/* curiosity stamp */}
    <div style={{ position: "absolute", left: 610, top: 1480, rotate: "8deg", fontFamily: "Anton", fontSize: 84, color: C.ink, background: C.gold, padding: "4px 28px", borderRadius: 18, border: `6px solid ${C.ink}`, boxShadow: `0 10px 0 ${C.ink}`, whiteSpace: "nowrap" }}>KAISE?! 👀</div>
  </AbsoluteFill>
);

export const PolicyReelCoverComposition = () => <Composition id="PolicyReelCover" component={PolicyReelCover} durationInFrames={1} fps={30} width={1080} height={1920} />;
