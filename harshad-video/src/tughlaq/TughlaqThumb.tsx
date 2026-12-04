/* YouTube cover for the Tughlaq story. Designed at 1920x1080, exported at 1280x720. */
import React from "react";
import { AbsoluteFill } from "remotion";
import { P } from "../sip/fx";
import { Coin, Parchment, SultanSilhouette } from "./art";

const Outline = (c = "#000", w = 7) => ({ WebkitTextStroke: `${w}px ${c}`, paintOrder: "stroke fill" as const });

/* ₹ coin melting into a puddle */
const MeltingRupee: React.FC<{ size: number }> = ({ size }) => (
  <div style={{ position: "relative", width: size, height: size * 1.25 }}>
    <svg viewBox="0 0 200 250" width={size} height={size * 1.25} style={{ position: "absolute", overflow: "visible" }}>
      <defs>
        <linearGradient id="melt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.35" stopColor="#d6dde3" />
          <stop offset="1" stopColor="#7d8992" />
        </linearGradient>
      </defs>
      <ellipse cx={100} cy={232} rx={120} ry={20} fill="#000" opacity={0.35} />
      <path
        d="M10 100 A90 90 0 0 1 190 100 L190 150 Q186 172 176 176 Q168 205 160 176 Q148 168 138 186 Q132 236 120 190 Q110 172 96 182 Q88 222 78 186 Q66 170 54 184 Q48 210 40 180 Q20 170 10 150 Z"
        fill="url(#melt)"
        stroke="#4d565c"
        strokeWidth={3}
      />
      <ellipse cx={100} cy={228} rx={110} ry={16} fill="url(#melt)" stroke="#4d565c" strokeWidth={2} />
      <circle cx={100} cy={100} r={72} fill="none" stroke="#00000033" strokeWidth={4} strokeDasharray="3 6" />
      <text x={100} y={132} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={96} fill="#00000066">₹</text>
      <ellipse cx={64} cy={52} rx={26} ry={11} fill="#fff" opacity={0.6} transform="rotate(-30 64 52)" />
    </svg>
  </div>
);

export type ThumbVariant = "chhapo" | "atm" | "lakh";
export const TughlaqThumb: React.FC<{ variant: ThumbVariant }> = ({ variant }) => (
  <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
    {/* left: 1329 */}
    <div style={{ position: "absolute", left: 0, top: 0, width: 980, height: 1080, overflow: "hidden" }}>
      <Parchment />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 40% 70%, #ffd98a88, transparent 60%)" }} />
      <div style={{ position: "absolute", left: 40, top: 330 }}>
        <SultanSilhouette scale={1.35} />
      </div>
      {/* house spewing coins */}
      <svg viewBox="0 0 170 170" width={300} height={300} style={{ position: "absolute", left: 610, top: 740 }}>
        <path d="M10 80 L85 20 L160 80 Z" fill="#5c2a12" />
        <rect x={22} y={78} width={126} height={92} fill="#8a5232" />
        <rect x={70} y={112} width={30} height={58} fill="#3a1a0a" />
        <rect x={34} y={96} width={26} height={24} fill="#ffb347" />
        <rect x={110} y={96} width={26} height={24} fill="#ffb347" />
      </svg>
      {[
        [700, 620, 120, -20], [600, 520, 100, 15], [800, 540, 110, 30], [520, 650, 90, -40], [740, 430, 90, 10], [860, 680, 80, 50],
      ].map(([x, y, s, r], i) => (
        <div key={i} style={{ position: "absolute", left: x, top: y, rotate: `${r}deg` }}>
          <Coin kind="copper" size={s} fake />
        </div>
      ))}
    </div>
    {/* right: 2026 */}
    <div style={{ position: "absolute", left: 980, top: 0, width: 940, height: 1080, overflow: "hidden", background: "radial-gradient(ellipse at 55% 60%, #8a0f22 0%, #3a0610 55%, #12030a 100%)" }}>
      <div style={{ position: "absolute", left: 230, top: 360 }}>
        <MeltingRupee size={480} />
      </div>
      <div style={{ position: "absolute", right: 40, top: 300, display: variant === "lakh" ? "none" : "block" }}>
        <div style={{ rotate: "12deg", background: "#ff3355", color: "#fff", fontFamily: "Anton", fontSize: 130, lineHeight: 1.1, padding: "4px 34px", borderRadius: 24, border: "8px solid #fff", boxShadow: "0 0 50px #ff3355, 0 20px 40px #000a", ...Outline("#5a0010", 6) }}>-33%</div>
      </div>
    </div>
    {/* split */}
    <div style={{ position: "absolute", left: 968, top: 0, width: 24, height: 1080, background: P.gold, boxShadow: `0 0 60px ${P.gold}, 0 0 120px ${P.gold}` }} />
    {/* headline */}
    <div style={{ position: "absolute", left: 0, right: 0, top: 36, textAlign: "center", fontFamily: "Anton", lineHeight: 1, textShadow: "0 12px 40px #000c" }}>
      {variant === "chhapo" && (
        <div style={{ fontSize: 196, color: "#fff", ...Outline("#1a0804", 16) }}>
          GHAR PE <span style={{ color: P.gold }}>PAISA</span> CHHAPO?
        </div>
      )}
      {variant === "atm" && (
        <div style={{ fontSize: 230, color: "#fff", ...Outline("#1a0804", 16) }}>
          HAR GHAR = <span style={{ color: P.gold }}>ATM?</span>
        </div>
      )}
      {variant === "lakh" && (
        <div style={{ fontSize: 210, color: "#fff", ...Outline("#1a0804", 16) }}>
          ₹1 LAKH <span style={{ color: "#fff" }}>→</span> <span style={{ color: "#ff3355" }}>₹67K</span>
        </div>
      )}
    </div>
    {/* sub labels */}
    <div style={{ position: "absolute", left: 60, bottom: 50, fontFamily: "Anton", fontSize: 88, color: P.gold, ...Outline("#2b1408", 10) }}>{variant === "lakh" ? "1329 KI GALTI..." : "1329, DELHI"}</div>
    <div style={{ position: "absolute", right: 60, bottom: 50, fontFamily: "Anton", fontSize: 88, color: "#fff", ...Outline("#000", 10) }}>{variant === "lakh" ? "AAJ BHI JAARI" : "AAJ AAPKI JEB"}</div>
    {/* channel */}
    <div style={{ position: "absolute", left: 1010, top: 300, display: "flex", alignItems: "center", gap: 12, padding: "8px 22px 8px 8px", borderRadius: 999, background: "rgba(10,14,30,0.75)", border: "2px solid #ffffff33" }}>
      <div style={{ width: 46, height: 46, borderRadius: 23, background: P.gold, color: P.ink, fontFamily: "Anton", fontSize: 30, display: "flex", alignItems: "center", justifyContent: "center" }}>₹</div>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 30, color: "#fff" }}>@mintwithsid</div>
    </div>
  </AbsoluteFill>
);
