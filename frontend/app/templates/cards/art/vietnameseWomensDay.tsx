import { type Props, base, r1 } from './base';
import { Lotus } from './common';
export const DaisySprigs = (p: Props) =>
  base('0 0 300 170', p, (
    <>
      {[[50, 70, 0.8], [110, 40, 1], [170, 82, 0.7], [230, 50, 0.9], [272, 100, 0.6], [20, 112, 0.55]].map(([x, y, s]) => (
        <g key={x}>
          <path d={`M${x} ${y}c-4 40 8 60 ${r1(10 - x / 30)} ${170 - y}`} stroke="var(--leaf)" strokeWidth="2.5" strokeLinecap="round" />
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            {Array.from({ length: 12 }, (_, i) => (
              <ellipse key={i} cy="-16" rx="5" ry="14" fill="var(--paper)" stroke="var(--line)" strokeWidth=".6" transform={`rotate(${i * 30})`} />
            ))}
            <circle r="8" fill="var(--accent3)" />
          </g>
        </g>
      ))}
    </>
  ));
export const NonLa = (p: Props) => {
  const rim = (x: number) => r1(118 + 13.5 * (1 - ((x - 130) / 120) ** 2));
  return base('0 0 260 160', p, (
    <>
      <path d="M70 128c20 30 100 30 120 0" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
      <path d="M10 118L130 22l120 96c-40 18-200 18-240 0z" fill="var(--accent3)" />
      {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((k) => (
        <path key={k} d={`M130 22L${130 + k * 27} ${rim(130 + k * 27)}`} stroke="var(--line)" strokeOpacity=".22" strokeWidth="1.2" />
      ))}
      {[0.35, 0.6, 0.85].map((s) => (
        <path key={s} d={`M${r1(130 - 120 * s)} ${r1(22 + 96 * s)}Q130 ${r1(22 + 124 * s)} ${r1(130 + 120 * s)} ${r1(22 + 96 * s)}`} stroke="var(--line)" strokeOpacity=".3" strokeWidth="1.4" />
      ))}
      <path d="M10 118c40 18 200 18 240 0" stroke="var(--line)" strokeOpacity=".5" strokeWidth="2" />
    </>
  ));
};
export const Apricot = (p: Props) =>
  base('0 0 280 180', p, (
    <>
      <path d="M4 170C60 150 104 112 160 98s84-40 116-72" stroke="#6b4a3a" strokeWidth="6" strokeLinecap="round" />
      <path d="M112 116c8-26 24-44 40-58M206 70c18 4 36 0 56-8" stroke="#6b4a3a" strokeWidth="3.5" strokeLinecap="round" />
      {[[60, 142, 1], [110, 112, 0.8], [150, 58, 1.1], [168, 100, 0.9], [222, 66, 1], [258, 38, 0.8], [90, 152, 0.6], [136, 74, 0.6]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cy="-11" rx="8.5" ry="11" fill="var(--accent)" transform={`rotate(${a})`} />
          ))}
          <circle r="5" fill="var(--accent2)" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <path key={a} d="M0 0v-9" stroke="var(--accent2)" strokeWidth="1.2" transform={`rotate(${a})`} />
          ))}
        </g>
      ))}
      {[[196, 82], [40, 160], [240, 50]].map(([x, y]) => (
        <ellipse key={x} cx={x} cy={y} rx="5" ry="7" fill="var(--leaf)" />
      ))}
    </>
  ));
export const MilkFlower = (p: Props) =>
  base('0 0 260 200', p, (
    <>
      <path d="M0 190C60 160 120 120 250 30" stroke="#6b4a3a" strokeWidth="5" strokeLinecap="round" />
      {[[70, 150], [150, 100], [220, 54]].map(([x, y]) => (
        <g key={x}>
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d="M0 0C10-6 26-6 40 0 26 6 10 6 0 0z" fill="var(--leaf)" transform={`translate(${x} ${y}) rotate(${i * 51 + 10})`} />
          ))}
          {Array.from({ length: 14 }, (_, i) => {
            const a = (i / 14) * Math.PI * 2;
            const r = i % 2 ? 10 : 18;
            return <circle key={i} cx={r1(x + Math.cos(a) * r)} cy={r1(y - 24 + Math.sin(a) * r * 0.7)} r="4" fill="var(--paper)" stroke="var(--line)" strokeWidth=".6" />;
          })}
          <circle cx={x} cy={y - 24} r="4" fill="var(--paper)" stroke="var(--line)" strokeWidth=".6" />
        </g>
      ))}
    </>
  ));
export const LotusPond = (p: Props) =>
  base('0 0 360 170', p, (
    <>
      <path d="M10 150c40-6 80 6 120 0s80-6 120 0 70 4 100 0M40 162c40-4 70 4 110 0" stroke="var(--accent2)" strokeOpacity=".6" strokeWidth="2" strokeLinecap="round" />
      {[[70, 140, 44], [290, 136, 52], [210, 152, 30]].map(([x, y, r]) => (
        <path key={x} d={`M${x} ${y}L${x + r} ${y - 6}A${r} ${r * 0.36} 0 1 1 ${x + r} ${y + 6}z`} fill="var(--leaf)" />
      ))}
      <path d="M150 138c4-30 0-60 6-80M250 130c-4-26 2-44-4-62" stroke="var(--leaf)" strokeWidth="3" strokeLinecap="round" />
      <Lotus x="104" y="22" width="110" height="74" />
      <path d="M246 68c-10-14-8-30 2-40 10 10 10 28-2 40z" fill="var(--accent)" />
    </>
  ));