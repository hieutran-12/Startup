import { type Props, base, heartPath, r1, starPath, trio } from './base';
export const Gift = (p: Props) =>
  base('0 0 120 120', p, (
    <>
      <rect x="16" y="46" width="88" height="62" rx="6" fill="var(--accent)" />
      <rect x="10" y="32" width="100" height="20" rx="5" fill="var(--accent2)" />
      <path d="M54 32h12v76H54z" fill="var(--accent3)" />
      <path d="M60 32c-8-18-30-22-30-8 0 8 14 8 30 8zM60 32c8-18 30-22 30-8 0 8-14 8-30 8z" stroke="var(--accent3)" strokeWidth="6" strokeLinejoin="round" />
    </>
  ));
export const Confetti = (p: Props) =>
  base('0 0 200 120', p, (
    <>
      <rect x="12" y="20" width="10" height="5" rx="2" fill="var(--accent)" transform="rotate(30 17 22)" />
      <rect x="46" y="64" width="12" height="5" rx="2" fill="var(--accent2)" transform="rotate(-20 52 66)" />
      <rect x="88" y="14" width="9" height="5" rx="2" fill="var(--accent3)" transform="rotate(60 92 16)" />
      <rect x="132" y="70" width="12" height="5" rx="2" fill="var(--accent)" transform="rotate(10 138 72)" />
      <rect x="170" y="26" width="10" height="5" rx="2" fill="var(--accent2)" transform="rotate(-40 175 28)" />
      <circle cx="30" cy="96" r="4" fill="var(--accent3)" />
      <circle cx="112" cy="100" r="3.5" fill="var(--accent2)" />
      <circle cx="160" cy="104" r="4" fill="var(--accent)" />
      <circle cx="70" cy="34" r="3" fill="var(--accent)" />
      <path d="M150 40c6-6 12 0 18-6M20 56c6-6 12 0 18-6M96 80c6-6 12 0 18-6" stroke="var(--accent3)" strokeWidth="3" strokeLinecap="round" />
    </>
  ));
export const PineHills = (p: Props) =>
  base('0 0 400 160', p, (
    <>
      <path d="M0 130c60-30 120-30 200 0s140 20 200-10v40H0z" fill="var(--paper)" />
      <path d="M0 146c80-24 160-10 240 6s120 0 160-8v16H0z" fill="var(--paper2)" />
      {[[40, 120, 1], [76, 112, 1.3], [120, 126, 0.9], [300, 118, 1.2], [340, 104, 1.5], [372, 120, 1]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M0-56l-16 24h8l-14 20h10l-16 22h56l-16-22h10l-14-20h8z" fill="var(--accent2)" />
          <rect x="-3" y="10" width="6" height="8" fill="var(--line)" />
        </g>
      ))}
      <circle cx="210" cy="44" r="3" fill="var(--accent3)" />
      <circle cx="250" cy="24" r="2" fill="var(--accent3)" />
      <circle cx="170" cy="22" r="2.5" fill="var(--accent3)" />
    </>
  ));
export const Star = (p: Props) => base('0 0 48 48', p, <path d={starPath} fill="currentColor" />);
export const Constellation = (p: Props) =>
  base('0 0 320 160', p, (
    <>
      <path d="M20 120L80 70l60 20 50-60 60 30 50-40" stroke="var(--accent2)" strokeOpacity=".55" strokeWidth="1.2" strokeDasharray="3 5" />
      {[[20, 120, 3], [80, 70, 4], [140, 90, 3], [190, 30, 5], [250, 60, 3.5], [300, 20, 4]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="var(--accent3)" />
      ))}
      <path d="M190 6c1.5 9 8 15.5 17 17-9 1.5-15.5 8-17 17-1.5-9-8-15.5-17-17 9-1.5 15.5-8 17-17z" fill="var(--accent3)" />
    </>
  ));
export const Tulip = (p: Props) =>
  base('0 0 120 220', p, (
    <>
      <path d="M60 96c0 40-2 80 0 120" stroke="var(--leaf)" strokeWidth="4" strokeLinecap="round" />
      <path d="M58 180c-30-6-46-34-44-60 24 8 40 28 44 60zM62 160c26-8 40-30 40-52-22 6-36 24-40 52z" fill="var(--leaf)" />
      <path d="M60 100C34 96 24 70 28 36l16 16 16-36 16 36 16-16c4 34-6 60-32 64z" fill="var(--accent)" />
      <path d="M60 16l-10 40c4 22 16 36 10 44 10-8 14-30 0-84z" fill="var(--accent2)" fillOpacity=".75" />
    </>
  ));
export const Peony = (p: Props) =>
  base('0 0 200 200', p, (
    <>
      <path d="M40 150c-20-10-30-40-10-60 16 14 22 36 10 60zM160 150c20-10 30-40 10-60-16 14-22 36-10 60z" fill="var(--leaf)" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <ellipse key={a} cx="100" cy="64" rx="30" ry="44" fill="var(--accent)" fillOpacity=".85" transform={`rotate(${a} 100 100)`} />
      ))}
      {[22, 82, 142, 202, 262, 322].map((a) => (
        <ellipse key={a} cx="100" cy="78" rx="20" ry="30" fill="var(--accent2)" transform={`rotate(${a} 100 100)`} />
      ))}
      <circle cx="100" cy="100" r="16" fill="var(--accent3)" />
    </>
  ));
export const Lotus = (p: Props) =>
  base('0 0 240 160', p, (
    <>
      <path d="M10 140c60-14 160-14 220 0" stroke="var(--leaf)" strokeWidth="3" strokeLinecap="round" />
      <path d="M120 130C78 128 40 104 30 70c34 0 70 20 90 60zM120 130c42-2 80-26 90-60-34 0-70 20-90 60z" fill="var(--accent2)" />
      <path d="M120 130C92 116 70 82 74 40c26 14 44 46 46 90zM120 130c28-14 50-48 46-90-26 14-44 46-46 90z" fill="var(--accent)" />
      <path d="M120 130c-18-24-24-62-0-110 24 48 18 86 0 110z" fill="var(--accent3)" />
      <path d="M120 126V40M96 112C90 90 86 72 88 56M144 112c6-22 10-40 8-56" stroke="#fff" strokeOpacity=".45" strokeWidth="1.6" />
    </>
  ));
export const Orchid = (p: Props) =>
  base('0 0 200 200', p, (
    <>
      <path d="M20 190c40-60 60-120 150-170" stroke="var(--leaf)" strokeWidth="3" strokeLinecap="round" />
      {[[70, 120], [112, 76], [152, 44]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${1 - i * 0.12})`}>
          <ellipse cx="0" cy="-22" rx="13" ry="22" fill="var(--accent)" />
          <ellipse cx="-22" cy="4" rx="22" ry="12" fill="var(--accent)" transform="rotate(-20)" />
          <ellipse cx="22" cy="4" rx="22" ry="12" fill="var(--accent)" transform="rotate(20)" />
          <ellipse cx="-12" cy="-8" rx="16" ry="9" fill="var(--accent2)" transform="rotate(-50)" />
          <ellipse cx="12" cy="-8" rx="16" ry="9" fill="var(--accent2)" transform="rotate(50)" />
          <path d="M-9 6c4 14 14 14 18 0-4-4-14-4-18 0z" fill="var(--accent3)" />
        </g>
      ))}
    </>
  ));
export const Rose = (p: Props) =>
  base('0 0 200 220', p, (
    <>
      <path d="M100 120c0 40-4 70 0 96" stroke="var(--leaf)" strokeWidth="4" strokeLinecap="round" />
      <path d="M98 170c-34 0-54-22-56-44 28 0 48 18 56 44zM102 150c30-6 46-28 46-48-26 4-42 22-46 48z" fill="var(--leaf)" />
      <path d="M100 124c-40 0-62-30-56-66 10 10 22 12 30 4 6 18 16 26 26 26s20-8 26-26c8 8 20 6 30-4 6 36-16 66-56 66z" fill="var(--accent)" />
      <path d="M100 96c-22 0-34-16-30-36 14 6 22 0 30-14 8 14 16 20 30 14 4 20-8 36-30 36z" fill="var(--accent2)" />
      <path d="M86 62c4-14 24-20 30-4-10-2-20 0-30 4zM100 80c-10-2-14-10-10-16 8 2 12 8 10 16z" fill="var(--accent3)" />
    </>
  ));
export const Daisy = (p: Props) =>
  base('0 0 120 120', p, (
    <>
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse key={i} cx="60" cy="28" rx="9" ry="24" fill="var(--accent)" transform={`rotate(${i * 30} 60 60)`} />
      ))}
      <circle cx="60" cy="60" r="16" fill="var(--accent3)" />
      <circle cx="56" cy="56" r="4" fill="#fff" fillOpacity=".5" />
    </>
  ));
export const Heart = (p: Props) => base('0 0 48 44', p, <path d={heartPath} fill="currentColor" />);
export const HeartLine = (p: Props) =>
  base('0 0 320 60', p, (
    <>
      <path d="M0 30h110c10 0 14-16 22-16s10 24 18 24 8-30 16-30 8 22 16 22 12-6 20-6h118" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M160 46s-12-7.6-12-15.2c0-3.9 3-6.5 6.3-6.5 2.4 0 4.3 1.4 5.7 3.5 1.4-2.1 3.3-3.5 5.7-3.5 3.3 0 6.3 2.6 6.3 6.5 0 7.6-12 15.2-12 15.2z" fill="var(--accent2)" />
    </>
  ));
export const Envelope = (p: Props) =>
  base('0 0 260 180', p, (
    <>
      <rect x="10" y="30" width="240" height="140" rx="10" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.5" />
      <path d="M10 166l96-70M250 166l-96-70" stroke="var(--line)" strokeOpacity=".5" strokeWidth="1.5" />
      <path d="M12 34l118 86 118-86" fill="var(--paper2)" stroke="var(--line)" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="130" cy="118" r="22" fill="var(--accent)" />
      <circle cx="130" cy="118" r="15" stroke="#fff" strokeOpacity=".45" strokeWidth="1.5" />
      <path d="M130 128s-8-5-8-10.2c0-2.6 2-4.3 4.2-4.3 1.6 0 2.9.9 3.8 2.3.9-1.4 2.2-2.3 3.8-2.3 2.2 0 4.2 1.7 4.2 4.3 0 5.2-8 10.2-8 10.2z" fill="#fff" fillOpacity=".85" />
    </>
  ));
export const Flourish = (p: Props) =>
  base('0 0 240 30', p, (
    <>
      <path d="M8 15h84M148 15h84" stroke="var(--accent)" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M120 4c4 6 4 16 0 22-4-6-4-16 0-22zM104 15c6-4 12-4 16 0-4 4-10 4-16 0zM136 15c-6-4-12-4-16 0 4 4 10 4 16 0z" fill="var(--accent)" />
      <circle cx="96" cy="15" r="2" fill="var(--accent)" />
      <circle cx="144" cy="15" r="2" fill="var(--accent)" />
    </>
  ));
export const Corner = (p: Props) =>
  base('0 0 120 120', p, (
    <>
      <path d="M6 114V40C6 20 20 6 40 6h74" stroke="var(--accent)" strokeWidth="1.4" />
      <path d="M16 114V48c0-18 14-32 32-32h66" stroke="var(--accent)" strokeOpacity=".5" strokeWidth="1" />
      <path d="M28 40c10-2 14-8 12-18-10 2-14 8-12 18zM40 28c2 10 8 14 18 12-2-10-8-14-18-12z" fill="var(--accent)" />
    </>
  ));
export const Bow = (p: Props) =>
  base('0 0 160 100', p, (
    <>
      <path d="M80 44C56 14 14 10 12 36c-2 22 40 24 68 8zM80 44c24-30 66-34 68-8 2 22-40 24-68 8z" fill="var(--accent)" />
      <path d="M74 50l-24 46 16-6 10 10 4-50zM86 50l24 46-16-6-10 10-4-50z" fill="var(--accent2)" />
      <rect x="70" y="34" width="20" height="20" rx="6" fill="var(--accent3)" />
    </>
  ));
export const Bit = (p: Props) => base('0 0 20 12', p, <rect x="1" y="1" width="18" height="10" rx="3" fill="currentColor" />);
export const Petal = (p: Props) => base('0 0 24 32', p, <path d="M12 2C4 10 2 20 12 30 22 20 20 10 12 2z" fill="currentColor" />);
export const Dot = (p: Props) => base('0 0 20 20', p, <circle cx="10" cy="10" r="8" fill="currentColor" />);
export const Note = (p: Props) =>
  base('0 0 40 48', p, (
    <>
      <ellipse cx="13" cy="38" rx="10" ry="7" fill="currentColor" transform="rotate(-20 13 38)" />
      <path d="M20 38V4h4c2 7 9 9 12 17-4-4-8-5-12-5v22z" fill="currentColor" />
    </>
  ));
export const Dash = (p: Props) =>
  base('0 0 240 12', p, (
    <>
      <path d="M10 6h96M134 6h96" stroke="var(--accent)" strokeWidth="1.2" />
      <circle cx="120" cy="6" r="4" fill="var(--accent)" />
    </>
  ));
export const Leaves = (p: Props) =>
  base('0 0 240 44', p, (
    <>
      <path d="M20 22h200" stroke="var(--leaf)" strokeWidth="1.6" strokeLinecap="round" />
      {[40, 64, 88, 152, 176, 200].map((x) => (
        <g key={x} fill="var(--leaf)">
          <ellipse cx={x} cy="14" rx="10" ry="4.5" transform={`rotate(-30 ${x} 14)`} />
          <ellipse cx={x} cy="30" rx="10" ry="4.5" transform={`rotate(30 ${x} 30)`} />
        </g>
      ))}
      <circle cx="120" cy="22" r="8" fill="var(--accent)" />
      <circle cx="120" cy="22" r="3.5" fill="var(--accent3)" />
    </>
  ));
export const Cloud = (p: Props) =>
  base('0 0 100 60', p, (
    <g fill="#fff">
      <circle cx="28" cy="36" r="18" />
      <circle cx="52" cy="26" r="24" />
      <circle cx="76" cy="36" r="18" />
      <rect x="10" y="34" width="84" height="22" rx="11" />
    </g>
  ));
export const Bunting = (p: Props) =>
  base('0 0 400 80', p, (
    <>
      <path d="M0 8Q200 68 400 8" stroke="var(--line)" strokeWidth="1.6" />
      {Array.from({ length: 9 }, (_, i) => {
        const x = 24 + i * 44;
        const t = x / 400;
        const y = r1(8 + 120 * t * (1 - t));
        const a = r1((Math.atan(0.3 - 0.6 * t) * 180) / Math.PI);
        return <path key={i} d={`M${x - 16} ${y}H${x + 16}L${x} ${y + 34}z`} fill={trio[i % 3]} transform={`rotate(${a} ${x} ${y})`} />;
      })}
    </>
  ));
export const Candles = (p: Props) =>
  base('0 0 240 150', p, (
    <>
      {[70, 94, 108, 88, 64].map((h, i) => {
        const x = 40 + i * 40;
        return (
          <g key={i}>
            <rect x={x - 7} y={140 - h} width="14" height={h} rx="3" fill={i % 2 ? 'var(--accent2)' : 'var(--accent3)'} />
            <path d={`M${x - 7} ${150 - h}l14 10M${x - 7} ${170 - h}l14 10M${x - 7} ${190 - h}l14 10`} stroke="#fff" strokeOpacity=".5" strokeWidth="2" />
            <path d={`M${x} ${140 - h}v-6`} stroke="var(--line)" strokeWidth="1.5" />
            <path d={`M${x} ${136 - h}c-7-8-5-16 0-24 5 8 7 16 0 24z`} fill="#f4a53a" />
            <path d={`M${x} ${136 - h}c-3-4-2-8 0-12 2 4 3 8 0 12z`} fill="#ffe08a" />
          </g>
        );
      })}
      <rect x="14" y="140" width="212" height="5" rx="2.5" fill="var(--line)" />
    </>
  ));
export const Teddy = (p: Props) =>
  base('0 0 180 200', p, (
    <>
      <ellipse cx="90" cy="160" rx="54" ry="36" fill="var(--accent)" />
      <ellipse cx="90" cy="166" rx="30" ry="22" fill="var(--accent2)" />
      <circle cx="40" cy="176" r="14" fill="var(--accent)" />
      <circle cx="140" cy="176" r="14" fill="var(--accent)" />
      <circle cx="40" cy="178" r="7" fill="var(--accent2)" />
      <circle cx="140" cy="178" r="7" fill="var(--accent2)" />
      <circle cx="46" cy="38" r="22" fill="var(--accent)" />
      <circle cx="134" cy="38" r="22" fill="var(--accent)" />
      <circle cx="46" cy="38" r="11" fill="var(--accent2)" />
      <circle cx="134" cy="38" r="11" fill="var(--accent2)" />
      <circle cx="90" cy="78" r="52" fill="var(--accent)" />
      <ellipse cx="90" cy="98" rx="24" ry="18" fill="var(--accent2)" />
      <ellipse cx="90" cy="90" rx="9" ry="6" fill="#3b2a20" />
      <circle cx="70" cy="70" r="5" fill="#3b2a20" />
      <circle cx="110" cy="70" r="5" fill="#3b2a20" />
      <circle cx="60" cy="90" r="7" fill="#f4a7a7" fillOpacity=".55" />
      <circle cx="120" cy="90" r="7" fill="#f4a7a7" fillOpacity=".55" />
      <path d="M90 96v7M82 105c4 4 12 4 16 0" stroke="#3b2a20" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M70 124l20 8-20 8zM110 124l-20 8 20 8z" fill="var(--accent3)" />
      <circle cx="90" cy="132" r="5" fill="var(--accent3)" />
    </>
  ));
export const Moon = (p: Props) =>
  base('0 0 200 200', p, (
    <>
      <path d="M163.3 70.1A70 70 0 1 0 96.7 169.9A60 60 0 1 1 163.3 70.1z" fill="var(--accent3)" />
      <path d={starPath} fill="var(--accent3)" transform="translate(150 120) scale(.6)" />
      <path d={starPath} fill="var(--accent3)" transform="translate(140 14) scale(.4)" />
      <circle cx="186" cy="96" r="3" fill="var(--accent3)" />
      <circle cx="24" cy="30" r="2.5" fill="var(--accent3)" />
      <circle cx="176" cy="180" r="2" fill="var(--accent3)" />
    </>
  ));
export const Sunflower = (p: Props) =>
  base('0 0 200 300', p, (
    <>
      <path d="M100 160c-4 50 4 90 0 136" stroke="var(--leaf)" strokeWidth="6" strokeLinecap="round" />
      <path d="M100 236c-30-30-70-24-84-6 26 18 62 20 84 6zM102 214c24-30 60-34 80-20-20 20-56 30-80 20z" fill="var(--leaf)" />
      {Array.from({ length: 16 }, (_, i) => (
        <ellipse key={i} cx="100" cy="40" rx="13" ry="34" fill="var(--accent)" transform={`rotate(${i * 22.5 + 11.25} 100 92)`} />
      ))}
      {Array.from({ length: 16 }, (_, i) => (
        <ellipse key={i} cx="100" cy="48" rx="11" ry="28" fill="var(--accent2)" transform={`rotate(${i * 22.5} 100 92)`} />
      ))}
      <circle cx="100" cy="92" r="34" fill="#5c3a1e" />
      {Array.from({ length: 48 }, (_, i) => {
        const a = i * 2.39996;
        const r = 4.4 * Math.sqrt(i);
        return <circle key={i} cx={r1(100 + Math.cos(a) * r)} cy={r1(92 + Math.sin(a) * r)} r="1.8" fill="var(--accent3)" fillOpacity=".7" />;
      })}
    </>
  ));
export const Bouquet = (p: Props) =>
  base('0 0 200 250', p, (
    <>
      <path d="M62 110c-30-10-50-40-44-64 26 8 44 32 44 64zM138 110c30-10 50-40 44-64-26 8-44 32-44 64zM100 60c-6-24 0-44 12-56 10 18 6 40-12 56z" fill="var(--leaf)" />
      {(
        [
          [66, 80, 26, 'var(--accent)'],
          [106, 60, 30, 'var(--accent2)'],
          [142, 86, 24, 'var(--accent)'],
          [94, 104, 24, 'var(--accent)'],
          [128, 116, 20, 'var(--accent2)'],
          [60, 118, 18, 'var(--accent2)'],
        ] as const
      ).map(([x, y, r, c]) => (
        <g key={`${x}${y}`}>
          <circle cx={x} cy={y} r={r} fill={c} />
          <path d={`M${r1(x - r * 0.5)} ${y}a${r1(r * 0.5)} ${r1(r * 0.5)} 0 1 1 ${r1(r * 0.5)} ${r1(r * 0.5)}a${r1(r * 0.3)} ${r1(r * 0.3)} 0 1 1 ${r1(r * 0.2)} ${r1(-r * 0.5)}`} stroke="#fff" strokeOpacity=".45" strokeWidth="2" />
          <circle cx={x} cy={y} r={r1(r * 0.18)} fill="var(--accent3)" />
        </g>
      ))}
      <path d="M44 120l56 126 56-126c-20 14-38 18-56 18s-36-4-56-18z" fill="var(--paper2)" stroke="var(--line)" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M44 120c12 10 26 16 40 18l16 108z" fill="var(--paper)" fillOpacity=".75" />
      <Bow x="66" y="162" width="68" height="42" />
    </>
  ));
export const Sakura = (p: Props) =>
  base('0 0 280 180', p, (
    <>
      <path d="M4 168C60 150 104 112 160 98s84-40 116-72" stroke="var(--leaf)" strokeWidth="6" strokeLinecap="round" />
      <path d="M112 116c8-26 24-44 40-58M206 70c18 4 36 0 56-8" stroke="var(--leaf)" strokeWidth="3.5" strokeLinecap="round" />
      {[[60, 140, 1], [110, 112, 0.8], [150, 58, 1.1], [168, 100, 0.9], [222, 66, 1], [258, 38, 0.8], [250, 70, 0.7], [90, 150, 0.6], [136, 74, 0.6]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <path key={a} d="M0 0C-9-6-10-18-4-22c2 2 4 3 4 0 0 3 2 2 4 0 6 4 5 16-4 22z" fill={i % 2 ? 'var(--accent2)' : 'var(--accent)'} transform={`rotate(${a})`} />
          ))}
          <circle r="3.5" fill="var(--accent3)" />
        </g>
      ))}
    </>
  ));
export const Butterfly = (p: Props) =>
  base('0 0 120 100', p, (
    <>
      <path d="M60 50C40 10 4 6 8 36c2 16 26 20 52 14zM60 50c20-40 56-44 52-14-2 16-26 20-52 14z" fill="var(--accent)" />
      <path d="M60 52c-20 6-36 30-22 40 12 6 20-18 22-40zM60 52c20 6 36 30 22 40-12 6-20-18-22-40z" fill="var(--accent2)" />
      <circle cx="28" cy="30" r="6" fill="#fff" fillOpacity=".5" />
      <circle cx="92" cy="30" r="6" fill="#fff" fillOpacity=".5" />
      <ellipse cx="60" cy="54" rx="4" ry="22" fill="var(--line)" />
      <path d="M58 34c-4-12-10-18-16-20M62 34c4-12 10-18 16-20" stroke="var(--line)" strokeWidth="2" strokeLinecap="round" />
    </>
  ));
export const Hydrangea = (p: Props) =>
  base('0 0 200 190', p, (
    <>
      <path d="M100 150c-40 10-80 0-90-20 30-14 70-10 90 20zM100 150c40 10 80 0 90-20-30-14-70-10-90 20z" fill="var(--leaf)" />
      {[[0, 1], [20, 6], [40, 12], [60, 18]].flatMap(([radius, count], ring) =>
        Array.from({ length: count }, (_, i) => {
          const a = (i / count) * Math.PI * 2 + ring * 0.3;
          const x = r1(100 + Math.cos(a) * radius);
          const y = r1(84 + Math.sin(a) * radius * 0.85);
          return (
            <g key={`${ring}${i}`} transform={`translate(${x} ${y}) rotate(${(i * 23) % 90})`} fill={(i + ring) % 3 ? 'var(--accent)' : 'var(--accent2)'}>
              {[0, 90, 180, 270].map((d) => (
                <ellipse key={d} cy="-7" rx="6" ry="8" transform={`rotate(${d})`} />
              ))}
              <circle r="2.5" fill="#fff" fillOpacity=".8" />
            </g>
          );
        }),
      )}
    </>
  ));
export const Lily = (p: Props) =>
  base('0 0 200 230', p, (
    <>
      <path d="M100 150c0 30 2 50 0 76" stroke="var(--leaf)" strokeWidth="4" strokeLinecap="round" />
      <path d="M100 200c-30-10-50-36-52-64 26 8 46 30 52 64z" fill="var(--leaf)" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <g key={a} transform={`translate(100 96) rotate(${a})`}>
          <path d="M0 0C16-20 14-56 0-80-14-56-16-20 0 0z" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.2" />
          <path d="M0-12V-58" stroke="var(--accent2)" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      {[-150, -110, -70, -30, 10, 50].map((a) => {
        const x = r1(100 + Math.cos((a * Math.PI) / 180) * 36);
        const y = r1(96 + Math.sin((a * Math.PI) / 180) * 36);
        return (
          <g key={a}>
            <path d={`M100 96L${x} ${y}`} stroke="var(--accent3)" strokeWidth="1.5" />
            <ellipse cx={x} cy={y} rx="2.5" ry="5" fill="var(--accent)" transform={`rotate(${a + 90} ${x} ${y})`} />
          </g>
        );
      })}
    </>
  ));
export const Camellia = (p: Props) =>
  base('0 0 200 200', p, (
    <>
      <path d="M100 110C70 124 40 144 24 176c34 6 66-20 76-66zM100 110c30 14 60 34 76 66-34 6-66-20-76-66z" fill="var(--leaf)" />
      {Array.from({ length: 6 }, (_, i) => {
        const a = ((i * 60 + 30) * Math.PI) / 180;
        return <circle key={i} cx={r1(100 + Math.cos(a) * 40)} cy={r1(96 + Math.sin(a) * 40)} r="34" fill="var(--accent)" stroke="#000" strokeOpacity=".08" />;
      })}
      {Array.from({ length: 5 }, (_, i) => {
        const a = ((i * 72) * Math.PI) / 180;
        return <circle key={i} cx={r1(100 + Math.cos(a) * 22)} cy={r1(96 + Math.sin(a) * 22)} r="24" fill="var(--accent2)" stroke="#000" strokeOpacity=".08" />;
      })}
      <circle cx="100" cy="96" r="16" fill="var(--accent)" stroke="#000" strokeOpacity=".08" />
      <circle cx="100" cy="96" r="8" fill="var(--accent3)" />
      {Array.from({ length: 8 }, (_, i) => (
        <circle key={i} cx={r1(100 + Math.cos((i * Math.PI) / 4) * 11)} cy={r1(96 + Math.sin((i * Math.PI) / 4) * 11)} r="2" fill="var(--accent3)" />
      ))}
    </>
  ));
export const Perfume = (p: Props) =>
  base('0 0 140 210', p, (
    <>
      <rect x="46" y="14" width="48" height="44" rx="8" fill="var(--accent3)" />
      <path d="M58 18v36M70 18v36M82 18v36" stroke="#fff" strokeOpacity=".35" strokeWidth="3" />
      <rect x="58" y="56" width="24" height="20" fill="var(--accent3)" />
      <rect x="20" y="74" width="100" height="126" rx="22" fill="var(--accent2)" fillOpacity=".75" stroke="var(--line)" strokeWidth="1.5" />
      <rect x="28" y="110" width="84" height="82" rx="16" fill="var(--accent)" fillOpacity=".55" />
      <rect x="42" y="128" width="56" height="26" rx="3" fill="var(--paper)" fillOpacity=".9" />
      <path d="M52 141h36" stroke="var(--accent)" strokeWidth="2" />
      <path d="M34 92c0 30 0 60 6 88" stroke="#fff" strokeOpacity=".6" strokeWidth="5" strokeLinecap="round" />
    </>
  ));
export const Vinyl = (p: Props) =>
  base('0 0 220 220', p, (
    <>
      <circle cx="110" cy="110" r="104" fill="#1d1a1c" />
      {[94, 84, 74, 64, 54].map((r) => (
        <circle key={r} cx="110" cy="110" r={r} stroke="#fff" strokeOpacity=".09" strokeWidth="1.5" />
      ))}
      <path d="M44 66a86 86 0 0 1 52-38" stroke="#fff" strokeOpacity=".22" strokeWidth="6" strokeLinecap="round" />
      <circle cx="110" cy="110" r="36" fill="var(--accent)" />
      <path d={heartPath} fill="#fff" fillOpacity=".85" transform="translate(98 84) scale(.5)" />
      <path d="M88 122h44M94 130h32" stroke="#fff" strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" />
      <circle cx="110" cy="110" r="5" fill="#f4e6d4" />
    </>
  ));
export const PaperPlane = (p: Props) =>
  base('0 0 200 150', p, (
    <>
      <path d="M8 132c30 14 56-6 44-22-8-10-24-2-18 10 6 12 30 12 46-4" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 6" strokeLinecap="round" />
      <path d="M70 82L190 14 128 132 104 98z" fill="var(--paper)" stroke="var(--line)" strokeWidth="2" strokeLinejoin="round" />
      <path d="M190 14L104 98l-4 30 22-24z" fill="var(--paper2)" stroke="var(--line)" strokeWidth="2" strokeLinejoin="round" />
    </>
  ));
export const Magnolia = (p: Props) =>
  base('0 0 220 200', p, (
    <>
      <path d="M6 190C60 170 100 160 140 150s50-30 74-60" stroke="#6b4a3a" strokeWidth="6" strokeLinecap="round" />
      {[-44, -22, 0, 22, 44].map((a) => (
        <g key={a} transform={`translate(110 150) rotate(${a})`}>
          <path d="M0 0C-20-22-18-64 0-82 18-64 20-22 0 0z" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.4" />
          <path d="M0 0C-12-14-12-34 0-44 12-34 12-14 0 0z" fill="var(--accent2)" fillOpacity=".7" />
        </g>
      ))}
      <ellipse cx="196" cy="88" rx="9" ry="16" fill="var(--accent2)" transform="rotate(30 196 88)" />
      <ellipse cx="40" cy="170" rx="8" ry="14" fill="var(--accent2)" transform="rotate(-40 40 170)" />
    </>
  ));
export const Gerbera = (p: Props) =>
  base('0 0 200 200', p, (
    <>
      {Array.from({ length: 24 }, (_, i) => (
        <ellipse key={i} cx="100" cy="38" rx="7.5" ry="30" fill="var(--accent)" transform={`rotate(${i * 15} 100 100)`} />
      ))}
      {Array.from({ length: 20 }, (_, i) => (
        <ellipse key={i} cx="100" cy="62" rx="5" ry="18" fill="var(--accent2)" transform={`rotate(${i * 18 + 9} 100 100)`} />
      ))}
      <circle cx="100" cy="100" r="22" fill="var(--accent3)" />
      <circle cx="100" cy="100" r="13" fill="#4a3020" />
    </>
  ));
export const Wildflowers = (p: Props) =>
  base('0 0 300 180', p, (
    <>
      {(
        [
          [30, 80, 'daisy'],
          [70, 50, 'poppy'],
          [110, 70, 'spike'],
          [150, 36, 'daisy'],
          [190, 66, 'button'],
          [226, 44, 'poppy'],
          [262, 76, 'spike'],
          [90, 110, 'button'],
          [210, 104, 'daisy'],
        ] as const
      ).map(([x, y, kind]) => (
        <g key={x}>
          <path d={`M${x} ${y}c-4 40 6 70 ${r1(150 - x) / 10} ${180 - y}`} stroke="var(--leaf)" strokeWidth="2" strokeLinecap="round" />
          {kind === 'daisy' && (
            <g transform={`translate(${x} ${y})`}>
              {Array.from({ length: 10 }, (_, i) => (
                <ellipse key={i} cy="-9" rx="3.5" ry="9" fill="var(--paper)" stroke="var(--line)" strokeWidth=".5" transform={`rotate(${i * 36})`} />
              ))}
              <circle r="5" fill="var(--accent3)" />
            </g>
          )}
          {kind === 'poppy' && (
            <g fill="var(--accent)">
              <circle cx={x - 6} cy={y} r="9" />
              <circle cx={x + 6} cy={y} r="9" />
              <circle cx={x} cy={y - 6} r="9" />
              <circle cx={x} cy={y} r="3.5" fill="#2b2b33" />
            </g>
          )}
          {kind === 'spike' &&
            Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={x + (i % 2 ? 4 : -4)} cy={y + i * 7} rx="4" ry="6" fill="var(--accent2)" />)}
          {kind === 'button' && <circle cx={x} cy={y} r="8" fill="var(--accent3)" stroke="var(--accent)" strokeWidth="3" />}
        </g>
      ))}
    </>
  ));
export const MusicStaff = (p: Props) =>
  base('0 0 300 120', p, (
    <>
      {[30, 42, 54, 66, 78].map((y) => (
        <path key={y} d={`M10 ${y}H290`} stroke="var(--line)" strokeWidth="1.4" />
      ))}
      {(
        [
          [60, 72, 'var(--accent)'],
          [104, 60, 'var(--accent2)'],
          [196, 48, 'var(--accent)'],
          [240, 66, 'var(--accent3)'],
        ] as const
      ).map(([x, y, c]) => (
        <g key={x} fill={c}>
          <ellipse cx={x} cy={y} rx="9" ry="6.5" transform={`rotate(-20 ${x} ${y})`} />
          <rect x={x + 6.5} y={y - 40} width="3" height="40" />
        </g>
      ))}
      <path d="M140 74h3V34h50v40h3V30h-56z" fill="var(--accent2)" />
      <ellipse cx="134" cy="74" rx="9" ry="6.5" fill="var(--accent2)" transform="rotate(-20 134 74)" />
      <ellipse cx="187" cy="74" rx="9" ry="6.5" fill="var(--accent2)" transform="rotate(-20 187 74)" />
      <path d={heartPath} fill="var(--accent)" transform="translate(262 8) scale(.5)" />
    </>
  ));
export const Popcorn = (p: Props) =>
  base('0 0 150 200', p, (
    <>
      {[[38, 62], [56, 44], [76, 38], [96, 44], [112, 60], [48, 70], [70, 58], [92, 60], [104, 74], [60, 78], [84, 76], [30, 76], [120, 78]].map(([x, y]) => (
        <g key={`${x}${y}`} fill="#fff8e6" stroke="#e9c46a" strokeWidth="1.5">
          <circle cx={x} cy={y} r="11" />
          <circle cx={x + 7} cy={y - 6} r="8" />
        </g>
      ))}
      <path d="M24 78h102l-12 112H36z" fill="var(--paper)" />
      {[0, 2, 4].map((i) => (
        <path key={i} d={`M${r1(24 + i * 20.4)} 78h20.4l${r1(-2.4 + i * 0.4)} 112h-15.6z`} fill="var(--accent)" />
      ))}
      <rect x="20" y="74" width="110" height="10" rx="3" fill="var(--accent)" />
      <path d={starPath} fill="var(--accent3)" transform="translate(63 118) scale(.5)" />
    </>
  ));
export const Daffodil = (p: Props) =>
  base('0 0 170 240', p, (
    <>
      <path d="M85 120c-2 40 2 80 0 116" stroke="var(--leaf)" strokeWidth="4" strokeLinecap="round" />
      <path d="M83 236C66 196 58 160 62 124c10 36 18 72 21 112zM87 236c18-44 24-80 18-118-8 36-16 74-18 118z" fill="var(--leaf)" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <path key={a} d="M0 0C14-14 16-40 0-58-16-40-14-14 0 0z" fill="var(--accent2)" transform={`translate(85 84) rotate(${a})`} />
      ))}
      <circle cx="85" cy="84" r="22" fill="var(--accent)" />
      <path d="M63 84c0 12 8 20 22 20s22-8 22-20" stroke="var(--accent3)" strokeWidth="3" />
      <circle cx="85" cy="84" r="9" fill="var(--accent3)" />
    </>
  ));
export const Chrysanthemum = (p: Props) =>
  base('0 0 200 200', p, (
    <>
      {[
        [40, 24, 'var(--accent)', 0],
        [30, 22, 'var(--accent2)', 7.5],
        [20, 18, 'var(--accent)', 3],
      ].map(([len, count, c, turn], ring) => (
        <g key={ring}>
          {Array.from({ length: Number(count) }, (_, i) => (
            <ellipse key={i} cx="100" cy={100 - Number(len)} rx="5" ry={r1(Number(len) * 0.62)} fill={String(c)} transform={`rotate(${r1((i * 360) / Number(count) + Number(turn))} 100 100)`} />
          ))}
        </g>
      ))}
      <circle cx="100" cy="100" r="10" fill="var(--accent3)" />
    </>
  ));
export const Hibiscus = (p: Props) =>
  base('0 0 200 200', p, (
    <>
      {[0, 72, 144, 216, 288].map((a) => (
        <path key={a} d="M0 0C-30-10-44-50-24-74c8 8 16 6 24 0 8 6 16 8 24 0C44-50 30-10 0 0z" fill="var(--accent)" stroke="#000" strokeOpacity=".08" transform={`translate(100 100) rotate(${a})`} />
      ))}
      <circle cx="100" cy="100" r="16" fill="var(--accent2)" />
      <path d="M100 100l40-46" stroke="var(--accent3)" strokeWidth="4" strokeLinecap="round" />
      {[[136, 50], [144, 58], [130, 58], [140, 46]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="4" fill="var(--accent3)" />
      ))}
    </>
  ));
export const CallaLily = (p: Props) => {
  const flower = (
    <>
      <path d="M0 0c-4 40 2 90 0 140" stroke="var(--leaf)" strokeWidth="4" strokeLinecap="round" />
      <path d="M0 4C-30-10-40-50-20-80c10 20 40 20 44 8 4 30-6 64-24 76z" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M2 2c-2-20 0-40 6-56" stroke="var(--accent3)" strokeWidth="6" strokeLinecap="round" />
    </>
  );
  return base('0 0 170 240', p, (
    <>
      <g transform="translate(70 96)">{flower}</g>
      <g transform="translate(118 132) scale(.75)">{flower}</g>
      <path d="M72 236c-20-30-36-60-30-96 18 30 26 60 30 96z" fill="var(--leaf)" />
    </>
  ));
};
export const Dahlia = (p: Props) =>
  base('0 0 200 200', p, (
    <>
      {[
        [76, 16, 'var(--accent)', 0],
        [56, 14, 'var(--accent2)', 12],
        [36, 12, 'var(--accent)', 0],
        [18, 8, 'var(--accent2)', 22],
      ].map(([len, count, c, turn], ring) =>
        Array.from({ length: Number(count) }, (_, i) => (
          <path key={`${ring}${i}`} d={`M-9 0C-10-${r1(Number(len) * 0.6)}-4-${len} 0-${len}S10-${r1(Number(len) * 0.6)} 9 0z`} fill={String(c)} stroke="#000" strokeOpacity=".08" transform={`translate(100 100) rotate(${r1((i * 360) / Number(count) + Number(turn))})`} />
        )),
      )}
      <circle cx="100" cy="100" r="8" fill="var(--accent3)" />
    </>
  ));
export const Pansy = (p: Props) =>
  base('0 0 180 180', p, (
    <>
      <circle cx="66" cy="62" r="34" fill="var(--accent2)" />
      <circle cx="114" cy="62" r="34" fill="var(--accent2)" />
      <circle cx="52" cy="98" r="30" fill="var(--accent)" />
      <circle cx="128" cy="98" r="30" fill="var(--accent)" />
      <circle cx="90" cy="118" r="38" fill="var(--accent)" />
      <path d="M90 108l-14 30M90 108v34M90 108l14 30M90 104l-26 4M90 104l26 4" stroke="#2b2b33" strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" />
      <circle cx="90" cy="104" r="8" fill="var(--accent3)" />
    </>
  ));
export const LilyOfValley = (p: Props) =>
  base('0 0 180 230', p, (
    <>
      <path d="M70 226C40 180 36 120 50 70c10 50 18 100 20 156zM74 226c30-40 50-100 40-160-16 50-30 100-40 160z" fill="var(--leaf)" />
      <path d="M72 226c0-80 10-150 70-190" stroke="var(--leaf)" strokeWidth="3" strokeLinecap="round" />
      {[[94, 108], [102, 88], [112, 70], [124, 56], [136, 46]].map(([x, y]) => (
        <g key={x}>
          <path d={`M${x} ${y}v10`} stroke="var(--leaf)" strokeWidth="2" />
          <path d={`M${x - 9} ${y + 24}c0-10 4-16 9-16s9 6 9 16l-3-3-3 3-3-3-3 3-3-3z`} fill="var(--paper)" stroke="var(--line)" strokeWidth="1.2" strokeLinejoin="round" />
        </g>
      ))}
    </>
  ));
export const HandMirror = (p: Props) =>
  base('0 0 150 230', p, (
    <>
      <rect x="66" y="140" width="18" height="84" rx="9" fill="var(--accent3)" />
      <ellipse cx="75" cy="78" rx="62" ry="72" fill="var(--accent3)" />
      <ellipse cx="75" cy="78" rx="50" ry="60" fill="var(--accent2)" />
      <path d="M44 56c6-16 18-24 30-26M46 76c4-10 10-16 18-18" stroke="#fff" strokeOpacity=".7" strokeWidth="5" strokeLinecap="round" />
      <path d={heartPath} fill="var(--accent)" transform="translate(63 150) scale(.5)" />
    </>
  ));
export const Pearls = (p: Props) =>
  base('0 0 220 170', p, (
    <>
      {Array.from({ length: 19 }, (_, i) => {
        const t = i / 18;
        const x = r1(20 + 180 * t);
        const y = r1(20 + 220 * t * (1 - t));
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="9" fill="var(--paper)" stroke="var(--line)" strokeWidth="1" />
            <circle cx={x - 3} cy={y - 3} r="2.5" fill="#fff" />
          </g>
        );
      })}
      <path d="M110 76v14" stroke="var(--accent3)" strokeWidth="2" />
      <path d={heartPath} fill="var(--accent)" transform="translate(92 90) scale(.75)" />
    </>
  ));
export const SunHat = (p: Props) =>
  base('0 0 240 150', p, (
    <>
      <ellipse cx="120" cy="104" rx="112" ry="34" fill="var(--accent2)" />
      <path d="M62 100c0-40 26-66 58-66s58 26 58 66c-30 10-86 10-116 0z" fill="var(--accent2)" stroke="#000" strokeOpacity=".08" />
      <path d="M62 86c30 10 86 10 116 0v14c-30 10-86 10-116 0z" fill="var(--accent)" />
      {[[168, 84, 'var(--accent3)'], [182, 92, 'var(--paper)'], [158, 96, 'var(--paper)']].map(([x, y, c]) => (
        <g key={String(x)}>
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx={r1(Number(x) + Math.cos((a * Math.PI) / 180) * 6)} cy={r1(Number(y) + Math.sin((a * Math.PI) / 180) * 6)} r="5" fill={String(c)} />
          ))}
          <circle cx={x} cy={y} r="3" fill="var(--accent)" />
        </g>
      ))}
    </>
  ));
export const Kite = (p: Props) =>
  base('0 0 180 240', p, (
    <>
      <path d="M90 10l56 64-56 84-56-84z" fill="var(--accent)" />
      <path d="M90 10l56 64H90zM90 74v84l-56-84z" fill="var(--accent2)" />
      <path d="M90 10v148M34 74h112" stroke="var(--paper)" strokeWidth="2.5" />
      <path d="M90 158c-20 20 20 30 0 50s10 24-6 30" stroke="var(--line)" strokeWidth="1.6" />
      {[[86, 180], [92, 204], [84, 226]].map(([x, y]) => (
        <path key={y} d={`M${x} ${y}l-10-6v12zM${x} ${y}l10-6v12z`} fill="var(--accent3)" />
      ))}
    </>
  ));
export const FlameTree = (p: Props) =>
  base('0 0 290 190', p, (
    <>
      <path d="M0 180C60 160 120 120 180 104s80-40 104-78" stroke="#6b4a3a" strokeWidth="6" strokeLinecap="round" />
      {[[40, 168, -30], [100, 138, -25], [160, 112, -20], [220, 80, -40], [70, 150, 150], [190, 98, 160], [260, 46, -50]].map(([x, y, a]) => (
        <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${a})`} fill="var(--leaf)">
          {Array.from({ length: 9 }, (_, i) => (
            <g key={i}>
              <ellipse cx={8 + i * 6} cy="-4" rx="3" ry="5" />
              <ellipse cx={8 + i * 6} cy="4" rx="3" ry="5" />
            </g>
          ))}
        </g>
      ))}
      {[[84, 130], [130, 112], [176, 92], [230, 64], [206, 102], [116, 140], [256, 36], [150, 96]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cy="-8" rx="6" ry="8" fill={a === 0 ? 'var(--accent3)' : 'var(--accent)'} transform={`rotate(${a})`} />
          ))}
          <path d="M0 0l-6-12M0 0l6-12M0 0v-14" stroke="var(--accent2)" strokeWidth="1.2" />
        </g>
      ))}
    </>
  ));
export const Peach = (p: Props) =>
  base('0 0 160 160', p, (
    <>
      <path d="M80 146c-48 0-66-48-46-80 14-24 38-26 46-10 8-16 32-14 46 10 20 32 2 80-46 80z" fill="var(--accent2)" />
      <ellipse cx="104" cy="112" rx="24" ry="20" fill="var(--accent)" fillOpacity=".3" />
      <path d="M80 58c-8 26-6 60 0 88" stroke="var(--accent)" strokeOpacity=".35" strokeWidth="3" />
      <path d="M58 132c-18-10-26-34-18-54" stroke="#fff" strokeOpacity=".4" strokeWidth="6" strokeLinecap="round" />
      <path d="M80 56c-8-18-28-26-46-20 8 18 28 24 46 20z" fill="var(--leaf)" />
      <path d="M82 54c10-20 32-26 48-18-8 18-30 24-48 18z" fill="var(--leaf)" />
      <path d="M80 56V38" stroke="var(--line)" strokeWidth="3" strokeLinecap="round" />
    </>
  ));
export const AuspiciousCloud = (p: Props) =>
  base('0 0 240 80', p, (
    <g stroke="var(--accent3)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 66h216" />
      <path d="M40 66c-14 0-22-12-16-22 6-9 20-7 20 2 0 6-8 7-10 2" />
      <path d="M44 66c-2-24 22-40 44-30 18 8 18 32 2 34-10 1-14-10-6-14" />
      <path d="M100 66c2-28 34-44 58-30 18 11 14 36-4 36-12 0-14-14-4-16" />
      <path d="M162 66c2-20 26-30 42-20 12 8 10 24-2 24-8 0-10-10-3-12" />
      <path d="M204 66c6-10 18-12 26-4" />
    </g>
  ));
export const Lanterns = (p: Props) =>
  base('0 0 400 100', p, (
    <>
      <path d="M0 10Q200 90 400 10" stroke="var(--line)" strokeWidth="1.5" />
      {Array.from({ length: 9 }, (_, i) => {
        const t = (i + 0.5) / 9;
        const x = r1(400 * t);
        const y = r1(10 + 80 * t * (1 - t));
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <circle cy="18" r="15" fill="var(--accent3)" fillOpacity=".25" />
            <rect x="-3" y="2" width="6" height="6" rx="1" fill="var(--line)" />
            <ellipse cy="17" rx="6" ry="9" fill={i % 2 ? 'var(--accent2)' : 'var(--accent3)'} />
          </g>
        );
      })}
    </>
  ));
export const Brush = (p: Props) =>
  base('0 0 200 220', p, (
    <g transform="rotate(-32 100 110)">
      <rect x="91" y="6" width="18" height="136" rx="6" fill="#8a5a35" />
      <path d="M95 14v120" stroke="#fff" strokeOpacity=".25" strokeWidth="2.5" />
      <rect x="89" y="138" width="22" height="14" rx="2" fill="var(--accent3)" />
      <path d="M89 152h22c2 26-8 42-11 58-3-16-13-32-11-58z" fill="#1d1a17" />
    </g>
  ));
export const InkStroke = (p: Props) =>
  base('0 0 240 40', p, (
    <>
      <path d="M8 26C50 12 90 30 130 20s70-12 102-4c-34 6-62 14-100 14-40 2-82-8-124-4z" fill="var(--ink)" fillOpacity=".85" />
      <circle cx="226" cy="30" r="2.5" fill="var(--ink)" fillOpacity=".7" />
    </>
  ));
export const Seal = (p: Props) =>
  base('0 0 60 60', p, (
    <>
      <rect x="4" y="4" width="52" height="52" rx="6" fill="var(--accent)" />
      <rect x="10" y="10" width="40" height="40" rx="3" stroke="#fff" strokeOpacity=".85" strokeWidth="2" />
      <path d="M18 20h24M30 20v22M20 30h20M18 42h24M22 34l-4 6M38 34l4 6" stroke="#fff" strokeOpacity=".9" strokeWidth="3" strokeLinecap="round" />
    </>
  ));
export const Fan = (p: Props) =>
  base('0 0 260 150', p, (
    <>
      {Array.from({ length: 13 }, (_, i) => {
        const a = Math.PI * (1 + i / 12);
        return <path key={i} d={`M130 140L${r1(130 + Math.cos(a) * 40)} ${r1(140 + Math.sin(a) * 40)}`} stroke="#6b4a3a" strokeWidth="3" strokeLinecap="round" />;
      })}
      <path d="M10 140A120 120 0 0 1 250 140H170A40 40 0 0 0 90 140z" fill="var(--accent)" />
      {Array.from({ length: 6 }, (_, i) => {
        const a = Math.PI * (1 + (2 * i + 1) / 12);
        const b = Math.PI * (1 + (2 * i + 2) / 12);
        const point = (t: number, r: number) => `${r1(130 + Math.cos(t) * r)} ${r1(140 + Math.sin(t) * r)}`;
        return <path key={i} d={`M${point(a, 40)}L${point(a, 120)}A120 120 0 0 1 ${point(b, 120)}L${point(b, 40)}A40 40 0 0 0 ${point(a, 40)}z`} fill="#000" fillOpacity=".08" />;
      })}
      <path d="M22 140A108 108 0 0 1 238 140" stroke="var(--accent3)" strokeWidth="3" />
      {[[70, 80], [110, 52], [160, 60], [190, 92]].map(([x, y]) => (
        <g key={x} fill="var(--accent2)">
          <circle cx={x} cy={y} r="7" />
          <circle cx={x + 9} cy={y + 5} r="5" />
          <circle cx={x - 6} cy={y + 8} r="4" />
        </g>
      ))}
      <circle cx="130" cy="140" r="6" fill="var(--accent3)" />
    </>
  ));
export const Bamboo = (p: Props) => {
  const leaf = 'M0 0C14-6 34-6 52 0 34 6 14 6 0 0z';
  return base('0 0 160 260', p, (
    <>
      {[[46, 8], [96, 30]].map(([x, top]) => (
        <g key={x}>
          {Array.from({ length: 5 }, (_, j) => (
            <rect key={j} x={x - 7} y={top + j * 46} width="14" height="44" rx="5" fill="var(--leaf)" />
          ))}
          {Array.from({ length: 5 }, (_, j) => (
            <rect key={j} x={x - 9} y={top + j * 46 + 42} width="18" height="5" rx="2.5" fill="var(--accent)" />
          ))}
        </g>
      ))}
      {[[53, 52, -24], [53, 98, -8], [39, 144, 204], [103, 76, -30], [89, 122, 196], [103, 168, -14], [39, 60, 192], [39, 190, 210]].map(([x, y, a]) => (
        <path key={`${x}${y}`} d={leaf} fill="var(--accent2)" transform={`translate(${x} ${y}) rotate(${a})`} />
      ))}
    </>
  ));
};
export const AoDai = (p: Props) =>
  base('0 0 160 260', p, (
    <>
      <path d="M80 26V16c0-8 10-8 10-2M22 58L80 30l58 28" stroke="var(--line)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M56 150L48 254h32V150zM104 150l8 104H80V150z" fill="var(--accent)" />
      <path d="M80 150v104h32l-8-104z" fill="#000" fillOpacity=".1" />
      <path d="M54 46l26-6 26 6 12 16 16 60-26-4 2 32H54l2-32-26 4 16-60z" fill="var(--accent)" />
      <rect x="70" y="32" width="20" height="12" rx="3" fill="var(--accent)" />
      {[[66, 78], [94, 70], [80, 100], [62, 124], [98, 118], [70, 190], [96, 220]].map(([x, y]) => (
        <g key={`${x}${y}`} fill="var(--accent2)">
          <circle cx={x} cy={y - 4} r="3.5" />
          <circle cx={x + 4} cy={y + 2} r="3.5" />
          <circle cx={x - 4} cy={y + 2} r="3.5" />
          <circle cx={x} cy={y} r="2" fill="var(--accent3)" />
        </g>
      ))}
    </>
  ));
export const HoiAnLanterns = (p: Props) =>
  base('0 0 260 200', p, (
    <>
      <path d="M0 8Q130 40 260 8" stroke="var(--line)" strokeWidth="1.5" />
      {(
        [
          [56, 60, 'var(--accent)'],
          [130, 84, 'var(--accent3)'],
          [204, 60, 'var(--accent2)'],
        ] as const
      ).map(([x, y, c]) => (
        <g key={x}>
          <path d={`M${x} 20V${y - 34}`} stroke="var(--line)" strokeWidth="1.5" />
          <circle cx={x} cy={y} r="44" fill={c} fillOpacity=".18" />
          <ellipse cx={x} cy={y} rx="27" ry="30" fill={c} />
          <ellipse cx={x} cy={y} rx="13" ry="30" stroke="#000" strokeOpacity=".15" strokeWidth="2" />
          <path d={`M${x} ${y - 30}v60`} stroke="#000" strokeOpacity=".15" strokeWidth="2" />
          <rect x={x - 12} y={y - 36} width="24" height="8" rx="2" fill="#6b4a3a" />
          <rect x={x - 12} y={y + 28} width="24" height="8" rx="2" fill="#6b4a3a" />
          <path d={`M${x - 6} ${y + 36}v22M${x} ${y + 36}v26M${x + 6} ${y + 36}v22`} stroke={c} strokeWidth="2" />
        </g>
      ))}
    </>
  ));
export const Bicycle = (p: Props) =>
  base('0 0 260 190', p, (
    <>
      {[60, 200].map((x) => (
        <g key={x}>
          <circle cx={x} cy="140" r="40" stroke="#3a3a42" strokeWidth="5" />
          {[0, 30, 60, 90, 120, 150].map((a) => (
            <path key={a} d={`M${r1(x - Math.cos((a * Math.PI) / 180) * 38)} ${r1(140 - Math.sin((a * Math.PI) / 180) * 38)}L${r1(x + Math.cos((a * Math.PI) / 180) * 38)} ${r1(140 + Math.sin((a * Math.PI) / 180) * 38)}`} stroke="#3a3a42" strokeOpacity=".4" strokeWidth="1" />
          ))}
        </g>
      ))}
      <path d="M60 140h55L100 82M115 140l64-52M100 82h76M60 140l40-58M182 92l18 48M176 76l-4-18h16" stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="86" y="72" width="28" height="8" rx="4" fill="#3a3a42" />
      <path d="M180 66h54l-7 32h-40z" fill="#c99a5a" />
      <path d="M186 76h42M188 86h38" stroke="#8a6436" strokeWidth="2" />
      {(
        [
          [192, 56, 'var(--accent2)'],
          [208, 48, 'var(--accent)'],
          [224, 58, 'var(--accent3)'],
          [200, 62, 'var(--accent)'],
          [218, 64, 'var(--accent2)'],
        ] as const
      ).map(([x, y, c]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="9" fill={c} />
      ))}
      <path d="M184 60c-6-8-4-16 4-18M232 62c8-6 8-14 2-18" stroke="var(--leaf)" strokeWidth="4" strokeLinecap="round" />
    </>
  ));
export const Phin = (p: Props) =>
  base('0 0 160 210', p, (
    <>
      <path d="M62 52c-8-10 6-16-2-28M92 50c-8-10 6-16-2-28" stroke="var(--line)" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" />
      <path d="M40 112h80l-7 90H47z" fill="#fff" fillOpacity=".55" stroke="var(--line)" strokeWidth="1.6" />
      <path d="M44 150h72l-4 50H48z" fill="#5b3222" />
      <path d="M48 182h64l-2 18H50z" fill="#f3e2c0" />
      <rect x="32" y="106" width="96" height="7" rx="3" fill="#a8acb8" />
      <path d="M48 76h64l-4 32H52z" fill="#c4c7d0" />
      <rect x="52" y="60" width="56" height="18" rx="4" fill="#d6d8e0" />
      <rect x="72" y="52" width="16" height="10" rx="3" fill="#a8acb8" />
      <path d="M80 114c-3 6-3 10 0 12 3-2 3-6 0-12z" fill="#5b3222" />
      <path d="M56 82v20" stroke="#fff" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round" />
    </>
  ));
export const Boat = (p: Props) =>
  base('0 0 270 150', p, (
    <>
      <path d="M6 136c30-6 60 6 90 0s60-6 90 0 60 6 80 0" stroke="var(--accent2)" strokeWidth="3" strokeLinecap="round" />
      <path d="M20 96c40 22 190 22 230 0l-16 30c-40 12-158 12-198 0z" fill="#8a5a35" />
      <path d="M26 100c40 16 178 16 218 0" stroke="#000" strokeOpacity=".15" strokeWidth="2" />
      <path d="M84 98c0-34 20-50 52-50s52 16 52 50" fill="var(--accent3)" stroke="#8a5a35" strokeWidth="3" />
      <path d="M96 98c0-24 16-38 40-38s40 14 40 38" stroke="#8a5a35" strokeOpacity=".4" strokeWidth="2" />
      <path d="M58 96V30M58 30l-30 50h30" stroke="#6b4a3a" strokeWidth="2.5" />
      <path d="M58 34l-26 44h26z" fill="var(--accent)" fillOpacity=".85" />
      <Lotus x="196" y="70" width="44" height="30" />
    </>
  ));
export const Teacup = (p: Props) =>
  base('0 0 220 180', p, (
    <>
      <path d="M86 50c-8-10 6-16-2-28M110 48c-8-10 6-16-2-28" stroke="var(--line)" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="110" cy="156" rx="94" ry="16" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.6" />
      <path d="M160 86c28 0 28 36-6 38" stroke="var(--line)" strokeWidth="6" />
      <path d="M40 70h120c0 50-24 78-60 78s-60-28-60-78z" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.6" />
      <ellipse cx="100" cy="70" rx="60" ry="10" fill="#c99a6a" stroke="var(--accent3)" strokeWidth="2.5" />
      {[[66, 98], [100, 106], [134, 98], [82, 124], [118, 124]].map(([x, y], i) => (
        <g key={x} fill={i % 2 ? 'var(--accent2)' : 'var(--accent)'}>
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx={r1(x + Math.cos((a * Math.PI) / 180) * 5)} cy={r1(y + Math.sin((a * Math.PI) / 180) * 5)} r="4" />
          ))}
          <circle cx={x} cy={y} r="2.5" fill="var(--accent3)" />
        </g>
      ))}
    </>
  ));