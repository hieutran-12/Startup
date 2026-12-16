import { type Props, base, r1 } from './base';
import { Bow } from './common';
export const Lilac = (p: Props) =>
  base('0 0 140 220', p, (
    <>
      <path d="M70 110c-2 40 2 74 0 106" stroke="var(--leaf)" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M70 160c-34-4-52-26-50-48 26 2 44 20 50 48z" fill="var(--leaf)" />
      {Array.from({ length: 26 }, (_, i) => {
        const row = Math.floor(i / 4);
        const x = 70 + ((i % 4) - 1.5) * (22 - row * 2.4);
        const y = 20 + row * 15;
        return <circle key={i} cx={x} cy={y} r={9 - row * 0.6} fill={i % 3 === 0 ? 'var(--accent2)' : 'var(--accent)'} />;
      })}
    </>
  ));
export const Mimosa = (p: Props) =>
  base('0 0 240 220', p, (
    <>
      <path d="M18 210C70 150 120 100 222 24" stroke="var(--leaf)" strokeWidth="3" strokeLinecap="round" />
      <path d="M86 150c-10-30 0-60 20-80M150 98c0-24 14-46 34-58" stroke="var(--leaf)" strokeWidth="2" strokeLinecap="round" />
      {[[36, 196, -60], [62, 164, -150], [132, 120, -55], [118, 112, -140], [200, 44, -50], [186, 52, -130]].map(([x, y, a]) => (
        <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${a})`} stroke="var(--leaf)" strokeWidth="1.6" strokeLinecap="round">
          <path d="M0 0H46" />
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d={`M${6 + i * 5} 0l-3-8M${6 + i * 5} 0l-3 8`} />
          ))}
        </g>
      ))}
      {[[104, 70], [118, 90], [80, 108], [92, 86], [190, 34], [176, 58], [208, 48], [142, 104], [160, 82], [60, 160], [72, 140], [184, 40]].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <circle cx={x} cy={y} r="7" fill="var(--accent)" />
          {Array.from({ length: 8 }, (_, i) => (
            <circle key={i} cx={r1(x + Math.cos((i * Math.PI) / 4) * 7)} cy={r1(y + Math.sin((i * Math.PI) / 4) * 7)} r="2.6" fill="var(--accent2)" />
          ))}
        </g>
      ))}
    </>
  ));
export const Carnation = (p: Props) => {
  const crown = (r: number, inner: number, cy: number) => {
    const points = Array.from({ length: 13 }, (_, i) => {
      const a = Math.PI * (1.1 + (i / 12) * 0.8);
      const d = i % 2 ? inner : r;
      return `${r1(70 + Math.cos(a) * d)} ${r1(cy + Math.sin(a) * d)}`;
    });
    return `M58 ${cy + 6}L${points.join('L')}L82 ${cy + 6}z`;
  };
  return base('0 0 140 230', p, (
    <>
      <path d="M70 110c0 40-2 80 0 116" stroke="var(--leaf)" strokeWidth="4" strokeLinecap="round" />
      <path d="M70 176c-20-4-40-20-48-40M70 154c18-6 32-20 40-36" stroke="var(--leaf)" strokeWidth="3" strokeLinecap="round" />
      <path d="M56 98l14 30 14-30z" fill="var(--leaf)" />
      <path d={crown(54, 40, 92)} fill="var(--accent)" />
      <path d={crown(42, 30, 94)} fill="var(--accent2)" />
      <path d={crown(28, 20, 96)} fill="var(--accent)" />
    </>
  ));
};
export const Lavender = (p: Props) =>
  base('0 0 160 240', p, (
    <>
      {[[50, 40, 62], [80, 82, 30], [110, 122, 56]].map(([bx, tx, ty], i) => (
        <g key={i}>
          <path d={`M${bx + 30} 236L${tx} ${ty}`} stroke="var(--leaf)" strokeWidth="2.5" strokeLinecap="round" />
          {Array.from({ length: 12 }, (_, j) => {
            const t = (j / 11) * 0.42;
            const x = r1(tx + (bx + 30 - tx) * t);
            const y = r1(ty + (236 - ty) * t);
            const side = j % 2 ? 1 : -1;
            return <ellipse key={j} cx={r1(x + side * 5)} cy={y} rx="4.5" ry="8" fill={j % 3 ? 'var(--accent)' : 'var(--accent2)'} transform={`rotate(${side * 28} ${r1(x + side * 5)} ${y})`} />;
          })}
        </g>
      ))}
      <path d="M80 236c-20-20-30-50-26-70M80 236c18-22 26-48 22-66" stroke="var(--leaf)" strokeWidth="2" strokeLinecap="round" />
      <Bow x="52" y="184" width="60" height="38" />
    </>
  ));
export const Venus = (p: Props) =>
  base('0 0 120 190', p, (
    <>
      <circle cx="60" cy="58" r="42" stroke="currentColor" strokeWidth="10" />
      <path d="M60 100v80M28 144h64" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
    </>
  ));
export const Poppy = (p: Props) =>
  base('0 0 200 240', p, (
    <>
      <path d="M100 116c-4 40 6 80 0 120M150 150c-14 30-20 60-22 86" stroke="var(--leaf)" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M100 200c-26-6-44-22-50-44 22 4 40 18 50 44z" fill="var(--leaf)" />
      {[[100, 92, 30, 'var(--accent)'], [150, 140, 18, 'var(--accent2)']].map(([x, y, r, c]) => {
        const cx = Number(x);
        const cy = Number(y);
        const s = Number(r);
        return (
          <g key={cx}>
            {[45, 135, 225, 315].map((a) => (
              <circle key={a} cx={r1(cx + Math.cos((a * Math.PI) / 180) * s * 0.7)} cy={r1(cy + Math.sin((a * Math.PI) / 180) * s * 0.7)} r={s} fill={String(c)} />
            ))}
            <circle cx={cx} cy={cy} r={r1(s * 0.42)} fill="#2b2b33" />
            {Array.from({ length: 10 }, (_, i) => (
              <circle key={i} cx={r1(cx + Math.cos((i * Math.PI) / 5) * s * 0.6)} cy={r1(cy + Math.sin((i * Math.PI) / 5) * s * 0.6)} r="2" fill="#2b2b33" />
            ))}
          </g>
        );
      })}
      <ellipse cx="60" cy="40" rx="10" ry="15" fill="var(--accent)" transform="rotate(30 60 40)" />
      <path d="M100 116C90 80 74 56 64 52" stroke="var(--leaf)" strokeWidth="3" strokeLinecap="round" />
    </>
  ));
export const Iris = (p: Props) =>
  base('0 0 160 240', p, (
    <>
      <path d="M80 100v136" stroke="var(--leaf)" strokeWidth="4" strokeLinecap="round" />
      <path d="M78 236C60 190 50 150 54 110c10 40 20 80 24 126zM82 236c20-50 30-90 24-130-10 40-20 82-24 130z" fill="var(--leaf)" />
      {[-26, 0, 26].map((a) => (
        <path key={a} d="M0 0C-12-14-12-44 0-62 12-44 12-14 0 0z" fill="var(--accent2)" transform={`translate(80 92) rotate(${a})`} />
      ))}
      {[1, -1].map((s) => (
        <path key={s} d="M0 0C-16 6-30 26-24 50-12 46 2 24 0 0z" fill="var(--accent)" transform={`translate(80 96) scale(${s} 1)`} />
      ))}
      <path d="M0 0C-12 12-12 40 0 58 12 40 12 12 0 0z" fill="var(--accent)" transform="translate(80 96)" />
      <path d="M80 100v26M66 106l-8 16M94 106l8 16" stroke="var(--accent3)" strokeWidth="3" strokeLinecap="round" />
    </>
  ));
export const Handbag = (p: Props) =>
  base('0 0 180 180', p, (
    <>
      <path d="M60 70V56a30 30 0 0 1 60 0v14" stroke="var(--accent3)" strokeWidth="8" />
      <path d="M30 70h120l14 92c2 10-6 16-14 16H30c-8 0-16-6-14-16z" fill="var(--accent)" />
      <path d="M30 70h120l-12 38H42z" fill="var(--accent2)" />
      <path d="M38 166h104" stroke="#fff" strokeOpacity=".5" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="90" cy="108" r="8" fill="var(--accent3)" />
    </>
  ));
export const Cosmos = (p: Props) => {
  const leaf = 'M0 0C-14-10-16-40-10-56l5 4 5-6 5 6 5-4C26-40 14-10 0 0z';
  return base('0 0 220 230', p, (
    <>
      <path d="M90 140c-4 40 4 70 0 88M164 150c-6 30-10 56-10 78" stroke="var(--leaf)" strokeWidth="2.5" strokeLinecap="round" />
      {(
        [
          [90, 90, 1, 'var(--accent)'],
          [164, 136, 0.6, 'var(--accent2)'],
        ] as const
      ).map(([x, y, s, c]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <path key={a} d={leaf} fill={c} transform={`rotate(${a})`} />
          ))}
          <circle r="12" fill="var(--accent3)" />
        </g>
      ))}
    </>
  ));
};
export const Anemone = (p: Props) =>
  base('0 0 200 200', p, (
    <>
      <path d="M100 150c-30 20-60 20-80 10 24-16 50-18 80-10zM100 150c30 20 60 20 80 10-24-16-50-18-80-10z" fill="var(--leaf)" />
      {Array.from({ length: 6 }, (_, i) => {
        const a = ((i * 60 + 30) * Math.PI) / 180;
        return <circle key={i} cx={r1(100 + Math.cos(a) * 34)} cy={r1(96 + Math.sin(a) * 34)} r="32" fill="var(--accent)" stroke="#000" strokeOpacity=".08" />;
      })}
      <circle cx="100" cy="96" r="20" fill="#1d1d2b" />
      {Array.from({ length: 16 }, (_, i) => (
        <circle key={i} cx={r1(100 + Math.cos((i * Math.PI) / 8) * 27)} cy={r1(96 + Math.sin((i * Math.PI) / 8) * 27)} r="2.6" fill="#1d1d2b" />
      ))}
    </>
  ));