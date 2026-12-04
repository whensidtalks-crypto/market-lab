/* Full-screen sets + Actor wrapper for the Kakeibo story. */
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { cl, ease, useAt } from "../sip/fx";
import { Character, Expr, Pose, WhoId } from "./Advanced";

/* absolute voiceover second of the current frame inside a SceneStart */
export const useNow = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return f / 30 - at(0) / 30;
};

export const IndiaRoom: React.FC<{ night?: boolean; dim?: number }> = ({ night = false, dim = 0 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <defs>
          <linearGradient id="iw" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={night ? "#3a3550" : "#f6e6cf"} />
            <stop offset="1" stopColor={night ? "#2a2640" : "#e2c59e"} />
          </linearGradient>
          <linearGradient id="isky" x1="0" x2="0" y1="0" y2="1">
            {night ? (
              <>
                <stop offset="0" stopColor="#0b1030" />
                <stop offset="1" stopColor="#2a2a6a" />
              </>
            ) : (
              <>
                <stop offset="0" stopColor="#5b4bb7" />
                <stop offset="0.6" stopColor="#ff8f6b" />
                <stop offset="1" stopColor="#ffc46b" />
              </>
            )}
          </linearGradient>
          <linearGradient id="ifl" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={night ? "#5a3d2a" : "#b98457"} />
            <stop offset="1" stopColor={night ? "#3a2618" : "#7d4f2c"} />
          </linearGradient>
          <radialGradient id="ilamp" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#fff0b8" stopOpacity={night ? 0.75 : 0.6} />
            <stop offset="1" stopColor="#fff0b8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width={1920} height={1080} fill="url(#iw)" />
        {/* window */}
        <rect x={1300} y={110} width={460} height={470} rx={12} fill="url(#isky)" stroke={night ? "#d8d2e8" : "#fff"} strokeWidth={16} />
        {night ? (
          <g>
            <circle cx={1640} cy={210} r={42} fill="#fff5d0" />
            <circle cx={1622} cy={198} r={42} fill="#0f1438" />
            {[...Array(14)].map((_, i) => (
              <circle key={i} cx={1320 + ((i * 97) % 420)} cy={140 + ((i * 53) % 200)} r={2} fill="#fff" opacity={0.5 + 0.5 * Math.sin(f / 9 + i)} />
            ))}
          </g>
        ) : (
          <circle cx={1650} cy={400} r={60} fill="#ffe39a" />
        )}
        <path d="M1308 580 L1308 450 L1360 450 L1360 400 L1410 400 L1410 470 L1460 470 L1460 360 L1520 360 L1520 480 L1570 480 L1570 420 L1640 420 L1640 490 L1752 490 L1752 580 Z" fill={night ? "#141a40" : "#3a2f6b"} />
        {night &&
          [...Array(18)].map((_, i) => <rect key={i} x={1320 + ((i * 71) % 420)} y={420 + ((i * 37) % 140)} width={8} height={10} fill="#ffd56b" opacity={i % 3 ? 0.85 : 0.3} />)}
        <path d="M1530 110 L1530 580 M1300 345 L1760 345" stroke={night ? "#d8d2e8" : "#fff"} strokeWidth={12} />
        <rect x={1282} y={576} width={496} height={22} rx={4} fill="#f4efe6" />
        {/* wall frame + clock */}
        <rect x={720} y={150} width={240} height={170} rx={6} fill="#fff8ea" stroke="#7a5230" strokeWidth={12} />
        <path d="M748 290 L800 250 L840 270 L890 210 L930 228" stroke="#2fa36b" strokeWidth={8} fill="none" strokeLinecap="round" />
        <circle cx={1100} cy={230} r={56} fill="#fff" stroke="#7a5230" strokeWidth={10} />
        <path d={`M1100 230 L${1100 + 34 * Math.sin(f / 60)} ${230 - 34 * Math.cos(f / 60)} M1100 230 L1100 200`} stroke="#2a1a12" strokeWidth={5} strokeLinecap="round" />
        {/* floor */}
        <rect y={760} width={1920} height={320} fill="url(#ifl)" />
        <rect y={750} width={1920} height={16} fill={night ? "#4a4560" : "#f0dcc0"} />
        {[820, 900, 1000].map((y) => (
          <path key={y} d={`M0 ${y} L1920 ${y}`} stroke="#2a160a" strokeWidth={2} opacity={0.3} />
        ))}
        {/* sofa behind */}
        <g>
          <rect x={560} y={560} width={760} height={150} rx={40} fill={night ? "#2f5d6b" : "#3f8f9a"} />
          <rect x={560} y={520} width={760} height={110} rx={40} fill={night ? "#28505c" : "#367f89"} />
          <rect x={530} y={570} width={80} height={170} rx={30} fill={night ? "#28505c" : "#367f89"} />
          <rect x={1270} y={570} width={80} height={170} rx={30} fill={night ? "#28505c" : "#367f89"} />
          <rect x={600} y={700} width={700} height={50} rx={14} fill={night ? "#244852" : "#2f7079"} />
          <rect x={640} y={560} width={150} height={100} rx={24} fill="#ffb84a" transform="rotate(-8 715 610)" />
        </g>
        {/* lamp */}
        <ellipse cx={200} cy={330} rx={300} ry={300} fill="url(#ilamp)" />
        <path d="M150 300 L250 300 L225 220 L175 220 Z" fill="#ffd27a" stroke="#c08a2a" strokeWidth={3} />
        <rect x={196} y={300} width={9} height={460} fill="#5a4030" />
        {/* plant */}
        <path d="M1800 770 L1765 670 L1855 670 L1825 770 Z" fill="#c4653a" />
        {[-40, -15, 10, 35].map((a, i) => (
          <ellipse key={i} cx={1810} cy={620} rx={16} ry={58} fill={i % 2 ? "#2f8a4f" : "#3fa862"} transform={`rotate(${a} 1810 668)`} />
        ))}
      </svg>
      {dim > 0 && <AbsoluteFill style={{ background: `rgba(5,8,22,${dim})` }} />}
    </AbsoluteFill>
  );
};

export const JapanRoom: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <defs>
          <linearGradient id="jw" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#f3e9d4" />
            <stop offset="1" stopColor="#e3d2b0" />
          </linearGradient>
          <linearGradient id="jt" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#cfc58a" />
            <stop offset="1" stopColor="#a99d5c" />
          </linearGradient>
          <radialGradient id="jsky" cx="0.5" cy="0.4" r="0.6">
            <stop offset="0" stopColor="#ffe2c4" />
            <stop offset="1" stopColor="#ffb3a7" />
          </radialGradient>
        </defs>
        <rect width={1920} height={1080} fill="url(#jw)" />
        {/* posts and beam */}
        {[80, 640, 1280, 1840].map((x) => (
          <rect key={x} x={x - 18} y={0} width={36} height={770} fill="#6b4a2e" />
        ))}
        <rect y={70} width={1920} height={30} fill="#5a3d25" />
        {/* shoji screen left */}
        <rect x={110} y={120} width={500} height={630} fill="#fbf6ea" />
        <g stroke="#6b4a2e" strokeWidth={6}>
          {[220, 330, 440, 550].map((x) => (
            <path key={x} d={`M${x} 120 L${x} 750`} />
          ))}
          {[230, 340, 450, 560, 670].map((y) => (
            <path key={y} d={`M110 ${y} L610 ${y}`} />
          ))}
        </g>
        <rect x={110} y={120} width={500} height={630} fill="none" stroke="#5a3d25" strokeWidth={14} />
        {/* round window with sakura */}
        <circle cx={1560} cy={360} r={190} fill="url(#jsky)" stroke="#5a3d25" strokeWidth={18} />
        <path d="M1380 300 Q1480 330 1560 280 Q1640 240 1730 250" stroke="#4a2e1c" strokeWidth={12} fill="none" />
        <path d="M1500 300 Q1520 380 1600 420" stroke="#4a2e1c" strokeWidth={7} fill="none" />
        {[...Array(26)].map((_, i) => {
          const x = 1400 + ((i * 83) % 320);
          const y = 230 + ((i * 47) % 200);
          return <circle key={i} cx={x} cy={y} r={11 + (i % 3) * 3} fill={i % 2 ? "#ffb7c9" : "#ff9ab3"} opacity={0.95} />;
        })}
        {/* falling petals */}
        {[...Array(6)].map((_, i) => {
          const y = 240 + ((f * 1.2 + i * 60) % 260);
          const x = 1440 + i * 45 + Math.sin((f + i * 20) / 15) * 14;
          return <ellipse key={i} cx={x} cy={y} rx={6} ry={4} fill="#ffb7c9" />;
        })}
        {/* hanging scroll */}
        <rect x={860} y={130} width={170} height={360} fill="#f7f0e0" stroke="#8a6a3a" strokeWidth={6} />
        <rect x={850} y={122} width={190} height={16} rx={6} fill="#5a3d25" />
        <rect x={850} y={484} width={190} height={16} rx={6} fill="#5a3d25" />
        <circle cx={945} cy={260} r={46} fill="#c8102e" />
        <path d="M900 380 Q945 350 990 380 M910 420 Q945 400 980 420" stroke="#2a1a12" strokeWidth={6} fill="none" strokeLinecap="round" />
        {/* tatami */}
        <rect y={770} width={1920} height={310} fill="url(#jt)" />
        <rect y={762} width={1920} height={14} fill="#5a3d25" />
        <g stroke="#3d4a20" strokeWidth={8} opacity={0.6}>
          <path d="M0 900 L1920 900 M640 776 L640 900 M1280 900 L1280 1080" />
        </g>
        <g stroke="#8a7e44" strokeWidth={2} opacity={0.35}>
          {[...Array(20)].map((_, i) => (
            <path key={i} d={`M${i * 100} 776 L${i * 100 - 30} 1080`} />
          ))}
        </g>
        {/* low table + tea */}
        <rect x={1080} y={760} width={420} height={30} rx={8} fill="#6b3e22" />
        <rect x={1110} y={788} width={24} height={70} fill="#5a3320" />
        <rect x={1446} y={788} width={24} height={70} fill="#5a3320" />
        <path d="M1200 760 L1200 730 Q1200 712 1220 712 L1260 712 Q1280 712 1280 730 L1280 760 Z" fill="#3a5a4a" />
        <ellipse cx={1240} cy={712} rx={30} ry={6} fill="#2a4236" />
        <rect x={1330} y={732} width={40} height={28} rx={6} fill="#f4efe4" />
        <path d={`M1340 724 Q${1344 + Math.sin(f / 10) * 4} 712 1348 700`} stroke="#ffffff99" strokeWidth={3} fill="none" />
      </svg>
    </AbsoluteFill>
  );
};

type Win = [number, number];
const blinkAt = (f: number, off: number) => {
  const p = (f + off) % 101;
  return p < 6 ? Math.abs(p - 3) / 3 : 1;
};
const talkAt = (f: number) => Math.max(0, Math.sin(f * 0.85) * 0.55 + Math.sin(f * 0.37 + 1) * 0.45);

/** Positioned, animated character. Times are absolute voiceover seconds. */
export const Actor: React.FC<{
  who: WhoId;
  id: string;
  x: number; // centre x
  feet?: number; // y of feet
  w?: number;
  expr?: Expr | [number, Expr][];
  talk?: Win[];
  pose?: Pose | ((t: number, f: number) => Pose);
  tilt?: number;
  enter?: { t: number; dx: number };
  exit?: { t: number; dx: number };
  pop?: number; // spring-scale entrance time
  noProps?: boolean;
}> = ({ noProps, who, id, x, feet = 935, w = 320, expr = "neutral", talk = [], pose = { lU: 6, lF: -4, rU: -6, rF: 4 }, tilt = 0, enter, exit, pop }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = useAt();
  const t = useNow();
  const e = typeof expr === "string" ? expr : [...expr].reverse().find(([s]) => t >= s)?.[1] ?? expr[0][1];
  const talking = talk.some(([a, b]) => t >= a && t <= b);
  const p = typeof pose === "function" ? pose(t, f) : pose;
  const breath = Math.sin((f / fps) * Math.PI * 0.55 + id.length) * 2.4;
  let dx = 0;
  let bob = 0;
  if (enter) {
    const k = interpolate(f, [at(enter.t), at(enter.t) + 26], [1, 0], { ...cl, easing: ease });
    dx += enter.dx * k;
    if (k > 0.02 && k < 0.98) bob = Math.abs(Math.sin(f * 0.6)) * -14;
  }
  if (exit) {
    const k = interpolate(f, [at(exit.t), at(exit.t) + 22], [0, 1], { ...cl, easing: ease });
    dx += exit.dx * k;
  }
  const sc = pop === undefined ? 1 : spring({ frame: f - at(pop), fps, config: { damping: 12, stiffness: 160 } });
  const h = w * 2.5;
  return (
    <div style={{ position: "absolute", left: x - w / 2 + dx, top: feet - h * 0.962 + bob, width: w, height: h, scale: sc, transformOrigin: "50% 100%" }}>
      <Character
        id={id}
        who={who}
        expr={e}
        talk={talking ? talkAt(f) : 0}
        blink={blinkAt(f, id.length * 17)}
        breath={breath}
        tilt={tilt + (talking ? Math.sin(f * 0.15) * 2 : 0)}
        pose={p}
        width={w}
        noProps={noProps}
      />
    </div>
  );
};

/* speech / thought bubble */
export const Bubble: React.FC<{ t: number; x: number; y: number; children: React.ReactNode; color?: string; tail?: "left" | "right"; w?: number }> = ({ t, x, y, children, color = "#fff", tail = "left", w = 520 }) => {
  const at = useAt();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - at(t), fps, config: { damping: 11, stiffness: 180 } });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, scale: s, opacity: Math.min(1, s * 2), transformOrigin: tail === "left" ? "0% 100%" : "100% 100%" }}>
      <div style={{ background: color, borderRadius: 34, padding: "24px 34px", fontFamily: "Inter", fontWeight: 900, fontSize: 50, color: "#0b1020", textAlign: "center", boxShadow: "0 20px 50px #0007", position: "relative" }}>
        {children}
        <div style={{ position: "absolute", bottom: -26, [tail]: 70, width: 0, height: 0, borderLeft: "22px solid transparent", borderRight: "22px solid transparent", borderTop: `34px solid ${color}` } as React.CSSProperties} />
      </div>
    </div>
  );
};
