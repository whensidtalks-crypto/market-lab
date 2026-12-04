/* Historical art kit: parchment world, coins, silhouettes, treasury. */
import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";

export const SEPIA = { ink: "#2b1a0e", paper: "#f1dfb6", paper2: "#d9bd84", gold: "#e8b445", silver: "#d9dde3", copper: "#c56a32", red: "#a8321f" };

/* warm parchment / dusk sky backdrop */
export const Parchment: React.FC<{ dusk?: boolean; dark?: number }> = ({ dusk, dark = 0 }) => (
  <AbsoluteFill>
    <AbsoluteFill
      style={{
        background: dusk
          ? "linear-gradient(180deg,#3b1d2e 0%,#a3442c 45%,#f0a64a 72%,#f6d39a 100%)"
          : `radial-gradient(ellipse at 50% 40%, ${SEPIA.paper} 0%, ${SEPIA.paper2} 70%, #a88450 100%)`,
      }}
    />
    {!dusk && <AbsoluteFill style={{ backgroundImage: "repeating-radial-gradient(circle at 30% 20%, #00000006 0 2px, transparent 2px 7px)", mixBlendMode: "multiply" }} />}
    <AbsoluteFill style={{ boxShadow: "inset 0 0 240px #3a200c", opacity: 0.8 }} />
    {dark > 0 && <AbsoluteFill style={{ background: `rgba(20,8,2,${dark})` }} />}
  </AbsoluteFill>
);

/* coin with embossed geometric design */
export const Coin: React.FC<{ kind: "silver" | "copper" | "gold" | "rupee"; size?: number; fake?: boolean; spin?: number }> = ({ kind, size = 120, fake, spin = 0 }) => {
  const base = kind === "silver" ? SEPIA.silver : kind === "copper" ? SEPIA.copper : kind === "gold" ? SEPIA.gold : "#cfd6dc";
  const id = `c${kind}${size}${fake ? "f" : ""}`;
  const sx = Math.cos(spin);
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ transform: `scaleX(${Math.abs(sx) < 0.08 ? 0.08 : sx})`, overflow: "visible" }}>
      <defs>
        <radialGradient id={id} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="0.25" stopColor={base} />
          <stop offset="1" stopColor={base} stopOpacity="1" />
        </radialGradient>
      </defs>
      <circle cx={50} cy={52} r={46} fill="#00000040" />
      <circle cx={50} cy={50} r={46} fill={`url(#${id})`} stroke="#00000055" strokeWidth={2} />
      <circle cx={50} cy={50} r={38} fill="none" stroke="#0000003a" strokeWidth={2} strokeDasharray={fake ? "6 5" : "2 4"} />
      {kind === "rupee" ? (
        <text x={50} y={64} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={42} fill="#00000055">₹</text>
      ) : (
        <g fill="none" stroke="#00000050" strokeWidth={3}>
          <path d="M50 26 L72 50 L50 74 L28 50 Z" />
          <circle cx={50} cy={50} r={8} />
        </g>
      )}
      {fake && <path d="M30 30 L44 46 L38 54 L56 70" stroke="#3a1a0a" strokeWidth={2.5} fill="none" opacity={0.7} />}
      <ellipse cx={36} cy={30} rx={14} ry={7} fill="#fff" opacity={0.35} transform="rotate(-30 36 30)" />
    </svg>
  );
};

/* Delhi skyline silhouette (fort walls, domes, a tall fluted minaret) */
export const Skyline: React.FC<{ color?: string; y?: number }> = ({ color = "#2b1408", y = 640 }) => (
  <svg viewBox="0 0 1920 440" width={1920} height={440} style={{ position: "absolute", left: 0, top: y }}>
    <g fill={color}>
      <rect x={0} y={250} width={1920} height={190} />
      {[...Array(48)].map((_, i) => (
        <rect key={i} x={i * 40} y={232} width={22} height={20} />
      ))}
      <path d="M260 250 L260 160 Q330 70 400 160 L400 250 Z" />
      <rect x={322} y={52} width={16} height={40} />
      <path d="M1180 250 L1180 140 Q1290 20 1400 140 L1400 250 Z" />
      <rect x={1282} y={10} width={16} height={50} />
      <path d="M760 250 L760 190 Q810 130 860 190 L860 250 Z" />
      {/* minaret */}
      <path d="M1600 250 L1612 -40 L1648 -40 L1660 250 Z" />
      {[40, 110, 180].map((yy) => (
        <rect key={yy} x={1596} y={yy} width={68} height={10} rx={3} />
      ))}
      <path d="M1610 -40 Q1630 -80 1650 -40 Z" />
      {[540, 600, 980, 1040].map((x) => (
        <rect key={x} x={x} y={170} width={30} height={80} />
      ))}
    </g>
  </svg>
);

/* the Sultan: dark silhouette on a throne, no facial detail */
export const SultanSilhouette: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  const f = useCurrentFrame();
  return (
    <svg viewBox="0 0 400 520" width={400 * scale} height={520 * scale} style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id="halo" cx="0.5" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={200} cy={200} rx={230} ry={230} fill="url(#halo)" opacity={0.75 + Math.sin(f / 20) * 0.1} />
      {/* throne */}
      <path d="M70 520 L70 170 Q200 40 330 170 L330 520 Z" fill="#5c2a12" />
      <path d="M90 520 L90 190 Q200 80 310 190 L310 520 Z" fill="#7a3a1a" />
      <g fill="#e8b445">
        {[...Array(9)].map((_, i) => (
          <circle key={i} cx={200 + 120 * Math.cos(Math.PI + (i * Math.PI) / 8)} cy={190 + 110 * Math.sin(Math.PI + (i * Math.PI) / 8)} r={6} />
        ))}
      </g>
      {/* figure */}
      <g fill="#1a0c05">
        <ellipse cx={200} cy={130} rx={46} ry={36} />
        <path d="M156 130 Q200 70 244 130 Z" />
        <circle cx={200} cy={86} r={8} fill="#e8b445" />
        <path d="M200 92 Q214 70 206 56" stroke="#e8b445" strokeWidth={4} fill="none" />
        <circle cx={200} cy={170} r={36} />
        <path d="M120 520 L130 260 Q140 214 200 206 Q260 214 270 260 L280 520 Z" />
        <path d="M130 300 Q110 380 150 400 L170 390 Q150 360 160 310 Z" />
        <path d="M270 300 Q300 360 250 392 L232 380 Q264 352 248 310 Z" />
      </g>
      <path d="M140 380 L260 380" stroke="#e8b445" strokeWidth={6} />
    </svg>
  );
};

/* royal decree scroll */
export const Farmaan: React.FC<{ open: number; children: React.ReactNode; w?: number }> = ({ open, children, w = 620 }) => (
  <div style={{ width: w, position: "relative" }}>
    <div style={{ height: 34, borderRadius: 17, background: "linear-gradient(180deg,#8a5a2a,#4a2a10)", boxShadow: "0 8px 20px #0007" }} />
    <div style={{ height: 380 * open, overflow: "hidden", margin: "0 22px", background: `linear-gradient(90deg,#d9bd84,${SEPIA.paper},#d9bd84)`, boxShadow: "inset 0 0 40px #8a5a2a88" }}>
      <div style={{ padding: "34px 40px", textAlign: "center", fontFamily: "Inter", color: SEPIA.ink }}>{children}</div>
    </div>
    <div style={{ height: 34, borderRadius: 17, background: "linear-gradient(180deg,#8a5a2a,#4a2a10)", boxShadow: "0 8px 20px #0007" }} />
  </div>
);

/* a karigar hammering at an anvil (silhouette), sparks fly on each hit */
export const Karigar: React.FC<{ scale?: number; phase?: number }> = ({ scale = 1, phase = 0 }) => {
  const f = useCurrentFrame() + phase;
  const cyc = (f % 18) / 18;
  const arm = cyc < 0.55 ? interpolate(cyc, [0, 0.55], [-70, 10]) : interpolate(cyc, [0.55, 1], [10, -70]);
  const hit = cyc > 0.5 && cyc < 0.7;
  return (
    <svg viewBox="0 0 360 360" width={360 * scale} height={360 * scale} style={{ overflow: "visible" }}>
      <ellipse cx={240} cy={300} rx={90} ry={60} fill="#ff8a2a" opacity={0.25 + (hit ? 0.25 : 0)} />
      <g fill="#1a0c05">
        <circle cx={120} cy={120} r={30} />
        <path d="M70 330 L86 190 Q120 160 154 190 L170 330 Z" />
        <path d="M84 120 Q120 80 156 112 Z" />
        <g transform={`rotate(${arm} 150 190)`}>
          <path d="M150 182 L248 182 L248 196 L150 196 Z" />
          <rect x={236} y={162} width={22} height={54} rx={4} fill="#3a2010" />
        </g>
        {/* anvil */}
        <path d="M200 290 L300 290 L280 270 L320 250 L180 250 L210 270 Z" />
        <rect x={220} y={290} width={60} height={50} />
      </g>
      <circle cx={260} cy={246} r={10} fill="#d9874a" />
      {hit &&
        [...Array(9)].map((_, i) => {
          const a = -Math.PI / 2 + (random(`s${i}${Math.floor(f / 18)}`) - 0.5) * 2.4;
          const d = 30 + random(`d${i}${Math.floor(f / 18)}`) * 60;
          return <circle key={i} cx={260 + Math.cos(a) * d} cy={246 + Math.sin(a) * d} r={3} fill="#ffd27a" />;
        })}
    </svg>
  );
};

/* a small house with a glowing window; a coin pops from its roof */
export const House: React.FC<{ x: number; y: number; pop: number; w?: number }> = ({ x, y, pop, w = 170 }) => {
  const f = useCurrentFrame();
  const k = Math.max(0, Math.min(1, pop));
  const bob = Math.sin((f + x) / 9) * 6;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w }}>
      <svg viewBox="0 0 170 170" width={w} height={w}>
        <path d="M10 80 L85 20 L160 80 Z" fill="#5c2a12" />
        <rect x={22} y={78} width={126} height={92} fill="#8a5232" />
        <rect x={70} y={112} width={30} height={58} fill="#3a1a0a" />
        <rect x={34} y={96} width={26} height={24} fill="#ffb347" opacity={0.6 + Math.sin((f + x) / 5) * 0.4} />
        <rect x={110} y={96} width={26} height={24} fill="#ffb347" opacity={0.6 + Math.cos((f + x) / 6) * 0.4} />
        <rect x={118} y={26} width={18} height={40} fill="#5c2a12" />
      </svg>
      <div style={{ position: "absolute", left: w / 2 - 34, top: -60 - k * 40 + bob, opacity: k, scale: 0.4 + 0.6 * k }}>
        <Coin kind="copper" size={68} fake spin={f / 8 + x} />
      </div>
    </div>
  );
};

/* treasury vault: a pile of gold and silver that drains with `level` (1 full -> 0 empty) */
export const Vault: React.FC<{ level: number; w?: number }> = ({ level, w = 640 }) => {
  const rows = 7;
  const show = Math.round(level * rows * 9);
  let n = 0;
  return (
    <div style={{ width: w, height: w * 0.75, position: "relative", borderRadius: 30, background: "linear-gradient(180deg,#3a2010,#1a0c05)", border: "10px solid #7a4a1a", boxShadow: "inset 0 0 60px #000, 0 30px 60px #000a", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 16, textAlign: "center", fontFamily: "Anton", fontSize: 46, letterSpacing: 6, color: SEPIA.gold }}>SHAHI KHAZANA</div>
      <div style={{ position: "absolute", left: 30, right: 30, bottom: 20 }}>
        {[...Array(rows)].map((_, r) => (
          <div key={r} style={{ display: "flex", justifyContent: "center", marginTop: -34 }}>
            {[...Array(9 - Math.floor(r / 2))].map((__, c) => {
              n++;
              const visible = n <= show;
              return (
                <div key={c} style={{ opacity: visible ? 1 : 0, marginLeft: -14 }}>
                  <Coin kind={(r + c) % 3 === 0 ? "silver" : "gold"} size={78} />
                </div>
              );
            })}
          </div>
        )).reverse()}
      </div>
    </div>
  );
};

/* rubber stamp */
export const Stamp: React.FC<{ k: number; text: string; color?: string; rot?: number; size?: number }> = ({ k, text, color = SEPIA.red, rot = -12, size = 120 }) => (
  <div
    style={{
      fontFamily: "Anton",
      fontSize: size,
      color,
      border: `${size * 0.08}px solid ${color}`,
      borderRadius: size * 0.15,
      padding: `0 ${size * 0.25}px`,
      rotate: `${rot}deg`,
      scale: 2.4 - 1.4 * k,
      opacity: k,
      letterSpacing: 4,
      mixBlendMode: "multiply",
      lineHeight: 1.15,
      whiteSpace: "nowrap",
    }}
  >
    {text}
  </div>
);
