import { type Props, base, heartPath, r1, starPath } from './base';
import { Bow } from './common';
const petal = 'M0 0C14-20 14-50 0-80-14-50-14-20 0 0z';
export const Snowflake = (p: Props) =>
  base('0 0 48 48', p, (
    <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <path d="M24 4v40M6.7 14l34.6 20M6.7 34l34.6-20" />
      <path d="M24 10l-5-5M24 10l5-5M24 38l-5 5M24 38l5 5M11.5 16.8l-6.8 1.8M11.5 16.8l-1.8-6.8M36.5 31.2l6.8-1.8M36.5 31.2l1.8 6.8M11.5 31.2l-1.8 6.8M11.5 31.2l-6.8-1.8M36.5 16.8l1.8-6.8M36.5 16.8l6.8 1.8" />
    </g>
  ));
export const PineBranch = (p: Props) =>
  base('0 0 220 120', p, (
    <>
      <path d="M6 20c60 20 130 30 208 22" stroke="var(--line)" strokeWidth="3" strokeLinecap="round" />
      {Array.from({ length: 13 }, (_, i) => {
        const x = 18 + i * 15;
        const y = 24 + Math.sin(i / 2) * 4 + i * 0.9;
        return <path key={i} d={`M${x} ${y}l-10 18M${x} ${y}l6 20M${x + 4} ${y - 1}l-12-14M${x + 4} ${y - 1}l10-14`} stroke="var(--accent2)" strokeWidth="3" strokeLinecap="round" />;
      })}
      <circle cx="62" cy="62" r="11" fill="var(--accent)" />
      <circle cx="120" cy="74" r="13" fill="var(--accent3)" />
      <circle cx="172" cy="60" r="10" fill="var(--accent)" />
      <path d="M62 51v-8M120 61v-10M172 50v-8" stroke="var(--line)" strokeWidth="2" />
      <path d="M57 58a6 6 0 0 1 6-4M114 69a7 7 0 0 1 7-5M168 56a5 5 0 0 1 5-4" stroke="#fff" strokeOpacity=".8" strokeWidth="2.4" strokeLinecap="round" />
    </>
  ));
export const Ornaments = (p: Props) =>
  base('0 0 240 130', p, (
    <>
      {(
        [
          [56, 74, 34, 'var(--accent)'],
          [128, 44, 26, 'var(--accent2)'],
          [192, 94, 24, 'var(--accent)'],
        ] as const
      ).map(([x, y, r, c]) => (
        <g key={x}>
          <path d={`M${x} 0V${y - r - 8}`} stroke="var(--line)" strokeWidth="1.4" />
          <rect x={x - 7} y={y - r - 9} width="14" height="11" rx="2" fill="var(--accent3)" />
          <circle cx={x} cy={y} r={r} fill={c} />
          <path d={`M${x - r + 3} ${y}q${r / 2} -9 ${r - 3} 0t${r - 3} 0`} stroke="var(--accent3)" strokeWidth="3" />
          <path d={`M${x - r + 8} ${y + 12}h${2 * r - 16}`} stroke="var(--accent3)" strokeOpacity=".6" strokeWidth="2" strokeDasharray="2 5" strokeLinecap="round" />
          <path d={`M${r1(x - r * 0.6)} ${r1(y - r * 0.25)}a${r1(r * 0.6)} ${r1(r * 0.6)} 0 0 1 ${r1(r * 0.4)} ${r1(-r * 0.4)}`} stroke="#fff" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
    </>
  ));
export const CandyCane = (p: Props) => {
  const cane = 'M84 210V74a26 26 0 0 0-52 0v10';
  const stick = (
    <>
      <path d={cane} stroke="var(--line)" strokeOpacity=".35" strokeWidth="23" strokeLinecap="round" />
      <path d={cane} stroke="#fff" strokeWidth="20" strokeLinecap="round" />
      <path d={cane} stroke="var(--accent)" strokeWidth="20" strokeDasharray="12 12" />
    </>
  );
  return base('0 0 150 230', p, (
    <>
      <g transform="translate(150 40) scale(-.7 .7)">{stick}</g>
      {stick}
    </>
  ));
};
export const Snowman = (p: Props) =>
  base('0 0 180 230', p, (
    <>
      <path d="M58 102L20 76M28 82l-10-12M122 102l38-26M152 82l10-12" stroke="#7a5236" strokeWidth="4" strokeLinecap="round" />
      <circle cx="90" cy="176" r="50" fill="#fff" stroke="var(--rule)" strokeWidth="2" />
      <circle cx="90" cy="106" r="38" fill="#fff" stroke="var(--rule)" strokeWidth="2" />
      <circle cx="90" cy="52" r="28" fill="#fff" stroke="var(--rule)" strokeWidth="2" />
      <path d="M64 76c16 10 36 10 52 0v10c-16 10-36 10-52 0z" fill="var(--accent)" />
      <path d="M98 84l4 34 12-2-4-32z" fill="var(--accent)" />
      <rect x="66" y="6" width="48" height="26" rx="3" fill="#2b2b33" />
      <rect x="66" y="22" width="48" height="6" fill="var(--accent)" />
      <rect x="56" y="30" width="68" height="7" rx="3.5" fill="#2b2b33" />
      <circle cx="80" cy="48" r="3.5" fill="#2b2b33" />
      <circle cx="100" cy="48" r="3.5" fill="#2b2b33" />
      <path d="M90 55l22 5-22 5z" fill="#f08a3c" />
      {[104, 122, 160, 180].map((y) => (
        <circle key={y} cx="90" cy={y} r="4" fill="#2b2b33" />
      ))}
    </>
  ));
export const Wreath = (p: Props) =>
  base('0 0 200 200', p, (
    <>
      {Array.from({ length: 30 }, (_, i) => {
        const a = (i / 30) * Math.PI * 2;
        const r = i % 2 ? 62 : 76;
        const x = r1(100 + Math.cos(a) * r);
        const y = r1(96 + Math.sin(a) * r);
        return <ellipse key={i} cx={x} cy={y} rx="18" ry="8" fill={i % 3 ? 'var(--leaf)' : 'var(--accent2)'} transform={`rotate(${r1((i / 30) * 360 + 60)} ${x} ${y})`} />;
      })}
      {[0.4, 1.5, 2.6, 3.7, 5.2].map((a) => {
        const x = r1(100 + Math.cos(a) * 70);
        const y = r1(96 + Math.sin(a) * 70);
        return (
          <g key={a} fill="var(--accent)">
            <circle cx={x} cy={y} r="6" />
            <circle cx={x + 9} cy={y + 4} r="6" />
            <circle cx={x + 3} cy={y + 10} r="6" />
          </g>
        );
      })}
      <Bow x="58" y="146" width="84" height="52" />
    </>
  ));
export const Bells = (p: Props) => {
  const bell = (
    <>
      <path d="M0-50c-22 0-30 20-30 44 0 20-8 28-16 34h92c-8-6-16-14-16-34 0-24-8-44-30-44z" fill="var(--accent3)" />
      <path d="M-12-38c-8 6-12 18-12 32" stroke="#fff" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />
      <rect x="-48" y="26" width="96" height="9" rx="4.5" fill="var(--accent2)" />
      <circle cy="42" r="8" fill="var(--accent2)" />
    </>
  );
  return base('0 0 200 160', p, (
    <>
      <g transform="translate(70 104) rotate(-14)">{bell}</g>
      <g transform="translate(130 104) rotate(14)">{bell}</g>
      <Bow x="60" y="16" width="80" height="50" />
    </>
  ));
};
export const Stocking = (p: Props) =>
  base('0 0 150 200', p, (
    <>
      <path d="M104 22c10-14 30-4 20 10" stroke="var(--line)" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M42 44h56v80c0 36-24 62-56 62-22 0-34-14-30-30 4-14 18-20 30-26z" fill="var(--accent)" />
      <path d="M42 72h56M42 98h56" stroke="#fff" strokeOpacity=".75" strokeWidth="7" />
      <path d="M12 156c-4 16 8 30 30 30-10-8-14-20-10-34-8-2-16 0-20 4z" fill="#fff" />
      <path d="M98 128c0 20-8 36-22 46 0-18 8-36 22-46z" fill="#fff" fillOpacity=".9" />
      <rect x="34" y="16" width="72" height="30" rx="8" fill="#fff" stroke="var(--rule)" strokeWidth="2" />
      <path d={starPath} fill="var(--accent3)" transform="translate(58 112) scale(.5)" />
    </>
  ));
export const Gingerbread = (p: Props) =>
  base('0 0 160 190', p, (
    <>
      <path d="M56 70H104L138 88C148 94 142 110 132 106L108 96L112 146L128 168C134 178 122 186 114 178L80 144L46 178C38 186 26 178 32 168L48 146L52 96L28 106C18 110 12 94 22 88z" fill="var(--accent2)" />
      <circle cx="80" cy="42" r="30" fill="var(--accent2)" />
      <path d="M24 92l4 6 4-6 4 6M124 92l4 6 4-6 4 6M34 164l4 6 4-6 4 6M114 164l4 6 4-6 4 6" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="70" cy="38" r="3.5" fill="#3a2218" />
      <circle cx="90" cy="38" r="3.5" fill="#3a2218" />
      <path d="M68 50q12 10 24 0" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <circle cx="80" cy="92" r="5" fill="var(--accent)" />
      <circle cx="80" cy="112" r="5" fill="var(--accent)" />
      <path d="M68 74l12 6 12-6v12l-12-6-12 6z" fill="var(--accent3)" />
    </>
  ));
export const Holly = (p: Props) => {
  const leaf = 'M0 0Q8-14 16-10Q20-20 30-16Q36-26 44-18Q52-24 56-12Q64-12 70 0Q64 12 56 12Q52 24 44 18Q36 26 30 16Q20 20 16 10Q8 14 0 0z';
  return base('0 0 180 120', p, (
    <>
      {[-155, -25].map((a, i) => (
        <g key={a} transform={`translate(${84 + i * 12} 70) rotate(${a})`}>
          <path d={leaf} fill="var(--leaf)" />
          <path d="M4 0H64" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" />
        </g>
      ))}
      <g fill="var(--accent)">
        <circle cx="82" cy="76" r="10" />
        <circle cx="100" cy="78" r="10" />
        <circle cx="91" cy="62" r="10" />
      </g>
      <path d="M78 72a4 4 0 0 1 4-3M96 74a4 4 0 0 1 4-3M87 58a4 4 0 0 1 4-3" stroke="#fff" strokeOpacity=".7" strokeWidth="2" strokeLinecap="round" />
    </>
  ));
};
export const XmasTree = (p: Props) =>
  base('0 0 160 220', p, (
    <>
      <path d="M80 22L34 84h24L22 136h28L12 192h136l-38-56h28l-36-52h24z" stroke="var(--accent)" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M72 192h16v20H72z" stroke="var(--accent)" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M50 96c20 10 40 8 58-4M40 150c28 12 56 12 82-4" stroke="var(--accent3)" strokeWidth="1.6" strokeDasharray="2 6" strokeLinecap="round" />
      {[[66, 70], [94, 100], [60, 124], [100, 156], [72, 176], [48, 168], [114, 178], [86, 132]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="3.5" fill="var(--accent3)" />
      ))}
      <path d={starPath} fill="var(--accent3)" transform="translate(68 2) scale(.5)" />
    </>
  ));
export const Mug = (p: Props) =>
  base('0 0 180 180', p, (
    <>
      <path d="M60 52c-10-14 10-20 0-36M84 50c-10-14 10-20 0-36M108 52c-10-14 10-20 0-36" stroke="var(--line)" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round" />
      <path d="M130 92c30 0 30 46 0 46" stroke="var(--accent)" strokeWidth="12" />
      <rect x="30" y="66" width="100" height="98" rx="16" fill="var(--accent)" />
      <ellipse cx="80" cy="70" rx="46" ry="8" fill="#6b3d26" />
      <rect x="58" y="60" width="14" height="12" rx="3" fill="#fff" transform="rotate(-12 65 66)" />
      <rect x="84" y="62" width="14" height="12" rx="3" fill="#fff" transform="rotate(14 91 68)" />
      <rect x="30" y="104" width="100" height="16" fill="var(--accent2)" />
      <path d={heartPath} fill="#fff" fillOpacity=".85" transform="translate(68 128) scale(.5)" />
    </>
  ));
export const Mitten = (p: Props) =>
  base('0 0 150 190', p, (
    <>
      <ellipse cx="38" cy="92" rx="15" ry="26" fill="var(--accent)" transform="rotate(-28 38 92)" />
      <path d="M46 132V50c0-24 16-38 34-38 22 0 36 16 36 38v82z" fill="var(--accent)" />
      <path d="M54 62l8 8 8-8 8 8 8-8 8 8 8-8 8 8M54 104l8 8 8-8 8 8 8-8 8 8 8-8 8 8" stroke="var(--accent3)" strokeWidth="3" strokeLinejoin="round" />
      {[62, 78, 94, 108].map((x) => (
        <circle key={x} cx={x} cy="86" r="3" fill="#fff" />
      ))}
      <rect x="40" y="126" width="82" height="34" rx="10" fill="#fff" stroke="var(--rule)" strokeWidth="2" />
      <path d="M52 130v26M62 130v26M72 130v26M82 130v26M92 130v26M102 130v26M112 130v26" stroke="var(--rule)" strokeWidth="2" />
    </>
  ));
export const Reindeer = (p: Props) => {
  const antler = 'M76 70C66 44 52 30 40 12M62 42L34 40M52 28l6-20';
  return base('0 0 200 210', p, (
    <>
      <g stroke="#7a5236" strokeWidth="7" strokeLinecap="round">
        <path d={antler} />
        <path d={antler} transform="translate(200 0) scale(-1 1)" />
      </g>
      <ellipse cx="54" cy="100" rx="22" ry="11" fill="var(--accent2)" transform="rotate(-24 54 100)" />
      <ellipse cx="146" cy="100" rx="22" ry="11" fill="var(--accent2)" transform="rotate(24 146 100)" />
      <ellipse cx="100" cy="124" rx="46" ry="58" fill="var(--accent2)" />
      <ellipse cx="100" cy="160" rx="30" ry="24" fill="var(--paper2)" />
      <circle cx="82" cy="112" r="6" fill="#2b2118" />
      <circle cx="118" cy="112" r="6" fill="#2b2118" />
      <circle cx="84" cy="110" r="2" fill="#fff" />
      <circle cx="120" cy="110" r="2" fill="#fff" />
      <circle cx="100" cy="148" r="13" fill="var(--accent)" />
      <circle cx="96" cy="144" r="4" fill="#fff" fillOpacity=".6" />
      <path d="M90 170q10 8 20 0" stroke="#2b2118" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ));
};
export const SantaHat = (p: Props) =>
  base('0 0 200 170', p, (
    <>
      <path d="M30 128C40 70 80 30 128 30c30 0 46 20 50 52l-12 6c-8-16-20-22-32-18-22 8-14 40 14 58z" fill="var(--accent)" />
      <path d="M70 60c14-14 34-20 52-18" stroke="#fff" strokeOpacity=".3" strokeWidth="6" strokeLinecap="round" />
      <rect x="18" y="118" width="156" height="36" rx="18" fill="#fff" stroke="var(--rule)" strokeWidth="2" />
      <circle cx="174" cy="92" r="18" fill="#fff" stroke="var(--rule)" strokeWidth="2" />
    </>
  ));
export const GiftStack = (p: Props) =>
  base('0 0 200 200', p, (
    <>
      {(
        [
          [30, 124, 140, 70, 'var(--accent)', 'var(--accent3)'],
          [50, 74, 100, 52, 'var(--accent2)', 'var(--accent)'],
          [72, 36, 56, 40, 'var(--accent3)', 'var(--accent2)'],
        ] as const
      ).map(([x, y, w, h, c, r]) => (
        <g key={y}>
          <rect x={x} y={y} width={w} height={h} rx="5" fill={c} />
          <rect x={x + w / 2 - 7} y={y} width="14" height={h} fill={r} />
          <rect x={x} y={y + 10} width={w} height="8" fill={r} fillOpacity=".55" />
        </g>
      ))}
      <Bow x="70" y="4" width="60" height="38" />
    </>
  ));
export const Village = (p: Props) =>
  base('0 0 400 170', p, (
    <>
      {(
        [
          [40, 70, 60, 'var(--accent)'],
          [120, 90, 76, 'var(--accent2)'],
          [222, 64, 54, 'var(--accent)'],
          [300, 84, 70, 'var(--accent2)'],
        ] as const
      ).map(([x, w, h, c]) => {
        const top = 150 - h;
        return (
          <g key={x}>
            <rect x={x} y={top} width={w} height={h} fill={c} />
            <path d={`M${x - 8} ${top + 2}L${x + w / 2} ${r1(top - h * 0.6)}L${x + w + 8} ${top + 2}z`} fill="var(--line)" />
            <path d={`M${x - 8} ${top + 2}L${x + w / 2} ${r1(top - h * 0.6)}L${x + w + 8} ${top + 2}`} stroke="#fff" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
            <rect x={x + 10} y={top + 14} width="16" height="16" rx="2" fill="var(--accent3)" />
            <rect x={x + w - 26} y={top + 14} width="16" height="16" rx="2" fill="var(--accent3)" />
            <rect x={x + w / 2 - 9} y="126" width="18" height="24" rx="2" fill="var(--line)" />
          </g>
        );
      })}
      {[[110, 150], [204, 150], [384, 150]].map(([x, y]) => (
        <path key={x} d={`M${x} ${y - 50}l-14 22h7l-12 18h38l-12-18h7z`} fill="var(--leaf)" />
      ))}
      <path d="M0 148c80-12 160-6 240 0s120 2 160-6v28H0z" fill="#fff" />
    </>
  ));
export const Poinsettia = (p: Props) =>
  base('0 0 200 200', p, (
    <>
      {[30, 90, 150, 210, 270, 330].map((a) => (
        <path key={a} d={petal} fill="var(--leaf)" transform={`translate(100 100) rotate(${a}) scale(1.1)`} />
      ))}
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <path key={a} d={petal} fill="var(--accent)" transform={`translate(100 100) rotate(${a})`} />
      ))}
      {[30, 90, 150, 210, 270, 330].map((a) => (
        <path key={a} d={petal} fill="var(--accent2)" transform={`translate(100 100) rotate(${a}) scale(.6)`} />
      ))}
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cx={r1(100 + Math.cos((a * Math.PI) / 180) * 7)} cy={r1(100 + Math.sin((a * Math.PI) / 180) * 7)} r="4.5" fill="var(--accent3)" />
      ))}
    </>
  ));
export const SnowGlobe = (p: Props) =>
  base('0 0 180 220', p, (
    <>
      <circle cx="90" cy="88" r="74" fill="var(--accent2)" fillOpacity=".35" stroke="var(--line)" strokeWidth="2" />
      <path d="M30 128c30-14 90-14 120 0-14 18-36 26-60 26s-46-8-60-26z" fill="#fff" />
      <path d="M90 52l-24 34h12l-18 26h60l-18-26h12z" fill="var(--leaf)" />
      <rect x="86" y="112" width="8" height="12" fill="#7a5236" />
      {[[50, 60], [126, 50], [70, 34], [116, 90], [46, 96], [140, 76], [100, 26]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="3" fill="#fff" />
      ))}
      <path d="M40 60a56 56 0 0 1 30-34" stroke="#fff" strokeOpacity=".7" strokeWidth="5" strokeLinecap="round" />
      <path d="M34 162h112l-12 44H46z" fill="var(--accent)" />
      <rect x="28" y="156" width="124" height="12" rx="5" fill="var(--accent3)" />
    </>
  ));
export const Wings = (p: Props) => {
  const wing = 'M116 80C90 40 52 20 10 28c20 20 32 30 52 38-22 4-36 14-46 30 24 0 44-4 60-10-12 12-20 24-24 40 28-10 50-26 64-46z';
  return base('0 0 240 150', p, (
    <>
      <ellipse cx="120" cy="22" rx="32" ry="9" stroke="var(--accent3)" strokeWidth="5" />
      <path d={wing} fill="var(--paper)" stroke="var(--line)" strokeWidth="1.6" strokeLinejoin="round" />
      <path d={wing} fill="var(--paper)" stroke="var(--line)" strokeWidth="1.6" strokeLinejoin="round" transform="translate(240 0) scale(-1 1)" />
      <path d="M44 48c20 6 40 16 60 28M48 92c18-4 36-8 56-14M196 48c-20 6-40 16-60 28M192 92c-18-4-36-8-56-14" stroke="var(--line)" strokeOpacity=".5" strokeWidth="1.2" />
    </>
  ));
};
export const Penguin = (p: Props) =>
  base('0 0 160 200', p, (
    <>
      <ellipse cx="34" cy="118" rx="12" ry="34" fill="#2b2f3a" transform="rotate(18 34 118)" />
      <ellipse cx="126" cy="118" rx="12" ry="34" fill="#2b2f3a" transform="rotate(-18 126 118)" />
      <ellipse cx="80" cy="112" rx="52" ry="74" fill="#2b2f3a" />
      <ellipse cx="80" cy="128" rx="36" ry="56" fill="#fff" />
      <path d="M48 66c10-14 54-14 64 0" fill="#fff" />
      <circle cx="66" cy="62" r="5" fill="#2b2f3a" />
      <circle cx="94" cy="62" r="5" fill="#2b2f3a" />
      <circle cx="67" cy="60" r="1.8" fill="#fff" />
      <circle cx="95" cy="60" r="1.8" fill="#fff" />
      <path d="M72 74h16l-8 10z" fill="var(--accent3)" />
      <path d="M40 90c26 12 54 12 80 0v12c-26 12-54 12-80 0z" fill="var(--accent)" />
      <path d="M100 98l6 34 12-4-6-32z" fill="var(--accent)" />
      <ellipse cx="62" cy="186" rx="16" ry="7" fill="var(--accent3)" />
      <ellipse cx="98" cy="186" rx="16" ry="7" fill="var(--accent3)" />
      <circle cx="56" cy="78" r="5" fill="#f4a7a7" fillOpacity=".7" />
      <circle cx="104" cy="78" r="5" fill="#f4a7a7" fillOpacity=".7" />
    </>
  ));
export const Fireplace = (p: Props) =>
  base('0 0 220 200', p, (
    <>
      <rect x="20" y="40" width="180" height="156" fill="var(--accent2)" />
      {Array.from({ length: 6 }, (_, row) => (
        <path key={row} d={`M20 ${62 + row * 22}H200`} stroke="#000" strokeOpacity=".12" strokeWidth="2" />
      ))}
      <rect x="10" y="26" width="200" height="18" rx="3" fill="var(--accent)" />
      <path d="M56 196v-70a54 54 0 0 1 108 0v70z" fill="#2b1a14" />
      <path d="M78 186c-4-30 14-38 10-60 18 14 26 30 22 44 6-6 8-16 6-24 14 14 16 34 8 40z" fill="#f4a53a" />
      <path d="M94 186c-2-16 8-22 8-34 10 10 12 22 8 34z" fill="#ffe08a" />
      <path d="M70 188l80-10M70 178l80 10" stroke="#7a5236" strokeWidth="8" strokeLinecap="round" />
      <path d="M20 26c30 16 60-8 90 6s60-10 90 4" stroke="var(--leaf)" strokeWidth="8" strokeLinecap="round" />
      {[40, 80, 120, 160, 196].map((x) => (
        <circle key={x} cx={x} cy={x % 80 ? 34 : 30} r="5" fill="var(--accent3)" />
      ))}
    </>
  ));
export const Cookies = (p: Props) => {
  const star = Array.from({ length: 10 }, (_, i) => {
    const a = ((i * 36 - 90) * Math.PI) / 180;
    const r = i % 2 ? 18 : 40;
    return `${r1(Math.cos(a) * r)} ${r1(Math.sin(a) * r)}`;
  }).join('L');
  return base('0 0 220 170', p, (
    <>
      <g transform="translate(62 70) rotate(-10)">
        <path d={`M${star}z`} fill="#d9a066" stroke="#d9a066" strokeWidth="8" strokeLinejoin="round" />
        <path d={`M${star}z`} stroke="#fff" strokeWidth="2.5" strokeDasharray="5 4" strokeLinejoin="round" transform="scale(.82)" />
        <circle r="6" fill="var(--accent)" />
      </g>
      <g transform="translate(150 60)">
        <path d="M0-44l-30 40h14l-22 30h76l-22-30h14z" fill="#d9a066" stroke="#d9a066" strokeWidth="6" strokeLinejoin="round" />
        <path d="M-18 0q18 8 36 0M-26 20q26 10 52 0" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        {[[-8, -16], [10, 8], [-14, 26]].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="3.5" fill="var(--accent)" />
        ))}
      </g>
      <g transform="translate(118 128)">
        <circle r="32" fill="#d9a066" />
        <circle r="24" fill="#fff" />
        <path d={heartPath} fill="var(--accent)" transform="translate(-12 -11) scale(.5)" />
      </g>
    </>
  ));
};
export const PolarBear = (p: Props) =>
  base('0 0 180 170', p, (
    <>
      <circle cx="42" cy="44" r="20" fill="#fff" stroke="var(--rule)" strokeWidth="2" />
      <circle cx="138" cy="44" r="20" fill="#fff" stroke="var(--rule)" strokeWidth="2" />
      <circle cx="42" cy="44" r="9" fill="var(--accent2)" />
      <circle cx="138" cy="44" r="9" fill="var(--accent2)" />
      <ellipse cx="90" cy="88" rx="62" ry="56" fill="#fff" stroke="var(--rule)" strokeWidth="2" />
      <ellipse cx="90" cy="108" rx="26" ry="20" fill="#f4f1ea" />
      <ellipse cx="90" cy="98" rx="10" ry="7" fill="#2b2b33" />
      <circle cx="68" cy="80" r="5" fill="#2b2b33" />
      <circle cx="112" cy="80" r="5" fill="#2b2b33" />
      <path d="M90 105v6M82 114q8 6 16 0" stroke="#2b2b33" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M36 134c30 14 78 14 108 0v14c-30 14-78 14-108 0z" fill="var(--accent)" />
      <path d="M120 142l6 26 12-3-6-24z" fill="var(--accent)" />
      <circle cx="60" cy="100" r="7" fill="#f4a7a7" fillOpacity=".5" />
      <circle cx="120" cy="100" r="7" fill="#f4a7a7" fillOpacity=".5" />
    </>
  ));
export const Mistletoe = (p: Props) =>
  base('0 0 170 190', p, (
    <>
      <path d="M85 0v60" stroke="var(--accent)" strokeWidth="3" />
      <path d="M85 60c-10 40-30 70-52 90M85 60c4 44 4 80-2 110M85 60c14 36 36 64 58 80" stroke="var(--leaf)" strokeWidth="3" strokeLinecap="round" />
      {[[60, 110, -50], [52, 126, 30], [84, 130, -100], [86, 150, -70], [112, 112, -130], [126, 126, 150], [70, 92, 20], [100, 90, -160]].map(([x, y, a]) => (
        <ellipse key={`${x}${y}`} cx={x} cy={y} rx="18" ry="7" fill="var(--leaf)" transform={`rotate(${a} ${x} ${y})`} />
      ))}
      {[[78, 112], [86, 106], [94, 114], [70, 140], [104, 132], [84, 168]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="5" fill="#fff" stroke="var(--rule)" />
      ))}
      <Bow x="55" y="40" width="60" height="38" />
    </>
  ));
export const LanternCandle = (p: Props) =>
  base('0 0 140 220', p, (
    <>
      <circle cx="70" cy="120" r="60" fill="var(--accent3)" fillOpacity=".16" />
      <circle cx="70" cy="14" r="9" stroke="var(--accent)" strokeWidth="4" />
      <path d="M40 46l30-22 30 22z" fill="var(--accent)" />
      <path d="M36 44c10-8 58-8 68 0" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <rect x="40" y="46" width="60" height="120" rx="4" fill="#fff" fillOpacity=".22" stroke="var(--accent)" strokeWidth="5" />
      <path d="M70 46v120M40 106h60" stroke="var(--accent)" strokeOpacity=".4" strokeWidth="2" />
      <rect x="58" y="118" width="24" height="44" rx="3" fill="var(--paper)" />
      <path d="M70 114c-7-8-5-16 0-24 5 8 7 16 0 24z" fill="#f4a53a" />
      <path d="M70 112c-3-4-2-8 0-12 2 4 3 8 0 12z" fill="#ffe08a" />
      <rect x="34" y="164" width="72" height="10" rx="3" fill="var(--accent)" />
      <path d="M30 172c14-8 66-8 80 0" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    </>
  ));