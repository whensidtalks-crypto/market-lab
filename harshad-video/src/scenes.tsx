import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Bank, BigText, C, Coin, Person, Scene, Stamp, clamp, fade, usePop } from "./kit";

const W = 1920;
const H = 1080;
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute" }}>
    {children}
  </svg>
);

/* Helpers */
const Skyline: React.FC<{ color?: string; tall?: boolean }> = ({ color = C.ink, tall }) => (
  <g fill={color} opacity={0.9}>
    <rect x={120} y={560} width={180} height={300} />
    <rect x={330} y={480} width={140} height={380} />
    <rect x={1460} y={520} width={170} height={340} />
    <rect x={1660} y={600} width={160} height={260} />
    {tall && (
      <g>
        <rect x={820} y={200} width={280} height={660} />
        {Array.from({ length: 12 }).map((_, r) =>
          Array.from({ length: 4 }).map((__, c) => (
            <rect key={`${r}-${c}`} x={845 + c * 62} y={230 + r * 50} width={36} height={26} fill={C.paper} opacity={0.6} />
          )),
        )}
        <text x={960} y={190} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={46} fill={color}>
          STOCK EXCHANGE
        </text>
      </g>
    )}
    <rect x={0} y={860} width={W} height={220} />
  </g>
);

const Chart: React.FC<{
  pts: [number, number][];
  progress: number;
  color: string;
  width?: number;
}> = ({ pts, progress, color, width = 14 }) => {
  const d = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ");
  return (
    <path
      d={d}
      pathLength={1}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeDasharray={1}
      strokeDashoffset={1 - progress}
    />
  );
};

const Bull: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = C.ink }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-110,-60 C-200,-80 -230,-170 -190,-230 C-180,-160 -140,-120 -80,-110 Z" fill={color} />
    <path d="M110,-60 C200,-80 230,-170 190,-230 C180,-160 140,-120 80,-110 Z" fill={color} />
    <ellipse cx={0} cy={0} rx={120} ry={140} fill={color} />
    <ellipse cx={0} cy={90} rx={85} ry={60} fill={C.red} />
    <circle cx={-30} cy={95} r={12} fill={C.ink} />
    <circle cx={30} cy={95} r={12} fill={C.ink} />
    <circle cx={-50} cy={-30} r={16} fill={C.paper} />
    <circle cx={50} cy={-30} r={16} fill={C.paper} />
  </g>
);

const Crown: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <polygon points="-90,40 -90,-30 -45,10 0,-50 45,10 90,-30 90,40" fill={C.gold} stroke="#9a6f00" strokeWidth={6} />
  </g>
);

const Phone: React.FC<{ children?: React.ReactNode; x?: number; y?: number; scale?: number }> = ({
  children,
  x = 960,
  y = 470,
  scale = 1,
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      translate: "-50% -50%",
      scale,
      width: 380,
      height: 720,
      borderRadius: 50,
      background: "#05070f",
      border: "10px solid #2a3355",
      boxShadow: "0 0 80px rgba(34,224,122,0.25)",
      overflow: "hidden",
    }}
  >
    {children}
  </div>
);

/* ---------------- HOOK ---------------- */
export const S0: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene era="1992" caption="*1992.* Bombay ka ek stockbroker...">
      <Svg>
        <Skyline tall />
        {Array.from({ length: 14 }).map((_, i) => (
          <Person
            key={i}
            x={120 + i * 130}
            y={1000 + (i % 2) * 20}
            s={1.1}
            color={i % 3 === 0 ? C.red : C.ink}
            armsUp={(Math.sin(f / 4 + i) + 1) / 2}
          />
        ))}
      </Svg>
      <Stamp text="1992" x={1480} y={330} delay={6} size={110} rot={-6} />
    </Scene>
  );
};

export const S1: React.FC = () => {
  const f = useCurrentFrame();
  const carX = interpolate(f, [0, 40], [-500, 560], { ...clamp, easing: Easing.out(Easing.cubic) });
  const wave = Math.sin(f / 6) * 10;
  return (
    <Scene era="1992" caption="*Lexus* car... *sea-facing* penthouse...">
      <Svg>
        {/* sea */}
        <rect x={0} y={760 + wave} width={W} height={320} fill="#4f7a8a" opacity={0.85} />
        {/* penthouse tower */}
        <g opacity={fade(f, 8, 12)}>
          <rect x={1250} y={160} width={340} height={640} fill={C.ink} />
          <rect x={1220} y={140} width={400} height={50} fill={C.gold} />
          {Array.from({ length: 9 }).map((_, r) =>
            Array.from({ length: 4 }).map((__, c) => (
              <rect key={`${r}-${c}`} x={1280 + c * 78} y={220 + r * 62} width={44} height={34} fill={C.gold} opacity={0.7} />
            )),
          )}
        </g>
        {/* car */}
        <g transform={`translate(${carX},700)`}>
          <path d="M-260,0 L-230,-70 L-120,-80 L-60,-150 L120,-150 L190,-80 L260,-60 L270,0 Z" fill={C.red} />
          <rect x={-40} y={-140} width={70} height={55} fill={C.paper} opacity={0.8} />
          <rect x={50} y={-140} width={70} height={55} fill={C.paper} opacity={0.8} />
          <circle cx={-150} cy={0} r={48} fill={C.ink} />
          <circle cx={160} cy={0} r={48} fill={C.ink} />
          <circle cx={-150} cy={0} r={18} fill={C.paperDark} />
          <circle cx={160} cy={0} r={18} fill={C.paperDark} />
        </g>
      </Svg>
      <Stamp text="LEXUS" x={560} y={420} delay={34} size={70} color={C.ink} />
      <Stamp text="SEA-FACING" x={1000} y={300} delay={50} size={54} color={C.ink} rot={6} />
    </Scene>
  );
};

export const S2: React.FC = () => {
  const p = usePop(4, 10);
  const cr = usePop(28, 8);
  return (
    <Scene era="1992" caption="Poora desh use bulata tha... *'BIG BULL'*">
      <Svg>
        <g transform={`translate(960,520) scale(${p})`}>
          <Bull x={0} y={0} s={1.4} />
        </g>
        <g transform={`translate(960,${interpolate(cr, [0, 1], [-100, 250])})`}>
          <Crown x={0} y={0} s={1.3} />
        </g>
      </Svg>
      <BigText top={790} size={110} color={C.red} delay={40}>
        THE BIG BULL
      </BigText>
    </Scene>
  );
};

/* ---------------- SETUP ---------------- */
export const S3: React.FC = () => {
  const f = useCurrentFrame();
  const plate = usePop(14);
  return (
    <Scene era="1992" caption="Naam tha... *Harshad Mehta*">
      <Svg>
        {/* spotlight */}
        <polygon points="860,0 1060,0 1300,900 620,900" fill={C.white} opacity={0.25 * fade(f, 0, 10)} />
        <g opacity={fade(f, 0, 12)}>
          {/* silhouette in suit */}
          <circle cx={960} cy={330} r={95} fill={C.ink} />
          <path d="M760,820 C760,560 840,470 960,470 C1080,470 1160,560 1160,820 Z" fill={C.ink} />
          <polygon points="960,480 925,560 960,640 995,560" fill={C.paper} />
          <polygon points="960,520 945,560 960,700 975,560" fill={C.red} />
          <text x={960} y={360} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={120} fill={C.paper} opacity={0.5}>
            ?
          </text>
        </g>
      </Svg>
      <div
        style={{
          position: "absolute",
          left: 960,
          top: 760,
          translate: "-50% 0",
          scale: plate,
          background: C.gold,
          color: C.ink,
          fontFamily: "Inter",
          fontWeight: 900,
          fontSize: 72,
          padding: "10px 40px",
          borderRadius: 12,
          border: `6px solid ${C.ink}`,
          whiteSpace: "nowrap",
        }}
      >
        HARSHAD MEHTA
      </div>
    </Scene>
  );
};

const FormulaBox: React.FC<{ x: number; label: string; delay: number; children: React.ReactNode }> = ({
  x,
  label,
  delay,
  children,
}) => {
  const p = usePop(delay);
  return (
    <g transform={`translate(${x},480) scale(${p})`}>
      <rect x={-200} y={-200} width={400} height={400} rx={40} fill={C.paper} stroke={C.ink} strokeWidth={10} />
      {children}
      <text x={0} y={160} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={52} fill={C.ink}>
        {label}
      </text>
    </g>
  );
};

export const S4: React.FC = () => {
  const f = useCurrentFrame();
  const a1 = fade(f, 22, 10);
  const a2 = fade(f, 52, 10);
  return (
    <Scene era="1992" caption="Formula: *bank ka paisa* → stocks → price *UP*">
      <Svg>
        <FormulaBox x={420} label="BANK" delay={4}>
          <Bank x={0} y={90} s={0.85} />
        </FormulaBox>
        <FormulaBox x={960} label="STOCKS" delay={32}>
          <rect x={-120} y={-20} width={50} height={90} fill={C.ink} />
          <rect x={-45} y={-70} width={50} height={140} fill={C.ink} />
          <rect x={30} y={-120} width={50} height={190} fill={C.red} />
        </FormulaBox>
        <FormulaBox x={1500} label="PRICE" delay={62}>
          <polygon points="0,-150 110,0 40,0 40,90 -40,90 -40,0 -110,0" fill={C.red} />
        </FormulaBox>
        <g fontFamily="Inter" fontWeight={900} fontSize={120} fill={C.red}>
          <text x={690} y={520} textAnchor="middle" opacity={a1}>→</text>
          <text x={1230} y={520} textAnchor="middle" opacity={a2}>→</text>
        </g>
      </Svg>
    </Scene>
  );
};

export const S5: React.FC = () => {
  const f = useCurrentFrame();
  const rot = interpolate(f, [0, 20], [-25, -4], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  return (
    <Scene era="1992" caption="Loophole: *Bank Receipts*">
      <div
        style={{
          position: "absolute",
          left: 960,
          top: 470,
          translate: "-50% -50%",
          rotate: `${rot}deg`,
          scale: fade(f, 0, 12),
          width: 900,
          height: 520,
          background: "#f8f0dc",
          border: `8px double ${C.ink}`,
          padding: 40,
          fontFamily: "Liberation Serif",
          color: C.ink,
          boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 700, textAlign: "center", letterSpacing: 6 }}>BANK RECEIPT</div>
        <div style={{ fontSize: 30, textAlign: "center", marginTop: 6 }}>No. 1992 / BR / ****</div>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{ height: 14, background: C.ink, opacity: 0.25, margin: "34px 0 0", width: `${90 - i * 12}%` }} />
        ))}
        <div style={{ position: "absolute", right: 50, bottom: 40, fontSize: 34, fontStyle: "italic" }}>Signature ____</div>
      </div>
      <Stamp text="LOOPHOLE" x={1180} y={640} delay={40} size={110} />
    </Scene>
  );
};

export const S6: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene era="1992" caption="*Hazaaron crore* market mein pump">
      <Svg>
        <Bank x={330} y={760} s={1.3} />
        {/* pipe */}
        <path d="M480,620 C800,620 900,420 1250,420" stroke={C.ink} strokeWidth={60} fill="none" opacity={0.85} />
        {Array.from({ length: 6 }).map((_, i) => {
          const t = ((f * 1.6 + i * 22) % 130) / 130;
          const x = 480 + t * 770;
          const y = 620 - 200 * (3 * t * t - 2 * t * t * t);
          return <Coin key={i} x={x} y={y} r={34} />;
        })}
        {/* market chart */}
        <rect x={1260} y={260} width={520} height={500} rx={30} fill={C.paper} stroke={C.ink} strokeWidth={10} />
        <Chart
          pts={[[1300, 700], [1400, 640], [1480, 660], [1570, 520], [1650, 470], [1740, 320]]}
          progress={interpolate(f, [10, 100], [0, 1], clamp)}
          color={C.red}
        />
      </Svg>
      <BigText top={120} size={96} color={C.red}>
        ₹ HAZAARON CRORE
      </BigText>
    </Scene>
  );
};

/* ---------------- FEVER ---------------- */
export const S7: React.FC = () => {
  const f = useCurrentFrame();
  const prog = interpolate(f, [8, 95], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const price = Math.round(200 + (9000 - 200) * prog);
  return (
    <Scene era="1992" caption="ACC share: *₹200 → ₹9,000*">
      <Svg>
        <line x1={300} y1={820} x2={1650} y2={820} stroke={C.ink} strokeWidth={8} />
        <line x1={300} y1={820} x2={300} y2={180} stroke={C.ink} strokeWidth={8} />
        <Chart
          pts={[[300, 800], [500, 780], [700, 740], [900, 690], [1100, 600], [1300, 450], [1450, 320], [1600, 200]]}
          progress={prog}
          color={C.red}
          width={18}
        />
      </Svg>
      <div
        style={{
          position: "absolute",
          left: 360,
          top: 190,
          fontFamily: "Inter",
          fontWeight: 900,
          color: C.ink,
          fontSize: 54,
        }}
      >
        ACC
        <div style={{ fontSize: 150, color: C.red, lineHeight: 1 }}>₹{price.toLocaleString("en-IN")}</div>
      </div>
    </Scene>
  );
};

export const S8: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene era="1992" caption="Sensex: *record pe record*">
      <div
        style={{
          position: "absolute",
          left: 960,
          top: 420,
          translate: "-50% -50%",
          width: 1300,
          height: 460,
          background: "#111",
          border: `14px solid ${C.ink}`,
          borderRadius: 20,
          fontFamily: "JetBrains Mono",
          color: "#ffb000",
          padding: 40,
          overflow: "hidden",
        }}
      >
        <div style={{ fontSize: 90, fontWeight: 800 }}>SENSEX ▲</div>
        <div style={{ fontSize: 60, marginTop: 30, color: "#39ff7a", whiteSpace: "nowrap", translate: `${-((f * 9) % 900)}px 0px` }}>
          ▲ ACC ▲ ▲ RECORD HIGH ▲ ▲ BULL RUN ▲ ▲ ACC ▲ ▲ RECORD HIGH ▲ ▲ BULL RUN ▲
        </div>
      </div>
      <Stamp text="RECORD!" x={560} y={760} delay={20} size={80} rot={-10} />
      <Stamp text="RECORD!" x={1000} y={790} delay={45} size={80} rot={6} />
      <Stamp text="RECORD!" x={1420} y={760} delay={70} size={80} rot={-4} />
    </Scene>
  );
};

const Bubble: React.FC<{ x: number; y: number; text: string; delay: number }> = ({ x, y, text, delay }) => {
  const p = usePop(delay);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        translate: "-50% -50%",
        scale: p,
        background: C.white,
        border: `6px solid ${C.ink}`,
        borderRadius: 30,
        padding: "14px 28px",
        fontFamily: "Inter",
        fontWeight: 900,
        fontSize: 46,
        color: C.ink,
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  );
};

export const S9: React.FC = () => {
  const f = useCurrentFrame();
  const bob = (i: number) => Math.sin(f / 5 + i) * 8;
  return (
    <Scene era="1992" caption="Chaiwala, taxi driver, students... sab de rahe the *TIPS*">
      <Svg>
        {/* chaiwala with stall */}
        <rect x={250} y={760} width={300} height={140} fill={C.red} />
        <Person x={400} y={760 + bob(0)} s={1.6} color={C.ink} />
        <rect x={470} y={590 + bob(0)} width={40} height={50} rx={6} fill={C.white} stroke={C.ink} strokeWidth={5} />
        {/* taxi */}
        <g transform={`translate(960,${880 + bob(1)})`}>
          <rect x={-230} y={-150} width={460} height={110} rx={20} fill={C.yellow} />
          <rect x={-150} y={-230} width={300} height={90} rx={20} fill={C.ink} />
          <rect x={-130} y={-215} width={110} height={60} fill={C.yellow} opacity={0.6} />
          <rect x={20} y={-215} width={110} height={60} fill={C.yellow} opacity={0.6} />
          <circle cx={-140} cy={-40} r={45} fill={C.ink} />
          <circle cx={140} cy={-40} r={45} fill={C.ink} />
        </g>
        {/* students */}
        <Person x={1430} y={900 + bob(2)} s={1.4} color="#3a5a8c" />
        <Person x={1600} y={900 + bob(3)} s={1.4} color="#7a3a8c" />
      </Svg>
      <Bubble x={400} y={330} text="Ye share lo!" delay={8} />
      <Bubble x={960} y={430} text="Pakka tip hai!" delay={30} />
      <Bubble x={1520} y={340} text="Double hoga!" delay={52} />
    </Scene>
  );
};

export const S10: React.FC = () => {
  const f = useCurrentFrame();
  const tear = interpolate(f, [20, 40], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const box = usePop(55);
  return (
    <Scene era="1992" caption="Logon ne *FD todi*, *gehne beche*">
      <div
        style={{
          position: "absolute",
          left: 560 - tear * 60,
          top: 460,
          translate: "-50% -50%",
          rotate: `${-tear * 14}deg`,
          width: 300,
          height: 380,
          background: "#f8f0dc",
          border: `6px solid ${C.ink}`,
          fontFamily: "Liberation Serif",
          fontSize: 54,
          fontWeight: 700,
          color: C.ink,
          textAlign: "right",
          paddingTop: 140,
          overflow: "hidden",
        }}
      >
        FIXED
      </div>
      <div
        style={{
          position: "absolute",
          left: 860 + tear * 60,
          top: 460,
          translate: "-50% -50%",
          rotate: `${tear * 14}deg`,
          width: 300,
          height: 380,
          background: "#f8f0dc",
          border: `6px solid ${C.ink}`,
          fontFamily: "Liberation Serif",
          fontSize: 54,
          fontWeight: 700,
          color: C.ink,
          paddingTop: 140,
          paddingLeft: 10,
        }}
      >
        DEPOSIT
      </div>
      <Svg>
        <g transform={`translate(1400,520) scale(${box})`}>
          <rect x={-170} y={-60} width={340} height={200} rx={20} fill={C.red} />
          <rect x={-170} y={-140} width={340} height={80} rx={20} fill="#8e2a20" />
          {[-90, 0, 90].map((cx) => (
            <circle key={cx} cx={cx} cy={-60} r={34} fill={C.gold} stroke="#9a6f00" strokeWidth={6} />
          ))}
        </g>
        <text x={1400} y={330} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={110} fill={C.red} opacity={fade(f, 70, 8)}>
          → MARKET
        </text>
      </Svg>
    </Scene>
  );
};

export const S11: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene era="1992" caption="*'Ye market kabhi neeche nahi jayega'*">
      <Svg>
        {Array.from({ length: 12 }).map((_, i) => (
          <Person key={i} x={180 + i * 140} y={1000} s={1.2} color={i % 2 ? C.ink : C.red} armsUp={(Math.sin(f / 3 + i) + 1) / 2} />
        ))}
      </Svg>
      <BigText top={180} size={120} color={C.ink} delay={4}>
        “KABHI NEECHE
      </BigText>
      <BigText top={320} size={120} color={C.red} delay={14}>
        NAHI JAYEGA!”
      </BigText>
    </Scene>
  );
};

/* ---------------- THE TURN ---------------- */
export const S12: React.FC = () => {
  const f = useCurrentFrame();
  const spin = interpolate(f, [0, 30], [720, -3], { ...clamp, easing: Easing.out(Easing.cubic) });
  const sc = interpolate(f, [0, 30], [0.05, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <Scene era="1992" caption="April 1992: journalist *Sucheta Dalal* ki report">
      <div
        style={{
          position: "absolute",
          left: 960,
          top: 470,
          translate: "-50% -50%",
          rotate: `${spin}deg`,
          scale: sc,
          width: 1100,
          height: 680,
          background: "#f3ecd9",
          boxShadow: "0 30px 60px rgba(0,0,0,0.4)",
          padding: "30px 50px",
          fontFamily: "Liberation Serif",
          color: C.ink,
        }}
      >
        <div style={{ fontSize: 70, fontWeight: 700, textAlign: "center", borderBottom: `4px solid ${C.ink}` }}>
          THE MORNING NEWS
        </div>
        <div style={{ fontSize: 26, textAlign: "center", margin: "6px 0 18px" }}>BOMBAY · APRIL 1992</div>
        <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1.0, textAlign: "center" }}>
          BANK MONEY IN THE STOCK MARKET?
        </div>
        <div style={{ fontSize: 30, fontStyle: "italic", textAlign: "center", marginTop: 16 }}>Report: Sucheta Dalal</div>
        <div style={{ display: "flex", gap: 30, marginTop: 24 }}>
          {[0, 1, 2].map((c) => (
            <div key={c} style={{ flex: 1 }}>
              {[0, 1, 2, 3].map((l) => (
                <div key={l} style={{ height: 12, background: C.ink, opacity: 0.25, marginTop: 14 }} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <Stamp text="EXPOSED" x={1600} y={760} delay={50} size={90} />
      <div style={{ position: "absolute", left: 80, bottom: 210, fontFamily: "Inter", fontSize: 22, color: C.ink, opacity: 0.6 }}>
        Illustration — not an actual newspaper page
      </div>
    </Scene>
  );
};

export const S13: React.FC = () => {
  const f = useCurrentFrame();
  const open = interpolate(f, [10, 40], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <Scene era="1992" caption="Banks ka paisa *GAYAB*">
      <Svg>
        <rect x={610} y={160} width={700} height={640} rx={40} fill="#3b3128" />
        <rect x={660} y={210} width={600} height={540} rx={20} fill="#1b1612" />
        <text x={960} y={520} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={110} fill={C.paper} opacity={fade(f, 40, 10) * 0.5}>
          EMPTY
        </text>
        {/* door swinging */}
        <g transform={`translate(660,480) scale(${1 - open * 0.85},1)`}>
          <circle cx={300} cy={0} r={280} fill="#6b5a48" stroke={C.ink} strokeWidth={12} />
          <circle cx={300} cy={0} r={90} fill="none" stroke={C.ink} strokeWidth={16} />
          {[0, 60, 120].map((a) => (
            <line
              key={a}
              x1={300}
              y1={0}
              x2={300 + 130 * Math.cos(((a + f * 2) * Math.PI) / 180)}
              y2={130 * Math.sin(((a + f * 2) * Math.PI) / 180)}
              stroke={C.ink}
              strokeWidth={14}
            />
          ))}
        </g>
      </Svg>
      <Stamp text="₹ GAYAB" x={1500} y={760} delay={55} size={100} />
    </Scene>
  );
};

export const S14: React.FC = () => {
  const f = useCurrentFrame();
  const prog = interpolate(f, [5, 60], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const shake = f > 40 && f < 70 ? Math.sin(f * 3) * 14 : 0;
  return (
    <Scene era="1992" caption="Market *CRASH*">
      <AbsoluteFill style={{ translate: `${shake}px 0px` }}>
        <Svg>
          <line x1={300} y1={860} x2={1650} y2={860} stroke={C.ink} strokeWidth={8} />
          <Chart pts={[[300, 420], [450, 360], [560, 340]]} progress={1} color={C.ink} width={18} />
          <Chart
            pts={[[560, 340], [700, 430], [800, 400], [950, 580], [1050, 550], [1250, 730], [1350, 700], [1600, 850]]}
            progress={prog}
            color={C.red}
            width={20}
          />
        </Svg>
        <BigText top={110} size={170} color={C.red} delay={40}>
          CRASH ▼
        </BigText>
      </AbsoluteFill>
    </Scene>
  );
};

export const S15: React.FC = () => {
  const f = useCurrentFrame();
  const fall = interpolate(f, [40, 100], [0, 520], { ...clamp, easing: Easing.in(Easing.quad) });
  return (
    <Scene era="1992" caption="Sabse bada nuksaan: *aam log*, jo sabse upar ghuse">
      <Svg>
        <polygon points="200,880 960,230 1720,880" fill={C.paperDark} stroke={C.ink} strokeWidth={10} />
        <text x={960} y={200} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={50} fill={C.red}>
          PEAK PRICE
        </text>
        {/* early (bottom) small, late (top) people */}
        <Person x={330} y={860} s={0.8} color={C.ink} />
        <Person x={1590} y={860} s={0.8} color={C.ink} />
        {[-60, 0, 60].map((dx, i) => (
          <g key={dx} transform={`translate(0,${fall * (1 + i * 0.15)}) rotate(${(fall / 520) * 40 * (i - 1)},${960 + dx},250)`}>
            <Person x={960 + dx} y={250} s={0.9} color={C.red} armsUp={1} />
          </g>
        ))}
      </Svg>
    </Scene>
  );
};

/* ---------------- TODAY ---------------- */
export const S16: React.FC = () => {
  const f = useCurrentFrame();
  const level = interpolate(f, [15, 90], [0.1, 0.95], clamp);
  return (
    <Scene era="2026" caption="Aaj koi Harshad Mehta nahi... par *FEVER wahi hai*">
      <Svg>
        <text x={520} y={560} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={220} fill={C.white} opacity={0.25}>
          1992
        </text>
        <text x={1400} y={560} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={220} fill={C.neon}>
          2026
        </text>
        {/* thermometer */}
        <rect x={925} y={180} width={70} height={520} rx={35} fill="#222a44" stroke={C.white} strokeWidth={6} />
        <rect x={940} y={180 + 500 * (1 - level)} width={40} height={500 * level} rx={20} fill={C.hot} />
        <circle cx={960} cy={760} r={80} fill={C.hot} stroke={C.white} strokeWidth={6} />
      </Svg>
    </Scene>
  );
};

const Candles: React.FC<{ seed: number }> = ({ seed }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 300, padding: "0 20px" }}>
      {Array.from({ length: 10 }).map((_, i) => {
        const v = Math.sin(i * 1.7 + seed + Math.floor(f / 6) * 0.9);
        const up = v > 0;
        return (
          <div
            key={i}
            style={{
              width: 22,
              height: 60 + Math.abs(v) * 200,
              background: up ? C.neon : C.hot,
              borderRadius: 4,
              marginBottom: up ? 40 + i * 6 : 20 + i * 3,
            }}
          />
        );
      })}
    </div>
  );
};

export const S17: React.FC = () => {
  const f = useCurrentFrame();
  const p = usePop(2);
  const flash = Math.floor(f / 8) % 2 === 0;
  return (
    <Scene era="2026" caption="Ab fever aata hai *phone pe*: F&O">
      <Phone scale={p} y={460}>
        <div style={{ fontFamily: "Inter", fontWeight: 900, color: C.white, fontSize: 40, padding: "40px 30px 10px" }}>
          NIFTY F&O
        </div>
        <div style={{ fontFamily: "JetBrains Mono", fontSize: 44, padding: "0 30px", color: flash ? C.neon : C.hot }}>
          {flash ? "▲ +4.2%" : "▼ -6.8%"}
        </div>
        <Candles seed={1} />
        <div style={{ display: "flex", gap: 16, padding: 24 }}>
          <div style={{ flex: 1, background: C.neon, borderRadius: 14, textAlign: "center", padding: 18, fontFamily: "Inter", fontWeight: 900, fontSize: 32 }}>
            BUY CALL
          </div>
          <div style={{ flex: 1, background: C.hot, borderRadius: 14, textAlign: "center", padding: 18, fontFamily: "Inter", fontWeight: 900, fontSize: 32, color: C.white }}>
            BUY PUT
          </div>
        </div>
      </Phone>
      <Stamp text="F&O" x={470} y={420} delay={30} size={130} color={C.neon} rot={-8} />
      <Stamp text="24x7" x={1450} y={520} delay={55} size={110} color={C.hot} rot={8} />
    </Scene>
  );
};

export const S18: React.FC = () => {
  const p = usePop(2);
  return (
    <Scene era="2026" caption="Reels: *'₹10,000 se ₹10 lakh'*">
      <Phone scale={p} y={460}>
        <div style={{ height: "100%", background: "linear-gradient(160deg,#6a11cb,#fc2575)", padding: 30, fontFamily: "Inter", color: C.white }}>
          <div style={{ fontSize: 30, fontWeight: 700, opacity: 0.85 }}>@trading_guru_99</div>
          <div style={{ fontSize: 74, fontWeight: 900, marginTop: 90, lineHeight: 1.05 }}>₹10,000 → ₹10 LAKH 🚀</div>
          <div style={{ fontSize: 34, fontWeight: 700, marginTop: 30 }}>“Bas ye strategy follow karo”</div>
          <div style={{ position: "absolute", right: 30, bottom: 120, fontSize: 40, textAlign: "center" }}>
            ❤️<div style={{ fontSize: 24 }}>1.2M</div>
          </div>
        </div>
      </Phone>
      <Stamp text="REALITY?" x={1460} y={440} delay={40} size={100} color={C.yellow} rot={10} />
      <div style={{ position: "absolute", left: 80, bottom: 210, fontFamily: "Inter", fontSize: 22, color: C.white, opacity: 0.5 }}>
        Illustration — fictional account
      </div>
    </Scene>
  );
};

export const S19: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene era="2026" caption="SEBI study: 10 mein se *9 F&O traders haarte hain*">
      <Svg>
        {Array.from({ length: 10 }).map((_, i) => {
          const red = i < 9 && f > 20 + i * 6;
          return <Person key={i} x={330 + i * 140} y={720} s={1.5} color={red ? C.hot : C.neon} skin="#e0b08a" />;
        })}
      </Svg>
      <BigText top={150} size={150} color={C.hot} delay={78}>
        9 / 10 = LOSS
      </BigText>
      <div style={{ position: "absolute", left: 80, bottom: 210, fontFamily: "Inter", fontSize: 24, color: C.white, opacity: 0.6 }}>
        Source: SEBI study on individual F&O traders
      </div>
    </Scene>
  );
};

/* ---------------- LESSON ---------------- */
export const S20: React.FC = () => {
  const p = usePop(30);
  return (
    <Scene era="2026" caption="Sabak: stock market *bura nahi* hai">
      <BigText top={260} size={150} color={C.white} delay={4}>
        STOCK MARKET
      </BigText>
      <div
        style={{
          position: "absolute",
          left: 960,
          top: 560,
          translate: "-50% 0",
          scale: p,
          fontFamily: "Inter",
          fontWeight: 900,
          fontSize: 130,
          color: C.neon,
          whiteSpace: "nowrap",
        }}
      >
        ✔ BURA NAHI
      </div>
    </Scene>
  );
};

export const S21: React.FC = () => {
  const f = useCurrentFrame();
  const p = usePop(6, 9);
  return (
    <Scene era="2026" caption="Jab sab *easy money* kama rahe ho... tab sabse zyada *dhyaan*">
      <Svg>
        <g transform={`translate(960,460) scale(${p}) rotate(${Math.sin(f / 8) * 4})`}>
          <polygon points="0,-300 300,230 -300,230" fill={C.yellow} stroke="#000" strokeWidth={20} strokeLinejoin="round" />
          <rect x={-25} y={-150} width={50} height={230} rx={20} fill="#000" />
          <circle cx={0} cy={150} r={32} fill="#000" />
        </g>
      </Svg>
    </Scene>
  );
};

export const S22: React.FC = () => {
  const f = useCurrentFrame();
  const burst = interpolate(f, [40, 60], [1, 1.25], clamp);
  return (
    <Scene era="2026" caption="Market ne nahi... *FEVER ne barbaad kiya*">
      <BigText top={150} size={110} color={C.white} delay={2}>
        <span style={{ textDecoration: "line-through", textDecorationColor: C.hot, opacity: 0.7 }}>MARKET</span>
      </BigText>
      <div
        style={{
          position: "absolute",
          left: 960,
          top: 580,
          translate: "-50% -50%",
          scale: burst * (f >= 36 ? 1 : 0),
          fontFamily: "Inter",
          fontWeight: 900,
          fontSize: 230,
          color: C.hot,
          textShadow: "0 0 60px rgba(255,59,78,0.6)",
        }}
      >
        FEVER 🌡️
      </div>
    </Scene>
  );
};

/* ---------------- CTA ---------------- */
export const S23: React.FC = () => {
  const f = useCurrentFrame();
  const split = interpolate(f, [0, 20], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <Scene era="2026" caption="Kya aaj ka F&O craze *1992 jaisa* hai?" bg={C.navy}>
      <AbsoluteFill style={{ width: 960 * split, background: C.paper }}>
        <div style={{ position: "absolute", left: 480, top: 380, translate: "-50% -50%", fontFamily: "Inter", fontWeight: 900, fontSize: 200, color: C.ink }}>
          1992
        </div>
        <div style={{ position: "absolute", left: 480, top: 560, translate: "-50% -50%", fontFamily: "Inter", fontWeight: 900, fontSize: 60, color: C.red, whiteSpace: "nowrap" }}>
          SHARE TIPS
        </div>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 1440, top: 380, translate: "-50% -50%", fontFamily: "Inter", fontWeight: 900, fontSize: 200, color: C.neon }}>
        2026
      </div>
      <div style={{ position: "absolute", left: 1440, top: 560, translate: "-50% -50%", fontFamily: "Inter", fontWeight: 900, fontSize: 60, color: C.hot, whiteSpace: "nowrap" }}>
        F&O REELS
      </div>
      <Stamp text="SAME FEVER?" x={960} y={760} delay={35} size={110} color={C.yellow} rot={-4} />
    </Scene>
  );
};

export const S24: React.FC = () => {
  const f = useCurrentFrame();
  const btn = usePop(30);
  const press = f > 70 && f < 80 ? 0.92 : 1;
  return (
    <Scene era="2026" caption="Apna jawab *comments* mein likho 👇">
      <BigText top={190} size={120} color={C.white} delay={4}>
        Is baar kuch alag hai?
      </BigText>
      <div
        style={{
          position: "absolute",
          left: 960,
          top: 520,
          translate: "-50% -50%",
          scale: btn * press,
          background: f > 75 ? "#555" : "#ff0000",
          color: C.white,
          fontFamily: "Inter",
          fontWeight: 900,
          fontSize: 80,
          padding: "26px 70px",
          borderRadius: 24,
        }}
      >
        {f > 75 ? "SUBSCRIBED ✔" : "SUBSCRIBE"}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 660, textAlign: "center", fontFamily: "Inter", fontWeight: 800, fontSize: 44, color: C.neon, letterSpacing: 6, opacity: fade(f, 50, 10) }}>
        NEXT: HISTORY REPEATS — EP. 2
      </div>
    </Scene>
  );
};

export const SCENES = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24];
