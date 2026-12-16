import { type Props, base, heartPath, r1, starPath, trio } from './base';
export const Book = (p: Props) =>
  base('0 0 220 140', p, (
    <>
      <path d="M110 30C80 14 40 12 10 20v104c30-8 70-6 100 10z" fill="var(--paper)" stroke="var(--line)" strokeWidth="2" strokeLinejoin="round" />
      <path d="M110 30c30-16 70-18 100-10v104c-30-8-70-6-100 10z" fill="var(--paper2)" stroke="var(--line)" strokeWidth="2" strokeLinejoin="round" />
      <path d="M28 44c22-4 46-2 66 6M28 62c22-4 46-2 66 6M28 80c22-4 46-2 66 6M126 50c20-8 44-10 66-6M126 68c20-8 44-10 66-6M126 86c20-8 44-10 66-6" stroke="var(--accent2)" strokeOpacity=".6" strokeWidth="2" strokeLinecap="round" />
      <path d="M110 30v104" stroke="var(--line)" strokeWidth="2" />
      <path d="M150 20v40l10-8 10 8V16" fill="var(--accent)" />
    </>
  ));
export const Apple = (p: Props) =>
  base('0 0 100 110', p, (
    <>
      <path d="M50 30c-16-12-44-6-44 26 0 30 22 52 36 52 4 0 6-2 8-2s4 2 8 2c14 0 36-22 36-52 0-32-28-38-44-26z" fill="var(--accent)" />
      <path d="M50 30c0-12 4-20 10-26" stroke="var(--line)" strokeWidth="4" strokeLinecap="round" />
      <path d="M56 18c10-12 24-10 28-6-6 10-18 12-28 6z" fill="var(--leaf)" />
      <path d="M22 48c2-8 8-12 14-12" stroke="#fff" strokeOpacity=".6" strokeWidth="4" strokeLinecap="round" />
    </>
  ));
export const Pencil = (p: Props) =>
  base('0 0 200 40', p, (
    <>
      <path d="M30 8h150l12 12-12 12H30z" fill="var(--accent3)" />
      <path d="M30 8H14v24h16z" fill="var(--accent)" />
      <path d="M180 8l18 12-18 12z" fill="var(--paper2)" />
      <path d="M192 16l6 4-6 4z" fill="var(--line)" />
      <path d="M30 20h150" stroke="var(--line)" strokeOpacity=".3" strokeWidth="1.5" />
    </>
  ));
export const ChalkDoodles = (p: Props) =>
  base('0 0 320 120', p, (
    <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity=".8">
      <path d="M20 90l20-56 20 56M28 68h24" />
      <path d="M78 34v56M78 34c22 0 22 26 0 26 26 0 26 30 0 30" />
      <path d="M150 44c-10-12-34-8-34 18s24 30 34 18" />
      <path d="M190 52h30M205 37v30M240 52h30" />
      <path d="M286 40c8-12 26-6 22 8-3 10-22 18-22 30h24" />
      <path d="M12 108c80-8 200-8 296 0" strokeDasharray="2 8" />
    </g>
  ));
export const Globe = (p: Props) =>
  base('0 0 180 210', p, (
    <>
      <path d="M24 92a66 66 0 0 0 132 0" stroke="var(--line)" strokeWidth="5" strokeLinecap="round" />
      <path d="M90 158v34" stroke="var(--line)" strokeWidth="6" />
      <path d="M58 196h64" stroke="var(--line)" strokeWidth="8" strokeLinecap="round" />
      <circle cx="90" cy="92" r="58" fill="var(--accent2)" />
      <g fill="var(--leaf)">
        <path d="M62 62c8-12 30-10 34 2 4 12-10 16-12 28-2 10-14 8-16-4-2-10-12-16-6-26z" />
        <path d="M104 98c10-6 24 0 22 14-2 12-16 18-22 8-4-8-6-18 0-22z" />
        <path d="M100 50c8-4 18 0 16 8-4 4-12 2-16-8z" />
        <path d="M48 104c6-2 12 4 8 10-4 2-8-2-8-10z" />
      </g>
      <ellipse cx="90" cy="92" rx="26" ry="58" stroke="#fff" strokeOpacity=".3" strokeWidth="1.5" />
      <path d="M32 92h116M39 64h102M39 120h102" stroke="#fff" strokeOpacity=".3" strokeWidth="1.5" />
      <path d="M52 62a46 46 0 0 1 24-22" stroke="#fff" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />
    </>
  ));
export const GradCap = (p: Props) =>
  base('0 0 220 170', p, (
    <>
      <path d="M56 78v38c0 18 108 18 108 0V78" fill="var(--accent2)" stroke="var(--line)" strokeWidth="1.5" />
      <path d="M110 22l100 40-100 40L10 62z" fill="var(--accent2)" stroke="var(--line)" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M110 32l76 30-76 30-76-30z" fill="#fff" fillOpacity=".08" />
      <path d="M110 62l66 18v40" stroke="var(--accent3)" strokeWidth="3" strokeLinecap="round" />
      <path d="M170 118h12l4 28h-20z" fill="var(--accent3)" />
      <circle cx="110" cy="62" r="6" fill="var(--accent3)" />
    </>
  ));
export const FountainPen = (p: Props) =>
  base('0 0 230 70', p, (
    <>
      <rect x="8" y="22" width="126" height="26" rx="13" fill="var(--accent)" />
      <rect x="28" y="16" width="64" height="7" rx="3.5" fill="var(--accent3)" />
      <rect x="112" y="22" width="10" height="26" fill="var(--accent3)" />
      <path d="M134 24l28 4v14l-28 4z" fill="var(--line)" />
      <path d="M162 26l60 9-60 9z" fill="var(--accent3)" />
      <path d="M174 35h42" stroke="var(--line)" strokeWidth="1.2" />
      <circle cx="174" cy="35" r="2.4" fill="var(--line)" />
      <path d="M22 30c20-4 60-4 84 0" stroke="#fff" strokeOpacity=".4" strokeWidth="3" strokeLinecap="round" />
    </>
  ));
export const Owl = (p: Props) =>
  base('0 0 170 200', p, (
    <>
      <path d="M0 190h170" stroke="#7a5236" strokeWidth="6" strokeLinecap="round" />
      <path d="M34 60L40 22l26 26zM136 60l-6-38-26 26z" fill="var(--accent2)" />
      <ellipse cx="85" cy="112" rx="58" ry="72" fill="var(--accent2)" />
      <ellipse cx="30" cy="124" rx="14" ry="38" fill="var(--accent)" transform="rotate(12 30 124)" />
      <ellipse cx="140" cy="124" rx="14" ry="38" fill="var(--accent)" transform="rotate(-12 140 124)" />
      <ellipse cx="85" cy="136" rx="36" ry="42" fill="var(--paper2)" />
      {[[72, 120], [98, 120], [85, 138], [72, 156], [98, 156]].map(([x, y]) => (
        <path key={`${x}${y}`} d={`M${x - 6} ${y}q6 6 12 0`} stroke="var(--accent2)" strokeWidth="2.5" strokeLinecap="round" />
      ))}
      <circle cx="62" cy="76" r="22" fill="var(--paper)" />
      <circle cx="108" cy="76" r="22" fill="var(--paper)" />
      <circle cx="62" cy="78" r="10" fill="#2b2118" />
      <circle cx="108" cy="78" r="10" fill="#2b2118" />
      <circle cx="66" cy="74" r="3" fill="#fff" />
      <circle cx="112" cy="74" r="3" fill="#fff" />
      <path d="M78 94h14l-7 14z" fill="var(--accent3)" />
      <path d="M68 182v8M74 182v8M96 182v8M102 182v8" stroke="var(--accent3)" strokeWidth="4" strokeLinecap="round" />
    </>
  ));
export const Ruler = (p: Props) =>
  base('0 0 240 50', p, (
    <>
      <rect x="6" y="8" width="228" height="34" rx="4" fill="var(--accent3)" stroke="var(--line)" strokeWidth="1.5" />
      {Array.from({ length: 22 }, (_, i) => (
        <path key={i} d={`M${16 + i * 10} 8v${i % 5 ? 8 : 15}`} stroke="var(--line)" strokeWidth="1.5" />
      ))}
    </>
  ));
export const Lamp = (p: Props) =>
  base('0 0 180 220', p, (
    <>
      <circle cx="90" cy="80" r="64" fill="var(--accent3)" fillOpacity=".16" />
      <path d="M74 112c-16-20-12-50 4-62V26h24v24c16 12 20 42 4 62z" fill="#fff" fillOpacity=".25" stroke="var(--line)" strokeWidth="1.6" />
      <path d="M90 100c-10-12-6-26 0-36 6 10 10 24 0 36z" fill="var(--accent3)" />
      <path d="M90 96c-4-6-3-14 0-20 3 6 4 14 0 20z" fill="#fff" fillOpacity=".7" />
      <rect x="76" y="110" width="28" height="12" rx="2" fill="var(--accent)" />
      <ellipse cx="90" cy="144" rx="44" ry="26" fill="var(--accent2)" />
      <path d="M70 166h40l12 30H58z" fill="var(--accent2)" />
      <rect x="48" y="194" width="84" height="10" rx="5" fill="var(--accent)" />
      <path d="M58 136c8-8 20-10 30-10" stroke="#fff" strokeOpacity=".35" strokeWidth="4" strokeLinecap="round" />
    </>
  ));
export const Abacus = (p: Props) =>
  base('0 0 220 170', p, (
    <>
      <rect x="12" y="12" width="196" height="146" rx="10" stroke="#8a5a35" strokeWidth="10" />
      {[44, 74, 104, 134].map((y, row) => (
        <g key={y}>
          <path d={`M17 ${y}H203`} stroke="var(--line)" strokeWidth="2" />
          {Array.from({ length: 8 }, (_, i) => {
            const split = [3, 5, 2, 4][row];
            const x = i < split ? 34 + i * 18 : 186 - (7 - i) * 18;
            return <ellipse key={i} cx={x} cy={y} rx="8.5" ry="11" fill={[...trio, 'var(--leaf)'][row]} />;
          })}
        </g>
      ))}
    </>
  ));
export const ScoreTen = (p: Props) =>
  base('0 0 170 150', p, (
    <>
      <path d="M36 100C14 74 30 26 80 18c46-8 80 22 74 58-6 34-50 52-88 42-18-5-30-12-34-22" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
      <path d="M58 48l14-10v64" stroke="var(--accent)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="108" cy="70" rx="18" ry="30" stroke="var(--accent)" strokeWidth="8" />
      <path d="M40 132c30-8 70-8 100-4M54 142c24-5 52-5 76-2" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
    </>
  ));
export const School = (p: Props) =>
  base('0 0 260 190', p, (
    <>
      <path d="M0 182h260" stroke="var(--line)" strokeWidth="2" />
      <path d="M30 182v-30M232 182v-26" stroke="#7a5236" strokeWidth="5" />
      <circle cx="30" cy="140" r="20" fill="var(--leaf)" />
      <circle cx="232" cy="146" r="16" fill="var(--leaf)" />
      <rect x="52" y="84" width="156" height="98" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.5" />
      <path d="M40 88L130 34l90 54z" fill="var(--accent2)" />
      <circle cx="130" cy="66" r="11" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.5" />
      <path d="M130 60v6l4 3" stroke="var(--line)" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M130 34V8" stroke="var(--line)" strokeWidth="2" />
      <path d="M130 8h24l-6 7 6 7h-24z" fill="var(--accent)" />
      {[[66, 100], [94, 100], [146, 100], [174, 100], [66, 140], [174, 140]].map(([x, y]) => (
        <rect key={`${x}${y}`} x={x} y={y} width="20" height="22" rx="2" fill="var(--accent3)" fillOpacity=".7" stroke="var(--line)" />
      ))}
      <path d="M114 182v-36a16 16 0 0 1 32 0v36z" fill="var(--accent)" />
    </>
  ));
export const Microscope = (p: Props) =>
  base('0 0 180 220', p, (
    <>
      <rect x="30" y="192" width="120" height="16" rx="6" fill="var(--line)" />
      <path d="M112 190c38-26 38-96 0-120" stroke="var(--accent)" strokeWidth="14" strokeLinecap="round" />
      <rect x="46" y="140" width="84" height="10" rx="3" fill="var(--accent2)" />
      <path d="M88 150v40" stroke="var(--accent)" strokeWidth="10" />
      <g transform="rotate(-25 92 70)">
        <rect x="78" y="14" width="26" height="90" rx="4" fill="var(--accent)" />
        <rect x="74" y="2" width="34" height="14" rx="3" fill="var(--accent2)" />
        <rect x="84" y="104" width="14" height="18" rx="2" fill="var(--line)" />
        <path d="M84 24v70" stroke="#fff" strokeOpacity=".35" strokeWidth="3" />
      </g>
    </>
  ));
export const Crayons = (p: Props) =>
  base('0 0 220 170', p, (
    <>
      {[...trio, 'var(--leaf)', '#7a8fd6'].map((c, i) => (
        <g key={c} transform={`translate(110 160) rotate(${-40 + i * 20})`}>
          <rect x="-10" y="-112" width="20" height="104" rx="3" fill={c} />
          <path d="M-10-112L0-138 10-112z" fill={c} />
          <rect x="-10" y="-98" width="20" height="6" fill="#000" fillOpacity=".2" />
          <rect x="-10" y="-30" width="20" height="6" fill="#000" fillOpacity=".2" />
        </g>
      ))}
    </>
  ));
export const Palette = (p: Props) =>
  base('0 0 220 180', p, (
    <>
      <path d="M110 20C50 20 10 60 16 104c6 44 54 60 82 52 18-5 10-26 26-30 16-4 30 12 50 4 28-12 40-46 26-78C186 30 150 20 110 20z" fill="var(--paper2)" stroke="var(--line)" strokeWidth="2" />
      <circle cx="80" cy="116" r="12" fill="var(--paper)" stroke="var(--line)" strokeWidth="2" />
      {(
        [
          [62, 66, 'var(--accent)'],
          [102, 48, 'var(--accent2)'],
          [146, 54, 'var(--accent3)'],
          [170, 90, 'var(--leaf)'],
          [48, 100, '#7a8fd6'],
        ] as const
      ).map(([x, y, c]) => (
        <circle key={x} cx={x} cy={y} r="13" fill={c} />
      ))}
      <g transform="rotate(32 150 120)">
        <rect x="144" y="70" width="10" height="90" rx="4" fill="#8a5a35" />
        <rect x="143" y="62" width="12" height="12" fill="var(--accent3)" />
        <path d="M143 62h12c0-14-6-22-6-26 0 4-6 12-6 26z" fill="var(--accent)" />
      </g>
    </>
  ));
export const Compass = (p: Props) =>
  base('0 0 180 220', p, (
    <>
      <path d="M24 206a70 70 0 0 1 132 0" stroke="var(--accent2)" strokeWidth="2" strokeDasharray="4 6" />
      <path d="M86 32L44 196l8 2 42-160zM94 32l42 164-8 2-42-160z" fill="var(--accent)" />
      <path d="M44 196l-2 14 10-12z" fill="var(--line)" />
      <path d="M128 198l4 14 4-16z" fill="var(--accent3)" />
      <rect x="84" y="2" width="12" height="20" rx="3" fill="var(--accent)" />
      <circle cx="90" cy="30" r="12" fill="var(--accent3)" />
      <circle cx="90" cy="30" r="4" fill="var(--line)" />
    </>
  ));
export const Tree = (p: Props) =>
  base('0 0 220 230', p, (
    <>
      <path d="M100 228c4-38 0-68-4-92h28c-4 24-8 54-4 92z" fill="#7a5236" />
      <path d="M108 160c-16-12-30-26-36-44M114 150c14-10 26-24 30-40" stroke="#7a5236" strokeWidth="5" strokeLinecap="round" />
      {(
        [
          [110, 70, 54, 'var(--leaf)'],
          [60, 100, 40, 'var(--leaf)'],
          [160, 100, 40, 'var(--leaf)'],
          [80, 54, 34, 'var(--accent2)'],
          [144, 56, 32, 'var(--accent2)'],
          [110, 116, 34, 'var(--accent2)'],
        ] as const
      ).map(([x, y, r, c]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill={c} />
      ))}
      {[[86, 80], [140, 88], [112, 44], [64, 112], [158, 120], [118, 112]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="6" fill="var(--accent)" />
      ))}
      <path d="M30 228h160" stroke="var(--line)" strokeWidth="2" strokeLinecap="round" />
    </>
  ));
export const Drum = (p: Props) =>
  base('0 0 220 200', p, (
    <>
      <path d="M30 70v80a80 24 0 0 0 160 0V70" fill="var(--accent)" />
      <path d="M30 110a80 24 0 0 0 160 0" stroke="#000" strokeOpacity=".15" strokeWidth="3" />
      <ellipse cx="110" cy="70" rx="80" ry="24" fill="var(--accent3)" stroke="var(--line)" strokeWidth="2" />
      <ellipse cx="110" cy="70" rx="36" ry="10" stroke="var(--accent)" strokeOpacity=".5" strokeWidth="2" />
      {Array.from({ length: 9 }, (_, i) => {
        const a = Math.PI * (i / 8);
        return <circle key={i} cx={r1(110 - Math.cos(a) * 78)} cy={r1(82 + Math.sin(a) * 22)} r="3" fill="var(--accent3)" />;
      })}
      <g transform="rotate(-30 150 30)">
        <rect x="146" y="-6" width="8" height="80" rx="4" fill="#8a5a35" />
        <circle cx="150" cy="-6" r="9" fill="#8a5a35" />
      </g>
    </>
  ));
export const BookStack = (p: Props) =>
  base('0 0 200 190', p, (
    <>
      {(
        [
          [20, 156, 160, 'var(--accent)'],
          [32, 128, 140, 'var(--accent2)'],
          [14, 100, 150, 'var(--leaf)'],
          [40, 72, 124, 'var(--accent3)'],
        ] as const
      ).map(([x, y, w, c]) => (
        <g key={y}>
          <rect x={x} y={y} width={w} height="28" rx="4" fill={c} />
          <rect x={x + w - 14} y={y + 4} width="10" height="20" fill="var(--paper)" />
          <path d={`M${x + 16} ${y + 8}v12M${x + 24} ${y + 8}v12`} stroke="#fff" strokeOpacity=".6" strokeWidth="2.5" />
        </g>
      ))}
      <Apple x="78" y="14" width="52" height="58" />
    </>
  ));
export const Lightbulb = (p: Props) =>
  base('0 0 160 220', p, (
    <>
      <circle cx="80" cy="78" r="70" fill="var(--accent3)" fillOpacity=".18" />
      {[-60, -30, 0, 30, 60, 210, 240, 300, 330].map((a) => {
        const t = ((a - 90) * Math.PI) / 180;
        return <path key={a} d={`M${r1(80 + Math.cos(t) * 62)} ${r1(78 + Math.sin(t) * 62)}L${r1(80 + Math.cos(t) * 74)} ${r1(78 + Math.sin(t) * 74)}`} stroke="var(--accent3)" strokeWidth="4" strokeLinecap="round" />;
      })}
      <path d="M80 26c-28 0-48 20-48 46 0 18 10 30 20 40 6 6 8 12 8 20h40c0-8 2-14 8-20 10-10 20-22 20-40 0-26-20-46-48-46z" fill="var(--accent3)" />
      <path d="M68 132V98l12 10 12-10v34" stroke="var(--accent)" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M52 66a30 30 0 0 1 16-22" stroke="#fff" strokeOpacity=".7" strokeWidth="5" strokeLinecap="round" />
      <rect x="58" y="132" width="44" height="10" rx="3" fill="#a8acb8" />
      <rect x="60" y="142" width="40" height="10" rx="3" fill="#8a8e9c" />
      <rect x="62" y="152" width="36" height="10" rx="3" fill="#a8acb8" />
      <path d="M70 162h20l-4 8h-12z" fill="#6b6e7a" />
    </>
  ));
export const Trophy = (p: Props) =>
  base('0 0 190 220', p, (
    <>
      <path d="M50 40c-30 0-36 50 8 62M140 40c30 0 36 50-8 62" stroke="var(--accent3)" strokeWidth="9" />
      <path d="M46 24h98v40c0 34-22 56-49 56S46 98 46 64z" fill="var(--accent3)" />
      <path d="M62 34v34c0 20 10 34 24 40" stroke="#fff" strokeOpacity=".5" strokeWidth="5" strokeLinecap="round" />
      <path d={starPath} fill="var(--accent)" transform="translate(77 46) scale(.75)" />
      <path d="M84 118h22v30H84z" fill="var(--accent3)" />
      <path d="M62 148h66l6 22H56z" fill="var(--accent3)" />
      <rect x="44" y="170" width="102" height="30" rx="4" fill="var(--accent)" />
      <rect x="70" y="178" width="50" height="14" rx="2" fill="var(--accent3)" fillOpacity=".8" />
    </>
  ));
export const Chalkboard = (p: Props) =>
  base('0 0 240 220', p, (
    <>
      <path d="M50 150l-26 66M190 150l26 66" stroke="#8a5a35" strokeWidth="8" strokeLinecap="round" />
      <rect x="20" y="14" width="200" height="140" rx="6" fill="#8a5a35" />
      <rect x="30" y="24" width="180" height="120" rx="3" fill="#2f4a3c" />
      <g stroke="#f2f2e9" strokeOpacity=".85" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M48 72l12-30 12 30M52 62h16" />
        <path d="M84 52h12M90 46v12M106 52h12" />
        <path d="M132 44c6-6 18-4 16 6-2 8-16 12-16 22h18" />
        <path d="M48 114c20-10 40 10 60 0s40-10 60 0" />
      </g>
      <path d={heartPath} fill="var(--accent)" transform="translate(166 86) scale(.6)" />
      <rect x="20" y="150" width="200" height="10" rx="3" fill="#7a4f2e" />
      <rect x="60" y="146" width="20" height="5" rx="2" fill="#fff" />
      <rect x="90" y="146" width="14" height="5" rx="2" fill="var(--accent3)" />
    </>
  ));
export const Backpack = (p: Props) =>
  base('0 0 170 210', p, (
    <>
      <path d="M64 30c0-24 42-24 42 0" stroke="var(--accent2)" strokeWidth="8" />
      <path d="M34 90c-14 0-20 20-14 40M136 90c14 0 20 20 14 40" stroke="var(--accent2)" strokeWidth="9" strokeLinecap="round" />
      <rect x="30" y="30" width="110" height="170" rx="34" fill="var(--accent)" />
      <path d="M30 80c30 10 80 10 110 0" stroke="#000" strokeOpacity=".15" strokeWidth="3" />
      <rect x="48" y="112" width="74" height="70" rx="16" fill="var(--accent2)" />
      <path d="M58 126h54" stroke="var(--paper)" strokeWidth="3" strokeDasharray="4 4" />
      <path d={starPath} fill="var(--accent3)" transform="translate(73 138) scale(.5)" />
      <rect x="78" y="82" width="14" height="22" rx="4" fill="var(--accent3)" />
    </>
  ));
export const Glasses = (p: Props) =>
  base('0 0 240 160', p, (
    <>
      <path d="M20 146c30-12 70-12 100 0 30-12 70-12 100 0V112c-30-12-70-12-100 0-30-12-70-12-100 0z" fill="var(--paper)" stroke="var(--line)" strokeWidth="2" strokeLinejoin="round" />
      <path d="M120 112v34M36 122c24-8 50-8 70 0M134 122c20-8 46-8 70 0" stroke="var(--line)" strokeOpacity=".5" strokeWidth="1.6" />
      <path d="M30 66L14 50M210 66l16-16" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" />
      <rect x="28" y="54" width="76" height="52" rx="22" fill="#fff" fillOpacity=".35" stroke="var(--accent)" strokeWidth="7" />
      <rect x="136" y="54" width="76" height="52" rx="22" fill="#fff" fillOpacity=".35" stroke="var(--accent)" strokeWidth="7" />
      <path d="M104 74c10-10 22-10 32 0" stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" />
      <path d="M44 72l14-10M152 72l14-10" stroke="#fff" strokeOpacity=".8" strokeWidth="4" strokeLinecap="round" />
    </>
  ));