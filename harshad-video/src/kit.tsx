import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const SCENE = 120; // 4 seconds at 30fps
export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

export const C = {
  paper: "#efe2c4",
  paperDark: "#d9c69c",
  ink: "#2b2118",
  red: "#c0392b",
  gold: "#e0a91b",
  navy: "#0b1020",
  navy2: "#141c36",
  neon: "#22e07a",
  hot: "#ff3b4e",
  white: "#ffffff",
  yellow: "#ffd400",
};

export type Era = "1992" | "2026";

// Spring pop-in, 0 -> 1
export const usePop = (delay = 0, damping = 12) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping } });
};

export const fade = (f: number, start: number, len = 10) =>
  interpolate(f, [start, start + len], [0, 1], clamp);

// Caption with *highlighted* words
const Caption: React.FC<{ text: string; era: Era }> = ({ text, era }) => {
  const f = useCurrentFrame();
  const parts = text.split("*");
  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        right: 80,
        bottom: 70,
        display: "flex",
        justifyContent: "center",
        opacity: fade(f, 2, 8),
        translate: `0px ${interpolate(f, [2, 12], [40, 0], { ...clamp, easing: Easing.out(Easing.cubic) })}px`,
      }}
    >
      <div
        style={{
          background: era === "1992" ? "rgba(43,33,24,0.92)" : "rgba(0,0,0,0.78)",
          borderRadius: 18,
          padding: "18px 36px",
          fontFamily: "Inter",
          fontWeight: 900,
          fontSize: 62,
          lineHeight: 1.15,
          color: C.white,
          textAlign: "center",
          boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
        }}
      >
        {parts.map((p, i) => (
          <span key={i} style={{ color: i % 2 === 1 ? C.yellow : C.white }}>
            {p}
          </span>
        ))}
      </div>
    </div>
  );
};

export const Scene: React.FC<{
  era: Era;
  caption: string;
  children: React.ReactNode;
  bg?: string;
}> = ({ era, caption, children, bg }) => {
  const f = useCurrentFrame();
  const is92 = era === "1992";
  return (
    <AbsoluteFill
      style={{
        background:
          bg ??
          (is92
            ? `radial-gradient(circle at 50% 40%, ${C.paper} 0%, ${C.paperDark} 100%)`
            : `radial-gradient(circle at 50% 35%, ${C.navy2} 0%, ${C.navy} 100%)`),
        overflow: "hidden",
      }}
    >
      {/* Ken Burns */}
      <AbsoluteFill
        style={{ scale: interpolate(f, [0, SCENE], [1, 1.06], clamp) }}
      >
        {children}
      </AbsoluteFill>

      {/* Grain lines for 1992, grid for 2026 */}
      {is92 ? (
        <AbsoluteFill
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(43,33,24,0.05) 0px, rgba(43,33,24,0.05) 2px, transparent 2px, transparent 5px)",
            opacity: 0.6 + 0.4 * Math.sin(f * 1.7),
          }}
        />
      ) : (
        <AbsoluteFill
          style={{
            backgroundImage:
              "linear-gradient(rgba(34,224,122,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(34,224,122,0.06) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      )}
      {/* Vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 45%, transparent 55%, rgba(0,0,0,0.45) 100%)",
        }}
      />

      {/* Era chip */}
      <div
        style={{
          position: "absolute",
          top: 44,
          left: 56,
          fontFamily: "Inter",
          fontWeight: 900,
          fontSize: 40,
          color: is92 ? C.paper : C.navy,
          background: is92 ? C.red : C.neon,
          padding: "8px 22px",
          borderRadius: 10,
          letterSpacing: 2,
        }}
      >
        {era}
      </div>
      <div
        style={{
          position: "absolute",
          top: 52,
          right: 56,
          fontFamily: "Inter",
          fontWeight: 800,
          fontSize: 28,
          color: is92 ? C.ink : C.white,
          opacity: 0.75,
          letterSpacing: 4,
        }}
      >
        HISTORY REPEATS
      </div>

      <Caption text={caption} era={era} />

      {/* Flash cut-in */}
      <AbsoluteFill
        style={{
          background: C.white,
          opacity: interpolate(f, [0, 5], [0.55, 0], clamp),
        }}
      />
    </AbsoluteFill>
  );
};

/* ---------- Illustration helpers (SVG) ---------- */

export const Person: React.FC<{
  x: number;
  y: number;
  s?: number;
  color?: string;
  skin?: string;
  armsUp?: number; // 0..1
}> = ({ x, y, s = 1, color = C.ink, skin = "#c98b5e", armsUp = 0 }) => {
  const armY = -70 - armsUp * 60;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <line x1={-28} y1={-80} x2={-50} y2={armY} stroke={color} strokeWidth={14} strokeLinecap="round" />
      <line x1={28} y1={-80} x2={50} y2={armY} stroke={color} strokeWidth={14} strokeLinecap="round" />
      <rect x={-32} y={-95} width={64} height={95} rx={26} fill={color} />
      <circle cx={0} cy={-122} r={26} fill={skin} />
    </g>
  );
};

export const Bank: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({
  x,
  y,
  s = 1,
  color = C.ink,
}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <polygon points="-120,-150 0,-215 120,-150" fill={color} />
    {[-90, -45, 0, 45, 90].map((cx) => (
      <rect key={cx} x={cx - 12} y={-140} width={24} height={115} fill={color} />
    ))}
    <rect x={-130} y={-25} width={260} height={25} fill={color} />
    <text x={0} y={-160} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={34} fill={C.paper}>
      ₹
    </text>
  </g>
);

export const Coin: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 30 }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={C.gold} stroke="#9a6f00" strokeWidth={4} />
    <text x={x} y={y + r * 0.38} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={r * 1.1} fill="#7a5600">
      ₹
    </text>
  </g>
);

export const Stamp: React.FC<{ text: string; x: number; y: number; delay: number; color?: string; size?: number; rot?: number }> = ({
  text,
  x,
  y,
  delay,
  color = C.red,
  size = 90,
  rot = -12,
}) => {
  const f = useCurrentFrame();
  const sc = interpolate(f, [delay, delay + 6], [2.4, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        translate: "-50% -50%",
        rotate: `${rot}deg`,
        scale: sc,
        opacity: f >= delay ? 1 : 0,
        border: `8px solid ${color}`,
        color,
        fontFamily: "Inter",
        fontWeight: 900,
        fontSize: size,
        padding: "6px 28px",
        borderRadius: 14,
        letterSpacing: 4,
        whiteSpace: "nowrap",
        background: "rgba(255,255,255,0.08)",
      }}
    >
      {text}
    </div>
  );
};

export const BigText: React.FC<{
  children: React.ReactNode;
  top: number;
  size?: number;
  color?: string;
  delay?: number;
}> = ({ children, top, size = 120, color = C.ink, delay = 0 }) => {
  const p = usePop(delay);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        textAlign: "center",
        fontFamily: "Inter",
        fontWeight: 900,
        fontSize: size,
        color,
        scale: p,
        lineHeight: 1.05,
      }}
    >
      {children}
    </div>
  );
};
