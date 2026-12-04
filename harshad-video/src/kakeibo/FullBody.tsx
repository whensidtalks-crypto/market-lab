/* Full-body character generator in 6 visual styles. */
import React from "react";
import { AbsoluteFill } from "remotion";

export type Who = {
  skin: string;
  hair: string;
  hairStyle: "short" | "curly" | "ponytail" | "bun" | "sides";
  top: string;
  topStyle: "shirt" | "cardigan" | "kimono" | "kurti";
  bottom: string;
  shoes: string;
  obi?: string;
  glasses?: boolean;
  mustache?: boolean;
  mood: "worried" | "happy";
  prop: "wallet" | "notebook" | "bags" | "phone";
};
export type Look = "flat" | "comic" | "chibi" | "doodle" | "paper" | "memphis";

const INK = "#161616";
const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)));
  return `rgb(${c((n >> 16) & 255)},${c((n >> 8) & 255)},${c(n & 255)})`;
};

export const People: Record<string, Who> = {
  rohan: { skin: "#e9b48a", hair: "#2a1a14", hairStyle: "short", top: "#3f8f5a", topStyle: "shirt", bottom: "#2f3e5c", shoes: "#222", mood: "worried", prop: "wallet" },
  aman: { skin: "#d99a66", hair: "#1b1414", hairStyle: "curly", top: "#ff9f1c", topStyle: "shirt", bottom: "#33415c", shoes: "#2a2a2a", mood: "worried", prop: "bags" },
  tanaka: { skin: "#f0cfa8", hair: "#cfcfd4", hairStyle: "sides", top: "#2c3e66", topStyle: "cardigan", bottom: "#6b6b72", shoes: "#3a2a1a", glasses: true, mustache: true, mood: "happy", prop: "notebook" },
  priya: { skin: "#e0a77c", hair: "#2b1d1d", hairStyle: "ponytail", top: "#ff7a59", topStyle: "kurti", bottom: "#3b3b5c", shoes: "#f4f1e8", mood: "worried", prop: "bags" },
  hana: { skin: "#f1d3b5", hair: "#d9d9de", hairStyle: "bun", top: "#8c3b4a", topStyle: "kimono", obi: "#e8b84a", bottom: "#8c3b4a", shoes: "#f4efe4", glasses: true, mood: "happy", prop: "notebook" },
  kenji: { skin: "#efd0ad", hair: "#9a9aa2", hairStyle: "short", top: "#7fb7d9", topStyle: "shirt", bottom: "#4a4a55", shoes: "#2a2a2a", glasses: true, mood: "happy", prop: "notebook" },
};

type G = { hx: number; hy: number; hr: number; sh: number; shW: number; waist: number; waistW: number; foot: number; legW: number; footL: number; armW: number; handY: number; dy: number };
const GEO: Record<"normal" | "chibi" | "memphis", G> = {
  normal: { hx: 100, hy: 66, hr: 36, sh: 120, shW: 46, waist: 262, waistW: 36, foot: 466, legW: 15, footL: 34, armW: 22, handY: 238, dy: 0 },
  chibi: { hx: 100, hy: 92, hr: 72, sh: 176, shW: 40, waist: 262, waistW: 38, foot: 328, legW: 17, footL: 30, armW: 22, handY: 240, dy: 140 },
  memphis: { hx: 100, hy: 46, hr: 22, sh: 84, shW: 50, waist: 250, waistW: 46, foot: 462, legW: 22, footL: 54, armW: 26, handY: 236, dy: 0 },
};

export const Figure: React.FC<{ who: Who; look: Look; width?: number; id: string }> = ({ who, look, width = 240, id }) => {
  const g = GEO[look === "chibi" ? "chibi" : look === "memphis" ? "memphis" : "normal"];
  const outline = look === "comic" ? 5 : look === "doodle" ? 3.5 : 0;
  const doodle = look === "doodle";
  const paper = look === "paper";
  const F = (c: string, accent = false) => ({
    fill: doodle ? (accent ? c + "55" : "#ffffff") : c,
    stroke: outline ? INK : "none",
    strokeWidth: outline,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const,
  });
  const part = paper ? `url(#paper-${id})` : undefined;
  const { hx, hy, hr, sh, shW, waist, waistW, foot, legW, footL, armW, handY } = g;
  const kimono = who.topStyle === "kimono";
  const kurti = who.topStyle === "kurti";
  const hem = kimono ? waist + 110 : kurti ? waist + 60 : waist;
  const legTop = kimono ? hem - 10 : waist - 6;
  const worried = who.mood === "worried";
  const eyeR = look === "chibi" ? hr * 0.2 : hr * 0.15;
  const ex = hr * 0.36;
  const eyeY = hy + hr * 0.08;

  /* arms: holding the prop in front, or hanging with bags */
  const holding = who.prop !== "bags";
  const hL = holding ? [hx - 44, handY - 20] : [hx - shW - 10, handY + 10];
  const hR = holding ? [hx + 44, handY - 20] : [hx + shW + 10, handY + 10];
  const armPath = (s: number, h: number[]) => `M${hx + s * (shW - 8)} ${sh + 12} Q${hx + s * (shW + 14)} ${(sh + h[1]) / 2 + 20} ${h[0]} ${h[1]}`;

  const Arm: React.FC<{ s: number; h: number[] }> = ({ s, h }) => (
    <g filter={part}>
      {outline > 0 && <path d={armPath(s, h)} fill="none" stroke={INK} strokeWidth={armW + outline * 2} strokeLinecap="round" />}
      <path d={armPath(s, h)} fill="none" stroke={doodle ? "#fff" : look === "memphis" ? who.skin : who.top} strokeWidth={armW} strokeLinecap="round" />
      <circle cx={h[0]} cy={h[1]} r={armW * 0.55} {...F(who.skin)} />
    </g>
  );

  const hairEl = (() => {
    const c = F(who.hair, true);
    if (who.hairStyle === "short")
      return <path d={`M${hx - hr} ${hy} Q${hx - hr * 1.05} ${hy - hr * 1.3} ${hx} ${hy - hr * 1.15} Q${hx + hr * 1.05} ${hy - hr * 1.3} ${hx + hr} ${hy} Q${hx + hr * 0.7} ${hy - hr * 0.55} ${hx + hr * 0.2} ${hy - hr * 0.62} Q${hx - hr * 0.5} ${hy - hr * 0.5} ${hx - hr} ${hy} Z`} {...c} />;
    if (who.hairStyle === "curly")
      return (
        <g {...c}>
          {[-0.9, -0.5, -0.05, 0.4, 0.85].map((k, i) => (
            <circle key={i} cx={hx + k * hr} cy={hy - hr * (0.75 + (i % 2) * 0.18)} r={hr * 0.42} />
          ))}
        </g>
      );
    if (who.hairStyle === "ponytail")
      return (
        <g {...c}>
          <ellipse cx={hx + hr * 1.05} cy={hy + hr * 0.2} rx={hr * 0.32} ry={hr * 0.75} />
          <path d={`M${hx - hr * 1.02} ${hy + hr * 0.1} Q${hx - hr * 1.05} ${hy - hr * 1.3} ${hx} ${hy - hr * 1.12} Q${hx + hr * 1.05} ${hy - hr * 1.3} ${hx + hr * 1.02} ${hy + hr * 0.1} Q${hx + hr * 0.6} ${hy - hr * 0.6} ${hx} ${hy - hr * 0.5} Q${hx - hr * 0.6} ${hy - hr * 0.6} ${hx - hr * 1.02} ${hy + hr * 0.1} Z`} />
        </g>
      );
    if (who.hairStyle === "bun")
      return (
        <g {...c}>
          <circle cx={hx} cy={hy - hr * 1.15} r={hr * 0.42} />
          <path d={`M${hx - hr * 1.02} ${hy + hr * 0.05} Q${hx - hr} ${hy - hr * 1.15} ${hx} ${hy - hr * 1.05} Q${hx + hr} ${hy - hr * 1.15} ${hx + hr * 1.02} ${hy + hr * 0.05} Q${hx + hr * 0.7} ${hy - hr * 0.55} ${hx} ${hy - hr * 0.6} Q${hx - hr * 0.7} ${hy - hr * 0.55} ${hx - hr * 1.02} ${hy + hr * 0.05} Z`} />
        </g>
      );
    return (
      <g {...c}>
        <path d={`M${hx - hr * 1.02} ${hy + hr * 0.2} Q${hx - hr * 1.08} ${hy - hr * 0.6} ${hx - hr * 0.55} ${hy - hr * 0.85} Q${hx - hr * 0.7} ${hy - hr * 0.2} ${hx - hr * 0.72} ${hy + hr * 0.2} Z`} />
        <path d={`M${hx + hr * 1.02} ${hy + hr * 0.2} Q${hx + hr * 1.08} ${hy - hr * 0.6} ${hx + hr * 0.55} ${hy - hr * 0.85} Q${hx + hr * 0.7} ${hy - hr * 0.2} ${hx + hr * 0.72} ${hy + hr * 0.2} Z`} />
      </g>
    );
  })();

  const face = (() => {
    if (look === "memphis" || look === "paper")
      return (
        <g>
          <circle cx={hx - ex} cy={eyeY} r={hr * 0.1} fill={INK} />
          <circle cx={hx + ex} cy={eyeY} r={hr * 0.1} fill={INK} />
          <path d={worried ? `M${hx - hr * 0.25} ${hy + hr * 0.58} Q${hx} ${hy + hr * 0.42} ${hx + hr * 0.25} ${hy + hr * 0.58}` : `M${hx - hr * 0.28} ${hy + hr * 0.45} Q${hx} ${hy + hr * 0.7} ${hx + hr * 0.28} ${hy + hr * 0.45}`} fill="none" stroke={INK} strokeWidth={hr * 0.09} strokeLinecap="round" />
        </g>
      );
    const chibi = look === "chibi";
    return (
      <g>
        {[-1, 1].map((s) =>
          chibi ? (
            <g key={s}>
              {who.mood === "happy" && who.glasses ? (
                <path d={`M${hx + s * ex - eyeR} ${eyeY} Q${hx + s * ex} ${eyeY - eyeR} ${hx + s * ex + eyeR} ${eyeY}`} fill="none" stroke="#2a1a3a" strokeWidth={5} strokeLinecap="round" />
              ) : (
                <>
                  <ellipse cx={hx + s * ex} cy={eyeY} rx={eyeR} ry={eyeR * 1.35} fill="#2a1a3a" />
                  <ellipse cx={hx + s * ex} cy={eyeY + eyeR * 0.35} rx={eyeR * 0.7} ry={eyeR * 0.8} fill="#6b4bb8" />
                  <circle cx={hx + s * ex - eyeR * 0.35} cy={eyeY - eyeR * 0.45} r={eyeR * 0.38} fill="#fff" />
                </>
              )}
              <ellipse cx={hx + s * hr * 0.62} cy={hy + hr * 0.42} rx={hr * 0.15} ry={hr * 0.08} fill="#ff8fa3" opacity={0.6} />
            </g>
          ) : (
            <g key={s}>
              <ellipse cx={hx + s * ex} cy={eyeY} rx={eyeR} ry={eyeR * 1.15} fill="#fff" stroke={outline ? INK : "none"} strokeWidth={outline * 0.6} />
              <circle cx={hx + s * ex + (worried ? 0 : 1)} cy={eyeY + 1} r={eyeR * 0.55} fill={INK} />
              <path d={`M${hx + s * ex - s * hr * 0.2} ${eyeY - hr * (worried ? 0.32 : 0.36)} L${hx + s * ex + s * hr * 0.18} ${eyeY - hr * (worried ? 0.4 : 0.34)}`} stroke={INK} strokeWidth={hr * 0.08} strokeLinecap="round" />
            </g>
          ),
        )}
        {who.glasses && !chibi && (
          <g fill="none" stroke={INK} strokeWidth={hr * 0.06}>
            <circle cx={hx - ex} cy={eyeY} r={hr * 0.27} />
            <circle cx={hx + ex} cy={eyeY} r={hr * 0.27} />
            <path d={`M${hx - ex + hr * 0.27} ${eyeY} L${hx + ex - hr * 0.27} ${eyeY}`} />
          </g>
        )}
        {who.glasses && chibi && (
          <g fill="none" stroke="#5a3a1a" strokeWidth={4}>
            <circle cx={hx - ex} cy={eyeY} r={eyeR * 1.6} />
            <circle cx={hx + ex} cy={eyeY} r={eyeR * 1.6} />
          </g>
        )}
        {who.mustache && <path d={`M${hx - hr * 0.3} ${hy + hr * 0.42} Q${hx} ${hy + hr * 0.3} ${hx + hr * 0.3} ${hy + hr * 0.42} Q${hx} ${hy + hr * 0.52} ${hx - hr * 0.3} ${hy + hr * 0.42} Z`} fill={who.hair} stroke={outline ? INK : "none"} strokeWidth={outline * 0.5} />}
        <path
          d={worried ? `M${hx - hr * 0.22} ${hy + hr * 0.66} Q${hx - hr * 0.08} ${hy + hr * 0.56} ${hx} ${hy + hr * 0.64} Q${hx + hr * 0.1} ${hy + hr * 0.72} ${hx + hr * 0.22} ${hy + hr * 0.62}` : `M${hx - hr * 0.26} ${hy + hr * 0.58} Q${hx} ${hy + hr * 0.82} ${hx + hr * 0.26} ${hy + hr * 0.58}`}
          fill="none"
          stroke="#5a1f1f"
          strokeWidth={hr * 0.08}
          strokeLinecap="round"
        />
        {worried && !chibi && <path d={`M${hx + hr * 0.85} ${hy - hr * 0.5} q${hr * 0.12} ${hr * 0.22} 0 ${hr * 0.3} q-${hr * 0.12} -${hr * 0.08} 0 -${hr * 0.3} Z`} fill="#9be7ff" />}
      </g>
    );
  })();

  const prop = (() => {
    const cx = hx;
    const cy = handY - 24;
    if (who.prop === "wallet")
      return (
        <g filter={part}>
          <path d={`M${cx - 30} ${cy - 18} L${cx + 30} ${cy - 18} L${cx + 34} ${cy + 22} L${cx - 34} ${cy + 22} Z`} {...F("#7a4a2a", true)} />
          <path d={`M${cx - 30} ${cy - 18} Q${cx} ${cy + 4} ${cx + 30} ${cy - 18}`} {...F("#5c3418", true)} />
        </g>
      );
    if (who.prop === "notebook")
      return (
        <g filter={part}>
          <rect x={cx - 46} y={cy - 26} width={92} height={54} rx={4} {...F("#f6e7c8", true)} />
          <text x={cx} y={cy + 6} textAnchor="middle" fontFamily="Anton" fontSize={17} fill="#b3261e">KAKEIBO</text>
        </g>
      );
    if (who.prop === "phone") return <rect x={cx - 14} y={cy - 26} width={28} height={50} rx={6} {...F("#2b2b3a")} />;
    return (
      <g filter={part}>
        {[hL, hR].map((h, i) => (
          <g key={i}>
            <path d={`M${h[0] - 10} ${h[1]} Q${h[0]} ${h[1] - 16} ${h[0] + 10} ${h[1]}`} fill="none" stroke={INK} strokeWidth={3} />
            <rect x={h[0] - 22} y={h[1]} width={44} height={50} rx={4} {...F(i ? "#2fd4ff" : "#ffd24a", true)} />
            <text x={h[0]} y={h[1] + 31} textAnchor="middle" fontFamily="Anton" fontSize={14} fill={INK}>{i ? "SALE" : "₹₹"}</text>
          </g>
        ))}
      </g>
    );
  })();

  const torsoPath = kimono || kurti
    ? `M${hx - shW} ${sh + 8} Q${hx - shW} ${sh - 6} ${hx - shW + 16} ${sh - 8} L${hx + shW - 16} ${sh - 8} Q${hx + shW} ${sh - 6} ${hx + shW} ${sh + 8} L${hx + waistW + (kimono ? 16 : 22)} ${hem} L${hx - waistW - (kimono ? 16 : 22)} ${hem} Z`
    : `M${hx - shW} ${sh + 10} Q${hx - shW} ${sh - 6} ${hx - shW + 18} ${sh - 8} L${hx + shW - 18} ${sh - 8} Q${hx + shW} ${sh - 6} ${hx + shW} ${sh + 10} L${hx + waistW} ${waist} L${hx - waistW} ${waist} Z`;

  return (
    <svg viewBox="0 0 200 500" width={width} height={width * 2.5} style={{ overflow: "visible" }}>
      <defs>
        <filter id={`paper-${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="4" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.22 0" result="na" />
          <feComposite in="na" in2="SourceGraphic" operator="in" result="nt" />
          <feMerge result="m">
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="nt" />
          </feMerge>
          <feDropShadow in="m" dx="2.5" dy="3.5" stdDeviation="1.2" floodOpacity="0.4" />
        </filter>
        <filter id={`wob-${id}`}>
          <feTurbulence type="turbulence" baseFrequency="0.035" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="3.5" />
        </filter>
      </defs>
      <ellipse cx={hx} cy={490} rx={70} ry={8} fill="#00000033" />
      <g transform={`translate(0 ${g.dy})`} filter={doodle ? `url(#wob-${id})` : undefined}>
        {/* legs */}
        <g filter={part}>
          {[-1, 1].map((s) => (
            <rect key={s} x={hx + s * (legW + 2) - legW} y={legTop} width={legW * 2} height={foot - legTop} rx={look === "memphis" ? legW : 6} {...F(kimono ? "#f4efe4" : who.bottom)} />
          ))}
          {[-1, 1].map((s) => (
            <ellipse key={s} cx={hx + s * (legW + 6)} cy={foot + 4} rx={footL / 2} ry={look === "memphis" ? 11 : 9} {...F(who.shoes)} />
          ))}
        </g>
        {!holding && <Arm s={-1} h={hL} />}
        {!holding && <Arm s={1} h={hR} />}
        {/* torso */}
        <g filter={part}>
          <path d={torsoPath} {...F(who.top, true)} />
          {look === "comic" && <path d={`M${hx + shW * 0.35} ${sh - 6} L${hx + shW - 12} ${sh - 6} Q${hx + shW} ${sh} ${hx + shW} ${sh + 12} L${hx + waistW} ${hem} L${hx + waistW * 0.4} ${hem} Z`} fill={shade(who.top, 0.78)} />}
          {kimono && (
            <>
              <path d={`M${hx - 20} ${sh - 8} L${hx + 8} ${sh + 70} M${hx + 20} ${sh - 8} L${hx - 4} ${sh + 40}`} stroke="#f4efe4" strokeWidth={7} fill="none" />
              <rect x={hx - waistW - 8} y={waist - 70} width={waistW * 2 + 16} height={30} {...F(who.obi!, true)} />
            </>
          )}
          {who.topStyle === "shirt" && <path d={`M${hx - 14} ${sh - 8} L${hx} ${sh + 12} L${hx + 14} ${sh - 8}`} fill="#f2f2f2" stroke={outline ? INK : "#00000022"} strokeWidth={outline || 2} />}
          {who.topStyle === "cardigan" && (
            <>
              <path d={`M${hx} ${sh} L${hx} ${waist}`} stroke={outline ? INK : "#00000033"} strokeWidth={outline || 3} />
              {[0.35, 0.6, 0.85].map((k) => <circle key={k} cx={hx + 8} cy={sh + (waist - sh) * k} r={4} fill="#d9c39a" />)}
              <path d={`M${hx - 12} ${sh - 8} L${hx} ${sh + 10} L${hx + 12} ${sh - 8}`} fill="#f4f1e8" />
            </>
          )}
          {kurti && <path d={`M${hx - 12} ${sh - 8} Q${hx} ${sh + 16} ${hx + 12} ${sh - 8}`} fill="none" stroke="#ffd24a" strokeWidth={4} />}
        </g>
        {/* neck + head */}
        <g filter={part}>
          <rect x={hx - hr * 0.3} y={hy + hr * 0.7} width={hr * 0.6} height={sh - hy - hr * 0.6} {...F(shade(who.skin, 0.92))} />
          {look !== "chibi" && [-1, 1].map((s) => <ellipse key={s} cx={hx + s * hr} cy={hy + hr * 0.1} rx={hr * 0.16} ry={hr * 0.26} {...F(who.skin)} />)}
          <ellipse cx={hx} cy={hy} rx={hr} ry={look === "chibi" ? hr * 0.95 : hr * 1.08} {...F(who.skin)} />
          {hairEl}
          {face}
        </g>
        {holding && prop}
        {holding && <Arm s={-1} h={hL} />}
        {holding && <Arm s={1} h={hR} />}
        {!holding && prop}
      </g>
    </svg>
  );
};

const STYLES: { code: string; look: Look; name: string; desc: string; bg: string; pair: [string, string]; names: [string, string] }[] = [
  { code: "1", look: "flat", name: "Flat Minimal", desc: "Your current style, now full body. Clean & smooth.", bg: "linear-gradient(180deg,#14305a,#0c1a33)", pair: ["aman", "tanaka"], names: ["Aman", "Tanaka-san"] },
  { code: "2", look: "comic", name: "Bold Comic", desc: "Thick outlines + shading. Closest to the reference video.", bg: "linear-gradient(180deg,#5a3a14,#2a1a08)", pair: ["rohan", "tanaka"], names: ["Rohan", "Tanaka-san"] },
  { code: "3", look: "chibi", name: "Chibi Anime", desc: "Big head, tiny body. Cute, Japanese vibe, Reels-friendly.", bg: "linear-gradient(180deg,#4a1d4f,#22102a)", pair: ["priya", "hana"], names: ["Priya", "Hana Dadi"] },
  { code: "4", look: "doodle", name: "Whiteboard Doodle", desc: "Hand-drawn marker lines on white. Teacher / explainer feel.", bg: "linear-gradient(180deg,#fbfbf7,#ecebe4)", pair: ["rohan", "tanaka"], names: ["Rohan", "Tanaka-san"] },
  { code: "5", look: "paper", name: "Paper Cut-out", desc: "Textured paper pieces with soft shadows. Crafty & premium.", bg: "linear-gradient(180deg,#e9dcc6,#d6c4a6)", pair: ["priya", "kenji"], names: ["Priya", "Kenji-san"] },
  { code: "6", look: "memphis", name: "Modern Big-Limb", desc: "Tiny head, long limbs, big feet. Trendy startup-ad look.", bg: "linear-gradient(180deg,#ffcf5a,#ff9f6b)", pair: ["rohan", "hana"], names: ["Rohan", "Hana Dadi"] },
];

const Panel: React.FC<{ s: (typeof STYLES)[number] }> = ({ s }) => {
  const light = s.look === "doodle" || s.look === "paper" || s.look === "memphis";
  return (
    <div style={{ width: 590, height: 900, borderRadius: 32, background: s.bg, padding: "22px 20px", display: "flex", flexDirection: "column", alignItems: "center", boxShadow: "0 30px 60px #0008", overflow: "hidden" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 64, height: 64, borderRadius: 32, background: light ? "#0b1020" : "#ffd24a", color: light ? "#ffd24a" : "#0b1020", fontFamily: "Anton", fontSize: 42, display: "flex", alignItems: "center", justifyContent: "center" }}>{s.code}</div>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 42, color: light ? "#0b1020" : "#fff" }}>{s.name}</div>
      </div>
      <div style={{ fontFamily: "Inter", fontWeight: 600, fontSize: 24, color: light ? "#0b1020bb" : "#ffffffbb", marginTop: 10, textAlign: "center" }}>{s.desc}</div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", flex: 1, gap: 10 }}>
        <Figure who={People[s.pair[0]]} look={s.look} width={250} id={`${s.code}a`} />
        <Figure who={People[s.pair[1]]} look={s.look} width={250} id={`${s.code}b`} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-around", width: "100%", fontFamily: "Inter", fontWeight: 800, fontSize: 28, color: light ? "#0b1020" : "#fff" }}>
        <span>{s.names[0]}</span>
        <span>{s.names[1]}</span>
      </div>
    </div>
  );
};

export const FullBodySheet: React.FC<{ page: 1 | 2 }> = ({ page }) => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 0%, #1d2547, #070b17 70%)", alignItems: "center" }}>
    <div style={{ fontFamily: "Anton", fontSize: 64, color: "#fff", marginTop: 26, letterSpacing: 2 }}>
      FULL-BODY STYLES <span style={{ color: "#ffd24a" }}>{page === 1 ? "1–3" : "4–6"}</span>
    </div>
    <div style={{ display: "flex", gap: 30, marginTop: 20 }}>
      {STYLES.slice((page - 1) * 3, page * 3).map((s) => (
        <Panel key={s.code} s={s} />
      ))}
    </div>
  </AbsoluteFill>
);
