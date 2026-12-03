import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { C } from "./kit";

const stroke = (w: number): React.CSSProperties => ({
  WebkitTextStroke: `${w}px #000`,
  paintOrder: "stroke fill",
});

export const Thumbnail: React.FC = () => (
  <AbsoluteFill style={{ background: "#000", fontFamily: "Inter", fontWeight: 900 }}>
    <Img src={staticFile("thumb-art.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    {/* darken top for headline */}
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.15) 32%, transparent 55%, rgba(0,0,0,0.35) 100%)" }} />

    {/* Headline */}
    <div style={{ position: "absolute", top: 18, left: 0, right: 0, textAlign: "center", lineHeight: 0.95 }}>
      <span style={{ fontSize: 112, color: C.white, ...stroke(18), letterSpacing: -2 }}>HISTORY </span>
      <span style={{ fontSize: 112, color: C.yellow, ...stroke(18), letterSpacing: -2 }}>REPEATS?</span>
    </div>

    {/* Year chips */}
    <div style={{ position: "absolute", left: 40, bottom: 40, rotate: "-6deg", background: C.red, color: C.paper, fontSize: 92, padding: "0 30px", borderRadius: 18, border: "8px solid #000", boxShadow: "0 12px 0 rgba(0,0,0,0.6)" }}>
      1992
    </div>
    <div style={{ position: "absolute", right: 18, bottom: 36, rotate: "5deg", background: C.neon, color: "#04140b", fontSize: 80, padding: "0 30px", borderRadius: 18, border: "8px solid #000", boxShadow: "0 0 40px rgba(34,224,122,0.8), 0 12px 0 rgba(0,0,0,0.6)" }}>
      2026
    </div>

    {/* Loss stamp */}
    <div style={{ position: "absolute", left: 680, top: 145, rotate: "-8deg", border: `10px solid ${C.hot}`, color: C.hot, fontSize: 56, padding: "0px 18px", borderRadius: 16, background: "rgba(0,0,0,0.55)", lineHeight: 1.05, textAlign: "center" }}>
      9/10 LOSE
    </div>
  </AbsoluteFill>
);
