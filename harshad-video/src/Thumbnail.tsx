import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";
import { C } from "./kit";

loadFont({ family: "Anton", url: staticFile("fonts/Anton.woff2"), weight: "400" });
loadFont({ family: "Bebas", url: staticFile("fonts/BebasNeue.woff2"), weight: "400" });

export type ThumbVariant = "boxes" | "vsbar" | "sticker" | "stamp";

const stroke = (w: number, c = "#000"): React.CSSProperties => ({
  WebkitTextStroke: `${w}px ${c}`,
  paintOrder: "stroke fill",
});

/* Text with stacked outlines (outer -> inner) and a solid or gradient fill on top */
export const Outlined: React.FC<{
  text: string;
  size: number;
  font?: string;
  fill: string;
  outlines: [number, string][];
  style?: React.CSSProperties;
}> = ({ text, size, font = "Anton", fill, outlines, style }) => {
  const base: React.CSSProperties = { fontFamily: font, fontSize: size, lineHeight: 1, letterSpacing: 2, whiteSpace: "nowrap" };
  return (
    <div style={{ position: "absolute", ...style }}>
      {outlines.map(([w, c], i) => (
        <span key={i} style={{ ...base, position: i === 0 ? "relative" : "absolute", left: 0, top: 0, color: c, WebkitTextStroke: `${w}px ${c}` }}>
          {text}
        </span>
      ))}
      <span
        style={{
          ...base,
          position: "absolute",
          left: 0,
          top: 0,
          background: fill,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        {text}
      </span>
    </div>
  );
};

const Years: React.FC<{ v: ThumbVariant }> = ({ v }) => {
  if (v === "boxes") {
    const box = (bg: string, fg: string): React.CSSProperties => ({
      position: "absolute",
      fontFamily: "Anton",
      fontSize: 170,
      lineHeight: 1,
      padding: "4px 26px 10px",
      background: bg,
      color: fg,
      border: "8px solid #fff",
      outline: "6px solid #000",
      boxShadow: "14px 14px 0 #000",
      letterSpacing: 4,
    });
    return (
      <>
        <div style={{ ...box("#d7261e", "#fff"), left: 26, bottom: 26, rotate: "-6deg" }}>1992</div>
        <div style={{ ...box("#10c45c", "#04140b"), right: 26, bottom: 26, rotate: "5deg" }}>2026</div>
      </>
    );
  }

  if (v === "vsbar") {
    return (
      <>
        <AbsoluteFill style={{ top: "auto", height: 200, background: "linear-gradient(180deg, transparent, rgba(0,0,0,0.85) 45%)" }} />
        <Outlined
          text="1992"
          size={190}
          fill="linear-gradient(180deg, #fff6c8 0%, #ffd23f 40%, #c98a00 62%, #ffe27a 100%)"
          outlines={[[34, "#000"], [20, "#fff"], [8, "#000"]]}
          style={{ left: 60, bottom: 8, rotate: "-4deg" }}
        />
        <Outlined
          text="2026"
          size={190}
          fill="linear-gradient(180deg, #ffd0d0 0%, #ff3b4e 42%, #a3000f 65%, #ff6b6b 100%)"
          outlines={[[34, "#000"], [20, "#fff"], [8, "#000"]]}
          style={{ right: 60, bottom: 8, rotate: "4deg" }}
        />
        <div
          style={{
            position: "absolute",
            left: 640 - 78,
            bottom: 50,
            width: 156,
            height: 156,
            borderRadius: "50%",
            background: "radial-gradient(circle, #fff 0%, #ffd400 55%, #ff8a00 100%)",
            border: "8px solid #000",
            boxShadow: "0 0 40px #ffd400, 0 0 80px rgba(255,212,0,0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "Anton",
            fontSize: 84,
            color: "#000",
            rotate: "-8deg",
          }}
        >
          VS
        </div>
      </>
    );
  }

  if (v === "sticker") {
    return (
      <>
        <Outlined
          text="1992"
          size={185}
          fill="#ffe14d"
          outlines={[[40, "#000"], [26, "#fff"], [12, "#000"]]}
          style={{ left: 40, bottom: 22, rotate: "-7deg" }}
        />
        <Outlined
          text="2026"
          size={185}
          fill="#ff2d3d"
          outlines={[[40, "#000"], [26, "#fff"], [12, "#000"]]}
          style={{ right: 36, bottom: 22, rotate: "6deg" }}
        />
      </>
    );
  }

  // stamp: 1992 as a red rubber ink stamp, 2026 as a red LED ticker board
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 36,
          bottom: 36,
          rotate: "-10deg",
          fontFamily: "Bebas",
          fontSize: 190,
          lineHeight: 0.85,
          color: "#e3262a",
          border: "12px double #e3262a",
          padding: "16px 28px 6px",
          borderRadius: 18,
          background: "rgba(245,228,190,0.85)",
          letterSpacing: 10,
          boxShadow: "0 12px 30px rgba(0,0,0,0.6)",
        }}
      >
        1992
      </div>
      <div
        style={{
          position: "absolute",
          right: 30,
          bottom: 36,
          rotate: "4deg",
          background: "#050505",
          border: "6px solid #333",
          borderRadius: 14,
          padding: "10px 26px 4px",
          boxShadow: "0 0 0 4px #000, 0 12px 30px rgba(0,0,0,0.7)",
        }}
      >
        <div
          style={{
            fontFamily: "Bebas",
            fontSize: 180,
            lineHeight: 0.85,
            letterSpacing: 12,
            color: "#ff2b2b",
            textShadow: "0 0 12px #ff2b2b, 0 0 30px rgba(255,43,43,0.8)",
            WebkitMaskImage: "radial-gradient(circle, #000 1.9px, transparent 2.3px)",
            WebkitMaskSize: "5px 5px",
          }}
        >
          2026
        </div>
      </div>
    </>
  );
};

export const Thumbnail: React.FC<{ variant: ThumbVariant }> = ({ variant }) => (
  <AbsoluteFill style={{ background: "#000", fontFamily: "Inter", fontWeight: 900 }}>
    <Img src={staticFile("thumb-art.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.15) 32%, transparent 55%, rgba(0,0,0,0.3) 100%)" }} />

    <div style={{ position: "absolute", top: 18, left: 0, right: 0, textAlign: "center", lineHeight: 0.95 }}>
      <span style={{ fontSize: 112, color: C.white, ...stroke(18), letterSpacing: -2 }}>HISTORY </span>
      <span style={{ fontSize: 112, color: C.yellow, ...stroke(18), letterSpacing: -2 }}>REPEATS?</span>
    </div>

    <Years v={variant} />

    <div style={{ position: "absolute", left: 680, top: 145, rotate: "-8deg", border: `10px solid ${C.hot}`, color: C.hot, fontSize: 56, padding: "0px 18px", borderRadius: 16, background: "rgba(0,0,0,0.55)", lineHeight: 1.05 }}>
      9/10 LOSE
    </div>
  </AbsoluteFill>
);
