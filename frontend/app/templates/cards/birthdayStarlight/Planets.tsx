'use client';
import { type CSSProperties, useState } from 'react';
import type { ScreenProps } from '../journey/hooks';
import { Moon } from './Sky';
export const reasons = ['T8', 'T9', 'T10', 'T11', 'T12'];
const orbits = [66, 98, 130, 160];
const places = [
  { orbit: 0, angle: 205, size: 26, tone: 'sand' },
  { orbit: 1, angle: 318, size: 34, tone: 'rose' },
  { orbit: 2, angle: 148, size: 40, tone: 'jade' },
  { orbit: 3, angle: 262, size: 32, tone: 'violet' },
  { orbit: 3, angle: 42, size: 42, tone: 'ring' },
].map(({ orbit, angle, size, tone }) => ({ size, tone, x: 170 + orbits[orbit] * Math.cos((angle * Math.PI) / 180), y: 170 + orbits[orbit] * Math.sin((angle * Math.PI) / 180) }));
export function Orrery({ read, current, onPick }: { read: boolean[]; current: number; onPick?: (i: number) => void }) {
  return (
    <div className="st-orrery">
      <svg viewBox="0 0 340 340" aria-hidden="true">
        {orbits.map((r) => (
          <circle key={r} cx="170" cy="170" r={r} />
        ))}
        <path d="M170 0V340M0 170H340" />
      </svg>
      <Moon className="st-core" />
      {places.map(({ x, y, size, tone }, i) => {
        const look = { className: 'st-planet', 'data-tone': tone, 'data-read': read[i] || undefined, 'data-on': i === current || undefined, style: { left: `${((x / 340) * 100).toFixed(2)}%`, top: `${((y / 340) * 100).toFixed(2)}%`, '--s': `${size}px`, '--i': i } as CSSProperties };
        return onPick ? (
          <button key={tone} type="button" {...look} aria-label={`Hành tinh ${i + 1}`} onClick={() => onPick(i)}>
            <i />
          </button>
        ) : (
          <span key={tone} {...look}>
            <i />
          </span>
        );
      })}
    </div>
  );
}
export function Planets({ w, next }: ScreenProps) {
  const [read, setRead] = useState(() => reasons.map(() => false));
  const [current, setCurrent] = useState(-1);
  const count = read.filter(Boolean).length;
  const pick = (i: number) => {
    setCurrent(i);
    setRead((list) => list.map((on, at) => on || at === i));
  };
  return (
    <div className="jn-body st-reasons">
      <h2 className="jn-title jn-small">{w.t('T6')}</h2>
      <Orrery read={read} current={current} onPick={pick} />
      <div className="st-say" aria-live="polite">
        {current < 0 ? <p className="jn-lead jn-hint">{w.t('T7')}</p> : <p key={current}>{w.t(reasons[current])}</p>}
      </div>
      <div className="st-below">
        {count === reasons.length ? (
          <button type="button" className="jn-button" onClick={next}>
            {w.t('T22')}
          </button>
        ) : (
          <b className="st-count">
            {count} / {reasons.length}
          </b>
        )}
      </div>
    </div>
  );
}
