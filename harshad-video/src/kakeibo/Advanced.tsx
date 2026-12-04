/* Advanced shaded vector character rig: expressions, blink, lip-sync, posable arms. */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

export type Expr = "happy" | "worried" | "shock" | "think" | "neutral";
export type WhoId = "rohan" | "tanaka" | "priya";
export type Pose = { lU: number; lF: number; rU: number; rF: number };

const LINE = "#2a1a12";
const dk = (hex: string, k = 0.72) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)));
  return `rgb(${c((n >> 16) & 255)},${c((n >> 8) & 255)},${c(n & 255)})`;
};

type Spec = {
  skin: string;
  hair: string;
  iris: string;
  lips: string;
  eye: { rx: number; ry: number };
  lash: boolean;
};
const SPEC: Record<WhoId, Spec> = {
  rohan: { skin: "#d39468", hair: "#1e1410", iris: "#6b4226", lips: "#9c4a44", eye: { rx: 14, ry: 16 }, lash: false },
  tanaka: { skin: "#efcba4", hair: "#e4e4e8", iris: "#3d2a1c", lips: "#b06058", eye: { rx: 11, ry: 12 }, lash: false },
  priya: { skin: "#d9a07a", hair: "#1c1212", iris: "#5a3418", lips: "#b23f4c", eye: { rx: 15, ry: 17 }, lash: true },
};

/* draw a path with base colour, soft volume shading and a tinted outline */
const Part: React.FC<{ d: string; c: string; id: string; line?: boolean; op?: number }> = ({ d, c, id, line = true, op = 1 }) => (
  <g opacity={op}>
    <path d={d} fill={c} />
    <path d={d} fill={`url(#${id}-sh)`} />
    {line && <path d={d} fill="none" stroke={dk(c, 0.55)} strokeWidth={2.6} strokeLinejoin="round" />}
  </g>
);

const FACE = "M134 140 Q134 62 200 60 Q266 62 266 140 Q266 196 238 224 Q218 244 200 244 Q182 244 162 224 Q134 196 134 140 Z";

const Eye: React.FC<{ cx: number; cy: number; s: number; open: number; lx: number; ly: number; sp: Spec; id: string; small?: boolean }> = ({ cx, cy, s, open, lx, ly, sp, id, small }) => {
  const rx = sp.eye.rx;
  const ry = sp.eye.ry * open;
  if (open < 0.2)
    return <path d={`M${cx - rx} ${cy} Q${cx} ${cy + 6} ${cx + rx} ${cy}`} stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" />;
  const clip = `${id}-eye${s}`;
  const ir = rx * (small ? 0.5 : 0.74);
  return (
    <g>
      <clipPath id={clip}>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} />
      </clipPath>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#fbf7f2" />
      <g clipPath={`url(#${clip})`}>
        <circle cx={cx + lx} cy={cy + ly + 1} r={ir} fill={`url(#${id}-iris)`} />
        <circle cx={cx + lx} cy={cy + ly + 1} r={ir * 0.46} fill="#120a06" />
        <circle cx={cx + lx - ir * 0.35} cy={cy + ly - ir * 0.4} r={ir * 0.32} fill="#fff" />
        <circle cx={cx + lx + ir * 0.38} cy={cy + ly + ir * 0.35} r={ir * 0.14} fill="#fff" opacity={0.85} />
        <ellipse cx={cx} cy={cy - ry} rx={rx * 1.1} ry={ry * 0.55} fill="#000" opacity={0.13} />
      </g>
      <path d={`M${cx - rx - 2} ${cy + 1} Q${cx} ${cy - ry * 2} ${cx + rx + 2} ${cy}`} stroke={LINE} strokeWidth={sp.lash ? 5.5 : 4.2} fill="none" strokeLinecap="round" />
      {sp.lash && <path d={`M${cx + s * (rx + 1)} ${cy - ry * 0.25} l${s * 8} -7`} stroke={LINE} strokeWidth={3.5} strokeLinecap="round" />}
      <path d={`M${cx - rx * 0.7} ${cy + ry * 0.92} Q${cx} ${cy + ry * 1.18} ${cx + rx * 0.7} ${cy + ry * 0.92}`} stroke={LINE} strokeWidth={1.6} fill="none" opacity={0.35} />
    </g>
  );
};

const EXPR: Record<Expr, { bi: number; bo: number; bi2?: number; bo2?: number; open: number; look: [number, number]; small?: boolean }> = {
  neutral: { bi: 0, bo: 0, open: 1, look: [0, 0] },
  happy: { bi: -3, bo: -5, open: 0.78, look: [0, 1] },
  worried: { bi: -10, bo: 5, open: 1, look: [0, 2] },
  shock: { bi: -15, bo: -13, open: 1.25, look: [0, 0], small: true },
  think: { bi: -12, bo: -14, bi2: 2, bo2: 3, open: 0.92, look: [5, -5] },
};

const Mouth: React.FC<{ e: Expr; talk: number; sp: Spec; id: string }> = ({ e, talk, sp, id }) => {
  const open = (d: string) => (
    <g>
      <clipPath id={`${id}-m`}>
        <path d={d} />
      </clipPath>
      <path d={d} fill="#5e1a22" />
      <g clipPath={`url(#${id}-m)`}>
        <rect x={170} y={196} width={60} height={13} fill="#fff" />
        <ellipse cx={200} cy={236} rx={16} ry={12} fill="#e06a78" />
      </g>
      <path d={d} fill="none" stroke={sp.lips} strokeWidth={3} strokeLinejoin="round" />
    </g>
  );
  if (e === "shock") return open("M190 214 Q190 196 200 196 Q210 196 210 214 Q210 234 200 234 Q190 234 190 214 Z");
  if (talk > 0.06) {
    const up = e === "happy" ? -3 : e === "worried" ? 4 : 0;
    return open(`M180 ${206 + up} Q200 201 220 ${206 + up} Q200 ${210 + talk * 24} 180 ${206 + up} Z`);
  }
  if (e === "happy") return open("M178 204 Q200 206 222 204 Q200 232 178 204 Z");
  const d = e === "worried" ? "M183 215 Q200 203 217 215" : e === "think" ? "M188 213 Q204 210 216 203" : "M185 209 Q200 215 215 209";
  return <path d={d} stroke={sp.lips} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
};

const Hand: React.FC<{ skin: string; side: number; id: string }> = ({ skin, side, id }) => (
  <g transform={`scale(${side} 1)`}>
    <Part id={id} c={skin} d="M-14 -2 Q-18 20 -16 40 Q-14 58 -3 60 L8 60 Q17 57 18 42 L18 6 Q16 -3 10 -4 Z" />
    <Part id={id} c={skin} d="M-14 8 Q-29 16 -28 30 Q-24 38 -15 30 Z" />
    {[-7, 1, 9].map((x) => (
      <path key={x} d={`M${x} 42 L${x + 0.5} 57`} stroke={dk(skin, 0.6)} strokeWidth={1.8} strokeLinecap="round" />
    ))}
  </g>
);

type ArmLook = { up: string; fore: "rolled" | "full" | "threequarter"; cuff: string };

const Arm: React.FC<{ x: number; side: number; U: number; F: number; look: ArmLook; skin: string; id: string; children?: React.ReactNode; watch?: boolean }> = ({ x, side, U, F, look, skin, id, children, watch }) => (
  <g transform={`translate(${x} 304) rotate(${U})`}>
    <Part id={id} c={look.up} d="M-24 -10 Q-29 80 -20 152 L20 152 Q27 80 23 -10 Q0 -22 -24 -10 Z" />
    <path d={`M${side * -10} 60 Q${side * -2} 90 ${side * -8} 120`} stroke={dk(look.up, 0.6)} strokeWidth={2} fill="none" opacity={0.6} />
    <g transform={`translate(0 148) rotate(${F})`}>
      {look.fore === "full" ? (
        <>
          <Part id={id} c={look.up} d="M-20 -6 Q-19 70 -15 126 L15 126 Q19 70 20 -6 Z" />
          <Part id={id} c={look.cuff} d="M-16 108 L16 108 L15 128 L-15 128 Z" />
        </>
      ) : (
        <>
          <Part id={id} c={skin} d="M-17 0 Q-16 70 -13 128 L13 128 Q16 70 17 0 Z" />
          <Part id={id} c={look.fore === "rolled" ? dk(look.up, 0.9) : look.cuff} d={look.fore === "rolled" ? "M-22 -6 L22 -6 L20 26 L-20 26 Z" : "M-21 -6 L21 -6 L19 40 L-19 40 Z"} />
          {look.fore === "threequarter" && <path d="M-19 34 L19 34" stroke="#e3b341" strokeWidth={6} />}
          {look.fore === "threequarter" && (
            <g stroke="#e3b341" strokeWidth={3.5} fill="none">
              <path d="M-14 108 Q0 113 14 108" />
              <path d="M-14 115 Q0 120 14 115" />
            </g>
          )}
        </>
      )}
      {watch && <rect x={-15} y={102} width={30} height={14} rx={3} fill="#222" stroke="#c9c9c9" strokeWidth={2} />}
      <g transform="translate(0 124)">
        <Hand skin={skin} side={side} id={id} />
        {children}
      </g>
    </g>
  </g>
);

export const Character: React.FC<{
  who: WhoId;
  expr?: Expr;
  talk?: number;
  blink?: number; // 0..1 eye openness multiplier
  pose: Pose;
  tilt?: number;
  breath?: number;
  width?: number;
  id: string;
  viewBox?: string;
  armAngle?: number;
  noProps?: boolean;
}> = ({ noProps, who, expr = "neutral", talk = 0, blink = 1, pose, tilt = 0, breath = 0, width = 300, id, viewBox = "0 0 400 1000" }) => {
  const sp = SPEC[who];
  const ex = EXPR[expr];
  const [vx, vy, vw, vh] = viewBox.split(" ").map(Number);
  const open = ex.open * blink;
  const skin = sp.skin;

  const armLook: ArmLook =
    who === "rohan" ? { up: "#556b3f", fore: "rolled", cuff: "#556b3f" } : who === "tanaka" ? { up: "#9b7653", fore: "full", cuff: "#7d5d40" } : { up: "#1f8a8a", fore: "threequarter", cuff: "#1f8a8a" };

  const brow = (s: number, cx: number) => {
    const bi = s === 1 && ex.bi2 !== undefined ? ex.bi2 : ex.bi;
    const bo = s === 1 && ex.bo2 !== undefined ? ex.bo2 : ex.bo;
    const by = who === "tanaka" ? 118 : 122;
    const inner = [cx - s * 16, by + bi];
    const outer = [cx + s * 18, by + 4 + bo];
    return (
      <path
        d={`M${outer[0]} ${outer[1]} Q${cx} ${Math.min(inner[1], outer[1]) - 7} ${inner[0]} ${inner[1]}`}
        stroke={who === "tanaka" ? "#cfcfd6" : sp.hair}
        strokeWidth={who === "tanaka" ? 8 : who === "priya" ? 5 : 7}
        fill="none"
        strokeLinecap="round"
      />
    );
  };

  /* ---------- props held in hands ---------- */
  const phone = (
    <g>
      <rect x={-15} y={16} width={30} height={56} rx={6} fill="#1b1b24" stroke="#000" strokeWidth={2} />
      <rect x={-12} y={20} width={24} height={46} rx={3} fill="url(#scr)" />
      <path d="M-14 26 Q-27 34 -25 46 Q-20 50 -13 42 Z" fill={skin} stroke={dk(skin, 0.6)} strokeWidth={2} />
    </g>
  );
  const notebook = (
    <g transform="rotate(-170)">
      <g transform="translate(0 -12)">
        <rect x={-56} y={-150} width={112} height={142} rx={6} fill="#b3261e" stroke="#6e130f" strokeWidth={3} />
        <rect x={-56} y={-150} width={14} height={142} rx={4} fill="#8a1a14" />
        <rect x={-36} y={-128} width={80} height={44} rx={4} fill="#f6ecd6" />
        <text x={4} y={-99} textAnchor="middle" fontFamily="Anton" fontSize={22} fill="#b3261e" letterSpacing={1}>KAKEIBO</text>
        <text x={4} y={-58} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={13} fill="#f6ecd6">BUDGET BOOK</text>
        <path d="M-56 -148 L56 -148" stroke="#ffffff55" strokeWidth={3} />
      </g>
      <path d="M-14 -10 Q-26 -20 -22 -34 Q-14 -36 -8 -24 Z" fill={skin} stroke={dk(skin, 0.6)} strokeWidth={2} />
    </g>
  );
  const bags = (
    <g>
      <g transform="translate(-34 18)">
        <path d="M-14 50 Q-14 30 0 30 Q14 30 14 50" fill="none" stroke="#1d4f7a" strokeWidth={4} />
        <Part id={id} c="#3fb6e8" d="M-28 48 L28 48 L32 124 L-32 124 Z" />
        <text x={0} y={96} textAnchor="middle" fontFamily="Anton" fontSize={22} fill="#fff">₹₹</text>
      </g>
      <path d="M-20 58 Q-20 30 0 30 Q20 30 20 58" fill="none" stroke="#7a4a20" strokeWidth={4} />
      <Part id={id} c="#ffcc3d" d="M-36 56 L36 56 L42 150 L-42 150 Z" />
      <text x={0} y={112} textAnchor="middle" fontFamily="Anton" fontSize={26} fill="#2a1a12">SALE</text>
    </g>
  );

  /* ---------- per-character body ---------- */
  const legs = (() => {
    if (who === "priya")
      return (
        <g>
          <Part id={id} c="#efe3cc" d="M152 740 L198 740 L194 930 L164 930 Z" />
          <Part id={id} c="#efe3cc" d="M202 740 L248 740 L236 930 L206 930 Z" />
          <Part id={id} c="#c8962e" d="M150 924 L198 924 Q204 944 200 956 L146 958 Q138 946 150 924 Z" />
          <Part id={id} c="#c8962e" d="M250 924 L202 924 Q196 944 200 956 L254 958 Q262 946 250 924 Z" />
          <path d="M160 938 L188 936 M212 936 L240 938" stroke="#8a2a2a" strokeWidth={3} />
        </g>
      );
    const pant = who === "rohan" ? "#3a5a80" : "#6f7280";
    const shoe = who === "rohan" ? "#f4f4f4" : "#5a3a22";
    return (
      <g>
        <Part id={id} c={pant} d="M140 556 L204 562 L198 938 L156 938 Q146 760 140 556 Z" />
        <Part id={id} c={pant} d="M196 562 L260 556 Q254 760 244 938 L202 938 Z" />
        <path d="M200 568 L200 640" stroke={dk(pant, 0.55)} strokeWidth={2.5} />
        {who === "tanaka" ? (
          <path d="M176 600 L177 930 M222 600 L221 930" stroke={dk(pant, 0.8)} strokeWidth={2} />
        ) : (
          <g stroke={dk(pant, 0.6)} strokeWidth={2} fill="none" opacity={0.7}>
            <path d="M160 760 Q176 768 190 760 M212 760 Q226 768 240 760 M162 900 Q178 908 196 900 M206 900 Q222 908 240 900" />
          </g>
        )}
        <Part id={id} c={shoe} d="M150 926 L202 926 Q208 942 206 958 L144 962 Q136 950 140 940 Q144 930 150 926 Z" />
        <Part id={id} c={shoe} d="M250 926 L198 926 Q192 942 194 958 L256 962 Q264 950 260 940 Q256 930 250 926 Z" />
        {who === "rohan" ? (
          <g>
            <path d="M140 954 L206 952 L206 964 L140 966 Z M260 954 L194 952 L194 964 L260 966 Z" fill="#cfcfd4" />
            <path d="M158 942 L190 934 M242 942 L210 934" stroke="#e23b3b" strokeWidth={4} strokeLinecap="round" />
          </g>
        ) : (
          <path d="M156 936 Q170 932 182 936 M244 936 Q230 932 218 936" stroke="#ffffff66" strokeWidth={3} fill="none" />
        )}
      </g>
    );
  })();

  const torso = (() => {
    if (who === "rohan")
      return (
        <g>
          <Part id={id} c="#f2a541" d="M136 292 Q200 280 264 292 L256 568 Q200 580 144 568 Z" />
          <path d="M184 287 Q200 306 216 287" stroke={dk("#f2a541", 0.6)} strokeWidth={3} fill="none" />
          <path d="M176 430 Q200 440 224 430 M170 500 Q200 512 230 500" stroke={dk("#f2a541", 0.75)} strokeWidth={2} fill="none" opacity={0.7} />
          <Part id={id} c="#556b3f" d="M120 300 Q124 290 150 284 L182 288 Q176 330 176 400 L174 590 L142 592 Q128 450 120 300 Z" />
          <Part id={id} c="#556b3f" d="M280 300 Q276 290 250 284 L218 288 Q224 330 224 400 L226 590 L258 592 Q272 450 280 300 Z" />
          <Part id={id} c="#45592f" d="M150 284 L182 288 L172 334 L156 312 Z" />
          <Part id={id} c="#45592f" d="M250 284 L218 288 L228 334 L244 312 Z" />
          <Part id={id} c="#4a5e35" d="M134 362 L168 362 L168 400 L134 400 Z" />
          <path d="M134 372 L168 372" stroke="#33441f" strokeWidth={2} />
          {[370, 430, 490, 550].map((y) => (
            <circle key={y} cx={232} cy={y} r={3.5} fill="#2e3a22" />
          ))}
        </g>
      );
    if (who === "tanaka")
      return (
        <g>
          <Part id={id} c="#bcd4ea" d="M150 290 Q200 282 250 290 L242 470 Q200 480 158 470 Z" />
          <Part id={id} c="#ffffff" d="M172 284 L200 304 L186 320 Z" />
          <Part id={id} c="#ffffff" d="M228 284 L200 304 L214 320 Z" />
          <Part id={id} c="#9b7653" d="M118 300 Q124 288 150 284 L164 286 L198 432 L198 602 L140 606 Q126 450 118 300 Z" />
          <Part id={id} c="#9b7653" d="M282 300 Q276 288 250 284 L236 286 L202 432 L202 602 L260 606 Q274 450 282 300 Z" />
          <Part id={id} c="#7d5d40" d="M140 584 L260 584 L260 606 L140 606 Z" />
          <Part id={id} c="#8a6747" d="M140 470 L176 470 L176 520 L140 520 Z" />
          {[450, 500, 550].map((y) => (
            <circle key={y} cx={208} cy={y} r={4.5} fill="#e7d3a8" stroke="#6e5034" strokeWidth={1.5} />
          ))}
          <g stroke="#7d5d40" strokeWidth={1.4} opacity={0.5}>
            {[330, 360, 390, 420, 450, 480, 510, 540, 570].map((y) => (
              <path key={y} d={`M128 ${y} L188 ${y + 2} M212 ${y + 2} L272 ${y}`} />
            ))}
          </g>
        </g>
      );
    return (
      <g>
        <Part id={id} c="#1f8a8a" d="M134 294 Q200 280 266 294 L258 520 Q280 650 300 772 Q200 790 100 772 Q120 650 142 520 Z" />
        <path d="M100 772 Q200 790 300 772 L297 752 Q200 770 103 752 Z" fill="#e3b341" />
        <path d="M180 286 Q200 322 220 286 Z" fill={dk(skin, 0.95)} />
        <path d="M178 286 Q200 326 222 286" stroke="#e3b341" strokeWidth={4} fill="none" />
        <g fill="#e3b341" opacity={0.85}>
          {[
            [160, 420], [240, 420], [200, 470], [150, 540], [250, 540], [200, 600], [140, 680], [260, 680], [200, 700],
          ].map(([x, y], i) => (
            <path key={i} d={`M${x} ${y - 6} L${x + 5} ${y} L${x} ${y + 6} L${x - 5} ${y} Z`} />
          ))}
        </g>
        <path d="M262 600 L270 760 M138 600 L130 760" stroke={dk("#1f8a8a", 0.6)} strokeWidth={2} />
        {/* dupatta */}
        <Part id={id} c="#c2185b" d="M126 296 Q172 300 200 362 Q232 424 272 444 L264 476 Q220 456 188 394 Q160 334 120 332 Z" />
        <path d="M150 312 Q180 330 196 372" stroke="#ffd1e0" strokeWidth={2} fill="none" opacity={0.6} />
      </g>
    );
  })();

  const backLayer =
    who === "priya" ? (
      <g>
        <Part id={id} c={sp.hair} d="M128 150 Q112 60 200 52 Q288 60 272 150 Q286 270 294 410 Q250 428 200 418 Q150 428 106 410 Q114 270 128 150 Z" />
        <Part id={id} c="#a0144c" d="M112 300 L96 560 L122 566 L140 320 Z" />
      </g>
    ) : null;

  const hairFront = (() => {
    if (who === "rohan")
      return (
        <g>
          <Part id={id} c={sp.hair} d="M128 160 Q116 84 150 56 Q178 30 222 34 Q262 38 276 74 Q284 112 272 160 Q268 122 256 104 Q244 112 226 104 Q206 96 184 104 Q160 100 146 112 Q134 128 128 160 Z" />
          <Part id={id} c={sp.hair} d="M146 78 Q154 20 214 16 Q264 16 272 54 Q252 40 230 46 Q206 34 186 50 Q164 54 146 78 Z" />
          <g stroke="#000" strokeWidth={2.4} fill="none" opacity={0.55}>
            <path d="M166 62 Q186 36 228 30" />
            <path d="M188 74 Q212 50 252 52" />
            <path d="M150 96 Q160 80 178 72" />
          </g>
          <path d="M178 36 Q204 22 238 28" stroke="#fff" strokeWidth={5} fill="none" opacity={0.28} strokeLinecap="round" />
          <path d="M140 180 Q146 222 170 236 Q200 252 230 236 Q254 222 260 180 Q250 216 226 226 Q200 236 174 226 Q150 214 140 180 Z" fill={sp.hair} opacity={0.22} />
          <ellipse cx={200} cy={198} rx={26} ry={6} fill={sp.hair} opacity={0.14} />
        </g>
      );
    if (who === "tanaka")
      return (
        <g>
          <ellipse cx={218} cy={82} rx={30} ry={12} fill="#fff" opacity={0.3} />
          <Part id={id} c={sp.hair} d="M130 172 Q120 120 140 98 Q152 92 158 104 Q146 132 150 172 Z" />
          <Part id={id} c={sp.hair} d="M270 172 Q280 120 260 98 Q248 92 242 104 Q254 132 250 172 Z" />
          <g stroke="#c9c9cf" strokeWidth={3} fill="none" strokeLinecap="round">
            <path d="M160 86 Q200 66 240 84" />
            <path d="M168 76 Q200 60 232 74" />
          </g>
          <g stroke={dk(sp.skin, 0.65)} strokeWidth={2} fill="none" opacity={0.6} strokeLinecap="round">
            <path d="M176 100 Q200 94 224 100" />
            <path d="M182 109 Q200 104 218 109" />
            <path d="M168 186 Q162 204 172 220" />
            <path d="M232 186 Q238 204 228 220" />
          </g>
          <Part id={id} c="#ececf0" d="M174 202 Q187 190 200 197 Q213 190 226 202 Q214 210 200 205 Q186 210 174 202 Z" />
        </g>
      );
    return (
      <g>
        <Part id={id} c={sp.hair} d="M130 170 Q120 76 200 56 Q280 76 270 170 Q262 118 240 98 Q220 92 202 72 Q182 92 160 98 Q138 116 130 170 Z" />
        <g stroke="#000" strokeWidth={2} fill="none" opacity={0.5}>
          <path d="M200 64 Q176 80 150 112" />
          <path d="M202 64 Q226 80 252 112" />
        </g>
        <path d="M160 74 Q180 62 198 62" stroke="#fff" strokeWidth={4} opacity={0.25} fill="none" strokeLinecap="round" />
        <circle cx={200} cy={110} r={4.5} fill="#c8102e" />
      </g>
    );
  })();

  const ear = (x: number) => (
    <g>
      <Part id={id} c={skin} d={`M${x - 11} 156 Q${x - 13} 136 ${x} 136 Q${x + 13} 136 ${x + 11} 160 Q${x + 8} 182 ${x} 182 Q${x - 10} 180 ${x - 11} 156 Z`} />
      <path d={`M${x - 4} 148 Q${x + 4} 156 ${x - 2} 170`} stroke={dk(skin, 0.6)} strokeWidth={2} fill="none" />
      {who === "priya" && (
        <g>
          <circle cx={x} cy={186} r={4} fill="#e3b341" />
          <path d={`M${x - 7} 192 L${x + 7} 192 L${x} 208 Z`} fill="#e3b341" stroke="#a87a1a" strokeWidth={1.5} />
        </g>
      )}
    </g>
  );

  /* hand props per character */
  const leftProp = !noProps && who === "priya" ? bags : null;
  const rightProp = noProps ? null : who === "rohan" ? phone : who === "tanaka" ? notebook : null;

  return (
    <svg viewBox={viewBox} width={width} height={(width * vh) / vw} style={{ overflow: vx === 0 ? "visible" : "hidden" }}>
      <defs>
        <linearGradient id={`${id}-sh`} x1="0" x2="1" y1="0" y2="0.25">
          <stop offset="0" stopColor="#000" stopOpacity="0.32" />
          <stop offset="0.42" stopColor="#000" stopOpacity="0" />
          <stop offset="0.8" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.2" />
        </linearGradient>
        <radialGradient id={`${id}-face`} cx="0.58" cy="0.42" r="0.7">
          <stop offset="0" stopColor={skin} />
          <stop offset="0.75" stopColor={skin} />
          <stop offset="1" stopColor={dk(skin, 0.85)} />
        </radialGradient>
        <radialGradient id={`${id}-iris`} cx="0.5" cy="0.35" r="0.65">
          <stop offset="0" stopColor={sp.iris} />
          <stop offset="1" stopColor={dk(sp.iris, 0.4)} />
        </radialGradient>
        <linearGradient id="scr" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#7ee0ff" />
          <stop offset="1" stopColor="#3a5bd9" />
        </linearGradient>
        <radialGradient id={`${id}-gs`}>
          <stop offset="0" stopColor="#000" stopOpacity="0.4" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      {vy + vh > 960 && <ellipse cx={200} cy={962} rx={vx === 0 ? 120 : 0} ry={16} fill={`url(#${id}-gs)`} />}
      {legs}
      <g transform={`translate(0 ${-breath})`}>
        <g transform={`rotate(${tilt} 200 250)`}>{backLayer}</g>
        <g transform={`translate(200 560) scale(1 ${1 + breath * 0.004}) translate(-200 -560)`}>{torso}</g>
        {/* neck + head */}
        <path d="M180 216 L180 288 Q200 300 220 288 L220 216 Z" fill={dk(skin, 0.86)} stroke={dk(skin, 0.6)} strokeWidth={2.4} />
        <g transform={`rotate(${tilt} 200 250)`}>
          {ear(136)}
          {ear(264)}
          <path d={FACE} fill={`url(#${id}-face)`} stroke={dk(skin, 0.6)} strokeWidth={2.6} />
          <ellipse cx={200} cy={96} rx={58} ry={14} fill="#000" opacity={who === "tanaka" ? 0 : 0.1} />
          <ellipse cx={160} cy={190} rx={15} ry={8} fill="#ff6f6f" opacity={who === "priya" ? 0.32 : 0.18} />
          <ellipse cx={240} cy={190} rx={15} ry={8} fill="#ff6f6f" opacity={who === "priya" ? 0.32 : 0.18} />
          <path d="M200 164 Q193 182 192 190 Q198 197 209 192" stroke={dk(skin, 0.62)} strokeWidth={3} fill="none" strokeLinecap="round" />
          <circle cx={204} cy={176} r={3} fill="#fff" opacity={0.3} />
          {brow(-1, 172)}
          {brow(1, 228)}
          <Eye cx={172} cy={152} s={-1} open={open} lx={ex.look[0]} ly={ex.look[1]} sp={sp} id={id} small={ex.small} />
          <Eye cx={228} cy={152} s={1} open={open} lx={ex.look[0]} ly={ex.look[1]} sp={sp} id={id} small={ex.small} />
          {expr === "happy" && (
            <g stroke={dk(skin, 0.6)} strokeWidth={2} fill="none" opacity={0.6}>
              <path d="M160 170 Q172 176 184 170 M216 170 Q228 176 240 170" />
            </g>
          )}
          <Mouth e={expr} talk={talk} sp={sp} id={id} />
          {hairFront}
          {who === "tanaka" && (
            <g>
              {[172, 228].map((x) => (
                <g key={x}>
                  <circle cx={x} cy={152} r={23} fill="#cfe8ff" opacity={0.16} />
                  <circle cx={x} cy={152} r={23} fill="none" stroke="#3a2a20" strokeWidth={4.5} />
                  <path d={`M${x - 12} 140 L${x - 2} 134`} stroke="#fff" strokeWidth={3} opacity={0.7} strokeLinecap="round" />
                </g>
              ))}
              <path d="M195 150 Q200 144 205 150" stroke="#3a2a20" strokeWidth={4} fill="none" />
              <path d="M149 148 L136 144 M251 148 L264 144" stroke="#3a2a20" strokeWidth={4} />
            </g>
          )}
          {expr === "worried" && <path d="M262 92 q8 14 0 22 q-8 -8 0 -22 Z" fill="#9be7ff" stroke="#4fb8d9" strokeWidth={1.5} />}
          {expr === "shock" && (
            <g stroke={LINE} strokeWidth={4} strokeLinecap="round">
              <path d="M120 70 L106 56 M200 22 L200 4 M280 70 L294 56" />
            </g>
          )}
          {expr === "think" && <circle cx={290} cy={60} r={7} fill="#fff" stroke={LINE} strokeWidth={2} />}
        </g>
        {/* arms in front of torso */}
        <Arm x={138} side={1} U={pose.lU} F={pose.lF} look={armLook} skin={skin} id={id} watch={who === "rohan"}>
          {leftProp}
        </Arm>
        <Arm x={262} side={-1} U={pose.rU} F={pose.rF} look={armLook} skin={skin} id={id}>
          {rightProp}
        </Arm>
      </g>
    </svg>
  );
};

/* ---------- helpers for animation ---------- */
const blinkAt = (f: number, off: number) => {
  const p = (f + off) % 97;
  return p < 6 ? Math.abs(p - 3) / 3 : 1;
};
const talkAt = (f: number) => {
  const v = Math.sin(f * 0.85) * 0.55 + Math.sin(f * 0.37 + 1) * 0.45;
  const pause = Math.sin(f * 0.08) > -0.3 ? 1 : 0;
  return Math.max(0, v) * pause;
};

const Room: React.FC = () => (
  <svg viewBox="0 0 1220 940" width={1220} height={940} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id="wall" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#f6e6cf" />
        <stop offset="1" stopColor="#e4c9a4" />
      </linearGradient>
      <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#5b4bb7" />
        <stop offset="0.6" stopColor="#ff8f6b" />
        <stop offset="1" stopColor="#ffc46b" />
      </linearGradient>
      <linearGradient id="floor" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#b98457" />
        <stop offset="1" stopColor="#8a5a34" />
      </linearGradient>
      <radialGradient id="lamp" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#fff3c4" stopOpacity="0.85" />
        <stop offset="1" stopColor="#fff3c4" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="vig" cx="0.5" cy="0.45" r="0.75">
        <stop offset="0.6" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.35" />
      </radialGradient>
    </defs>
    <rect width={1220} height={940} fill="url(#wall)" />
    <rect y={690} width={1220} height={250} fill="url(#floor)" />
    {[740, 800, 870].map((y) => (
      <path key={y} d={`M0 ${y} L1220 ${y}`} stroke="#6e4426" strokeWidth={2} opacity={0.35} />
    ))}
    {[120, 380, 640, 900, 1160].map((x, i) => (
      <path key={x} d={`M${x} ${i % 2 ? 690 : 740} L${x - 40} ${i % 2 ? 740 : 800}`} stroke="#6e4426" strokeWidth={2} opacity={0.3} />
    ))}
    <rect y={680} width={1220} height={14} fill="#f0dcc0" />
    {/* window */}
    <rect x={800} y={90} width={330} height={400} rx={10} fill="url(#sky)" stroke="#fff" strokeWidth={14} />
    <circle cx={1040} cy={330} r={46} fill="#ffe39a" opacity={0.9} />
    <g fill="#3a2f6b" opacity={0.85}>
      <path d="M807 490 L807 380 L850 380 L850 340 L890 340 L890 400 L930 400 L930 300 L975 300 L975 410 L1010 410 L1010 360 L1060 360 L1060 420 L1123 420 L1123 490 Z" />
    </g>
    <path d="M965 90 L965 490 M800 290 L1130 290" stroke="#fff" strokeWidth={10} />
    <rect x={786} y={488} width={358} height={20} rx={4} fill="#f4efe6" />
    {/* frame on wall */}
    <rect x={420} y={150} width={180} height={130} rx={6} fill="#fff8ea" stroke="#7a5230" strokeWidth={10} />
    <path d="M440 250 L480 220 L510 236 L550 190 L580 205" stroke="#2fa36b" strokeWidth={7} fill="none" strokeLinecap="round" />
    {/* lamp */}
    <ellipse cx={130} cy={330} rx={220} ry={220} fill="url(#lamp)" />
    <path d="M90 300 L170 300 L150 240 L110 240 Z" fill="#ffd27a" stroke="#c08a2a" strokeWidth={3} />
    <rect x={126} y={300} width={8} height={380} fill="#5a4030" />
    <ellipse cx={130} cy={684} rx={40} ry={8} fill="#5a4030" />
    {/* plant */}
    <path d="M1150 690 L1120 600 L1196 600 L1170 690 Z" fill="#c4653a" />
    {[-40, -15, 10, 35].map((a, i) => (
      <ellipse key={i} cx={1158} cy={560} rx={14} ry={50} fill={i % 2 ? "#2f8a4f" : "#3fa862"} transform={`rotate(${a} 1158 600)`} />
    ))}
    <rect width={1220} height={940} fill="url(#vig)" />
  </svg>
);

const Chip: React.FC<{ t: string }> = ({ t }) => (
  <div style={{ padding: "10px 18px", borderRadius: 999, background: "#ffffff14", border: "2px solid #ffffff2a", color: "#fff", fontFamily: "Inter", fontWeight: 700, fontSize: 22 }}>{t}</div>
);

export const AdvancedSheet: React.FC = () => {
  const f = useCurrentFrame();
  const br = Math.sin((f / 30) * Math.PI * 0.5) * 2.5;
  const talk = talkAt(f);
  const wave = Math.sin(f * 0.25) * 14;
  const nod = Math.sin(f * 0.12) * 2.5;
  const gest = Math.sin(f * 0.1) * 6;
  const heads: { e: Expr; t: string }[] = [
    { e: "happy", t: "Happy" },
    { e: "worried", t: "Worried" },
    { e: "shock", t: "Shocked" },
    { e: "think", t: "Thinking" },
  ];
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 40% 0%, #1d2547, #070b17 70%)" }}>
      <div style={{ position: "absolute", left: 40, top: 26, fontFamily: "Anton", fontSize: 58, color: "#fff", letterSpacing: 2 }}>
        ADVANCED <span style={{ color: "#ffd24a" }}>CHARACTERS</span>
      </div>
      <div style={{ position: "absolute", left: 640, top: 50, fontFamily: "Inter", fontWeight: 600, fontSize: 26, color: "#ffffffaa" }}>Shaded vector rig · fully animatable</div>
      <div style={{ position: "absolute", left: 40, top: 116, width: 1220, height: 940, borderRadius: 28, overflow: "hidden", boxShadow: "0 30px 60px #0009" }}>
        <Room />
        <div style={{ position: "absolute", left: 150, top: 222 }}>
          <Character id="ro" who="rohan" expr="worried" talk={talk} blink={blinkAt(f, 0)} breath={br} tilt={-2} pose={{ lU: 18, lF: 142 + gest, rU: -5, rF: -8 }} width={280} />
        </div>
        <div style={{ position: "absolute", left: 470, top: 248 }}>
          <Character id="pr" who="priya" expr="happy" blink={blinkAt(f, 40)} breath={br} tilt={3} pose={{ lU: 8, lF: -4, rU: -40, rF: -130 + wave }} width={268} />
        </div>
        <div style={{ position: "absolute", left: 800, top: 268 }}>
          <Character id="ta" who="tanaka" expr="happy" blink={blinkAt(f, 70)} breath={br} tilt={nod} pose={{ lU: 4, lF: 2, rU: -44, rF: 214 }} width={258} />
        </div>
        {[
          ["Rohan", 290, "#f2a541"],
          ["Priya", 604, "#1f8a8a"],
          ["Tanaka-san", 929, "#9b7653"],
        ].map(([n, x, c]) => (
          <div key={n as string} style={{ position: "absolute", left: (x as number) - 90, width: 180, bottom: 14, textAlign: "center" }}>
            <span style={{ padding: "6px 18px", borderRadius: 999, background: c as string, color: "#fff", fontFamily: "Inter", fontWeight: 900, fontSize: 24, boxShadow: "0 4px 12px #0006" }}>{n}</span>
          </div>
        ))}
      </div>
      {/* expressions */}
      <div style={{ position: "absolute", left: 1290, top: 116, width: 590 }}>
        <div style={{ fontFamily: "Anton", fontSize: 40, color: "#fff", letterSpacing: 1 }}>EXPRESSIONS</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 12 }}>
          {heads.map((h, i) => (
            <div key={h.e} style={{ height: 280, borderRadius: 22, background: "linear-gradient(180deg,#2a3563,#151b36)", position: "relative", overflow: "hidden", display: "flex", justifyContent: "center", alignItems: "flex-start" }}>
              <div style={{ marginTop: 4 }}>
                <Character id={`h${i}`} who="rohan" expr={h.e} blink={blinkAt(f, i * 23)} pose={{ lU: 0, lF: 0, rU: 0, rF: 0 }} viewBox="104 0 192 236" width={190} />
              </div>
              <div style={{ position: "absolute", bottom: 8, left: 0, right: 0, textAlign: "center", fontFamily: "Inter", fontWeight: 800, fontSize: 22, color: "#fff" }}>{h.t}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 18 }}>
          {["Light & shadow", "Real hands", "Lip-sync", "Blink", "Gestures", "Any outfit"].map((t) => (
            <Chip key={t} t={t} />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
