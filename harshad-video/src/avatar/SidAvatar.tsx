/* Sid's talking avatar for Remotion. Port of the "Talking Avatar Studio" artifact:
   same artwork, same mouth model, but lip sync comes from precomputed data (avatar/lipsync.py),
   so every render is frame-exact. Draws in a 1080x1920 space; size it with the `width` prop. */
import React, { useMemo } from "react";
import { random, useCurrentFrame, useVideoConfig } from "remotion";
import { BG, bgSVG, bodySVG, browOne, eyeShape, eyeSVG, glassSVG, headSVG, JAW, LENS, mustSVG, OUT } from "./sidArt";

export type LipSync = { fps: number; open: number[]; round: number[]; wide: number[]; sib: number[]; talk: number[]; nod: number[]; brow: number[]; phrase?: number[]; pause?: number[] };
export type Outfit = keyof typeof OUT;
export type AvatarBg = keyof typeof BG | "none";

type Seg = number[];
const fwd = (segs: Seg[]) => segs.map((s) => `C${s[2]} ${s[3]} ${s[4]} ${s[5]} ${s[6]} ${s[7]}`).join(" ");
const rev = (segs: Seg[]) => [...segs].reverse().map((s) => `C${s[4]} ${s[5]} ${s[2]} ${s[3]} ${s[0]} ${s[1]}`).join(" ");

/* deterministic blink schedule (2-5 s apart, sometimes a double blink) */
const blinkAt = (t: number) => {
  let at = 1.5;
  let i = 0;
  while (at < t + 1) {
    const p = (t - at) / 0.16;
    if (p >= 0 && p < 1) return Math.sin(Math.PI * p);
    const dbl = random(`dbl${i}`) < 0.18;
    at += dbl ? 0.24 : 2 + random(`bl${i}`) * 3;
    i++;
  }
  return 0;
};

const Mouth: React.FC<{ o: number; rd: number; wd: number; sb: number; smile: number; headRef: string; id: string }> = ({ o, rd, wd, sb, smile: sm, headRef, id }) => {
  const cx = 540, cy = 1008;
  const hw = 60 * (1 + 0.15 * wd + 0.05 * sb - 0.28 * rd * Math.min(1, o * 1.6)) * (1 + Math.max(0, sm) * 0.14);
  const gap = Math.max(0, o * 30 * (1 - 0.4 * wd) * (1 - 0.15 * rd) + sb * 4);
  const up = o * (4 + 7 * rd) + sb * 2, cyC = cy - sm * 17 + rd * o * 3, pk = rd * o * 4, u = up * 0.6;
  const L = [cx - hw, cyC], Rr = [cx + hw, cyC];
  const UB = [[L[0], L[1], cx - hw * 0.6, cyC + 2 - up * 0.4, cx - hw * 0.25, cy + 1 - up, cx, cy + 1 - up], [cx, cy + 1 - up, cx + hw * 0.25, cy + 1 - up, cx + hw * 0.6, cyC + 2 - up * 0.4, Rr[0], Rr[1]]];
  const LT = [[L[0], L[1], cx - hw * 0.6, cyC + 2 + gap * 0.6, cx - hw * 0.25, cy + 1 + gap, cx, cy + 1 + gap], [cx, cy + 1 + gap, cx + hw * 0.25, cy + 1 + gap, cx + hw * 0.6, cyC + 2 + gap * 0.6, Rr[0], Rr[1]]];
  const UT = [[L[0], L[1], cx - hw * 0.7, cy - 12 - pk, cx - hw * 0.35, cy - 19 - u - pk, cx - 9, cy - 18 - u - pk], [cx - 9, cy - 18 - u - pk, cx - 5, cy - 13 - u - pk, cx + 5, cy - 13 - u - pk, cx + 9, cy - 18 - u - pk], [cx + 9, cy - 18 - u - pk, cx + hw * 0.35, cy - 19 - u - pk, cx + hw * 0.7, cy - 12 - pk, Rr[0], Rr[1]]];
  const lb = cy + 27 + gap + pk;
  const LB = [[L[0], L[1], cx - hw * 0.75, cy + 14 + gap * 0.8, cx - hw * 0.35, lb, cx, lb], [cx, lb, cx + hw * 0.35, lb, cx + hw * 0.75, cy + 14 + gap * 0.8, Rr[0], Rr[1]]];
  const M0 = `M${L[0]} ${L[1]}`;
  const inner = `${M0} ${fwd(UB)} ${rev(LT)} Z`;
  const lower = `${M0} ${fwd(LT)} ${rev(LB)} Z`;
  const upper = `${M0} ${fwd(UT)} ${rev(UB)} Z`;
  const open = gap > 0.4 || up > 0.4;
  const tb = cy + 1 - up + Math.min(14, gap * 0.5 + sb * 7);
  const lt = cy + 1 + gap - Math.min(10, gap * 0.25 + sb * 7);
  return (
    <g>
      <defs>
        <clipPath id={`${id}in`}>
          <path d={inner} />
        </clipPath>
        <clipPath id={`${id}jaw`}>
          <path d={JAW} />
        </clipPath>
        <linearGradient id={`${id}ish`} gradientUnits="userSpaceOnUse" x1="0" y1={cy - up - 2} x2="0" y2={cy + gap + 2}>
          <stop offset="0" stopColor="#000" stopOpacity={0.5} />
          <stop offset="0.4" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.3} />
        </linearGradient>
        <linearGradient id={`${id}lo`} gradientUnits="userSpaceOnUse" x1="0" y1={cy + gap} x2="0" y2={lb}>
          <stop offset="0" stopColor="#C98078" />
          <stop offset="1" stopColor="#A9645D" />
        </linearGradient>
        <linearGradient id={`${id}up`} gradientUnits="userSpaceOnUse" x1="0" y1={cy - 20} x2="0" y2={cy + 2}>
          <stop offset="0" stopColor="#9A5650" />
          <stop offset="1" stopColor="#B46C63" />
        </linearGradient>
      </defs>
      {open && (
        <>
          <path d={inner} fill="#2a0b0b" />
          <g clipPath={`url(#${id}in)`}>
            {gap > 9 && <ellipse cx={cx} cy={cy + gap + 6} rx={hw * 0.55} ry={gap * 0.42} fill="#A3474A" />}
            {(gap > 6 || sb > 0.2) && <rect x={cx - hw * 0.6} y={lt} width={hw * 1.2} height={30} fill="#D8CFC1" />}
            <rect x={cx - hw * 0.72} y={cy - 24} width={hw * 1.44} height={Math.max(0, tb - cy + 24)} fill="#EEE6DA" />
            {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
              <path key={k} d={`M${cx + k * 12} ${tb - 8} L${cx + k * 12} ${tb}`} stroke="rgba(120,100,90,.28)" strokeWidth={1.3} />
            ))}
            <path d={inner} fill={`url(#${id}ish)`} />
          </g>
          {/* jaw drops with the mouth: redraw the chin area shifted down */}
          <g transform={`translate(0 ${gap})`}>
            <g clipPath={`url(#${id}jaw)`}>
              <use href={headRef} />
            </g>
          </g>
        </>
      )}
      <path d={lower} fill={`url(#${id}lo)`} stroke="rgba(70,30,25,.4)" strokeWidth={1.3} />
      <ellipse cx={cx - 4} cy={cy + 12 + gap} rx={hw * 0.33} ry={4} fill="rgba(255,228,218,.2)" />
      <ellipse cx={cx} cy={lb + 5} rx={hw * 0.5} ry={4} fill="rgba(30,12,8,.3)" />
      <path d={upper} fill={`url(#${id}up)`} stroke="rgba(70,30,25,.4)" strokeWidth={1.3} />
      <path d={`${M0} ${fwd(UB)}`} fill="none" stroke="#3e1a16" strokeWidth={2.6} />
      <circle cx={L[0]} cy={L[1]} r={2.6} fill="#4a2420" />
      <circle cx={Rr[0]} cy={Rr[1]} r={2.6} fill="#4a2420" />
    </g>
  );
};

/* one eye: eyeball with gaze, upper lid (blink / droop), lower lid (smile squint), widening */
const Eye: React.FC<{ cx: number; s: number; gx: number; gy: number; lid: number; sq: number; wide: number; id: string }> = ({ cx, s, gx, gy, lid, sq, wide, id }) => {
  const top = 788, y = top + (838 - top) * lid, yb = 838 - 26 * sq;
  return (
    <g transform={`translate(${cx} 813) scale(${1 + wide * 0.05} ${1 + wide * 0.16}) translate(${-cx} -813)`}>
      <g dangerouslySetInnerHTML={{ __html: eyeSVG(cx, s, s === 1 ? "eyeL" : "eyeR", gx, gy) }} />
      <defs>
        <clipPath id={`${id}e${cx}`}>
          <path d={eyeShape(cx, s)} />
        </clipPath>
        <linearGradient id={`${id}lg${cx}`} gradientUnits="userSpaceOnUse" x1="0" y1={top} x2="0" y2={y}>
          <stop offset="0" stopColor="#CC9a76" />
          <stop offset="1" stopColor="#E0B38E" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id}e${cx})`}>
        {lid > 0.02 && (
          <>
            <rect x={cx - 52} y={top - 4} width={104} height={y - top + 4} fill={`url(#${id}lg${cx})`} />
            <path d={`M${cx - 52} ${y - 2} Q${cx} ${y + 3} ${cx + 52} ${y - 2}`} stroke="#140b07" strokeWidth={5} fill="none" />
          </>
        )}
        {sq > 0.02 && (
          <>
            <path d={`M${cx - 52} 850 L${cx - 52} ${yb + 6} Q${cx} ${yb - 6} ${cx + 52} ${yb + 6} L${cx + 52} 850 Z`} fill="#DDAF8A" />
            <path d={`M${cx - 52} ${yb + 6} Q${cx} ${yb - 6} ${cx + 52} ${yb + 6}`} stroke="#8a5a40" strokeWidth={2.2} fill="none" opacity={0.7} />
          </>
        )}
      </g>
    </g>
  );
};

/* ---------- expressions ---------- */
type Ex = { bl: number; br: number; fr: number; sm: number; wide: number; sq: number; tilt: number };
export const EXPR = {
  neutral: { bl: 0, br: 0, fr: 0, sm: 0.3, wide: 0, sq: 0.15, tilt: 0 },
  raise: { bl: 18, br: 18, fr: -0.2, sm: 0.3, wide: 0.7, sq: 0, tilt: 0 },
  skeptic: { bl: 22, br: -4, fr: 0.3, sm: 0.05, wide: 0.1, sq: 0.35, tilt: -0.035 },
  concern: { bl: 9, br: 9, fr: -1, sm: -0.3, wide: 0.25, sq: 0.1, tilt: 0.03 },
  serious: { bl: -4, br: -4, fr: 1, sm: -0.4, wide: 0, sq: 0.4, tilt: 0 },
  bright: { bl: 8, br: 8, fr: 0, sm: 1, wide: 0.1, sq: 0.85, tilt: 0.03 },
  excited: { bl: 20, br: 20, fr: -0.3, sm: 0.85, wide: 0.9, sq: 0.2, tilt: -0.02 },
} satisfies Record<string, Ex>;
export type ExprName = keyof typeof EXPR;
const BAG: ExprName[] = ["neutral", "raise", "bright", "neutral", "raise", "bright", "skeptic", "concern", "serious", "excited"];
const exprOf = (p: number): ExprName => {
  let e = BAG[Math.floor(random(`ex${p}`) * BAG.length)];
  if (p > 0 && e === exprOf(p - 1)) e = BAG[(BAG.indexOf(e) + 3) % BAG.length];
  return e;
};
const mix = (a: Ex, b: Ex, k: number): Ex => Object.fromEntries(Object.keys(a).map((key) => [key, a[key as keyof Ex] + (b[key as keyof Ex] - a[key as keyof Ex]) * k])) as Ex;
const ss = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));

const cache: Record<string, string> = {};
const inner = (svg: string) => svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
const layer = (key: string, make: () => string) => (cache[key] ??= inner(make()));

export const SidAvatar: React.FC<{
  sync?: LipSync; // omit for a silent, idle avatar
  offset?: number; // frames: sync[0] plays at this frame of the current Sequence
  outfit?: Outfit;
  bg?: AvatarBg; // "none" = transparent, to place over any scene
  smile?: number;
  motion?: number;
  width?: number; // rendered width in px (height = width * 16/9)
  id?: string;
  expr?: ExprName | ((phrase: number, t: number) => ExprName | undefined); // force an expression (or per phrase); default: automatic
}> = ({ sync, offset = 0, outfit = "black", bg = "none", smile = 0.35, motion = 1, width = 1080, id = "sid", expr }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rim = bg === "none" ? "#ffd59a" : BG[bg].rim;
  const L = useMemo(
    () => ({
      bg: bg === "none" ? null : layer(`bg-${bg}`, () => bgSVG(bg)),
      head: layer(`head-${rim}`, () => headSVG(rim)),
      body: layer(`body-${outfit}-${rim}`, () => bodySVG(outfit, rim)),
      brow: layer("browOne", browOne),
      must: layer("must", mustSVG),
      glass: layer("glass", glassSVG),
    }),
    [bg, outfit, rim],
  );
  const i = Math.round(((f - offset) / fps) * (sync?.fps ?? fps));
  const get = (k: keyof LipSync) => (sync && i >= 0 && i < sync.open.length ? (sync[k] as number[])[i] : 0);
  const o = get("open"), rd = get("round"), wd = get("wide"), sb = get("sib"), talk = get("talk"), nod = get("nod"), brow = get("brow");
  const t = f / fps;
  const b = blinkAt(t);
  /* expression: a new one per spoken phrase, blended in over ~0.3 s */
  const ph = sync?.phrase;
  const pi = ph && i >= 0 && i < ph.length ? ph[i] : 0;
  let ps = i;
  if (ph) while (ps > 0 && ps - 1 < ph.length && ph[ps - 1] === pi) ps--;
  const pick = (p: number): ExprName => (typeof expr === "string" ? expr : (typeof expr === "function" && expr(p, t)) || exprOf(p));
  let E: Ex = mix(EXPR[pick(Math.max(0, pi - 1))], EXPR[pick(pi)], pi === 0 ? 1 : ss((i - ps) / 9));
  const pause = get("pause" as keyof LipSync);
  E = { ...E, sm: E.sm + 0.35 * pause, sq: E.sq + 0.35 * pause, bl: E.bl - 2 * pause, br: E.br - 2 * pause };
  E = { ...E, bl: E.bl + nod * 8, br: E.br + nod * 8, wide: E.wide + nod * 0.6 };
  const smileNow = Math.max(-0.6, Math.min(1, E.sm + (smile - 0.35)));
  /* gaze: small saccades every ~1 s, and sometimes a "thinking" glance away at the start of a phrase */
  const slot = Math.floor(t * 0.9);
  const sk = ss(((t * 0.9) % 1) * 8);
  const sac = (n: number, k: string) => (random(`${k}${n}`) - 0.5) * 2;
  let gx = sac(slot - 1, "gx") * 4 + (sac(slot, "gx") - sac(slot - 1, "gx")) * 4 * sk;
  let gy = sac(slot - 1, "gy") * 2 + (sac(slot, "gy") - sac(slot - 1, "gy")) * 2 * sk;
  if (random(`think${pi}`) < 0.35 && pi > 0) {
    const lt = (i - ps) / (sync?.fps ?? fps);
    const w = lt < 0.15 ? ss(lt / 0.15) : ss(1 - (lt - 0.55) / 0.2);
    const side = random(`side${pi}`) < 0.5 ? -1 : 1;
    gx += side * 10 * w;
    gy += -5 * w;
  }
  gx *= 1 - pause * 0.7;
  gy *= 1 - pause * 0.7;
  const mo = motion * (1 + talk * 1.3);
  const ang = mo * (0.011 * Math.sin(t * 0.53) + 0.006 * Math.sin(t * 1.31 + 1)) + nod * 0.012 + E.tilt;
  const hx = mo * (7 * Math.sin(t * 0.37) + 3 * Math.sin(t * 1.1)), hy = mo * (3 * Math.sin(t * 0.9)) + nod * 9, br = Math.sin(t * 1.6);
  const up = o * (4 + 7 * rd) + sb * 2;
  const lid = Math.max(b, Math.min(0.4, E.sq * 0.22 + (1 - E.wide) * 0.04));
  const browT = (raise: number) => `translate(0 ${-(3 + brow * 0.6 + raise)}) rotate(${E.fr * 9} 390 746)`;
  const img = (html: string, dy = 0, gid?: string) => <g id={gid} transform={dy ? `translate(0 ${dy})` : undefined} dangerouslySetInnerHTML={{ __html: html }} />;
  return (
    <svg viewBox="0 0 1080 1920" width={width} height={(width * 16) / 9} style={{ overflow: "visible" }}>
      {L.bg && img(L.bg)}
      <g transform="translate(540 1150) scale(1.16) translate(-540 -1150)">
        <g transform={`translate(540 1920) scale(${1 + br * 0.003} ${1 + br * 0.006}) translate(-540 -1920)`}>{img(L.body)}</g>
        <g transform={`translate(${540 + hx} ${1190 + hy - br * 4}) rotate(${(ang * 180) / Math.PI}) scale(1.07 1) translate(-540 -1150)`}>
          {img(L.head, 0, `${id}headG`)}
          <Mouth o={o} rd={rd} wd={wd} sb={sb} smile={smileNow} headRef={`#${id}headG`} id={id} />
          {img(L.must, -up * 0.5)}
          <Eye cx={455} s={1} gx={gx} gy={gy} lid={lid} sq={E.sq} wide={E.wide} id={id} />
          <Eye cx={625} s={-1} gx={gx} gy={gy} lid={lid} sq={E.sq} wide={E.wide} id={id} />
          <g transform={browT(E.bl)} dangerouslySetInnerHTML={{ __html: L.brow }} />
          <g transform="translate(1080 0) scale(-1 1)">
            <g transform={browT(E.br)} dangerouslySetInnerHTML={{ __html: L.brow }} />
          </g>
          {img(L.glass)}
          {/* moving lens glare */}
          <g transform="translate(540 815) scale(.9) translate(-540 -815)" opacity={0.9}>
            <clipPath id={`${id}lens`}>
              <path d={LENS} />
              <path d={LENS} transform="translate(1080 0) scale(-1 1)" />
            </clipPath>
            <rect x={300} y={700} width={500} height={220} clipPath={`url(#${id}lens)`} fill={`url(#${id}glare)`} />
            <linearGradient id={`${id}glare`} gradientUnits="userSpaceOnUse" x1={430 + hx * 6 + ang * 2500 - 60} y1={700} x2={430 + hx * 6 + ang * 2500 + 60} y2={760}>
              <stop offset="0" stopColor="#fff" stopOpacity={0} />
              <stop offset="0.5" stopColor="#fff" stopOpacity={0.16} />
              <stop offset="1" stopColor="#fff" stopOpacity={0} />
            </linearGradient>
          </g>
        </g>
      </g>
    </svg>
  );
};
