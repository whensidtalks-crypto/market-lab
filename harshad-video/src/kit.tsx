import React, { createContext, useContext } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const FPS = 30;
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
  mint: "#3ddc97",
};

export type Era = "1992" | "2026";
export type Transition = "flash" | "whip" | "zoom" | "glitch";

/* Scene timing context: lets a scene place animations on absolute voiceover seconds */
const StartCtx = createContext(0);
export const SceneStart = StartCtx.Provider;
/** at(sec) -> local frame for an absolute voiceover timestamp */
export const useAt = () => {
  const start = useContext(StartCtx);
  return (sec: number) => Math.round((sec - start) * FPS);
};

export const usePop = (delay = 0, damping = 12) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping } });
};

export const fade = (f: number, start: number, len = 10) =>
  interpolate(f, [start, start + len], [0, 1], clamp);

/* --------- Scene wrapper: background, camera, transitions, overlays --------- */
export const Scene: React.FC<{
  era: Era;
  tr?: Transition;
  punch?: number[]; // absolute seconds for punch-in zooms
  shake?: number[]; // absolute seconds for impact shakes
  children: React.ReactNode;
  bg?: string;
}> = ({ era, tr = "flash", punch = [], shake = [], children, bg }) => {
  const f = useCurrentFrame();
  const at = useAt();
  const { durationInFrames, width: VW, height: VH } = useVideoConfig();
  const is92 = era === "1992";

  // camera: slow drift + punch-ins
  let camScale = interpolate(f, [0, 150], [1, 1.05], clamp);
  for (const p of punch) {
    const pf = at(p);
    camScale += interpolate(f, [pf, pf + 3, pf + 14], [0, 0.07, 0.035], clamp);
  }
  let shakeX = 0;
  let shakeY = 0;
  for (const s of shake) {
    const sf = at(s);
    if (f >= sf && f < sf + 12) {
      const k = 1 - (f - sf) / 12;
      shakeX += (random(`sx${s}-${f}`) - 0.5) * 40 * k;
      shakeY += (random(`sy${s}-${f}`) - 0.5) * 30 * k;
    }
  }

  // entrance transition
  const inT = interpolate(f, [0, 9], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  let enterStyle: React.CSSProperties = {};
  if (tr === "whip") {
    enterStyle = {
      translate: `${(1 - inT) * 900}px 0px`,
      filter: `blur(${(1 - inT) * 28}px)`,
    };
  } else if (tr === "zoom") {
    enterStyle = {
      scale: 1 + (1 - inT) * 0.5,
      filter: `blur(${(1 - inT) * 20}px)`,
    };
  }
  // exit: quick blur-out on last 4 frames for whip feel
  const outT = interpolate(f, [durationInFrames - 4, durationInFrames], [0, 1], clamp);

  const glitchOn = tr === "glitch" && f < 10;

  return (
    <AbsoluteFill
      style={{
        background:
          bg ??
          (is92
            ? `radial-gradient(circle at ${50 + Math.sin(f / 40) * 8}% 40%, ${C.paper} 0%, ${C.paperDark} 100%)`
            : `radial-gradient(circle at ${50 + Math.sin(f / 40) * 8}% 35%, ${C.navy2} 0%, ${C.navy} 100%)`),
        overflow: "hidden",
      }}
    >
      {/* texture */}
      {is92 ? (
        <AbsoluteFill
          style={{
            backgroundImage:
              "radial-gradient(rgba(43,33,24,0.10) 1.2px, transparent 1.4px)",
            backgroundSize: "9px 9px",
          }}
        />
      ) : (
        <AbsoluteFill
          style={{
            backgroundImage:
              "linear-gradient(rgba(34,224,122,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(34,224,122,0.07) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            backgroundPosition: `0px ${f * 1.5}px`,
          }}
        />
      )}
      {/* floating particles */}
      {Array.from({ length: 18 }).map((_, i) => {
        const x = random(`px${i}`) * VW;
        const y = (random(`py${i}`) * (VH + 120) - f * (0.6 + random(`pv${i}`))) % (VH + 120);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y < 0 ? y + VH + 120 : y,
              width: 6 + random(`ps${i}`) * 8,
              height: 6 + random(`ps${i}`) * 8,
              borderRadius: 99,
              background: is92 ? "rgba(43,33,24,0.18)" : "rgba(34,224,122,0.35)",
            }}
          />
        );
      })}

      <AbsoluteFill
        style={{
          scale: camScale,
          translate: `${shakeX}px ${shakeY}px`,
          ...enterStyle,
          opacity: 1 - outT * 0.3,
        }}
      >
        {children}
      </AbsoluteFill>

      {/* glitch RGB split */}
      {glitchOn && (
        <>
          <AbsoluteFill style={{ background: "rgba(255,0,80,0.18)", translate: `${(random(`g${f}`) - 0.5) * 60}px 0px`, mixBlendMode: "screen" }} />
          <AbsoluteFill style={{ background: "rgba(0,220,255,0.18)", translate: `${(random(`h${f}`) - 0.5) * -60}px 0px`, mixBlendMode: "screen" }} />
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: random(`gl${f}-${i}`) * 1080,
                height: 10 + random(`gh${f}-${i}`) * 40,
                background: i % 2 ? "rgba(34,224,122,0.35)" : "rgba(255,59,78,0.35)",
              }}
            />
          ))}
        </>
      )}

      {/* vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 45%, transparent 55%, rgba(0,0,0,0.5) 100%)",
        }}
      />

      {/* era chip */}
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

      {/* flash on cut */}
      <AbsoluteFill
        style={{
          background: C.white,
          opacity: interpolate(f, [0, tr === "flash" ? 6 : 3], [tr === "flash" ? 0.7 : 0.25, 0], clamp),
        }}
      />
    </AbsoluteFill>
  );
};

/* ---------- Illustration helpers ---------- */
export const Person: React.FC<{
  x: number;
  y: number;
  s?: number;
  color?: string;
  skin?: string;
  armsUp?: number;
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

export const Bank: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = C.ink }) => (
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
  const f = useCurrentFrame();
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
        opacity: f >= delay ? 1 : 0,
        lineHeight: 1.05,
      }}
    >
      {children}
    </div>
  );
};
