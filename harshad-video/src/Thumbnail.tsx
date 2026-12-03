import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";
import { C } from "./kit";

const orbitron = "Orbitron";
const ultra = "Ultra";
loadFont({ family: orbitron, url: staticFile("fonts/Orbitron-900.woff2"), weight: "900" });
loadFont({ family: ultra, url: staticFile("fonts/Ultra-400.woff2"), weight: "400" });

const stroke = (w: number): React.CSSProperties => ({
  WebkitTextStroke: `${w}px #000`,
  paintOrder: "stroke fill",
});

export const Thumbnail: React.FC = () => (
  <AbsoluteFill style={{ background: "#000", fontFamily: "Inter", fontWeight: 900 }}>
    <Img src={staticFile("thumb-art.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    {/* darken top for headline */}
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.15) 32%, transparent 55%, rgba(0,0,0,0.55) 85%, rgba(0,0,0,0.75) 100%)" }} />

    {/* Headline */}
    <div style={{ position: "absolute", top: 18, left: 0, right: 0, textAlign: "center", lineHeight: 0.95 }}>
      <span style={{ fontSize: 112, color: C.white, ...stroke(18), letterSpacing: -2 }}>HISTORY </span>
      <span style={{ fontSize: 112, color: C.yellow, ...stroke(18), letterSpacing: -2 }}>REPEATS?</span>
    </div>

    {/* 1992: vintage newspaper-poster style */}
    <div style={{ position: "absolute", left: 14, bottom: 6, rotate: "-5deg", fontFamily: ultra, fontSize: 180, lineHeight: 0.9, color: "#f4c542",
      WebkitTextStroke: "7px #2b1606", paintOrder: "stroke fill",
      textShadow: "4px 4px 0 #7a3b0c, 8px 8px 0 #7a3b0c, 12px 12px 0 #5a2a08, 16px 16px 0 #3d1c05, 20px 22px 18px rgba(0,0,0,0.7)" }}>
      1992
    </div>
    {/* 2026: neon digital glitch style */}
    <div style={{ position: "absolute", right: 16, bottom: 10, rotate: "4deg", fontFamily: orbitron, fontWeight: 900, fontSize: 146, lineHeight: 0.9 }}>
      <span style={{ position: "absolute", left: -6, top: 0, color: "rgba(255,40,80,0.9)" }}>2026</span>
      <span style={{ position: "absolute", left: 6, top: 0, color: "rgba(0,220,255,0.9)" }}>2026</span>
      <span style={{ position: "relative", color: "#eafff3", WebkitTextStroke: "3px #22e07a",
        textShadow: "0 0 10px #22e07a, 0 0 24px #22e07a, 0 0 48px #22e07a, 0 0 80px rgba(34,224,122,0.8)" }}>2026</span>
    </div>

    {/* Loss stamp */}
    <div style={{ position: "absolute", left: 680, top: 145, rotate: "-8deg", border: `10px solid ${C.hot}`, color: C.hot, fontSize: 56, padding: "0px 18px", borderRadius: 16, background: "rgba(0,0,0,0.55)", lineHeight: 1.05, textAlign: "center" }}>
      9/10 LOSE
    </div>
  </AbsoluteFill>
);
