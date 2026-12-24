'use client';
import { type CSSProperties, type ReactNode, useState } from 'react';
import type { ScreenProps } from '../journey/hooks';
import { Flower, Ground, Sprout } from './Art';
// x: gốc cây theo bề ngang luống · tall: chiều cao · lean: phần bề ngang hoa nằm bên trái gốc
export const plants = [
  { key: 'T5', name: 'poppy', x: 12, tall: 70, lean: 30, front: true },
  { key: 'T6', name: 'phlox', x: 31, tall: 94, lean: 54, front: false },
  { key: 'T7', name: 'anemone', x: 50, tall: 50, lean: 50, front: true },
  { key: 'T8', name: 'lilac', x: 69, tall: 84, lean: 58, front: false },
  { key: 'T9', name: 'glory', x: 88, tall: 66, lean: 60, front: true },
] as const;
export const Bed = ({ grown, children }: { grown: boolean[]; children?: ReactNode }) => (
  <div className="gd-bed">
    <Ground />
    {plants.map(({ name, x, tall, lean, front }, i) => (
      <span key={name} className="gd-plant" data-on={grown[i] || undefined} data-front={front || undefined} style={{ left: `${x}%`, height: `${tall}%`, '--lean': `-${lean}%` } as CSSProperties}>
        <Flower name={name} className="" />
      </span>
    ))}
    {children}
  </div>
);
export function Garden({ w, next }: ScreenProps) {
  const [grown, setGrown] = useState(() => plants.map(() => false));
  const [current, setCurrent] = useState(-1);
  const count = grown.filter(Boolean).length;
  const full = count === plants.length;
  const water = (i: number) => {
    setCurrent(i);
    setGrown((list) => list.map((on, at) => on || at === i));
  };
  return (
    <div className="jn-body gd-garden">
      <h2 className="jn-title jn-small">{full ? w.t('T10') : w.t('T3')}</h2>
      <div className="gd-say" aria-live="polite">
        {current < 0 ? <p className="jn-lead jn-hint">{w.t('T4')}</p> : <p key={current}>{w.t(plants[current].key)}</p>}
      </div>
      <Bed grown={grown}>
        {plants.map(({ name, x }, i) => (
          <button key={name} type="button" className="gd-seed" style={{ left: `${x}%` }} data-on={grown[i] || undefined} data-current={i === current || undefined} aria-pressed={grown[i]} aria-label={grown[i] ? `Đọc lại lời của cây ${i + 1}` : `Tưới mầm cây ${i + 1}`} onClick={() => water(i)}>
            {grown[i] && (
              <span className="gd-rain" aria-hidden="true">
                {[0, 1, 2, 3, 4, 5].map((drop) => (
                  <i key={drop} style={{ '--i': drop } as CSSProperties} />
                ))}
              </span>
            )}
            <Sprout />
          </button>
        ))}
      </Bed>
      <div className="gd-below">
        {full ? (
          <button type="button" className="jn-button" onClick={next}>
            {w.t('T26')}
          </button>
        ) : (
          <b className="gd-count">
            {count} / {plants.length}
          </b>
        )}
      </div>
    </div>
  );
}
