import React from "react";
import { AbsoluteFill } from "remotion";
import { Outlined } from "../Thumbnail";
import { P } from "./fx";
import { Dude } from "./parts";

const crash = [80, 70, 95, 85, 120, 110, 150, 200, 190, 260, 330, 420];
export const SipThumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#05070f", overflow: "hidden", fontFamily: "Inter" }}>
    {/* left: green / calm */}
    <AbsoluteFill style={{ clipPath: "polygon(0 0, 53% 0, 47% 100%, 0 100%)", background: "radial-gradient(70% 90% at 25% 60%, #0e6b4f 0%, #06261f 55%, #03110d 100%)" }} />
    {/* right: red / panic */}
    <AbsoluteFill style={{ clipPath: "polygon(53% 0, 100% 0, 100% 100%, 47% 100%)", background: "radial-gradient(70% 90% at 75% 60%, #8a0f22 0%, #3a0610 55%, #16020a 100%)" }} />
    <svg width={1280} height={720} style={{ position: "absolute", clipPath: "polygon(53% 0, 100% 0, 100% 100%, 47% 100%)" }}>
      <polyline points={crash.map((y, i) => `${620 + i * 60},${y + 160}`).join(" ")} fill="none" stroke="#ff3355" strokeWidth={14} strokeLinejoin="round" opacity={0.55} />
      <polygon points="1270,590 1230,540 1290,540" fill="#ff3355" opacity={0.55} />
    </svg>
    <svg width={1280} height={720} style={{ position: "absolute" }}>
      <polyline points="-20,640 120,600 240,560 360,470 470,420 560,330" fill="none" stroke="#22e07a" strokeWidth={14} strokeLinejoin="round" opacity={0.45} />
    </svg>
    {/* lightning divider */}
    <svg width={1280} height={720} style={{ position: "absolute" }}>
      <polyline points="680,0 655,170 690,200 640,380 676,410 600,720" fill="none" stroke="#fff" strokeWidth={10} strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 14px #fff)" }} />
    </svg>

    <div style={{ position: "absolute", left: -40, top: 250 }}>
      <Dude who="rahul" old mood="proud" size={340} noBlink />
    </div>
    <div style={{ position: "absolute", right: -40, top: 250 }}>
      <Dude who="aman" old mood="panic" size={340} noBlink />
    </div>

    <Outlined text="₹49.5L" size={150} fill="linear-gradient(180deg,#eaffd0 0%,#5dff9e 45%,#0aa356 70%,#b6ffcf 100%)" outlines={[[30, "#000"], [18, "#fff"], [7, "#000"]]} style={{ left: 250, top: 210, rotate: "-4deg" }} />
    <Outlined text="₹43L" size={150} fill="linear-gradient(180deg,#ffd0d0 0%,#ff3b4e 42%,#a3000f 65%,#ff6b6b 100%)" outlines={[[30, "#000"], [18, "#fff"], [7, "#000"]]} style={{ right: 290, top: 210, rotate: "4deg" }} />

    <div style={{ position: "absolute", left: 268, top: 420, rotate: "-4deg", background: P.green, color: "#000", fontWeight: 900, fontSize: 46, padding: "4px 22px", border: "6px solid #000", borderRadius: 14 }}>SIP CHALU ✓</div>
    <div style={{ position: "absolute", right: 290, top: 428, rotate: "4deg", background: P.red, color: "#fff", fontWeight: 900, fontSize: 46, padding: "4px 22px", border: "6px solid #000", borderRadius: 14 }}>SIP BAND ✕</div>

    {/* top hook */}
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 170, background: "linear-gradient(180deg, rgba(0,0,0,0.85), transparent)" }} />
    <Outlined text="1 GALTI =" size={112} fill="#ffe14d" outlines={[[28, "#000"], [16, "#fff"], [6, "#000"]]} style={{ left: 200, top: 22 }} />
    <Outlined text="-₹6 LAKH" size={112} fill="#ff2d3d" outlines={[[28, "#000"], [16, "#fff"], [6, "#000"]]} style={{ left: 590, top: 22 }} />

    <div style={{ position: "absolute", left: 560, bottom: 34, background: "#000c", color: "#fff", fontWeight: 900, fontSize: 30, padding: "6px 20px", borderRadius: 999, border: "3px solid #ffd24a" }}>MARCH 2020 CRASH</div>
  </AbsoluteFill>
);
