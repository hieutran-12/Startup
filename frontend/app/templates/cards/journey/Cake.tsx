'use client';
import { type CSSProperties, useState } from 'react';
import { Burst } from './Burst';
import { type ScreenProps, useTimers } from './hooks';
type CakeState = 'lit' | 'blowing' | 'out';
type Props = ScreenProps & { flower: string; ask: string; blow: string; cheer: string; onward: string };
type Stop = [offset: number, color: string, opacity?: number];
export const stops = (list: Stop[]) => list.map(([offset, color, opacity]) => <stop key={offset} offset={offset} style={{ stopColor: `var(--${color})`, stopOpacity: opacity }} />);
// Dải màu của bánh, đổi theo biến màu của từng mẫu
export const CakeDefs = () => (
  <svg className="jn-defs" width="0" height="0" aria-hidden="true">
    <defs>
      <linearGradient id="jnIcing" x1="0" y1="0" x2="1" y2="0">{stops([[0, 'icingShade'], [0.22, 'icing'], [0.5, 'icingLight'], [0.78, 'icing'], [1, 'icingShade']])}</linearGradient>
      <radialGradient id="jnIcingTop" cx=".42" cy=".4" r=".7">{stops([[0, 'icingLight'], [1, 'icing']])}</radialGradient>
      <radialGradient id="jnPearl" cx=".36" cy=".3" r=".8">{stops([[0, 'icingLight'], [0.55, 'icing'], [1, 'icingShade']])}</radialGradient>
      <linearGradient id="jnSatin" x1="0" y1="0" x2="1" y2="0">{stops([[0, 'lilacDeep'], [0.2, 'lilac'], [0.44, 'lilacLight'], [0.62, 'lilac'], [1, 'lilacDeep']])}</linearGradient>
      <linearGradient id="jnSatinSoft" x1="0" y1="0" x2="1" y2="1">{stops([[0, 'lilacLight'], [0.5, 'lilac'], [1, 'lilacDeep']])}</linearGradient>
      <linearGradient id="jnPlate" x1="0" y1="0" x2="1" y2="0">{stops([[0, 'plateShade'], [0.4, 'cream'], [1, 'plateShade']])}</linearGradient>
      <linearGradient id="jnCandle" x1="0" y1="0" x2="1" y2="0">{stops([[0, 'cream'], [1, 'petal']])}</linearGradient>
      <linearGradient id="jnFlame" x1="0" y1="1" x2="0" y2="0">{stops([[0, 'flameCore'], [0.4, 'flame'], [1, 'flameTip']])}</linearGradient>
      <radialGradient id="jnGlow">{stops([[0, 'glow', 0.95], [0.4, 'glow', 0.35], [1, 'glow', 0]])}</radialGradient>
    </defs>
  </svg>
);
const around = (count: number, cx: number, cy: number, rx: number, ry: number) =>
  Array.from({ length: count }, (_, i) => {
    const angle = (Math.PI * (i + 0.5)) / count;
    return { x: +(cx + rx * Math.cos(angle)).toFixed(1), y: +(cy + ry * Math.sin(angle)).toFixed(1) };
  });
const Pearls = ({ count, cx, cy, rx, ry, r }: { count: number; cx: number; cy: number; rx: number; ry: number; r: number }) => around(count, cx, cy, rx, ry).map(({ x, y }) => <circle key={x} cx={x} cy={y} r={r} fill="url(#jnPearl)" />);
const candles = [
  { x: 116, y: 112 },
  { x: 143, y: 118 },
  { x: 170, y: 120 },
  { x: 197, y: 118 },
  { x: 224, y: 112 },
];
export function CakeArt({ state, flower }: { state: CakeState; flower: string }) {
  return (
    <svg className="jn-cake" data-state={state} viewBox="0 0 340 350" aria-hidden="true">
      <ellipse className="jn-cakeGlow" cx="170" cy="76" rx="168" ry="104" fill="url(#jnGlow)" />
      <ellipse cx="170" cy="334" rx="96" ry="11" className="jn-shade" />
      <path d="M150 304H190L198 328Q170 338 142 328Z" fill="url(#jnPlate)" />
      <ellipse cx="170" cy="296" rx="164" ry="29" style={{ fill: 'var(--plateShade)' }} />
      <ellipse cx="170" cy="291" rx="164" ry="29" fill="url(#jnPlate)" className="jn-goldLine" />
      <path d="M40 204V284A130 23 0 0 0 300 284V204Z" fill="url(#jnIcing)" />
      <path d="M40 240A130 23 0 0 0 300 240V260A130 23 0 0 1 40 260Z" fill="url(#jnSatin)" />
      <ellipse cx="170" cy="204" rx="130" ry="23" fill="url(#jnIcingTop)" />
      <Pearls count={30} cx={170} cy={285} rx={130} ry={23} r={6} />
      <Pearls count={34} cx={170} cy={205} rx={129} ry={23} r={3.6} />
      <path d="M86 116V200A84 15 0 0 0 254 200V116Z" fill="url(#jnIcing)" />
      {around(7, 170, 122, 84, 15).map(({ x, y }, i, list) => {
        const to = list[i + 1];
        return to && <path key={x} d={`M${x} ${y}Q${(x + to.x) / 2} ${Math.max(y, to.y) + 26} ${to.x} ${to.y}`} className="jn-swag" />;
      })}
      <ellipse cx="170" cy="116" rx="84" ry="15" fill="url(#jnIcingTop)" />
      <Pearls count={24} cx={170} cy={201} rx={84} ry={15} r={4.6} />
      <Pearls count={26} cx={170} cy={117} rx={83} ry={15} r={3.2} />
      <image href={flower} x="196" y="158" width="92" height="76" />
      <image href={flower} x="44" y="222" width="72" height="60" transform="rotate(-14 80 252)" />
      {candles.map(({ x, y }, i) => (
        <g key={x} className="jn-candle" style={{ '--i': i } as CSSProperties}>
          <rect x={x - 2.8} y={y - 52} width="5.6" height="53" rx="1.4" fill={i % 2 ? 'url(#jnSatinSoft)' : 'url(#jnCandle)'} />
          <path d={`M${x} ${y - 52}v-5`} className="jn-wick" />
          <g className="jn-flame">
            <circle cx={x} cy={y - 66} r="19" fill="url(#jnGlow)" />
            <path d={`M${x} ${y - 82}C${x + 2} ${y - 74} ${x + 5.5} ${y - 69} ${x + 5} ${y - 62.5}C${x + 4.6} ${y - 57.5} ${x + 2.5} ${y - 55.5} ${x} ${y - 55.5}S${x - 4.6} ${y - 57.5} ${x - 5} ${y - 62.5}C${x - 5.5} ${y - 69} ${x - 2} ${y - 74} ${x} ${y - 82}Z`} fill="url(#jnFlame)" />
          </g>
          <path className="jn-smoke" d={`M${x} ${y - 58}q-6-9 0-17t0-17`} />
        </g>
      ))}
    </svg>
  );
}
export function Cake({ w, still, next, flower, ask, blow: blowKey, cheer, onward }: Props) {
  const [state, setState] = useState<CakeState>('lit');
  const later = useTimers();
  const blow = () => {
    if (state !== 'lit') return;
    setState(still ? 'out' : 'blowing');
    if (!still) later(() => setState('out'), 1300);
  };
  const out = state === 'out';
  return (
    <div className="jn-body jn-party" data-state={state}>
      <div className="jn-dusk" aria-hidden="true" />
      {out && !still && <Burst kind="confetti" waves={2} />}
      <div className="jn-wish" aria-live="polite">
        {out ? (
          <>
            <h2 className="jn-title jn-big">{w.t(cheer)}</h2>
            {w.d.recipient && <p className="jn-name">{w.d.recipient}</p>}
          </>
        ) : (
          <h2 className="jn-title jn-small">{w.t(ask)}</h2>
        )}
      </div>
      <CakeArt state={state} flower={flower} />
      <div className="jn-foot">
        {out ? (
          <button type="button" className="jn-button" onClick={next}>
            {w.t(onward)}
          </button>
        ) : (
          <button type="button" className="jn-button jn-light" onClick={blow} disabled={state === 'blowing'}>
            {w.t(blowKey)}
          </button>
        )}
      </div>
    </div>
  );
}
