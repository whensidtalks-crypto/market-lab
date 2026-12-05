/* 30 s Reel: Bitcoin & Ethereum crash (3-5 Dec 2026), told as Rohan's story, with Sid's avatar.
   1080x1920, light pastel look, bright orange/blue type. Layout respects the Instagram Reels UI:
   top ~190 px (header), right column x>950 from y~1150 (like/comment/share), bottom ~380 px (caption). */
import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, Composition, interpolate, random, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ExprName, LipSync, SidAvatar } from "../avatar/SidAvatar";
import { cl, ease, easeIn, Enter, FPS, Tr, TR_FRAMES } from "../sip/fx";
import words from "./captions.json";
import sync from "./lipsync.json";

export const C = {
  ink: "#13204a",
  orange: "#ff7a00",
  blue: "#1d6bff",
  red: "#ff2d55",
  green: "#10b26c",
  purple: "#7b4dff",
  yellow: "#ffc21a",
  cream: "#fff8ee",
  sky: "#e7f2ff",
};
const fr = (s: number) => Math.round(s * FPS);
const END = 30;
const TOTAL = fr(END);

/* ---------- real prices (Twelve Data, daily, 7 Oct - 5 Dec 2026) ---------- */
const BTC = [83321.81, 81754.45, 82635.55, 82988.36, 83773.12, 81850, 83169, 81682.01, 82245.93, 81615.64, 81491.04, 82116, 81938.4, 83028.15, 84093.42, 81416.09, 81189.43, 80888.16, 80154.09, 80150.56, 80909.77, 81343.5, 77991.89, 77368.77, 77582.02, 78354, 76816, 77453.86, 80504.01, 76088.01, 75844, 75867.59, 74851.44, 75368.41, 73796.06, 74015.19, 71460, 68314, 64150, 65351.05, 64882.87, 64947.35, 63068.22, 61986.73, 58951.51, 60215.77, 61271.08, 61270.93, 59832, 60458.01, 60577.18, 59923.1, 59373.34, 60013.02, 59612.76, 59696.32, 58934.83, 52853.16, 45500, 41382.28];
const ETH = [2574.14, 2474.8, 2487.7, 2506.52, 2536.94, 2447.17, 2497.95, 2421.6, 2442.08, 2423.54, 2402.82, 2410.31, 2408.01, 2449.2, 2473.76, 2389.14, 2387.6, 2358.82, 2329.87, 2324.55, 2350.36, 2359.68, 2253.13, 2245.54, 2255.66, 2275.31, 2253.29, 2274.77, 2424.61, 2238.01, 2238.67, 2240.24, 2127.46, 2135.24, 2053.21, 2056.36, 2019.74, 1929.88, 1769.2, 1835.35, 1820.67, 1824.88, 1777.19, 1757.32, 1623.09, 1685.63, 1724.33, 1710.65, 1680.11, 1692.65, 1689.85, 1662.48, 1647.4, 1656.21, 1665.49, 1663.52, 1647.16, 1614.46, 1414.43, 1274.95];

/* ---------- timeline (seconds in the voiceover) ---------- */
const T = { drop: 3.36, s2: 5.45, s3: 7.62, two: 11.23, s4: 12.38, s5: 14.58, lev: 16.9, s6: 18.82, zero: 20.75, s7: 21.97, s8: 25.17, cta: 27.6 };
/* avatar: mostly popping up bottom-right; a small circle top-right during the chart shots */
const CIRCLE: [number, number][] = [
  [T.s3, T.s5],
  [T.s6, T.s7],
];
const EXPR_AT: [number, ExprName][] = [
  [0, "raise"], [T.drop - 0.1, "concern"], [T.s2, "serious"], [T.s3, "raise"], [T.two - 0.2, "concern"], [T.s5, "serious"], [T.lev, "skeptic"], [T.s6, "concern"], [T.s7, "bright"], [T.s8, "excited"],
];
const exprAt = (_p: number, t: number) => [...EXPR_AT].reverse().find(([s]) => t >= s)?.[1];

/* ---------- small building blocks ---------- */
const useLocal = () => useCurrentFrame();
const Pop: React.FC<{ at?: number; children: React.ReactNode; style?: React.CSSProperties; from?: number; damping?: number }> = ({ at = 0, children, style, from = 0.4, damping = 11 }) => {
  const f = useLocal();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - at, fps, config: { damping, stiffness: 190, mass: 0.7 } });
  return <div style={{ scale: from + (1 - from) * s, opacity: interpolate(s, [0, 0.25], [0, 1], cl), ...style }}>{children}</div>;
};
const Sticker = (c: string, d = 8): React.CSSProperties => ({ color: c, textShadow: `0 ${d}px 0 ${C.ink}`, WebkitTextStroke: `3px ${C.ink}`, paintOrder: "stroke fill" });
const Head: React.FC<{ lines: [string, string][]; size?: number; at?: number; top?: number; width?: number }> = ({ lines, size = 118, at = 0, top = 330, width = 660 }) => (
  <div style={{ position: "absolute", left: 60, top, width, fontFamily: "Anton", lineHeight: 0.98, letterSpacing: 1 }}>
    {lines.map(([txt, col], i) => (
      <Pop key={i} at={at + i * 4} from={0.6} style={{ transformOrigin: "left center" }}>
        <div style={{ fontSize: size, ...Sticker(col) }}>{txt}</div>
      </Pop>
    ))}
  </div>
);
const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; at?: number }> = ({ children, style, at = 0 }) => (
  <Pop at={at} from={0.7} damping={13} style={{ position: "absolute", left: 60, right: 60, ...style }}>
    <div style={{ background: "#fff", borderRadius: 44, border: `5px solid ${C.ink}`, boxShadow: `0 14px 0 ${C.ink}, 0 30px 60px #13204a22`, padding: 40, position: "relative", overflow: "hidden" }}>{children}</div>
  </Pop>
);
const Chip: React.FC<{ color: string; children: React.ReactNode; style?: React.CSSProperties; dark?: boolean }> = ({ color, children, style, dark }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "10px 26px", borderRadius: 999, background: color, color: dark ? C.ink : "#fff", fontFamily: "Inter", fontWeight: 900, fontSize: 34, letterSpacing: 1, border: `4px solid ${C.ink}`, boxShadow: `0 6px 0 ${C.ink}`, ...style }}>
    {children}
  </div>
);
const Stamp: React.FC<{ at: number; text: string; color?: string; rot?: number; size?: number; style?: React.CSSProperties }> = ({ at, text, color = C.red, rot = -12, size = 96, style }) => {
  const f = useLocal();
  const k = interpolate(f, [at, at + 6], [0, 1], { ...cl, easing: ease });
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", rotate: `${rot}deg`, scale: 2.2 - 1.2 * k, opacity: k, ...style }}>
      <div style={{ fontFamily: "Anton", fontSize: size, color: "#fff", background: color, padding: "4px 30px", borderRadius: 18, border: `6px solid ${C.ink}`, boxShadow: `0 10px 0 ${C.ink}`, letterSpacing: 2 }}>{text}</div>
    </div>
  );
};
const Shake: React.FC<{ at: number; dur?: number; amp?: number; children: React.ReactNode }> = ({ at, dur = 12, amp = 16, children }) => {
  const f = useLocal();
  const k = f >= at && f < at + dur ? 1 - (f - at) / dur : 0;
  return <AbsoluteFill style={{ translate: `${(random(`sx${f}`) - 0.5) * amp * 2 * k}px ${(random(`sy${f}`) - 0.5) * amp * 2 * k}px` }}>{children}</AbsoluteFill>;
};
const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const BtcCoin: React.FC<{ size: number; crack?: number }> = ({ size, crack = 0 }) => (
  <svg viewBox="0 0 200 200" width={size} height={size} style={{ overflow: "visible" }}>
    <circle cx={100} cy={106} r={92} fill={C.ink} />
    <circle cx={100} cy={98} r={92} fill={C.orange} stroke={C.ink} strokeWidth={6} />
    <circle cx={100} cy={98} r={72} fill="none" stroke="#ffffff66" strokeWidth={5} />
    <text x={100} y={136} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={110} fill="#fff" stroke={C.ink} strokeWidth={4} paintOrder="stroke">₿</text>
    <ellipse cx={62} cy={46} rx={24} ry={10} fill="#fff" opacity={0.55} transform="rotate(-35 62 46)" />
    {crack > 0 && <path d="M100 6 L88 52 L112 76 L84 118 L106 146 L92 190" fill="none" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" strokeDasharray={260} strokeDashoffset={260 * (1 - crack)} />}
  </svg>
);
const EthCoin: React.FC<{ size: number }> = ({ size }) => (
  <svg viewBox="0 0 200 200" width={size} height={size}>
    <circle cx={100} cy={106} r={92} fill={C.ink} />
    <circle cx={100} cy={98} r={92} fill={C.purple} stroke={C.ink} strokeWidth={6} />
    <path d="M100 30 L144 102 L100 128 L56 102 Z" fill="#fff" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
    <path d="M56 112 L100 138 L144 112 L100 172 Z" fill="#dcd2ff" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
  </svg>
);

/* ---------- light, airy background ---------- */
const Bg: React.FC<{ tint?: string }> = ({ tint = C.sky }) => {
  const f = useCurrentFrame();
  const blobs = [
    [18, 22, 520, C.orange],
    [82, 40, 600, C.blue],
    [30, 78, 560, C.yellow],
    [78, 88, 480, C.purple],
  ] as const;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(170deg, ${C.cream} 0%, ${tint} 100%)`, overflow: "hidden" }}>
      {blobs.map(([x, y, r, c], i) => (
        <div key={i} style={{ position: "absolute", left: `${x + Math.sin(f / 60 + i) * 4}%`, top: `${y + Math.cos(f / 75 + i * 2) * 3}%`, width: r, height: r, marginLeft: -r / 2, marginTop: -r / 2, borderRadius: "50%", background: c, opacity: 0.13, filter: "blur(70px)" }} />
      ))}
      <AbsoluteFill style={{ backgroundImage: `radial-gradient(${C.ink}1f 2.5px, transparent 2.5px)`, backgroundSize: "44px 44px", backgroundPosition: `0 ${(f * 0.6) % 44}px`, opacity: 0.6 }} />
    </AbsoluteFill>
  );
};

/* ---------- shots (local frame 0 = shot start) ---------- */
const S1: React.FC = () => {
  const f = useLocal();
  const d = fr(T.drop);
  const v = interpolate(f, [d, d + 22], [100000, 100000 * (41382.28 / 85549.94)], { ...cl, easing: ease });
  const down = f >= d;
  const crack = interpolate(f, [d, d + 8], [0, 1], cl);
  return (
    <AbsoluteFill>
      <Bg tint="#ffe9e0" />
      <Shake at={d} dur={14} amp={18}>
        <Head lines={[["2 MAHINE.", C.blue], ["AADHA PAISA", C.orange], ["GAYAB?!", C.red]]} size={136} top={300} width={960} at={-12} />
        <Card at={-8} style={{ top: 790 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 34 }}>
            <BtcCoin size={190} crack={crack} />
            <div>
              <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 34, color: down ? C.red : C.blue, letterSpacing: 2 }}>{down ? "AAJ (5 DEC)" : "ROHAN KA BITCOIN · OCT"}</div>
              <div style={{ fontFamily: "Anton", fontSize: 128, lineHeight: 1.05, color: down ? C.red : C.ink }}>{inr(v)}</div>
            </div>
          </div>
        </Card>
        <Stamp at={d + 8} text="-52%" rot={-10} size={104} style={{ left: 690, top: 720 }} />
      </Shake>
    </AbsoluteFill>
  );
};

const S2: React.FC = () => {
  const f = useLocal();
  const notes: [string, string, number][] = [
    ["BTC  -13% in 24h", C.red, 10],
    ["ETH  -10% in 24h", C.purple, 20],
    ["Liquidation alert!", C.orange, 30],
  ];
  return (
    <AbsoluteFill>
      <Bg tint="#e3ecff" />
      <Head lines={[["3 DECEMBER", C.blue], ["KI RAAT...", C.orange]]} size={140} top={300} width={960} />
      {/* calendar */}
      <Pop at={4} from={0.5} style={{ position: "absolute", left: 60, top: 640, rotate: "-6deg" }}>
        <div style={{ width: 300, borderRadius: 36, overflow: "hidden", border: `5px solid ${C.ink}`, boxShadow: `0 12px 0 ${C.ink}`, background: "#fff", textAlign: "center" }}>
          <div style={{ background: C.red, color: "#fff", fontFamily: "Anton", fontSize: 54, padding: "8px 0", letterSpacing: 4 }}>DEC</div>
          <div style={{ fontFamily: "Anton", fontSize: 190, color: C.ink, lineHeight: 1.1 }}>3</div>
        </div>
      </Pop>
      {/* phone notifications */}
      <div style={{ position: "absolute", left: 400, top: 650, width: 600, display: "flex", flexDirection: "column", gap: 22 }}>
        {notes.map(([t, c, at], i) => (
          <Pop key={i} at={at} from={0.5} style={{ translate: `${interpolate(f, [at, at + 10], [80, 0], { ...cl, easing: ease })}px 0` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18, background: "#fff", borderRadius: 28, border: `4px solid ${C.ink}`, boxShadow: `0 8px 0 ${C.ink}`, padding: "18px 24px" }}>
              <div style={{ width: 54, height: 54, borderRadius: 16, background: c, border: `3px solid ${C.ink}`, color: "#fff", fontFamily: "Anton", fontSize: 36, display: "flex", alignItems: "center", justifyContent: "center" }}>!</div>
              <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 36, color: C.ink }}>{t}</div>
            </div>
          </Pop>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Chart: React.FC<{ data: number[]; w: number; h: number; draw: number; color: string; redFrom: number; lo: number; hi: number; id: string }> = ({ data, w, h, draw, color, redFrom, lo, hi, id }) => {
  const n = data.length;
  const X = (i: number) => (i / (n - 1)) * w;
  const Y = (v: number) => h - ((v - lo) / (hi - lo)) * h;
  const upto = Math.max(1, Math.floor(draw * (n - 1)));
  const pts = data.slice(0, upto + 1).map((v, i) => [X(i), Y(v)] as const);
  const path = (p: readonly (readonly [number, number])[]) => p.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const a = pts.slice(0, Math.min(pts.length, redFrom + 1));
  const b = pts.length > redFrom ? pts.slice(redFrom) : [];
  const last = pts[pts.length - 1];
  return (
    <svg width={w} height={h} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={`${id}fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity={0.28} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((g) => (
        <line key={g} x1={0} x2={w} y1={h * g} y2={h * g} stroke={C.ink} strokeOpacity={0.08} strokeWidth={3} strokeDasharray="10 12" />
      ))}
      <path d={`${path(pts)} L${last[0]} ${h} L0 ${h} Z`} fill={`url(#${id}fill)`} />
      <path d={path(a)} fill="none" stroke={color} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
      {b.length > 1 && <path d={path(b)} fill="none" stroke={C.red} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" />}
      <circle cx={last[0]} cy={last[1]} r={16} fill={pts.length > redFrom ? C.red : color} stroke="#fff" strokeWidth={6} />
    </svg>
  );
};

const S3: React.FC = () => {
  const f = useLocal();
  const s0 = fr(T.s3);
  const draw = interpolate(f, [4, fr(T.two) - s0], [0.05, 1], { ...cl, easing: ease });
  const W = 840, H = 330, lo = 38000, hi = 88000, n = BTC.length;
  const X = (i: number) => (i / (n - 1)) * W;
  const Y = (v: number) => H - ((v - lo) / (hi - lo)) * H;
  const two = fr(T.two) - s0;
  const showMarks = draw > 0.97;
  return (
    <AbsoluteFill>
      <Bg tint="#ffeedd" />
      <Shake at={two} dur={12} amp={14}>
        <Head lines={[["BITCOIN", C.orange], ["GIRA DHADAM", C.blue]]} size={124} top={300} />
        <Card at={2} style={{ top: 600 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <BtcCoin size={64} />
              <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 36, color: C.ink }}>BTC / USD</div>
            </div>
            <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 26, color: "#13204a99" }}>7 OCT → 5 DEC</div>
          </div>
          <div style={{ position: "relative", height: H }}>
            <Chart data={BTC} w={W} h={H} draw={draw} color={C.orange} redFrom={n - 4} lo={lo} hi={hi} id="btc" />
            {showMarks && (
              <>
                <div style={{ position: "absolute", left: X(n - 4) - 150, top: Y(BTC[n - 4]) - 86 }}>
                  <Chip color={C.blue}>$59K</Chip>
                </div>
                <div style={{ position: "absolute", left: X(n - 2) - 210, top: Y(42000) + 10 }}>
                  <Chip color={C.red}>$42K</Chip>
                </div>
              </>
            )}
          </div>
        </Card>
        {f >= two && <Stamp at={two} text="-29% · SIRF 2 DIN" rot={-5} size={64} style={{ left: 90, top: 905 }} />}
      </Shake>
    </AbsoluteFill>
  );
};

const S4: React.FC = () => {
  const f = useLocal();
  const v = interpolate(f, [4, 30], [1663.52, 1274.95], { ...cl, easing: ease });
  return (
    <AbsoluteFill>
      <Bg tint="#ece5ff" />
      <Head lines={[["ETHEREUM", C.purple], ["BHI DHADAM", C.blue]]} size={124} top={300} />
      <Card at={2} style={{ top: 600 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
          <EthCoin size={170} />
          <div>
            <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 32, color: C.purple, letterSpacing: 2 }}>ETH / USD · LOW</div>
            <div style={{ fontFamily: "Anton", fontSize: 150, lineHeight: 1.05, color: C.red }}>${Math.round(v).toLocaleString("en-US")}</div>
          </div>
        </div>
        <div style={{ marginTop: 18 }}>
          <Chart data={ETH} w={840} h={130} draw={interpolate(f, [2, 30], [0.1, 1], { ...cl, easing: ease })} color={C.purple} redFrom={ETH.length - 4} lo={1150} hi={2700} id="eth" />
        </div>
        <Pop at={26} from={0.5} style={{ marginTop: 22 }}>
          <Chip color={C.yellow} dark style={{ fontSize: 30 }}>
            $1,300 KE NEECHE · 2023 KE BAAD SABSE KAM
          </Chip>
        </Pop>
      </Card>
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const f = useLocal();
  const v = interpolate(f, [4, 34], [0, 3.9], { ...cl, easing: ease });
  const lev = fr(T.lev) - fr(T.s5);
  return (
    <AbsoluteFill>
      <Bg tint="#ffe3e8" />
      {/* falling red candles */}
      {Array.from({ length: 14 }).map((_, i) => {
        const x = 40 + random(`cx${i}`) * 1000;
        const sp = 9 + random(`cs${i}`) * 10;
        const y = ((f * sp + random(`cy${i}`) * 2200) % 2200) - 300;
        const hgt = 70 + random(`ch${i}`) * 130;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 34, height: hgt, borderRadius: 8, background: C.red, border: `4px solid ${C.ink}`, opacity: 0.22 }} />;
      })}
      <Head lines={[["24 GHANTE.", C.blue]]} size={124} top={300} width={960} />
      <Pop at={4} from={0.3} style={{ position: "absolute", left: 0, right: 0, top: 470, textAlign: "center" }}>
        <div style={{ fontFamily: "Anton", fontSize: 260, lineHeight: 1, ...Sticker(C.orange, 12) }}>${v.toFixed(1)}B</div>
        <div style={{ fontFamily: "Anton", fontSize: 92, marginTop: 6, ...Sticker(C.red, 8) }}>LIQUIDATED</div>
      </Pop>
      <Pop at={lev} from={0.5} style={{ position: "absolute", left: 60, right: 60, top: 880 }}>
        <div style={{ background: "#fff", borderRadius: 34, border: `5px solid ${C.ink}`, boxShadow: `0 10px 0 ${C.ink}`, padding: "22px 30px", fontFamily: "Inter", fontWeight: 900, fontSize: 40, color: C.ink, textAlign: "center" }}>
          UDHAAR ke trades = <span style={{ color: C.blue }}>LEVERAGE</span> → <span style={{ color: C.red }}>auto-sell</span>
        </div>
      </Pop>
    </AbsoluteFill>
  );
};

const S6: React.FC = () => {
  const f = useLocal();
  const z = fr(T.zero) - fr(T.s6);
  const zero = f >= z;
  const v = interpolate(f, [z, z + 10], [200000, 0], { ...cl, easing: easeIn });
  return (
    <AbsoluteFill>
      <Bg tint="#ffe6ea" />
      <Shake at={z} dur={14} amp={20}>
        <Head lines={[["DOST VICKY", C.blue], ["10x UDHAAR", C.orange]]} size={124} top={300} />
        {/* phone */}
        <Pop at={3} from={0.6} style={{ position: "absolute", left: 230, top: 590 }}>
          <div style={{ width: 620, height: 470, borderRadius: 60, background: C.ink, padding: 20, boxShadow: "0 30px 60px #13204a33" }}>
            <div style={{ height: "100%", borderRadius: 44, background: zero ? "#fff0f2" : "#f3f8ff", position: "relative", overflow: "hidden", padding: 36 }}>
              <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 30, color: "#13204a99", letterSpacing: 2 }}>VICKY · FUTURES ACCOUNT</div>
              <div style={{ fontFamily: "Anton", fontSize: 118, color: zero ? C.red : C.green, marginTop: 20 }}>{inr(v)}</div>
              <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 30, color: C.ink, marginTop: 6 }}>{zero ? "Position closed by exchange" : "BTC LONG · 10x leverage"}</div>
              {zero && (
                <svg viewBox="0 0 580 430" width={580} height={430} style={{ position: "absolute", left: 0, top: 0 }}>
                  <path d="M380 0 L330 120 L410 180 L300 300 L350 430 M330 120 L230 150 M300 300 L180 330" fill="none" stroke={C.ink} strokeWidth={5} strokeOpacity={0.55} />
                </svg>
              )}
            </div>
          </div>
        </Pop>
        <Stamp at={z + 2} text="LIQUIDATED" rot={-12} size={100} style={{ left: 150, top: 830 }} />
      </Shake>
    </AbsoluteFill>
  );
};

const S7: React.FC = () => {
  const f = useLocal();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - 2, fps, config: { damping: 9, stiffness: 160 } });
  return (
    <AbsoluteFill>
      <Bg tint="#e2f8ec" />
      <Head lines={[["ROHAN BACHA.", C.green], ["KAISE?", C.blue]]} size={130} top={300} width={960} />
      <div style={{ position: "absolute", right: 70, top: 300, scale: s, rotate: `${(1 - s) * 40}deg` }}>
        <svg viewBox="0 0 200 220" width={190} height={209}>
          <path d="M100 8 L188 40 L180 120 Q170 180 100 212 Q30 180 20 120 L12 40 Z" fill={C.green} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
          <path d="M60 112 L90 142 L146 80" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <Card at={8} style={{ top: 640 }}>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 34, color: C.orange, letterSpacing: 3 }}>ROHAN KA RULE</div>
        <div style={{ fontFamily: "Anton", fontSize: 92, lineHeight: 1.08, color: C.ink, marginTop: 10 }}>
          Sirf utna lagao, jitna <span style={{ color: C.red }}>KHO</span> sakte ho.
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 24 }}>
          <Chip color={C.blue}>No udhaar</Chip>
          <Chip color={C.green}>No panic</Chip>
        </div>
      </Card>
    </AbsoluteFill>
  );
};

const S8: React.FC = () => {
  const f = useLocal();
  const cta = fr(T.cta) - fr(T.s8);
  const a = interpolate(f, [12, 40], [0, 58], { ...cl, easing: ease });
  const b = interpolate(f, [16, 44], [0, 42], { ...cl, easing: ease });
  const Opt: React.FC<{ label: string; color: string; pct: number; at: number }> = ({ label, color, pct, at }) => (
    <Pop at={at} from={0.6}>
      <div style={{ position: "relative", height: 120, borderRadius: 32, border: `5px solid ${C.ink}`, boxShadow: `0 10px 0 ${C.ink}`, background: "#fff", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${pct}%`, background: color, opacity: 0.9 }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 34px", fontFamily: "Anton", fontSize: 66, color: C.ink }}>
          <span>{label}</span>
          <span style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 40 }}>?</span>
        </div>
      </div>
    </Pop>
  );
  return (
    <AbsoluteFill>
      <Bg />
      <Head lines={[["AAP HOTE", C.blue], ["TOH?", C.orange]]} size={140} top={300} width={960} />
      <div style={{ position: "absolute", left: 60, right: 60, top: 640, display: "flex", flexDirection: "column", gap: 34 }}>
        <Opt label="A) BUY THE DIP" color={C.orange} pct={a} at={6} />
        <Opt label="B) DOOR RAHO" color="#7fb0ff" pct={b} at={10} />
      </div>
      <Pop at={cta} from={0.4} style={{ position: "absolute", left: 60, top: 990 }}>
        <Chip color={C.red}>COMMENT KARO: A ya B</Chip>
      </Pop>
    </AbsoluteFill>
  );
};

const SHOTS: { t: number; C: React.FC; tr: Tr }[] = [
  { t: 0, C: S1, tr: "none" },
  { t: T.s2, C: S2, tr: "push" },
  { t: T.s3, C: S3, tr: "zoom" },
  { t: T.s4, C: S4, tr: "slice" },
  { t: T.s5, C: S5, tr: "glitch" },
  { t: T.s6, C: S6, tr: "push" },
  { t: T.s7, C: S7, tr: "wipeUp" },
  { t: T.s8, C: S8, tr: "zoom" },
];

/* ---------- avatar: pop-up (bottom-right, left of the IG buttons) and circle (top-right) ---------- */
const inCircle = (t: number) => CIRCLE.some(([a, b]) => t >= a && t < b);
const AvatarLayer: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  /* time since the current mode started */
  const edges = [0, ...CIRCLE.flat()].filter((e) => e <= t);
  const start = Math.max(...edges);
  const first = start === 0; // opening: Sid is already up, no circle to leave
  const since = f - fr(start);
  const circle = inCircle(t);
  const sp = spring({ frame: since, fps, config: { damping: 12, stiffness: 150, mass: 0.8 } });
  const out = interpolate(since, [0, 8], [1, 0], { ...cl, easing: easeIn }); // previous mode leaving
  const popK = circle ? out : first ? 1 : sp; // 1 = fully up
  const cirK = circle ? sp : first ? 0 : out;
  const lean = Math.sin(t * 1.3) * 1.2;
  const S = { sync: sync as LipSync, outfit: "navy" as const, bg: "none" as const, expr: exprAt };
  return (
    <>
      {popK > 0.01 && (
        <div style={{ position: "absolute", left: 425, top: 985 + (1 - popK) * 760, rotate: `${lean + (1 - popK) * 8}deg`, transformOrigin: "50% 100%", filter: "drop-shadow(0 20px 30px #13204a33)" }}>
          <SidAvatar {...S} width={640} id="sidPop" />
        </div>
      )}
      {cirK > 0.01 && (
        <div style={{ position: "absolute", left: 772, top: 196, width: 250, height: 250, scale: cirK, rotate: `${(1 - cirK) * -30}deg` }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: "50%", overflow: "hidden", border: `8px solid ${C.ink}`, background: `radial-gradient(circle at 40% 35%, #fff, #bcd7ff)`, boxShadow: `0 8px 0 ${C.ink}` }}>
            <div style={{ position: "absolute", left: -152, top: -232 }}>
              <SidAvatar {...S} width={540} id="sidCircle" />
            </div>
          </div>
          <div style={{ position: "absolute", left: 30, bottom: -18, padding: "4px 18px", borderRadius: 999, background: C.red, border: `4px solid ${C.ink}`, fontFamily: "Inter", fontWeight: 900, fontSize: 22, color: "#fff", letterSpacing: 2 }}>● LIVE</div>
        </div>
      )}
    </>
  );
};

/* ---------- captions (one line, above the avatar's head) ---------- */
type W = { w: string; s: number; e: number; end: boolean; comma: boolean };
const WORDS = words as W[];
const CHUNKS: W[][] = (() => {
  const o: W[][] = [];
  let cur: W[] = [];
  for (const w of WORDS) {
    cur.push(w);
    if (w.end || w.comma || cur.length >= 3) {
      o.push(cur);
      cur = [];
    }
  }
  if (cur.length) o.push(cur);
  return o;
})();
const HL = (w: string) => (/₹|\$|%|\d/.test(w) ? C.orange : /gira|zero|udhaar|neeche|saaf|kho/i.test(w) ? C.red : /Bitcoin|Ethereum|Rohan|Vicky|December/i.test(w) ? C.blue : /bacha|dip/i.test(w) ? C.green : C.purple);
const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const idx = CHUNKS.findIndex((c, i) => {
    const next = CHUNKS[i + 1];
    return t >= c[0].s - 0.05 && t < (next ? next[0].s - 0.05 : c[c.length - 1].e + 0.8);
  });
  if (idx < 0) return null;
  const chunk = CHUNKS[idx];
  const sf = (chunk[0].s - 0.05) * fps;
  const k = interpolate(f, [sf, sf + 5], [0, 1], { ...cl, easing: ease });
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: 1092, display: "flex", justifyContent: "center", gap: 12, translate: `0 ${(1 - k) * 24}px`, opacity: k }}>
      {chunk.map((w, i) => {
        const active = t >= w.s - 0.03 && t <= w.e + 0.06;
        const col = HL(w.w);
        return (
          <span
            key={i}
            style={{
              fontFamily: "Inter",
              fontWeight: 900,
              fontSize: 62,
              padding: "2px 16px 6px",
              borderRadius: 18,
              whiteSpace: "nowrap",
              color: active ? "#fff" : C.ink,
              background: active ? col : "#ffffffd9",
              border: `4px solid ${C.ink}`,
              boxShadow: `0 6px 0 ${C.ink}`,
              scale: active ? 1.08 : 1,
              rotate: active ? "-2deg" : "0deg",
              display: "inline-block",
            }}
          >
            {w.w}
          </span>
        );
      })}
    </div>
  );
};

/* ---------- brand + news chip (every frame) ---------- */
const Hud: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const blink = Math.floor(f / 15) % 2 === 0;
  return (
    <>
      <div style={{ position: "absolute", top: 196, left: 60, display: "flex", alignItems: "center", gap: 12, padding: "8px 24px 8px 8px", borderRadius: 999, background: "#fff", border: `4px solid ${C.ink}`, boxShadow: `0 6px 0 ${C.ink}` }}>
        <div style={{ width: 48, height: 48, borderRadius: 24, background: C.orange, border: `3px solid ${C.ink}`, color: "#fff", fontFamily: "Anton", fontSize: 30, display: "flex", alignItems: "center", justifyContent: "center" }}>₹</div>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 32, color: C.ink }}>@mintwithsid</div>
      </div>
      <div style={{ position: "absolute", top: 202, left: 420, display: "flex", alignItems: "center", gap: 10, padding: "10px 20px", borderRadius: 999, background: C.blue, border: `4px solid ${C.ink}`, fontFamily: "Inter", fontWeight: 900, fontSize: 24, color: "#fff", letterSpacing: 2 }}>
        <span style={{ width: 14, height: 14, borderRadius: 7, background: blink ? C.yellow : "#ffffff55" }} />
        CRYPTO NEWS · 5 DEC
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, height: 8, width: `${(f / durationInFrames) * 100}%`, background: `linear-gradient(90deg, ${C.orange}, ${C.blue})` }} />
      <div style={{ position: "absolute", left: 60, top: 1236, fontFamily: "Inter", fontWeight: 800, fontSize: 21, color: "#13204a88", width: 380, lineHeight: 1.3 }}>
        Kirdaar kalpanik, daam asli (Twelve Data). Not financial advice; crypto is high-risk.
      </div>
    </>
  );
};

type Cue = [number, string, number];
const CUES: Cue[] = [
  [0, "sip/braam", 0.45], [0.05, "sfx/pop", 0.5], [0.2, "sfx/whoosh", 0.35],
  [T.drop, "sfx/impact", 0.55], [T.drop, "sip/counter", 0.35], [T.drop + 0.27, "sfx/stamp", 0.65],
  [T.s2 - 0.1, "sfx/whoosh", 0.35], [T.s2 + 0.3, "sip/notif", 0.45], [T.s2 + 0.65, "sip/notif", 0.4], [T.s2 + 1.0, "sip/notif", 0.4], [T.s2 + 0.2, "sip/heartbeat", 0.4],
  [T.s3 - 0.1, "sfx/whoosh", 0.4], [T.s3 + 0.1, "sfx/pop", 0.45], [T.s3 + 0.2, "sip/riser", 0.3], [T.two, "sfx/impact", 0.55], [T.two, "sfx/stamp", 0.5],
  [T.s4 - 0.1, "sfx/whoosh", 0.35], [T.s4 + 0.2, "sip/counter", 0.3],
  [T.s5 - 0.1, "sfx/glitch", 0.45], [T.s5 + 0.15, "sip/braam", 0.4], [T.s5 + 0.2, "sip/counter", 0.35], [T.lev, "sfx/pop", 0.45],
  [T.s6 - 0.1, "sfx/whoosh", 0.35], [T.s6 + 0.1, "sfx/pop", 0.45], [T.zero, "sfx/glitch", 0.45], [T.zero + 0.07, "sfx/stamp", 0.7],
  [T.s7 - 0.1, "sfx/whoosh", 0.35], [T.s7 + 0.1, "sip/shimmer", 0.5], [T.s7 + 0.3, "sfx/cash", 0.35],
  [T.s8 - 0.1, "sfx/whoosh", 0.35], [T.s8 + 0.2, "sfx/pop", 0.45], [T.s8 + 0.35, "sfx/pop", 0.45], [T.cta, "sip/notif", 0.45],
  /* avatar entrances */
  ...CIRCLE.flatMap(([a, b]): Cue[] => [[a + 0.05, "sfx/pop", 0.4], [b + 0.05, "sfx/pop", 0.4]]),
];

export const CryptoReel: React.FC = () => (
  <AbsoluteFill style={{ background: C.cream }}>
    {SHOTS.map((s, i) => {
      const next = SHOTS[i + 1]?.t ?? END;
      return (
        <Sequence key={i} from={fr(s.t)} durationInFrames={fr(next) - fr(s.t) + (SHOTS[i + 1] ? TR_FRAMES : 0)} name={`S${i + 1}`}>
          <Enter tr={s.tr} color={C.orange}>
            <s.C />
          </Enter>
        </Sequence>
      );
    })}
    <AvatarLayer />
    <Captions />
    <Hud />
    <Audio src={staticFile("crypto/voiceover.mp3")} />
    <Audio src={staticFile("sip/score.mp3")} volume={(f) => interpolate(f, [0, 10, TOTAL - 30, TOTAL], [0, 0.12, 0.12, 0], cl)} />
    {CUES.map(([t, file, v], i) => (
      <Sequence key={`c${i}`} from={Math.max(0, fr(t))} durationInFrames={fr(4)} layout="none">
        <Audio src={staticFile(`${file}.mp3`)} volume={v} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

export const CryptoComposition = () => <Composition id="CryptoReel" component={CryptoReel} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />;
