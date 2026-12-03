import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Bank, BigText, C, Coin, Person, Scene, Stamp, clamp, fade, useAt, usePop } from "./kit";

const W = 1920;
const H = 1080;
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute" }}>
    {children}
  </svg>
);

const Skyline: React.FC<{ color?: string }> = ({ color = C.ink }) => (
  <g fill={color} opacity={0.9}>
    <rect x={120} y={560} width={180} height={300} />
    <rect x={330} y={480} width={140} height={380} />
    <rect x={1460} y={520} width={170} height={340} />
    <rect x={1660} y={600} width={160} height={260} />
    <rect x={820} y={200} width={280} height={660} />
    {Array.from({ length: 12 }).map((_, r) =>
      Array.from({ length: 4 }).map((__, c) => (
        <rect key={`${r}-${c}`} x={845 + c * 62} y={230 + r * 50} width={36} height={26} fill={C.paper} opacity={0.6} />
      )),
    )}
    <text x={960} y={190} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={46} fill={color}>
      STOCK EXCHANGE
    </text>
    <rect x={0} y={860} width={W} height={220} />
  </g>
);

export const Chart: React.FC<{ pts: [number, number][]; progress: number; color: string; width?: number }> = ({
  pts,
  progress,
  color,
  width = 14,
}) => {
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

export const Bull: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = C.ink }) => (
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

export const Crown: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <polygon points="-90,40 -90,-30 -45,10 0,-50 45,10 90,-30 90,40" fill={C.gold} stroke="#9a6f00" strokeWidth={6} />
  </g>
);

export const Phone: React.FC<{ children?: React.ReactNode; x?: number; y?: number; scale?: number }> = ({
  children,
  x = 960,
  y = 460,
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

export const Newspaper: React.FC<{ headline: string; sub?: string; byline?: string; width?: number }> = ({
  headline,
  sub,
  byline,
  width = 1100,
}) => (
  <div
    style={{
      width,
      background: "#f3ecd9",
      boxShadow: "0 30px 60px rgba(0,0,0,0.4)",
      padding: "30px 50px 40px",
      fontFamily: "Liberation Serif",
      color: C.ink,
    }}
  >
    <div style={{ fontSize: width * 0.064, fontWeight: 700, textAlign: "center", borderBottom: `4px solid ${C.ink}` }}>
      THE MORNING NEWS
    </div>
    <div style={{ fontSize: 26, textAlign: "center", margin: "6px 0 18px" }}>{sub ?? "BOMBAY · 1992"}</div>
    <div style={{ fontSize: width * 0.084, fontWeight: 700, lineHeight: 1.0, textAlign: "center" }}>{headline}</div>
    {byline !== undefined && <div style={{ fontSize: 34, fontStyle: "italic", textAlign: "center", marginTop: 16, minHeight: 40 }}>{byline}</div>}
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
);

const Note: React.FC<{ children: React.ReactNode; dark?: boolean }> = ({ children, dark }) => (
  <div style={{ position: "absolute", left: 130, top: 160, fontFamily: "Inter", fontSize: 22, color: dark ? C.white : C.ink, opacity: 0.6 }}>
    {children}
  </div>
);

/* ================= SCENES (times in comments = voiceover seconds) ================= */

// 0.00 "1992. Bombay ke ek stockbroker ke paas"
const S0: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  return (
    <Scene era="1992" tr="flash" punch={[0.08]}>
      <Svg>
        <Skyline />
        {Array.from({ length: 14 }).map((_, i) => (
          <Person key={i} x={120 + i * 130} y={1000 + (i % 2) * 20} s={1.1} color={i % 3 === 0 ? C.red : C.ink} armsUp={(Math.sin(f / 4 + i) + 1) / 2} />
        ))}
      </Svg>
      <Stamp text="1992" x={1480} y={330} delay={at(0.1)} size={130} rot={-6} />
      <Stamp text="STOCKBROKER" x={480} y={330} delay={at(2.24)} size={64} color={C.ink} rot={5} />
    </Scene>
  );
};

// 3.20 "Lexus thi... sea-facing penthouse tha..."
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const carX = interpolate(f, [0, 14], [-500, 560], { ...clamp, easing: Easing.out(Easing.cubic) });
  const wave = Math.sin(f / 6) * 10;
  return (
    <Scene era="1992" tr="whip" punch={[4.32]}>
      <Svg>
        <rect x={0} y={760 + wave} width={W} height={320} fill="#4f7a8a" opacity={0.85} />
        <g opacity={fade(f, at(4.3), 8)} transform={`translate(0,${interpolate(f, [at(4.3), at(4.3) + 12], [200, 0], clamp)})`}>
          <rect x={1250} y={160} width={340} height={640} fill={C.ink} />
          <rect x={1220} y={140} width={400} height={50} fill={C.gold} />
          {Array.from({ length: 9 }).map((_, r) =>
            Array.from({ length: 4 }).map((__, c) => (
              <rect key={`${r}-${c}`} x={1280 + c * 78} y={220 + r * 62} width={44} height={34} fill={C.gold} opacity={0.7} />
            )),
          )}
        </g>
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
      <Stamp text="LEXUS" x={560} y={420} delay={at(3.25)} size={80} color={C.ink} />
      <Stamp text="SEA-FACING" x={1000} y={300} delay={at(4.32)} size={60} color={C.ink} rot={6} />
    </Scene>
  );
};

// 5.88 "aur poora desh use Big Bull bulaata tha"
const S2: React.FC = () => {
  const at = useAt();
  const p = usePop(2, 10);
  const cr = usePop(at(7.28), 8);
  return (
    <Scene era="1992" tr="zoom" punch={[7.28]}>
      <Svg>
        <g transform={`translate(960,520) scale(${p})`}>
          <Bull x={0} y={0} s={1.4} />
        </g>
        <g transform={`translate(960,${interpolate(cr, [0, 1], [-200, 250])})`}>
          <Crown x={0} y={0} s={1.3} />
        </g>
      </Svg>
      <BigText top={790} size={120} color={C.red} delay={at(7.28)}>
        THE BIG BULL
      </BigText>
    </Scene>
  );
};

// 8.86 "aur sirf ek newspaper article ne use zero bana diya"
const S2b: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const inP = interpolate(f, [at(9.6), at(9.6) + 12], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  return (
    <Scene era="1992" tr="whip" shake={[11.2]} punch={[11.2]}>
      <div style={{ position: "absolute", left: 560, top: 470, translate: "-50% -50%", rotate: `${-6 + (1 - inP) * -30}deg`, scale: Math.max(0.0001, 0.55 * inP) }}>
        <Newspaper headline="ONE ARTICLE" sub="BOMBAY · 1992" />
      </div>
      <div style={{ position: "absolute", left: 1380, top: 300, translate: "-50% -50%", fontFamily: "Inter", fontWeight: 900, fontSize: 110, color: C.ink, opacity: fade(f, at(9.04), 4) }}>
        SIRF EK
      </div>
      <Stamp text="ZERO" x={1320} y={520} delay={at(11.2)} size={200} rot={-8} />
    </Scene>
  );
};

// 12.48 "naam tha... Harshad Mehta"
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const plate = usePop(at(13.33));
  return (
    <Scene era="1992" tr="zoom" punch={[13.33]}>
      <Svg>
        <polygon points="860,0 1060,0 1300,900 620,900" fill={C.white} opacity={0.3 * fade(f, 0, 10)} />
        <g opacity={fade(f, 0, 12)}>
          <circle cx={960} cy={330} r={95} fill={C.ink} />
          <path d="M760,820 C760,560 840,470 960,470 C1080,470 1160,560 1160,820 Z" fill={C.ink} />
          <polygon points="960,480 925,560 960,640 995,560" fill={C.paper} />
          <polygon points="960,520 945,560 960,700 975,560" fill={C.red} />
          <text x={960} y={370} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={120} fill={C.paper} opacity={0.5}>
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
          fontSize: 80,
          padding: "10px 44px",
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

const FormulaBox: React.FC<{ x: number; label: string; delay: number; children: React.ReactNode }> = ({ x, label, delay, children }) => {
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

// 14.64 formula: banks 16.26 · stocks 17.44 · price 18.64
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  return (
    <Scene era="1992" tr="whip" punch={[16.26, 17.44, 18.64]}>
      <BigText top={110} size={80} color={C.ink} delay={at(15.08)}>
        FORMULA
      </BigText>
      <Svg>
        <FormulaBox x={420} label="BANK" delay={at(16.26)}>
          <Bank x={0} y={90} s={0.85} />
        </FormulaBox>
        <FormulaBox x={960} label="STOCKS" delay={at(17.44)}>
          <rect x={-120} y={-20} width={50} height={90} fill={C.ink} />
          <rect x={-45} y={-70} width={50} height={140} fill={C.ink} />
          <rect x={30} y={-120} width={50} height={190} fill={C.red} />
        </FormulaBox>
        <FormulaBox x={1500} label="PRICE" delay={at(18.64)}>
          <g transform={`translate(0,${-Math.min(40, Math.max(0, f - at(19.12)) * 1.2)})`}>
            <polygon points="0,-150 110,0 40,0 40,90 -40,90 -40,0 -110,0" fill={C.red} />
          </g>
        </FormulaBox>
        <g fontFamily="Inter" fontWeight={900} fontSize={120} fill={C.red}>
          <text x={690} y={520} textAnchor="middle" opacity={fade(f, at(17.3), 5)}>→</text>
          <text x={1230} y={520} textAnchor="middle" opacity={fade(f, at(18.5), 5)}>→</text>
        </g>
      </Svg>
    </Scene>
  );
};

// 20.40 "Banking system ke loopholes, jaise Bank Receipts"
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const rot = interpolate(f, [0, 14], [-25, -4], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  return (
    <Scene era="1992" tr="zoom" shake={[21.24]}>
      <div
        style={{
          position: "absolute",
          left: 960,
          top: 470,
          translate: "-50% -50%",
          rotate: `${rot}deg`,
          scale: Math.max(0.0001, fade(f, 0, 8)),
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
        <div style={{ fontSize: 64, fontWeight: 700, textAlign: "center", letterSpacing: 6, background: f >= at(22.16) ? C.yellow : "transparent" }}>
          BANK RECEIPT
        </div>
        <div style={{ fontSize: 30, textAlign: "center", marginTop: 6 }}>No. 1992 / BR / ****</div>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{ height: 14, background: C.ink, opacity: 0.25, margin: "34px 0 0", width: `${90 - i * 12}%` }} />
        ))}
        <div style={{ position: "absolute", right: 50, bottom: 40, fontSize: 34, fontStyle: "italic" }}>Signature ____</div>
      </div>
      <Stamp text="LOOPHOLE" x={1180} y={640} delay={at(21.24)} size={110} />
    </Scene>
  );
};

// 23.04 "hazaaron crore rupaye market mein pump kar diye"
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const speed = f > at(25.6) ? 3.2 : 1.6;
  return (
    <Scene era="1992" tr="whip" punch={[23.92, 25.6]}>
      <Svg>
        <Bank x={330} y={760} s={1.3} />
        <path d="M480,620 C800,620 900,420 1250,420" stroke={C.ink} strokeWidth={60} fill="none" opacity={0.85} />
        {Array.from({ length: 7 }).map((_, i) => {
          const t = ((f * speed + i * 19) % 130) / 130;
          const x = 480 + t * 770;
          const y = 620 - 200 * (3 * t * t - 2 * t * t * t);
          return <Coin key={i} x={x} y={y} r={34} />;
        })}
        <rect x={1260} y={260} width={520} height={500} rx={30} fill={C.paper} stroke={C.ink} strokeWidth={10} />
        <Chart
          pts={[[1300, 700], [1400, 640], [1480, 660], [1570, 520], [1650, 470], [1740, 320]]}
          progress={interpolate(f, [at(25.04), at(26.3)], [0, 1], clamp)}
          color={C.red}
        />
      </Svg>
      <BigText top={110} size={100} color={C.red} delay={at(23.92)}>
        ₹ HAZAARON CRORE
      </BigText>
      <Stamp text="PUMP!" x={1520} y={830} delay={at(25.6)} size={90} rot={-6} />
    </Scene>
  );
};

// 26.52 "Result? ACC ka share lagbhag ₹200 se ₹9,000"
const S7: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const prog = interpolate(f, [at(28.6), at(30.1)], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const price = Math.round(200 + (9000 - 200) * prog);
  const resultOn = f < at(27.25);
  return (
    <Scene era="1992" tr="glitch" punch={[27.28, 29.48]} shake={[30.08]}>
      {resultOn ? (
        <BigText top={380} size={200} color={C.red} delay={0}>
          RESULT?
        </BigText>
      ) : (
        <>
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
          <div style={{ position: "absolute", left: 360, top: 190, fontFamily: "Inter", fontWeight: 900, color: C.ink, fontSize: 60 }}>
            ACC SHARE
            <div style={{ fontSize: 170, color: C.red, lineHeight: 1 }}>₹{price.toLocaleString("en-IN")}</div>
          </div>
        </>
      )}
    </Scene>
  );
};

// 31.50 "Sensex record pe record bana raha tha"
const S8: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  return (
    <Scene era="1992" tr="zoom" punch={[32.04, 32.48]}>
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
        <div style={{ fontSize: 100, fontWeight: 800 }}>SENSEX ▲</div>
        <div style={{ fontSize: 60, marginTop: 30, color: "#39ff7a", whiteSpace: "nowrap", translate: `${-((f * 12) % 900)}px 0px` }}>
          ▲ RECORD HIGH ▲ ▲ BULL RUN ▲ ▲ RECORD HIGH ▲ ▲ BULL RUN ▲ ▲ RECORD HIGH ▲
        </div>
      </div>
      <Stamp text="RECORD!" x={560} y={760} delay={at(32.04)} size={80} rot={-10} />
      <Stamp text="RECORD!" x={1000} y={790} delay={at(32.48)} size={80} rot={6} />
      <Stamp text="RECORD!" x={1420} y={760} delay={at(33.0)} size={80} rot={-4} />
    </Scene>
  );
};

// 33.84 "aur phir wo hua, jo har bull run mein hota hai"
const S9a: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  return (
    <Scene era="1992" tr="whip" punch={[35.36]}>
      <Svg>
        {[0, 1, 2].map((i) => (
          <g key={i} opacity={fade(f, at(35.0) + i * 4, 6)}>
            <Chart
              pts={[[260 + i * 480, 760], [380 + i * 480, 640], [460 + i * 480, 470], [520 + i * 480, 330], [600 + i * 480, 700]]}
              progress={interpolate(f, [at(35.0) + i * 4, at(35.0) + i * 4 + 20], [0, 1], clamp)}
              color={i === 2 ? C.red : C.ink}
              width={16}
            />
          </g>
        ))}
      </Svg>
      <BigText top={140} size={110} color={C.ink} delay={at(34.4)}>
        HAR BULL RUN MEIN...
      </BigText>
      <Stamp text="SAME PATTERN" x={960} y={860} delay={at(35.84)} size={80} rot={-3} />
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
        fontSize: 50,
        color: C.ink,
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  );
};

// 36.60 chaiwala 36.64 · taxi 37.48 · students 38.24 · tips 39.8
const S9: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const bob = (i: number) => Math.sin(f / 5 + i) * 8;
  const show = (s: number) => fade(f, at(s), 5);
  return (
    <Scene era="1992" tr="zoom" punch={[39.8]}>
      <Svg>
        <g opacity={show(36.64)}>
          <rect x={250} y={760} width={300} height={140} fill={C.red} />
          <Person x={400} y={760 + bob(0)} s={1.6} color={C.ink} />
          <rect x={470} y={590 + bob(0)} width={40} height={50} rx={6} fill={C.white} stroke={C.ink} strokeWidth={5} />
        </g>
        <g opacity={show(37.48)} transform={`translate(960,${880 + bob(1)})`}>
          <rect x={-230} y={-150} width={460} height={110} rx={20} fill={C.yellow} />
          <rect x={-150} y={-230} width={300} height={90} rx={20} fill={C.ink} />
          <rect x={-130} y={-215} width={110} height={60} fill={C.yellow} opacity={0.6} />
          <rect x={20} y={-215} width={110} height={60} fill={C.yellow} opacity={0.6} />
          <circle cx={-140} cy={-40} r={45} fill={C.ink} />
          <circle cx={140} cy={-40} r={45} fill={C.ink} />
        </g>
        <g opacity={show(38.24)}>
          <Person x={1300} y={900 + bob(2)} s={1.4} color="#3a5a8c" />
          <Person x={1450} y={900 + bob(3)} s={1.4} color="#7a3a8c" />
        </g>
      </Svg>
      <Bubble x={400} y={330} text="Ye share lo!" delay={at(39.3)} />
      <Bubble x={960} y={430} text="Pakka tip hai!" delay={at(39.6)} />
      <Bubble x={1520} y={340} text="Double hoga!" delay={at(39.9)} />
    </Scene>
  );
};

// 40.86 "logon ne FD tod di, gehne bech diye"
const S10: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const tear = interpolate(f, [at(41.72), at(41.72) + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const box = usePop(at(42.28));
  const card = (side: -1 | 1): React.CSSProperties => ({
    position: "absolute",
    left: 710 + side * (150 + tear * 70),
    top: 460 + tear * 40,
    translate: "-50% -50%",
    rotate: `${side * tear * 16}deg`,
    width: 300,
    height: 380,
    background: "#f8f0dc",
    border: `6px solid ${C.ink}`,
    fontFamily: "Liberation Serif",
    fontSize: 54,
    fontWeight: 700,
    color: C.ink,
    textAlign: side === -1 ? "right" : "left",
    paddingTop: 140,
    paddingLeft: 10,
    paddingRight: 10,
  });
  return (
    <Scene era="1992" tr="whip" shake={[41.72]}>
      <div style={card(-1)}>FIXED</div>
      <div style={card(1)}>DEPOSIT</div>
      <Svg>
        <g transform={`translate(1450,520) scale(${box})`}>
          <rect x={-170} y={-60} width={340} height={200} rx={20} fill={C.red} />
          <rect x={-170} y={-140} width={340} height={80} rx={20} fill="#8e2a20" />
          {[-90, 0, 90].map((cx) => (
            <circle key={cx} cx={cx} cy={-60} r={34} fill={C.gold} stroke="#9a6f00" strokeWidth={6} />
          ))}
        </g>
      </Svg>
      <BigText top={150} size={110} color={C.red} delay={at(42.85)}>
        SAB → MARKET
      </BigText>
    </Scene>
  );
};

// 43.42 "sabko laga — ye market kabhi neeche nahi jayega"
const S11: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  return (
    <Scene era="1992" tr="zoom" punch={[44.96, 45.48]}>
      <Svg>
        {Array.from({ length: 12 }).map((_, i) => (
          <Person key={i} x={180 + i * 140} y={1000} s={1.2} color={i % 2 ? C.ink : C.red} armsUp={(Math.sin(f / 3 + i) + 1) / 2} />
        ))}
      </Svg>
      <BigText top={170} size={130} color={C.ink} delay={at(44.96)}>
        “KABHI NEECHE
      </BigText>
      <BigText top={320} size={130} color={C.red} delay={at(45.48)}>
        NAHI JAYEGA!”
      </BigText>
    </Scene>
  );
};

// 46.92 "April 1992. Journalist Sucheta Dalal ne ek report chhaapi... aur poora khel khul gaya"
const S12: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const spin = interpolate(f, [0, 22], [720, -3], { ...clamp, easing: Easing.out(Easing.cubic) });
  const sc = interpolate(f, [0, 22], [0.05, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <Scene era="1992" tr="flash" punch={[47.36, 49.16]} shake={[51.68]}>
      <div style={{ position: "absolute", left: 820, top: 440, translate: "-50% -50%", rotate: `${spin}deg`, scale: sc * 0.85 }}>
        <Newspaper headline="BANK MONEY IN THE STOCK MARKET?" sub="BOMBAY · APRIL 1992" byline={f >= at(49.16) ? "Report: Sucheta Dalal" : ""} />
      </div>
      <Stamp text="EXPOSED" x={1530} y={330} delay={at(51.68)} size={100} />
      <Note>Illustration, not an actual newspaper page</Note>
    </Scene>
  );
};

// 52.78 "Banks ka paisa gaayab tha"
const S13: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const open = interpolate(f, [0, 16], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <Scene era="1992" tr="zoom" shake={[53.56]}>
      <Svg>
        <rect x={610} y={160} width={700} height={640} rx={40} fill="#3b3128" />
        <rect x={660} y={210} width={600} height={540} rx={20} fill="#1b1612" />
        <text x={960} y={520} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={110} fill={C.paper} opacity={fade(f, 14, 8) * 0.55}>
          EMPTY
        </text>
        <g transform={`translate(660,480) scale(${1 - open * 0.85},1)`}>
          <circle cx={300} cy={0} r={280} fill="#6b5a48" stroke={C.ink} strokeWidth={12} />
          <circle cx={300} cy={0} r={90} fill="none" stroke={C.ink} strokeWidth={16} />
        </g>
      </Svg>
      <Stamp text="₹ GAAYAB" x={1500} y={760} delay={at(53.56)} size={100} />
    </Scene>
  );
};

// 54.44 "Market crash hua. Aur sabse zyada nuksaan kisko hua?"
const S14: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const prog = interpolate(f, [at(54.5), at(55.6)], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <Scene era="1992" tr="glitch" shake={[54.72]} punch={[56.8]}>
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
      <BigText top={110} size={170} color={C.red} delay={at(54.72)}>
        CRASH ▼
      </BigText>
      <Stamp text="NUKSAAN KISKO?" x={1180} y={560} delay={at(56.4)} size={70} color={C.ink} rot={-4} />
    </Scene>
  );
};

// 57.79 "un aam logon ko... jo sabse aakhir mein, sabse upar ke price pe ghuse the"
const S15: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const fall = interpolate(f, [at(61.6), at(62.5)], [0, 520], { ...clamp, easing: Easing.in(Easing.quad) });
  const climb = interpolate(f, [at(59.2), at(60.9)], [0, 1], clamp);
  return (
    <Scene era="1992" tr="whip" punch={[58.08, 60.88]}>
      <Svg>
        <polygon points="200,880 960,230 1720,880" fill={C.paperDark} stroke={C.ink} strokeWidth={10} />
        <text x={1090} y={260} textAnchor="start" fontFamily="Inter" fontWeight={900} fontSize={54} fill={C.red} opacity={fade(f, at(60.88), 5)}>
          ← PEAK PRICE
        </text>
        <Person x={330} y={860} s={0.8} color={C.ink} />
        <Person x={1590} y={860} s={0.8} color={C.ink} />
        {[-60, 0, 60].map((dx, i) => {
          const y = 860 - climb * 610;
          return (
            <g key={dx} transform={`translate(0,${fall * (1 + i * 0.15)}) rotate(${(fall / 520) * 40 * (i - 1)},${960 + dx},${y})`}>
              <Person x={960 + dx} y={y} s={0.9} color={C.red} armsUp={climb} />
            </g>
          );
        })}
      </Svg>
      <div style={{ position: "absolute", left: 120, top: 330, fontFamily: "Inter", fontWeight: 900, fontSize: 90, color: C.ink, opacity: fade(f, at(58.08), 4) }}>
        AAM LOG
      </div>
    </Scene>
  );
};

// 62.60 "ab aaj ki baat karte hain. aaj koi Harshad Mehta nahi hai... lekin fever wahi hai"
const S16: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const level = interpolate(f, [at(66.24), at(67.2)], [0.1, 0.95], clamp);
  return (
    <Scene era="2026" tr="glitch" punch={[62.8, 66.24]}>
      <Svg>
        <text x={520} y={560} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={220} fill={C.white} opacity={0.25}>
          1992
        </text>
        <text x={1400} y={560} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={220} fill={C.neon} opacity={fade(f, at(62.8), 5)}>
          2026
        </text>
        <rect x={925} y={180} width={70} height={520} rx={35} fill="#222a44" stroke={C.white} strokeWidth={6} />
        <rect x={940} y={180 + 500 * (1 - level)} width={40} height={500 * level} rx={20} fill={C.hot} />
        <circle cx={960} cy={760} r={80} fill={C.hot} stroke={C.white} strokeWidth={6} />
      </Svg>
      <Stamp text="FEVER = SAME" x={960} y={130} delay={at(66.24)} size={80} color={C.hot} rot={-3} />
    </Scene>
  );
};

export const Candles: React.FC<{ seed: number }> = ({ seed }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 300, padding: "0 20px" }}>
      {Array.from({ length: 10 }).map((_, i) => {
        const v = Math.sin(i * 1.7 + seed + Math.floor(f / 5) * 0.9);
        const up = v > 0;
        return (
          <div
            key={i}
            style={{ width: 22, height: 60 + Math.abs(v) * 200, background: up ? C.neon : C.hot, borderRadius: 4, marginBottom: up ? 40 + i * 6 : 20 + i * 3 }}
          />
        );
      })}
    </div>
  );
};

// 67.34 "ab wo F&O ke roop mein phone pe aata hai"
const S17: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const p = usePop(at(68.88));
  const flash = Math.floor(f / 6) % 2 === 0;
  return (
    <Scene era="2026" tr="whip" punch={[67.92]}>
      <Phone scale={Math.max(0.0001, p)}>
        <div style={{ fontFamily: "Inter", fontWeight: 900, color: C.white, fontSize: 40, padding: "40px 30px 10px" }}>NIFTY F&O</div>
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
      <Stamp text="F&O" x={470} y={420} delay={at(67.92)} size={150} color={C.neon} rot={-8} />
      <Stamp text="24x7" x={1450} y={420} delay={at(69.28)} size={110} color={C.hot} rot={8} />
    </Scene>
  );
};

// 69.94 "Reels pe '₹10,000 se ₹10 lakh' waale screenshots"
const S18: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const p = usePop(0);
  return (
    <Scene era="2026" tr="zoom" punch={[70.62, 71.6]}>
      <Phone scale={p}>
        <div style={{ height: "100%", background: "linear-gradient(160deg,#6a11cb,#fc2575)", padding: 30, fontFamily: "Inter", color: C.white }}>
          <div style={{ fontSize: 30, fontWeight: 700, opacity: 0.85 }}>@trading_guru_99</div>
          <div style={{ fontSize: 72, fontWeight: 900, marginTop: 90, lineHeight: 1.05 }}>
            <span style={{ opacity: fade(f, at(70.62), 4) }}>₹10,000</span>
            <br />
            <span style={{ opacity: fade(f, at(71.6), 4) }}>→ ₹10 LAKH 🚀</span>
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, marginTop: 30 }}>“Bas ye strategy follow karo”</div>
          <div style={{ position: "absolute", right: 30, bottom: 120, fontSize: 40, textAlign: "center" }}>
            ❤️<div style={{ fontSize: 24 }}>1.2M</div>
          </div>
        </div>
      </Phone>
      <Stamp text="REALITY?" x={1460} y={440} delay={at(72.64)} size={100} color={C.yellow} rot={10} />
      <Note dark>Illustration, fictional account</Note>
    </Scene>
  );
};

// 73.58 "aur SEBI ki apni study kehti hai — das mein se nau F&O traders paisa haarte hain"
const S19: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const late = f >= at(76.4);
  return (
    <Scene era="2026" tr="glitch" punch={[73.76, 76.4]} shake={[77.88]}>
      <Svg>
        {Array.from({ length: 10 }).map((_, i) => {
          const red = i < 9 && f > at(75.7) + i * 4;
          return <Person key={i} x={250 + i * 135} y={720} s={1.5} color={red ? C.hot : C.neon} skin="#e0b08a" />;
        })}
      </Svg>
      {late ? (
        <BigText top={140} size={150} color={C.hot} delay={at(76.4)}>
          9 / 10 = LOSS
        </BigText>
      ) : (
        <BigText top={150} size={110} color={C.white} delay={at(73.76)}>
          SEBI STUDY
        </BigText>
      )}
      <Note dark>Source: SEBI study on individual F&O traders</Note>
    </Scene>
  );
};

// 78.92 "1992 ka sabak ye nahi tha ki stock market bura hai"
const S20: React.FC = () => {
  const at = useAt();
  const p = usePop(at(81.8));
  return (
    <Scene era="2026" tr="zoom" punch={[79.92, 81.8]}>
      <BigText top={160} size={110} color={C.yellow} delay={at(79.92)}>
        1992 KA SABAK
      </BigText>
      <BigText top={330} size={150} color={C.white} delay={at(81.12)}>
        STOCK MARKET
      </BigText>
      <div
        style={{
          position: "absolute",
          left: 960,
          top: 520,
          translate: "-50% 0",
          scale: p,
          fontFamily: "Inter",
          fontWeight: 900,
          fontSize: 140,
          color: C.neon,
          whiteSpace: "nowrap",
        }}
      >
        ✔ BURA NAHI
      </div>
    </Scene>
  );
};

// 82.62 "jab har koi aasaan paisa kama raha ho, tab sabse zyada dhyaan se chalna chahiye"
const S21: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const p = usePop(at(86.08), 9);
  return (
    <Scene era="2026" tr="whip" punch={[84.48, 87.12]}>
      <BigText top={150} size={110} color={C.neon} delay={at(84.48)}>
        EASY MONEY? 💸
      </BigText>
      <Svg>
        <g transform={`translate(960,560) scale(${p * 0.8}) rotate(${Math.sin(f / 8) * 4})`}>
          <polygon points="0,-300 300,230 -300,230" fill={C.yellow} stroke="#000" strokeWidth={20} strokeLinejoin="round" />
          <rect x={-25} y={-150} width={50} height={230} rx={20} fill="#000" />
          <circle cx={0} cy={150} r={32} fill="#000" />
        </g>
      </Svg>
      <Stamp text="DHYAAN SE!" x={1450} y={620} delay={at(87.12)} size={90} color={C.yellow} rot={8} />
    </Scene>
  );
};

// 88.68 "Market ne logon ko barbaad nahi kiya... fever ne kiya"
const S22: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const strike = interpolate(f, [at(90.0), at(90.3)], [0, 100], clamp);
  const fever = usePop(at(90.99), 8);
  return (
    <Scene era="2026" tr="flash" punch={[90.99]} shake={[90.99]}>
      <div style={{ position: "absolute", top: 150, left: 0, right: 0, textAlign: "center", fontFamily: "Inter", fontWeight: 900, fontSize: 120, color: C.white, opacity: 0.85 }}>
        <span style={{ position: "relative" }}>
          MARKET
          <span style={{ position: "absolute", left: 0, top: "52%", height: 16, width: `${strike}%`, background: C.hot }} />
        </span>
      </div>
      <div
        style={{
          position: "absolute",
          left: 960,
          top: 560,
          translate: "-50% -50%",
          scale: fever,
          opacity: f >= at(90.99) ? 1 : 0,
          fontFamily: "Inter",
          fontWeight: 900,
          fontSize: 240,
          color: C.hot,
          textShadow: "0 0 60px rgba(255,59,78,0.6)",
          whiteSpace: "nowrap",
        }}
      >
        FEVER 🌡️
      </div>
    </Scene>
  );
};

// 92.20 "to aap batao — kya aaj ka F&O craze 1992 jaisa hai?"
const S23: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const split = interpolate(f, [0, 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <Scene era="2026" tr="whip" bg={C.navy} punch={[93.84, 94.64]}>
      <AbsoluteFill style={{ width: 960 * split, background: C.paper }}>
        <div style={{ position: "absolute", left: 480, top: 380, translate: "-50% -50%", fontFamily: "Inter", fontWeight: 900, fontSize: 200, color: C.ink }}>1992</div>
        <div style={{ position: "absolute", left: 480, top: 560, translate: "-50% -50%", fontFamily: "Inter", fontWeight: 900, fontSize: 60, color: C.red, whiteSpace: "nowrap" }}>
          SHARE TIPS
        </div>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 1440, top: 380, translate: "-50% -50%", fontFamily: "Inter", fontWeight: 900, fontSize: 200, color: C.neon }}>2026</div>
      <div style={{ position: "absolute", left: 1440, top: 560, translate: "-50% -50%", fontFamily: "Inter", fontWeight: 900, fontSize: 60, color: C.hot, whiteSpace: "nowrap" }}>
        F&O REELS
      </div>
      <Stamp text="SAME FEVER?" x={960} y={760} delay={at(94.64)} size={110} color={C.yellow} rot={-4} />
    </Scene>
  );
};

// 96.12 "ya is baar sach mein kuch alag hai? Comments mein likho"
const S24: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const btn = usePop(at(98.0));
  const pressAt = at(99.4);
  const press = f > pressAt && f < pressAt + 8 ? 0.9 : 1;
  const done = f > pressAt + 4;
  return (
    <Scene era="2026" tr="zoom" punch={[97.2, 98.0]}>
      <BigText top={150} size={110} color={C.white} delay={at(96.32)}>
        Is baar kuch <span style={{ color: C.yellow }}>alag</span> hai?
      </BigText>
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", fontFamily: "Inter", fontWeight: 900, fontSize: 64, color: C.neon, opacity: fade(f, at(98.0), 5) }}>
        💬 COMMENTS MEIN LIKHO
      </div>
      <div
        style={{
          position: "absolute",
          left: 960,
          top: 560,
          translate: "-50% -50%",
          scale: btn * press,
          background: done ? "#555" : "#ff0000",
          color: C.white,
          fontFamily: "Inter",
          fontWeight: 900,
          fontSize: 78,
          padding: "24px 64px",
          borderRadius: 24,
          whiteSpace: "nowrap",
        }}
      >
        {done ? "SUBSCRIBED ✔" : "SUBSCRIBE"}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 680, textAlign: "center", fontFamily: "Inter", fontWeight: 900, fontSize: 60, color: C.mint, opacity: fade(f, at(98.4), 6) }}>
        @mintwithsid
      </div>
    </Scene>
  );
};

export type SceneDef = { C: React.FC; start: number };
export const END = 101.5;
export const SCENES: SceneDef[] = [
  { C: S0, start: 0 },
  { C: S1, start: 3.2 },
  { C: S2, start: 5.88 },
  { C: S2b, start: 8.86 },
  { C: S3, start: 12.48 },
  { C: S4, start: 14.64 },
  { C: S5, start: 20.4 },
  { C: S6, start: 23.04 },
  { C: S7, start: 26.52 },
  { C: S8, start: 31.5 },
  { C: S9a, start: 33.84 },
  { C: S9, start: 36.6 },
  { C: S10, start: 40.86 },
  { C: S11, start: 43.42 },
  { C: S12, start: 46.92 },
  { C: S13, start: 52.78 },
  { C: S14, start: 54.44 },
  { C: S15, start: 57.79 },
  { C: S16, start: 62.6 },
  { C: S17, start: 67.34 },
  { C: S18, start: 69.94 },
  { C: S19, start: 73.58 },
  { C: S20, start: 78.92 },
  { C: S21, start: 82.62 },
  { C: S22, start: 88.68 },
  { C: S23, start: 92.2 },
  { C: S24, start: 96.12 },
];
