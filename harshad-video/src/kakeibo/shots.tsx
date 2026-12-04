/* Shots for the Kakeibo story. Times are absolute voiceover seconds (see captions.json). */
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Backdrop, Burst, Camera, cl, ease, Glass, Kinetic, LightLeak, Odometer, P, Pill, Tr, useAt, useSpring } from "../sip/fx";
import { LineChart, Phone } from "../sip/parts";
import { Actor, Bubble, IndiaRoom, JapanRoom, useNow } from "./sets";

/* palette for the 4 boxes */
export const K = { need: "#2fd4ff", want: "#ff4f7b", cult: "#9b6bff", unex: "#ff9f1c", save: "#22e07a" };

const Appear: React.FC<{ t: number; children: React.ReactNode; style?: React.CSSProperties; dy?: number; dx?: number; sc?: number }> = ({ t, children, style, dy = 50, dx = 0, sc = 0.9 }) => {
  const at = useAt();
  const s = useSpring(at(t));
  return (
    <div style={{ position: "absolute", opacity: Math.min(1, s * 1.5), translate: `${(1 - s) * dx}px ${(1 - s) * dy}px`, scale: sc + (1 - sc) * s, filter: `blur(${(1 - Math.min(1, s)) * 8}px)`, ...style }}>
      {children}
    </div>
  );
};
const useRamp = (a: number, b: number, from = 0, to = 1) => {
  const at = useAt();
  const f = useCurrentFrame();
  return interpolate(f, [at(a), at(b)], [from, to], { ...cl, easing: ease });
};
const Center: React.FC<{ children: React.ReactNode; top?: number; style?: React.CSSProperties }> = ({ children, top = 0, style }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", flexDirection: "column", alignItems: "center", ...style }}>{children}</div>
);
const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

/* ---------- reusable graphics ---------- */
export const Book: React.FC<{ w?: number; glow?: boolean }> = ({ w = 360, glow }) => (
  <div style={{ width: w, height: w * 1.3, borderRadius: w * 0.05, background: "linear-gradient(135deg,#c8312a,#8a1a14)", boxShadow: `0 40px 80px #0009${glow ? `, 0 0 120px ${P.gold}88` : ""}`, position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: w * 0.12, background: "#6e130f" }} />
    <div style={{ position: "absolute", left: w * 0.2, right: w * 0.08, top: w * 0.18, padding: `${w * 0.05}px 0`, background: "#f6ecd6", borderRadius: 8, textAlign: "center" }}>
      <div style={{ fontFamily: "Anton", fontSize: w * 0.17, color: "#b3261e", letterSpacing: 2, lineHeight: 1.1 }}>KAKEIBO</div>
      <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: w * 0.055, color: "#6e130f", letterSpacing: 3 }}>HOUSEHOLD LEDGER</div>
    </div>
    <div style={{ position: "absolute", left: w * 0.2, right: w * 0.08, bottom: w * 0.12, display: "flex", gap: w * 0.03 }}>
      {[K.need, K.want, K.cult, K.unex].map((c) => (
        <div key={c} style={{ flex: 1, height: w * 0.05, borderRadius: 6, background: c }} />
      ))}
    </div>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(115deg,#ffffff00 40%,#ffffff22 50%,#ffffff00 60%)" }} />
  </div>
);

const Icon: React.FC<{ k: "need" | "want" | "cult" | "unex"; s?: number }> = ({ k, s = 120 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    {k === "need" && (
      <g fill="none" stroke="#fff" strokeWidth={7} strokeLinejoin="round">
        <path d="M14 48 L50 18 L86 48" />
        <path d="M24 42 L24 84 L76 84 L76 42" />
        <rect x={42} y={58} width={16} height={26} fill="#fff" />
      </g>
    )}
    {k === "want" && (
      <g>
        <path d="M22 34 L78 34 L72 88 L28 88 Z" fill="#fff" />
        <path d="M36 40 L36 26 Q36 12 50 12 Q64 12 64 26 L64 40" fill="none" stroke="#fff" strokeWidth={7} />
        <text x={50} y={74} textAnchor="middle" fontFamily="Anton" fontSize={26} fill={K.want}>SALE</text>
      </g>
    )}
    {k === "cult" && (
      <g>
        <path d="M10 24 Q30 16 50 26 L50 86 Q30 76 10 84 Z" fill="#fff" />
        <path d="M90 24 Q70 16 50 26 L50 86 Q70 76 90 84 Z" fill="#ffffffcc" />
      </g>
    )}
    {k === "unex" && (
      <g>
        <rect x={12} y={28} width={76} height={58} rx={10} fill="#fff" />
        <path d="M38 28 L38 18 L62 18 L62 28" fill="none" stroke="#fff" strokeWidth={7} />
        <path d="M50 42 L50 74 M34 58 L66 58" stroke={K.unex} strokeWidth={11} strokeLinecap="round" />
      </g>
    )}
  </svg>
);

const BOXES: { k: "need" | "want" | "cult" | "unex"; hi: string; en: string; ex: string }[] = [
  { k: "need", hi: "ZAROORAT", en: "Needs", ex: "Rent · Ration · Bills" },
  { k: "want", hi: "SHAUK", en: "Wants", ex: "Swiggy · Shopping · Party" },
  { k: "cult", hi: "CULTURE", en: "Growth", ex: "Kitaabein · Courses" },
  { k: "unex", hi: "ACHANAK", en: "Unexpected", ex: "Doctor · Repair" },
];

/* ======================= SHOTS ======================= */

/* 1. Hook: ₹50,000 salary, wallet empty by the 20th */
const K1: React.FC = () => {
  const at = useAt();
  const bal = useRamp(0.6, 3.0, 50000, 0);
  const day = Math.round(useRamp(0.6, 2.3, 1, 20));
  const red = useRamp(2.0, 3.0);
  return (
    <AbsoluteFill>
      <Camera push={0.08} shake={[at(3.0)]} punch={[at(3.0)]}>
        <IndiaRoom night dim={0.15 + red * 0.25} />
        <Actor who="rohan" id="k1r" x={560} expr={[[0, "neutral"], [2.2, "worried"], [3.0, "shock"]]} pose={{ lU: 8, lF: -6, rU: -60, rF: -95 }} />
        <Center top={150} style={{ left: 820, right: 60 }}>
          <Glass style={{ padding: "34px 56px", textAlign: "center" }} tint={red > 0.5 ? "255,60,90" : "255,255,255"}>
            <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 32, letterSpacing: 5, color: P.soft }}>SALARY BALANCE</div>
            <Odometer value={bal} prefix="₹" size={150} color={red > 0.6 ? P.red : P.white} glow={red > 0.6 ? P.red : undefined} />
          </Glass>
          <div style={{ marginTop: 40, display: "flex", gap: 24, alignItems: "center" }}>
            <div style={{ width: 150, borderRadius: 22, overflow: "hidden", background: "#fff", boxShadow: "0 20px 40px #0008", textAlign: "center" }}>
              <div style={{ background: P.red, color: "#fff", fontFamily: "Inter", fontWeight: 900, fontSize: 26, padding: 6 }}>DEC</div>
              <div style={{ fontFamily: "Anton", fontSize: 90, color: "#0b1020", lineHeight: 1.2 }}>{day}</div>
            </div>
            <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 46, color: "#fff" }}>TAREEKH</div>
          </div>
        </Center>
        <Appear t={3.0} style={{ left: 820, right: 60, top: 680 }} sc={1.6} dy={0}>
          <Center>
            <Kinetic text="WALLET KHAALI!" size={110} font="Anton" color={P.red} glow={P.red} from="scale" stagger={0.8} />
          </Center>
        </Appear>
      </Camera>
    </AbsoluteFill>
  );
};

/* 2. Rohan vs a Japanese dadaji, same income */
const K2: React.FC = () => {
  const split = useRamp(4.9, 5.6);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 ${split * 50}% 0 0)` }}>
        <IndiaRoom night />
        <div style={{ position: "absolute", inset: 0, translate: `${-split * 380}px 0` }}>
          <Actor who="rohan" id="k2r" x={960} expr="worried" pose={{ lU: 10, lF: -4, rU: -10, rF: 4 }} />
        </div>
        <Appear t={4.0} style={{ left: 120, top: 120 }}>
          <Pill color={P.aman}>ROHAN · INDIA</Pill>
        </Appear>
        <Appear t={8.1} style={{ left: 150, top: 230 }}>
          <Glass style={{ padding: "20px 34px" }} tint="255,60,90">
            <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 28, color: P.soft, letterSpacing: 3 }}>SAVES / MONTH</div>
            <div style={{ fontFamily: "Anton", fontSize: 90, color: P.red }}>₹0</div>
          </Glass>
        </Appear>
      </div>
      <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 0 0 ${100 - split * 50}%)` }}>
        <JapanRoom />
        <div style={{ position: "absolute", inset: 0, translate: `${380}px 0` }}>
          <Actor who="tanaka" id="k2t" x={960} expr="happy" pose={{ lU: 4, lF: 2, rU: -44, rF: 214 }} />
        </div>
        <Appear t={5.2} style={{ right: 120, top: 120 }}>
          <Pill color={P.red}>DADAJI · JAPAN</Pill>
        </Appear>
        <Appear t={8.1} style={{ right: 150, top: 230 }}>
          <Glass style={{ padding: "20px 34px" }} tint="34,224,122">
            <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 28, color: P.soft, letterSpacing: 3 }}>SAVES / MONTH</div>
            <div style={{ fontFamily: "Anton", fontSize: 90, color: P.green }}>₹12,000</div>
          </Glass>
        </Appear>
      </div>
      <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 8, translate: "-4px 0", background: "#fff", opacity: split, boxShadow: "0 0 30px #fff" }} />
      <Appear t={6.3} style={{ left: 0, right: 0, top: 470 }} sc={1.4} dy={0}>
        <Center>
          <div style={{ padding: "14px 30px", borderRadius: 999, background: P.gold, fontFamily: "Inter", fontWeight: 900, fontSize: 40, color: P.ink, boxShadow: "0 16px 40px #0008" }}>SAME KAMAI</div>
        </Center>
      </Appear>
    </AbsoluteFill>
  );
};

/* 3. The secret: a small notebook */
const K3: React.FC = () => {
  const at = useAt();
  const s = useSpring(at(10.5), { damping: 10 });
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Backdrop mood="gold" />
      <LightLeak color={P.gold} strength={0.4} />
      <Camera push={0.1} punch={[at(11.2)]}>
        <Center top={110}>
          <Kinetic text="SECRET?" size={120} font="Anton" color={P.gold} glow={P.gold} from="scale" />
        </Center>
        <Center top={290}>
          <div style={{ scale: 0.3 + 0.7 * s, rotate: `${(1 - s) * -25 + Math.sin(f / 20) * 2}deg`, translate: `0 ${Math.sin(f / 15) * 10}px` }}>
            <Book w={380} glow />
          </div>
        </Center>
        <Burst at={at(11.2)} x={960} y={540} color={P.gold} />
      </Camera>
    </AbsoluteFill>
  );
};

/* 4. Salary comes in... tap tap tap */
const NOTIFS: [number, string, number, string][] = [
  [15.9, "Swiggy", 640, "#fc8019"],
  [17.0, "Big Sale", 3499, "#ff3f6c"],
  [17.6, "Weekend Party", 2800, "#8b5cff"],
  [18.5, "Zomato", 520, "#e23744"],
  [19.36, "Myntra", 1899, "#ff3f6c"],
  [19.8, "Movie + Popcorn", 960, "#ffb800"],
  [20.12, "Gadget EMI", 2400, "#2fd4ff"],
];
const K4: React.FC = () => {
  const at = useAt();
  const t = useNow();
  const f = useCurrentFrame();
  const credited = useSpring(at(15.0), { damping: 12 });
  const spent = NOTIFS.filter(([s]) => t >= s).reduce((a, n) => a + n[2], 0);
  const bal = 50000 * Math.min(1, credited) - spent * 3.4;
  const tapping = t > 15.8;
  return (
    <AbsoluteFill>
      <Camera push={0.05} shake={[at(19.36), at(19.8), at(20.12)]}>
        <IndiaRoom />
        <Actor
          who="rohan"
          id="k4r"
          x={480}
          expr={[[12.3, "neutral"], [15.0, "happy"], [19.3, "shock"]]}
          pose={(tt, ff) => ({ lU: 8, lF: -6, rU: -58, rF: -96 + (tapping ? Math.sin(ff * 1.2) * 6 : 0) })}
        />
        <Appear t={12.4} style={{ left: 120, top: 110 }}>
          <Pill color={P.aman}>ROHAN · 28 · PUNE</Pill>
        </Appear>
        <div style={{ position: "absolute", left: 860, top: 70 }}>
          <Phone w={400} glow={P.rahul}>
            <div style={{ padding: "70px 24px 20px", color: "#fff" }}>
              <div style={{ fontWeight: 700, fontSize: 22, color: "#ffffff99", letterSpacing: 2 }}>BANK BALANCE</div>
              <div style={{ fontWeight: 900, fontSize: 54, color: bal < 20000 ? P.red : P.green }}>{inr(Math.max(0, bal))}</div>
              {credited > 0.05 && (
                <div style={{ marginTop: 14, padding: "12px 16px", borderRadius: 16, background: "#22e07a22", border: `2px solid ${P.green}`, fontWeight: 800, fontSize: 22, opacity: Math.min(1, credited * 2) }}>
                  + ₹50,000 SALARY CREDITED
                </div>
              )}
              <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 10 }}>
                {NOTIFS.filter(([s]) => t >= s)
                  .slice(-6)
                  .reverse()
                  .map(([s, name, amt, c]) => {
                    const k = spring({ frame: f - at(s), fps: 30, config: { damping: 13, stiffness: 200 } });
                    return (
                      <div key={name} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", borderRadius: 16, background: "#ffffff12", translate: `${(1 - k) * 300}px 0`, opacity: k }}>
                        <div style={{ width: 40, height: 40, borderRadius: 12, background: c, fontWeight: 900, fontSize: 22, display: "flex", alignItems: "center", justifyContent: "center" }}>{name[0]}</div>
                        <div style={{ flex: 1, fontWeight: 700, fontSize: 22 }}>{name}</div>
                        <div style={{ fontWeight: 900, fontSize: 24, color: P.red }}>-{inr(amt)}</div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </Phone>
        </div>
        {[19.36, 19.8, 20.12].map((s, i) => (
          <Appear key={s} t={s} style={{ left: 1330 + i * 50, top: 250 + i * 170 }} sc={2} dy={0}>
            <div style={{ fontFamily: "Anton", fontSize: 96, color: P.gold, rotate: `${-10 + i * 10}deg`, textShadow: `0 0 30px ${P.gold}` }}>TAP!</div>
          </Appear>
        ))}
        <Appear t={18.5} style={{ left: 1290, top: 110 }}>
          <Pill color={P.rahul} dark>UPI</Pill>
        </Appear>
      </Camera>
    </AbsoluteFill>
  );
};

/* 5. Priya: paisa gaya kahan? */
const K5: React.FC = () => (
  <AbsoluteFill>
    <Camera push={0.06}>
      <IndiaRoom night />
      <Actor who="priya" id="k5p" x={1240} expr={[[20.5, "neutral"], [22.3, "think"]]} talk={[[22.36, 23.44]]} pose={(t) => ({ lU: 8, lF: -4, rU: t > 22.3 ? -30 : -8, rF: t > 22.3 ? -60 : 4 })} />
      <Actor who="rohan" id="k5r" x={660} expr={[[20.5, "neutral"], [23.5, "worried"]]} pose={{ lU: 6, lF: -4, rU: -6, rF: 4 }} tilt={-3} />
      <Bubble t={22.3} x={1260} y={110} tail="left" w={560}>
        Paisa gaya <span style={{ color: P.red }}>kahan?</span>
      </Bubble>
      <Bubble t={23.6} x={380} y={250} tail="right" w={240}>
        . . .
      </Bubble>
      <Appear t={20.6} style={{ left: 120, top: 110 }}>
        <Pill color={P.purple}>MAHINE KA END</Pill>
      </Appear>
    </Camera>
  </AbsoluteFill>
);

/* 6. Enter Tanaka-san */
const K6: React.FC = () => (
  <AbsoluteFill>
    <Camera push={0.05}>
      <IndiaRoom />
      <Actor who="rohan" id="k6r" x={420} expr={[[25.5, "worried"], [27.0, "neutral"]]} pose={{ lU: 6, lF: -4, rU: -6, rF: 4 }} />
      <Actor who="priya" id="k6p" x={760} expr={[[25.5, "neutral"], [27.2, "happy"]]} pose={{ lU: 8, lF: -4, rU: -8, rF: 4 }} />
      <Actor
        who="tanaka"
        id="k6t"
        x={1330}
        expr="happy"
        enter={{ t: 25.6, dx: 900 }}
        pose={(t, f) => (t > 26.6 ? { lU: 4, lF: 2, rU: -40, rF: -130 + Math.sin(f * 0.3) * 14 } : { lU: 4, lF: 2, rU: -6, rF: 4 })}
      />
      <Appear t={27.04} style={{ left: 1490, top: 560 }} dx={60} dy={0}>
        <div style={{ display: "flex", alignItems: "stretch", fontFamily: "Inter", fontWeight: 900, boxShadow: "0 16px 40px #0006" }}>
          <div style={{ width: 12, background: P.red }} />
          <div style={{ background: "rgba(8,12,26,0.85)", padding: "10px 26px" }}>
            <div style={{ color: "#fff", fontSize: 46 }}>TANAKA-SAN</div>
            <div style={{ color: P.gold, fontSize: 24, letterSpacing: 3 }}>NAYE PADOSI · 68</div>
          </div>
        </div>
      </Appear>
    </Camera>
  </AbsoluteFill>
);

/* 7. What is Kakeibo */
const K7: React.FC = () => {
  const at = useAt();
  const s = useSpring(at(28.0), { damping: 12 });
  return (
    <AbsoluteFill>
      <JapanRoom />
      <AbsoluteFill style={{ background: "rgba(10,6,4,0.55)" }} />
      <Camera push={0.07} punch={[at(29.15)]}>
        <div style={{ position: "absolute", left: 230, top: 170, scale: 0.4 + 0.6 * s, rotate: `${(1 - s) * -20 - 4}deg` }}>
          <Book w={420} glow />
        </div>
        <Appear t={29.15} style={{ left: 840, top: 200 }} dx={80} dy={0}>
          <div style={{ fontFamily: "Anton", fontSize: 170, color: "#fff", letterSpacing: 4, lineHeight: 1 }}>KAKEIBO</div>
        </Appear>
        <div style={{ position: "absolute", left: 846, top: 420, display: "flex", gap: 18 }}>
          {[
            ["KA·KEI", "ghar ka kharch", 29.9],
            ["BO", "book / hisaab", 30.6],
          ].map(([a, b, t]) => (
            <Appear key={a as string} t={t as number} style={{ position: "relative" }}>
              <Glass style={{ padding: "18px 30px" }}>
                <div style={{ fontFamily: "Anton", fontSize: 60, color: P.gold }}>{a}</div>
                <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 30, color: "#fff" }}>{b}</div>
              </Glass>
            </Appear>
          ))}
        </div>
        <Appear t={31.1} style={{ left: 846, top: 640 }}>
          <Pill color={P.green}>= GHAR KE KHARCH KA HISAAB</Pill>
        </Appear>
      </Camera>
    </AbsoluteFill>
  );
};

/* 8. 1904, Hani Motoko */
const K8: React.FC = () => {
  const yr = Math.round(useRamp(31.8, 32.7, 2026, 1904));
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #5a4128, #1d140b 75%)" }}>
      <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg,#ffffff05 0 2px,transparent 2px 6px)" }} />
      <Camera push={0.06}>
        <Center top={120}>
          <div style={{ fontFamily: "Anton", fontSize: 230, color: "#f3d9a4", letterSpacing: 8, textShadow: "0 0 60px #c89a4a88", lineHeight: 1 }}>{yr}</div>
          <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 34, color: "#e9cf9c", letterSpacing: 8 }}>TOKYO · JAPAN</div>
        </Center>
        <Appear t={33.4} style={{ left: 380, top: 480 }}>
          <div style={{ display: "flex", gap: 40, alignItems: "center", padding: "26px 40px", background: "#f3e2bd", borderRadius: 14, boxShadow: "0 30px 60px #000a", border: "6px double #8a6a3a", rotate: "-1.5deg" }}>
            <svg width={170} height={200} viewBox="0 0 170 200">
              <rect width={170} height={200} fill="#d8c08e" />
              <circle cx={85} cy={78} r={42} fill="#3a2a1a" />
              <circle cx={85} cy={38} r={22} fill="#3a2a1a" />
              <path d="M20 200 Q20 130 85 124 Q150 130 150 200 Z" fill="#3a2a1a" />
              <path d="M104 150 L140 104" stroke="#f3e2bd" strokeWidth={5} />
              <path d="M140 104 L146 94" stroke="#f3e2bd" strokeWidth={3} />
            </svg>
            <div>
              <div style={{ fontFamily: "Anton", fontSize: 92, color: "#3a2a1a", letterSpacing: 2, lineHeight: 1 }}>HANI MOTOKO</div>
              <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 34, color: "#6e4a22", marginTop: 12 }}>Japan ki pehli mahila journalist</div>
              <div style={{ fontFamily: "Inter", fontWeight: 700, fontSize: 28, color: "#8a6a3a", marginTop: 8 }}>Kakeibo ki creator · 120+ saal purana method</div>
            </div>
          </div>
        </Appear>
      </Camera>
    </AbsoluteFill>
  );
};

/* notebook page used by rule scenes */
const Page: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ position: "absolute", background: "#fbf5e6", borderRadius: 18, boxShadow: "0 40px 80px #0009", backgroundImage: "repeating-linear-gradient(180deg, transparent 0 63px, #9cc3e6 63px 65px)", overflow: "hidden", ...style }}>
    <div style={{ position: "absolute", left: 90, top: 0, bottom: 0, width: 3, background: "#e5737388" }} />
    {children}
  </div>
);
const RuleTag: React.FC<{ n: number; t: number; title: string; color: string }> = ({ n, t, title, color }) => (
  <Appear t={t} style={{ left: 110, top: 110 }} dx={-60} dy={0}>
    <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
      <div style={{ width: 110, height: 110, borderRadius: 30, background: color, fontFamily: "Anton", fontSize: 76, color: P.ink, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 40px ${color}88` }}>{n}</div>
      <div>
        <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 30, letterSpacing: 6, color: P.soft }}>RULE {n}</div>
        <div style={{ fontFamily: "Anton", fontSize: 76, color: "#fff", lineHeight: 1 }}>{title}</div>
      </div>
    </div>
  </Appear>
);

/* 9. Rule 1: save first */
const K9: React.FC = () => {
  const at = useAt();
  const circle = useRamp(39.8, 40.5);
  return (
    <AbsoluteFill>
      <Backdrop mood="night" />
      <RuleTag n={1} t={36.7} title="PEHLE SAVING, PHIR KHARCH" color={P.green} />
      <Page style={{ left: 260, top: 300, width: 1000, height: 560, rotate: "-1deg" }}>
        <div style={{ position: "absolute", left: 130, top: 26, right: 40, fontFamily: "Inter", fontWeight: 800, fontSize: 44, color: "#1d2a4a", lineHeight: "65px" }}>
          <Appear t={37.8} style={{ position: "relative" }} dy={0} dx={-30}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Salary</span>
              <span>₹50,000</span>
            </div>
          </Appear>
          <Appear t={39.4} style={{ position: "relative" }} dy={0} dx={-30}>
            <div style={{ display: "flex", justifyContent: "space-between", color: "#0f8a4a", position: "relative" }}>
              <span>Saving target</span>
              <span style={{ position: "relative" }}>
                − ₹10,000
                <svg width={300} height={110} viewBox="0 0 300 110" style={{ position: "absolute", left: -40, top: -26, overflow: "visible" }}>
                  <ellipse cx={150} cy={55} rx={140} ry={44} fill="none" stroke="#e23b3b" strokeWidth={6} strokeDasharray={900} strokeDashoffset={900 * (1 - circle)} transform="rotate(-4 150 55)" />
                </svg>
              </span>
            </div>
          </Appear>
          <Appear t={40.8} style={{ position: "relative" }} dy={0} dx={-30}>
            <div style={{ borderTop: "4px solid #1d2a4a", display: "flex", justifyContent: "space-between", marginTop: 0 }}>
              <span>Kharch ke liye</span>
              <span>₹40,000</span>
            </div>
          </Appear>
        </div>
        <Appear t={39.8} style={{ left: 120, bottom: 40, right: 40 }}>
          <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 30, color: "#b3261e", letterSpacing: 2 }}>Saving = kharch ke BAAD bachne wala paisa nahi!</div>
        </Appear>
      </Page>
      <Actor who="tanaka" id="k9t" x={1560} feet={960} w={300} expr="happy" pose={{ lU: 4, lF: 2, rU: -44, rF: 214 }} pop={37.0} />
      <Burst at={at(40.5)} x={1080} y={500} color={P.green} n={18} spread={300} />
    </AbsoluteFill>
  );
};

/* 10. Rule 2: four boxes */
const K10: React.FC = () => {
  const at = useAt();
  const T = [44.56, 46.64, 48.84, 51.04];
  return (
    <AbsoluteFill>
      <Backdrop mood="warm" />
      <RuleTag n={2} t={41.7} title="KHARCH KE 4 DIBBE" color={P.gold} />
      <div style={{ position: "absolute", left: 90, right: 90, top: 330, display: "flex", gap: 34 }}>
        {BOXES.map((b, i) => {
          const s = useSpring(at(T[i]), { damping: 11 });
          const active = i === [...T].reverse().findIndex(() => true);
          void active;
          return (
            <div key={b.k} style={{ flex: 1, height: 520, borderRadius: 34, background: `linear-gradient(180deg, ${K[b.k]}, ${K[b.k]}99)`, boxShadow: `0 30px 60px #0008, 0 0 50px ${K[b.k]}55`, translate: `0 ${(1 - s) * 500}px`, rotate: `${(1 - s) * (i % 2 ? 12 : -12)}deg`, opacity: Math.min(1, s * 2), padding: 30, display: "flex", flexDirection: "column", alignItems: "center", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 90, background: "#0002" }} />
              <div style={{ marginTop: 20 }}>
                <Icon k={b.k} s={140} />
              </div>
              <div style={{ fontFamily: "Anton", fontSize: 66, color: "#fff", marginTop: 20, textShadow: "0 6px 18px #0005" }}>{b.hi}</div>
              <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 30, color: "#ffffffd0", letterSpacing: 3 }}>{b.en.toUpperCase()}</div>
              <div style={{ marginTop: 26, padding: "12px 18px", borderRadius: 16, background: "#0b102055", fontFamily: "Inter", fontWeight: 800, fontSize: 26, color: "#fff", textAlign: "center" }}>{b.ex}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* 11. Rule 3: write by hand, feel the pain */
const ENTRIES: [number, string, string, string][] = [
  [55.4, "Swiggy", "₹640", K.want],
  [56.0, "Ration", "₹2,100", K.need],
  [56.6, "Book", "₹299", K.cult],
];
const K11: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const t = useNow();
  const penIdx = ENTRIES.filter(([s]) => t >= s).length;
  const penY = 70 + Math.max(0, penIdx - 1) * 65 + Math.sin(f * 0.9) * 6;
  const penX = 420 + ((f * 9) % 260);
  return (
    <AbsoluteFill>
      <Backdrop mood="night" />
      <RuleTag n={3} t={53.7} title="HAR KHARCH HAATH SE LIKHO" color={P.rahul} />
      <Page style={{ left: 160, top: 310, width: 880, height: 520, rotate: "1deg" }}>
        <div style={{ position: "absolute", left: 130, top: 26, right: 50, fontFamily: "Inter", fontWeight: 700, fontStyle: "italic", fontSize: 44, color: "#1d2a4a", lineHeight: "65px" }}>
          {ENTRIES.map(([s, name, amt, c]) => {
            const w = interpolate(f, [at(s), at(s) + 14], [0, 100], cl);
            return (
              <div key={name} style={{ display: "flex", justifyContent: "space-between", clipPath: `inset(0 ${100 - w}% 0 0)` }}>
                <span>
                  <span style={{ display: "inline-block", width: 18, height: 18, borderRadius: 9, background: c, marginRight: 14 }} />
                  {name}
                </span>
                <span>{amt}</span>
              </div>
            );
          })}
        </div>
        {t < 57.6 && (
          <svg width={160} height={160} viewBox="0 0 160 160" style={{ position: "absolute", left: penX, top: penY, rotate: "35deg" }}>
            <rect x={70} y={-40} width={22} height={150} rx={6} fill="#2fd4ff" />
            <path d="M70 110 L81 140 L92 110 Z" fill="#f2c79a" />
            <path d="M78 132 L81 140 L84 132 Z" fill="#1d2a4a" />
          </svg>
        )}
      </Page>
      <Actor who="rohan" id="k11r" x={1450} expr={[[53.6, "neutral"], [56.8, "worried"], [58.5, "think"]]} pose={{ lU: 8, lF: -4, rU: -6, rF: 4 }} />
      <Appear t={56.88} style={{ left: 560, top: 640 }} sc={1.5} dy={0}>
        <div style={{ padding: "16px 30px", borderRadius: 20, background: P.red, fontFamily: "Anton", fontSize: 64, color: "#fff", rotate: "-4deg", boxShadow: `0 0 40px ${P.red}` }}>DARD = BRAKE</div>
      </Appear>
      <Appear t={58.56} style={{ left: 1610, top: 420 }} sc={2} dy={0}>
        <svg width={170} height={170} viewBox="0 0 100 100">
          <circle cx={50} cy={50} r={44} fill="#ff335533" stroke={P.red} strokeWidth={8} />
          <path d="M22 78 L78 22" stroke={P.red} strokeWidth={8} />
          <text x={50} y={58} textAnchor="middle" fontFamily="Anton" fontSize={22} fill="#fff">SALE</text>
        </svg>
      </Appear>
      <Appear t={57.1} style={{ left: 180, top: 860 }}>
        <div style={{ fontFamily: "Inter", fontWeight: 700, fontSize: 26, color: P.soft }}>UPI = dard nahi hota · Haath se likhna = har rupaya dikhta hai</div>
      </Appear>
    </AbsoluteFill>
  );
};

/* 12. Four questions */
const QS: [number, string, string][] = [
  [62.76, "Kitna kamaya?", "Income"],
  [63.64, "Kitna bachana tha?", "Saving goal"],
  [64.76, "Kitna kharch kiya?", "Spent"],
  [65.96, "Agle mahine kaise sudharoge?", "Improve"],
];
const K12: React.FC = () => {
  const at = useAt();
  return (
    <AbsoluteFill>
      <Backdrop mood="night" />
      <Center top={110}>
        <Kinetic text="MAHINE KE END MEIN" size={46} weight={800} color={P.soft} stagger={0.6} />
        <Kinetic text="4 SAWAAL" size={140} font="Anton" color={P.gold} glow={P.gold} delay={at(61.6)} from="scale" />
      </Center>
      <div style={{ position: "absolute", left: 130, right: 130, top: 430, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30 }}>
        {QS.map(([t, q, en], i) => (
          <Appear key={q} t={t} style={{ position: "relative" }} dx={i % 2 ? 80 : -80} dy={0}>
            <Glass style={{ padding: "26px 34px", display: "flex", alignItems: "center", gap: 26 }}>
              <div style={{ width: 84, height: 84, borderRadius: 24, background: [K.need, K.save, K.want, K.cult][i], fontFamily: "Anton", fontSize: 56, color: P.ink, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</div>
              <div>
                <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 44, color: "#fff" }}>{q}</div>
                <div style={{ fontFamily: "Inter", fontWeight: 700, fontSize: 24, color: P.soft, letterSpacing: 3 }}>{en.toUpperCase()}</div>
              </div>
            </Glass>
          </Appear>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* 13. Month 1 -> Month 6 */
const M1 = { need: 26000, want: 18000, cult: 1000, unex: 3000, save: 2000 };
const M6 = { need: 24000, want: 9000, cult: 2000, unex: 3000, save: 12000 };
const K13: React.FC = () => {
  const at = useAt();
  const t = useNow();
  const k = useRamp(73.5, 74.8);
  const v = (key: keyof typeof M1) => M1[key] + (M6[key] - M1[key]) * k;
  const keys: (keyof typeof M1)[] = ["need", "want", "cult", "unex", "save"];
  const names: Record<keyof typeof M1, string> = { need: "ZAROORAT", want: "SHAUK", cult: "CULTURE", unex: "ACHANAK", save: "BACHAT" };
  const W = 1300;
  const grow = useRamp(68.2, 69.2);
  const after = t >= 73.44;
  return (
    <AbsoluteFill>
      <Backdrop mood={after ? "recover" : "warm"} />
      <Center top={100}>
        <div style={{ fontFamily: "Anton", fontSize: 110, color: after ? P.green : "#fff", letterSpacing: 3 }}>{after ? "MONTH 6" : "MONTH 1"}</div>
        <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 30, color: P.soft, letterSpacing: 5 }}>SALARY ₹50,000 · KAHAN GAYA?</div>
      </Center>
      <div style={{ position: "absolute", left: 210, top: 330, width: W, height: 130, display: "flex", borderRadius: 24, overflow: "hidden", boxShadow: "0 30px 60px #0008", clipPath: `inset(0 ${100 - grow * 100}% 0 0)` }}>
        {keys.map((key) => (
          <div key={key} style={{ width: (v(key) / 50000) * W, background: K[key], borderRight: "3px solid #0b1020", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter", fontWeight: 900, fontSize: 30, color: P.ink, overflow: "hidden", whiteSpace: "nowrap" }}>
            {v(key) > 4500 ? `₹${Math.round(v(key) / 1000)}K` : ""}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 210, top: 480, width: W, display: "flex", gap: 20, justifyContent: "center" }}>
        {keys.map((key) => (
          <div key={key} style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: "Inter", fontWeight: 800, fontSize: 26, color: "#fff" }}>
            <div style={{ width: 22, height: 22, borderRadius: 6, background: K[key] }} />
            {names[key]}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 210, top: 570, display: "flex", gap: 40 }}>
        {(["want", "save"] as const).map((key, i) => {
          const hot = (key === "want" && t >= 70.6) || (key === "save" && t >= 72.7);
          return (
            <Appear key={key} t={i ? 72.72 : 70.64} style={{ position: "relative" }}>
              <Glass style={{ width: 560, padding: "24px 36px", border: hot ? `3px solid ${K[key]}` : undefined }} tint={key === "want" ? "255,79,123" : "34,224,122"}>
                <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 30, color: P.soft, letterSpacing: 4 }}>{names[key]}</div>
                <Odometer value={v(key)} prefix="₹" size={100} color={K[key]} glow={K[key]} />
              </Glass>
            </Appear>
          );
        })}
      </div>
      <Actor who="rohan" id="k13r" x={1700} feet={960} w={290} expr={[[68, "neutral"], [70.6, "shock"], [72.7, "worried"], [74.4, "happy"]]} pose={(tt) => (tt > 77 ? { lU: 20, lF: 150, rU: -20, rF: -150 } : { lU: 6, lF: -4, rU: -6, rF: 4 })} />
      {t >= 77.12 && <Burst at={at(77.12)} x={760} y={720} color={P.green} />}
    </AbsoluteFill>
  );
};

/* 14. Salary wahi, life wahi, bas hisaab badla */
const K14: React.FC = () => (
  <AbsoluteFill>
    <IndiaRoom />
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#0b102099,#0b102000 55%)" }} />
    <Actor who="rohan" id="k14r" x={760} expr="happy" pose={{ lU: 8, lF: -4, rU: -40, rF: -130 }} />
    <Actor who="priya" id="k14p" x={1150} noProps expr="happy" pose={{ lU: 40, lF: 130, rU: -8, rF: 4 }} />
    <div style={{ position: "absolute", left: 90, top: 120, display: "flex", flexDirection: "column", gap: 14 }}>
      {[
        ["SALARY WAHI.", 78.08, "#fff"],
        ["LIFE WAHI.", 79.12, "#fff"],
        ["BAS HISAAB BADLA.", 79.8, P.gold],
      ].map(([s, t, c]) => (
        <Appear key={s as string} t={t as number} style={{ position: "relative" }} dx={-60} dy={0}>
          <div style={{ fontFamily: "Anton", fontSize: 96, color: c as string, textShadow: "0 8px 30px #000a", lineHeight: 1 }}>{s}</div>
        </Appear>
      ))}
    </div>
  </AbsoluteFill>
);

/* 15. Tanaka: put it in a SIP */
const sipPts = (() => {
  const r = 0.01;
  const out: number[] = [];
  let v = 0;
  for (let m = 1; m <= 180; m++) {
    v = (v + 12000) * (1 + r);
    if (m % 6 === 0) out.push(v);
  }
  return [0, ...out];
})();
const K15: React.FC = () => {
  const at = useAt();
  const prog = useRamp(84.4, 87.2);
  const val = (sipPts[Math.round(prog * (sipPts.length - 1))] ?? 0) / 100000;
  return (
    <AbsoluteFill>
      <JapanRoom />
      <AbsoluteFill style={{ background: "rgba(6,10,24,0.72)" }} />
      <Actor who="tanaka" id="k15t" x={360} expr="happy" talk={[[81.6, 84.3]]} pose={(t, f) => ({ lU: 4, lF: 2, rU: -30, rF: t > 82 ? -120 + Math.sin(f * 0.2) * 8 : -20 })} />
      <Appear t={82.56} style={{ left: 640, top: 120 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
          <Pill color={P.green}>₹12,000 / MONTH</Pill>
          <div style={{ fontFamily: "Anton", fontSize: 70, color: "#fff" }}>→</div>
          <Pill color={P.gold}>SIP</Pill>
        </div>
      </Appear>
      <Appear t={84.36} style={{ left: 640, top: 250 }}>
        <Glass style={{ width: 1160, height: 640, padding: "30px 40px", background: "rgba(8,12,28,0.82)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 28, color: P.soft, letterSpacing: 4 }}>15 SAAL BAAD @12%</div>
              <Odometer value={val} prefix="₹" suffix={" LAKH"} decimals={1} size={110} color={P.gold} glow={P.gold} />
            </div>
            <div style={{ textAlign: "right", fontFamily: "Inter", fontWeight: 800, fontSize: 26, color: P.soft, marginTop: 10 }}>
              Aapka paisa: <span style={{ color: "#fff" }}>₹21.6 L</span>
              <br />
              Return: <span style={{ color: P.green }}>₹38.9 L</span>
            </div>
          </div>
          <div style={{ marginTop: 30 }}>
            <LineChart pts={sipPts} w={1080} h={330} progress={prog} color={P.gold} min={0} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Inter", fontWeight: 700, fontSize: 24, color: P.soft, marginTop: 10 }}>
            <span>Saal 0</span>
            <span>Saal 5</span>
            <span>Saal 10</span>
            <span>Saal 15</span>
          </div>
        </Glass>
      </Appear>
      <div style={{ position: "absolute", left: 646, top: 900, fontFamily: "Inter", fontWeight: 600, fontSize: 20, color: "#ffffff90" }}>Illustrative · 12% p.a. assumed · Mutual funds are subject to market risk · Not investment advice</div>
      {prog >= 1 && <Burst at={at(87.2)} x={1000} y={360} color={P.gold} />}
    </AbsoluteFill>
  );
};

/* 16. One notebook = ₹60 lakh difference */
const K16: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Backdrop mood="gold" />
      <LightLeak color={P.gold} strength={0.45} />
      <Camera push={0.08} punch={[at(89.28)]}>
        <div style={{ position: "absolute", left: 300, top: 260, rotate: `${-8 + Math.sin(f / 18) * 2}deg` }}>
          <Book w={330} glow />
        </div>
        <Appear t={88.9} style={{ left: 760, top: 400 }} sc={1.4} dy={0}>
          <div style={{ fontFamily: "Anton", fontSize: 150, color: "#fff" }}>=</div>
        </Appear>
        <Appear t={89.28} style={{ left: 930, top: 300 }} sc={1.6} dy={0}>
          <div>
            <div style={{ fontFamily: "Anton", fontSize: 220, color: P.gold, textShadow: `0 0 60px ${P.gold}`, lineHeight: 1 }}>₹60 LAKH</div>
            <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 52, color: "#fff", letterSpacing: 6 }}>KA FARQ</div>
          </div>
        </Appear>
        <Burst at={at(89.3)} x={1300} y={420} color={P.gold} n={30} />
      </Camera>
    </AbsoluteFill>
  );
};

/* 17. Comment CTA */
const OPTS: [string, string][] = [
  ["Swiggy / Zomato", "#fc8019"],
  ["Online shopping", "#ff3f6c"],
  ["Weekend party", "#8b5cff"],
  ["Gadgets", "#2fd4ff"],
];
const K17: React.FC = () => (
  <AbsoluteFill>
    <IndiaRoom night />
    <AbsoluteFill style={{ background: "rgba(6,10,24,0.6)" }} />
    <Actor who="rohan" id="k17r" x={330} expr="think" pose={{ lU: 6, lF: -4, rU: -30, rF: -150 }} />
    <Appear t={90.7} style={{ left: 640, top: 140 }}>
      <Glass style={{ width: 1160, padding: "40px 50px", background: "rgba(8,12,28,0.85)" }}>
        <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 30, letterSpacing: 5, color: P.gold }}>COMMENT MEIN BATAO ↓</div>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 64, color: "#fff", lineHeight: 1.15, marginTop: 10 }}>Aapka sabse bada SHAUK wala kharch kya hai?</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 34 }}>
          {OPTS.map(([o, c], i) => (
            <Appear key={o} t={92.4 + i * 0.3} style={{ position: "relative" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "18px 24px", borderRadius: 20, background: "#ffffff12", border: `2px solid ${c}88` }}>
                <div style={{ width: 54, height: 54, borderRadius: 16, background: c, fontFamily: "Anton", fontSize: 32, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>{"ABCD"[i]}</div>
                <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 38, color: "#fff" }}>{o}</div>
              </div>
            </Appear>
          ))}
        </div>
      </Glass>
    </Appear>
  </AbsoluteFill>
);

/* 18. Subscribe end card */
const K18: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const click = at(96.16);
  const done = f >= click;
  const cur = interpolate(f, [at(95.3), click - 2], [0, 1], { ...cl, easing: ease });
  const press = f >= click && f < click + 6 ? 0.92 : 1;
  const ring = spring({ frame: f - at(94.2), fps, config: { damping: 12 } });
  return (
    <AbsoluteFill>
      <Backdrop mood="night" />
      <LightLeak color={P.rahul} strength={0.3} />
      <Actor who="rohan" id="k18r" x={330} feet={880} w={270} expr="happy" pose={(t, ff) => ({ lU: 8, lF: -4, rU: -40, rF: -130 + Math.sin(ff * 0.3) * 12 })} />
      <Actor who="priya" id="k18p" noProps x={1590} feet={880} w={260} expr="happy" pose={(t, ff) => ({ lU: 40, lF: 130 + Math.sin(ff * 0.3) * 12, rU: -8, rF: 4 })} />
      <Actor who="tanaka" id="k18t" x={1790} feet={900} w={240} expr="happy" pose={{ lU: 4, lF: 2, rU: -44, rF: 214 }} />
      <Center top={200}>
        <div style={{ scale: ring, width: 220, height: 220, borderRadius: 110, background: `conic-gradient(${P.gold}, ${P.green}, ${P.rahul}, ${P.gold})`, padding: 10, rotate: `${f * 0.8}deg` }}>
          <div style={{ width: "100%", height: "100%", borderRadius: 110, background: P.ink, display: "flex", alignItems: "center", justifyContent: "center", rotate: `${-f * 0.8}deg`, fontFamily: "Anton", fontSize: 120, color: P.gold }}>₹</div>
        </div>
        <Appear t={94.4} style={{ position: "relative", marginTop: 26 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 84, color: "#fff" }}>@mintwithsid</div>
            <div style={{ fontFamily: "Inter", fontWeight: 700, fontSize: 32, color: P.soft, letterSpacing: 3 }}>Money stories · SIP · Saving hacks</div>
          </div>
        </Appear>
        <Appear t={95.0} style={{ position: "relative", marginTop: 40 }}>
          <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
            <div style={{ scale: press, padding: "24px 60px", borderRadius: 999, background: done ? "#2a2f3d" : P.red, fontFamily: "Inter", fontWeight: 900, fontSize: 48, color: "#fff", boxShadow: done ? "none" : `0 0 40px ${P.red}88`, letterSpacing: 2 }}>
              {done ? "SUBSCRIBED ✓" : "SUBSCRIBE"}
            </div>
            <svg width={90} height={90} viewBox="0 0 24 24" style={{ rotate: done ? `${Math.sin(f * 0.9) * 14 * Math.max(0, 1 - (f - click) / 40)}deg` : "0deg" }}>
              <path d="M12 22a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2zm6-6V11c0-3-1.6-5.6-4.5-6.3V4a1.5 1.5 0 0 0-3 0v.7C7.6 5.4 6 8 6 11v5l-2 2v1h16v-1z" fill={done ? P.gold : "#fff"} />
            </svg>
          </div>
        </Appear>
      </Center>
      <svg width={70} height={70} viewBox="0 0 24 24" style={{ position: "absolute", left: interpolate(cur, [0, 1], [1300, 1010]), top: interpolate(cur, [0, 1], [1000, 720]), opacity: cur > 0 ? 1 : 0 }}>
        <path d="M5 2 L5 20 L10 15 L13 22 L16 21 L13 14 L20 14 Z" fill="#fff" stroke="#000" strokeWidth={1.4} />
      </svg>
    </AbsoluteFill>
  );
};

export const SHOTS: { t: number; C: React.FC; tr: Tr }[] = [
  { t: 0, C: K1, tr: "none" },
  { t: 3.84, C: K2, tr: "glitch" },
  { t: 9.48, C: K3, tr: "zoom" },
  { t: 12.32, C: K4, tr: "iris" },
  { t: 20.52, C: K5, tr: "push" },
  { t: 25.52, C: K6, tr: "wipeUp" },
  { t: 27.86, C: K7, tr: "zoom" },
  { t: 31.68, C: K8, tr: "flash" },
  { t: 36.58, C: K9, tr: "slice" },
  { t: 41.62, C: K10, tr: "push" },
  { t: 53.62, C: K11, tr: "blinds" },
  { t: 60.0, C: K12, tr: "iris" },
  { t: 67.96, C: K13, tr: "flash" },
  { t: 78.02, C: K14, tr: "wipeUp" },
  { t: 80.9, C: K15, tr: "push" },
  { t: 88.16, C: K16, tr: "flash" },
  { t: 90.58, C: K17, tr: "slice" },
  { t: 94.0, C: K18, tr: "zoom" },
];
