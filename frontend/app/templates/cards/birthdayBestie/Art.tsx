import type { CSSProperties, ReactNode } from 'react';
const teeth = [0, 60, 120, 180, 240, 300];
const Reel = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 104)`}>
    <circle r="21" className="mx-hub" />
    <g className="mx-reel">
      {teeth.map((turn) => (
        <path key={turn} d="M-3-21H3V-13H-3Z" transform={`rotate(${turn})`} />
      ))}
    </g>
    <circle r="11" className="mx-axle" />
  </g>
);
// Cuộn băng: vỏ nhựa, nhãn giấy in hai màu, cửa sổ và hai bánh răng quay được
export function Cassette({ playing, children, side }: { playing: boolean; children: ReactNode; side: string }) {
  return (
    <span className="mx-cassette" data-playing={playing || undefined}>
      <svg viewBox="0 0 360 230" aria-hidden="true">
        <defs>
          <pattern id="mxDots" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
            <circle cx="3.5" cy="3.5" r="1.5" />
          </pattern>
          <clipPath id="mxWindow">
            <rect x="126" y="86" width="108" height="36" rx="5" />
          </clipPath>
        </defs>
        <rect x="2" y="2" width="356" height="226" rx="15" className="mx-shell" />
        <rect x="8" y="8" width="344" height="214" rx="11" className="mx-lip" />
        {[
          [18, 18],
          [342, 18],
          [18, 212],
          [342, 212],
        ].map(([x, y]) => (
          <g key={`${x}${y}`} className="mx-screw">
            <circle cx={x} cy={y} r="5" />
            <path d={`M${x - 3} ${y - 3}L${x + 3} ${y + 3}`} />
          </g>
        ))}
        <rect x="30" y="20" width="300" height="146" rx="8" className="mx-label" />
        <path d="M30 78H330V96H30Z" className="mx-bandOne" />
        <path d="M30 96H330V114H30Z" className="mx-bandTwo" />
        <path d="M30 114H330V132H30Z" className="mx-bandThree" />
        <path d="M30 78H330V132H30Z" fill="url(#mxDots)" className="mx-dots" />
        <rect x="76" y="76" width="208" height="56" rx="28" className="mx-label" />
        <rect x="80" y="80" width="200" height="48" rx="24" className="mx-lip" />
        <g clipPath="url(#mxWindow)">
          <rect x="126" y="86" width="108" height="36" className="mx-glass" />
          <circle cx="108" cy="104" r="46" className="mx-tape" />
          <circle cx="252" cy="104" r="30" className="mx-tape" />
        </g>
        <Reel x={108} />
        <Reel x={252} />
        <path d="M92 228L104 184H256L268 228Z" className="mx-foot" />
        <circle cx="132" cy="208" r="6" className="mx-hole" />
        <circle cx="228" cy="208" r="6" className="mx-hole" />
        <rect x="164" y="200" width="32" height="14" rx="3" className="mx-hole" />
      </svg>
      <span className="mx-labelText">
        <span>{children}</span>
      </span>
      <b className="mx-side" aria-hidden="true">
        {side}
      </b>
    </span>
  );
}
export const Bars = () => (
  <span className="mx-bars" aria-hidden="true">
    {Array.from({ length: 13 }, (_, i) => (
      <i key={i} style={{ '--i': i, '--h': `${34 + ((i * 29) % 60)}%` } as CSSProperties} />
    ))}
  </span>
);
export const PlayIcon = () => (
  <svg className="mx-playIcon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 4.6v14.8c0 .9 1 1.4 1.7.9l10.6-7.4c.6-.4.6-1.4 0-1.8L8.7 3.7C8 3.2 7 3.7 7 4.6z" />
  </svg>
);
export const noPhoto = (
  <span className="mx-noPhoto">
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="44" />
      <circle cx="60" cy="60" r="31" />
      <circle cx="60" cy="60" r="9" />
    </svg>
  </span>
);
// Tia nắng in lệch màu phía sau lời chúc
export const Rays = () => (
  <svg className="mx-rays" viewBox="-100 -100 200 200" aria-hidden="true">
    {Array.from({ length: 16 }, (_, i) => (
      <path key={i} d="M0 0L-9.6-98H9.6Z" transform={`rotate(${i * 22.5})`} />
    ))}
  </svg>
);
export const Popper = () => (
  <svg className="mx-popper" viewBox="0 0 150 170" aria-hidden="true">
    <defs>
      <clipPath id="mxCone">
        <path d="M26 40L124 40 84 146Q75 156 66 146Z" />
      </clipPath>
    </defs>
    <path d="M75 150C74 158 80 160 77 169" className="mx-string" />
    <path d="M26 40L124 40 84 146Q75 156 66 146Z" className="mx-cone" />
    <g clipPath="url(#mxCone)" className="mx-stripes">
      <path d="M8 72L142 46V62L8 90ZM8 110L142 82V98L8 128ZM8 148L142 118V134L8 164Z" />
    </g>
    <ellipse cx="75" cy="40" rx="49" ry="13" className="mx-mouth" />
    <ellipse cx="75" cy="42" rx="40" ry="8.5" className="mx-inside" />
  </svg>
);
