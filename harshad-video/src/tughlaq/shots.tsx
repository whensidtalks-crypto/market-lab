/* Shots for the Tughlaq token-currency story. Times are absolute voiceover seconds (see captions.json). */
import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { Backdrop, Burst, Camera, cl, ease, Glass, Kinetic, LightLeak, Odometer, P, Pill, Tr, useAt, useSpring } from "../sip/fx";
import { Actor, IndiaRoom, useNow } from "../kakeibo/sets";
import { Coin, Farmaan, House, Karigar, Parchment, SEPIA, Skyline, Stamp, SultanSilhouette, Vault } from "./art";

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
const Title: React.FC<{ children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties }> = ({ children, size = 110, color = SEPIA.ink, style }) => (
  <div style={{ fontFamily: "Anton", fontSize: size, color, letterSpacing: 3, lineHeight: 1.05, textAlign: "center", ...style }}>{children}</div>
);

/* coins falling from the sky */
const CoinRain: React.FC<{ from: number; n?: number; kind?: "copper" | "rupee" | "gold"; speed?: number; fake?: boolean }> = ({ from, n = 40, kind = "copper", speed = 1, fake = true }) => {
  const f = useCurrentFrame();
  const at = useAt();
  const t = f - at(from);
  if (t < 0) return null;
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const delay = random(`rd${i}`) * 40;
        const x = random(`rx${i}`) * 1920;
        const sz = 50 + random(`rs${i}`) * 70;
        const y = -150 + (t - delay) * (14 + random(`rv${i}`) * 10) * speed;
        if (t < delay) return null;
        const land = 1080 - 60 - random(`rl${i}`) * 140;
        return (
          <div key={i} style={{ position: "absolute", left: x, top: Math.min(y, land), rotate: `${random(`rr${i}`) * 90}deg` }}>
            <Coin kind={kind} size={sz} fake={fake} spin={y < land ? (t + i) / 5 : 0.6} />
          </div>
        );
      })}
    </>
  );
};

/* ======================= SHOTS (long version, Gemini voiceover) ======================= */
const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <Glass style={{ padding: "24px 40px", background: "rgba(30,12,4,0.8)", ...style }}>{children}</Glass>
);
const Big: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({ children, color = "#fff", size = 48 }) => (
  <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: size, color, lineHeight: 1.2 }}>{children}</div>
);
const Tag: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = SEPIA.ink }) => (
  <Pill color={color} style={{ color: color === SEPIA.ink ? SEPIA.paper : P.ink, fontSize: 34, letterSpacing: 2 }}>
    {children}
  </Pill>
);

/* 1. Hook */
const S1: React.FC = () => {
  const at = useAt();
  const xs = [140, 470, 800, 1130, 1460];
  return (
    <AbsoluteFill>
      <Camera push={0.1} shake={[at(2.6)]} punch={[at(2.6)]}>
        <Parchment dusk />
        <Skyline y={760} color="#2a1208" />
        <CoinRain from={2.2} n={30} />
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 22%, #2a0e0699 0%, transparent 55%)" }} />
        {xs.map((x, i) => (
          <House key={i} x={x + 40} y={700} pop={useRamp(0.6 + i * 0.3, 1.0 + i * 0.3)} w={220} />
        ))}
        <Center top={130}>
          <Kinetic text="HAR GHAR MEIN" size={110} font="Anton" color="#fff" stagger={1} />
          <div style={{ height: 14 }} />
          <Kinetic text="PAISE CHHAPNE LAGEIN?" delay={at(1.2)} size={140} font="Anton" color={P.gold} glow="#ff8a2a" stagger={0.9} />
        </Center>
      </Camera>
    </AbsoluteFill>
  );
};

/* 2. It really happened; result: market turned to dust */
const S2: React.FC = () => {
  const at = useAt();
  const k = useSpring(at(4.3), { damping: 11, stiffness: 200 });
  const k2 = useSpring(at(7.3), { damping: 11, stiffness: 200 });
  return (
    <AbsoluteFill>
      <Camera push={0.06} shake={[at(7.3)]}>
        <Parchment />
        <Center top={150}>
          <Title size={64} style={{ opacity: 0.75 }}>YE KOI KAHAANI NAHI...</Title>
          <div style={{ marginTop: 50 }}>
            <Stamp k={Math.min(1, k)} text="SACH MEIN HUA THA" size={140} />
          </div>
          <Appear t={5.9} style={{ position: "relative", marginTop: 70 }}>
            <Title size={70}>NATEEJA?</Title>
          </Appear>
          <div style={{ marginTop: 20 }}>
            <Stamp k={Math.min(1, k2)} text="BAZAAR = MITTI" size={110} color="#6b4a2a" rot={6} />
          </div>
        </Center>
      </Camera>
    </AbsoluteFill>
  );
};

/* 3. Genius or mad? */
const S3: React.FC = () => {
  const at = useAt();
  const g = useSpring(at(10.0));
  const m = useSpring(at(12.6));
  return (
    <AbsoluteFill>
      <Camera push={0.08}>
        <Parchment dark={0.25} />
        <div style={{ position: "absolute", left: 760, top: 300 }}>
          <SultanSilhouette scale={1.3} />
        </div>
        <Center top={90}>
          <Title size={72} color={SEPIA.paper}>EK SULTAN, DO NAAM</Title>
        </Center>
        <div style={{ position: "absolute", left: 140, top: 450, rotate: "-6deg", scale: 0.4 + 0.6 * g, opacity: Math.min(1, g * 1.4) }}>
          <Card style={{ borderTop: `8px solid ${P.gold}` }}>
            <Big color={P.gold} size={90}>
              💡 GENIUS?
            </Big>
          </Card>
        </div>
        <div style={{ position: "absolute", right: 140, top: 450, rotate: "6deg", scale: 0.4 + 0.6 * m, opacity: Math.min(1, m * 1.4) }}>
          <Card style={{ borderTop: `8px solid ${P.red}` }}>
            <Big color={P.red} size={90}>
              🌀 PAAGAL?
            </Big>
          </Card>
        </div>
      </Camera>
    </AbsoluteFill>
  );
};

/* 4. 1329, Delhi: Sultan Muhammad bin Tughlaq */
const S4: React.FC = () => {
  const yr = Math.round(useRamp(14.2, 15.2, 2026, 1329));
  const sun = useRamp(14.2, 18.9);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Camera push={0.12}>
        <Parchment dusk />
        <div style={{ position: "absolute", left: 960 - 170, top: 420 - sun * 60, width: 340, height: 340, borderRadius: "50%", background: "radial-gradient(circle,#fff3c4,#ffb347 60%,#ffb34700 72%)" }} />
        {[...Array(5)].map((_, i) => (
          <div key={i} style={{ position: "absolute", top: 260 + i * 34, left: ((f * (1 + i * 0.3) + i * 400) % 2300) - 300, fontSize: 30, color: "#2a1208" }}>
            ︶
          </div>
        ))}
        <Skyline y={560} />
        <Center top={90}>
          <div style={{ fontFamily: "Anton", fontSize: 220, color: "#fff", textShadow: "0 10px 40px #5a1a0a", letterSpacing: 8 }}>{yr}</div>
          <Appear t={15.4} style={{ position: "relative" }}>
            <Title size={80} color="#fff" style={{ letterSpacing: 24, textShadow: "0 4px 20px #5a1a0a, 0 0 8px #5a1a0a" }}>
              DELHI
            </Title>
          </Appear>
        </Center>
        <Appear t={16.8} style={{ left: 0, right: 0, top: 470 }}>
          <Center>
            <Tag color={P.gold}>SULTAN MUHAMMAD BIN TUGHLAQ</Tag>
          </Center>
        </Appear>
      </Camera>
    </AbsoluteFill>
  );
};

/* 5. The capital shift: Delhi -> Daulatabad */
const S5: React.FC = () => {
  const route = useRamp(20.5, 23.2);
  const f = useCurrentFrame();
  const A = { x: 1180, y: 250 };
  const B = { x: 760, y: 760 };
  const px = A.x + (B.x - A.x) * route;
  const py = A.y + (B.y - A.y) * route - Math.sin(route * Math.PI) * 120;
  return (
    <AbsoluteFill>
      <Camera push={0.06}>
        <Parchment />
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
          <path d="M760 120 Q980 60 1240 140 Q1420 260 1360 470 Q1300 640 1120 760 Q980 900 900 1000 Q780 900 640 760 Q520 600 560 400 Q600 200 760 120 Z" fill="#c9a66b" stroke="#6b4a2a" strokeWidth={5} opacity={0.8} />
          <path d={`M${A.x} ${A.y} Q${(A.x + B.x) / 2} ${(A.y + B.y) / 2 - 120} ${B.x} ${B.y}`} fill="none" stroke={SEPIA.red} strokeWidth={8} strokeDasharray="22 16" pathLength={1} style={{ strokeDasharray: `${route} 1` }} />
          {[A, B].map((p, i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r={22} fill={SEPIA.red} />
              <circle cx={p.x} cy={p.y} r={36 + (f % 30)} fill="none" stroke={SEPIA.red} strokeWidth={3} opacity={1 - (f % 30) / 30} />
            </g>
          ))}
        </svg>
        <div style={{ position: "absolute", left: px - 40, top: py - 70, fontSize: 70, scale: "-1 1" }}>🐪</div>
        <div style={{ position: "absolute", left: A.x + 50, top: A.y - 40 }}>
          <Title size={64}>DELHI</Title>
        </div>
        <div style={{ position: "absolute", left: B.x - 470, top: B.y - 40, opacity: route > 0.9 ? 1 : 0.3 }}>
          <Title size={64}>DAULATABAD</Title>
        </div>
        <Appear t={19.2} style={{ left: 120, top: 110 }}>
          <Card>
            <Big color={SEPIA.gold}>Poori RAJDHANI shift!</Big>
          </Card>
        </Appear>
        <Appear t={21.0} style={{ right: 120, top: 120 }}>
          <Tag>1327</Tag>
        </Appear>
      </Camera>
    </AbsoluteFill>
  );
};

/* Chinese-style paper note */
const PaperNote: React.FC<{ w?: number }> = ({ w = 360 }) => (
  <div style={{ width: w, height: w * 1.45, background: "linear-gradient(180deg,#d8c39a,#c4a878)", border: "10px double #3a2a1a", position: "relative", boxShadow: "0 30px 60px #0007" }}>
    <div style={{ position: "absolute", left: 24, right: 24, top: 24, height: w * 0.2, border: "4px solid #3a2a1a", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "serif", fontSize: w * 0.12, color: "#3a2a1a" }}>寶 鈔</div>
    <div style={{ position: "absolute", left: w * 0.25, right: w * 0.25, top: w * 0.4, height: w * 0.5, display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 6 }}>
      {[...Array(15)].map((_, i) => (
        <div key={i} style={{ borderRadius: "50%", border: "3px solid #3a2a1a", aspectRatio: "1" }} />
      ))}
    </div>
    <div style={{ position: "absolute", right: 30, bottom: 30, width: w * 0.28, height: w * 0.28, background: "#b3261e", opacity: 0.85, borderRadius: 6, color: "#f1dfb6", fontFamily: "serif", fontSize: w * 0.1, display: "flex", alignItems: "center", justifyContent: "center" }}>印</div>
  </div>
);

/* 6. China's paper money -> 'let's try something new' */
const S6: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const bulb = useSpring(at(28.3), { damping: 9, stiffness: 200 });
  return (
    <AbsoluteFill>
      <Camera push={0.07}>
        <Parchment />
        <div style={{ position: "absolute", left: 220, top: 200, rotate: `${Math.sin(f / 30) * 3 - 6}deg` }}>
          <Appear t={24.3} style={{ position: "relative" }}>
            <PaperNote w={380} />
          </Appear>
        </div>
        <Appear t={24.6} style={{ left: 760, top: 210 }}>
          <Tag>CHINA</Tag>
          <div style={{ marginTop: 24 }}>
            <Title size={90} style={{ textAlign: "left" }}>
              KAAGAZ KA NOTE
            </Title>
            <Big color={SEPIA.ink} size={44}>
              = vyapaar mein paisa
            </Big>
          </div>
        </Appear>
        <div style={{ position: "absolute", left: 780, top: 580, display: "flex", alignItems: "center", gap: 30, opacity: Math.min(1, bulb * 1.4), scale: 0.5 + 0.5 * bulb }}>
          <div style={{ fontSize: 130, filter: `drop-shadow(0 0 40px ${P.gold})` }}>💡</div>
          <Card>
            <Big color={SEPIA.gold} size={56}>
              "Hum bhi kuch NAYA karte hain!"
            </Big>
          </Card>
        </div>
      </Camera>
    </AbsoluteFill>
  );
};

/* 7. Silver out, copper + brass in */
const S7: React.FC = () => {
  const out = useRamp(31.0, 31.6);
  const at = useAt();
  const inK = useSpring(at(31.7));
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Camera push={0.06}>
        <Parchment />
        <div style={{ position: "absolute", left: 120, top: 250 }}>
          <SultanSilhouette scale={1.45} />
        </div>
        <Appear t={30.2} style={{ left: 900, top: 260 }}>
          <div style={{ translate: `${out * 900}px ${out * -200}px`, rotate: `${out * 120}deg`, opacity: 1 - out * 0.8, textAlign: "center" }}>
            <Coin kind="silver" size={300} spin={f / 30} />
            <Title size={56}>CHAANDI</Title>
          </div>
        </Appear>
        <div style={{ position: "absolute", left: 860, top: 300, display: "flex", gap: 60, opacity: Math.min(1, inK * 1.4), scale: 0.5 + 0.5 * inK }}>
          <div style={{ textAlign: "center" }}>
            <Coin kind="copper" size={260} spin={f / 25} />
            <Title size={56}>TAAMBA</Title>
          </div>
          <div style={{ textAlign: "center" }}>
            <Coin kind="gold" size={260} spin={f / 22 + 1} />
            <Title size={56}>PEETAL</Title>
          </div>
        </div>
        <Burst at={at(31.7)} x={1300} y={430} color={SEPIA.copper} />
      </Camera>
    </AbsoluteFill>
  );
};

/* 8. Royal order: copper = silver tanka */
const S8: React.FC = () => {
  const open = useRamp(33.8, 34.6);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Camera push={0.07}>
        <Parchment dark={0.15} />
        <Center top={150}>
          <Farmaan open={open} w={900}>
            <div style={{ fontFamily: "Anton", fontSize: 72, letterSpacing: 6, color: SEPIA.red }}>SHAHI FARMAAN</div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 30, marginTop: 30 }}>
              <Coin kind="copper" size={160} spin={f / 30} />
              <div style={{ fontFamily: "Anton", fontSize: 120 }}>=</div>
              <Coin kind="silver" size={160} spin={f / 30 + 1} />
            </div>
            <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 40, marginTop: 20 }}>Taambe ka sikka = Chaandi ka tanka</div>
          </Farmaan>
        </Center>
      </Camera>
    </AbsoluteFill>
  );
};

/* 9. Smart idea: face value > metal value (even today) */
const S9: React.FC = () => {
  const face = useRamp(39.0, 39.8);
  const metal = useRamp(40.4, 41.2);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Camera push={0.06}>
        <Backdrop mood="gold" seed={4} />
        <Center top={100}>
          <Kinetic text="IDEA SMART THA" size={110} font="Anton" color={P.gold} stagger={0.8} />
        </Center>
        <div style={{ position: "absolute", left: 220, top: 330 }}>
          <Coin kind="rupee" size={380} spin={Math.sin(f / 25) * 0.6} />
          <div style={{ textAlign: "center", fontFamily: "Inter", fontWeight: 800, fontSize: 32, color: P.soft, marginTop: 10 }}>AAJ KA SIKKA</div>
        </div>
        <div style={{ position: "absolute", left: 800, top: 360, width: 900 }}>
          {[
            { k: face, label: "SIKKE PAR LIKHI KEEMAT", w: 1, c: P.gold },
            { k: metal, label: "ANDAR KI DHAATU KI KEEMAT", w: 0.4, c: SEPIA.copper },
          ].map((b, i) => (
            <div key={i} style={{ marginBottom: 50 }}>
              <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 34, color: "#fff", marginBottom: 12 }}>{b.label}</div>
              <div style={{ height: 70, borderRadius: 35, background: "#ffffff18" }}>
                <div style={{ width: `${b.w * b.k * 100}%`, height: "100%", borderRadius: 35, background: b.c, boxShadow: `0 0 30px ${b.c}88` }} />
              </div>
            </div>
          ))}
          <Appear t={41.2} style={{ position: "relative" }}>
            <Pill color={P.gold} dark>
              Keemat = BHAROSA, dhaatu nahi
            </Pill>
          </Appear>
        </div>
      </Camera>
    </AbsoluteFill>
  );
};

/* 10. The big problem: China had control, here no security */
const S10: React.FC = () => {
  const at = useAt();
  const a = useSpring(at(44.2));
  const b = useSpring(at(46.8));
  return (
    <AbsoluteFill>
      <Camera push={0.06} punch={[at(42.2)]}>
        <Parchment dark={0.3} />
        <Center top={80}>
          <Kinetic text="PAR EK BAHUT BADI DIKKAT..." size={86} font="Anton" color={SEPIA.paper} stagger={0.6} />
        </Center>
        <div style={{ position: "absolute", left: 0, right: 0, top: 260, display: "flex", justifyContent: "center", gap: 120 }}>
          <div style={{ textAlign: "center", opacity: Math.min(1, a * 1.4), scale: 0.6 + 0.4 * a }}>
            <PaperNote w={260} />
            <div style={{ marginTop: 26 }}>
              <Pill color={P.green} dark style={{ fontSize: 34 }}>
                ✓ SARKAARI CONTROL
              </Pill>
            </div>
          </div>
          <div style={{ textAlign: "center", opacity: Math.min(1, b * 1.4), scale: 0.6 + 0.4 * b }}>
            <div style={{ height: 377, display: "flex", alignItems: "center" }}>
              <Coin kind="copper" size={300} />
            </div>
            <div style={{ marginTop: 26 }}>
              <Pill color={P.red} style={{ fontSize: 34 }}>
                ✕ KOI SECURITY NAHI
              </Pill>
            </div>
          </div>
        </div>
      </Camera>
    </AbsoluteFill>
  );
};

/* 11. Every karigar had copper; royal coin == home-made coin */
const S11: React.FC = () => {
  const same = useSpring(useAt()(51.6));
  return (
    <AbsoluteFill>
      <Camera push={0.08}>
        <Parchment dark={0.55} />
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 30% 75%, #ff8a2a55, transparent 60%)" }} />
        <div style={{ position: "absolute", left: 100, top: 380 }}>
          <Karigar scale={1.6} />
        </div>
        <Appear t={49.2} style={{ left: 740, top: 120 }}>
          <Card>
            <Big>
              TAAMBA = <span style={{ color: SEPIA.gold }}>HAR KARIGAR KE PAAS</span>
            </Big>
          </Card>
        </Appear>
        <div style={{ position: "absolute", left: 800, top: 360, display: "flex", alignItems: "center", gap: 40, opacity: Math.min(1, same * 1.4) }}>
          <div style={{ textAlign: "center" }}>
            <Coin kind="copper" size={240} />
            <Big size={36} color={SEPIA.paper}>
              SHAAHI
            </Big>
          </div>
          <div style={{ fontFamily: "Anton", fontSize: 150, color: P.gold, scale: 0.5 + 0.5 * same }}>=</div>
          <div style={{ textAlign: "center" }}>
            <Coin kind="copper" size={240} />
            <Big size={36} color={SEPIA.paper}>
              GHAR KA BANA
            </Big>
          </div>
        </div>
        <Appear t={53.0} style={{ left: 900, top: 760 }}>
          <Pill color={P.red} style={{ fontSize: 40 }}>
            Pehchaan kaise karein? 🤷
          </Pill>
        </Appear>
      </Camera>
    </AbsoluteFill>
  );
};

/* 12. Every house a mint */
const S12: React.FC = () => {
  const at = useAt();
  const sk = useSpring(at(58.3), { damping: 11, stiffness: 200 });
  const cols = 6;
  return (
    <AbsoluteFill>
      <Camera push={0.1} shake={[at(58.3)]}>
        <Parchment dusk />
        {[...Array(12)].map((_, i) => {
          const r = Math.floor(i / cols);
          const c = i % cols;
          const t0 = 54.3 + random(`h${i}`) * 3.0;
          return <House key={i} x={60 + c * 300 + (r ? 150 : 0)} y={330 + r * 300} pop={useRamp(t0, t0 + 0.4)} w={200} />;
        })}
        <Appear t={54.1} style={{ left: 0, right: 0, top: 90 }}>
          <Center>
            <Title size={80} color="#fff" style={{ textShadow: "0 6px 20px #000a" }}>
              GHAR PAR HI SIKKE!
            </Title>
          </Center>
        </Appear>
        <div style={{ position: "absolute", left: 0, right: 0, top: 440, display: "flex", justifyContent: "center" }}>
          <div style={{ background: "#f1dfb6ee", padding: "10px 30px", borderRadius: 20, opacity: Math.min(1, sk) }}>
            <Stamp k={Math.min(1, sk)} text="HAR GHAR EK TAKSAAL" size={120} rot={-6} />
          </div>
        </div>
        <Appear t={56.9} style={{ right: 70, bottom: 170 }}>
          <Tag>— Itihaaskaar likhte hain</Tag>
        </Appear>
      </Camera>
    </AbsoluteFill>
  );
};

/* 13. Gresham's law: hide the gold, pay tax in copper */
const S13: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const hide = useRamp(63.2, 64.4);
  const tax = useRamp(64.8, 66.6);
  const law = useSpring(at(67.0));
  return (
    <AbsoluteFill>
      <Camera push={0.06}>
        <Parchment />
        <Center top={70}>
          <Title size={70}>ECONOMICS KA NIYAM</Title>
        </Center>
        {/* left: matka swallowing gold */}
        <div style={{ position: "absolute", left: 180, top: 230, width: 560, height: 480 }}>
          <Big color={SEPIA.ink} size={40}>
            🏠 ASLI SONA-CHAANDI → CHHUPA DIYA
          </Big>
          <svg viewBox="0 0 300 260" width={420} height={360} style={{ position: "absolute", left: 60, top: 110 }}>
            <ellipse cx={150} cy={160} rx={120} ry={95} fill="#8a4a22" />
            <rect x={95} y={40} width={110} height={40} rx={10} fill="#6e3a18" />
            <ellipse cx={150} cy={42} rx={60} ry={14} fill="#2b1408" />
          </svg>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ position: "absolute", left: 190 + i * 50, top: 40 + hide * 150 + i * 10, opacity: 1 - Math.max(0, hide - 0.7) * 3 }}>
              <Coin kind={i === 1 ? "silver" : "gold"} size={90} spin={f / 20 + i} />
            </div>
          ))}
        </div>
        {/* right: tax desk getting copper */}
        <div style={{ position: "absolute", left: 1040, top: 230, width: 720 }}>
          <Big color={SEPIA.ink} size={40}>
            📜 TAX → TAAMBE MEIN
          </Big>
          <div style={{ position: "absolute", left: 80, top: 330, width: 560, height: 120, background: "#6e3a18", borderRadius: 14 }} />
          {[...Array(Math.round(tax * 9))].map((_, i) => (
            <div key={i} style={{ position: "absolute", left: 110 + (i % 5) * 100, top: 250 - Math.floor(i / 5) * 60 }}>
              <Coin kind="copper" size={96} fake />
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 790, display: "flex", justifyContent: "center", opacity: Math.min(1, law * 1.4), scale: 0.6 + 0.4 * law }}>
          <Card style={{ textAlign: "center" }}>
            <Big color={SEPIA.gold} size={50}>
              BURA PAISA, ACHHE PAISE KO BHAGA DETA HAI
            </Big>
            <div style={{ fontFamily: "Inter", fontWeight: 700, fontSize: 26, color: SEPIA.paper, marginTop: 6, letterSpacing: 3 }}>GRESHAM'S LAW</div>
          </Card>
        </div>
      </Camera>
    </AbsoluteFill>
  );
};

/* 14. Foreign traders refuse */
const S14: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const no = useSpring(at(72.0), { damping: 9, stiffness: 220 });
  const walk = useRamp(71.0, 73.3);
  return (
    <AbsoluteFill>
      <Camera push={0.06}>
        <Parchment dusk />
        <Skyline y={760} color="#2a1208" />
        <div style={{ position: "absolute", left: 1500 - walk * 300, top: 560, fontSize: 200, translate: `0 ${Math.abs(Math.sin(f / 5)) * -10}px` }}>🐪</div>
        <div style={{ position: "absolute", left: 600, top: 520 }}>
          <Coin kind="copper" size={220} fake spin={f / 25} />
        </div>
        <div style={{ position: "absolute", left: 610, top: 470, fontFamily: "Anton", fontSize: 300, color: SEPIA.red, opacity: Math.min(1, no), scale: 2 - no }}>✕</div>
        <Appear t={71.1} style={{ left: 0, right: 0, top: 120 }}>
          <Center>
            <Title size={84} color="#fff">
              BAAHAR KE VYAPAARI: <span style={{ color: P.gold }}>"NAHI CHAHIYE!"</span>
            </Title>
          </Center>
        </Appear>
      </Camera>
    </AbsoluteFill>
  );
};

/* 15. Market flooded; Barani: worth less than clods of earth */
const S15: React.FC = () => {
  const at = useAt();
  const val = useRamp(73.5, 78.0, 100, 0);
  const dust = useRamp(77.6, 78.4);
  return (
    <AbsoluteFill>
      <Camera push={0.08} shake={[at(77.6)]}>
        <Parchment />
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
          {[...Array(5)].map((_, i) => (
            <g key={i} transform={`translate(${100 + i * 370} 520)`}>
              <path d="M0 80 L160 0 L320 80 Z" fill={i % 2 ? "#a8321f" : "#c56a32"} />
              <rect x={20} y={80} width={280} height={230} fill="#8a5232" />
              <rect x={20} y={200} width={280} height={30} fill="#5c2a12" />
            </g>
          ))}
        </svg>
        <CoinRain from={73.4} n={70} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 80, display: "flex", justifyContent: "center" }}>
          <Glass style={{ padding: "26px 50px", background: "rgba(30,12,4,0.85)", textAlign: "center", width: 820 }}>
            <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 30, letterSpacing: 5, color: SEPIA.paper }}>SIKKE KI VALUE</div>
            <div style={{ height: 40, borderRadius: 20, background: "#ffffff22", marginTop: 18, overflow: "hidden" }}>
              <div style={{ width: `${val}%`, height: "100%", background: val > 50 ? P.gold : P.red, boxShadow: `0 0 20px ${val > 50 ? P.gold : P.red}` }} />
            </div>
            <div style={{ fontFamily: "Anton", fontSize: 100, color: dust > 0.5 ? P.red : "#fff", marginTop: 10 }}>{dust > 0.5 ? "MITTI SE BHI KAM" : `${Math.round(val)}%`}</div>
            {dust > 0.5 && <div style={{ fontFamily: "Inter", fontWeight: 700, fontSize: 26, color: SEPIA.paper }}>— Ziauddin Barani, itihaaskaar (14th century)</div>}
          </Glass>
        </div>
        {dust > 0 && <AbsoluteFill style={{ background: `rgba(120,80,40,${dust * 0.25})` }} />}
      </Camera>
    </AbsoluteFill>
  );
};

/* 16. Sultan gives up: treasury redeems every token */
const S16: React.FC = () => {
  const lvl = useRamp(82.2, 85.8, 1, 0.08);
  const f = useCurrentFrame();
  const at = useAt();
  const flow = f >= at(82.2) && f <= at(85.9);
  return (
    <AbsoluteFill>
      <Camera push={0.06}>
        <Parchment dark={0.35} />
        <div style={{ position: "absolute", left: 1080, top: 260 }}>
          <Vault level={lvl} w={720} />
        </div>
        <div style={{ position: "absolute", left: 120, top: 150, width: 640 }}>
          <Appear t={79.9} style={{ position: "relative" }}>
            <Tag color={P.red}>SULTAN NE HAAR MAANI</Tag>
          </Appear>
          <Title size={64} color={SEPIA.paper} style={{ marginTop: 40, textAlign: "left" }}>
            ASLI HO YA NAKLI...
          </Title>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 30 }}>
            {[...Array(18)].map((_, i) => (
              <Coin key={i} kind="copper" size={86} fake={i % 2 === 0} />
            ))}
          </div>
          <Appear t={84.3} style={{ position: "relative", marginTop: 30 }}>
            <Pill color={P.gold} dark style={{ fontSize: 38 }}>
              ↔ BADLE MEIN SONA-CHAANDI
            </Pill>
          </Appear>
        </div>
        {flow &&
          [...Array(6)].map((_, i) => {
            const p = ((f + i * 7) % 40) / 40;
            return (
              <div key={i} style={{ position: "absolute", left: 1200 - p * 500, top: 520 - Math.sin(p * Math.PI) * 220, opacity: 1 - p * 0.3 }}>
                <Coin kind={i % 2 ? "gold" : "silver"} size={70} />
              </div>
            );
          })}
      </Camera>
    </AbsoluteFill>
  );
};

/* 17. Heaps of copper coins lay for years */
const S17: React.FC = () => {
  const pile = useRamp(86.4, 88.6);
  const n = Math.round(pile * 60);
  return (
    <AbsoluteFill>
      <Camera push={0.1}>
        <Parchment dark={0.2} />
        <div style={{ position: "absolute", left: 360, right: 360, bottom: 120, height: 600 }}>
          {[...Array(n)].map((_, i) => {
            const row = Math.floor(Math.sqrt(i));
            const x = (random(`px${i}`) - 0.5) * (1100 - row * 120);
            return (
              <div key={i} style={{ position: "absolute", left: 600 + x - 60, bottom: row * 55 + random(`py${i}`) * 20, rotate: `${random(`pr${i}`) * 60 - 30}deg` }}>
                <Coin kind="copper" size={120} fake={i % 3 === 0} />
              </div>
            );
          })}
        </div>
        <Center top={100}>
          <Title size={86}>TAAMBE KE DHER</Title>
          <Appear t={87.8} style={{ position: "relative", marginTop: 20 }}>
            <Tag color={P.gold}>SAALON TAK PADE RAHE</Tag>
          </Appear>
        </Center>
      </Camera>
    </AbsoluteFill>
  );
};

/* 18. Three years and done */
const S18: React.FC = () => {
  const at = useAt();
  const line = useRamp(89.8, 90.9);
  const sk = useSpring(at(91.2), { damping: 11, stiffness: 200 });
  return (
    <AbsoluteFill>
      <Camera push={0.06} shake={[at(91.2)]}>
        <Parchment />
        <div style={{ position: "absolute", left: 260, right: 260, top: 420 }}>
          <div style={{ height: 14, borderRadius: 7, background: "#0002" }}>
            <div style={{ width: `${line * 100}%`, height: "100%", borderRadius: 7, background: SEPIA.copper }} />
          </div>
          {[1329, 1330, 1331, 1332].map((y, i) => (
            <div key={y} style={{ position: "absolute", left: `${(i / 3) * 100}%`, top: -30, translate: "-50% 0", opacity: line >= i / 3 - 0.01 ? 1 : 0.2, textAlign: "center" }}>
              <div style={{ width: 60, height: 60, borderRadius: 30, background: SEPIA.ink, margin: "0 auto", border: `8px solid ${SEPIA.copper}` }} />
              <div style={{ fontFamily: "Anton", fontSize: 64, color: SEPIA.ink, marginTop: 14 }}>{y}</div>
            </div>
          ))}
        </div>
        <Center top={150}>
          <Title size={90}>SIRF 3 SAAL</Title>
        </Center>
        <Center top={640}>
          <Stamp k={Math.min(1, sk)} text="EXPERIMENT KHATAM" size={130} />
        </Center>
      </Camera>
    </AbsoluteFill>
  );
};

/* 19. Twist: 700 years later, money still melts, slowly */
const S19: React.FC = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const morph = useRamp(92.7, 93.4);
  const melt = useRamp(97.4, 100.6);
  const yr = Math.round(useRamp(93.8, 95.3, 1329, 2026));
  return (
    <AbsoluteFill>
      <Camera push={0.08} punch={[at(92.7)]}>
        <Backdrop mood="crash" seed={3} />
        <LightLeak color="#ff3355" strength={0.25} />
        <Center top={90}>
          <Kinetic text="AB TWIST SUNO" size={96} font="Anton" color="#fff" stagger={0.8} />
          <div style={{ fontFamily: "Anton", fontSize: 80, color: P.gold, marginTop: 10, opacity: yr > 1329 ? 1 : 0 }}>1329 → {yr}</div>
        </Center>
        <div style={{ position: "absolute", left: 960 - 170, top: 340, width: 340, height: 340 }}>
          <div style={{ position: "absolute", inset: 0, opacity: 1 - morph, rotate: `${morph * 180}deg` }}>
            <Coin kind="copper" size={340} spin={f / 20} />
          </div>
          <div style={{ position: "absolute", inset: 0, opacity: morph, scale: `1 ${1 - melt * 0.55}`, transformOrigin: "50% 100%" }}>
            <Coin kind="rupee" size={340} spin={morph < 1 ? (1 - morph) * 3 : 0} />
          </div>
          {melt > 0 && <div style={{ position: "absolute", left: 10, right: 10, top: 300, height: 40 + melt * 60, borderRadius: "50%", background: "radial-gradient(ellipse,#cfd6dc,#8a949c 70%,transparent 72%)" }} />}
          {[...Array(5)].map((_, i) => {
            const p = ((f + i * 11) % 50) / 50;
            return melt > 0.05 ? <div key={i} style={{ position: "absolute", left: 60 + i * 50, top: 300 + p * 120, width: 14, height: 26, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: "#cfd6dc", opacity: 1 - p }} /> : null;
          })}
        </div>
        <Appear t={96.5} style={{ left: 0, right: 0, top: 760 }}>
          <Center>
            <Title size={80} color="#fff">
              AAJ BHI PAISA <span style={{ color: P.red }}>GALTA</span> HAI
            </Title>
          </Center>
        </Appear>
        <Appear t={99.0} style={{ right: 140, top: 420 }} sc={1.4}>
          <Pill color={P.red} style={{ fontSize: 44 }}>
            🐢 BAS DHEERE
          </Pill>
        </Appear>
      </Camera>
    </AbsoluteFill>
  );
};

/* 20. Inflation = money grows faster than goods */
const S20: React.FC = () => {
  const money = useRamp(103.4, 106.0);
  const price = useRamp(105.4, 107.6, 100, 160);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Camera push={0.05}>
        <Backdrop mood="night" seed={6} />
        <Center top={80}>
          <Kinetic text="MEHNGAI" size={150} font="Anton" color={P.red} glow={P.red} stagger={1} />
        </Center>
        <div style={{ position: "absolute", left: 200, bottom: 230, width: 520, textAlign: "center" }}>
          <div style={{ height: 420, display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 6, flexWrap: "wrap-reverse", alignContent: "flex-start" }}>
            {[...Array(Math.round(6 + money * 30))].map((_, i) => (
              <div key={i} style={{ width: 120, height: 34, borderRadius: 6, background: "linear-gradient(90deg,#3aa86b,#22e07a)", border: "2px solid #0b5", fontFamily: "Inter", fontWeight: 900, fontSize: 20, color: "#063", display: "flex", alignItems: "center", justifyContent: "center" }}>
                ₹ ₹ ₹
              </div>
            ))}
          </div>
          <Big>💵 PAISA: tez badha</Big>
        </div>
        <div style={{ position: "absolute", left: 800, bottom: 230, width: 400, textAlign: "center" }}>
          <div style={{ height: 420, display: "flex", alignItems: "flex-end", justifyContent: "center", fontSize: 120 }}>🛒</div>
          <Big>📦 CHEEZEIN: utni hi</Big>
        </div>
        <div style={{ position: "absolute", right: 160, top: 360, rotate: `${Math.sin(f / 10) * 4}deg` }}>
          <div style={{ background: "#fff", color: P.ink, padding: "30px 44px", borderRadius: "20px 60px 60px 20px", fontFamily: "Anton", fontSize: 110, boxShadow: "0 20px 50px #000a" }}>
            ₹{Math.round(price)}
          </div>
          <div style={{ textAlign: "center", fontFamily: "Inter", fontWeight: 900, fontSize: 34, color: P.red, marginTop: 14 }}>DAAM ↑</div>
        </div>
      </Camera>
    </AbsoluteFill>
  );
};

/* 21. RBI target ~4% (band 2-6) and today ~6% */
const S21: React.FC = () => {
  const n1 = useRamp(109.8, 110.8, 0, 4);
  const n2 = useRamp(112.8, 113.6, 0, 2);
  const v = n1 + n2;
  const ang = -90 + (v / 10) * 180;
  return (
    <AbsoluteFill>
      <Camera push={0.05}>
        <Backdrop mood="night" seed={8} />
        <Appear t={108.3} style={{ left: 120, top: 150 }}>
          <Tag color={P.rahul}>RBI KA TARGET</Tag>
          <div style={{ fontFamily: "Anton", fontSize: 200, color: "#fff", marginTop: 10 }}>4%</div>
          <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 34, color: P.soft }}>(2% se 6% ke beech)</div>
        </Appear>
        <div style={{ position: "absolute", right: 140, top: 180, width: 860, height: 520 }}>
          <svg viewBox="0 0 860 520" width={860} height={520}>
            {[...Array(10)].map((_, i) => {
              const a0 = Math.PI + (i / 10) * Math.PI;
              const a1 = Math.PI + ((i + 1) / 10) * Math.PI;
              const r = 380;
              const col = i < 2 ? "#2fd4ff" : i < 6 ? "#22e07a" : i < 7 ? "#ff9f1c" : "#ff3355";
              return <path key={i} d={`M${430 + r * Math.cos(a0)} ${450 + r * Math.sin(a0)} A${r} ${r} 0 0 1 ${430 + r * Math.cos(a1)} ${450 + r * Math.sin(a1)}`} stroke={col} strokeWidth={60} fill="none" opacity={0.85} />;
            })}
            {[0, 2, 4, 6, 8, 10].map((k) => {
              const a = Math.PI + (k / 10) * Math.PI;
              return (
                <text key={k} x={430 + 300 * Math.cos(a)} y={460 + 300 * Math.sin(a)} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={34} fill="#fff">
                  {k}%
                </text>
              );
            })}
            <g transform={`rotate(${ang} 430 450)`}>
              <path d="M420 450 L430 120 L440 450 Z" fill="#fff" />
            </g>
            <circle cx={430} cy={450} r={30} fill="#fff" />
          </svg>
          <div style={{ position: "absolute", left: 0, right: 0, top: 470, textAlign: "center", fontFamily: "Anton", fontSize: 90, color: v > 5 ? P.red : P.green }}>ABHI: ~{v.toFixed(0)}%</div>
        </div>
      </Camera>
    </AbsoluteFill>
  );
};

/* 22. 6% vs 2.5% */
const S22: React.FC = () => {
  const at = useAt();
  const b = useRamp(115.6, 116.8);
  const gap = useSpring(at(117.2));
  const H = 520;
  const Bar: React.FC<{ k: number; v: number; color: string; label: string }> = ({ k, v, color, label }) => (
    <div style={{ width: 300, textAlign: "center" }}>
      <div style={{ fontFamily: "Anton", fontSize: 90, color, opacity: k > 0.05 ? 1 : 0 }}>{(v * k).toFixed(1).replace(".0", "")}%</div>
      <div style={{ height: H, display: "flex", alignItems: "flex-end" }}>
        <div style={{ width: "100%", height: (H * v * k) / 6, borderRadius: "24px 24px 0 0", background: `linear-gradient(180deg,${color},${color}66)`, boxShadow: `0 0 40px ${color}66` }} />
      </div>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 36, color: "#fff", marginTop: 16 }}>{label}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <Camera push={0.05}>
        <Backdrop mood="crash" seed={5} />
        <div style={{ position: "absolute", right: 200, top: 120, display: "flex", gap: 80, alignItems: "flex-end" }}>
          <Bar k={1} v={6} color={P.red} label="MEHNGAI" />
          <Bar k={b} v={2.5} color={P.green} label="SAVINGS A/C" />
        </div>
        <div style={{ position: "absolute", left: 150, top: 360, opacity: Math.min(1, gap * 1.4), scale: 0.6 + 0.4 * gap }}>
          <Glass style={{ padding: "26px 44px" }} tint="255,60,90">
            <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 30, letterSpacing: 4, color: P.soft }}>HAR SAAL ASLI NUKSAAN</div>
            <div style={{ fontFamily: "Anton", fontSize: 150, color: P.red }}>~3.5%</div>
          </Glass>
        </div>
      </Camera>
    </AbsoluteFill>
  );
};

/* 23. Rule of 72: prices double in 12 years */
const S23: React.FC = () => {
  const at = useAt();
  const eq = useSpring(at(121.6));
  const yrs = useRamp(124.3, 126.6, 0, 12);
  const price = 100 * Math.pow(1.06, yrs);
  return (
    <AbsoluteFill>
      <Camera push={0.05}>
        <Backdrop mood="gold" seed={9} />
        <Center top={110}>
          <Tag color={P.gold}>⚡ 72 KA RULE</Tag>
          <div style={{ display: "flex", alignItems: "center", gap: 30, marginTop: 30, fontFamily: "Anton", fontSize: 170, color: "#fff" }}>
            <span>72</span>
            <span style={{ color: P.gold }}>÷</span>
            <span style={{ color: P.red }}>6%</span>
            <span style={{ opacity: Math.min(1, eq * 1.4) }}>=</span>
            <span style={{ opacity: Math.min(1, eq * 1.4), scale: 0.5 + 0.5 * eq, color: P.gold }}>12 SAAL</span>
          </div>
        </Center>
        <Appear t={124.2} style={{ left: 0, right: 0, top: 560 }}>
          <Center>
            <div style={{ display: "flex", alignItems: "center", gap: 60 }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 110 }}>🛒</div>
                <Big size={36} color={P.soft}>
                  AAJ ₹100
                </Big>
              </div>
              <div style={{ fontFamily: "Anton", fontSize: 100, color: P.gold }}>→</div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "Anton", fontSize: 150, color: P.red }}>₹{Math.round(price)}</div>
                <Big size={36} color={P.soft}>
                  {Math.floor(yrs)} SAAL BAAD
                </Big>
              </div>
            </div>
          </Center>
        </Appear>
        <Appear t={126.2} style={{ right: 160, top: 640 }} sc={1.5}>
          <Pill color={P.red}>DAAM DOUBLE!</Pill>
        </Appear>
      </Camera>
    </AbsoluteFill>
  );
};

/* 24. ₹1 lakh in savings for 12 years */
const S24: React.FC = () => {
  const yrs = useRamp(129.2, 132.4, 0, 12);
  const nominal = 100000 * Math.pow(1.025, yrs);
  const realK = useRamp(133.2, 136.6);
  const real = nominal / (1 + realK * (Math.pow(1.06, 12) - 1));
  const at = useAt();
  return (
    <AbsoluteFill>
      <Camera push={0.06} punch={[at(136.0)]}>
        <IndiaRoom night dim={0.3} />
        <Actor who="rohan" id="s24r" x={400} expr={[[0, "happy"], [133.2, "worried"], [136.0, "shock"]]} pose={{ lU: 8, lF: -6, rU: -60, rF: -95 }} />
        <div style={{ position: "absolute", left: 760, right: 90, top: 130 }}>
          <Glass style={{ padding: "30px 50px", textAlign: "center", background: "rgba(10,14,30,0.8)" }}>
            <div style={{ display: "flex", justifyContent: "center", gap: 20, alignItems: "baseline" }}>
              <div style={{ fontFamily: "Anton", fontSize: 64, color: P.gold }}>{Math.floor(yrs)}</div>
              <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 34, color: "#fff" }}>/ 12 SAAL · SAVINGS @2.5%</div>
            </div>
            <div style={{ height: 14, borderRadius: 7, background: "#ffffff22", margin: "10px 0 22px" }}>
              <div style={{ width: `${(yrs / 12) * 100}%`, height: "100%", borderRadius: 7, background: P.gold }} />
            </div>
            <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 28, letterSpacing: 4, color: P.soft }}>ACCOUNT MEIN</div>
            <Odometer value={Math.round(nominal / 100) * 100} prefix="₹" size={100} color={P.green} />
            <div style={{ height: 2, background: "#ffffff22", margin: "18px 0" }} />
            <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 28, letterSpacing: 4, color: P.soft }}>ASLI KEEMAT (aaj ke hisaab se)</div>
            <Odometer value={Math.round(real / 100) * 100} prefix="₹" size={120} color={realK > 0.3 ? P.red : "#fff"} glow={realK > 0.9 ? P.red : undefined} />
          </Glass>
          <Appear t={133.3} style={{ position: "relative", marginTop: 20, display: "flex", justifyContent: "center" }}>
            <Pill color={P.aman} dark style={{ fontSize: 34 }}>
              Par daam ho gaye DUGNE (6% mehngai)
            </Pill>
          </Appear>
        </div>
      </Camera>
    </AbsoluteFill>
  );
};

/* 25. 1329 vs today: same result */
const S25: React.FC = () => {
  const at = useAt();
  const sk = useSpring(at(141.9), { damping: 11, stiffness: 200 });
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Camera push={0.05} shake={[at(141.9)]}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 960, height: 1080, overflow: "hidden" }}>
          <Parchment />
          <Center top={180} style={{ width: 960 }}>
            <Title size={110}>1329</Title>
            <div style={{ display: "flex", gap: 10, marginTop: 30 }}>
              {[0, 1, 2].map((i) => (
                <Coin key={i} kind="copper" size={150} fake spin={f / 25 + i} />
              ))}
            </div>
            <Title size={64} style={{ marginTop: 30 }}>
              NAKLI SIKKE
            </Title>
          </Center>
        </div>
        <div style={{ position: "absolute", left: 960, top: 0, width: 960, height: 1080, overflow: "hidden" }}>
          <Backdrop mood="crash" seed={7} />
          <Center top={180} style={{ width: 960 }}>
            <Title size={110} color="#fff">
              {Math.round(useRamp(139.4, 140.2, 1329, 2026))}
            </Title>
            <Appear t={139.5} style={{ position: "relative", marginTop: 30 }}>
              <Coin kind="rupee" size={190} spin={f / 25} />
            </Appear>
            <Title size={64} color={P.red} style={{ marginTop: 30 }}>
              MEHNGAI
            </Title>
          </Center>
        </div>
        <div style={{ position: "absolute", left: 954, top: 0, width: 12, height: 1080, background: P.gold, boxShadow: `0 0 30px ${P.gold}` }} />
        <Center top={740}>
          <div style={{ background: "#f1dfb6", padding: "6px 30px", borderRadius: 20, opacity: Math.min(1, sk), textAlign: "center" }}>
            <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 34, color: SEPIA.ink }}>TAREEKA ALAG...</div>
            <Stamp k={Math.min(1, sk)} text="NATEEJA WAHI" size={110} rot={-4} />
          </div>
        </Center>
      </Camera>
    </AbsoluteFill>
  );
};

/* 26. Three rules to protect your money */
const S26: React.FC = () => {
  const cards: { t: number; n: string; icon: string; title: string; sub: string; color: string }[] = [
    { t: 146.6, n: "1", icon: "🛟", title: "EMERGENCY FUND", sub: "3–6 mahine ka kharch, safe aur turant nikal sake", color: P.rahul },
    { t: 152.4, n: "2", icon: "🔍", title: "ASLI RETURN DEKHO", sub: "Return − Mehngai = Asli kamaai", color: P.gold },
    { t: 157.5, n: "3", icon: "📈", title: "LAMBE SAMAY KA PAISA", sub: "Mehngai se tez badhne wali jagah, risk samajhkar", color: P.green },
  ];
  return (
    <AbsoluteFill>
      <Camera push={0.04}>
        <Backdrop mood="recover" seed={2} />
        <Center top={80}>
          <Kinetic text="BACHEIN KAISE?" size={120} font="Anton" color="#fff" stagger={1} />
        </Center>
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", gap: 40 }}>
          {cards.map((c, i) => (
            <Appear key={i} t={c.t} style={{ position: "relative" }}>
              <Glass style={{ width: 540, height: 480, padding: "36px 40px", background: "rgba(5,25,20,0.78)", borderTop: `8px solid ${c.color}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  <div style={{ width: 80, height: 80, borderRadius: 40, background: c.color, color: P.ink, fontFamily: "Anton", fontSize: 54, display: "flex", alignItems: "center", justifyContent: "center" }}>{c.n}</div>
                  <div style={{ fontSize: 80 }}>{c.icon}</div>
                </div>
                <div style={{ fontFamily: "Anton", fontSize: 60, color: c.color, marginTop: 24, lineHeight: 1.1 }}>{c.title}</div>
                <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 34, color: "#fff", marginTop: 16 }}>{c.sub}</div>
              </Glass>
            </Appear>
          ))}
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontFamily: "Inter", fontWeight: 700, fontSize: 22, color: P.soft }}>
          Educational only. Not investment advice. Investments are subject to market risks.
        </div>
      </Camera>
    </AbsoluteFill>
  );
};

/* 27. Comment poll */
const S27: React.FC = () => {
  const at = useAt();
  const a = useSpring(at(163.5));
  const b = useSpring(at(164.9));
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Camera push={0.05}>
        <Parchment dark={0.3} />
        <div style={{ position: "absolute", left: 760, top: 360, opacity: 0.9 }}>
          <SultanSilhouette scale={1.1} />
        </div>
        <Center top={90}>
          <Title size={86} color="#fff">
            AAPKA FAISLA? 💬
          </Title>
        </Center>
        <div style={{ position: "absolute", left: 120, top: 420, scale: 0.5 + 0.5 * a, opacity: Math.min(1, a * 1.4), rotate: `${Math.sin(f / 12) * 2}deg` }}>
          <Card style={{ borderLeft: `10px solid ${P.red}` }}>
            <Big size={70} color={P.red}>
              A) PAAGAL 🌀
            </Big>
          </Card>
        </div>
        <div style={{ position: "absolute", right: 120, top: 420, scale: 0.5 + 0.5 * b, opacity: Math.min(1, b * 1.4), rotate: `${-Math.sin(f / 12) * 2}deg` }}>
          <Card style={{ borderLeft: `10px solid ${P.gold}` }}>
            <Big size={70} color={P.gold}>
              B) TIME SE AAGE 💡
            </Big>
          </Card>
        </div>
        <Appear t={166.6} style={{ left: 0, right: 0, top: 230 }}>
          <Center>
            <Pill color={P.rahul} dark style={{ fontSize: 40 }}>
              COMMENT KARO 👇
            </Pill>
          </Center>
        </Appear>
      </Camera>
    </AbsoluteFill>
  );
};

/* 28. Follow end card */
const S28: React.FC = () => {
  const at = useAt();
  const s = useSpring(at(170.2), { damping: 10, stiffness: 180 });
  return (
    <AbsoluteFill>
      <Camera push={0.06} punch={[at(170.2)]}>
        <Parchment dusk />
        <Skyline y={760} color="#2a1208" />
        <Center top={150}>
          <Kinetic text="ITIHAAS × PAISA" size={110} font="Anton" color="#fff" stagger={0.7} />
          <div style={{ marginTop: 60, scale: 0.5 + 0.5 * s, opacity: Math.min(1, s * 1.4), display: "flex", alignItems: "center", gap: 26, padding: "22px 50px 22px 22px", borderRadius: 999, background: "#0b1020", border: `4px solid ${P.gold}`, boxShadow: `0 0 60px ${P.gold}88` }}>
            <div style={{ width: 110, height: 110, borderRadius: 55, background: P.gold, color: P.ink, fontFamily: "Anton", fontSize: 72, display: "flex", alignItems: "center", justifyContent: "center" }}>₹</div>
            <div>
              <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 70, color: "#fff" }}>@mintwithsid</div>
              <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 30, color: P.gold, letterSpacing: 4 }}>HISTORY × MONEY STORIES</div>
            </div>
          </div>
          <Appear t={170.6} style={{ position: "relative", marginTop: 40 }}>
            <Pill color={P.red} style={{ fontSize: 46 }}>
              + FOLLOW
            </Pill>
          </Appear>
        </Center>
        <Burst at={at(170.3)} x={960} y={380} />
      </Camera>
    </AbsoluteFill>
  );
};

export const SHOTS: { t: number; C: React.FC; tr: Tr }[] = [
  { t: 0, C: S1, tr: "none" },
  { t: 3.82, C: S2, tr: "flash" },
  { t: 8.25, C: S3, tr: "zoom" },
  { t: 14.19, C: S4, tr: "iris" },
  { t: 18.92, C: S5, tr: "push" },
  { t: 24.11, C: S6, tr: "wipeUp" },
  { t: 30.16, C: S7, tr: "slice" },
  { t: 33.76, C: S8, tr: "wipeUp" },
  { t: 36.67, C: S9, tr: "zoom" },
  { t: 42.19, C: S10, tr: "glitch" },
  { t: 49.05, C: S11, tr: "push" },
  { t: 54.02, C: S12, tr: "zoom" },
  { t: 60.09, C: S13, tr: "blinds" },
  { t: 70.99, C: S14, tr: "push" },
  { t: 73.33, C: S15, tr: "slice" },
  { t: 79.83, C: S16, tr: "blinds" },
  { t: 86.29, C: S17, tr: "zoom" },
  { t: 89.71, C: S18, tr: "wipeUp" },
  { t: 92.61, C: S19, tr: "glitch" },
  { t: 101.72, C: S20, tr: "zoom" },
  { t: 108.18, C: S21, tr: "push" },
  { t: 115.26, C: S22, tr: "slice" },
  { t: 118.23, C: S23, tr: "iris" },
  { t: 127.67, C: S24, tr: "push" },
  { t: 138.05, C: S25, tr: "slice" },
  { t: 143.8, C: S26, tr: "iris" },
  { t: 162.9, C: S27, tr: "zoom" },
  { t: 167.42, C: S28, tr: "flash" },
];
export { useNow, inr };
