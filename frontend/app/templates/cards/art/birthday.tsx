import { type Props, base, r1, starPath, trio } from './base';
import { Bow } from './common';
export const Balloons = (p: Props) =>
  base('0 0 160 220', p, (
    <>
      <path d="M52 104c6 30-10 52 4 78s-8 30 0 38" stroke="var(--line)" strokeWidth="1.4" />
      <path d="M86 92c-4 34 10 56-2 84s6 30-2 44" stroke="var(--line)" strokeWidth="1.4" />
      <path d="M118 112c-8 26 4 48-8 72" stroke="var(--line)" strokeWidth="1.4" />
      <ellipse cx="52" cy="70" rx="30" ry="36" fill="var(--accent)" />
      <ellipse cx="88" cy="56" rx="32" ry="38" fill="var(--accent2)" />
      <ellipse cx="120" cy="82" rx="26" ry="31" fill="var(--accent3)" />
      <path d="M47 105l5 6 5-6zM83 93l5 6 5-6zM115 112l5 6 5-6z" fill="var(--line)" />
      <path d="M38 52c4-10 12-16 20-18M74 36c4-9 11-14 19-16M110 66c3-8 9-12 16-14" stroke="#fff" strokeOpacity=".7" strokeWidth="4" strokeLinecap="round" />
    </>
  ));
export const Cake = (p: Props) =>
  base('0 0 160 150', p, (
    <>
      <path d="M50 30v20M80 22v28M110 30v20" stroke="var(--line)" strokeWidth="4" strokeLinecap="round" />
      <path d="M50 18c-5 6-3 11 0 12 3-1 5-6 0-12zM80 10c-5 6-3 11 0 12 3-1 5-6 0-12zM110 18c-5 6-3 11 0 12 3-1 5-6 0-12z" fill="var(--accent3)" />
      <rect x="34" y="50" width="92" height="36" rx="10" fill="var(--accent2)" />
      <path d="M34 64c10 10 20 10 30 0s20-10 30 0 22 10 32 0" stroke="#fff" strokeOpacity=".8" strokeWidth="5" strokeLinecap="round" />
      <rect x="20" y="86" width="120" height="44" rx="12" fill="var(--accent)" />
      <path d="M20 100c12 10 24 10 36 0s24-10 36 0 24 10 36 0 12-4 12-4" stroke="#fff" strokeOpacity=".75" strokeWidth="5" strokeLinecap="round" />
      <rect x="8" y="128" width="144" height="10" rx="5" fill="var(--line)" />
    </>
  ));
export const Cupcake = (p: Props) =>
  base('0 0 140 170', p, (
    <>
      <path d="M28 100h84l-11 62H39z" fill="var(--accent)" />
      <path d="M48 100l4 62M70 100v62M92 100l-4 62" stroke="#fff" strokeOpacity=".4" strokeWidth="3" />
      <ellipse cx="70" cy="98" rx="50" ry="13" fill="var(--accent2)" />
      <ellipse cx="70" cy="82" rx="40" ry="13" fill="var(--accent2)" />
      <ellipse cx="70" cy="66" rx="28" ry="12" fill="var(--accent2)" />
      <path d="M46 92c12 6 36 6 48 0M56 76c9 5 19 5 28 0" stroke="#fff" strokeOpacity=".7" strokeWidth="3" strokeLinecap="round" />
      {[[52, 86, 30], [82, 80, -30], [94, 94, 60], [42, 100, -20], [68, 96, 10], [60, 68, 45], [84, 64, -50]].map(([x, y, a], i) => (
        <rect key={i} x={x - 4} y={y - 1.5} width="8" height="3" rx="1.5" fill={i % 2 ? 'var(--accent3)' : 'var(--leaf)'} transform={`rotate(${a} ${x} ${y})`} />
      ))}
      <path d="M70 38c2-10 8-16 16-18" stroke="var(--leaf)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="70" cy="46" r="11" fill="var(--accent)" />
      <path d="M64 42a6 6 0 0 1 5-4" stroke="#fff" strokeOpacity=".8" strokeWidth="2.4" strokeLinecap="round" />
    </>
  ));
export const PartyHat = (p: Props) =>
  base('0 0 170 160', p, (
    <>
      <path d="M28 140L66 28l38 112c-24 10-52 10-76 0z" fill="var(--accent)" />
      {[[60, 70, 4], [74, 92, 4], [56, 112, 4], [84, 124, 4], [68, 50, 3]].map(([x, y, r]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill="#fff" fillOpacity=".8" />
      ))}
      <path d="M28 140c24 10 52 10 76 0" stroke="var(--accent3)" strokeWidth="8" strokeLinecap="round" />
      <circle cx="66" cy="24" r="10" fill="var(--accent3)" />
      <g transform="rotate(16 124 140)">
        <path d="M96 144l28-86 28 86c-18 8-38 8-56 0z" fill="var(--accent2)" />
        <path d="M107 112h34M101 130h46" stroke="#fff" strokeOpacity=".7" strokeWidth="5" />
        <path d="M96 144c18 8 38 8 56 0" stroke="var(--accent)" strokeWidth="7" strokeLinecap="round" />
        <circle cx="124" cy="54" r="8" fill="var(--accent)" />
      </g>
    </>
  ));
export const Crown = (p: Props) =>
  base('0 0 180 130', p, (
    <>
      <path d="M22 106L14 36l40 34 36-54 36 54 40-34-8 70z" fill="var(--accent3)" />
      <path d="M90 34l8 22-8 22-8-22z" fill="var(--accent2)" />
      <circle cx="44" cy="84" r="5" fill="#fff" fillOpacity=".7" />
      <circle cx="136" cy="84" r="5" fill="#fff" fillOpacity=".7" />
      <rect x="18" y="98" width="144" height="22" rx="5" fill="var(--accent)" />
      {[54, 90, 126].map((x) => (
        <circle key={x} cx={x} cy="109" r="6" fill="var(--accent3)" />
      ))}
      <circle cx="14" cy="34" r="8" fill="var(--accent2)" />
      <circle cx="90" cy="14" r="9" fill="var(--accent2)" />
      <circle cx="166" cy="34" r="8" fill="var(--accent2)" />
    </>
  ));
export const Sparkles = (p: Props) =>
  base('0 0 200 160', p, (
    <>
      <path d={starPath} fill="var(--accent3)" transform="translate(16 30) scale(2.2)" />
      <path d={starPath} fill="var(--accent2)" transform="translate(126 8) scale(1.3)" />
      <path d={starPath} fill="var(--accent)" transform="translate(136 100) scale(.9)" />
      <circle cx="120" cy="80" r="3" fill="var(--accent3)" />
      <circle cx="30" cy="146" r="4" fill="var(--accent2)" />
      <circle cx="188" cy="64" r="3" fill="var(--accent)" />
    </>
  ));
export const Rocket = (p: Props) =>
  base('0 0 160 230', p, (
    <>
      <path d="M60 150c4 40 16 64 20 74 4-10 16-34 20-74z" fill="var(--accent3)" />
      <path d="M70 150c2 22 8 36 10 44 2-8 8-22 10-44z" fill="var(--accent)" />
      <path d="M56 112l-28 48 32-10zM104 112l28 48-32-10z" fill="var(--accent)" />
      <path d="M80 12c30 28 36 86 26 140H54c-10-54-4-112 26-140z" fill="#f4f6ff" stroke="var(--line)" strokeWidth="2" />
      <path d="M80 12c12 11 20 23 24 36H56c4-13 12-25 24-36z" fill="var(--accent)" />
      <circle cx="80" cy="86" r="17" fill="var(--accent2)" stroke="var(--line)" strokeWidth="3" />
      <path d="M72 80a9 9 0 0 1 9-7" stroke="#fff" strokeOpacity=".8" strokeWidth="3" strokeLinecap="round" />
      <path d="M68 128h24" stroke="var(--line)" strokeOpacity=".4" strokeWidth="2" strokeLinecap="round" />
    </>
  ));
export const Planet = (p: Props) =>
  base('0 0 200 140', p, (
    <>
      <ellipse cx="100" cy="70" rx="88" ry="20" stroke="var(--accent3)" strokeWidth="6" transform="rotate(-16 100 70)" />
      <circle cx="100" cy="70" r="42" fill="var(--accent2)" />
      <circle cx="84" cy="56" r="8" fill="#fff" fillOpacity=".2" />
      <circle cx="114" cy="84" r="5" fill="#fff" fillOpacity=".2" />
      <circle cx="112" cy="50" r="4" fill="#fff" fillOpacity=".2" />
      <path d="M12 70a88 20 0 0 0 176 0" stroke="var(--accent3)" strokeWidth="6" transform="rotate(-16 100 70)" />
    </>
  ));
const puff = (x: number, y: number, s: number) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#fff">
    <circle cx="28" cy="36" r="18" />
    <circle cx="52" cy="26" r="24" />
    <circle cx="76" cy="36" r="18" />
    <rect x="10" y="34" width="84" height="22" rx="11" />
  </g>
);
export const Rainbow = (p: Props) =>
  base('0 0 240 140', p, (
    <>
      {(
        [
          [100, 'var(--accent)'],
          [82, 'var(--accent3)'],
          [64, 'var(--leaf)'],
          [46, 'var(--accent2)'],
        ] as const
      ).map(([r, c]) => (
        <path key={r} d={`M${120 - r} 124A${r} ${r} 0 0 1 ${120 + r} 124`} stroke={c} strokeWidth="18" />
      ))}
      {puff(-4, 94, 0.8)}
      {puff(160, 94, 0.8)}
    </>
  ));
export const Toast = (p: Props) => {
  const flute = (
    <>
      <path d="M46 34h32l-4 76c-1 10-23 10-24 0z" fill="#fff" fillOpacity=".55" stroke="var(--line)" strokeWidth="2" />
      <path d="M48 60h28l-3 50c-1 8-21 8-22 0z" fill="var(--accent3)" />
      <circle cx="58" cy="80" r="2.5" fill="#fff" />
      <circle cx="66" cy="94" r="2" fill="#fff" />
      <circle cx="62" cy="70" r="1.8" fill="#fff" />
      <path d="M62 118v54M46 174h32" stroke="var(--line)" strokeWidth="3.5" strokeLinecap="round" />
    </>
  );
  return base('0 0 180 190', p, (
    <>
      <g transform="rotate(12 62 174)">{flute}</g>
      <g transform="translate(180 0) scale(-1 1) rotate(12 62 174)">{flute}</g>
      <path d={starPath} fill="var(--accent)" transform="translate(78 2) scale(.5)" />
    </>
  ));
};
export const DiscoBall = (p: Props) =>
  base('0 0 160 200', p, (
    <>
      <path d="M80 0v34" stroke="var(--line)" strokeWidth="2" />
      <circle cx="80" cy="100" r="64" fill="var(--accent2)" />
      {Array.from({ length: 9 }, (_, i) => {
        const y = 44 + i * 14;
        const w = r1(Math.sqrt(64 * 64 - (y - 100) ** 2));
        return <path key={i} d={`M${r1(80 - w)} ${y}H${r1(80 + w)}`} stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" />;
      })}
      {[16, 36, 52].map((rx) => (
        <ellipse key={rx} cx="80" cy="100" rx={rx} ry="64" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" />
      ))}
      {[[56, 58], [70, 72], [98, 58], [48, 86], [112, 100], [84, 114], [62, 128], [100, 140]].map(([x, y]) => (
        <rect key={`${x}${y}`} x={x} y={y} width="10" height="10" fill="#fff" fillOpacity=".55" />
      ))}
      <rect x="72" y="30" width="16" height="8" rx="2" fill="var(--line)" />
      <path d={starPath} fill="var(--accent3)" transform="translate(116 40) scale(.6)" />
      <path d={starPath} fill="var(--accent)" transform="translate(14 120) scale(.45)" />
    </>
  ));
export const IceCream = (p: Props) =>
  base('0 0 120 200', p, (
    <>
      <path d="M30 92l30 102 30-102z" fill="#e9b872" />
      {Array.from({ length: 4 }, (_, i) => {
        const a = 96 + i * 22;
        const b = a + 30;
        const left = (y: number) => r1(30 + (30 * (y - 92)) / 102);
        const right = (y: number) => r1(90 - (30 * (y - 92)) / 102);
        return <path key={i} d={`M${left(a)} ${a}L${right(b)} ${b}M${right(a)} ${a}L${left(b)} ${b}`} stroke="#b9853f" strokeOpacity=".6" strokeWidth="2" />;
      })}
      <circle cx="60" cy="78" r="32" fill="var(--accent2)" />
      <path d="M28 82c4 10 12 10 16 0 4 10 12 10 16 0 4 10 12 10 16 0 4 10 12 10 16 0" fill="var(--accent2)" />
      <circle cx="60" cy="44" r="28" fill="var(--accent)" />
      {[[46, 36, 30], [70, 30, -30], [62, 50, 60], [80, 48, -20], [44, 54, 10]].map(([x, y, a]) => (
        <rect key={`${x}${y}`} x={x - 4} y={y - 1.5} width="8" height="3" rx="1.5" fill="var(--accent3)" transform={`rotate(${a} ${x} ${y})`} />
      ))}
      <path d="M62 16c0-6 4-10 10-12" stroke="var(--leaf)" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="62" cy="20" r="8" fill="var(--accent3)" />
    </>
  ));
export const Dino = (p: Props) =>
  base('0 0 200 170', p, (
    <>
      <path d="M44 112C18 114 8 98 4 82c16 14 30 16 46 12z" fill="var(--accent)" />
      {[[52, 82], [68, 72], [86, 68], [104, 70], [120, 60], [124, 40]].map(([x, y]) => (
        <path key={`${x}${y}`} d={`M${x - 8} ${y + 6}L${x} ${y - 10}L${x + 8} ${y + 6}z`} fill="var(--accent2)" />
      ))}
      <ellipse cx="90" cy="110" rx="56" ry="40" fill="var(--accent)" />
      <rect x="112" y="56" width="34" height="56" fill="var(--accent)" />
      <rect x="108" y="30" width="70" height="50" rx="24" fill="var(--accent)" />
      <ellipse cx="96" cy="122" rx="34" ry="20" fill="var(--accent3)" fillOpacity=".55" />
      <rect x="62" y="134" width="20" height="28" rx="9" fill="var(--accent)" />
      <rect x="104" y="134" width="20" height="28" rx="9" fill="var(--accent)" />
      <path d="M140 100l14 8" stroke="var(--accent)" strokeWidth="9" strokeLinecap="round" />
      <circle cx="74" cy="96" r="5" fill="var(--accent2)" />
      <circle cx="60" cy="112" r="4" fill="var(--accent2)" />
      <circle cx="152" cy="50" r="5" fill="#2b2b33" />
      <circle cx="154" cy="48" r="1.6" fill="#fff" />
      <path d="M146 64q12 8 24 0" stroke="#2b2b33" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="138" cy="62" r="5" fill="#f4a7a7" fillOpacity=".6" />
    </>
  ));
export const Unicorn = (p: Props) =>
  base('0 0 200 220', p, (
    <>
      {[[124, 40, 'var(--accent)'], [140, 62, 'var(--accent3)'], [150, 88, 'var(--leaf)'], [154, 116, 'var(--accent2)'], [150, 144, 'var(--accent)'], [140, 170, 'var(--accent3)']].map(([x, y, c]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="22" fill={String(c)} />
      ))}
      <path d="M118 46c18 20 22 60 16 100l-4 60H74l8-56c-24 6-50 2-60-14-8-14 0-28 14-34 16-8 30-20 42-44 10-18 26-24 40-12z" fill="#fff" stroke="var(--line)" strokeWidth="2" strokeLinejoin="round" />
      <path d="M88 44L80 0l22 40z" fill="var(--accent3)" />
      <path d="M84 30l12-3M82 20l10-3" stroke="#fff" strokeOpacity=".7" strokeWidth="2" />
      <path d="M104 50l10-26 8 30z" fill="#fff" stroke="var(--line)" strokeWidth="2" strokeLinejoin="round" />
      <path d="M68 78q8 6 16 0" stroke="#2b2b33" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M70 82l-3 5M76 84v6M82 82l3 5" stroke="#2b2b33" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="62" cy="96" r="7" fill="var(--accent2)" fillOpacity=".7" />
      <circle cx="34" cy="128" r="2.5" fill="var(--line)" />
    </>
  ));
export const CircusTent = (p: Props) =>
  base('0 0 200 180', p, (
    <>
      <path d="M100 22V4" stroke="var(--line)" strokeWidth="2" />
      <path d="M100 4h20l-5 6 5 6h-20z" fill="var(--accent3)" />
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={i} x={30 + i * 23.4} y="80" width="23.4" height="82" fill={i % 2 ? 'var(--paper)' : 'var(--accent)'} />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={`M100 22L${20 + i * 20} 80H${40 + i * 20}z`} fill={i % 2 ? 'var(--paper)' : 'var(--accent)'} />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <circle key={i} cx={30 + i * 20} cy="82" r="10" fill={i % 2 ? 'var(--accent3)' : 'var(--accent2)'} />
      ))}
      <path d="M82 162v-38c0-14 36-14 36 0v38z" fill="var(--line)" />
      <path d="M20 162h160" stroke="var(--line)" strokeWidth="3" strokeLinecap="round" />
    </>
  ));
export const Gamepad = (p: Props) =>
  base('0 0 220 150', p, (
    <>
      <path d="M58 30h104c26 0 40 20 44 50l6 32c4 22-20 34-36 18l-22-22H66l-22 22c-16 16-40 4-36-18l6-32c4-30 18-50 44-50z" fill="var(--accent)" />
      <rect x="48" y="52" width="14" height="40" rx="3" fill="var(--paper)" />
      <rect x="35" y="65" width="40" height="14" rx="3" fill="var(--paper)" />
      {(
        [
          [162, 54, 'var(--accent3)'],
          [178, 70, 'var(--accent2)'],
          [146, 70, 'var(--leaf)'],
          [162, 86, 'var(--paper)'],
        ] as const
      ).map(([x, y, c]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="8" fill={c} />
      ))}
      <rect x="92" y="62" width="14" height="6" rx="3" fill="var(--paper)" fillOpacity=".7" />
      <rect x="114" y="62" width="14" height="6" rx="3" fill="var(--paper)" fillOpacity=".7" />
      <path d="M72 40c20-6 56-6 76 0" stroke="#fff" strokeOpacity=".3" strokeWidth="4" strokeLinecap="round" />
    </>
  ));
export const Football = (p: Props) => {
  const pentagon = (cx: number, cy: number, r: number, turn: number) =>
    `M${Array.from({ length: 5 }, (_, i) => {
      const a = ((i * 72 + turn - 90) * Math.PI) / 180;
      return `${r1(cx + Math.cos(a) * r)} ${r1(cy + Math.sin(a) * r)}`;
    }).join('L')}z`;
  return base('0 0 160 160', p, (
    <>
      <circle cx="80" cy="80" r="70" fill="#fff" stroke="var(--line)" strokeWidth="3" />
      {Array.from({ length: 5 }, (_, i) => {
        const a = ((i * 72 - 90) * Math.PI) / 180;
        const x = r1(80 + Math.cos(a) * 54);
        const y = r1(80 + Math.sin(a) * 54);
        return (
          <g key={i}>
            <path d={`M${r1(80 + Math.cos(a) * 22)} ${r1(80 + Math.sin(a) * 22)}L${r1(80 + Math.cos(a) * 38)} ${r1(80 + Math.sin(a) * 38)}`} stroke="var(--line)" strokeWidth="2" />
            <path d={pentagon(x, y, 15, i * 72 + 180)} fill="#2b2b33" />
          </g>
        );
      })}
      <path d={pentagon(80, 80, 22, 0)} fill="#2b2b33" />
    </>
  ));
};
export const Seashell = (p: Props) =>
  base('0 0 200 160', p, (
    <>
      <path d="M80 146L18 78C14 36 46 10 80 10s66 26 62 68z" fill="var(--accent2)" />
      {[-36, -24, -12, 0, 12, 24, 36].map((a) => {
        const t = ((a - 90) * Math.PI) / 180;
        const d = 130 - Math.abs(a) * 1.2;
        return <path key={a} d={`M80 146L${r1(80 + Math.cos(t) * d)} ${r1(146 + Math.sin(t) * d)}`} stroke="var(--accent)" strokeOpacity=".5" strokeWidth="2.5" />;
      })}
      <path d="M80 146L18 78C14 36 46 10 80 10s66 26 62 68z" stroke="var(--accent)" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M64 146h32l-6 10H70z" fill="var(--accent)" />
      <path d="M166 92l6 18h18l-14 11 5 18-15-11-15 11 5-18-14-11h18z" fill="var(--accent3)" stroke="var(--accent3)" strokeWidth="6" strokeLinejoin="round" />
      <circle cx="150" cy="148" r="6" fill="#fff" stroke="var(--rule)" />
      <circle cx="136" cy="152" r="4" fill="#fff" stroke="var(--rule)" />
    </>
  ));
export const Pizza = (p: Props) =>
  base('0 0 180 180', p, (
    <>
      <path d="M20 32Q90 2 160 32L90 172z" fill="#f6cf6a" />
      <path d="M58 104c-2 10 2 16 6 14M124 92c2 8-2 14-6 12" stroke="#f6cf6a" strokeWidth="8" strokeLinecap="round" />
      <path d="M20 32Q90 2 160 32" stroke="#c98a3a" strokeWidth="14" strokeLinecap="round" />
      {[[68, 56], [112, 58], [90, 94], [88, 134]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="12" fill="var(--accent)" />
      ))}
      {[[96, 60], [74, 84], [106, 116]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="4.5" stroke="#2b2b33" strokeWidth="3" />
      ))}
      <path d="M118 80c6-8 16-6 16-6-2 8-10 12-16 6zM62 72c-4-8-14-8-14-8 0 8 8 12 14 8z" fill="var(--leaf)" />
    </>
  ));
export const Microphone = (p: Props) =>
  base('0 0 150 220', p, (
    <>
      <path d="M50 102h50l-10 100c0 4-3 6-6 6H66c-3 0-6-2-6-6z" fill="var(--accent)" />
      <rect x="36" y="88" width="78" height="16" rx="5" fill="var(--accent3)" />
      <circle cx="75" cy="52" r="42" fill="#c9ccd6" />
      {Array.from({ length: 25 }, (_, i) => {
        const x = 51 + (i % 5) * 12;
        const y = 28 + Math.floor(i / 5) * 12;
        return Math.hypot(x - 75, y - 52) < 36 ? <circle key={i} cx={x} cy={y} r="2.6" fill="#8a8e9c" /> : null;
      })}
      <path d="M46 34a36 36 0 0 1 22-18" stroke="#fff" strokeOpacity=".7" strokeWidth="4" strokeLinecap="round" />
      <path d="M64 150h22" stroke="#fff" strokeOpacity=".4" strokeWidth="3" strokeLinecap="round" />
    </>
  ));
export const Donut = (p: Props) =>
  base('0 0 160 160', p, (
    <>
      <path d="M80 14a66 66 0 1 1 0 132 66 66 0 1 1 0-132zM80 58a22 22 0 1 0 0 44 22 22 0 1 0 0-44z" fill="#e9b872" fillRule="evenodd" />
      <path d="M80 24a56 56 0 1 1 0 112 56 56 0 1 1 0-112zM80 52a28 28 0 1 0 0 56 28 28 0 1 0 0-56z" fill="var(--accent2)" fillRule="evenodd" />
      {[200, 250, 300, 340].map((a) => (
        <circle key={a} cx={r1(80 + Math.cos((a * Math.PI) / 180) * 54)} cy={r1(80 - Math.sin((a * Math.PI) / 180) * 54)} r="8" fill="var(--accent2)" />
      ))}
      {[[60, 40, 20], [100, 38, -30], [120, 70, 60], [116, 108, -20], [80, 122, 10], [44, 104, 70], [40, 66, -40], [96, 120, 50]].map(([x, y, a], i) => (
        <rect key={i} x={x - 5} y={y - 1.5} width="10" height="3" rx="1.5" fill={trio[i % 3] === 'var(--accent2)' ? 'var(--leaf)' : trio[i % 3]} transform={`rotate(${a} ${x} ${y})`} />
      ))}
      <path d="M44 50a48 48 0 0 1 20-18" stroke="#fff" strokeOpacity=".6" strokeWidth="4" strokeLinecap="round" />
    </>
  ));
export const Robot = (p: Props) =>
  base('0 0 170 210', p, (
    <>
      <path d="M85 14v18" stroke="var(--line)" strokeWidth="3" />
      <circle cx="85" cy="12" r="7" fill="var(--accent3)" />
      <rect x="40" y="32" width="90" height="66" rx="16" fill="var(--accent2)" />
      <circle cx="66" cy="62" r="11" fill="#fff" />
      <circle cx="104" cy="62" r="11" fill="#fff" />
      <circle cx="66" cy="62" r="5" fill="var(--accent)" />
      <circle cx="104" cy="62" r="5" fill="var(--accent)" />
      <rect x="64" y="80" width="42" height="8" rx="4" fill="#fff" fillOpacity=".8" />
      <rect x="32" y="56" width="8" height="18" rx="3" fill="var(--accent)" />
      <rect x="130" y="56" width="8" height="18" rx="3" fill="var(--accent)" />
      <path d="M44 120l-20 30M126 120l20 30" stroke="var(--accent2)" strokeWidth="10" strokeLinecap="round" />
      <rect x="48" y="104" width="74" height="70" rx="12" fill="var(--accent)" />
      <rect x="62" y="116" width="46" height="30" rx="6" fill="#fff" fillOpacity=".85" />
      <circle cx="74" cy="131" r="5" fill="var(--accent3)" />
      <circle cx="96" cy="131" r="5" fill="var(--leaf)" />
      <path d="M62 158h46" stroke="#fff" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" />
      <rect x="58" y="174" width="18" height="26" rx="6" fill="var(--accent2)" />
      <rect x="94" y="174" width="18" height="26" rx="6" fill="var(--accent2)" />
    </>
  ));
export const Kitty = (p: Props) =>
  base('0 0 180 170', p, (
    <>
      <path d="M30 70L36 12l40 34zM150 70l-6-58-40 34z" fill="var(--accent2)" />
      <path d="M40 54l4-28 20 18zM140 54l-4-28-20 18z" fill="var(--accent)" fillOpacity=".6" />
      <ellipse cx="90" cy="96" rx="68" ry="58" fill="var(--accent2)" />
      <ellipse cx="66" cy="94" rx="7" ry="10" fill="#2b2b33" />
      <ellipse cx="114" cy="94" rx="7" ry="10" fill="#2b2b33" />
      <circle cx="68" cy="90" r="2.5" fill="#fff" />
      <circle cx="116" cy="90" r="2.5" fill="#fff" />
      <path d="M84 112h12l-6 7z" fill="var(--accent)" />
      <path d="M90 119c-2 8-12 10-16 4M90 119c2 8 12 10 16 4" stroke="#2b2b33" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 104l30 4M20 118l30-2M160 104l-30 4M160 118l-30-2" stroke="#2b2b33" strokeOpacity=".5" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="50" cy="116" r="8" fill="var(--accent)" fillOpacity=".35" />
      <circle cx="130" cy="116" r="8" fill="var(--accent)" fillOpacity=".35" />
      <Bow x="104" y="22" width="56" height="35" />
    </>
  ));
export const RaceCar = (p: Props) =>
  base('0 0 240 130', p, (
    <>
      <path d="M182 40h34v10h-24z" fill="var(--accent2)" />
      <path d="M20 92c0-16 10-26 30-28l40-4 20-22h44l16 22 50 6c10 2 14 10 14 20v8H20z" fill="var(--accent)" />
      <path d="M116 42h34l12 18h-58z" fill="#cfe6f6" stroke="var(--line)" strokeWidth="1.5" />
      <path d="M24 84h196" stroke="#fff" strokeOpacity=".7" strokeWidth="6" />
      <circle cx="96" cy="78" r="12" fill="#fff" />
      <path d="M96 72v12" stroke="var(--accent)" strokeWidth="3.5" strokeLinecap="round" />
      {[62, 182].map((x) => (
        <g key={x}>
          <circle cx={x} cy="100" r="20" fill="#2b2b33" />
          <circle cx={x} cy="100" r="9" fill="var(--accent3)" />
        </g>
      ))}
      <path d="M4 70h20M0 84h14M8 98h14" stroke="var(--line)" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" />
    </>
  ));
export const Castle = (p: Props) =>
  base('0 0 220 210', p, (
    <>
      {[[30, 70, 34], [156, 70, 34], [90, 30, 40]].map(([x, top, w]) => (
        <g key={x}>
          <rect x={x} y={top + 30} width={w} height={200 - top - 30} fill="var(--accent2)" />
          <path d={`M${x - 6} ${top + 32}L${x + w / 2} ${top - 14}L${x + w + 6} ${top + 32}z`} fill="var(--accent)" />
          <path d={`M${x + w / 2} ${top - 14}v-16`} stroke="var(--line)" strokeWidth="2" />
          <path d={`M${x + w / 2} ${top - 30}h16l-4 5 4 5h-16z`} fill="var(--accent3)" />
          <rect x={x + w / 2 - 5} y={top + 46} width="10" height="16" rx="5" fill="var(--paper)" fillOpacity=".8" />
        </g>
      ))}
      <rect x="54" y="110" width="112" height="90" fill="var(--accent2)" />
      {[54, 76, 98, 120, 142].map((x) => (
        <rect key={x} x={x} y="98" width="14" height="14" fill="var(--accent2)" />
      ))}
      <path d="M94 200v-34a16 16 0 0 1 32 0v34z" fill="var(--accent)" />
      <path d="M54 124h112" stroke="#fff" strokeOpacity=".4" strokeWidth="2" />
      <path d="M10 200h200" stroke="var(--line)" strokeWidth="2" strokeLinecap="round" />
    </>
  ));
export const Lollipop = (p: Props) =>
  base('0 0 140 230', p, (
    <>
      <rect x="66" y="100" width="8" height="124" rx="4" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.2" />
      <circle cx="70" cy="62" r="54" fill="var(--accent)" />
      <path d="M70 62c0-6 8-8 12-2 6 8-2 20-14 20-16 0-24-16-18-30 8-18 34-22 48-6 16 18 6 46-18 52" stroke="var(--paper)" strokeWidth="8" strokeLinecap="round" />
      <path d="M36 40a40 40 0 0 1 18-16" stroke="#fff" strokeOpacity=".6" strokeWidth="5" strokeLinecap="round" />
      <Bow x="40" y="108" width="60" height="38" />
    </>
  ));
export const Whale = (p: Props) =>
  base('0 0 230 160', p, (
    <>
      <path d="M100 30c-6-12-4-22 0-26 4 6 6 16 0 26zM100 30c-14-6-22-4-26 0 8 4 18 4 26 0zM100 30c14-6 22-4 26 0-8 4-18 4-26 0z" fill="var(--accent2)" />
      <path d="M20 96c0-34 40-56 84-56 50 0 80 30 92 52l20-24c6 14 4 34-6 44 8 8 12 20 8 30-16-4-26-12-30-22-20 22-52 30-88 30-50 0-80-22-80-54z" fill="var(--accent)" />
      <path d="M26 110c20 20 60 30 100 26 24-2 44-10 56-22-20 8-52 12-84 8-30-4-56-10-72-12z" fill="var(--paper)" fillOpacity=".85" />
      <circle cx="58" cy="84" r="5" fill="#2b2b33" />
      <circle cx="46" cy="98" r="6" fill="var(--accent3)" fillOpacity=".6" />
      <path d="M0 150c20-8 40 8 60 0s40-8 60 0 40 8 60 0 30-6 50 0" stroke="var(--accent2)" strokeWidth="3" strokeLinecap="round" />
    </>
  ));