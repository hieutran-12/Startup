import { type Props, base, heartPath, r1, starPath, trio } from './base';
export const HeartBalloons = (p: Props) =>
  base('0 0 180 240', p, (
    <>
      {(
        [
          [18, 34, 1.75, 'var(--accent)'],
          [74, 10, 1.6, 'var(--accent2)'],
          [118, 62, 1.3, 'var(--accent)'],
        ] as const
      ).map(([x, y, s, c]) => (
        <g key={x}>
          <path d={`M${r1(x + 24 * s)} ${r1(y + 44 * s)}C${r1(x + 24 * s - 12)} ${r1(y + 44 * s + 50)} ${r1(x + 24 * s + 14)} ${r1(y + 44 * s + 80)} 92 238`} stroke="var(--line)" strokeWidth="1.3" />
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <path d={heartPath} fill={c} />
            <path d="M9 13c1-5 5-8 9-8" stroke="#fff" strokeOpacity=".6" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M21 41l3 4 3-4z" fill={c} />
          </g>
        </g>
      ))}
    </>
  ));
export const CupidArrow = (p: Props) =>
  base('0 0 260 150', p, (
    <>
      <path d="M20 124L100 89" stroke="var(--accent3)" strokeWidth="4" strokeLinecap="round" />
      <g transform="translate(20 124) rotate(-23.5)" fill="var(--accent2)">
        <path d="M0 0l-10-10h14l10 10zM0 0l-10 10h14l10-10z" />
      </g>
      <path d={heartPath} fill="var(--accent)" transform="translate(86 20) scale(1.8)" />
      <path d="M104 40c2-6 8-10 14-10" stroke="#fff" strokeOpacity=".6" strokeWidth="4" strokeLinecap="round" />
      <path d="M150 67L232 31" stroke="var(--accent3)" strokeWidth="4" strokeLinecap="round" />
      <path d="M8 0L-12-9-8 0-12 9z" fill="var(--accent3)" transform="translate(236 30) rotate(-23.5)" />
    </>
  ));
export const Padlock = (p: Props) =>
  base('0 0 160 200', p, (
    <>
      <path d="M50 100V62a30 30 0 0 1 60 0v38" stroke="var(--accent3)" strokeWidth="12" />
      <path d={heartPath} fill="var(--accent)" transform="translate(16 76) scale(2.67)" />
      <circle cx="80" cy="120" r="10" fill="#000" fillOpacity=".55" />
      <path d="M75 124h10l3 22H72z" fill="#000" fillOpacity=".55" />
      <path d="M34 104c4-10 12-14 22-14" stroke="#fff" strokeOpacity=".45" strokeWidth="5" strokeLinecap="round" />
    </>
  ));
export const Chocolates = (p: Props) =>
  base('0 0 220 170', p, (
    <>
      <path d={heartPath} fill="var(--accent)" transform="translate(24 4) scale(3.5)" />
      <path d={heartPath} fill="var(--accent2)" transform="translate(44 22) scale(2.67)" />
      {[[82, 58], [134, 58], [68, 88], [108, 88], [148, 88], [108, 116]].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <circle cx={x} cy={y} r="13" fill="#5b3222" />
          <path d={`M${x - 6} ${y}c2-6 10-6 12 0`} stroke="#8a5a3c" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
    </>
  ));
export const Cherries = (p: Props) =>
  base('0 0 160 190', p, (
    <>
      <path d="M58 132C66 84 88 46 112 22M114 134c-4-44-4-82-2-112" stroke="var(--leaf)" strokeWidth="4" strokeLinecap="round" />
      <path d="M112 22c16-18 38-14 44-2-14 16-34 16-44 2z" fill="var(--leaf)" />
      <circle cx="56" cy="148" r="28" fill="var(--accent)" />
      <circle cx="114" cy="152" r="28" fill="var(--accent)" />
      <path d="M40 138a16 16 0 0 1 12-10M98 142a16 16 0 0 1 12-10" stroke="#fff" strokeOpacity=".65" strokeWidth="5" strokeLinecap="round" />
    </>
  ));
export const Mugs = (p: Props) =>
  base('0 0 240 180', p, (
    <>
      <path d={heartPath} fill="var(--accent)" transform="translate(101 4) scale(.8)" />
      <path d="M66 58c-8-10 6-16-2-28M174 58c-8-10 6-16-2-28" stroke="var(--line)" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" />
      <path d="M104 88c22 0 22 36 0 36M136 88c-22 0-22 36 0 36" stroke="var(--line)" strokeWidth="6" />
      <path d="M24 70h80v54c0 22-16 34-40 34s-40-12-40-34z" fill="var(--paper)" stroke="var(--line)" strokeWidth="2" />
      <path d="M136 70h80v54c0 22-16 34-40 34s-40-12-40-34z" fill="var(--accent2)" stroke="var(--line)" strokeWidth="2" />
      <ellipse cx="64" cy="70" rx="40" ry="7" fill="#8a5a3c" />
      <ellipse cx="176" cy="70" rx="40" ry="7" fill="#8a5a3c" />
      <path d={heartPath} fill="#f3e2cf" transform="translate(56 66) scale(.33)" />
      <path d={heartPath} fill="#f3e2cf" transform="translate(168 66) scale(.33)" />
    </>
  ));
export const Ring = (p: Props) =>
  base('0 0 160 190', p, (
    <>
      <circle cx="80" cy="124" r="52" stroke="var(--accent3)" strokeWidth="11" />
      <circle cx="80" cy="124" r="46" stroke="#fff" strokeOpacity=".35" strokeWidth="2" />
      <path d="M64 70l16 14 16-14z" fill="var(--accent3)" />
      <path d="M58 48l12-18h20l12 18-22 30z" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M58 48h44M70 30l10 18 10-18M80 48v30" stroke="var(--line)" strokeOpacity=".7" strokeWidth="1.2" />
      <path d={starPath} fill="var(--accent3)" transform="translate(110 12) scale(.5)" />
      <path d={starPath} fill="var(--accent3)" transform="translate(26 30) scale(.35)" />
    </>
  ));
export const HeartCluster = (p: Props) =>
  base('0 0 220 190', p, (
    <>
      {(
        [
          [20, 60, 1.8, -14, 'var(--accent)'],
          [90, 20, 2.4, 8, 'var(--accent2)'],
          [128, 108, 1.5, 16, 'var(--accent3)'],
          [40, 132, 1.1, -6, 'var(--leaf)'],
          [168, 16, 0.9, 20, 'var(--accent)'],
          [96, 150, 0.8, -20, 'var(--accent2)'],
        ] as const
      ).map(([x, y, s, a, c]) => (
        <path key={`${x}${y}`} d={heartPath} fill={c} transform={`translate(${x} ${y}) scale(${s}) rotate(${a} 24 22)`} />
      ))}
    </>
  ));
export const WaxSeal = (p: Props) =>
  base('0 0 140 140', p, (
    <>
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        return <circle key={i} cx={r1(70 + Math.cos(a) * 50)} cy={r1(70 + Math.sin(a) * 50)} r={i % 3 ? 11 : 14} fill="var(--accent)" />;
      })}
      <circle cx="70" cy="70" r="52" fill="var(--accent)" />
      <circle cx="70" cy="70" r="38" stroke="#000" strokeOpacity=".2" strokeWidth="3" />
      <path d={heartPath} fill="#000" fillOpacity=".2" transform="translate(46 50) scale(1)" />
      <path d="M40 50a36 36 0 0 1 18-16" stroke="#fff" strokeOpacity=".4" strokeWidth="4" strokeLinecap="round" />
    </>
  ));
export const Key = (p: Props) =>
  base('0 0 230 100', p, (
    <>
      <path d={heartPath} fill="var(--accent3)" transform="translate(6 8) scale(1.8)" />
      <path d={heartPath} fill="var(--paper)" transform="translate(27 26) scale(.95)" />
      <rect x="86" y="40" width="130" height="12" rx="3" fill="var(--accent3)" />
      <path d="M186 52h10v18h-10zM202 52h10v12h-10z" fill="var(--accent3)" />
      <path d="M94 44h110" stroke="#fff" strokeOpacity=".4" strokeWidth="2" />
    </>
  ));
export const Macarons = (p: Props) =>
  base('0 0 220 180', p, (
    <>
      {(
        [
          [110, 152, 'var(--accent)'],
          [110, 112, 'var(--accent2)'],
          [110, 72, 'var(--accent3)'],
          [176, 150, 'var(--leaf)'],
        ] as const
      ).map(([x, y, c]) => (
        <g key={`${x}${y}`}>
          <ellipse cx={x} cy={y} rx="40" ry="14" fill={c} />
          <rect x={x - 37} y={y - 18} width="74" height="10" rx="5" fill="var(--paper)" />
          <ellipse cx={x} cy={y - 22} rx="40" ry="14" fill={c} />
          <path d={`M${x - 26} ${y - 28}c10-4 22-4 30-2`} stroke="#fff" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
    </>
  ));
export const WineGlasses = (p: Props) => {
  const glass = (
    <>
      <path d="M-28 0c0 40 10 62 28 62S28 40 28 0z" fill="#fff" fillOpacity=".5" stroke="var(--line)" strokeWidth="2" />
      <path d="M-26 24c2 24 12 36 26 36s24-12 26-36z" fill="var(--accent)" />
      <path d="M0 62v50M-20 114h40" stroke="var(--line)" strokeWidth="3.5" strokeLinecap="round" />
    </>
  );
  return base('0 0 220 200', p, (
    <>
      <g transform="translate(62 76) rotate(10)">{glass}</g>
      <g transform="translate(158 76) rotate(-10)">{glass}</g>
      <rect x="100" y="110" width="20" height="78" rx="3" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.5" />
      <path d="M110 106c-8-10-6-20 0-30 6 10 8 20 0 30z" fill="#f4a53a" />
      <path d="M110 104c-3-5-2-10 0-14 2 4 3 9 0 14z" fill="#ffe08a" />
      <path d={heartPath} fill="var(--accent2)" transform="translate(98 20) scale(.5)" />
    </>
  ));
};
export const Camera = (p: Props) =>
  base('0 0 200 150', p, (
    <>
      <rect x="62" y="24" width="60" height="24" rx="6" fill="var(--accent)" />
      <rect x="34" y="30" width="22" height="12" rx="3" fill="var(--accent3)" />
      <rect x="20" y="40" width="160" height="96" rx="14" fill="var(--accent)" />
      <rect x="20" y="64" width="160" height="48" fill="#000" fillOpacity=".12" />
      <circle cx="100" cy="88" r="38" fill="var(--paper)" />
      <circle cx="100" cy="88" r="30" fill="#2b2b33" />
      <circle cx="100" cy="88" r="16" fill="var(--accent2)" fillOpacity=".7" />
      <path d="M88 76a14 14 0 0 1 10-6" stroke="#fff" strokeOpacity=".7" strokeWidth="3" strokeLinecap="round" />
      <rect x="146" y="50" width="22" height="12" rx="3" fill="var(--paper)" />
      <path d={heartPath} fill="var(--accent2)" transform="translate(30 50) scale(.36)" />
    </>
  ));
export const LoveBirds = (p: Props) => {
  const bird = (c: string) => (
    <>
      <path d="M-22 4l-22-8 8 14z" fill={c} />
      <ellipse rx="27" ry="18" fill={c} />
      <circle cx="16" cy="-14" r="13" fill={c} />
      <path d="M28-15l11 3-11 4z" fill="var(--accent3)" />
      <circle cx="20" cy="-17" r="2.6" fill="#2b2b33" />
      <path d="M-12-4c8-10 22-6 24 6-10 6-20 4-24-6z" fill="#fff" fillOpacity=".35" />
      <path d="M-4 18v8M6 18v8" stroke="#6b4a3a" strokeWidth="2.5" strokeLinecap="round" />
    </>
  );
  return base('0 0 240 160', p, (
    <>
      <path d="M10 128c60-6 140-8 220-2" stroke="#6b4a3a" strokeWidth="5" strokeLinecap="round" />
      <g transform="translate(84 100)">{bird('var(--accent)')}</g>
      <g transform="translate(156 100) scale(-1 1)">{bird('var(--accent2)')}</g>
      <path d={heartPath} fill="var(--accent)" transform="translate(108 26) scale(.5)" />
      <path d={heartPath} fill="var(--accent2)" transform="translate(132 10) scale(.3)" />
    </>
  ));
};
export const Forever = (p: Props) =>
  base('0 0 240 120', p, (
    <>
      <path d="M120 60C96 28 40 24 40 60s56 32 80 0 56-36 80 0-56 32-80 0z" stroke="var(--accent)" strokeWidth="8" strokeLinejoin="round" />
      <path d={heartPath} fill="var(--accent2)" transform="translate(176 4) scale(.6)" />
    </>
  ));
export const Umbrella = (p: Props) =>
  base('0 0 220 230', p, (
    <>
      <path d="M110 30v150c0 22-30 22-30 4" stroke="var(--line)" strokeWidth="5" strokeLinecap="round" />
      {Array.from({ length: 6 }, (_, i) => {
        const a = Math.PI * (1 + i / 6);
        const b = Math.PI * (1 + (i + 1) / 6);
        const x1 = r1(110 + Math.cos(a) * 94);
        const y1 = r1(110 + Math.sin(a) * 94);
        const x2 = r1(110 + Math.cos(b) * 94);
        const y2 = r1(110 + Math.sin(b) * 94);
        return <path key={i} d={`M110 30L${x1} ${y1}Q${r1((x1 + x2) / 2)} ${r1((y1 + y2) / 2 - 14)} ${x2} ${y2}z`} fill={i % 2 ? 'var(--accent2)' : 'var(--accent)'} />;
      })}
      <path d="M110 30C86 40 64 70 56 110M110 30c24 10 46 40 54 80" stroke="#fff" strokeOpacity=".25" strokeWidth="2" />
      {[[30, 150], [190, 140], [60, 200], [170, 196], [20, 210]].map(([x, y]) => (
        <path key={`${x}${y}`} d={heartPath} fill="var(--accent)" fillOpacity=".7" transform={`translate(${x} ${y}) scale(.3)`} />
      ))}
    </>
  ));
export const HeartGarland = (p: Props) =>
  base('0 0 400 90', p, (
    <>
      <path d="M0 8Q200 64 400 8" stroke="var(--line)" strokeWidth="1.5" />
      {Array.from({ length: 9 }, (_, i) => {
        const x = 24 + i * 44;
        const t = x / 400;
        const y = r1(8 + 112 * t * (1 - t));
        return (
          <g key={i}>
            <path d={`M${x} ${y}v8`} stroke="var(--line)" strokeWidth="1.2" />
            <path d={heartPath} fill={trio[i % 3]} transform={`translate(${x - 14} ${y + 6}) scale(.58)`} />
          </g>
        );
      })}
    </>
  ));
export const Tickets = (p: Props) => {
  const ticket = (c: string) => (
    <>
      <path d="M0 0h140v20a10 10 0 0 0 0 20v20H0V40a10 10 0 0 0 0-20z" fill={c} />
      <path d="M100 6v48" stroke="#fff" strokeOpacity=".7" strokeWidth="2" strokeDasharray="4 4" />
      <path d="M16 20h70M16 32h50M16 44h60" stroke="#fff" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round" />
      <path d={starPath} fill="#fff" fillOpacity=".85" transform="translate(110 20) scale(.42)" />
    </>
  );
  return base('0 0 220 160', p, (
    <>
      <g transform="translate(20 70) rotate(-14)">{ticket('var(--accent)')}</g>
      <g transform="translate(64 62) rotate(10)">{ticket('var(--accent2)')}</g>
    </>
  ));
};
export const Swans = (p: Props) => {
  const swan = (
    <>
      <path d="M20 130c0-20 30-30 60-26 14 2 24 8 28 16-14 14-60 20-88 10z" fill="#fff" stroke="var(--line)" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M36 118c12-6 28-6 40 0" stroke="var(--line)" strokeOpacity=".4" strokeWidth="1.4" />
      <path d="M96 112C76 82 82 42 108 38c14-2 20 8 18 18" stroke="var(--line)" strokeWidth="13" strokeLinecap="round" />
      <path d="M96 112C76 82 82 42 108 38c14-2 20 8 18 18" stroke="#fff" strokeWidth="10" strokeLinecap="round" />
      <path d="M124 52l10 8-12 2z" fill="var(--accent3)" />
      <circle cx="116" cy="46" r="2" fill="#2b2b33" />
    </>
  );
  return base('0 0 260 170', p, (
    <>
      <path d="M10 150c40-8 80 8 120 0s80-8 120 0" stroke="var(--accent2)" strokeWidth="3" strokeLinecap="round" />
      <g>{swan}</g>
      <g transform="translate(260 0) scale(-1 1)">{swan}</g>
      <path d={heartPath} fill="var(--accent)" transform="translate(118 72) scale(.5)" />
    </>
  ));
};
export const Strawberry = (p: Props) =>
  base('0 0 150 180', p, (
    <>
      <path d="M75 170C34 150 16 100 26 70c10-26 40-30 49-22 9-8 39-4 49 22 10 30-8 80-49 100z" fill="var(--accent)" />
      <path d="M33 104c10 8 30 12 42 6s30-2 42-8c-4 30-18 54-42 68-22-12-38-38-42-66z" fill="#5b3222" />
      <path d="M40 116c8 4 14-2 20 2s12-2 18 2 14-4 20 0 12-2 16 0" stroke="#fff" strokeOpacity=".7" strokeWidth="2.5" strokeLinecap="round" />
      {[[50, 76], [70, 70], [92, 74], [60, 92], [82, 90], [104, 92], [44, 94]].map(([x, y]) => (
        <ellipse key={`${x}${y}`} cx={x} cy={y} rx="2" ry="3" fill="var(--accent3)" />
      ))}
      <path d="M75 50c-10-10-30-12-38-6 10 2 22 8 26 14-10-2-18 2-22 8 14-4 26-6 34-8 8 2 20 4 34 8-4-6-12-10-22-8 4-6 16-12 26-14-8-6-28-4-38 6z" fill="var(--leaf)" />
      <path d="M75 50V30" stroke="var(--leaf)" strokeWidth="4" strokeLinecap="round" />
    </>
  ));