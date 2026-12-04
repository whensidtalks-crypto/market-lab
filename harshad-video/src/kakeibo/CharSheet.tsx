/* Character style samples for the Kakeibo story. Pick one style. */
import React from "react";
import { AbsoluteFill } from "remotion";
import { Dude } from "../sip/parts";

const INK = "#141414";
const sk = (w = 6) => ({ stroke: INK, strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });

/* ---------- B: bold-outline comic ---------- */
const ComicRohan: React.FC = () => (
  <svg viewBox="0 0 300 420" width={235}>
    <path d="M40 420 L52 290 Q150 248 248 290 L260 420 Z" fill="#3f8f5a" {...sk()} />
    <path d="M200 280 Q236 292 244 300 L252 420 L206 420 Z" fill="#2f6e44" />
    <path d="M118 262 L150 304 L182 262" fill="#e8e8e8" {...sk(5)} />
    <rect x={128} y={232} width={44} height={40} fill="#e9b48a" {...sk(5)} />
    <ellipse cx={150} cy={158} rx={74} ry={84} fill="#f2c39b" {...sk()} />
    <path d="M196 120 Q222 170 200 226 Q186 236 176 238 Q206 190 196 120 Z" fill="#e0a97f" />
    <ellipse cx={76} cy={168} rx={12} ry={20} fill="#f2c39b" {...sk(5)} />
    <ellipse cx={224} cy={168} rx={12} ry={20} fill="#f2c39b" {...sk(5)} />
    <path d="M76 150 Q70 70 150 66 Q232 66 226 150 Q214 104 180 100 Q150 118 112 104 Q88 112 76 150 Z" fill="#6b4226" {...sk()} />
    <path d="M110 140 Q124 132 138 140" fill="none" {...sk(6)} />
    <path d="M162 140 Q176 132 190 140" fill="none" {...sk(6)} />
    <ellipse cx={124} cy={164} rx={13} ry={15} fill="#fff" {...sk(4)} />
    <ellipse cx={176} cy={164} rx={13} ry={15} fill="#fff" {...sk(4)} />
    <circle cx={126} cy={168} r={7} fill={INK} />
    <circle cx={178} cy={168} r={7} fill={INK} />
    <path d="M150 178 Q156 196 146 198" fill="none" {...sk(4)} />
    <path d="M126 214 Q150 202 174 216" fill="none" {...sk(5)} />
    {/* arms + empty wallet */}
    <path d="M64 330 Q90 380 130 372" fill="none" stroke="#3f8f5a" strokeWidth={34} strokeLinecap="round" />
    <path d="M64 330 Q90 380 130 372" fill="none" {...sk(4)} strokeOpacity={0} />
    <path d="M236 330 Q210 380 170 372" fill="none" stroke="#3f8f5a" strokeWidth={34} strokeLinecap="round" />
    <path d="M112 344 L188 344 L196 398 L104 398 Z" fill="#7a4a2a" {...sk(5)} />
    <path d="M112 344 Q150 372 188 344" fill="#5c3418" {...sk(4)} />
    <circle cx={110} cy={378} r={16} fill="#f2c39b" {...sk(5)} />
    <circle cx={190} cy={378} r={16} fill="#f2c39b" {...sk(5)} />
  </svg>
);
const ComicTanaka: React.FC = () => (
  <svg viewBox="0 0 300 420" width={235}>
    <path d="M40 420 L52 290 Q150 248 248 290 L260 420 Z" fill="#2c3e66" {...sk()} />
    <path d="M150 276 L150 420" {...sk(5)} />
    {[320, 360, 400].map((y) => <circle key={y} cx={164} cy={y} r={6} fill="#d9c39a" {...sk(3)} />)}
    <path d="M120 266 L150 300 L180 266" fill="#f4f1e8" {...sk(5)} />
    <rect x={128} y={232} width={44} height={40} fill="#e6c09a" {...sk(5)} />
    <ellipse cx={150} cy={160} rx={72} ry={82} fill="#f0cfa8" {...sk()} />
    <ellipse cx={78} cy={170} rx={12} ry={20} fill="#f0cfa8" {...sk(5)} />
    <ellipse cx={222} cy={170} rx={12} ry={20} fill="#f0cfa8" {...sk(5)} />
    <path d="M80 160 Q74 106 104 92 Q96 130 98 160 Z" fill="#cfcfd4" {...sk(5)} />
    <path d="M220 160 Q226 106 196 92 Q204 130 202 160 Z" fill="#cfcfd4" {...sk(5)} />
    <path d="M108 86 Q150 70 192 86" fill="none" stroke="#cfcfd4" strokeWidth={8} strokeLinecap="round" />
    <path d="M108 140 L138 136" {...sk(6)} />
    <path d="M162 136 L192 140" {...sk(6)} />
    <circle cx={124} cy={166} r={20} fill="#ffffff55" {...sk(5)} />
    <circle cx={176} cy={166} r={20} fill="#ffffff55" {...sk(5)} />
    <path d="M144 166 L156 166" {...sk(5)} />
    <path d="M116 168 Q124 160 132 168" fill="none" {...sk(5)} />
    <path d="M168 168 Q176 160 184 168" fill="none" {...sk(5)} />
    <path d="M122 206 Q150 196 178 206 Q164 214 150 210 Q136 214 122 206 Z" fill="#cfcfd4" {...sk(4)} />
    <path d="M132 222 Q150 234 168 222" fill="none" {...sk(5)} />
    {/* notebook */}
    <path d="M64 330 Q90 380 120 370" fill="none" stroke="#2c3e66" strokeWidth={34} strokeLinecap="round" />
    <path d="M236 330 Q210 380 180 370" fill="none" stroke="#2c3e66" strokeWidth={34} strokeLinecap="round" />
    <rect x={96} y={326} width={108} height={80} rx={6} fill="#f6e7c8" {...sk(5)} />
    <text x={150} y={372} textAnchor="middle" fontFamily="Anton" fontSize={22} fill="#b3261e">KAKEIBO</text>
    <circle cx={102} cy={380} r={16} fill="#f0cfa8" {...sk(5)} />
    <circle cx={198} cy={380} r={16} fill="#f0cfa8" {...sk(5)} />
  </svg>
);

/* ---------- C: chibi / anime ---------- */
const ChibiEyes: React.FC<{ y?: number }> = ({ y = 168 }) => (
  <>
    {[110, 190].map((x) => (
      <g key={x}>
        <ellipse cx={x} cy={y} rx={22} ry={30} fill="#2a1a3a" />
        <ellipse cx={x} cy={y + 8} rx={16} ry={18} fill="#6b4bb8" />
        <circle cx={x - 7} cy={y - 10} r={8} fill="#fff" />
        <circle cx={x + 8} cy={y + 12} r={4} fill="#fff" />
      </g>
    ))}
    <ellipse cx={86} cy={206} rx={16} ry={9} fill="#ff8fa3" opacity={0.6} />
    <ellipse cx={214} cy={206} rx={16} ry={9} fill="#ff8fa3" opacity={0.6} />
  </>
);
const ChibiPriya: React.FC = () => (
  <svg viewBox="0 0 300 420" width={235}>
    <path d="M232 110 Q290 150 262 250 Q250 200 226 170 Z" fill="#2b1d1d" />
    <rect x={92} y={262} width={116} height={120} rx={46} fill="#ff7a59" />
    <rect x={118} y={380} width={26} height={34} rx={10} fill="#3b3b5c" />
    <rect x={156} y={380} width={26} height={34} rx={10} fill="#3b3b5c" />
    <circle cx={150} cy={160} r={112} fill="#f6d2b2" />
    <path d="M38 170 Q30 40 150 40 Q270 40 262 170 Q250 110 220 96 Q200 130 150 118 Q110 132 86 100 Q52 120 38 170 Z" fill="#2b1d1d" />
    <ChibiEyes />
    <path d="M136 226 Q150 238 164 226" fill="none" stroke="#7a2e2e" strokeWidth={5} strokeLinecap="round" />
    <circle cx={238} cy={104} r={14} fill="#ff4d6d" />
    <rect x={64} y={290} width={40} height={24} rx={12} fill="#f6d2b2" />
    <rect x={190} y={300} width={70} height={52} rx={8} fill="#2fd4ff" transform="rotate(-12 225 326)" />
    <text x={226} y={334} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={16} fill="#0b1020" transform="rotate(-12 225 326)">SALE!</text>
  </svg>
);
const ChibiHana: React.FC = () => (
  <svg viewBox="0 0 300 420" width={235}>
    <path d="M92 300 Q150 250 208 300 L214 400 L86 400 Z" fill="#8c3b4a" />
    <path d="M112 270 L150 330 L188 270" fill="none" stroke="#f4efe4" strokeWidth={12} />
    <rect x={88} y={336} width={124} height={26} fill="#e8b84a" />
    <circle cx={150} cy={166} r={108} fill="#f1d3b5" />
    <circle cx={150} cy={44} r={36} fill="#d9d9de" />
    <path d="M46 176 Q40 64 150 58 Q260 64 254 176 Q240 110 150 100 Q60 110 46 176 Z" fill="#d9d9de" />
    <rect x={142} y={14} width={50} height={8} rx={4} fill="#8c3b4a" transform="rotate(-20 167 18)" />
    <circle cx={110} cy={172} r={30} fill="none" stroke="#5a3a1a" strokeWidth={6} />
    <circle cx={190} cy={172} r={30} fill="none" stroke="#5a3a1a" strokeWidth={6} />
    <path d="M140 172 L160 172" stroke="#5a3a1a" strokeWidth={6} />
    <path d="M96 174 Q110 162 124 174" fill="none" stroke="#2a1a3a" strokeWidth={6} strokeLinecap="round" />
    <path d="M176 174 Q190 162 204 174" fill="none" stroke="#2a1a3a" strokeWidth={6} strokeLinecap="round" />
    <ellipse cx={80} cy={214} rx={16} ry={9} fill="#ff8fa3" opacity={0.5} />
    <ellipse cx={220} cy={214} rx={16} ry={9} fill="#ff8fa3" opacity={0.5} />
    <path d="M128 230 Q150 248 172 230" fill="none" stroke="#7a2e2e" strokeWidth={5} strokeLinecap="round" />
    <rect x={56} y={300} width={70} height={56} rx={6} fill="#f6e7c8" stroke="#5a3a1a" strokeWidth={4} transform="rotate(10 91 328)" />
    <text x={91} y={334} textAnchor="middle" fontFamily="Anton" fontSize={15} fill="#b3261e" transform="rotate(10 91 328)">KAKEIBO</text>
  </svg>
);

/* ---------- D: geometric flat (no outlines, pastel) ---------- */
const Geo: React.FC<{ shirt: string; hair: string; skin: string; old?: boolean; prop: "phone" | "book" }> = ({ shirt, hair, skin, old, prop }) => (
  <svg viewBox="0 0 300 420" width={235}>
    <ellipse cx={170} cy={410} rx={110} ry={12} fill="#00000022" />
    <path d="M90 410 L104 270 Q150 250 196 270 L210 410 Z" fill={shirt} />
    <path d="M150 262 L196 270 L210 410 L150 410 Z" fill="#00000014" />
    <rect x={136} y={224} width={28} height={40} fill={skin} />
    <circle cx={150} cy={170} r={64} fill={skin} />
    {old ? (
      <path d="M86 170 A64 64 0 0 1 214 170 L214 150 Q150 96 86 150 Z" fill={hair} />
    ) : (
      <path d="M84 176 A66 66 0 0 1 216 160 L190 140 L120 150 Z" fill={hair} />
    )}
    {old && <circle cx={150} cy={96} r={22} fill={hair} />}
    <circle cx={128} cy={176} r={6} fill="#2b2b3a" />
    <circle cx={172} cy={176} r={6} fill="#2b2b3a" />
    <path d="M136 204 Q150 212 164 204" fill="none" stroke="#2b2b3a" strokeWidth={5} strokeLinecap="round" />
    <rect x={70} y={290} width={24} height={90} rx={12} fill={shirt} transform="rotate(-18 82 290)" />
    {prop === "phone" ? (
      <rect x={196} y={300} width={44} height={74} rx={10} fill="#2b2b3a" transform="rotate(14 218 337)" />
    ) : (
      <rect x={180} y={306} width={74} height={56} rx={6} fill="#f6e7c8" transform="rotate(-8 217 334)" />
    )}
    <rect x={190} y={286} width={24} height={70} rx={12} fill={shirt} transform="rotate(24 202 286)" />
  </svg>
);

const Panel: React.FC<{ code: string; name: string; desc: string; bg: string; children: React.ReactNode; names: [string, string] }> = ({ code, name, desc, bg, children, names }) => (
  <div style={{ width: 440, height: 860, borderRadius: 32, background: bg, border: "3px solid #ffffff22", padding: "26px 20px", display: "flex", flexDirection: "column", alignItems: "center", boxShadow: "0 30px 60px #0008", overflow: "hidden" }}>
    <div style={{ width: 84, height: 84, borderRadius: 42, background: "#ffd24a", color: "#0b1020", fontFamily: "Anton", fontSize: 54, display: "flex", alignItems: "center", justifyContent: "center" }}>{code}</div>
    <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 36, color: "#fff", marginTop: 14, textAlign: "center" }}>{name}</div>
    <div style={{ fontFamily: "Inter", fontWeight: 600, fontSize: 22, color: "#ffffffbb", marginTop: 8, textAlign: "center", height: 90 }}>{desc}</div>
    <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", flex: 1, gap: 0, marginLeft: -20, marginRight: -20 }}>{children}</div>
    <div style={{ display: "flex", justifyContent: "space-around", width: "100%", fontFamily: "Inter", fontWeight: 800, fontSize: 24, color: "#fff", paddingTop: 12, position: "relative", zIndex: 2 }}>
      <span>{names[0]}</span>
      <span>{names[1]}</span>
    </div>
  </div>
);

export const CharSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 0%, #1d2547, #070b17 70%)", alignItems: "center" }}>
    <div style={{ fontFamily: "Anton", fontSize: 72, color: "#fff", marginTop: 34, letterSpacing: 2 }}>
      CHARACTER STYLE <span style={{ color: "#ffd24a" }}>OPTIONS</span>
    </div>
    <div style={{ fontFamily: "Inter", fontWeight: 700, fontSize: 26, color: "#ffffffaa", marginBottom: 26 }}>Kakeibo story: the overspender + the Japanese mentor</div>
    <div style={{ display: "flex", gap: 30 }}>
      <Panel code="A" name="Flat Minimal" desc="Your current channel style (Rahul & Aman). Smooth to animate, moods & blinking ready." bg="linear-gradient(180deg,#14305a,#0c1a33)" names={["Aman", "Rahul (old)"]}>
        <Dude who="aman" mood="worried" size={225} noBlink />
        <Dude who="rahul" old mood="happy" size={225} noBlink />
      </Panel>
      <Panel code="B" name="Bold Comic" desc="Thick black outlines + shading, like the reference video's thumbnail. Most 'viral' look." bg="linear-gradient(180deg,#5a3a14,#2a1a08)" names={["Rohan", "Tanaka-san"]}>
        <ComicRohan />
        <ComicTanaka />
      </Panel>
      <Panel code="C" name="Chibi Anime" desc="Big head, big shiny eyes. Cute & Japanese-themed, very shareable on Reels." bg="linear-gradient(180deg,#4a1d4f,#22102a)" names={["Priya", "Hana Dadi"]}>
        <ChibiPriya />
        <ChibiHana />
      </Panel>
      <Panel code="D" name="Geometric Pastel" desc="Clean shapes, no outlines, soft shadows. Premium explainer / Notion-like feel." bg="linear-gradient(180deg,#1f4a48,#0e2423)" names={["Riya", "Kenji-san"]}>
        <Geo shirt="#ff9f80" hair="#3a2a2a" skin="#f2c6a0" prop="phone" />
        <Geo shirt="#7fb7d9" hair="#e8e8ee" skin="#efd0ad" old prop="book" />
      </Panel>
    </div>
  </AbsoluteFill>
);
