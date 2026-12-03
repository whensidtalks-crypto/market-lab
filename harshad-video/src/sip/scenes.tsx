/* 25 shots for "2 Dost, 1 Crash". Times are absolute voiceover seconds. */
import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { Backdrop, Burst, Camera, cl, ease, Glass, Kinetic, LightLeak, Odometer, P, Pill, useAt, useSpring } from "./fx";
import { Dude, LineChart, Phone, sipSeries } from "./parts";

/* ---------- small helpers ---------- */
const Appear: React.FC<{ t: number; children: React.ReactNode; style?: React.CSSProperties; dy?: number; dx?: number; sc?: number }> = ({ t, children, style, dy = 60, dx = 0, sc = 0.9 }) => {
  const at = useAt();
  const s = useSpring(at(t));
  return (
    <div
      style={{
        position: "absolute",
        opacity: Math.min(1, s * 1.5),
        translate: `${(1 - s) * dx}px ${(1 - s) * dy}px`,
        scale: sc + (1 - sc) * s,
        filter: `blur(${(1 - Math.min(1, s)) * 8}px)`,
        ...style,
      }}
    >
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
const Label: React.FC<{ children: React.ReactNode; color?: string; size?: number; style?: React.CSSProperties }> = ({ children, color = P.soft, size = 34, style }) => (
  <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: size, letterSpacing: 4, color, textTransform: "uppercase", ...style }}>{children}</div>
);
const Check: React.FC<{ c?: string; s?: number }> = ({ c = P.green, s = 54 }) => (
  <svg width={s} height={s} viewBox="0 0 54 54">
    <circle cx={27} cy={27} r={26} fill={c} />
    <path d="M15 28 L24 37 L40 19" stroke={P.ink} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Disclaimer: React.FC = () => (
  <div style={{ position: "absolute", left: 54, top: 96, fontFamily: "Inter", fontWeight: 600, fontSize: 20, color: "#ffffff80" }}>Illustrative · 12% p.a. assumed · Not investment advice</div>
);
const Tag: React.FC<{ name: string; color: string; t: number; style?: React.CSSProperties }> = ({ name, color, t, style }) => (
  <Appear t={t} style={style} dy={30}>
    <div style={{ display: "flex", alignItems: "stretch", fontFamily: "Inter", fontWeight: 900, boxShadow: `0 16px 40px ${color}44` }}>
      <div style={{ width: 12, background: color }} />
      <div style={{ background: "rgba(8,12,26,0.85)", color: P.white, fontSize: 46, padding: "8px 26px", letterSpacing: 2 }}>{name}</div>
    </div>
  </Appear>
);

/* 1. Hook: two friends, one SIP */
export const S1: React.FC = () => {
  const at = useAt();
  const sip = useSpring(at(2.72), { damping: 10 });
  return (
    <AbsoluteFill>
      <Backdrop mood="night" seed={1} />
      <Camera push={0.08}>
        <Appear t={0.2} dx={-300} dy={0} style={{ left: 250, top: 300 }}>
          <Dude who="rahul" mood="happy" size={400} look={1} />
        </Appear>
        <Appear t={0.45} dx={300} dy={0} style={{ right: 250, top: 300 }}>
          <Dude who="aman" mood="happy" size={400} look={-1} />
        </Appear>
        <Center top={110}>
          <Kinetic text="2 DOST" size={170} font="Anton" delay={at(0.16)} gradient="linear-gradient(180deg,#fff,#9fe9ff)" />
          <div style={{ height: 14 }} />
          <Kinetic text="EK HI DIN · EK HI SIP" size={52} delay={at(1.36)} stagger={0.8} color={P.soft} />
        </Center>
        <div style={{ position: "absolute", left: 960 - 120, top: 470, width: 240, height: 240, borderRadius: "50%", scale: sip, rotate: `${(1 - sip) * -120}deg`, background: `radial-gradient(circle at 35% 30%, #fff6c4, ${P.gold} 45%, #b07800)`, boxShadow: `0 0 80px ${P.gold}aa, inset 0 -10px 20px #0004`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Anton", fontSize: 96, color: "#5a3a00" }}>
          SIP
        </div>
        <Burst at={at(2.72)} x={960} y={590} />
      </Camera>
      <LightLeak color="#5fb8ff" strength={0.3} />
    </AbsoluteFill>
  );
};

/* 2. 20 years later: 49.5L vs 43L split */
export const S2: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const vR = useRamp(5.6, 7.0, 0, 49.5);
  const vA = useRamp(8.0, 9.4, 0, 43.2);
  const div = useSpring(0, { damping: 20 });
  return (
    <AbsoluteFill>
      <Backdrop mood="night" seed={2} />
      <AbsoluteFill style={{ clipPath: "polygon(0 0, 54% 0, 46% 100%, 0 100%)", background: `linear-gradient(135deg, ${P.rahul}33, transparent 70%)` }} />
      <AbsoluteFill style={{ clipPath: "polygon(54% 0, 100% 0, 100% 100%, 46% 100%)", background: `linear-gradient(225deg, ${P.aman}33, transparent 70%)` }} />
      <div style={{ position: "absolute", left: "50%", top: 140, width: 8, height: 1000 * div, background: P.white, rotate: "4.3deg", transformOrigin: "top", boxShadow: `0 0 30px #fff` }} />
      <Camera push={0.05}>
        <Center top={70}>
          <Kinetic text="20 SAAL BAAD" size={64} font="Inter" delay={at(3.6)} stagger={0.9} color={P.white} />
        </Center>
        <Appear t={5.0} style={{ left: 150, top: 420 }} dy={80}>
          <Dude who="rahul" old mood="proud" size={300} />
        </Appear>
        <Appear t={7.0} style={{ right: 150, top: 420 }} dy={80}>
          <Dude who="aman" old mood="sad" size={300} />
        </Appear>
        <Appear t={5.5} style={{ left: 470, top: 250 }}>
          <Label color={P.rahul}>Rahul</Label>
          <Odometer value={Number(vR.toFixed(1))} prefix="₹" suffix="L" decimals={1} size={130} glow={P.rahul} />
        </Appear>
        <Appear t={7.9} style={{ right: 470, top: 250, textAlign: "right" }}>
          <Label color={P.aman}>Aman</Label>
          <Odometer value={Number(vA.toFixed(1))} prefix="₹" suffix="L" decimals={1} size={130} glow={P.aman} />
        </Appear>
      </Camera>
      <Disclaimer />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, background: P.white, opacity: interpolate(f, [at(5.72), at(5.72) + 6], [0.25, 0], cl) }} />
    </AbsoluteFill>
  );
};

/* 3. 6 lakh ka fark... ek galti */
export const S3: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const red = interpolate(f, [at(11.4), at(11.4) + 8], [0, 1], cl);
  const g = f >= at(12.1) && f < at(12.1) + 10;
  return (
    <AbsoluteFill>
      <Backdrop mood="gold" seed={3} />
      <AbsoluteFill style={{ opacity: red }}>
        <Backdrop mood="crash" seed={4} />
      </AbsoluteFill>
      <Camera push={0.1} shake={[at(12.1)]} punch={[at(12.1)]}>
        <Center top={170} style={{ opacity: 1 - red * 0.75, scale: 1 - red * 0.25 }}>
          <Kinetic text="₹6 LAKH" size={240} font="Anton" delay={at(9.84)} from="scale" gradient="linear-gradient(180deg,#fff8d6,#ffd24a 50%,#c98a00)" glow={P.gold} />
          <Kinetic text="KA FARK" size={70} delay={at(10.4)} color={P.white} style={{ marginTop: 10, letterSpacing: 10 }} />
        </Center>
        <Center top={470}>
          <div style={{ translate: g ? `${(random(`g${f}`) - 0.5) * 40}px 0` : "0 0", textShadow: g ? `8px 0 ${P.rahul}, -8px 0 ${P.red}` : undefined }}>
            <Kinetic text="SIRF 1 GALTI" size={200} font="Anton" delay={at(11.5)} color={P.red} glow={P.red} stagger={1.2} />
          </div>
        </Center>
      </Camera>
    </AbsoluteFill>
  );
};

/* 4. Meet Rahul & Aman, 2015 */
const YearFlip: React.FC<{ from: number; to: number; t0: number; t1: number; size?: number; color?: string }> = ({ from, to, t0, t1, size = 200, color = P.white }) => {
  const y = Math.round(useRamp(t0, t1, from, to));
  const at = useAt();
  const f = useCurrentFrame();
  const flick = interpolate((f - at(t0)) % 4, [0, 4], [-30, 0], cl);
  return (
    <div style={{ display: "flex", gap: 10 }}>
      {String(y)
        .split("")
        .map((d, i) => (
          <div key={i} style={{ width: size * 0.62, height: size * 1.1, borderRadius: 18, background: "linear-gradient(180deg,#1d2340 50%,#151a30 50%)", boxShadow: "0 20px 40px #0008, inset 0 1px 0 #fff3", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Anton", fontSize: size, color, perspective: 400, position: "relative", overflow: "hidden" }}>
            <span style={{ rotate: `x ${f < at(t1) && i >= 2 ? flick : 0}deg` }}>{d}</span>
            <div style={{ position: "absolute", left: 0, right: 0, top: "50%", height: 3, background: "#0009" }} />
          </div>
        ))}
    </div>
  );
};
export const S4: React.FC = () => {
  const at = useAt();
  return (
    <AbsoluteFill>
      <Backdrop mood="warm" seed={5} />
      <Camera push={0.06}>
        <Appear t={13.9} dx={-500} dy={0} style={{ left: 120, top: 260 }}>
          <Dude who="rahul" mood="happy" size={430} look={1} />
        </Appear>
        <Appear t={14.5} dx={500} dy={0} style={{ right: 120, top: 260 }}>
          <Dude who="aman" mood="happy" size={430} look={-1} />
        </Appear>
        <Tag name="RAHUL" color={P.rahul} t={14.16} style={{ left: 170, top: 760 }} />
        <Tag name="AMAN" color={P.aman} t={14.8} style={{ right: 200, top: 760 }} />
        <Appear t={15.4} style={{ left: 960 - 290, top: 170 }} sc={0.6}>
          <YearFlip from={2009} to={2015} t0={15.5} t1={16.3} size={150} color={P.gold} />
        </Appear>
        <Center top={420} style={{ gap: 18 }}>
          <Appear t={16.96} style={{ position: "relative" }} dy={30}>
            <Pill color={P.purple}>AGE 25</Pill>
          </Appear>
          <Appear t={17.88} style={{ position: "relative" }} dy={30}>
            <Pill color="#ffffff" dark>
              PEHLI NAUKRI
            </Pill>
          </Appear>
          <Appear t={18.96} style={{ position: "relative" }} dy={30}>
            <Pill color={P.green} dark>
              PEHLI SALARY ₹
            </Pill>
          </Appear>
        </Center>
        <Burst at={at(18.96)} x={960} y={640} color={P.green} n={18} spread={260} />
      </Camera>
      <LightLeak color="#ff9a3c" strength={0.4} />
    </AbsoluteFill>
  );
};

/* 5. ₹5,000 SIP, same fund, same date */
const SipCard: React.FC<{ who: "rahul" | "aman"; state?: "on" | "off"; amount?: string }> = ({ who, state = "on", amount = "₹5,000" }) => {
  const col = who === "rahul" ? P.rahul : P.aman;
  const on = state === "on";
  return (
    <div style={{ padding: "90px 26px 20px", color: P.white }}>
      <div style={{ fontSize: 22, color: "#ffffff88", fontWeight: 700 }}>{who === "rahul" ? "Rahul's" : "Aman's"} SIP</div>
      <div style={{ fontSize: 30, fontWeight: 900, marginTop: 6 }}>Nifty 50 Index Fund</div>
      <div style={{ marginTop: 26, padding: 22, borderRadius: 22, background: `${col}22`, border: `2px solid ${col}66` }}>
        <div style={{ fontSize: 20, color: "#ffffffaa", fontWeight: 700 }}>MONTHLY</div>
        <div style={{ fontSize: 58, fontWeight: 900 }}>{amount}</div>
        <div style={{ fontSize: 20, color: "#ffffffaa", fontWeight: 700, marginTop: 6 }}>Date: 5th of every month</div>
      </div>
      <div style={{ marginTop: 26, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderRadius: 20, background: "#ffffff10" }}>
        <div style={{ fontWeight: 900, fontSize: 26, color: on ? P.green : P.red }}>{on ? "● ACTIVE" : "■ PAUSED"}</div>
        <div style={{ width: 84, height: 46, borderRadius: 30, background: on ? P.green : "#555", position: "relative" }}>
          <div style={{ position: "absolute", top: 5, left: on ? 43 : 5, width: 36, height: 36, borderRadius: 18, background: "#fff" }} />
        </div>
      </div>
    </div>
  );
};
export const S5: React.FC = () => {
  const at = useAt();
  return (
    <AbsoluteFill>
      <Backdrop mood="warm" seed={6} />
      <Camera push={0.05}>
        <Appear t={19.7} dy={300} style={{ left: 250, top: 90, rotate: "-6deg" }}>
          <Phone w={330} glow={P.rahul}>
            <SipCard who="rahul" />
          </Phone>
        </Appear>
        <Appear t={20.0} dy={300} style={{ right: 250, top: 90, rotate: "6deg" }}>
          <Phone w={330} glow={P.aman}>
            <SipCard who="aman" />
          </Phone>
        </Appear>
        <Center top={250}>
          <Kinetic text="₹5,000" size={190} font="Anton" delay={at(21.72)} from="scale" gradient="linear-gradient(180deg,#fff,#ffd24a)" glow={P.gold} />
          <Kinetic text="HAR MAHINE" size={48} delay={at(21.3)} color={P.soft} style={{ letterSpacing: 10 }} />
        </Center>
        <Center top={560} style={{ gap: 20 }}>
          <Appear t={23.36} style={{ position: "relative", display: "flex", gap: 18, alignItems: "center" }} dx={-60} dy={0}>
            <Check /> <Label color={P.white} size={44}>Same fund</Label>
          </Appear>
          <Appear t={24.24} style={{ position: "relative", display: "flex", gap: 18, alignItems: "center" }} dx={-60} dy={0}>
            <Check /> <Label color={P.white} size={44}>Same date</Label>
          </Appear>
        </Center>
      </Camera>
    </AbsoluteFill>
  );
};

/* 6. 5 years of smooth growth */
const R = sipSeries();
export const S6: React.FC = () => {
  const p = useRamp(25.0, 29.6);
  const inv = useRamp(26.7, 27.6, 0, 300000);
  const val = useRamp(28.6, 29.6, 0, 408000);
  return (
    <AbsoluteFill>
      <Backdrop mood="warm" seed={7} />
      <Camera push={0.06}>
        <Center top={70}>
          <Kinetic text="5 SAAL · SAB MAST" size={84} font="Anton" color={P.white} />
        </Center>
        <Glass style={{ position: "absolute", left: 140, top: 230, width: 1000, height: 560, padding: 50 }}>
          <Label size={26}>Rahul + Aman · same portfolio</Label>
          <div style={{ marginTop: 40 }}>
            <LineChart pts={[0, ...R.slice(0, 20)]} w={900} h={400} progress={p} color={P.green} min={0} max={430000} />
          </div>
        </Glass>
        <Appear t={26.76} dx={120} dy={0} style={{ right: 130, top: 260 }}>
          <Glass style={{ padding: "26px 38px", width: 560 }}>
            <Label size={26}>Invested</Label>
            <Odometer value={Math.round(inv / 1000) * 1000} prefix="₹" size={78} />
          </Glass>
        </Appear>
        <Appear t={28.28} dx={120} dy={0} style={{ right: 130, top: 470 }}>
          <Glass style={{ padding: "26px 38px", width: 560 }} tint="34,224,122">
            <Label size={26} color={P.green}>
              Value
            </Label>
            <Odometer value={Math.round(val / 1000) * 1000} prefix="₹" size={78} color={P.green} glow={P.green} />
          </Glass>
        </Appear>
      </Camera>
      <LightLeak color="#ffb347" strength={0.35} />
    </AbsoluteFill>
  );
};

/* 7. March 2020: COVID, lockdown, DHADAAM */
const Slam: React.FC<{ t: number; children: React.ReactNode; style?: React.CSSProperties; rot?: number }> = ({ t, children, style, rot = -6 }) => {
  const at = useAt();
  const f = useCurrentFrame();
  const k = interpolate(f, [at(t), at(t) + 6], [2.4, 1], { ...cl, easing: ease });
  const o = interpolate(f, [at(t), at(t) + 3], [0, 1], cl);
  return <div style={{ position: "absolute", scale: k, opacity: o, rotate: `${rot}deg`, ...style }}>{children}</div>;
};
export const S7: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const dh = at(34.72);
  return (
    <AbsoluteFill>
      <Backdrop mood="crash" seed={8} />
      <Camera push={0.06} shake={[at(32.52), at(33.16), dh]} punch={[dh]}>
        <Center top={90}>
          <Kinetic text="MARCH 2020" size={150} font="Anton" delay={at(30.85)} color={P.white} glow={P.red} stagger={1} />
        </Center>
        <Slam t={32.52} style={{ left: 300, top: 330 }}>
          <div style={{ fontFamily: "Anton", fontSize: 110, color: P.red, border: `10px solid ${P.red}`, padding: "0 28px", borderRadius: 14, background: "#0008" }}>COVID-19</div>
        </Slam>
        <Slam t={33.16} rot={5} style={{ right: 280, top: 330 }}>
          <div style={{ fontFamily: "Anton", fontSize: 110, color: P.ink, background: "#ffd400", padding: "0 30px", borderRadius: 8, backgroundImage: "repeating-linear-gradient(45deg,#ffd400 0 40px,#111 40px 60px)", WebkitTextStroke: "0", textShadow: "none" }}>
            <span style={{ background: "#ffd400", padding: "0 14px" }}>LOCKDOWN</span>
          </div>
        </Slam>
        {f >= dh && (
          <Slam t={34.72} rot={-3} style={{ left: 0, right: 0, top: 540, textAlign: "center" }}>
            <div style={{ fontFamily: "Anton", fontSize: 250, color: P.white, textShadow: `0 0 60px ${P.red}, 10px 10px 0 ${P.red}`, letterSpacing: 6 }}>DHADAAM!</div>
          </Slam>
        )}
        {f >= dh && (
          <svg width={1920} height={1080} style={{ position: "absolute", opacity: interpolate(f, [dh, dh + 3], [0, 0.85], cl) }}>
            {Array.from({ length: 9 }).map((_, i) => {
              const a = (i / 9) * Math.PI * 2 + 0.3;
              let x = 960;
              let y = 680;
              let d = `M${x} ${y}`;
              for (let s = 0; s < 6; s++) {
                x += Math.cos(a + (random(`c${i}${s}`) - 0.5)) * 110;
                y += Math.sin(a + (random(`d${i}${s}`) - 0.5)) * 110;
                d += ` L${x} ${y}`;
              }
              return <path key={i} d={d} stroke="#fff" strokeWidth={4} fill="none" opacity={0.7} />;
            })}
          </svg>
        )}
      </Camera>
      <AbsoluteFill style={{ background: P.red, mixBlendMode: "screen", opacity: interpolate(f, [dh, dh + 10], [0.7, 0], cl) }} />
    </AbsoluteFill>
  );
};

/* 8. Nifty -38% */
const NIFTY_CRASH = [12362, 12200, 12080, 11630, 11200, 10450, 9590, 8970, 8260, 7610];
export const S8: React.FC = () => {
  const at = useAt();
  const p = useRamp(35.6, 37.6);
  const i = p * (NIFTY_CRASH.length - 1);
  const v = NIFTY_CRASH[Math.floor(i)] + ((NIFTY_CRASH[Math.min(NIFTY_CRASH.length - 1, Math.floor(i) + 1)] - NIFTY_CRASH[Math.floor(i)]) * (i % 1));
  return (
    <AbsoluteFill>
      <Backdrop mood="crash" seed={9} />
      <Camera push={0.08} shake={[at(37.76)]}>
        <Glass style={{ position: "absolute", left: 160, top: 120, width: 1600, height: 700, padding: 50 }} tint="255,51,85">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div>
              <Label size={30}>NIFTY 50 · Jan → Mar 2020</Label>
              <Odometer value={Math.round(v)} size={110} color={P.white} />
            </div>
            <Appear t={37.0} style={{ position: "relative" }} sc={2}>
              <div style={{ fontFamily: "Anton", fontSize: 150, color: P.red, textShadow: `0 0 40px ${P.red}` }}>-38%</div>
            </Appear>
          </div>
          <div style={{ marginTop: 30 }}>
            <LineChart pts={NIFTY_CRASH} w={1500} h={380} progress={p} color={P.red} min={7000} max={12800} />
          </div>
        </Glass>
      </Camera>
    </AbsoluteFill>
  );
};

/* 9. Aman opens the app: all red, scary news */
const Notif: React.FC<{ t: number; title: string; body: string; y: number }> = ({ t, title, body, y }) => (
  <Appear t={t} dx={500} dy={0} style={{ right: 100, top: y }}>
    <Glass style={{ width: 720, padding: "22px 28px", display: "flex", gap: 22, alignItems: "center" }} tint="255,80,100">
      <div style={{ width: 70, height: 70, borderRadius: 18, background: P.red, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Anton", fontSize: 44, color: "#fff" }}>!</div>
      <div style={{ fontFamily: "Inter" }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: "#ffb3bf", letterSpacing: 2 }}>{title}</div>
        <div style={{ fontSize: 36, fontWeight: 900, color: P.white }}>{body}</div>
      </div>
    </Glass>
  </Appear>
);
export const S9: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const red = interpolate(f, [at(40.3), at(40.3) + 8], [0, 1], cl);
  const val = Math.round(interpolate(red, [0, 1], [408000, 253000]) / 100) * 100;
  return (
    <AbsoluteFill>
      <Backdrop mood="crash" seed={10} />
      <Camera push={0.06}>
        <Appear t={38.4} dy={0} dx={-200} style={{ left: 40, top: 430 }}>
          <Dude who="aman" mood={red > 0.5 ? "worried" : "calm"} size={300} look={1} />
        </Appear>
        <Appear t={38.8} dy={400} style={{ left: 360, top: 60 }}>
          <Phone w={360} glow={red > 0.5 ? P.red : P.aman}>
            <div style={{ padding: "90px 26px 0", color: P.white }}>
              <div style={{ fontSize: 22, color: "#ffffff88", fontWeight: 700 }}>Aman's Portfolio</div>
              <div style={{ fontSize: 54, fontWeight: 900, marginTop: 6 }}>₹{val.toLocaleString("en-IN")}</div>
              <div style={{ fontSize: 30, fontWeight: 900, color: red > 0.5 ? P.red : P.green }}>{red > 0.5 ? "▼ -38.0%" : "▲ +36.0%"}</div>
              <div style={{ marginTop: 30 }}>
                <LineChart pts={[4, 5, 4.6, 6, 6.4, 7, 6.8, 7.4, 5, 3.4, 2.6]} w={290} h={200} progress={0.7 + 0.3 * red} color={red > 0.5 ? P.red : P.green} min={2} max={8} width={5} />
              </div>
              {["Nifty 50", "Bank Nifty", "Midcap"].map((n, i) => (
                <div key={n} style={{ display: "flex", justifyContent: "space-between", marginTop: 18, fontWeight: 800, fontSize: 24 }}>
                  <span>{n}</span>
                  <span style={{ color: P.red, opacity: red }}>-{[38, 44, 41][i]}%</span>
                </div>
              ))}
            </div>
            <AbsoluteFill style={{ background: P.red, opacity: red * 0.12 }} />
          </Phone>
        </Appear>
        <Notif t={41.2} title="BREAKING NEWS" body="Sensex crashes 3,900 points" y={170} />
        <Notif t={41.9} title="EXPERT VIEW" body="Market aur girega?" y={380} />
        <Notif t={42.6} title="ALERT" body="Investors lose ₹14 lakh crore" y={590} />
      </Camera>
    </AbsoluteFill>
  );
};

/* 10. Aman panics and stops the SIP */
export const S10: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const stop = at(49.12);
  const beat = 0.5 + 0.5 * Math.pow(Math.abs(Math.sin((f / 30) * Math.PI * 1.3)), 8);
  return (
    <AbsoluteFill>
      <Backdrop mood="crash" seed={11} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(255,0,40,${0.35 * beat}) 100%)` }} />
      <Camera push={0.07} shake={[stop]}>
        <Appear t={44.0} style={{ left: 170, top: 240 }} sc={0.6}>
          <div style={{ scale: 1 + beat * 0.02 }}>
            <Dude who="aman" mood={f > at(44.24) ? "panic" : "worried"} size={480} />
          </div>
        </Appear>
        <Appear t={45.1} style={{ left: 640, top: 120 }} sc={0.5}>
          <div style={{ background: "#fff", color: P.ink, fontFamily: "Inter", fontWeight: 900, fontSize: 40, padding: "24px 34px", borderRadius: 40, boxShadow: "0 20px 50px #0008", maxWidth: 560, position: "relative" }}>
            "Jab tak market theek nahi hota..."
            <div style={{ position: "absolute", left: -30, bottom: -18, width: 34, height: 34, borderRadius: 20, background: "#fff" }} />
          </div>
        </Appear>
        <Appear t={46.7} dx={300} dy={0} style={{ right: 170, top: 330 }}>
          <Phone w={330} glow={f >= stop ? P.red : P.green}>
            <SipCard who="aman" state={f >= stop ? "off" : "on"} />
          </Phone>
        </Appear>
        {f >= stop && (
          <Slam t={49.12} rot={-12} style={{ right: 120, top: 520 }}>
            <div style={{ fontFamily: "Anton", fontSize: 110, color: P.red, border: `10px solid ${P.red}`, padding: "0 24px", borderRadius: 14, background: "#000b", boxShadow: `0 0 50px ${P.red}` }}>SIP STOPPED</div>
          </Slam>
        )}
      </Camera>
    </AbsoluteFill>
  );
};

/* 11. Rahul: same fall, different insight */
const Bulb: React.FC<{ on: number }> = ({ on }) => (
  <svg width={160} height={200} viewBox="0 0 160 200" style={{ overflow: "visible" }}>
    <circle cx={80} cy={70} r={140} fill={`url(#bg)`} opacity={on} />
    <defs>
      <radialGradient id="bg">
        <stop offset="0" stopColor={P.gold} stopOpacity="0.8" />
        <stop offset="1" stopColor={P.gold} stopOpacity="0" />
      </radialGradient>
    </defs>
    <path d="M80 10 C30 10 20 70 50 100 C60 112 60 120 60 132 L100 132 C100 120 100 112 110 100 C140 70 130 10 80 10 Z" fill={on > 0.5 ? "#fff3b0" : "#555"} stroke="#222" strokeWidth={5} />
    <rect x={60} y={138} width={40} height={14} rx={4} fill="#888" />
    <rect x={64} y={156} width={32} height={12} rx={4} fill="#666" />
  </svg>
);
export const S11: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const on = interpolate(f, [at(53.0), at(53.0) + 4], [0, 1], cl);
  return (
    <AbsoluteFill>
      <Backdrop mood="night" seed={12} />
      <Camera push={0.08}>
        <Appear t={49.85} dy={200} style={{ left: 960 - 230, top: 300 }}>
          <Dude who="rahul" mood={on > 0.5 ? "happy" : "think"} size={460} look={on > 0.5 ? 0 : -1} />
        </Appear>
        <Appear t={50.24} dx={-200} dy={0} style={{ left: 200, top: 300 }}>
          <Glass style={{ padding: "26px 36px" }} tint="255,51,85">
            <Label size={24}>Rahul's portfolio</Label>
            <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 80, color: P.red }}>-38.0%</div>
            <Label size={22} color="#ffffff99">
              Utna hi gira
            </Label>
          </Glass>
        </Appear>
        <div style={{ position: "absolute", left: 960 - 80, top: 80, opacity: interpolate(f, [at(52.6), at(52.8)], [0, 1], cl) }}>
          <Bulb on={on} />
        </div>
        <Appear t={53.04} dx={200} dy={0} style={{ right: 180, top: 340 }}>
          <Glass style={{ padding: "26px 36px", maxWidth: 520 }} tint="255,210,74">
            <Label size={24} color={P.gold}>
              Rahul ki soch
            </Label>
            <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 52, color: P.white, lineHeight: 1.1 }}>Market gira = units saste</div>
          </Glass>
        </Appear>
        <Burst at={at(53.04)} x={960} y={160} />
      </Camera>
    </AbsoluteFill>
  );
};

/* 12. Same ₹5,000 buys more units */
const Units: React.FC<{ n: number; t: number; color: string; cols?: number }> = ({ n, t, color, cols = 20 }) => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 30px)`, gap: 8 }}>
      {Array.from({ length: n }).map((_, i) => {
        const k = interpolate(f, [at(t) + i * 0.45, at(t) + i * 0.45 + 6], [0, 1], { ...cl, easing: ease });
        return <div key={i} style={{ width: 30, height: 30, borderRadius: 8, background: color, scale: k, opacity: k, boxShadow: `0 0 12px ${color}88` }} />;
      })}
    </div>
  );
};
export const S12: React.FC = () => {
  const at = useAt();
  return (
    <AbsoluteFill>
      <Backdrop mood="night" seed={13} />
      <Camera push={0.05}>
        <Center top={60}>
          <Kinetic text="₹5,000 = KITNE UNITS?" size={78} font="Anton" color={P.white} />
        </Center>
        <Appear t={53.9} dx={-200} dy={0} style={{ left: 120, top: 220 }}>
          <Glass style={{ padding: "30px 40px", width: 1680, display: "flex", alignItems: "center", gap: 40 }}>
            <div style={{ width: 400 }}>
              <Label size={26}>Normal market</Label>
              <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 46, color: P.white }}>NAV ₹100</div>
            </div>
            <Units n={50} t={54.0} color={P.rahul} cols={25} />
            <div style={{ fontFamily: "Anton", fontSize: 80, color: P.rahul, marginLeft: "auto" }}>50</div>
          </Glass>
        </Appear>
        <Appear t={55.3} dx={-200} dy={0} style={{ left: 120, top: 480 }}>
          <Glass style={{ padding: "30px 40px", width: 1680, display: "flex", alignItems: "center", gap: 40 }} tint="255,210,74">
            <div style={{ width: 400 }}>
              <Label size={26} color={P.red}>
                Crash market
              </Label>
              <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 46, color: P.white }}>NAV ₹62</div>
            </div>
            <Units n={80} t={55.4} color={P.gold} cols={27} />
            <div style={{ fontFamily: "Anton", fontSize: 80, color: P.gold, marginLeft: "auto" }}>80</div>
          </Glass>
        </Appear>
        <Appear t={56.1} sc={2} style={{ right: 140, top: 720 }}>
          <Pill color={P.green} dark style={{ fontSize: 46 }}>
            +60% ZYADA UNITS
          </Pill>
        </Appear>
        <Burst at={at(56.1)} x={1560} y={760} color={P.green} />
      </Camera>
    </AbsoluteFill>
  );
};

/* 13. SALE lagi hai — dukaan band mat karo */
export const S13: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const flick = f < at(57.6) ? (random(`fl${f}`) > 0.5 ? 1 : 0.2) : 0.85 + 0.15 * Math.sin(f / 3);
  const shutter = interpolate(f, [at(58.4), at(58.9), at(59.1), at(59.6)], [0, 0.55, 0.55, 0], { ...cl, easing: ease });
  return (
    <AbsoluteFill>
      <Backdrop mood="gold" seed={14} />
      <Camera push={0.06} punch={[at(59.28)]}>
        <div style={{ position: "absolute", left: 460, top: 100, width: 1000, height: 640, borderRadius: 24, background: "#141018", border: "14px solid #2c2433", overflow: "hidden", boxShadow: "0 40px 80px #000a" }}>
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div style={{ fontFamily: "Anton", fontSize: 260, color: "#fff", opacity: flick, textShadow: `0 0 20px ${P.red}, 0 0 60px ${P.red}, 0 0 120px ${P.red}`, WebkitTextStroke: `4px ${P.red}`, lineHeight: 1 }}>SALE</div>
            <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 56, color: P.gold, textShadow: `0 0 30px ${P.gold}` }}>NIFTY · 38% OFF</div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: `${shutter * 100}%`, backgroundImage: "repeating-linear-gradient(180deg,#8c8c94 0 26px,#5d5d66 26px 30px)", boxShadow: "0 10px 20px #000" }} />
        </div>
        <Center top={770}>
          <Kinetic text="DUKAAN BAND MAT KARO!" size={86} font="Anton" delay={at(58.43)} stagger={0.7} color={P.gold} glow={P.gold} />
        </Center>
      </Camera>
      <LightLeak color={P.red} strength={0.3} />
    </AbsoluteFill>
  );
};

/* 14. U-turn: new high before end of 2020 */
const NIFTY_REC = [12362, 11630, 10450, 8970, 7610, 8800, 9600, 9900, 10300, 11100, 11600, 12100, 12900, 13600, 13982];
export const S14: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const p = useRamp(60.3, 65.0);
  return (
    <AbsoluteFill>
      <Backdrop mood="recover" seed={15} />
      <Camera push={0.07} punch={[at(64.72)]}>
        <Center top={60}>
          <Kinetic text="MARKET NE U-TURN LIYA" size={92} font="Anton" delay={at(60.9)} stagger={0.8} color={P.white} glow={P.green} />
        </Center>
        <Glass style={{ position: "absolute", left: 160, top: 210, width: 1600, height: 620, padding: 50 }} tint="34,224,122">
          <div style={{ position: "relative" }}>
            <LineChart pts={NIFTY_REC} w={1500} h={500} progress={p} color={p < 0.3 ? P.red : P.green} min={7000} max={14500} />
            <div style={{ position: "absolute", left: 0, right: 0, top: 500 - ((12362 - 7000) / 7500) * 500, borderTop: "3px dashed #ffffff88" }}>
              <span style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 24, color: "#ffffffcc", background: "#0008", padding: "2px 10px" }}>Old high 12,362</span>
            </div>
            <div style={{ position: "absolute", left: 10, top: 520, fontFamily: "Inter", fontWeight: 700, fontSize: 24, color: "#ffffff99" }}>Mar 2020</div>
            <div style={{ position: "absolute", right: 0, top: 520, fontFamily: "Inter", fontWeight: 700, fontSize: 24, color: "#ffffff99" }}>Dec 2020</div>
          </div>
        </Glass>
        <Appear t={64.72} sc={2.2} style={{ right: 220, top: 600 }}>
          <Pill color={P.green} dark style={{ fontSize: 50 }}>
            NEW HIGH 13,982
          </Pill>
        </Appear>
        <Burst at={at(64.72)} x={1600} y={240} color={P.green} n={34} />
      </Camera>
      <AbsoluteFill style={{ background: P.green, mixBlendMode: "screen", opacity: interpolate(f, [at(60.88), at(60.88) + 10], [0.45, 0], cl) }} />
    </AbsoluteFill>
  );
};

/* 15. Nifty 18,000+ by 2021 */
export const S15: React.FC = () => {
  const at = useAt();
  const v = useRamp(66.0, 68.5, 13982, 18000);
  return (
    <AbsoluteFill>
      <Backdrop mood="recover" seed={16} />
      <Camera push={0.1} punch={[at(68.56)]}>
        <Center top={150}>
          <Appear t={65.6} style={{ position: "relative" }}>
            <YearFlip from={2020} to={2021} t0={65.7} t1={66.2} size={110} color={P.green} />
          </Appear>
          <div style={{ height: 40 }} />
          <Label size={40}>Nifty 50</Label>
          <Odometer value={Math.round(v)} size={250} color={P.white} glow={P.green} suffix="+" />
        </Center>
        <Burst at={at(68.56)} x={760} y={600} color={P.green} n={30} spread={600} />
        <Burst at={at(68.7)} x={1160} y={560} color={P.gold} n={30} spread={600} />
      </Camera>
      <LightLeak color={P.green} strength={0.35} />
    </AbsoluteFill>
  );
};

/* 16. Rahul bought cheap; Aman keeps waiting */
const Clock: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width={200} height={200} viewBox="0 0 200 200">
      <circle cx={100} cy={100} r={90} fill="#0d1224" stroke={P.aman} strokeWidth={10} />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1={100} y1={22} x2={100} y2={36} stroke="#fff8" strokeWidth={5} transform={`rotate(${i * 30} 100 100)`} />
      ))}
      <line x1={100} y1={100} x2={100} y2={40} stroke="#fff" strokeWidth={8} strokeLinecap="round" transform={`rotate(${f * 24} 100 100)`} />
      <line x1={100} y1={100} x2={100} y2={60} stroke={P.aman} strokeWidth={10} strokeLinecap="round" transform={`rotate(${f * 2} 100 100)`} />
    </svg>
  );
};
export const S16: React.FC = () => {

  return (
    <AbsoluteFill>
      <Backdrop mood="night" seed={17} />
      <AbsoluteFill style={{ clipPath: "polygon(0 0, 52% 0, 48% 100%, 0 100%)", background: `linear-gradient(135deg, ${P.rahul}30, transparent)` }} />
      <AbsoluteFill style={{ clipPath: "polygon(52% 0, 100% 0, 100% 100%, 48% 100%)", background: `linear-gradient(225deg, ${P.aman}30, transparent)` }} />
      <Camera push={0.05}>
        <Appear t={69.1} dx={-300} dy={0} style={{ left: 120, top: 330 }}>
          <Dude who="rahul" mood="proud" size={380} />
        </Appear>
        <Appear t={70.1} style={{ left: 520, top: 210 }}>
          <Glass style={{ padding: "24px 32px" }} tint="47,212,255">
            <Label size={24} color={P.rahul}>
              Crash mein kharide
            </Label>
            <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 56, color: P.white }}>Saste units</div>
            <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap", width: 300 }}>
              {Array.from({ length: 24 }).map((_, i) => (
                <div key={i} style={{ width: 28, height: 28, borderRadius: 7, background: P.gold, boxShadow: `0 0 10px ${P.gold}` }} />
              ))}
            </div>
          </Glass>
        </Appear>
        <Appear t={71.56} dx={300} dy={0} style={{ right: 120, top: 330 }}>
          <Dude who="aman" mood="think" size={380} look={-1} />
        </Appear>
        <Appear t={72.3} style={{ right: 540, top: 200 }}>
          <Clock />
        </Appear>
        <Appear t={73.16} style={{ right: 470, top: 440 }}>
          <div style={{ background: "#fff", color: P.ink, fontFamily: "Inter", fontWeight: 900, fontSize: 40, padding: "20px 30px", borderRadius: 36 }}>"Thoda aur wait..."</div>
        </Appear>
      </Camera>
    </AbsoluteFill>
  );
};

/* 17. 2022: Aman restarts, but the market is already up */
const NIFTY_UP = [7610, 9900, 11600, 13982, 14700, 15700, 17600, 18100, 17400, 17100, 16000, 17200];
export const S17: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const on = f >= at(77.36);
  const p = useRamp(74.8, 78.6);
  return (
    <AbsoluteFill>
      <Backdrop mood="night" seed={18} />
      <Camera push={0.06}>
        <Center top={60}>
          <Kinetic text="2 SAAL BAAD · 2022" size={84} font="Anton" delay={at(74.7)} color={P.aman} glow={P.aman} />
        </Center>
        <Glass style={{ position: "absolute", left: 120, top: 200, width: 1050, height: 600, padding: 40 }}>
          <Label size={26}>Nifty 50 · 2020 → 2022</Label>
          <div style={{ position: "relative", marginTop: 30 }}>
            <LineChart pts={NIFTY_UP} w={960} h={440} progress={p} color={P.green} min={7000} max={19000} />
            <Appear t={78.6} sc={0.3} style={{ left: 960 * (10 / 11) - 170, top: 440 - ((16000 - 7000) / 12000) * 440 - 140 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <Pill color={P.aman} dark style={{ fontSize: 26, whiteSpace: "nowrap" }}>
                  Aman yahan wapas aaya
                </Pill>
                <div style={{ width: 4, height: 60, background: P.aman }} />
              </div>
            </Appear>
            <Appear t={69.0} sc={0.3} style={{ left: -20, top: 400 }}>
              <div style={{ width: 40, height: 40, borderRadius: 20, background: P.rahul, boxShadow: `0 0 20px ${P.rahul}` }} />
            </Appear>
          </div>
        </Glass>
        <Appear t={75.5} dx={300} dy={0} style={{ right: 140, top: 160 }}>
          <Phone w={320} glow={on ? P.green : P.red}>
            <SipCard who="aman" state={on ? "on" : "off"} />
          </Phone>
        </Appear>
        <Burst at={at(77.36)} x={1600} y={720} color={P.green} n={20} spread={260} />
      </Camera>
    </AbsoluteFill>
  );
};

/* 18. Fast forward to 2035 — warp */
export const S18: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const warp = interpolate(f, [at(81.2), at(82.0), at(83.2), at(83.6)], [0, 1, 1, 0], cl);
  return (
    <AbsoluteFill>
      <Backdrop mood="gold" seed={19} />
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: warp }}>
        {Array.from({ length: 90 }).map((_, i) => {
          const a = random(`wa${i}`) * Math.PI * 2;
          const r0 = ((random(`wr${i}`) * 900 + f * 40 * (0.5 + random(`wv${i}`))) % 1100) + 40;
          const len = 60 + warp * 260;
          return (
            <line key={i} x1={960 + Math.cos(a) * r0} y1={540 + Math.sin(a) * r0} x2={960 + Math.cos(a) * (r0 + len)} y2={540 + Math.sin(a) * (r0 + len)} stroke={i % 4 ? "#fff" : P.gold} strokeWidth={3 + (i % 3)} opacity={0.7} strokeLinecap="round" />
          );
        })}
      </svg>
      <Camera push={0.12}>
        <Center top={120}>
          <Kinetic text="FAST FORWARD ››" size={70} delay={at(81.2)} color={P.gold} stagger={0.6} style={{ letterSpacing: 8 }} />
          <div style={{ height: 20, scale: 1 }} />
          <div style={{ scale: 1 + warp * 0.08 }}>
            <YearFlip from={2022} to={2035} t0={81.6} t1={83.2} size={190} color={P.white} />
          </div>
        </Center>
        <Appear t={83.5} dx={-300} dy={0} style={{ left: 170, top: 400 }}>
          <Dude who="rahul" old mood="happy" size={300} />
        </Appear>
        <Appear t={83.6} dx={300} dy={0} style={{ right: 170, top: 400 }}>
          <Dude who="aman" old mood="calm" size={300} />
        </Appear>
        <Center top={640}>
          <Appear t={83.84} style={{ position: "relative" }}>
            <Pill color={P.gold} dark style={{ fontSize: 48 }}>
              DONO 45 SAAL KE
            </Pill>
          </Appear>
        </Center>
      </Camera>
      <AbsoluteFill style={{ background: "#fff", opacity: interpolate(f, [at(83.4), at(83.5), at(83.8)], [0, 0.8, 0], cl) }} />
    </AbsoluteFill>
  );
};

/* 19/20. Final value cards */
const Result: React.FC<{ who: "rahul" | "aman"; inv: string; tInv: number; val: number; t0: number; t1: number; side: "left" | "right" }> = ({ who, inv, tInv, val, t0, t1, side }) => {
  const at = useAt();
  const v = useRamp(t0, t1, 0, val);
  const col = who === "rahul" ? P.rahul : P.aman;
  const gain = useRamp(t0, t1, 0, 1);
  return (
    <AbsoluteFill>
      <Backdrop mood={who === "rahul" ? "gold" : "night"} seed={who === "rahul" ? 20 : 21} />
      <Camera push={0.06} punch={[at(t1)]}>
        <Appear t={tInv - 0.5} dx={side === "left" ? -300 : 300} dy={0} style={{ [side]: 120, top: 260 } as React.CSSProperties}>
          <Dude who={who} old mood={who === "rahul" ? "proud" : "sad"} size={420} />
        </Appear>
        <Tag name={who.toUpperCase() + " · 2035"} color={col} t={tInv - 0.3} style={{ [side]: 140, top: 160 } as React.CSSProperties} />
        <div style={{ position: "absolute", [side === "left" ? "right" : "left"]: 140, top: 170, width: 980 } as React.CSSProperties}>
          <Appear t={tInv} dy={40} style={{ position: "relative" }}>
            <Glass style={{ padding: "26px 40px" }}>
              <Label size={28}>Total invested</Label>
              <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 86, color: P.white }}>{inv}</div>
            </Glass>
          </Appear>
          <div style={{ height: 30 }} />
          <Appear t={t0 - 0.2} dy={40} style={{ position: "relative" }}>
            <Glass style={{ padding: "26px 40px" }} tint={who === "rahul" ? "255,210,74" : "255,159,28"}>
              <Label size={28} color={col}>
                Value today
              </Label>
              <Odometer value={Number(v.toFixed(1))} prefix="₹" suffix={"\u00a0LAKH"} decimals={1} size={150} color={who === "rahul" ? P.gold : P.white} glow={who === "rahul" ? P.gold : undefined} />
              <div style={{ marginTop: 20, height: 22, borderRadius: 12, background: "#ffffff18", overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${(gain * val * 100) / 49.5}%`, background: `linear-gradient(90deg, ${col}, ${P.gold})` }} />
              </div>
            </Glass>
          </Appear>
        </div>
        {who === "rahul" && <Burst at={at(t1)} x={1300} y={560} n={40} spread={700} />}
      </Camera>
      <Disclaimer />
      {who === "rahul" && <LightLeak color={P.gold} strength={0.4} />}
    </AbsoluteFill>
  );
};
export const S19: React.FC = () => <Result who="rahul" inv="₹12,00,000" tInv={85.44} val={49.5} t0={87.6} t1={89.2} side="left" />;
export const S20: React.FC = () => <Result who="aman" inv="₹10,80,000" tInv={89.72} val={43.2} t0={92.2} t1={93.5} side="right" />;

/* 21. 24 missed installments vs balance scale */
export const S21: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const tilt = interpolate(f, [at(96.0), at(96.6), at(98.5), at(99.3)], [0, -6, -6, 16], { ...cl, easing: ease });
  return (
    <AbsoluteFill>
      <Backdrop mood="night" seed={22} />
      <Camera push={0.05}>
        <Appear t={94.2} dx={-200} dy={0} style={{ left: 110, top: 150 }}>
          <Glass style={{ padding: 34, width: 700 }}>
            <Label size={28} color={P.aman}>
              Aman ki 24 missed kishtein
            </Label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 14, marginTop: 24 }}>
              {Array.from({ length: 24 }).map((_, i) => {
                const k = interpolate(f, [at(94.68) + i * 1.1, at(94.68) + i * 1.1 + 5], [0, 1], cl);
                return (
                  <div key={i} style={{ height: 70, borderRadius: 12, background: k > 0.5 ? "#2a2f40" : `${P.aman}cc`, border: `2px solid ${k > 0.5 ? P.red : P.aman}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter", fontWeight: 900, fontSize: 34, color: P.red, position: "relative" }}>
                    <span style={{ opacity: k, scale: 0.5 + k * 0.5 }}>✕</span>
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: 20, fontFamily: "Inter", fontWeight: 900, fontSize: 40, color: P.white }}>24 × ₹5,000 = ₹1,20,000</div>
          </Glass>
        </Appear>
        {/* balance scale */}
        <div style={{ position: "absolute", left: 960, top: 200, width: 860, height: 640 }}>
          <div style={{ position: "absolute", left: 420, top: 70, width: 20, height: 500, background: "linear-gradient(90deg,#999,#eee,#999)", borderRadius: 10 }} />
          <div style={{ position: "absolute", left: 330, top: 560, width: 200, height: 30, borderRadius: 14, background: "#ccc" }} />
          <div style={{ position: "absolute", left: 30, top: 70, width: 800, height: 0, rotate: `${tilt}deg` }}>
            <div style={{ position: "absolute", left: 0, top: -8, width: 800, height: 16, borderRadius: 8, background: "linear-gradient(180deg,#eee,#999)" }} />
            {[0, 1].map((side) => (
              <div key={side} style={{ position: "absolute", left: side ? 690 : -110, top: 0, width: 220, rotate: `${-tilt}deg`, transformOrigin: "110px 0", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ width: 4, height: 150, background: "#bbb" }} />
                <div style={{ width: 240, height: 22, borderRadius: "0 0 120px 120px", background: "linear-gradient(180deg,#eee,#888)" }} />
                <div style={{ position: "absolute", top: 40 }}>
                  {side === 0 ? (
                    <Appear t={96.0} sc={0.3} style={{ position: "relative" }}>
                      <Pill color={P.green} dark style={{ fontSize: 34 }}>
                        +₹1.2L bachaye
                      </Pill>
                    </Appear>
                  ) : (
                    <Appear t={98.48} sc={0.3} style={{ position: "relative" }}>
                      <Pill color={P.red} style={{ fontSize: 40, padding: "14px 26px" }}>
                        -₹6.2L gawaye
                      </Pill>
                    </Appear>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Camera>
      <Disclaimer />
    </AbsoluteFill>
  );
};

/* 22. Same salary, same fund, same SIP → 1 decision */
export const S22: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const dim = interpolate(f, [at(102.6), at(102.95)], [1, 0], cl);
  return (
    <AbsoluteFill>
      <Backdrop mood="night" seed={23} />
      <Camera push={0.07} punch={[at(103.76)]}>
        <Center top={130} style={{ gap: 26, opacity: dim, translate: `0 ${(1 - dim) * -120}px`, scale: 0.9 + 0.1 * dim }}>
          {[
            ["SAME SALARY", 100.08],
            ["SAME FUND", 101.08],
            ["SAME SIP", 101.96],
          ].map(([t, s]) => (
            <Appear key={t as string} t={s as number} dx={-120} dy={0} style={{ position: "relative", display: "flex", gap: 24, alignItems: "center" }}>
              <Check s={70} />
              <div style={{ fontFamily: "Anton", fontSize: 100, color: P.white, letterSpacing: 4 }}>{t}</div>
            </Appear>
          ))}
        </Center>
        <Center top={250}>
          <div style={{ opacity: dim > 0.9 ? 0 : 1 }}>
            <Kinetic text="FARK SIRF" size={70} delay={at(102.84)} color={P.white} style={{ letterSpacing: 8 }} />
            <Kinetic text="1 DECISION" size={220} font="Anton" delay={at(103.7)} from="scale" gradient="linear-gradient(180deg,#fff7d0,#ffd24a 55%,#c98a00)" glow={P.gold} />
          </div>
        </Center>
      </Camera>
      <LightLeak color={P.gold} strength={0.3} />
    </AbsoluteFill>
  );
};

/* 23. Real enemy is fear */
export const S23: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const strike = interpolate(f, [at(106.85), at(107.2)], [0, 1], { ...cl, easing: ease });
  const g = f >= at(108.0) && f < at(108.0) + 8;
  return (
    <AbsoluteFill>
      <Backdrop mood="crash" seed={24} />
      <Camera push={0.08} shake={[at(108.0)]}>
        <Center top={80}>
          <Kinetic text="SIP KA ASLI DUSHMAN" size={84} font="Anton" delay={at(105.0)} stagger={0.6} color={P.white} />
        </Center>
        <Appear t={106.2} style={{ left: 0, right: 0, top: 260, textAlign: "center" }}>
          <div style={{ display: "inline-block", position: "relative", fontFamily: "Anton", fontSize: 130, color: "#ffffff99" }}>
            MARKET CRASH
            <div style={{ position: "absolute", left: -20, top: "52%", height: 16, width: `${strike * 108}%`, background: P.red, rotate: "-4deg", boxShadow: `0 0 20px ${P.red}` }} />
          </div>
        </Appear>
        <Center top={460}>
          <div style={{ translate: g ? `${(random(`h${f}`) - 0.5) * 50}px 0` : "0 0", textShadow: g ? `10px 0 ${P.rahul}, -10px 0 ${P.red}` : undefined }}>
            <Kinetic text="HUMARA DAR" size={250} font="Anton" delay={at(107.5)} from="scale" color={P.red} glow={P.red} stagger={1.2} />
          </div>
        </Center>
      </Camera>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 60%, transparent 30%, rgba(0,0,0,0.6) 100%)` }} />
    </AbsoluteFill>
  );
};

/* 24. The rules */
export const S24: React.FC = () => {
  const rules: [string, string, number, string][] = [
    ["1", "Crash mein SIP mat roko", 108.72, P.red],
    ["2", "Ho sake to SIP badhao", 110.48, P.green],
    ["3", "Crash = SIP ka asli kaam", 111.94, P.gold],
  ];
  return (
    <AbsoluteFill>
      <Backdrop mood="recover" seed={25} />
      <Camera push={0.05}>
        <Center top={70}>
          <Kinetic text="3 RULES · YAAD RAKHO" size={80} font="Anton" color={P.white} />
        </Center>
        {rules.map(([n, t, s, c], i) => (
          <Appear key={n} t={s} dx={-260} dy={0} style={{ left: 260, top: 230 + i * 200 }}>
            <Glass style={{ width: 1400, padding: "26px 40px", display: "flex", alignItems: "center", gap: 40 }}>
              <div style={{ width: 110, height: 110, borderRadius: 30, background: c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Anton", fontSize: 80, color: P.ink, boxShadow: `0 0 40px ${c}88` }}>{n}</div>
              <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 70, color: P.white }}>{t}</div>
            </Glass>
          </Appear>
        ))}
      </Camera>
    </AbsoluteFill>
  );
};

/* 25. CTA: are you Rahul or Aman? + channel card */
const Bell: React.FC<{ ring: number }> = ({ ring }) => (
  <svg width={60} height={60} viewBox="0 0 60 60" style={{ rotate: `${Math.sin(ring * 1.4) * 22 * Math.max(0, 1 - ring / 40)}deg`, transformOrigin: "30px 6px" }}>
    <path d="M30 6 C18 6 14 16 14 26 L14 38 L8 46 L52 46 L46 38 L46 26 C46 16 42 6 30 6 Z" fill={P.gold} />
    <circle cx={30} cy={52} r={6} fill={P.gold} />
  </svg>
);
const PollCard: React.FC<{ who: "rahul" | "aman"; t: number; hit: number; x: number }> = ({ who, t, hit, x }) => {
  const at = useAt();
  const f = useCurrentFrame();
  const col = who === "rahul" ? P.rahul : P.aman;
  const flash = interpolate(f, [at(hit), at(hit) + 6, at(hit) + 20], [0, 1, 0.35], cl);
  const float = Math.sin((f + (who === "rahul" ? 0 : 30)) / 22) * 8;
  return (
    <Appear t={t} dy={120} style={{ left: x, top: 215 }}>
      <div style={{ translate: `0 ${float}px`, scale: 1 + flash * 0.04 }}>
        <div
          style={{
            width: 560,
            height: 430,
            borderRadius: 40,
            position: "relative",
            overflow: "hidden",
            background: `linear-gradient(160deg, ${col}44 0%, rgba(10,14,30,0.92) 62%)`,
            border: `3px solid ${col}`,
            boxShadow: `0 0 ${40 + flash * 60}px ${col}${flash > 0.5 ? "cc" : "66"}, 0 30px 70px #000a`,
          }}
        >
          <div style={{ position: "absolute", left: "50%", top: 30, translate: "-50% 0", width: 300, height: 300, borderRadius: "50%", background: `radial-gradient(circle, ${col}55, transparent 70%)` }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 18, display: "flex", justifyContent: "center" }}>
            <Dude who={who} mood={who === "rahul" ? "proud" : "worried"} size={210} />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 26, textAlign: "center", fontFamily: "Inter" }}>
            <div style={{ fontFamily: "Anton", fontSize: 84, color: col, letterSpacing: 4, lineHeight: 1, textShadow: `0 0 30px ${col}` }}>{who.toUpperCase()}</div>
            <div style={{ fontWeight: 800, fontSize: 30, color: "#ffffffd0", marginTop: 6 }}>{who === "rahul" ? "Crash mein bhi SIP chalu" : "Darr ke SIP rok di"}</div>
          </div>
        </div>
      </div>
    </Appear>
  );
};
export const S25: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const click = at(120.32);
  const sub = f >= click + 3;
  const cur = interpolate(f, [click - 22, click], [0, 1], { ...cl, easing: ease });
  const vs = useSpring(at(116.9), { damping: 9 });
  const pulse = 1 + Math.sin(f / 5) * 0.04;
  const comment = useSpring(at(118.08));
  return (
    <AbsoluteFill>
      <Backdrop mood="night" seed={26} />
      <AbsoluteFill style={{ background: `linear-gradient(90deg, ${P.rahul}22, transparent 40%, transparent 60%, ${P.aman}22)` }} />
      <Camera push={0.04}>
        <Center top={60}>
          <Kinetic text="AAP KAUN HO?" size={110} font="Anton" delay={at(115.55)} color={P.white} glow={P.purple} stagger={1.2} />
        </Center>
        <PollCard who="rahul" t={115.9} hit={116.56} x={330} />
        <PollCard who="aman" t={116.1} hit={117.4} x={1030} />
        <div style={{ position: "absolute", left: 960 - 75, top: 360, width: 150, height: 150, borderRadius: "50%", scale: vs * pulse, rotate: `${(1 - vs) * 180 - 8}deg`, background: `radial-gradient(circle at 35% 30%, #fff, ${P.gold} 50%, #c47a00)`, border: "6px solid #000", boxShadow: `0 0 50px ${P.gold}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Anton", fontSize: 76, color: P.ink }}>
          VS
        </div>
        <div style={{ position: "absolute", left: 960 - 300, top: 662, width: 600, textAlign: "center", opacity: comment, scale: 0.7 + 0.3 * comment }}>
          <span style={{ background: P.gold, color: P.ink, fontFamily: "Inter", fontWeight: 900, fontSize: 30, padding: "10px 26px", borderRadius: 999, boxShadow: `0 0 30px ${P.gold}88` }}>COMMENT MEIN LIKHO ↓</span>
        </div>
        {/* channel card */}
        <Appear t={118.85} dy={140} style={{ left: 960 - 560, top: 735 }}>
          <div style={{ width: 1120, height: 150, borderRadius: 999, display: "flex", alignItems: "center", padding: "0 18px", gap: 26, background: "linear-gradient(90deg, rgba(20,26,48,0.95), rgba(12,16,32,0.95))", border: "2px solid #ffffff30", boxShadow: `0 30px 70px #000b, 0 0 40px ${P.green}33` }}>
            <div style={{ width: 116, height: 116, borderRadius: "50%", padding: 5, background: `conic-gradient(from ${f * 4}deg, ${P.green}, ${P.rahul}, ${P.gold}, ${P.green})` }}>
              <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "#0b1622", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Anton", fontSize: 64, color: P.green }}>₹</div>
            </div>
            <div style={{ fontFamily: "Inter", flex: 1 }}>
              <div style={{ fontWeight: 900, fontSize: 56, color: P.white, lineHeight: 1 }}>
                <span style={{ color: P.green }}>@</span>mintwithsid
              </div>
              <div style={{ fontWeight: 700, fontSize: 26, color: "#ffffffaa", marginTop: 8 }}>Money stories · SIP · Saving hacks</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginRight: 14 }}>
              <div style={{ height: 96, padding: "0 40px", borderRadius: 999, background: sub ? "#2c2f3a" : "linear-gradient(180deg,#ff2a4a,#d80027)", display: "flex", alignItems: "center", fontFamily: "Inter", fontWeight: 900, fontSize: 40, color: "#fff", boxShadow: sub ? "none" : `0 0 ${30 + Math.sin(f / 4) * 14}px #ff2a4a`, scale: f >= click && f < click + 5 ? 0.9 : 1 }}>
                {sub ? "SUBSCRIBED ✓" : "SUBSCRIBE"}
              </div>
              <Bell ring={sub ? f - click - 3 : 999} />
            </div>
          </div>
        </Appear>
        <Burst at={click + 3} x={1330} y={810} color={P.gold} n={30} spread={320} />
        <svg width={70} height={80} viewBox="0 0 70 80" style={{ position: "absolute", left: interpolate(cur, [0, 1], [1650, 1300]), top: interpolate(cur, [0, 1], [1060, 825]), opacity: f > click - 22 && f < click + 45 ? 1 : 0, scale: f >= click && f < click + 5 ? 0.85 : 1 }}>
          <path d="M8 4 L8 62 L22 50 L32 74 L42 70 L32 46 L52 46 Z" fill="#fff" stroke="#000" strokeWidth={4} strokeLinejoin="round" />
        </svg>
      </Camera>
      <LightLeak color={P.purple} strength={0.3} />
    </AbsoluteFill>
  );
};

export const SHOTS: { t: number; C: React.FC; tr: import("./fx").Tr }[] = [
  { t: 0, C: S1, tr: "none" },
  { t: 3.44, C: S2, tr: "slice" },
  { t: 9.46, C: S3, tr: "zoom" },
  { t: 13.62, C: S4, tr: "iris" },
  { t: 19.52, C: S5, tr: "push" },
  { t: 24.98, C: S6, tr: "wipeUp" },
  { t: 30.28, C: S7, tr: "glitch" },
  { t: 35.46, C: S8, tr: "flash" },
  { t: 38.34, C: S9, tr: "push" },
  { t: 43.94, C: S10, tr: "zoom" },
  { t: 49.78, C: S11, tr: "iris" },
  { t: 53.62, C: S12, tr: "blinds" },
  { t: 57.4, C: S13, tr: "zoom" },
  { t: 60.05, C: S14, tr: "flash" },
  { t: 65.38, C: S15, tr: "push" },
  { t: 69.06, C: S16, tr: "slice" },
  { t: 74.6, C: S17, tr: "wipeUp" },
  { t: 80.86, C: S18, tr: "glitch" },
  { t: 84.94, C: S19, tr: "flash" },
  { t: 89.34, C: S20, tr: "push" },
  { t: 93.62, C: S21, tr: "slice" },
  { t: 100.04, C: S22, tr: "zoom" },
  { t: 104.9, C: S23, tr: "glitch" },
  { t: 108.68, C: S24, tr: "blinds" },
  { t: 115.47, C: S25, tr: "iris" },
];
