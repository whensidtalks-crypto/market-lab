/* Native 9:16 (1080x1920) versions of the scenes used in the reel.
   Layout rules (Shorts/Reels): subject fills the centre, nothing important
   in the top ~180px or the bottom ~460px (platform UI), captions sit at ~y1250-1450. */
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Bank, BigText, C, Person, Scene, Stamp, clamp, fade, useAt, usePop } from "./kit";
import { Bull, Candles, Chart, Crown, Newspaper, Phone } from "./scenes";

const W = 1080;
const H = 1920;
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute" }}>
    {children}
  </svg>
);
const Note: React.FC<{ children: React.ReactNode; dark?: boolean }> = ({ children, dark }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1160, textAlign: "center", fontFamily: "Inter", fontSize: 22, color: dark ? C.white : C.ink, opacity: 0.6 }}>
    {children}
  </div>
);

// 0.00 "1992. Bombay ke ek stockbroker..."
const V0: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  return (
    <Scene era="1992" tr="flash" punch={[0.08]}>
      <Svg>
        <g fill={C.ink} opacity={0.92}>
          <rect x={60} y={720} width={170} height={420} />
          <rect x={850} y={680} width={170} height={460} />
          <rect x={330} y={470} width={420} height={670} />
          {Array.from({ length: 12 }).map((_, r) =>
            Array.from({ length: 5 }).map((__, c) => (
              <rect key={`${r}-${c}`} x={360 + c * 78} y={505 + r * 52} width={46} height={30} fill={C.paper} opacity={0.6} />
            )),
          )}
          <text x={540} y={450} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={52}>
            STOCK EXCHANGE
          </text>
          <rect x={0} y={1140} width={W} height={780} />
        </g>
        {Array.from({ length: 8 }).map((_, i) => (
          <Person key={i} x={70 + i * 135} y={1150 + (i % 2) * 20} s={1.15} color={i % 3 === 0 ? C.red : C.ink} armsUp={(Math.sin(f / 4 + i) + 1) / 2} />
        ))}
      </Svg>
      <Stamp text="1992" x={540} y={260} delay={at(0.1)} size={150} rot={-6} />
      <Stamp text="STOCKBROKER" x={540} y={800} delay={at(2.24)} size={78} color={C.ink} rot={5} />
    </Scene>
  );
};

// 3.20 "Lexus thi... sea-facing penthouse tha"
const V1: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const carX = interpolate(f, [0, 14], [-500, 540], { ...clamp, easing: Easing.out(Easing.cubic) });
  const wave = Math.sin(f / 6) * 10;
  return (
    <Scene era="1992" tr="whip" punch={[4.32]}>
      <Svg>
        <rect x={0} y={1060 + wave} width={W} height={900} fill="#4f7a8a" opacity={0.85} />
        <g opacity={fade(f, at(4.3), 8)} transform={`translate(0,${interpolate(f, [at(4.3), at(4.3) + 12], [260, 0], clamp)})`}>
          <rect x={620} y={300} width={360} height={760} fill={C.ink} />
          <rect x={590} y={270} width={420} height={54} fill={C.gold} />
          {Array.from({ length: 11 }).map((_, r) =>
            Array.from({ length: 4 }).map((__, c) => (
              <rect key={`${r}-${c}`} x={650 + c * 82} y={360 + r * 62} width={46} height={34} fill={C.gold} opacity={0.7} />
            )),
          )}
        </g>
        <g transform={`translate(${carX},1010) scale(1.45)`}>
          <path d="M-260,0 L-230,-70 L-120,-80 L-60,-150 L120,-150 L190,-80 L260,-60 L270,0 Z" fill={C.red} />
          <rect x={-40} y={-140} width={70} height={55} fill={C.paper} opacity={0.8} />
          <rect x={50} y={-140} width={70} height={55} fill={C.paper} opacity={0.8} />
          <circle cx={-150} cy={0} r={48} fill={C.ink} />
          <circle cx={160} cy={0} r={48} fill={C.ink} />
          <circle cx={-150} cy={0} r={18} fill={C.paperDark} />
          <circle cx={160} cy={0} r={18} fill={C.paperDark} />
        </g>
      </Svg>
      <Stamp text="LEXUS" x={330} y={560} delay={at(3.25)} size={110} color={C.ink} rot={-8} />
      <Stamp text="SEA-FACING" x={540} y={230} delay={at(4.32)} size={80} color={C.ink} rot={4} />
    </Scene>
  );
};

// 5.88 "aur poora desh use Big Bull bulaata tha"
const V2: React.FC = () => {
  const at = useAt();
  const p = usePop(2, 10);
  const cr = usePop(at(7.28), 8);
  return (
    <Scene era="1992" tr="zoom" punch={[7.28]}>
      <Svg>
        <g transform={`translate(540,720) scale(${p * 1.9})`}>
          <Bull x={0} y={0} />
        </g>
        <g transform={`translate(540,${interpolate(cr, [0, 1], [-200, 360])})`}>
          <Crown x={0} y={0} s={1.7} />
        </g>
      </Svg>
      <BigText top={1000} size={124} color={C.red} delay={at(7.28)}>
        THE BIG BULL
      </BigText>
    </Scene>
  );
};

// 8.86 "aur sirf ek newspaper article ne use zero bana diya"
const V2b: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const inP = interpolate(f, [at(9.6), at(9.6) + 12], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  return (
    <Scene era="1992" tr="whip" shake={[11.2]} punch={[11.2]}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 220, textAlign: "center", fontFamily: "Inter", fontWeight: 900, fontSize: 130, color: C.ink, opacity: fade(f, at(9.04), 4) }}>
        SIRF EK
      </div>
      <div style={{ position: "absolute", left: 540, top: 640, translate: "-50% -50%", rotate: `${-5 + (1 - inP) * -30}deg`, scale: Math.max(0.0001, 0.85 * inP) }}>
        <Newspaper headline="ONE ARTICLE" sub="BOMBAY · 1992" width={1000} />
      </div>
      <Stamp text="ZERO" x={540} y={1010} delay={at(11.2)} size={230} rot={-8} />
    </Scene>
  );
};

// 12.48 "naam tha... Harshad Mehta"
const V3: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const plate = usePop(at(13.33));
  return (
    <Scene era="1992" tr="zoom" punch={[13.33]}>
      <Svg>
        <polygon points="440,0 640,0 980,1150 100,1150" fill={C.white} opacity={0.3 * fade(f, 0, 10)} />
        <g opacity={fade(f, 0, 12)} transform="translate(-420,140) scale(1.0)">
          <g transform="translate(960,330) scale(1.45) translate(-960,-330)">
            <circle cx={960} cy={330} r={95} fill={C.ink} />
            <path d="M760,820 C760,560 840,470 960,470 C1080,470 1160,560 1160,820 Z" fill={C.ink} />
            <polygon points="960,480 925,560 960,640 995,560" fill={C.paper} />
            <polygon points="960,520 945,560 960,700 975,560" fill={C.red} />
            <text x={960} y={370} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={120} fill={C.paper} opacity={0.5}>
              ?
            </text>
          </g>
        </g>
      </Svg>
      <div
        style={{
          position: "absolute",
          left: 540,
          top: 1010,
          translate: "-50% 0",
          scale: plate,
          background: C.gold,
          color: C.ink,
          fontFamily: "Inter",
          fontWeight: 900,
          fontSize: 92,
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

const FormulaRow: React.FC<{ y: number; label: string; delay: number; children: React.ReactNode }> = ({ y, label, delay, children }) => {
  const p = usePop(delay);
  return (
    <g transform={`translate(540,${y}) scale(${p})`}>
      <rect x={-380} y={-120} width={760} height={240} rx={36} fill={C.paper} stroke={C.ink} strokeWidth={10} />
      <g transform="translate(-220,10) scale(0.6)">{children}</g>
      <text x={130} y={30} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={84} fill={C.ink}>
        {label}
      </text>
    </g>
  );
};

// 14.64 formula: banks 16.26 · stocks 17.44 · price 18.64
const V4: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  return (
    <Scene era="1992" tr="whip" punch={[16.26, 17.44, 18.64]}>
      <BigText top={200} size={110} color={C.ink} delay={at(15.08)}>
        FORMULA
      </BigText>
      <Svg>
        <FormulaRow y={480} label="BANK" delay={at(16.26)}>
          <Bank x={0} y={90} s={0.85} />
        </FormulaRow>
        <FormulaRow y={780} label="STOCKS" delay={at(17.44)}>
          <rect x={-120} y={-20} width={50} height={90} fill={C.ink} />
          <rect x={-45} y={-70} width={50} height={140} fill={C.ink} />
          <rect x={30} y={-120} width={50} height={190} fill={C.red} />
        </FormulaRow>
        <FormulaRow y={1080} label="PRICE ↑" delay={at(18.64)}>
          <g transform={`translate(0,${-Math.min(40, Math.max(0, f - at(19.12)) * 1.2)})`}>
            <polygon points="0,-150 110,0 40,0 40,90 -40,90 -40,0 -110,0" fill={C.red} />
          </g>
        </FormulaRow>
        <g fontFamily="Inter" fontWeight={900} fontSize={90} fill={C.red}>
          <text x={540} y={660} textAnchor="middle" opacity={fade(f, at(17.3), 5)}>↓</text>
          <text x={540} y={960} textAnchor="middle" opacity={fade(f, at(18.5), 5)}>↓</text>
        </g>
      </Svg>
    </Scene>
  );
};

// 26.52 "Result? ACC ka share lagbhag ₹200 se ₹9,000"
const V7: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const prog = interpolate(f, [at(28.6), at(30.1)], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const price = Math.round(200 + (9000 - 200) * prog);
  const resultOn = f < at(27.25);
  return (
    <Scene era="1992" tr="glitch" punch={[27.28, 29.48]} shake={[30.08]}>
      {resultOn ? (
        <BigText top={620} size={230} color={C.red} delay={0}>
          RESULT?
        </BigText>
      ) : (
        <>
          <div style={{ position: "absolute", left: 0, right: 0, top: 210, textAlign: "center", fontFamily: "Inter", fontWeight: 900, color: C.ink, fontSize: 76 }}>
            ACC SHARE
            <div style={{ fontSize: 220, color: C.red, lineHeight: 1 }}>₹{price.toLocaleString("en-IN")}</div>
          </div>
          <Svg>
            <line x1={110} y1={1130} x2={990} y2={1130} stroke={C.ink} strokeWidth={8} />
            <line x1={110} y1={1130} x2={110} y2={560} stroke={C.ink} strokeWidth={8} />
            <Chart
              pts={[[110, 1110], [250, 1095], [380, 1060], [510, 1010], [640, 930], [770, 800], [880, 670], [980, 560]]}
              progress={prog}
              color={C.red}
              width={20}
            />
          </Svg>
          <Stamp text="₹200 → ₹9,000" x={540} y={1240} delay={at(30.08)} size={70} rot={-4} />
        </>
      )}
    </Scene>
  );
};

// 46.92 "April 1992. Journalist Sucheta Dalal ne ek report chhaapi... aur poora khel khul gaya"
const V12: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const spin = interpolate(f, [0, 22], [720, -3], { ...clamp, easing: Easing.out(Easing.cubic) });
  const sc = interpolate(f, [0, 22], [0.05, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <Scene era="1992" tr="flash" punch={[47.36, 49.16]} shake={[51.68]}>
      <div style={{ position: "absolute", left: 540, top: 640, translate: "-50% -50%", rotate: `${spin}deg`, scale: sc * 0.92 }}>
        <Newspaper headline="BANK MONEY IN THE STOCK MARKET?" sub="BOMBAY · APRIL 1992" byline={f >= at(49.16) ? "Report: Sucheta Dalal" : ""} width={1000} />
      </div>
      <Stamp text="EXPOSED" x={540} y={1050} delay={at(51.68)} size={150} />
      <Note>Illustration, not an actual newspaper page</Note>
    </Scene>
  );
};

// 52.78 "Banks ka paisa gaayab tha"
const V13: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const open = interpolate(f, [0, 16], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <Scene era="1992" tr="zoom" shake={[53.56]}>
      <Svg>
        <rect x={140} y={300} width={800} height={760} rx={44} fill="#3b3128" />
        <rect x={195} y={355} width={690} height={650} rx={22} fill="#1b1612" />
        <text x={540} y={720} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={130} fill={C.paper} opacity={fade(f, 14, 8) * 0.55}>
          EMPTY
        </text>
        <g transform={`translate(195,680) scale(${1 - open * 0.85},1)`}>
          <circle cx={345} cy={0} r={320} fill="#6b5a48" stroke={C.ink} strokeWidth={12} />
          <circle cx={345} cy={0} r={100} fill="none" stroke={C.ink} strokeWidth={16} />
        </g>
      </Svg>
      <Stamp text="₹ GAAYAB" x={540} y={1120} delay={at(53.56)} size={130} />
    </Scene>
  );
};

// 54.44 "Market crash hua"
const V14: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const prog = interpolate(f, [at(54.5), at(55.6)], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <Scene era="1992" tr="glitch" shake={[54.72]}>
      <BigText top={220} size={190} color={C.red} delay={at(54.72)}>
        CRASH ▼
      </BigText>
      <Svg>
        <line x1={90} y1={1150} x2={990} y2={1150} stroke={C.ink} strokeWidth={8} />
        <Chart pts={[[90, 620], [200, 560], [300, 540]]} progress={1} color={C.ink} width={20} />
        <Chart
          pts={[[300, 540], [400, 660], [470, 630], [580, 820], [650, 790], [790, 1000], [860, 970], [990, 1140]]}
          progress={prog}
          color={C.red}
          width={22}
        />
      </Svg>
    </Scene>
  );
};

// 62.60 "ab aaj ki baat... aaj koi Harshad Mehta nahi hai... lekin fever wahi hai"
const V16: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const level = interpolate(f, [at(66.24), at(67.2)], [0.1, 0.95], clamp);
  return (
    <Scene era="2026" tr="glitch" punch={[62.8, 66.24]}>
      <Svg>
        <text x={540} y={540} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={230} fill={C.white} opacity={0.25}>
          1992
        </text>
        <text x={540} y={1160} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={230} fill={C.neon} opacity={fade(f, at(62.8), 5)}>
          2026
        </text>
        <g transform="translate(540,0)">
          <rect x={-40} y={570} width={80} height={290} rx={40} fill="#222a44" stroke={C.white} strokeWidth={6} />
          <rect x={-24} y={575 + 280 * (1 - level)} width={48} height={280 * level} rx={24} fill={C.hot} />
          <circle cx={0} cy={880} r={62} fill={C.hot} stroke={C.white} strokeWidth={6} />
        </g>
      </Svg>
      <Stamp text="FEVER = SAME" x={540} y={290} delay={at(66.24)} size={90} color={C.hot} rot={-3} />
    </Scene>
  );
};

// 67.34 "ab wo F&O ke roop mein phone pe aata hai"
const V17: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const p = usePop(at(68.88));
  const flash = Math.floor(f / 6) % 2 === 0;
  return (
    <Scene era="2026" tr="whip" punch={[67.92]}>
      <Phone x={540} y={720} scale={Math.max(0.0001, p * 1.15)}>
        <div style={{ fontFamily: "Inter", fontWeight: 900, color: C.white, fontSize: 40, padding: "40px 30px 10px" }}>NIFTY F&O</div>
        <div style={{ fontFamily: "JetBrains Mono", fontSize: 44, padding: "0 30px", color: flash ? C.neon : C.hot }}>{flash ? "▲ +4.2%" : "▼ -6.8%"}</div>
        <Candles seed={1} />
        <div style={{ display: "flex", gap: 16, padding: 24 }}>
          <div style={{ flex: 1, background: C.neon, borderRadius: 14, textAlign: "center", padding: 18, fontFamily: "Inter", fontWeight: 900, fontSize: 32 }}>BUY CALL</div>
          <div style={{ flex: 1, background: C.hot, borderRadius: 14, textAlign: "center", padding: 18, fontFamily: "Inter", fontWeight: 900, fontSize: 32, color: C.white }}>BUY PUT</div>
        </div>
      </Phone>
      <Stamp text="F&O" x={250} y={260} delay={at(67.92)} size={140} color={C.neon} rot={-8} />
      <Stamp text="24x7" x={820} y={1150} delay={at(69.28)} size={110} color={C.hot} rot={8} />
    </Scene>
  );
};

// 69.94 "Reels pe '₹10,000 se ₹10 lakh' waale screenshots"
const V18: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const p = usePop(0);
  return (
    <Scene era="2026" tr="zoom" punch={[70.62, 71.6]}>
      <Phone x={540} y={720} scale={p * 1.15}>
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
      <Stamp text="REALITY?" x={540} y={190} delay={at(72.64)} size={120} color={C.yellow} rot={-5} />
      <Note dark>Illustration, fictional account</Note>
    </Scene>
  );
};

// 73.58 "SEBI ki apni study kehti hai — das mein se nau F&O traders paisa haarte hain"
const V19: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const late = f >= at(76.4);
  return (
    <Scene era="2026" tr="glitch" punch={[73.76, 76.4]} shake={[77.88]}>
      <Svg>
        {Array.from({ length: 10 }).map((_, i) => {
          const red = i < 9 && f > at(75.7) + i * 4;
          const row = Math.floor(i / 5);
          const col = i % 5;
          return <Person key={i} x={140 + col * 200} y={780 + row * 340} s={1.6} color={red ? C.hot : C.neon} skin="#e0b08a" />;
        })}
      </Svg>
      {late ? (
        <BigText top={200} size={150} color={C.hot} delay={at(76.4)}>
          9/10 = LOSS
        </BigText>
      ) : (
        <BigText top={220} size={130} color={C.white} delay={at(73.76)}>
          SEBI STUDY
        </BigText>
      )}
      <Note dark>Source: SEBI study on individual F&O traders</Note>
    </Scene>
  );
};

// 88.68 "Market ne logon ko barbaad nahi kiya... fever ne kiya"
const V22: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const strike = interpolate(f, [at(90.0), at(90.3)], [0, 100], clamp);
  const fever = usePop(at(90.99), 8);
  return (
    <Scene era="2026" tr="flash" punch={[90.99]} shake={[90.99]}>
      <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center", fontFamily: "Inter", fontWeight: 900, fontSize: 160, color: C.white, opacity: 0.85 }}>
        <span style={{ position: "relative" }}>
          MARKET
          <span style={{ position: "absolute", left: 0, top: "52%", height: 20, width: `${strike}%`, background: C.hot }} />
        </span>
      </div>
      <div
        style={{
          position: "absolute",
          left: 540,
          top: 820,
          translate: "-50% -50%",
          scale: fever,
          opacity: f >= at(90.99) ? 1 : 0,
          fontFamily: "Inter",
          fontWeight: 900,
          fontSize: 210,
          color: C.hot,
          textShadow: "0 0 60px rgba(255,59,78,0.6)",
          whiteSpace: "nowrap",
        }}
      >
        FEVER
        <div style={{ fontSize: 200, textAlign: "center" }}>🌡️</div>
      </div>
    </Scene>
  );
};

// 92.20 "to aap batao — kya aaj ka F&O craze 1992 jaisa hai?"
const V23: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const split = interpolate(f, [0, 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <Scene era="2026" tr="whip" bg={C.navy} punch={[93.84, 94.64]}>
      <AbsoluteFill style={{ height: 720 * split, background: C.paper, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 540, top: 420, translate: "-50% -50%", fontFamily: "Inter", fontWeight: 900, fontSize: 230, color: C.ink }}>1992</div>
        <div style={{ position: "absolute", left: 540, top: 580, translate: "-50% -50%", fontFamily: "Inter", fontWeight: 900, fontSize: 70, color: C.red, whiteSpace: "nowrap" }}>SHARE TIPS</div>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 540, top: 960, translate: "-50% -50%", fontFamily: "Inter", fontWeight: 900, fontSize: 230, color: C.neon }}>2026</div>
      <div style={{ position: "absolute", left: 540, top: 1120, translate: "-50% -50%", fontFamily: "Inter", fontWeight: 900, fontSize: 70, color: C.hot, whiteSpace: "nowrap" }}>F&O REELS</div>
      <Stamp text="SAME FEVER?" x={540} y={730} delay={at(94.64)} size={110} color={C.yellow} rot={-4} />
    </Scene>
  );
};

// 96.12 "ya is baar sach mein kuch alag hai? Comments mein likho"
const V24: React.FC = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const btn = usePop(at(98.0));
  const pressAt = at(99.4);
  const press = f > pressAt && f < pressAt + 8 ? 0.9 : 1;
  const done = f > pressAt + 4;
  return (
    <Scene era="2026" tr="zoom" punch={[97.2, 98.0]}>
      <BigText top={260} size={120} color={C.white} delay={at(96.32)}>
        Is baar kuch
        <br />
        <span style={{ color: C.yellow }}>alag</span> hai?
      </BigText>
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontFamily: "Inter", fontWeight: 900, fontSize: 66, color: C.neon, opacity: fade(f, at(98.0), 5) }}>
        💬 COMMENTS MEIN LIKHO
      </div>
      <div
        style={{
          position: "absolute",
          left: 540,
          top: 880,
          translate: "-50% -50%",
          scale: btn * press,
          background: done ? "#555" : "#ff0000",
          color: C.white,
          fontFamily: "Inter",
          fontWeight: 900,
          fontSize: 84,
          padding: "26px 66px",
          borderRadius: 26,
          whiteSpace: "nowrap",
        }}
      >
        {done ? "FOLLOWED ✔" : "FOLLOW"}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1030, textAlign: "center", fontFamily: "Inter", fontWeight: 900, fontSize: 64, color: C.mint, opacity: fade(f, at(98.4), 6) }}>
        @mintwithsid
      </div>
    </Scene>
  );
};

export const VSCENES: { C: React.FC; start: number }[] = [
  { C: V0, start: 0 },
  { C: V1, start: 3.2 },
  { C: V2, start: 5.88 },
  { C: V2b, start: 8.86 },
  { C: V3, start: 12.48 },
  { C: V4, start: 14.64 },
  { C: V7, start: 26.52 },
  { C: V12, start: 46.92 },
  { C: V13, start: 52.78 },
  { C: V14, start: 54.44 },
  { C: V16, start: 62.6 },
  { C: V17, start: 67.34 },
  { C: V18, start: 69.94 },
  { C: V19, start: 73.58 },
  { C: V22, start: 88.68 },
  { C: V23, start: 92.2 },
  { C: V24, start: 96.12 },
];

