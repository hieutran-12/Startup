'use client';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import type { ScreenProps } from '../journey/hooks';
import { Sparkle } from './Sky';
// Mười ngôi sao khép thành hình trái tim, đi theo chiều kim đồng hồ từ đáy tim
const points = [
  [170, 300],
  [95, 236],
  [42, 164],
  [58, 86],
  [118, 56],
  [170, 104],
  [222, 56],
  [282, 86],
  [298, 164],
  [245, 236],
];
const outline = 'M170 300C120 262 24 206 40 128 52 66 138 34 170 104 202 34 288 66 300 128 316 206 220 262 170 300Z';
export function StarMap({ lit, children }: { lit: boolean[]; children?: ReactNode }) {
  const whole = lit.every(Boolean);
  return (
    <div className="st-map" data-whole={whole || undefined}>
      <svg viewBox="0 0 340 340" aria-hidden="true">
        <defs>
          <radialGradient id="stNebula" cx=".5" cy=".42" r=".62">
            <stop offset="0" style={{ stopColor: 'var(--rose)', stopOpacity: 0.62 }} />
            <stop offset=".6" style={{ stopColor: 'var(--violet)', stopOpacity: 0.34 }} />
            <stop offset="1" style={{ stopColor: 'var(--violet)', stopOpacity: 0 }} />
          </radialGradient>
        </defs>
        <path d={outline} fill="url(#stNebula)" className="st-nebula" />
        {points.map(([x, y], i) => {
          const [toX, toY] = points[(i + 1) % points.length];
          return <line key={i} x1={x} y1={y} x2={toX} y2={toY} pathLength="1" className="st-link" data-on={(lit[i] && lit[(i + 1) % points.length]) || undefined} />;
        })}
      </svg>
      {children}
    </div>
  );
}
export const allLit = points.map(() => true);
export const starSpot = (i: number) => ({ left: `${(points[i][0] / 340) * 100}%`, top: `${(points[i][1] / 340) * 100}%` });
export function Constellation({ w, next }: ScreenProps) {
  const [lit, setLit] = useState(() => points.map(() => false));
  const onward = useRef<HTMLButtonElement>(null);
  const left = lit.filter((on) => !on).length;
  const hint = lit.indexOf(false);
  useEffect(() => {
    if (!left) onward.current?.focus({ preventScroll: true });
  }, [left]);
  return (
    <div className="jn-body st-chart">
      <h2 className="jn-title jn-small">{left ? w.t('T3') : w.t('T5')}</h2>
      <StarMap lit={lit}>
        {points.map((_, i) => (
          <button key={i} type="button" className="st-star" style={starSpot(i)} data-on={lit[i] || undefined} data-hint={i === hint || undefined} aria-pressed={lit[i]} aria-label={`Ngôi sao ${i + 1}`} disabled={!left} onClick={() => setLit((list) => list.map((on, at) => on || at === i))}>
            <Sparkle />
          </button>
        ))}
        {!left && w.d.recipient && <p className="st-mapName" data-long={w.d.recipient.length > 14 || undefined}>
            {w.d.recipient}
          </p>}
      </StarMap>
      <div className="st-below" aria-live="polite">
        {left ? (
          <p className="jn-lead">
            {w.t('T4')}
            <b className="st-count">
              {points.length - left} / {points.length}
            </b>
          </p>
        ) : (
          <button ref={onward} type="button" className="jn-button" onClick={next}>
            {w.t('T22')}
          </button>
        )}
      </div>
    </div>
  );
}
