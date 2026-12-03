/* Pro motion-graphics toolkit for the SIP story: grade, grain, light leaks,
   shape transitions, kinetic type, odometers, glass cards. */
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const FPS = 30;
export const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ease = Easing.bezier(0.16, 1, 0.3, 1); // expo-out
export const easeIn = Easing.bezier(0.7, 0, 0.84, 0);

export const P = {
  bg: "#070b17",
  ink: "#0b1020",
  white: "#ffffff",
  soft: "rgba(255,255,255,0.72)",
  rahul: "#2fd4ff", // cyan
  aman: "#ff9f1c", // amber
  green: "#22e07a",
  red: "#ff3355",
  gold: "#ffd24a",
  purple: "#8b5cff",
};

export type Mood = "warm" | "crash" | "recover" | "gold" | "night";
const GRADS: Record<Mood, [string, string, string]> = {
  warm: ["#1a1035", "#3b1e5e", "#ff8a4c"],
  crash: ["#12030a", "#3a0610", "#ff1f3d"],
  recover: ["#03140f", "#06352a", "#22e07a"],
  gold: ["#120c02", "#3a2a06", "#ffd24a"],
  night: ["#050816", "#101a3a", "#2fd4ff"],
};

/* ---------- timing: scene start context ---------- */
const StartCtx = createContext(0);
export const SceneStart = StartCtx.Provider;
/** local frame for an absolute voiceover second */
export const useAt = () => {
  const start = useContext(StartCtx);
  return (sec: number) => Math.round((sec - start) * FPS);
};
export const useSpring = (delay = 0, cfg: { damping?: number; stiffness?: number; mass?: number } = {}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - delay, fps, config: { damping: 14, stiffness: 140, mass: 0.9, ...cfg } });
};

/* ---------- animated mesh-gradient background with bokeh ---------- */
export const Backdrop: React.FC<{ mood: Mood; seed?: number }> = ({ mood, seed = 1 }) => {
  const f = useCurrentFrame();
  const { width: W, height: H } = useVideoConfig();
  const [a, b, c] = GRADS[mood];
  const x1 = 30 + Math.sin(f / 70 + seed) * 18;
  const y1 = 30 + Math.cos(f / 90 + seed) * 14;
  const x2 = 70 + Math.cos(f / 80 + seed) * 16;
  const y2 = 75 + Math.sin(f / 60 + seed) * 12;
  return (
    <AbsoluteFill style={{ background: a, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(60% 70% at ${x1}% ${y1}%, ${b} 0%, transparent 70%), radial-gradient(45% 55% at ${x2}% ${y2}%, ${c}55 0%, transparent 70%)`,
        }}
      />
      {/* perspective grid floor */}
      <AbsoluteFill style={{ perspective: 900, overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            left: -W * 0.5,
            width: W * 2,
            top: H * 0.58,
            height: H * 1.2,
            transform: "rotateX(72deg)",
            transformOrigin: "50% 0%",
            backgroundImage: `linear-gradient(${c}33 2px, transparent 2px), linear-gradient(90deg, ${c}33 2px, transparent 2px)`,
            backgroundSize: "120px 120px",
            backgroundPosition: `0px ${(f * 2.2) % 120}px`,
            maskImage: "linear-gradient(180deg, transparent 0%, #000 40%)",
            WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 40%)",
          }}
        />
      </AbsoluteFill>
      {/* bokeh */}
      {Array.from({ length: 22 }).map((_, i) => {
        const r = 20 + random(`br${seed}${i}`) * 90;
        const px = random(`bx${seed}${i}`) * W;
        const py = (random(`by${seed}${i}`) * (H + 200) - f * (0.2 + random(`bv${i}`) * 0.6)) % (H + 200);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: px,
              top: py < -100 ? py + H + 200 : py,
              width: r,
              height: r,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${c}${i % 3 === 0 ? "55" : "26"} 0%, transparent 70%)`,
              filter: "blur(2px)",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------- finishing layers ---------- */
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.09 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity, mixBlendMode: "overlay", pointerEvents: "none" }}>
      <svg width="100%" height="100%">
        <filter id={`g${f % 6}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={f % 6} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#g${f % 6})`} />
      </svg>
    </AbsoluteFill>
  );
};

export const LightLeak: React.FC<{ color?: string; strength?: number }> = ({ color = "#ff9a3c", strength = 0.35 }) => {
  const f = useCurrentFrame();
  const x = 10 + ((f * 0.4) % 120);
  return (
    <AbsoluteFill
      style={{
        mixBlendMode: "screen",
        opacity: strength * (0.6 + 0.4 * Math.sin(f / 23)),
        background: `radial-gradient(35% 60% at ${x}% 20%, ${color} 0%, transparent 70%), radial-gradient(30% 40% at ${100 - x * 0.6}% 90%, ${color}aa 0%, transparent 70%)`,
        pointerEvents: "none",
      }}
    />
  );
};

export const Vignette: React.FC<{ strength?: number }> = ({ strength = 0.65 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, transparent 50%, rgba(0,0,0,${strength}) 100%)`, pointerEvents: "none" }} />
);

/* ---------- camera: slow push + optional shake + punch-ins ---------- */
export const Camera: React.FC<{
  children: React.ReactNode;
  push?: number;
  shake?: number[]; // local frames
  punch?: number[]; // local frames
  rotate?: number;
}> = ({ children, push = 0.06, shake = [], punch = [], rotate = 0 }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  let s = interpolate(f, [0, durationInFrames], [1, 1 + push], cl);
  for (const p of punch) s += interpolate(f, [p, p + 4, p + 18], [0, 0.08, 0.04], cl);
  let x = 0;
  let y = 0;
  let r = interpolate(f, [0, durationInFrames], [0, rotate], cl);
  for (const k of shake) {
    if (f >= k && f < k + 16) {
      const d = 1 - (f - k) / 16;
      x += (random(`cx${k}${f}`) - 0.5) * 48 * d;
      y += (random(`cy${k}${f}`) - 0.5) * 36 * d;
      r += (random(`cr${k}${f}`) - 0.5) * 2 * d;
    }
  }
  return <AbsoluteFill style={{ scale: s, translate: `${x}px ${y}px`, rotate: `${r}deg` }}>{children}</AbsoluteFill>;
};

/* ---------- shape transitions (entering shot drawn over the previous) ---------- */
export type Tr = "iris" | "slice" | "push" | "zoom" | "flash" | "glitch" | "wipeUp" | "blinds" | "none";
export const TR_FRAMES = 14;
export const Enter: React.FC<{ tr: Tr; children: React.ReactNode; color?: string }> = ({ tr, children, color = P.white }) => {
  const f = useCurrentFrame();
  const { width: W, height: H } = useVideoConfig();
  const t = interpolate(f, [0, TR_FRAMES], [0, 1], { ...cl, easing: ease });
  let style: React.CSSProperties = {};
  if (tr === "iris") style = { clipPath: `circle(${t * 120}% at 50% 50%)` };
  if (tr === "slice") {
    const k = t * 160;
    style = { clipPath: `polygon(${-60 + k}% 0%, ${k + 0}% 0%, ${k - 60}% 100%, ${-120 + k}% 100%)`.replace(/^/, "") };
    style = { clipPath: `polygon(0% 0%, ${k}% 0%, ${k - 40}% 100%, 0% 100%)` };
  }
  if (tr === "wipeUp") style = { clipPath: `inset(${(1 - t) * 100}% 0% 0% 0%)` };
  if (tr === "push") style = { translate: `${(1 - t) * W}px 0px`, filter: `blur(${(1 - t) * 18}px)` };
  if (tr === "zoom") style = { scale: 1.5 - 0.5 * t, opacity: t, filter: `blur(${(1 - t) * 22}px)` };
  if (tr === "blinds") {
    const n = 8;
    const parts = Array.from({ length: n }).map((_, i) => {
      const tt = interpolate(f, [i * 1.2, i * 1.2 + 10], [0, 1], { ...cl, easing: ease });
      const x0 = (i / n) * 100;
      const w = (1 / n) * 100 * tt;
      return `${x0}% 0%, ${x0 + w}% 0%, ${x0 + w}% 100%, ${x0}% 100%`;
    });
    // approximate with stacked inset masks via mask-image gradient
    const stops = Array.from({ length: n })
      .map((_, i) => {
        const tt = interpolate(f, [i * 1.2, i * 1.2 + 10], [0, 1], { ...cl, easing: ease });
        const a = (i / n) * 100;
        const b = a + (100 / n) * tt;
        return `#000 ${a}%, #000 ${b}%, transparent ${b}%, transparent ${(i + 1) * (100 / n)}%`;
      })
      .join(", ");
    void parts;
    style = { WebkitMaskImage: `linear-gradient(90deg, ${stops})`, maskImage: `linear-gradient(90deg, ${stops})` };
  }
  const glitch = tr === "glitch" && f < 10;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={style}>{children}</AbsoluteFill>
      {tr === "slice" && f < TR_FRAMES && (
        <div
          style={{
            position: "absolute",
            top: -50,
            height: H + 100,
            width: 14,
            left: `${t * 100 - 20}%`,
            background: color,
            rotate: "22deg",
            boxShadow: `0 0 40px ${color}`,
            opacity: 1 - t * 0.6,
          }}
        />
      )}
      {(tr === "flash" || tr === "zoom") && (
        <AbsoluteFill style={{ background: color, opacity: interpolate(f, [0, tr === "flash" ? 8 : 5], [tr === "flash" ? 0.85 : 0.3, 0], cl) }} />
      )}
      {glitch && (
        <>
          <AbsoluteFill style={{ background: "rgba(255,0,80,0.22)", translate: `${(random(`gx${f}`) - 0.5) * 80}px 0px`, mixBlendMode: "screen" }} />
          <AbsoluteFill style={{ background: "rgba(0,220,255,0.22)", translate: `${(random(`gy${f}`) - 0.5) * -80}px 0px`, mixBlendMode: "screen" }} />
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: random(`gl${f}${i}`) * H,
                height: 6 + random(`gh${f}${i}`) * 50,
                background: i % 2 ? "rgba(255,51,85,0.5)" : "rgba(47,212,255,0.5)",
                translate: `${(random(`gs${f}${i}`) - 0.5) * 200}px 0`,
              }}
            />
          ))}
        </>
      )}
    </AbsoluteFill>
  );
};

/* ---------- kinetic typography ---------- */
export const Kinetic: React.FC<{
  text: string;
  delay?: number;
  size?: number;
  color?: string;
  weight?: number;
  stagger?: number;
  glow?: string;
  gradient?: string;
  style?: React.CSSProperties;
  font?: string;
  from?: "up" | "down" | "scale";
}> = ({ text, delay = 0, size = 120, color = P.white, weight = 900, stagger = 1.6, glow, gradient, style, font = "Inter", from = "up" }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", fontFamily: font, fontWeight: weight, fontSize: size, lineHeight: 1, letterSpacing: -1, ...style }}>
      {text.split("").map((ch, i) => {
        const s = spring({ frame: f - delay - i * stagger, fps, config: { damping: 13, stiffness: 170, mass: 0.7 } });
        const ty = from === "up" ? (1 - s) * size * 0.9 : from === "down" ? (s - 1) * size * 0.9 : 0;
        const sc = from === "scale" ? 0.2 + 0.8 * s : 1;
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              whiteSpace: "pre",
              translate: `0 ${ty}px`,
              scale: sc,
              opacity: Math.min(1, s * 1.4),
              filter: `blur(${(1 - Math.min(1, s)) * 10}px)`,
              color: gradient ? "transparent" : color,
              background: gradient,
              WebkitBackgroundClip: gradient ? "text" : undefined,
              backgroundClip: gradient ? "text" : undefined,
              textShadow: glow ? `0 0 30px ${glow}, 0 0 60px ${glow}88` : "0 10px 30px rgba(0,0,0,0.45)",
            }}
          >
            {ch}
          </span>
        );
      })}
    </div>
  );
};

/* ---------- rolling odometer digits ---------- */
export const Odometer: React.FC<{ value: number; prefix?: string; suffix?: string; size?: number; color?: string; decimals?: number; glow?: string }> = ({
  value,
  prefix = "",
  suffix = "",
  size = 140,
  color = P.white,
  decimals = 0,
  glow,
}) => {
  const str = value.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return (
    <div style={{ display: "inline-flex", fontFamily: "Inter", fontWeight: 900, fontSize: size, color, lineHeight: 1, fontVariantNumeric: "tabular-nums", textShadow: glow ? `0 0 40px ${glow}` : undefined }}>
      <span>{prefix}</span>
      {str.split("").map((ch, i) => {
        if (!/[0-9]/.test(ch)) return <span key={i}>{ch}</span>;
        const d = Number(ch);
        return (
          <span key={i} style={{ display: "inline-block", height: size, overflow: "hidden" }}>
            <span style={{ display: "flex", flexDirection: "column", translate: `0 ${-d * size}px` }}>
              {Array.from({ length: 10 }).map((_, k) => (
                <span key={k} style={{ height: size }}>
                  {k}
                </span>
              ))}
            </span>
          </span>
        );
      })}
      <span>{suffix}</span>
    </div>
  );
};

/* ---------- glassmorphism card ---------- */
export const Glass: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; tint?: string }> = ({ children, style, tint = "255,255,255" }) => (
  <div
    style={{
      background: `linear-gradient(145deg, rgba(${tint},0.16), rgba(${tint},0.05))`,
      border: `1.5px solid rgba(${tint},0.28)`,
      borderRadius: 34,
      boxShadow: "0 30px 80px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.25)",
      backdropFilter: "blur(18px)",
      ...style,
    }}
  >
    {children}
  </div>
);

/* ---------- pill label ---------- */
export const Pill: React.FC<{ children: React.ReactNode; color: string; style?: React.CSSProperties; dark?: boolean }> = ({ children, color, style, dark }) => (
  <div
    style={{
      display: "inline-block",
      background: color,
      color: dark ? P.ink : P.white,
      fontFamily: "Inter",
      fontWeight: 900,
      fontSize: 34,
      padding: "8px 24px",
      borderRadius: 999,
      boxShadow: `0 10px 30px ${color}66`,
      ...style,
    }}
  >
    {children}
  </div>
);

/* ---------- burst particles ---------- */
export const Burst: React.FC<{ at: number; x: number; y: number; color?: string; n?: number; spread?: number }> = ({ at, x, y, color = P.gold, n = 26, spread = 420 }) => {
  const f = useCurrentFrame();
  const t = f - at;
  if (t < 0 || t > 40) return null;
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const a = random(`ba${at}${i}`) * Math.PI * 2;
        const v = 0.4 + random(`bv${at}${i}`) * 0.6;
        const p = interpolate(t, [0, 40], [0, 1], { ...cl, easing: ease });
        const px = x + Math.cos(a) * spread * v * p;
        const py = y + Math.sin(a) * spread * v * p + p * p * 120;
        const s = 8 + random(`bs${at}${i}`) * 16;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: px,
              top: py,
              width: s,
              height: i % 2 ? s : s * 0.45,
              background: i % 3 === 0 ? P.white : color,
              borderRadius: i % 2 ? "50%" : 3,
              rotate: `${t * 12 + i * 30}deg`,
              opacity: 1 - p,
            }}
          />
        );
      })}
    </>
  );
};
