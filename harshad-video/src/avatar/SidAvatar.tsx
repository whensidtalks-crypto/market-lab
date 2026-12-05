/* Sid's talking avatar for Remotion. Port of the "Talking Avatar Studio" artifact:
   same artwork, same mouth model, but lip sync comes from precomputed data (avatar/lipsync.py),
   so every render is frame-exact. Draws in a 1080x1920 space; size it with the `width` prop. */
import React, { useMemo } from "react";
import { random, useCurrentFrame, useVideoConfig } from "remotion";
import { BG, bgSVG, bodySVG, browSVG, eyeShape, glassSVG, headSVG, JAW, LENS, mustSVG, OUT } from "./sidArt";

export type LipSync = { fps: number; open: number[]; round: number[]; wide: number[]; sib: number[]; talk: number[]; nod: number[]; brow: number[] };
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
  const hw = 60 * (1 + 0.15 * wd + 0.05 * sb - 0.28 * rd * Math.min(1, o * 1.6)) * (1 + sm * 0.06);
  const gap = Math.max(0, o * 30 * (1 - 0.4 * wd) * (1 - 0.15 * rd) + sb * 4);
  const up = o * (4 + 7 * rd) + sb * 2, cyC = cy - sm * 8 + rd * o * 3, pk = rd * o * 4, u = up * 0.6;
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

const Lids: React.FC<{ b: number; id: string }> = ({ b, id }) => {
  if (b < 0.02) return null;
  return (
    <>
      {[
        [455, 1],
        [625, -1],
      ].map(([ex, s]) => {
        const top = 788, y = top + (838 - top) * b;
        return (
          <g key={ex}>
            <defs>
              <clipPath id={`${id}e${ex}`}>
                <path d={eyeShape(ex, s)} />
              </clipPath>
              <linearGradient id={`${id}lg${ex}`} gradientUnits="userSpaceOnUse" x1="0" y1={top} x2="0" y2={y}>
                <stop offset="0" stopColor="#CC9a76" />
                <stop offset="1" stopColor="#E0B38E" />
              </linearGradient>
            </defs>
            <g clipPath={`url(#${id}e${ex})`}>
              <rect x={ex - 52} y={top - 4} width={104} height={y - top + 4} fill={`url(#${id}lg${ex})`} />
              <path d={`M${ex - 52} ${y - 2} Q${ex} ${y + 3} ${ex + 52} ${y - 2}`} stroke="#140b07" strokeWidth={5} fill="none" />
            </g>
          </g>
        );
      })}
    </>
  );
};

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
}> = ({ sync, offset = 0, outfit = "black", bg = "none", smile = 0.35, motion = 1, width = 1080, id = "sid" }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rim = bg === "none" ? "#ffd59a" : BG[bg].rim;
  const L = useMemo(
    () => ({
      bg: bg === "none" ? null : layer(`bg-${bg}`, () => bgSVG(bg)),
      head: layer(`head-${rim}`, () => headSVG(rim)),
      body: layer(`body-${outfit}-${rim}`, () => bodySVG(outfit, rim)),
      brows: layer("brows", browSVG),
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
  const mo = motion * (1 + talk * 1.3);
  const ang = mo * (0.011 * Math.sin(t * 0.53) + 0.006 * Math.sin(t * 1.31 + 1)) + nod * 0.012;
  const hx = mo * (7 * Math.sin(t * 0.37) + 3 * Math.sin(t * 1.1)), hy = mo * (3 * Math.sin(t * 0.9)) + nod * 9, br = Math.sin(t * 1.6);
  const up = o * (4 + 7 * rd) + sb * 2;
  const img = (html: string, dy = 0, gid?: string) => <g id={gid} transform={dy ? `translate(0 ${dy})` : undefined} dangerouslySetInnerHTML={{ __html: html }} />;
  return (
    <svg viewBox="0 0 1080 1920" width={width} height={(width * 16) / 9} style={{ overflow: "visible" }}>
      {L.bg && img(L.bg)}
      <g transform="translate(540 1150) scale(1.16) translate(-540 -1150)">
        <g transform={`translate(540 1920) scale(${1 + br * 0.003} ${1 + br * 0.006}) translate(-540 -1920)`}>{img(L.body)}</g>
        <g transform={`translate(${540 + hx} ${1190 + hy - br * 4}) rotate(${(ang * 180) / Math.PI}) scale(1.07 1) translate(-540 -1150)`}>
          {img(L.head, 0, `${id}headG`)}
          <Mouth o={o} rd={rd} wd={wd} sb={sb} smile={smile} headRef={`#${id}headG`} id={id} />
          {img(L.must, -up * 0.5)}
          <Lids b={b} id={id} />
          {img(L.brows, -brow - 3)}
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
